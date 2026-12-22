// The folder listing: what is shown (sort, group, filter, text search,
// deep search), how (view, detail level, hidden files, column widths) and which rows
// are selected. Pointer and key handling live in listing-input.ts and drive
// this module through the selection functions it returns.
import { folderView, keepFolderView, dropFolderView, KEEP_ON, KEEP_OFF } from './folder-views';
import type { App } from './app';
import type { Entry, SortConfig, FilterConfig, GroupMode } from './types';
import type { ContentHit } from './find';
import { el } from './el';
import { esc, fullPath } from './utils';
import { keyCap } from './key-overrides';
import { wireFilterBox } from './filter-box';
import { holdScroll } from './scroll-hold';
import { viewPref, densityPref, hiddenPref, textPref, getSaved, getTags, getSortConfig, saveSortConfig, getGroupMode, saveGroupMode, dirsFirstPref, getView } from './storage';
import { applyFilter, applySort, buildGroups, rowSetKey } from './sort-filter';
import { loadOpenCounts } from './doc-comments';
import { flow } from './motion';
import { tileFiller } from './tile-fill';
import { rowWindow, WINDOW_MIN, type TableRow } from './row-window';
import { renderRow, renderTile, type RenderContext } from './render';
import { type Around } from './preview-files';
import { upgradeControls, type ValuedEl } from './controls';
import { emptyHtml, CLEAR } from './empty-state';
import { go } from './nav';
import { nameMatching } from './name-match';
import { listingTree } from './listing-tree';
import { listingSelection } from './listing-select';
import { folderAddress } from './listing-address';
import { listingSearch } from './listing-search';
import { columnWidths } from './listing-columns';
import { listingPanels } from './listing-panels';
import { orderControls } from './listing-order';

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
  /** Pick exactly these rows; the last of them leads. */
  pickSel(list: number[]): void;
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
      openComments: name => openComments.get(name) ?? 0, spots: names.spots,
    };
  };
  const nonPar = all.filter(e => !e.isParent);
  const dirs   = nonPar.filter(e => e.isDir).length;
  const files  = nonPar.filter(e => !e.isDir).length;
  const hidden = nonPar.filter(e => e.isHidden).length;
  const rootUrl = new URL('./', location.href).href;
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

  const names = nameMatching(ls, {
    entries: () => [...nonPar, ...(ls.deepEntries ?? []), ...tree.known()], applyAll,
    failed: why => { el('fe-count').textContent = why; pick.countOnce(); },   // the foot does not say this, so the bar must
  });
  const tree = listingTree(app, ls, { rootUrl, top: nonPar, names, applyAll, paintSel: () => pick.paint(), reachChanged: () => { if (!search.reach()) applyAll(); } });
  const filtering = () => !!ls.filter.q || ls.filter.type !== 'all' || !!ls.contentHits;
  const rowWin = rowWindow(el('fe-scroll'), el('fe-tbody'), () => pick.paint());
  const tileFill = tileFiller(el('fe-tiles'), el('fe-scroll'), () => pick.filled());
  const pick = listingSelection(app, ls, { reach: i => rowWin.reach(i), filling: () => tileFill.busy() });
  const { sel } = pick;

  let lastSetKey = '';
  function applyAll(): void {
    const parent  = all.filter(e => e.isParent);
    // A tree already holds the folders below, so a search of them matters to it only while something is looked for.
    const deep = ls.deepOn && ls.deepEntries && (fe.dataset.view !== 'tree' || filtering()) ? ls.deepEntries : null;
    let entries   = deep ?? nonPar;
    entries = applyFilter(entries, ls.filter, names.set());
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
    const rows: TableRow[] = [], tileParts: (() => string)[] = [];
    const pushEntry = (e: Entry) => {
      const idx = ls.visible.length;
      ls.visible.push(e);
      const hit = ls.contentHits?.get(e.href);
      if (wantRows) rows.push({ idx, hidden: e.isHidden, draw: () => renderRow(e, c, idx, hit) });
      if (wantTiles) tileParts.push(() => renderTile(e, c, idx, hit));
    };
    parent.forEach(pushEntry);
    if (ls.group !== 'none') {
      for (const g of buildGroups(entries, ls.group)) {
        if (wantRows) rows.push({ idx: -1, hidden: false, draw: () => `<tr class="fe-group-hdr"><td>${esc(g.label)}</td></tr>` });
        if (wantTiles) tileParts.push(() => `<div class="fe-group-hdr-tile">${esc(g.label)}</div>`);
        g.items.forEach(pushEntry);
      }
    } else {
      entries.forEach(pushEntry);
    }
    // A small list keeps hidden files' rows and hides them with CSS; a windowed
    // one leaves them out, because every drawn row must take up its height.
    if (rows.length > WINDOW_MIN) rowWin.show(rows.filter(r => showHidden || !r.hidden));
    else { rowWin.off(); flow(tbody, '.fe-row', r => r.querySelector<HTMLAnchorElement>('.fe-lnk')?.href, () => { tbody.innerHTML = rows.map(r => r.draw()).join(''); }); }
    pick.drawing();
    tileFill.fill(tileParts, view === 'gallery');
    fe.classList.toggle('fe-has-find-hits', !!ls.contentHits);
    if (fe.dataset.view === 'tree') {
      tree.draw(entries, parent, deep);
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
    sel.setSel(pick.firstLead());
    filterBox?.drawn();
    address.drawn();
  }
  let filterBox: { drawn(): void } | undefined;
  const address = folderAddress(app, ls, { nonPar, rootUrl, sel, query: () => search.query() });
  // With no row to show, the listing says why: an empty folder, only hidden
  // files, or a filter that hides everything. Quiet while a search is running.
  let lastEntries: Entry[] = [];
  function paintEmpty(): void {
    const box = el('fe-empty');
    const showHidden = fe.classList.contains('show-hidden');
    const seen = lastEntries.filter(e => showHidden || !e.isHidden).length;
    const busy = ls.deepScanning || names.busy() || app.fileMode;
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

  // The view switch, hidden files, zoom.
  const viewGroup = el<ValuedEl>('fe-view-group');
  const showView = (v: string) => { viewGroup.value = v; fe.dataset.view = v; };
  const setView = (v: string) => { showView(v); saveView(v); if (!search.reach()) applyAll(); };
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
    order.show(); applyAll();
  }
  const hiddenBtn = el('fe-hidden-btn');
  if (init.hidden) fe.classList.add('show-hidden');
  const setHidden = (on: boolean) => {
    if (fe.classList.contains('show-hidden') === on) return;
    fe.classList.toggle('show-hidden', on);
    hiddenBtn.classList.toggle('on', on);
    hiddenBtn.title = `Hidden files: ${on ? 'showing' : 'hiding'} dotfiles and comment files · click to toggle`;
    hiddenPref.set(on); ls.selSet.forEach(i => { if (!sel.selectable(i)) ls.selSet.delete(i); });   // what is out of sight is not picked
    toast(on ? `Showing ${hidden} hidden file${hidden !== 1 ? 's' : ''}` : 'Hidden files concealed');
    if (!app.fileMode) { el('fe-count').textContent = ls.baseStatus = countText(); pick.paint(); }
    if (rowWin.on()) applyAll();   // a windowed list leaves hidden files' rows out, so it is drawn again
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

  const order = orderControls(ls, setOrder, applyAll);
  function setOrder(sort: SortConfig, group: GroupMode): void {
    ls.sort = { ...sort }; ls.group = group;
    if (keptHere) keepFolderView(app.folderPath, { sort: { ...ls.sort }, group });
    else { saveSortConfig(ls.sort); saveGroupMode(group); }
    order.show();
    applyAll();
  }
  columnWidths();
  listingPanels();
  const search = listingSearch(app, ls, { nonPar, rootUrl, names, applyAll });
  // Read when the page loads, and again when only the address after # changes.
  const applyFindFromHash = () => { if (!address.read()) search.fromHash(); };
  window.addEventListener('hashchange', applyFindFromHash);
  // The quick filter box mirrors the filter bar's name field.
  filterBox = wireFilterBox(el<HTMLInputElement>('fe-search'), {
    names: () => ls.visible.map((en, i) => sel.selectable(i) ? en.name : null), key: i => ls.visible[i].href,
    at: () => ls.selIdx, select: i => sel.setSel(i), open: i => go(ls.visible[i].href), ready: names.ready,
    ask: search.ask,
  });
  window.addEventListener('pagehide', () => {
    names.stop();
    search.stop();
    tree.stop();
  });

  return {
    ls, sel, tree: tree.folds, applyAll, applyFindFromHash, setView, setOrder, sortBy: order.sortBy, setDirsFirst: order.setDirsFirst, setHidden, setDensity, syncKept,
    order: () => ({ sort: { ...ls.sort }, group: ls.group }), density: () => Number(density.value), keptHere: () => keptHere,
  };
}
