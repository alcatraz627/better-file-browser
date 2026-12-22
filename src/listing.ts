// The folder listing: what is shown (sort, group, filter, text search,
// deep search), how (view, detail level, hidden files, column widths) and which rows
// are selected. Pointer and key handling live in listing-input.ts and drive
// this module through the selection functions it returns.
import { folderView, keepFolderView, dropFolderView, KEEP_ON, KEEP_OFF } from './folder-views';
import { resizable } from './resize';
import type { App } from './app';
import type { Entry, SortConfig, FilterConfig, GroupMode } from './types';
import type { FindQuery, ContentHit } from './find';
import { el, els } from './el';
import { fileHref, esc, fmtSize, fullPath, copyToClipboard } from './utils';
import { keyCap } from './key-overrides';
import { holdScroll } from './scroll-hold';
import {
  viewPref, densityPref, hiddenPref, textPref, getColWidths, saveColWidths, getSaved, getTags, saveSaved,
  getSortConfig, saveSortConfig, getGroupMode, saveGroupMode, dirsFirstPref, getView, flagPref,
} from './storage';
import { upsertPlace } from './places';
import { listingShown } from './main-surface';
import { selectionRange } from './selection';
import { applyFilter, applySort, buildGroups, rowSetKey } from './sort-filter';
import { crawl } from './deep-search';
import { parseListing } from './parse';
import { loadOpenCounts } from './doc-comments';
import { isTextCandidate, searchContents, findToHash, findFromHash, folderHash, lookFromHash, describeFind, textPatternError } from './find';
import { filterNames } from './name-filter';
import { SearchFileReader, SearchSession } from './search-session';
import { initTree, nestMatches, ROW_CAP } from './tree';
import { flow } from './motion';
import { renderRow, renderTile, renderHitSnippet, type RenderContext } from './render';
import { getIcon, DISCLOSE } from './icons';
import { openPreview, canPreview, previewEntry, lookedAt, watchPreview } from './preview';
import { stepPreview, type Around } from './preview-files';
import { upgradeControls, type ValuedEl, type DropdownEl, type Opt } from './controls';
import { emptyHtml, CLEAR } from './empty-state';
import { errorText } from './errors';
import { go, markPlace } from './nav';

/** Whether a filter typed in the Tree view looks in every folder below and opens the ones that hold a match. */
export const treeReachPref = flagPref('bfb-tree-reach-v1', true);

export interface ListingState {
  all: Entry[];
  visible: Entry[];      // rendered order; data-idx indexes into it
  baseStatus: string;    // the count line shown when nothing is selected
  sort: SortConfig; group: GroupMode; filter: FilterConfig;
  deepOn: boolean; deepEntries: Entry[] | null; deepFolders: number; deepTruncated: boolean; deepCap: string; deepScanning: boolean; deepSeq: number;
  contentHits: Map<string, ContentHit> | null; contentText: string; findSeq: number; pendingFindText: string | null;
  selSet: Set<number>;   // every selected visible index
  selIdx: number;        // the lead: last touched, drives scroll and the status line
  anchor: number;        // the fixed end of a shift range
}

export interface Selection {
  entryShown(en: Entry): boolean;
  selectable(i: number): boolean;
  setSel(i: number): void;
  toggleSel(i: number): void;
  rangeSel(i: number): void;
  selectAll(): void;
  moveSel(step: number): void;
  copySelection(): void;
  copyPaths(list: Entry[]): void;
  tryPreview(en: Entry): void;
  previewStep(step: number): void;
  /** The folder's files that have a preview, in the order on screen, and where this one sits among them. */
  around(en: Entry): Around;
}

/** Opening and shutting folders in the Tree view, for its toolbar buttons, keys and right-click menu. */
export interface TreeFolds {
  toggle(en: Entry): void;
  isOpen(en: Entry): boolean;
  /** Below one folder, or everywhere. */
  openAll(under?: Entry): void;
  closeAll(under?: Entry): void;
  openLevels(n: number, under?: Entry): void;
  reach(): boolean;
  setReach(on: boolean): void;
}

/** The listing as the rest of the page works it. Its toolbar shows what these do; each change by the person is stored
 *  too, with the folder when it keeps its own view and as the default otherwise. */
export interface Listing {
  ls: ListingState; sel: Selection; tree: TreeFolds;
  /** Draw the rows again from what is set now. */
  applyAll(): void;
  applyFindFromHash(): void;
  setView(view: string): void;
  /** The order shown now. */
  order(): { sort: SortConfig; group: GroupMode };
  setOrder(sort: SortConfig, group: GroupMode): void;
  /** Sort by a column, or turn its direction round when it is the one sorted by. */
  sortBy(col: SortConfig['col']): void;
  setDirsFirst(on: boolean): void;
  setHidden(on: boolean): void;
  /** How much each item shows, from 1 (few, large) to 5 (small, every fact). */
  density(): number;
  setDensity(n: number): void;
  /** Whether this folder keeps its own view, sort and grouping. */
  keptHere(): boolean;
  /** Show what is stored for this folder, after it was kept or dropped. */
  syncKept(): void;
}

