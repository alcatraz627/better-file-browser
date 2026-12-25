// The two panels that fold open under the toolbar: sorting and grouping, and
// the filter bar. Esc closes them like every other panel.
import { el } from './el';
import { listingShown } from './main-surface';
import { foldingTo, foldTo } from './motion';
import { PHONE } from './screen-fit';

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
  panelButton(el('fe-filter-btn'), filterBar, () => { if (!matchMedia(PHONE).matches) el('fe-filter-q').focus(); });   // on a phone the keyboard would cover the list
  // Esc clears a box in the filter bar first and closes the bar second, as in every search box.
  filterBar.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    e.stopPropagation();
    const box = e.target;
    if (box instanceof HTMLInputElement && /^(text|search)$/.test(box.type) && box.value) {
      e.preventDefault();
      box.value = '';
      box.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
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
