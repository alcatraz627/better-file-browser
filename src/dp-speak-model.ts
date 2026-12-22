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
  const d = cfg.decisions?.[0], x = cfg.sections?.[0];
  const set = [d && `{"id": "${d.id}", "pick": "${optionsOf(d)[1]?.code ?? optionsOf(d)[0]?.code}", "note": "their reason"}`, x && `{"id": "${x.id}", "agree": false, "note": "their reason"}`].filter(Boolean).join(', ');
  return `Someone answered this form by voice. Their words:
"${said.replace(/"/g, "'")}"

List what they decided, as JSON only, no other words, shaped like this:
{"set": [${set}], "rest": "anything they said that belongs to no item"}

Rules:
- Only items they spoke about. Leave out every other item.
${d ? '- "pick" is the code of an option of that item.\n' : ''}${x ? '- "agree" is true or false, only for the items without options.\n' : ''}- Add "note" only for a reason, a condition or a question they gave, in their own words. A plain choice has no note.
- People name items by number or by what they are about, and options by code, position or words.
- If they change their mind, keep the last thing they said.
- "rest" is empty when everything they said belongs to an item.`;
};

const wordsIn = (s: string): string[] => s.toLowerCase().match(/[\p{L}\p{N}']+/gu) ?? [];
/** Whether a line is made of what was said, not of what a model added. */
function wasSaid(line: string, said: string): boolean {
  const all = new Set(wordsIn(said)), own = wordsIn(line);
  return own.length > 0 && own.filter(w => all.has(w)).length >= own.length * 0.7;
}
const joined = (had: string, more: string) => had.trim() ? `${had.trimEnd()}\n${more}` : more;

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
    const note = typeof it.note === 'string' ? it.note.trim() : '';
    if (notes && note && wasSaid(note, said) && !(s.notes[id] ?? '').includes(note)) out.set(`${id} note`, { kind: 'note', id, from: s.notes[id] ?? '', to: joined(s.notes[id] ?? '', note), said: note });
  }
  const rest = typeof got.rest === 'string' ? got.rest.trim() : '';
  if (notes && rest && wasSaid(rest, said)) out.set('end', { kind: 'end', id: '', from: s.endNotes, to: joined(s.endNotes, rest), said: rest });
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
