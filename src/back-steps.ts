// What a phone's Back does while something covers the page: it closes the top
// one and stays. Each part that can cover the page says so here once, with how
// to tell it is open and how to close it. Each one that opens adds a step to
// the browser's history then, while the touch that opened it counts: Chrome
// on Android passes over a step that no touch came before.
import { onLayers, topmost } from './layer';
import { onStepOut, stepIn, stepOut, stepsIn } from './nav';

/** `over` orders them: the open one with the highest closes first. Menus and dialogs come before all of these. */
export interface Cover { over: number; open(): boolean; close(): void }

const covers: Cover[] = [];
let used: () => boolean = () => true, steps = 0, from = '', passing = false, wired = false;

const openNow = (): Cover[] => {
  const l = topmost(), on = covers.filter(c => c.open());
  return l && l.kind !== 'hovercard' ? [{ over: Infinity, open: () => true, close: () => l.close('esc') }, ...on] : on;
};

/** Something may have opened: make sure Back has a step for each thing that is. */
export function mayCover(): void {
  if (!used()) return;
  const n = openNow().length;
  if (!steps) from = location.href;
  while (steps < n) stepIn(++steps);
}

function steppedOut(): void {
  const before = steps;
  // A link to a spot in this page is heard here too, and is no step back.
  if (!stepsIn() && location.href !== from) { steps = 0; return; }
  steps = stepsIn();
  const open = openNow();
  // Back from such a link lands on an old step; what it was for may be gone.
  if (steps >= before || passing) { passing = steps > open.length; if (passing) stepOut(); return; }
  if (open.length > steps) open[0].close();
  // What this step was for was closed another way, so Back goes on.
  else stepOut();
}

/** Name what can cover the page. `when` says whether this screen uses Back this way. */
export function backCloses(list: Cover[], when: () => boolean): void {
  covers.push(...list);
  covers.sort((a, b) => b.over - a.over);
  used = when;
  if (wired) return;
  wired = true;
  steps = stepsIn(); from = location.href;
  onLayers(mayCover);
  // Opening is a tap or typing, and some parts take a moment to draw.
  const soon = () => { setTimeout(mayCover); setTimeout(mayCover, 400); };
  for (const what of ['click', 'input']) document.addEventListener(what, soon, true);
  onStepOut(steppedOut);
}
