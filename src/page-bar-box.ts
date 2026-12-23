// The comments panel over a web page can be carried by its header and sized from
// its lower-left corner, like the Contents card on a file page. The panel is a
// frame the page cannot reach into, so the header is held by a clear strip laid
// over it here. One place is kept for every page.
import { clampBox, type RailBox } from './rail-box';
import { resizable, startDrag } from './resize';
import { jsonPref } from './storage';

const boxPref = jsonPref<RailBox>('bfb-page-panel-v1', {}, v => !!v && typeof v === 'object' && !Array.isArray(v));
/** Where the panel stands until it is moved: this far from the top, right and bottom of the window, as page-bar.ts draws it. */
const EDGE = 10;
/** The share of the window a full-height panel takes once it is picked up, so there is room to put it somewhere. */
const LIFTED = .6;

export interface PanelBox {
  el: HTMLElement;
  /** Whether it opened away from its first place. */
  moved: boolean;
  /** Take the kept place; called once the box is on the page, and again when the window changes. */
  fit(): void;
  reset(): void;
  stop(): void;
}

/** Put the panel's frame in a box that can be moved and sized. `moved` hears whether it has left its first place. */
export function panelBox(frame: HTMLIFrameElement, moved: (on: boolean) => void): PanelBox {
  const el = document.createElement('aside'), hold = document.createElement('div'), grip = document.createElement('div');
  hold.className = 'hold';
  grip.className = 'grip';
  el.append(frame, hold, grip);
  const page = () => ({ w: document.documentElement.clientWidth, h: innerHeight });
  // The box as it is kept, and what a drag in progress shows before that.
  let cur: RailBox = boxPref.get(), shown: RailBox = {};
  const paint = (b: RailBox) => {
    shown = clampBox(b, page(), { w: el.offsetWidth || 360, h: el.offsetHeight });
    const px = (n?: number) => n === undefined ? '' : `${n}px`;
    Object.assign(el.style, { right: px(shown.right), top: px(shown.top), width: px(shown.w), height: px(shown.h) });
  };
  const keep = (b: RailBox) => { cur = b; boxPref.set(b); paint(b); moved(Object.keys(b).length > 0); };

  hold.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    const r = el.getBoundingClientRect(), h = cur.h ?? Math.round(innerHeight * LIFTED);
    const start = { right: page().w - r.right, top: r.top };
    // A press that goes nowhere leaves the panel as it stands.
    startDrag(e, 'grabbing', (dx, dy) => { el.dataset.moving = ''; paint({ ...cur, h, right: start.right - dx, top: start.top + dy }); },
      () => { if (el.dataset.moving === undefined) return; delete el.dataset.moving; keep({ ...cur, h, right: shown.right, top: shown.top }); }, 4);
  });
  hold.addEventListener('dblclick', () => keep({}));
  resizable(grip, {
    axis: 'xy', dir: -1, label: 'Resize the comments',
    size: () => ({ w: el.offsetWidth, h: el.offsetHeight }),
    apply: (w, h) => paint({ ...cur, w, h }),
    commit: () => keep({ ...cur, w: shown.w, h: shown.h }),
    reset: () => paint({ ...cur, w: 360, h: innerHeight - (cur.top ?? EDGE) - EDGE }),
  });
  const fit = () => paint(cur);
  addEventListener('resize', fit);
  return { el, moved: Object.keys(cur).length > 0, fit, reset: () => keep({}), stop: () => { removeEventListener('resize', fit); el.remove(); } };
}
