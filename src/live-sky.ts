// The sky behind the window, moving. Its three glows drift, breathe, turn, sway
// side to side, circle their own spots or hand the light along, so
// slowly that it is noticed rather than watched, and it stands still while the
// window is behind others, while the tab is hidden, or when the system asks for
// less motion.
//
// It is one small canvas stretched over the window and drawn ten times a second,
// which costs a page next to nothing; an animation in CSS would keep the screen
// redrawing at full speed all day. Where the glows are comes from the clock, so
// going to another page or tab finds the sky where it was left.
import { SKIES, FADE, POWER } from './sky';
import { jsonPref } from './storage';
import { rgbaOf } from './plain-colour';
import { reduced } from './motion';

/** One glow: its centre and its reach as shares of the window, a turn in radians, and how strong it is. */
export interface Glow { x: number; y: number; w: number; h: number; r: number; a: number }

const WIDE = 144, EVERY = 100, GLIDE = 3500, TINT = 450;

/** The glows of a gradient shape standing still, as sky.ts writes them: "95% 110% at 4% -12%". */
export function glowsOf(shape: string): Glow[] {
  const s = SKIES.find(k => k[0] === shape) ?? SKIES[0];
  return s.slice(2).map(at => { const [w, h, x, y] = at.match(/-?[\d.]+/g)!.map(n => Number(n) / 100); return { x, y, w, h, r: 0, a: 1 }; });
}

// There and back with no sudden turn: 0, then 1 after `secs`, then 0 again.
const sway = (t: number, secs: number, start = 0) => (1 - Math.cos(Math.PI * (t + start) / secs)) / 2;
const DRIFT = [[90, -.09, -.03, .20, .09], [112, .07, .10, -.22, -.06], [134, -.18, .04, .16, -.09]];
const BREATH = [[45, 0], [58, 58], [71, 30]];
const TURN_S = 360;
// Sway: each glow sways across and back, a little after the one before. Orbit: each circles its own spot.
// Glimmer: the light passes from glow to glow while none of them moves.
const SWAY = [[120, 0, .14], [120, .9, .12], [120, 1.8, .16]];
const ORBIT = [[150, 0, .07], [190, 2.1, .09], [170, 4.2, .06]];
const GLIMMER_S = 90;

