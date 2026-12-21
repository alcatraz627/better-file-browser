// Talks to the local `lm` CLI through the com.better_file_browser.llm native
// messaging host. Content scripts cannot call connectNative, so each request
// opens a runtime port that the background worker proxies to the native host.
// Disconnecting the port mid-stream is the cancellation path (the host
// SIGTERMs lm, which aborts the generation).
import { getSettings } from './storage';

/** Settings, AI, "Only on this Mac": nothing is sent to an online model. */
const localOnly = () => getSettings().localOnly === true;

function openProxyPort(): chrome.runtime.Port | null {
  try { return chrome.runtime.connect({ name: 'bfb-llm' }); }
  catch { return null; }
}

export interface LlmStatus {
  api_version:     number;
  server:          'up' | 'down';
  host?:           string;
  default_model:   string;
  warm:            boolean;
  latency_class:   'warm' | 'cold' | 'down';
  resident_models?:  string[];
  available_models?: string[];
  toolkit_version?:  string;
}

export type LlmAvailability =
  | { kind: 'ready'; cold: boolean; status: LlmStatus }
  | { kind: 'down'; status: LlmStatus }   // lm + host fine, model server down
  | { kind: 'unavailable'; reason: string };  // host not registered or lm CLI missing

// The frames the native host (and the background proxy) send over a port.
// Branch on `.t` to narrow. `native-gone` is injected by background.js when the
// native port closes (host exited or was never found).
export type NativeFrame =
  | { t: 'status'; data: LlmStatus }
  | { t: 'chunk'; text: string }
  | { t: 'done'; model: string; ms: number; truncated: boolean; tokens_in?: number; tokens_out?: number }
  | { t: 'step'; text: string }
  | { t: 'error'; code: string; message: string }
  | { t: 'warm'; ok: boolean; on: boolean }
  | { t: 'models'; tiers: ModelTier[]; gemini: GeminiModel[]; gpt: GptModel[]; installed?: string[]; config?: AiConfig; configError?: string }
  | { t: 'aiConfig'; config: AiConfig }
  | { t: 'native-gone'; message?: string };

// No caching: `lm status --json` returns in ~40ms, and a stale cache would
// show "cold" after the user runs `lm warm on`. Always ask fresh.
export function llmAvailability(): Promise<LlmAvailability> {
  return new Promise(resolve => {
    let done = false;
    const settle = (res: LlmAvailability) => {
      if (done) return;
      done = true;
      resolve(res);
    };
    const port = openProxyPort();
    if (!port) { settle({ kind: 'unavailable', reason: 'extension messaging unavailable' }); return; }
    const timer = setTimeout(() => {
      try { port.disconnect(); } catch { /* gone */ }
      settle({ kind: 'unavailable', reason: 'status check timed out' });
    }, 5000);
    port.onMessage.addListener((msg: NativeFrame) => {
      if (msg?.t !== 'status' && msg?.t !== 'error' && msg?.t !== 'native-gone') return;
      clearTimeout(timer);
      try { port.disconnect(); } catch { /* gone */ }
      if (msg.t === 'status' && msg.data?.server === 'up') {
        settle({ kind: 'ready', cold: msg.data.latency_class !== 'warm', status: msg.data });
      } else if (msg.t === 'status') {
        settle({ kind: 'down', status: msg.data });
      } else {
        settle({ kind: 'unavailable', reason: msg.message || 'lm host not found' });
      }
    });
    port.onDisconnect.addListener(() => {
      clearTimeout(timer);
      settle({ kind: 'unavailable', reason: chrome.runtime.lastError?.message || 'lm host not found' });
    });
    port.postMessage({ op: 'status' });
  });
}

// What Ask can pick from, read from lm itself: the local tiers by alias, and
// the gemini lane's models (a cloud service; the file's text leaves the machine).
export interface ModelTier { alias: string; model: string }
/** Which listed tier is the model lm answers with: the one named as the default first, else the first that runs that model; -1 when none. */
export function defaultTier(tiers: ModelTier[], def: string): number {
  const bare = (x: string) => x.replace(/:latest$/, '');
  const d = bare(def);
  if (!d) return -1;
  const byName = tiers.findIndex(t => bare(t.alias) === d);
  return byName >= 0 ? byName : tiers.findIndex(t => bare(t.model) === d);
}
export interface GeminiModel { name: string; default: boolean }
/** A GPT model Codex offers on the ChatGPT sign-in; `label` is its display name. */
export interface GptModel { name: string; label: string; default: boolean }

/** Picker values that send the page off this machine: `gemini:<name>` and `gpt:<name>`. */
const REMOTE = /^(gemini|gpt):/;
export const isRemote = (value: string) => REMOTE.test(value);
/** The model name without its lane prefix. */
export const bareModel = (value: string) => value.replace(REMOTE, '');

