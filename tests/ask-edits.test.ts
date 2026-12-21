import { beforeEach, describe, expect, it } from 'vitest';
import { outcomeOf, pathOf, splitAnswer, type Proposal } from '../src/ask-edits';
import { addRule, dropRule, editRules, reaches, ruleFor, untilText } from '../src/ask-rules';

const F = '````', T = '```';
const only = (s: string) => splitAnswer(s).filter((p): p is Proposal => typeof p !== 'string');

describe('file changes in an answer', () => {
  it('reads a new file with code inside it, and leaves the words round it', () => {
    const parts = splitAnswer(`Here it is.\n\n${F}bfb-file path="notes/my plan.md"\n# Plan\n\n${T}sh\nls\n${T}\n${F}\n\nDone.`);
    expect(parts).toEqual(['Here it is.\n', { path: 'notes/my plan.md', text: `# Plan\n\n${T}sh\nls\n${T}\n`, closed: true, ask: undefined }, '\nDone.']);
  });
  it('reads swaps, with the permission it asks for', () => {
    const [p] = only(`${F}bfb-edit path=a.md ask=folder for=1h\n<<<<<<< find\none\n=======\ntwo\n>>>>>>>\n<<<<<<< find\nx\n=======\n>>>>>>>\n${F}`);
    expect(p).toEqual({ path: 'a.md', changes: [{ find: 'one', put: 'two' }, { find: 'x', put: '' }], closed: true, ask: { folder: true, for: '1h' } });
  });
  it('never calls a change whole when the answer stopped inside it', () => {
    expect(only(`${F}bfb-file path=a.md\n# Half`)[0].closed).toBe(false);
    expect(only(`${F}bfb-edit path=a.md\n<<<<<<< find\none\n=======\ntw\n${F}`)[0].closed).toBe(false);
    expect(only(`${F}bfb-edit path=a.md\nnothing to swap\n${F}`)[0].closed).toBe(false);
  });
  it('leaves an example of the block, shown inside other code, as words', () => {
    expect(only(`${F}${T[0]}md\n${F}bfb-file path=a.md\nx\n${F}\n${F}${T[0]}`)).toEqual([]);
    expect(only(`${T}js\nconst a = 1;\n${T}\nplain`)).toEqual([]);
  });
  it('works out the file a change leaves, and refuses one it cannot place exactly', () => {
    const swap = (find: string, put: string): Proposal => ({ path: 'a', changes: [{ find, put }], closed: true });
    expect(outcomeOf(swap('two', '$& 2'), 'one\ntwo\n')).toEqual({ ok: true, text: 'one\n$& 2\n' });
    expect(outcomeOf(swap('three', 'x'), 'one\ntwo\n')).toEqual({ ok: false, why: 'not-found' });
    expect(outcomeOf(swap('o', 'x'), 'one\ntwo\n')).toEqual({ ok: false, why: 'twice' });
    expect(outcomeOf(swap('', 'x'), 'one')).toEqual({ ok: false, why: 'not-found' });
    expect(outcomeOf(swap('two', 'x'), null)).toEqual({ ok: false, why: 'missing' });
    expect(outcomeOf({ path: 'a', text: 'new\n', closed: true }, null)).toEqual({ ok: true, text: 'new\n' });
    expect(outcomeOf({ path: 'a', text: 'new\n', closed: true }, 'new\n')).toEqual({ ok: false, why: 'same' });
  });
  it('resolves the path before anything is checked against it', () => {
    expect(pathOf('b/c.md', '/U/me/a/', '/U/me')).toBe('/U/me/a/b/c.md');
    expect(pathOf('~/x.md', '/U/me/a', '/U/me')).toBe('/U/me/x.md');
    expect(pathOf('../../me/a/../.ssh/config', '/U/me/a', '/U/me')).toBe('/U/me/.ssh/config');
    expect(pathOf('sub/', '/U/me/a', '/U/me')).toBe('');
    expect(pathOf('~/x.md', '/a', '')).toBe('');
  });
});

describe('what the chat may change without asking', () => {
  beforeEach(() => { editRules().forEach(dropRule); });
  it('covers a file alone, or a folder with what is inside it, and never its hidden files', () => {
    const file = addRule('/U/me/a/x.md', false, 'always'), dir = addRule('/U/me/a', true, 'always');
    expect(reaches(file, '/U/me/a/x.md') && !reaches(file, '/U/me/a/y.md')).toBe(true);
    expect(['/U/me/a/b/c.md', '/U/me/ab/c.md', '/U/me/a/.env', '/U/me/a/.git/hooks/pre-commit', '/U/me/a'].map(p => reaches(dir, p))).toEqual([true, false, false, false, false]);
  });
  it('keeps one rule for a place, and a timed one ends', () => {
    addRule('/U/me/a', true, '1h', 1000);
    expect(editRules(1000 + 3_599_000)).toHaveLength(1);
    expect(editRules(1000 + 3_600_001)).toEqual([]);
    addRule('/U/me/a', true, 'session'); addRule('/U/me/a', true, 'always');
    expect(editRules()).toEqual([{ path: '/U/me/a', folder: true, until: null }]);
    expect(untilText(addRule('/U/me/b', true, '1d'))).toBe('24 h left');
    dropRule({ path: '/U/me/a', folder: true });
    expect(ruleFor('/U/me/a/x.md')).toBeUndefined();
  });
});
