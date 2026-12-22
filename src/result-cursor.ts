// The selected row of a search's results while the keyboard stays in the box:
// the best match until the arrows move it, then the row they moved it to, even
// as more results come in and the list is drawn again.

export interface ResultCursor {
  /** A new search: back to the best match. */
  reset(): void;
  /** The list was drawn again: show the selection in it. */
  drawn(): void;
  step(by: 1 | -1): void;
  row(): HTMLElement | null;
  /** Whether the arrows have been used since the search began. */
  moved(): boolean;
}

const idOf = (r: HTMLElement) => `${r.dataset.path}:${r.dataset.line ?? ''}`;

export function resultCursor(rows: () => HTMLElement[], show: (row: HTMLElement) => void): ResultCursor {
  let at = '';
  // A row already lit is the one opened last, or clicked.
  const row = () => { const all = rows(); return all.find(r => r.classList.contains('on')) ?? all.find(r => idOf(r) === at) ?? all[0] ?? null; };
  return {
    reset: () => { at = ''; },
    drawn: () => { const r = row(); if (r) show(r); },
    step: by => {
      const all = rows(), now = row(), next = now && all[all.indexOf(now) + by];
      if (!next) return;
      at = idOf(next);
      show(next);
      next.scrollIntoView({ block: 'nearest' });
    },
    row,
    moved: () => at !== '',
  };
}

/** The keys of a search box over its results. The box keeps the cursor; an empty box's list of past searches is walked by focus instead. */
export function wireResultKeys(box: HTMLElement, input: HTMLInputElement, rows: () => HTMLElement[], cursor: ResultCursor, o: {
  /** Whether what is listed answers the words in the box. */
  ready(): boolean;
  open(row: HTMLElement): void; run(): void;
  /** Empty the box; false when there was nothing to empty. */
  clear(): boolean;
  leave(): void;
}): void {
  box.addEventListener('keydown', e => {
    const by = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (e.target === input) {
      e.stopPropagation();
      const row = cursor.row();
      if (e.key === 'Escape') { if (o.clear()) e.preventDefault(); else o.leave(); return; }
      if (e.key !== 'Enter' && (!by || (!row && by < 0))) return;
      e.preventDefault();
      if (by) { if (row) cursor.step(by); else rows()[0]?.focus(); } else if (row && o.ready()) o.open(row); else o.run();
      return;
    }
    const all = rows(), i = all.indexOf(document.activeElement as HTMLElement);
    if (i < 0 || !by) return;
    e.preventDefault(); e.stopPropagation();
    if (by < 0 && i === 0) input.focus(); else all[Math.min(all.length - 1, i + by)].focus();
  });
}
