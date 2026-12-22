// Coming back to a page (Back, a tab, a link) puts it where it was scrolled.
// The page is often still growing when it opens (rows drawn in windows, a
// diagram, an image), so a scroll set too early is cut short; this keeps
// setting it as the content grows, until it lands or the person scrolls.
// Nothing is saved in the meantime, so a cut-short position never replaces
// the remembered one.

/** Sent on the window before the page goes to a place of its own, such as a heading or a match. */
export const GOING = 'bfb-going';

/** Restore the spot `at` gives (asked again as the content grows) on `scroller`,
 *  then call `save` with each scroll the person makes. `growing` says more is known to be on its way, so landing is not the end of it.
 *  Returns whether the spot is still being held. */
export function holdScroll(scroller: HTMLElement, at: () => number, save: (top: number) => void, growing: () => boolean = () => false): () => boolean {
  let holding = at() > 0;
  const USED = ['wheel', 'pointerdown', 'keydown', 'touchstart', GOING];
  const stop = () => { holding = false; grow.disconnect(); for (const ev of USED) removeEventListener(ev, stop, true); };
  const landed = () => Math.abs(scroller.scrollTop - at()) < 2;
  // Landing can itself bring blocks into view at a new height, so it counts once it still holds two frames later.
  const apply = () => {
    if (!holding) return;
    scroller.scrollTop = at();
    if (landed()) requestAnimationFrame(() => requestAnimationFrame(() => { if (landed() && !growing()) stop(); else apply(); }));
  };
  const grow = new ResizeObserver(apply);
  if (holding) {
    for (const c of scroller.children) grow.observe(c);
    apply();
    for (const ev of USED) addEventListener(ev, stop, { capture: true, passive: true });
    setTimeout(stop, 3000);
  }
  scroller.addEventListener('scroll', () => { if (!holding) save(scroller.scrollTop); }, { passive: true });
  return () => holding;
}
