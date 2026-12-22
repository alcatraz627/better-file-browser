// Asking once before bfb writes in a folder: next to the button pressed, with
// the folder named, and a narrower answer for just this file.
import { openLayer } from './layer';
import { UI_ICON } from './control-icons';
import { esc } from './utils';
import { onPhone } from './phone';
import { getSettings, saveSettings } from './storage';
import { editableFoldersOf, editableRoot } from './file-editor';

/** The folder bfb may write in for this file after asking, or null when the answer was no.
 *  Esc, a click away or a second press answer no; only a pick answers yes. */
export function askToAllow(path: string, home: string, anchor: HTMLElement, o: { title?: string; note?: string; align?: 'start' | 'end' } = {}): Promise<string | null> {
  return new Promise(resolve => {
    const folder = path.slice(0, path.lastIndexOf('/'));
    const short = home && folder.startsWith(home + '/') ? '~' + folder.slice(home.length) : folder;
    const title = onPhone() ? 'Not allowed on the Mac' : o.title ?? 'Allow editing here?';
    // The phone server goes by the Mac's own list, so there the folder is named and nothing is offered.
    const far = onPhone();
    const pop = document.createElement('div');
    pop.id = 'fe-allow';
    pop.innerHTML = `<div class="fe-allow-title">${UI_ICON.lock}${esc(title)}</div>
      ${far ? `<p>Add <code>${esc(short)}</code> on the Mac: Settings, Editing.</p>
      <div class="fe-allow-acts"><button type="button" class="btn" data-variant="solid" data-a="cancel">${UI_ICON.close}Close</button></div>` : `<p>Saves write to <code>${esc(short)}</code>. ${esc(o.note ?? 'Each save keeps the old text for 14 days.')}</p>
      <div class="fe-allow-acts"><button type="button" class="btn" data-a="cancel">${UI_ICON.close}Cancel</button>
      <button type="button" class="btn" data-variant="outline" data-a="file">${UI_ICON.file}Just this file</button>
      <button type="button" class="btn" data-variant="solid" data-a="folder">${UI_ICON.folderOpen}Allow folder</button></div>`}`;
    let got: string | null = null;
    const layer = openLayer(pop, { kind: 'popover', anchor, align: o.align ?? (anchor.getBoundingClientRect().left < innerWidth / 2 ? 'start' : 'end'), offset: 8, role: 'dialog', label: title.replace(/\?$/, ''), group: 'allow',
      focus: pop.querySelector<HTMLElement>('[data-variant="solid"]')!, onClose: () => resolve(got) });
    if (!layer.open) { resolve(null); return; }
    pop.addEventListener('click', e => {
      const a = (e.target as Element).closest<HTMLElement>('[data-a]')?.dataset.a;
      if (!a) return;
      if (a !== 'cancel') {
        const s = getSettings();
        s.editableFolders = [...new Set([...(s.editableFolders ?? []), a === 'folder' ? folder : path])];
        saveSettings(s);
        got = editableRoot(path, editableFoldersOf(s), home);
      }
      layer.close('pick');
    });
  });
}
