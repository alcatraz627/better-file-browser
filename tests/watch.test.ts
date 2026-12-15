import { describe, it, expect, vi, afterEach } from 'vitest';
import { watch } from '../src/watch';

describe('watch', () => {
  afterEach(() => { vi.useRealTimers(); });

  it('a check given up on does not clear the one that took its place', async () => {
    vi.useFakeTimers();
    const ends: (() => void)[] = [];
    const stop = watch(() => new Promise<void>(r => ends.push(r)));
    await vi.advanceTimersByTimeAsync(8000);   // the first check, and after three more ticks its replacement
    expect(ends).toHaveLength(2);
    ends[0]();
    await vi.advanceTimersByTimeAsync(2000);
    expect(ends).toHaveLength(2);
    ends[1]();
    await vi.advanceTimersByTimeAsync(2000);
    expect(ends).toHaveLength(3);
    stop();
  });

  it('a check knows when another has taken its place, and when the watching stopped', async () => {
    vi.useFakeTimers();
    const ends: ((v: string) => void)[] = [], applied: string[] = [];
    const stop = watch(live => new Promise<string>(r => ends.push(r)).then(v => { if (live()) applied.push(v); }));
    await vi.advanceTimersByTimeAsync(8000);
    ends[1]('new'); await vi.advanceTimersByTimeAsync(0);
    ends[0]('old'); await vi.advanceTimersByTimeAsync(2000);
    expect(applied).toEqual(['new']);
    stop();
    ends[2]('after it stopped'); await vi.advanceTimersByTimeAsync(0);
    expect(applied).toEqual(['new']);
  });
});
