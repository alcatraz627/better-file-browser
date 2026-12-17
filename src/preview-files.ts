// The files around the one being previewed: a list down the side of the
// floating preview, and Previous and Next with the place in it. The folder
// itself is behind the scrim then, so this is how you see, find and reach its
// other files: it searches by name through the subfolders, sorts, keeps to one
// kind of file, and opens folders in place.
import type { Entry, IconRule } from './types';
import { UI_ICON, FILTER_ICON, SORT_ICON } from './control-icons';
import { crawl } from './deep-search';
import { CLEAR, emptyHtml } from './empty-state';
import { fetchFileText } from './file-fetch';
import { DISCLOSE, getIcon } from './icons';
import { openLayer } from './layer';
import { parseListing } from './parse';
import { resizable } from './resize';
import { applySort } from './sort-filter';
import { choicePref, flagPref, numberPref } from './storage';
import { esc, fmtSize, getExt, kindName, whenText } from './utils';

export interface Around { files: Entry[]; at: number }
interface Source {
  /** The folder's address, ending in a slash. */
  root: string;
  /** What the folder shows, folders and files, in the order on screen. */
  entries(): Entry[];
  shows(e: Entry): boolean;
  /** The files with a preview, in the order on screen, and where this one sits (-1: not among them). */
  around(e: Entry): Around;
  show(e: Entry): void;
}

let source: Source | null = null;
export function setPreviewFiles(s: Source): void { source = s; }

const SORTS = [
  { id: 'folder', label: 'As in the folder' },
  { id: 'name', label: 'Name', col: 'name', dir: 'asc' },
  { id: 'newest', label: 'Newest', col: 'date', dir: 'desc' },
  { id: 'oldest', label: 'Oldest', col: 'date', dir: 'asc' },
  { id: 'largest', label: 'Largest', col: 'size', dir: 'desc' },
  { id: 'smallest', label: 'Smallest', col: 'size', dir: 'asc' },
  { id: 'type', label: 'Type', col: 'type', dir: 'asc' },
] as const;
type SortId = typeof SORTS[number]['id'];
const MIN_W = 170;
const open = flagPref('bfb-preview-files-v1', true);
const sortPref = choicePref<SortId>('bfb-preview-sort-v1', SORTS.map(s => s.id), 'folder');
const widthPref = numberPref('bfb-preview-files-w-v1', 0, n => n === 0 || n >= MIN_W);
// A folder can hold thousands of files; the list draws this many on each side.
const REACH = 150;

export type Kids = Entry[] | 'loading' | 'failed';
export interface ListRow { kind: 'dir' | 'file' | 'loading' | 'failed' | 'none'; e?: Entry; depth: number }
export interface ListState { q: string; type: string; sort: SortId; opened: ReadonlySet<string>; kids: ReadonlyMap<string, Kids>; deep: Entry[] | null }

const wordsIn = (q: string) => q.toLowerCase().split(/\s+/).filter(Boolean);
const leaf = (e: Entry) => e.name.split('/').pop()!;
// The folder's own rows carry `/a/b.md` and those read from below `file:///a/b.md`; a file is known by the long form.
const long = new WeakMap<Entry, string>();
const addr = (e: Entry): string => { let a = long.get(e); if (!a) long.set(e, a = new URL(e.href, 'file:///').href); return a; };
const pathIn = (e: Entry, root: string) => { const a = addr(e), p = a.startsWith(root) ? a.slice(root.length) : a; try { return decodeURIComponent(p); } catch { return p; } };

