// The front matter keys bfb acts on, what each one does, and what it expects.
// A file can hold any other key it likes; those are left alone. A key or value
// that looks like a slip (a misspelling, a date that is not one) is pointed
// out, never refused. No page here; front-keys-ui.ts draws what this says.
import { COLORS, REPEATS, DEVICES } from './notefmt';
import { DOC_KINDS } from './doc-icons';
import { RULE_GLYPHS } from './icons';

export type KeyKind = 'yesno' | 'choice' | 'time' | 'list' | 'text' | 'auto';
export interface FrontKey {
  key: string;
  /** What the key does, in a few words. */
  does: string;
  kind: KeyKind;
  choices?: readonly string[];
  /** Where bfb reads it: every Markdown file, or only notes in the notes folder, where the same word elsewhere means something else. */
  where: 'any' | 'notes';
}

export const FRONT_KEYS: FrontKey[] = [
  { key: 'bfb-view', does: 'Opens the file in its own layout', kind: 'choice', choices: ['feedback', 'resumes'], where: 'any' },
  { key: 'bfb-tabs', does: 'Shows headings as tabs: true, or the level', kind: 'choice', choices: ['true', 'false', 'h1', 'h2', 'h3'], where: 'any' },
  { key: 'bfb-icon', does: 'The file\'s icon, by the kind of document', kind: 'choice', choices: Object.keys(DOC_KINDS), where: 'any' },
  { key: 'bfb-color', does: 'The icon\'s colour, when not the kind\'s own', kind: 'choice', choices: COLORS, where: 'any' },
  { key: 'title', does: 'The name shown in lists', kind: 'text', where: 'notes' },
  { key: 'pinned', does: 'Keeps the note on top', kind: 'yesno', where: 'notes' },
  { key: 'color', does: 'The note\'s dot in lists', kind: 'choice', choices: COLORS, where: 'notes' },
  { key: 'tags', does: 'Groups the note with others', kind: 'list', where: 'notes' },
  { key: 'created', does: 'When it was made; newest sort first', kind: 'time', where: 'notes' },
  { key: 'updated', does: 'Moves by itself on every save', kind: 'time', where: 'notes' },
  { key: 'expires', does: 'Moves to Expired after this time', kind: 'time', where: 'notes' },
  { key: 'remind_at', does: 'Rings at this time', kind: 'time', where: 'notes' },
  { key: 'remind_repeat', does: 'How often it rings again', kind: 'choice', choices: REPEATS, where: 'notes' },
  { key: 'remind_on', does: 'The device that rings', kind: 'choice', choices: DEVICES, where: 'notes' },
  { key: 'remind_persist', does: 'Rings until you dismiss it', kind: 'yesno', where: 'notes' },
  { key: 'reminder_id', does: 'Written by the app that rings', kind: 'auto', where: 'notes' },
  { key: 'agent', does: 'The agent that wrote it', kind: 'text', where: 'notes' },
  { key: 'source', does: 'Where it was captured from', kind: 'text', where: 'notes' },
  { key: 'url', does: 'The page it was saved from', kind: 'text', where: 'notes' },
  { key: 'device', does: 'The device it was made on', kind: 'text', where: 'notes' },
  { key: 'pos', does: 'Its place, written when you drag it', kind: 'auto', where: 'notes' },
];

/** The known key this is, in this kind of file; undefined for anyone's own key. */
export const frontKey = (key: string, inNotes: boolean): FrontKey | undefined =>
  FRONT_KEYS.find(k => k.key === key && (inNotes || k.where === 'any'));

// Edits between two words, a swap of neighbours counting as one.
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_v, j) => i ? (j ? 0 : i) : j));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}

/** The word in a list this one is most likely a slip for. */
export function nearest(word: string, list: readonly string[]): string | null {
  const w = word.toLowerCase();
  const near = (x: string) => distance(w, x);
  const best = [...list].sort((a, b) => near(a) - near(b))[0];
  return best && near(best) <= (Math.min(w.length, best.length) <= 5 ? 1 : 2) ? best : null;
}