/** A prompt for one folder; `depth` is how many levels below it the prompt reaches, null for all of them. */
export interface AiFolder { path: string; depth: number | null; prompt: string }
/** What native/ai_config.py keeps: the default model ('' is lm's own), what is off, and the prompts by family or model id and by folder. */
export interface AiConfig { default: string; off: string[]; prompts: Record<string, string>; folders: AiFolder[] }
export type AiFamily = 'mac' | 'gemini' | 'gpt';
export type AiChange = { default: string } | { on: string } | { off: string }
  | { prompt: { for: string; text: string } } | { folder: { path: string; text?: string; depth?: number | null } };
/** `installed` is every local model on this Mac by its Ollama name, read from disk, so it is there while lm's server sleeps. */
export interface ModelList { tiers: ModelTier[]; gemini: GeminiModel[]; gpt: GptModel[]; installed: string[]; config: AiConfig; configError?: string }
/** The local models a list offers besides its named tiers: installed, not already a tier, and not turned off. */
export function otherLocal(list: ModelList, extra: string[] = []): string[] {
  const bare = (m: string) => m.replace(/:latest$/, '');
  const taken = new Set(list.tiers.flatMap(t => [t.alias, bare(t.model)]));
  return [...new Set([...list.installed, ...extra].map(bare))].filter(m => !taken.has(m) && !isOff(list.config, m)).sort();
}
export const familyOf = (id: string): AiFamily => (REMOTE.exec(id)?.[1] as AiFamily | undefined) ?? 'mac';
export const isOff = (c: AiConfig, id: string): boolean => c.off.includes(id) || c.off.includes(familyOf(id));
/** The chosen default, or `own` when none is chosen or it may not be used now. A choice made before the shared file existed still counts. */
export function answersBy(c: AiConfig, own: string): string {
  const id = c.default || getSettings().aiModel || '';
  return id && !isOff(c, id) && !(localOnly() && isRemote(id)) ? id : own;
}

const heard: (() => void)[] = [];
/** Call fn when the AI settings change on this page. */
export const onAiChange = (fn: () => void): void => { heard.push(fn); };
export const aiChanged = (): void => heard.forEach(fn => fn());
/** Make one change to the shared AI settings and get them back as they are now. */
export function aiChange(change: AiChange): Promise<{ ok: true; config: AiConfig } | { ok: false; code: string; message: string }> {
  return new Promise(resolve => {
    const port = openProxyPort();
    const no = (message: string, code = 'unavailable') => resolve({ ok: false, code, message });
    if (!port) { no('the AI host is not installed'); return; }
    const timer = setTimeout(() => { try { port.disconnect(); } catch { /* gone */ } no('the AI host did not answer'); }, 20_000);
    port.onMessage.addListener((msg: NativeFrame) => {
      if (msg?.t !== 'aiConfig' && msg?.t !== 'error' && msg?.t !== 'native-gone') return;
      clearTimeout(timer);
      try { port.disconnect(); } catch { /* gone */ }
      if (msg.t === 'aiConfig') { resolve({ ok: true, config: msg.config }); aiChanged(); }
      else no(msg.message || 'the AI host stopped', msg.t === 'error' ? msg.code : undefined);
    });
    port.onDisconnect.addListener(() => { clearTimeout(timer); no('the AI host stopped'); });
    port.postMessage({ op: 'aiSet', change });
  });
}

/** The models Ask may use now, or with `all` every model there is, for Settings. */
export function llmModels(all = false): Promise<ModelList> {
  return new Promise(resolve => {
    let done = false;
    // With Only on this Mac on, online models are left out of every picker, as are those turned off.
    const settle = (r: Partial<ModelList>) => {
      if (done) return;
      done = true;
      const l: ModelList = { tiers: [], gemini: [], gpt: [], installed: [], config: { default: '', off: [], prompts: {}, folders: [] }, ...r };
      const on = (id: string) => all || (!isOff(l.config, id) && !(localOnly() && isRemote(id)));
      resolve({ ...l, tiers: l.tiers.filter(t => on(t.alias)), gemini: l.gemini.filter(g => on(`gemini:${g.name}`)), gpt: l.gpt.filter(g => on(`gpt:${g.name}`)) });
    };
    const port = openProxyPort();
    if (!port) { settle({}); return; }
    const timer = setTimeout(() => { try { port.disconnect(); } catch { /* gone */ } settle({}); }, 20_000);
    port.onMessage.addListener((msg: NativeFrame) => {
      if (msg?.t !== 'models' && msg?.t !== 'error' && msg?.t !== 'native-gone') return;
      clearTimeout(timer);
      try { port.disconnect(); } catch { /* gone */ }
      settle(msg.t === 'models' ? { tiers: msg.tiers ?? [], gemini: msg.gemini ?? [], gpt: msg.gpt ?? [], installed: msg.installed ?? [], ...(msg.config ? { config: msg.config } : {}), configError: msg.configError } : {});
    });
    port.onDisconnect.addListener(() => { clearTimeout(timer); settle({}); });
    port.postMessage({ op: 'models' });
  });
}

