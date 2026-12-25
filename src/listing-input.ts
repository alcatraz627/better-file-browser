// Pointer and keyboard input for the listing: the click model on rows and
// tiles, the row hover tip, the context menu, and the page's keydown router
// (dialog and preview keys first, then listing keys, then the strip's).
import type { App } from './app';
import type { Listing } from './listing';
import { el } from './el';
import { APPS, ownCommands, runOpenWith, showContentsRow } from './open-with';
import { fullPath, getExt } from './utils';
import { copyWithCheck } from './copy-done';
import { openPreview, closePreview, closePreviewAsk, stopPreviewPick, isPreviewOpen, canPreview, hasText, previewEntry, keepPreviewedAsTab } from './preview';
import { canFindInPreviewFiles, findInPreviewFiles, findingInPreviewFiles, keyInPreviewFind, setPreviewFiles } from './preview-files';
import { bind, addPaletteSource } from './commands';
import { textPref } from './storage';
import { askRename } from './doc-keep';
import { getIcon } from './icons';
import { UI_ICON } from './control-icons';
import type { Entry, GroupMode } from './types';
import { go, reload } from './nav';
import { listingShown } from './main-surface';
import { placeOf } from './file-links';
import { runTreeTool } from './tree-tools';
import { rowTip } from './row-tip';
import { listingMenu } from './listing-menu';
import { PHONE } from './screen-fit';
import { isMapped } from './file-view';

