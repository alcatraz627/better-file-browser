// The Saved list: its rows and what each can do (rename, tags, remove, drag into
// order), the groups that fold, and the bookmark button for the page you are on.
import type { App } from './app';
import { UI_ICON } from './control-icons';
import { el, els } from './el';
import { errorText } from './errors';
import { inlineEdit } from './inline-edit';
import { openLayer, type Layer } from './layer';
import { flow, foldingTo, foldTo } from './motion';
import { openTagsMenu } from './note-meta-ui';
import type { Keep } from './notefmt';
import { samePlace, upsertPlace, renamePlace, movePlace, setTags, cycleTagColor } from './places';
import { renderSavedList } from './render';
import { savedCard } from './saved-card';
import { settleSave } from './saved-sync';
import { getSaved, saveSaved, removeSavedWithUndo, getTags, saveTags, getFoldedGroups, saveFoldedGroups } from './storage';

export interface SavedListHost {
  /** What the filter box asks of Saved, or '' when it filters something else. */
  query(): string;
  /** The list was drawn, so the tags offered above it may differ. */
  drawn(): void;
  /** One click opens a row and two rename it, so opening waits a moment. */
  afterClick: { run(go: () => void): void; cancel(): void };
}

export function savedList(app: App, o: SavedListHost) {
  const { rawPath, toast } = app;
  const svList = el('fe-sv-list');
  // Saved places found by looking inside them, with the name that matched.
  let svHits = new Map<string, string>();
  const card = savedCard(svList, rawPath);
  let dragSrc: HTMLElement | null = null;
  function syncStar(): void {
    const on = getSaved().some(p => samePlace(p.path, rawPath));
    const btn = el('fe-bm-btn');
    btn.classList.toggle('on', on);
    const what = app.fileMode ? 'file' : 'folder';
    btn.title = on ? `Remove this ${what} from Saved` : `Save this ${what}`;
    el('fe-bm-path').setAttribute('fill', on ? 'currentColor' : 'none');
  }
  function refreshSaved(): void {
    card.hide();
    flow(svList, '.fe-pl-item', r => r.dataset.path, () => { svList.innerHTML = renderSavedList(getSaved(), getTags(), rawPath, o.query(), foldedGroups(), svHits); });
    attachSavedEvents();
    syncStar();
    o.drawn();
  }

  const foldedGroups = getFoldedGroups;
  function attachSavedEvents(): void {
    // A folded tag group stays folded across pages.
    // A filter opens every group on its own; those opens are not the person's.
    els<HTMLDetailsElement>('details.fe-grp', svList).forEach(d => d.querySelector('summary')!.addEventListener('click', e => {
      if ((e.target as Element).closest('.fe-sv-dot')) return;
      e.preventDefault();
      const open = !(foldingTo(d) ?? d.open);
      if (!o.query()) {
        const folded = foldedGroups();
        if (open) folded.delete(d.dataset.tag!); else folded.add(d.dataset.tag!);
        saveFoldedGroups(folded);
      }
      foldTo(d, open, o => { d.open = o; });
    }));
    els('.fe-rm-btn', svList).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation(); e.preventDefault();
        removeSavedWithUndo(btn.dataset.path!, toast, refreshSaved);
      });
    });
    els('.fe-pl-label', svList).forEach(lbl => {
      lbl.addEventListener('dblclick', e => {
        e.preventDefault(); e.stopPropagation();
        o.afterClick.cancel();
        const path = lbl.closest<HTMLElement>('.fe-pl-item')!.dataset.path!;
        inlineEdit(lbl, refreshSaved, val => { if (val) saveSaved(renamePlace(getSaved(), path, val)); });
      });
    });
    els('.fe-tag-btn', svList).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation(); e.preventDefault();
        const item = btn.closest<HTMLElement>('.fe-pl-item')!;
        const path = item.dataset.path!;
        openTagsMenu(btn, getSaved().find(p => p.path === path)?.tags ?? [], tags => {
          saveSaved(setTags(getSaved(), path, tags));
          app.refreshSaved();
        });
      });
    });
    els('.fe-clash-btn', svList).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation(); e.preventDefault();
        const key = btn.dataset.key!;
        const menu = document.createElement('div');
        menu.className = 'fe-pmenu fe-clash-menu';
        menu.innerHTML = `<div class="fe-pm-lbl">Keep</div>
          <button class="btn" data-size="sm" data-keep="first" role="menuitem">${UI_ICON.file}The first version</button>
          <button class="btn" data-size="sm" data-keep="second" role="menuitem">${UI_ICON.file}The second version</button>
          <button class="btn" data-size="sm" data-keep="both" role="menuitem">${UI_ICON.copy}Both</button>`;
        let layer: Layer | null = null;
        menu.addEventListener('click', ev => {
          const k = (ev.target as HTMLElement).closest<HTMLElement>('[data-keep]')?.dataset.keep as Keep | undefined;
          if (!k) return;
          layer?.close('pick');
          void settleSave(key, k).then(() => toast('Settled'), err => toast(errorText(err, 'Settling the save')));
        });
        layer = openLayer(menu, { kind: 'popover', anchor: btn, role: 'menu', group: 'menu' });
      });
    });
    els('.fe-sv-dot', svList).forEach(dot => {
      dot.addEventListener('click', e => {
        e.stopPropagation(); e.preventDefault();
        saveTags(cycleTagColor(getTags(), dot.dataset.tag!));
        refreshSaved();
      });
    });
    els('.fe-pl-item', svList).forEach(item => {
      item.addEventListener('dragstart', e => {
        dragSrc = item; (e as DragEvent).dataTransfer!.effectAllowed = 'move';
        setTimeout(() => item.classList.add('dragging'), 0);
      });
      item.addEventListener('dragend', () => { dragSrc = null; item.classList.remove('dragging'); });
      item.addEventListener('dragover', e => { e.preventDefault(); item.classList.add('drag-over'); });
      item.addEventListener('dragleave', () => item.classList.remove('drag-over'));
      item.addEventListener('drop', e => {
        e.stopPropagation(); e.preventDefault();
        item.classList.remove('drag-over');
        const src = dragSrc;
        dragSrc = null;   // redrawing takes the row away before it can say the drag ended
        if (!src || src === item) return;
        saveSaved(movePlace(getSaved(), src.dataset.path!, item.dataset.path!));
        refreshSaved();
      });
    });
  }
  function addCurrentFolder(rename: boolean): void {
    const label = rawPath.split('/').filter(Boolean).pop() || '/';
    saveSaved(upsertPlace(getSaved(), { path: rawPath, label }));
    refreshSaved();
    toast('Saved');
    if (!rename) return;
    const fresh = els('.fe-pl-item', svList).find(i => samePlace(i.dataset.path!, rawPath));
    const lbl = fresh?.querySelector<HTMLElement>('.fe-pl-label');
    if (lbl) lbl.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
  }
  el('fe-sv-add').addEventListener('click', () => addCurrentFolder(true));
  el('fe-bm-btn').addEventListener('click', () => {
    if (getSaved().some(p => samePlace(p.path, rawPath))) removeSavedWithUndo(rawPath, toast, refreshSaved);
    else addCurrentFolder(false);
  });
  attachSavedEvents();
  syncStar();
  // One place up or down within its list or group, the keyboard's answer to dragging.
  function move(row: HTMLElement, dir: 1 | -1): void {
    const sibs = els<HTMLElement>('.fe-pl-item', row.parentElement!).filter(x => x.parentElement === row.parentElement);
    const at = sibs.indexOf(row), next = sibs[at + dir];
    if (!next) { toast(dir > 0 ? 'Already last' : 'Already first'); return; }
    const path = row.dataset.path!;
    saveSaved(movePlace(getSaved(), path, next.dataset.path!));
    refreshSaved();
    els<HTMLElement>('.fe-pl-item', svList).find(i => i.dataset.path === path)?.querySelector<HTMLElement>('.fe-si-link, .fe-si')?.focus();
  }
  return { refresh: refreshSaved, move, /** Draw the list with places found by looking inside them, by the name that matched. */ show(hits: Map<string, string>): void { svHits = hits; refreshSaved(); } };
}
