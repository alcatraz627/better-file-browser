// The one line above each list that says where it is kept and whether it is in
// step: the sync state above the notes, and the home of the Saved list.
import { UI_ICON } from './control-icons';
import { el } from './el';
import type { NoteActs } from './note-acts';
import type { NotesShared } from './note-rows';
import { notes } from './notes';
import { enableSavedFolder, onSavedWhere, restoreBackup, savedWhere } from './saved-sync';
import { describeSync } from './sync-state';
import { esc } from './utils';

/** The notes' sync state, in a word or a count, asked again every minute. A conflict is a way to the note that has it. */
export function noteSync(o: NotesShared, acts: NoteActs): () => void {
  const ntWhere = el('fe-nt-where');
  let syncTimer: ReturnType<typeof setTimeout> | null = null;
  const paintSync = (): void => {
    const root = o.root();
    if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; }
    if (!root) { ntWhere.hidden = true; return; }
    notes.syncState(root).then(r => {
      if (root !== o.root()) return;
      const v = describeSync(r);
      const torn = o.all().filter(n => n.conflicted), more = torn.length && !v.clashes ? `${torn.length} conflict${torn.length === 1 ? '' : 's'}` : '';
      ntWhere.hidden = false; ntWhere.dataset.state = more ? 'trouble' : v.level;
      ntWhere.innerHTML = torn.length
        ? `<button type="button" class="btn" data-size="sm" title="Open the note and choose a version">${UI_ICON.versions}<span>${esc([more, v.text].filter(Boolean).join(' · '))}</span></button>`
        : `<span title="${esc(v.why)}">${esc(v.text)}</span>`;
      ntWhere.querySelector('button')?.addEventListener('click', () => acts.open(root, torn[0].rel));
    }, () => { ntWhere.hidden = false; ntWhere.dataset.state = 'off'; ntWhere.innerHTML = '<span title="No answer from the notes helper">Sync unknown</span>'; });
    syncTimer = setTimeout(paintSync, 60_000);
  };
  return paintSync;
}

/** Where the Saved list is kept, and what is wrong when it cannot reach the folder. */
export function showSavedWhere(): void {
  const svWhere = el('fe-sv-where');
  const paintWhere = () => {
    const { where, why, clashes, backup } = savedWhere();
    svWhere.hidden = where === 'unknown';
    svWhere.dataset.state = where;
    const two = clashes ? ` · ${clashes} to settle` : '';
    const back = backup ? ` <button type="button" class="btn" data-size="sm" data-variant="outline" id="fe-sv-where-back" title="Rows from before the move, beside today's">${UI_ICON.versions}<span>Restore rows</span></button>` : '';
    svWhere.innerHTML = where === 'folder' ? `In your notes folder${two}${back}`
      : where === 'unreachable' ? `<span title="${esc(why)}">Last copy: folder not answering</span>`
      : `<span title="${esc(why)}">Only in this browser</span>${why.includes('moved back') ? ` <button type="button" class="btn" data-size="sm" data-variant="outline" id="fe-sv-where-on" title="Keep Saved in the notes folder">${UI_ICON.notes}<span>Move to Notes</span></button>` : ''}`;
    document.getElementById('fe-sv-where-on')?.addEventListener('click', () => void enableSavedFolder());
    document.getElementById('fe-sv-where-back')?.addEventListener('click', () => void restoreBackup());
  };
  onSavedWhere(paintWhere);
  paintWhere();
}
