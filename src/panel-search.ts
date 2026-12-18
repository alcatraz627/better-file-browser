// Find a doc from any web page: the search box at the top of the page panel.
// It runs as a page of the extension in a frame inside the panel, so the site
// under it can neither read what it finds nor see what is typed. Empty, it
// lists the Markdown and HTML files opened in the last four days; typing
// matches their names at once, then searches the names and text of every such
// file under the home folder. A result opens in a new Chrome tab.
import { CSS } from './styles';
import { UI_CSS } from './styles-ui';
import { loadKv } from './kv';
import { getRecents, homeDir, textPref } from './storage';
import { EMPTY_QUERY, toRequest } from './search-query';
import { startSearch } from './search-client';
import type { FoundFile, FoundName } from './notes';
import { icoPath } from './icons';
import { applyFonts, resolveTheme, wearLook } from './theme';
import { esc, fileHref, pageHref, MARKDOWN_EXTS } from './utils';
import { rovingFocus } from './layer';

const EXT = [...MARKDOWN_EXTS, 'html', 'htm'];
const RECENT_MS = 4 * 24 * 3600 * 1000;
const WAIT_MS = 250, SHOW = 30;
// The words stay for the next time the panel opens, on any site.
const termPref = textPref('bfb-pop-find-v1', '');

interface Hit { path: string; mtime: number; at: [number, number][]; line?: { text: string; at: [number, number][] }; recent: boolean }

const isDoc = (p: string) => EXT.includes(p.split('.').pop()?.toLowerCase() ?? '');
const base = (p: string) => p.split('/').pop() ?? p;
const dirOf = (p: string, home: string) => {
  const d = p.replace(/\/[^/]*$/, '');
  return home && (d === home || d.startsWith(home + '/')) ? '~' + d.slice(home.length) : d;
};

function marked(text: string, at: [number, number][]): string {
  let out = '', i = 0;
  for (const [a, b] of at) { if (a < i) continue; out += esc(text.slice(i, a)) + `<mark>${esc(text.slice(a, b))}</mark>`; i = b; }
  return out + esc(text.slice(i));
}

/** Where each word appears in a file name, ignoring case; null when one is missing. */
function nameHits(name: string, words: string[]): [number, number][] | null {
  const low = name.toLowerCase(), at: [number, number][] = [];
  for (const w of words) {
    const i = low.indexOf(w.toLowerCase());
    if (i < 0) return null;
    at.push([i, i + w.length]);
  }
  return at.sort((a, b) => a[0] - b[0]);
}

/** Files opened lately come first, then a match in the name, then the newest. */
export function rankHits(hits: Hit[]): Hit[] {
  const score = (h: Hit) => (h.recent ? 2 : 0) + (h.at.length ? 1 : 0);
  return [...hits].sort((a, b) => score(b) - score(a) || b.mtime - a.mtime);
}

