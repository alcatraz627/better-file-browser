// The questions and answers on screen: how a turn is drawn, painted while it
// streams, and said to have failed.
import type { App } from './app';
import { answerHtml, mountEdits, type EditHost } from './ask-edit-card';
import { keepEdits, splitThinking, turnMeta, type AskTurn } from './ask-history';
import { isImageName } from './ask-quote';
import { fitColumns } from './col-resize';
import { UI_ICON } from './control-icons';
import { LLM_ERROR_TEXT } from './llm';
import { renderMarkdown } from './markdown';
import { homeDir } from './storage';
import { esc } from './utils';

/** A file or folder asked about without leaving the page. */
export interface About { path: string; name: string; href: string; image: boolean; folder: boolean }

/** The chat on screen. Every part of Ask reads and writes it here. */
export interface ChatNow {
  /** The full path the chat is kept under, its name, and "this file" or the like. */
  key: string; subject: string; what: string;
  /** Null means the page itself. */
  about: About | null;
  /** Empty until something is asked. */
  chatId: string; turns: AskTurn[];
  /** Files sent with every question until removed, as full paths. */
  attached: string[];
  /** The answer streaming here: end it, or go elsewhere and let it finish in the background. */
  cancel: (() => void) | null; leave: (() => void) | null;
  isFolder(): boolean;
}

export const NOTHING_SAID = 'Stopped before an answer came.';

export const nameOf = (p: string) => p.split('/').filter(Boolean).pop() ?? p;
export const fileChip = (p: string, remove = false) => `<span class="chip fe-ask-file" data-size="sm" title="${esc(p)}">${isImageName(p) ? UI_ICON.image : UI_ICON.file}<span>${esc(nameOf(p))}</span>${remove ? `<button type="button" class="btn" data-icon data-size="xs" data-unattach="${esc(p)}" title="Remove" aria-label="Remove ${esc(nameOf(p))}">${UI_ICON.close}</button>` : ''}</span>`;

/** The day a part of a chat was held, said once above it. */
function dayName(at: number): string {
  const d = new Date(at), today = new Date();
  if (d.toDateString() === today.toDateString()) return 'Today';
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', ...(d.getFullYear() === today.getFullYear() ? {} : { year: 'numeric' }) });
}

/** What the cards of one answer need: their folder, and their fate kept with the turn in the chat it was asked in. */
function editsOf(app: App, turn: () => AskTurn | undefined, subject: string, chat: string, folder: boolean): EditHost {
  return {
    folder: folder ? subject : subject.slice(0, subject.lastIndexOf('/')) || '/', home: homeDir(subject),
    cut: () => turn()?.cut === true,
    state: i => turn()?.edits?.[i],
    keep: (i, st) => {
      const t = turn();
      if (!t) return;
      const { [i]: _was, ...rest } = t.edits ?? {};
      t.edits = st ? { ...rest, [i]: st } : rest;
      keepEdits(subject, chat, t.at, t.edits);
    },
    toast: m => app.toast(m), open: path => app.strip.go(path),
  };
}

export type ChatView = ReturnType<typeof chatThread>;

