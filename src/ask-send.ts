// Asking: the page's text or the folder's listing goes with the question, and
// the chat holds the question from the moment it is sent.
import type { App } from './app';
import { listDir } from './ask-files';
import { addTurn, newChatId, withHistory, type AskTurn } from './ask-history';
import type { AskModel } from './ask-model';
import { goOnFrom } from './ask-quote';
import type { AskRuns } from './ask-run';
import type { ChatNow, ChatView } from './ask-turns';
import { workSay } from './ask-work';
import { fetchFileText } from './file-fetch';
import { bareModel, isRemote, llmQuery, type AskJob, type LlmQueryOpts } from './llm';
import { onPhone } from './phone';
import { jsonPref } from './storage';
import { fileHref, viewOf } from './utils';

// Pages where "New chat" was pressed and nothing asked since: coming back to one
// starts empty instead of reopening the chat that was put away. Lasts the tab.
export const freshPref = jsonPref<string[]>('bfb-ask-fresh-v1', [], Array.isArray, 'tab');
export const markFresh = (key: string, on: boolean) => { const l = freshPref.get().filter(k => k !== key); freshPref.set(on ? [...l, key].slice(-50) : l); };

/** One turn's own choices: a model other than the picker's (from @name or a second opinion), the text shown in
 *  place of the question, a label saying which answer a second opinion checks, and the files of a question asked
 *  before, in place of those in the box. */
export interface TurnOpts { model?: string; shown?: string; via?: string; files?: string[] }

/** What a question asked by a button shows as. */
const SAID: Record<string, string> = { folder: 'What is in here?', summarize: 'Summarize', continue: 'Continue' };

export interface SendHost {
  models: AskModel; runs: AskRuns;
  /** The chat's title, length or list entry changed. */
  chatChanged(): void;
  /** Put a question that could not be sent back in the box. */
  giveBack(t: Pick<AskTurn, 'q' | 'intent' | 'files'>): void;
  /** The files in the box have gone with a question. */
  sent(): void;
}

