// Asking a question another way: edit it, ask it again, or have a stopped
// answer go on. The last question is replaced where it stands, with Undo. An
// earlier one goes on in a chat of its own, so nothing after it is lost.
import type { App } from './app';
import { chatsFor, dropTurn, forkChat, restoreTurn, type AskChat, type AskTurn } from './ask-history';
import type { TurnOpts } from './ask-send';
import type { ChatNow, ChatView } from './ask-turns';
import { UI_ICON } from './control-icons';
import { onKeys } from './docview';

export interface RedoHost {
  /** Whether a question can be sent at all now. */
  usable(): boolean;
  ask(intent: string, question?: string, own?: TurnOpts): Promise<void>;
  /** Send a typed question, where a leading @name picks its model. */
  send(text: string, own?: TurnOpts): void;
  openChat(c: AskChat): void;
  /** Open a chat again, when the one on screen may be about something else. */
  openAny(subject: string, id: string): void;
}
export interface Redo { edit(turn: HTMLElement): void; again(turn: HTMLElement, text?: string): void; goOn(): void }

export function redo(app: App, now: ChatNow, view: ChatView, o: RedoHost): Redo {
  const without = (at: number) => { now.turns = now.turns.filter(t => t.at !== at); };

  function again(turn: HTMLElement, text?: string): void {
    if (!o.usable()) { app.toast('Ask is off until the model runs'); return; }
    // An answer still coming is ended first, which files it as it stands.
    now.cancel?.();
    const t = view.turnData.get(turn), was = view.asks.get(turn);
    if (!t || !was) return;
    const key = now.key, id = now.chatId;
    if (now.turns[now.turns.length - 1]?.at === t.at) {
      dropTurn(key, id, t.at);
      without(t.at);
      turn.remove();
      if (t.a) app.toast(text === undefined ? 'Asked again' : 'Question changed', 8000, { label: 'Undo', run: () => putBack(key, id, t) });
    } else {
      o.openChat(forkChat(key, id, t.at, text ?? t.q));
      app.toast('Went on in a new chat', 8000, { label: 'Open the old one', run: () => o.openAny(key, id) });
    }
    const files = t.files ?? [];
    // One a button asked (Summarize) stays that, unless its words were changed.
    if (was.intent === 'qa' || (text !== undefined && text !== t.q)) o.send(text ?? t.q, { files });
    else void o.ask(was.intent, was.question, { files });
  }

  function putBack(key: string, id: string, t: AskTurn): void {
    if (now.key === key && now.chatId === id) now.cancel?.();
    const c = restoreTurn(key, id, t);
    if (c && now.key === key && now.chatId === id) o.openChat(c);
  }

  function edit(turn: HTMLElement): void {
    const bubble = turn.querySelector<HTMLElement>('.fe-ask-q'), t = view.turnData.get(turn);
    if (!bubble || !t || turn.querySelector('.fe-ask-edit')) return;
    const form = document.createElement('div');
    form.className = 'fe-ask-edit';
    form.innerHTML = `<textarea class="tb" rows="1" spellcheck="false" aria-label="Edit the question" data-own-esc></textarea>
      <span class="fe-ask-edit-b"><button type="button" class="btn" data-size="sm" data-do="no" title="Cancel (Esc)">${UI_ICON.close}Cancel</button><button type="button" class="btn" data-size="sm" data-variant="solid" data-do="ask" title="Ask (⌘↩)">${UI_ICON.send}Ask</button></span>`;
    const box = form.querySelector('textarea')!;
    box.value = t.q;
    const grow = () => { box.style.height = 'auto'; box.style.height = `${Math.min(box.scrollHeight + 2, 220)}px`; };
    const end = () => { form.remove(); bubble.hidden = false; };
    const send = () => { const text = box.value.trim(); if (!text || !o.usable()) return; end(); again(turn, text); };
    box.addEventListener('input', grow);
    onKeys(box, e => {
      e.stopPropagation();
      if (e.key === 'Escape') { e.preventDefault(); end(); }
      else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); send(); }
    });
    form.addEventListener('click', e => {
      const a = (e.target as Element).closest<HTMLElement>('[data-do]')?.dataset.do;
      if (a === 'no') end(); else if (a === 'ask') send();
    });
    bubble.hidden = true;
    bubble.after(form);
    grow();
    box.focus();
    box.setSelectionRange(box.value.length, box.value.length);
  }

  return { edit, again, goOn: () => { if (chatsFor(now.key).some(c => c.id === now.chatId)) void o.ask('continue', undefined, { files: [] }); } };
}
