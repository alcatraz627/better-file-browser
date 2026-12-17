// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import type { Entry } from '../src/types';
import { listRows, type Kids, type ListState } from '../src/preview-files';

const ROOT = 'file:///a/';
const file = (path: string, o: Partial<Entry> = {}): Entry => ({ name: path.split('/').pop()!, href: ROOT + path, isDir: false, isParent: false, isHidden: false, rawBytes: 1, dateMs: 1, dateStr: '', ...o });
const dir = (path: string): Entry => file(path, { href: `${ROOT}${path}/`, isDir: true });
const state = (o: Partial<ListState> = {}): ListState => ({ q: '', type: '', sort: 'folder', opened: new Set(), kids: new Map(), deep: null, ...o });
const here = [file('b.md', { rawBytes: 5 }), dir('sub'), file('a.txt', { rawBytes: 9 }), file('x.bin')];
const shows = (e: Entry) => !e.name.endsWith('.bin');
const draw = (s: ListState) => listRows(here, s, shows, ROOT).map(r => '  '.repeat(r.depth) + (r.e ? r.e.name.split('/').pop() : r.kind));

describe('the list beside a preview', () => {
  it('keeps the folder order and leaves out files with no preview', () => expect(draw(state())).toEqual(['b.md', 'sub', 'a.txt']));
  it('sorts with folders on top', () => expect(draw(state({ sort: 'largest' }))).toEqual(['sub', 'a.txt', 'b.md']));
  it('an opened folder shows its files, or why it has none', () => {
    const opened = new Set([ROOT + 'sub/']), with_ = (k: Kids) => draw(state({ opened, kids: new Map([[ROOT + 'sub/', k]]) }));
    expect(with_([file('sub/in.md')])).toEqual(['b.md', 'sub', '  in.md', 'a.txt']);
    expect(with_([file('sub/in.bin')])).toContain('  none');
    expect(with_('failed')).toContain('  failed');
  });
  it('finding looks at the whole path below the folder, and lists each file once', () => {
    const deep = [file('a.txt'), file('sub/in.md', { name: 'sub/in.md' }), file('sub/other.md', { name: 'sub/other.md' })];
    expect(draw(state({ q: 'sub in', deep }))).toEqual(['in.md']);
    expect(draw(state({ q: 'a.txt', deep }))).toEqual(['a.txt']);
    // The folder's own rows carry the short address, the ones read from below the long one.
    const short = [file('a.txt', { href: '/a/a.txt' })];
    expect(listRows(short, state({ q: 'a.txt', deep }), shows, ROOT)).toHaveLength(1);
  });
  it('one kind of file keeps the folders', () => expect(draw(state({ type: 'md' }))).toEqual(['b.md', 'sub']));
});
