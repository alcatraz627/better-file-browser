// What can be done with an answer: copy or quote it, or the part under the
// pointer, ask it again, or have another model check it.
import type { App } from './app';
import { allChats, chatsFor, dropTurn } from './ask-history';
import type { AskModel } from './ask-model';
import type { Redo } from './ask-redo';
import { bareLabel, quoteMarkdown, quoteTargets, secondOpinion, sendQuote } from './ask-quote';
import type { TurnOpts } from './ask-send';
import type { ChatNow, ChatView } from './ask-turns';
import { bind } from './commands';
import { UI_ICON } from './control-icons';
import { copyWithCheck } from './copy-done';
import { openLayer, type Layer } from './layer';
import { errorText } from './errors';
import { isRemote, llmWarm } from './llm';
import { esc } from './utils';

export interface MenuRow { label: string; sub?: string; icon: string; group?: string }
/** A menu of two-line rows under a button. */
export function menuOf(anchor: HTMLElement, head: string, rows: MenuRow[], onPick: (i: number) => void, keepOpen = false): HTMLElement {
  const menu = document.createElement('div');
  menu.className = 'fe-ctx fe-ask-qmenu';
  menu.innerHTML = `<div class="fe-ask-qmenu-h">${esc(head)}</div>` + rows.map((r, i) => `${r.group && r.group !== rows[i - 1]?.group ? `<div class="fe-dd-g">${esc(r.group)}</div>` : ''}<div class="row fe-ctx-item" data-i="${i}">${r.icon}<span class="fe-ask-qmenu-t"><span>${esc(r.label)}</span>${r.sub ? `<span class="fe-ask-qmenu-s">${esc(r.sub)}</span>` : ''}</span></div>`).join('');
  let layer: Layer | null = null;
  menu.addEventListener('click', e => {
    const row = (e.target as Element).closest<HTMLElement>('.fe-ctx-item');
    if (!row) return;
    if (!keepOpen) layer?.close('pick');
    onPick(Number(row.dataset.i));
    if (keepOpen) row.classList.toggle('on');
  });
  layer = openLayer(menu, { kind: 'popover', anchor, align: 'end', role: 'menu', label: head });
  return menu;
}

export interface ActionsHost {
  models: AskModel;
  ask(intent: string, question?: string, o?: TurnOpts): Promise<void>;
  /** Edit a question, ask it again, or have a stopped answer go on. */
  redo: Redo;
  /** Put a quote at the head of the question being typed. */
  quoteHere(md: string): void;
  /** A question put back in the box after it failed is being asked again: take it out, if it is still as it was. */
  takeBack(question: string): void;
}

