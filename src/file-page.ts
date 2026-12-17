// A file opened directly in the tab gets the same picture as the preview,
// inside the explorer's own shell: the main column shows a small bar (size,
// raw, copy), a table of contents for markdown, and the matching renderer.
// main.ts builds the shell and calls mountFileContent. HTML source is fetched
// after takeover because the document contains rendered text, not source.
import { makeToast } from './toast';
import { notes, stampIfKept } from './notes';
import { setPageDoc } from './page-doc';
import { learnDoc } from './doc-icons';
import { showMark, wireMarkPicker } from './doc-icon-ui';
import { errorText } from './errors';
import { askYesNo } from './ask-yes-no';
import { ARCHIVE_EXTS, esc, whenText, fileHref } from './utils';
import { holdScroll } from './scroll-hold';
import {
  CODE_EXTS, TABLE_EXTS, JSONL_EXTS,
  renderCode,
} from './renderers';
import { diagnose, renderFile, type Diagnostic } from './formats';
import { revealInTab, clearTabs } from './doc-tabs';
import { ddHtml } from './controls';
import { fetchFileText } from './file-fetch';
import { fileMeta, metaChips, metaSummary } from './file-meta';
import { UI_ICON, GLYPH } from './control-icons';
import { openLayer } from './layer';
import { getSettings, saveSettings, textPref, jsonPref, flagPref, choicePref, homeDir } from './storage';
import { go } from './nav';
import { editableRoot, editableFoldersOf, openFileEditor, type FileEditor } from './file-editor';
import { askSidebar } from './side-shown';
import { attachFind } from './find-in-page';
import { mountComments, type CommentsPanel } from './comments-ui';
import { askToAllow } from './allow-folder';
import { markPlace } from './nav';
import { mountCodeNav, lineFrom } from './code-nav';
import { watch } from './watch';
import type { FileContent } from './app';
import { KEEP_BTN } from './doc-keep';
import { wireRailBox } from './rail-box';
import { copyWithCheck } from './copy-done';
import { wireDocExport } from './export-window';

const scrollPref = jsonPref<Record<string, number>>('bfb-page-scroll-v1', {}, v => !!v && typeof v === 'object');
export const tocPref = flagPref('bfb-page-toc-v1', true);
// Which tab the rail shows, Contents or Comments; a per-reader choice.
const railTabPref = choicePref('bfb-page-rail-tab-v1', ['toc', 'cm'], 'toc');
/** The reading column's width; v1 held a plain on or off. */
export const columnPref = textPref('bfb-page-column-v2');
// A preference hears other tabs but not this one, so Settings tells the open page through here.
let columnHeard: (() => void) | null = null;
export function setColumn(mode: string): void { columnPref.set(mode); columnHeard?.(); }
const oldColumnPref = textPref('bfb-page-column-v1');
/// The page whose side card was opened on request, so a reload of it opens the card again.
const askedPref = textPref('bfb-page-asked-v1', '', 'tab');
/// The file to open for editing when its page loads: one just renamed while being edited.
const editAgain = textPref('bfb-edit-again-v1', '', 'tab');
type ColumnMode = 'unset' | 'xl' | 'lg' | 'md';
const COLUMN_MODES: ColumnMode[] = ['unset', 'xl', 'lg', 'md'];
const COLUMN_WIDTHS: Record<ColumnMode, string> = { unset: 'full', xl: '150ch', lg: '130ch', md: '80ch' };
/** The names the reader sees; storage keeps the older codes (`md` is Narrow) so an older build still reads the choice. */
export const COLUMN_NAMES: Record<ColumnMode, string> = { unset: 'Full', xl: 'Wide', lg: 'Medium', md: 'Narrow' };
export function columnMode(value: unknown): ColumnMode {
  if (value === true || value === '1') return 'md';
  return COLUMN_MODES.includes(value as ColumnMode) ? value as ColumnMode : 'unset';
}
export function savedColumnMode(fallback: unknown): ColumnMode {
  return columnMode(columnPref.get() || oldColumnPref.get() || fallback);
}

export function parseExcludedExtensions(value: string): string[] {
  return [...new Set(value.split(/[\s,]+/).map(x => x.replace(/^\*?\./, '').toLowerCase())
    .filter(x => /^[a-z0-9][a-z0-9_-]*$/.test(x)))];
}

/** The kind of file a page shows, or null when Chrome keeps it. `text` is set when Chrome has already shown it as plain text. */
export function filePageExt(pathname: string, text = false): string | null {
  if (pathname.endsWith('/')) return null;
  const name = decodeURIComponent(pathname.split('/').pop() || '');
  const bare = name.toLowerCase();
  const ext = ['dockerfile', 'containerfile', 'makefile', 'gitignore'].includes(bare)
    ? bare : name.includes('.') ? name.split('.').pop()!.toLowerCase() : '';
  if (!ext) return text ? 'txt' : null;
  if (CODE_EXTS.has(ext) || TABLE_EXTS.has(ext) || JSONL_EXTS.has(ext) || ext === 'json' || ARCHIVE_EXTS.has(ext)) return ext;
  return text && /^[a-z0-9][\w+-]*$/.test(ext) ? ext : null;
}

// HTML reads as its source here; its rendered page is Chrome's own, or the editor's Rich view.
const renderBody = (text: string, ext: string, href: string): string => renderFile(text, ext, href, 'page');

