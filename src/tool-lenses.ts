// The Search lens: finds text in the files of this folder (and its
// subfolders), and starts only when the person asks for it. Ask, the other
// lens that acts on what is open, is in ask-panel.ts.
import type { App } from './app';
import type { Entry } from './types';
import { el } from './el';
import { esc, fileHref, pageHref } from './utils';
import { fetchFileText } from './file-fetch';
import { parseListing } from './parse';
import { crawl, relativeName } from './deep-search';
import { EMPTY_FIND, isTextCandidate, searchContents, type FindQuery } from './find';
import { icoFile, PI } from './icons';
import { notes } from './notes';
import { textPref, getSaved } from './storage';
import { filterSaved, isWebPath } from './places';
import { UI_ICON } from './control-icons';
import { checkHtml } from './controls';
import { initAsk } from './ask-panel';

const listDir = async (url: string): Promise<Entry[]> => parseListing(await fetchFileText(url), url);
const extOf = (name: string) => (name.includes('.') ? name.split('.').pop()!.toLowerCase() : 'txt');

export function initToolLenses(app: App): void {
  initSearch(app);
  initAsk(app);
}

// ── Search ──────────────────────────────────────────────────────────

// Far above any folder tree searched by hand; if a tree still passes it, the
// status line says where the search stopped instead of staying quiet.
const SEARCH_MAX_FILES = 100_000;
const SEARCH_DEPTH = 8;