export function answerActions(app: App, now: ChatNow, thread: HTMLElement, view: ChatView, o: ActionsHost): void {
  const { answers, asks, turnData } = view, { ask } = o;
  // Copy and Quote act on a selection in the chat first, then on the part
  // under the pointer (a paragraph, list or code block), then on a whole answer.
  const blkBar = document.createElement('div');
  blkBar.className = 'fe-ask-blk';
  blkBar.hidden = true;
  blkBar.innerHTML = `<button type="button" class="btn" data-icon data-size="xs" data-act="copy" title="Copy this part">${UI_ICON.copy}</button><button type="button" class="btn" data-icon data-size="xs" data-act="quote" title="Quote this part into a chat">${UI_ICON.quote}</button>`;
  thread.prepend(blkBar);
  let hoverBlock: HTMLElement | null = null;
  let hoverTurn: HTMLElement | null = null;
  const blockText = (b: HTMLElement) => (b.querySelector('pre')?.textContent ?? b.innerText).trim();
  const selected = () => {
    const s = getSelection();
    const text = s?.toString().trim() ?? '';
    return text && s!.anchorNode && thread.contains(s!.anchorNode) ? text : '';
  };
  thread.addEventListener('mouseover', e => {
    const t = e.target as Element;
    if (blkBar.contains(t)) return;
    hoverTurn = t.closest<HTMLElement>('.fe-ask-turn');
    const b = t.closest<HTMLElement>('.fe-ask-a > .fe-md > *');
    hoverBlock = b;
    blkBar.hidden = !b;
    // The block sits in its turn, and the turn in the thread; both are positioned.
    if (b) blkBar.style.top = `${b.offsetTop + hoverTurn!.offsetTop}px`;
  });
  thread.addEventListener('mouseleave', () => { hoverBlock = hoverTurn = null; blkBar.hidden = true; });
  const fromName = () => (app.fileMode ? app.fileName : now.subject);
  const copyText = (text: string, btn: HTMLElement) => { void copyWithCheck(btn, text).then(ok => { if (!ok) app.toast('Copy failed'); }); };
  // The quote menu: this chat first, then the chats of open tabs, then recent ones.
  let quoteLayer: Layer | null = null;
  const quote = (text: string, anchor: HTMLElement | null) => {
    if (!text) return;
    const md = quoteMarkdown(text, fromName());
    const targets = quoteTargets({ subject: now.key, chatId: now.chatId, title: now.turns[0]?.q ?? 'New chat' },
      app.strip.shown().map(t => t.path), allChats().slice(0, 30), chatsFor);
    const menu = document.createElement('div');
    menu.className = 'fe-ctx fe-ask-qmenu';
    menu.innerHTML = `<div class="fe-ask-qmenu-h">Quote into</div>` + targets.map((t, i) => `<div class="row fe-ctx-item" data-i="${i}" title="${esc(t.subject)}">${t.here ? UI_ICON.ai : UI_ICON.file}<span class="fe-ask-qmenu-t"><span>${esc(t.label)}</span><span class="fe-ask-qmenu-s">${esc(t.title)}</span></span></div>`).join('');
    menu.addEventListener('click', e => {
      const row = (e.target as Element).closest<HTMLElement>('.fe-ctx-item');
      if (!row) return;
      const t = targets[Number(row.dataset.i)];
      quoteLayer?.close('pick');
      if (t.here) { o.quoteHere(md); return; }
      sendQuote({ subject: t.subject, chatId: t.chatId, text: md, at: Date.now() });
      app.strip.go(t.subject, '#ask=' + encodeURIComponent(t.chatId));
    });
    const r = (anchor ?? hoverBlock ?? thread).getBoundingClientRect();
    quoteLayer = openLayer(menu, anchor ? { kind: 'popover', anchor, align: 'end', role: 'menu', label: 'Quote into' }
      : { kind: 'popover', place: 'point', point: { x: r.left + 12, y: r.top + 12 }, origin: thread, role: 'menu', label: 'Quote into' });
    menu.querySelector('.fe-ctx-item')?.classList.add('kb');
  };
  thread.addEventListener('click', e => {
    const btn = (e.target as Element).closest<HTMLElement>('[data-act]');
    if (!btn) return;
    const inBar = blkBar.contains(btn);
    const turn = btn.closest<HTMLElement>('.fe-ask-turn');
    if (btn.dataset.act === 'edit' && turn) { o.redo.edit(turn); return; }
    if (btn.dataset.act === 'again' && turn) { o.redo.again(turn); return; }
    if (btn.dataset.act === 'goon') { o.redo.goOn(); return; }
    if (btn.dataset.act === 'retry' && turn) { retry(turn); return; }
    if (btn.dataset.act === 'start' && turn) { void start(turn, btn); return; }
    if (btn.dataset.act === 'instead' && turn) { pickModel(btn, 'Ask another model', 'question', m => retry(turn, m.value)); return; }
    if (btn.dataset.act === 'other' && turn) { askOther(turn, btn); return; }
    const text = selected() || (inBar ? (hoverBlock ? blockText(hoverBlock) : '') : turn ? answers.get(turn) ?? '' : '');
    if (btn.dataset.act === 'copy') copyText(text, btn);
    else quote(text, btn);
  });
  // A failed question asked once more, of another model when one is named. One that got nothing back is asked in its own place.
  const retry = (turn: HTMLElement, model?: string) => {
    const a = asks.get(turn), t = turnData.get(turn);
    if (!a) return;
    if (t && !t.a) { dropTurn(now.key, now.chatId, t.at); now.turns = now.turns.filter(x => x.at !== t.at); turn.remove(); }
    if (a.question) o.takeBack(a.shown ?? a.question);
    void ask(a.intent, a.question, { ...a, files: t?.files ?? [], ...(model ? { model } : {}) });
  };
  // Start this Mac's model, then ask again.
  const start = async (turn: HTMLElement, btn: HTMLElement) => {
    btn.setAttribute('aria-busy', 'true');
    const r = await llmWarm(true, 90_000);
    btn.removeAttribute('aria-busy');
    o.models.recheck();
    if (!r.ok) { app.toast(errorText(r, 'Starting the model')); return; }
    if (turn.isConnected) retry(turn);
  };
  const pickModel = (anchor: HTMLElement, head: string, goes: string, then: (m: { value: string; label: string }) => void) => {
    const opts = o.models.options().filter(m => m.value);
    menuOf(anchor, head, opts.map(m => ({ label: m.label, group: m.group, sub: !isRemote(m.value) ? undefined : `Sends the ${goes} to ${m.value.startsWith('gpt:') ? 'OpenAI' : 'Google'}`, icon: isRemote(m.value) ? UI_ICON.info : UI_ICON.ai })), i => then(opts[i]));
  };
  // Another model checks an answer; its reply lands as a new turn.
  const askOther = (turn: HTMLElement, anchor: HTMLElement) => {
    const answer = answers.get(turn) ?? '';
    const asked = asks.get(turn);
    if (!answer || !asked) return;
    pickModel(anchor, 'Ask another model to check this', 'answer', m => {
      const label = bareLabel(m.label);
      const away = isRemote(m.value) ? `, sent to ${m.value.startsWith('gpt:') ? 'OpenAI' : 'Google'}` : '';
      void ask('qa', secondOpinion(asked.question ?? asked.shown ?? '', answer), { model: m.value, shown: `Second opinion from ${label}`, via: `Second opinion from ${label}${away}` });
    });
  };
  bind('ask-quote', () => quote(selected() || (hoverBlock ? blockText(hoverBlock) : hoverTurn ? answers.get(hoverTurn) ?? '' : ''), null),
    () => !!selected() || !!hoverBlock || !!hoverTurn);
}
