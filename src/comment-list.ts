// The comments panel as drawn: the filters, the comment being written, and the
// threads, grouped by whether their words still stand where they did. What is
// being typed, and where the caret is, carries across a repaint.
import type { DocThread } from './notes';
import { draftHtml, iconBtn, threadHtml, type CardView, type Draft } from './comment-card';
import type { commentStore } from './comment-store';
import type { CommentsHost } from './comments-ui';
import { UI_ICON } from './control-icons';
import { emptyHtml } from './empty-state';
import { DISCLOSE } from './icons';
import type { PageLink } from './page-link';
import type { SourceSpan } from './comment-anchor';
import { esc } from './utils';

export type Filter = 'open' | 'me' | 'done' | 'all';
const FILTERS: { id: Filter; label: string; icon: string; hint: string }[] = [
  { id: 'open', label: 'Open', icon: UI_ICON.circle, hint: 'Threads still open' },
  { id: 'me', label: 'For me', icon: UI_ICON.at, hint: 'Threads waiting on you' },
  { id: 'done', label: 'Done', icon: UI_ICON.check, hint: 'Closed threads' },
  { id: 'all', label: 'All', icon: UI_ICON.stack, hint: 'Every thread' },
];
/** Whether an open thread waits on the owner: an agent spoke last, or someone mentioned them since they last spoke. */
export function forOwner(t: DocThread): boolean {
  if (t.status === 'done' || !t.comments.length) return false;
  const last = t.comments[t.comments.length - 1].author;
  if (last.kind === 'agent') return true;
  let mine = -1;
  t.comments.forEach((c, i) => { if (c.author.kind === 'human') mine = i; });
  return t.comments.slice(mine + 1).some(c => /(^|\s)@(user|owner)\b/i.test(c.text || ''));
}

/** Where the panel stands, as its parts share it. */
export interface CommentsState {
  filter: Filter;
  /** The open thread. */
  active: string;
  draft: Draft | null;
  /** The id of the comment being edited. */
  editing: string;
  dueOpen: string;
  /** What is waiting for new words: 'new' for the draft, else a thread's id. */
  picking: string;
  /** The page is asking for a spot, for a new comment or for one being moved. */
  armed: boolean;
  /** A selection seen just before a press in the panel, which may clear it. */
  held: SourceSpan | null;
  /** Why an Accept did not apply, shown under that suggestion's own buttons. */
  refused: { id: string; text: string } | null;
  /** The page the marks are on, when this panel cannot reach into it. */
  link: PageLink | null;
}

export interface ListParts {
  store: ReturnType<typeof commentStore>;
  /** Unsent text per box, and the room given to each. */
  typed: Map<string, string>; roomy: Map<string, string>;
  said(src: string): string;
  placeOf(t: DocThread): DocThread['place'];
  /** Put away the names offered while typing. */
  closeWords(): void;
}

