// A sheet that names buttons the page already has, for screens with no room to
// show them all. Choosing a row presses its button.
import { closeLayer, openLayer } from './layer';
import { esc } from './utils';

export interface SheetRow { label: string; from: HTMLElement; icon?: string }

/** Open a sheet of the page's own buttons, each as a named row. */
export function buttonSheet(anchor: HTMLElement, rows: SheetRow[], place: 'above' | 'below' = 'above'): void {
  const menu = document.createElement('div');
  menu.className = 'fe-ctx';
  menu.dataset.hand = '';   // rows a thumb can hit
  menu.innerHTML = rows.map((r, i) => `<div class="row fe-ctx-item${r.from.matches('.on,[aria-pressed="true"],[aria-checked="true"]') ? ' on' : ''}" role="menuitem" data-at="${i}">${r.icon ?? r.from.querySelector('svg')?.outerHTML ?? ''}<span>${esc(r.label)}</span></div>`).join('');
  openLayer(menu, { kind: 'popover', anchor, role: 'menu', group: 'menu', place, align: place === 'below' ? 'end' : undefined });
  menu.addEventListener('click', e => {
    const at = (e.target as HTMLElement).closest<HTMLElement>('[data-at]')?.dataset.at;
    if (!at) return;
    closeLayer(menu, 'pick');
    rows[Number(at)].from.click();
  });
}

/** Rows for the buttons that are on the page now, by id. */
export const rowsOf = (l: [string, string][]): SheetRow[] => l.flatMap(([id, label]) => { const from = document.getElementById(id); return from && !from.hidden ? [{ label, from }] : []; });
