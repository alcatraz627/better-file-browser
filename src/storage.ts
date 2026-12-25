import { SAVED_KEY, TAGS_KEY, TAG_COLOURS_KEY, SAVED_DIRTY_KEY, TAG_FORGOT_KEY, SAVED_MOVED_KEY, SAVED_KNOWN_KEY, SAVED_COLOURS_KEY, SAVED_CREATED_KEY, SAVED_OFF_KEY, SAVED_BACKUP_KEY, TAGS_BACKUP_KEY } from './saved-keys';
export { SAVED_KEY, TAGS_KEY } from './saved-keys';
import type { Bookmark, IconRule, Place, RecentDir, Settings, SortConfig, GroupMode, PreviewLayout, Tag } from './types';
import { isMarkdownExt } from './utils';
import { dedupePlaces, mergeLegacy, reconcileTags, samePlace, upsertPlace, removePlace, TAG_COLORS, folderPath } from './places';
import { kvGet, kvSet, kvRemove, kvKeys, onKvChange } from './kv';
import type { Toast } from './toast';
import { LOOK_OFF, SKY_IDS, GLOW_IDS, MOTIONS } from './sky';
import { RANDOM, ofTheDay } from './random-look';

export const BM_KEY        = 'bfb-bookmarks-v2';
export const RECENTS_KEY   = 'bfb-recents-v1';
export const COL_WIDTHS_KEY = 'bfb-col-widths-v1';
export const PLACES_KEY    = 'bfb-places-v1';
export const VIEW_KEY      = 'bfb-view';
export const THEME_KEY     = 'bfb-theme';
export const PALETTE_KEY   = 'bfb-palette';
export const PALETTES      = ['slate', 'pine', 'rose', 'copper', 'teal', 'violet', 'sand', 'ink', 'ocean', 'forest', 'ember', 'nord',
  'mocha', 'solar', 'grove', 'velvet', 'coral', 'neon', 'matcha', 'plum'];
export const SKY_KEY       = 'bfb-sky';
export const GLOW_KEY      = 'bfb-glow';
export const MOTION_KEY    = 'bfb-motion';
export const DENSITY_KEY   = 'bfb-density';
export const HIDDEN_KEY    = 'bfb-show-hidden';
export const ICON_RULES_KEY = 'bfb-icon-rules-v1';
export const SETTINGS_KEY  = 'bfb-settings-v1';
export const SORT_KEY      = 'bfb-sort-v1';
export const GROUP_KEY     = 'bfb-group-v1';
export const PREVIEW_LAYOUT_KEY = 'bfb-preview-layout-v1';

export const DEFAULT_ICON_RULES: IconRule[] = [
  { id: 'r1', name: 'Claude', pattern: '\\.claude$|^Claude', label: 'Cld', color: 'orange', enabled: true },
  { id: 'r2', name: 'Markdown', pattern: '\\.md$',             label: 'MD↓', color: 'blue', enabled: true },
  { id: 'r3', name: 'Finder files', pattern: '^\\.DS_Store$',      label: 'DS',  color: '', enabled: true },
];

export const DEFAULT_SETTINGS: Settings = {
  showSidebar: true,
  dateFormat:  'short',
  terminalApp: 'ghostty',
  terminalCmd: '',
  excludedFileExtensions: ['pdf', 'html', 'htm'],
};

export const TERMINAL_CMDS: Record<string, string> = {
  ghostty:  'open -a Ghostty "${p}"',
  terminal: 'open -a Terminal "${p}"',
  iterm:    'open -a iTerm "${p}"',
  wezterm:  'wezterm start --cwd "${p}"',
  kitty:    'kitty --directory "${p}"',
};

export function getIconRules(): IconRule[] {
  try {
    const r = JSON.parse(kvGet(ICON_RULES_KEY) ?? 'null');
    // A damaged entry is left out rather than failing every icon on the page.
    if (Array.isArray(r)) return r.filter((x: unknown) => !!x && typeof x === 'object' && typeof (x as IconRule).pattern === 'string');
    return DEFAULT_ICON_RULES.map(r => ({ ...r }));
  } catch { return DEFAULT_ICON_RULES.map(r => ({ ...r })); }
}
export function saveIconRules(r: IconRule[]): void {
  kvSet(ICON_RULES_KEY, JSON.stringify(r));
}