/** The rows to draw: the folder with its opened subfolders, or every match under it, flat, while there are words to find. */
export function listRows(entries: Entry[], s: ListState, shows: (e: Entry) => boolean, root: string): ListRow[] {
  const by = SORTS.find(x => x.id === s.sort)!;
  // Sorted by the file's own name: one found below the folder carries its path in front.
  const order = (list: Entry[]) => {
    if (!('col' in by)) return list;
    const own = new Map(list.map(e => [e.href, e]));
    return applySort(list.map(e => ({ ...e, name: leaf(e) })), { col: by.col, dir: by.dir }, true).map(x => own.get(x.href)!);
  };
  const fits = (e: Entry) => shows(e) && (!s.type || getExt(e) === s.type);
  const words = wordsIn(s.q);
  if (words.length) {
    const seen = new Set<string>(), hits: Entry[] = [];
    for (const e of [...entries, ...(s.deep ?? [])]) {
      if (e.isDir || seen.has(addr(e)) || !fits(e)) continue;
      seen.add(addr(e));
      const path = pathIn(e, root).toLowerCase();
      if (words.every(w => path.includes(w))) hits.push(e);
    }
    return order(hits).map(e => ({ kind: 'file', e, depth: 0 }));
  }
  const rows: ListRow[] = [];
  const add = (list: Entry[], depth: number) => {
    for (const e of order(list.filter(x => !x.isParent && (x.isDir || fits(x))))) {
      rows.push({ kind: e.isDir ? 'dir' : 'file', e, depth });
      if (!e.isDir || !s.opened.has(e.href)) continue;
      const kids = s.kids.get(e.href) ?? 'loading';
      if (kids === 'loading' || kids === 'failed') rows.push({ kind: kids, depth: depth + 1 });
      else if (!kids.some(k => k.isDir || fits(k))) rows.push({ kind: 'none', depth: depth + 1 });
      else add(kids, depth + 1);
    }
  };
  add(entries, 0);
  return rows;
}

export const STEP_HTML = `
  <span id="fe-ql-step" role="group" aria-label="Files in this folder" hidden>
    <button id="fe-ql-prev" class="btn" data-icon title="Previous file (↑)" aria-label="Previous file">${UI_ICON.prev}</button>
    <span id="fe-ql-at"></span>
    <button id="fe-ql-next" class="btn" data-icon title="Next file (↓)" aria-label="Next file">${UI_ICON.next}</button>
  </span>`;
export const LIST_BTN = `<button id="fe-ql-list" class="btn" data-icon title="Files in this folder (l)" aria-label="Files in this folder" hidden>${UI_ICON.list}</button>`;
export const FILES_NAV = `<nav id="fe-ql-files" aria-label="Files in this folder" hidden>
    <form class="fe-qf-top">
      <input type="search" id="fe-qf-q" class="tb" data-lead="search" placeholder="Find" spellcheck="false" autocomplete="off" title="Find by name, subfolders too (/)" aria-label="Find a file">
      <button type="button" id="fe-qf-sort" class="btn" data-icon title="Sort" aria-label="Sort" aria-haspopup="menu">${SORT_ICON}</button>
      <button type="button" id="fe-qf-type" class="btn" data-icon title="Kind of file" aria-label="Kind of file" aria-haspopup="menu">${FILTER_ICON}</button>
    </form>
    <div id="fe-qf-rows"></div>
    <div class="fe-qf-rz"></div>
  </nav>`;

const el = (id: string) => document.getElementById(id)!;
const box = () => el('fe-qf-q') as HTMLInputElement;
const state = { q: '', type: '', opened: new Set<string>(), kids: new Map<string, Kids>(), deep: null as Entry[] | null };
let current: { e: Entry; rules: IconRule[] | null; plain: boolean } | null = null;
let files: Entry[] = [], drawn = '', win = { from: 0, to: 0 }, crawling = false;

const listDir = async (url: string) => parseListing(await fetchFileText(url), url).filter(e => !e.isParent && !e.isHidden);
const inFolder = (e: Entry) => !!source && addr(e).startsWith(source.root);

/** Show the file before or after this one in the list. False when the list is not about this file, so the folder's own selection moves. */
export function stepPreview(e: Entry, dir: 1 | -1): boolean {
  if (!source || !current) return false;
  const a = current.plain ? source.around(e) : { files, at: files.findIndex(f => addr(f) === addr(e)) };
  if (!a.files.length || (a.at < 0 && (current.plain || !inFolder(e)))) return false;
  const to = a.at >= 0 ? a.files[a.at + dir] : a.files[dir > 0 ? 0 : a.files.length - 1];
  if (to) source.show(to);
  return true;
}

