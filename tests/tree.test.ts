import { describe, it, expect } from 'vitest';
import { nestMatches } from '../src/tree';
import type { Entry } from '../src/types';

const e = (name: string): Entry => ({ name, href: 'file:///t/' + name, isDir: !/\.\w+$/.test(name), isParent: false, isHidden: false, rawBytes: 0, dateMs: 0, dateStr: '' });

describe('matches put back in the tree', () => {
  const all = ['a', 'a/b', 'a/b/one.md', 'a/two.md', 'c', 'c/three.md', 'top.md'].map(e);
  const nest = (...names: string[]) => Object.fromEntries([...nestMatches(all.filter(x => names.includes(x.name)), all)].map(([k, v]) => [k, v.map(x => x.name)]));
  it('brings each match with the folders that lead to it, once', () => {
    expect(nest('a/b/one.md', 'a/two.md', 'top.md')).toEqual({ 'a/b': ['a/b/one.md'], a: ['a/b', 'a/two.md'], '': ['a', 'top.md'] });
  });
  it('leaves a folder that matches by itself with nothing under it', () => {
    expect(nest('c')).toEqual({ '': ['c'] });
  });
});
