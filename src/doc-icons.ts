// The icon and colour a Markdown file picks for itself: `bfb-icon: plan` in its
// front matter, and `bfb-color: red` for another colour than that kind's own.
// What each file picked is remembered, so a tab or a list can show it without
// opening the file. A folder's files are asked for together when it is listed.
import KINDS from '../native/doc-kinds.json';
import { COLORS } from './notefmt';
import { feedbackDocPath, jsonPref } from './storage';
import { notes } from './notes';
import { bfbKey } from './page-doc';
import { isDirectionsDoc } from './directions-state';

/** A picked icon: a name from the list, and one of the note colours; either may be ''. */
export interface DocMark { icon: string; color: string }

/** The kinds of document: each one's shape, its own colour, and what it is for. */
export const DOC_KINDS = KINDS as unknown as Record<string, [glyph: string, color: string, use: string]>;

const isColor = (c: string): boolean => (COLORS as readonly string[]).includes(c);
const MAX = 3000;
const kept = jsonPref<Record<string, string>>('bfb-doc-icons-v1', {}, v => !!v && typeof v === 'object');
let known: Record<string, string> | null = null;
const all = () => known ??= { ...kept.get() };
kept.onChange(() => { known = null; });

/** What a file's own text picks, or null. A note's `color` counts once it has an icon. */
export function readMark(text: string): DocMark | null {
  const icon = bfbKey(text, 'bfb-icon').toLowerCase(), own = bfbKey(text, 'bfb-color').toLowerCase();
  const color = isColor(own) ? own : icon && isColor(bfbKey(text, 'color')) ? bfbKey(text, 'color') : '';
  return icon || color ? { icon, color } : null;
}

// Docs bfb and the agents keep have a kind without picking one, so they are always found the same way:
// directions docs, the feedback doc, and session checkpoints (`_20261218-name.claude.md`).
const CHECKPOINT = /\/_(?:\d{8}-[^/]+|checkpoint|precompact-checkpoint)\.claude\.md$/;
function ownKind(path: string): string {
  if (isDirectionsDoc(path)) return 'directions';
  if (path === feedbackDocPath()) return 'feedback';
  return CHECKPOINT.test(path) ? 'checkpoint' : '';
}

/** The icon a file is known to have picked, or the one its kind has. */
export function markOf(path: string): DocMark | null {
  const v = all()[path];
  if (!v) { const k = ownKind(path); return k ? { icon: k, color: '' } : null; }
  const [icon, color = ''] = v.split(' ');
  return { icon: icon === '-' ? '' : icon, color };
}

const pack = (m: DocMark) => `${m.icon || '-'} ${m.color}`.trim();
function put(changes: Record<string, string | null>): boolean {
  const now = all();
  let moved = false;
  for (const [path, v] of Object.entries(changes)) {
    if ((now[path] ?? null) === v) continue;
    moved = true;
    delete now[path];   // written again at the end, so the oldest go first when there are too many
    if (v) now[path] = v;
  }
  if (!moved) return false;
  const paths = Object.keys(now);
  for (const p of paths.slice(0, Math.max(0, paths.length - MAX))) delete now[p];
  kept.set(now);
  return true;
}

/** Remember what an open file picks. True when that is news. */
export const learnDoc = (path: string, text: string): boolean => { const m = readMark(text); return put({ [path]: m && pack(m) }); };

/** Ask for every pick in one folder. True when any of them is news. Without the notes host nothing is learned here. */
export async function learnFolder(dir: string): Promise<boolean> {
  const at = dir.replace(/\/?$/, '/');
  const icons = await notes.docIcons(at).catch(() => null);
  if (!icons) return false;
  const changes: Record<string, string | null> = {};
  for (const p of Object.keys(all())) if (p.startsWith(at) && !p.slice(at.length).includes('/')) changes[p] = null;
  for (const [name, v] of Object.entries(icons)) { const m = readMark(`---\n${v}\n---\n`); if (m) changes[at + name] = pack(m); }
  return put(changes);
}
