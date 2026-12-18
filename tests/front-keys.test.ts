import { describe, it, expect } from 'vitest';
import { readMark, markOf, DOC_KINDS } from '../src/doc-icons';
import { getSettings, saveSettings } from '../src/storage';
import { withMark } from '../src/doc-icon-ui';
import { RULE_GLYPHS } from '../src/icons';
import { COLORS } from '../src/notefmt';
import { slipIn, fixSlip, frontSlips, nearest, FRONT_KEYS } from '../src/front-keys';
import { KNOWN_KEYS } from '../src/notefmt';
import { splitParts } from '../src/doc-tabs';

describe('front matter keys', () => {
  it('knows every key the notes folder gives a meaning', () => {
    const known = FRONT_KEYS.map(k => k.key);
    expect(KNOWN_KEYS.filter(k => !known.includes(k))).toEqual([]);
  });
  it('points out a slip and says what was likely meant', () => {
    expect(slipIn('pinnde', 'true', true)).toMatchObject({ part: 'key', fix: 'pinned' });
    expect(slipIn('colour', 'red', true)).toMatchObject({ part: 'key', fix: 'color' });
    expect(slipIn('color', 'ornage', true)).toMatchObject({ part: 'value', fix: 'orange' });
    expect(slipIn('pinned', 'True', true)).toMatchObject({ part: 'value', fix: 'true' });
    expect(slipIn('expires', 'next week', true)).toMatchObject({ part: 'value' });
    expect(slipIn('bfb-tab', 'true', false)).toMatchObject({ part: 'key', fix: 'bfb-tabs' });
    expect(slipIn('bfb-sparkle', 'true', false)?.fix).toBeUndefined();
  });
  it('leaves anyone\'s own keys and words alone', () => {
    for (const [k, v] of [['status', 'draft'], ['name', 'x'], ['date', 'soon'], ['color', 'cyan'], ['source', 'x'], ['updated', 'yesterday']]) expect(slipIn(k, v, false)).toBeNull();
    for (const [k, v] of [['status', 'draft'], ['project', 'x'], ['title', 'Anything at all'], ['updated', '2026-12-14T10:00:00Z'], ['remind_on', 'phone']]) expect(slipIn(k, v, true)).toBeNull();
    expect(nearest('type', ['title', 'tags'])).toBeNull();
  });
  it('puts right only the line it is about', () => {
    const text = '---\ntitle: pinnde\npinnde: true\ncolor: ornage\n---\npinnde: in the text\n';
    expect(fixSlip(text, slipIn('pinnde', 'true', true)!)).toBe('---\ntitle: pinnde\npinned: true\ncolor: ornage\n---\npinnde: in the text\n');
    expect(fixSlip(text, slipIn('color', 'ornage', true)!)).toContain('color: orange\n');
  });
  it('gives the editor each slip with its line, reading a pinned file as a note wherever it is', () => {
    expect(frontSlips('---\npinned: true\ncolour: red\n---\n', false).map(s => s.line)).toEqual([3]);
    expect(frontSlips('---\ncolour: red\n---\n', false)).toEqual([]);
  });
});

describe('a doc in parts', () => {
  const parts = (html: string, level?: 1 | 2 | 3) => { const d = document.createElement('div'); d.innerHTML = html; const s = splitParts([...d.children] as HTMLElement[], level); return s && [s.top.map(t => t.tagName), s.parts.map(p => [p.name, p.els.length])]; };
  it('splits at the highest heading there is more than one of, with the text before it as its own part', () => {
    expect(parts('<h1 id="t">Title</h1><p>Hello</p><h2 id="a">A</h2><p>x</p><h3>deep</h3><h2 id="b">B</h2>')).toEqual([['H1'], [['Start', 1], ['A', 3], ['B', 1]]]);
    expect(parts('<h1 id="a">A</h1><h2>x</h2><h1 id="b">B</h1>')).toEqual([[], [['A', 2], ['B', 1]]]);
    expect(parts('<h1>Only</h1><h2>One</h2>')).toBeNull();
  });
  it('splits at the level asked for, where a higher heading starts a part too', () => {
    const doc = '<h1>A</h1><p>x</p><h2>a1</h2><h2>a2</h2><h1>B</h1><h2>b1</h2>';
    expect(parts(doc, 1)![1]).toEqual([['A', 4], ['B', 2]]);
    expect(parts(doc, 2)![1]).toEqual([['A', 2], ['a1', 1], ['a2', 1], ['B', 1], ['b1', 1]]);
    expect(parts('<h1>Title</h1><h2>One</h2><p>x</p>', 2)).toBeNull();
  });
});

describe('a file\'s own icon', () => {
  it('reads the kind, its colour, and a note\'s colour only beside an icon', () => {
    const fm = (s: string) => readMark(`---\n${s}\n---\nhi`);
    expect(fm('bfb-icon: plan')).toEqual({ icon: 'plan', color: '' });
    expect(fm('bfb-icon: Plan\nbfb-color: red')).toEqual({ icon: 'plan', color: 'red' });
    expect(fm('bfb-icon: notes\ncolor: pink')).toEqual({ icon: 'notes', color: 'pink' });
    expect(fm('color: pink')).toBeNull();
    expect(readMark('bfb-icon: plan')).toBeNull();
  });
  it('every kind has a shape and one of the eight colours, and a wrong name is pointed out', () => {
    for (const [k, [glyph, color]] of Object.entries(DOC_KINDS)) { expect(RULE_GLYPHS[glyph], k).toBeTruthy(); expect(COLORS, k).toContain(color); }
    expect(slipIn('bfb-icon', 'plann', false)).toMatchObject({ say: 'No icon by that name', fix: 'plan' });
    expect(slipIn('bfb-icon', 'star', false)).toBeNull();
  });
  it('checkpoints and directions docs have their kind without picking one', () => {
    expect(markOf('/r/.claude/_20261218-bfb-feed-4c.claude.md')).toEqual({ icon: 'checkpoint', color: '' });
    expect(markOf('/r/_checkpoint.claude.md')).toEqual({ icon: 'checkpoint', color: '' });
    expect(markOf('/r/docs/plan/DIRECTIONS.md')).toEqual({ icon: 'directions', color: '' });
    expect(markOf('/r/_decisions.claude.md')).toBeNull();
    expect(markOf('/r/notes.md')).toBeNull();
    // The feedback doc named in Settings, in the notes folder, is a feedback kind.
    const was = getSettings();
    saveSettings({ ...was, notesRoot: '/Users/me/Notes' });
    expect(markOf('/Users/me/Notes/feedback.md')).toEqual({ icon: 'feedback', color: '' });
    expect(markOf('/Users/me/Other/feedback.md')).toBeNull();
    saveSettings(was);
  });
  it('a pick is written to the file, and taken out again whole', () => {
    const was = '# Title\n', on = withMark(was, { icon: 'report', color: 'red' });
    expect(on).toBe('---\nbfb-icon: report\nbfb-color: red\n---\n# Title\n');
    expect(withMark(on, { icon: '', color: '' })).toBe(was);
  });
});
