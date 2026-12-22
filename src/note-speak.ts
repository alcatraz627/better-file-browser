// Speak to a note's details: "call it Trip plan, tag it travel, pin it, remind
// me on Friday at nine". Only the title, pin, colour, tags, reminder and expiry
// can be said; the writing itself is what the microphone in the text is for.
import type { SayField, SayFills } from './ears';
import { NOTE_COLORS, REMIND_KEYS, changedKeys, type NoteColor, type NoteProps, type PropChange, type Reminder } from './notes';
import { isoOf, localValue, whenShort } from './note-when';
import type { SaidRow } from './said-card';

export interface NoteDetails {
  props(): NoteProps;
  /** True while the note has no title of its own yet. */
  untitled(): boolean;
  setTitle(v: string): void;
  apply(c: PropChange): Promise<NoteProps | void> | NoteProps | void;
  /** The whole note, and how to put it back as it was. */
  text(): string;
  restore(text: string, keys: string[]): void;
}

const word = (s: string) => s[0].toUpperCase() + s.slice(1);
const NEVER = 'never', NONE = 'none', REPEATS = ['daily', 'weekly', 'monthly'] as const;
const opts = (list: [string, string][]) => list.map(([value, label]) => ({ value, label }));

export function detailFields(p: NoteProps, untitled: boolean): SayField[] {
  return [
    { id: 'title', label: 'Title', type: 'text', value: untitled ? '' : p.title },
    { id: 'pinned', label: 'Pinned to the top', type: 'yesno', value: p.pinned },
    { id: 'color', label: 'Colour', type: 'choice', value: p.color ?? NONE, options: opts([[NONE, 'None'], ...NOTE_COLORS.map((c): [string, string] => [c, word(c)])]) },
    { id: 'tags', label: 'Add tags', type: 'text', value: '', hint: 'New tags only, with a comma between two' },
    ...(p.tags.length ? [{ id: 'untag', label: 'Remove tags', type: 'many' as const, value: [], options: opts(p.tags.map(t => [t, t])) }] : []),
    { id: 'remind', label: 'Remind me at', type: 'datetime', value: p.remindAt ? localValue(p.remindAt) : '' },
    { id: 'repeat', label: 'Reminder repeats', type: 'choice', value: p.remindRepeat ?? NEVER, options: opts([[NEVER, 'Never'], ...REPEATS.map((r): [string, string] => [r, word(r)])]) },
    { id: 'on', label: 'Reminder rings on', type: 'choice', value: p.remindOn === 'phone' ? 'phone' : 'mac', options: opts([['mac', 'This Mac'], ['phone', 'The phone']]) },
    { id: 'expires', label: 'Note expires at', type: 'datetime', value: p.expires ? localValue(p.expires) : '' },
  ];
}

