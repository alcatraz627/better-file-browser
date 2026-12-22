import { rankFiles } from '../src/search-lens';
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, utimesSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { EMPTY_QUERY, KINDS, isIdle, lift, patternFault, sinceOf, termsOf, toRequest, toText, type SearchQuery } from '../src/search-query';
import { IMG_EXTS } from '../src/icons';
import { nearHit } from '../src/marked';
import { MARKDOWN_EXTS } from '../src/utils';

const q = (o: Partial<SearchQuery>): SearchQuery => ({ ...EMPTY_QUERY, ...o });

describe('what comes first', () => {
  const file = (path: string, size: number, count = 1) => ({ path, size, count, mtime: 0, lines: [] });
  it('a script built from others comes after them, however often it says the word', () => {
    const found = [file('/a/content.js', 2_000_000, 90), file('/a/src/one.ts', 4000, 2), file('/a/small.js', 4000, 1)];
    expect(rankFiles(found, ['word'], 'best', 1e9).map(f => f.path)).toEqual(['/a/src/one.ts', '/a/small.js', '/a/content.js']);
  });
});

describe('what a search asks for', () => {
  it('finds every picture and Markdown file bfb draws, here and in the native search', () => {
    expect([...IMG_EXTS].filter(x => !KINDS.images.ext.includes(x))).toEqual([]);
    expect([...MARKDOWN_EXTS].filter(x => !KINDS.docs.ext.includes(x))).toEqual([]);
    const py = readFileSync(join(__dirname, '../native/zbfb_tools.py'), 'utf8');
    for (const k of Object.keys(KINDS)) expect(py, k).toContain(`'${k}': [${KINDS[k].ext.map(x => `'${x}'`).join(', ')}]`);
  });
  it('reads words, exact words, words to leave out and patterns', () => {
    expect(termsOf(q({ words: 'winter "pump room" -draft /fee\\w+/ -"old plan" "half' }))).toEqual([
      { text: 'winter' }, { text: 'pump room' }, { text: 'draft', not: true }, { text: 'fee\\w+', regex: true }, { text: 'old plan', not: true }, { text: 'half' }]);
    expect(termsOf(q({ words: 'a b|c', regex: true, wholeWord: true }))).toEqual([{ text: 'a b|c', regex: true, word: true }]);
    expect(termsOf(q({ words: 'src/app/ - "' })), 'a path is a word, and a lone mark is nothing yet').toEqual([{ text: 'src/app/' }]);
  });
  it('moves typed filters out of the words, and leaves what is not one', () => {
    const l = lift(q({ words: 'berth kind:md,.html -path:test changed:7d in:~/Code/ tail' }));
    expect(l).toEqual(q({ words: 'berth tail', kinds: ['md', 'html'], notPaths: ['test'], changed: '7d', scope: 'folder', folder: '~/Code' }));
    for (const words of ['http://x.com', 'changed:soon', 'in:the middle', 'a:b']) expect(lift(q({ words })).words).toBe(words);
  });
  it('reads the same words as zbfb find, which native/test_zbfb.py holds to this file too', () => {
    for (const c of JSON.parse(readFileSync(join(__dirname, 'fixtures/search-words.json'), 'utf8'))) {
      const l = lift(q({ words: c.line }));
      expect({ terms: termsOf(l), kinds: l.kinds, notKinds: l.notKinds, paths: l.paths, notPaths: l.notPaths, changed: l.changed, in: l.scope === 'folder' ? l.folder : l.scope, case: l.matchCase, ignored: l.ignored })
        .toEqual({ terms: c.terms, kinds: c.kinds ?? [], notKinds: c.notKinds ?? [], paths: c.paths ?? [], notPaths: c.notPaths ?? [], changed: c.changed ?? '', in: c.in ?? 'here', case: !!c.case, ignored: !!c.ignored });
    }
  });
  it('writes a search as one line that reads back the same', () => {
    for (const s of [q({ words: 'two "exact words"', kinds: ['docs'], notKinds: ['csv'], changed: 'today', paths: ['a b'], scope: 'home' }), q({ words: 'x', scope: 'folder', folder: '/tmp/a b', matchCase: true, ignored: true })])
      expect(lift(q({ words: toText(s) }))).toEqual(s);
  });
  it('says what is wrong with a pattern, and waits for something to look for', () => {
    expect(patternFault(q({ words: '(a', regex: true }))).toMatch(/group/i);
    expect(patternFault(q({ words: '(a' }))).toBeNull();
    expect([q({}), q({ words: 'a' }), q({ words: '-draft' })].map(isIdle)).toEqual([true, true, true]);
    expect([q({ words: 'ab' }), q({ kinds: ['md'] })].map(isIdle)).toEqual([false, false]);
  });
  it('counts back from now', () => {
    const now = new Date('2026-12-15T10:00:00');
    expect(sinceOf('2w', now)).toBe(+now / 1000 - 14 * 86400);
    expect(sinceOf('today', now)).toBe(+new Date('2026-12-15T00:00:00') / 1000);
    expect([sinceOf('', now), sinceOf('soon', now)]).toEqual([null, null]);
  });
});