/** One problem: its line number, which jumps to the source, and what is wrong. */
const diagRow = (d: Diagnostic) =>
  `<button type="button" class="fe-diag-row ${d.severity}" data-line="${d.line}" title="Show line ${d.line} in the source"><span class="fe-diag-ln">${d.line}</span><span>${esc(d.message)}</span></button>`;

/** The problems a checker found, as one quiet strip; each line number jumps to the source. */
function diagStrip(diags: Diagnostic[]): string {
  if (!diags.length) return '';
  const errors = diags.filter(d => d.severity === 'error').length;
  const warns = diags.length - errors;
  const head = [errors && `${errors} error${errors > 1 ? 's' : ''}`, warns && `${warns} warning${warns > 1 ? 's' : ''}`].filter(Boolean).join(', ');
  const rows = diags.slice(0, 8).map(diagRow).join('');
  const more = diags.length > 8 ? `<span class="fe-diag-more">and ${diags.length - 8} more</span>` : '';
  return `<details class="fe-diag card ${errors ? 'error' : 'warn'}"${errors ? ' open' : ''}><summary>${head}</summary>${rows}${more}</details>`;
}

/** Marks the source rows that have a problem, with the message on hover. */
export function markRows(rows: ArrayLike<Element>, diags: Diagnostic[]): void {
  for (const d of diags) {
    const row = rows[d.line - 1] as HTMLElement | undefined;
    if (!row) continue;
    if (!row.classList.contains('err')) row.classList.add(d.severity === 'error' ? 'err' : 'warn');
    if (d.severity === 'error') row.classList.replace('warn', 'err');
    row.title = row.title ? `${row.title}\n${d.message}` : d.message;
    row.dataset.tip = 'problem';
    row.dataset.line = String(d.line);
  }
}

