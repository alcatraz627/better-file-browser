import { describe, it, expect } from 'vitest';
import { modulePaths, readJsonc, join } from '../src/module-paths';

/** A disk made of a list of files. */
function disk(files: Record<string, string>) {
  return modulePaths({
    text: async p => files[p] ?? null,
    list: async d => {
      const out = new Set<string>();
      for (const p of Object.keys(files)) if (p.startsWith(d)) { const [head, ...rest] = p.slice(d.length).split('/'); out.add(rest.length ? head + '/' : head); }
      return out.size ? [...out] : null;
    },
  });
}

describe('which file a JavaScript import means', () => {
  const m = disk({
    '/w/app/tsconfig.json': '{ // paths\n "extends": "./base.json", "compilerOptions": { "paths": { "~/*": ["./src/*"], "conf": ["./src/conf.ts"], }, } }',
    '/w/app/base.json': '{"compilerOptions":{"baseUrl":"lib"}}',
    '/w/app/lib/deep/thing.ts': 'export const thing = 1;',
    '/w/app/src/main.ts': '', '/w/app/src/conf.ts': 'export default 1',
    '/w/app/src/rows.ts': 'export const rows = 1;', '/w/app/src/ui/index.tsx': "export { Button as default, Button } from './button';\nexport * from './card';",
    '/w/app/src/ui/button.tsx': '\n/** Press it. */\nexport function Button() {}', '/w/app/src/ui/card.tsx': 'export class Card {}',
    '/w/app/src/loop-a.ts': "export * from './loop-b';", '/w/app/src/loop-b.ts': "export * from './loop-a';",
    '/w/app/src/pass.ts': "import { rows } from './rows';\nexport { rows as lines };",
    '/w/node_modules/typed/package.json': '{"types":"dist/a.d.ts","main":"dist/a.js"}', '/w/node_modules/typed/dist/a.d.ts': 'export declare function go(x: number): void;', '/w/node_modules/typed/dist/a.js': '',
    '/w/node_modules/ex/package.json': '{"exports":{".":{"import":{"types":"./t/index.d.ts","default":"./index.js"}},"./sub/*":"./out/*.js"}}', '/w/node_modules/ex/t/index.d.ts': 'export type Ex = 1;', '/w/node_modules/ex/out/one.js': 'export const one = 1;',
    '/w/node_modules/plain/package.json': '{"main":"index.js"}', '/w/node_modules/plain/index.js': '', '/w/node_modules/@types/plain/index.d.ts': 'export const p: number;',
    '/w/node_modules/@sc/ope/package.json': '{}', '/w/node_modules/@sc/ope/index.js': '', '/w/node_modules/@types/sc__ope/index.d.ts': '',
    '/w/node_modules/@types/node/path.d.ts': 'declare module "path" { function join(...p: string[]): string; }',
  });
  const from = '/w/app/src/main.ts';
  it.each([
    ['./rows', '/w/app/src/rows.ts'], ['./rows.js', '/w/app/src/rows.ts'], ['./ui', '/w/app/src/ui/index.tsx'], ['~/ui/card', '/w/app/src/ui/card.tsx'], ['conf', '/w/app/src/conf.ts'], ['deep/thing', '/w/app/lib/deep/thing.ts'],
    ['typed', '/w/node_modules/typed/dist/a.d.ts'], ['ex', '/w/node_modules/ex/t/index.d.ts'], ['ex/sub/one', '/w/node_modules/ex/out/one.js'],
    ['plain', '/w/node_modules/@types/plain/index.d.ts'], ['@sc/ope', '/w/node_modules/@types/sc__ope/index.d.ts'], ['node:path', '/w/node_modules/@types/node/path.d.ts'],
    ['./missing', null], ['nowhere', null],
  ])('%s', async (spec, want) => { expect(await m.resolve(from, spec)).toBe(want); });
  it('follows a name through files that only pass it on', async () => {
    expect(await m.find(from, './ui', 'default')).toMatchObject({ path: '/w/app/src/ui/button.tsx', def: { name: 'Button', line: 3 } });
    expect(await m.find(from, './ui', 'Card')).toMatchObject({ path: '/w/app/src/ui/card.tsx', def: { kind: 'class' } });
    expect(await m.find(from, './pass', 'lines')).toMatchObject({ path: '/w/app/src/rows.ts', def: { name: 'rows' } });
  });
  it('stops when two files pass a name to each other, and names the file it did find', async () => {
    expect(await m.find(from, './loop-a', 'ghost')).toMatchObject({ path: '/w/app/src/loop-a.ts', def: null });
  });
});

describe('which file a Python import means', () => {
  const m = disk({
    '/p/.git/HEAD': '', '/p/src/pkg/__init__.py': 'from .core import Engine', '/p/src/pkg/core.py': 'class Engine:\n    pass\n', '/p/src/pkg/sub/leaf.py': '',
    '/p/tools.py': 'def run():\n    pass\n', '/p/.venv/lib/python3.12/site-packages/lib3/__init__.py': 'X = 1\n', '/outside.py': '',
  });
  const from = '/p/src/pkg/sub/leaf.py';
  it.each([
    ['..core', '/p/src/pkg/core.py'], ['..', '/p/src/pkg/__init__.py'], ['pkg.core', '/p/src/pkg/core.py'], ['tools', '/p/tools.py'], ['lib3', '/p/.venv/lib/python3.12/site-packages/lib3/__init__.py'],
    ['outside', null], ['json', null],
  ])('%s', async (spec, want) => { expect(await m.resolve(from, spec)).toBe(want); });
  it('follows a name through a package, and takes a module named from one', async () => {
    expect(await m.find(from, 'pkg', 'Engine')).toMatchObject({ path: '/p/src/pkg/core.py', def: { kind: 'class', line: 1 } });
    expect(await m.find(from, 'pkg', 'core')).toMatchObject({ path: '/p/src/pkg/core.py', def: null });
  });
});

it('reads a config with comments and trailing commas, leaving addresses in strings alone', () => {
  expect(readJsonc('{ /* a */ "u": "http://x", // b\n "l": [1,2,], }')).toEqual({ u: 'http://x', l: [1, 2] });
  expect(readJsonc('nope')).toBe(null);
  expect(join('/a/b/', '../c')).toBe('/a/c');
});
