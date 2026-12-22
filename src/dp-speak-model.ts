// Spoken answers to a decision page, as data: the form and the words in the
// shape a local model reads, and what it understood turned into changes this
// page really has. Anything it names that is not on the page is dropped, and a
// note must be made of words that were said. No DOM, so it is unit-tested.
import { noneCode, type DpConfig, type DpDecision, type DpState } from './dp-form';

export type Change =
  | { kind: 'pick'; id: string; from: string; to: string }
  | { kind: 'agree'; id: string; from: boolean; to: boolean }
  | { kind: 'note'; id: string; from: string; to: string; said: string }
  | { kind: 'end'; id: ''; from: string; to: string; said: string };

const flat = (s: string, most: number): string => { const t = s.replace(/[*_`#>]+/g, '').replace(/\s+/g, ' ').trim(); return t.length > most ? `${t.slice(0, most - 1)}…` : t; };
const optionsOf = (d: DpDecision) => [...d.options.map(o => ({ code: o.code, label: o.label })), ...(d.none ? [{ code: noneCode(d), label: d.noneLabel || 'None of these' }] : [])];

/** The page's questions in a few lines each, with what is chosen now. */
export function formText(cfg: DpConfig, s: DpState): string {
  const out: string[] = [];
  for (const d of cfg.decisions ?? []) {
    out.push(`${d.id}. ${flat(d.question, 200)}`);
    optionsOf(d).forEach((o, i) => out.push(`  ${o.code} (option ${i + 1}): ${flat(o.label, 120)}${s.picks[d.id] === o.code ? ' (chosen now)' : ''}`));
  }
  for (const x of cfg.sections ?? []) out.push(`${x.id}. ${flat([x.title, x.read].filter(Boolean).join(': ') || x.id, 260)} ${s.agree[x.id] === false ? '(disagreed now)' : '(agreed unless they object)'}`);
  return out.join('\n');
}

/** What the model is asked to do with the words. */
export const askText = (cfg: DpConfig, said: string): string => {
  // The example names no real item, so a model that only repeats it changes nothing.
  const d = !!cfg.decisions?.length, x = !!cfg.sections?.length;
  const set = [d && '{"id": "ITEM", "pick": "CODE", "note": "their reason"}', x && '{"id": "ITEM", "agree": false, "note": "their reason"}'].filter(Boolean).join(', ');
  return `Someone answered this form by voice. Their words:
"${said.replace(/"/g, "'")}"

List what they decided, as JSON only, no other words, shaped like this:
{"set": [${set}], "rest": "anything they said that belongs to no item"}

Rules:
- Only items they spoke about. Leave out every other item.
${d ? '- "pick" is the code of an option of that item.\n' : ''}${x ? '- "agree" is true or false, only for the items without options. Asking for something to be different is false.\n' : ''}- Each thing they said goes on one item, the one it fits best. Never repeat a note.
- Add "note" only for a reason, a condition or a question they gave, in their own words. A plain choice has no note.
- People name items by number or by what they are about, and options by code, position or words.
- If they change their mind, keep the last thing they said.
- "rest" is empty when everything they said belongs to an item.`;
};

interface Word { w: string; at: number; end: number }
const wordsIn = (s: string): Word[] => [...s.matchAll(/[\p{L}\p{N}'’]+/gu)].map(m => ({ w: m[0].toLowerCase().replace(/’/g, "'"), at: m.index, end: m.index + m[0].length }));
const NOT = /^(not|no|never|none|without|cannot|\w+n't)$/;
/** One clause as it was really said: itself when its words were said in that order, the stretch they came from
 *  when the line lost a "not" on the way, and nothing when a model made it up. */
function clauseSaid(line: string, said: string): string {
  const own = wordsIn(line), all = wordsIn(said);
  let best = { n: 0, from: 0, to: 0 };
  for (let from = 0; from < all.length; from++) {
    if (!own.some((o, x) => x <= 2 && o.w === all[from].w)) continue;
    let k = 0, n = 0, to = from;
    for (let i = from; i < Math.min(all.length, from + own.length * 2) && k < own.length; i++) {
      const hit = own.findIndex((o, x) => x >= k && o.w === all[i].w);
      if (hit >= 0 && hit - k <= 2) { k = hit + 1; n++; to = i; }
    }
    if (n > best.n) best = { n, from, to };
  }
  if (!own.length || best.n < own.length * 0.7) return '';
  // A "not" up to three words before counts, unless a comma or a full stop parts them.
  let from = best.from;
  for (let i = best.from - 1; i >= Math.max(0, best.from - 3) && !/[.,;:!?]/.test(said.slice(all[i].end, all[i + 1].at)); i--) if (NOT.test(all[i].w)) from = i;
  const lost = all.slice(from, best.to + 1).filter(x => NOT.test(x.w)).length > own.filter(x => NOT.test(x.w)).length;
  return lost ? said.slice(all[from].at, all[best.to].end) : line;
}
/** The clauses of a line that were said, since a model may join two from different places. */
function asSaid(line: string, said: string): string {
  const parts = line.split(/(?<=[.,;:!?])\s+/), got = parts.map(x => clauseSaid(x, said));
  return got.every((x, i) => x === parts[i]) ? line : got.filter(Boolean).join(' ');
}
const joined = (had: string, more: string) => had.trim() ? `${had.trimEnd()}\n${more}` : more;

/** One remark put on several cards stays only on the card whose own words it shares most. */
function onceEach(cfg: DpConfig, out: Map<string, Change>): void {
  const notes = [...out].filter((e): e is [string, Change & { kind: 'note' }] => e[1].kind === 'note').reverse();
  const cardWords = (id: string) => { const d = cfg.decisions?.find(x => x.id === id), x = cfg.sections?.find(y => y.id === id); return new Set(wordsIn([d?.question, d?.context, ...(d?.options ?? []).map(o => o.label), x?.title, x?.read].filter(Boolean).join(' ')).map(w => w.w)); };
  const fits = (c: Change & { kind: 'note' }) => { const has = cardWords(c.id), own = [...new Set(wordsIn(c.said).map(w => w.w))]; return own.filter(w => w.length > 3 && has.has(w)).length / own.length; };
  const text = (c: Change & { kind: 'note' }) => wordsIn(c.said).map(w => w.w).join(' ');
  for (const [key, c] of notes) {
    const twin = notes.find(([k, o]) => k !== key && out.has(k) && (text(o).includes(text(c)) || text(c).includes(text(o))));
    if (twin && (fits(twin[1]) > fits(c) || (fits(twin[1]) === fits(c) && notes.indexOf(twin) < notes.findIndex(n => n[0] === key)))) out.delete(key);
  }
}

/** The changes a model's answer comes to on this page. Null when it cannot be read at all. */
export function readFill(cfg: DpConfig, s: DpState, raw: string, said: string): Change[] | null {
  let got: { set?: unknown; rest?: unknown };
  try { got = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1)) as typeof got; } catch { return null; }
  if (!got || !Array.isArray(got.set)) return null;
  const same = (a: unknown, b: string) => String(a ?? '').trim().toLowerCase() === b.toLowerCase();
  const notes = cfg.notes !== false, out = new Map<string, Change>();
  for (const it of got.set as Record<string, unknown>[]) {
    if (!it || typeof it !== 'object') continue;
    const d = cfg.decisions?.find(x => same(it.id, x.id)), x = cfg.sections?.find(y => same(it.id, y.id));
    const id = d?.id ?? x?.id;
    if (!id) continue;
    if (d) {
      const opts = optionsOf(d), o = opts.find(y => same(it.pick, y.code)) ?? opts.find(y => same(it.pick, y.label)) ?? (/^\d+$/.test(String(it.pick ?? '')) ? opts[Number(it.pick) - 1] : undefined);
      out.delete(`${id} pick`);
      if (o && o.code !== s.picks[id]) out.set(`${id} pick`, { kind: 'pick', id, from: s.picks[id] ?? '', to: o.code });
    } else if (typeof it.agree === 'boolean') {
      out.delete(`${id} agree`);
      if (it.agree !== (s.agree[id] !== false)) out.set(`${id} agree`, { kind: 'agree', id, from: s.agree[id] !== false, to: it.agree });
    }
    const note = typeof it.note === 'string' ? asSaid(it.note.trim(), said) : '';
    if (notes && note && !(s.notes[id] ?? '').includes(note)) out.set(`${id} note`, { kind: 'note', id, from: s.notes[id] ?? '', to: joined(s.notes[id] ?? '', note), said: note });
  }
  onceEach(cfg, out);
  const rest = typeof got.rest === 'string' ? asSaid(got.rest.trim(), said) : '';
  if (notes && rest) out.set('end', { kind: 'end', id: '', from: s.endNotes, to: joined(s.endNotes, rest), said: rest });
  return [...out.values()];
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
