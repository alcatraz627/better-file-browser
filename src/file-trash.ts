// Move to Trash, from the listing: the selected files and folders go to the
// macOS Trash with Undo in the message. One plain file goes at once; a folder,
// a hidden file or several at a time ask first.
import type { App } from './app';
import type { Listing } from './listing';
import type { Entry } from './types';
import { askYesNo } from './ask-yes-no';
import { bind } from './commands';
import { UI_ICON } from './control-icons';
import { errorText } from './errors';
import { placeOf } from './file-links';
import { listingShown } from './main-surface';
import { reload } from './nav';
import { notes, type Trashed } from './notes';
import { onPhone } from './phone';
import { jsonPref, textPref } from './storage';
import { fullPath } from './utils';

/** What was just moved, or put back, carried over the reload so its message shows on the fresh listing. */
const justMoved = jsonPref<{ at: number; folder: string; moved: Trashed[]; left: number; back?: string } | null>('bfb-trashed-v1', null, v => v === null || typeof v === 'object', 'tab');
const FRESH_MS = 15_000, UNDO_MS = 10_000;

/** The files a delete is about can be deleted from here. The phone cannot. */
export const canTrash = (en: Entry): boolean => !en.isParent && !onPhone();

const leaf = (p: string) => p.split('/').filter(Boolean).pop() ?? p;
const named = (l: Entry[]) => l.length === 1 ? leaf(l[0].name) : `${l.length} items`;

/** Send these to the Trash, asking first when it is more than one plain file. */
export async function moveToTrash(app: App, listing: Listing, list: Entry[]): Promise<void> {
  const { ls } = listing, going = list.filter(canTrash);
  if (!going.length) return;
  if ((going.length > 1 || going[0].isDir || going[0].isHidden) && !(await askYesNo({ title: `Move ${named(going)} to Trash?`, yes: 'Move to Trash', icon: UI_ICON.trash, danger: true }))) return;
  const root = app.folderPath.replace(/(.)\/+$/, '$1');
  const pathOf = (en: Entry) => placeOf(new URL(en.href, location.href).href)?.path ?? fullPath(app.rawPath, en);
  try {
    const r = await notes.fileTrash(root, going.map(en => pathOf(en).slice(root.length + (root.endsWith('/') ? 0 : 1)).replace(/\/$/, '')));
    // The keys go on from the row that takes the first one's place.
    const at = Math.min(...going.map(en => ls.visible.indexOf(en)).filter(i => i >= 0));
    const next = ls.visible.slice(at).find(en => !going.includes(en)) ?? [...ls.visible.slice(0, at)].reverse().find(en => !en.isParent && !going.includes(en));
    if (next) textPref('bfb-lead:' + app.rawPath, '', 'tab').set(next.name);
    justMoved.set({ at: Date.now(), folder: app.folderPath, moved: r.moved, left: r.left });
    reload();
  } catch (e) { app.toast(errorText(e, 'Moving to the Trash')); }
}

/** The key for it, and the message left by the page before this one. */
export function initFileTrash(app: App, listing: Listing): void {
  const { ls, sel } = listing;
  // Only rows that are lit and in sight: a row let go again stays the lead, and is not picked.
  const picked = () => [...ls.selSet].sort((a, b) => a - b).filter(sel.selectable).map(i => ls.visible[i]).filter(canTrash);
  bind('list-trash', () => void moveToTrash(app, listing, picked()), () => listingShown() && picked().length > 0);

  const was = justMoved.get();
  if (!was) return;
  justMoved.set(null);
  if (Date.now() - was.at > FRESH_MS || was.folder !== app.folderPath) return;
  if (was.back) { app.toast(was.back); return; }
  const n = was.moved.length, what = was.left ? `${n} of ${n + was.left} items` : n === 1 ? leaf(was.moved[0].from) : `${n} items`;
  app.toast(`Moved ${what} to the Trash`, UNDO_MS, { label: 'Undo', run: () => {
    notes.fileUntrash(was.moved).then(r => {
      if (r.paths.length === 1) textPref('bfb-lead:' + app.rawPath, '', 'tab').set(leaf(r.paths[0]));
      if (r.left) justMoved.set({ at: Date.now(), folder: app.folderPath, moved: [], left: 0, back: `Put back ${r.paths.length} of ${r.paths.length + r.left} items` });
      reload();
    }, e => app.toast(errorText(e, 'Putting it back')));
  } });
}
