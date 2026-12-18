// The mouse wheel over the tab strip steps through the tabs, one for each notch, wrapping
// at both ends. A highlight moves as it turns, and the page goes to the highlighted tab
// once the wheel has rested. A trackpad adds its small movements up to a notch. A
// gesture that is mostly sideways keeps scrolling the strip as it always did.

/** How far the wheel travels for one tab, in pixels. */
export const NOTCH = 40;
/** The shortest time between two steps, so a flick does not run through every tab. */
export const GAP = 70;
/** How long the wheel rests before the page goes to the highlighted tab. */
export const REST = 200;
const LINE = 16;

export interface WheelMove { dx: number; dy: number; mode: number; at: number }

/** Adds wheel movement up to whole steps: -1 for the tab before, 1 for the next, 0 for none yet. */
export function wheelStepper(): (m: WheelMove) => -1 | 0 | 1 {
  let sum = 0, last = -Infinity;
  return ({ dy, mode, at }) => {
    // Lines and pages are counted in pixels, a line being a few.
    sum += mode === 1 ? dy * LINE : mode === 2 ? dy * NOTCH * 3 : dy;
    if (Math.abs(sum) < NOTCH || at - last < GAP) { sum = Math.max(-NOTCH * 2, Math.min(NOTCH * 2, sum)); return 0; }
    const dir = sum > 0 ? 1 : -1;
    sum = 0; last = at;
    return dir;
  };
}

/** The tab a step from `from` lands on, wrapping at both ends. */
export const stepIndex = (from: number, dir: -1 | 1, n: number): number => ((from + dir) % n + n) % n;

/** Whether a wheel event is a sideways gesture, which scrolls the strip instead. */
export const sideways = (e: Pick<WheelEvent, 'deltaX' | 'deltaY'>): boolean => Math.abs(e.deltaX) > Math.abs(e.deltaY);

export interface WheelHost {
  /** Every tab on the strip, in order. */
  tabs(): HTMLElement[];
  /** Go to a tab, once the wheel has rested on it. */
  go(tab: HTMLElement): void;
}

export function wireTabWheel(area: HTMLElement, host: WheelHost): void {
  const stepper = wheelStepper();
  let at = -1, timer = 0;
  const show = (tab: HTMLElement | undefined) => {
    area.querySelectorAll('.fe-tab.hl').forEach(t => t.classList.remove('hl'));
    if (!tab) return;
    tab.classList.add('hl');
    tab.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  };
  area.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey || sideways(e)) return;
    e.preventDefault();
    const tabs = host.tabs();
    if (!tabs.length) return;
    const dir = stepper({ dx: e.deltaX, dy: e.deltaY, mode: e.deltaMode, at: e.timeStamp });
    if (dir) {
      // From no tab at all, a step forward lands on the first and one back on the last.
      const here = tabs.findIndex(t => t.classList.contains('on'));
      const from = at >= 0 && at < tabs.length ? at : here >= 0 ? here : dir > 0 ? -1 : tabs.length;
      at = stepIndex(from, dir, tabs.length);
      show(tabs[at]);
    }
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      const tab = host.tabs()[at];
      at = -1;
      show(undefined);
      if (tab?.isConnected && !tab.classList.contains('on')) host.go(tab);
    }, REST);
  }, { passive: false });
}