// What a picture or table is called in the contents: the picture's own words or
// file name, the table's first row. A picture inside a link is a badge or a button, and is left out.
function figureName(f: HTMLElement): string {
  if (f instanceof HTMLImageElement) return f.closest('a') ? '' : f.alt.trim() || decodeURIComponent(f.src.startsWith('data:') ? 'Picture' : f.src.split(/[?#]/)[0].split('/').pop() || 'Picture');
  return [...f.querySelector('tr')?.children ?? []].map(c => c.textContent!.trim()).filter(Boolean).join(', ') || 'Table';
}

// List the headings (the renderer gave them ids) in the rail, with the pictures
// and tables under the heading they follow; returns how many rows.
function buildToc(page: HTMLElement, toc: HTMLElement): number {
  const heads = [...page.querySelectorAll<HTMLElement>('.fe-md :is(h1,h2,h3,h4,img,table)')];
  let under = 1, n = 0;
  toc.innerHTML = heads.map(h => {
    if (/^(IMG|TABLE)$/.test(h.tagName)) {
      const name = figureName(h);
      if (!name) return '';
      h.id ||= `bfb-figure-${++n}`;
      h.dataset.figure = '';
      return `<a href="#${esc(h.id)}" class="row fe-toc-fig fe-toc-h${Math.min(4, under + 1)}" data-id="${esc(h.id)}" title="${esc(name)}">${h.tagName === 'IMG' ? UI_ICON.image : UI_ICON.table}<span>${esc(name)}</span></a>`;
    }
    under = Number(h.tagName[1]);
    const text = (h.textContent || '').replace(/#$/, '').trim();
    return `<a href="#${esc(h.id)}" class="row fe-toc-${h.tagName.toLowerCase()}" data-id="${esc(h.id)}" title="${esc(text)}">${esc(text)}</a>`;
  }).join('');
  return toc.childElementCount;
}

// Mark the ToC row of the heading in view, on every scroll of the page.
function spy(page: HTMLElement, toc: HTMLElement): void {
  // Headings in a tab that is not open are not on the page to be read.
  const heads = [...page.querySelectorAll<HTMLElement>('.fe-md h1, .fe-md h2, .fe-md h3, .fe-md h4')].filter(h => !h.closest('[data-tab-off]'));
  const top = page.getBoundingClientRect().top + 40;
  // The section you are reading: the last heading above the line, the first
  // one before any is reached, and the last one once a page that scrolls is
  // scrolled to its end. A page too short to scroll sits at its top, so its
  // first heading stays marked there.
  let current: HTMLElement | null = heads[0] ?? null;
  for (const h of heads) { if (h.getBoundingClientRect().top <= top) current = h; else break; }
  if (heads.length && page.scrollTop > 0 && page.scrollTop + page.clientHeight >= page.scrollHeight - 2) current = heads[heads.length - 1];
  // A heading picked from the contents stays marked while it is on screen,
  // even when the page cannot scroll it to the top.
  const picked = toc.dataset.pin ? document.getElementById(toc.dataset.pin) : null;
  if (picked) {
    const r = picked.getBoundingClientRect(), p = page.getBoundingClientRect();
    if (r.top >= p.top - 1 && r.top < p.bottom) current = picked;
  }
  let on: HTMLElement | null = null;
  toc.querySelectorAll<HTMLElement>('a').forEach(a => { const hit = !!current && a.dataset.id === current.id; a.classList.toggle('on', hit); if (hit) on = a; });
  // Keep the marked row in view inside the rail.
  const box = toc;
  const row = on as HTMLElement | null;
  if (row) {
    const r = row.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (r.top < b.top || r.bottom > b.bottom) box.scrollTop += r.top - b.top - box.clientHeight / 3;
  }
}

function scrollMemory(): Record<string, number> {
  return scrollPref.get();
}
function rememberScroll(path: string, top: number): void {
  const m = scrollMemory();
  m[path] = top;
  const keys = Object.keys(m);
  if (keys.length > 200) for (const k of keys.slice(0, keys.length - 200)) delete m[k];
  scrollPref.set(m);
}

// The markup the shell places in its main column, under the strip. The file bar is written in slot order:
// the mode, how it reads, what is done to the file, then Find and the panes (docs/system/toolbar.md).
export function renderFileContent(): string {
  return `
      <div id="fe-fp-bar" class="bar">
        <button id="fe-fp-icon" class="btn" data-icon title="Icon and colour" aria-label="Icon and colour" hidden></button>
        <button id="fe-fp-edit" class="btn" data-variant="solid" title="Edit this file (e e)">${GLYPH.edit}Edit</button>
        <button id="fe-fp-raw" class="btn" title="Raw text (r)">${GLYPH.raw}<span>Raw</span></button>
        <button id="fe-fp-column" class="btn" title="Cycle reading width">${GLYPH.column}<span class="fe-fp-column-label">Full width</span></button>
        <span id="fe-fp-tabs" hidden>${ddHtml('fe-fp-tabs-level', [], 'Show the headings of one level as tabs', 'quiet')}</span>
        <button id="fe-fp-wrap" class="btn" title="Wrap long lines in raw text and code">${GLYPH.wrap}<span>Wrap</span></button>
        ${KEEP_BTN}
        <button id="fe-fp-copy" class="btn" title="Copy the file">${GLYPH.copyPage}<span>Copy</span></button>
        <button id="fe-fp-export" class="btn" title="Save or copy in another format" aria-haspopup="menu" hidden>${UI_ICON.export}<span>Export</span></button>
        <span class="fe-bar-end">
        <span id="fe-ff" title="Find (/) · Enter next · ⇧Enter previous">
          ${GLYPH.find}
          <input id="fe-ff-q" type="text" placeholder="Find" spellcheck="false" autocomplete="off" aria-label="Find in this file" title="Find (/) · Enter next · ⇧Enter previous">
          <span id="fe-ff-n" aria-live="polite"></span>
          <button id="fe-ff-prev" class="btn" data-icon data-size="xs" title="Previous match (Shift+Enter)" disabled>${GLYPH.prev}</button>
          <button id="fe-ff-next" class="btn" data-icon data-size="xs" title="Next match (Enter)" disabled>${GLYPH.next}</button>
        </span>
        <span class="fe-fp-panes">
          <button id="fe-fp-toc" class="btn" data-icon title="On this page: the headings" aria-label="On this page" hidden>${UI_ICON.contents}</button>
          <button id="fe-fp-cm" class="btn" data-icon title="Comments (⇧C)" aria-label="Comments" hidden>${UI_ICON.comment}<span id="fe-fp-cm-n"></span></button>
        </span>
        </span>
      </div>
      <div id="fe-doc-tabs" hidden></div>
      <div id="fe-fp">
        <div id="fe-page" tabindex="-1"></div>
        <div id="fe-fe" hidden></div>
        <aside id="fe-toc-rail" hidden>
          <div class="fe-toc-head"><h3 class="sect fe-rail-title" data-level="panel"><span class="fe-rail-ico"></span><span class="fe-rail-name"></span><span class="badge fe-rt-n" data-tone="solid" id="fe-cm-n"></span></h3></div>
          <nav id="fe-toc"></nav>
          <div id="fe-cm" role="tabpanel" aria-label="Comments" hidden></div>
        </aside>
      </div>`;
}

/// Below this pane width the card never docks beside the text.
const TOC_ROOMY = 1000;
/// The room the docked card needs right of the text: its width, its 16px inset and a gap.
const RAIL_ROOM = { toc: 240 + 16 + 16, cm: 320 + 16 + 16 } as const;

/** A line asked for in a file with no symbols still lights and comes into view. */
function goLinePlain(page: HTMLElement, [from, to]: [number, number]): boolean {
  const rows = page.querySelectorAll<HTMLElement>('.fe-cl');
  if (!rows[from - 1]) return false;
  for (let n = from; n <= Math.min(to, rows.length); n++) rows[n - 1].classList.add('at');
  rows[from - 1].scrollIntoView({ block: 'center' });
  return true;
}

/** A rendered document has no lines, so the block holding the line's first words is shown and lit for a moment. */
function goLineRendered(page: HTMLElement, text: string, line: number): boolean {
  const words = (text.split('\n')[line - 1] ?? '').replace(/^[\s>#*+|-]+|^\s*\d+[.)]\s+|\[[ x]\]/g, ' ').replace(/[*_`|]|\]\([^)]*\)|\[/g, ' ').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return false;
  const flat = (s: string) => s.replace(/\s+/g, ' ').trim();
  for (const n of [8, 4, 2, 1]) {
    const want = words.slice(0, n).join(' ');
    const hit = [...page.querySelectorAll<HTMLElement>('h1,h2,h3,h4,h5,h6,p,li,tr,pre,dt,dd')].filter(b => flat(b.textContent ?? '').includes(want)).pop();
    if (!hit) continue;
    hit.scrollIntoView({ block: 'center' });
    hit.classList.add('fe-area-flash');
    setTimeout(() => hit.classList.remove('fe-area-flash'), 1600);
    return true;
  }
  return false;
}

/** Where in the source the reader is: the first block at the top of the view, found by its words. Zero when it cannot be placed. */
function readingOffset(page: HTMLElement, text: string): number {
  if (page.scrollTop < 8) return 0;
  const top = page.getBoundingClientRect().top;
  const blocks = page.querySelectorAll<HTMLElement>('h1,h2,h3,h4,h5,h6,p,li,pre,td,.fe-cl');
  for (let i = 0; i < blocks.length && i < 20000; i++) {
    const r = blocks[i].getBoundingClientRect();
    if (r.bottom <= top) continue;
    // The first few words as written; marks like ** can split longer runs, so try shorter ones too.
    const words = (blocks[i].textContent ?? '').replace(/^\d+(?=\D)/, '').trim().split(/\s+/);
    for (const n of [6, 3, 1]) {
      const at = text.indexOf(words.slice(0, n).join(' '));
      if (words[0] && at >= 0) return at;
    }
    return 0;
  }
  return 0;
}

export function mountFileContent(opts: { ext: string; text: string; rawPath: string; href: string; column?: boolean | ColumnMode;
  /** Open another file at a line, for a name defined there. */
  /** The icon this file picks for itself is another one now. */
  iconChanged?(): void;
  openAt?(path: string, line: number): void;
  /** Rename this file on disk, asking beside `anchor`; `done` hears the new path. */
  rename?(anchor: HTMLElement, done: (to: string) => void): void;
  /** Move this file to .trash and go elsewhere. False when it stayed. */
  del?(root: string, rel: string): Promise<boolean>;
}): FileContent {
  const { ext, rawPath, href } = opts;
  let text = opts.text;
  // Set before the first draw, so a view finds the words as soon as the page has them.
  setPageDoc({ path: rawPath, text: () => text, save: change => saveChange(change) });
  const page = document.getElementById('fe-page')!;
  // The reading column holds focus on arrival, so PageDown, Space and the arrows scroll it straight away.
  page.tabIndex = -1;
  page.focus({ preventScroll: true });
  const toc = document.getElementById('fe-toc')!;
  const rail = document.getElementById('fe-toc-rail')!;
  const tocBtn = document.getElementById('fe-fp-toc')!;
  const rawBtn = document.getElementById('fe-fp-raw')!;
  const colBtn = document.getElementById('fe-fp-column')!;
  const findBox = document.getElementById('fe-ff')!;
  const find = attachFind(page, document.getElementById('fe-ff-q') as HTMLInputElement, document.getElementById('fe-ff-n')!,
    document.getElementById('fe-ff-prev')!, document.getElementById('fe-ff-next')!);
  const isMd = ext === 'md' || ext === 'mdx';
  // In code the side card lists the file's symbols, and a click on a name looks it up.
  const code = mountCodeNav({ page, path: rawPath, ext, text: () => text, open: (path, line) => opts.openAt?.(path, line) });
  let raw = false;
  let headings = 0;
  // Two remembered choices: the contents rail open or folded, and a reading
  // column instead of the full width (full width is the owner's default).
  let tocOpen = tocPref.get();
  // A pane too narrow for a full text column beside the card folds the card
  // to its button; opening it then lays it over the text for a moment
  // instead of squeezing the column.
  let tight = false, peek = askedPref.get() === opts.rawPath;
  let column = savedColumnMode(opts.column);
  const fe = document.getElementById('fe')!;

  // One record of the file's facts feeds the file bar, status bar and count.
  const paintMeta = (shown = text) => {
    const fm = fileMeta(shown, ext, rawPath);
    const row = document.getElementById('fe-status-meta');
    if (row) row.innerHTML = metaChips(fm);
    const count = document.getElementById('fe-count');
    if (count) count.textContent = metaSummary(fm);
  };
  paintMeta();
  const paint = () => {
    for (const mode of COLUMN_MODES) fe.classList.toggle(`fe-column-${mode}`, column === mode);
    colBtn.classList.toggle('on', column !== 'unset');
    colBtn.querySelector('.fe-fp-column-label')!.textContent = `${COLUMN_NAMES[column]} width`;
    const next = COLUMN_MODES[(COLUMN_MODES.indexOf(column) + 1) % COLUMN_MODES.length];
    const named = (m: ColumnMode) => m === 'unset' ? 'Full' : `${COLUMN_NAMES[m]} (${COLUMN_WIDTHS[m]})`;
    colBtn.title = `Reading width: ${named(column)}. Click for ${named(next)}`;
    colBtn.style.display = isMd && !raw ? '' : 'none';
    // While editing, the editor's own Raw / Split / Rich switch is the only view control.
    rawBtn.style.display = editor ? 'none' : '';
    // The rail holds Contents (a markdown page with at least two headings) and
    // Comments (any markdown page); the two buttons right of find show it on
    // one or the other, or hide it. While editing only Comments stays.
    const cmOpen = comments?.open() ?? 0;
    const hasToc = headings >= 2 && !editor;
    const tab = code ? 'toc' : railTab === 'toc' && !hasToc ? 'cm' : railTab;
    const open = tight ? peek : tocOpen;
    rail.hidden = !(isMd || code) || (raw && isMd) || !open || (tab === 'cm' ? railTab !== 'cm' && !cmOpen : !hasToc);
    rail.dataset.tab = tab;
    toc.hidden = tab !== 'toc';
    cmBox.hidden = tab !== 'cm';
    rail.querySelector('.fe-rail-ico')!.innerHTML = tab === 'cm' ? UI_ICON.comment : UI_ICON.contents;
    rail.querySelector('.fe-rail-name')!.textContent = tab === 'cm' ? 'Comments' : code ? 'Symbols' : 'On this page';
    cmN.textContent = tab === 'cm' && cmOpen ? String(cmOpen) : '';
    cmBtn.hidden = !isMd;
    tocBtn.hidden = !hasToc;
    (cmBtn as HTMLButtonElement).disabled = (tocBtn as HTMLButtonElement).disabled = raw && isMd;
    cmBtn.title = raw ? 'Comments sit on the rendered page; leave Raw to see them' : 'Comments (⇧C)';
    for (const [b, t] of [[tocBtn, 'toc'], [cmBtn, 'cm']] as const) {
      const on = !rail.hidden && tab === t;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    }
    cmBtnN.textContent = cmOpen ? String(cmOpen) : '';
    rail.classList.toggle('peek', tight && peek);
    if (!rail.hidden) railBox.apply();
    findBox.hidden = !!editor;
  };
  const iconBtn = document.getElementById('fe-fp-icon')!;
  iconBtn.hidden = !isMd;
  if (isMd) wireMarkPicker(iconBtn);
  const render = () => {
    if (isMd) { if (learnDoc(rawPath, text)) opts.iconChanged?.(); showMark(iconBtn, rawPath); }
    paintMeta();
    const top = page.scrollTop;
    const diags = diagnose(ext, text);
    // What a strict YAML reader said about the front matter shows inside the
    // front matter box, which still lists every value it could read.
    const fmEnd = isMd && !raw && /^---\r?\n/.test(text) ? text.split('\n').findIndex((l, k) => k > 0 && /^(---|\.\.\.)\s*$/.test(l)) + 1 : 0;
    const inBox = fmEnd > 0 ? diags.filter(d => d.line <= fmEnd) : [];
    page.innerHTML = diagStrip(diags.filter(d => !inBox.includes(d))) + (raw ? renderCode(text, JSONL_EXTS.has(ext) ? 'json' : ext) : renderBody(text, ext, href));
    const box = inBox.length ? page.querySelector('.fe-md-fm') : null;
    if (box) box.closest('details')?.setAttribute('open', '');
    if (box) box.insertAdjacentHTML('beforeend', `<div class="fe-md-fm-warn notice" data-tone="warn">${inBox.map(diagRow).join('')}<span class="fe-md-fm-note">Shown as written; a strict YAML reader would not accept it.</span></div>`);
    else if (inBox.length) page.insertAdjacentHTML('afterbegin', diagStrip(inBox));
    markRows(page.querySelectorAll('.fe-cl'), diags);
    clearTabs();
    headings = code ? code.draw(toc) : !raw && isMd ? buildToc(page, toc) : 0;
    page.scrollTop = top;
    rawBtn.classList.toggle('on', raw);
    paint();
    if (code) code.spy(toc); else spy(page, toc);
    find.refresh();
    comments?.redraw();
  };
  // `editor` is declared below; render runs before any editor exists.
  let editor: FileEditor | null = null;
  // The comments panel shares the rail; it mounts once the editable root is known.
  const cmBox = document.getElementById('fe-cm')!;
  const cmN = document.getElementById('fe-cm-n')!;
  const cmBtn = document.getElementById('fe-fp-cm')!;
  const cmBtnN = document.getElementById('fe-fp-cm-n')!;
  let comments: CommentsPanel | null = null;
  let railTab = railTabPref.get();
  // Show the rail on one pane; the remembered open state follows.
  // Whether the reader opened the card themselves, rather than it opening as remembered.
  let asked = peek;
  const setAsked = (v: boolean) => { asked = v; askedPref.set(v ? rawPath : ''); };
  const showPane = (t: 'toc' | 'cm') => {
    railTab = t; railTabPref.set(t);
    setAsked(true);
    tight = measureTight();
    if (tight) peek = true; else if (!tocOpen) { tocOpen = true; tocPref.set(true); }
    paint();
    if (t === 'toc') spy(page, toc);
  };
  // The bar's button for a pane hides the rail when that pane is showing.
  const togglePane = (t: 'toc' | 'cm') => {
    if (rail.hidden || rail.dataset.tab !== t) { showPane(t); return; }
    setAsked(false);
    if (tight) peek = false; else { tocOpen = false; tocPref.set(false); }
    paint();
  };
  const fp = document.getElementById('fe-fp');
  // The card docks only where it fits right of the text column; anywhere else it
  // stays folded to its button and opens over the text when asked, so it never
  // covers text the reader did not ask it to, and never makes the text wrap early.
  const measureTight = (): boolean => {
    if (!fp || fp.clientWidth < TOC_ROOMY) return true;
    const md = page.querySelector<HTMLElement>('.fe-md');
    if (!md) return !!code;
    const textRight = md.getBoundingClientRect().right - parseFloat(getComputedStyle(md).paddingRight);
    // A card the reader placed or sized by hand stays where they left it.
    if (railBox.placed(railTab)) return false;
    return fp.getBoundingClientRect().right - textRight < RAIL_ROOM[railTab];
  };
  // When the layout changes whether the card fits (a window resize, the sidebar
  // coming back after editing), a pane the reader opened stays open, over the
  // text if it must; only the remembered default folds away.
  const refit = () => {
    const was = tight;
    tight = measureTight();
    if (tight !== was) { peek = tight && asked; paint(); } else if (!rail.hidden) railBox.apply();
  };
  // The card moves and resizes by hand; once it has, it no longer folds to fit.
  const railBox = wireRailBox(rail, () => rail.dataset.tab === 'cm' ? cmBtn : tocBtn, () => refit());
  // Measured before the first paint, so a #comments link opening the card at
  // load is not undone when the observer first reports the width.
  if (fp) tight = fp.clientWidth < TOC_ROOMY;
  render();
  refit();
  if (fp) new ResizeObserver(refit).observe(fp);
  toc.addEventListener('click', e => { if (tight && (e.target as Element).closest('a')) { peek = false; setAsked(false); paint(); } });
  columnHeard = () => { const next = savedColumnMode(columnPref.get()); if (next !== column) { column = next; paint(); refit(); } };
  columnPref.onChange(columnHeard);
  colBtn.addEventListener('click', () => { column = COLUMN_MODES[(COLUMN_MODES.indexOf(column) + 1) % COLUMN_MODES.length]; columnPref.set(column); paint(); refit(); });
  page.addEventListener('scroll', () => { if (code) { if (!rail.hidden) code.spy(toc); } else if (isMd && !raw) spy(page, toc); });
  // A problem's line number opens the source at that line.
  page.addEventListener('click', e => {
    const row = (e.target as Element).closest<HTMLElement>('.fe-diag-row');
    if (!row) return;
    if (!raw) { raw = true; render(); }
    const line = page.querySelectorAll<HTMLElement>('.fe-cl')[Number(row.dataset.line) - 1];
    if (!line) return;
    line.scrollIntoView({ block: 'center' });
    line.classList.add('flash');
    setTimeout(() => line.classList.remove('flash'), 1200);
  });
  // A contents click glides to the heading and keeps the address in step.
  toc.addEventListener('click', e => {
    const sym = (e.target as Element).closest<HTMLAnchorElement>('a[data-line]');
    if (sym) { e.preventDefault(); code?.goLine(Number(sym.dataset.line), undefined, true); code?.spy(toc); return; }
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-id]');
    const target = a && document.getElementById(a.dataset.id!);
    if (!target) return;
    e.preventDefault();
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    revealInTab(target);
    toc.dataset.pin = a.dataset.id!;
    target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    markPlace('#' + encodeURIComponent(a.dataset.id!));
    spy(page, toc);
  });
  // Scrolling by hand hands the marker back to the scroll position.
  const unpin = () => { delete toc.dataset.pin; };
  page.addEventListener('wheel', unpin, { passive: true });
  page.addEventListener('pointerdown', unpin);
  page.addEventListener('keydown', unpin);

  // An address naming a line lands on it, whatever was remembered; a file still being read gets there once it has the line.
  let wanted = lineFrom(location.hash);
  const toLine = () => { if (wanted && ((code?.goLine(...wanted) ?? goLinePlain(page, wanted)) || (!raw && !code && goLineRendered(page, text, wanted[0])))) wanted = null; };
  toLine();
  window.addEventListener('hashchange', () => { wanted = lineFrom(location.hash); toLine(); });
  const remembered = lineFrom(location.hash) ? page.scrollTop : scrollMemory()[rawPath];
  if (!remembered && location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  let scrollTimer: ReturnType<typeof setTimeout> | null = null;
  const scrolledTo = holdScroll(page, remembered ?? 0, top => {
    if (scrollTimer) clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => rememberScroll(rawPath, top), 300);
  });
  // Leaving within the save's pause still keeps the spot.
  addEventListener('pagehide', () => { if (scrollTimer) clearTimeout(scrollTimer); rememberScroll(rawPath, scrolledTo()); });

  const toggleRaw = () => { if (!editor) { raw = !raw; render(); } };

  // Edit in place: the reading view hides while the editor is open, and a
  // save re-renders it with the new text.
  const editBox = document.getElementById('fe-fe')!;
  const editBtn = document.getElementById('fe-fp-edit')!;
  const toast = makeToast(document.getElementById('fe-toast')!);
  // A message in the status line says what just happened, then leaves.
  let statusTimer = 0;
  const status = (t: string) => {
    const el = document.getElementById('fe-status-text')!;
    el.textContent = t;
    clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => { if (el.textContent === t) { el.textContent = ''; paintMeta(); } }, 8000);
  };
  const home = homeDir(rawPath);
  // Asked of the settings each time: a folder can be allowed or taken off the list while this page is open.
  const rootNow = () => editableRoot(rawPath, editableFoldersOf(getSettings()), home);
  editBtn.title = 'Edit this file (e)';

  // A folder not allowed yet asks once, next to the button you pressed.
  const askHere = (): Promise<boolean> => askToAllow(rawPath, home, editBtn).then(r => !!r);

  // A failure to open says so next to the button, where the eye already is.
  const noteAtButton = (msg: string) => {
    const pop = document.createElement('div');
    pop.id = 'fe-allow';
    pop.className = 'fe-allow-note';
    pop.innerHTML = `<div class="fe-allow-title">${UI_ICON.lock}Cannot edit this file</div><p>${esc(msg)}</p>`;
    const layer = openLayer(pop, { kind: 'popover', anchor: editBtn, align: 'end', offset: 8, role: 'alert', group: 'allow', focus: 'none' });
    setTimeout(() => layer.close('api'), 8000);
  };

  // While editing there is one bar: the editor's takes the file bar's buttons, as icons, and gives them back on Done.
  const fileBar = document.getElementById('fe-fp-bar')!, panes = fileBar.querySelector<HTMLElement>('.fe-fp-panes')!;
  const all = (q: string) => [...fileBar.querySelectorAll<HTMLElement>(q)];
  const mark = all('#fe-fp-icon'), reads = all('#fe-fp-column, #fe-fp-wrap'), acts = all('#fe-fp-keep, #fe-fp-copy, #fe-fp-export');
  let barOrder: Element[] = [];   // the bar's own order, to put everything back in
  const oneBar = (on: boolean) => {
    fe.classList.toggle('fe-file-editing', on);
    const end = editBox.querySelector<HTMLElement>('#fe-fe-bar .fe-ed-end');
    [...reads, ...acts].forEach(b => b.toggleAttribute('data-icon', on));
    const bar = end?.parentElement;
    if (bar && end && on) {
      // Each group keeps the slot it has while reading: the mode, how it reads, what is done to the file, the panes.
      barOrder = [...fileBar.children];
      const lead = bar.querySelector('.fe-ed-lead')!;
      lead.prepend(...mark); lead.after(...reads);
      bar.querySelector('[data-act="versions"]')!.before(...acts);
      end.append(panes);
    } else if (barOrder.length) { fileBar.append(...barOrder); findBox.after(panes); barOrder = []; }
  };
  const edit = async () => {
    if (editor || editBtn.classList.contains('busy')) return;
    if (!rootNow() && !(await askHere())) return;
    const root = rootNow();
    if (!root) return;
    editBtn.classList.add('busy');
    // The page stays until the text is here, so pressing Edit never shows a blank frame.
    let doc: { text: string; mtime: number };
    try { doc = await notes.fileRead(root, rawPath.slice(root.length + 1)); }
    catch (err) { const why = errorText(err, 'Opening it for editing'); status(why); noteAtButton(why); editBtn.classList.remove('busy'); return; }
    const readingAt = readingOffset(page, doc.text);
    // Editing gets the room: the sidebar folds away (its edge still opens it) and comes back on Done.
    askSidebar('editor', false);
    // The read view leaves the document while editing: hidden, a large file's
    // highlighted lines still cost every key a style pass over each of them.
    const held = [...page.childNodes];
    page.replaceChildren();
    const restore = () => { if (!page.firstChild) page.append(...held); };
    page.style.display = 'none'; editBox.hidden = false;
    find.clear();
    editBtn.classList.add('on');
    editor = await openFileEditor(editBox, {
      root, rel: rawPath.slice(root.length + 1), ext, href, doc,
      startAt: () => readingAt,
      confirm: askYesNo,
      status,
      notify: msg => toast(msg, 5000),
      allowed: () => !!rootNow(),
      allow: askHere,
      noWrap: fixed => { wrapFixed = fixed; syncWrap(); },
      typed: t => paintMeta(t),
      cannotEdit: why => { status(why); noteAtButton(why); },
      saved: fresh => { text = fresh; paintMeta(); },   // the pill shows Saved
      // The renamed file opens on its own page, still being edited.
      rename: opts.rename && (anchor => opts.rename!(anchor, to => { editAgain.set(to); go(fileHref(to)); })),
      del: opts.del && (() => opts.del!(root, rawPath.slice(root.length + 1))),
      // The file may have changed while editing (a reload from disk), so read it again.
      closed: () => {
        editor = null; editBox.hidden = true; restore(); page.style.display = ''; editBtn.classList.remove('on'); oneBar(false); askSidebar('editor', null);
        fetchFileText(href).then(fresh => { text = fresh; paintMeta(); }).catch(() => {}).finally(render);
      },
      comments: comments ? { marks: () => comments!.marks(), open: id => { showComments(); comments!.show(id); }, fromSelection: () => { showComments(); return comments!.fromSelection(); } } : undefined,
    });
    editBtn.classList.remove('busy');
    if (editor) oneBar(true);
    paint();
    if (!editor) { editBox.hidden = true; restore(); page.style.display = ''; editBtn.classList.remove('on'); askSidebar('editor', null); render(); }
  };
  editBtn.addEventListener('click', () => void edit());
  // Views over the page (the feedback doc's ticks) change the file through here.
  const saveChange = async (change: (t: string) => string | null): Promise<boolean> => {
    if (editor) return false;
    if (!rootNow() && !(await askHere())) return false;
    const root = rootNow();
    if (!root) return false;
    const rel = rawPath.slice(root.length + 1);
    try {
      const now = await notes.fileRead(root, rel);
      const next = change(now.text);
      if (next === null) { toast('The file changed. Try again.'); text = now.text; render(); return false; }
      const out = stampIfKept(next);
      await notes.fileWrite(root, rel, out, now.mtime);
      text = out;
      render();
      return true;
    } catch (err) { toast(errorText(err, 'Saving')); return false; }
  };
  if (editAgain.get() === rawPath) { editAgain.set(''); void edit(); }
  const showComments = () => showPane('cm');
  const toggleComments = () => togglePane('cm');
  if (isMd) comments = mountComments({
    page, box: cmBox, href, path: rawPath,
    root: rootNow, rel: () => rawPath.slice((rootNow() ?? '').length + 1), text: () => text,
    allow: askHere, status, toast, changed: () => { paint(); editor?.marks(); },
    reveal: showComments, toggle: toggleComments,
    picked: span => editor?.select(span.offset, span.offset + span.length),
    view: () => (editor && !editor.dirty() ? document.querySelector<HTMLElement>('#fe-fe-view:not([hidden])') : null),
    editing: () => !!editor,
    edited: fresh => { text = fresh; paintMeta(); render(); },
  });
  cmBtn.addEventListener('click', toggleComments);
  tocBtn.addEventListener('click', () => togglePane('toc'));
  // Find splits text into marks, which moves the highlights' text; draw them again.
  document.getElementById('fe-ff-q')!.addEventListener('input', () => setTimeout(() => comments?.redraw(), 0));
  rawBtn.addEventListener('click', toggleRaw);
  // Wrap applies to every code view, here and in previews, and is remembered.
  const wrapBtn = document.getElementById('fe-fp-wrap')!;
  let wrapFixed = false;

  const syncWrap = () => {
    wrapBtn.classList.toggle('on', !wrapFixed && fe.dataset.wrap === 'on');
    (wrapBtn as HTMLButtonElement).disabled = wrapFixed;
    wrapBtn.title = wrapFixed ? 'A file this large does not wrap while editing' : 'Wrap long lines in raw text and code';
  };
  syncWrap();
  wrapBtn.addEventListener('click', () => {
    const s = getSettings();
    s.wrapLines = fe.dataset.wrap !== 'on';
    fe.dataset.wrap = s.wrapLines ? 'on' : 'off';
    saveSettings(s); syncWrap();
  });
  document.getElementById('fe-fp-copy')!.addEventListener('click', () => {
    void copyWithCheck(document.getElementById('fe-fp-copy'), text).then(ok => { if (!ok) document.getElementById('fe-status-text')!.textContent = 'copy failed'; });
  });
  const exportBtn = document.getElementById('fe-fp-export')!;
  exportBtn.hidden = !isMd;
  if (isMd) wireDocExport(exportBtn, () => ({ text, href }), page, toast);

  // Autoreload: while the tab is visible, poll the file and re-render on change.
  const reloadEl = document.getElementById('fe-fp-reload')!;
  // Silent while all is well: it says "Updated from disk" for a moment after
  // a reload, and stays only while the file cannot be watched.
  let liveTimer = 0;
  const live = (ok: boolean, label: string) => {
    clearTimeout(liveTimer);
    reloadEl.hidden = false;
    reloadEl.classList.toggle('off', !ok);
    reloadEl.textContent = ok ? 'Updated from disk' : 'Not watching for changes';
    reloadEl.title = label;
    if (ok) liveTimer = window.setTimeout(() => { reloadEl.hidden = true; }, 4000);
  };
  // With Follow changes on disk off (Settings, Reading), a change is announced
  // and waits for a click, so the page never moves under the reader.
  let waiting: string | null = null;
  const take = (fresh: string) => {
    stopWaiting();
    text = fresh;
    paintMeta();
    render();
    live(true, 'reloaded ' + whenText(Date.now()).replace('Today ', ''));
  };
  const stopWaiting = () => {
    waiting = null;
    reloadEl.classList.remove('waiting');
    reloadEl.removeAttribute('role');
    reloadEl.removeAttribute('tabindex');
  };
  reloadEl.addEventListener('click', () => { if (waiting !== null) take(waiting); });
  reloadEl.addEventListener('keydown', e => { if (waiting !== null && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); take(waiting); } });
  watch(current => fetchFileText(href).then(fresh => {
      if (!current()) return;
      // Changed back to what is shown: nothing waits any more.
      if (fresh === text) { if (waiting !== null) { stopWaiting(); reloadEl.hidden = true; } return; }
      if (fresh === waiting) return;
      if (getSettings().followDisk === false) {
        waiting = fresh;
        clearTimeout(liveTimer);
        reloadEl.hidden = false;
        reloadEl.classList.remove('off');
        reloadEl.classList.add('waiting');
        reloadEl.setAttribute('role', 'button');
        reloadEl.tabIndex = 0;
        reloadEl.textContent = 'Changed on disk · Reload';
        reloadEl.title = 'The file changed elsewhere. Click to show it.';
        return;
      }
      take(fresh);
    }).catch(() => { if (current()) { stopWaiting(); live(false, 'not watching'); } }), { pause: () => !!editor });

  return {
    toggleRaw,
    edit: () => void edit(),
    comment: a => {
      if (raw && !editor && comments) { toast('Comments sit on the rendered page; leave Raw to use them'); return true; }
      return !editor && !!comments?.act(a);
    },
    commentable: () => !editor && !!comments,
    commentHeld: () => !editor && !raw && !!comments?.held(),
    peeking: () => tight && peek && !rail.hidden && !comments?.held(),
    closePeek: () => { peek = false; setAsked(false); paint(); },
    editing: () => !!editor,
    unsaved: () => !!editor?.dirty(),
    setText(fresh) {
      text = fresh;
      paintMeta();
      render();
      toLine();
    },
  };
}
