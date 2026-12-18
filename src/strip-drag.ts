// Dragging a tab along the strip with the pointer. After a few pixels the tab follows
// the pointer and the tabs around it slide aside to show where it will land; the strip
// scrolls when the pointer reaches its ends, Esc puts the tab back, and letting go
// drops it. A tab stays among its own kind, pinned or not. A press that does not move
// is a click, and a middle click is not a drag at all.
import { startDrag } from './resize';
import { dragRange, dropIndex, type TabState } from './tabs';

/** How far the pointer goes before a press becomes a drag. */
const SLOP = 4;
/** How near an end of the strip the pointer scrolls it, and the most it scrolls in one frame. */
const EDGE = 32;
const SPEED = 14;

let cancelActive: (() => void) | null = null;

/** Esc puts a dragged tab back, ahead of the page's own keys. */
export function tabDragKeys(e: KeyboardEvent): boolean {
  if (e.key !== 'Escape' || !cancelActive) return false;
  e.preventDefault(); e.stopImmediatePropagation();
  cancelActive();
  return true;
}

export interface TabDragHost {
  state(): TabState;
  /** Put tab `id` where tab `toId` is. */
  move(id: string, toId: string): void;
}

export function wireTabDrag(strip: HTMLElement, host: TabDragHost): void {
  strip.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = e.target as Element;
    const tab = target.closest<HTMLElement>('.fe-tab[data-id]');
    if (!tab?.dataset.id || target.closest('button')) return;
    const tabs = [...strip.querySelectorAll<HTMLElement>('.fe-tab[data-id]')].filter(t => t.dataset.id);
    const list = host.state().list, from = tabs.indexOf(tab);
    if (from < 0 || tabs.length !== list.length || list[from].id !== tab.dataset.id) return;
    const [lo, hi] = dragRange(host.state(), tab.dataset.id);
    const rects = tabs.map(t => t.getBoundingClientRect());
    const centers = rects.map(r => r.left + r.width / 2);
    const gap = parseFloat(getComputedStyle(strip).columnGap) || 0;
    const step = rects[from].width + gap;
    const scroll0 = strip.scrollLeft, mine = rects[from];
    const pinned = list[from].pinned;
    let dx = 0, to = from, started = false, cancelled = false, frame = 0, push = 0;

    // The dragged tab follows the pointer, scroll included; the others make room.
    const place = () => {
      const ds = pinned ? 0 : strip.scrollLeft - scroll0;
      tab.style.transform = `translateX(${dx + ds}px)`;
      to = dropIndex(centers, lo, hi, centers[from] + dx + ds);
      tabs.forEach((t, i) => {
        if (i === from) return;
        const by = to > from && i > from && i <= to ? -step : to < from && i >= to && i < from ? step : 0;
        t.style.transform = by ? `translateX(${by}px)` : '';
      });
    };
    const scrolling = () => {
      if (!push || cancelled) { frame = 0; return; }
      strip.scrollLeft += push;
      place();
      frame = requestAnimationFrame(scrolling);
    };
    const reset = () => {
      cancelAnimationFrame(frame); frame = 0; push = 0;
      tabs.forEach(t => { t.style.transform = ''; t.classList.remove('drag'); });
      strip.classList.remove('dragging');
      cancelActive = null;
    };
    const begin = () => {
      started = true;
      tab.classList.add('drag');
      strip.classList.add('dragging');
      cancelActive = () => { cancelled = true; reset(); };
    };

    startDrag(e, 'grabbing', (mx, _my) => {
      if (cancelled) return;
      if (!started) begin();
      dx = mx;
      place();
      // Near an end of the strip it scrolls, faster the closer the pointer is; pinned tabs stay where they are.
      const box = strip.getBoundingClientRect(), x = mine.left + mine.width / 2 + dx;
      push = pinned ? 0 : x < box.left + EDGE ? -SPEED * Math.min(1, (box.left + EDGE - x) / EDGE) : x > box.right - EDGE ? SPEED * Math.min(1, (x - (box.right - EDGE)) / EDGE) : 0;
      if (push && !frame) frame = requestAnimationFrame(scrolling);
    }, () => {
      if (!started) return;
      const drop = !cancelled && to !== from;
      const id = tab.dataset.id!, toId = list[to].id;
      reset();
      if (drop) host.move(id, toId);
    }, SLOP);
  });
  // A link dragged by the browser would take the press from this drag.
  strip.addEventListener('dragstart', e => e.preventDefault());
}
