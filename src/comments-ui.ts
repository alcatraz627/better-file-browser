// The comments panel: every thread on a file in the rail beside its text, and
// what can be done with one. Select words and press `c` to start a thread. The
// parts: the cards (comment-card.ts), the marks on the page (comment-marks.ts),
// choosing words (comment-words.ts), names while typing (comment-complete.ts),
// handing a thread to an agent (comment-send.ts), the panel as drawn
// (comment-list.ts), writing (comment-writing.ts), moving a comment to other words
// (comment-placing.ts), and the host, which owns where each comment sits (comment-store.ts).
// Spec: .claude/specs/bfb-docs.md.
import type { Place } from './comment-card';
import { agentPeers, wireCompletion } from './comment-complete';
import { pageMarks } from './comment-marks';
import { commentStore } from './comment-store';
import { selectionTools } from './comment-words';
import { openSendMenu, type SendParts } from './comment-send';
import type { DocThread, CommentAuthor } from './notes';
import { spotOf, withSpot } from './utils';
import { copyWithCheck } from './copy-done';
import { growFrom, pulse, reduced } from './motion';
import { visibleOf, sourceSpan, rawSpan } from './comment-anchor';
import { watch } from './watch';
import { linkPage, type PageLink, type PagePlace } from './page-link';
import { readable } from './page-anchor';
import { commentList, type Filter, type CommentsState } from './comment-list';
import { commentKeys, commentWriting } from './comment-writing';
import { commentPlacing } from './comment-placing';
import { wireCommentPictures } from './comment-pictures';

/** What a page link calls back with: a place to comment on, a thread to open, and picking starting or stopping. */
export interface LinkHands { comment: (p: PagePlace) => void; open: (id: string) => void; picking: (on: boolean) => void }

export { visibleOf };
export { commentHtml } from './comment-card';
export { completions } from './comment-complete';
export { forOwner } from './comment-list';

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
  /** The thread whose words are at this point of the window, or ''. */
  at(x: number, y: number): string;
  /** Whether a thread is being looked at or a comment written, which Esc lets go of. */
  held(): boolean;
  /** Stop asking the page for a spot; false when it was not asking. */
  stopPicking(): boolean;
  /** Start a comment on the words selected on the rendered page; false when none are. */
  fromSelection(): boolean;
}

export type CommentAction = 'comment' | 'reply' | 'panel' | 'next' | 'prev' | 'clear' | 'link' | 'brief' | 'send' | 'due' | 'attach';

export interface CommentsHost {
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
  /** The page started or stopped asking for a spot, for the button that starts it. */
  picking?: (on: boolean) => void;
  /** Marks drawn by this page itself rather than a web page, such as pins on a picture (picture-link.ts). */
  local?: (h: LinkHands) => PageLink;
}

