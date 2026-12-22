import { describe, it, expect, beforeEach, vi } from 'vitest';

async function fresh() {
  vi.resetModules();
  const kv = await import('../src/kv');
  await kv.loadKv();
  return import('../src/ask-history');
}
const turn = (q: string, at: number, a = 'answer') => ({ q, a, model: 'small', ms: 10, at });

describe('ask history', () => {
  beforeEach(() => localStorage.clear());

  it('keeps chats per subject, newest first, titled by their first question', async () => {
    const h = await fresh();
    h.addTurn('/a.md', 'c1', turn('What is this?', 1));
    h.addTurn('/a.md', 'c2', turn('Summarize', 2));
    h.addTurn('/a.md', 'c1', turn('And then?', 3));
    h.addTurn('/b.md', 'c3', turn('Other file', 4));
    const chats = h.chatsFor('/a.md');
    expect(chats.map(c => c.id)).toEqual(['c1', 'c2']);
    expect(chats[0].title).toBe('What is this?');
    expect(chats[0].turns.map(t => t.q)).toEqual(['What is this?', 'And then?']);
    expect(h.chatsFor('/b.md')).toHaveLength(1);
  });

  it('a folder lists its own chats and those up to four levels down', async () => {
    const h = await fresh();
    h.addTurn('/p/', 'self', turn('The folder', 1));
    h.addTurn('/p/a.md', 'file', turn('A file', 2));
    h.addTurn('/p/x/y/z/w.md', 'four', turn('Four down', 3));
    h.addTurn('/p/x/y/z/q/deep.md', 'five', turn('Five down', 4));
    h.addTurn('/pq/b.md', 'beside', turn('A sibling with a shared prefix', 5));
    h.addTurn('/other.md', 'out', turn('Elsewhere', 6));
    expect(h.chatsUnder('/p/').map(c => c.chat.id)).toEqual(['four', 'file', 'self']);
    expect(h.chatsUnder('/p').map(c => c.chat.id)).toEqual(['four', 'file', 'self']);
    expect(h.chatsUnder('/p/', 1).map(c => c.chat.id)).toEqual(['file', 'self']);
  });

  it('deletes a chat, and forgets a subject with none left', async () => {
    const h = await fresh();
    h.addTurn('/a.md', 'c1', turn('One', 1));
    h.deleteChat('/a.md', 'c1');
    expect(h.chatsFor('/a.md')).toEqual([]);
  });

  it('a question is a chat as soon as it is sent, and its answer takes its place', async () => {
    const h = await fresh();
    h.addTurn('/a.md', 'c1', { ...turn('Why?', 1, ''), pending: true });
    expect(h.chatsFor('/a.md')[0]).toMatchObject({ title: 'Why?', turns: [{ pending: true }] });
    h.addTurn('/a.md', 'c1', turn('Why?', 1, 'Because'));
    expect(h.chatsFor('/a.md')[0].turns).toEqual([turn('Why?', 1, 'Because')]);
  });

  it('a chat can be given a title, kept as it goes on; an empty one is its first question again', async () => {
    const h = await fresh();
    h.addTurn('/a.md', 'c1', turn('Why?', 1));
    h.renameChat('/a.md', 'c1', '  The   reason ');
    h.addTurn('/a.md', 'c1', turn('And?', 2));
    expect(h.chatsFor('/a.md')[0].title).toBe('The reason');
    h.renameChat('/a.md', 'c1', ' ');
    expect(h.chatsFor('/a.md')[0].title).toBe('Why?');
  });

  it('caps chats per subject at twenty, dropping the oldest', async () => {
    const h = await fresh();
    for (let i = 0; i < 25; i++) h.addTurn('/a.md', 'c' + i, turn('Q' + i, i));
    const ids = h.chatsFor('/a.md').map(c => c.id);
    expect(ids).toHaveLength(20);
    expect(ids).not.toContain('c0');
    expect(ids[0]).toBe('c24');
  });

  it('the line under an answer names model, tokens and time, and leaves out what is unknown', async () => {
    const h = await fresh();
    expect(h.turnMeta({ q: 'q', a: 'a', model: 'small', ms: 4200, at: 1, tokensIn: 1204, tokensOut: 388 })).toBe('small · in 1,204 · out 388 · 4.2s');
    expect(h.turnMeta({ q: 'q', a: 'a', model: 'gemini-3.8-flash', ms: 900, at: 1 }, true)).toBe('gemini-3.8-flash · 0.9s · shortened to fit');
    expect(h.turnMeta({ q: 'q', a: 'a', model: 'small', ms: 0, at: 1, stopped: true })).toBe('small · stopped');
    expect(h.turnMeta({ q: 'q', a: 'a', model: 'stopped', ms: 0, at: 1 })).toBe('Stopped');
  });

  it('a follow-up carries the last turns and stays under the limit', async () => {
    const h = await fresh();
    expect(h.withHistory([], 'Q')).toBe('Q');
    const turns = [turn('first', 1, 'one'), turn('second', 2, 'two')];
    const p = h.withHistory(turns, 'third');
    expect(p).toContain('Q: first\nA: one');
    expect(p.endsWith('Now: third')).toBe(true);
    const long = [turn('old', 1, 'x'.repeat(5000)), turn('recent', 2, 'short')];
    const q = h.withHistory(long, 'next', 4000);
    expect(q).toContain('Q: recent');
    expect(q).not.toContain('Q: old');
  });
});

