import { describe, it, expect } from 'vitest';
import { readTalk, timeIn } from '../src/voice-intent';

// A Tuesday afternoon.
const NOW = new Date(2026, 11, 22, 14, 30);
const local = (d: Date | null) => d && `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
const read = (t: string) => { const m = readTalk(t, NOW); return [m.to, m.words, local(m.at), m.sure]; };

describe('where a spoken line goes', () => {
  it.each([
    ['Make a note that the ladder is in the shed, and remind me on Friday.', ['note', 'The ladder is in the shed.', '2026-12-25 9:00', true]],
    ['Okay, so remind me to call the bank tomorrow at half past, no, at 4 pm', ['note', 'Call the bank at half past, no', '2026-12-23 16:00', true]],
    ['Remind me in 20 minutes to check the oven.', ['note', 'Check the oven.', '2026-12-22 14:50', true]],
    ['Note to self: buy a longer cable', ['note', 'Buy a longer cable', null, true]],
    ['Take a note, the shop opens on Friday.', ['note', 'The shop opens on Friday.', null, true]],
    ['Search for the invoice template.', ['search', 'the invoice template', null, true]],
    ["Where's my tax folder?", ['search', 'my tax folder', null, true]],
    ['Open downloads.', ['open', 'downloads', null, true]],
    ['Can you go to the code folder', ['open', 'the code folder', null, true]],
    ['Feedback: the sidebar flickers when I scroll.', ['feedback', 'The sidebar flickers when I scroll.', null, true]],
    ['File a bug that the tabs jump', ['feedback', 'The tabs jump', null, true]],
    ['Ask Gemma what this file does', ['ask', 'What this file does', null, true]],
    ['What does this function return?', ['ask', 'What does this function return?', null, true]],
    ['Milk, eggs and a longer cable.', ['note', 'Milk, eggs and a longer cable.', null, false]],
  ])('%s', (said, want) => expect(read(said)).toEqual(want));

  it('keeps the whole line when nothing follows the asking', () => {
    expect(read('Search')).toEqual(['note', 'Search', null, false]);
    expect(read('Remind me.')[1]).toBe('Remind me.');
  });
});

describe('a time in a line', () => {
  const at = (t: string) => local(timeIn(t, NOW)?.at ?? null);
  it('is always ahead, with the usual half of the day', () => {
    expect(at('at 9')).toBe('2026-12-23 9:00');
    expect(at('at 5')).toBe('2026-12-22 17:00');
    expect(at('at noon')).toBe('2026-12-23 12:00');
    expect(at('on Tuesday')).toBe('2026-12-29 9:00');
    expect(at('tonight')).toBe('2026-12-22 20:00');
    expect(at('tomorrow evening')).toBe('2026-12-23 19:00');
    expect(at('Monday at 10:15 am')).toBe('2026-12-28 10:15');
    expect(at('in half an hour')).toBe('2026-12-22 15:00');
    expect(at('on Friday at five')).toBe('2026-12-25 17:00');
    expect(at('at half past four')).toBe('2026-12-22 16:30');
    expect(at('tomorrow at quarter to ten')).toBe('2026-12-23 9:45');
    expect(at('eleven pm')).toBe('2026-12-22 23:00');
    expect(at('in two weeks')).toBe('2027-1-5 14:30');
  });
  it('is not made up from a line without one', () => {
    expect(timeIn('the third door on the left', NOW)).toBeNull();
    expect(timeIn('in a minute detail', NOW)).not.toBeUndefined();
  });
});
