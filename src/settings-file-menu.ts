// Settings, Tools, File menu: every row of the right-click menu as it stands
// there, with the lines between its sections. Rows and lines drag, a switch
// hides a row, and a line can be added or taken out.

import { el } from './el';
import { esc } from './utils';
import { PI } from './icons';
import { UI_ICON } from './control-icons';
import { switchHtml } from './controls';
import { saveSettings } from './storage';
import { MENU_ROWS, menuHidden, menuSections } from './file-menu';
import { reorderable } from './reorder';
import type { Settings } from './types';

type Toast = (msg: string, ms?: number, action?: { label: string; run: () => void }) => void;
const CUT = '-';
const grip = (name: string) => `<button type="button" class="fe-lens-grip" title="Drag, or Alt+arrow, to move" aria-label="Move ${esc(name)}">${PI.drag}</button>`;

/** Wires the File menu list once; call the returned function when Settings opens. */
export function initFileMenuSettings(settings: Settings, toast: Toast): () => void {
  const list = el('fe-st-menu-list');
  const label = new Map(MENU_ROWS.map(r => [r.id, r]));

  function render(): void {
    const off = menuHidden(settings);
    list.innerHTML = menuSections(settings).map(g => g.map(id => {
      const r = label.get(id)!, on = !off.has(id);
      return `<div class="fe-lens-row${on ? '' : ' off'}" data-row="${id}" draggable="true">
        ${grip(r.label)}
        <span class="fe-lens-ico" aria-hidden="true">${r.icon}</span>
        <span class="fe-lens-nm">${esc(r.label)}</span>
        ${switchHtml({ title: on ? 'In the menu' : 'Hidden', label: `Show ${r.label}`, checked: on, small: true, cls: 'fe-st-menu-on' })}
      </div>`;
    }).join('')).join(`<div class="fe-lens-row fe-menu-cut" data-row="${CUT}" draggable="true">
        ${grip('the line')}<span class="fe-menu-cut-ln"></span>
        <button type="button" class="btn fe-ibtn" data-icon data-size="sm" data-cut title="Remove the line" aria-label="Remove the line">${UI_ICON.close}</button>
      </div>`);
  }

  // The list as it stands on screen is what is saved.
  const save = () => {
    const sections: string[][] = [[]], hidden: string[] = [];
    list.querySelectorAll<HTMLElement>('.fe-lens-row').forEach(r => {
      const id = r.dataset.row!;
      if (id === CUT) { sections.push([]); return; }
      sections[sections.length - 1].push(id);
      if (r.classList.contains('off')) hidden.push(id);
    });
    settings.fileMenu = { sections: sections.filter(g => g.length), hidden };
    saveSettings(settings);
  };

  reorderable(list, { row: '.fe-lens-row', grip: '.fe-lens-grip', moved: save });
  list.addEventListener('change', e => {
    const t = e.target as HTMLInputElement;
    if (!t.classList.contains('fe-st-menu-on')) return;
    t.closest('.fe-lens-row')!.classList.toggle('off', !t.checked);
    t.title = t.checked ? 'In the menu' : 'Hidden';
    save();
  });
  list.addEventListener('click', e => {
    if (!(e.target as Element).closest('[data-cut]')) return;
    (e.target as Element).closest('.fe-lens-row')!.remove();
    save();
  });
  // A new line goes above the last row, where there is always room for one.
  el('fe-st-menu-line').addEventListener('click', () => {
    const groups = menuSections(settings), last = groups.reduce((a, g) => (g.length > a.length ? g : a), groups[0]);
    if (last.length < 2) return;
    const at = groups.indexOf(last), half = Math.ceil(last.length / 2);
    groups.splice(at, 1, last.slice(0, half), last.slice(half));
    settings.fileMenu = { sections: groups, hidden: [...menuHidden(settings)] };
    saveSettings(settings);
    render();
    list.querySelectorAll<HTMLElement>('.fe-menu-cut .fe-lens-grip')[at]?.focus();
  });
  el('fe-st-menu-reset').addEventListener('click', () => {
    const was = settings.fileMenu;
    if (!was) return;
    const put = (v: Settings['fileMenu']) => { settings.fileMenu = v; saveSettings(settings); render(); };
    put(undefined);
    toast('File menu reset', 8000, { label: 'Undo', run: () => put(was) });
  });
  return render;
}
