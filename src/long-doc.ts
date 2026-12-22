// A very long document shows its first screen straight away. The browser is
// told to skip the blocks off screen and guess their heights (css/reading.ts),
// and the rest are drawn a few at a time while the page is idle. A guessed
// height would send a jump to the wrong place, so any key, click or jump draws
// what is left first.

/// From this many blocks on, a document opens this way.
const LONG = 300;
const AT_ONCE = 120;

let finish = (): void => {};

/** Draw whatever a long document has left. Call before going to a place in it. */
export function drawAll(): void { finish(); }

/** Open the document in `page` a screen at a time when it is long. Call as soon as its markup is in. */
export function drawInParts(page: HTMLElement): void {
  finish();
  const doc = page.querySelector<HTMLElement>('.fe-md');
  if (!doc || doc.childElementCount < LONG) return;
  const all = [...doc.children] as HTMLElement[];
  doc.dataset.long = 'part';
  let next = 0;
  const END = ['keydown', 'pointerdown', 'beforeprint'];
  finish = () => {
    finish = () => {};
    for (const e of END) removeEventListener(e, drawAll, true);
    doc.dataset.long = 'drawn';
    for (const b of all.slice(0, next)) { b.style.contentVisibility = ''; if (!b.getAttribute('style')) b.removeAttribute('style'); }
  };
  for (const e of END) addEventListener(e, drawAll, true);
  const mine = finish;
  const more = () => {
    if (finish !== mine) return;
    for (const b of all.slice(next, next += AT_ONCE)) b.style.contentVisibility = 'visible';
    if (next < all.length) requestIdleCallback(more); else finish();
  };
  requestIdleCallback(more);
}

/** Where a reader is: pixels from the top, or in a long document the block at the top of the view and the pixels of it scrolled past.
 *  The second kind holds while heights are still guesses. */
export type Spot = number | [block: number, into: number];

const blocks = (page: HTMLElement) => page.querySelector('.fe-md[data-long]')?.children;

export function spotOf(page: HTMLElement): Spot {
  const all = page.scrollTop < 8 ? null : blocks(page);
  if (!all) return page.scrollTop;
  const top = page.getBoundingClientRect().top;
  for (let i = 0; i < all.length; i++) {
    const r = all[i].getBoundingClientRect();
    if (r.bottom > top) return [i, Math.round(top - r.top)];
  }
  return page.scrollTop;
}

/** The scroll position that shows a spot now, or null when its block is not there. */
export function topOf(page: HTMLElement, spot: Spot): number | null {
  if (typeof spot === 'number') return spot;
  const el = blocks(page)?.[spot[0]];
  return el ? Math.max(0, Math.round(page.scrollTop + el.getBoundingClientRect().top - page.getBoundingClientRect().top + spot[1])) : null;
}