export function toggleFileList(): void {
  open.set(!open.get());
  paintOpen();
}
function paintOpen(): void {
  const on = open.get(), btn = el('fe-ql-list');
  btn.classList.toggle('on', on);
  btn.setAttribute('aria-pressed', String(on));
  el('fe-ql-files').hidden = btn.hidden || !on;
}

const marked = (name: string, words: string[]) => {
  const at = words.map(w => [name.toLowerCase().indexOf(w), w.length]).filter(([i]) => i >= 0).sort((a, b) => a[0] - b[0])[0];
  return at ? `${esc(name.slice(0, at[0]))}<mark>${esc(name.slice(at[0], at[0] + at[1]))}</mark>${esc(name.slice(at[0] + at[1]))}` : esc(name);
};
const fact = (e: Entry, sort: SortId) =>
  sort === 'newest' || sort === 'oldest' ? (Number.isFinite(e.dateMs) ? whenText(e.dateMs) : '') : sort === 'largest' || sort === 'smallest' ? (e.rawBytes >= 0 ? fmtSize(e.rawBytes) : '') : '';

/** Redraw for the file now shown, or put it all away with null (a note being edited, a file from elsewhere). `plain`: docked, where the folder is in view and keeps its own order. */
export function paintPreviewFiles(e: Entry | null, rules: IconRule[] | null, plain = false): void {
  current = e ? { e, rules, plain } : null;
  if (!e) { state.q = state.type = ''; box().value = ''; }
  paint();
}

function paint(): void {
  const here = current && source && inFolder(current.e) ? current : null;
  const sort = sortPref.get(), words = wordsIn(state.q);
  const rows = here ? listRows(source!.entries(), { ...state, sort }, source!.shows, source!.root) : [];
  files = rows.filter(r => r.kind === 'file').map(r => r.e!);
  const places = here?.plain ? source!.around(here.e) : { files, at: here ? files.findIndex(f => addr(f) === addr(here.e)) : -1 };
  const some = !!here && (rows.length > 1 || !!words.length || !!state.type);
  el('fe-ql-step').hidden = el('fe-ql-list').hidden = !some;
  const list = el('fe-qf-rows');
  el('fe-qf-sort').classList.toggle('on', sort !== 'folder');
  el('fe-qf-sort').title = `Sort: ${SORTS.find(s => s.id === sort)!.label.toLowerCase()}`;
  el('fe-qf-type').classList.toggle('on', !!state.type);
  el('fe-qf-type').title = state.type ? `Only ${kindName(state.type)}` : 'Kind of file';
  if (!some) { list.replaceChildren(); drawn = ''; paintOpen(); return; }
  el('fe-ql-at').textContent = places.at >= 0 ? `${places.at + 1} of ${places.files.length}` : `${places.files.length}`;
  (el('fe-ql-prev') as HTMLButtonElement).disabled = places.at === 0 || !places.files.length;
  (el('fe-ql-next') as HTMLButtonElement).disabled = places.at === places.files.length - 1 || !places.files.length;

  // Only the rows near the open file are drawn; the buttons at the ends draw more.
  const lead = rows.findIndex(r => r.kind === 'file' && addr(r.e!) === addr(here!.e)), near = Math.max(0, lead);
  if (near < win.from || near >= win.to || win.to - win.from < Math.min(rows.length, REACH)) win = { from: Math.max(0, near - REACH), to: near + REACH };
  const more = (n: number, way: string) => n > 0 ? `<button type="button" class="row fe-ql-more" data-more="${way}" tabindex="-1">${n} more</button>` : '';
  const row = (r: ListRow) => {
    const at = `style="--depth:${r.depth}"`;
    if (r.kind === 'loading') return emptyHtml('loading', 'Loading…', { inline: true, indent: r.depth });
    if (r.kind === 'failed') return emptyHtml('failed', 'Could not be read', { inline: true, indent: r.depth });
    if (r.kind === 'none') return emptyHtml('empty', 'Nothing to preview', { inline: true, indent: r.depth });
    const e = r.e!, name = leaf(e);
    // Arrows walk the list from anywhere in the preview, so its rows stay out of the Tab order.
    if (r.kind === 'dir') return `<button type="button" class="row fe-qf-dir" tabindex="-1" data-dir="${esc(e.href)}" aria-expanded="${state.opened.has(e.href)}" ${at} title="${esc(name)}">${DISCLOSE}${getIcon(e, here!.rules)}<span>${esc(name)}</span></button>`;
    const under = words.length ? pathIn(e, source!.root).split('/').slice(0, -1).join('/') : '';
    const facts = [e.rawBytes >= 0 ? fmtSize(e.rawBytes) : '', Number.isFinite(e.dateMs) ? whenText(e.dateMs) : ''].filter(Boolean).join(' · ');
    const f = fact(e, sort);
    return `<a href="${esc(e.href)}" class="row" tabindex="-1" data-file ${at} title="${esc(name)}${facts ? ` · ${esc(facts)}` : ''}">${getIcon(e, here!.rules)}<span>${marked(name, words)}</span>${under ? `<i>${esc(under)}</i>` : ''}${f ? `<em>${esc(f)}</em>` : ''}</a>`;
  };
  const html = (more(win.from, 'up') + rows.slice(win.from, win.to).map(row).join('') + more(rows.length - win.to, 'down')
    || emptyHtml('filtered', crawling ? 'Looking in subfolders…' : 'No file matches', { inline: true, actions: crawling ? [] : [CLEAR] }))
    + (crawling && rows.length ? emptyHtml('loading', 'Looking in subfolders…', { inline: true }) : '');
  if (html !== drawn) { const top = list.scrollTop; list.innerHTML = drawn = html; list.scrollTop = top; }
  list.querySelectorAll<HTMLAnchorElement>('[data-file]').forEach(r => {
    const on = r.href === addr(here!.e);
    r.classList.toggle('active', on);
    if (on) r.setAttribute('aria-current', 'true'); else r.removeAttribute('aria-current');
  });
  paintOpen();
  if (!el('fe-ql-files').hidden) list.querySelector('.active')?.scrollIntoView({ block: 'nearest' });
}

