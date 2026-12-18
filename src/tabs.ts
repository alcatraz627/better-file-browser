// The working set of one Chrome tab: a strip of folders and files. Pure
// list operations here; strip.ts keeps the record in sessionStorage with a
// recovery copy in chrome.storage.local.
export type TabKind = 'folder' | 'file';
/** `from` is the path of the page whose link opened it; `spot` is where in the file that link pointed, until the tab is first visited. */
export interface Tab { id: string; path: string; kind: TabKind; label: string; pinned: boolean; from?: string; spot?: string }
export interface TabState { list: Tab[]; active: string | null }

export const EMPTY: TabState = { list: [], active: null };

export function labelFor(path: string): string {
  return path.split('/').filter(Boolean).pop() || '/';
}

// Folder paths carry a trailing slash, as location.pathname does for a listing.
export function kindOf(path: string): TabKind {
  return path.endsWith('/') ? 'folder' : 'file';
}

const newId = () => Math.random().toString(36).slice(2, 10);
const pinnedCount = (s: TabState) => s.list.filter(t => t.pinned).length;

// Open a tab for a path. A tab for the same path already open becomes
// active instead of being duplicated. New tabs land after the active one,
// never inside the pinned block. A background open leaves the active tab.
export function openTab(s: TabState, path: string, background = false): TabState {
  const found = s.list.find(t => t.path === path);
  if (found) return background ? s : { ...s, active: found.id };
  const tab: Tab = { id: newId(), path, kind: kindOf(path), label: labelFor(path), pinned: false };
  const i = s.list.findIndex(t => t.id === s.active);
  const list = [...s.list];
  list.splice(Math.max(i < 0 ? list.length : i + 1, pinnedCount(s)), 0, tab);
  return { list, active: background ? s.active : tab.id };
}

// The tabs above this one, nearest first: the page its link was on, the page that one came from, and so on.
function above(s: TabState, path: string): Tab[] {
  const out: Tab[] = [];
  let at = s.list.find(t => t.path === path);
  while (at?.from) {
    const up = s.list.find(t => t.path === at!.from);
    if (!up || up.path === path || out.includes(up)) break;
    out.push(up);
    at = up;
  }
  return out;
}
/// The tab a place was opened from, while it is still open.
export const parentOf = (s: TabState, path: string): Tab | null => above(s, path)[0] ?? null;

/// Open the place a link on `from` names, in the background. It lands after
/// the tabs already opened from that page. One already open stays where it is
/// and now goes back to this page, unless this page came from it.
export function openFrom(s: TabState, from: string, path: string, spot = ''): TabState {
  if (from === path) return s;
  if (s.list.some(t => t.path === path)) {
    const over = above(s, from).some(t => t.path === path);
    return { ...s, list: s.list.map(t => t.path !== path ? t : { ...t, spot, from: over ? t.from : from }) };
  }
  const last = s.list.reduce((at, t, i) => t.path === from || above(s, t.path).some(u => u.path === from) ? i : at, -1);
  const list = [...s.list];
  list.splice(Math.max(last < 0 ? list.length : last + 1, pinnedCount(s)), 0, { id: newId(), path, kind: kindOf(path), label: labelFor(path), pinned: false, from, spot });
  return { ...s, list };
}

// A tab whose parent closed goes back to the one above that instead.
function adopt(s: TabState, list: Tab[]): Tab[] {
  return list.map(t => !t.from || list.some(x => x.path === t.from) ? t : { ...t, from: above(s, t.path).find(u => list.some(x => x.path === u.path))?.path });
}

/// The tabs after a file was renamed on disk: its tab follows it, and keeps a
/// label the person gave it.
export function retargetTabs(s: TabState, from: string, to: string): TabState {
  if (!s.list.some(t => t.path === from)) return s;
  return { ...s, list: s.list.map(t => t.from === from ? { ...t, from: to } : t.path !== from ? t : { ...t, path: to, label: t.label === labelFor(from) ? labelFor(to) : t.label }) };
}

