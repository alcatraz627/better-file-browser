// What the comments panel and a web page say to each other. The panel lives in
// bfb, beside the page or in a frame over it; the page side (page-marks.ts)
// draws the marks and reports what was selected or pressed. A web page can read
// and fake these messages, so they never carry what a comment says, and none of
// them writes anything by itself.
import type { PageSpot, Quote } from './page-anchor';

export const PAGE_MSG = 'bfb-page';

/** One comment as the page needs it: where to look, and how to draw it. */
export interface PageMark {
  id: string;
  look: 'open' | 'done' | 'on';
  quote?: Quote;
  el?: Pick<PageSpot, 'tag' | 'nth' | 'of' | 'path' | 'fx' | 'fy' | 'fw' | 'fh'>;
  hash?: string;
}

/** `take` comments on the selection, or asks for a place when there is none; `pick` always asks. */
export type ToPage =
  | { k: 'hello' } | { k: 'bye' }
  | { k: 'draw'; marks: PageMark[] }
  | { k: 'reveal'; id: string }
  | { k: 'take' } | { k: 'pick' } | { k: 'stop' }
  | { k: 'scroll'; x: number; y: number }
  // Between the panel over a page and the box it sits in (page-bar.ts): it is up, it wants its first place back, and whether it was moved.
  | { k: 'panel' } | { k: 'dock' } | { k: 'moved'; on: boolean };

export type FromPage =
  | { k: 'ready' }
  | { k: 'comment'; spot: PageSpot }
  | { k: 'picking'; on: boolean }
  | { k: 'open'; id: string }
  | { k: 'seen'; found: string[]; hidden: string[] }
  | { k: 'scrolled'; x: number; y: number };

export const wrap = <T extends ToPage | FromPage>(m: T) => ({ type: PAGE_MSG, ...m });
