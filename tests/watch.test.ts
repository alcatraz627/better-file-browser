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
});
