// The comments panel: every thread on a file in the rail beside its text, and
// what can be done with one. Select words and press `c` to start a thread. The
// parts: the cards (comment-card.ts), the marks on the page (comment-marks.ts),
// choosing words (comment-words.ts), names while typing (comment-complete.ts),
// handing a thread to an agent (comment-send.ts), and the host, which owns where
// each comment sits (comment-store.ts).
// Spec: .claude/specs/bfb-docs.md.
import { draftHtml, iconBtn, threadHtml, type CardView, type Draft, type Place } from './comment-card';
import { agentPeers, wireCompletion } from './comment-complete';
import { pageMarks } from './comment-marks';
import { commentStore } from './comment-store';
import { selectionTools } from './comment-words';
import { openSendMenu, type SendParts } from './comment-send';
import { askYesNo } from './ask-yes-no';
import { type DocThread, type CommentAuthor, type CommentOp } from './notes';
import { esc, spotOf, withSpot } from './utils';
import { copyWithCheck } from './copy-done';
import { growFrom, collapseOut, riseIn, pulse, reduced } from './motion';
import { UI_ICON } from './control-icons';
import { visibleOf, sourceSpan, rawSpan, type SourceSpan } from './comment-anchor';
import { emptyHtml } from './empty-state';
import { DISCLOSE } from './icons';
import { watch } from './watch';
import { linkPage, type PageLink, type PagePlace } from './page-link';
import { readable } from './page-anchor';

/** What a page link calls back with: a place to comment on, a thread to open, and picking starting or stopping. */
export interface LinkHands { comment: (p: PagePlace) => void; open: (id: string) => void; picking: (on: boolean) => void }

export { visibleOf };
export { commentHtml } from './comment-card';
export { completions } from './comment-complete';

type Filter = 'open' | 'me' | 'done' | 'all';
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

/** Threads written up for an agent that has none of this page's context: what
 *  each one says, where it sits, and the bfb-docs commands that answer it. */
export function agentBrief(path: string, href: string, threads: DocThread[]): string {
  const name = (a: CommentAuthor) => a.kind === 'human' ? (a.name || 'owner') : (a.alias || 'agent');
  const one = threads.length === 1;
  const short = (id: string) => id.slice(0, 10);
  const head = [
    `${one ? 'Comment' : `${threads.length} comments`} on ${path}`,
    `Answer: bfb-docs comments reply|done ${path} <thread> "text"`,
    'The owner reads the drawn page, which has no line numbers: quote the words you mean.',
  ];
  const body = threads.map(t => {
    const where = t.place.state === 'doc' ? 'the whole document' : t.place.line !== null ? `line ${t.place.line}` : t.place.state === 'page' ? 'drawn by a script on the page' : t.place.nearLine ? `its words are gone, was near line ${t.place.nearLine}` : 'not found in the file';
    const spot = t.anchor.spot, said = spot?.text || t.anchor.exact;
    const meta = [short(t.id), where, t.status, ...(t.tags ?? []).map(g => '#' + g), t.due ? `due ${t.due}` : ''].filter(Boolean).join(' · ');
    const quote = said.length > 200 ? said.slice(0, 199) + '…' : said;
    return [
      '', meta,
      ...(t.anchor.whole ? [] : quote.split('\n').map(l => '> ' + l)),
      ...(spot?.kind === 'el' && spot.tag ? [`On <${spot.tag}>${spot.path ? ` at ${spot.path}` : ''}`] : []),
      ...t.comments.filter(c => !c.deleted).map(c => `${name(c.author)}: ${(c.text || '').trim()}`),
    ].join('\n');
  });
  const link = one ? [`\n${href.split('#')[0]}#c=${threads[0].id}`] : [];
  return [...head, ...body, ...link].join('\n') + '\n';
}

export interface CommentsPanel {
  /** The page re-rendered: draw the highlights and markers again. */
  redraw(): void;
  /** How many open threads the file has. */
  open(): number;
  /** Show the panel and the given thread. */
  show(threadId?: string): void;
  /** Open threads with a place in the text, in document order, for the editor's gutter. */
  marks(): { id: string; offset: number; length: number }[];
  /** Comment, reply, show the panel or move between threads; false when there was nothing to act on. */
  act(a: CommentAction): boolean;
  /** Whether a thread is being looked at or a comment written, which Esc lets go of. */
  held(): boolean;
  /** Start a comment on the words selected on the rendered page; false when none are. */
  fromSelection(): boolean;
}

export type CommentAction = 'comment' | 'reply' | 'panel' | 'next' | 'prev' | 'clear' | 'link' | 'brief' | 'send' | 'due' | 'attach';

