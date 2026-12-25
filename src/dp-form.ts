// What the owner has answered on a decision page, as plain data: every pick,
// agree and note, the drafted answers they started from, and which items
// they changed. The page draws from this and saves it; gcc turns it into the
// answer string. No DOM here, so it is unit-tested on its own.
import type { ImageEntry } from './docview-media';

export interface DpOption { code: string; label: string; rec?: boolean; why?: string; images?: ImageEntry[] }
export interface DpDecision { id: string; question: string; context?: string; note?: string; group?: string; images?: ImageEntry[]; none?: boolean; noneLabel?: string; noneCode?: string; options: DpOption[] }
export interface DpSection { id: string; group?: string; title?: string; prio?: string; read?: string; pre?: string; images?: ImageEntry[]; note?: string; slots?: Record<string, string> }
/** A box that asks for something of the person's own: recordings, files, words. `prompts` are lines to read, one take each. */
export interface DpCapture { id: string; group?: string; title?: string; context?: string; accept?: ('audio' | 'image' | 'file' | 'text')[]; prompts?: string[]; optional?: boolean; images?: ImageEntry[] }
/** What one box holds. An empty box is left out everywhere: it was not given, which is not an answer. */
export interface Given { takes: number; files: number; text: string }
export interface DpOrigin { session?: string; project?: string; topic?: string; created?: string; board?: string; card?: string; goal?: string; row?: string; milestone?: string }
export interface DpConfig {
  title?: string; storageKey?: string; copyHeader?: string; intro?: string; notes?: boolean; accent?: string;
  origin?: DpOrigin; groups?: Record<string, { context?: string; color?: string }>;
  decisions?: DpDecision[]; sections?: DpSection[]; captures?: DpCapture[];
}

/** The config when the text is a decision page's, or null for any other config.json. */
export function parseDpConfig(text: string): DpConfig | null {
  let c: unknown;
  try { c = JSON.parse(text); } catch { return null; }
  if (!c || typeof c !== 'object') return null;
  const cfg = c as DpConfig;
  return Array.isArray(cfg.decisions) || Array.isArray(cfg.sections) || Array.isArray(cfg.captures) ? cfg : null;
}

export interface DpState {
  picks: Record<string, string>;     // decision id → option code
  agree: Record<string, boolean>;    // section id → agreed as drafted
  notes: Record<string, string>;     // item id → note text
  endNotes: string;                  // the "Notes for Claude" card
}

/** The code a decision's built-in "None of these" option answers with. */
export const noneCode = (d: DpDecision): string => d.noneCode || 'z';

/** The answers as drafted: each decision on its recommended option, every section agreed, seeded notes in place. */
export function draftedState(cfg: DpConfig): DpState {
  const s: DpState = { picks: {}, agree: {}, notes: {}, endNotes: '' };
  for (const d of cfg.decisions ?? []) {
    const rec = d.options.find(o => o.rec) ?? d.options[0];
    if (rec) s.picks[d.id] = rec.code;
    if (d.note) s.notes[d.id] = d.note;
  }
  for (const x of cfg.sections ?? []) {
    s.agree[x.id] = true;
    if (x.note) s.notes[x.id] = x.note;
  }
  return s;
}

/** A saved state laid over the drafted one, keeping only answers this config still has. */
export function restoreState(cfg: DpConfig, saved: Partial<DpState> | null | undefined): DpState {
  const s = draftedState(cfg);
  if (!saved) return s;
  for (const d of cfg.decisions ?? []) {
    const code = saved.picks?.[d.id];
    if (code && (d.options.some(o => o.code === code) || (d.none && code === noneCode(d)))) s.picks[d.id] = code;
  }
  for (const x of cfg.sections ?? []) if (typeof saved.agree?.[x.id] === 'boolean') s.agree[x.id] = saved.agree[x.id];
  for (const [id, text] of Object.entries(saved.notes ?? {})) if (typeof text === 'string' && (s.picks[id] !== undefined || s.agree[id] !== undefined)) s.notes[id] = text;
  if (typeof saved.endNotes === 'string') s.endNotes = saved.endNotes;
  return s;
}

/**
 * Pick an answer. A note the asker drafted argues for the drafted answer, so its lines leave with that answer, and
 * come back with it when they left this way; what the person wrote beside them stays. `left` remembers which left.
 */
export function pick(cfg: DpConfig, s: DpState, id: string, code: string, left: Set<string>): void {
  const draft = draftedState(cfg), lines = (t: string) => t.split('\n').map(l => l.trim()).filter(Boolean);
  const seed = lines(draft.notes[id] ?? ''), now = lines(s.notes[id] ?? '');
  s.picks[id] = code;
  if (code === draft.picks[id]) { if (left.delete(id)) s.notes[id] = [draft.notes[id], ...now].join('\n'); return; }
  if (!seed.length || !seed.every(l => now.includes(l))) return;
  left.add(id);
  s.notes[id] = now.filter(l => !seed.includes(l)).join('\n');
}

/** How an item differs from its draft: a changed answer, an added or edited note, or neither. */
export function flagOf(cfg: DpConfig, s: DpState, id: string): 'changed' | 'noted' | null {
  const draft = draftedState(cfg);
  const changed = (id in s.picks && s.picks[id] !== draft.picks[id]) || (id in s.agree && s.agree[id] !== draft.agree[id]);
  if (changed) return 'changed';
  const note = (s.notes[id] ?? '').trim();
  return note && note !== (draft.notes[id] ?? '').trim() ? 'noted' : null;
}