export function mountComments(o: CommentsHost): CommentsPanel {
  const { signal } = o;
  const hash = () => signal ? '' : spotOf(location.hash);
  const ui: CommentsState = { filter: 'open', active: '', draft: null, editing: '', dueOpen: '', picking: '', armed: false, held: null, refused: null, link: null };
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
    taken: () => writing.restore(), draw: () => { paint(); redraw(); o.changed(); },
  });
  const openFromPage = (id: string) => { o.reveal(); focusThread(id, false); o.changed(); };
  const marks = pageMarks({ page: o.page, text: o.text, signal, raw: o.raw, threads: () => store.threads, placeOf, active: () => ui.active, open: openFromPage });
  const words = selectionTools({ page: o.page, text: o.text, signal, view: o.view, raw: o.raw, picking: () => !!ui.picking, use: () => useSelection(), cancel: () => { stopPick(); paint(); } });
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
  // A thread stands on the words of the file or on a spot of the page drawn from it.
  const said = (src: string) => ui.link ? readable(src) || src : visibleOf(src) || src;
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
  const accept = (t: DocThread, comment: string) => {
    ui.refused = null;
    return store.accept(t, comment, text => { ui.refused = { id: comment, text }; o.status(text); paint(); });
  };

  const { paint, visible } = commentList(o, ui, { store, typed, roomy, said, placeOf, closeWords: () => complete.close() });

  // Highlights and the per-block counts follow the rendered page.
  const redraw = () => {
    if (ui.link) ui.link.draw(store.threads.map(t => ({ t: { ...t, place: placeOf(t) }, look: t.id === ui.active ? 'on' : t.status === 'done' ? 'done' : 'open' })), ui.draft?.spot ? ui.link.markFor({ spot: ui.draft.spot, span: null }) : null);
    else marks.draw(ui.draft);
  };
  const showPlace = (t?: DocThread) => { if (!ui.link) marks.goTo(t); else if (t) ui.link.reveal(t.id); };

  const glide = (): ScrollBehavior => reduced() ? 'auto' : 'smooth';
  // `scroll` false: the reader picked the words on the page, so the page stays
  // put and the card in the panel glides into view and pulses once.
  const focusThread = (id: string, scroll = true) => {
    const opening = id !== ui.active;
    if (opening) stopPick();
    marks.hidePeek();
    const cardOf = () => o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`);
    const was = opening ? cardOf()?.offsetHeight ?? 0 : 0;
    ui.active = id; ui.dueOpen = ''; ui.editing = '';
    paint(); redraw();
    const card = o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`);
    if (!card) {   // filtered out: show everything so the thread is there
      ui.filter = 'all'; paint(); redraw();
    }
    const th = o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`);
    const behavior: ScrollBehavior = opening ? glide() : 'auto';
    const grown = th && opening ? growFrom(th, was) : Promise.resolve();
    if (th && opening && !scroll) pulse(th);
    th?.scrollIntoView({ block: 'nearest', behavior });
    // A long thread can run past the card: keep its reply box in sight, again once the card has finished growing.
    const replyInView = (how: ScrollBehavior) => o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"] textarea[data-for="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'nearest', behavior: how });
    replyInView(behavior);
    if (opening) void grown.then(() => { if (ui.active === id) replyInView(glide()); });
    const t = store.threads.find(x => x.id === id);
    if (scroll) showPlace(t);
    if (t && t.place.offset !== null) o.picked?.({ offset: t.place.offset, length: t.place.length });
    // While editing, a thread opened from its card takes the next key as a reply, never as an edit.
    if (o.editing?.()) o.box.querySelector<HTMLElement>('.fe-cm-th.on textarea[data-for]')?.focus({ preventScroll: true });
  };

  // ── Starting a thread from a selection on the page ───────────────────────
  // A selection seen just before a click in the panel, which may clear it. It
  // goes stale as soon as the reader is back on the page.
  o.page.addEventListener('pointerdown', () => { ui.held = null; }, { signal });

  const writing = commentWriting(o, ui, { store, words, typed, said, paint, redraw, load, focusThread: id => focusThread(id), stopPick: () => stopPick() });
  const { startDraft, cancelDraft, post, reply, startEdit, cancelEdit, saveEdit } = writing;
  const copy = (text: string, said: string, btn?: HTMLElement | null) => copyWithCheck(btn, text).then(ok => o.status(ok ? said : 'copy failed'));
  const threadLink = (id: string) => withSpot(o.remote ? o.href : location.href, '#c=' + encodeURIComponent(id));
  const copyBrief = (btn?: HTMLElement | null) => { const ts = visible(); return copy(agentBrief(o.path, o.href, ts), `${ts.length} thread${ts.length === 1 ? '' : 's'} copied as a brief for an agent`, btn); };
  const openDue = () => {
    ui.dueOpen = ui.active; paint();
    const inp = o.box.querySelector<HTMLInputElement>('.fe-cm-date');
    inp?.focus();
    try { inp?.showPicker(); } catch { /* not allowed here; the field still takes typing */ }
  };

  const { stopPick, takeSpot, heardPick, putOn, changeWords, stepSpot } = commentPlacing(o, ui, { store, words, writing, spot, placeOf, showPlace, paint, redraw, focusThread });

  const useSelection = () => { const s = words.selected(); if (!s) return; if (ui.picking) void putOn(ui.picking, s.span); else void startDraft(s.span); };

  o.box.addEventListener('pointerdown', e => {
    // Opening a card clears the page selection, so the one before it is kept for Attach.
    const s = words.selected();
    if (s) ui.held = s.span;
  });

  wireCommentPictures(o.box, typed, o.status);
  commentKeys(o, ui, writing, { complete, stopPick, paint, redraw, focusThread });

  o.box.addEventListener('submit', e => { e.preventDefault(); void post(); });
  o.box.addEventListener('change', e => {
    const inp = e.target as HTMLInputElement;
    if (inp.dataset.a === 'due-in' && ui.active) { ui.dueOpen = ''; void write([{ op: 'due', thread: ui.active, due: inp.value || undefined }], 'Due date'); }
  });

  o.box.addEventListener('click', async e => {
    const el = e.target as HTMLElement;
    const f = el.closest<HTMLElement>('[data-f]')?.dataset.f as Filter | undefined;
    if (f) { ui.filter = f; paint(); redraw(); return; }
    const act = el.closest<HTMLElement>('[data-a]');
    const a = act?.dataset.a;
    if (a === 'allow') { if (await o.allow()) { store.forget(); paint(); void load(); } return; }
    if (a === 'retry') { store.forget(); paint(); void load(); return; }
    if (a === 'show-all') { ui.filter = 'all'; paint(); redraw(); return; }
    if (a === 'cancel') { cancelDraft(); return; }
    if (a === 'post') { e.preventDefault(); void post(); return; }
    if (a === 'brief-all') { void copyBrief(act); return; }
    if (a === 'whole') { void startDraft({ start: -1, end: -1, block: false, whole: true }); return; }
    if (a === 'attach') { changeWords(); return; }
    if (a && ui.active) {
      const v = act!.dataset.v ?? '';
      const t = store.threads.find(x => x.id === ui.active);
      if (a === 'reply') { void reply(ui.active); return; }
      if (a === 'done' || a === 'reopen') { void reply(ui.active, true); return; }
      if (a === 'send-agent' && t) { void openSendMenu(act!, t, sending); return; }
      if (a === 'untag') { void write([{ op: 'untag', thread: ui.active, tags: [v] }], 'Tag'); return; }
      if (a === 'undue') { void write([{ op: 'due', thread: ui.active }], 'Due date'); return; }
      if (a === 'del') {
        const thread = ui.active, text = t?.comments.find(c => c.id === v)?.text ?? '';
        const back = () => void write([{ op: 'undelete', thread, comment: v, text }], 'Comment').then(r => { if (r) focusThread(thread); });
        void write([{ op: 'delete', thread, comment: v }], 'Delete').then(r => { if (r) o.toast?.('Comment deleted', 8000, { label: 'Undo', run: back }); });
        return;
      }
      if (a === 'edit') { startEdit(v); return; }
      if (a === 'edit-cancel') { cancelEdit(); return; }
      if (a === 'edit-save') { void saveEdit(v); return; }
      if (a === 'due') { openDue(); return; }
      if (a === 'reject') { void write([{ op: 'decide', thread: ui.active, comment: v, state: 'rejected' }], 'Reject'); return; }
      if (a === 'accept' && t) { void accept(t, v); return; }
      if (a === 'link') { void copy(threadLink(ui.active), 'Link to this thread copied', act); return; }
      if (a === 'brief' && t) { void copy(agentBrief(o.path, o.href, [t]), 'Thread copied as a brief for an agent', act); return; }
      if (a === 'spot' && t) { stepSpot(t, Number(v)); return; }
      if (a === 'spot-keep' && t) { const p = placeOf(t); void putOn(t.id, { start: p.offset!, end: p.offset! + p.length, block: false }); return; }
    }
    if (el.closest('a, textarea, input, .fe-cm-tools, .fe-cm-ac, .fe-cm-new, button')) return;
    const th = el.closest<HTMLElement>('.fe-cm-th[data-id]');
    if (th && th.dataset.id !== ui.active) focusThread(th.dataset.id!);
  });

  // A click on highlighted words, or on a block's count, opens that thread.
  o.page.addEventListener('click', e => {
    const me = e as MouseEvent;
    const counted = marks.countAt(me);
    if (counted) { openFromPage(counted); return; }
    if (ui.picking || window.getSelection()?.toString()) return;
    const id = marks.at(me.clientX, me.clientY);
    if (id) { openFromPage(id); return; }
    // A click away lets go of the lit words, as it does for a selection. Words being written keep them.
    if ((!ui.active && !ui.draft) || (me.target as Element).closest('a, button, summary, input')) return;
    if ([...o.box.querySelectorAll<HTMLTextAreaElement>('textarea[data-for]')].some(ta => ta.value.trim())) return;
    if (ui.draft) cancelDraft();
    ui.active = ''; paint(); redraw();
  }, { signal });

  // The host is asked to place the comments again only when they or the document changed; runs while editing too.
  const unwatch = watch(async live => {
    if (ui.link && o.reread) { ui.link.keepPlace(); await o.reread(); }
    if (await store.moved() && live()) await load();
  }, { pause: store.unsettled });

  // Open threads with a place, in document order (the host sorts them so).
  const placed = () => store.threads.filter(t => t.status !== 'done' && (t.place.offset !== null || t.place.state === 'page'));
  const step = (dir: 1 | -1) => {
    const list = placed();
    if (!list.length) return;
    const i = list.findIndex(t => t.id === ui.active);
    const next = list[i === -1 ? (dir === 1 ? 0 : list.length - 1) : (i + dir + list.length) % list.length];
    o.reveal();
    focusThread(next.id);
    o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(next.id)}"]`)?.focus({ preventScroll: true });
  };

  const act = (a: CommentAction): boolean => {
    if (a === 'panel') { o.toggle(); return true; }
    if (a === 'clear') {
      if (stopPick()) { paint(); return true; }
      if (!ui.active && !ui.draft) return false;
      if (ui.draft) cancelDraft(true);
      ui.active = ''; paint(); redraw();
      return true;
    }
    if (a === 'next' || a === 'prev') { step(a === 'next' ? 1 : -1); return placed().length > 0; }
    // The open thread's own actions; with none open they say how to get one.
    const open = store.threads.find(x => x.id === ui.active);
    if (a === 'attach' && ui.draft) { changeWords(); return true; }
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
      if (!ui.active) { o.status('Open a comment first, then copy its link'); return true; }
      void copy(threadLink(ui.active), 'Link to this thread copied', o.box.querySelector<HTMLElement>(`[data-a="link"]`));
      return true;
    }
    if (a === 'comment' && ui.link) { takeSpot(); return true; }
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
    if (!ui.active || !store.threads.some(t => t.id === ui.active && t.status !== 'done')) {
      if (!placed().length) { o.status('No open comments to reply to'); return true; }
      step(1);
    }
    o.reveal();
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="${CSS.escape(ui.active)}"]`);
    ta?.focus();
    ta?.scrollIntoView({ block: 'nearest' });
    return true;
  };

  if (o.remote || o.local) {
    const onPlace = (p: PagePlace) => {
      const place: Place = { start: p.span?.start ?? -1, end: p.span?.end ?? -1, block: false, spot: p.spot };
      if (ui.picking) void putOn(ui.picking, place); else void startDraft(place);
    };
    const hands: LinkHands = {
      comment: onPlace,
      open: openFromPage,
      picking: heardPick,
    };
    ui.link = o.remote ? linkPage({ target: o.remote, text: o.text, seen: () => paint(), ...hands }) : o.local!(hands);
  }
  signal?.addEventListener('abort', () => { writing.stow(); unwatch(); ui.link?.close(); words.remove(); marks.remove(); }, { once: true });
  paint();
  void load();
  return {
    act,
    redraw,
    open: () => store.threads.filter(t => t.status !== 'done').length,
    fromSelection: () => { if (ui.link) { ui.link.take(); return true; } const s = words.selected(); if (s) void startDraft(s.span); return !!s; },
    show: (id?: string) => { if (id) focusThread(id); else paint(); },
    marks: () => placed().filter(t => t.place.offset !== null).map(t => ({ id: t.id, offset: t.place.offset!, length: t.place.length })),
    at: marks.at,
    held: () => !!ui.active || !!ui.draft || !!ui.picking,
    stopPicking: () => { const was = stopPick(); if (was) paint(); return was; },
  };
}
