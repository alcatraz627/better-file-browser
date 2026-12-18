// The Recent pages button at the end of the tab strip: the twenty places opened most
// lately, newest first, without the page you are on. Each row has the file's icon and name,
// its folder in grey and how long ago it was opened. A click goes to the tab here if there is
// one, else to the Chrome tab that already shows it, else opens a bfb tab for it. A middle
// click opens a Chrome tab of its own.
import type { App } from './app';
import type { RecentDir } from './types';
import { esc, fileHref } from './utils';
import { icoFolder, icoPath } from './icons';
import { openLayer, type Layer } from './layer';
import { go } from './nav';
import { getRecents, homeDir } from './storage';

export const RECENT_SHOWN = 20;

export interface RecentRow { path: string; name: string; folder: string; ago: string }

/** How long ago, in the shortest words: "now", "5m", "3h", "2d", "6w". */
export function agoText(at: number, now = Date.now()): string {
  const s = Math.max(0, Math.round((now - at) / 1000));
  if (s < 60) return 'now';
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  if (s < 86400) return `${Math.floor(s / 3600)}h`;
  if (s < 7 * 86400) return `${Math.floor(s / 86400)}d`;
  return `${Math.floor(s / (7 * 86400))}w`;
}

/** The rows of the menu: the newest places, the page you are on left out, a place listed once. */
export function recentRows(list: RecentDir[], here: string, home = '', now = Date.now()): RecentRow[] {
  const seen = new Set<string>();
  return list.filter(r => r.path !== here && !seen.has(r.path) && !!seen.add(r.path)).slice(0, RECENT_SHOWN).map(r => {
    const bare = r.path.replace(/\/+$/, ''), cut = bare.lastIndexOf('/');
    const dir = cut > 0 ? bare.slice(0, cut) : '';
    return {
      path: r.path, name: bare.slice(cut + 1) || '/',
      folder: home && (dir === home || dir.startsWith(home + '/')) ? '~' + dir.slice(home.length) : dir || '/',
      ago: agoText(r.ts, now),
    };
  });
}

interface RecentHost {
  /** This page's path. */
  here(): string;
  /** Whether this strip holds a tab for the path. */
  inStrip(path: string): boolean;
  /** Go to the path as a tab of this strip, keeping a new one when there is none. */
  go(path: string): void;
}

/** Ask the worker to bring forward the Chrome tab that already shows this path. Answers whether there was one. */
const focusOpenTab = (path: string): Promise<boolean> => new Promise(res => {
  try {
    chrome.runtime.sendMessage({ type: 'bfb-focus-tab', url: fileHref(path) }, r => res(!chrome.runtime.lastError && !!r?.found));
  } catch { res(false); }
});

let layer: Layer | null = null;

function openRecentMenu(anchor: HTMLElement, host: RecentHost): void {
  const rows = recentRows(getRecents(), host.here(), homeDir(host.here()));
  const menu = document.createElement('div');
  menu.className = 'fe-ctx fe-recent-menu';
  menu.innerHTML = rows.length
    ? rows.map(r => `<div class="row fe-ctx-item" data-path="${esc(r.path)}" title="${esc(r.path)}">${r.path.endsWith('/') ? icoFolder(r.name) : icoPath(r.path)}`
      + `<span class="fe-rm-name">${esc(r.name)}</span><span class="fe-rm-dir">${esc(r.folder)}</span><span class="fe-rm-ago">${r.ago}</span></div>`).join('')
    : '<div class="fe-rm-none">No recent pages</div>';
  layer = openLayer(menu, { kind: 'popover', anchor, align: 'end', role: 'menu', group: 'menu', label: 'Recent pages' });
  const row = (e: Event) => (e.target as Element).closest<HTMLElement>('.fe-ctx-item');
  menu.addEventListener('click', e => {
    const path = row(e)?.dataset.path;
    if (!path) return;
    layer?.close('pick');
    if (host.inStrip(path)) { host.go(path); return; }
    void focusOpenTab(path).then(found => { if (!found) host.go(path); });
  });
  // A middle click opens a Chrome tab of its own and leaves this page where it is.
  menu.addEventListener('auxclick', e => {
    const path = e.button === 1 ? row(e)?.dataset.path : null;
    if (!path) return;
    e.preventDefault();
    layer?.close('pick');
    go(fileHref(path), 'chrome-tab');
  });
}

/** Wire the button at the end of the tab strip. */
export function initRecentMenu(app: App): void {
  const btn = document.getElementById('fe-tab-recent');
  btn?.addEventListener('click', () => openRecentMenu(btn, {
    here: () => app.rawPath, inStrip: p => app.strip.state().list.some(t => t.path === p), go: p => app.strip.go(p),
  }));
}
