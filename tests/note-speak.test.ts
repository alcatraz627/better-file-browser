import { describe, expect, it } from 'vitest';
import { detailChange, detailFields, putDetails, type NoteDetails } from '../src/note-speak';
import { applyChange, readProps, setFirstLine, type NoteProps, type PropChange } from '../src/notes';

const note = (over: Partial<NoteProps> = {}): NoteProps => ({ title: 'Trip', color: null, pinned: false, tags: ['a'], ...over });
const say = (p: NoteProps, o: Record<string, unknown>) => detailChange(p, Object.entries(o).map(([id, value]) => ({ id, value })));

describe('what was said about a note', () => {
  it('keeps to the limits the other apps keep, and drops what changes nothing', () => {
    expect(say(note(), { title: 'Trip', pinned: false, color: 'none', tags: 'a' })).toEqual({});
    expect(say(note(), { color: 'mauve', pinned: 'yes', expires: 'soon' })).toEqual({});
    expect(say(note(), { tags: `pin, b, #c, b, ${'x'.repeat(33)}` })).toEqual({ tags: ['a', 'b', 'c'] });
    expect(say(note(), { tags: 'bcdefghijklmnopqrstu'.split('').join(',') }).tags).toHaveLength(12);
    expect(say(note({ tags: ['a', 'b'] }), { untag: ['a'], tags: 'c' })).toEqual({ tags: ['b', 'c'] });
  });
  it('sets a reminder only when there is a time, and keeps the parts not said', () => {
    expect(say(note(), { repeat: 'weekly' })).toEqual({});
    const at = '2099-01-02T09:00:00Z';
    expect(say(note({ remindAt: at, remindOn: 'phone', remindPersist: true }), { repeat: 'daily' })).toEqual({ remind: { at, repeat: 'daily', on: 'phone', persist: true } });
    expect(say(note({ remindAt: at, remindRepeat: 'daily' }), { repeat: 'never' })).toEqual({ remind: { at, on: 'mac', persist: undefined } });
  });
  it('asks for tags to remove only when there are some', () => {
    expect([detailFields(note({ tags: [] }), true), detailFields(note(), false)].map(f => f.some(x => x.id === 'untag'))).toEqual([false, true]);
  });
});

describe('putting it on the note', () => {
  /** A note held in memory, changed the way the editor changes it. */
  const host = (start: string): NoteDetails => {
    let t = start;
    return { props: () => readProps('n.md', t), untitled: () => !t.trim(), setTitle: v => { t = setFirstLine(t, v) ?? t; }, apply: (c: PropChange) => { t = applyChange(t, c); }, text: () => t, restore: x => { t = x; } };
  };
  it('gives the note back whole, or without the one detail edited since', async () => {
    const n = host('# Trip\n\nWords\n');
    const first = await putDetails(n, [{ id: 'title', value: 'Plan' }, { id: 'pinned', value: true }]);
    expect(first.rows.map(r => [r.item, r.was, r.now])).toEqual([['Title', 'Trip', 'Plan'], ['Pinned', 'Off', 'On']]);
    expect([await first.undo(), n.text()]).toEqual([[], '# Trip\n\nWords\n']);
    const next = await putDetails(n, [{ id: 'color', value: 'blue' }, { id: 'tags', value: 'x' }]);
    void n.apply({ color: 'red' });
    expect((await next.undo()).map(r => [r.item, r.now])).toEqual([['Colour', 'Red']]);
    expect([n.props().color, n.props().tags]).toEqual(['red', []]);
  });
});
