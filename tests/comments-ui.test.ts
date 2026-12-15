import { commentHtml } from '../src/comments-ui';
// @vitest-environment jsdom
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { forOwner, mountComments } from '../src/comments-ui';
import { visibleOf } from '../src/comment-anchor';
import { notes, type CommentsReply, type DocThread } from '../src/notes';

describe('visibleOf', () => {
  it.each([
    ['ship on **Friday** after the [smoke run](notes.txt)', 'ship on Friday after the smoke run'],
    ['## Risks', 'Risks'],
    ['- [x] done item', 'done item'],
    ['> quoted *words* here', 'quoted words here'],
    ['use `npm test` now', 'use npm test now'],
    ['line one\nline two', 'line one line two'],
    ['snake_case_name stays', 'snake_case_name stays'],
    ['a note[^1] here', 'a note here'],
  ])('%j reads as %j', (src, want) => expect(visibleOf(src)).toBe(want));
});

const thread = (authors: ('human' | 'agent')[], texts: string[] = [], status: 'open' | 'done' = 'open'): DocThread => ({
  id: 't', status, created: '', anchor: { exact: 'x', line: 1, offset: 0 }, place: { state: 'anchored', offset: 0, length: 1, line: 1 },
  comments: authors.map((k, i) => ({ id: `c${i}`, author: k === 'human' ? { kind: 'human' } : { kind: 'agent', alias: 'bfb' }, created: '', text: texts[i] ?? '' })),
});

describe('forOwner', () => {
  it('waits on the owner when an agent spoke last', () => expect(forOwner(thread(['human', 'agent']))).toBe(true));
  it('not when the owner spoke last', () => expect(forOwner(thread(['agent', 'human']))).toBe(false));
  it('never for a done thread', () => expect(forOwner(thread(['agent'], [], 'done'))).toBe(false));
});

describe('a comment that holds a tag', () => {
  it('shows the tag as typed and draws nothing', () => {
    const html = commentHtml('look <img src="http://remote.example/x.png"> and <b>this</b>');
    expect(html).not.toContain('<img');
    expect(html).not.toContain('<b>');
    expect(html).toContain('&lt;img');
  });
  it('holds in a list line too, and keeps Markdown working', () => {
    const html = commentHtml('- <script>x</script> **bold**');
    expect(html).not.toContain('<script');
    expect(html).toContain('<strong>bold</strong>');
  });
});

describe('comments sent to the Mac', () => {
  const settle = () => new Promise(r => setTimeout(r, 0));
  const reply = (threads: DocThread[] = [], stamp = '1:1'): CommentsReply => ({ rel: 'a.md', threads, where: 'main checkout', companion: '/main/a.md.bfb.json', notes: [], doc: { id: 'd' }, stamp });
  const mount = (text = 'say it here') => {
    document.body.innerHTML = '<div id="fe"><div id="page"></div><div id="cm"></div><div id="fe-cm-add"></div></div>';
    const edited = vi.fn((t: string) => { text = t; });
    mountComments({ page: document.getElementById('page')!, box: document.getElementById('cm')!, href: 'file:///wt/a.md', path: '/wt/a.md', root: () => '/wt', rel: () => 'a.md', text: () => text,
      allow: async () => true, status: () => {}, toast: () => {}, changed: () => {}, reveal: () => {}, toggle: () => {}, edited, signal: new AbortController().signal });
    return { edited };
  };
  beforeEach(() => { vi.stubGlobal('CSS', { escape: (x: string) => x }); vi.stubGlobal('matchMedia', () => ({ matches: true })); Element.prototype.scrollIntoView = () => {}; });
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it('a reply sent again after a lost answer carries the same id, and a later one its own', async () => {
    const t = thread(['agent'], ['hi']);
    vi.spyOn(notes, 'commentsRead').mockResolvedValue(reply([t]));
    const write = vi.spyOn(notes, 'commentsWrite').mockRejectedValueOnce(new Error('no answer')).mockResolvedValue(reply([t]));
    mount(); await settle(); await settle();
    const send = async () => {
      if (!document.querySelector('textarea[data-for="t"]')) document.querySelector<HTMLElement>('.fe-cm-th[data-id="t"]')!.click();
      await settle();
      const ta = document.querySelector<HTMLTextAreaElement>('textarea[data-for="t"]')!;
      ta.value = 'yes'; ta.dispatchEvent(new Event('input', { bubbles: true }));
      ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', metaKey: true, bubbles: true, cancelable: true }));
      await settle(); await settle();
    };
    await send(); await send(); await send();
    const ids = write.mock.calls.map(c => c[2][0].cid);
    expect(ids[0]).toMatch(/^c-[0-9a-f]{32}$/);
    expect(ids[1]).toBe(ids[0]);
    expect(ids[2]).not.toBe(ids[0]);
  });
  it('accepting a suggestion is one request, and the page never writes the file itself', async () => {
    const t = thread(['agent'], ['better']);
    t.place = { state: 'anchored', offset: 4, length: 2, line: 1 };
    t.comments[0].suggestion = { replace: 'them', state: 'pending' };
    vi.spyOn(notes, 'commentsRead').mockResolvedValue(reply([t]));
    vi.spyOn(notes, 'fileRead').mockResolvedValue({ text: 'say it here', mtime: 7 });
    const file = vi.spyOn(notes, 'fileWrite'), accept = vi.spyOn(notes, 'suggestAccept').mockResolvedValue({ ...reply(), text: 'say them here', mtime: 8 });
    const { edited } = mount(); await settle(); await settle();
    if (!document.querySelector('[data-a="accept"]')) document.querySelector<HTMLElement>('.fe-cm-th[data-id="t"]')!.click();
    await settle();
    document.querySelector<HTMLElement>('[data-a="accept"]')!.click();
    await settle(); await settle();
    expect(accept).toHaveBeenCalledWith('/wt', 'a.md', { thread: 't', comment: 'c0', start: 4, end: 6, expectMtime: 7 });
    expect(file).not.toHaveBeenCalled();
    expect(edited).toHaveBeenCalledWith('say them here');
  });
});
