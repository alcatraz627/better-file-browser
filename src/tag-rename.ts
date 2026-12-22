// Renaming a tag on every note and save that carries it, with enough kept to
// put it back. Two tags made one can be pulled apart again: what each item
// carried before is known, and an item edited since is left alone.
import { notes, applyChange, readProps, frontmatterDrift, changedKeys, type NoteMeta } from './notes';
import { getSaved, saveSaved, getTags, setTagColour, renameTagColour } from './storage';

/** One note or save whose tags changed. */
export interface TagMove { kind: 'note' | 'save'; id: string; name: string; was: string[]; now: string[] }
export interface TagRename { from: string; to: string; root: string; moves: TagMove[]; colours: Record<string, string | null>; failed?: unknown }

/** A tag list with `old` replaced by `next`, without repeats. */
export function swapTag(tags: string[], old: string, next: string): string[] {
  const out: string[] = [];
  for (const t of tags.map(x => (x === old ? next : x))) if (!out.includes(t)) out.push(t);
  return out;
}
export const cleanTag = (raw: string): string => raw.replace(/,/g, ' ').replace(/\s+/g, ' ').trim();

const colourOf = (tag: string): string | null => getTags().find(t => t.name === tag)?.color ?? null;
const same = (a: string[], b: string[]): boolean => a.join('\n') === b.join('\n');

/** Write a note's tags when they still read as `from`; false when they do not, or the header would not survive it. */
async function writeTags(root: string, rel: string, from: (tags: string[]) => string[] | null): Promise<{ was: string[]; now: string[] } | null> {
  const cur = await notes.read(root, rel), was = readProps(rel, cur.text).tags, now = from(was);
  if (!now) return null;
  const text = applyChange(cur.text, { tags: now });
  if (frontmatterDrift(cur.text, text, changedKeys({ tags: now })).length) return null;
  await notes.write(root, rel, text, cur.mtime);
  return { was, now };
}

/** Rename a tag everywhere. A failure part of the way keeps what was done, so it can be shown and undone. */
export async function renameTag(root: string, from: string, typed: string): Promise<TagRename> {
  const to = cleanTag(typed), done: TagRename = { from, to, root, moves: [], colours: { [from]: colourOf(from), [to]: colourOf(to) } };
  if (!to || to === from) return done;
  try {
    const list: NoteMeta[] = root ? await notes.list(root) : [];
    for (const n of list.filter(x => x.tags?.includes(from))) {
      const wrote = await writeTags(root, n.rel, was => was.includes(from) ? swapTag(was, from, to) : null);
      if (wrote) done.moves.push({ kind: 'note', id: n.rel, name: n.title || n.rel, ...wrote });
    }
  } catch (e) { done.failed = e; return done; }
  const saved = getSaved();
  for (const p of saved) if (p.tags?.includes(from)) done.moves.push({ kind: 'save', id: p.path, name: p.label, was: p.tags, now: swapTag(p.tags, from, to) });
  if (saved.some(p => p.tags?.includes(from))) saveSaved(saved.map(p => (p.tags?.includes(from) ? { ...p, tags: swapTag(p.tags, from, to) } : p)));
  renameTagColour(from, to);
  if (root) await notes.savedSync(root, { tags: { [from]: null } }).catch(() => undefined);
  return done;
}

/** Put the tags back. Answers with the items left alone, because their tags changed since or they are gone. */
export async function undoRename({ from, to, root, moves, colours, failed }: TagRename): Promise<TagMove[]> {
  const kept: TagMove[] = [];
  for (const m of moves.filter(x => x.kind === 'note')) {
    if (!await writeTags(root, m.id, now => same(now, m.now) ? m.was : null).catch(() => null)) kept.push(m);
  }
  const mine = new Map(moves.filter(m => m.kind === 'save').map(m => [m.id, m])), saved = getSaved(), back = new Set<string>();
  for (const p of saved) { const m = mine.get(p.path); if (m && same(p.tags ?? [], m.now)) back.add(p.path); }
  if (back.size) saveSaved(saved.map(p => back.has(p.path) ? { ...p, tags: mine.get(p.path)!.was } : p));
  kept.push(...[...mine.values()].filter(m => !back.has(m.id)));
  if (!failed) {
    // The new name had no colour before, so it goes unless something still carries it.
    if (colours[from]) setTagColour(from, colours[from]);
    if (!colours[to] && !kept.length) {
      setTagColour(to, null);
      if (root) await notes.savedSync(root, { tags: { [to]: null } }).catch(() => undefined);
    }
  }
  return kept;
}