describe('an answer that ended away from its page', () => {
  const base = { q: 'Why?', model: 'small', at: 1000 };
  it('becomes a full turn when it finished', async () => {
    const { endedTurn } = await fresh();
    const t = endedTurn(base, 'Because.', { t: 'done', model: 'gemma', ms: 900, tokens_in: 10, tokens_out: 3 });
    expect(t).toMatchObject({ q: 'Why?', a: 'Because.', model: 'gemma', ms: 900, tokensIn: 10, tokensOut: 3 });
    expect(t.stopped).toBeUndefined();
  });
  it('keeps what it said, marked stopped, when it was cut off', async () => {
    const { endedTurn } = await fresh();
    expect(endedTurn(base, 'Partly', { t: 'error', code: 'disconnected' })).toMatchObject({ a: 'Partly', stopped: true });
  });
  it('is a failed turn when it said nothing', async () => {
    const { endedTurn } = await fresh();
    expect(endedTurn(base, '', { t: 'error', code: 'timeout' })).toMatchObject({ a: '', error: 'timeout' });
  });
});

describe('one answer watched from two tabs', () => {
  beforeEach(() => localStorage.clear());
  it('is filed once', async () => {
    const { addTurn, chatsFor } = await fresh();
    const t = { q: 'Why?', a: 'Because.', model: 'small', ms: 9, at: 4242 };
    addTurn('/f', 'c1', t);
    addTurn('/f', 'c1', { ...t });
    expect(chatsFor('/f')[0].turns.length).toBe(1);
  });
  it('a deleted chat stays deleted when its answer finishes later', async () => {
    const h = await fresh();
    h.addTurn('/a.md', 'c1', { ...turn('Why?', 1, ''), pending: true });
    h.deleteChat('/a.md', 'c1');
    h.addTurn('/a.md', 'c1', turn('Why?', 1, 'Because'));
    expect(h.chatsFor('/a.md')).toEqual([]);
    h.addTurn('/a.md', 'c2', turn('Other', 2));
    expect(h.chatsFor('/a.md').map(c => c.id)).toEqual(['c2']);
  });
});

describe('asking', () => {
  it('reads the file the question was about, though another chat is open by then', async () => {
    let read!: (text: string) => void;
    const sent = vi.fn(() => ({ leave() {} }));
    vi.resetModules();
    vi.doMock('../src/file-fetch', () => ({ fetchFileText: () => new Promise<string>(r => { read = r; }) }));
    vi.doMock('../src/llm', async old => ({ ...await old<object>(), llmQuery: sent }));
    const { asker } = await import('../src/ask-send');
    const giveBack = vi.fn(), turn = document.createElement('div');
    const now = { key: '/a.md', about: { name: 'a.md', path: '/a.md', href: 'file:///a.md' }, turns: [], attached: [], chatId: 'c1', subject: 'a.md', cancel: null, leave: null };
    turn.scrollIntoView = () => {};
    const ask = asker({ settings: {} } as never, now as never, { turnEl: () => turn, turnData: new Map(), asks: new Map(), paintError() {} } as never, {
      models: { usable: () => true, model: () => 'small', modelName: () => 'small', showStop() {} }, runs: { run() {}, watchAway() {} }, chatChanged() {}, giveBack,
    } as never);
    const asked = ask('qa', 'Why?');
    (now.leave as unknown as () => void)();
    Object.assign(now, { key: '/', about: null, turns: [], chatId: '' });
    read('Words of a');
    await asked;
    expect(giveBack).not.toHaveBeenCalled();
    expect(sent).toHaveBeenCalledWith(expect.objectContaining({ ctx: 'Words of a', ctxName: 'a.md', path: '/a.md' }), expect.anything(), expect.objectContaining({ subject: '/a.md', chatId: 'c1' }));
    vi.doUnmock('../src/file-fetch'); vi.doUnmock('../src/llm');
  });
});
