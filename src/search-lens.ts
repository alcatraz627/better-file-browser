// Search: words, exact words and patterns in the text and names of files, in
// this folder, the project, the notes or the whole home folder. Results come in
// as they are found, grouped by file. The list stays put while results are
// opened one after another, and the same panel opens as a large window with a
// preview beside it. What a search means is in search-query.ts.
import type { App } from './app';
import { GLYPH, UI_ICON, LINE_ICON, line } from './control-icons';
import { checkHtml, ddHtml, upgradeControls, type ValuedEl } from './controls';
import { lineHash } from './code-nav';
import { ago } from './dp-lens';
import { mountFileView } from './file-view';
import { icoFile, PI } from './icons';
import { openLayer, type Layer } from './layer';
import { go as openIn } from './nav';
import { notes } from './notes';
import { wireSize } from './panel-size';
import { filterSaved, isWebPath } from './places';
import { getSaved, homeDir, jsonPref, textPref } from './storage';
import { startSearch, type FoundFile, type FoundName, type SearchEnd } from './search-client';
import { CHANGED, EMPTY_QUERY, KINDS, SCOPES, hasFilters, isIdle, kindLabel, lift, patternFault, termsOf, toRequest, toText, type Scope, type SearchQuery, type Where } from './search-query';
import { esc, fileHref, pageHref, whenText } from './utils';

type Sort = 'best' | 'new' | 'path';
interface Kept { q: SearchQuery; base: string; files: FoundFile[]; names: FoundName[]; end: SearchEnd | null; open?: string; top?: number }

const NO_FILTERS = { kinds: [], notKinds: [], changed: '', paths: [], notPaths: [] };
const PAGE = 60, LINES = 3, NAMES = 5, KEEP_BYTES = 400_000;
const recentPref = jsonPref<string[]>('bfb-srch-recent-v1', [], Array.isArray);
const starPref = jsonPref<string[]>('bfb-srch-saved-v1', [], Array.isArray);
const sortPref = textPref('bfb-srch-sort-v1', 'best');
// The search on show in this tab, so opening one result after another never loses the list.
const nowPref = textPref('bfb-srch-now-v1', '', 'tab');

