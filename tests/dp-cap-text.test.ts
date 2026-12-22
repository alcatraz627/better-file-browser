import { describe, expect, it } from 'vitest';
import { BoxTexts, bothTexts } from '../src/dp-cap-text';
import type { CaptureStore } from '../src/dp-io';

/** A page over one stand-in disk, as native/dp_captures.py answers: a save made over other words is refused. */
function page(disk: { text: string; down?: boolean }) {
  let seen = disk.text, last: Promise<unknown> = Promise.resolve();
  const news: unknown[] = [], list = () => ({ takes: [], texts: disk.text ? { box: disk.text } : {} });
  const refuse = (code: string) => { throw Object.assign(new Error(code), { code }); };
  const store = { list: async () => list(), text: async (_id: string, text: string, was: string) => {
    await new Promise(r => setTimeout(r, 5));
    if (disk.down) refuse('notes_io');
    if (was !== disk.text) refuse('notes_conflict');
    disk.text = text.trim() ? text : ''; return list();
  } } as unknown as CaptureStore;
  const change = (work: (s: CaptureStore) => Promise<{ texts: Record<string, string> }>) => {
    const next = last.then(() => work(store)).then(l => { seen = l.texts.box ?? ''; });
    last = next.catch(() => {});
    return next;
  };
  return { news, texts: new BoxTexts({ change: change as never, saved: () => seen, told: (_id, how) => news.push(typeof how === 'object' ? 'failed' : how) }) };
}

describe('words typed into a box', () => {
  it('are saved by a flush, with what is typed while it saves', async () => {
    const disk = { text: '' }, { texts } = page(disk);
    texts.typed('box', 'Tea', true);
    const going = texts.flush();
    texts.typed('box', 'Tea at four', true);
    await going;
    expect([disk.text, texts.unsaved()]).toEqual(['Tea at four', false]);
    texts.typed('box', 'Tea', false);
    texts.typed('box', 'Tea at four', false);
    await texts.flush();
    expect(disk.text).toBe('Tea at four');
  });
  it('stay typed when they cannot be saved', async () => {
    const disk = { text: 'old', down: true }, { texts, news } = page(disk);
    texts.typed('box', 'new words', false);
    await texts.flush();
    texts.drew('box');
    expect([texts.text('box'), texts.unsaved(), news[news.length - 1]]).toEqual(['new words', true, 'failed']);
    disk.down = false;
    await texts.flush();
    expect([disk.text, texts.unsaved()]).toEqual(['new words', false]);
  });
  it('are kept beside what another tab typed', async () => {
    const disk = { text: 'List:' }, a = page(disk), b = page(disk);
    a.texts.typed('box', 'List: milk', false); await a.texts.flush();
    b.texts.typed('box', 'List: eggs', false); await b.texts.flush();
    expect(disk.text).toBe('List: milk\n\neggs');
    expect(b.news[b.news.length - 1]).toBe('joined');
    expect([bothTexts('', 'one', 'one two'), bothTexts('', 'one two', 'one')]).toEqual(['one two', 'one two']);
  });
});
