// Spoken answers to a decision page, as data: the cards as the fields of a form
// for `lm hear form`, and what it filled in turned into changes this page
// really has. lm checks each value against the words. No DOM, so it is unit-tested.
import { noneCode, type DpConfig, type DpDecision, type DpState } from './dp-form';
import { MOST_FIELDS, type SayField, type SayFills } from './ears';

export type Change =
  | { kind: 'pick'; id: string; from: string; to: string }
  | { kind: 'agree'; id: string; from: boolean; to: boolean }
  | { kind: 'note'; id: string; from: string; to: string; said: string }
  | { kind: 'end'; id: ''; from: string; to: string; said: string };

const flat = (s: string, most: number): string => { const t = s.replace(/[*_`#>]+/g, '').replace(/\s+/g, ' ').trim(); return t.length > most ? `${t.slice(0, most - 1)}…` : t; };
const optionsOf = (d: DpDecision) => [...d.options.map(o => ({ code: o.code, label: o.label })), ...(d.none ? [{ code: noneCode(d), label: d.noneLabel || 'None of these' }] : [])];
const NOTE = '/note';

/** Each card as what it asks and a comment on it. A page with more cards than fit gives those around `at`, the card being
 *  read, since that is what a person talks about; words on any other go to the notes at the end. */
export function speakFields(cfg: DpConfig, s: DpState, at = ''): SayField[] {
  const withNotes = cfg.notes !== false;
  const cards = [...(cfg.decisions ?? []).map(d => ({ id: d.id, d, name: flat(d.question, 200) })), ...(cfg.sections ?? []).map(x => ({ id: x.id, d: null, name: flat(x.title || x.read || x.id, 200) }))];
  const most = MOST_FIELDS / (withNotes ? 2 : 1), here = Math.max(0, cards.findIndex(c => c.id === at));
  const from = Math.max(0, Math.min(here - Math.floor(most / 2), cards.length - most));
  return cards.slice(from, from + most).flatMap(({ id, d, name }): SayField[] => {
    const hint = id === at ? { hint: 'the one they are looking at' } : {};
    return [
      d ? { id, label: name, type: 'choice', value: s.picks[id] ?? '', options: optionsOf(d).map(o => ({ value: o.code, label: flat(o.label, 120) })), ...hint }
        : { id, label: `Agree with: ${name}`, type: 'yesno', value: s.agree[id] !== false, ...hint },
      ...(withNotes ? [{ id: id + NOTE, label: `Comment on: ${name}`, type: 'longtext' as const, value: '', ...hint }] : []),
    ];
  });
}

const joined = (had: string, more: string) => had.trim() ? `${had.trimEnd()}\n${more}` : more;

/** The changes that what was filled in comes to on this page. */
export function readFills(cfg: DpConfig, s: DpState, got: SayFills): Change[] {
  const out: Change[] = [];
  for (const { id: field, value } of got.fills) {
    const note = field.endsWith(NOTE), id = note ? field.slice(0, -NOTE.length) : field;
    const d = cfg.decisions?.find(x => x.id === id), x = cfg.sections?.find(y => y.id === id);
    if (!d && !x) continue;
    if (note) { const said = String(value).trim(), had = s.notes[id] ?? ''; if (said && !had.includes(said)) out.push({ kind: 'note', id, from: had, to: joined(had, said), said }); }
    else if (d) { const to = String(value); if (to !== s.picks[id] && optionsOf(d).some(o => o.code === to)) out.push({ kind: 'pick', id, from: s.picks[id] ?? '', to }); }
    else if (typeof value === 'boolean' && value !== (s.agree[id] !== false)) out.push({ kind: 'agree', id, from: !value, to: value });
  }
  const left = got.left.trim();
  if (left && cfg.notes !== false) out.push(asNote(s, left));
  return out;
}

/** The words kept whole in the notes, for when nothing could be made of them. */
export const asNote = (s: DpState, said: string): Change => ({ kind: 'end', id: '', from: s.endNotes, to: joined(s.endNotes, said), said });

/** The answers with the changes in, or with them taken out again. Taking out leaves alone what was edited since. */
export function withChanges(s: DpState, changes: Change[], back = false): DpState {
  const out: DpState = { picks: { ...s.picks }, agree: { ...s.agree }, notes: { ...s.notes }, endNotes: s.endNotes };
  for (const c of changes) {
    const to = back ? c.from : c.to, was = back ? c.to : c.from;
    if (c.kind === 'pick' && (out.picks[c.id] ?? '') === was) out.picks[c.id] = to as string;
    else if (c.kind === 'agree' && (out.agree[c.id] !== false) === was) out.agree[c.id] = to as boolean;
    else if (c.kind === 'note' && (out.notes[c.id] ?? '') === was) out.notes[c.id] = to as string;
    else if (c.kind === 'end' && out.endNotes === was) out.endNotes = to as string;
  }
  return out;
}

/** The changes that were edited after they were filled in, which Undo leaves alone. */
export const editedSince = (s: DpState, changes: Change[]): Change[] => changes.filter(c =>
  c.kind === 'pick' ? s.picks[c.id] !== c.to : c.kind === 'agree' ? (s.agree[c.id] !== false) !== c.to : c.kind === 'note' ? (s.notes[c.id] ?? '') !== c.to : s.endNotes !== c.to);

/** One change as the page lists it: the card it is on, and what it became. */
export function changeWords(cfg: DpConfig, c: Change): { item: string; was: string; now: string } {
  if (c.kind === 'end') return { item: 'Notes for Claude', was: '', now: c.said };
  const d = cfg.decisions?.find(x => x.id === c.id), x = cfg.sections?.find(y => y.id === c.id);
  const item = flat(d?.question ?? x?.title ?? c.id, 90);
  if (c.kind === 'note') return { item, was: '', now: c.said };
  if (c.kind === 'agree') return { item, was: c.from ? 'Agreed' : 'Disagreed', now: c.to ? 'Agreed' : 'Disagreed' };
  const label = (code: string) => flat(optionsOf(d!).find(o => o.code === code)?.label ?? code, 70);
  return { item, was: c.from && label(c.from), now: label(c.to) };
}
