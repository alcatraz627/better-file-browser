// The list of chats, wherever it shows: under the clock button in the sidebar
// and down the side of the chat window. It lists the chats about this file or
// folder, or every chat there is, and each can be opened, renamed or deleted
// from its row.
import { askYesNo } from './ask-yes-no';
import { allChats, chatModel, deleteChat, renameChat, starChat, type AskChat } from './ask-history';
import { segHtml, upgradeControls, type ValuedEl } from './controls';
import { UI_ICON } from './control-icons';
import { emptyHtml } from './empty-state';
import { llmRunning } from './llm';
import { flagPref } from './storage';
import { esc, whenText } from './utils';

export interface ChatRow { subject: string; chat: AskChat }
export interface ChatListParts {
  /** The chats about what the chat is about now. */
  here(): ChatRow[];
  /** What "here" is called: This file, This folder. */
  hereName(): string;
  /** How another file or folder reads from here; empty for this one. */
  place(subject: string): string;
  /** The chat on screen. */
  current(): string;
  open(subject: string, id: string): void;
  changed(subject: string, id: string, how: 'renamed' | 'deleted' | 'starred'): void;
}
export interface ChatList { paint(): void }

const everywhere = flagPref('bfb-ask-everywhere-v1', false);
// Enough to look through by eye; Find reaches the rest.
const SHOWN = 80;

/** The part of the list a chat falls in, and what is left to say about when it was. */
export function dayAndTime(at: number, now = new Date()): [day: string, time: string] {
  const text = whenText(at, now), named = /^(Today|Yesterday) (.+)$/.exec(text);
  if (named) return [named[1], named[2]];
  return [/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) /.test(text) ? 'This week' : 'Earlier', text];
}

/** Turn a title into a box to type in, until Enter or a click elsewhere keeps it, or Esc leaves it as it was. */
export function editTitle(at: HTMLElement, value: string, done: (title: string | null) => void): void {
  const box = document.createElement('input');
  box.className = 'tb fe-ask-rename';
  box.value = value;
  box.maxLength = 120;
  box.spellcheck = false;
  box.title = 'Enter saves · Esc cancels';
  box.setAttribute('aria-label', 'Chat title');
  box.dataset.ownEsc = '';
  at.hidden = true;
  at.after(box);
  let over = false;
  const end = (title: string | null) => {
    if (over) return;
    over = true;
    box.remove(); at.hidden = false;
    done(title);
  };
  box.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Enter') { e.preventDefault(); end(box.value); }
    else if (e.key === 'Escape') { e.preventDefault(); end(null); }
  });
  box.addEventListener('click', e => e.stopPropagation());
  box.addEventListener('blur', () => end(box.value));
  box.focus(); box.select();
}

