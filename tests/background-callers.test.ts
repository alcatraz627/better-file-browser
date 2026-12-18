// The worker reads files and reaches the Mac's helpers for bfb's own pages
// only. A bfb script also runs on every website, so the worker checks who asks.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

type Reply = { ok: boolean; error?: string; text?: string };
const EXT = 'chrome-extension://abc/';

function load(open: { id: number; windowId: number; url: string }[] = []) {
  let onMessage: (msg: unknown, sender: { url?: string }, reply: (r: Reply) => void) => unknown = () => {};
  let onConnect: (port: unknown) => void = () => {};
  const fetched: string[] = [], natives: string[] = [], brought: unknown[] = [];
  const chrome = {
    runtime: {
      getURL: (p: string) => EXT + p,
      onMessage: { addListener: (fn: typeof onMessage) => { onMessage = fn; } },
      onConnect: { addListener: (fn: typeof onConnect) => { onConnect = fn; } },
      connectNative: (host: string) => {
        natives.push(host);
        return { onMessage: { addListener: (fn: (r: unknown) => void) => setTimeout(() => fn({ t: 'ok' }), 0) }, onDisconnect: { addListener: () => {} }, postMessage: () => {}, disconnect: () => {} };
      },
    },
    action: { onClicked: { addListener: () => {} }, setIcon: () => Promise.resolve() },
    storage: { local: { get: async () => ({}) } },
    tabs: { onCreated: { addListener: () => {} }, query: async () => open, update: async (id: number, p: unknown) => { brought.push(['tab', id, p]); } },
    windows: { update: async (id: number, p: unknown) => { brought.push(['window', id, p]); } },
  };
  const fetch = async (url: string) => { fetched.push(url); return { text: async () => 'file text' }; };
  runInNewContext(readFileSync('background.js', 'utf8'), { chrome, fetch, AbortController, TextDecoder, Uint8Array, setTimeout, URL });
  const ask = (msg: unknown, url: string) => new Promise<Reply>(resolve => { onMessage(msg, { url }, resolve); });
  const connect = (name: string, url: string) => {
    let closed = false, listening = false;
    onConnect({ name, sender: { url }, disconnect: () => { closed = true; }, onMessage: { addListener: () => { listening = true; } }, onDisconnect: { addListener: () => {} }, postMessage: () => {} });
    return { closed, listening };
  };
  return { ask, connect, fetched, natives, brought };
}

describe('who may ask the worker for files and helpers', () => {
  const FILE = 'file:///Users/sam/notes.md', SITE = 'https://example.com/article';

  it('reads a file for a file:// page and for the extension\'s own pages', async () => {
    const w = load();
    expect(await w.ask({ type: 'bfb-fetch', url: FILE }, 'file:///Users/sam/')).toEqual({ ok: true, text: 'file text' });
    expect((await w.ask({ type: 'bfb-fetch', url: FILE }, EXT + 'design.html')).ok).toBe(true);
    expect(w.fetched).toEqual([FILE, FILE]);
  });
  it('does not read a file for a script on a website', async () => {
    const w = load();
    expect((await w.ask({ type: 'bfb-fetch', url: FILE }, SITE)).ok).toBe(false);
    expect((await w.ask({ type: 'bfb-fetch-image', url: FILE }, SITE)).ok).toBe(false);
    expect(w.fetched).toEqual([]);
  });
  it('reaches a helper only for bfb\'s own pages, and only the helpers bfb installs', async () => {
    const w = load();
    expect((await w.ask({ type: 'bfb-native-oneshot', host: 'com.better_file_browser.notes', payload: {} }, SITE)).ok).toBe(false);
    expect((await w.ask({ type: 'bfb-native-oneshot', host: 'com.other.app', payload: {} }, FILE)).ok).toBe(false);
    expect(w.natives).toEqual([]);
    expect((await w.ask({ type: 'bfb-native-oneshot', host: 'com.better_file_browser.notes', payload: {} }, FILE)).ok).toBe(true);
    expect(w.natives).toEqual(['com.better_file_browser.notes']);
  });
  it('brings forward the Chrome tab already showing a file, for bfb\'s own pages only', async () => {
    const w = load([{ id: 3, windowId: 9, url: 'https://example.com/' }, { id: 4, windowId: 8, url: 'file:///Users/sam/notes.md#top' }]);
    const reply = (await w.ask({ type: 'bfb-focus-tab', url: FILE }, 'file:///Users/sam/')) as unknown as { found: boolean };
    expect(reply.found).toBe(true);
    expect(w.brought).toEqual([['tab', 4, { active: true }], ['window', 8, { focused: true }]]);
    expect(((await w.ask({ type: 'bfb-focus-tab', url: 'file:///Users/sam/other.md' }, 'file:///Users/sam/')) as unknown as { found: boolean }).found).toBe(false);
    expect((await w.ask({ type: 'bfb-focus-tab', url: FILE }, SITE)).ok).toBe(false);
    expect(w.brought).toHaveLength(2);
  });
  it('closes the search and model ports for a website, and keeps them for a file:// page', () => {
    const w = load();
    for (const name of ['bfb-search-fetch', 'bfb-llm']) {
      expect(w.connect(name, SITE)).toEqual({ closed: true, listening: false });
      expect(w.connect(name, FILE)).toEqual({ closed: false, listening: true });
    }
  });
});