/** The progress read: how many items, how many flagged, and whether everything stands as drafted. */
export function progress(cfg: DpConfig, s: DpState): { items: number; flagged: number; asDrafted: boolean } {
  const ids = [...(cfg.decisions ?? []).map(d => d.id), ...(cfg.sections ?? []).map(x => x.id)];
  const flagged = ids.filter(id => flagOf(cfg, s, id)).length;
  return { items: ids.length, flagged, asDrafted: flagged === 0 && !s.endNotes.trim() };
}

/** Where a page's answers are kept: by its storage key, else its title, as the old page did. The store keeps only bfb- keys. */
export const stateKey = (cfg: DpConfig): string => 'bfb-dp-answers:' + (cfg.storageKey || cfg.title || 'untitled');

/** The same answers in the shape gcc's composer and parser use. */
export interface GccState {
  d: Record<string, string>; dnotes: Record<string, string>;
  screens: Record<string, { agree: boolean; note: string }>; endnotes: string;
  /** Only on a page with boxes that hold something. */
  captures?: Record<string, Given>;
}

/** bfb's answers as gcc reads them, so gcc can compose the answer string. */
export function toGcc(cfg: DpConfig, s: DpState, given: Record<string, Given> = {}): GccState {
  const g: GccState = { d: {}, dnotes: {}, screens: {}, endnotes: s.endNotes };
  for (const d of cfg.decisions ?? []) {
    if (s.picks[d.id]) g.d[d.id] = s.picks[d.id];
    g.dnotes[d.id] = s.notes[d.id] ?? '';
  }
  for (const x of cfg.sections ?? []) g.screens[x.id] = { agree: s.agree[x.id] !== false, note: s.notes[x.id] ?? '' };
  if (Object.keys(given).length) g.captures = given;
  return g;
}

/** What gcc parsed out of a sent answer, as bfb's answers, so the form shows what was sent. */
export function fromGcc(cfg: DpConfig, g: Partial<GccState>): DpState {
  const s: Partial<DpState> = { picks: { ...(g.d ?? {}) }, agree: {}, notes: {}, endNotes: g.endnotes ?? '' };
  for (const d of cfg.decisions ?? []) s.notes![d.id] = g.dnotes?.[d.id] ?? '';
  for (const x of cfg.sections ?? []) {
    const v = g.screens?.[x.id];
    s.agree![x.id] = v?.agree !== false;
    s.notes![x.id] = v?.note ?? '';
  }
  return restoreState(cfg, s);
}

const count = (n: number, one: string) => n ? `${n} ${one}${n === 1 ? '' : 's'}` : '';
/** What a box holds in a few words: "5 takes, 1 file, text". */
export const givenWords = (g: Given): string => [count(g.takes, 'take'), count(g.files, 'file'), g.text ? 'text' : ''].filter(Boolean).join(', ');

/**
 * The answer as bfb can write it when gcc cannot compose: the picks line every
 * reader parses, then each note and disagreement under a heading that says it
 * was not composed, then the notes for Claude. Never sent; only copied.
 */
export function fallbackAnswer(cfg: DpConfig, s: DpState, given: Record<string, Given> = {}): string {
  const lines: string[] = [];
  const ds = cfg.decisions ?? [];
  if (ds.length) lines.push(ds.map(d => d.id + (s.picks[d.id] ?? '?')).join(' '));
  const extra: string[] = [];
  for (const d of ds) if ((s.notes[d.id] ?? '').trim()) extra.push(`${d.id}: ${s.notes[d.id].trim()}`);
  for (const x of cfg.sections ?? []) {
    const note = (s.notes[x.id] ?? '').trim();
    if (s.agree[x.id] === false || note) extra.push(`${x.id}: ${s.agree[x.id] === false ? 'DISAGREE' : 'agree'}${note ? ` (${note})` : ''}`);
  }
  for (const [id, g] of Object.entries(given)) extra.push(`${id}: ${givenWords(g)}`, ...(g.text ? [`${id} text: ${g.text}`] : []));
  if (extra.length) lines.push('notes (not composed, host down):', ...extra);
  if (s.endNotes.trim()) lines.push('notes:', s.endNotes.trim());
  return lines.join('\n');
}

/** One sent pick, as the answered banner shows it: the option's label, and whether it moved off the recommendation. */
export interface SentPick { id: string; code: string; label: string; moved: boolean }
/** What an answered page says was sent: each pick, and each note or disagreement as a line. */
export function sentSummary(cfg: DpConfig, s: DpState): { picks: SentPick[]; lines: string[] } {
  const draft = draftedState(cfg);
  const picks = (cfg.decisions ?? []).map(d => {
    const code = s.picks[d.id] ?? '';
    const label = d.options.find(o => o.code === code)?.label ?? (d.none && code === noneCode(d) ? d.noneLabel || 'None of these' : code);
    return { id: d.id, code, label, moved: code !== draft.picks[d.id] };
  });
  const lines: string[] = [];
  for (const d of cfg.decisions ?? []) if ((s.notes[d.id] ?? '').trim()) lines.push(`${d.id}: ${s.notes[d.id].trim()}`);
  for (const x of cfg.sections ?? []) {
    const note = (s.notes[x.id] ?? '').trim();
    if (s.agree[x.id] === false) lines.push(`${x.title || x.id}: disagreed${note ? `, ${note}` : ''}`);
    else if (note) lines.push(`${x.title || x.id}: ${note}`);
  }
  return { picks, lines };
}