export function mountChatList(host: HTMLElement, p: ChatListParts): ChatList {
  host.classList.add('fe-ask-list');
  host.innerHTML = `
    <div class="fe-ask-list-top">
      ${segHtml('', [{ value: 'here', label: '' }, { value: 'all', label: 'Everywhere' }], 'Which chats to list')}
      <input type="search" class="tb fe-ask-find" data-lead="search" placeholder="Find a chat" spellcheck="false" title="Find by title, question or file" aria-label="Find a chat">
    </div>
    <div class="fe-ask-rows"></div>`;
  const seg = host.querySelector<HTMLElement>('.fe-seg')!;
  seg.removeAttribute('id');
  const hereBtn = seg.querySelector<HTMLElement>('[data-v="here"]')!;
  hereBtn.classList.remove('ico');
  hereBtn.innerHTML = '<span></span>';
  upgradeControls(host);
  const which = seg as unknown as ValuedEl;
  const find = host.querySelector<HTMLInputElement>('.fe-ask-find')!;
  const rows = host.querySelector<HTMLElement>('.fe-ask-rows')!;

  function paint(): void {
    which.value = everywhere.get() ? 'all' : 'here';
    const name = p.hereName();
    hereBtn.querySelector('span')!.textContent = name;
    hereBtn.title = `Chats about ${name.toLowerCase()}`;
    const term = find.value.trim().toLowerCase();
    const list = (everywhere.get() ? allChats() : p.here())
      .filter(({ subject, chat }) => !term || `${chat.title}\n${subject}\n${chat.turns.map(t => t.q).join('\n')}`.toLowerCase().includes(term));
    // Starred chats first, under their own heading; the rest by day.
    const at = (r: ChatRow) => (r.chat.star ? 0 : 1);
    list.sort((a, b) => at(a) - at(b));
    const now = p.current();
    let day = '';
    rows.innerHTML = list.length ? list.slice(0, SHOWN).map(({ subject, chat: c }) => {
      const place = p.place(subject), model = chatModel(c), n = c.turns.length, [on, time] = c.star ? ['Starred', whenText(c.at)] : dayAndTime(c.at);
      const head = on === day ? '' : `<div class="sect" data-level="group">${esc(day = on)}</div>`;
      const facts = [place, time, model].filter(Boolean), star = c.star ? 'Take the star off' : 'Star: keep it on top';
      return `${head}<div class="row fe-ask-h${c.id === now ? ' on' : ''}"${c.star ? ' data-star' : ''} data-chat="${esc(c.id)}" data-subject="${esc(subject)}">
        <button type="button" class="fe-ask-h-open" data-title="${esc(c.title)}" title="${esc(c.title)} · ${n} question${n === 1 ? '' : 's'}"><span class="fe-ask-h-t"><i class="fe-ask-live" title="Answering"></i>${esc(c.title)}</span><span class="fe-ask-h-m">${facts.map(esc).join(' · ')}</span></button>
        <span class="fe-ask-h-acts"><button type="button" class="btn fe-ask-h-star" data-icon data-size="xs" title="${star}" aria-label="${star}">${UI_ICON.star}</button><button type="button" class="btn fe-ask-h-name" data-icon data-size="xs" title="Rename" aria-label="Rename this chat">${UI_ICON.rename}</button><button type="button" class="btn fe-ask-h-del" data-icon data-size="xs" data-tone="danger" title="Delete" aria-label="Delete this chat">${UI_ICON.trash}</button></span>
      </div>`;
    }).join('') + (list.length > SHOWN ? `<div class="fe-hint">${list.length - SHOWN} more</div>` : '')
      : emptyHtml('empty', term ? 'No chats match' : 'No chats yet', { inline: true });
    void llmRunning().then(jobs => {
      const live = new Set(jobs.map(j => j.job.chatId));
      rows.querySelectorAll<HTMLElement>('.fe-ask-h').forEach(r => r.classList.toggle('live', live.has(r.dataset.chat!)));
    });
  }
  seg.addEventListener('change', () => { everywhere.set(which.value === 'all'); paint(); });
  find.addEventListener('input', paint);
  find.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Escape' && find.value) { e.preventDefault(); find.value = ''; paint(); }
    if (e.key === 'ArrowDown') { e.preventDefault(); rows.querySelector<HTMLElement>('.fe-ask-h-open')?.focus(); }
  });
  rows.addEventListener('click', e => {
    const t = e.target as Element, row = t.closest<HTMLElement>('.fe-ask-h');
    if (!row) return;
    const subject = row.dataset.subject!, id = row.dataset.chat!;
    if (t.closest('.fe-ask-h-del')) {
      void askYesNo({ title: 'Delete chat?', yes: 'Delete chat', icon: UI_ICON.trash, danger: true, lasting: true }).then(yes => {
        if (!yes) return;
        deleteChat(subject, id);
        p.changed(subject, id, 'deleted');
        paint();
      });
    } else if (t.closest('.fe-ask-h-star')) {
      starChat(subject, id, !('star' in row.dataset));
      p.changed(subject, id, 'starred');
      paint();
    } else if (t.closest('.fe-ask-h-name')) {
      const open = row.querySelector<HTMLElement>('.fe-ask-h-open')!;
      editTitle(open, open.dataset.title!, title => {
        if (title !== null && title !== open.dataset.title) { renameChat(subject, id, title); p.changed(subject, id, 'renamed'); }
        paint();
      });
    } else if (t.closest('.fe-ask-h-open')) p.open(subject, id);
  });
  return { paint };
}