/** `added` runs when a turn joins the thread. */
export function chatThread(app: App, now: ChatNow, thread: HTMLElement, o: { added(): void }) {
  // What each turn's answer said, for its Copy and Quote buttons.
  const answers = new WeakMap<HTMLElement, string>();
  // The stored turn behind each one on screen; a turn stopped before any text has none.
  const turnData = new WeakMap<HTMLElement, AskTurn>();
  const turnEl = (question: string, files: string[] = [], via = '') => {
    const turn = document.createElement('div');
    turn.className = 'fe-ask-turn';
    turn.innerHTML = `${via ? `<div class="fe-ask-via">${UI_ICON.opinion}<span>${esc(via)}</span></div>` : `<div class="fe-ask-q">${esc(question)}</div>`}${files.length ? `<div class="fe-ask-qfiles">${files.map(f => fileChip(f)).join('')}</div>` : ''}<div class="fe-ask-a fe-md"><span class="fe-ask-wait"><i class="fe-ask-live"></i><span>Thinking…</span></span></div>
      <div class="fe-ask-foot2"><span class="fe-ask-meta"></span><span class="fe-ask-acts">
        <button type="button" class="btn" data-icon data-size="xs" data-act="copy" title="Copy this answer">${UI_ICON.copy}</button>
        <button type="button" class="btn" data-icon data-size="xs" data-act="note" title="Save this answer to Notes">${UI_ICON.notes}</button>
        <button type="button" class="btn" data-icon data-size="xs" data-act="quote" title="Quote this answer into a chat">${UI_ICON.quote}</button>
        <button type="button" class="btn" data-icon data-size="xs" data-act="other" title="Ask another model to check this answer">${UI_ICON.opinion}</button></span></div>`;
    thread.appendChild(turn);
    o.added();
    return turn;
  };
  // An answer as it reads: a model's thinking folds into one row above what
  // it said. While it streams, the answer is drawn as markdown with any open
  // code fence closed, and the thinking as plain text.
  const paint = (turn: HTMLElement, text: string, done: boolean) => {
    const out = turn.querySelector<HTMLElement>('.fe-ask-a')!;
    const { thinking, answer, open } = splitThinking(text);
    answers.set(turn, answer);
    const words = thinking ? thinking.split(/\s+/).filter(Boolean).length : 0;
    const think = thinking ? `<details class="fe-ask-think"><summary>${UI_ICON.ai}<span>${open ? 'Thinking' : 'Thought it through'}</span><span class="fe-ask-think-n">${words} word${words === 1 ? '' : 's'}</span></summary><div class="fe-md">${done ? renderMarkdown(thinking) : esc(thinking)}</div></details>` : '';
    const was = out.querySelector<HTMLDetailsElement>('.fe-ask-think')?.open;
    // Follow the answer only for a reader already at the bottom, so scrolling up to read stays put.
    const sc = scroller();
    const atEnd = sc.scrollHeight - sc.scrollTop - sc.clientHeight < 80;
    const offers = turnData.get(turn)?.offers !== false;
    out.innerHTML = think + answerHtml(answer, done, offers);
    // Each piece of the answer draws it again. Left to the next frame, a wide table would show unfitted first, and jump.
    out.querySelectorAll<HTMLTableElement>('table.fe-rz').forEach(fitColumns);
    if (done && offers) mountEdits(out, answer, editHost(turn));
    if (was) out.querySelector<HTMLDetailsElement>('.fe-ask-think')!.open = true;
    if (atEnd && !done) sc.scrollTop = sc.scrollHeight;
  };
  // The file changes in an answer: where their paths start, and what became of each, kept with the turn in its own chat.
  const editHost = (turn: HTMLElement): EditHost => editsOf(app, () => turnData.get(turn), now.key, now.chatId, now.isFolder());
  // What scrolls the messages: the chat's own column in the window, the sidebar's pane otherwise.
  const scroller = (): HTMLElement => {
    let sc: HTMLElement = thread;
    while (sc.parentElement && !/(auto|scroll)/.test(getComputedStyle(sc).overflowY)) sc = sc.parentElement;
    return sc;
  };
  const toEnd = () => { const sc = scroller(); sc.scrollTop = sc.scrollHeight; };
  // A turn that failed says why in plain words and offers to ask again.
  const asks = new WeakMap<HTMLElement, { intent: string; question?: string; model?: string; shown?: string; via?: string }>();
  const paintError = (turn: HTMLElement, code: string, message: string, keep = false) => {
    const canned = LLM_ERROR_TEXT[code];
    const why = canned && message && message !== canned ? `${canned} (${message})` : canned ?? (message || 'The model did not answer.');
    const card = `<div class="fe-ask-err">${UI_ICON.info}<span>${esc(why)}</span><button type="button" class="btn" data-size="sm" data-variant="outline" data-act="retry" title="Ask this again">${UI_ICON.refresh}Retry</button></div>`;
    const out = turn.querySelector('.fe-ask-a')!;
    if (keep) out.insertAdjacentHTML('beforeend', card); else out.innerHTML = card;
    turn.querySelector('.fe-ask-meta')!.textContent = '';
  };
  const clear = () => thread.querySelectorAll('.fe-ask-turn, .fe-ask-day').forEach(t => t.remove());
  /** Show a stored chat, with the day said once above each day's part. */
  const draw = (turns: AskTurn[]) => {
    clear();
    let day = '';
    for (const t of turns) {
      if (dayName(t.at) !== day) { day = dayName(t.at); thread.insertAdjacentHTML('beforeend', `<div class="fe-ask-day">${esc(day)}</div>`); }
      const el = turnEl(t.q, t.files, t.via);
      asks.set(el, { intent: t.intent ?? 'qa', question: t.intent && t.intent !== 'qa' ? undefined : t.q });
      turnData.set(el, t);
      if (t.pending) continue;
      if (t.error && !t.a) { paintError(el, t.error, ''); continue; }
      if (t.stopped && !t.a) { el.querySelector('.fe-ask-a')!.textContent = NOTHING_SAID; continue; }
      paint(el, t.a, true);
      if (t.error) { paintError(el, t.error, '', true); continue; }
      el.querySelector('.fe-ask-meta')!.textContent = turnMeta(t);
    }
  };
  return { answers, turnData, asks, turnEl, paint, paintError, toEnd, clear, draw };
}
