import { describe, expect, it } from 'vitest';
import { closeUp, held, zoomAt } from '../src/touch-zoom';

const frame = { w: 400, h: 600 }, wide = { w: 400, h: 250 }, tall = { w: 280, h: 600 };

describe('reading a picture by touch', () => {
  it('goes close enough to cover the frame, and never less than twice', () => {
    expect(closeUp(wide, frame)).toBeCloseTo(2.4);
    expect(closeUp(tall, frame)).toBe(2);
  });
  it('keeps what is under the fingers there while the size changes', () => {
    const at = { x: 100, y: -40 }, was = { k: 1, cx: .5, cy: .5 }, now = zoomAt(was, 3, at, wide);
    expect(now.cx + at.x / (wide.w * 3)).toBeCloseTo(was.cx + at.x / wide.w);
    expect(now.cy + at.y / (wide.h * 3)).toBeCloseTo(was.cy + at.y / wide.h);
  });
  it('stops at the edges, and keeps a side with nothing more to show in the middle', () => {
    const far = held({ k: 2, cx: 5, cy: -5 }, wide, frame);
    expect(far.cx).toBeCloseTo(.75);
    expect(far.cy).toBe(.5);
  });
});
