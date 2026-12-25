// Reading a picture by touch. Two fingers make it larger where they are, a
// double tap goes close and back, and one finger moves it while it is larger
// than its frame. The place is kept as a part of the picture, so another
// picture put in the same frame shows the same spot at the same size.

/** `k` is times the size it fits at; `cx` and `cy` are the part of the picture at the middle of the frame, 0 to 1. */
export interface ZoomPlace { k: number; cx: number; cy: number }
export interface Size { w: number; h: number }

const MOST = 8, NEAR = 24, AGAIN = 280, SWIPE = 56;

/** The size at which a picture that fits its frame covers it, never less than twice. */
export const closeUp = (pic: Size, frame: Size): number => Math.min(MOST, Math.max(2, frame.w / pic.w, frame.h / pic.h));

/** Keep the frame filled: a side with nothing more to show stays in the middle, and no edge comes inside the frame. */
export function held(p: ZoomPlace, pic: Size, frame: Size): ZoomPlace {
  const side = (c: number, size: number, room: number) => { const half = room / (2 * size); return half >= .5 ? .5 : Math.min(1 - half, Math.max(half, c)); };
  return { k: p.k, cx: side(p.cx, pic.w * p.k, frame.w), cy: side(p.cy, pic.h * p.k, frame.h) };
}

/** Change the size around a point, given from the middle of the frame, so what is under it stays there. */
export function zoomAt(p: ZoomPlace, k: number, at: { x: number; y: number }, pic: Size): ZoomPlace {
  const move = (c: number, d: number, size: number) => c + d / (size * p.k) - d / (size * k);
  return { k, cx: move(p.cx, at.x, pic.w), cy: move(p.cy, at.y, pic.h) };
}

export interface TouchZoom {
  /** Put the picture now in the frame at the place last looked at. */
  apply(): void;
  /** Start again: the whole picture, or its full width from the top. `keep` holds a place already looked at closely. */
  reset(width: boolean, keep?: boolean): void;
  /** Whether the picture is larger than it starts at. */
  near(): boolean;
}

