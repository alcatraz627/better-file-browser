import { describe, expect, it } from 'vitest';
import { PathReader, writtenPath, type List } from '../src/doc-paths';
import type { Entry } from '../src/types';

// An invented project: every file by its full path, and the folders they make.
const FILES = `
/U/me/Code/tea/.git/HEAD
/U/me/Code/tea/README.md
/U/me/Code/tea/Tea Prices 10.30.csv
/U/me/Code/tea/.env.local
/U/me/Code/tea/docs/plan/steep.md
/U/me/Code/tea/docs/plan/notes.txt
/U/me/Code/tea/runs/20260101-green-batch1.jsonl
/U/me/Code/tea/runs/20260101-green-batch2.jsonl
/U/me/Code/tea/runs/20250101-black-batch2.jsonl
/U/me/Code/tea/reports/mix-a-full.csv
/U/me/Code/tea/reports/mix-b-full.csv
/U/me/Code/tea/reports/only-one.txt
/U/me/Code/tea/scripts/brew.py
/U/me/Code/tea/scripts/pour.py
/U/me/Code/tea/kettle/pour.py
/U/me/Code/tea/kettle/spout/lid.py
/U/me/Code/cups/src/cup.ts
/U/me/Code/docs/other.md
/U/me/.zshrc
/U/me/private.txt`.trim().split('\n');
const list: List = async dir => {
  const kids = new Map<string, boolean>();
  for (const f of FILES) if (f.startsWith(dir)) { const rest = f.slice(dir.length).split('/'); kids.set(rest[0], rest.length > 1); }
  return kids.size ? [...kids].map(([name, isDir]) => ({ name, isDir }) as Entry) : null;
};
const reader = (dir = '/U/me/Code/tea/docs/plan/') => new PathReader(dir, '/U/me', list);
const at = async (text: string, r = reader()) => { const f = await r.find(text); return f && f.path.replace('/U/me/Code/', '') + (f.matches ? ` ${f.matches.entries.length}` : '') + (f.line ? `:${f.line}` : ''); };

describe('a path written in a document', () => {
  it.each([
    ['notes.txt', 'tea/docs/plan/notes.txt'],
    ['./notes.txt', 'tea/docs/plan/notes.txt'],
    ['../plan/steep.md:12', 'tea/docs/plan/steep.md:12'],
    ['scripts/brew.py', 'tea/scripts/brew.py'],
    ['runs/', 'tea/runs/'],
    ['docs/plan', 'tea/docs/plan/'],
    ['Tea Prices 10.30.csv', 'tea/Tea Prices 10.30.csv'],
    ['.env.local', 'tea/.env.local'],
    ['cups/src/cup.ts', 'cups/src/cup.ts'],
    ['~/.zshrc', '/U/me/.zshrc'],
    ['/U/me/Code/tea/README.md', 'tea/README.md'],
    ['reports/mix-*-full.csv', 'tea/reports/ 2'],
    ['reports/only-….txt', 'tea/reports/only-one.txt'],
    ['brew.py', 'tea/scripts/brew.py'],
  ])('%s', async (text, want) => expect(await at(text)).toBe(want));

  it.each(['missing.md', 'scripts/missing.py', 'runs/brew.py/', 'pour.py', 'private.txt', 'other.md', 'cup.ts', 'and/or', 'console.log', 'python3 brew.py', 'python3 scripts/brew.py <root>', 'https://example.com/a.md', 'brew', '3.14', 'a = b.c', '-batch2.jsonl', ''])(
    'leaves %j alone', async text => expect(await at(text)).toBeNull());

  it('takes a folder named earlier as where a bare name is', async () => {
    const r = reader();
    expect([await at('kettle/', r), await at('pour.py', r)]).toEqual(['tea/kettle/', 'tea/kettle/pour.py']);
  });
  it('reads the end of a name from the file before it', async () => {
    const r = reader(), first = await r.find('runs/20260101-green-batch1.jsonl');
    expect((await r.find('-batch2.jsonl', first))?.path).toBe('/U/me/Code/tea/runs/20260101-green-batch2.jsonl');
    expect(await r.find('-batch3.jsonl', first)).toBeNull();
  });
  it('knows a folder from a file only by its slash or its ending', () => {
    expect([writtenPath('src/'), writtenPath('src'), writtenPath('a//b')].map(w => !!w)).toEqual([true, false, false]);
  });
});