export function asker(app: App, now: ChatNow, view: ChatView, o: SendHost) {
  const { turnEl, turnData, asks, paintError, nothing } = view, { chatChanged, giveBack } = o, { run, watchAway } = o.runs, { model, modelName, showStop } = o.models;
  // What the model reads: the file's text, or the folder's listing.
  async function context(): Promise<{ ctx: string; name: string }> {
    if (now.about?.folder) return folderList(now.about.path, now.about.name);
    // Held here, since another chat may be on screen by the time the file has been read.
    const about = now.about;
    if (about) return { ctx: about.image ? '' : await fetchFileText(about.href), name: about.name };
    // A data file opens as a view of its folder, so the address alone names the folder's page.
    const viewed = decodeURIComponent(viewOf(location.hash));
    if (viewed) return { ctx: await fetchFileText(fileHref(app.folderPath.replace(/\/?$/, '/') + viewed)), name: viewed };
    if (app.fileMode) return { ctx: await fetchFileText(location.href.split('#')[0]), name: app.fileName };
    return folderList(app.folderPath, now.subject);
  }
  async function folderList(path: string, name: string): Promise<{ ctx: string; name: string }> {
    const rows = (await listDir(fileHref(path.replace(/\/?$/, '/')))).filter(e => !e.isParent).map(e => `${e.name}${e.isDir ? '/' : ''}\t${e.isDir ? '' : e.rawBytes + ' bytes'}`);
    return { ctx: `Folder ${path}\n${rows.join('\n')}`, name };
  }

  async function ask(intent: string, question?: string, own: TurnOpts = {}): Promise<void> {
    if (!o.models.usable() && !own.model) return;
    now.cancel?.();
    const shown = own.shown ?? question ?? SAID[intent] ?? 'Explain';
    // An image being asked about goes with every question, since it has no text to carry along.
    const given = own.files ?? now.attached.slice();
    const files = now.about?.image && !given.includes(now.key) ? [now.key, ...given] : given;
    const useModel = own.model ?? model();
    const turn = turnEl(shown, given, own.via);
    asks.set(turn, { intent, question, ...own });
    turn.scrollIntoView({ block: 'end' });
    const started = Date.now();
    // The chat gets its id now, so an answer that finishes after this page has
    // gone still knows which chat to land in.
    if (!now.chatId) now.chatId = newChatId();
    const base: Omit<AskTurn, 'a' | 'ms'> = { q: shown, model: bareModel(useModel) || modelName(), at: started,
      ...(intent === 'qa' ? {} : { intent }), ...(given.length ? { files: given } : {}), ...(own.via ? { via: own.via } : {}),
      offers: intent === 'qa' && !own.via && !onPhone() && app.settings.askEdits !== 'off' };
    // The chat exists from here on, waiting for its answer.
    const subjectNow = now.key, chatNow = now.chatId;
    const earlier = now.turns.filter(t => !t.error && !t.via && !t.pending && t.a);
    const waits: AskTurn = { ...base, a: '', ms: 0, pending: true };
    turnData.set(turn, waits);
    now.turns.push(waits);
    addTurn(now.key, now.chatId, waits);
    markFresh(now.key, false);
    if (!own.files) o.sent();
    workSay(turn, now.about?.image ? 'Thinking' : `Reading ${now.subject}`, started);
    chatChanged();
    // Stop and New chat count from now, not from when the file has been read: until then they only settle what happens next.
    const early: { how: 'stopped' | 'left' | '' } = { how: '' };
    const mine = { cancel: () => {
      early.how = 'stopped'; free();
      const t: AskTurn = { ...base, a: '', ms: Date.now() - started, stopped: true };
      turnData.set(turn, t); now.turns = now.turns.map(x => x === waits ? t : x); addTurn(subjectNow, chatNow, t);
      nothing(turn);
      chatChanged();
    }, leave: () => { early.how = 'left'; free(); } };
    const free = () => { if (now.cancel === mine.cancel) { now.cancel = now.leave = null; showStop(false); } };
    now.cancel = mine.cancel; now.leave = mine.leave;
    showStop(true);
    let c: { ctx: string; name: string };
    try { c = await context(); }
    catch {
      free();
      if (early.how === 'stopped') return;
      const bad: AskTurn = { ...base, a: '', ms: 0, error: 'unreadable' };
      if (early.how !== 'left') giveBack(base);
      addTurn(subjectNow, chatNow, bad);
      if (turn.isConnected) { turnData.set(turn, bad); now.turns = now.turns.map(t => t === waits ? bad : t); paintError(turn, 'unreadable', ''); }
      return;
    }
    free();
    if (early.how === 'stopped') return;
    const asked = intent === 'folder' ? 'What is in this folder? Group the files by purpose in a few short lines.'
      : intent === 'continue' ? goOnFrom(earlier[earlier.length - 1]?.a ?? '') : question;
    const job: AskJob = { id: started.toString(36) + Math.random().toString(36).slice(2, 8), subject: subjectNow, chatId: chatNow, turn: base };
    const request: LlmQueryOpts = {
      ctx: c.ctx, ctxName: c.name,
      // The host knows summarize, explain-code, continue and qa; a folder question is a qa.
      intent: intent === 'explain' ? 'explain-code' : intent === 'summarize' || intent === 'continue' ? intent : 'qa',
      question: asked && (intent === 'qa' || intent === 'continue') ? withHistory(earlier, asked) : asked,
      model: useModel || undefined,
      // lm gemini's own default, which also covers Codex; a local model keeps the shorter one.
      timeout: isRemote(useModel) ? 300 : undefined,
      files: files.length ? files : undefined,
      path: subjectNow, edits: base.offers,
    };
    // Another chat was opened while the file was being read: the answer still comes, to its own chat.
    if (early.how === 'left' || !turn.isConnected) { llmQuery(request, { onChunk() {}, onDone() {}, onError() {} }, job).leave(); watchAway(); return; }
    run(turn, base, { subject: subjectNow, id: chatNow }, job.id, cb => llmQuery(request, cb, job));
  }
  return ask;
}
