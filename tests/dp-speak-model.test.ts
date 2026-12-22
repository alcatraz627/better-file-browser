import { describe, expect, it } from 'vitest';
import { draftedState, type DpConfig } from '../src/dp-form';
import { changeWords, editedSince, readFills, speakFields, withChanges } from '../src/dp-speak-model';

const cfg: DpConfig = {
  decisions: [
    { id: 'D1', question: 'Which **teapot**?', options: [{ code: 'a', label: 'Glass', rec: true }, { code: 'b', label: 'Clay' }] },
    { id: 'D2', question: 'Open on Sundays?', none: true, options: [{ code: 'a', label: 'At ten' }, { code: 'b', label: 'At noon', rec: true }] },
  ],
  sections: [{ id: 's1', title: 'Window sign', read: 'Fresh tea daily' }],
};
const start = () => draftedState(cfg);
const fill = (fills: Record<string, unknown>, left = '', s = start()) => readFills(cfg, s, { fills: Object.entries(fills).map(([id, value]) => ({ id, value })), left });

describe('spoken answers', () => {
  it('gives each card as what it asks and a comment, with what is chosen now', () => {
    expect(speakFields(cfg, start(), 's1')).toEqual([
      { id: 'D1', label: 'Which teapot?', type: 'choice', value: 'a', options: [{ value: 'a', label: 'Glass' }, { value: 'b', label: 'Clay' }] },
      { id: 'D1/note', label: 'Comment on: Which teapot?', type: 'longtext', value: '' },
      { id: 'D2', label: 'Open on Sundays?', type: 'choice', value: 'b', options: [{ value: 'a', label: 'At ten' }, { value: 'b', label: 'At noon' }, { value: 'z', label: 'None of these' }] },
      { id: 'D2/note', label: 'Comment on: Open on Sundays?', type: 'longtext', value: '' },
      { id: 's1', label: 'Agree with: Window sign', type: 'yesno', value: true, hint: 'the one they are looking at' },
      { id: 's1/note', label: 'Comment on: Window sign', type: 'longtext', value: '', hint: 'the one they are looking at' },
    ]);
    expect(speakFields({ ...cfg, notes: false }, start()).map(f => f.id)).toEqual(['D1', 'D2', 's1']);
  });
  it('gives the cards around the one being read when there are too many', () => {
    const big: DpConfig = { sections: Array.from({ length: 80 }, (_, i) => ({ id: `s${i}`, title: `Card ${i}`, read: '' })) };
    const ids = (at: string) => { const f = speakFields(big, draftedState(big), at).filter(x => x.type === 'yesno').map(x => x.id); return [f.length, f[0], f[f.length - 1]]; };
    expect([ids(''), ids('s40'), ids('s79')]).toEqual([[30, 's0', 's29'], [30, 's25', 's54'], [30, 's50', 's79']]);
  });
  it('turns what was filled in into changes', () => {
    const got = fill({ D1: 'b', 'D1/note': 'it keeps heat better', D2: 'a', s1: false, 's1/note': 'too long', D9: 'a' }, 'Water the plant.');
    const s = withChanges(start(), got);
    expect([s.picks, s.agree, s.notes, s.endNotes]).toEqual([{ D1: 'b', D2: 'a' }, { s1: false }, { D1: 'it keeps heat better', s1: 'too long' }, 'Water the plant.']);
    expect(got.map(c => changeWords(cfg, c)).slice(0, 2)).toEqual([{ item: 'Which teapot?', was: 'Glass', now: 'Clay' }, { item: 'Which teapot?', was: '', now: 'it keeps heat better' }]);
  });
  it('leaves out what is so already, codes the card does not have, and a note it holds', () => {
    expect(fill({ D1: 'a', D2: 'q', s1: true, 'D1/note': 'Ask Bo' }, '', { ...start(), notes: { D1: 'Ask Bo first' } })).toEqual([]);
    const s = { ...start(), notes: { D1: 'Ask Bo' } };
    expect(withChanges(s, fill({ 'D1/note': 'no wait' }, '', s)).notes).toEqual({ D1: 'Ask Bo\nno wait' });
  });
  it('undoes its changes, except where an answer was edited since', () => {
    const got = fill({ D1: 'b', D2: 'z' }), after = withChanges(start(), got);
    expect(withChanges(after, got, true)).toEqual({ ...start(), notes: {} });
    expect(withChanges({ ...after, picks: { ...after.picks, D2: 'a' } }, got, true).picks).toEqual({ D1: 'a', D2: 'a' });
    expect(editedSince({ ...after, picks: { ...after.picks, D2: 'a' } }, got).map(c => c.id)).toEqual(['D2']);
  });
});