export function initListingInput(app: App, listing: Listing): void {
  const { fe, toast, rawPath } = app;
  const { ls, sel } = listing;
  const scroll = el('fe-scroll');
  const onHome = () => fe.classList.contains('fe-home-mode');
  // The listing stays mounted under the pages that replace it, so its keys must not reach it there.
  const onListing = () => listingShown();
  // A row's copy key shows the check on that row's copy button, as a click does.
  const copyText = (val: string, btn?: HTMLElement | null) => { void copyWithCheck(btn, val).then(ok => toast(ok ? `Copied: ${val}` : 'Copy failed')); };
  const rowBtn = (en: Entry, cls: string) => scroll.querySelector<HTMLElement>(`[data-idx="${ls.visible.indexOf(en)}"] .${cls}`);
  // A rename asks beside the row, then reloads the folder with the renamed file still selected.
  const renameRow = (en: Entry) => {
    const row = scroll.querySelector<HTMLElement>(`[data-idx="${ls.visible.indexOf(en)}"]`);
    if (!row) return;
    askRename(app, row.querySelector<HTMLElement>('.fe-nm') ?? row, fullPath(rawPath, en), to => {
      textPref('bfb-lead:' + rawPath, '', 'tab').set(to.slice(to.lastIndexOf('/') + 1));
      reload();
    });
  };

  // The click model (docs/mouse-key-audit.md): a plain click on a file looks
  // (panel, URL unchanged) and on a folder goes; double-click goes; alt keeps
  // a background strip tab; shift or cmd toggles the row and shift-cmd ranges.
  // A middle click keeps a background tab like alt, on the name or the row.
  let lookTimer: ReturnType<typeof setTimeout> | null = null;
  // A touch screen has no ⇧ or ⌘, so Select mode stands in for them: while it
  // is on, a tap adds or removes a row. Turning it off keeps only the lead row.
  const selecting = () => fe.classList.contains('fe-selecting');
  const selCount = () => document.dispatchEvent(new CustomEvent('bfb-selection', { detail: ls.selSet.size }));
  bind('select-mode', () => {
    const on = !selecting();
    fe.classList.toggle('fe-selecting', on);
    if (!on && ls.selIdx >= 0) sel.setSel(ls.selIdx);
    selCount();
  }, onListing);
  bind('select-shown', () => { sel.selectAll(); selCount(); }, onListing);
  const entryAt = (e: Event): Entry | null => {
    const holder = (e.target as HTMLElement).closest<HTMLElement>('[data-idx]');
    return holder ? ls.visible[parseInt(holder.dataset.idx!)] ?? null : null;
  };
  const inTree = (en: Entry) => en.isDir && !en.isParent && fe.dataset.view === 'tree';
  scroll.addEventListener('click', e => {
    const pv = (e.target as HTMLElement).closest<HTMLElement>('.fe-act-pv');
    if (pv) {
      e.preventDefault(); e.stopPropagation();
      const en = ls.all.find(x => x.name === pv.dataset.pv);
      if (en) { sel.setSel(ls.visible.indexOf(en)); openPreview(en); }
      return;
    }
    // A touch screen has no right-click, so the row's "…" opens the same menu.
    const more = (e.target as HTMLElement).closest<HTMLElement>('.fe-act-more');
    if (more) {
      e.preventDefault(); e.stopPropagation();
      const r = more.getBoundingClientRect(), en = entryAt(e);
      if (en) menu.open(en, { x: r.left, y: r.bottom }, more.closest<HTMLElement>('[data-idx]')!);
      return;
    }
    const btn = (e.target as HTMLElement).closest<HTMLElement>('.fe-act-btn');
    if (btn) { e.preventDefault(); e.stopPropagation(); copyText(btn.dataset.copy || '', btn); return; }
    const en = entryAt(e);
    if (!en) return;
    const i = ls.visible.indexOf(en);
    e.preventDefault();
    if (en.isParent) { app.goUp(); return; }
    if (selecting()) { if (sel.selectable(i)) { sel.toggleSel(i); selCount(); } return; }
    if (e.altKey) { app.strip.open(fullPath(rawPath, en), true); return; }
    if (e.shiftKey || e.metaKey || e.ctrlKey) {
      if (!sel.selectable(i)) return;
      if (e.shiftKey && (e.metaKey || e.ctrlKey)) sel.rangeSel(i); else sel.toggleSel(i);
      return;
    }
    // In the Gallery a click picks the thumbnail for the stage, folders too; a double-click opens it.
    const gallery = fe.dataset.view === 'gallery';
    // In the Tree a folder opens in place; a double-click goes there.
    if (inTree(en)) { if (e.detail < 2) { sel.setSel(i); listing.tree.toggle(en); } return; }
    if (en.isDir && !gallery) { go(en.href); return; }
    if (!sel.selectable(i)) return;
    sel.setSel(i);
    if (gallery) return;
    // A phone has no room for a window over the list, so a tap goes to a file bfb draws as a page. Any other kind, a
    // picture or a PDF, would open bare in the browser there, so it keeps the window, which fills the phone.
    const phone = matchMedia(PHONE).matches;
    if (!canPreview(en) || app.settings.clickOpens === 'go' || (phone && hasText(en) && isMapped(getExt(en)))) { go(en.href); return; }
    if (phone) { openPreview(en); return; }
    // The panel waits out the double-click interval, or its scrim would
    // swallow the second click that means go; dblclick below does the going.
    if (lookTimer) clearTimeout(lookTimer);
    if (e.detail > 1) return;
    lookTimer = setTimeout(() => { lookTimer = null; openPreview(en); }, 220);
  });
  scroll.addEventListener('dblclick', e => {
    const en = entryAt(e);
    if ((e.target as HTMLElement).closest('.fe-tree-toggle')) return;
    if (!en || (en.isDir && fe.dataset.view !== 'gallery' && !inTree(en)) || en.isParent || e.altKey || e.shiftKey || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (lookTimer) { clearTimeout(lookTimer); lookTimer = null; }
    if (inTree(en)) listing.tree.toggle(en);   // the first click of the pair had turned it
    go(en.href);
  });
  scroll.addEventListener('auxclick', e => {
    if (e.button !== 1) return;
    const en = entryAt(e), to = en && placeOf(new URL(en.href, location.href).href);
    if (!to) return;
    e.preventDefault();
    app.strip.open(to.path, true);
  });

  const hideTip = rowTip(scroll);

  const menu = listingMenu(app, listing, { entryAt, hideTip, copyText, renameRow });

  // The listing's named commands: what the key map gives keys to here, and
  // what the palette lists for this folder.
  const lead = () => (ls.selIdx >= 0 ? ls.visible[ls.selIdx] : null);
  const leadRow = () => scroll.querySelector<HTMLElement>(`[data-idx="${ls.selIdx}"]`);
  const shown = () => ls.visible.map((_, i) => i).filter(i => sel.selectable(i) || ls.visible[i].isParent);
  const perPage = () => Math.max(1, Math.floor(scroll.clientHeight / (leadRow()?.offsetHeight || 32)) - 1);
  const jump = (to: number) => { const list = shown(); if (list.length) sel.setSel(list[Math.max(0, Math.min(list.length - 1, to))]); };
  const pos = () => shown().indexOf(ls.selIdx);
  bind('to-listing', () => {
    (document.activeElement as HTMLElement | null)?.blur();
    if (ls.selIdx < 0) sel.moveSel(1); else sel.setSel(ls.selIdx);
  }, onListing);
  bind('first', () => jump(0), onListing);
  bind('last', () => jump(Infinity), onListing);
  bind('page-up', () => jump(pos() - perPage()), onListing);
  bind('page-down', () => jump(Math.max(0, pos()) + perPage()), onListing);
  const extend = (dir: 1 | -1) => {
    const list = shown();
    const to = list[list.indexOf(ls.selIdx) + dir];
    if (to !== undefined && sel.selectable(to)) { if (ls.anchor < 0) ls.anchor = ls.selIdx; sel.rangeSel(to); }
  };
  bind('extend-up', () => extend(-1), onListing);
  bind('extend-down', () => extend(1), onListing);
  bind('list-rename', () => { const en = lead(); if (en) renameRow(en); }, () => onListing() && !!lead() && !lead()!.isDir && !lead()!.isParent);
  bind('open-bg', () => { const en = lead(); if (en && !en.isParent) { app.strip.open(fullPath(rawPath, en), true); toast(`Kept ${en.name} as a tab`); } }, () => onListing() && !!lead());
  bind('open-chrome', () => { const en = lead(); if (en) go(en.href, 'chrome-tab'); }, () => onListing() && !!lead());
  bind('copy-path', () => { const en = lead(); if (en) copyText(fullPath(rawPath, en), rowBtn(en, 'fe-act-cp')); }, () => onListing() && !!lead());
  // Keys the listing answers itself, bound here too so the palette can run them.
  bind('up', () => app.goUp(), () => !onHome());
  bind('move', key => {
    // A row left in focus by a click would read as a second current row.
    const on = document.activeElement as HTMLElement | null;
    if (on?.closest('#fe-scroll')) on.blur();
    sel.moveSel(key === '↑' || key === 'k' ? -1 : 1);
  }, onListing);
  setPreviewFiles({
    root: new URL('.', location.href.split('#')[0]).href,
    entries: () => ls.visible.filter(en => !en.isParent && sel.entryShown(en)),
    shows: canPreview,
    around: en => sel.around(en),
    // A file from a subfolder has no row here to select.
    show: en => { if (ls.visible.includes(en)) sel.tryPreview(en); else openPreview(en); },
  });
  bind('pv-find', findInPreviewFiles, canFindInPreviewFiles);
  bind('pv-find-keys', keyInPreviewFind, findingInPreviewFiles);
  bind('pv-step', key => sel.previewStep(key === '↑' || key === '←' || key === 'k' ? -1 : 1), () => isPreviewOpen());
  bind('open', () => { const en = lead(); if (en?.isParent) app.goUp(); else if (en) go(en.href); }, () => onListing() && !!lead());
  bind('look', () => { const en = lead(); if (en) sel.tryPreview(en); }, () => onListing() && !!lead());
  bind('select-all', () => sel.selectAll(), onListing);
  bind('copy-paths', () => sel.copySelection(), () => onListing() && ls.selSet.size > 0);
  // Picking a spot ends first, then the chat beside the file closes, then the preview.
  bind('pv-close', () => { if (!stopPreviewPick() && !closePreviewAsk()) closePreview(); }, () => isPreviewOpen());
  bind('pv-open', () => { const en = previewEntry(); if (en) go(en.href); }, () => isPreviewOpen() && !!previewEntry());
  bind('pv-tab', () => keepPreviewedAsTab(), () => isPreviewOpen());
  bind('copy-name', () => { const en = lead(); if (en) copyText(en.name, rowBtn(en, 'fe-act-nm')); }, () => onListing() && !!lead());
  bind('menu', () => {
    const row = leadRow();
    if (!row) return;
    const r = row.getBoundingClientRect();
    menu.open(lead()!, { x: r.left + 40, y: r.bottom }, row, true);
  }, () => onListing() && !!lead());
  const treeToggle = (open: boolean) => {
    const t = leadRow()?.querySelector<HTMLElement>('.fe-tree-toggle');
    if (t && (t.getAttribute('aria-expanded') === 'true') !== open) t.click();
  };
  bind('tree-open', () => treeToggle(true), () => onListing() && fe.dataset.view === 'tree' && !!lead()?.isDir);
  bind('tree-close', () => treeToggle(false), () => onListing() && fe.dataset.view === 'tree' && !!lead()?.isDir);
  const inTreeView = () => onListing() && fe.dataset.view === 'tree';
  bind('tree-all', () => listing.tree.openAll(), inTreeView);
  bind('tree-none', () => listing.tree.closeAll(), inTreeView);
  bind('tree-levels', key => listing.tree.openLevels(Number(key?.slice(-1) ?? 1)), inTreeView);
  const bar = fe.querySelector<HTMLElement>('.fe-view-tools[data-for="tree"]')!;
  bind('tree-reach', () => runTreeTool(listing, bar.querySelector<HTMLElement>('[data-tree="reach"]')!), inTreeView);
  bar.addEventListener('click', e => { const b = (e.target as Element).closest<HTMLElement>('[data-tree]'); if (!b) return; if (e.detail) b.blur(); runTreeTool(listing, b); });   // a mouse press leaves the keys with the rows
  bind('filter', () => {
    if (app.fileMode) return;
    const s = el<HTMLInputElement>('fe-search');
    s.focus({ preventScroll: true }); s.select();
  }, onListing);
  bind('filter-panel', () => el('fe-filter-btn').click(), onListing);
  bind('hidden', () => listing.setHidden(!fe.classList.contains('show-hidden')), onListing);
  for (const v of ['details', 'list', 'tree', 'tiles', 'icons', 'gallery']) {
    bind('view-' + v, () => listing.setView(v), onListing);
  }
  const { sortBy } = listing;
  bind('sort-name', () => sortBy('name'), onListing);
  bind('sort-date', () => sortBy('date'), onListing);
  bind('sort-size', () => sortBy('size'), onListing);
  bind('sort-type', () => sortBy('type'), onListing);
  bind('sort-rev', () => sortBy(ls.sort.col ?? 'name'), onListing);
  const GROUPS: GroupMode[] = ['none', 'folders-first', 'files-first', 'ext', 'type'];
  bind('group', () => {
    const { sort, group } = listing.order();
    const next = GROUPS[(GROUPS.indexOf(group) + 1) % GROUPS.length];
    listing.setOrder(sort, next);
    toast(`Grouping: ${next.replace('-', ' ')}`);
  }, onListing);
  // Bigger means fewer, larger items with less detail on each.
  bind('zoom-in', () => listing.setDensity(listing.density() - 1), onListing);
  bind('zoom-out', () => listing.setDensity(listing.density() + 1), onListing);
  bind('zoom-reset', () => listing.setDensity(3), onListing);

  // The palette opens this page's file or folder in another app, or runs one of the person's commands on it.
  addPaletteSource(() => {
    const path = app.fileMode ? app.rawPath : app.folderPath;
    const cmds = ownCommands(app.settings);
    return [
      ...showContentsRow(cmds, path, !app.fileMode, toast), ...APPS.map(a => ({ title: a.label, sub: 'this page', group: 'Open with', icon: UI_ICON.external, run: () => runOpenWith('ow:' + a.id, path, cmds, toast) })),
      ...cmds.flatMap((c, i) => !app.fileMode && c.filesOnly ? [] : [{ title: c.name, sub: `${c.cmd} on this page`, group: 'Open with', icon: UI_ICON.terminal, run: () => runOpenWith('ow:#' + i, path, cmds, toast) }]),
    ];
  });
  // The palette also goes to anything in this folder.
  addPaletteSource(() => onListing() ? ls.all.filter(en => !en.isParent && listing.sel.entryShown(en)).slice(0, 400).map(en => ({
    title: en.name, path: fullPath(rawPath, en), sub: en.isDir ? 'folder here' : 'file here', group: 'This folder', icon: getIcon(en, app.iconRules),
    run: () => { go(en.href); },
    runAlt: () => { app.strip.open(fullPath(rawPath, en), true); toast(`Kept ${en.name} as a tab`); },
  })) : []);
}
