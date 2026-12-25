// Comments as they show on the page: the commented words lit in place (the CSS
// Custom Highlight API adds no elements, so find and copy still work), a count
// beside each block that has some, and a small preview of a comment when the
// pointer rests on its words. A web page in a frame has its own (page-link.ts).
import { withoutPictures } from './comment-pictures';
import type { DocThread, ThreadPlace } from './notes';
import { rangeFor, rawRange, visibleOf, type SourceSpan } from './comment-anchor';
import { ago, who } from './comment-card';
import { UI_ICON } from './control-icons';
import { revealInTab } from './doc-tabs';
import { pulse, reduced } from './motion';
import { esc } from './utils';

export interface MarksParts {
  page: HTMLElement; text(): string; signal?: AbortSignal;
  /** Whether the page shows the file as it is, one row a line. */
  raw?(): boolean;
  threads(): DocThread[]; placeOf(t: DocThread): ThreadPlace;
  /** The open thread's id, or ''. */
  active(): string;
  /** Open a thread whose preview was clicked. */
  open(id: string): void;
}

export function pageMarks(p: MarksParts) {
  const blockSel = () => p.raw?.() ? '.fe-cl' : '[data-sl]';
  const ranges = new Map<string, Range>();
  let hovered = '';
  const lineOf = (text: string, off: number) => { let n = 1; for (let p = text.indexOf('\n'); p !== -1 && p < off; p = text.indexOf('\n', p + 1)) n++; return n; };
  const rangeOfSpan = (offset: number, length: number) => {
    const text = p.text();
    if (p.raw?.()) return rawRange(p.page, text, offset, offset + length);
    const src = text.slice(offset, offset + length);
    const line = lineOf(text, offset);
    return rangeFor(p.page, line, line + (src.match(/\n/g)?.length ?? 0), visibleOf(src), { text, start: offset });
  };

  const reg = (CSS as unknown as { highlights?: Map<string, unknown> }).highlights;
  const H = (window as unknown as { Highlight?: new (...r: Range[]) => unknown }).Highlight;
  // Highlights and the per-block counts follow the rendered page; a comment being written lights its own words.
  const draw = (draft: Pick<SourceSpan, 'start' | 'end'> | null) => {
    ranges.clear();
    p.page.querySelectorAll('[data-cm]').forEach(b => b.removeAttribute('data-cm'));
    // Open threads are tinted; done ones keep only a faint dashed underline,
    // so their words can still be found and opened without calling for attention.
    const all: Range[] = [], closed: Range[] = [];
    for (const t of p.threads()) {
      const at = p.placeOf(t);
      if (at.offset === null || at.line === null) continue;
      const r = rangeOfSpan(at.offset, at.length);
      if (!r) continue;
      ranges.set(t.id, r);
      if (t.status === 'done') { closed.push(r); continue; }
      all.push(r);
      const block = (r.startContainer.nodeType === 1 ? r.startContainer as Element : r.startContainer.parentElement)?.closest<HTMLElement>(blockSel());
      if (block) block.dataset.cm = String(Number(block.dataset.cm || 0) + 1);
    }
    if (reg && H) {
      reg.set('bfb-cm', new H(...all));
      reg.set('bfb-cm-done', new H(...closed));
      const on = draft ? rangeOfSpan(draft.start, draft.end - draft.start) : ranges.get(p.active());
      if (on) reg.set('bfb-cm-on', new H(on)); else reg.delete('bfb-cm-on');
      reg.delete('bfb-cm-hover'); hovered = '';
    }
  };

  // Bring a thread's words into view, or the block they used to stand in.
  const goTo = (t?: DocThread) => {
    const r = t && ranges.get(t.id);
    const block = !r && t?.place.near !== undefined ? rangeOfSpan(t.place.near, 1) : null;
    const to = r ?? block;
    if (!to) return;
    revealInTab(to.startContainer);
    const box = to.getBoundingClientRect(), pg = p.page.getBoundingClientRect();
    // The page glides there, so the reader sees where it went.
    if (box.top < pg.top + 40 || box.bottom > pg.bottom - 40) {
      p.page.scrollBy({ top: box.top - pg.top - pg.height / 3, behavior: reduced() ? 'auto' : 'smooth' });
    }
    const el = block && (block.startContainer.nodeType === 1 ? block.startContainer as Element : block.startContainer.parentElement)?.closest<HTMLElement>(blockSel());
    if (el) pulse(el);
  };

  // The thread under the pointer: commented words darken a little on hover.
  const threadAt = (x: number, y: number) => {
    const pos = (document as unknown as { caretRangeFromPoint?: (x: number, y: number) => Range | null }).caretRangeFromPoint?.(x, y);
    if (!pos) return '';
    // Where an open thread and a done one share words, the open one answers.
    for (const [id, r] of [...ranges].sort(([a], [b]) => Number(isDone(a)) - Number(isDone(b)))) {
      try { if (r.isPointInRange(pos.startContainer, pos.startOffset)) return id; } catch { /* other document part */ }
    }
    return '';
  };
  const isDone = (id: string) => p.threads().find(t => t.id === id)?.status === 'done';
  // Resting on commented words for a few seconds shows the comment above them;
  // a click on it opens the thread, as a click on the words does.
  const PEEK_MS = 3000;
  const peekEl = document.createElement('div');
  peekEl.className = 'fe-cm-peek';
  peekEl.setAttribute('role', 'tooltip');
  peekEl.hidden = true;
  (p.page.closest('#fe') ?? document.body).appendChild(peekEl);
  let peekTimer = 0, peekGrace = 0;
  const hidePeek = () => { clearTimeout(peekTimer); clearTimeout(peekGrace); peekTimer = 0; peekEl.hidden = true; delete peekEl.dataset.id; };
  const showPeek = (id: string) => {
    const t = p.threads().find(x => x.id === id), r = ranges.get(id);
    if (!t || !r || id === p.active()) return;
    const first = t.comments.find(c => !c.deleted);
    if (!first) return;
    const more = t.comments.filter(c => !c.deleted).length - 1, said = withoutPictures(first.text || '');
    peekEl.innerHTML = `<div class="fe-cm-who"><b class="${first.author.kind}">${first.author.kind === 'agent' ? UI_ICON.ai : ''}${esc(who(first.author))}</b><time>${esc(ago(first.created))}</time></div>`
      + `<div class="fe-cm-peek-tx">${esc(said.slice(0, 220))}${said.length > 220 ? '…' : ''}</div>`
      + (more > 0 ? `<div class="fe-cm-peek-more">${more} more repl${more === 1 ? 'y' : 'ies'}</div>` : '');
    peekEl.dataset.id = id;
    peekEl.hidden = false;
    const at = r.getClientRects()[0] ?? r.getBoundingClientRect();
    const w = peekEl.offsetWidth, hgt = peekEl.offsetHeight;
    const left = Math.min(Math.max(8, at.left), innerWidth - w - 8);
    const top = at.top - hgt - 8 >= 8 ? at.top - hgt - 8 : at.bottom + 8;
    peekEl.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
  };
  // The pointer may cross plain text on its way up to the preview; it stays while the pointer is on it.
  const leaveSoon = () => { clearTimeout(peekGrace); peekGrace = window.setTimeout(() => { if (!peekEl.matches(':hover')) hidePeek(); }, 250); };
  peekEl.addEventListener('click', () => { const id = peekEl.dataset.id; hidePeek(); if (id) p.open(id); });
  peekEl.addEventListener('mouseenter', () => clearTimeout(peekGrace));
  peekEl.addEventListener('mouseleave', leaveSoon);
  p.page.addEventListener('scroll', hidePeek, { passive: true, signal: p.signal });

  let hoverFrame = 0;
  // Where the pointer last was over the page; a repaint can forget what was
  // hovered, so the preview asks again when its time comes.
  let pt: { x: number; y: number } | null = null;
  p.page.addEventListener('mousemove', e => {
    pt = { x: e.clientX, y: e.clientY };
    if (hoverFrame || !ranges.size) return;
    hoverFrame = requestAnimationFrame(() => {
      hoverFrame = 0;
      const id = threadAt(e.clientX, e.clientY);
      if (id === hovered || !reg || !H) return;
      hovered = id;
      const r = id && id !== p.active() ? ranges.get(id) : undefined;
      if (r) reg.set('bfb-cm-hover', new H(r));
      p.page.classList.toggle('fe-cm-pointing', !!r);
      clearTimeout(peekTimer);
      if (r) { clearTimeout(peekGrace); if (peekEl.dataset.id !== id) { peekEl.hidden = true; peekTimer = window.setTimeout(() => { if (pt && threadAt(pt.x, pt.y) === id) showPeek(id); }, PEEK_MS); } }
      else if (!peekEl.hidden) leaveSoon();
    });
  }, { signal: p.signal });
  p.page.addEventListener('mouseleave', () => {
    hovered = ''; pt = null; p.page.classList.remove('fe-cm-pointing'); clearTimeout(peekTimer);
    if (!peekEl.hidden) leaveSoon();
  }, { signal: p.signal });

  // With no words selected, a comment goes on the paragraph being read: the
  // one holding focus, else the first one showing at the top of the page.
  const readingBlock = (): HTMLElement | null => {
    const at = document.activeElement?.closest<HTMLElement>(blockSel());
    if (at && p.page.contains(at)) return at;
    const top = p.page.getBoundingClientRect().top + 8;
    return [...p.page.querySelectorAll<HTMLElement>(blockSel())]
      .find(b => !b.querySelector(blockSel()) && b.getBoundingClientRect().bottom > top && b.textContent!.trim()) ?? null;
  };

  return {
    draw, goTo, readingBlock, hidePeek,
    /** The open thread whose count, or line number in Raw, was clicked; '' when the click was elsewhere. */
    countAt(e: MouseEvent): string {
      const on = e.target as Element, block = on.closest<HTMLElement>('[data-cm]');
      if (!block || !(e.clientX > block.getBoundingClientRect().right - 4 || on.closest('.fe-cl-n'))) return '';
      return [...ranges].find(([k, r]) => !isDone(k) && block.contains(r.startContainer))?.[0] ?? '';
    },
    /** The thread whose words are at this point, or ''. */
    at: threadAt,
    remove: () => peekEl.remove(),
  };
}
