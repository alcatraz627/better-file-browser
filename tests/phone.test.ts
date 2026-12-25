// @vitest-environment jsdom
// @vitest-environment-options {"url":"file:///Users/me/"}
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ASK_FILES_MAX } from '../src/llm';
import { kvSet } from '../src/kv';
import { notes } from '../src/notes';
import { phoneNeeds, pushSeed, recheckPhone } from '../src/phone';
import { seedKeepsOwn } from '../src/saved-keys';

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
    // Off while the settings are being read: the copy is not made after all.
    let read = (v: object) => { void v; };
    vi.mocked(chrome.storage.local).get = (() => new Promise(r => { read = r; })) as never;
    kvSet('bfb-phone-on', '1');
    pushSeed(); await vi.advanceTimersByTimeAsync(3000);
    kvSet('bfb-phone-on', '0'); read({ 'bfb-saved-v1': '[]' }); await vi.advanceTimersByTimeAsync(0);
    expect(seed).not.toHaveBeenCalled();
    vi.mocked(chrome.storage.local).get = (async () => ({ 'bfb-saved-v1': '[]', 'bfb-strip-v2:1': '[]', other: 1 })) as never;
    kvSet('bfb-phone-on', '1');
    pushSeed(); await vi.advanceTimersByTimeAsync(3000);
    expect(seed).toHaveBeenCalledTimes(1);
    expect(Object.keys(seed.mock.calls[0][0])).toContain('bfb-saved-v1');
    expect(Object.keys(seed.mock.calls[0][0]).every(phoneNeeds)).toBe(true);
  });

  it('is made again when the switch was remembered as off but the server is running', async () => {
    const server = (up: boolean) => vi.spyOn(notes, 'phone').mockResolvedValue({ on: false, server: up, served: false, url: '', why: 'Tailscale is starting' });
    kvSet('bfb-phone-on', '0');
    const off = server(false);
    await recheckPhone(); await vi.advanceTimersByTimeAsync(3000);
    expect(seed).not.toHaveBeenCalled();
    await recheckPhone();
    expect(off).toHaveBeenCalledTimes(1);
    vi.setSystemTime(Date.now() + 11 * 60_000);
    server(true);
    await recheckPhone(); await vi.advanceTimersByTimeAsync(3000);
    expect(seed).toHaveBeenCalledTimes(1);
  });
});

it('a tag colour not sent yet is the phone\'s own, and the Mac\'s wins once it is', () => {
  for (const k of ['bfb-saved-v1', 'bfb-tags-v1', 'bfb-tag-colours-v1', 'bfb-saved-known-v1']) expect([seedKeepsOwn(k, true), seedKeepsOwn(k, false)], k).toEqual([true, false]);
  expect([seedKeepsOwn('bfb-saved-dirty-v1', false), seedKeepsOwn('bfb-settings-v1', true)]).toEqual([true, false]);
});

it('a chat takes as many files as the host reads', () => {
  expect(Number(/^FILES_MAX, .* = (\d+),/m.exec(readFileSync('native/llm_host.py', 'utf8'))?.[1])).toBe(ASK_FILES_MAX);
});
