import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderMarkdown } from '../src/renderers';
import { readDirections } from '../src/directions-model';
import { nextHead, nextHeadHtml, tabTitle } from '../src/directions-head';
import { countsOf } from '../src/directions-model';

const model = (name: string) => {
  const root = document.createElement('div');
  root.innerHTML = renderMarkdown(readFileSync(join(__dirname, 'fixtures/directions', name), 'utf8'));
  return readDirections(root);
};

it('the tab names the state that needs someone most, the count and the project', () => {
  const t = { needs: 0, waiting: 0, ready: 0, parked: 0, done: 0 };
  const doc = '/Users/me/Code/shop/docs/plan/DIRECTIONS.md';
  expect(tabTitle({ by: { ...t, needs: 2, ready: 12, done: 13 }, share: { done: 13, of: 27 } }, doc)).toBe('🔴 You · 13/27 · shop');
  expect(tabTitle({ by: { ...t, ready: 1, waiting: 4 }, share: null }, doc)).toBe('🟢 Ready · shop');
  expect(tabTitle({ by: { ...t, done: 5 }, share: { done: 5, of: 5 } }, '/Users/me/garden/DIRECTIONS.md')).toBe('✅ Done · 5/5 · garden');
  // Five done and two it cannot read is not done.
  expect(tabTitle({ by: { ...t, done: 5 }, share: { done: 5, of: 7 } }, '/Users/me/garden/DIRECTIONS.md')).toBe('5/7 · garden');
});

describe('what to do next', () => {
  it('puts the Waiting-on-you asks first, then other rows that need the owner', () => {
    const h = nextHead(model('standard.md'), new Date('2026-10-21T12:00:00'));
    expect(h.you.map(r => r.id)).toEqual(['W1', 'W2', 'A1']);
  });
  it('orders ready rows now before next, keeping doc order within', () => {
    const h = nextHead(model('standard.md'), new Date('2026-10-21T12:00:00'));
    expect(h.ready.map(r => r.id)).toEqual(['S2', 'A3', 'S3']);
  });
  it('calls a doc stale only after three days', () => {
    const m = model('standard.md');
    expect(nextHead(m, new Date('2026-10-22T12:00:00')).staleDays).toBeNull();
    expect(nextHead(m, new Date('2026-10-27T12:00:00')).staleDays).toBe(7);
  });
  it('builds On you from red rows when the doc has no Waiting section', () => {
    const h = nextHead(model('buckets.md'));
    expect(h.you.map(r => r.id || r.text)).toEqual(['H1']);
    expect(h.staleDays).toBeNull();
  });
  it('shows what is needed and what happens on silence, and says so when nothing waits', () => {
    const m = model('standard.md');
    const html = nextHeadHtml(m, nextHead(m, new Date('2026-10-27T12:00:00')));
    expect(html).toContain('A yes on model B, or another model');
    expect(html).toContain('<b>No reply</b> I order model B on Friday');
    // Staleness reads in the state bar, beside the chips, rather than in the head.
    expect(html).not.toContain('days ago');
    const empty = nextHeadHtml(m, { you: [], ready: [], staleDays: null });
    expect(empty).toContain('Nothing waits on you.');
  });
  it('asks once for a task an ask covers, skips an ask for nothing, and never offers a demo line as work', () => {
    const m = model('mixed.md'), h = nextHead(m);
    expect(h.you.map(r => r.id)).toEqual(['Fence', 'K1, K2']);
    expect(h.ready.map(r => r.id)).toEqual(['H4']);
    expect(countsOf(m).by).toEqual({ needs: 2, waiting: 3, ready: 1, parked: 0, done: 1 });
    const none = nextHeadHtml(m, { ...h, ready: [] });
    expect(none).toContain('What comes next, in order:');
    expect(none).toContain('work-list.md');
  });
});
