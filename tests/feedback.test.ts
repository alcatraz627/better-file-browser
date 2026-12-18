import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { readFeedback, addFeedback, setDone, setSubDone, addSub, editSpan, spanText, wordsSpan, asItems } from '../src/feedback-model';
import { bfbKey } from '../src/page-doc';
import { newestShots } from '../src/feedback-shots';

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
const DEC8 = new Date(2026, 11, 8, 9, 5), DEC14 = new Date(2026, 11, 14, 14, 30);
const AT8 = ' <!-- 2026-12-08 09:05 -->', AT14 = ' <!-- 2026-12-14 14:30 -->';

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
    expect(out).toContain(`    It spans a line.\n- New one${AT8}\n\n### Dec 04`);
    expect(addFeedback('### Dec 8\n- a\n', 'b', DEC8)).toBe(`### Dec 8\n- a\n- b${AT8}\n`);
    expect(addFeedback('### December 8\n- a\n', 'b', DEC8)).toBe(`### December 8\n- a\n- b${AT8}\n`);
  });
  it('makes today above the newest day', () => {
    expect(addFeedback(DOC, 'New one', DEC14)).toContain(`## BFB Feedback\n\n### Dec 14\n- New one${AT14}\n\n### Dec 08\n`);
  });
  it('starts a doc that has no days yet', () => {
    expect(addFeedback('---\npinned: true\n---\n## Feedback\n', 'x', DEC14)).toBe(`---\npinned: true\n---\n## Feedback\n\n### Dec 14\n- x${AT14}\n`);
    expect(addFeedback('', 'x', DEC14)).toBe(`### Dec 14\n- x${AT14}\n`);
  });
  it('keeps bullets as written, drops a heading below the day, and makes one bullet of anything else', () => {
    expect(asItems('- a\n  - b\n- c\n')).toBe('- a\n  - b\n- c');
    expect(asItems('## Mine\ntext')).toBe('#### Mine\ntext');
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

describe('a heading of the owner\'s own', () => {
  it('stays inside its day, until the next dated one', () => {
    const items = readFeedback('### Dec 16\n- a\n### Redo settings\n![x](y.png)\n- b\n\n### Dec 15\n- c\n');
    expect(items.map(i => [i.text, i.day, i.topic])).toEqual([['a', 'Dec 16', ''], ['b', 'Dec 16', 'Redo settings'], ['c', 'Dec 15', '']]);
  });
});

describe('editing in place', () => {
  const T = `### Dec 14
- [ ] Words here${AT14}
  more words
    - deep
  - bfb 2026-12-14: an answer.
  - still broken
    in two lines
- Next
`;
  it('reads the filing time apart from the words', () => {
    expect(readFeedback(T)[0]).toMatchObject({ text: 'Words here', at: '2026-12-14 14:30', state: 'open' });
  });
  it('changes the words and leaves the box, the time, the answer and the neighbours', () => {
    const it = readFeedback(T)[0], old = spanText(T, wordsSpan(it));
    expect(old).toBe('Words here\nmore words\n  - deep');
    expect(editSpan(T, it, wordsSpan(it), old, 'New words\n- one\n  - two\n')).toBe(T.replace('Words here', 'New words').replace('  more words\n    - deep', '  - one\n    - two'));
    expect(editSpan(T.replace('more words', 'changed'), it, wordsSpan(it), old, 'x')).toBeNull();
  });
  it('changes what was added under an answer, also after the item moved', () => {
    const it = readFeedback(T)[0], ask = it.asks[0], old = spanText(T, ask), moved = T.replace('### Dec 14\n', '### Dec 14\n- Squeezed in\n');
    expect(old).toBe('still broken\nin two lines');
    expect(editSpan(moved, it, ask, old, 'fixed now')).toBe(moved.replace('still broken\n    in two lines', 'fixed now'));
  });
  it('adds a sub-task after the answer, which opens the item again until it is ticked', () => {
    const before = '- A\n    - bfb 2026-12-14: done.\n- B\n', it = readFeedback(before)[0];
    expect(it.state).toBe('check');
    const after = addSub(before, it, 'and this', DEC14)!;
    expect(after).toBe(`- A\n    - bfb 2026-12-14: done.\n    - [ ] and this${AT14}\n- B\n`);
    const now = readFeedback(after)[0];
    expect([now.state, now.subs[0].text]).toEqual(['open', 'and this']);
    expect(readFeedback(setSubDone(after, now, now.subs[0], true)!)[0].state).toBe('check');
  });
});

describe('bfb keys', () => {
  it('reads a key only from the properties block', () => {
    expect(bfbKey('---\nbfb-view: "feedback"\n---\nbfb-view: no', 'bfb-view')).toBe('feedback');
    expect(bfbKey('bfb-view: feedback\n', 'bfb-view')).toBe('');
  });
});

describe('the screenshots offered with feedback', () => {
  const f = (name: string, dateMs: number, isDir = false) => ({ name, dateMs, isDir });
  it('are the newest five named Screenshot, newest first, and nothing else in the folder', () => {
    const files = [
      f('Screenshot a.png', 10), f('Screenshot b.png', 60), f('Holiday.png', 99), f('Screenshot notes.txt', 98), f('Screenshot d.png', 40),
      f('Screenshot e.png', 50), f('Screenshot f.png', 20), f('Screenshot g.png', 30), f('Screenshot folder.png', 97, true),
    ];
    expect(newestShots(files, '/h/Pictures/Screenshots').map(s => s.name)).toEqual(['Screenshot b.png', 'Screenshot e.png', 'Screenshot d.png', 'Screenshot g.png', 'Screenshot f.png']);
    expect(newestShots(files, '/h/x')[0].path).toBe('/h/x/Screenshot b.png');
  });
  it('go by name where a file has no date, and number fewer when there are fewer', () => {
    const files = [f('Screenshot 2026-12-01.png', NaN), f('Screenshot 2026-12-03.png', NaN)];
    expect(newestShots(files, '/h').map(s => s.name)).toEqual(['Screenshot 2026-12-03.png', 'Screenshot 2026-12-01.png']);
    expect(newestShots([], '/h')).toEqual([]);
  });
});