// Each page, and each Chrome tab, reads the settings once and saves its copy
// later. A save writes only the keys this copy changed since it was read (or
// last saved), over what is stored now, so it cannot undo a change another
// copy made meanwhile. A copy this module did not hand out is written whole.
const readAs = new WeakMap<Settings, Record<string, string>>();
const snapshot = (s: Settings) => Object.fromEntries(Object.entries(s).map(([k, v]) => [k, JSON.stringify(v)]));
function storedSettings(): Settings {
  try { return { ...DEFAULT_SETTINGS, ...JSON.parse(kvGet(SETTINGS_KEY) ?? '{}') }; }
  catch { return { ...DEFAULT_SETTINGS }; }
}
const copies = new Set<WeakRef<Settings>>();
export function getSettings(): Settings {
  const s = storedSettings();
  readAs.set(s, snapshot(s));
  copies.add(new WeakRef(s));
  return s;
}
/** Bring a settings copy up to date with what is stored, keeping the changes it has not saved yet. */
export function refreshSettings(s: Settings): void {
  const was = readAs.get(s);
  if (!was) return;
  const now = storedSettings() as unknown as Record<string, unknown>, mine = s as unknown as Record<string, unknown>;
  for (const k of new Set([...Object.keys(was), ...Object.keys(now), ...Object.keys(mine)])) {
    if (JSON.stringify(mine[k]) !== was[k]) continue;   // changed here, not saved yet
    if (now[k] === undefined) { delete mine[k]; delete was[k]; }
    else { mine[k] = now[k]; was[k] = JSON.stringify(now[k]); }
  }
}
// A list held in one copy must not write back over what another copy on the
// same page just saved, so every save brings the page's other copies up to date.
function refreshOthers(saved: Settings): void {
  for (const ref of copies) {
    const c = ref.deref();
    if (!c) copies.delete(ref);
    else if (c !== saved) refreshSettings(c);
  }
}
export function saveSettings(s: Settings): void {
  const was = readAs.get(s);
  let out: Settings = s;
  if (was) {
    out = storedSettings();
    const o = out as unknown as Record<string, unknown>, mine = s as unknown as Record<string, unknown>;
    for (const k of new Set([...Object.keys(was), ...Object.keys(s)])) {
      if (JSON.stringify(mine[k]) === was[k]) continue;
      if (mine[k] === undefined) delete o[k]; else o[k] = mine[k];
    }
    Object.assign(s, out);   // the copy now also holds what others saved
  }
  kvSet(SETTINGS_KEY, JSON.stringify(out));
  readAs.set(s, snapshot(s));
  refreshOthers(s);
  syncHtmlGuard(out);
}

// The Settings choice: every text file, everything but markdown, or none.
export function filePagesEnabled(ext: string, settings: Settings): boolean {
  const mode = settings.renderFilePages || 'all';
  const excluded = Array.isArray(settings.excludedFileExtensions) ? settings.excludedFileExtensions : ['pdf', 'html', 'htm'];
  return !(excluded.includes(ext.toLowerCase()) || mode === 'off' || (mode === 'not-md' && isMarkdownExt(ext)));
}

// An HTML file the explorer takes over must not run its own scripts first.
// loader.js decides that before Chrome parses the page, too early to read
// chrome.storage, so it reads this copy from localStorage instead. Chrome
// shares one localStorage across file:// pages; where it does not, the copy
// is missing and the page behaves as before.
export const HTML_GUARD_KEY = 'bfbHtmlTakeover';
// The same route carries the page's background colour, so the loader's cover
// matches the theme and palette in use.
export const PAGE_BG_KEY = 'bfbPageBg';
/** Kept per theme, with the theme choice, so a page following the system covers in the colour the system wants now.
 *  `shapes` are the shell's cards (sidebar, main pane) as insets from the window's edges, which the
 *  loader paints into the cover so the frame between two pages still shows the app's outline. */
export interface CoverShape { x: number; y: number; r: number; b: number; c: string }
export function keepPageBg(color: string, theme: string, mode: string, shapes: CoverShape[] = []): void {
  const t = theme === 'light' ? 'light' : 'dark';
  try {
    localStorage.setItem(`${PAGE_BG_KEY}-${t}`, color);
    localStorage.setItem(`${PAGE_BG_KEY}-mode`, mode);
    localStorage.setItem(`${PAGE_BG_KEY}-shapes-${t}`, JSON.stringify(shapes));
  } catch { /* storage blocked: the loader keeps its default */ }
}