/** Make the picture `pic()` gives, inside `frame`, readable by touch. `step` hears a swipe past a picture that has no more to show sideways. */
export function wireTouchZoom(frame: HTMLElement, o: { pic(): HTMLElement | null; tap(): void; step(by: 1 | -1): void; ends(by: 1 | -1): boolean }): TouchZoom {
  let at: ZoomPlace = { k: 1, cx: .5, cy: .5 }, least = 1, byWidth = false, touched = false, glide = 0;
  const sizes = (): { pic: Size; frame: Size } | null => {
    const el = o.pic();
    return el?.offsetWidth && el.offsetHeight ? { pic: { w: el.offsetWidth, h: el.offsetHeight }, frame: { w: frame.clientWidth, h: frame.clientHeight } } : null;
  };
  const apply = () => {
    const el = o.pic(), s = sizes();
    if (!el || !s) return;
    least = byWidth ? Math.max(1, s.frame.w / s.pic.w) : 1;
    if (!touched) at = { k: least, cx: .5, cy: 0 };
    at = held({ ...at, k: Math.max(least, at.k) }, s.pic, s.frame);
    el.style.transform = `translate(${(.5 - at.cx) * s.pic.w * at.k}px,${(.5 - at.cy) * s.pic.h * at.k}px) scale(${at.k})`;
    // A picture with more to show takes the finger; one that fits leaves it to the strip.
    frame.toggleAttribute('data-close', s.pic.w * at.k > s.frame.w + 1 || s.pic.h * at.k > s.frame.h + 1);
  };
  const point = (t: { clientX: number; clientY: number }) => { const r = frame.getBoundingClientRect(); return { x: t.clientX - r.left - r.width / 2, y: t.clientY - r.top - r.height / 2 }; };
  const shift = (dx: number, dy: number) => { const s = sizes(); if (s) { at = { k: at.k, cx: at.cx - dx / (s.pic.w * at.k), cy: at.cy - dy / (s.pic.h * at.k) }; touched = true; apply(); } };

  let last: { x: number; y: number; t: number } | null = null, from = { x: 0, y: 0 }, speed = { x: 0, y: 0 }, spread = 0, moved = false, pinched = false;
  let edge = false, waiting = 0, tapped = { x: 0, y: 0, t: 0 };
  const middle = (e: TouchEvent) => { const [a, b] = [e.touches[0], e.touches[1]]; return { p: point({ clientX: (a.clientX + b.clientX) / 2, clientY: (a.clientY + b.clientY) / 2 }), d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) }; };

  frame.addEventListener('touchstart', e => {
    cancelAnimationFrame(glide);
    if (e.touches.length === 1) { const p = point(e.touches[0]); from = p; last = { ...p, t: e.timeStamp }; speed = { x: 0, y: 0 }; moved = pinched = edge = false; return; }
    e.preventDefault();
    const m = middle(e);
    spread = m.d; last = { ...m.p, t: e.timeStamp }; pinched = moved = true;
  }, { passive: false });
  frame.addEventListener('touchmove', e => {
    if (!last) return;
    const s = sizes();
    if (e.touches.length > 1 && s) {
      e.preventDefault();
      const m = middle(e), k = Math.min(MOST, Math.max(least, at.k * m.d / spread));
      at = zoomAt(at, k, m.p, s.pic); touched = true; spread = m.d;
      shift(m.p.x - last.x, m.p.y - last.y);
      last = { ...m.p, t: e.timeStamp };
      return;
    }
    const p = point(e.touches[0]), dt = Math.max(1, e.timeStamp - last.t);
    if (!moved && Math.hypot(p.x - from.x, p.y - from.y) < 8) return;
    // At the end of the row there is nothing to scroll, so the swipe is read here.
    if (!moved && !frame.hasAttribute('data-close')) edge = Math.abs(p.x - from.x) > Math.abs(p.y - from.y) && o.ends(p.x < from.x ? 1 : -1);
    moved = true;
    if (edge) { e.preventDefault(); last = { ...p, t: e.timeStamp }; return; }
    if (!frame.hasAttribute('data-close')) return;
    e.preventDefault();
    speed = { x: .6 * speed.x + .4 * (p.x - last.x) / dt, y: .6 * speed.y + .4 * (p.y - last.y) / dt };
    shift(p.x - last.x, p.y - last.y);
    last = { ...p, t: e.timeStamp };
  }, { passive: false });
  const coast = () => {
    let was = performance.now();
    const go = (now: number) => {
      const dt = Math.min(32, now - was); was = now;
      shift(speed.x * dt, speed.y * dt);
      const slow = Math.exp(-dt / 260);
      speed = { x: speed.x * slow, y: speed.y * slow };
      if (Math.hypot(speed.x, speed.y) > .03) glide = requestAnimationFrame(go);
    };
    glide = requestAnimationFrame(go);
  };
  frame.addEventListener('touchend', e => {
    if (e.touches.length) { last = { ...point(e.touches[0]), t: e.timeStamp }; return; }
    const p = last, s = sizes();
    last = null;
    if (!p || pinched || !s) return;
    if (moved) {
      if (!edge && !frame.hasAttribute('data-close')) return;
      const dx = p.x - from.x, dy = p.y - from.y;
      if (s.pic.w * at.k <= s.frame.w + 1 && Math.abs(dx) > SWIPE && Math.abs(dx) > 1.5 * Math.abs(dy)) o.step(dx < 0 ? 1 : -1);
      else if (!edge && e.timeStamp - p.t < 60) coast();
      return;
    }
    // A second tap close to the first goes in and out; one alone is a tap, once no second has come.
    if (e.timeStamp - tapped.t < AGAIN && Math.hypot(p.x - tapped.x, p.y - tapped.y) < NEAR * 2) {
      clearTimeout(waiting); tapped.t = 0;
      if (at.k > least * 1.05) { touched = false; apply(); } else { at = zoomAt(at, Math.max(closeUp(s.pic, s.frame), least * 2), p, s.pic); touched = true; apply(); }
      return;
    }
    tapped = { ...p, t: e.timeStamp };
    waiting = window.setTimeout(o.tap, AGAIN);
  });
  frame.addEventListener('touchcancel', () => { last = null; });
  return { apply, near: () => touched && at.k > least * 1.05, reset(width, keep = false) { cancelAnimationFrame(glide); byWidth = width; touched = keep && touched && at.k > 1.05; apply(); } };
}
