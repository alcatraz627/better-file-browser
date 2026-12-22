// Dragging a box over the listing picks every row or tile it touches, as a drag
// on a Mac desktop does. It starts on the empty part of a row or below the last
// one; a drag on a name still drags the link. Holding ⌘ or ⇧ adds to what is
// picked already.
import { bind } from './commands';
import { el, els } from './el';
import type { Listing } from './listing';
import { listingShown } from './main-surface';

const NOT_HERE = 'a, button, input, thead, .fe-tree-toggle, [draggable="true"], #fe-gallery';
const FAR_ENOUGH = 6;   // pixels before a press counts as a drag

export function initRowBand(listing: Listing): void {
  const { ls, sel } = listing, scroll = el('fe-scroll');
  bind('list-clear', () => sel.setSel(ls.selIdx), () => listingShown() && ls.selSet.size > 1);

  scroll.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.pointerType === 'touch' || (e.target as Element).closest(NOT_HERE)) return;
    const box = scroll.getBoundingClientRect();
    if (e.clientX > box.left + scroll.clientWidth) return;   // the scroll bar
    // Kept in the list's own coordinates, so the box stays put while the list scrolls under it.
    const x0 = e.clientX, y0 = e.clientY + scroll.scrollTop, had = e.metaKey || e.shiftKey ? new Set(ls.selSet) : new Set<number>();
    let band: HTMLElement | null = null, x = x0, y = e.clientY, timer = 0;
    const picked = new Set<number>();
    const paint = () => {
      const top = Math.min(y0 - scroll.scrollTop, y), left = Math.min(x0, x), right = Math.max(x0, x), bottom = Math.max(y0 - scroll.scrollTop, y);
      const shownTop = Math.max(top, box.top), shownBottom = Math.min(bottom, box.bottom);
      Object.assign(band!.style, { left: `${left}px`, top: `${shownTop}px`, width: `${right - left}px`, height: `${Math.max(0, shownBottom - shownTop)}px` });
      // A row scrolled away may no longer be drawn; it keeps the answer it had when it was.
      els<HTMLElement>('#fe-scroll [data-idx]').forEach(row => {
        const r = row.getBoundingClientRect(), i = Number(row.dataset.idx);
        if (!r.height || !sel.selectable(i)) return;
        if (r.top < bottom && r.bottom > top && r.left < right && r.right > left) picked.add(i); else picked.delete(i);
      });
      sel.pickSel([...had, ...picked]);
    };
    // Past the top or bottom edge the list moves on by itself.
    const creep = () => {
      const by = y < box.top + 12 ? -12 : y > box.bottom - 12 ? 12 : 0;
      if (by) { scroll.scrollTop += by; paint(); }
      timer = requestAnimationFrame(creep);
    };
    const move = (m: PointerEvent) => {
      ({ clientX: x, clientY: y } = m);
      if (!band) {
        if (Math.hypot(x - x0, y + scroll.scrollTop - y0) < FAR_ENOUGH) return;
        band = document.createElement('div');
        band.className = 'fe-band';
        (document.getElementById('fe') ?? document.body).append(band);
        document.documentElement.setAttribute('data-banding', '');
        getSelection()?.removeAllRanges();
        timer = requestAnimationFrame(creep);
      }
      paint();
    };
    const end = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      if (!band) return;
      cancelAnimationFrame(timer);
      band.remove();
      document.documentElement.removeAttribute('data-banding');
      // The click that ends the drag is not one on the row under it.
      const swallow = (c: MouseEvent) => { c.preventDefault(); c.stopPropagation(); };
      scroll.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => scroll.removeEventListener('click', swallow, true));
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  });
}