export interface LlmQueryOpts {
  ctx:      string;
  ctxName:  string;
  intent?:  string;
  question?: string;
  timeout?: number;
  model?:   string;   // -m override (a model or alias), gemini:<name> or gpt:<name>; omitted → lm default model
  /// Files read alongside the page: text goes into the context, images are read by the local vision model.
  files?:   string[];
  /// The file or folder asked about, which decides the folder prompts that go along.
  path?:    string;
  /// Teach the model to offer changes to files (ask-edits.ts reads them back).
  edits?:   boolean;
}
export interface LlmDone { model: string; ms: number; truncated: boolean; tokensIn?: number; tokensOut?: number }
export interface LlmCallbacks {
  onChunk: (text: string) => void;
  onDone:  (info: LlmDone) => void;
  onError: (code: string, message: string) => void;
  /// A step the host takes before answering, such as reading an attached image.
  onStep?: (text: string) => void;
}

/** How many files the host reads with one question (FILES_MAX in native/llm_host.py). */
export const ASK_FILES_MAX = 8;

/** What the background worker needs to file an answer that finishes after its
 *  page has gone: which chat it belongs to and the turn as it was asked. */
export interface AskJob { id: string; subject: string; chatId: string; turn: Record<string, unknown> }
/** An answer that ended with no page there to keep it. */
export interface FinishedAnswer { job: AskJob; text: string; steps?: string[]; frame: { t: string } }

/** An answer on its way: `stop` ends it, `leave` stops watching and lets a job finish in the background. */
export interface Answer { stop(): void; leave(): void }
const NO_ANSWER: Answer = { stop() {}, leave() {} };

/** Start a streamed query. With `job`, the answer belongs to the background
 *  worker and keeps going if this page goes. */
export function llmQuery(opts: LlmQueryOpts, cb: LlmCallbacks, job?: AskJob): Answer {
  // A chat that picked an online model before the switch went on still stays here.
  if (localOnly() && opts.model && isRemote(opts.model)) { cb.onError('local_only', ''); return NO_ANSWER; }
  const port = openProxyPort();
  if (!port) { cb.onError('unavailable', 'AI host not installed'); return NO_ANSWER; }
  const answer = follow(port, cb, job?.id);
  port.postMessage({
    op: 'query', ctx: opts.ctx, ctxName: opts.ctxName,
    intent: opts.intent, question: opts.question, timeout: opts.timeout ?? 120,
    model: opts.model, files: opts.files, path: opts.path, edits: opts.edits, ...(job ? { job } : {}),
  });
  return answer;
}

/** Pick up an answer still running in the background: `onReplay` gets what
 *  arrived so far, then frames flow as usual. `onGone` means it already ended. */
export function llmAttach(id: string, cb: LlmCallbacks & { onReplay: (text: string, steps: string[]) => void; onGone: () => void }): Answer {
  const port = openProxyPort();
  if (!port) { cb.onGone(); return NO_ANSWER; }
  const answer = follow(port, cb, id, cb);
  port.postMessage({ op: 'attach', id });
  return answer;
}

/** Answers running in the background, with what each has said so far. */
export function llmRunning(): Promise<{ id: string; job: AskJob; text: string; steps: string[] }[]> {
  return oneFrame({ op: 'running' }, 'running', m => (m as { jobs?: [] }).jobs ?? [], []);
}

/** Finished answers no page has said it stored. Each stays until `llmFiled` names it. */
export function llmOrphans(): Promise<FinishedAnswer[]> {
  return oneFrame({ op: 'orphans' }, 'orphans', m => (m as { list?: [] }).list ?? [], []);
}

/** These answers are in the chat history now, so the worker need not keep them. */
export function llmFiled(ids: string[]): void {
  const port = ids.length ? openProxyPort() : null;
  if (!port) return;
  port.postMessage({ op: 'filed', ids });
  setTimeout(() => { try { port.disconnect(); } catch { /* gone */ } }, 1000);
}

