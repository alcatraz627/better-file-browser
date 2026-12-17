// Pure list operations for the sidebar's Saved folders and their tags.
// Kept separate from the DOM so they're unit-testable; main.ts persists the
// result and re-renders. Identity is the path (one entry per folder).
import type { Bookmark, Place, Tag } from './types';
import { COLOR_HEX, nameOf } from './colours';

/** Whether a saved path is a web link (a save made on the phone or by `note save`) rather than a path on this Mac. */
export const isWebPath = (path: string): boolean => /^[a-z][a-z0-9+.-]*:\/\//i.test(path) && !/^file:/i.test(path);

/** Whether two saved paths name the same place: a folder saved as /a/b and /a/b/ is one place. */
export function samePlace(a: string, b: string): boolean {
  return a.replace(/\/+$/, '') === b.replace(/\/+$/, '');
}

/** The list with each place kept once (the first copy wins), however it arrived: an import, an old list, a hand edit. */
export function dedupePlaces(list: Place[]): Place[] {
  return list.filter((p, i) => list.findIndex(q => samePlace(q.path, p.path)) === i);
}

export function upsertPlace(list: Place[], place: Place): Place[] {
  if (list.some(p => samePlace(p.path, place.path))) return list;   // dedupe by path
  return [...list, place];
}

export function removePlace(list: Place[], path: string): Place[] {
  return list.filter(p => !samePlace(p.path, path));
}

export function renamePlace(list: Place[], path: string, label: string): Place[] {
  return list.map(p => (p.path === path ? { ...p, label } : p));
}

/// Saved after a file was renamed on disk: its entry follows it, and keeps a
/// name the person gave it rather than the old file name.
export function retargetPlace(list: Place[], from: string, to: string): Place[] {
  const base = (p: string) => p.split('/').pop() || p;
  return list.map(p => !samePlace(p.path, from) ? p : { ...p, path: to, label: p.label === base(from) ? base(to) : p.label });
}

export function movePlace(list: Place[], fromPath: string, toPath: string): Place[] {
  const from = list.findIndex(p => p.path === fromPath);
  const to = list.findIndex(p => p.path === toPath);
  if (from < 0 || to < 0 || from === to) return list;
  const next = [...list];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

export function togglePlace(list: Place[], place: Place): Place[] {
  return list.some(p => p.path === place.path) ? removePlace(list, place.path) : upsertPlace(list, place);
}

// Tags come in as typed text: "work, versable" → ["work", "versable"].
export function parseTags(text: string): string[] {
  const out: string[] = [];
  for (const raw of text.split(/[,\s]+/)) {
    const t = raw.trim().toLowerCase();
    if (t && !out.includes(t)) out.push(t);
  }
  return out;
}

export function setTags(list: Place[], path: string, tags: string[]): Place[] {
  return list.map(p => (p.path === path ? { ...p, tags: tags.length ? tags : undefined } : p));
}

/** The order new tags take their colours in. Kept as hex: the notes folder's tag colours are read by other apps too. */
export const TAG_COLORS = (['blue', 'green', 'yellow', 'pink', 'purple', 'orange', 'teal', 'red'] as const).map(c => COLOR_HEX[c]);

// Every tag named on any place exists in the registry, coloured from the
// palette in first-seen order; tags nobody uses any more are dropped.
export function reconcileTags(list: Place[], tags: Tag[]): Tag[] {
  const used: string[] = [];
  for (const p of list) for (const t of p.tags ?? []) if (!used.includes(t)) used.push(t);
  const kept = tags.filter(t => used.includes(t.name));
  for (const name of used) {
    if (kept.some(t => t.name === name)) continue;
    kept.push({ name, color: TAG_COLORS[kept.length % TAG_COLORS.length] });
  }
  return kept;
}

export function cycleTagColor(tags: Tag[], name: string): Tag[] {
  return tags.map(t => {
    if (t.name !== name) return t;
    // A colour saved before the eight is placed by the one it is nearest, so a click always moves it on.
    const was = nameOf(t.color), i = was ? TAG_COLORS.indexOf(COLOR_HEX[was]) : -1;
    return { ...t, color: TAG_COLORS[(i + 1) % TAG_COLORS.length] };
  });
}

// The Saved filter box: typed text matches label, path or any tag, case
// blind. Empty text keeps the whole list.
// Same rules as the notes filter, since one box filters both: every word must
// match the label, path or a tag, and a #word matches tags only.
export function filterSaved(list: Place[], text: string): Place[] {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return list;
  return list.filter(p => {
    const tags = (p.tags ?? []).map(t => t.toLowerCase());
    const hay = `${p.label} ${p.path} ${tags.join(' ')}`.toLowerCase();
    return words.every(w => w.startsWith('#') ? w.length > 1 && tags.some(t => t.includes(w.slice(1))) : hay.includes(w));
  });
}

export interface SavedGroup { tag: Tag | null; items: Place[] }

// Untagged places first, then one group per tag in registry order. A place
// with several tags renders under its first tag only.
export function groupByTag(list: Place[], tags: Tag[]): SavedGroup[] {
  const groups: SavedGroup[] = [{ tag: null, items: list.filter(p => !p.tags?.length) }];
  for (const tag of tags) {
    const items = list.filter(p => p.tags?.[0] === tag.name);
    if (items.length) groups.push({ tag, items });
  }
  return groups;
}

// One-time merge of the two old lists. Places came with user-typed labels,
// so theirs win; order is Places first, then bookmarks not already present.
export function mergeLegacy(bookmarks: Bookmark[], places: Place[]): Place[] {
  let out: Place[] = places.map(p => ({ ...p }));
  for (const b of bookmarks) out = upsertPlace(out, { path: b.path, label: b.label });
  return out;
}

/** The folder a person means by what they typed in Settings: a path, a file:// address, or ~ for home, with no slash at
 *  the end. The Mac reads the same three. ~ stays as typed while the home folder is not known. */
export function folderPath(said: string | undefined, home: string): string {
  let f = (said ?? '').trim();
  if (f.startsWith('file://')) { try { f = decodeURIComponent(new URL(f).pathname); } catch { return ''; } }
  if (home && (f === '~' || f.startsWith('~/'))) f = home.replace(/\/+$/, '') + f.slice(1);
  return f.replace(/\/+$/, '');
}

/** A file's place inside a folder, or null when it is not in it. */
export function relIn(folder: string, path: string): string | null {
  return folder && path.startsWith(folder + '/') && path.length > folder.length + 1 ? path.slice(folder.length + 1) : null;
}

/** Whether a path is a folder itself or sits inside it, at most `depth`
 *  levels down: what the folder lists is level 1, what its folders list is
 *  level 2. A name that only starts the same ("/a/bc" for "/a/b") is not inside. */
export function isWithin(path: string, folder: string, depth = 4): boolean {
  const base = folder.endsWith('/') ? folder : folder + '/';
  if (path === folder || path === base || path + '/' === base) return true;
  return path.startsWith(base) && path.slice(base.length).split('/').filter(Boolean).length <= depth;
}
