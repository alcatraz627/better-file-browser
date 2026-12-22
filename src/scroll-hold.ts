// Coming back to a page (Back, a tab, a link) puts it where it was scrolled.
// The page is often still growing when it opens (rows drawn in windows, a
// diagram, an image), so a scroll set too early is cut short; this keeps
// setting it as the content grows, until it lands or the person scrolls.
// Nothing is saved in the meantime, so a cut-short position never replaces
// the remembered one.

/** Restore the spot `at` gives (asked again as the content grows) on `scroller`,
 *  then call `save` with each scroll the person makes. Returns whether the spot is still being held. */
export function holdScroll(scroller: HTMLElement, at: () => number, save: (top: number) => void): () => boolean {
  let holding = at() > 0;
  const stop = () => { holding = false; grow.disconnect(); };
  const landed = () => Math.abs(scroller.scrollTop - at()) < 2;
  // Landing can itself bring blocks into view at a new height, so it counts once it still holds two frames later.
  const apply = () => {
    if (!holding) return;
    scroller.scrollTop = at();
    if (landed()) requestAnimationFrame(() => requestAnimationFrame(() => { if (landed()) stop(); else apply(); }));
  };
  const grow = new ResizeObserver(apply);
  if (holding) {
    for (const c of scroller.children) grow.observe(c);
    apply();
    for (const ev of ['wheel', 'pointerdown', 'keydown', 'touchstart']) scroller.addEventListener(ev, stop, { once: true, passive: true });
    setTimeout(stop, 3000);
  }
  scroller.addEventListener('scroll', () => { if (!holding) save(scroller.scrollTop); }, { passive: true });
  return () => holding;
}
