// The Tree view: folders open in place, and a search of the folders below shows
// its matches under the folders that lead to them.
import type { App } from './app';
import { el } from './el';
import { emptyHtml } from './empty-state';
import { DISCLOSE, getIcon } from './icons';
import type { ListingState, TreeFolds } from './listing';
import { marked } from './marked';
import { flow } from './motion';
import type { NameMatches } from './name-match';
import { renderHitSnippet } from './render';
import { applyFilter, applySort } from './sort-filter';
import { dirsFirstPref, flagPref } from './storage';
import { initTree, nestMatches, ROW_CAP } from './tree';
import type { Entry } from './types';
import { esc } from './utils';

/** Whether a filter typed in the Tree view looks in every folder below and opens the ones that hold a match. */
export const treeReachPref = flagPref('bfb-tree-reach-v1', true);

/** `reachChanged` runs when a filter should start or stop looking in the folders below. */
export function listingTree(app: App, ls: ListingState, o: { rootUrl: string; top: Entry[]; names: NameMatches; applyAll(): void; paintSel(): void; reachChanged(): void }) {
  const { fe, toast } = app, { names, applyAll, paintSel } = o;
  const tree = initTree({
    rootUrl: o.rootUrl, top: o.top, hiddenShown: () => fe.classList.contains('show-hidden'),
    redraw: () => { if (fe.dataset.view === 'tree') redrawTree(); },
    read: () => { if (ls.filter.regex && ls.filter.q) names.refresh(); },
  });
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
      rows.push(`<div class="row fe-tree-row${en.isHidden ? ' dotfile' : ''}${en.isParent ? ' par' : en.isDir ? ' dir' : ''}" data-idx="${idx}" style="--depth:${depth}">
        ${en.isDir && !en.isParent ? `<button class="fe-tree-toggle" aria-label="${expanded ? 'Collapse' : 'Expand'} ${esc(name)}" aria-expanded="${expanded}">${DISCLOSE}</button>` : '<span class="fe-tree-spacer"></span>'}
        <a href="${esc(en.href)}" class="fe-tree-link" title="${esc(name)}${en.isDir && !en.isParent ? ' · double-click opens it' : ''}">${getIcon(en, app.iconRules)}<span class="fe-nm">${en.isParent ? esc(name) : marked(name, names.spots(name))}</span></a>${hit ? `<span class="badge fe-find-badge">${hit.count}</span>${renderHitSnippet(hit)}` : ''}
      </div>`);
      if (!en.isDir || !expanded) return;
      const inFound = found?.get(en.name);
      const children = inFound ?? tree.inside(en);
      if (children === 'loading') { rows.push(emptyHtml('loading', 'Loading…', { inline: true, indent: depth + 1 })); return; }
      if (children === 'failed') { rows.push(emptyHtml('failed', 'This folder could not be read', { inline: true, hint: 'Collapse and expand it to try again', indent: depth + 1 })); return; }
      if (!children.length) rows.push(emptyHtml('empty', 'Empty folder', { inline: true, indent: depth + 1 }));
      for (const child of applySort(inFound || found ? children : applyFilter(children, ls.filter, names.set()), ls.sort, dirsFirstPref.get())) {
        if (found || !ls.contentHits || ls.contentHits.has(child.href) || child.isDir) add(child, depth + 1);
      }
    };
    parent.forEach(en => add(en, 0));
    (found ? applySort(found.get('') ?? [], ls.sort, dirsFirstPref.get()) : entries).forEach(en => add(en, 0));
    flow(el('fe-tree'), '.fe-tree-row', r => r.querySelector<HTMLAnchorElement>('a')?.href, () => { el('fe-tree').innerHTML = rows.join(''); });
  }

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
    setReach(on) { treeReachPref.set(on); o.reachChanged(); },
  };
  el('fe-tree').addEventListener('click', e => {
    const toggle = (e.target as HTMLElement).closest<HTMLButtonElement>('.fe-tree-toggle');
    const en = toggle && ls.visible[Number(toggle.closest<HTMLElement>('[data-idx]')!.dataset.idx)];
    if (!en) return;
    e.preventDefault(); e.stopPropagation();
    folds.toggle(en);
  });
  return {
    folds, known: () => tree.known(), stop: () => tree.stop(),
    /** Draw the tree; `deep` is everything read below when a search of it is on. */
    draw(entries: Entry[], parent: Entry[], deep: Entry[] | null): void {
      ls.visible = [];
      found = deep ? nestMatches(entries, deep) : null;
      if (!found) turned.clear();
      renderTree(entries, parent);
    },
  };
}