// The Notes list as last drawn, read synchronously before the notes host
// answers so the next page shows it at once. It is drawn escaped and replaced
// by the host's answer, so a stale or tampered copy only shows for a moment.
const NOTES_KEPT = 'bfbNotesKept';
export function keptNotesList<T>(root: string): T[] | null {
  try {
    const k = JSON.parse(localStorage.getItem(NOTES_KEPT) || 'null');
    if (k?.root !== root || !Array.isArray(k.notes)) return null;
    // Any HTML file opened from disk can write this store, so a row is only
    // drawn when it has the shape the list reads.
    const ok = (n: unknown) => !!n && typeof n === 'object' && typeof (n as { rel?: unknown }).rel === 'string'
      && ((n as { tags?: unknown }).tags === undefined || (Array.isArray((n as { tags: unknown[] }).tags) && (n as { tags: unknown[] }).tags.every(t => typeof t === 'string')));
    return k.notes.filter(ok);
  }
  catch { return null; }
}
export function keepNotesList<T>(root: string, notes: T[]): void {
  try { localStorage.setItem(NOTES_KEPT, JSON.stringify({ root, notes })); } catch { /* full or blocked: the next page waits for the host */ }
}
export function syncHtmlGuard(s: Settings): void {
  try { localStorage.setItem(HTML_GUARD_KEY, ['html', 'htm'].filter(x => filePagesEnabled(x, s)).join(' ')); }
  catch { /* storage blocked: the guard stays off */ }
}

function readList<T>(key: string): T[] {
  try { const v = JSON.parse(kvGet(key) ?? '[]'); return Array.isArray(v) ? v : []; }
  catch { return []; }
}

