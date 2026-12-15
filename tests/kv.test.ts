import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

// A stand-in for chrome.storage.local with the promise API and onChanged.
function fakeChrome(initial: Record<string, unknown> = {}) {
  const data: Record<string, unknown> = { ...initial };
  const listeners: ((c: Record<string, { newValue?: unknown }>, area: string) => void)[] = [];
  const local = {
    get: async () => ({ ...data }),
    set: async (items: Record<string, unknown>) => {
      Object.assign(data, items);
      const changes = Object.fromEntries(Object.entries(items).map(([k, v]) => [k, { newValue: v }]));
      listeners.forEach(l => l(changes, 'local'));
    },
  };
  return { data, listeners, chrome: { storage: { local, onChanged: { addListener: (l: typeof listeners[number]) => listeners.push(l) } } } };
}

async function freshKv() {
  vi.resetModules();
  return import('../src/kv');
}

describe('kv store', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => { delete (globalThis as { chrome?: unknown }).chrome; });

  it('falls back to localStorage without chrome.storage', async () => {
    const kv = await freshKv();
    await kv.loadKv();
    kv.kvSet('bfb-view', 'tiles');
    expect(localStorage.getItem('bfb-view')).toBe('tiles');
    expect(kv.kvGet('bfb-view')).toBe('tiles');
  });

  it('copies bfb- keys out of localStorage once and leaves the originals', async () => {
    localStorage.setItem('bfb-theme', 'light');
    localStorage.setItem('other-app', 'x');
    const f = fakeChrome({ 'bfb-strip-v2:abc': { state: {} } });
    (globalThis as { chrome?: unknown }).chrome = f.chrome;
    const kv = await freshKv();
    await kv.loadKv();
    expect(kv.kvGet('bfb-theme')).toBe('light');
    expect(f.data['bfb-theme']).toBe('light');
    expect(f.data['other-app']).toBeUndefined();
    expect(localStorage.getItem('bfb-theme')).toBe('light');
    expect(kv.kvKeys()).toEqual(['bfb-theme']);   // recovery copies are not settings

    // A second load does not copy again, so a later localStorage value is ignored.
    localStorage.setItem('bfb-theme', 'dark');
    const kv2 = await freshKv();
    await kv2.loadKv();
    expect(kv2.kvGet('bfb-theme')).toBe('light');
  });

  it('writes through to chrome.storage and picks up other tabs\' changes', async () => {
    const f = fakeChrome({ 'bfb-kv-migrated': '1' });
    (globalThis as { chrome?: unknown }).chrome = f.chrome;
    const kv = await freshKv();
    await kv.loadKv();
    kv.kvSet('bfb-zoom', '120');
    expect(f.data['bfb-zoom']).toBe('120');
    expect(localStorage.getItem('bfb-zoom')).toBeNull();
    f.listeners.forEach(l => l({ 'bfb-zoom': { newValue: '80' } }, 'local'));
    expect(kv.kvGet('bfb-zoom')).toBe('80');
    f.listeners.forEach(l => l({ 'bfb-zoom': {} }, 'local'));
    expect(kv.kvGet('bfb-zoom')).toBeNull();
  });

  it('two quick writes keep the second while their echoes arrive', async () => {
    const f = fakeChrome({ 'bfb-kv-migrated': '1' });
    const held: Record<string, { newValue?: unknown }>[] = [];
    f.chrome.storage.local.set = async (items: Record<string, unknown>) => {
      Object.assign(f.data, items);
      held.push(Object.fromEntries(Object.entries(items).map(([k, v]) => [k, { newValue: v }])));
    };
    (globalThis as { chrome?: unknown }).chrome = f.chrome;
    const kv = await freshKv();
    await kv.loadKv();
    const seen: string[] = [];
    kv.onKvChange(k => seen.push(k));
    kv.kvSet('bfb-settings-v1', '110');
    kv.kvSet('bfb-settings-v1', '120');
    held.shift() && f.listeners.forEach(l => l({ 'bfb-settings-v1': { newValue: '110' } }, 'local'));
    expect(kv.kvGet('bfb-settings-v1')).toBe('120');
    held.shift() && f.listeners.forEach(l => l({ 'bfb-settings-v1': { newValue: '120' } }, 'local'));
    expect(kv.kvGet('bfb-settings-v1')).toBe('120');
    expect(seen).toEqual([]);
    // Another tab's write after that still comes through.
    f.listeners.forEach(l => l({ 'bfb-settings-v1': { newValue: '90' } }, 'local'));
    expect(kv.kvGet('bfb-settings-v1')).toBe('90');
    expect(seen).toEqual(['bfb-settings-v1']);
  });

  it('kvFlush waits until slow writes and removals reach storage', async () => {
    const f = fakeChrome({ 'bfb-old': 'x' });
    const slow = <T>(fn: () => T) => new Promise<T>(r => setTimeout(() => r(fn()), 30));
    const local = f.chrome.storage.local as Record<string, unknown>;
    const set = local.set as (i: Record<string, unknown>) => Promise<void>;
    local.set = (items: Record<string, unknown>) => slow(() => set(items));
    local.remove = (k: string) => slow(() => { delete f.data[k]; });
    (globalThis as { chrome?: unknown }).chrome = f.chrome;
    const kv = await freshKv();
    await kv.loadKv();
    kv.kvSet('bfb-new', 'y');
    kv.kvRemove('bfb-old');
    await kv.kvFlush();
    expect(f.data['bfb-new']).toBe('y');
    expect('bfb-old' in f.data).toBe(false);
  });
  it('a value storage refused is tried again, and kvFlush says when one is still missing', async () => {
    const f = fakeChrome({ 'bfb-kv-migrated': '1', 'bfb-gone': 'x' });
    const local = f.chrome.storage.local as Record<string, unknown>;
    const set = local.set as (i: Record<string, unknown>) => Promise<void>;
    let full = true;
    local.set = (items: Record<string, unknown>) => full ? Promise.reject(new Error('full')) : set(items);
    local.remove = async (k: string) => { if (full) throw new Error('full'); delete f.data[k]; };
    (globalThis as { chrome?: unknown }).chrome = f.chrome;
    const kv = await freshKv();
    await kv.loadKv();
    kv.kvSet('bfb-x', 'new');
    kv.kvRemove('bfb-gone');
    expect(await kv.kvFlush()).toBe(false);
    expect(kv.kvGet('bfb-x')).toBe('new');
    full = false;
    kv.kvSet('bfb-x', 'new');   // the same value again, which is not yet in storage
    expect(await kv.kvFlush()).toBe(true);
    expect(f.data['bfb-x']).toBe('new');
    expect('bfb-gone' in f.data).toBe(false);
  });

  it('the phone says when its browser refused a write, and stores it on the next try', async () => {
    const set = vi.spyOn(localStorage, 'setItem').mockImplementation(() => { throw new Error('QuotaExceededError'); });
    const kv = await freshKv();
    await import('../src/web-shim');
    await kv.loadKv();
    kv.kvSet('bfb-ask-history-v1', 'an answer');
    expect(await kv.kvFlush()).toBe(false);
    let said = '';
    chrome.storage.local.set({ x: 1 }, () => { said = chrome.runtime.lastError?.message ?? ''; });
    expect(said).toMatch(/could not store/);
    set.mockRestore();
    expect(await kv.kvFlush()).toBe(true);
    expect(localStorage.getItem('bfbweb:local:bfb-ask-history-v1')).toBe('"an answer"');
  });
});
