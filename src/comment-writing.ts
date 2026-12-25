// Writing comments: a new one on picked words, a reply, an edit. What was typed
// is kept when the page is left or a comment is put away, and comes back with it.
import type { Draft, Place } from './comment-card';
import type { wireCompletion } from './comment-complete';
import type { CommentsState } from './comment-list';
import type { commentStore } from './comment-store';
import type { selectionTools } from './comment-words';
import type { CommentsHost } from './comments-ui';
import type { CommentOp } from './notes';
import { asSaved, asWritten } from './comment-pictures';
import { collapseOut, riseIn } from './motion';

/** What the host is told about a place: the words, the spot on a page, or the whole document. */
export const placeOp = (p: Pick<Place, 'start' | 'end' | 'spot' | 'whole'>) => p.whole ? { whole: true } : ({ ...(p.start >= 0 ? { start: p.start, end: p.end } : {}), ...(p.spot ? { spot: p.spot } : {}) });

export interface WritingParts {
  store: ReturnType<typeof commentStore>; words: ReturnType<typeof selectionTools>;
  typed: Map<string, string>;
  said(src: string): string;
  paint(): void; redraw(): void; load(): Promise<void>;
  focusThread(id: string): void; stopPick(): void;
}

export function commentWriting(o: CommentsHost, ui: CommentsState, d: WritingParts) {
  const { store, typed, said, paint, redraw, focusThread } = d, { write } = store;
  // Words typed in a comment box survive leaving the doc and coming back with Back.
  const typedKey = `bfb-cm-typed:${o.path}`;
  let restored = false;
  const restore = () => {
    if (restored) return;
    restored = true;
    try {
      const was = JSON.parse(sessionStorage.getItem(typedKey) ?? 'null') as { typed: [string, string][]; parked: [string, string][]; draft: Draft | null } | null;
      sessionStorage.removeItem(typedKey);
      if (!was) return;
      was.typed.forEach(([k, v]) => typed.set(k, v));
      was.parked.forEach(([k, v]) => parked.set(k, v));
      if (was.draft) { ui.draft = was.draft; o.reveal(); }
    } catch { /* storage blocked or an old shape: nothing to bring back */ }
  };
  const stow = () => {
    o.box.querySelectorAll<HTMLTextAreaElement>('textarea[data-for]').forEach(ta => { if (ta.value) typed.set(ta.dataset.for!, ta.value); });
    if (!typed.size && !parked.size && !ui.draft) return;
    try { sessionStorage.setItem(typedKey, JSON.stringify({ typed: [...typed], parked: [...parked], draft: ui.draft })); } catch { /* storage blocked */ }
  };
  window.addEventListener('pagehide', stow, { signal: o.signal });

  // The caret goes after what is already written.
  const focusDraft = () => { const ta = o.box.querySelector<HTMLTextAreaElement>('textarea[data-for="new"]'); ta?.focus(); ta?.setSelectionRange(ta.value.length, ta.value.length); };
  const startDraft = async (span: Place) => {
    if (!o.root()) {
      if (!(await o.allow())) return;
      store.forget(); void d.load();
    }
    // A new selection is a new comment: nothing typed for an earlier one
    // carries over, except a draft put away with Esc on these same words.
    if (!ui.draft || spanKey(ui.draft) !== spanKey(span)) {
      typed.delete('new');
      const kept = parked.get(spanKey(span));
      if (kept !== undefined) typed.set('new', kept);
    }
    parked.delete(spanKey(span));
    ui.draft = { ...span, quote: quoteOf(span) };
    ui.active = ''; d.stopPick();
    window.getSelection()?.removeAllRanges();
    d.words.hide();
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
    if (ui.draft) {
      if (keep && raw.trim()) {
        parked.set(spanKey(ui.draft), raw);
        o.status('Comment put away. Select the same words and press c to pick it up');
      } else parked.delete(spanKey(ui.draft));
    }
    ui.draft = null; typed.delete('new'); d.stopPick(); paint(); redraw();
  };
  const post = async () => {
    if (!ui.draft) return;
    const d = ui.draft;
    const ta = o.box.querySelector<HTMLTextAreaElement>('textarea[data-for="new"]');
    const text = asSaved((ta?.value ?? '').trim());
    if (!text) { ta?.focus(); return; }
    const r = await write([{ op: 'new', ...placeOp(d), text }], 'Comment');
    if (!r) return;
    ui.draft = null; typed.delete('new');
    const id = r.results?.[0]?.thread;
    if (id) { if (ui.filter === 'done') ui.filter = 'open'; focusThread(id); } else paint();
  };
  // A reply; with `close`, also mark the thread done (or reopen it).
  const reply = async (id: string, close = false) => {
    const t = store.threads.find(x => x.id === id);
    if (!t) return;
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="${CSS.escape(id)}"]`);
    const text = asSaved((ta?.value ?? '').trim());
    const ops: CommentOp[] = [];
    const wasOpen = t.status !== 'done';
    if (close) ops.push({ op: t.status === 'done' ? 'reopen' : 'done', thread: id, text });
    else if (text) ops.push({ op: t.status === 'done' ? 'reopen' : 'reply', thread: id, text });
    if (!ops.length) { ta?.focus(); return; }
    if (ta) ta.value = '';   // the repaint after the write keeps no stale draft
    typed.delete(id);
    const seen = new Set(t.comments.map(c => c.id));
    // A thread marked done folds away out of the open list.
    const leaving = close && wasOpen && (ui.filter === 'open' || ui.filter === 'me') ? o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`) : null;
    // It folds first: the write repaints the list, which would cut the fold short.
    if (leaving) await collapseOut(leaving);
    if (!(await write(ops, 'Reply'))) { typed.set(id, asWritten(text)); paint(); return; }
    const fresh = store.threads.find(x => x.id === id)?.comments.filter(c => !seen.has(c.id)) ?? [];
    for (const c of fresh) { const el = o.box.querySelector<HTMLElement>(`.fe-cm-c[data-c="${CSS.escape(c.id)}"]`); if (el) riseIn(el); }
    // A thread marked done leaves the open list; it must not stay expanded in
    // the folded Done group, so the group closes and the focus moves on.
    if (close && wasOpen && (ui.filter === 'open' || ui.filter === 'me')) {
      ui.active = ''; paint(); redraw();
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
    ui.editing = cid; paint();
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="edit:${CSS.escape(cid)}"]`);
    if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
  };
  const cancelEdit = () => { typed.delete('edit:' + ui.editing); ui.editing = ''; paint(); };
  const saveEdit = async (cid: string) => {
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="edit:${CSS.escape(cid)}"]`);
    const text = asSaved((ta?.value ?? '').trim());
    if (!text) { ta?.focus(); return; }
    if (await write([{ op: 'edit', thread: ui.active, comment: cid, text }], 'Edit')) { typed.delete('edit:' + cid); ui.editing = ''; paint(); }
  };
  return { restore, stow, startDraft, focusDraft, quoteOf, cancelDraft, post, reply, startEdit, cancelEdit, saveEdit };
}