export function closeTab(s: TabState, id: string): TabState {
  const i = s.list.findIndex(t => t.id === id);
  if (i < 0) return s;
  const list = s.list.filter(t => t.id !== id);
  let active = s.active;
  if (active === id) active = parentOf(s, s.list[i].path)?.id ?? list[Math.min(i, list.length - 1)]?.id ?? null;
  return { list: adopt(s, list), active };
}

// Every tab right of the one named goes, pinned ones aside.
export function closeToRight(s: TabState, id: string): TabState {
  const at = s.list.findIndex(t => t.id === id);
  if (at < 0) return s;
  const list = adopt(s, s.list.filter((t, i) => i <= at || t.pinned));
  return { list, active: list.some(t => t.id === s.active) ? s.active : id };
}

// Pinned tabs survive; so does the one named.
export function closeOthers(s: TabState, id: string): TabState {
  if (!s.list.some(t => t.id === id)) return s;
  const list = adopt(s, s.list.filter(t => t.pinned || t.id === id));
  return { list, active: list.some(t => t.id === s.active) ? s.active : id };
}

export function activate(s: TabState, id: string): TabState {
  return s.list.some(t => t.id === id) ? { ...s, active: id } : s;
}

// Pinning moves the tab to the end of the pinned block; unpinning drops it
// at the front of the rest.
export function togglePin(s: TabState, id: string): TabState {
  const t = s.list.find(x => x.id === id);
  if (!t) return s;
  const rest = s.list.filter(x => x.id !== id);
  const at = rest.filter(x => x.pinned).length;
  rest.splice(at, 0, { ...t, pinned: !t.pinned });
  return { ...s, list: rest };
}

// Step to the neighbouring tab, wrapping at the ends.
export function step(s: TabState, dir: 1 | -1): Tab | null {
  if (!s.list.length) return null;
  const i = s.list.findIndex(t => t.id === s.active);
  const j = i < 0 ? (dir > 0 ? 0 : s.list.length - 1) : (i + dir + s.list.length) % s.list.length;
  return s.list[j];
}

// Drag reorder within the pinned block or within the rest, never across.
export function moveTab(s: TabState, id: string, toId: string): TabState {
  const from = s.list.findIndex(t => t.id === id), to = s.list.findIndex(t => t.id === toId);
  if (from < 0 || to < 0 || from === to || s.list[from].pinned !== s.list[to].pinned) return s;
  const list = [...s.list];
  const [t] = list.splice(from, 1);
  list.splice(to, 0, t);
  return { ...s, list };
}

/// The places a tab can be dragged to: the block it is in, pinned or not, as first and last index.
export function dragRange(s: TabState, id: string): [number, number] {
  const i = s.list.findIndex(t => t.id === id);
  if (i < 0) return [0, -1];
  const pins = pinnedCount(s);
  return s.list[i].pinned ? [0, pins - 1] : [pins, s.list.length - 1];
}

/// Which place from `lo` to `hi` a dragged tab centred at `at` is nearest, given where every tab's centre sits at rest.
export function dropIndex(centers: number[], lo: number, hi: number, at: number): number {
  let best = lo;
  for (let i = lo; i <= hi; i++) if (Math.abs(centers[i] - at) < Math.abs(centers[best] - at)) best = i;
  return best;
}

export function isTabState(v: unknown): v is TabState {
  const s = v as TabState;
  return !!s && Array.isArray(s.list) && s.list.every(t => t && typeof t.id === 'string' && typeof t.path === 'string')
    && (s.active === null || typeof s.active === 'string');
}

// Fill in what an older record lacks so every tab has a kind and a pin flag.
export function normalize(s: TabState): TabState {
  return { active: s.active, list: s.list.map(t => ({ ...t, kind: t.kind ?? kindOf(t.path), label: t.label ?? labelFor(t.path), pinned: !!t.pinned })) };
}

// A copy of a strip kept in chrome.storage.local so a closed Chrome tab can
// be brought back. closed is set on pagehide and cleared on the next load.
export interface RecoveryEntry { state: TabState; at: number; closed: boolean }

export const RECOVERY_MAX_AGE = 24 * 60 * 60 * 1000;

export function isStale(e: RecoveryEntry, now: number, maxAge = RECOVERY_MAX_AGE): boolean {
  return now - e.at > maxAge || !e.state.list.length;
}

