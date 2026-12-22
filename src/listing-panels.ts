// The two panels that fold open under the toolbar: sorting and grouping, and
// the filter bar. Esc closes them like every other panel.
import { el } from './el';
import { listingShown } from './main-surface';
import { foldingTo, foldTo } from './motion';

export function listingPanels(): void {
  const sgPanel = el('fe-sg-panel');
  const isOpen = (panel: HTMLElement) => foldingTo(panel) ?? !panel.hidden;
  const panelButton = (btn: HTMLElement, panel: HTMLElement, opened?: () => void) => btn.addEventListener('click', () => {
    const open = !isOpen(panel);
    foldTo(panel, open, on => { panel.hidden = !on; });
    btn.classList.toggle('on', open);
    btn.setAttribute('aria-expanded', String(open));
    if (open) opened?.();
  });
  panelButton(el('fe-sg-btn'), sgPanel);
  const filterBar = el('fe-filter-bar');
  panelButton(el('fe-filter-btn'), filterBar, () => el('fe-filter-q').focus());
  // A field in the filter bar sees Esc first, since it may be holding results.
  filterBar.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    e.stopPropagation();
    el('fe-filter-btn').click();
    (document.activeElement as HTMLElement | null)?.blur();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !listingShown() || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName ?? '') || filterBar.contains(document.activeElement)) return;
    const btn = isOpen(filterBar) ? el('fe-filter-btn') : isOpen(sgPanel) ? el('fe-sg-btn') : null;
    if (!btn) return;
    e.preventDefault(); e.stopPropagation();
    btn.click();
  }, true);
}
