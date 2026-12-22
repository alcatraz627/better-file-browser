// The address carries the filter and the open preview, so a reload, a shared
// link, or Back from a file comes to the folder as it was left. It is read when
// the page loads and only written after that. Each change replaces the address
// rather than adding to it, so Back still leaves the folder in one step.
import type { App } from './app';
import { findFromHash, folderHash, lookFromHash, type FindQuery } from './find';
import type { ListingState, Selection } from './listing';
import { markPlace } from './nav';
import { lookedAt, openPreview, watchPreview } from './preview';
import type { Entry } from './types';
import { fileHref } from './utils';

/** `query` is the search as it stands, the text being looked for included. */
export function folderAddress(app: App, ls: ListingState, o: { nonPar: Entry[]; rootUrl: string; sel: Selection; query(): FindQuery }) {
  const { rawPath } = app;
  let addressRead = false, wantLook = '';
  const inFolder = (e: Entry | null) => { const p = e ? decodeURIComponent(new URL(e.href, o.rootUrl).pathname) : ''; return p.startsWith(rawPath) ? p.slice(rawPath.length) : ''; };
  function syncAddress(): void {
    const now = location.hash;
    if (!addressRead || app.fileMode || (now && !/^#(find|look)=/.test(now))) return;
    const want = folderHash(o.query(), inFolder(lookedAt()) || wantLook);
    if (want !== now) markPlace(want || location.pathname + location.search);
  }
  // A file in a subfolder is listed only once the scan has found it.
  function showLooked(): void {
    const e = (ls.deepOn ? ls.deepEntries ?? [] : o.nonPar).find(x => inFolder(x) === wantLook);
    if (!e) {
      if (ls.deepOn && !ls.deepEntries) return;
      const path = wantLook;
      wantLook = '';
      // Opened from a subfolder through the preview's own list, so no row here stands for it.
      if (path.includes('/')) openPreview({ name: path.split('/').pop()!, href: fileHref(rawPath + path), isDir: false, isParent: false, isHidden: false, rawBytes: -1, dateMs: NaN, dateStr: '' });
      return;
    }
    wantLook = '';
    o.sel.setSel(ls.visible.indexOf(e));
    openPreview(e);
  }
  watchPreview(syncAddress);
  return {
    /** The rows were drawn: write the address, and open the preview it asked for once its row is there. */
    drawn(): void { syncAddress(); if (wantLook) showLooked(); },
    /** Take what the address asks for. True when it names only a preview, so there is no search to apply. */
    read(): boolean {
      if (!app.fileMode) wantLook = lookFromHash(location.hash);
      addressRead = true;
      if (findFromHash(location.hash) || !wantLook) return false;
      showLooked();
      return true;
    },
  };
}
