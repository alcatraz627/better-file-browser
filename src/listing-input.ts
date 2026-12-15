// Pointer and keyboard input for the listing: the click model on rows and
// tiles, the row hover tip, the context menu, and the page's keydown router
// (dialog and preview keys first, then listing keys, then the strip's).
import type { App } from './app';
import type { Listing } from './listing';
import { el } from './el';
import { APPS, openWithItems, ownCommands, runOpenWith } from './open-with';
import { esc, fullPath, copyToClipboard } from './utils';
import { copyPhoneLink } from './phone';
import { copyWithCheck } from './copy-done';
import { openPreview, closePreview, isPreviewOpen, canPreview, previewEntry, keepPreviewedAsTab, hasText, canAsk, copyContents, askAbout } from './preview';
import { setPreviewFiles } from './preview-files';
import { bind, addPaletteSource } from './commands';
import { openLayer, raise, topmost, type Layer } from './layer';
import { getSortConfig, getGroupMode, isSaved, toggleSavedWithUndo, textPref } from './storage';
import { askRename } from './doc-keep';
import { getIcon, PI } from './icons';
import { UI_ICON } from './control-icons';
import type { SortConfig, GroupMode } from './types';
import { go, reload } from './nav';
import { listingShown } from './main-surface';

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
  // The anchor keeps its href so middle click reaches Chrome.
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
      if (en) openEntryMenu(en, { x: r.left, y: r.bottom }, more.closest<HTMLElement>('[data-idx]')!);
      return;
    }
    const btn = (e.target as HTMLElement).closest<HTMLElement>('.fe-act-btn');
    if (btn) { e.preventDefault(); e.stopPropagation(); copyText(btn.dataset.copy || '', btn); return; }
    const en = entryAt(e);
    if (!en) return;
    const i = ls.visible.indexOf(en);
    e.preventDefault();
    if (en.isParent) { go(en.href); return; }
    if (selecting()) { if (sel.selectable(i)) { sel.toggleSel(i); selCount(); } return; }
    if (e.altKey) { app.strip.open(fullPath(rawPath, en), true); return; }
    if (e.shiftKey || e.metaKey || e.ctrlKey) {
      if (!sel.selectable(i)) return;
      if (e.shiftKey && (e.metaKey || e.ctrlKey)) sel.rangeSel(i); else sel.toggleSel(i);
      return;
    }
    // In the Gallery a click picks the thumbnail for the stage, folders too; a double-click opens it.
    const gallery = fe.dataset.view === 'gallery';
    if (en.isDir && !gallery) { go(en.href); return; }
    if (!sel.selectable(i)) return;
    sel.setSel(i);
    if (gallery) return;
    if (!canPreview(en) || app.settings.clickOpens === 'go') { go(en.href); return; }
    // The panel waits out the double-click interval, or its scrim would
    // swallow the second click that means go; dblclick below does the going.
    if (lookTimer) clearTimeout(lookTimer);
    if (e.detail > 1) return;
    lookTimer = setTimeout(() => { lookTimer = null; openPreview(en); }, 220);
  });
  scroll.addEventListener('dblclick', e => {
    const en = entryAt(e);
    if (!en || (en.isDir && fe.dataset.view !== 'gallery') || en.isParent || e.altKey || e.shiftKey || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (lookTimer) { clearTimeout(lookTimer); lookTimer = null; }
    go(en.href);
  });
  // Middle click anywhere on a row opens a Chrome tab; on the name link the
  // anchor already does it natively.
  scroll.addEventListener('auxclick', e => {
    if (e.button !== 1 || (e.target as HTMLElement).closest('a')) return;
    const en = entryAt(e);
    if (!en) return;
    e.preventDefault();
    go(en.href, 'chrome-tab');
  });

  // Row hover tip, from each row's data-tip JSON.
  const tip = el('fe-tip');
  let tipTimeout: ReturnType<typeof setTimeout>;
  scroll.addEventListener('mousemove', e => {
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-tip]');
    if (!target) { hideTip(); return; }
    clearTimeout(tipTimeout);
    tipTimeout = setTimeout(() => showTip(target, e), 300);
  });
  scroll.addEventListener('mouseleave', hideTip);
  function showTip(target: HTMLElement, ev: MouseEvent): void {
    // While a menu or dialog is open, the row under the pointer is not what
    // the person is looking at; its card would cover the menu.
    if (topmost()) return;
    try {
      const d = JSON.parse(target.getAttribute('data-tip') ?? '{}');
      const iconHtml  = d.icon  ? `<span class="tip-icon">${d.icon}</span>` : '';
      const linesHtml = (d.lines || []).map((l: string) => `<div class="tip-line">${esc(l)}</div>`).join('');
      const warnHtml  = d.warn  ? `<div class="tip-warn">⚠ ${esc(d.warn)}</div>` : '';
      tip.innerHTML = `<div class="tip-header">${iconHtml}<span class="tip-name">${esc(d.name || '')}</span></div>${linesHtml}${warnHtml}`;
    } catch {
      tip.innerHTML = `<div class="tip-name">${esc(target.getAttribute('data-tip') ?? '')}</div>`;
    }
    raise(tip);
    tip.classList.add('show');
    positionTip(ev);
  }
  function hideTip(): void { clearTimeout(tipTimeout); tip.classList.remove('show'); }
  document.addEventListener('mousemove', e => { if (tip.classList.contains('show')) positionTip(e); });
  function positionTip(e: MouseEvent): void {
    const vw = window.innerWidth, vh = window.innerHeight;
    const tw = tip.offsetWidth || 280, th = tip.offsetHeight || 100;
    let x = e.clientX + 14, y = e.clientY + 14;
    if (x + tw > vw - 8) x = e.clientX - tw - 10;
    if (y + th > vh - 8) y = e.clientY - th - 10;
    tip.style.left = x + 'px';
    tip.style.top  = y + 'px';
  }

  // Context menu on a row or tile.
  const ctxMenu = document.createElement('div');
  ctxMenu.id = 'fe-ctx';
  let ctx: Layer | null = null;
  // The files the open menu is about, kept for as long as it is open: the rows can be sorted, filtered or added to under it.
  let about: Entry[] = [];
  scroll.addEventListener('contextmenu', e => {
    const en = entryAt(e);
    hideTip();
    if (!en || en.isParent) return;
    e.preventDefault();
    openEntryMenu(en, { x: e.clientX, y: e.clientY }, (e.target as HTMLElement).closest<HTMLElement>('[data-idx]')!);
  });
  function openEntryMenu(en: Entry, point: { x: number; y: number }, origin: HTMLElement): void {
    const idx = ls.visible.indexOf(en);
    if (idx < 0 || en.isParent) return;
    hideTip();
    // Right-clicking inside an existing multi-selection keeps it (bulk menu);
    // otherwise the click single-selects the row under the cursor.
    const multi = ls.selSet.size > 1 && ls.selSet.has(idx);
    if (!multi) sel.setSel(idx);
    about = multi ? [...ls.selSet].sort((a, b) => a - b).map(i => ls.visible[i]) : [en];
    ctxMenu.innerHTML = multi
      ? [
          `<div class="row fe-ctx-item" data-act="cp-paths">${UI_ICON.copy}<span>Copy ${ls.selSet.size} paths</span></div>`,
          `<div class="row fe-ctx-item" data-act="cp-names">${UI_ICON.copy}<span>Copy ${ls.selSet.size} names</span></div>`,
        ].join('')
      : [
          canPreview(en) ? `<div class="row fe-ctx-item" data-act="pv">${UI_ICON.eye}<span>Preview</span><span class="fe-ctx-key">Space</span></div>` : '',
          `<div class="row fe-ctx-item" data-act="cp-path">${UI_ICON.copy}<span>Copy path</span><span class="fe-ctx-key">y</span></div>`,
          `<div class="row fe-ctx-item" data-act="cp-name">${UI_ICON.copy}<span>Copy name</span><span class="fe-ctx-key">⇧Y</span></div>`,
          `<div class="row fe-ctx-item" data-act="cp-phone">${UI_ICON.phone}<span>Copy link</span></div>`,
          hasText(en) ? `<div class="row fe-ctx-item" data-act="cp-text">${UI_ICON.copy}<span>Copy contents</span></div>` : '',
          `<div class="row fe-ctx-item" data-act="keep">${UI_ICON.tab}<span>Keep as tab</span><span class="fe-ctx-key">⌥↩</span></div>`,
          canAsk(en) ? `<div class="row fe-ctx-item" data-act="ask">${UI_ICON.ai}<span>Ask</span></div>` : '',
          en.isDir ? '' : `<div class="row fe-ctx-item" data-act="rename">${UI_ICON.rename}<span>Rename</span><span class="fe-ctx-key">F2</span></div>`,
          `<div class="fe-ctx-sep"></div>`,
          `<div class="row fe-ctx-item" data-act="save">${PI.bm}<span>${isSaved(fullPath(rawPath, en)) ? 'Unsave' : 'Save'}</span></div>`,
          `<div class="row fe-ctx-item" data-act="term">${UI_ICON.terminal}<span>Open in terminal</span></div>`,
          `<div class="fe-ctx-sep"></div>`,
          openWithItems(ownCommands(app.settings), en.isDir),
        ].join('');
    ctx = openLayer(ctxMenu, { kind: 'popover', place: 'point', point, origin, role: 'menu', group: 'menu' });
  }
  ctxMenu.addEventListener('click', e => {
    const item = (e.target as HTMLElement).closest<HTMLElement>('.fe-ctx-item');
    if (!item) return;
    const en = about[0];
    ctx?.close('pick');
    if (!en) return;
    const fp = fullPath(rawPath, en);
    if      (item.dataset.act === 'pv')      openPreview(en);
    else if (item.dataset.act === 'cp-path') copyText(fp);
    else if (item.dataset.act === 'cp-phone') void copyPhoneLink(fp, app.toast);
    else if (item.dataset.act === 'cp-name') copyText(en.name);
    else if (item.dataset.act === 'cp-text') copyContents(en, toast);
    else if (item.dataset.act === 'keep')    { app.strip.open(fp, true); toast(`Kept ${en.name} as a tab`); }
    else if (item.dataset.act === 'ask')     askAbout(en);
    else if (item.dataset.act === 'term')    app.openInTerminal(en.isDir ? fp : rawPath);
    else if (item.dataset.act === 'rename')  renameRow(en);
    else if (item.dataset.act?.startsWith('ow:')) runOpenWith(item.dataset.act, fp, ownCommands(app.settings), toast);
    else if (item.dataset.act === 'save') toggleSavedWithUndo(fp, en.name, toast, () => app.refreshSaved());
    else if (item.dataset.act === 'cp-paths') sel.copyPaths(about);
    else if (item.dataset.act === 'cp-names') {
      const n = about.length;
      copyToClipboard(about.map(x => x.name).join('\n')).then(() => toast(`Copied ${n} names`));
    }
  });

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
  setPreviewFiles({ around: en => sel.around(en), show: en => sel.tryPreview(en) });
  bind('pv-step', key => sel.previewStep(key === '↑' || key === '←' || key === 'k' ? -1 : 1), () => isPreviewOpen());
  bind('open', () => { const en = lead(); if (en) go(en.href); }, () => onListing() && !!lead());
  bind('look', () => { const en = lead(); if (en) sel.tryPreview(en); }, () => onListing() && !!lead());
  bind('select-all', () => sel.selectAll(), onListing);
  bind('copy-paths', () => sel.copySelection(), () => onListing() && ls.selSet.size > 0);
  bind('pv-close', () => closePreview(), () => isPreviewOpen());
  bind('pv-open', () => { const en = previewEntry(); if (en) go(en.href); }, () => isPreviewOpen() && !!previewEntry());
  bind('pv-tab', () => keepPreviewedAsTab(), () => isPreviewOpen());
  bind('copy-name', () => { const en = lead(); if (en) copyText(en.name, rowBtn(en, 'fe-act-nm')); }, () => onListing() && !!lead());
  bind('menu', () => {
    const row = leadRow();
    if (!row) return;
    const r = row.getBoundingClientRect();
    openEntryMenu(lead()!, { x: r.left + 40, y: r.bottom }, row);
    ctxMenu.querySelector('.fe-ctx-item')?.classList.add('kb');
  }, () => onListing() && !!lead());
  const treeToggle = (open: boolean) => {
    const t = leadRow()?.querySelector<HTMLElement>('.fe-tree-toggle');
    if (t && (t.getAttribute('aria-expanded') === 'true') !== open) t.click();
  };
  bind('tree-open', () => treeToggle(true), () => onListing() && fe.dataset.view === 'tree' && !!lead()?.isDir);
  bind('tree-close', () => treeToggle(false), () => onListing() && fe.dataset.view === 'tree' && !!lead()?.isDir);
  bind('filter', () => {
    if (app.fileMode) return;
    const s = el<HTMLInputElement>('fe-search');
    s.focus({ preventScroll: true }); s.select();
  }, onListing);
  bind('filter-panel', () => el('fe-filter-btn').click(), onListing);
  bind('hidden', () => el('fe-hidden-btn').click(), onListing);
  for (const v of ['details', 'list', 'tree', 'tiles', 'icons', 'gallery']) {
    bind('view-' + v, () => document.querySelector<HTMLElement>(`#fe-view-group [data-v="${v}"]`)?.click(), onListing);
  }
  // The order shown now, which in a kept folder is its own, not the default.
  const cur = () => app.order?.() ?? { sort: getSortConfig(), group: getGroupMode() };
  const sortBy = (col: SortConfig['col']) => { const { sort: s, group } = cur(); app.setOrder({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }, group); };
  bind('sort-name', () => sortBy('name'), onListing);
  bind('sort-date', () => sortBy('date'), onListing);
  bind('sort-size', () => sortBy('size'), onListing);
  bind('sort-type', () => sortBy('type'), onListing);
  bind('sort-rev', () => { const { sort: s, group } = cur(); app.setOrder({ col: s.col ?? 'name', dir: s.dir === 'asc' ? 'desc' : 'asc' }, group); }, onListing);
  const GROUPS: GroupMode[] = ['none', 'folders-first', 'files-first', 'ext', 'type'];
  bind('group', () => {
    const { sort, group } = cur();
    const next = GROUPS[(GROUPS.indexOf(group) + 1) % GROUPS.length];
    app.setOrder(sort, next);
    toast(`Grouping: ${next.replace('-', ' ')}`);
  }, onListing);
  // Bigger means fewer, larger items with less detail on each.
  const detail = (to: (d: number) => number) => {
    const d = el<HTMLElement & { value: string }>('fe-density');
    d.value = String(Math.max(1, Math.min(5, to(Number(d.value)))));
    d.dispatchEvent(new Event('change'));
  };
  bind('zoom-in', () => detail(d => d - 1), onListing);
  bind('zoom-out', () => detail(d => d + 1), onListing);
  bind('zoom-reset', () => detail(() => 3), onListing);

  // The palette opens this page's file or folder in another app, or runs one of the person's commands on it.
  addPaletteSource(() => {
    const path = app.fileMode ? app.rawPath : app.folderPath;
    const cmds = ownCommands(app.settings);
    return [
      ...APPS.map(a => ({ title: a.label, sub: 'this page', group: 'Open with', icon: UI_ICON.external, run: () => runOpenWith('ow:' + a.id, path, cmds, toast) })),
      ...cmds.flatMap((c, i) => !app.fileMode && c.filesOnly ? [] : [{ title: c.name, sub: `${c.cmd} on this page`, group: 'Open with', icon: UI_ICON.terminal, run: () => runOpenWith('ow:#' + i, path, cmds, toast) }]),
    ];
  });
  // The palette also goes to anything in this folder.
  addPaletteSource(() => onListing() ? ls.all.filter(en => !en.isParent).slice(0, 400).map(en => ({
    title: en.name, sub: en.isDir ? 'folder here' : 'file here', group: 'This folder', icon: getIcon(en, app.iconRules),
    run: () => { go(en.href); },
    runAlt: () => { app.strip.open(fullPath(rawPath, en), true); toast(`Kept ${en.name} as a tab`); },
  })) : []);
}

type Entry = import('./types').Entry;
