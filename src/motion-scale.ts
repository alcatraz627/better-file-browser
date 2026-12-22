// The numbers every move shares (docs/system/motion.md): one curve and a few lengths, in milliseconds. The stylesheet
// writes them out as --ease and --t-*, and moves made in code read them from here.
export const EASE = 'cubic-bezier(.22,1,.36,1)';
/** Hover, press, leaving, and the peek, which has to feel instant. */
export const FAST = 140;
/** Opening, moving, changing size. */
export const BASE = 240;
/** A change of look. */
export const SLOW = 360;
/** A page or a view arriving, once. */
export const ARRIVE = 320;
/** A ring that goes out from something the reader jumped to. */
export const RING = 600;
/** How long a mark on something jumped to stays. */
export const FLASH = 1000;
