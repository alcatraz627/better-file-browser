import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parseResume, addResume, readResumes, dropResume, editResume, resumeCommand } from '../src/resumes-model';
import { projectHue, projectLetters } from '../src/project-id';

// native/test_zbfb.py runs the same cases, so the page and the terminal agree.
const fx = JSON.parse(readFileSync('tests/fixtures/resumes.json', 'utf8'));

describe('the resumes list', () => {
  for (const c of fx.parse) it(`reads ${c.in}`, () => expect(parseResume(c.in, fx.home)).toEqual(c.out));
  for (const c of fx.add) it(c.why, () => {
    const r = addResume(c.doc, c.in, new Date(c.now + 'T12:00:00'), fx.home)!;
    expect([r.did, r.text]).toEqual([c.did, c.out]);
  });
  for (const c of fx.blocks) it(c.why, () => expect(readResumes(c.doc, fx.home).map(r => [r.name, r.from, r.to])).toEqual(c.rows));
  it('reads a fenced command with its label, and takes both out together', () => {
    const doc = '### Nov 05\n- `/catchup at /Users/me/Code/a/_20261105-a.claude.md`\n\nvb-opus [Oct 23]\n```\nclo -n vb-opus "/catchup at /Users/me/Code/vb/_20261027-kit.claude.md"\n```\n\nafter\n';
    const all = readResumes(doc);
    expect(all.map(r => [r.name, r.day, r.from, r.to])).toEqual([['a', 'Nov 05', 1, 1], ['vb-opus', 'Nov 05', 3, 6]]);
    expect(dropResume(doc, all[1].path)).toBe('### Nov 05\n- `/catchup at /Users/me/Code/a/_20261105-a.claude.md`\n\n\nafter\n');
    expect(resumeCommand(all[0])).toBe('clo -n a "/catchup at /Users/me/Code/a/_20261105-a.claude.md"');
  });
  it('changes one entry in its place', () => {
    const doc = '### Nov 05\n- `/catchup at ~/Code/a/_20261105-a.claude.md`\n- local\n\nvb [Oct 23]\n```\nclaude "/catchup at /Users/me/Code/vb/_20261027-kit.claude.md"\n```\n';
    const a = '/Users/me/Code/a/_20261105-a.claude.md', kit = '/Users/me/Code/vb/_20261027-kit.claude.md';
    expect(editResume(doc, a, { name: 'ab', note: 'first' }, '/Users/me')).toBe(doc.replace('`/catchup at ~/Code/a/_20261105-a.claude.md`', `\`clo -n ab "/catchup at ${a}"\` # first`));
    expect(editResume(doc, kit, { name: 'kit2' }, '/Users/me')).toContain(`vb [Oct 23]\n- \`claude -n kit2 "/catchup at ${kit}"\`\n`);
    expect(editResume(doc, a, { path: kit }, '/Users/me')).toBeNull();
  });
  it('gives a project the tile frontdesk gives it', () => {
    expect(projectLetters('/Users/me/Code/better-file-browser')).toBe('bf');
    expect(projectLetters('/Users/me/.claude')).toBe('cl');
    expect(projectHue('/a')).toBe([220, 245, 270, 295, 320][(47 * 31 + 97) % 5]);
  });
});
