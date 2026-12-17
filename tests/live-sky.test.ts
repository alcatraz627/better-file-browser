import { describe, it, expect } from 'vitest';
import { glowsOf, glowsAt } from '../src/live-sky';
import { ofTheDay, dayNumber } from '../src/random-look';

const still = glowsOf('aurora');
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;

describe('the moving sky', () => {
  it('reads a shape as sky.ts writes it', () => {
    expect(still[0]).toEqual({ x: .04, y: -.12, w: .95, h: 1.1, r: 0, a: 1 });
    expect(glowsOf('plain').every(g => g.w === 0)).toBe(true);
  });
  it('never jumps: a tenth of a second moves a glow less than a pixel of a wide window', () => {
    for (const motion of ['drift', 'breathe', 'turn', 'sway', 'orbit', 'glimmer']) for (let t = 0; t < 1300; t += 7.3) {
      const a = glowsAt(motion, still, t, .6), b = glowsAt(motion, still, t + .1, .6);
      a.forEach((g, n) => expect(Math.hypot(g.x - b[n].x, g.y - b[n].y) * 2000).toBeLessThan(5));
      a.forEach((g, n) => expect(Math.abs(g.w - b[n].w) + Math.abs(g.a - b[n].a)).toBeLessThan(.01));
    }
  });
  it('Sway and Orbit move the glows and Glimmer only their light, and each comes back to where it began', () => {
    const at = (m: string, t: number) => glowsAt(m, still, t, .6);
    expect(at('sway', 30).some((g, n) => Math.abs(g.x - still[n].x) > .05)).toBe(true);
    expect(at('orbit', 40).some((g, n) => Math.hypot(g.x - still[n].x, g.y - still[n].y) > .03)).toBe(true);
    expect(at('glimmer', 30).every((g, n) => g.x === still[n].x && g.w === still[n].w)).toBe(true);
    expect(new Set(at('glimmer', 10).map(g => g.a.toFixed(2))).size).toBe(3);
    for (const [m, s] of [['sway', 120], ['orbit', 150 * 190 * 170 / 10]] as const) at(m, s).forEach((g, n) => expect(Math.hypot(g.x - at(m, 0)[n].x, g.y - at(m, 0)[n].y)).toBeLessThan(1e-6));
  });
  it('turns about the middle of the window and comes back to where it began', () => {
    const half = glowsAt('turn', still, 180, .6), whole = glowsAt('turn', still, 360, .6);
    expect(near(half[0].x, 1 - still[0].x) && near(half[0].y, 1 - still[0].y)).toBe(true);
    expect(near(whole[0].x, still[0].x) && near(whole[0].y, still[0].y)).toBe(true);
  });
});

describe('Random', () => {
  it('wears every one of a list before any comes back, and never the same two days running', () => {
    for (const n of [3, 7, 15, 20]) for (const stride of [2, 3, 5, 7]) {
      const list = Array.from({ length: n }, (_v, k) => String(k));
      const days = Array.from({ length: n + 1 }, (_v, d) => ofTheDay(list, stride, 20_000 + d));
      expect(new Set(days).size).toBe(n);
      expect(days.some((v, d) => d && v === days[d - 1])).toBe(false);
    }
  });
  it('changes at midnight by the clock on the wall', () => {
    expect(dayNumber(new Date(2026, 11, 17, 0, 1))).toBe(dayNumber(new Date(2026, 11, 17, 23, 59)));
    expect(dayNumber(new Date(2026, 11, 18, 0, 1))).toBe(dayNumber(new Date(2026, 11, 17, 23, 59)) + 1);
  });
});