export function initListing(app: App, all: Entry[], init: { view: string; density: number; hidden: boolean }): Listing {
  const { fe, toast, rawPath } = app;
  // A folder kept with its own view starts from it, and its changes stay with it.
  const here = app.fileMode || location.hash === '#home' ? null : folderView(app.folderPath);
  let keptHere = !!here;
  const saveView = (v: string) => { if (keptHere) keepFolderView(app.folderPath, { view: v }); else viewPref.set(v); };
  const ls: ListingState = {
    all, visible: all, baseStatus: '',
    sort: here?.sort ?? getSortConfig(), group: here?.group ?? getGroupMode(), filter: { q: '', regex: false, type: 'all' },
    deepOn: false, deepEntries: null, deepFolders: 0, deepTruncated: false, deepCap: '', deepScanning: false, deepSeq: 0,
    contentHits: null, contentText: '', findSeq: 0, pendingFindText: null,
    selSet: new Set(), selIdx: -1, anchor: -1,
  };
  let openComments = new Map<string, number>();
  const ctx = (): RenderContext => {
    const colour = new Map(getTags().map(t => [t.name, t.color]));
    const byPath = new Map(getSaved().filter(p => p.tags?.length).map(p => [p.path.replace(/\/+$/, ''), p.tags!]));
    return {
      rawPath, iconRules: app.iconRules, settings: app.settings,
      tagsOf: path => (byPath.get(path.replace(/\/+$/, '')) ?? []).map(name => ({ name, color: colour.get(name) ?? '#8b949e' })),
      openComments: name => openComments.get(name) ?? 0,
    };
  };
  const nonPar = all.filter(e => !e.isParent);
  const dirs   = nonPar.filter(e => e.isDir).length;
  const files  = nonPar.filter(e => !e.isDir).length;
  const hidden = nonPar.filter(e => e.isHidden).length;
  const treeRootUrl = new URL('./', location.href).href;
  let findSession: SearchSession | null = null;
  let deepReader: SearchFileReader | null = null;
  let nameMatches: Set<string> | null = null;
  let nameFilterAbort: AbortController | null = null;
  let nameFilterReady: Promise<void> = Promise.resolve();
  let nameFilterFailure = '';
  // The folder count matches the rows on screen: hidden items count only while
  // shown, and otherwise are named so an all-hidden folder does not look empty.
  const countText = () => {
    const showHidden = fe.classList.contains('show-hidden');
    const d = showHidden ? dirs : nonPar.filter(e => e.isDir && !e.isHidden).length;
    const f = showHidden ? files : nonPar.filter(e => !e.isDir && !e.isHidden).length;
    const parts = [d && `${d} folder${d !== 1 ? 's' : ''}`, f && `${f} file${f !== 1 ? 's' : ''}`].filter(Boolean);
    return `${parts.length ? parts.join(', ') : 'Empty'}${!showHidden && hidden ? `${parts.length ? ' · ' : ': '}${hidden} hidden` : ''}`;
  };
  ls.baseStatus = countText();

  const tree = initTree({
    rootUrl: treeRootUrl, top: nonPar, hiddenShown: () => fe.classList.contains('show-hidden'),
    redraw: () => { if (fe.dataset.view === 'tree') redrawTree(); },
    read: () => { if (ls.filter.regex && ls.filter.q) refreshNameMatches(); },
  });
  const filtering = () => !!ls.filter.q || ls.filter.type !== 'all' || !!ls.contentHits;
  // While a search of the folders below is on, the tree shows its matches under the folders that lead to them. Those
  // stand open whatever was folded; a click turns one round for as long as the search lasts.
  let found: Map<string, Entry[]> | null = null;
  const turned = new Set<string>();
  const foldOpen = (en: Entry) => found?.has(en.name) ? !turned.has(en.href) : found ? turned.has(en.href) : tree.isOpen(en);
  // The same rows with a folder opened or shut: the selected row stays selected, and nothing scrolls.
  function redrawTree(): void {
    const lead = ls.visible[ls.selIdx]?.href, top = el('fe-scroll').scrollTop;
    applyAll();
    el('fe-scroll').scrollTop = top;
    const i = lead ? ls.visible.findIndex(e => e.href === lead) : -1;
    if (i < 0) return;
    ls.selSet = new Set([i]); ls.selIdx = ls.anchor = i;
    paintSel();
  }

  function renderTree(entries: Entry[], parent: Entry[]): void {
    const rows: string[] = [];
    const add = (en: Entry, depth: number) => {
      const idx = ls.visible.length;
      ls.visible.push(en);
      const name = en.isParent ? 'Parent Directory' : en.name.split('/').pop()!;
      const expanded = foldOpen(en);
      const hit = ls.contentHits?.get(en.href);
      rows.push(`<div class="row fe-tree-row${en.isHidden ? ' dotfile' : ''}${en.isDir ? ' dir' : ''}" data-idx="${idx}" style="--depth:${depth}">
        ${en.isDir && !en.isParent ? `<button class="fe-tree-toggle" aria-label="${expanded ? 'Collapse' : 'Expand'} ${esc(name)}" aria-expanded="${expanded}">${DISCLOSE}</button>` : '<span class="fe-tree-spacer"></span>'}
        <a href="${esc(en.href)}" class="fe-tree-link" title="${esc(name)}${en.isDir && !en.isParent ? ' · double-click opens it' : ''}">${getIcon(en, app.iconRules)}<span class="fe-nm">${esc(name)}</span></a>${hit ? `<span class="badge fe-find-badge">${hit.count}</span>${renderHitSnippet(hit)}` : ''}
      </div>`);
      if (!en.isDir || !expanded) return;
      const inFound = found?.get(en.name);
      const children = inFound ?? tree.inside(en);
      if (children === 'loading') { rows.push(emptyHtml('loading', 'Loading…', { inline: true, indent: depth + 1 })); return; }
      if (children === 'failed') { rows.push(emptyHtml('failed', 'This folder could not be read', { inline: true, hint: 'Collapse and expand it to try again', indent: depth + 1 })); return; }
      if (!children.length) rows.push(emptyHtml('empty', 'Empty folder', { inline: true, indent: depth + 1 }));
      for (const child of applySort(inFound || found ? children : applyFilter(children, ls.filter, nameMatches ?? undefined), ls.sort, dirsFirstPref.get())) {
        if (found || !ls.contentHits || ls.contentHits.has(child.href) || child.isDir) add(child, depth + 1);
      }
    };
    parent.forEach(en => add(en, 0));
    (found ? applySort(found.get('') ?? [], ls.sort, dirsFirstPref.get()) : entries).forEach(en => add(en, 0));
    flow(el('fe-tree'), '.fe-tree-row', r => r.querySelector<HTMLAnchorElement>('a')?.href, () => { el('fe-tree').innerHTML = rows.join(''); });
  }

  // A big list draws only the rows near the viewport; one spacer row above
  // and one below stand in for the rest, so the scrollbar keeps its full
  // length. Small lists, and the tile and tree views, draw everything.
  const WINDOW_MIN = 300, OVERSCAN = 40;
  let win: { parts: string[]; idxOf: number[]; tops: number[]; total: number; a: number; b: number } | null = null;
  const firstAtOrAfter = (tops: number[], y: number) => {
    let lo = 0, hi = tops.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (tops[mid] < y) lo = mid + 1; else hi = mid; }
    return lo;
  };
  function paintWindow(force = false): void {
    if (!win) return;
    const scroller = el('fe-scroll'), tbody = el('fe-tbody');
    const offset = tbody.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
    const top = scroller.scrollTop - offset;
    const n = win.parts.length;
    const a = Math.max(0, firstAtOrAfter(win.tops, top) - OVERSCAN);
    const b = Math.min(n, firstAtOrAfter(win.tops, top + scroller.clientHeight) + OVERSCAN);
    if (!force && a >= win.a && b <= win.b) return;
    win.a = Math.max(0, a - OVERSCAN); win.b = Math.min(n, b + OVERSCAN);
    const above = win.tops[win.a] ?? 0, below = win.total - (win.b < n ? win.tops[win.b] : win.total);
    const spacer = (h: number) => h > 0 ? `<tr class="fe-spacer" aria-hidden="true"><td colspan="6" style="--h:${h}px"></td></tr>` : '';
    tbody.innerHTML = spacer(above) + win.parts.slice(win.a, win.b).join('') + spacer(below);
    paintSel();
  }
  // Row heights come from the rows themselves, so compact mode and zoom stay right.
  function measureWindow(): void {
    if (!win) return;
    const tbody = el('fe-tbody');
    // The sample stands on a spacer as tall as the old list, so measuring does
    // not shrink the page and pull the scroll position up with it.
    const held = tbody.getBoundingClientRect().height;
    tbody.innerHTML = win.parts.slice(0, 60).join('') + `<tr class="fe-spacer" aria-hidden="true"><td colspan="6" style="--h:${Math.round(held)}px"></td></tr>`;
    const row = tbody.querySelector<HTMLElement>('tr[data-idx]')?.offsetHeight || 36;
    const hdr = tbody.querySelector<HTMLElement>('.fe-group-hdr')?.offsetHeight || row;
    let y = 0;
    win.tops = win.parts.map((part, i) => { const t = y; y += win!.idxOf[i] < 0 ? hdr : row; return t; });
    win.total = y; win.a = win.b = 0;
    paintWindow(true);
  }
  let windowFrame = 0;
  el('fe-scroll').addEventListener('scroll', () => {
    if (!win || windowFrame) return;
    windowFrame = requestAnimationFrame(() => { windowFrame = 0; paintWindow(); });
  }, { passive: true });

  // A tile's picture loads only as it comes near the view: a folder of screenshots holds
  // full-size files, and the browser's own lazy loading reaches thousands of pixels ahead.
  const pictureNear = new IntersectionObserver(items => items.forEach(it => {
    if (!it.isIntersecting) return;
    pictureNear.unobserve(it.target);
    const img = it.target as HTMLImageElement;
    img.src = img.dataset.src!;
    img.removeAttribute('data-src');
  }), { root: el('fe-scroll'), rootMargin: '300px' });

  // A big folder of tiles draws its first screen at once and the rest just after,
  // a chunk per frame, so the page shows something before every tile is built.
  // A newer draw (a filter, a sort) stops a fill still going. The gallery reads
  // its whole strip at once, so it is drawn in one go.
  const TILES_FIRST = 160, TILES_CHUNK = 600;
  let tileFill = 0;
  let leadWaits = false;
  function fillTiles(parts: string[], inSteps: boolean): void {
    const tiles = el('fe-tiles');
    const run = ++tileFill;
    leadWaits = false;
    const watch = () => tiles.querySelectorAll('img[data-src]').forEach(img => pictureNear.observe(img));
    if (!inSteps || parts.length <= TILES_FIRST * 2) {
      tiles.innerHTML = parts.join('');
      tiles.removeAttribute('aria-busy');
      watch();
      return;
    }
    tiles.innerHTML = parts.slice(0, TILES_FIRST).join('');
    tiles.setAttribute('aria-busy', 'true');
    watch();
    let at = TILES_FIRST;
    const more = () => {
      if (run !== tileFill) return;
      tiles.insertAdjacentHTML('beforeend', parts.slice(at, at + TILES_CHUNK).join(''));
      at += TILES_CHUNK;
      watch();
      if (at < parts.length) requestAnimationFrame(more);
      else {
        tiles.removeAttribute('aria-busy');
        paintSel();
        // A jump made during the fill may have picked a tile not drawn yet.
        if (leadWaits) { leadWaits = false; scrollToLead(); }
      }
    };
    // After the first screen has painted.
    requestAnimationFrame(() => requestAnimationFrame(more));
  }

  // This Chrome tab remembers the selected row of each folder, by name.
  const leadPref = textPref('bfb-lead:' + rawPath, '', 'tab');
  let leadRestored = false;
  let lastSetKey = '';
  function applyAll(): void {
    const parent  = all.filter(e => e.isParent);
    // A tree already holds the folders below, so a search of them matters to it only while something is looked for.
    const deep = ls.deepOn && ls.deepEntries && (fe.dataset.view !== 'tree' || filtering()) ? ls.deepEntries : null;
    let entries   = deep ?? nonPar;
    entries = applyFilter(entries, ls.filter, nameMatches ?? undefined);
    if (ls.contentHits) entries = entries.filter(e => ls.contentHits!.has(e.href));
    entries = applySort(entries, ls.sort, dirsFirstPref.get());
    const c = ctx();
    const tbody = el('fe-tbody');
    ls.visible = [];
    // A different set of rows (a filter, a sort, a clear) starts at the top; the
    // same set drawn again (hidden files, detail, comment counts) stays put.
    const setKey = rowSetKey(entries.map(e => e.href), `${ls.group}|${ls.deepOn}`);
    if (lastSetKey && setKey !== lastSetKey) el('fe-scroll').scrollTop = 0;
    lastSetKey = setKey;
    // Only the view on screen is built; switching views redraws.
    const view = fe.dataset.view ?? 'details';
    const wantTiles = view === 'tiles' || view === 'icons' || view === 'gallery', wantRows = !wantTiles && view !== 'tree';
    const showHidden = fe.classList.contains('show-hidden');
    const rowParts: string[] = [], tileParts: string[] = [], idxOf: number[] = [], hiddenRow: boolean[] = [];
    const pushEntry = (e: Entry) => {
      const idx = ls.visible.length;
      ls.visible.push(e);
      const hit = ls.contentHits?.get(e.href);
      if (wantRows) { rowParts.push(renderRow(e, c, idx, hit)); idxOf.push(idx); hiddenRow.push(e.isHidden); }
      if (wantTiles) tileParts.push(renderTile(e, c, idx, hit));
    };
    parent.forEach(pushEntry);
    if (ls.group !== 'none') {
      for (const g of buildGroups(entries, ls.group)) {
        if (wantRows) { rowParts.push(`<tr class="fe-group-hdr"><td colspan="6">${esc(g.label)}</td></tr>`); idxOf.push(-1); hiddenRow.push(false); }
        if (wantTiles) tileParts.push(`<div class="fe-group-hdr-tile">${esc(g.label)}</div>`);
        g.items.forEach(pushEntry);
      }
    } else {
      entries.forEach(pushEntry);
    }
    // A small list keeps hidden files' rows and hides them with CSS; a windowed
    // one leaves them out, because every drawn row must take up its height.
    const kept = rowParts.map((p, i) => showHidden || !hiddenRow[i] ? i : -1).filter(i => i >= 0);
    win = rowParts.length > WINDOW_MIN
      ? { parts: kept.map(i => rowParts[i]), idxOf: kept.map(i => idxOf[i]), tops: [], total: 0, a: 0, b: 0 }
      : null;
    if (win) measureWindow(); else flow(tbody, '.fe-row', r => r.querySelector<HTMLAnchorElement>('.fe-lnk')?.href, () => { tbody.innerHTML = rowParts.join(''); });
    fillTiles(tileParts, view !== 'gallery');
    fe.classList.toggle('fe-has-find-hits', !!ls.contentHits);
    if (fe.dataset.view === 'tree') {
      ls.visible = [];
      found = deep ? nestMatches(entries, deep) : null;
      if (!found) turned.clear();
      renderTree(entries, parent);
    }
    fe.classList.toggle('fe-no-tags', !entries.some(e => c.tagsOf!(fullPath(rawPath, e)).length));

    const shown = fe.dataset.view === 'tree' ? entries.length : ls.visible.filter(en => !en.isParent).length;
    const filtered = filtering();
    if (ls.contentHits) {
      ls.baseStatus = `${shown} file${shown !== 1 ? 's' : ''} containing "${ls.contentText}"${ls.deepOn ? ` in ${ls.deepFolders} folders` : ''}`;
    } else if (ls.deepOn && (deep || ls.deepScanning)) {
      ls.baseStatus = ls.deepScanning
        ? `Scanning… ${ls.deepFolders} folder${ls.deepFolders !== 1 ? 's' : ''}`
        : `${shown} of ${ls.deepEntries?.length ?? 0} items in ${ls.deepFolders} folders${ls.deepTruncated ? ` (${ls.deepCap})` : ''}`;
    } else {
      ls.baseStatus = filtered
        ? `${shown} of ${nonPar.length} item${nonPar.length !== 1 ? 's' : ''} shown`
        : countText();
    }
    if (!app.fileMode) el('fe-count').textContent = ls.baseStatus;   // a file page shows its line count there
    lastEntries = entries;
    paintEmpty();
    // The first draw selects the row this tab had selected here before (Back
    // lands on it); later redraws, from a sort or a filter, start clear.
    let lead = -1;
    if (!leadRestored) { leadRestored = true; const name = leadPref.get(); lead = name ? ls.visible.findIndex(e => e.name === name) : -1; }
    sel.setSel(lead);
    syncAddress();
    if (wantLook) showLooked();
  }
  // The address carries the filter and the open preview, so a reload, a shared
  // link, or Back from a file comes to the folder as it was left. It is read
  // when the page loads and only written after that. Each change replaces the
  // address rather than adding to it, so Back still leaves the folder in one step.
  let addressRead = false, wantLook = '';
  const inFolder = (e: Entry | null) => { const p = e ? decodeURIComponent(new URL(e.href, treeRootUrl).pathname) : ''; return p.startsWith(rawPath) ? p.slice(rawPath.length) : ''; };
  function syncAddress(): void {
    const now = location.hash;
    if (!addressRead || app.fileMode || (now && !/^#(find|look)=/.test(now))) return;
    const text = ls.contentHits || findSession ? ls.contentText : ls.pendingFindText ?? '';
    const want = folderHash({ ...currentFind(), text }, inFolder(lookedAt()) || wantLook);
    if (want !== now) markPlace(want || location.pathname + location.search);
  }
  // A file in a subfolder is listed only once the scan has found it.
  function showLooked(): void {
    const e = (ls.deepOn ? ls.deepEntries ?? [] : nonPar).find(x => inFolder(x) === wantLook);
    if (!e) {
      if (ls.deepOn && !ls.deepEntries) return;
      const path = wantLook;
      wantLook = '';
      // Opened from a subfolder through the preview's own list, so no row here stands for it.
      if (path.includes('/')) openPreview({ name: path.split('/').pop()!, href: fileHref(rawPath + path), isDir: false, isParent: false, isHidden: false, rawBytes: -1, dateMs: NaN, dateStr: '' });
      return;
    }
    wantLook = '';
    sel.setSel(ls.visible.indexOf(e));
    openPreview(e);
  }
  watchPreview(syncAddress);
  // With no row to show, the listing says why: an empty folder, only hidden
  // files, or a filter that hides everything. Quiet while a search is running.
  let lastEntries: Entry[] = [];
  function paintEmpty(): void {
    const box = el('fe-empty');
    const showHidden = fe.classList.contains('show-hidden');
    const seen = lastEntries.filter(e => showHidden || !e.isHidden).length;
    const busy = ls.deepScanning || !!nameFilterAbort || app.fileMode;
    const filtered = !!ls.filter.q || ls.filter.type !== 'all' || !!ls.contentHits;
    box.hidden = busy || seen > 0;
    const showThem = keyCap('hidden') ? `Press ${keyCap('hidden')} to show them` : 'Hidden files can be shown from View';
    box.innerHTML = box.hidden ? ''
      : filtered && lastEntries.length ? emptyHtml('filtered', 'Only hidden files match', { hintHtml: showThem, actions: [CLEAR] })
      : filtered ? emptyHtml('filtered', 'Nothing here matches', { actions: [CLEAR] })
      : lastEntries.length ? emptyHtml('empty', 'Only hidden files here', { hintHtml: showThem })
      : ls.deepOn ? emptyHtml('empty', 'Nothing in these folders', { hint: showHidden ? '' : 'Hidden files are left out of a subfolder search' })
      : emptyHtml('empty', 'This folder is empty');
  }
  void loadOpenCounts(all).then(m => { if (m.size) { openComments = m; applyAll(); } });

  function refreshNameMatches(): void {
    nameFilterAbort?.abort();
    nameFilterAbort = null;
    nameFilterFailure = '';
    if (!ls.filter.regex || !ls.filter.q) {
      nameMatches = null;
      nameFilterReady = Promise.resolve();
      applyAll();
      return;
    }
    const controller = new AbortController();
    nameFilterAbort = controller;   // set first, so the paint below knows a filter is still running
    nameMatches = new Set();
    applyAll();
    const entries = [...nonPar, ...(ls.deepEntries ?? []), ...tree.known()];
    nameFilterReady = filterNames(entries, ls.filter.q, controller.signal).then(matches => {
      if (nameFilterAbort !== controller) return;
      nameMatches = matches;
      nameFilterAbort = null;
      applyAll();
    }).catch(error => {
      if (nameFilterAbort !== controller) return;
      nameMatches = new Set();
      nameFilterAbort = null;
      nameFilterFailure = errorText(error, 'Filtering names');
      applyAll();
      el('fe-count').textContent = nameFilterFailure;
      countOnce();   // the foot does not say this, so the bar must
    });
  }

  // Selection: selSet holds every selected visible index, selIdx the lead.
  const sel: Selection = {
    entryShown: en => !en.isHidden || fe.classList.contains('show-hidden'),
    selectable: i => { const en = ls.visible[i]; return !!en && !en.isParent && sel.entryShown(en); },
    setSel(i) {
      ls.selSet.clear();
      ls.selIdx = i; ls.anchor = i;
      if (i >= 0) ls.selSet.add(i);
      paintSel(); scrollToLead();
      // The Gallery view's stage follows the lead.
      document.dispatchEvent(new CustomEvent('bfb-lead'));
    },
    toggleSel(i) {
      if (ls.selSet.has(i)) ls.selSet.delete(i); else ls.selSet.add(i);
      ls.selIdx = i; ls.anchor = i;
      paintSel();
    },
    rangeSel(target) {
      const a = ls.anchor >= 0 ? ls.anchor : target;
      ls.selSet.clear();
      selectionRange(a, target).filter(sel.selectable).forEach(i => ls.selSet.add(i));
      ls.selIdx = target;
      paintSel(); scrollToLead();
    },
    selectAll() {
      ls.selSet.clear();
      for (let i = 0; i < ls.visible.length; i++) if (sel.selectable(i)) ls.selSet.add(i);
      if (ls.selSet.size && ls.selIdx < 0) ls.selIdx = [...ls.selSet][0];
      paintSel();
    },
    moveSel(step) {
      let i = ls.selIdx;
      for (let n = 0; n < ls.visible.length; n++) {
        i += step;
        if (i < 0 || i >= ls.visible.length) return;
        if (sel.entryShown(ls.visible[i])) { sel.setSel(i); return; }
      }
    },
    copySelection() { sel.copyPaths([...ls.selSet].sort((a, b) => a - b).map(i => ls.visible[i])); },
    copyPaths(list) {
      const paths = list.map(en => fullPath(rawPath, en));
      if (!paths.length) return;
      copyToClipboard(paths.join('\n')).then(() => toast(`Copied ${paths.length} path${paths.length !== 1 ? 's' : ''}`));
    },
    around(en) {
      const files = ls.visible.filter(x => sel.entryShown(x) && canPreview(x));
      return { files, at: files.findIndex(x => x === en || x.href === en.href) };
    },
    tryPreview(en) {
      if (canPreview(en)) { sel.setSel(ls.visible.indexOf(en)); openPreview(en); }
      else if (en.isDir || en.isParent) toast('Folders have no preview. Press Enter to open');
      else toast('No preview for this file type');
    },
    previewStep(step) {
      const open = previewEntry();
      if (open && stepPreview(open, step < 0 ? -1 : 1)) return;
      let i = ls.selIdx;
      for (let n = 0; n < ls.visible.length; n++) {
        i += step;
        if (i < 0 || i >= ls.visible.length) return;
        const en = ls.visible[i];
        if (sel.entryShown(en) && canPreview(en)) { sel.setSel(i); openPreview(en); return; }
      }
    },
  };
  // The folder's count stands in the bar and in the foot; while both say the same, the bar's copy steps aside.
  const countOnce = () => { const c = el('fe-count'); c.toggleAttribute('data-twice', c.textContent === el('fe-status-text').textContent); };
  function paintSel(): void {
    // Walk the drawn rows, not the selection: a select-all on a big folder
    // would otherwise run one query per selected entry.
    els<HTMLElement>('#fe-scroll [data-idx]').forEach(x => x.classList.toggle('selected', ls.selSet.has(Number(x.dataset.idx))));
    if (leadRestored) leadPref.set(ls.selIdx >= 0 ? ls.visible[ls.selIdx]?.name ?? '' : '');
    const t = el('fe-status-text');
    if (ls.selSet.size > 1) {
      t.textContent = `${ls.selSet.size} selected`;
    } else {
      const en = ls.selIdx >= 0 ? ls.visible[ls.selIdx] : null;
      t.textContent = en && !en.isParent
        ? (en.isDir ? `${en.name}/` : `${en.name} · ${fmtSize(en.rawBytes)}`)
        : app.fileMode ? '' : ls.baseStatus;   // a file page's facts live in #fe-status-meta
    }
    countOnce();
  }
  function scrollToLead(): void {
    if (ls.selIdx < 0) return;
    // The column headers stay on top of the rows, so a row scrolled "into view"
    // must stop below them.
    el('fe-scroll').style.setProperty('--fe-th-h', `${document.querySelector('#fe-table thead')?.getBoundingClientRect().height ?? 0}px`);
    // A row outside the drawn window is scrolled to first, then drawn.
    if (win && !el('fe-tbody').querySelector(`[data-idx="${ls.selIdx}"]`)) {
      const part = win.idxOf.indexOf(ls.selIdx);
      if (part >= 0) {
        const scroller = el('fe-scroll'), tbody = el('fe-tbody');
        const offset = tbody.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
        scroller.scrollTop = Math.max(0, offset + win.tops[part] - scroller.clientHeight / 2);
        paintWindow(true);
      }
    }
    const drawn = els(`#fe-scroll [data-idx="${ls.selIdx}"]`);
    if (!drawn.length && el('fe-tiles').hasAttribute('aria-busy')) leadWaits = true;
    drawn.forEach(x => { if (x.offsetParent) x.scrollIntoView({ block: 'nearest' }); });
  }

  // The view switch, hidden files, zoom.
  const viewGroup = el<ValuedEl>('fe-view-group');
  const showView = (v: string) => { viewGroup.value = v; fe.dataset.view = v; };
  const setView = (v: string) => { showView(v); saveView(v); if (!reachForFilter()) applyAll(); };
  viewGroup.addEventListener('change', () => setView(viewGroup.value));
  // Keep for this folder: on, it saves the view, sort and grouping shown now for
  // this folder alone; off, the folder goes back to the default ones.
  const keepBtn = document.getElementById('fe-keep-view');
  keepBtn?.addEventListener('click', () => {
    if (!keptHere) {
      keepFolderView(app.folderPath, { view: viewGroup.value, sort: { ...ls.sort }, group: ls.group });
      toast('This folder keeps its own view');
    } else {
      dropFolderView(app.folderPath);
      toast('This folder follows the default view');
    }
    syncKept();
  });
  // Settings can keep or drop this folder too; the page then shows what is stored.
  function syncKept(): void {
    const now = app.fileMode || location.hash === '#home' ? null : folderView(app.folderPath);
    keptHere = !!now;
    keepBtn?.setAttribute('aria-pressed', String(keptHere));
    if (keepBtn) keepBtn.title = keptHere ? KEEP_ON : KEEP_OFF;
    showView(now?.view ?? getView());
    ls.sort = now?.sort ?? getSortConfig(); ls.group = now?.group ?? getGroupMode();
    showOrder(); applyAll();
  }
  el('fe-tree').addEventListener('click', e => {
    const toggle = (e.target as HTMLElement).closest<HTMLButtonElement>('.fe-tree-toggle');
    const en = toggle && ls.visible[Number(toggle.closest<HTMLElement>('[data-idx]')!.dataset.idx)];
    if (!en) return;
    e.preventDefault(); e.stopPropagation();
    folds.toggle(en);
  });
  const hiddenBtn = el('fe-hidden-btn');
  if (init.hidden) fe.classList.add('show-hidden');
  const setHidden = (on: boolean) => {
    if (fe.classList.contains('show-hidden') === on) return;
    fe.classList.toggle('show-hidden', on);
    hiddenBtn.classList.toggle('on', on);
    hiddenBtn.title = `Hidden files: ${on ? 'showing' : 'hiding'} dotfiles and comment files · click to toggle`;
    hiddenPref.set(on); ls.selSet.forEach(i => { if (!sel.selectable(i)) ls.selSet.delete(i); });   // what is out of sight is not picked
    toast(on ? `Showing ${hidden} hidden file${hidden !== 1 ? 's' : ''}` : 'Hidden files concealed');
    if (!app.fileMode) { el('fe-count').textContent = ls.baseStatus = countText(); paintSel(); }
    if (win) applyAll();   // a windowed list leaves hidden files' rows out, so it is drawn again
    else paintEmpty();
  };
  hiddenBtn.addEventListener('click', () => setHidden(!fe.classList.contains('show-hidden')));
  upgradeControls(el('fe-toolbar'));
  upgradeControls(el('fe-sg-panel'));
  upgradeControls(el('fe-filter-bar'));
  viewGroup.value = init.view;
  el<ValuedEl>('fe-type-filter').value = ls.filter.type;
  el<ValuedEl>('fe-find-depth').value = '8';
  // Detail: one scale from a few big items with names only to small items
  // with every fact. The styles key off data-density on #fe, per view.
  const density = el<ValuedEl>('fe-density');
  density.value = String(init.density);
  const setDensity = (d: number) => {
    const n = Math.max(1, Math.min(5, d));
    fe.dataset.density = String(n);
    density.value = String(n);
    densityPref.set(n);
    applyAll();   // rows change height, so a windowed list measures again
  };
  density.addEventListener('input', () => { fe.dataset.density = density.value; });
  density.addEventListener('change', () => setDensity(Number(density.value)));
  const scroll  = el('fe-scroll');
  // This Chrome tab remembers where each folder was scrolled to.
  const scrollPref = textPref('bfb-scroll:' + rawPath, '', 'tab');
  holdScroll(scroll, () => Number(scrollPref.get()) || 0, t => scrollPref.set(String(t)));

  // The order: what the panel's controls, the Sort button and the header arrows show, and where a change is kept.
  const sortCols = el<ValuedEl>('fe-sort-cols'), sortDir = el<ValuedEl>('fe-sort-dir'), groupSeg = el<ValuedEl>('fe-group-btns');
  const SORT_NAMES: Record<string, string> = { name: 'Name', size: 'Size', date: 'Modified', type: 'Type', ext: 'Extension' };
  function showOrder(): void {
    const { col, dir } = ls.sort;
    sortCols.value = col ?? '';
    sortDir.value = dir;
    el('fe-sg-cur').textContent = col ? `${SORT_NAMES[col]} ${dir === 'asc' ? '↑' : '↓'}` : 'Sort';
    els('th[data-sort]').forEach(h => {
      const on = h.dataset.sort === col;
      h.classList.toggle('sorted', on);
      h.querySelector('.si')!.textContent = on ? (dir === 'asc' ? '↑' : '↓') : '↕';
    });
    groupSeg.value = ls.group;
  }
  function setOrder(sort: SortConfig, group: GroupMode): void {
    ls.sort = { ...sort }; ls.group = group;
    if (keptHere) keepFolderView(app.folderPath, { sort: { ...ls.sort }, group });
    else { saveSortConfig(ls.sort); saveGroupMode(group); }
    showOrder();
    applyAll();
  }
  const sortBy = (col: SortConfig['col']) => setOrder({ col, dir: ls.sort.col === col && ls.sort.dir === 'asc' ? 'desc' : 'asc' }, ls.group);
  els('th[data-sort]').forEach(th => th.addEventListener('click', () => sortBy(th.dataset.sort as SortConfig['col'])));

  // Column resize: drag handles on the Details headers. Once any width is set,
  // Modified (which has no handle) takes whatever room is left, so a drag
  // sticks both ways; double-click a handle to give a column its default back.
  const MIN_W = 48, LAST_MIN = 110;   // room for a date like "Oct 20, 2026"
  const lastTh = el('fe-table').querySelector<HTMLElement>('thead th.c-dt')!;
  const applyWidths = () => {
    const w = getColWidths();
    els('thead th[data-ck]').forEach(th => { const px = w[th.dataset.ck!]; th.style.width = px ? px + 'px' : ''; });
    lastTh.style.width = Object.keys(w).length ? 'auto' : '';
  };
  applyWidths();
  // A width saved in a wider window (or before there was a limit) can leave
  // no room for the rest; start over rather than show only Name.
  if (el('fe-table').offsetWidth && lastTh.offsetWidth < LAST_MIN) { saveColWidths({}); applyWidths(); }
  els('.fe-col-rz').forEach(handle => {
    handle.title = 'Drag to resize · double-click to reset';
    const th = handle.closest<HTMLElement>('th')!;
    const key = th.dataset.ck!;
    // The last column gives up its room, down to its own minimum.
    let maxW = Infinity;
    resizable(handle, {
      axis: 'x', label: `Resize the ${th.textContent?.trim() || 'column'} column`,
      size: () => { maxW = th.offsetWidth + Math.max(0, lastTh.offsetWidth - LAST_MIN); lastTh.style.width = 'auto'; return { w: th.offsetWidth, h: 0 }; },
      apply: w => { th.style.width = Math.min(maxW, Math.max(MIN_W, w)) + 'px'; },
      reset: () => { const widths = getColWidths(); delete widths[key]; saveColWidths(widths); applyWidths(); },
      commit: () => { if (!th.style.width || th.style.width === 'auto') return; const widths = getColWidths(); widths[key] = parseFloat(th.style.width); saveColWidths(widths); },
    });
  });

  // Sort and group panel.
  const sgPanel = el('fe-sg-panel');
  el('fe-sg-btn').addEventListener('click', () => {
    const open = sgPanel.hidden;
    sgPanel.hidden = !open;
    el('fe-sg-btn').classList.toggle('on', open);
    el('fe-sg-btn').setAttribute('aria-expanded', String(open));
  });
  sortCols.addEventListener('change', () => setOrder({ ...ls.sort, col: (sortCols.value || null) as SortConfig['col'] }, ls.group));
  // A direction implies a column.
  sortDir.addEventListener('change', () => setOrder({ col: ls.sort.col ?? 'name', dir: sortDir.value as SortConfig['dir'] }, ls.group));
  const dirsFirstBox = el<HTMLInputElement>('fe-sort-dirs');
  dirsFirstBox.checked = dirsFirstPref.get();
  const setDirsFirst = (on: boolean) => { dirsFirstBox.checked = on; dirsFirstPref.set(on); applyAll(); };
  dirsFirstBox.addEventListener('change', () => setDirsFirst(dirsFirstBox.checked));
  groupSeg.addEventListener('change', () => setOrder(ls.sort, groupSeg.value as GroupMode));
  showOrder();

  // Filter bar: name, regex, type, and the text-inside-files pass.
  const filterBar = el('fe-filter-bar');
  el('fe-filter-btn').addEventListener('click', () => {
    const open = filterBar.hidden;
    filterBar.hidden = !open;
    el('fe-filter-btn').classList.toggle('on', open);
    el('fe-filter-btn').setAttribute('aria-expanded', String(open));
    if (open) el<HTMLInputElement>('fe-filter-q').focus();
  });
  // The panels close on Esc like every other panel. A field in the filter bar sees it first, since it may be holding results.
  filterBar.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    e.stopPropagation();
    el('fe-filter-btn').click();
    (document.activeElement as HTMLElement | null)?.blur();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !listingShown() || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName ?? '') || filterBar.contains(document.activeElement)) return;
    const btn = !filterBar.hidden ? el('fe-filter-btn') : !el('fe-sg-panel').hidden ? el('fe-sg-btn') : null;
    if (!btn) return;
    e.preventDefault(); e.stopPropagation();
    btn.click();
  }, true);
  el<HTMLInputElement>('fe-filter-q').addEventListener('input', function () { stopFind(); ls.filter.q = this.value; if (!reachForFilter()) refreshNameMatches(); });
  el('fe-regex-btn').addEventListener('click', function () {
    stopFind();
    ls.filter.regex = !ls.filter.regex;
    (this as HTMLElement).classList.toggle('active', ls.filter.regex);
    (this as HTMLElement).setAttribute('aria-pressed', String(ls.filter.regex));
    (this as HTMLElement).title = ls.filter.regex ? 'Regex mode on' : 'Toggle regex mode';
    refreshNameMatches();
  });
  el<HTMLSelectElement>('fe-type-filter').addEventListener('change', function () { stopFind(); ls.filter.type = this.value; applyAll(); });

  const findText   = el<HTMLInputElement>('fe-find-text');
  const findCase   = el<HTMLInputElement>('fe-find-case');
  const findRegex  = el<HTMLInputElement>('fe-find-text-regex');
  const findDepth  = el<HTMLSelectElement>('fe-find-depth');
  const findStatus = el('fe-find-status');
  const findError  = el('fe-find-error');
  const findCancel = el('fe-find-cancel');
  function stopFind(): void {
    ls.findSeq++;
    findSession?.close();
    findSession = null;
    ls.pendingFindText = null;
    ls.contentHits = null;
    findCancel.hidden = true;
    findStatus.textContent = '';
  }
  function currentFind(): FindQuery {
    const type = ls.filter.type;
    return {
      scope: ls.deepOn ? 'deep' : 'here',
      name: ls.filter.q, regex: ls.filter.regex,
      exts: ['all', 'folders', 'files'].includes(type) ? [] : [type],
      kind: type === 'folders' || type === 'files' ? type : undefined,
      text: findText.value.trim(), caseSensitive: findCase.checked,
      textRegex: findRegex.checked, maxDepth: Number(findDepth.value) || 8,
    };
  }
  async function runFind(text: string): Promise<void> {
    findSession?.close();
    const seq = ++ls.findSeq;
    findSession = null;
    ls.contentText = text;
    findError.textContent = '';
    ls.contentHits = null;
    applyAll();
    if (!text) { findStatus.textContent = ''; findCancel.hidden = true; return; }
    const query = { ...currentFind(), text };
    const patternError = textPatternError(query);
    if (patternError) { findError.textContent = patternError; findStatus.textContent = ''; findCancel.hidden = true; return; }
    if (ls.deepOn && ls.deepScanning) {
      ls.pendingFindText = text;
      findStatus.textContent = 'waiting for the folder scan…';
      findCancel.hidden = false;
      findCancel.onclick = () => {
        ls.pendingFindText = null;
        ls.deepSeq++;
        deepReader?.close(); deepReader = null;
        ls.deepScanning = false; ls.deepOn = false;
        deepBtn.classList.remove('on');
        el('fe-find-depth-wrap').hidden = true;
        findCancel.hidden = true;
        findStatus.textContent = 'stopped before scanning';
        applyAll();
      };
      return;
    }
    if (ls.filter.regex && ls.filter.q) {
      await nameFilterReady;
      if (seq !== ls.findSeq) return;
      if (nameFilterFailure) { findError.textContent = nameFilterFailure; findCancel.hidden = true; return; }
    }
    const source = ls.deepOn && ls.deepEntries ? ls.deepEntries : nonPar;
    const candidates = applyFilter(source, ls.filter, nameMatches ?? undefined).filter(isTextCandidate);
    findStatus.textContent = `scanning 0/${candidates.length}`;
    findCancel.hidden = false;
    let session: SearchSession;
    let cancelled = false;
    findCancel.onclick = () => { cancelled = true; session?.close(); findStatus.textContent = 'stopping…'; };
    try { session = await SearchSession.open(); }
    catch (error) {
      if (seq !== ls.findSeq) return;
      findCancel.hidden = true;
      findError.textContent = errorText(error, 'Starting the search');
      return;
    }
    if (seq !== ls.findSeq) { session.close(); return; }
    if (cancelled) session.close();
    findSession = session;
    const r = await searchContents(candidates, session.read, query,
      (d, t) => { if (seq === ls.findSeq) findStatus.textContent = `scanning ${d}/${t}`; },
      () => cancelled || session.dead || seq !== ls.findSeq, 4, session.match);
    const failure = session.failure, failureError = session.failureError;
    session.close();
    if (findSession === session) findSession = null;
    if (seq !== ls.findSeq) return;
    findCancel.hidden = true;
    ls.contentHits = r.hits;
    findStatus.textContent = `${r.hits.size} matching file${r.hits.size === 1 ? '' : 's'} of ${r.scanned} scanned${r.failed ? `, ${r.failed} unreadable or timed out` : ''}${r.cancelled ? ' (partial, stopped)' : ''}`;
    if (failure && failure !== 'search stopped') findError.textContent = errorText(failureError ?? failure, 'Matching text');
    applyAll();
  }
  el('fe-find-run').addEventListener('click', () => void runFind(findText.value.trim()));
  findText.addEventListener('input', () => { stopFind(); findError.textContent = ''; applyAll(); });
  findRegex.addEventListener('change', () => { stopFind(); findError.textContent = ''; applyAll(); });
  findCase.addEventListener('change', () => { stopFind(); applyAll(); });
  findText.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); void runFind(findText.value.trim()); }
    else if (e.key === 'Escape') { e.stopPropagation(); findText.value = ''; void runFind(''); }
  });
  el('fe-find-save').addEventListener('click', () => {
    const q = currentFind();
    const hash = findToHash(q);
    if (!hash) { toast('Set a name, type, text or deep scope first'); return; }
    saveSaved(upsertPlace(getSaved(), { path: rawPath + hash, label: describeFind(q) }));
    app.refreshSaved();
    toast('View saved');
  });
  // A saved view arrives as a hash on the folder URL; apply it, including
  // when only the hash changes on an already open page.
  function applyFindFromHash(): void {
    const q = findFromHash(location.hash);
    if (!app.fileMode) wantLook = lookFromHash(location.hash);
    addressRead = true;
    if (!q && wantLook) { showLooked(); return; }
    if (!q) { if (location.hash.startsWith('#find=')) toast('This saved view link is damaged, so the folder shows unfiltered'); return; }
    ls.filter.q = q.name; ls.filter.regex = q.regex;
    ls.filter.type = q.kind ?? (q.exts.length === 1 ? q.exts[0] : 'all');
    el<HTMLInputElement>('fe-filter-q').value = q.name;
    el<HTMLInputElement>('fe-search').value = q.name;
    el('fe-regex-btn').classList.toggle('active', q.regex);
    el('fe-regex-btn').setAttribute('aria-pressed', String(q.regex));
    // A view saved elsewhere can name an extension this folder lacks; list it so it reads ".rs".
    const typeDd = el<DropdownEl>('fe-type-filter');
    const typeOpts: Opt[] = JSON.parse(typeDd.dataset.opts || '[]');
    if (!typeOpts.some(o => o.value === ls.filter.type)) typeDd.setOptions([...typeOpts, { value: ls.filter.type, label: '.' + ls.filter.type }]);
    typeDd.value = ls.filter.type;
    findText.value = q.text; findCase.checked = q.caseSensitive;
    findRegex.checked = q.textRegex;
    findDepth.value = String(q.maxDepth);
    // The box in the toolbar already shows a plain name, so the filter bar opens only for more than that.
    if (q.kind || q.exts.length || q.text) { filterBar.hidden = false; el('fe-filter-btn').classList.add('on'); }
    if ((q.scope === 'deep') !== ls.deepOn) deepBtn.click();
    reached = ls.deepOn && reaches();
    ls.contentHits = null;
    refreshNameMatches();
    if (q.text) { if (ls.deepOn && (ls.deepScanning || !ls.deepEntries)) ls.pendingFindText = q.text; else void runFind(q.text); }
  }
  window.addEventListener('hashchange', applyFindFromHash);

  // Deep search: the listing source becomes the crawled subtree.
  const deepBtn = el('fe-deep-btn');
  const searchEl = el<HTMLInputElement>('fe-search');
  // From the filter box, ↓ goes to the rows and ↩ opens the first match. The Parent Directory
  // row stays listed under any filter, so it has to be skipped or ↩ would climb a folder.
  searchEl.addEventListener('keydown', e => {
    if (e.key !== 'ArrowDown' && e.key !== 'Enter') return;
    e.preventDefault();
    e.stopPropagation();
    const first = ls.visible.findIndex((_, i) => sel.selectable(i));
    if (first < 0) return;
    searchEl.blur();
    sel.setSel(first);
    if (e.key === 'Enter') go(ls.visible[first].href);
  });
  function startDeepCrawl(): void {
    deepReader?.close();
    const seq = ++ls.deepSeq;
    ls.deepScanning = true;
    let reader: SearchFileReader;
    try { reader = new SearchFileReader(); }
    catch (error) { ls.deepScanning = false; findError.textContent = errorText(error, 'Starting the folder scan'); return; }
    deepReader = reader;
    let scanFailures = 0;
    crawl(
      treeRootUrl,
      url => reader.read(url).then(html => parseListing(html, url)).catch(error => {
        scanFailures++;
        if (seq === ls.deepSeq) findError.textContent = errorText(error, `Reading ${scanFailures} folder${scanFailures === 1 ? '' : 's'}`);
        throw error;
      }),
      {
        maxDepth: Number(findDepth.value) || 8,
        includeHidden: fe.classList.contains('show-hidden'),
        onProgress: f => { if (seq === ls.deepSeq) { ls.deepFolders = f; applyAll(); } },
      },
      () => seq !== ls.deepSeq,
    ).then(r => {
      reader.close();
      if (deepReader === reader) deepReader = null;
      if (seq !== ls.deepSeq) return;
      // Name the limit that stopped it, so "0 found" is not read as "not there".
      ls.deepCap = [r.entryCapped ? 'stopped at 5,000 items' : '', r.depthCapped ? `not deeper than ${findDepth.value} level${findDepth.value === '1' ? '' : 's'}` : ''].filter(Boolean).join(', ');
      ls.deepEntries = r.entries; ls.deepFolders = r.folders; ls.deepTruncated = r.truncated;
      ls.deepScanning = false;
      refreshNameMatches();
      if (r.truncated) toast(`Deep search ${ls.deepCap}`);
      if (ls.pendingFindText !== null) { const t = ls.pendingFindText; ls.pendingFindText = null; void runFind(t); }
    });
  }
  // In the Tree view a typed filter turns the search of the folders below on by itself, and off again once it is cleared.
  let reached = false;
  const reaches = () => fe.dataset.view === 'tree' && treeReachPref.get();
  /** True when that drew the rows again. */
  function reachForFilter(): boolean {
    const want = reaches() && !!ls.filter.q;
    if (want ? ls.deepOn : !reached) return false;
    setDeep(want);
    reached = want;
    return true;
  }
  deepBtn.addEventListener('click', () => { reached = false; setDeep(!ls.deepOn); if (ls.deepOn) searchEl.focus(); });
  function setDeep(on: boolean): void {
    stopFind();
    ls.deepOn = on;
    deepBtn.classList.toggle('on', ls.deepOn);
    el('fe-find-depth-wrap').hidden = !ls.deepOn;
    searchEl.placeholder = ls.deepOn ? 'Search subfolders' : 'Filter';
    if (ls.deepOn && !ls.deepEntries) startDeepCrawl();
    if (!ls.deepOn) { ls.deepSeq++; deepReader?.close(); deepReader = null; ls.deepScanning = false; }
    refreshNameMatches();
  }
  findDepth.addEventListener('change', () => {
    stopFind();
    ls.deepEntries = null;
    if (ls.deepOn) startDeepCrawl();
    else applyAll();
  });

  // The quick filter box mirrors the filter bar's name field.
  searchEl.addEventListener('input', function () {
    stopFind();
    ls.filter.q = this.value;
    el<HTMLInputElement>('fe-filter-q').value = this.value;
    if (!reachForFilter()) refreshNameMatches();
  });
  searchEl.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    e.stopPropagation();
    if (searchEl.value) {
      searchEl.value = '';
      ls.filter.q = '';
      el<HTMLInputElement>('fe-filter-q').value = '';
      if (!reachForFilter()) refreshNameMatches();
    }
    searchEl.blur();
  });
  // The empty listing's Clear drops every filter: name, type and text search.
  el('fe-empty').addEventListener('click', e => {
    if ((e.target as Element).closest<HTMLElement>('[data-a]')?.dataset.a !== 'clear') return;
    stopFind();
    findText.value = '';
    searchEl.value = ls.filter.q = '';
    el<HTMLInputElement>('fe-filter-q').value = '';
    ls.filter.type = 'all';
    el<DropdownEl>('fe-type-filter').value = 'all';
    if (!reachForFilter()) refreshNameMatches();
    searchEl.focus();
  });
  window.addEventListener('pagehide', () => {
    nameFilterAbort?.abort();
    findSession?.close();
    deepReader?.close();
    tree.stop();
  });

  // The Tree view's own buttons, in the toolbar beside the view switch.
  const capped = (whole: boolean) => { if (!whole) toast(`Stopped at ${ROW_CAP.toLocaleString('en')} rows`); };
  const folds: TreeFolds = {
    isOpen: foldOpen,
    toggle(en) {
      if (!found) { tree.toggle(en); return; }
      if (!turned.delete(en.href)) turned.add(en.href);
      redrawTree();
    },
    openAll: under => void tree.openLevels(Infinity, under).then(capped),
    closeAll: under => tree.closeAll(under),
    openLevels: (n, under) => void tree.openLevels(n, under).then(capped),
    reach: () => treeReachPref.get(),
    setReach(on) { treeReachPref.set(on); if (!reachForFilter()) applyAll(); },
  };

  return {
    ls, sel, tree: folds, applyAll, applyFindFromHash, setView, setOrder, sortBy, setDirsFirst, setHidden, setDensity, syncKept,
    order: () => ({ sort: { ...ls.sort }, group: ls.group }), density: () => Number(density.value), keptHere: () => keptHere,
  };
}