/** The keys of the panel: ⌘↩ sends what is being written, Esc puts it away, and a thread's card opens with Enter. */
export function commentKeys(o: CommentsHost, ui: CommentsState, writing: ReturnType<typeof commentWriting>, d: { complete: ReturnType<typeof wireCompletion>; stopPick(): boolean; paint(): void; redraw(): void; focusThread(id: string): void }): void {
  const { post, reply, saveEdit, cancelDraft, cancelEdit } = writing;
  o.box.addEventListener('keydown', e => {
    // Picking ends first, whatever is being written.
    if (e.key === 'Escape' && !e.isComposing && d.stopPick()) { e.preventDefault(); e.stopPropagation(); d.paint(); return; }
    const el = e.target as HTMLElement;
    const ta = el.closest<HTMLTextAreaElement>('textarea[data-for]');
    if (ta) {
      if (d.complete.key(e, ta)) return;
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
    if (el === th && (e.key === 'Enter' || e.key === ' ') && !e.metaKey) { e.preventDefault(); d.focusThread(th.dataset.id!); return; }
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && e.shiftKey) { e.preventDefault(); void reply(th.dataset.id!, true); return; }
    if (e.key === 'Escape' && ui.active) {
      e.preventDefault(); e.stopPropagation();
      ui.active = ''; d.paint(); d.redraw();
      o.page.focus({ preventScroll: true });
    }
  });
}
