// The right-click menu of files and folders: on a row, on several picked rows, on
// the empty part of a folder, and on a link to a file anywhere else on the page.
import type { App } from './app';
import { UI_ICON, VIEW_ICONS } from './control-icons';
import { el } from './el';
import { fileMenuHtml, MENU_ROWS } from './file-menu';
import { placeOf } from './file-links';
import { canTrash, moveToTrash } from './file-trash';
import { resolvePath } from './goto';
import { keyCap } from './key-overrides';
import { openLayer, type Layer } from './layer';
import type { Listing } from './listing';
import { ownCommands, ownItems, runOpenWith } from './open-with';
import { copyPhoneLink } from './phone';
import { askAbout, canAsk, canPreview, copyContents, hasText, openPreview } from './preview';
import { isSaved, toggleSavedWithUndo } from './storage';
import { runTreeTool, treeMenuHtml } from './tree-tools';
import type { Entry } from './types';
import { copyToClipboard, esc, fileHref, fullPath } from './utils';

/** The menu for several rows picked at once. */
const manyMenuHtml = (n: number, trash: boolean) => [
  `<div class="row fe-ctx-item" data-act="cp-paths">${UI_ICON.copy}<span>Copy ${n} paths</span>${keyCap('copy-paths', 'fe-ctx-key', 'span')}</div>`,
  `<div class="row fe-ctx-item" data-act="cp-names">${UI_ICON.copy}<span>Copy ${n} names</span></div>`,
  trash ? `<div class="fe-ctx-sep"></div><div class="row fe-ctx-item" data-act="trash">${UI_ICON.trash}<span>Move ${n} to Trash</span>${keyCap('list-trash', 'fe-ctx-key', 'span')}</div>` : '',
].join('');

export interface ListingMenuHost {
  entryAt(e: Event): Entry | null;
  hideTip(): void;
  copyText(text: string): void;
  renameRow(en: Entry): void;
}

