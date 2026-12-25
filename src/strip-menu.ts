// The strip's two menus: what can be done with a tab, and the list of them all.
import { UI_ICON } from './control-icons';
import { icoFolder, icoPath, PI } from './icons';
import { currentKeys, keyCap } from './key-overrides';
import { openLayer, type Layer } from './layer';
import { copyPhoneLink } from './phone';
import { isSaved, toggleSavedWithUndo } from './storage';
import type { StripHost } from './strip';
import type { Tab } from './tabs';
import { copyToClipboard, esc } from './utils';

export interface TabMenuHost {
  find(id: string): Tab | undefined;
  go(id: string): void; close(id: string): void; pin(id: string): void;
  closeOthers(id: string): void; closeRight(id: string): void;
}

export function tabMenu(host: StripHost, o: TabMenuHost) {
  const { el, toast } = host;
  const menu = document.createElement('div');
  menu.className = 'fe-ctx fe-tab-menu';
  let layer: Layer | null = null;
  const closeMenu = () => layer?.close('pick');
  // Right-click on any tab opens its menu; a pinned tab has no "…" button,
  // so this is how it reaches Copy path, Save, Unpin and Close others.
  el.addEventListener('contextmenu', e => {
    const a = (e.target as Element).closest<HTMLElement>('.fe-tab[data-id]');
    const t = a && o.find(a.dataset.id!);
    if (!t) return;
    e.preventDefault();
    openMenu(t, a!);
  });
  function openMenu(t: Tab, anchor: HTMLElement): void {
    const saved = isSaved(t.path);
    menu.innerHTML = [
      `<div class="row fe-ctx-item" data-act="copy">${UI_ICON.copyPath}<span>Copy path</span></div>`,
      `<div class="row fe-ctx-item" data-act="phone">${UI_ICON.phone}<span>Copy link</span></div>`,
      `<div class="row fe-ctx-item" data-act="save">${PI.bm}<span>${saved ? 'Unsave' : 'Save'}</span></div>`,
      host.openInTerminal ? `<div class="row fe-ctx-item" data-act="term">${UI_ICON.terminal}<span>Open in terminal</span></div>` : '',
      `<div class="row fe-ctx-item" data-act="pin">${UI_ICON.pin}<span>${t.pinned ? 'Unpin' : 'Pin'}</span>${keyCap('tab-pin', 'fe-ctx-key', 'span')}</div>`,
      `<div class="fe-ctx-sep"></div>`,
      `<div class="row fe-ctx-item" data-act="close">${UI_ICON.close}<span>Close</span>${keyCap('tab-close', 'fe-ctx-key', 'span')}</div>`,
      `<div class="row fe-ctx-item" data-act="others">${UI_ICON.stack}<span>Close others</span></div>`,
      `<div class="row fe-ctx-item" data-act="right">${UI_ICON.next}<span>Close to the right</span></div>`,
    ].join('');
    menu.dataset.id = t.id;
    layer = openLayer(menu, { kind: 'popover', anchor, role: 'menu', group: 'menu' });
  }
  menu.addEventListener('click', e => {
    const item = (e.target as HTMLElement).closest<HTMLElement>('.fe-ctx-item');
    closeMenu();
    if (item?.dataset.go) { o.go(item.dataset.go); return; }
    const t = o.find(menu.dataset.id ?? '');
    if (!item || !t) return;
    const act = item.dataset.act;
    if (act === 'copy') void copyToClipboard(t.path).then(ok => toast(ok ? 'Copied path' : 'Copy failed'));
    else if (act === 'phone') void copyPhoneLink(t.path, toast);
    else if (act === 'save') toggleSavedWithUndo(t.path, t.label, toast, () => host.onSavedChange?.());
    else if (act === 'term') host.openInTerminal?.(t.kind === 'file' ? t.path.replace(/\/[^/]*$/, '') || '/' : t.path);
    else if (act === 'pin') o.pin(t.id);
    else if (act === 'close') o.close(t.id);
    else if (act === 'others') o.closeOthers(t.id);
    else if (act === 'right') o.closeRight(t.id);
  });
  // Every tab, with the key that jumps to it.
  function list(all: Tab[], labels: string[], here: string, anchor: HTMLElement): void {
      // The jump key as it is now, such as "e " from "e 1…9".
      const jump = currentKeys('tab-jump')[0]?.replace('1…9', '') ?? '';
      menu.innerHTML = all.map((t, i) => `<div class="row fe-ctx-item${t.id === here ? ' on' : ''}" data-go="${esc(t.id)}">`
        + `${t.kind === 'file' ? icoPath(t.path) : icoFolder(t.label)}<span>${esc(labels[i] ?? t.label)}</span>${i < 9 && t.id && jump ? `<kbd>${esc(jump)}${i + 1}</kbd>` : ''}</div>`).join('');
      menu.dataset.id = '';
      layer = openLayer(menu, { kind: 'popover', anchor, align: 'end', role: 'menu', group: 'menu' });
  }
  return { open: openMenu, list };
}
