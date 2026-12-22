// Drag handles on the Details headers. Once any width is set, Modified (which
// has no handle) takes whatever room is left, so a drag sticks both ways;
// double-click a handle to give a column its default back.
import { el, els } from './el';
import { resizable } from './resize';
import { getColWidths, saveColWidths } from './storage';

export function columnWidths(): void {
  const MIN_W = 48, LAST_MIN = 110;   // room for a date like "Oct 20, 2026"
  const lastTh = el('fe-table').querySelector<HTMLElement>('thead th.c-dt')!;
  const applyWidths = () => {
    const w = getColWidths();
    els('thead th[data-ck]').forEach(th => { const px = w[th.dataset.ck!]; th.style.width = px ? px + 'px' : ''; });
    lastTh.style.width = Object.keys(w).length ? 'auto' : '';
  };
  applyWidths();
  // A width saved in a wider window (or before there was a limit) can leave
  // no room for the rest; start over rather than show only Name.
  if (el('fe-table').offsetWidth && lastTh.offsetWidth < LAST_MIN) { saveColWidths({}); applyWidths(); }
  els('.fe-col-rz').forEach(handle => {
    handle.title = 'Drag to resize · double-click to reset';
    const th = handle.closest<HTMLElement>('th')!;
    const key = th.dataset.ck!;
    // The last column gives up its room, down to its own minimum.
    let maxW = Infinity;
    resizable(handle, {
      axis: 'x', label: `Resize the ${th.textContent?.trim() || 'column'} column`,
      size: () => { maxW = th.offsetWidth + Math.max(0, lastTh.offsetWidth - LAST_MIN); lastTh.style.width = 'auto'; return { w: th.offsetWidth, h: 0 }; },
      apply: w => { th.style.width = Math.min(maxW, Math.max(MIN_W, w)) + 'px'; },
      reset: () => { const widths = getColWidths(); delete widths[key]; saveColWidths(widths); applyWidths(); },
      commit: () => { if (!th.style.width || th.style.width === 'auto') return; const widths = getColWidths(); widths[key] = parseFloat(th.style.width); saveColWidths(widths); },
    });
  });
}
