import { describe, it, expect } from 'vitest';
import { scan, defsFor, docFor, type Scan } from '../src/symbols';

const defs = (s: Scan) => s.defs.map(d => `${d.owner ? d.owner + '.' : ''}${d.name}:${d.kind}`);
const at = (src: string, needle: string, n = 0) => { let i = -1; for (let k = 0; k <= n; k++) i = src.indexOf(needle, i + 1); return i; };

const TS = `import React, { useState, type Dispatch as Send } from "react";
import * as path from 'node:path';
import { own } from "./own";
export { helper } from './helper';
export * from './more';
/** What a row holds. function notMe() {} */
export interface Row { id: string; size?: number; load(force: boolean): void }
export type Pair<T> = { left: T; right: T };
export type Id = string | number;
enum Tone { Loud = 'x', Quiet }
export const LIMIT = 20;
// Adds two.
export const add = (a: number, b = 1): number => a + b;
const { left, right: r2 } = pick(), other = 3;
export default async function main(rows: Row[], { deep, wide: w }: Opts = {}) {
  const total = (rows.length + 1) * 2;
  for (const row of rows) { const size = row.size; use(size, \`\${total} rows\`); }
  return rows.map(row => row.id);
}
class Store<T> extends Base {
  private items: Map<string, T> = new Map();
  constructor(private readonly name: string) { super(); }
  static of(x: string) { return new Store(x); }
  get size() { return this.items.size; }
  async save(key: string): Promise<void> { const local = key; if (local) { await go(local); } }
}
`;

it('reads past a regex holding a slash or a backtick in brackets', () => {
  const s = scan('const m = t.match(/[,./`]+/);\nconst f = s => /[/`]/.test(s);\nexport function after() {}\n', 'ts')!;
  expect(defs(s)).toEqual(expect.arrayContaining(['m:const', 'f:function', 'after:function']));
});

describe('symbols in a TypeScript file', () => {
  const s = scan(TS, 'ts')!;
  it('finds what is defined, and never a name inside a comment or a string', () => {
    const d = defs(s);
    for (const want of ['Row:interface', 'Pair:type', 'Id:type', 'Tone:enum', 'LIMIT:const', 'add:function', 'left:const', 'r2:const', 'main:function', 'Store:class', 'total:local', 'a:param', 'b:param', 'rows:param', 'deep:param', 'w:param',
      'Row.id:field', 'Row.size:field', 'Row.load:method', 'Pair.left:field', 'Store.items:field', 'Store.of:method', 'Store.size:method', 'Store.save:method', 'name:param', 'local:local']) expect(d).toContain(want);
    expect(d.join()).not.toMatch(/notMe|wide:|if:|for:|constructor:param|number:/);
  });
  it('a type used in a parameter is not a parameter', () => {
    expect(s.defs.filter(d => d.kind === 'param').map(d => d.name)).not.toContain('Row');
    expect(s.defs.filter(d => d.kind === 'param').map(d => d.name)).not.toContain('string');
  });
  it('reads imports under their own names, and what is passed on', () => {
    expect(s.imports.map(i => `${i.name}<${i.orig}<${i.module}`)).toEqual(['React<default<react', 'useState<useState<react', 'Send<Dispatch<react', 'path<*<node:path', 'own<own<./own']);
    expect(s.reexports).toEqual([{ name: 'helper', orig: 'helper', module: './helper' }, { name: '*', orig: '*', module: './more' }]);
    expect(s.exportedAs.default).toBe('main');
  });
  it('one name in two blocks means the one whose block you are in', () => {
    const src = 'const x = 1;\nfunction a() { const x = 2; return x; }\nfunction b(x) { return x; }\nuse(x);';
    const t = scan(src, 'js')!;
    const line = (pos: number) => defsFor(t, 'x', pos, false).map(d => `${d.line}:${d.kind}`);
    expect(line(at(src, 'x; }', 0))).toEqual(['2:local']);
    expect(line(at(src, 'x; }', 1))).toEqual(['3:param']);
    expect(line(src.lastIndexOf('x'))).toEqual(['1:const']);
  });
  it('after a dot it means the members so called', () => {
    expect(defsFor(s, 'size', at(TS, 'row.size') + 4, true).map(d => d.owner)).toEqual(['Row', 'Store']);
  });
  it('a name used inside a template string counts as a use', () => {
    expect(s.words.filter(w => w.name === 'total').map(w => w.line)).toEqual([16, 17]);
  });
  it('the words above a definition explain it', () => {
    const doc = (n: string) => docFor(TS, s.defs.find(d => d.name === n)!, 'ts');
    expect(doc('Row')).toBe('What a row holds. function notMe() {}');
    expect(doc('add')).toBe('Adds two.');
    expect(doc('LIMIT')).toBe('');
  });
});

const PY = `import os.path as osp, json
from .rows import Row, build as make
from pkg.mod import (
    one,
    two as deux,
)
LIMIT: int = 20

class Store(Base):
    """Keeps rows.

    def nope(): pass
    """
    kind = "x"

    def __init__(self, path: str, *, deep=False, **rest):
        self.path = path

    @property
    async def size(self):
        # def nope2(): pass
        total = 0
        for i, row in enumerate(self.rows):
            total += 1
        return total

def main(store: Store, n=1):
    with open(store.path) as f:
        return [n for line in f]
`;
describe('symbols in a Python file', () => {
  const s = scan(PY, 'py')!;
  it('finds definitions by their indentation, and nothing in a docstring', () => {
    const d = defs(s);
    for (const want of ['LIMIT:const', 'Store:class', 'Store.kind:field', 'Store.__init__:method', 'Store.path:field', 'path:param', 'deep:param', 'rest:param', 'Store.size:method', 'total:local', 'row:local', 'main:function', 'store:param', 'f:local']) expect(d).toContain(want);
    expect(d.join()).not.toMatch(/nope|self:|Row:|str:/);
    expect(d.filter(x => x === 'total:local')).toHaveLength(1);
  });
  it('reads imports, across lines too', () => {
    expect(s.imports.map(i => `${i.name}<${i.orig}<${i.module}`)).toEqual(expect.arrayContaining(['osp<*<os.path', 'json<*<json', 'Row<Row<.rows', 'make<build<.rows', 'one<one<pkg.mod', 'deux<two<pkg.mod']));
  });
  it('a docstring explains its class', () => {
    expect(docFor(PY, s.defs.find(d => d.name === 'Store')!, 'py')).toMatch(/^Keeps rows\./);
  });
});

it('holds names to lambdas and comprehensions, past nested templates and braces in types', () => {
  const py = scan('rows = [r.id for r in load(lambda k: k) if r]\nprint(r)\n', 'py')!;
  expect(py.defs.map(d => `${d.name}:${d.kind}`)).toEqual(['rows:const', 'r:local', 'k:param']);
  const src = 'async function get<T>(tx: Tx): Promise<Array<{ id: T }>> {\n  return tx.run(`a ${rows.map(r => `<b>${r.id}</b>`).join(`,`)} b`);\n}\nconst after = tx;';
  const js = scan(src, 'ts')!;
  expect(defsFor(js, 'tx', src.indexOf('tx.run'), false).map(d => d.kind)).toEqual(['param']);
  expect(defsFor(js, 'tx', src.lastIndexOf('tx'), false)).toEqual([]);
  expect(js.words.filter(w => w.name === 'rows' || w.name === 'r').map(w => w.name)).toEqual(['rows', 'r', 'r']);
  expect(js.defs.some(d => d.name === 'after')).toBe(true);
});

it('a language it does not know has no symbols', () => { expect(scan('fn main() {}', 'rs')).toBeNull(); });
