// Renaming a row in place.

/** Edit a row's name where it stands: Enter or leaving it saves, Esc puts it back. `ended` runs either way. */
export function inlineEdit(target: HTMLElement, ended: () => void, onSave: (val: string) => void, onCancel?: () => void): void {
  const orig = target.textContent || '';
  target.contentEditable = 'true';
  target.classList.add('editing');
  target.focus();
  const range = document.createRange(); range.selectNodeContents(target);
  const sel = window.getSelection(); sel?.removeAllRanges(); sel?.addRange(range);
  let done = false;
  const finish = (save: boolean) => {
    if (done) return; done = true;
    const val = (target.textContent || '').trim();
    target.contentEditable = 'false'; target.classList.remove('editing');
    if (save && val !== orig) onSave(val); else onCancel?.();
    ended();
  };
  // Finishing by key leaves the row in focus, redrawn or not, so the next key acts on that row.
  const holder = target.closest<HTMLElement>('[data-path],[data-rel]');
  const rowKey = holder?.dataset.path ? `[data-path="${CSS.escape(holder.dataset.path)}"]` : holder?.dataset.rel ? `[data-rel="${CSS.escape(holder.dataset.rel)}"]` : '';
  const backToRow = () => setTimeout(() => {
    const on = document.activeElement;
    if (rowKey && (!on || on === document.body)) document.querySelector<HTMLElement>(`#fe-lenses ${rowKey} .fe-si-link, #fe-lenses ${rowKey}.fe-si-link`)?.focus({ preventScroll: true });
  }, 60);
  target.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); finish(true); backToRow(); }
    else if (e.key === 'Escape') { e.preventDefault(); target.textContent = orig; finish(false); backToRow(); }
    e.stopPropagation();
  });
  target.addEventListener('blur', () => finish(true), { once: true });
}