function initSearch(app: App): void {
  const box = document.getElementById('fe-srch');
  if (!box) return;
  box.innerHTML = `
    <div class="fe-tl-form">
      <input id="fe-srch-q" class="tb fe-tl-input" data-size="lg" data-lead="search" type="search" placeholder="Search" spellcheck="false" autocomplete="off" title="Enter searches the text of every file here">
      <div class="fe-tl-opts">
        ${checkHtml('fe-srch-deep', 'Subfolders', 'Subfolders: search every folder under this one too', true)}
        ${checkHtml('fe-srch-case', 'Match case', 'Match upper and lower case exactly')}
      </div>
    </div>
    <div id="fe-srch-status" class="fe-hint">Type a word and press Enter.</div>
    <div id="fe-srch-list"></div>`;
  const q = el<HTMLInputElement>('fe-srch-q');
  const status = el('fe-srch-status');
  const list = el('fe-srch-list');
  let run = 0;
  // The last search in this tab for this folder, so Back lands on it again.
  const lastPref = textPref('bfb-srch-last:' + app.folderPath, '', 'tab');
  // The results ride along (when not huge), so coming back shows them without reading the folder again.
  const remember = (term: string, shown?: { status: string; html: string }) => {
    const keep = shown && shown.html.length < 200_000 ? shown : undefined;
    lastPref.set(term ? JSON.stringify({ term, deep: el<HTMLInputElement>('fe-srch-deep').checked, matchCase: el<HTMLInputElement>('fe-srch-case').checked, ...keep }) : '');
  };

  async function search(): Promise<void> {
    const term = q.value.trim();
    remember(term);
    const mine = ++run;
    const cancelled = () => mine !== run;
    list.innerHTML = '';
    if (!term) { status.textContent = 'Type a word and press Enter.'; return; }
    const root = fileHref(app.folderPath.replace(/\/?$/, '/'));
    const deep = el<HTMLInputElement>('fe-srch-deep').checked;
    status.textContent = deep ? 'Listing folders…' : 'Searching…';
    let files: Entry[];
    let limit = '';
    try {
      if (deep) {
        const r = await crawl(root, listDir, { maxEntries: SEARCH_MAX_FILES, maxDepth: SEARCH_DEPTH }, cancelled);
        files = r.entries;
        limit = [r.entryCapped ? `stopped listing at ${SEARCH_MAX_FILES.toLocaleString('en-US')} items` : '', r.depthCapped ? `folders deeper than ${SEARCH_DEPTH} levels were not searched` : ''].filter(Boolean).join('; ');
      } else files = await listDir(root);
    } catch { if (!cancelled()) status.textContent = 'Could not list this folder.'; return; }
    if (cancelled()) return;
    files = files.filter(f => !f.isDir && !f.isParent && isTextCandidate(f));
    const query: FindQuery = { ...EMPTY_FIND, text: term, caseSensitive: el<HTMLInputElement>('fe-srch-case').checked };
    const res = await searchContents(files, fetchFileText, query,
      (done, total) => { if (!cancelled()) status.textContent = `Searching ${done} of ${total} files…`; }, cancelled);
    if (cancelled()) return;
    const hits = [...res.hits].sort((a, b) => b[1].count - a[1].count);
    const total = hits.reduce((n, [, h]) => n + h.count, 0);
    // Saves and comments are searched too, wherever they are kept, and listed after the files.
    const saves = filterSaved(getSaved(), term).slice(0, 30);
    const threads = await notes.commentsSearch(term).catch(() => []);
    if (cancelled()) return;
    const elsewhere = [saves.length ? `${saves.length} saved` : '', threads.length ? `${threads.length} comment${threads.length === 1 ? '' : 's'}` : ''].filter(Boolean).join(', ');
    status.textContent = (hits.length
      ? `${total} match${total === 1 ? '' : 'es'} in ${hits.length} file${hits.length === 1 ? '' : 's'}`
      : `No file here contains "${term}".`) + (elsewhere ? `; also ${elsewhere}` : '') + (limit ? ` (${limit})` : '');
    const extra = (saves.length ? `<div class="sect fe-srch-sect" data-level="group">Saved<span class="fe-grp-n">${saves.length}</span></div>` + saves.map(p =>
        `<a class="row fe-si fe-srch-hit fe-srch-save" href="${esc(isWebPath(p.path) ? p.path : pageHref(fileHref(p.path)))}" title="${esc(p.path)}">${isWebPath(p.path) ? UI_ICON.link : p.path.endsWith('/') ? PI.folder : PI.docs}<span class="fe-srch-tx"><span class="fe-sl">${esc(p.label || p.path)}</span><span class="fe-srch-snip">${esc((p.tags ?? []).map(t => '#' + t).join(' ') || p.path)}</span></span></a>`).join('') : '')
      + (threads.length ? `<div class="sect fe-srch-sect" data-level="group">Comments<span class="fe-grp-n">${threads.length}</span></div>` + threads.map(t =>
        `<a class="row fe-si fe-srch-hit fe-srch-comment" href="${esc(pageHref(fileHref(t.doc)))}" title="${esc(t.doc)}">${UI_ICON.opinion}<span class="fe-srch-tx"><span class="fe-sl">${esc(t.doc.split('/').pop() ?? t.doc)}${t.status === 'done' ? ' (done)' : ''}</span><span class="fe-srch-snip">${esc(t.line)}</span></span></a>`).join('') : '');
    list.innerHTML = hits.map(([href, h]) => {
      const name = relativeName(href, root);
      const snip = `${esc(h.line.slice(0, h.start))}<mark>${esc(h.line.slice(h.start, h.end))}</mark>${esc(h.line.slice(h.end))}`;
      return `<a class="row fe-si fe-srch-hit" href="${esc(pageHref(href))}" title="${esc(name)}, line ${h.lineNumber}">${icoFile(extOf(name))}<span class="fe-srch-tx"><span class="fe-sl">${esc(name)}</span><span class="fe-srch-snip">${snip}</span></span><span class="fe-rc-ago">${h.count}</span></a>`;
    }).join('') + extra;
    remember(term, { status: status.textContent ?? '', html: list.innerHTML });
  }
  q.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Enter') { e.preventDefault(); void search(); }
    else if (e.key === 'ArrowDown') { const hit = list.querySelector<HTMLElement>('.fe-srch-hit'); if (hit) { e.preventDefault(); hit.focus(); } }
    else if (e.key === 'Escape') { q.value = ''; remember(''); run++; list.innerHTML = ''; status.textContent = 'Type a word and press Enter.'; }
  });
  // Coming back to a folder, the last search is typed in again and runs once the lens is on screen.
  let restore: { term: string; deep: boolean; matchCase: boolean; status?: string; html?: string } | null = null;
  try { restore = JSON.parse(lastPref.get() || 'null'); } catch { restore = null; }
  if (restore?.term) {
    q.value = restore.term;
    el<HTMLInputElement>('fe-srch-deep').checked = restore.deep;
    el<HTMLInputElement>('fe-srch-case').checked = restore.matchCase;
  }
  document.addEventListener('bfb-lens', e => {
    if ((e as CustomEvent).detail !== 'search' || !restore) return;
    const r = restore;
    restore = null;
    if (r.html === undefined || r.status === undefined) { void search(); return; }
    status.textContent = `${r.status} · from earlier, Enter searches again`;
    list.innerHTML = r.html;
  });
  document.addEventListener('bfb-lens-open', e => { if ((e as CustomEvent).detail === 'search') q.focus({ preventScroll: true }); });
}