// The helper itself, over a small folder: what each part of a search finds and leaves out.
describe('a found line in a narrow list', () => {
  it('starts near its first match when that lies far in, with the marks still on the word', () => {
    const line = 'What goes in, and when. Dates are for a sheltered bed; add two weeks', at = line.indexOf('bed');
    const [text, spots] = nearHit(line, [[at, at + 3]], 34);
    expect(text.startsWith('…')).toBe(true);
    expect(text.indexOf('bed')).toBeLessThan(34);
    expect(text.slice(...spots[0])).toBe('bed');
    expect(nearHit(line, [[5, 9]], 34)).toEqual([line, [[5, 9]]]);
    for (const lead of ['', 'a ']) {
      const solid = lead + 'x'.repeat(200) + 'bed', from = solid.length - 3;
      const [cut, on] = nearHit(solid, [[from, from + 3]], 34);
      expect(cut.slice(...on[0])).toBe('bed');
      expect(on[0][0]).toBeLessThan(34);
    }
  });
});

describe('the search helper', () => {
  const root = mkdtempSync(join(tmpdir(), 'bfb-find-'));
  const put = (p: string, text: string) => { mkdirSync(join(root, p, '..'), { recursive: true }); writeFileSync(join(root, p), text); };
  mkdirSync(join(root, '.git'));
  put('.gitignore', 'out/\n');
  put('plan.md', 'The winter berths open.\nThe pump room is cold in winter.\n');
  put('notes/winter.md', 'Nothing here.\n');
  put('fees.ts', 'export function feeFor(n: number) { return n; } // Winter\n');
  put('out/report.md', 'winter\n');
  put('node_modules/x/readme.md', 'winter\n');
  put('copy/.git', 'gitdir: elsewhere\n');
  put('copy/plan.md', 'winter berths\n');
  utimesSync(join(root, 'fees.ts'), 1e9, 1e9);
  const run = (o: Partial<SearchQuery>) => {
    const py = `import sys,json\nsys.path.insert(0,${JSON.stringify(join(__dirname, '../native'))})\nimport find_files as f\nr={'files':[],'names':[]}\ntry:\n  for m in f.Search(json.loads(sys.argv[1])).run():\n    for k in r: r[k]+=m.get(k,[])\n    if m['t']!='found': r['end']=m\nexcept f.SearchError as e: r['end']={'t':'error','code':e.code}\nprint(json.dumps(r))`;
    const r = JSON.parse(execFileSync('python3', ['-c', py, JSON.stringify(toRequest(q(o), [root]))], { encoding: 'utf8' }));
    const rel = (x: { path: string }) => x.path.slice(root.length + 1);
    return { files: r.files.map(rel).sort(), names: r.names.map(rel).sort(), end: r.end, raw: r };
  };
  it('finds every word in text and names, skipping ignored files, packages and linked copies', () => {
    const r = run({ words: 'winter' });
    expect([r.files, r.names, r.end.copies]).toEqual([['fees.ts', 'plan.md'], ['notes/winter.md'], 1]);
    expect(run({ words: 'winter pump' }).files).toEqual(['plan.md']);
    expect(run({ words: 'winter -pump', where: 'text' }).files).toEqual(['fees.ts']);
    expect(run({ words: 'winter', ignored: true }).files).toContain('out/report.md');
  });
  it('marks each match where it is, and puts the line holding both words forward', () => {
    const [f] = run({ words: 'winter room' }).raw.files;
    expect(f.lines).toEqual([{ n: 1, text: 'The winter berths open.', at: [[4, 10]] }, { n: 2, text: 'The pump room is cold in winter.', at: [[9, 13], [25, 31]], best: true }]);
    expect(f.count).toBe(3);
  });
  it('takes patterns, case, whole words, kinds, dates and paths', () => {
    expect(run({ words: 'fee[A-Z]\\w+\\(', regex: true, matchCase: true }).files).toEqual(['fees.ts']);
    expect(run({ words: 'Winter', matchCase: true }).files).toEqual(['fees.ts']);
    expect(run({ words: 'fee', wholeWord: true, where: 'text' }).files).toEqual([]);
    expect(run({ words: 'winter', kinds: ['docs'] }).files).toEqual(['plan.md']);
    expect(run({ words: 'winter', changed: '7d' }).files).toEqual(['plan.md']);
    expect(run({ kinds: ['ts'] }).names, 'filters alone list files').toEqual(['fees.ts']);
    expect(run({ words: 'winter', paths: ['notes/'] })).toMatchObject({ files: [], names: ['notes/winter.md'] });
    expect(run({ words: '(a', regex: true }).end).toMatchObject({ t: 'error', code: 'bad_pattern' });
  });
});