// A worker with a model host the test plays, and storage it can read.
function askWorker() {
  let onConnect: (port: unknown) => void = () => {};
  const store: Record<string, unknown> = {};
  const hosts: { say: (m: unknown) => void }[] = [];
  let onMessage: (msg: unknown, sender: { url?: string }, reply: (r: unknown) => void) => unknown = () => {};
  const chrome = {
    runtime: {
      getURL: (p: string) => EXT + p,
      onMessage: { addListener: (fn: typeof onMessage) => { onMessage = fn; } }, onConnect: { addListener: (fn: typeof onConnect) => { onConnect = fn; } },
      connectNative: () => {
        let say: (m: unknown) => void = () => {};
        hosts.push({ say: m => say(m) });
        return { onMessage: { addListener: (fn: typeof say) => { say = fn; } }, onDisconnect: { addListener: () => {} }, postMessage: () => {}, disconnect: () => {} };
      },
    },
    storage: { local: { get: async (k: string) => ({ [k]: store[k] }), set: async (o: object) => { Object.assign(store, o); }, remove: async (k: string) => { delete store[k]; } } },
  };
  runInNewContext(readFileSync('background.js', 'utf8'), { chrome, AbortController, TextDecoder, Uint8Array, atob, setTimeout });
  const page = () => {
    let post: (m: unknown) => void = () => {};
    const got: { t: string; [k: string]: unknown }[] = [];
    onConnect({ name: 'bfb-llm', sender: { url: 'file:///a' }, disconnect: () => {}, onMessage: { addListener: (fn: typeof post) => { post = fn; } }, onDisconnect: { addListener: () => {} }, postMessage: (m: { t: string }) => { got.push(m); } });
    return { post: (m: unknown) => post(m), got };
  };
  const native = (payload: object) => new Promise<{ response: unknown }>(r => { onMessage({ type: 'bfb-native-oneshot', host: 'com.better_file_browser.notes', payload }, { url: 'file:///a' }, r as (x: unknown) => void); });
  return { page, hosts, native };
}
const settled = () => new Promise(r => setTimeout(r, 5));

describe('an Ask answer held by the worker', () => {
  it('is kept after a page was told it ended, until a page says it is stored', async () => {
    const w = askWorker(), a = w.page();
    a.post({ op: 'query', job: { id: 'j1' } });
    w.hosts[0].say({ t: 'chunk', text: 'hi' }); w.hosts[0].say({ t: 'done' });
    expect(a.got[a.got.length - 1].t).toBe('done');
    const list = async () => { const p = w.page(); await settled(); p.post({ op: 'orphans' }); await settled(); return (p.got[0].list as { job: { id: string }; text: string }[]).map(o => o.job.id + o.text); };
    expect(await list()).toEqual(['j1hi']);
    expect(await list()).toEqual(['j1hi']);
    a.post({ op: 'filed', ids: ['j1'] });
    expect(await list()).toEqual([]);
  });
  it('that is stopped ends for the other pages watching it', () => {
    const w = askWorker(), a = w.page(), b = w.page();
    a.post({ op: 'query', job: { id: 'j1' } });
    b.post({ op: 'attach', id: 'j1' });
    a.post({ op: 'cancel', id: 'j1' });
    expect(b.got[b.got.length - 1]).toMatchObject({ t: 'error', code: 'cancelled' });
  });
});

describe('a reply over Chrome\'s message limit', () => {
  it('is joined from its parts, a character split between two included', async () => {
    const w = askWorker(), reply = { t: 'note', text: 'x 😀 é' }, bytes = new TextEncoder().encode(JSON.stringify(reply));
    const got = w.native({ op: 'read' });
    const cut = bytes.indexOf(0xF0) + 2, b64 = (b: Uint8Array) => btoa(String.fromCharCode(...b));
    w.hosts[0].say({ t: 'part', data: b64(bytes.slice(0, cut)), last: false });
    w.hosts[0].say({ t: 'part', data: b64(bytes.slice(cut)), last: true });
    expect(JSON.parse(JSON.stringify((await got).response))).toEqual(reply);
  });
});
