import { describe, expect, it } from 'vitest';
import { draftedState, type DpConfig } from '../src/dp-form';
import { asNote, askText, changeWords, editedSince, formText, readFill, withChanges } from '../src/dp-speak-model';

const cfg: DpConfig = {
  decisions: [
    { id: 'D1', question: 'Which **teapot**?', options: [{ code: 'a', label: 'Glass', rec: true }, { code: 'b', label: 'Clay' }] },
    { id: 'D2', question: 'Open on Sundays?', none: true, options: [{ code: 'a', label: 'At ten' }, { code: 'b', label: 'At noon', rec: true }] },
  ],
  sections: [{ id: 's1', title: 'Window sign', read: 'Fresh tea daily' }],
};
const start = () => draftedState(cfg);
const fill = (raw: unknown, said: string, s = start()) => readFill(cfg, s, typeof raw === 'string' ? raw : JSON.stringify(raw), said);

describe('spoken answers', () => {
  it('gives the model the questions, the codes and the present picks', () => {
    expect(formText(cfg, start())).toBe(['D1. Which teapot?', '  a (option 1): Glass (chosen now)', '  b (option 2): Clay',
      'D2. Open on Sundays?', '  a (option 1): At ten', '  b (option 2): At noon (chosen now)', '  z (option 3): None of these',
      's1. Window sign: Fresh tea daily (agreed unless they object)'].join('\n'));
    expect(askText({ decisions: cfg.decisions }, 'a "b"')).not.toMatch(/agree|"b""/);
  });
  it('makes changes by code, by label or by number', () => {
    const said = 'The clay one, it keeps heat better. Sunday the first. Drop the sign, too long. Water the plant.';
    const got = fill({ set: [{ id: 'd1', pick: 'Clay', note: 'it keeps heat better' }, { id: 'D2', pick: '1' }, { id: 's1', agree: false, note: 'too long' }, { id: 'D9', pick: 'a' }], rest: 'Water the plant.' }, said)!;
    const s = withChanges(start(), got);
    expect([s.picks, s.agree, s.notes, s.endNotes]).toEqual([{ D1: 'b', D2: 'a' }, { s1: false }, { D1: 'it keeps heat better', s1: 'too long' }, 'Water the plant.']);
    expect(got.map(c => changeWords(cfg, c)).slice(0, 2)).toEqual([{ item: 'Which teapot?', was: 'Glass', now: 'Clay' }, { item: 'Which teapot?', was: '', now: 'it keeps heat better' }]);
  });
  it('ignores repeats, unknown codes and invented notes', () => {
    expect(fill({ set: [{ id: 'D1', pick: 'a' }, { id: 'D2', pick: 'q' }, { id: 's1', agree: true, note: 'The user seems satisfied with this wording' }], rest: 'none' }, 'all fine')).toEqual([]);
  });
  it('changes nothing when a model only repeats the example', () => {
    const example = askText(cfg, 'x').match(/shaped like this:\n(.*)\n/)![1];
    expect(fill(example, 'wait, the doorbell')).toEqual([]);
  });
  it('keeps a "not" that a note lost on the way, and the order of the words', () => {
    const note = (n: string, said: string) => fill({ set: [{ id: 's1', note: n }] }, said)!.map(c => c.to);
    expect(note('put it in the window', "Please don't put it in the window.")).toEqual(["don't put it in the window"]);
    expect(note('it fits there', 'The sign, it does not fit there')).toEqual([]);
    expect(note('it does fit there', 'The sign, it does not fit there')).toEqual(['it does not fit there']);
    expect(note('keeps heat better', 'Not the glass one, keeps heat better')).toEqual(['keeps heat better']);
    expect(note('All good, also order more saucers. The user is happy.', 'All good, but drop the sign, it is too long. Also order more saucers.')).toEqual(['All good, also order more saucers.']);
    expect(note('window the in it put', 'put it in the window')).toEqual([]);
  });
  it('puts a remark repeated on several cards on the one it fits', () => {
    const n = 'the window sign is too small';
    const got = fill({ set: [{ id: 'D1', note: `all good but ${n}` }, { id: 'D2', note: n }, { id: 's1', agree: false, note: n }] }, `All good but ${n}`)!;
    expect(got.map(c => `${c.kind} ${c.id}`)).toEqual(['agree s1', 'note s1']);
  });
  it('takes the last pick for an item, and adds to its note', () => {
    const s = { ...start(), notes: { D1: 'Ask Bo' } };
    const got = fill({ set: [{ id: 'D1', pick: 'b' }, { id: 'D1', pick: 'a', note: 'no wait' }] }, 'clay, no wait, glass', s)!;
    expect(withChanges(s, got)).toMatchObject({ picks: { D1: 'a' }, notes: { D1: 'Ask Bo\nno wait' } });
  });
  it('reads JSON inside other text, and answers null without any', () => {
    expect(fill('Here:\n```json\n{"set":[{"id":"D1","pick":"b"}],"rest":""}\n```', 'clay')).toHaveLength(1);
    expect([fill('Sorry.', 'x'), fill('{"set": 3}', 'x')]).toEqual([null, null]);
    expect(withChanges(start(), [asNote(start(), 'all of it')]).endNotes).toBe('all of it');
  });
  it('undoes its changes, except where an answer was edited since', () => {
    const got = fill({ set: [{ id: 'D1', pick: 'b' }, { id: 'D2', pick: 'z' }] }, 'clay, neither')!, after = withChanges(start(), got);
    expect(withChanges(after, got, true)).toEqual({ ...start(), notes: {} });
    expect(withChanges({ ...after, picks: { ...after.picks, D2: 'a' } }, got, true).picks).toEqual({ D1: 'a', D2: 'a' });
    expect(editedSince({ ...after, picks: { ...after.picks, D2: 'a' } }, got).map(c => c.id)).toEqual(['D2']);
  });
});
