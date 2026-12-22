// Which model answers, and whether it can: the picker in the chat's header, the
// status line under it, and Ask switched off with the reason while none runs.
import type { App } from './app';
import { bareModel, answersBy, isRemote, LLM_ERROR_TEXT, llmAvailability, llmModels, onAiChange, otherLocal, type ModelList } from './llm';
import type { ModelOpt } from './ask-quote';
import type { ChatNow } from './ask-turns';
import type { DropdownEl, Opt } from './controls';
import { el } from './el';
import { textPref } from './storage';

export const askModelPref = textPref('bfb-ask-model-v1');

/** Ask's model choices: lm's own default first, then this Mac's models, then the online ones by where they send the page. */
function pickerOpts(models: ModelList, def: string, chosen: string): Opt[] {
  return [
    { value: '', label: def ? `${def} (default)` : 'Default model', ...(isRemote(chosen) ? { hint: 'remote' } : {}) },
    ...models.tiers.map(t => ({ value: t.alias, label: t.alias, hint: t.model, group: 'On this machine' })),
    ...otherLocal(models).map(m => ({ value: m, label: m, group: 'Also on this machine' })),
    ...models.gemini.map(g => ({ value: `gemini:${g.name}`, label: g.name + (g.default ? ' (Gemini default)' : ''), hint: 'remote', group: "Remote: Gemini, on Google's servers" })),
    ...models.gpt.map(g => ({ value: `gpt:${g.name}`, label: g.label + (g.default ? ' (Codex default)' : ''), hint: 'remote', group: 'Remote: GPT, through your Codex sign-in' })),
  ];
}

export type AskModel = ReturnType<typeof askModel>;

export function askModel(app: App, now: ChatNow, box: HTMLElement) {
  const q = el<HTMLTextAreaElement>('fe-ask-q'), go = el<HTMLButtonElement>('fe-ask-go');
  const statusRow = el('fe-ask-status'), state = el('fe-ask-state'), recheck = el<HTMLButtonElement>('fe-ask-recheck');
  const pick = el<DropdownEl>('fe-ask-model');
  pick.dataset.quiet = '';
  pick.dataset.size = 'sm';
  const cloud = el('fe-ask-cloud'), cloudTo = cloud.querySelector<HTMLElement>('.fe-ask-cloud-to')!;
  const chipDot = box.querySelector<HTMLElement>('.fe-ask-model .dot')!;
  recheck.addEventListener('click', () => void checkModel());
  let checked = false, answered = false, localReady = false, cold = false;
  // The default chosen in Settings; '' leaves it to lm.
  let chosen = app.settings.aiModel ?? '';
  const model = () => pick.value || chosen;
  const isCloud = () => isRemote(model());
  // The name an answer is filed under before the host reports its own.
  let defaultName = '';
  const modelName = () => bareModel(model()) || defaultName || 'default';
  // A cloud model answers even when the local server is down.
  // Why Ask is off, said on the controls themselves, since a disabled button gives no hint of its own.
  let reason = '';
  /** Ask is filled once there is something to send. */
  const paintGo = () => { go.dataset.variant = now.cancel ? 'solid' : q.value.trim() ? 'fill' : 'plain'; };
  const syncUsable = () => {
    // Until the check has an answer the box takes typing, so no letter is lost to it.
    const usable = !answered || localReady || isCloud();
    // Read-only, not disabled: a disabled box lets typed keys through to the page's shortcuts.
    q.readOnly = !usable;
    go.disabled = !usable && !now.cancel;   // Stop keeps working whatever the picker says
    const why = usable ? '' : reason;
    paintGo();
    go.title = why || (now.cancel ? 'Stop' : 'Ask (⌘↩)');
    q.placeholder = why ? 'Ask is off until the model runs' : `Ask about ${now.about ? now.subject : now.what}`;
    box.querySelectorAll<HTMLButtonElement>('.fe-ask-chip').forEach(b => { b.disabled = !usable; b.title = why; });
    chipDot.className = isCloud() ? 'dot ready' : chipDot.dataset.local ?? 'dot';
    cloud.hidden = !isCloud();
    cloudTo.textContent = model().startsWith('gpt:') ? 'OpenAI' : 'Google';
    cloud.title = `Sends ${now.isFolder() ? 'the listing' : now.about?.image ? 'the image' : 'the text'}${now.attached.length ? ' and attached files' : ''} to ${cloudTo.textContent}`;
    statusRow.hidden = !checked || localReady || isCloud();
  };

  async function checkModel(): Promise<void> {
    checked = true;
    state.textContent = 'Checking the local model…';
    recheck.hidden = true;
    const [a, models] = await Promise.all([llmAvailability(), llmModels()]);
    // lm starts the server on demand and stops it when idle, so "down" only means the first answer takes a moment.
    const runnable = a.kind === 'ready' || a.kind === 'down';
    cold = a.kind === 'down' || (a.kind === 'ready' && a.cold);
    const kind = a.kind === 'ready' ? (a.cold ? 'cold' : 'ready') : a.kind === 'down' ? 'cold' : a.kind;
    statusRow.className = `fe-ask-status ${kind}`;
    recheck.hidden = runnable;
    // One terse line; the how-to sits in its tooltip. It only concerns the local
    // model, so a remote pick (Gemini) never shows it.
    state.textContent = runnable ? '' : 'lm is not installed';
    statusRow.title = runnable ? '' : LLM_ERROR_TEXT.unavailable;
    reason = runnable ? '' : 'lm is not installed';
    chipDot.className = chipDot.dataset.local = `dot ${kind}`;
    chipDot.title = a.kind === 'ready' && !a.cold ? 'Ready' : runnable ? 'Starts on the first question' : state.textContent;
    localReady = runnable;
    answered = true;
    const saved = askModelPref.get();
    // The first row names the model lm answers with, so no other row has to
    // claim "default": Gemini's own pick is tagged as Gemini's.
    chosen = answersBy(models.config, '');
    const def = bareModel(chosen) || (a.kind === 'unavailable' ? '' : (a.status.default_model ?? '').replace(/:latest$/, ''));
    const opts = pickerOpts(models, def, chosen);
    pick.setOptions(opts);
    defaultName = a.kind === 'ready' ? def : '';
    pick.value = opts.some(o => o.value === saved) ? saved : '';
    syncUsable();
  }
  pick.addEventListener('change', () => { askModelPref.set(pick.value); syncUsable(); });
  onAiChange(() => { if (checked) void checkModel(); });
  const showStop = (on: boolean) => {
    go.classList.toggle('stop', on);
    syncUsable();
    go.setAttribute('aria-label', on ? 'Stop' : 'Ask');
  };

  // The models the picker offers, for @name and for a second opinion.
  const modelOpts = (): ModelOpt[] => { try { return JSON.parse(pick.dataset.opts || '[]'); } catch { return []; } };
  return {
    /** The model the next question goes to, and the name its answer is filed under before the host reports its own. */
    model, modelName,
    /** The picker's rows, for @name and for a second opinion. */
    options: modelOpts,
    /** What is asked about, or what goes with it, changed. */
    sync: syncUsable, paintGo,
    /** Look for the model, once. */
    first(): void { if (!checked) void checkModel(); },
    /** Look again, after a question failed. */
    recheck: (): void => void checkModel(),
    usable: () => !go.disabled,
    /** Whether this model is on this Mac and not loaded yet, so its first words take longer. */
    asleep: (name: string) => cold && name === defaultName,
    /** The button reads Stop while an answer runs. */
    showStop,
  };
}
