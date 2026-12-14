import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { readFeedback, addFeedback, setDone, asItems } from '../src/feedback-model';
import { bfbKey } from '../src/page-doc';

const DOC = `---
pinned: true
updated: 2026-12-08T10:00:00.000Z
---
## BFB Feedback

### Dec 08
- First thing
- Comments
  - sub one
  - sub two
  - bfb 2026-12-14: fixed the first.
    It spans a line.

### Dec 04
- [x] Old thing
  - bfb 2026-12-05: done.
- Asked again
  - bfb 2026-12-05: done.
  - still broken

---

- [ ]
- [ ] Loose one
`;
const DEC8 = new Date(2026, 11, 8), DEC14 = new Date(2026, 11, 14);

describe('reading the feedback doc', () => {
  it('finds items, their day, their replies and who is up next', () => {
    const items = readFeedback(DOC);
    expect(items.map(i => [i.text, i.day, i.state])).toEqual([
      ['First thing', 'Dec 08', 'open'], ['Comments', 'Dec 08', 'check'],
      ['Old thing', 'Dec 04', 'done'], ['Asked again', 'Dec 04', 'open'], ['Loose one', '', 'open'],
    ]);
    const c = items[1];
    expect(c.replies).toEqual([{ who: 'bfb', date: '2026-12-14', from: 11, to: 12 }]);
    expect(DOC.split('\n').slice(c.from, c.to + 1).join('\n')).toMatch(/^- Comments[\s\S]*spans a line\.$/);
  });
  it('ignores bullets inside a code fence', () => {
    expect(readFeedback('### Dec 01\n- one\n\n```\n- not one\n```\n').map(i => i.text)).toEqual(['one']);
  });
});

describe('filing feedback', () => {
  // native/test_zbfb.py runs the same cases, so the page and the terminal agree.
  for (const c of JSON.parse(readFileSync('tests/fixtures/feedback.json', 'utf8'))) it(c.why, () => expect(addFeedback(c.doc, c.in, new Date(c.now + 'T12:00:00'))).toBe(c.out));
  it('adds to the end of today when the day is there, however it is written', () => {
    const out = addFeedback(DOC, 'New one', DEC8);
    expect(out).toContain('    It spans a line.\n- New one\n\n### Dec 04');
    expect(addFeedback('### Dec 8\n- a\n', 'b', DEC8)).toBe('### Dec 8\n- a\n- b\n');
    expect(addFeedback('### December 8\n- a\n', 'b', DEC8)).toBe('### December 8\n- a\n- b\n');
  });
  it('makes today above the newest day', () => {
    expect(addFeedback(DOC, 'New one', DEC14)).toContain('## BFB Feedback\n\n### Dec 14\n- New one\n\n### Dec 08\n');
  });
  it('starts a doc that has no days yet', () => {
    expect(addFeedback('---\npinned: true\n---\n## Feedback\n', 'x', DEC14)).toBe('---\npinned: true\n---\n## Feedback\n\n### Dec 14\n- x\n');
    expect(addFeedback('', 'x', DEC14)).toBe('### Dec 14\n- x\n');
  });
  it('keeps bullets and headings as written and makes one bullet of anything else', () => {
    expect(asItems('- a\n  - b\n- c\n')).toBe('- a\n  - b\n- c');
    expect(asItems('## Mine\ntext')).toBe('## Mine\ntext');
    expect(asItems('one\n\ntwo')).toBe('- one\n\n  two');
  });
});

describe('ticking', () => {
  it('ticks by the words, so a line that moved is still found', () => {
    const item = readFeedback(DOC)[0];
    const moved = DOC.replace('### Dec 08\n', '### Dec 08\n- Squeezed in\n');
    const out = setDone(moved, item, true)!;
    expect(out).toContain('- Squeezed in\n- [x] First thing\n');
    expect(setDone(out, { ...item }, false)).toContain('- [ ] First thing\n');
    expect(setDone('nothing here', item, true)).toBeNull();
  });
});

describe('bfb keys', () => {
  it('reads a key only from the properties block', () => {
    expect(bfbKey('---\nbfb-view: "feedback"\n---\nbfb-view: no', 'bfb-view')).toBe('feedback');
    expect(bfbKey('bfb-view: feedback\n', 'bfb-view')).toBe('');
  });
});