async function start(): Promise<void> {
  await loadKv().catch(() => {});
  const css = document.createElement('style');
  // The panel draws the box; this page only fills it.
  css.textContent = CSS + UI_CSS + 'html,body,#fe{background:transparent!important;margin:0}#fe{min-height:0;height:100vh;padding:0;overflow:auto}'
    + '.fe-pf-q{padding:var(--sp-1) var(--sp-1) var(--sp-4);margin:0}.fe-pf-list{display:flex;flex-direction:column;gap:var(--sp-1)}'
    + '.fe-pf-list .row{border-radius:var(--r-md);padding:var(--sp-3) var(--sp-4);gap:var(--sp-4);text-decoration:none;color:inherit}'
    + '.fe-pf-say{font-size:var(--fs-sm);color:var(--dm);padding:var(--sp-2) var(--sp-4);margin:0}.fe-pf-say:empty{display:none}';
  document.head.append(css);
  // #fe fills the frame and scrolls; .fe-pf is the content at its own height, which the frame grows to.
  document.body.innerHTML = `<div id="fe"><div class="fe-pf"><form class="fe-pf-q" role="search"><input type="search" class="tb" data-size="lg" data-lead="search" placeholder="Find a doc" spellcheck="false" autocomplete="off" aria-label="Find a doc"></form>
    <div class="fe-pf-list" role="list"></div><p class="fe-pf-say" role="status"></p></div></div>`;
  const fe = document.getElementById('fe')!, content = fe.querySelector<HTMLElement>('.fe-pf')!;
  const input = fe.querySelector<HTMLInputElement>('input')!;
  const list = fe.querySelector<HTMLElement>('.fe-pf-list')!;
  const say = fe.querySelector<HTMLElement>('.fe-pf-say')!;
  const home = homeDir('');
  // Size and Esc go to the panel through the extension, never through the page, which could read them.
  const tab = await chrome.tabs.getCurrent().catch(() => undefined);
  const tell = (action: string, extra: object = {}) => { if (tab?.id != null) chrome.tabs.sendMessage(tab.id, { type: 'bfb-site-tools', action, ...extra }, { frameId: 0 }).catch(() => {}); };
  new ResizeObserver(() => tell('find-size', { h: Math.ceil(content.getBoundingClientRect().height) })).observe(content);

  // The panel says whether it is dark, so this page matches the box it sits in.
  const dress = (dark: boolean) => { fe.dataset.mode = dark ? 'dark' : 'light'; fe.dataset.theme = resolveTheme(dark ? 'dark' : 'light'); wearLook(fe); applyFonts(fe); };
  dress(new URLSearchParams(location.search).get('dark') === '1');
  addEventListener('message', e => { if (e.source === parent && typeof e.data?.bfbDark === 'boolean') dress(e.data.bfbDark); });

  const recent = () => {
    const since = Date.now() - RECENT_MS;
    return getRecents().filter(r => r.ts >= since && isDoc(r.path));
  };

  function paint(hits: Hit[], words: string, busy: boolean): void {
    list.innerHTML = rankHits(hits).slice(0, SHOW).map(h => {
      const sub = h.line ? `<span class="fe-srch-snip">${marked(h.line.text, h.line.at)}</span>` : `<span class="fe-srch-dir">${esc(dirOf(h.path, home))}</span>`;
      return `<a class="row fe-srch-hit fe-srch-file" role="listitem" href="${esc(pageHref(fileHref(h.path)))}" data-path="${esc(h.path)}" title="${esc(dirOf(h.path, home) + '/' + base(h.path))}">${icoPath(h.path)}<span class="fe-srch-tx"><span class="fe-sl">${marked(base(h.path), h.at)}</span>${sub}</span></a>`;
    }).join('');
    say.textContent = busy ? 'Searching' : hits.length ? '' : words ? 'No docs match' : 'No docs opened lately';
  }

  let stop: (() => void) | null = null, timer = 0;
  function run(): void {
    const words = input.value.trim();
    termPref.set(input.value);
    stop?.(); stop = null;
    const seen = new Map<string, Hit>();
    const lately = new Set(recent().map(r => r.path));
    const terms = words.split(/\s+/).filter(Boolean);
    for (const r of recent()) {
      const at = terms.length ? nameHits(base(r.path), terms) : [];
      if (at) seen.set(r.path, { path: r.path, mtime: r.ts / 1000, at, recent: true });
    }
    if (!words || !home) { paint([...seen.values()], words, false); return; }
    paint([...seen.values()], words, true);
    const add = (path: string, mtime: number, at: [number, number][], line?: Hit['line']) => {
      const was = seen.get(path);
      seen.set(path, { path, mtime: Math.max(mtime, was?.mtime ?? 0), at: was?.at.length ? was.at : at, line: was?.line ?? line, recent: lately.has(path) });
    };
    stop = startSearch(toRequest({ ...EMPTY_QUERY, words, scope: 'home', kinds: EXT }, [home]), {
      found(files: FoundFile[], names: FoundName[]) {
        for (const n of names) if (isDoc(n.path)) add(n.path, n.mtime, n.at);
        for (const f of files) if (isDoc(f.path)) { const l = f.lines.find(x => x.best) ?? f.lines[0]; add(f.path, f.mtime, [], l && { text: l.text.trim(), at: l.at }); }
        paint([...seen.values()], words, true);
      },
      end() { paint([...seen.values()], words, false); },
      fail() { paint([...seen.values()], words, false); if (!seen.size) say.textContent = 'Search needs the bfb helper'; },
    });
  }
  input.addEventListener('input', () => { clearTimeout(timer); timer = window.setTimeout(run, WAIT_MS); });
  // Enter opens the first result; Tab goes into the list, where the arrows move.
  fe.querySelector('form')!.addEventListener('submit', e => { e.preventDefault(); list.querySelector<HTMLElement>('a')?.click(); });
  rovingFocus(list, 'a', { wrap: false });
  list.addEventListener('click', e => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-path]');
    if (!a) return;
    e.preventDefault();
    void chrome.tabs.create({ url: a.href });
  });
  // Esc belongs to the panel, which closes. Nothing else is ever sent to the page around this frame.
  // It closes on the key's release, and only once the box was already empty: a first Esc clears the words.
  let clearedAt = 0;
  input.addEventListener('input', () => { if (!input.value) clearedAt = Date.now(); });
  addEventListener('keyup', e => { if (e.key === 'Escape' && !input.value && Date.now() - clearedAt > 150) tell('find-esc'); });
  input.value = termPref.get();
  run();
  input.focus();
}
void start();
