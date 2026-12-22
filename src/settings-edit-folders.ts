// Settings, Files: the folders whose text files can be edited, one row each,
// edited, copied, shown in Finder or removed on its own.
import type { App } from './app';
import { UI_ICON } from './control-icons';
import { copyWithCheck } from './copy-done';
import { el } from './el';
import { errorText } from './errors';
import { notes } from './notes';
import { runOpenWith } from './open-with';
import { homeDir, saveSettings } from './storage';
import { esc } from './utils';

/** Returns what draws the list again. */
export function initEditFolders(settings: App['settings'], toast: App['toast']): () => void {
  const editList = el('fe-st-edit-list');
  const myHome = () => homeDir(decodeURIComponent(location.pathname));
  const saveEdit = (list: string[]) => { settings.editableFolders = list.length ? list : undefined; saveSettings(settings); };
  const fullPath = (p: string) => (p === '~' || p.startsWith('~/') ? myHome() + p.slice(1) : p);
  function renderEditList(): void {
    const list = settings.editableFolders ?? [];
    editList.innerHTML = list.map((p, i) => `<div class="fe-st-folder" data-i="${i}">
      <input type="text" class="tb fe-st-input" data-size="lg" value="${esc(p)}" spellcheck="false" title="Edit this folder's path" aria-label="Folder ${i + 1}">
      <button type="button" class="btn fe-ibtn" data-icon data-size="lg" data-act="copy" title="Copy the path" aria-label="Copy the path">${UI_ICON.copy}</button>
      <button type="button" class="btn fe-ibtn" data-icon data-size="lg" data-act="finder" title="Open in Finder" aria-label="Open in Finder">${UI_ICON.folderOpen}</button>
      <button type="button" class="btn fe-ibtn" data-icon data-size="lg" data-tone="danger" data-act="remove" title="Stop allowing edits here" aria-label="Remove">${UI_ICON.trash}</button></div>`).join('');
  }
  editList.addEventListener('change', e => {
    const row = (e.target as HTMLElement).closest<HTMLElement>('.fe-st-folder');
    if (!row) return;
    const list = [...(settings.editableFolders ?? [])];
    const val = (e.target as HTMLInputElement).value.trim().replace(/\/+$/, '');
    if (val) list[Number(row.dataset.i)] = val; else list.splice(Number(row.dataset.i), 1);
    saveEdit(list); renderEditList();
  });
  editList.addEventListener('click', e => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
    const row = btn?.closest<HTMLElement>('.fe-st-folder');
    if (!btn || !row) return;
    const i = Number(row.dataset.i), list = [...(settings.editableFolders ?? [])], p = list[i];
    if (btn.dataset.act === 'copy') void copyWithCheck(btn, fullPath(p));
    else if (btn.dataset.act === 'finder') runOpenWith('finder', fullPath(p), [], toast);
    else if (btn.dataset.act === 'remove') {
      list.splice(i, 1); saveEdit(list); renderEditList();
      toast(`No longer editable: ${p}`, 8000, { label: 'Undo', run: () => { const now = [...(settings.editableFolders ?? [])]; now.splice(i, 0, p); saveEdit(now); renderEditList(); } });
    }
  });
  const addInput = el<HTMLInputElement>('fe-st-edit-add');
  const addFolder = (p: string) => {
    const val = p.trim().replace(/\/+$/, '');
    if (!val) return;
    const list = settings.editableFolders ?? [];
    if (list.includes(val)) { toast('Already editable'); return; }
    saveEdit([...list, val]); renderEditList(); addInput.value = '';
  };
  el('fe-st-edit-addbtn').addEventListener('click', () => addFolder(addInput.value));
  addInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addFolder(addInput.value); } });
  el('fe-st-edit-pick').addEventListener('click', () => {
    notes.pick(myHome() || undefined).then(p => { if (p) addFolder(p); }).catch((err: Error) => toast(errorText(err, 'Picking the folder')));
  });
  return renderEditList;
}
