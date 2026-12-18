// The Places list, kept in step with Finder's sidebar: the same favourites in
// the same order and the disks that are plugged in. The last answer is kept, so
// the list shows at once on every page and the fresh one replaces it when
// something changed in Finder. Network disks (a Pi, a NAS) are added once here and
// stay listed while their device is off; network-disks.ts adds and joins them.
import { notes } from './notes';
import { jsonPref } from './storage';
import { PI } from './icons';
import { esc, fileHref } from './utils';
import { diskRow, wireDisks, type NetDisk } from './network-disks';
import { UI_ICON } from './control-icons';
import { onPhone } from './phone';

export interface FinderPlace { path: string; label: string }
interface FinderPlaces { favourites: FinderPlace[]; disks: FinderPlace[]; network?: NetDisk[] }

const pref = jsonPref<FinderPlaces | null>('bfb-finder-places-v1', null, v => v === null || (typeof v === 'object' && Array.isArray((v as FinderPlaces).favourites) && Array.isArray((v as FinderPlaces).disks)));

// The folders macOS gives their own picture, by where they are under home.
const OWN: Record<string, string> = { Desktop: 'desk', Documents: 'docs', Downloads: 'down', Pictures: 'pics', 'Pictures/Screenshots': 'scrnsh', Code: 'code' };
const iconOf = (path: string, home: string) => path === '/Applications' ? PI.apps : path === home ? PI.home : PI[OWN[path.slice(home.length + 1)] ?? ''] ?? PI.folder;

/** The Places rows: Home, Finder's favourites, then the disks and the root. With no
 *  answer from Finder yet, the folders every Mac has; with no home known, only the root. */
export function placesHTML(home: string, rawPath: string, finder: FinderPlaces | null = pref.get()): string {
  const favourites = finder?.favourites ?? (home ? ['Desktop', 'Documents', 'Downloads'].map(n => ({ path: `${home}/${n}`, label: n })) : []);
  const places = [...(home && !favourites.some(f => f.path === home) ? [{ path: home, label: 'Home' }] : []), ...favourites];
  if (!places.some(p => p.path === '/Applications')) places.push({ path: '/Applications', label: 'Applications' });
  const here = rawPath.replace(/\/$/, '') || '/';
  const row = (p: FinderPlace, icon: string) => {
    const on = p.path === here;
    return `<a href="${esc(fileHref(p.path === '/' ? '/' : p.path + '/'))}" class="row fe-si${on ? ' active' : ''}"${on ? ' aria-current="page"' : ''} title="${esc(p.path)}">${icon}<span class="fe-sl">${esc(p.label)}</span></a>`;
  };
  return places.map(p => row(p, iconOf(p.path, home))).join('')
    + `<h4 class="sect fe-pl-h" data-level="group">Disks${onPhone() ? '' : `<button type="button" class="btn fe-nd-add" data-icon data-size="xs" title="Add a network disk" aria-label="Add a network disk">${UI_ICON.add}</button>`}</h4>`
    + [{ path: '/', label: 'This Mac' }, ...(finder?.disks ?? [])].map(p => row(p, PI.root)).join('')
    + (finder?.network ?? []).map(d => diskRow(d, d.path === here)).join('');
}

// Draws the Places list again with new network disks; a page with no Places list only keeps them.
let redrawNetwork = (network: NetDisk[]) => { pref.set({ ...(pref.get() ?? { favourites: [], disks: [] }), network }); };
/** Network disks added or taken off elsewhere (Settings) show in Places at once. */
export const networkChanged = (network: NetDisk[]): void => redrawNetwork(network);

/** Keep a drawn Places list in step with Finder: asked when the page opens, when the
 *  person comes back to it, and every so often while the list is on screen. */
export function followFinder(list: HTMLElement, home: () => string, rawPath: string, toast: (m: string) => void): void {
  let asked = 0;
  redrawNetwork = network => {
    const now = { ...(pref.get() ?? { favourites: [], disks: [] }), network };
    pref.set(now);
    list.innerHTML = placesHTML(home(), rawPath, now);
  };
  wireDisks(list, toast, redrawNetwork);
  const ask = () => {
    if (document.hidden || Date.now() - asked < 5000) return;
    asked = Date.now();
    notes.finderPlaces().then(now => {
      if (JSON.stringify(now) === JSON.stringify(pref.get())) return;
      pref.set(now);
      list.innerHTML = placesHTML(home(), rawPath, now);
    }).catch(() => { /* no helper installed: the last answer stays */ });
  };
  ask();
  document.addEventListener('visibilitychange', ask);
  window.addEventListener('focus', ask);
  setInterval(() => { if (list.offsetParent) ask(); }, 20_000);
}