const base = (p: string) => p.split('/').filter(Boolean).pop() ?? '/';
const dirOf = (p: string) => p.replace(/\/$/, '').replace(/\/[^/]*$/, '');
const plural = (n: number, one: string, many = one + 's') => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`;
const marked = (text: string, at: [number, number][]) => {
  let out = '', i = 0;
  for (const [a, b] of at) { if (a < i) continue; out += esc(text.slice(i, a)) + `<mark>${esc(text.slice(a, b))}</mark>`; i = b; }
  return out + esc(text.slice(i));
};
const icon = (path: string) => path.endsWith('/') ? PI.folder : icoFile(/\.([^./]+)$/.exec(path)?.[1].toLowerCase() ?? '');

/** Best first: the words together on a line, in the file's own name, often, and lately. */
export function rankFiles(files: FoundFile[], words: string[], sort: Sort, now = Date.now() / 1000): FoundFile[] {
  const by = [...files];
  if (sort === 'new') return by.sort((a, b) => b.mtime - a.mtime);
  if (sort === 'path') return by.sort((a, b) => a.path.localeCompare(b.path, undefined, { numeric: true }));
  const score = new Map(files.map(f => {
    const name = base(f.path).toLowerCase(), days = (now - f.mtime) / 86400;
    return [f, (words.length && words.every(w => name.includes(w)) ? 40 : 0) + (f.lines.some(l => l.best) ? 30 : 0) + Math.min(20, f.count) + (days < 1 ? 15 : days < 14 ? 8 : 0) - f.path.split('/').length * .5];
  }));
  return by.sort((a, b) => score.get(b)! - score.get(a)! || b.mtime - a.mtime);
}

const EXAMPLES: [string, string][] = [
  ['"exact words"', 'Together, as typed'], ['-draft', 'Leave these files out'], ['/v\\d+/', 'A pattern'],
  ['kind:docs', 'Or code, data, md, ts'], ['changed:7d', 'Or today, 2w, 2026-12-01'], ['path:src', 'Only paths holding this'], ['in:everywhere', 'Or project, notes, ~/Code'],
];

export function initSearch(app: App): void {
  const box = document.getElementById('fe-srch');
  if (!box) return;
  const here = app.folderPath.replace(/(.)\/+$/, '$1');
  const home = () => homeDir(here);
  const short = (p: string) => home() && (p === home() || p.startsWith(home() + '/')) ? '~' + p.slice(home().length) : p;
  let project: string | null = null, q: SearchQuery = { ...EMPTY_QUERY }, from = here;
  let files: FoundFile[] = [], names: FoundName[] = [], end: SearchEnd | null = null, fault: string | null = null;
  let running = false, stop = () => {}, shown = PAGE, allNames = false, extra = '', beside: string[] = [], opened = '', run = 0, layer: Layer | null = null;
  const unfolded = new Set<string>();

  box.innerHTML = `
    <div class="fe-sq">
      <div class="fe-sq-in">
        <input id="fe-srch-q" class="tb fe-tl-input" data-size="lg" data-lead="search" type="search" placeholder="Search files" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Search files">
        <span class="fe-sq-modes" role="group" aria-label="How to match">
          <button type="button" class="btn" data-icon data-size="sm" data-mode="matchCase" aria-pressed="false" title="Match case" aria-label="Match case"><b>Aa</b></button>
          <button type="button" class="btn" data-icon data-size="sm" data-mode="wholeWord" aria-pressed="false" title="Whole words" aria-label="Whole words"><u>ab</u></button>
          <button type="button" class="btn" data-icon data-size="sm" data-mode="regex" aria-pressed="false" title="Regular expression" aria-label="Regular expression"><b>.*</b></button>
        </span>
      </div>
      <p class="fe-sq-fault" role="alert" hidden></p>
      <div class="fe-sq-row">
        <span class="fe-sq-scope"></span>
        ${ddHtml('fe-srch-where', [{ value: 'all', label: 'All', hint: 'Text and names' }, { value: 'text', label: 'Text', hint: 'What files say' }, { value: 'names', label: 'Names', hint: 'What files are called' }], 'What to match')}
        <button type="button" class="btn" data-icon data-filter aria-haspopup="dialog" title="Filters" aria-label="Filters">${GLYPH.filter}</button>
        <button type="button" class="btn fe-sq-large" data-icon data-large title="Large window" aria-label="Large window">${UI_ICON.expand}</button>
        <button type="button" class="btn fe-sq-size" data-icon data-sizes>${UI_ICON.size}</button>
        <button type="button" class="btn fe-sq-size" data-icon data-shut title="Back to the sidebar" aria-label="Back to the sidebar">${UI_ICON.close}</button>
      </div>
      <div class="fe-sq-chips" hidden></div>
    </div>
    <div class="fe-sq-status"><span id="fe-srch-status" role="status"></span><button type="button" class="btn" data-size="sm" data-stop hidden title="Stop searching">${UI_ICON.close}Stop</button><button type="button" class="btn" data-icon data-size="sm" data-star hidden></button><span class="fe-sq-sort" hidden>${ddHtml('fe-srch-sort', [{ value: 'best', label: 'Best' }, { value: 'new', label: 'Newest' }, { value: 'path', label: 'Path' }], 'Order')}</span></div>
    <div id="fe-srch-list"></div>`;
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => box.querySelector<T>(s)!;
  const input = $<HTMLInputElement>('#fe-srch-q'), status = $('#fe-srch-status'), list = $('#fe-srch-list'), chips = $('.fe-sq-chips');
  upgradeControls(box);
  const where = $('#fe-srch-where') as HTMLElement & ValuedEl, sort = $('#fe-srch-sort') as HTMLElement & ValuedEl;
  sort.value = sortPref.get();

  const rootsOf = (): string[] => q.scope === 'home' ? [home() || '~'] : q.scope === 'project' && project ? [project]
    : q.scope === 'notes' ? [app.settings.notesRoot ?? ''] : q.scope === 'folder' ? [q.folder] : [from];
  function paintScope(): void {
    const opts = [
      { value: 'here', label: SCOPES.here, icon: UI_ICON.folderOpen, hint: short(from) },
      ...(project && project !== from ? [{ value: 'project', label: base(project), icon: PI.folder, hint: 'The whole project' }] : []),
      ...(app.settings.notesRoot ? [{ value: 'notes', label: SCOPES.notes, icon: UI_ICON.notes, hint: short(app.settings.notesRoot) }] : []),
      { value: 'home', label: SCOPES.home, icon: line(LINE_ICON.home, 14), hint: 'Your whole home folder' },
      ...(q.scope === 'folder' ? [{ value: 'folder', label: base(q.folder), icon: PI.folder, hint: short(q.folder) }] : []),
      { value: 'pick', label: 'Choose a folder…', icon: UI_ICON.add, hint: '' },
    ];
    $('.fe-sq-scope').innerHTML = ddHtml('fe-srch-scope', opts, 'Where to look');
    upgradeControls($('.fe-sq-scope'));
    const dd = $('#fe-srch-scope') as HTMLElement & ValuedEl;
    dd.value = opts.some(o => o.value === q.scope) ? q.scope : 'here';
    dd.addEventListener('change', async () => {
      if (dd.value !== 'pick') { set({ scope: dd.value as Scope, ...(dd.value === 'folder' ? {} : { folder: '' }) }); return; }
      const picked = await notes.pick(rootsOf()[0]).catch(() => '');
      if (picked) set({ scope: 'folder', folder: picked.replace(/(.)\/+$/, '$1') }); else paintScope();
    });
  }
  const chip = (label: string, drop: string, tip: string) => `<span class="chip" data-size="sm">${esc(label)}<button type="button" class="btn" data-icon data-size="xs" data-drop="${esc(drop)}" title="${esc(tip)}" aria-label="${esc(tip)}">${UI_ICON.close}</button></span>`;
  function paintForm(): void {
    if (document.activeElement !== input || input.value.trim() !== q.words) input.value = q.words;
    box!.querySelectorAll<HTMLElement>('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(q[b.dataset.mode as 'regex'])));
    where.value = q.where;
    paintScope();
    const html = [
      ...q.kinds.map(k => chip(kindLabel(k), 'kinds:' + k, 'Any kind')), ...q.notKinds.map(k => chip('not ' + kindLabel(k), 'notKinds:' + k, 'Allow this kind')),
      ...(q.changed ? [chip(CHANGED.find(c => c[0] === q.changed)?.[1] ?? 'Since ' + q.changed, 'changed:', 'Any time')] : []),
      ...q.paths.map(p => chip('in ' + p, 'paths:' + p, 'Any path')), ...q.notPaths.map(p => chip('not in ' + p, 'notPaths:' + p, 'Allow this path')),
      ...(q.ignored ? [chip('Ignored files too', 'ignored:', 'Skip ignored files')] : []),
    ].join('');
    chips.innerHTML = html;
    chips.hidden = !html;
    const why = patternFault(q) ?? fault, note = $('.fe-sq-fault');
    note.hidden = !why;
    note.textContent = why ?? '';
    input.toggleAttribute('aria-invalid', !!why);
  }
  /** Change the search, show it and run it. */
  function set(change: Partial<SearchQuery>): void {
    q = lift({ ...q, ...change });
    fault = null;
    paintForm();
    void search();
  }

  // The filters as a small form beside the button; every change runs the search again.
  const sheet = document.createElement('div');
  sheet.className = 'panel fe-sq-sheet';
  let sheetLayer: Layer | null = null;
  const toggles = (id: string, opts: [string, string][], on: (v: string) => boolean) =>
    `<div class="fe-sq-opts" role="group">${opts.map(([v, label]) => `<button type="button" class="chip${on(v) ? ' on' : ''}" aria-pressed="${on(v)}" data-size="sm" data-${id}="${v}">${esc(label)}</button>`).join('')}</div>`;
  function paintSheet(): void {
    sheet.innerHTML = `<div class="fe-sq-f"><span>Kind</span>${toggles('kind', Object.entries(KINDS).map(([k, v]) => [k, v.label]), v => q.kinds.includes(v))}</div>
      <div class="fe-sq-f"><span>Changed in</span>${toggles('changed', CHANGED, v => q.changed === v)}</div>
      <label class="fe-sq-f"><span>Path has</span><input class="tb" data-size="md" data-path="paths" value="${esc(q.paths.join(', '))}" placeholder="src, docs" spellcheck="false" title="Words the path must hold"></label>
      <label class="fe-sq-f"><span>Path skips</span><input class="tb" data-size="md" data-path="notPaths" value="${esc(q.notPaths.join(', '))}" placeholder="test, old" spellcheck="false" title="Words that leave a path out"></label>
      ${checkHtml('fe-srch-ignored', 'Ignored files too', 'Files git ignores, and packages', q.ignored)}`;
  }
  sheet.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('[data-kind],[data-changed]');
    if (!b) return;
    if (b.dataset.kind) set({ kinds: q.kinds.includes(b.dataset.kind) ? q.kinds.filter(k => k !== b.dataset.kind) : [...q.kinds, b.dataset.kind] });
    else set({ changed: q.changed === b.dataset.changed ? '' : b.dataset.changed! });
    const again = b.dataset.kind ? `[data-kind="${b.dataset.kind}"]` : `[data-changed="${b.dataset.changed}"]`;
    paintSheet();
    sheet.querySelector<HTMLElement>(again)?.focus();
  });
  sheet.addEventListener('change', e => {
    const t = e.target as HTMLInputElement;
    if (t.dataset.path) set({ [t.dataset.path]: t.value.split(',').map(s => s.trim()).filter(Boolean) });
    else if (t.id === 'fe-srch-ignored') set({ ignored: t.checked });
  });

  let timer = 0, painting = 0;
  const paintSoon = () => { if (!painting) painting = requestAnimationFrame(() => { painting = 0; paint(); }); };
  async function search(): Promise<void> {
    stop();
    clearTimeout(timer);
    const mine = ++run;
    files = []; names = []; end = null; extra = ''; beside = []; shown = PAGE; allNames = false; opened = ''; running = false;
    unfolded.clear();
    if (isIdle(q) || patternFault(q)) { paint(); keep(); return; }
    running = true;
    // The old results stay until the first new ones, so typing does not blink.
    paintStatus();
    stop = startSearch(toRequest(q, rootsOf()), {
      found: (f, n) => { files.push(...f); names.push(...n); paintSoon(); },
      end: e => { end = e; running = false; paint(); keep(); },
      fail: (code, message) => { running = false; fault = code === 'bad_pattern' ? message : code === 'no_rg' ? 'Needs ripgrep: brew install ripgrep' : code === 'no_folder' ? 'That folder is not there' : 'Search could not start. Reload the extension.'; paint(); paintForm(); },
    });
    const words = q.regex ? '' : termsOf(q).filter(t => !t.not && !t.regex).map(t => t.text).join(' ');
    if (!words || hasFilters(q) || q.where === 'names') return;
    // Saves and comments are searched too, wherever they are kept, and listed after the files.
    const saves = filterSaved(getSaved(), words).slice(0, 10);
    const threads = await notes.commentsSearch(words).catch(() => []);
    if (mine !== run) return;
    const section = (label: string, n: number, rows: string) => n ? `<div class="sect fe-srch-sect" data-level="group">${label}<span class="fe-grp-n">${n}</span></div>${rows}` : '';
    extra = section('Saved', saves.length, saves.map(p => `<a class="row fe-srch-hit fe-srch-file fe-srch-save" href="${esc(isWebPath(p.path) ? p.path : pageHref(fileHref(p.path)))}" data-path="${esc(p.path)}" title="${esc(short(p.path))}">${isWebPath(p.path) ? UI_ICON.link : icon(p.path)}<span class="fe-srch-tx"><span class="fe-sl">${esc(p.label || base(p.path))}</span><span class="fe-srch-dir">${esc((p.tags ?? []).map(t => '#' + t).join(' ') || short(dirOf(p.path)))}</span></span></a>`).join(''))
      + section('Comments', threads.length, threads.map(t => `<a class="row fe-srch-hit fe-srch-file fe-srch-comment" href="${esc(pageHref(fileHref(t.doc)))}" data-path="${esc(t.doc)}" title="${esc(short(t.doc))}">${UI_ICON.opinion}<span class="fe-srch-tx"><span class="fe-sl">${esc(base(t.doc))}${t.status === 'done' ? ' (done)' : ''}</span><span class="fe-srch-dir">${esc(t.line)}</span></span></a>`).join(''));
    beside = [saves.length ? `${saves.length} saved` : '', threads.length ? plural(threads.length, 'comment') : ''].filter(Boolean);
    paintSoon();
  }
  const keep = () => {
    const kept: Kept = { q, base: from, files, names, end, open: opened, top: scroller().scrollTop };
    let text = JSON.stringify(kept);
    if (text.length > KEEP_BYTES) text = JSON.stringify({ ...kept, files: [], names: [], end: null });
    nowPref.set(isIdle(q) ? '' : text);
  };
  const remember = () => { if (!isIdle(q)) recentPref.set([toText(q), ...recentPref.get().filter(t => t !== toText(q))].slice(0, 12)); };
  const scroller = () => layer ? list : (document.getElementById('fe-lenses') ?? list);

  const onlyNames = () => { const inText = new Set(files.map(f => f.path)); return names.filter(n => !inText.has(n.path)); };
  function paintStatus(): void {
    $('.fe-sq-status').hidden = isIdle(q);
    const total = files.reduce((n, f) => n + f.count, 0);
    const found = [files.length ? (total ? `${total.toLocaleString('en-US')} in ${plural(files.length, 'file')}` : plural(files.length, 'file')) : '', onlyNames().length ? plural(onlyNames().length, 'name') : '', ...beside].filter(Boolean).join(' · ');
    status.textContent = isIdle(q) ? '' : patternFault(q) ?? fault ? 'No results' : found + (end?.capped ? ' · first 400' : '') || (running ? 'Searching…' : 'No results');
    status.title = end?.copies ? `${end.copies} more in linked copies of a repo` : '';
    box!.classList.toggle('fe-sq-busy', running);
    $('[data-stop]').hidden = !running;
    $('.fe-sq-sort').hidden = files.length < 2;
    const star = $('[data-star]'), on = starPref.get().includes(toText(q));
    star.hidden = isIdle(q);
    star.innerHTML = line(LINE_ICON.bm, 14);
    star.setAttribute('aria-pressed', String(on));
    star.title = on ? 'Forget this search' : 'Keep this search';
    star.setAttribute('aria-label', star.title);
  }
  const lineRow = (f: FoundFile, l: FoundFile['lines'][number]) =>
    `<a class="row fe-srch-hit fe-srch-line${opened === `${f.path}:${l.n}` ? ' on' : ''}" href="${esc(pageHref(fileHref(f.path)) + lineHash(f.path, l.n))}" data-path="${esc(f.path)}" data-line="${l.n}"><span class="fe-srch-no">${l.n}</span><span class="fe-srch-snip">${marked(l.text, l.at)}</span></a>`;
  const fileRow = (path: string, at: [number, number][], n: number, mtime: number) => {
    const root = rootsOf()[0].replace(/\/$/, ''), dir = dirOf(path), rel = dir === root ? '' : dir.startsWith(root + '/') ? dir.slice(root.length + 1) : short(dir), name = base(path);
    return `<a class="row fe-srch-hit fe-srch-file${opened === path ? ' on' : ''}" href="${esc(pageHref(fileHref(path)))}" data-path="${esc(path)}" title="${esc(short(path))}">${icon(path)}<span class="fe-srch-tx"><span class="fe-sl">${marked(name, at)}</span>${rel ? `<span class="fe-srch-dir">${esc(rel)}</span>` : ''}</span>${n ? `<span class="fe-grp-n">${n}</span>` : `<span class="fe-rc-ago" title="${esc(whenText(mtime * 1000))}">${esc(ago(mtime))}</span>`}</a>`;
  };
  const linesOf = (f: FoundFile) => {
    // Up to three lines, the ones holding several of the words first; the rest open in place.
    const all = unfolded.has(f.path), best = [...f.lines].sort((a, b) => Number(!!b.best) - Number(!!a.best) || a.n - b.n).slice(0, LINES);
    const lines = all ? f.lines : best.sort((a, b) => a.n - b.n), more = f.lines.length - lines.length;
    return lines.map(l => lineRow(f, l)).join('') + (more > 0 ? `<button type="button" class="btn fe-srch-more" data-size="sm" data-unfold="${esc(f.path)}">${more} more</button>` : '');
  };
  function paintIdle(): string {
    const past = (label: string, list: string[], drop: string) => list.length ? `<div class="sect fe-srch-sect" data-level="group">${label}</div>${list.map(t =>
      `<div class="fe-srch-past"><button type="button" class="row" data-again="${esc(t)}">${label === 'Saved' ? line(LINE_ICON.bm, 14) : UI_ICON.clock}<span class="fe-sl">${esc(t)}</span></button><button type="button" class="btn" data-icon data-size="xs" data-${drop}="${esc(t)}" title="Forget" aria-label="Forget ${esc(t)}">${UI_ICON.close}</button></div>`).join('')}` : '';
    return past('Saved', starPref.get(), 'unstar') + past('Recent', recentPref.get().slice(0, 6), 'unrecent')
      + `<div class="sect fe-srch-sect" data-level="group">Narrow it down</div><div class="fe-srch-ex">${EXAMPLES.map(([t, what]) => `<button type="button" class="row" data-add="${esc(t)}"><code>${esc(t)}</code><span>${esc(what)}</span></button>`).join('')}</div>`;
  }
  function paint(): void {
    paintStatus();
    if (isIdle(q)) { list.innerHTML = paintIdle(); return; }
    const focus = document.activeElement instanceof HTMLElement && list.contains(document.activeElement) ? document.activeElement : null;
    const key = focus?.dataset.path, ln = focus?.dataset.line;
    const words = q.regex ? [] : termsOf(q).filter(t => !t.not && !t.regex).map(t => t.text.toLowerCase());
    const only = onlyNames().sort((a, b) => a.path.split('/').length - b.path.split('/').length || b.mtime - a.mtime);
    const nameRows = only.slice(0, allNames || !files.length ? 400 : NAMES), ranked = rankFiles(files, words, sort.value as Sort);
    const at = (p: string) => names.find(n => n.path === p)?.at ?? [];
    list.innerHTML = (only.length ? `<div class="sect fe-srch-sect" data-level="group">Names<span class="fe-grp-n">${only.length}</span></div>${nameRows.map(n => fileRow(n.path, n.at, 0, n.mtime)).join('')}${only.length > nameRows.length ? `<button type="button" class="btn fe-srch-more" data-size="sm" data-names>${UI_ICON.list}All ${only.length} names</button>` : ''}` : '')
      + (ranked.length ? `${only.length ? `<div class="sect fe-srch-sect" data-level="group">Text<span class="fe-grp-n">${ranked.length}</span></div>` : ''}${ranked.slice(0, shown).map(f => `<section class="fe-srch-f">${fileRow(f.path, at(f.path), f.count, f.mtime)}${linesOf(f)}</section>`).join('')}${ranked.length > shown ? `<button type="button" class="btn fe-srch-more" data-size="sm" data-next>${ranked.length - shown} more files</button>` : ''}` : '')
      + extra;
    // Nothing found: the ways to look wider that apply.
    if (end && !list.innerHTML) list.innerHTML = `<div class="fe-srch-none">${[
      q.scope !== 'home' ? `<button type="button" class="btn" data-size="sm" data-wider="scope" title="Search the whole home folder">${line(LINE_ICON.home, 14)}Everywhere</button>` : '',
      hasFilters(q) || q.where !== 'all' ? `<button type="button" class="btn" data-size="sm" data-wider="filters" title="Search again without filters">${GLYPH.filter}Clear filters</button>` : '',
      q.ignored ? '' : `<button type="button" class="btn" data-size="sm" data-wider="ignored" title="Files git ignores, and packages">${UI_ICON.eye}Ignored files</button>`].join('')}</div>`;
    if (key) [...list.querySelectorAll<HTMLElement>('[data-path]')].find(r => r.dataset.path === key && r.dataset.line === ln)?.focus({ preventScroll: true });
  }

  const win = document.createElement('div');
  win.className = 'fe-dlg fe-srch-win';
  win.innerHTML = `<div class="fe-dlg-bg scrim"></div><div class="panel fe-srch-box" role="dialog" aria-label="Search"><div class="fe-srch-left"></div>
    <div class="fe-srch-pv"><div class="bar fe-srch-pv-h" hidden><a class="fe-srch-pv-n"></a><span class="fe-srch-dir"></span><span class="fe-seg" role="group" aria-label="View" hidden></span><button type="button" class="btn" data-variant="solid" data-open title="Open this file">${UI_ICON.external}Open</button></div><div class="fe-srch-pv-b"></div></div></div>`;
  const pv = <T extends HTMLElement = HTMLElement>(s: string) => win.querySelector<T>(s)!;
  const view = mountFileView({ body: pv('.fe-srch-pv-b'), modes: pv('.fe-srch-pv-h .fe-seg'), notify: app.toast, onText: () => {}, onKey: t => { if (t === 'Esc') layer?.close('esc'); } });
  wireSize($('[data-sizes]'), pv('.fe-srch-box'), 'search');
  let pvRow: HTMLElement | null = null, pvSeq = 0;
  async function preview(row: HTMLElement): Promise<void> {
    if (row === pvRow || !row.dataset.path) return;
    pvRow = row;
    const mine = ++pvSeq, path = row.dataset.path, body = pv('.fe-srch-pv-b');
    list.querySelectorAll('.on').forEach(r => r.classList.remove('on'));
    row.classList.add('on');
    pv('.fe-srch-pv-h').hidden = false;
    pv('.fe-srch-pv-n').textContent = base(path);
    pv('.fe-srch-pv-h .fe-srch-dir').textContent = short(dirOf(path));
    const f = files.find(x => x.path === path), n = Number(row.dataset.line ?? f?.lines[0]?.n ?? 0);
    view.clear();
    if (path.endsWith('/') || isWebPath(path)) { body.innerHTML = ''; return; }
    if (!n) { view.show({ name: base(path), href: fileHref(path), isDir: false, isParent: false, isHidden: false, rawBytes: -1, dateMs: NaN, dateStr: '' }); return; }
    const r = await notes.around(path, n).catch(() => null);
    if (mine !== pvSeq) return;
    if (!r) { body.innerHTML = '<p class="fe-home-none">This file could not be read</p>'; return; }
    const hits = new Map(f?.lines.map(l => [l.n, l]) ?? []);
    const spans = (text: string, l?: FoundFile['lines'][number]): [number, number][] => {
      // The result's line may be shortened; its marked words are found again in the full one.
      const out: [number, number][] = [];
      for (const [a, b] of l?.at ?? []) { const w = l!.text.slice(a, b), i = text.indexOf(w, out.length ? out[out.length - 1][1] : 0); if (w && i >= 0) out.push([i, i + w.length]); }
      return out;
    };
    body.innerHTML = `<pre class="fe-srch-ctx">${r.lines.map((t, i) => { const no = r.from + i; return `<span class="fe-srch-cl${no === n ? ' at' : ''}"><i>${no}</i><span>${marked(t, spans(t, hits.get(no))) || ' '}</span></span>`; }).join('')}</pre>`;
    body.querySelector('.at')?.scrollIntoView({ block: 'center' });
  }
  function openLarge(): void {
    if (layer) return;
    const back = box!.parentElement!, next = box!.nextSibling;
    (document.getElementById('fe') ?? document.body).append(win);
    pv('.fe-srch-left').append(box!);
    layer = openLayer(win, {
      kind: 'dialog', place: 'none', focus: input, backdrop: pv('.fe-dlg-bg'), keepOnEsc: () => !!sheetLayer?.open,
      onClose: () => { back.insertBefore(box!, next); win.remove(); layer = null; pvRow = null; view.clear(); pv('.fe-srch-pv-h').hidden = true; },
    });
    const first = list.querySelector<HTMLElement>('.on[data-path]') ?? list.querySelector<HTMLElement>('[data-path]');
    if (first) void preview(first);
  }
  app.openSearch = words => { if (words !== undefined) set({ words }); openLarge(); };

  function openRow(row: HTMLElement): void {
    const path = row.dataset.path!, ln = Number(row.dataset.line ?? 0);
    opened = ln ? `${path}:${ln}` : path;
    remember();
    keep();
    if (isWebPath(path)) { openIn(path, 'chrome-tab'); return; }
    layer?.close('api');
    app.strip.go(path, ln ? lineHash(path, ln) : '');
  }
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      // A filter is taken out of the words once the space after it is typed.
      const next = /\s$/.test(input.value) ? lift({ ...q, words: input.value }) : { ...q, words: input.value.trim() };
      if (toText(next) === toText(q) && next.regex === q.regex) return;
      q = next; fault = null;
      if (/\s$/.test(input.value) && q.words !== input.value.trim()) input.value = q.words ? q.words + ' ' : '';
      paintForm();
      void search();
    }, 220);
  });
  const rows = () => [...list.querySelectorAll<HTMLElement>('a.row,button.row')];
  box.addEventListener('keydown', e => {
    if (e.target === input) {
      e.stopPropagation();
      if (e.key === 'Enter') { e.preventDefault(); clearTimeout(timer); input.value = input.value.trim(); set({ words: input.value }); input.value = q.words; remember(); }
      else if (e.key === 'ArrowDown') { const r = rows()[0]; if (r) { e.preventDefault(); r.focus(); } }
      else if (e.key === 'Escape' && (input.value || hasFilters(q))) { e.preventDefault(); input.value = ''; set({ words: '', ...NO_FILTERS }); }
      else if (e.key === 'Escape') layer?.close('esc');
      return;
    }
    const all = rows(), i = all.indexOf(document.activeElement as HTMLElement);
    if (i < 0 || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    e.preventDefault(); e.stopPropagation();
    if (e.key === 'ArrowUp' && i === 0) input.focus(); else all[Math.min(all.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))].focus();
  });
  list.addEventListener('focusin', e => { const r = (e.target as Element).closest<HTMLElement>('a.row'); if (layer && r) void preview(r); });
  list.addEventListener('dblclick', e => { const r = (e.target as Element).closest<HTMLElement>('a.row'); if (layer && r) openRow(r); });
  box.addEventListener('click', e => {
    const t = e.target as Element;
    // Only this panel's own parts answer: the page around it has data- attributes of its own.
    const hit = (s: string) => { const m = t.closest<HTMLElement>(s); return m && box.contains(m) ? m : null; };
    const row = hit('#fe-srch-list a.row');
    if (row) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      // Handled here, so the sidebar's own link handler does not take the line number for part of a file name.
      e.preventDefault();
      e.stopPropagation();
      if (e.altKey) { app.strip.open(row.dataset.path!, true); app.toast('Kept as a tab'); return; }
      // In the window a click shows the text beside it; Enter, a double click or Open goes there.
      if (layer && e.detail > 0) { row.focus(); void preview(row); } else openRow(row);
      return;
    }
    const mode = hit('[data-mode]')?.dataset.mode;
    if (mode) { set({ words: input.value.trim(), [mode]: !q[mode as 'regex'] }); return; }
    if (hit('[data-stop]')) { stop(); running = false; paint(); keep(); return; }
    if (hit('[data-large]')) { openLarge(); return; }
    if (hit('[data-shut]')) { layer?.close('api'); return; }
    const f = hit('[data-filter]');
    if (f) {
      if (sheetLayer?.open) { sheetLayer.close('api'); return; }
      paintSheet();
      (document.getElementById('fe') ?? document.body).append(sheet);
      sheetLayer = openLayer(sheet, { kind: 'popover', anchor: f, align: 'end', role: 'dialog', label: 'Filters', group: 'menu', onClose: () => sheet.remove() });
      return;
    }
    const drop = hit('[data-drop]')?.dataset.drop;
    if (drop) {
      const [key, v] = [drop.slice(0, drop.indexOf(':')), drop.slice(drop.indexOf(':') + 1)];
      set(key === 'changed' ? { changed: '' } : key === 'ignored' ? { ignored: false } : { [key]: (q[key as 'kinds'] as string[]).filter(x => x !== v) });
      return;
    }
    if (hit('[data-star]')) { const s = toText(q), on = starPref.get().includes(s); starPref.set(on ? starPref.get().filter(x => x !== s) : [s, ...starPref.get()]); paintStatus(); return; }
    const wider = hit('[data-wider]')?.dataset.wider;
    if (wider) { set(wider === 'scope' ? { scope: 'home', folder: '' } : wider === 'ignored' ? { ignored: true } : { ...NO_FILTERS, where: 'all' }); return; }
    const un = hit('[data-unfold]');
    if (un) { unfolded.add(un.dataset.unfold!); paint(); return; }
    if (hit('[data-names]')) { allNames = true; paint(); return; }
    if (hit('[data-next]')) { shown += PAGE; paint(); return; }
    const again = hit('[data-again]');
    if (again) { input.value = ''; q = { ...EMPTY_QUERY }; set({ words: again.dataset.again! }); input.value = q.words; remember(); input.focus(); return; }
    const gone = hit('[data-unstar],[data-unrecent]');
    if (gone) { const s = gone.dataset.unstar ?? gone.dataset.unrecent, pref = gone.dataset.unstar !== undefined ? starPref : recentPref; pref.set(pref.get().filter(x => x !== s)); paint(); return; }
    const add = hit('[data-add]');
    if (add) { input.value = [input.value.trim(), add.dataset.add].filter(Boolean).join(' '); input.focus(); const i = input.value.length - add.dataset.add!.length; input.setSelectionRange(i + (add.dataset.add!.indexOf(':') + 1), input.value.length); }
  });
  where.addEventListener('change', () => set({ where: where.value as Where }));
  sort.addEventListener('change', () => { sortPref.set(sort.value); paint(); });
  pv('[data-open]').addEventListener('click', () => { if (pvRow) openRow(pvRow); });

  // Coming to a page from a result shows the list as it was left. A search of "this folder" stays with the folder it was made in.
  let back: Kept | null = null;
  try { back = JSON.parse(nowPref.get() || 'null'); } catch { back = null; }
  if (back?.q) {
    q = { ...EMPTY_QUERY, ...back.q };
    if (q.scope === 'here' && back.base !== here) q = { ...q, scope: 'folder', folder: back.base };
    else if (q.scope === 'project') q = { ...q, scope: 'folder', folder: back.base };
    ({ files, names, end } = back);
    opened = back.open ?? '';
  }
  paintForm();
  paint();
  let asked = false;
  document.addEventListener('bfb-lens', e => {
    if ((e as CustomEvent).detail !== 'search') return;
    if (!asked) { asked = true; void notes.projectOf(here).then(r => { project = r; paintScope(); }, () => {}); }
    if (back?.top) requestAnimationFrame(() => { scroller().scrollTop = back?.top ?? 0; back = null; });
    if (!files.length && !names.length && !end && !running) void search();
  });
  document.addEventListener('bfb-lens-open', e => { if ((e as CustomEvent).detail === 'search') { input.focus({ preventScroll: true }); input.select(); } });
}