// Saved folders. The first read after the merge builds the list from the two
// old keys, which stay in place untouched so nothing is lost if this rolls back.
export function getSaved(): Place[] {
  if (kvGet(SAVED_KEY) !== null) return dedupePlaces(readList<Place>(SAVED_KEY));
  const merged = mergeLegacy(readList<Bookmark>(BM_KEY), readList<Place>(PLACES_KEY));
  kvSet(SAVED_KEY, JSON.stringify(merged));
  return merged;
}
/// Whether a file or folder is in Saved.
export const isSaved = (path: string): boolean => getSaved().some(p => samePlace(p.path, path));
/// Saves a file or folder, or takes it out of Saved when it is there; true when it is now saved.
export function toggleSaved(path: string, label: string): boolean {
  const list = getSaved();
  const was = list.some(p => samePlace(p.path, path));
  saveSaved(was ? removePlace(list, path) : upsertPlace(list, { path, label }));
  return !was;
}
/// Takes a place out of Saved and offers Undo, which brings back its name and tags. Every way of removing one comes here.
/// Undo puts back that one row, beside the neighbour it had, in the list as it is by then.
export function removeSavedWithUndo(path: string, toast: Toast, refresh: () => void): void {
  const before = getSaved();
  const i = before.findIndex(p => samePlace(p.path, path));
  if (i < 0) return;
  saveSaved(removePlace(before, path));
  refresh();
  const putBack = () => {
    const now = getSaved();
    const find = (p?: Place) => (p ? now.findIndex(q => samePlace(q.path, p.path)) : -1);
    if (find(before[i]) < 0) {
      const prev = find(before[i - 1]), next = find(before[i + 1]);
      now.splice(prev >= 0 ? prev + 1 : next >= 0 ? next : Math.min(i, now.length), 0, before[i]);
      saveSaved(now);
    }
    refresh();
  };
  toast('Removed from Saved', 6000, { label: 'Undo', run: putBack });
}
/// Saves a place, or takes it out with Undo when it is already there; true when it is now saved.
export function toggleSavedWithUndo(path: string, label: string, toast: Toast, refresh: () => void): boolean {
  if (isSaved(path)) { removeSavedWithUndo(path, toast, refresh); return false; }
  toggleSaved(path, label);
  refresh();
  toast('Saved');
  return true;
}
// Saved lives in the notes folder (one file per save) with this store as its cache. A change here
// marks the cache unsent and tells saved-sync.ts, which writes the folder; a pull from the folder
// replaces the cache through setSavedFromFolder, which marks nothing.
let savedChanged: (() => void) | null = null;
export function onSavedChanged(fn: () => void): void { savedChanged = fn; }
export function saveSaved(list: Place[]): void {
  list = dedupePlaces(list);
  kvSet(SAVED_KEY, JSON.stringify(list));
  kvSet(TAGS_KEY, JSON.stringify(reconcileTags(list, readList<Tag>(TAGS_KEY))));
  kvSet(SAVED_DIRTY_KEY, '1');
  savedChanged?.();
}
// Colours the person chose for tags that no save carries (the tags of notes), which the registry above
// forgets with the saves. They win over the registry for any tag they name.
function readExtra(): Record<string, string> {
  try { const v = JSON.parse(kvGet(TAG_COLOURS_KEY) ?? '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  catch { return {}; }
}
export function getTags(): Tag[] {
  const reg = reconcileTags(getSaved(), readList<Tag>(TAGS_KEY));
  const x = readExtra();
  const out = reg.map(t => x[t.name] ? { ...t, color: x[t.name] } : t);
  for (const [name, color] of Object.entries(x)) if (!reg.some(t => t.name === name)) out.push({ name, color });
  return out;
}
export function saveTags(tags: Tag[]): void {
  const x = readExtra();
  let moved = false;
  for (const t of tags) if (x[t.name] !== undefined && x[t.name] !== t.color) { x[t.name] = t.color; moved = true; }
  if (moved) kvSet(TAG_COLOURS_KEY, JSON.stringify(x));
  kvSet(TAGS_KEY, JSON.stringify(tags));
  kvSet(SAVED_DIRTY_KEY, '1');
  savedChanged?.();
}
// Tags whose colour was put back to the default here and that the folder still has to hear about.
export const forgottenColours = (): string[] => readList<string>(TAG_FORGOT_KEY).filter(t => typeof t === 'string');
/** The folder has dropped these colours; forget that it had to. */
export function coloursForgotten(names: string[]): void {
  const left = forgottenColours().filter(n => !names.includes(n));
  if (left.length) kvSet(TAG_FORGOT_KEY, JSON.stringify(left)); else kvRemove(TAG_FORGOT_KEY);
}
/** Set the colour of a tag, wherever it is carried: a save, a note, or both. Null puts back the default: the
 *  colour its turn in the list gives a tag on a save, and none for a tag only notes carry. */
export function setTagColour(name: string, color: string | null): void {
  const x = readExtra();
  if (color) x[name] = color; else delete x[name];
  kvSet(TAG_COLOURS_KEY, JSON.stringify(x));
  const reg = readList<Tag>(TAGS_KEY), at = reg.findIndex(t => t.name === name);
  if (at >= 0) kvSet(TAGS_KEY, JSON.stringify(reg.map((t, i) => i === at ? { ...t, color: color ?? TAG_COLORS[at % TAG_COLORS.length] } : t)));
  const forgot = forgottenColours().filter(n => n !== name);
  if (!color && at < 0) forgot.push(name);
  if (forgot.length) kvSet(TAG_FORGOT_KEY, JSON.stringify(forgot)); else kvRemove(TAG_FORGOT_KEY);
  kvSet(SAVED_DIRTY_KEY, '1');
  savedChanged?.();
}
/** Move a tag's colour to its new name when the tag is renamed. */
export function renameTagColour(old: string, next: string): void {
  const had = getTags().find(t => t.name === old);
  const x = readExtra();
  const colour = x[old] ?? had?.color;
  delete x[old];
  if (colour && !x[next]) x[next] = colour;
  kvSet(TAG_COLOURS_KEY, JSON.stringify(x));
  kvSet(SAVED_DIRTY_KEY, '1');
  savedChanged?.();
}
/** Replace the cache with what the notes folder holds. Marks nothing unsent. `gone` names the colours another
 *  device has put back to the default. */
export function setSavedFromFolder(list: Place[], colours?: Record<string, string>, gone: string[] = []): void {
  list = dedupePlaces(list);
  kvSet(SAVED_KEY, JSON.stringify(list));
  const reg = reconcileTags(list, readList<Tag>(TAGS_KEY)).map(t => colours?.[t.name] ? { ...t, color: colours[t.name] } : t);
  kvSet(TAGS_KEY, JSON.stringify(reg));
  // A colour the folder holds for a tag no save carries is a note tag's colour; keep it for the tags page and the note rows.
  if (colours) {
    const x = readExtra(), onSaves = new Set(reg.map(t => t.name));
    let moved = false;
    for (const [name, c] of Object.entries(colours)) if ((!onSaves.has(name) || x[name] !== undefined) && x[name] !== c) { x[name] = c; moved = true; }
    for (const name of gone) if (x[name] !== undefined) { delete x[name]; moved = true; }
    if (moved) kvSet(TAG_COLOURS_KEY, JSON.stringify(x));
  }
}
/** Remember positions and dates the folder assigned, without marking the cache unsent. */
export function setSavedQuiet(list: Place[]): void { kvSet(SAVED_KEY, JSON.stringify(list)); }
export const savedUnsent = (): boolean => kvGet(SAVED_DIRTY_KEY) === '1';
export const markSavedSent = (): void => kvRemove(SAVED_DIRTY_KEY);

export function getRecents(): RecentDir[] {
  // A damaged entry is dropped rather than taking the whole page down with it.
  try {
    const list = JSON.parse(kvGet(RECENTS_KEY) ?? '[]');
    return Array.isArray(list) ? list.filter(r => typeof r?.path === 'string') : [];
  } catch { return []; }
}
// Two pages that load together each add their visit to the list they loaded, and
// the later write would drop the earlier visit. For a few seconds after its own
// visit, a page that hears a list without it puts it back in date order.
const VISIT_GUARD_MS = 5000;
let myVisit: RecentDir | null = null;
let visitGuard = false;
export function pushRecent(path: string): void {
  myVisit = { path, ts: Date.now() };
  const list = getRecents().filter(r => r.path !== path);
  list.unshift(myVisit);
  kvSet(RECENTS_KEY, JSON.stringify(list.slice(0, 40)));
  if (visitGuard) return;
  visitGuard = true;
  onKvChange(k => {
    const mine = myVisit;
    if (k !== RECENTS_KEY || !mine || Date.now() - mine.ts > VISIT_GUARD_MS) return;
    const now = getRecents();
    if (now.some(r => r.path === mine.path)) return;
    kvSet(RECENTS_KEY, JSON.stringify([...now, mine].sort((a, b) => b.ts - a.ts).slice(0, 40)));
  });
}
/** Drop one place from the recent list, as if it had never been opened. */
export function forgetRecent(path: string): void {
  kvSet(RECENTS_KEY, JSON.stringify(getRecents().filter(r => r.path !== path)));
}

// Your home folder, read from any page under /Users/<name> and remembered,
// so Places can offer Home, Desktop and the rest from a page outside it too.
const HOME_KEY = 'bfb-home-v1';
export function homeDir(path: string): string {
  const seen = path.match(/^\/Users\/[^/]+/)?.[0];
  if (seen && seen !== '/Users/Shared') {
    if (kvGet(HOME_KEY) !== seen) kvSet(HOME_KEY, seen);
    return seen;
  }
  return kvGet(HOME_KEY) ?? '';
}
/** The Notes folder as a plain path, or '' when none is chosen. */
export const notesFolder = (s: Pick<Settings, 'notesRoot'> = getSettings()): string => folderPath(s.notesRoot, homeDir(''));
/** The feedback doc named in Settings, inside the notes folder; '' when no notes folder is chosen. */
export function feedbackDocPath(s: Settings = getSettings()): string {
  const folder = notesFolder(s);
  return folder ? `${folder}/${(s.feedbackFile ?? '').trim().replace(/^\/+/, '') || 'feedback.md'}` : '';
}
// Saved tag groups the person folded, by tag name.
const FOLDED_KEY = 'bfb-saved-folded-v1';
export function getFoldedGroups(): Set<string> {
  try { return new Set(JSON.parse(kvGet(FOLDED_KEY) ?? '[]')); } catch { return new Set(); }
}
export function saveFoldedGroups(s: Set<string>): void { kvSet(FOLDED_KEY, JSON.stringify([...s])); }

/** Remember a home folder reported by the native host; returns whether it was taken. */
export function setHomeDir(home: string): boolean {
  if (!/^\/Users\/[^/]+$/.test(home) || home === '/Users/Shared') return false;
  kvSet(HOME_KEY, home);
  return true;
}

export function getColWidths(): Record<string, number> {
  try { return JSON.parse(kvGet(COL_WIDTHS_KEY) ?? '{}'); }
  catch { return {}; }
}
export function saveColWidths(w: Record<string, number>): void {
  kvSet(COL_WIDTHS_KEY, JSON.stringify(w));
}

const SORT_COLS: SortConfig['col'][] = ['name', 'size', 'date', 'type', 'ext'];
const GROUP_MODES: GroupMode[] = ['none', 'folders-first', 'files-first', 'ext', 'type'];

// Sort and group are global, like view: the same order in every folder.
export function getSortConfig(): SortConfig {
  try {
    const s = JSON.parse(kvGet(SORT_KEY) ?? 'null');
    if (s && SORT_COLS.includes(s.col) && (s.dir === 'asc' || s.dir === 'desc')) return { col: s.col, dir: s.dir };
  } catch { /* fall through */ }
  return { col: null, dir: 'asc' };
}
export function saveSortConfig(s: SortConfig): void {
  kvSet(SORT_KEY, JSON.stringify(s));
}
export function getGroupMode(): GroupMode {
  const g = kvGet(GROUP_KEY) as GroupMode | null;
  return g && GROUP_MODES.includes(g) ? g : 'none';
}
export function saveGroupMode(g: GroupMode): void {
  kvSet(GROUP_KEY, g);
}

const px = (v: unknown): number | undefined =>
  typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.round(v) : undefined;

export function getPreviewLayout(): PreviewLayout {
  try {
    const l = JSON.parse(kvGet(PREVIEW_LAYOUT_KEY) ?? 'null');
    if (l && (l.mode === 'modal' || l.mode === 'side'))
      return { mode: l.mode, modalW: px(l.modalW), modalH: px(l.modalH), sideW: px(l.sideW) };
  } catch { /* fall through */ }
  return { mode: 'modal' };
}
export function savePreviewLayout(l: PreviewLayout): void {
  kvSet(PREVIEW_LAYOUT_KEY, JSON.stringify(l));
}

export function getView():       string  { return viewPref.get(); }
// The look that is on: what was picked, or today's when that is Random. Random never lands on a part being off.
const picked = (pref: Pref<string>, list: readonly string[], stride: number) => { const v = pref.get(); return v === RANDOM ? ofTheDay(list, stride) : v; };
export const getPalette = (): string => picked(palettePref, PALETTES, 7);
export const getSky = (): string => picked(skyPref, SKY_IDS.filter(s => s !== LOOK_OFF.sky), 3);
export const getGlow = (): string => picked(glowPref, GLOW_IDS.filter(g => g !== LOOK_OFF.glow), 5);
export const getMotion = (): string => picked(motionPref, MOTIONS.map(m => m[0]).filter(m => m !== LOOK_OFF.motion), 2);
/// How much a folder shows, from 1 (few big items, names only) to 5 (small items, every detail).
export const DENSITY_NAMES = ['Overview', 'Large', 'Standard', 'Detailed', 'Full detail'];
export function getDensity():    number  { return densityPref.get(); }
export function getShowHidden(): boolean { return hiddenPref.get(); }

/** The size a floating panel was last left at ('md', 'lg' or 'xl'). */
export function getPanelSize(key: string): string {
  try { return kvGet(`bfb-panel-size:${key}`) || ''; } catch { return ''; }
}
export function savePanelSize(key: string, size: string): void {
  try { kvSet(`bfb-panel-size:${key}`, size); } catch { /* fine */ }
}

/** Where a dialog opens: as a window over the page, or in the sidebar. */
export function getDialogPlace(id: string): 'window' | 'side' {
  try { return kvGet(`bfb-dialog-place:${id}`) === 'side' ? 'side' : 'window'; } catch { return 'window'; }
}
export function saveDialogPlace(id: string, place: 'window' | 'side'): void {
  try { kvSet(`bfb-dialog-place:${id}`, place); } catch { /* fine */ }
}

// ── Remembered choices ──────────────────────────────────────────────────────
// Every other module reaches stored values through a Pref declared here, so
// the key, its default and how it is written sit in one place. A profile Pref
// lives in the shared store (every tab, every folder); a tab Pref lives in
// this tab's session only and is gone when the tab closes.

/** One remembered value: read it, change it, hear when another tab changes it. */
export interface Pref<T> { get(): T; set(v: T): void; onChange(fn: () => void): void }
type Where = 'profile' | 'tab';

function sessionGet(id: string): string | null { try { return sessionStorage.getItem(id); } catch { return null; } }
function sessionSet(id: string, v: string): void { try { sessionStorage.setItem(id, v); } catch { /* storage full or disabled */ } }

function makePref<T>(id: string, read: (raw: string | null) => T, write: (v: T) => string, where: Where = 'profile'): Pref<T> {
  const tab = where === 'tab';
  return {
    get: () => read(tab ? sessionGet(id) : kvGet(id)),
    set: v => { const s = write(v); if (tab) sessionSet(id, s); else kvSet(id, s); },
    onChange: fn => { if (!tab) onKvChange(k => { if (k === id) fn(); }); },
  };
}

/** A remembered word or line, `init` until something is saved. */
export const textPref = (id: string, init = '', where?: Where): Pref<string> =>
  makePref(id, r => r ?? init, v => v, where);

/** A remembered word from a fixed list; anything else reads as `init`. */
export const choicePref = <T extends string>(id: string, choices: readonly T[], init: T): Pref<T> =>
  makePref(id, r => (choices as readonly string[]).includes(r ?? '') ? r as T : init, v => v);

/** A remembered on or off, stored as `on` and `off` (kept as each key always wrote them). */
export const flagPref = (id: string, init: boolean, on = '1', off = '0'): Pref<boolean> =>
  makePref(id, r => r === on ? true : r === off ? false : init, v => v ? on : off);

/** A remembered list, map or record. `valid` turns away a damaged value, which then reads as `init`. */
export function jsonPref<T>(id: string, init: T, valid: (v: unknown) => boolean = () => true, where?: Where): Pref<T> {
  // A fresh copy each time, so a caller that changes what it read cannot change the default.
  const fresh = (): T => JSON.parse(JSON.stringify(init));
  return makePref(id, r => {
    if (r === null) return fresh();
    try { const v = JSON.parse(r); return valid(v) ? v as T : fresh(); } catch { return fresh(); }
  }, v => JSON.stringify(v), where);
}

/** A remembered whole number; one that is missing or fails `ok` reads as `init`. */
export const numberPref = (id: string, init: number, ok: (n: number) => boolean = Number.isFinite): Pref<number> =>
  makePref(id, r => { const n = parseInt(r ?? ''); return ok(n) ? n : init; }, v => String(v));

/** Links to the pictures of comments being written in this tab (comment-pictures.ts). */
export const commentPicturesPref = jsonPref<string[]>('bfb-cm-pictures', [], Array.isArray, 'tab');
/** Where the floating bar was left on a phone, for folders and for files (phone-fan.ts). */
export const fanPref = jsonPref<Record<string, { side: 'left' | 'right'; up: number; open: boolean }>>('bfb-fan-v1', {}, v => !!v && typeof v === 'object');
export const viewPref = textPref(VIEW_KEY, 'details');
export const palettePref = choicePref(PALETTE_KEY, [RANDOM, ...PALETTES], 'slate');
/** Where the window's three glows sit, and which colours they take. */
export const skyPref = choicePref(SKY_KEY, [RANDOM, ...SKY_IDS], 'aurora');
export const glowPref = choicePref(GLOW_KEY, [RANDOM, ...GLOW_IDS], 'palette');
/** How the glows move. */
export const motionPref = choicePref(MOTION_KEY, [RANDOM, ...MOTIONS.map(m => m[0])], 'drift');
/** What each part of the gradient goes back to when it is switched on again. */
export const lastLook = { sky: textPref('bfb-sky-last', 'aurora'), glow: textPref('bfb-glow-last', 'northern'), motion: textPref('bfb-motion-last', 'drift') };
export const densityPref = numberPref(DENSITY_KEY, 3, n => n >= 1 && n <= 5);

/** Row spacing and the toolbar's Detail slider are one scale now. A Compact
 *  choice from before becomes Detailed (4), unless Detail was already denser. */
export function takeCompactMode(s: Settings): boolean {
  if (!('compactMode' in s)) return false;
  if (s.compactMode) densityPref.set(Math.max(4, densityPref.get()));
  delete s.compactMode;
  return true;
}
export const hiddenPref = flagPref(HIDDEN_KEY, false, 'true', 'false');
/** Whether a sorted listing keeps folders above files, with no group headers. */
export const dirsFirstPref = flagPref('bfb-dirs-first-v1', false);

/** A remembered set of names, such as which groups are folded. */
export const setPref = (id: string): Pref<Set<string>> =>
  makePref(id, r => {
    try { const v = JSON.parse(r || '[]'); return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []); }
    catch { return new Set(); }
  }, v => JSON.stringify([...v]));

// Keys that hold where the person happens to be, not what they chose: scroll places, the last
// lens, a dialog's open tab, decision-page drafts. They stay out of an export, an import and a reset.
const PASSING_STATE = ['bfb-dialog-tab:', 'bfb-dp-', 'bfb-lead:', 'bfb-scroll:', 'bfb-page-scroll-v1', 'bfb-goto-last-v1', 'bfb-lens-v1',
  'bfb-comments-filter-v1', 'bfb-ask-quote-v1', 'bfb-feedback-draft-v1', 'bfb-reset-undo-v1', 'bfb-doc-icons-v1', SAVED_DIRTY_KEY, SAVED_BACKUP_KEY, TAGS_BACKUP_KEY];
export const isPassingState = (k: string): boolean => PASSING_STATE.some(p => k === p || ((p.endsWith(':') || p.endsWith('-')) && k.startsWith(p)));

// What a person built up (Saved places, tags, history) rather than chose in Settings: exported and
// imported, but a reset leaves it alone.
const BUILT_UP = [SAVED_KEY, PLACES_KEY, BM_KEY, TAGS_KEY, RECENTS_KEY, ICON_RULES_KEY, 'bfb-saved-folded-v1', 'bfb-notes-folded-v1', 'bfb-ask-history-v1', 'bfb-ask-deleted-v1', 'bfb-home-v1',
  // Where Saved lives and what it last sent are not preferences: clearing them would repeat the move into the notes folder.
  SAVED_MOVED_KEY, SAVED_KNOWN_KEY, SAVED_COLOURS_KEY, SAVED_OFF_KEY, TAG_COLOURS_KEY, TAG_FORGOT_KEY, SAVED_CREATED_KEY, 'bfb-trash-hidden-v1', 'bfb-waiting-seen-v1',
  // Folders kept with their own view: chosen one folder at a time, like Saved.
  'bfb-folder-views-v1'];
// Settings a person wrote out or that name folders on this Mac: commands, exclusions, the notes and edit folders. A reset keeps them.
// The folders among them; an import from another browser leaves these alone too, once they are chosen here.
const FOLDERS_HERE = ['notesRoot', 'feedbackFile', 'editableFolders'] as const;
const KEEP_IN_SETTINGS = [...FOLDERS_HERE, 'openWithCmds', 'openWith', 'fileMenu', 'terminalApp', 'terminalCmd', 'excludedFileExtensions'] as const;

/** Every stored setting, for Settings' export. Values that are JSON come out parsed. */
export function exportAll(): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const k of kvKeys().sort()) { if (isPassingState(k)) continue; const raw = kvGet(k)!; try { out[k] = JSON.parse(raw); } catch { out[k] = raw; } }
  return out;
}

