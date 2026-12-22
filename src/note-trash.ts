// The notes that were deleted, in the list's place: each with a button to put it
// back or remove it for good. A note deleted on another device lives in the
// folder's git history, so removing that one only hides it here.
import { UI_ICON } from './control-icons';
import { el } from './el';
import { emptyHtml } from './empty-state';
import { errorText } from './errors';
import { PI } from './icons';
import { notes, noteTitle, type NotesError, type TrashedNote } from './notes';
import type { NotesShared } from './note-rows';
import { jsonPref } from './storage';
import { esc, midHtml, whenText } from './utils';

/** Notes deleted on another device that the person chose to hide from this list (they stay in git). */
const hiddenHistory = jsonPref<string[]>('bfb-trash-hidden-v1', [], v => Array.isArray(v));

export function noteTrash(o: NotesShared, hint: HTMLElement) {
  let trashOpen = false;
  let trashed: TrashedNote[] = [];
  const trashBtn = el<HTMLButtonElement>('fe-nt-trash');
  function renderTrash(root: string): void {
    hint.textContent = `Trash: ${trashed.length} deleted note${trashed.length !== 1 ? 's' : ''} in ${root}/.trash`;
    const head = `<div class="sect fe-nt-trash-head" data-level="group">${UI_ICON.trash}Trash<span class="fe-grp-n">${trashed.length}</span></div>`;
    o.list.innerHTML = head + (trashed.length ? trashed.map(t => `
      <div class="row fe-bm-item fe-nt-trashed" data-trashed="${esc(t.trashed)}">
        <span class="fe-si-link" title="${esc(t.name)}">${PI.docs ?? PI.folder}<span class="fe-nt-main"><span class="fe-nt-label">${midHtml(t.title || noteTitle(t.name))}</span><span class="fe-nt-when">Deleted ${t.history ? 'elsewhere ' : ''}${esc(whenText(t.deleted))}</span></span></span>
        <button class="btn fe-nt-restore" data-size="sm" data-trashed="${esc(t.trashed)}" title="Put this note back in the notes folder" aria-label="Restore ${esc(t.title || noteTitle(t.name))}">${UI_ICON.reset}<span>Restore</span></button>
        <button class="btn fe-nt-purge" data-icon data-size="sm" data-tone="danger" data-trashed="${esc(t.trashed)}" title="${t.history ? 'Hide this note from the list (it stays in the folder history)' : 'Remove this note for good (it goes to the macOS Trash)'}" aria-label="Remove ${esc(t.title || noteTitle(t.name))} for good">${UI_ICON.close}</button>
      </div>`).join('')
      : emptyHtml('empty', 'The trash is empty', { inline: true, hint: 'Deleted notes wait here until you restore them' }));
  }
  function showTrash(root: string, on: boolean): void {
    trashOpen = on;
    trashBtn.classList.toggle('on', on);
    el('fe-lens-notes').classList.toggle('trashing', on);
    trashBtn.setAttribute('aria-pressed', String(on));
    trashBtn.title = on ? 'Back to the notes' : 'Trash: notes you deleted';
    if (!on) { o.refresh(); return; }
    notes.trashList(root).then(list => { if (root !== o.root()) return; const hide = hiddenHistory.get(); trashed = list.filter(t => !(t.history && hide.includes(t.trashed))); if (trashOpen) renderTrash(root); })
      .catch((err: NotesError) => o.toast(errorText(err, 'Listing the trash')));
  }
  trashBtn.addEventListener('click', () => { const root = o.root(); if (root) showTrash(root, !trashOpen); });
  o.list.addEventListener('click', e => {
    const p = (e.target as Element).closest<HTMLElement>('.fe-nt-purge');
    if (p) {
      const root = o.root(), item = trashed.find(t => t.trashed === p.dataset.trashed);
      if (!root || !item) return;
      const gone = () => { trashed = trashed.filter(t => t !== item); if (trashOpen && root === o.root()) renderTrash(root); };
      if (item.history) {
        // A note deleted on another device lives in the folder's git history: removing it only hides it here.
        hiddenHistory.set([...hiddenHistory.get(), item.trashed]); gone(); o.toast('Hidden from the list');
      } else {
        notes.purge(root, item.trashed).then(() => { gone(); o.toast('Removed. It is in the macOS Trash if you change your mind'); })
          .catch((err: NotesError) => o.toast(errorText(err, 'Removing the note')));
      }
      return;
    }
    const b = (e.target as Element).closest<HTMLElement>('.fe-nt-restore');
    if (!b) return;
    const root = o.root(), item = trashed.find(t => t.trashed === b.dataset.trashed);
    if (!root || !item) return;
    notes.restore(root, item.trashed).then(r => {
      trashed = trashed.filter(t => t !== item);
      if (trashOpen && root === o.root()) renderTrash(root);
      o.refresh();
      o.toast(`Restored ${item.title || noteTitle(r.rel)}`);
    }).catch((err: NotesError) => o.toast(errorText(err, 'Restoring the note')));
  });
  return {
    open: () => trashOpen,
    /** The notes folder changed: what was listed belonged to the old one. True when the view had to close, which lists the notes. */
    forget(root: string): boolean { trashed = []; if (trashOpen) { showTrash(root, false); return true; } return false; },
  };
}