const isTime = (v: string) => /^\d{4}-\d{2}-\d{2}/.test(v) && !Number.isNaN(Date.parse(v));

/** One thing that looks like a slip: where, why, and the line that would put it right when bfb can tell. */
export interface Slip { key: string; part: 'key' | 'value'; say: string; fix?: string }

/** What looks off about one key and its value, or null. */
export function slipIn(key: string, value: string, inNotes: boolean): Slip | null {
  const known = frontKey(key, inNotes);
  if (!known) {
    // Only bfb's own prefix is spelled wrong for certain; a note's other keys are flagged when one letter or two away.
    const own = key.toLowerCase().startsWith('bfb');
    if (!own && !inNotes) return null;
    const to = nearest(key, FRONT_KEYS.filter(k => own ? k.key.startsWith('bfb-') : k.where === 'notes').map(k => k.key));
    if (to) return { key, part: 'key', say: `Did you mean ${to}?`, fix: to };
    return own ? { key, part: 'key', say: `Not a key bfb knows. It knows ${FRONT_KEYS.filter(k => k.key.startsWith('bfb-')).map(k => k.key).join(' and ')}.` } : null;
  }
  const v = value.trim();
  if (!v || known.kind === 'text' || known.kind === 'list' || known.kind === 'auto') return null;
  if (known.kind === 'yesno') {
    if (v === 'true' || v === 'false') return null;
    const fix = /^(yes|on|y|1|true)$/i.test(v) ? 'true' : /^(no|off|n|0|false)$/i.test(v) ? 'false' : undefined;
    return { key, part: 'value', say: 'Expects true or false', fix };
  }
  if (known.kind === 'time') return isTime(v) ? null : { key, part: 'value', say: 'Expects a date, like 2026-12-31 or 2026-12-31T09:00' };
  if (known.choices!.includes(v) || (key === 'bfb-icon' && RULE_GLYPHS[v])) return null;
  return { key, part: 'value', say: key === 'bfb-icon' ? 'No icon by that name' : `Expects ${known.choices!.join(', ')}`, fix: nearest(v, known.choices!) ?? undefined };
}

/** Whether this front matter is a note's: in the notes folder, or carrying a key only notes have. */
export const isNote = (inFolder: boolean, keys: readonly string[]): boolean => inFolder || keys.some(k => ['pinned', 'pos', 'remind_at'].includes(k));

/** Every slip in a file's front matter with its line, for the editor's gutter. */
export function frontSlips(text: string, inFolder: boolean): { line: number; message: string }[] {
  const lines = text.split(/\r?\n/);
  if (lines[0] !== '---') return [];
  const end = lines.findIndex((l, i) => i > 0 && /^---[ \t]*$/.test(l));
  const rows = lines.slice(1, Math.max(end, 1)).map((l, i) => ({ line: i + 2, m: /^([\w.-]+)[ \t]*:[ \t]*(.*)$/.exec(l) })).filter(r => r.m);
  const note = isNote(inFolder, rows.map(r => r.m![1]));
  return rows.flatMap(r => { const s = slipIn(r.m![1], r.m![2].replace(/^(["'])(.*)\1$/, '$2'), note); return s ? [{ line: r.line, message: s.say }] : []; });
}

/** The text with one slip put right: only that key's line changes. */
export function fixSlip(text: string, s: Slip): string | null {
  if (!s.fix || !/^---\r?\n/.test(text)) return null;
  const end = text.search(/\r?\n---[ \t]*(\r?\n|$)/);
  if (end < 0) return null;
  const line = new RegExp(`^(${s.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(\\s*:[ \\t]*)(.*)$`, 'm');
  const head = text.slice(0, end), next = head.replace(line, (_, k, colon, v) => s.part === 'key' ? s.fix + colon + v : k + colon + s.fix);
  return next === head ? null : next + text.slice(end);
}