const asText = (val: unknown): string => typeof val === 'string' ? val : JSON.stringify(val);
const sameJson = (a: string, b: string): boolean => {
  try { return JSON.stringify(JSON.parse(a)) === JSON.stringify(JSON.parse(b)); } catch { return false; }
};

/** An export's settings with this browser's own folders put back over the file's. A folder not chosen here yet is taken from the file. */
function withFoldersHere(val: unknown): unknown {
  let here: Record<string, unknown> = {}, file = val as Record<string, unknown>;
  try { here = JSON.parse(kvGet(SETTINGS_KEY) ?? '{}'); if (typeof val === 'string') file = JSON.parse(val); } catch { return val; }
  if (!file || typeof file !== 'object' || !here) return val;
  const out = { ...file };
  for (const f of FOLDERS_HERE) { const own = here[f]; if (Array.isArray(own) ? own.length : own) out[f] = own; }
  return out;
}

/** What importing an export would do: keys it would change, keys it would add, how many already match, how many it skips. */
export interface ImportPlan { changed: string[]; added: string[]; same: number; skipped: number; writes: Record<string, string> }
export function planImport(data: Record<string, unknown>): ImportPlan {
  const plan: ImportPlan = { changed: [], added: [], same: 0, skipped: 0, writes: {} };
  for (const [k, val] of Object.entries(data)) {
    if (!k.startsWith('bfb-') || isPassingState(k)) { plan.skipped++; continue; }
    const text = asText(k === SETTINGS_KEY ? withFoldersHere(val) : val), now = kvGet(k);
    if (now === null) plan.added.push(k);
    else if (now === text || sameJson(now, text)) { plan.same++; continue; }
    else plan.changed.push(k);
    plan.writes[k] = text;
  }
  return plan;
}

