// What is selected in the listing: one row, several, or a range, shown on every
// row drawn and named in the foot. `selSet` holds every selected index of
// `ls.visible`, `selIdx` the lead, which is the one keys move from.
import type { App } from './app';
import { el, els } from './el';
import type { ListingState, Selection } from './listing';
import { canPreview, openPreview, previewEntry } from './preview';
import { stepPreview } from './preview-files';
import { selectionRange } from './selection';
import { textPref } from './storage';
import { copyToClipboard, fmtSize, fullPath } from './utils';

/** `reach` brings a row into a list that draws only part of itself; `filling` says tiles are still being drawn. */
export function listingSelection(app: App, ls: ListingState, o: { reach(i: number): void; filling(): boolean }) {
  const { fe, toast, rawPath } = app;
  // This Chrome tab remembers the selected row of each folder, by name.
  const leadPref = textPref('bfb-lead:' + rawPath, '', 'tab');
  let leadRestored = false;
  let leadWaits = false;
  const sel: Selection = {
    entryShown: en => !en.isHidden || fe.classList.contains('show-hidden'),
    selectable: i => { const en = ls.visible[i]; return !!en && !en.isParent && sel.entryShown(en); },
    setSel(i) {
      ls.selSet.clear();
      ls.selIdx = i; ls.anchor = i;
      if (i >= 0) ls.selSet.add(i);
      paintSel(); scrollToLead();
      // The Gallery view's stage follows the lead.
      document.dispatchEvent(new CustomEvent('bfb-lead'));
    },
    toggleSel(i) {
      if (ls.selSet.has(i)) ls.selSet.delete(i); else ls.selSet.add(i);
      ls.selIdx = i; ls.anchor = i;
      paintSel();
    },
    rangeSel(target) {
      const a = ls.anchor >= 0 ? ls.anchor : target;
      ls.selSet.clear();
      selectionRange(a, target).filter(sel.selectable).forEach(i => ls.selSet.add(i));
      ls.selIdx = target;
      paintSel(); scrollToLead();
    },
    pickSel(list) {
      ls.selSet.clear();
      list.filter(sel.selectable).forEach(i => ls.selSet.add(i));
      ls.selIdx = ls.anchor = list.length ? list[list.length - 1] : -1;
      paintSel();
    },
    selectAll() {
      ls.selSet.clear();
      for (let i = 0; i < ls.visible.length; i++) if (sel.selectable(i)) ls.selSet.add(i);
      if (ls.selSet.size && ls.selIdx < 0) ls.selIdx = [...ls.selSet][0];
      paintSel();
    },
    moveSel(step) {
      let i = ls.selIdx;
      for (let n = 0; n < ls.visible.length; n++) {
        i += step;
        if (i < 0 || i >= ls.visible.length) return;
        if (sel.entryShown(ls.visible[i])) { sel.setSel(i); return; }
      }
    },
    copySelection() { sel.copyPaths([...ls.selSet].sort((a, b) => a - b).map(i => ls.visible[i])); },
    copyPaths(list) {
      const paths = list.map(en => fullPath(rawPath, en));
      if (!paths.length) return;
      copyToClipboard(paths.join('\n')).then(() => toast(`Copied ${paths.length} path${paths.length !== 1 ? 's' : ''}`));
    },
    around(en) {
      const files = ls.visible.filter(x => sel.entryShown(x) && canPreview(x));
      return { files, at: files.findIndex(x => x === en || x.href === en.href) };
    },
    tryPreview(en) {
      if (canPreview(en)) { sel.setSel(ls.visible.indexOf(en)); openPreview(en); }
      else if (en.isDir || en.isParent) toast('Folders have no preview. Press Enter to open');
      else toast('No preview for this file type');
    },
    previewStep(step) {
      const open = previewEntry();
      if (open && stepPreview(open, step < 0 ? -1 : 1)) return;
      let i = ls.selIdx;
      for (let n = 0; n < ls.visible.length; n++) {
        i += step;
        if (i < 0 || i >= ls.visible.length) return;
        const en = ls.visible[i];
        if (sel.entryShown(en) && canPreview(en)) { sel.setSel(i); openPreview(en); return; }
      }
    },
  };
  // The folder's count stands in the bar and in the foot; while both say the same, the bar's copy steps aside.
  const countOnce = () => { const c = el('fe-count'); c.toggleAttribute('data-twice', c.textContent === el('fe-status-text').textContent); };
  function paintSel(): void {
    // Walk the drawn rows, not the selection: a select-all on a big folder
    // would otherwise run one query per selected entry.
    els<HTMLElement>('#fe-scroll [data-idx]').forEach(x => x.classList.toggle('selected', ls.selSet.has(Number(x.dataset.idx))));
    if (leadRestored) leadPref.set(ls.selIdx >= 0 ? ls.visible[ls.selIdx]?.name ?? '' : '');
    const t = el('fe-status-text');
    if (ls.selSet.size > 1) {
      t.textContent = `${ls.selSet.size} selected`;
    } else {
      const en = ls.selIdx >= 0 ? ls.visible[ls.selIdx] : null;
      t.textContent = en && !en.isParent
        ? (en.isDir ? `${en.name}/` : `${en.name} · ${fmtSize(en.rawBytes)}`)
        : app.fileMode ? '' : ls.baseStatus;   // a file page's facts live in #fe-status-meta
    }
    countOnce();
  }
  function scrollToLead(): void {
    if (ls.selIdx < 0) return;
    // The column headers stay on top of the rows, so a row scrolled "into view"
    // must stop below them.
    el('fe-scroll').style.setProperty('--fe-th-h', `${document.querySelector('#fe-table thead')?.getBoundingClientRect().height ?? 0}px`);
    // A row outside the drawn window is scrolled to first, then drawn.
    o.reach(ls.selIdx);
    const drawn = els(`#fe-scroll [data-idx="${ls.selIdx}"]`);
    if (!drawn.length && o.filling()) leadWaits = true;
    drawn.forEach(x => { if (x.offsetParent) x.scrollIntoView({ block: 'nearest' }); });
  }
  return {
    sel, paint: paintSel, countOnce,
    /** The row to select on a draw: the one this tab had here before (Back lands on it), then none, so a sort or a filter starts clear. */
    firstLead(): number {
      if (leadRestored) return -1;
      leadRestored = true;
      const name = leadPref.get();
      return name ? ls.visible.findIndex(e => e.name === name) : -1;
    },
    /** The rows are about to be drawn again. */
    drawing(): void { leadWaits = false; },
    /** More tiles are in place. A jump made during the fill may have picked one not drawn yet. */
    filled(): void { paintSel(); if (leadWaits) { leadWaits = false; scrollToLead(); } },
  };
}
