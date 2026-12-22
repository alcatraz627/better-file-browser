// The questions and answers on screen: how a turn is drawn, painted while it
// streams, and said to have failed.
import type { App } from './app';
import { answerHtml, mountEdits, type EditHost } from './ask-edit-card';
import { keepEdits, splitThinking, turnMeta, type AskTurn } from './ask-history';
import { isImageName } from './ask-quote';
import type { TurnOpts } from './ask-send';
import { WORK_HTML, workDone, workNone, workThought } from './ask-work';
import { fitColumns, refitColumns } from './col-resize';
import { UI_ICON } from './control-icons';
import { LLM_ERROR_TEXT } from './llm';
import { homeDir } from './storage';
import { onPhone } from './phone';
import { esc, fileHref } from './utils';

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
  /** Files to send with the next question, as full paths. */
  attached: string[];
  /** The answer streaming here: end it, or go elsewhere and let it finish in the background. */
  cancel: (() => void) | null; leave: (() => void) | null;
  isFolder(): boolean;
}

export const NOTHING_SAID = 'Stopped before an answer came.';
// What went wrong here is not the model's doing, so another one would not help.
const NOT_THE_MODEL = new Set(['unreadable', 'host_no_lm', 'invalid_args']);

export const nameOf = (p: string) => p.split('/').filter(Boolean).pop() ?? p;
/** A file with a question: a picture as itself, anything else by its icon. In the box it also has a pin and a way out. */
export function fileChip(p: string, box?: { pinned: boolean }): string {
  const name = esc(nameOf(p)), pic = isImageName(p);
  const face = `<a href="${esc(fileHref(p))}" title="${esc(p)}">${pic ? `<img src="${esc(fileHref(p))}" alt="" draggable="false">` : UI_ICON.file}<span>${name}</span></a>`;
  const acts = !box ? '' : `<button type="button" class="btn" data-icon data-size="xs" data-pin="${esc(p)}" aria-pressed="${box.pinned}" title="${box.pinned ? 'Goes with every question' : 'Send with every question'}" aria-label="Keep ${name}">${UI_ICON.pin}</button><button type="button" class="btn" data-icon data-size="xs" data-unattach="${esc(p)}" title="Remove" aria-label="Remove ${name}">${UI_ICON.close}</button>`;
  return `<span class="chip fe-ask-file" data-size="sm"${pic ? ' data-pic' : ''}>${face}${acts}</span>`;
}
/** A picture Chrome cannot draw (HEIC, TIFF, or one that has gone) shows its icon instead. */
export const iconForBroken = (box: HTMLElement): void => box.addEventListener('error', e => {
  const img = e.target as HTMLElement;
  if (img.tagName !== 'IMG' || !img.closest('.fe-ask-file')) return;
  delete img.closest<HTMLElement>('.fe-ask-file')!.dataset.pic;
  img.outerHTML = UI_ICON.image;
}, true);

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
  iconForBroken(thread);
  const about = () => ({ name: now.subject, folder: now.isFolder() });
  const turnEl = (question: string, files: string[] = [], via = '') => {
    const turn = document.createElement('div');
    turn.className = 'fe-ask-turn';
    turn.innerHTML = `${via ? `<div class="fe-ask-via">${UI_ICON.opinion}<span>${esc(via)}</span></div>` : `<div class="fe-ask-qrow"><button type="button" class="btn" data-icon data-size="xs" data-act="edit" title="Edit and ask again" aria-label="Edit this question">${UI_ICON.edit}</button><div class="fe-ask-q">${esc(question)}</div></div>`}${files.length ? `<div class="fe-ask-qfiles">${files.map(f => fileChip(f)).join('')}</div>` : ''}${WORK_HTML}<div class="fe-ask-a fe-md"></div><button type="button" class="btn fe-ask-goon" data-size="sm" data-variant="outline" data-act="goon" title="Ask for the rest of it" hidden>${UI_ICON.next}Continue</button>
      <div class="fe-ask-foot2"><span class="fe-ask-meta"></span><span class="fe-ask-acts">
        ${via ? '' : `<button type="button" class="btn" data-icon data-size="xs" data-act="again" title="Ask again">${UI_ICON.refresh}</button>`}
        <button type="button" class="btn" data-icon data-size="xs" data-act="copy" title="Copy this answer">${UI_ICON.copy}</button>
        <button type="button" class="btn" data-icon data-size="xs" data-act="note" title="Save this answer to Notes">${UI_ICON.notes}</button>
        <button type="button" class="btn" data-icon data-size="xs" data-act="quote" title="Quote this answer into a chat">${UI_ICON.quote}</button>
        <button type="button" class="btn" data-icon data-size="xs" data-act="other" title="Ask another model to check this answer">${UI_ICON.opinion}</button></span></div>`;
    thread.appendChild(turn);
    o.added();
    return turn;
  };
  // An answer as it reads: a model's thinking goes into the line above what
  // it said. While it streams, the answer is drawn as markdown with any open
  // code fence closed, and the thinking as plain text.
  const paint = (turn: HTMLElement, text: string, done: boolean) => {
    const out = turn.querySelector<HTMLElement>('.fe-ask-a')!;
    const { thinking, answer } = splitThinking(text);
    answers.set(turn, answer);
    const follow = !done && atEnd();
    const offers = turnData.get(turn)?.offers !== false;
    workThought(turn, thinking, done);
    out.innerHTML = answerHtml(answer, done, offers, fileHref(now.key));
    // Each piece of the answer draws it again. Left to the next frame, a wide table would show unfitted first, and jump.
    out.querySelectorAll<HTMLTableElement>('table.fe-rz').forEach(fitColumns);
    if (done && offers) mountEdits(out, answer, editHost(turn));
    if (follow) toEnd();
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
  // What arrives is followed only for a reader already at the bottom, so scrolling up to read stays put.
  const atEnd = () => { const sc = scroller(); return sc.scrollHeight - sc.scrollTop - sc.clientHeight < 80; };
  // The chat changes width as it moves between the sidebar, the dock and the window, and its tables with it.
  let wide = 0;
  new ResizeObserver(() => { if (thread.clientWidth && thread.clientWidth !== wide) { wide = thread.clientWidth; refitColumns(thread); } }).observe(thread);
  // A turn that failed says why in plain words and offers to ask again.
  const asks = new WeakMap<HTMLElement, { intent: string; question?: string } & TurnOpts>();
  const paintError = (turn: HTMLElement, code: string, message: string, keep = false) => {
    const canned = LLM_ERROR_TEXT[code];
    const follow = atEnd();
    const why = canned && message && message !== canned && code !== 'server_down' ? `${canned} (${message})` : canned ?? (message || 'The model did not answer.');
    const card = `<div class="fe-ask-err">${UI_ICON.info}<span>${esc(why)}</span><button type="button" class="btn" data-size="sm" data-variant="outline" data-act="retry" title="Ask this again">${UI_ICON.refresh}Retry</button>${code === 'server_down' && !onPhone() ? `<button type="button" class="btn" data-size="sm" data-variant="outline" data-act="start" title="Start the model, then ask again">${UI_ICON.power}Start</button>` : ''}${NOT_THE_MODEL.has(code) ? '' : `<button type="button" class="btn" data-size="sm" data-act="instead" title="Ask a different one">${UI_ICON.bot}Another model</button>`}</div>`;
    if (!keep) workNone(turn);
    const out = turn.querySelector('.fe-ask-a')!;
    if (keep) out.insertAdjacentHTML('beforeend', card); else out.innerHTML = card;
    turn.querySelector('.fe-ask-meta')!.textContent = '';
    if (follow) toEnd();
  };
  /** A turn stopped before any words came. */
  const nothing = (turn: HTMLElement) => { workNone(turn); turn.querySelector('.fe-ask-a')!.textContent = NOTHING_SAID; };
  /** An answer has ended: say what went into it, who gave it, and offer the rest of one that was stopped. */
  const settle = (turn: HTMLElement, t: AskTurn, said: string[] = []) => {
    const follow = atEnd();
    workDone(turn, t, about(), said);
    turn.querySelector('.fe-ask-meta')!.textContent = t.error ? '' : turnMeta(t);
    turn.querySelector<HTMLElement>('.fe-ask-goon')!.hidden = !(t.stopped && t.a);
    if (follow) toEnd();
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
      if (t.stopped && !t.a) { nothing(el); continue; }
      paint(el, t.a, true);
      settle(el, t);
      if (t.error) paintError(el, t.error, '', true);
    }
  };
  return { answers, turnData, asks, turnEl, paint, paintError, nothing, settle, toEnd, clear, draw };
}