/** Where the glows are at `t` seconds; `aspect` is the window's height over its width. */
export function glowsAt(motion: string, still: Glow[], t: number, aspect: number): Glow[] {
  if (motion === 'drift') return still.map((g, n) => { const [s, x0, y0, x1, y1] = DRIFT[n], k = sway(t, s); return { ...g, x: g.x + x0 + (x1 - x0) * k, y: g.y + y0 + (y1 - y0) * k }; });
  if (motion === 'breathe') return still.map((g, n) => { const k = sway(t, BREATH[n][0], BREATH[n][1]); return { ...g, w: g.w * (.78 + .42 * k), h: g.h * (.78 + .42 * k), a: .45 + .55 * k }; });
  if (motion === 'sway') return still.map((g, n) => { const [s, p, a] = SWAY[n]; return { ...g, x: g.x + a * Math.sin(2 * Math.PI * t / s + p), y: g.y + a * .2 * Math.sin(4 * Math.PI * t / s + p) }; });
  if (motion === 'orbit') return still.map((g, n) => { const [s, p, a] = ORBIT[n], r = 2 * Math.PI * t / s + p; return { ...g, x: g.x + a * Math.cos(r), y: g.y + a * Math.sin(r) / aspect * .6 }; });
  if (motion === 'glimmer') return still.map((g, n) => ({ ...g, a: .35 + .65 * (1 + Math.cos(2 * Math.PI * (t / GLIMMER_S - n / 3))) / 2 }));
  if (motion === 'turn') {
    const r = (t % TURN_S) / TURN_S * Math.PI * 2, c = Math.cos(r), s = Math.sin(r);
    return still.map(g => { const x = g.x - .5, y = (g.y - .5) * aspect; return { ...g, x: .5 + x * c - y * s, y: .5 + (x * s + y * c) / aspect, r }; });
  }
  return still;
}

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const between = (a: Glow[], b: Glow[], k: number): Glow[] => a.map((p, n) => {
  const q = b[n], far = ((q.r - p.r) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
  return { x: mix(p.x, q.x, k), y: mix(p.y, q.y, k), w: mix(p.w, q.w, k), h: mix(p.h, q.h, k), a: mix(p.a, q.a, k), r: p.r + far * k };
});

// The colours of the glows, the ground and the pane's glass, as numbers. Reading them makes the browser work out every style on the page, so
// a tab remembers the last ones and a page can open with its sky already there.
type Ink = number[][];
const inkPref = jsonPref<{ of: string; ink: Ink } | null>('bfb-live-ink', null, v => v === null || Array.isArray((v as { ink?: unknown }).ink), 'tab');
const lookOf = (fe: HTMLElement) => [fe.dataset.theme, fe.dataset.palette, fe.dataset.glow].join();
function readInk(fe: HTMLElement): Ink {
  const probe = document.createElement('i');
  fe.append(probe);
  const ink = ['--g1', '--g2', '--g3', '--ground', '--glass'].map(v => { probe.style.color = `var(${v})`; return [...rgbaOf(getComputedStyle(probe).color) ?? [0, 0, 0, 0]]; });
  probe.remove();
  return ink;
}

const colour = (c: number[], a = c[3]) => `rgb(${c[0]} ${c[1]} ${c[2]} / ${a})`;

/** Draw one part of the window's sky onto a canvas of any size. `at` is that part, in pixels of the window. */
function paint(ctx: CanvasRenderingContext2D, at: { x: number; y: number; width: number; height: number }, glows: Glow[], ink: Ink): void {
  const { width: cw, height: ch } = ctx.canvas;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = colour(ink[3], 1);
  ctx.fillRect(0, 0, cw, ch);
  const sx = cw / at.width, sy = ch / at.height;
  // The first glow lies on top, as it does in the still sky.
  for (const n of [2, 1, 0]) {
    const g = glows[n];
    ctx.setTransform(sx, 0, 0, sy, -at.x * sx, -at.y * sy);
    ctx.translate(g.x * innerWidth, g.y * innerHeight);
    ctx.rotate(g.r);
    ctx.scale(g.w * innerWidth, g.h * innerHeight);
    const fill = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (const [share, stop] of FADE) fill.addColorStop(stop / 100, colour(ink[n], POWER[n] / 100 * share * g.a));
    fill.addColorStop(.84, colour(ink[n], 0));
    ctx.fillStyle = fill;
    ctx.fillRect(-1, -1, 2, 2);
  }
}

// A canvas for part of the sky, with the grain over it. Finer steps of colour where Chrome has them, so a slow fade shows no bands.
function bed(id: string, w: number, h: number): { box: HTMLElement; ctx: CanvasRenderingContext2D } {
  const box = document.createElement('div'), canvas = document.createElement('canvas');
  box.className = 'fe-live';
  if (id) box.id = id;
  box.setAttribute('aria-hidden', 'true');
  canvas.width = w; canvas.height = h;
  box.append(canvas);
  return { box, ctx: canvas.getContext('2d', { alpha: false, colorType: 'float16' } as CanvasRenderingContext2DSettings)! };
}

// What stays put while rows slide under it: the column names, and a decision page's bar. Each carries its own piece of
// the sky and the pane's glass over it, so it hides what is under it and shows no band.
const COVERS = '#fe-table thead,.fe-dp-bar';

/** Keep a moving sky behind the window while its look asks for one. Call once, right after the window is drawn. */
export function mountLiveSky(fe: HTMLElement): void {
  let box: HTMLElement | null = null, ctx: CanvasRenderingContext2D | null = null;
  let now: Glow[] = [], from: Glow[] | null = null, since = 0;
  let ink: Ink = [], old: Ink | null = null, tinted = 0, worn = '';
  let timer = 0;
  const pieces = new Map<Element, ReturnType<typeof bed>>();

  const motion = () => fe.dataset.motion ?? 'still';
  const wanted = () => motion() !== 'still' && fe.dataset.sky !== 'plain' && !reduced();
  const awake = () => !document.hidden && document.hasFocus();
  const ease = (k: number) => k * k * (3 - 2 * k);

  function draw(): void {
    if (!ctx) return;
    const at = performance.now(), aspect = innerHeight / Math.max(1, innerWidth);
    const goal = glowsAt(wanted() ? motion() : 'still', glowsOf(fe.dataset.sky ?? ''), Date.now() / 1000, aspect);
    const k = from ? Math.min(1, (at - since) / GLIDE) : 1;
    now = from ? between(from, goal, ease(k)) : goal;
    if (k === 1) { from = null; if (!wanted()) { unmount(); return; } }
    const c = old ? Math.min(1, (at - tinted) / TINT) : 1;
    const shade = ink.map((p, n) => old ? p.map((v, i) => mix(old![n][i], v, c)) : p);
    if (c === 1) old = null;
    const h = Math.max(1, Math.round(WIDE * aspect));
    if (ctx.canvas.height !== h) ctx.canvas.height = h;
    paint(ctx, { x: 0, y: 0, width: innerWidth, height: innerHeight }, now, shade);
    const covers = fe.querySelectorAll<HTMLElement>(COVERS);
    for (const [part, p] of pieces) if (!p.box.isConnected) pieces.delete(part);
    for (const part of covers) {
      const at = part.getBoundingClientRect();
      if (!at.width || !at.height) continue;
      let p = pieces.get(part);
      if (!p) {
        p = bed('', WIDE, 12);
        // A table's head takes no children of its own but rows, so its piece hangs from the first name.
        (part.querySelector('th') ?? part).append(p.box);
        pieces.set(part, p);
      }
      p.box.style.width = `${at.width}px`;
      paint(p.ctx, at, now, shade);
      p.ctx.setTransform(1, 0, 0, 1, 0, 0);
      p.ctx.fillStyle = colour(shade[4]);
      p.ctx.fillRect(0, 0, p.ctx.canvas.width, p.ctx.canvas.height);
    }
  }

  function tick(): void {
    clearTimeout(timer);
    timer = 0;
    draw();
    // A change of colour is quick, so it is drawn at full speed. The rest waits for the next tenth of a second.
    if (box && (awake() || old)) timer = window.setTimeout(() => requestAnimationFrame(tick), old ? 0 : EVERY);
  }

  function mount(): void {
    ({ box, ctx } = bed('fe-live', WIDE, 1));
    fe.prepend(box);
    fe.dataset.live = '';
  }
  function unmount(): void {
    clearTimeout(timer);
    timer = 0;
    box?.remove();
    for (const p of pieces.values()) p.box.remove();
    pieces.clear();
    box = ctx = from = old = null;
    delete fe.dataset.live;
  }

  function wear(): void {
    const look = lookOf(fe);
    if (look === worn) return;
    const next = readInk(fe);
    if (ink.length && box) { old = ink; tinted = performance.now(); }
    ink = next; worn = look;
    inkPref.set({ of: look, ink });
  }
  const glide = () => { from = now.length ? now : glowsOf(fe.dataset.sky ?? ''); since = performance.now(); };

  /** The look changed, here or in another tab, or the system's wish for less motion did. */
  let seen = '';
  function refresh(): void {
    const is = [lookOf(fe), fe.dataset.sky, motion(), reduced()].join();
    if (is === seen) return;
    seen = is;
    if (reduced()) { unmount(); return; }
    if (!box) {
      if (!wanted()) return;
      wear();
      mount();
      now = [];
      glide();   // from the still sky that was there
    } else { wear(); glide(); }
    tick();
  }

  if (wanted()) {
    const kept = inkPref.get(), look = lookOf(fe);
    if (kept?.of === look) { ink = kept.ink; worn = look; mount(); tick(); }
    // With nothing remembered the still sky shows first, and starts to move once the page is up.
    else requestAnimationFrame(() => setTimeout(refresh, 0));
  }
  new MutationObserver(refresh).observe(fe, { attributes: true, attributeFilter: ['data-theme', 'data-palette', 'data-glow', 'data-sky', 'data-motion'] });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', refresh);
  // Coming back after a while, the glows glide to where the clock has them instead of jumping.
  const wake = () => { if (box && awake() && !timer) { glide(); tick(); } };
  window.addEventListener('focus', wake);
  document.addEventListener('visibilitychange', wake);
  window.addEventListener('resize', () => { if (box) draw(); });
}