/** What was said as a change to the header, within the limits every app that reads the notes keeps to. */
export function detailChange(p: NoteProps, fills: SayFills['fills']): PropChange & { title?: string } {
  const got = new Map(fills.map(f => [f.id, f.value])), out: PropChange & { title?: string } = {};
  const text = (id: string) => { const v = got.get(id); return typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : ''; };
  const title = text('title').slice(0, 200);
  if (title && title !== p.title) out.title = title;
  const pin = got.get('pinned');
  if (typeof pin === 'boolean' && pin !== p.pinned) out.pinned = pin;
  const color = text('color');
  if (color === NONE ? p.color : (NOTE_COLORS as readonly string[]).includes(color) && color !== p.color) out.color = color === NONE ? null : color as NoteColor;
  const off = [got.get('untag') ?? []].flat() as string[], stay = p.tags.filter(t => !off.includes(t));
  const more = text('tags').split(',').map(t => t.replace(/^\s*#/, '').trim()).filter((t, i, a) => t && t.length <= 32 && t.toLowerCase() !== 'pin' && !stay.includes(t) && a.indexOf(t) === i);
  const tags = [...stay, ...more].slice(0, Math.max(12, stay.length));
  if (tags.join() !== p.tags.join()) out.tags = tags;
  const at = isoOf(text('remind')) ?? p.remindAt;
  if (at && ['remind', 'repeat', 'on'].some(k => got.has(k))) {
    const repeat = got.has('repeat') ? REPEATS.find(r => r === text('repeat')) : p.remindRepeat, on = text('on') || p.remindOn;
    const next: Reminder = { at, ...(repeat ? { repeat } : {}), on: on === 'phone' ? 'phone' : 'mac', persist: p.remindPersist };
    if (remindWords(next) !== remindWords(reminderOf(p))) out.remind = next;
  }
  const end = isoOf(text('expires'));
  if (end && end !== p.expires) out.expires = end;
  return out;
}

const reminderOf = (p: NoteProps): Reminder | null => p.remindAt ? { at: p.remindAt, repeat: p.remindRepeat, on: p.remindOn, persist: p.remindPersist } : null;
const remindWords = (r: Reminder | null): string => r ? `${whenShort(r.at)}${r.repeat ? ` · ${r.repeat}` : ''}${r.on === 'phone' ? ' · on phone' : ''}` : '';

type Part = 'title' | 'pin' | 'color' | 'tag' | 'remind' | 'expires';
/** Each detail in the words the card shows, by the name its chip goes by. */
const PARTS: Record<Part, { name: string; of(p: NoteProps): string; back(p: NoteProps): PropChange | null }> = {
  title: { name: 'Title', of: p => p.title, back: () => null },
  pin: { name: 'Pinned', of: p => p.pinned ? 'On' : 'Off', back: p => ({ pinned: p.pinned }) },
  color: { name: 'Colour', of: p => p.color ? word(p.color) : 'None', back: p => ({ color: p.color }) },
  tag: { name: 'Tags', of: p => p.tags.join(', '), back: p => ({ tags: p.tags }) },
  remind: { name: 'Reminder', of: p => remindWords(reminderOf(p)), back: p => ({ remind: reminderOf(p) }) },
  expires: { name: 'Expires', of: p => p.expires ? whenShort(p.expires) : '', back: p => ({ expires: p.expires ?? null }) },
};
const ALL = Object.keys(PARTS) as Part[];
/** The details that differ between two readings of a note. */
export const detailRows = (was: NoteProps, now: NoteProps, parts = ALL): SaidRow[] =>
  parts.filter(k => PARTS[k].of(was) !== PARTS[k].of(now)).map(k => ({ id: k, item: PARTS[k].name, was: PARTS[k].of(was), now: PARTS[k].of(now) || 'None' }));

/** Put what was said on the note. Undo gives the note back whole, or only the details nobody has touched since. */
export async function putDetails(n: NoteDetails, fills: SayFills['fills']): Promise<{ rows: SaidRow[]; undo(): Promise<SaidRow[]> }> {
  const was = n.untitled() ? { ...n.props(), title: '' } : n.props(), before = n.text();
  const { title, ...change } = detailChange(was, fills);
  // The title first: a note without a header keeps it as its first line, and the other details add the header.
  if (title) n.setTitle(title);
  if (Object.keys(change).length) await n.apply(change);
  const now = n.props(), after = n.text(), rows = detailRows(was, now);
  const undo = async () => {
    if (n.text() === after) { n.restore(before, ['title', 'color', 'pinned', 'tags', 'expires', ...REMIND_KEYS, ...changedKeys(change)]); return []; }
    const live = n.props(), mine = rows.map(r => r.id as Part), same = mine.filter(k => PARTS[k].of(live) === PARTS[k].of(now) && (k !== 'title' || was.title));
    for (const k of same) { const c = PARTS[k].back(was); if (c) await n.apply(c); else n.setTitle(was.title); }
    return detailRows(was, n.props(), mine);
  };
  return { rows, undo };
}