export function mountComments(o: {
  page: HTMLElement; box: HTMLElement; href: string; path: string;
  root: () => string | null; rel: () => string; text: () => string;
  /** The rendered side of the editor while it shows the saved text, which can take a comment too. */
  view?: () => HTMLElement | null;
  allow: () => Promise<boolean>; status: (t: string) => void; changed: () => void;
  /** Show the rail on the Comments tab; show or hide it. */
  reveal: () => void; toggle: () => void;
  /** A short message with one action, for taking back marking a thread done. */
  toast?: (msg: string, ms?: number, action?: { label: string; run: () => void }) => void;
  /** A thread was opened from the panel (the editor selects its words). */
  picked?: (span: { offset: number; length: number }) => void;
  /** Whether the file is open in the editor, where an accepted edit would clash. */
  editing?: () => boolean;
  /** The file was rewritten by an accepted suggestion; show the new text. */
  edited?: (text: string) => void;
  /** The window of a web page this panel cannot reach into. Marks, picks and places then go by message (page-link.ts). */
  remote?: () => Window | null | undefined;
  /** Read such a page's file again and show it anew when it changed. */
  reread?: () => Promise<unknown>;
  /** Ends the panel. Given when it sits in a preview, whose address is not this file's. */
  signal?: AbortSignal;
  /** Whether the page shows the file as it is (Raw), one row a line, rather than drawn. */
  raw?: () => boolean;
  /** Marks drawn by this page itself rather than a web page, such as pins on a picture (picture-link.ts). */
  local?: (h: LinkHands) => PageLink;
}): CommentsPanel {
  const { signal } = o;
  const hash = () => signal ? '' : spotOf(location.hash);
  let filter: Filter = 'open';
  let active = '';
  let draft: Draft | null = null;
  let editing = '';   // the id of the comment being edited
  let dueOpen = '';
  let picking = '';   // what is waiting for new words: 'new' for the draft, else a thread's id
  // Unsent text per box ('new' for the composer, 'edit:<id>' for an edit), kept across repaints.
  const typed = new Map<string, string>();
  // Room given to a box with its grip, per box, kept the same way.
  const roomy = new Map<string, string>();
  // Which of several matching places a thread is being shown at, while its owner looks for the right one.
  const spot = new Map<string, number>();
  const placeOf = (t: DocThread) => {
    const i = spot.get(t.id), p = t.place;
    return i !== undefined && p.state === 'ambiguous' && p.places?.[i] !== undefined ? { ...p, offset: p.places[i] } : p;
  };
  const store = commentStore({
    href: o.href, root: o.root, rel: o.rel, text: o.text, status: o.status, editing: o.editing, edited: o.edited,
    taken: () => restoreTyped(), draw: () => { paint(); redraw(); o.changed(); },
  });
  const openFromPage = (id: string) => { o.reveal(); focusThread(id, false); o.changed(); };
  const marks = pageMarks({ page: o.page, text: o.text, signal, raw: o.raw, threads: () => store.threads, placeOf, active: () => active, open: openFromPage });
  const words = selectionTools({ page: o.page, text: o.text, signal, view: o.view, raw: o.raw, picking: () => !!picking, use: () => useSelection(), cancel: () => { stopPick(); paint(); } });
  let linked = hash().startsWith('#c=') ? decodeURIComponent(hash().slice(3)) : '';
  // Opened from the Comments lens: show the panel straight away, and open
  // the first open thread once the threads are in.
  let fromLens = hash() === '#comments';
  if (fromLens) setTimeout(() => o.reveal(), 0);
  // The same links followed while already on this page change only the hash.
  addEventListener('hashchange', () => {
    if (hash() === '#comments') { fromLens = true; o.reveal(); void load(); }
    else if (hash().startsWith('#c=')) { linked = decodeURIComponent(hash().slice(3)); void load(); }
  }, { signal });
  let link: PageLink | null = null;
  // A thread stands on the words of the file or on a spot of the page drawn from it.
  const said = (src: string) => link ? readable(src) || src : visibleOf(src) || src;
  const placeOp = (p: Pick<Place, 'start' | 'end' | 'spot' | 'whole'>) => p.whole ? { whole: true } : ({ ...(p.start >= 0 ? { start: p.start, end: p.end } : {}), ...(p.spot ? { spot: p.spot } : {}) });
  const peers = agentPeers();
  const complete = wireCompletion(o.box, () => store.threads, peers);

  const sending: SendParts = { path: o.path, root: o.root, rel: o.rel, peers, status: o.status, sent: ops => void write(ops, 'Send') };

  const load = async () => {
    if (!(await store.load())) return;
    // A #c= link opens its thread once the threads are in.
    const hit = linked && store.threads.find(t => t.id.startsWith(linked));
    if (hit) { linked = ''; o.reveal(); focusThread(hit.id); }
    const first = fromLens && (store.threads.find(t => t.status !== 'done' && t.place.offset !== null) ?? store.threads.find(t => t.status !== 'done'));
    if (first) { fromLens = false; focusThread(first.id); }
  };
  const write = store.write;
  // Why an Accept did not apply, shown under that suggestion's own buttons.
  let sugMsg: { id: string; text: string } | null = null;
  const accept = (t: DocThread, comment: string) => {
    sugMsg = null;
    return store.accept(t, comment, text => { sugMsg = { id: comment, text }; o.status(text); paint(); });
  };

  const visible = () => store.threads.filter(t =>
    filter === 'all' ? true : filter === 'done' ? t.status === 'done' : filter === 'me' ? forOwner(t) : t.status !== 'done');

  const noneHtml = () => store.threads.length
    ? emptyHtml('filtered', 'Nothing here', { icon: UI_ICON.comment, actions: [{ a: 'show-all', label: 'Show all', title: 'Show every thread, open and done' }] })
    : emptyHtml('empty', 'No comments yet', { icon: UI_ICON.comment, hintHtml: o.local ? 'Pick a spot,<br>then click or drag a box' : link ? 'Select words on the page,<br>or pick a spot' : 'Select some text,<br>then press <kbd>c</kbd>' });

  // Which boxes are on screen now; text typed in a box that is going away is not kept.
  const wanted = (id: string) => id === 'new' ? !!draft : id.startsWith('edit:') ? editing === id.slice(5) : true;   // a reply waits for its thread to reopen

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
    const v: CardView = { active, editing, dueOpen, picking, draft, refused: sugMsg, typed, roomy, text: o.text, said, placeOf, onPage: id => link?.state(id) ?? 'unknown' };
    const list = visible();
    const groups: [string, DocThread[]][] = filter === 'done' || filter === 'all'
      ? [['', list]]
      : [['', list.filter(t => t.place.state === 'anchored' || t.place.state === 'ambiguous' || t.place.state === 'page' || t.place.state === 'doc')],
         ['Moved', list.filter(t => t.place.state === 'moved')],
         ['Words gone', list.filter(t => t.place.state === 'detached')]];
    const done = filter === 'open' ? store.threads.filter(t => t.status === 'done') : [];
    const count = (f: Filter) => store.threads.filter(t => f === 'all' ? true : f === 'done' ? t.status === 'done' : f === 'me' ? forOwner(t) : t.status !== 'done').length;
    o.box.innerHTML = `
      <div class="fe-cm-top">
        <div class="fe-cm-filters" role="tablist">${FILTERS.map(f => `<button type="button" role="tab" data-f="${f.id}" class="${f.id === filter ? 'on' : ''}" aria-selected="${f.id === filter}" title="${f.hint}">${f.icon}<span class="fe-cm-fl">${f.label}</span><span class="fe-cm-fn">${count(f.id) || ''}</span></button>`).join('')}</div>
        ${iconBtn('whole', UI_ICON.file, 'Comment on the whole document')}
        ${list.length ? iconBtn('brief-all', UI_ICON.bot, 'Copy the threads shown as a brief') : ''}
      </div>
      <div class="fe-cm-list">
        ${draftHtml(v)}
        ${store.notes.map(n => `<p class="fe-cm-note">${esc(n)}</p>`).join('')}
        ${list.length || draft ? '' : noneHtml()}
        ${groups.filter(([, ts]) => ts.length).map(([name, ts]) => `${name ? `<h4 class="sect fe-cm-group" data-level="group">${name} <span>${ts.length}</span></h4>` : ''}${ts.map(t => threadHtml(t, v)).join('')}`).join('')}
        ${done.length ? `<details class="fe-cm-done"${done.some(t => t.id === active) ? ' open' : ''}><summary class="sect fe-cm-group" data-level="group">${DISCLOSE}Done <span>${done.length}</span></summary>${done.map(t => threadHtml(t, v)).join('')}</details>` : ''}
      </div>
      <div class="fe-cm-ac" role="listbox" hidden></div>`;
    o.box.querySelector('.fe-cm-list')!.scrollTop = listTop;
    complete.close();
    if (focus) {
      const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="${CSS.escape(focus.id)}"]`);
      if (ta) { ta.focus({ preventScroll: true }); ta.setSelectionRange(focus.s, focus.e); }
    }
  };

  // Highlights and the per-block counts follow the rendered page.
  const redraw = () => {
    if (link) link.draw(store.threads.map(t => ({ t: { ...t, place: placeOf(t) }, look: t.id === active ? 'on' : t.status === 'done' ? 'done' : 'open' })), draft?.spot ? link.markFor({ spot: draft.spot, span: null }) : null);
    else marks.draw(draft);
  };
  const showPlace = (t?: DocThread) => { if (!link) marks.goTo(t); else if (t) link.reveal(t.id); };

  const glide = (): ScrollBehavior => reduced() ? 'auto' : 'smooth';
  // `scroll` false: the reader picked the words on the page, so the page stays
  // put and the card in the panel glides into view and pulses once.
  const focusThread = (id: string, scroll = true) => {
    const opening = id !== active;
    if (opening) stopPick();
    marks.hidePeek();
    const cardOf = () => o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`);
    const was = opening ? cardOf()?.offsetHeight ?? 0 : 0;
    active = id; dueOpen = ''; editing = '';
    paint(); redraw();
    const card = o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`);
    if (!card) {   // filtered out: show everything so the thread is there
      filter = 'all'; paint(); redraw();
    }
    const th = o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`);
    const behavior: ScrollBehavior = opening ? glide() : 'auto';
    const grown = th && opening ? growFrom(th, was) : Promise.resolve();
    if (th && opening && !scroll) pulse(th);
    th?.scrollIntoView({ block: 'nearest', behavior });
    // A long thread can run past the card: keep its reply box in sight, again once the card has finished growing.
    const replyInView = (how: ScrollBehavior) => o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"] textarea[data-for="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'nearest', behavior: how });
    replyInView(behavior);
    if (opening) void grown.then(() => { if (active === id) replyInView(glide()); });
    const t = store.threads.find(x => x.id === id);
    if (scroll) showPlace(t);
    if (t && t.place.offset !== null) o.picked?.({ offset: t.place.offset, length: t.place.length });
    // While editing, a thread opened from its card takes the next key as a reply, never as an edit.
    if (o.editing?.()) o.box.querySelector<HTMLElement>('.fe-cm-th.on textarea[data-for]')?.focus({ preventScroll: true });
  };

  // ── Starting a thread from a selection on the page ───────────────────────
  // A selection seen just before a click in the panel, which may clear it. It
  // goes stale as soon as the reader is back on the page.
  let held: SourceSpan | null = null;
  o.page.addEventListener('pointerdown', () => { held = null; }, { signal });

  // Words typed in a comment box survive leaving the doc and coming back with Back.
  const typedKey = `bfb-cm-typed:${o.path}`;
  let restored = false;
  const restoreTyped = () => {
    if (restored) return;
    restored = true;
    try {
      const was = JSON.parse(sessionStorage.getItem(typedKey) ?? 'null') as { typed: [string, string][]; parked: [string, string][]; draft: Draft | null } | null;
      sessionStorage.removeItem(typedKey);
      if (!was) return;
      was.typed.forEach(([k, v]) => typed.set(k, v));
      was.parked.forEach(([k, v]) => parked.set(k, v));
      if (was.draft) { draft = was.draft; o.reveal(); }
    } catch { /* storage blocked or an old shape: nothing to bring back */ }
  };
  const stow = () => {
    o.box.querySelectorAll<HTMLTextAreaElement>('textarea[data-for]').forEach(ta => { if (ta.value) typed.set(ta.dataset.for!, ta.value); });
    if (!typed.size && !parked.size && !draft) return;
    try { sessionStorage.setItem(typedKey, JSON.stringify({ typed: [...typed], parked: [...parked], draft })); } catch { /* storage blocked */ }
  };
  window.addEventListener('pagehide', stow, { signal });

  // The caret goes after what is already written.
  const focusDraft = () => { const ta = o.box.querySelector<HTMLTextAreaElement>('textarea[data-for="new"]'); ta?.focus(); ta?.setSelectionRange(ta.value.length, ta.value.length); };
  const startDraft = async (span: Place) => {
    if (!o.root()) {
      if (!(await o.allow())) return;
      store.forget(); void load();
    }
    // A new selection is a new comment: nothing typed for an earlier one
    // carries over, except a draft put away with Esc on these same words.
    if (!draft || spanKey(draft) !== spanKey(span)) {
      typed.delete('new');
      const kept = parked.get(spanKey(span));
      if (kept !== undefined) typed.set('new', kept);
    }
    parked.delete(spanKey(span));
    draft = { ...span, quote: quoteOf(span) };
    active = ''; stopPick();
    window.getSelection()?.removeAllRanges();
    words.hide();
    o.reveal();
    paint(); redraw();
    o.box.querySelector<HTMLElement>('.fe-cm-new')?.scrollIntoView({ block: 'nearest' });
    focusDraft();
  };
  // Esc puts a typed comment away rather than throwing it out; selecting the
  // same words again brings it back, even after commenting on other words in
  // between. Cancel discards it.
  const parked = new Map<string, string>();
  const spanKey = (s: Place) => s.whole ? 'whole' : `${s.start}:${s.end}${s.spot ? `:${s.spot.kind}:${s.spot.path ?? s.spot.text}` : ''}`;
  const quoteOf = (s: Place) => s.whole ? '' : s.spot?.text || said(o.text().slice(s.start, s.end));
  const cancelDraft = (keep = false) => {
    // The box's own value: what was typed may not have been copied out yet.
    const raw = o.box.querySelector<HTMLTextAreaElement>('textarea[data-for="new"]')?.value ?? typed.get('new') ?? '';
    if (draft) {
      if (keep && raw.trim()) {
        parked.set(spanKey(draft), raw);
        o.status('Comment put away. Select the same words and press c to pick it up');
      } else parked.delete(spanKey(draft));
    }
    draft = null; typed.delete('new'); stopPick(); paint(); redraw();
  };
  const post = async () => {
    if (!draft) return;
    const d = draft;
    const ta = o.box.querySelector<HTMLTextAreaElement>('textarea[data-for="new"]');
    const text = (ta?.value ?? '').trim();
    if (!text) { ta?.focus(); return; }
    const r = await write([{ op: 'new', ...placeOp(d), text }], 'Comment');
    if (!r) return;
    draft = null; typed.delete('new');
    const id = r.results?.[0]?.thread;
    if (id) { if (filter === 'done') filter = 'open'; focusThread(id); } else paint();
  };
  // A reply; with `close`, also mark the thread done (or reopen it).
  const reply = async (id: string, close = false) => {
    const t = store.threads.find(x => x.id === id);
    if (!t) return;
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="${CSS.escape(id)}"]`);
    const text = (ta?.value ?? '').trim();
    const ops: CommentOp[] = [];
    const wasOpen = t.status !== 'done';
    if (close) ops.push({ op: t.status === 'done' ? 'reopen' : 'done', thread: id, text });
    else if (text) ops.push({ op: t.status === 'done' ? 'reopen' : 'reply', thread: id, text });
    if (!ops.length) { ta?.focus(); return; }
    if (ta) ta.value = '';   // the repaint after the write keeps no stale draft
    typed.delete(id);
    const seen = new Set(t.comments.map(c => c.id));
    // A thread marked done folds away out of the open list.
    const leaving = close && wasOpen && (filter === 'open' || filter === 'me') ? o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`) : null;
    // It folds first: the write repaints the list, which would cut the fold short.
    if (leaving) await collapseOut(leaving);
    if (!(await write(ops, 'Reply'))) { typed.set(id, text); paint(); return; }
    const fresh = store.threads.find(x => x.id === id)?.comments.filter(c => !seen.has(c.id)) ?? [];
    for (const c of fresh) { const el = o.box.querySelector<HTMLElement>(`.fe-cm-c[data-c="${CSS.escape(c.id)}"]`); if (el) riseIn(el); }
    // A thread marked done leaves the open list; it must not stay expanded in
    // the folded Done group, so the group closes and the focus moves on.
    if (close && wasOpen && (filter === 'open' || filter === 'me')) {
      active = ''; paint(); redraw();
      o.box.querySelector<HTMLElement>('.fe-cm-list > .fe-cm-th, .fe-cm-done > summary')?.focus({ preventScroll: true });
      // Undo reopens only a thread that is still done; one reopened by hand meanwhile stays as it is.
      o.toast?.('Marked done', 6000, { label: 'Undo', run: () => {
        if (store.threads.find(x => x.id === id)?.status !== 'done') { focusThread(id); return; }
        void reply(id, true).then(() => focusThread(id));
      } });
      return;
    }
    o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true });
  };
  const startEdit = (cid: string) => {
    editing = cid; paint();
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="edit:${CSS.escape(cid)}"]`);
    if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
  };
  const cancelEdit = () => { typed.delete('edit:' + editing); editing = ''; paint(); };
  const saveEdit = async (cid: string) => {
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="edit:${CSS.escape(cid)}"]`);
    const text = (ta?.value ?? '').trim();
    if (!text) { ta?.focus(); return; }
    if (await write([{ op: 'edit', thread: active, comment: cid, text }], 'Edit')) { typed.delete('edit:' + cid); editing = ''; paint(); }
  };
  const copy = (text: string, said: string, btn?: HTMLElement | null) => copyWithCheck(btn, text).then(ok => o.status(ok ? said : 'copy failed'));
  const threadLink = (id: string) => withSpot(o.remote ? o.href : location.href, '#c=' + encodeURIComponent(id));
  const copyBrief = (btn?: HTMLElement | null) => { const ts = visible(); return copy(agentBrief(o.path, o.href, ts), `${ts.length} thread${ts.length === 1 ? '' : 's'} copied as a brief for an agent`, btn); };
  const openDue = () => {
    dueOpen = active; paint();
    const inp = o.box.querySelector<HTMLInputElement>('.fe-cm-date');
    inp?.focus();
    try { inp?.showPicker(); } catch { /* not allowed here; the field still takes typing */ }
  };

  // Changing the words a comment sits on. With words already selected they are
  // used at once; with none, the page waits for a selection, and the button
  // over it (or Enter) puts the comment there. Esc leaves it where it was.
  const stopPick = () => {
    if (!picking) return;
    picking = ''; link?.stop(); words.stop();
  };
  const startPick = (what: string) => {
    picking = what; held = null;
    if (!link) words.ask();
    paint();
    if (link) link.take(); else o.page.focus({ preventScroll: true });
  };
  const putOn = async (what: string, span: Place) => {
    held = null;
    window.getSelection()?.removeAllRanges();
    stopPick();
    if (what === 'new') {
      if (!draft) return;
      draft = { ...span, quote: quoteOf(span) };
      paint(); redraw();
      focusDraft();
      return;
    }
    const had = store.threads.find(x => x.id === what), was = had?.place, spotWas = had?.anchor.spot;
    spot.delete(what);
    if (!(await write([{ op: 'attach', thread: what, ...placeOp(span) }], 'place'))) return;
    focusThread(what);
    const back = was && was.offset !== null && was.state !== 'ambiguous' ? placeOp({ start: was.offset, end: was.offset + was.length, spot: spotWas }) : spotWas ? placeOp({ start: -1, end: -1, spot: spotWas }) : null;
    const before = o.text();
    o.toast?.('Comment moved', 6000, back ? { label: 'Undo', run: () => {
      if (o.text() !== before) { o.status('The file changed since, so the old place is gone'); return; }
      void write([{ op: 'attach', thread: what, ...back }], 'place').then(() => focusThread(what));
    } } : undefined);
  };
  const changeWords = () => {
    const what = draft ? 'new' : active;
    if (!what) return;
    if (picking) { stopPick(); paint(); return; }
    const span = held ?? words.selected()?.span;
    if (span) void putOn(what, span); else startPick(what);
  };
  // Step through the places the same words stand in, or settle on the one shown.
  const stepSpot = (t: DocThread, by: number) => {
    const all = t.place.places ?? [];
    if (!all.length) return;
    spot.set(t.id, (all.indexOf(placeOf(t).offset!) + by + all.length) % all.length);
    paint(); redraw(); showPlace(t);
  };

  const useSelection = () => { const s = words.selected(); if (!s) return; if (picking) void putOn(picking, s.span); else void startDraft(s.span); };

  o.box.addEventListener('pointerdown', e => {
    // Opening a card clears the page selection, so the one before it is kept for Attach.
    const s = words.selected();
    if (s) held = s.span;
  });

  o.box.addEventListener('keydown', e => {
    const el = e.target as HTMLElement;
    const ta = el.closest<HTMLTextAreaElement>('textarea[data-for]');
    if (ta) {
      if (complete.key(e, ta)) return;
      const id = ta.dataset.for!;
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (id === 'new') void post();
        else if (id.startsWith('edit:')) void saveEdit(id.slice(5));
        else void reply(id, e.shiftKey);
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault(); e.stopPropagation();
        if (id === 'new') cancelDraft(true);
        else if (id.startsWith('edit:')) cancelEdit();
        else { ta.blur(); o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true }); }
      }
      return;
    }
    if (el.closest('.fe-cm-new')) {
      if (e.key === 'Escape') { e.preventDefault(); cancelDraft(true); }
      else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); void post(); }
      return;
    }
    const th = el.closest<HTMLElement>('.fe-cm-th[data-id]');
    if (!th) return;
    if (el === th && (e.key === 'Enter' || e.key === ' ') && !e.metaKey) { e.preventDefault(); focusThread(th.dataset.id!); return; }
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && e.shiftKey) { e.preventDefault(); void reply(th.dataset.id!, true); return; }
    if (e.key === 'Escape' && active) {
      e.preventDefault(); e.stopPropagation();
      active = ''; paint(); redraw();
      o.page.focus({ preventScroll: true });
    }
  });

  o.box.addEventListener('submit', e => { e.preventDefault(); void post(); });
  o.box.addEventListener('change', e => {
    const inp = e.target as HTMLInputElement;
    if (inp.dataset.a === 'due-in' && active) { dueOpen = ''; void write([{ op: 'due', thread: active, due: inp.value || undefined }], 'Due date'); }
  });

  o.box.addEventListener('click', async e => {
    const el = e.target as HTMLElement;
    const f = el.closest<HTMLElement>('[data-f]')?.dataset.f as Filter | undefined;
    if (f) { filter = f; paint(); redraw(); return; }
    const act = el.closest<HTMLElement>('[data-a]');
    const a = act?.dataset.a;
    if (a === 'allow') { if (await o.allow()) { store.forget(); paint(); void load(); } return; }
    if (a === 'retry') { store.forget(); paint(); void load(); return; }
    if (a === 'show-all') { filter = 'all'; paint(); redraw(); return; }
    if (a === 'cancel') { cancelDraft(); return; }
    if (a === 'post') { e.preventDefault(); void post(); return; }
    if (a === 'brief-all') { void copyBrief(act); return; }
    if (a === 'whole') { void startDraft({ start: -1, end: -1, block: false, whole: true }); return; }
    if (a === 'attach') { changeWords(); return; }
    if (a && active) {
      const v = act!.dataset.v ?? '';
      const t = store.threads.find(x => x.id === active);
      if (a === 'reply') { void reply(active); return; }
      if (a === 'done' || a === 'reopen') { void reply(active, true); return; }
      if (a === 'send-agent' && t) { void openSendMenu(act!, t, sending); return; }
      if (a === 'untag') { void write([{ op: 'untag', thread: active, tags: [v] }], 'Tag'); return; }
      if (a === 'undue') { void write([{ op: 'due', thread: active }], 'Due date'); return; }
      if (a === 'del') {
        const thread = active;
        void askYesNo({ title: 'Delete comment?', yes: 'Delete comment', icon: UI_ICON.trash, danger: true, lasting: true }).then(yes => { if (yes) void write([{ op: 'delete', thread, comment: v }], 'Delete'); });
        return;
      }
      if (a === 'edit') { startEdit(v); return; }
      if (a === 'edit-cancel') { cancelEdit(); return; }
      if (a === 'edit-save') { void saveEdit(v); return; }
      if (a === 'due') { openDue(); return; }
      if (a === 'reject') { void write([{ op: 'decide', thread: active, comment: v, state: 'rejected' }], 'Reject'); return; }
      if (a === 'accept' && t) { void accept(t, v); return; }
      if (a === 'link') { void copy(threadLink(active), 'Link to this thread copied', act); return; }
      if (a === 'brief' && t) { void copy(agentBrief(o.path, o.href, [t]), 'Thread copied as a brief for an agent', act); return; }
      if (a === 'spot' && t) { stepSpot(t, Number(v)); return; }
      if (a === 'spot-keep' && t) { const p = placeOf(t); void putOn(t.id, { start: p.offset!, end: p.offset! + p.length, block: false }); return; }
    }
    if (el.closest('a, textarea, input, .fe-cm-tools, .fe-cm-ac, .fe-cm-new, button')) return;
    const th = el.closest<HTMLElement>('.fe-cm-th[data-id]');
    if (th && th.dataset.id !== active) focusThread(th.dataset.id!);
  });

  // A click on highlighted words, or on a block's count, opens that thread.
  o.page.addEventListener('click', e => {
    const me = e as MouseEvent;
    const counted = marks.countAt(me);
    if (counted) { openFromPage(counted); return; }
    if (picking || window.getSelection()?.toString()) return;
    const id = marks.at(me.clientX, me.clientY);
    if (id) { openFromPage(id); return; }
    // A click away lets go of the lit words, as it does for a selection. Words being written keep them.
    if ((!active && !draft) || (me.target as Element).closest('a, button, summary, input')) return;
    if ([...o.box.querySelectorAll<HTMLTextAreaElement>('textarea[data-for]')].some(ta => ta.value.trim())) return;
    if (draft) cancelDraft();
    active = ''; paint(); redraw();
  }, { signal });

  // The host is asked to place the comments again only when they or the document changed; runs while editing too.
  const unwatch = watch(async live => {
    if (link && o.reread) { link.keepPlace(); await o.reread(); }
    if (await store.moved() && live()) await load();
  }, { pause: store.unsettled });

  // Open threads with a place, in document order (the host sorts them so).
  const placed = () => store.threads.filter(t => t.status !== 'done' && (t.place.offset !== null || t.place.state === 'page'));
  const step = (dir: 1 | -1) => {
    const list = placed();
    if (!list.length) return;
    const i = list.findIndex(t => t.id === active);
    const next = list[i === -1 ? (dir === 1 ? 0 : list.length - 1) : (i + dir + list.length) % list.length];
    o.reveal();
    focusThread(next.id);
    o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(next.id)}"]`)?.focus({ preventScroll: true });
  };

  const act = (a: CommentAction): boolean => {
    if (a === 'panel') { o.toggle(); return true; }
    if (a === 'clear') {
      if (picking) { stopPick(); paint(); return true; }
      if (!active && !draft) return false;
      if (draft) cancelDraft(true);
      active = ''; paint(); redraw();
      return true;
    }
    if (a === 'next' || a === 'prev') { step(a === 'next' ? 1 : -1); return placed().length > 0; }
    // The open thread's own actions; with none open they say how to get one.
    const open = store.threads.find(x => x.id === active);
    if (a === 'attach' && draft) { changeWords(); return true; }
    if (a === 'send' || a === 'due' || a === 'attach') {
      if (!open) { o.status('Open a comment first'); return true; }
      o.reveal();
      if (a === 'send') { const b = o.box.querySelector<HTMLElement>('.fe-cm-th.on [data-a="send-agent"]'); if (b) void openSendMenu(b, open, sending); }
      else if (a === 'due') openDue();
      else changeWords();
      return true;
    }
    if (a === 'brief' && open) {
      void copy(agentBrief(o.path, o.href, [open]), 'Thread copied as a brief for an agent', o.box.querySelector<HTMLElement>('.fe-cm-th.on [data-a="brief"]'));
      return true;
    }
    if (a === 'brief') {
      if (!visible().length) return false;
      void copyBrief(o.box.querySelector<HTMLElement>('[data-a="brief-all"]'));
      return true;
    }
    if (a === 'link') {
      if (!active) { o.status('Open a comment first, then copy its link'); return true; }
      void copy(threadLink(active), 'Link to this thread copied', o.box.querySelector<HTMLElement>(`[data-a="link"]`));
      return true;
    }
    if (a === 'comment' && link) { link.take(); return true; }
    if (a === 'comment') {
      if (words.selected()) { useSelection(); return true; }
      const block = marks.readingBlock();
      if (!block) return false;
      const r = document.createRange();
      r.selectNodeContents(block);
      const span = o.raw?.() ? rawSpan(o.page, o.text(), r) : sourceSpan(o.page, o.text(), r);
      if (!span) { o.status('This part of the page cannot take a comment'); return true; }
      void startDraft(span);
      return true;
    }
    // Reply: the open thread's box, else the first thread from here on.
    if (!active || !store.threads.some(t => t.id === active && t.status !== 'done')) {
      if (!placed().length) { o.status('No open comments to reply to'); return true; }
      step(1);
    }
    o.reveal();
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="${CSS.escape(active)}"]`);
    ta?.focus();
    ta?.scrollIntoView({ block: 'nearest' });
    return true;
  };

  if (o.remote || o.local) {
    const onPlace = (p: PagePlace) => {
      const place: Place = { start: p.span?.start ?? -1, end: p.span?.end ?? -1, block: false, spot: p.spot };
      if (picking) void putOn(picking, place); else void startDraft(place);
    };
    const hands: LinkHands = {
      comment: onPlace,
      open: openFromPage,
      // The page says it stopped just before it says where; only a stop with nothing after it is a change of mind.
      picking: on => { if (!on && picking) { const was = picking; setTimeout(() => { if (picking === was) { picking = ''; paint(); } }, 80); } },
    };
    link = o.remote ? linkPage({ target: o.remote, text: o.text, seen: () => paint(), ...hands }) : o.local!(hands);
  }
  signal?.addEventListener('abort', () => { stow(); unwatch(); link?.close(); words.remove(); marks.remove(); }, { once: true });
  paint();
  void load();
  return {
    act,
    redraw,
    open: () => store.threads.filter(t => t.status !== 'done').length,
    fromSelection: () => { if (link) { link.take(); return true; } const s = words.selected(); if (s) void startDraft(s.span); return !!s; },
    show: (id?: string) => { if (id) focusThread(id); else paint(); },
    marks: () => placed().filter(t => t.place.offset !== null).map(t => ({ id: t.id, offset: t.place.offset!, length: t.place.length })),
    held: () => !!active || !!draft || !!picking,
  };
}