function toggleDir(href: string): void {
  if (state.opened.delete(href)) { paint(); return; }
  state.opened.add(href);
  if (!Array.isArray(state.kids.get(href))) {
    state.kids.set(href, 'loading');
    void listDir(new URL(href, location.href).href).then(k => state.kids.set(href, k), () => state.kids.set(href, 'failed')).then(paint);
  }
  paint();
}

// The first search reads the folders below, once; its names then serve every later one.
function readBelow(): void {
  if (state.deep || crawling || !source!.entries().some(e => e.isDir && !e.isParent)) return;
  crawling = true;
  void crawl(source!.root, listDir, { maxDepth: 6, maxEntries: 4000 }).then(r => { state.deep = r.entries.map(e => ({ ...e, name: leaf(e) })); }, () => { state.deep = []; }).then(() => { crawling = false; paint(); });
}

function menu(anchor: HTMLElement, label: string, rows: { id: string; label: string; n?: number; on: boolean }[], pick: (id: string) => void): void {
  const m = document.createElement('div');
  m.className = 'fe-ctx';
  m.innerHTML = rows.map(r => `<div class="row fe-ctx-item${r.on ? ' on' : ''}" role="menuitemradio" aria-checked="${r.on}" data-id="${esc(r.id)}">${r.on ? UI_ICON.check : '<span class="fe-qf-nocheck"></span>'}<span>${esc(r.label)}</span>${r.n ? `<span class="fe-ctx-key">${r.n}</span>` : ''}</div>`).join('');
  const layer = openLayer(m, { kind: 'popover', anchor, align: 'end', role: 'menu', group: 'menu', label });
  m.addEventListener('click', ev => {
    const id = (ev.target as Element).closest<HTMLElement>('[data-id]')?.dataset.id;
    if (id === undefined) return;
    layer.close('pick');
    pick(id);
  });
}

