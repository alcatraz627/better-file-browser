import { bestMatch, wireFilterBox } from '../src/filter-box';
import { describe, it, expect } from 'vitest';
import { EMPTY_FIND, isEmptyFind, isTextCandidate, searchContents, scanContent, textPatternError, findToHash, findFromHash, folderHash, lookFromHash, describeFind, isViewPath } from '../src/find';
import { marked, spotsOf } from '../src/marked';
import { renderHitSnippet } from '../src/render';
import type { Entry } from '../src/types';

const f = (name: string, bytes = 10, isDir = false): Entry =>
  ({ name, href: 'file:///r/' + name, isDir, isParent: false, isHidden: false, rawBytes: bytes, dateMs: NaN, dateStr: '' });

describe('marking what matched', () => {
  it('marks each word once, in order, and leaves the rest escaped', () => {
    expect(marked('a<b>.md', spotsOf('a<b>.md', ['MD', 'a']))).toBe('<mark>a</mark>&lt;b&gt;.<mark>md</mark>');
    expect(marked('readme', spotsOf('readme', ['adm', 'dme']))).toBe('re<mark>adm</mark>e');
    expect(spotsOf('readme', ['', 'zip'])).toEqual([]);
    expect(spotsOf('İx.md', ['x'])).toEqual([]);
  });
});

describe('find query', () => {
  it('detects an empty query', () => {
    expect(isEmptyFind(EMPTY_FIND)).toBe(true);
    expect(isEmptyFind({ ...EMPTY_FIND, scope: 'deep' })).toBe(false);
  });
  it('picks text candidates by type and size', () => {
    expect(isTextCandidate(f('a.md'))).toBe(true);
    expect(isTextCandidate(f('a.png'))).toBe(false);
    expect(isTextCandidate(f('big.txt', 3 * 1024 * 1024))).toBe(false);
    expect(isTextCandidate(f('dir', -1, true))).toBe(false);
  });
});

describe('searchContents', () => {
  const docs: Record<string, string> = {
    'file:///r/a.md': 'Hello\nworld hello\n',
    'file:///r/b.txt': 'nothing here\n',
    'file:///r/c.txt': 'boom',
  };
  const read = async (h: string) => { if (h.endsWith('c.txt')) throw new Error('nope'); return docs[h]; };
  it('counts matches, keeps the first matching line, reports progress and failures', async () => {
    const seen: number[] = [];
    const r = await searchContents([f('a.md'), f('b.txt'), f('c.txt')], read, { ...EMPTY_FIND, text: 'hello' }, d => seen.push(d));
    expect(r.hits.get('file:///r/a.md')).toEqual({ count: 2, line: 'Hello', start: 0, end: 5, lineNumber: 1 });
    expect(r.hits.has('file:///r/b.txt')).toBe(false);
    expect(r.failed).toBe(1);
    expect(r.scanned).toBe(3);
    expect(seen[seen.length - 1]).toBe(3);
  });
  it('bounds and escapes a first-match snippet without losing its highlighted span', () => {
    const hit = scanContent('prefix '.repeat(40) + '<script> & "needle" tail', { ...EMPTY_FIND, text: 'needle' })!;
    expect(hit.line.length).toBeLessThanOrEqual(182);
    const html = renderHitSnippet(hit);
    expect(html).toContain('<mark>needle</mark>');
    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('<script>');
  });
  it('keeps a zero-length regex finite and gives old saved views literal semantics', () => {
    const q = { ...EMPTY_FIND, text: '^|x', textRegex: true };
    expect(textPatternError(q)).toBeNull();
    expect(scanContent('x\ny', q)?.count).toBe(2);
    expect(textPatternError({ ...q, text: '(' })).toBe('Invalid text regex');
    const old = '#find=' + encodeURIComponent(JSON.stringify({ scope: 'here', text: 'a.b', exts: [] }));
    const restored = findFromHash(old)!;
    expect(restored.textRegex).toBe(false);
    expect(scanContent('a.b axb', restored)?.count).toBe(1);
  });
  it('stops scheduling work when a query is cancelled during four reads', async () => {
    const pending: Array<(text: string) => void> = [];
    let cancelled = false;
    const files = Array.from({ length: 12 }, (_, i) => f(`${i}.txt`));
    const task = searchContents(files, () => new Promise(resolve => pending.push(resolve)),
      { ...EMPTY_FIND, text: 'hit' }, undefined, () => cancelled);
    await Promise.resolve();
    expect(pending).toHaveLength(4);
    pending[0]('hit');
    await new Promise(resolve => setTimeout(resolve, 0));
    cancelled = true;
    pending.slice(1).forEach(resolve => resolve('hit'));
    const result = await task;
    expect(result.cancelled).toBe(true);
    expect(result.hits.size).toBe(1);
    expect(pending).toHaveLength(5);
  });
  it('respects case sensitivity and cancellation', async () => {
    const r = await searchContents([f('a.md')], read, { ...EMPTY_FIND, text: 'hello', caseSensitive: true });
    expect(r.hits.get('file:///r/a.md')?.count).toBe(1);
    const c = await searchContents([f('a.md'), f('b.txt')], read, { ...EMPTY_FIND, text: 'x' }, undefined, () => true);
    expect(c.cancelled).toBe(true);
    expect(c.scanned).toBe(0);
  });
});