export function commentList(o: CommentsHost, ui: CommentsState, d: ListParts): { paint(): void; visible(): DocThread[] } {
  const { store, typed, roomy, said, placeOf } = d;
  const visible = () => store.threads.filter(t =>
    ui.filter === 'all' ? true : ui.filter === 'done' ? t.status === 'done' : ui.filter === 'me' ? forOwner(t) : t.status !== 'done');

  const noneHtml = () => store.threads.length
    ? emptyHtml('filtered', 'Nothing here', { icon: UI_ICON.comment, actions: [{ a: 'show-all', label: 'Show all', title: 'Show every thread, open and done' }] })
    : emptyHtml('empty', 'No comments yet', { icon: UI_ICON.comment, hintHtml: o.local ? 'Pick a spot,<br>then click or drag a box' : ui.link ? 'Select words on the page,<br>or pick a spot' : document.documentElement.classList.contains('bfb-web') ? 'Select some text,<br>then tap Comment' : 'Select some text,<br>then press <kbd>c</kbd>' });

  // Which boxes are on screen now; text typed in a box that is going away is not kept.
  const wanted = (id: string) => id === 'new' ? !!ui.draft : id.startsWith('edit:') ? ui.editing === id.slice(5) : true;   // a reply waits for its thread to reopen

  const paint = () => {
    // Keep what was being typed, and where, across the repaint.
    const ae = document.activeElement as HTMLTextAreaElement | null;
    const focus = ae && o.box.contains(ae) && ae.dataset.for ? { id: ae.dataset.for, s: ae.selectionStart, e: ae.selectionEnd } : null;
    o.box.querySelectorAll<HTMLTextAreaElement>('textarea[data-for]').forEach(ta => {
      const id = ta.dataset.for!;
      if (ta.value && wanted(id)) typed.set(id, ta.value); else typed.delete(id);
      if (ta.style.minHeight && wanted(id)) roomy.set(id, ta.style.minHeight); else roomy.delete(id);
    });
    const listTop = o.box.querySelector('.fe-cm-list')?.scrollTop ?? 0;
    const root = o.root();
    if (!root) {
      o.box.innerHTML = emptyHtml('empty', 'Comments are saved beside this file', { icon: UI_ICON.lock, actions: [{ a: 'allow', label: 'Allow this folder', title: 'Let comments be written in this folder' }] });
      return;
    }
    if (!store.loaded) { o.box.innerHTML = emptyHtml('loading', 'Loading comments…'); return; }
    if (store.failed) { o.box.innerHTML = emptyHtml('failed', 'Comments could not be read', { icon: UI_ICON.info, hint: store.failed, actions: [{ a: 'retry', label: 'Try again', title: 'Read the comments again' }] }); return; }
    const v: CardView = { active: ui.active, editing: ui.editing, dueOpen: ui.dueOpen, picking: ui.picking, draft: ui.draft, refused: ui.refused, typed, roomy, text: o.text, said, placeOf, onPage: id => ui.link?.state(id) ?? 'unknown' };
    const list = visible();
    const groups: [string, DocThread[]][] = ui.filter === 'done' || ui.filter === 'all'
      ? [['', list]]
      : [['', list.filter(t => t.place.state === 'anchored' || t.place.state === 'ambiguous' || t.place.state === 'page' || t.place.state === 'doc')],
         ['Moved', list.filter(t => t.place.state === 'moved')],
         ['Words gone', list.filter(t => t.place.state === 'detached')]];
    const done = ui.filter === 'open' ? store.threads.filter(t => t.status === 'done') : [];
    const count = (f: Filter) => store.threads.filter(t => f === 'all' ? true : f === 'done' ? t.status === 'done' : f === 'me' ? forOwner(t) : t.status !== 'done').length;
    o.box.innerHTML = `
      <div class="fe-cm-top">
        <div class="fe-cm-filters" role="tablist">${FILTERS.map(f => `<button type="button" role="tab" data-f="${f.id}" class="${f.id === ui.filter ? 'on' : ''}" aria-selected="${f.id === ui.filter}" title="${f.hint}">${f.icon}<span class="fe-cm-fl">${f.label}</span><span class="fe-cm-fn">${count(f.id) || ''}</span></button>`).join('')}</div>
        ${iconBtn('whole', UI_ICON.file, 'Comment on the whole document')}
        ${list.length ? iconBtn('brief-all', UI_ICON.bot, 'Copy the threads shown as a brief') : ''}
      </div>
      <div class="fe-cm-list">
        ${draftHtml(v)}
        ${store.notes.map(n => `<p class="fe-cm-note">${esc(n)}</p>`).join('')}
        ${list.length || ui.draft ? '' : noneHtml()}
        ${groups.filter(([, ts]) => ts.length).map(([name, ts]) => `${name ? `<h4 class="sect fe-cm-group" data-level="group">${name} <span>${ts.length}</span></h4>` : ''}${ts.map(t => threadHtml(t, v)).join('')}`).join('')}
        ${done.length ? `<details class="fe-cm-done"${done.some(t => t.id === ui.active) ? ' open' : ''}><summary class="sect fe-cm-group" data-level="group">${DISCLOSE}Done <span>${done.length}</span></summary>${done.map(t => threadHtml(t, v)).join('')}</details>` : ''}
      </div>
      <div class="fe-cm-ac" role="listbox" hidden></div>`;
    o.box.querySelector('.fe-cm-list')!.scrollTop = listTop;
    d.closeWords();
    if (focus) {
      const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="${CSS.escape(focus.id)}"]`);
      if (ta) { ta.focus({ preventScroll: true }); ta.setSelectionRange(focus.s, focus.e); }
    }
  };
  return { paint, visible };
}
