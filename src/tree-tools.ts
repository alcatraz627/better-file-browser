// The Tree view's buttons: open everything, shut everything, open a few levels,
// and let the filter open what it finds. The toolbar shows them beside the view
// switch, and the right-click menu shows them along its top.
import { line, UI_ICON } from './control-icons';
import { keyCap } from './key-overrides';
import { openLayer } from './layer';
import type { Listing } from './listing';
import type { Entry } from './types';

const ICON = {
  open: line('<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>'),
  close: line('<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>'),
  levels: line('<path d="M8 5h13M13 12h8M13 19h8"/><path d="M3 10a2 2 0 0 0 2 2h3"/><path d="M3 5v12a2 2 0 0 0 2 2h3"/>'),
  reach: line('<path d="M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1"/><path d="m21 21-1.9-1.9"/><circle cx="17" cy="17" r="3"/>'),
};
const REACH = 'Filter opens the folders that hold a match (v f)';
const btn = (tool: string, face: string, title: string, more = '') =>
  `<button type="button" class="btn" data-icon data-tree="${tool}" title="${title}" aria-label="${title}"${more}>${face}</button>`;

/** The buttons for the toolbar. */
export const treeBarHtml = (reach: boolean): string =>
  btn('open', ICON.open, 'Expand all (⇧→)') + btn('close', ICON.close, 'Collapse all (⇧←)')
  + btn('levels', ICON.levels, 'Expand to a level (v 1 to 9)', ' aria-haspopup="menu" aria-expanded="false"')
  + btn('reach', ICON.reach, REACH, ` aria-pressed="${reach}"`);

/** The same for a menu, where the levels are one press each. `inside` is set when they act below one folder. */
export const treeMenuHtml = (reach: boolean, inside: boolean): string =>
  btn('open', ICON.open, inside ? 'Expand everything in it' : 'Expand all') + btn('close', ICON.close, inside ? 'Collapse everything in it' : 'Collapse all')
  + '<span class="bar-sep" aria-hidden="true"></span>'
  + [1, 2, 3].map(n => btn(`l${n}`, String(n), `Expand ${n} level${n > 1 ? 's' : ''}`)).join('')
  + '<span class="bar-sep" aria-hidden="true"></span>' + btn('reach', ICON.reach, REACH, ` aria-pressed="${reach}"`);

/** Do what a button says. */
export function runTreeTool(listing: Listing, from: HTMLElement, under?: Entry): void {
  const { tree } = listing, tool = from.dataset.tree!;
  if (tool === 'open') tree.openAll(under);
  else if (tool === 'close') tree.closeAll(under);
  else if (tool === 'reach') {
    tree.setReach(!tree.reach());
    document.querySelectorAll('[data-tree="reach"]').forEach(b => b.setAttribute('aria-pressed', String(tree.reach())));
  } else if (tool === 'levels') {
    const menu = document.createElement('div');
    menu.className = 'fe-ctx';
    menu.innerHTML = [1, 2, 3, 4, 5].map(n => `<div class="row fe-ctx-item" role="menuitem" data-n="${n}">${UI_ICON.contents}<span>${n} level${n > 1 ? 's' : ''}</span>${keyCap('tree-levels', 'fe-ctx-key', 'span', n)}</div>`).join('');
    const layer = openLayer(menu, { kind: 'popover', anchor: from, align: 'end', role: 'menu', group: 'menu', label: 'Expand to a level' });
    menu.addEventListener('click', e => {
      const n = (e.target as Element).closest<HTMLElement>('[data-n]')?.dataset.n;
      if (!n) return;
      layer.close('pick');
      tree.openLevels(Number(n), under);
    });
  } else tree.openLevels(Number(tool.slice(1)), under);
}