/** Put the keyboard in the list's Find box, showing the list if it was away. */
export function findInPreviewFiles(): void {
  if (!open.get()) toggleFileList();
  box().focus(); box().select();
}
export const canFindInPreviewFiles = (): boolean => !el('fe-ql-list').hidden && el('fe-ql-list').checkVisibility();
export const findingInPreviewFiles = (): boolean => document.activeElement?.id === 'fe-qf-q';
const search = (q: string) => { box().value = state.q = q; if (q.trim()) readBelow(); paint(); };
/** Keys while the Find box has the keyboard: arrows move through the matches, Esc clears it, then lets go. */
export function keyInPreviewFind(key?: string): void {
  if (key !== 'Esc') { if (current) stepPreview(current.e, key === '↓' ? 1 : -1); return; }
  if (state.q) search(''); else el('fe-ql-body').focus();
}

export function initPreviewFiles(now: () => Entry | null): void {
  el('fe-ql-list').addEventListener('click', toggleFileList);
  const step = (dir: 1 | -1) => { const e = now(); if (e) stepPreview(e, dir); };
  el('fe-ql-prev').addEventListener('click', () => step(-1));
  el('fe-ql-next').addEventListener('click', () => step(1));
  box().addEventListener('input', () => search(box().value));
  // Enter shows the first match and hands the keyboard to it.
  el('fe-ql-files').querySelector('form')!.addEventListener('submit', ev => {
    ev.preventDefault();
    if (files.length && !files.some(f => now() && addr(f) === addr(now()!))) source?.show(files[0]);
    el('fe-ql-body').focus();
  });
  el('fe-qf-sort').addEventListener('click', () => menu(el('fe-qf-sort'), 'Sort', SORTS.map(s => ({ id: s.id, label: s.label, on: s.id === sortPref.get() })), id => { sortPref.set(id as SortId); paint(); }));
  el('fe-qf-type').addEventListener('click', () => {
    const n = new Map<string, number>(), seen = new Set<string>();
    for (const e of [...source!.entries(), ...[...state.kids.values()].flatMap(k => Array.isArray(k) ? k : []), ...(state.deep ?? [])]) {
      if (e.isDir || e.isParent || seen.has(addr(e)) || !source!.shows(e)) continue;
      seen.add(addr(e));
      n.set(getExt(e), (n.get(getExt(e)) ?? 0) + 1);
    }
    menu(el('fe-qf-type'), 'Kind of file', [{ id: '', label: 'Every kind', on: !state.type },
      ...[...n].sort((a, b) => b[1] - a[1]).map(([x, c]) => ({ id: x, label: x ? kindName(x) : 'No extension', n: c, on: state.type === x }))], id => { state.type = id; paint(); });
  });
  // Each file is a link, so a middle click keeps it as a tab, and a ⌘ click and the browser's own menu open a Chrome tab.
  el('fe-qf-rows').addEventListener('click', ev => {
    const t = ev.target as Element, dir = t.closest<HTMLElement>('[data-dir]'), end = t.closest<HTMLElement>('[data-more]');
    if (dir) { toggleDir(dir.dataset.dir!); return; }
    if (end) { if (end.dataset.more === 'up') win.from = Math.max(0, win.from - 2 * REACH); else win.to += 2 * REACH; paint(); return; }
    if (t.closest('[data-a="clear"]')) { state.type = ''; search(''); box().focus(); return; }
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    const href = t.closest<HTMLElement>('[data-file]')?.getAttribute('href');
    const f = href && files.find(x => x.href === href);
    if (f) { ev.preventDefault(); source?.show(f); }
  });
  const nav = el('fe-ql-files');
  const size = (w: number) => { if (w) nav.style.setProperty('--files-w', `${Math.round(Math.max(MIN_W, w))}px`); else nav.style.removeProperty('--files-w'); };
  size(widthPref.get());
  resizable(nav.querySelector<HTMLElement>('.fe-qf-rz')!, {
    axis: 'x', label: 'Resize the list',
    size: () => ({ w: nav.getBoundingClientRect().width, h: 0 }),
    apply: w => size(Math.min(w, nav.parentElement!.clientWidth * .5)),
    commit: () => widthPref.set(nav.style.getPropertyValue('--files-w') ? Math.round(nav.getBoundingClientRect().width) : 0),
    reset: () => size(0),
  });
}