function oneFrame<T>(msg: object, t: string, read: (m: unknown) => T, empty: T): Promise<T> {
  return new Promise(resolve => {
    const port = openProxyPort();
    if (!port) { resolve(empty); return; }
    const timer = setTimeout(() => { try { port.disconnect(); } catch { /* gone */ } resolve(empty); }, 3000);
    port.onMessage.addListener((m: { t?: string }) => {
      if (m?.t !== t) return;
      clearTimeout(timer);
      try { port.disconnect(); } catch { /* gone */ }
      resolve(read(m));
    });
    port.onDisconnect.addListener(() => { clearTimeout(timer); resolve(empty); });
    port.postMessage(msg);
  });
}

// Feeds one port's frames to the callbacks.
function follow(port: chrome.runtime.Port, cb: LlmCallbacks, jobId?: string,
  attach?: { onReplay: (text: string, steps: string[]) => void; onGone: () => void }): Answer {
  let finished = false;
  let gotFrame = false;
  const finish = () => { finished = true; try { port.disconnect(); } catch { /* gone */ } };
  port.onMessage.addListener((msg: NativeFrame | { t: 'replay'; text: string; steps: string[] } | { t: 'gone' }) => {
    if (finished || !msg) return;
    if      (msg.t === 'replay') { gotFrame = true; attach?.onReplay(msg.text ?? '', msg.steps ?? []); }
    else if (msg.t === 'gone')   { finish(); attach?.onGone(); }
    else if (msg.t === 'chunk') { gotFrame = true; cb.onChunk(msg.text ?? ''); }
    else if (msg.t === 'step')  { gotFrame = true; cb.onStep?.(msg.text ?? ''); }
    else if (msg.t === 'done')  { finish(); cb.onDone({ model: msg.model ?? '', ms: msg.ms ?? 0, truncated: !!msg.truncated, tokensIn: msg.tokens_in || undefined, tokensOut: msg.tokens_out || undefined }); }
    else if (msg.t === 'error') { finish(); cb.onError(msg.code ?? 'unknown', msg.message ?? ''); }
    else if (msg.t === 'native-gone') {
      // Host exit after done/error is normal; before any frame it means the
      // host or lm never started.
      finish();
      cb.onError(gotFrame ? 'disconnected' : 'unavailable', msg.message ?? '');
    }
  });
  port.onDisconnect.addListener(() => {
    if (!finished) { finished = true; cb.onError('disconnected', 'AI host disconnected'); }
  });
  return {
    stop: () => {
      if (jobId && !finished) try { port.postMessage({ op: 'cancel', id: jobId }); } catch { /* gone */ }
      finish();
    },
    leave: finish,
  };
}

/** Warm or unwarm the default model (runs `lm warm on|off`). User-initiated. */
export function llmWarm(on: boolean): Promise<{ ok: boolean; message?: string }> {
  return new Promise(resolve => {
    let done = false;
    const settle = (r: { ok: boolean; message?: string }) => { if (!done) { done = true; resolve(r); } };
    const port = openProxyPort();
    if (!port) { settle({ ok: false, message: 'AI host not installed' }); return; }
    const timer = setTimeout(() => { try { port.disconnect(); } catch { /* gone */ } settle({ ok: false, message: 'timed out' }); }, 30_000);
    port.onMessage.addListener((msg: NativeFrame) => {
      if (msg?.t !== 'warm' && msg?.t !== 'error' && msg?.t !== 'native-gone') return;
      clearTimeout(timer);
      try { port.disconnect(); } catch { /* gone */ }
      settle(msg.t === 'warm' ? { ok: !!msg.ok } : { ok: false, message: msg.message });
    });
    port.onDisconnect.addListener(() => { clearTimeout(timer); settle({ ok: false, message: chrome.runtime.lastError?.message }); });
    port.postMessage({ op: 'warm', on });
  });
}

/** Human messages keyed by stable error code — never branch on message text. */
export const LLM_ERROR_TEXT: Record<string, string> = {
  server_down:   'The local model is not running. Start it with lm in a terminal, then try again.',
  model_missing: 'The model is not available on the server.',
  ctx_too_large: 'This file is too large for the model.',
  timeout:       'The model took too long and was stopped.',
  invalid_args:  'Invalid request.',
  cancelled:     'Cancelled.',
  empty:         'The model sent back nothing. Ask again, or pick a larger one.',
  host_no_lm:    'The lm CLI was not found on this machine.',
  unavailable:   'Local AI is not set up. Settings, AI shows how.',
  disconnected:  'The AI host disconnected unexpectedly.',
  gemini_unavailable: 'Gemini did not answer. Check lm gemini in a terminal, or pick a local model.',
  gpt_unavailable: 'GPT did not answer. Check codex login in a terminal, or pick another model.',
  local_only:    'Only on this Mac is on, so nothing was sent online. Pick a local model, or turn it off in Settings, AI.',
};
