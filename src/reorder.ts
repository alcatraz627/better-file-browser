// A short list in Settings whose rows move: drag a row onto another, or press
// Alt with an arrow key on its handle. The sidebar's sections and the file menu use it.

/** Make the `row` elements of `list` movable by their `grip`; `moved` runs when one lands somewhere new. */
export function reorderable(list: HTMLElement, o: { row: string; grip: string; moved: () => void }): void {
  const rowOf = (e: Event) => (e.target as HTMLElement).closest<HTMLElement>(o.row);

  // Alt+Up or Alt+Down on a handle moves its row, and focus stays on it.
  list.addEventListener('keydown', e => {
    const grip = (e.target as HTMLElement).closest<HTMLElement>(o.grip);
    if (!grip || !e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
    e.preventDefault();
    const row = grip.closest<HTMLElement>(o.row)!;
    const other = e.key === 'ArrowUp' ? row.previousElementSibling : row.nextElementSibling;
    if (!other) return;
    if (e.key === 'ArrowUp') other.before(row); else other.after(row);
    grip.focus();
    o.moved();
  });

  // A dragged row lands above or below the one under it, by the pointer's half.
  let dragged: HTMLElement | null = null, next: Element | null = null;
  list.addEventListener('dragstart', e => {
    dragged = rowOf(e);
    if (!dragged) return;
    next = dragged.nextElementSibling;
    e.dataTransfer!.effectAllowed = 'move';
    e.dataTransfer!.setData('text/plain', dragged.textContent?.trim() ?? '');
    requestAnimationFrame(() => dragged?.classList.add('dragging'));
  });
  list.addEventListener('dragover', e => {
    const over = rowOf(e);
    if (!dragged || !over || over === dragged) return;
    e.preventDefault();
    const r = over.getBoundingClientRect();
    if (e.clientY < r.top + r.height / 2) over.before(dragged); else over.after(dragged);
  });
  list.addEventListener('drop', e => e.preventDefault());
  list.addEventListener('dragend', () => {
    if (!dragged) return;
    dragged.classList.remove('dragging');
    const went = dragged.nextElementSibling !== next;
    dragged = null;
    if (went) o.moved();
  });
}