export function listingMenu(app: App, listing: Listing, o: ListingMenuHost) {
  const { fe, toast, rawPath } = app, { ls, sel } = listing;
  // Context menu on a row or tile.
  const ctxMenu = document.createElement('div');
  ctxMenu.id = 'fe-ctx';
  let ctx: Layer | null = null;
  // The files the open menu is about, kept for as long as it is open: the rows can be sorted, filtered or added to under it.
  let about: Entry[] = [];
  el('fe-scroll').addEventListener('contextmenu', e => {
    const en = o.entryAt(e);
    o.hideTip();
    if (en?.isParent) return;
    e.preventDefault();
    const point = { x: e.clientX, y: e.clientY };
    if (en) openEntryMenu(en, point, (e.target as HTMLElement).closest<HTMLElement>('[data-idx]')!);
    else openFolderMenu(point);
  });
  // A link to a file or folder anywhere else (the sidebar, the path bar, Home, a document) has the same menu.
  // Selected words, text boxes and web links keep Chrome's.
  fe.addEventListener('contextmenu', async e => {
    const t = e.target as HTMLElement, a = t.closest<HTMLAnchorElement>('a[href]'), to = a && placeOf(a.href);
    if (e.defaultPrevented || !to || t.closest('input,textarea,[contenteditable="true"]') || getSelection()?.containsNode(a, true) && !getSelection()!.isCollapsed) return;
    e.preventDefault();
    const point = { x: e.clientX, y: e.clientY };
    // A document can name a folder without its slash; a name with an ending is taken as a file.
    const path = to.path.endsWith('/') || /\.[^./]+$/.test(to.path) ? to.path : await resolvePath(to.path) ?? to.path;
    openLinkMenu(path, point, a);
  });
  const leafOf = (path: string) => path.replace(/\/+$/, '').split('/').pop() || '/';
  const pathOf = (en: Entry) => placeOf(new URL(en.href, location.href).href)?.path ?? fullPath(rawPath, en);
  // One row of the file menu, or '' where it does not fit this file. Settings decides the order and what is hidden.
  const ROW = new Map(MENU_ROWS.map(r => [r.id, r]));
  const FITS: Record<string, (en: Entry) => boolean> = { pv: canPreview, 'cp-text': hasText, ask: canAsk, rename: en => !en.isDir && ls.visible.includes(en), trash: en => canTrash(en) && ls.visible.includes(en) };
  const APP_ROWS = new Set(['finder', 'zed', 'vscode']);
  const menuRow = (id: string, en: Entry): string => {
    if (id === 'own') return ownItems(ownCommands(app.settings), en.isDir);
    if (FITS[id] && !FITS[id](en)) return '';
    const r = ROW.get(id)!, label = id === 'save' && isSaved(pathOf(en)) ? 'Unsave' : r.label;
    return `<div class="row fe-ctx-item" data-act="${APP_ROWS.has(id) ? 'ow:' : ''}${id}">${r.icon}<span>${label}</span>${r.cmd && ls.visible.includes(en) ? keyCap(r.cmd, 'fe-ctx-key', 'span') : ''}</div>`;
  };
  function openEntryMenu(en: Entry, point: { x: number; y: number }, origin: HTMLElement, byKey = false): void {
    const idx = ls.visible.indexOf(en);
    if (idx < 0 || en.isParent) return;
    o.hideTip();
    // Right-clicking inside an existing multi-selection keeps it (bulk menu);
    // otherwise the click single-selects the row under the cursor.
    const multi = ls.selSet.size > 1 && ls.selSet.has(idx);
    if (!multi) sel.setSel(idx);
    about = multi ? [...ls.selSet].sort((a, b) => a - b).map(i => ls.visible[i]) : [en];
    const inTreeView = fe.dataset.view === 'tree' && !multi;
    ctxMenu.innerHTML = (inTreeView ? menuBar(treeMenuHtml(listing.tree.reach(), en.isDir)) : '') + (multi
      ? manyMenuHtml(ls.selSet.size, about.some(canTrash))
      : fileMenuHtml(app.settings, id => menuRow(id, en)));
    ctx = openLayer(ctxMenu, { kind: 'popover', place: 'point', point, origin, role: 'menu', group: 'menu' });
    if (byKey) ctxMenu.querySelector('.fe-ctx-item')?.classList.add('kb');
  }
  const menuBar = (html: string) => `<div class="fe-ctx-bar">${html}</div>`;
  /** The same menu for a path with no row here. */
  function openLinkMenu(path: string, point: { x: number; y: number }, origin: HTMLElement | null, top = ''): void {
    const en: Entry = { name: leafOf(path), href: fileHref(path), isDir: path.endsWith('/'), isParent: false, isHidden: false, rawBytes: -1, dateMs: NaN, dateStr: '' };
    about = [en];
    ctxMenu.innerHTML = top + fileMenuHtml(app.settings, id => menuRow(id, en));
    ctx = openLayer(ctxMenu, { kind: 'popover', place: 'point', point, origin, role: 'menu', group: 'menu' });
  }
  /** On the empty part of a folder: how it is shown, then what can be done with the folder itself. */
  function openFolderMenu(point: { x: number; y: number }): void {
    const view = fe.dataset.view;
    const views = VIEW_ICONS.map(v => `<button type="button" class="btn" data-icon data-view-to="${v.id}" aria-pressed="${v.id === view}" title="${v.label}" aria-label="${v.label}">${v.ico}</button>`).join('');
    openLinkMenu(app.folderPath.replace(/\/*$/, '/'), point, null,
      `<div class="sect fe-ctx-h" data-level="group">${esc(leafOf(app.folderPath))}</div>` + menuBar(views) + (view === 'tree' ? menuBar(treeMenuHtml(listing.tree.reach(), false)) : ''));
  }
  ctxMenu.addEventListener('click', e => {
    const tool = (e.target as HTMLElement).closest<HTMLElement>('[data-tree],[data-view-to]');
    if (tool) {
      const en = about[0];
      if (tool.dataset.tree === 'reach') { runTreeTool(listing, tool); return; }
      ctx?.close('pick');
      if (tool.dataset.viewTo) listing.setView(tool.dataset.viewTo);
      else runTreeTool(listing, tool, en?.isDir && ls.visible.includes(en) ? en : undefined);
      return;
    }
    const item = (e.target as HTMLElement).closest<HTMLElement>('.fe-ctx-item');
    if (!item) return;
    const en = about[0];
    ctx?.close('pick');
    if (!en) return;
    const fp = pathOf(en);
    if      (item.dataset.act === 'pv')      openPreview(en);
    else if (item.dataset.act === 'cp-path') o.copyText(fp);
    else if (item.dataset.act === 'cp-phone') void copyPhoneLink(fp, app.toast);
    else if (item.dataset.act === 'cp-name') o.copyText(en.name);
    else if (item.dataset.act === 'cp-text') copyContents(en, toast);
    else if (item.dataset.act === 'keep')    { app.strip.open(fp, true); toast(`Kept ${en.name} as a tab`); }
    else if (item.dataset.act === 'ask')     askAbout(en);
    else if (item.dataset.act === 'term')    app.openInTerminal(en.isDir ? fp : fp.slice(0, fp.lastIndexOf('/')) || '/');
    else if (item.dataset.act === 'rename')  o.renameRow(en);
    else if (item.dataset.act === 'trash')   void moveToTrash(app, listing, about);
    else if (item.dataset.act?.startsWith('ow:')) runOpenWith(item.dataset.act, fp, ownCommands(app.settings), toast);
    else if (item.dataset.act === 'save') toggleSavedWithUndo(fp, en.name, toast, () => app.refreshSaved());
    else if (item.dataset.act === 'cp-paths') sel.copyPaths(about);
    else if (item.dataset.act === 'cp-names') {
      const n = about.length;
      copyToClipboard(about.map(x => x.name).join('\n')).then(() => toast(`Copied ${n} names`));
    }
  });
  return { /** The menu of a row; opened by key, its first item is lit. */ open: openEntryMenu };
}
