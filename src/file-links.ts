// Links inside a document open as tabs of this strip: ⌥ click opens one and
// goes there, a middle click opens it and stays. A link whose place is already
// a tab goes to that tab. Each remembers the page it came from, so Esc or ⌫
// there goes back (strip.back). A link marked data-bfb-tab opens as a tab on a
// plain click too. Everywhere else in the app (folder rows, the
// sidebar, crumbs, Home) a middle click keeps the place as a tab behind too.
// Every other click stays Chrome's.
import type { App } from './app';
import { resolvePath } from './goto';
import { fileBase, isFileUrl, spotOf, viewOf } from './utils';

/** The place a file link names, and the spot in it. A file shown through its folder's page gives the file. */
export function placeOf(href: string): { path: string; spot: string } | null {
  if (!isFileUrl(href)) return null;
  const at = href.indexOf('#'), hash = at < 0 ? '' : href.slice(at);
  const address = (at < 0 ? href : href.slice(0, at)).replace(/\?.*$/, '').slice(fileBase().length);
  try { return { path: decodeURIComponent(address + viewOf(hash)), spot: spotOf(hash) }; } catch { return null; }
}

export function initFileLinks(app: App): void {
  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 1) return;
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    const to = a ? placeOf(a.href) : null, middle = e.button === 1;
    if (!a || !to || to.path === app.rawPath) return;
    if (!a.closest('.fe-md, #fe-page, #fe-ql-body')) {
      // The strip closes a tab on a middle click, and Home is not a place to keep.
      if (middle && !a.closest('#fe-tabbar')) { e.preventDefault(); app.strip.open(to.path, true); }
      return;
    }
    const open = app.strip.state().list.find(t => t.path.replace(/\/$/, '') === to.path.replace(/\/$/, ''));
    if (!middle && !e.altKey && !open && !a.hasAttribute('data-bfb-tab')) return;
    e.preventDefault();
    if (open) { app.strip.openLink(open.path, to.spot, !middle); return; }
    void resolvePath(to.path).then(path => {
      if (path) app.strip.openLink(path, to.spot, !middle);
      else app.toast(`${to.path.split('/').filter(Boolean).pop()} is not there`);
    });
  };
  app.fe.addEventListener('click', onClick);
  app.fe.addEventListener('auxclick', onClick);
}
