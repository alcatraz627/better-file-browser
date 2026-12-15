// @vitest-environment jsdom
// @vitest-environment-options {"url":"file:///Users/me/"}
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ASK_FILES_MAX } from '../src/llm';
import { kvSet } from '../src/kv';
import { notes } from '../src/notes';
import { phoneNeeds, pushSeed } from '../src/phone';

describe('the copy of the settings the phone starts from', () => {
  const spy = () => vi.spyOn(notes, 'phoneSeed').mockResolvedValue({});
  let seed: ReturnType<typeof spy>;
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('chrome', { runtime: {}, storage: { local: { get: async () => ({ 'bfb-saved-v1': '[]', 'bfb-strip-v2:1': '[]', other: 1 }), set: async () => {}, remove: async () => {} } } });
    seed = spy();
  });
  afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it('is made only while phone access is on, and not when it went off meanwhile', async () => {
    kvSet('bfb-phone-on', '0');
    pushSeed(); await vi.advanceTimersByTimeAsync(3000);
    kvSet('bfb-phone-on', '1');
    pushSeed(); kvSet('bfb-phone-on', '0'); await vi.advanceTimersByTimeAsync(3000);
    expect(seed).not.toHaveBeenCalled();
    kvSet('bfb-phone-on', '1');
    pushSeed(); await vi.advanceTimersByTimeAsync(3000);
    expect(seed).toHaveBeenCalledTimes(1);
    expect(Object.keys(seed.mock.calls[0][0])).toContain('bfb-saved-v1');
    expect(Object.keys(seed.mock.calls[0][0]).every(phoneNeeds)).toBe(true);
  });
});

it('a chat takes as many files as the host reads', () => {
  expect(Number(/^FILES_MAX, .* = (\d+),/m.exec(readFileSync('native/llm_host.py', 'utf8'))?.[1])).toBe(ASK_FILES_MAX);
});
