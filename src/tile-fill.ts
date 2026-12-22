// Drawing a folder as tiles. A big folder shows its first screen at once and
// the rest just after, a few rows a frame, so nothing on the page stutters while
// they are built. A tile's picture loads only as it comes near the view: a folder
// of screenshots holds full-size files, and the browser's own lazy loading
// reaches thousands of pixels ahead.
import { BASE, reduced } from './motion';

const FIRST = 160, STEP = 120;

/** `done` runs when a fill that took several frames has finished. */
export function tileFiller(tiles: HTMLElement, scroller: HTMLElement, done: () => void) {
  let run = 0;
  const near = new IntersectionObserver(seen => seen.forEach(it => {
    if (!it.isIntersecting) return;
    near.unobserve(it.target);
    const img = it.target as HTMLImageElement;
    img.src = img.dataset.src!;
    img.removeAttribute('data-src');
  }), { root: scroller, rootMargin: '300px' });
  const html = (parts: (() => string)[]) => parts.map(draw => draw()).join('');
  const watch = () => tiles.querySelectorAll('img[data-src]').forEach(img => near.observe(img));

  return {
    /** Whether a fill is still going, so a tile asked for may not be there yet. */
    busy: () => tiles.hasAttribute('aria-busy'),
    /** Draw these tiles; a newer call stops one still going. `whole` draws them all at once, for a view that reads the whole strip. */
    fill(parts: (() => string)[], whole: boolean): void {
      const mine = ++run;
      const steps = !whole && parts.length > FIRST * 2;
      tiles.innerHTML = html(steps ? parts.slice(0, FIRST) : parts);
      if (steps) tiles.setAttribute('aria-busy', 'true'); else tiles.removeAttribute('aria-busy');
      watch();
      if (!steps) return;
      let at = FIRST;
      const more = () => {
        if (mine !== run) return;
        tiles.insertAdjacentHTML('beforeend', html(parts.slice(at, at + STEP)));
        at += STEP;
        watch();
        if (at < parts.length) { requestAnimationFrame(more); return; }
        tiles.removeAttribute('aria-busy');
        done();
      };
      // The first screen comes in before the rest is built.
      setTimeout(() => requestAnimationFrame(more), reduced() ? 0 : BASE);
    },
  };
}
