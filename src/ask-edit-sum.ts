// When one chat answer saved two files or more, a card after it lists them
// together, each with how much changed, and one Undo for all of them.
import { showChanged, hideChanged } from './changed-card';
import type { SaidRow } from './said-card';

/** A saved change, as the card needs it. */
export interface SavedEdit { id: string; name: string; size: string }

export function mountSum(out: HTMLElement, o: { saved(): SavedEdit[]; undo(id: string): Promise<boolean>; open(id: string): void }): () => void {
  const card = document.createElement('section');
  card.className = 'card fe-dp-said'; card.dataset.under = 'answer'; card.hidden = true;
  card.setAttribute('aria-label', 'Files changed');
  out.append(card);
  const row = (e: SavedEdit): SaidRow => ({ id: e.id, item: e.name, was: '', now: e.size });
  let shown = '', busy = false;
  return () => {
    const saved = o.saved(), key = saved.map(e => e.id).join();
    if (busy || key === shown) return;
    shown = key;
    if (saved.length < 2) { hideChanged(card); return; }
    showChanged(card, {
      words: `${saved.length} saved`, rows: saved.map(row), go: o.open,
      undo: async () => {
        busy = true;
        const kept: SavedEdit[] = [];
        // Last first: of two changes to one file, the later one started from what the earlier one left.
        for (const e of [...saved].reverse()) if (!await o.undo(e.id)) kept.unshift(e);
        shown = o.saved().map(e => e.id).join();
        busy = false;
        return kept.map(row);
      },
    });
  };
}
