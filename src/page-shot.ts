// Finds a comment's spot on its page for a picture: opens what hides it, marks
// it the way bfb does, scrolls it into view and says which part of the page to
// photograph. native/page_spots.py runs this in a hidden Chrome when an agent
// asks for the picture.
import { squeezeHtml } from './page-anchor';
import { markOf } from './page-link';
import { startPageMarks } from './page-marks';
import type { DocThread } from './notes';

/** Room left around the spot, and the least a picture shows. */
const ROOM = 90, LEAST = { w: 520, h: 320 };

async function shot({ text, thread }: { text: string; thread: DocThread }): Promise<{ x: number; y: number; w: number; h: number } | null> {
  const mark = markOf(text, squeezeHtml(text), thread, 'on');
  if (!mark) return null;
  let on = false;
  const marks = startPageMarks(m => { if (m.k === 'seen') on = m.found.includes(mark.id); });
  // A page that draws itself may not have drawn this yet.
  for (let i = 0; i < 12 && !on; i++) { marks.hear({ k: 'draw', marks: [mark] }); if (!on) await new Promise(r => setTimeout(r, 250)); }
  if (!on) { marks.stop(); return null; }
  await marks.reveal(mark.id);
  await new Promise(r => setTimeout(r, 400));
  const b = marks.boxOf(mark.id);
  if (!b || (!b.width && !b.height)) return null;
  const w = Math.min(innerWidth, Math.max(LEAST.w, b.width + ROOM * 2)), h = Math.min(innerHeight, Math.max(LEAST.h, b.height + ROOM * 2));
  const within = (mid: number, size: number, all: number) => Math.max(0, Math.min(all - size, mid - size / 2));
  return { x: within(b.left + b.width / 2, w, innerWidth) + scrollX, y: within(b.top + b.height / 2, h, innerHeight) + scrollY, w, h };
}
(globalThis as unknown as { bfbShot: typeof shot }).bfbShot = shot;