// The last import or reset, kept for a short while so its Undo survives the reload that follows it.
const UNDO_KEY = 'bfb-reset-undo-v1';
export interface UndoRecord { at: number; label: string; count: number; before: Record<string, string | null> }

/** Write (string) or remove (null) several keys at once, keeping what they held so the change can be taken back. */
function applyWrites(label: string, writes: Record<string, string | null>): number {
  const before: Record<string, string | null> = {};
  for (const k of Object.keys(writes)) before[k] = kvGet(k);
  const count = Object.keys(writes).length;
  kvSet(UNDO_KEY, JSON.stringify({ at: Date.now(), label, count, before } satisfies UndoRecord));
  putKeys(writes);
  return count;
}

/** Every batch of keys goes in here: an import, a reset, and the undo of either. One that changes Saved behind
 *  saveSaved's back makes this browser's list the one to send to the folder. */
function putKeys(writes: Record<string, string | null>): void {
  for (const [k, text] of Object.entries(writes)) { if (text === null) kvRemove(k); else kvSet(k, text); }
  if (SAVED_KEY in writes || TAGS_KEY in writes) { kvSet(SAVED_DIRTY_KEY, '1'); savedChanged?.(); }
}

/** Apply an import plan. Returns how many keys were written. */
export function importPlan(plan: ImportPlan): number { return applyWrites('Imported', plan.writes); }