// Put a tab back where it was, clamped to the list and outside the pinned
// block; the reopen-closed stack uses this.
/** Put closed tabs back at their old places, and make `active` the active tab again if it came back. */
export function restoreClosed(s: TabState, gone: { t: Tab; index: number }[], active: string | null): TabState {
  let back = s;
  for (const x of [...gone].sort((a, b) => a.index - b.index)) back = insertTab(back, x.t, x.index);
  return back.list.some(t => t.id === active) ? { ...back, active } : back;
}

/** The open strip with a closed one's tabs added. Open tabs keep their place, id and pin; a tab already open is not
 *  added again. `added` names the new ones, which is what an undo closes. */
export function joinStrips(open: TabState, old: TabState): { state: TabState; added: string[] } {
  const extra = old.list.filter((t, i) => !open.list.some(o => o.path === t.path) && old.list.findIndex(o => o.path === t.path) === i)
    .map(t => (open.list.some(o => o.id === t.id) ? { ...t, id: newId() } : t));
  const both = [...open.list, ...extra];
  return { state: { list: [...both.filter(t => t.pinned), ...both.filter(t => !t.pinned)], active: open.active ?? old.active }, added: extra.map(t => t.id) };
}

export function insertTab(s: TabState, tab: Tab, index: number): TabState {
  if (s.list.some(t => t.path === tab.path)) return s;
  const list = [...s.list];
  const at = Math.min(Math.max(index, pinnedCount(s)), list.length);
  list.splice(at, 0, { ...tab, pinned: false });
  return { ...s, list };
}

// Split a label for middle truncation: the tail (the name's end, with its
// extension) always shows, the head shrinks with an ellipsis. Short labels
// are left whole. strip.ts renders head and tail as two flex spans.
// A cut-off tab name keeps its start, which is how people recognise a name,
// and a file keeps its extension: "photos-fr…" and "a-long-na….md", never the
// middle fragments a fixed-length tail leaves ("ph…om-trip").
// `keep` is how many characters of the name before the extension also stay
// whole: tabs that start alike need their differing end to show.
export function splitLabel(label: string, keep = 0): { head: string; tail: string } {
  if (label.length <= 12) return { head: label, tail: '' };
  const ext = label.match(/\.[A-Za-z0-9]{1,6}$/)?.[0] ?? '';
  const base = label.length - ext.length;
  const cut = Math.max(0, base - keep);
  // Names that differ far from their end show a short stretch from where they
  // differ, then an ellipsis and the extension, so the tail stays narrow.
  if (keep > KEEP_WHOLE) return { head: label.slice(0, cut), tail: label.slice(cut, cut + Math.max(3, 13 - ext.length)) + '…' + ext };
  return { head: label.slice(0, cut), tail: label.slice(cut) };
}

/// How much of each label's end must stay visible so no two cut-off tabs read
/// the same: names that start alike ("report-001.csv", "report-002.csv") are
/// told apart by where they first differ. Names that differ early need none.
const HEAD_SEEN = 6;
const KEEP_WHOLE = 8;
export function distinctKeeps(labels: string[]): number[] {
  const bases = labels.map(l => l.replace(/\.[A-Za-z0-9]{1,6}$/, ''));
  return labels.map((l, i) => {
    if (l.length <= 12) return 0;
    let shared = 0;
    bases.forEach((b, j) => {
      if (j === i || labels[j].length <= 12) return;
      let k = 0;
      while (k < b.length && k < bases[i].length && b[k] === bases[i][k]) k++;
      shared = Math.max(shared, k);
    });
    if (shared < HEAD_SEEN) return 0;
    return bases[i].length - Math.max(0, shared - 1);
  });
}

// Labels as shown: two tabs with the same file name carry their folder too.
export function displayLabels(list: Tab[]): string[] {
  const count = new Map<string, number>();
  for (const t of list) count.set(t.label, (count.get(t.label) ?? 0) + 1);
  return list.map(t => {
    if ((count.get(t.label) ?? 0) < 2) return t.label;
    const parts = t.path.split('/').filter(Boolean);
    return parts.length >= 2 ? parts[parts.length - 2] + '/' + t.label : t.label;
  });
}