describe('saved view hash', () => {
  it('round-trips a query through the hash and labels it', () => {
    const q = { ...EMPTY_FIND, scope: 'deep' as const, name: 'plan', exts: ['md'], text: 'todo' };
    const h = findToHash(q);
    expect(isViewPath('/x/' + h)).toBe(true);
    expect(findFromHash(h)).toEqual(q);
    expect(findToHash(EMPTY_FIND)).toBe('');
    expect(findFromHash('#other')).toBeNull();
    expect(describeFind(q)).toBe('plan .md "todo" in subfolders');
    expect(describeFind(EMPTY_FIND)).toBe('everything');
  });

  it('carries the filter and the open preview together in a folder address', () => {
    const q = { ...EMPTY_FIND, name: 'a&look=b', regex: true };
    for (const look of ['', 'sub/R&D plan #2.md']) {
      const h = folderHash(q, look);
      expect([findFromHash(h), lookFromHash(h)]).toEqual([q, look]);
    }
    expect([folderHash(EMPTY_FIND), lookFromHash(folderHash(EMPTY_FIND, 'x.md')), findFromHash(folderHash(EMPTY_FIND, 'x.md'))]).toEqual(['', 'x.md', null]);
    expect(lookFromHash('#look=%E0%A4')).toBe('');
  });

  it('keeps a folders-only or files-only view, which has no extension', () => {
    const q = { ...EMPTY_FIND, kind: 'folders' as const };
    expect(findToHash(q)).not.toBe('');
    expect(findFromHash(findToHash(q))).toEqual(q);
    expect(describeFind(q)).toBe('folders');
    expect(findFromHash('#find=' + encodeURIComponent(JSON.stringify({ kind: 'bogus', name: 'x' })))!.kind).toBeUndefined();
  });
});

describe('the best match in the filter box', () => {
  const names = [null, 'plan-old.md', 'my plan.md', 'plan.md', 'planning'];
  it('is the exact name, then one that starts with the words, then the first', () => {
    expect(bestMatch(names, 'plan')).toBe(3);
    expect(bestMatch(names, 'PLAN.md')).toBe(3);
    expect(bestMatch(names, 'plann')).toBe(4);
    expect(bestMatch(names, 'old')).toBe(1);
    expect(bestMatch([null], 'old')).toBe(-1);
  });
  it('stays selected, or the row the arrows moved to does, when the rows are drawn again', () => {
    document.body.innerHTML = '<input>';
    const input = document.querySelector('input')!;
    let rows = ['report-a', 'report-b'], at = -1;
    const box = wireFilterBox(input, { names: () => rows, key: i => rows[i], at: () => at, select: i => { at = i; }, open() {}, ask() {}, ready: async () => {} });
    const redraw = (next: string[]) => { rows = next; at = -1; box.drawn(); return rows[at]; };
    input.focus(); input.value = 'report'; input.dispatchEvent(new Event('input'));
    expect(redraw(['report-a', 'report-b'])).toBe('report-a');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    expect(redraw(['report-0', 'report-a', 'report-b'])).toBe('report-b');
    expect(redraw(['report-0'])).toBe('report-0');
    input.blur();
    expect(redraw(['report-0'])).toBeUndefined();
  });
});