/** Put every preference back to its default. Saved places, history, icon rules, commands and folders stay. Returns how many keys changed. */
export function resetPreferences(): number {
  const writes: Record<string, string | null> = {};
  for (const k of kvKeys()) {
    if (isPassingState(k) || BUILT_UP.includes(k)) continue;
    if (k === SETTINGS_KEY) {
      const kept: Record<string, unknown> = {};
      try { const cur = JSON.parse(kvGet(k) ?? '{}') as Record<string, unknown>; for (const f of KEEP_IN_SETTINGS) if (cur[f] !== undefined) kept[f] = cur[f]; } catch { /* an unreadable block resets whole */ }
      writes[k] = Object.keys(kept).length ? JSON.stringify(kept) : null;
    } else writes[k] = null;
  }
  return applyWrites('Settings reset', writes);
}

/** The last import or reset if it is recent. It is forgotten once taken, so its Undo shows once. */
export function takeUndo(maxAgeMs = 120_000): UndoRecord | null {
  const raw = kvGet(UNDO_KEY);
  if (raw === null) return null;
  kvRemove(UNDO_KEY);
  try { const r = JSON.parse(raw) as UndoRecord; return Date.now() - r.at <= maxAgeMs ? r : null; } catch { return null; }
}

/** Put back what an import or reset changed. */
export function undoWrites(r: UndoRecord): void { putKeys(r.before); }
