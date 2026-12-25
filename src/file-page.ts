// A file opened directly in the tab gets the same picture as the preview,
// inside the explorer's own shell: the main column shows a small bar (size,
// raw, copy), a table of contents for markdown, and the matching renderer.
// main.ts builds the shell and calls mountFileContent. HTML source is fetched
// after takeover because the document contains rendered text, not source.
import { setPageDoc } from './page-doc';
import { learnDoc } from './doc-icons';
import { showMark, wireMarkPicker } from './doc-icon-ui';
import { isMarkdownExt } from './utils';
import { holdScroll } from './scroll-hold';
import { drawAll, drawInParts, partDrawn, spotOf, topOf, type Spot } from './long-doc';
import { wireTable } from './data-table';
import { JSONL_EXTS, TABLE_EXTS, readTable, renderCode, type DSVTable } from './renderers';
import { diagnose, renderFile } from './formats';
import { revealInTab, clearTabs } from './doc-tabs';
import { ddHtml } from './controls';
import { fileMeta, metaChips, metaSummary } from './file-meta';
import { UI_ICON, GLYPH } from './control-icons';
import { getSettings, saveSettings, textPref, jsonPref } from './storage';
import { type FileEditor } from './file-editor';
import { attachFind } from './find-in-page';
import { mountComments, type CommentsPanel } from './comments-ui';
import { markPlace } from './nav';
import { mountCodeNav, lineFrom } from './code-nav';
import type { FileContent } from './app';
import { KEEP_BTN } from './doc-keep';
import { copyWithCheck } from './copy-done';
import { wireDocExport } from './export-window';
import { diagRow, diagStrip, markRows, buildToc, spy, goLinePlain, goLineRendered } from './file-reading';
import { fileRail, type FileRail } from './file-rail';
import { fileEditing } from './file-editing';
import { followDisk } from './file-live';

const scrollPref = jsonPref<Record<string, Spot>>('bfb-page-scroll-v1', {}, v => !!v && typeof v === 'object');
/** The reading column's width; v1 held a plain on or off. */
export const columnPref = textPref('bfb-page-column-v2');
// A preference hears other tabs but not this one, so Settings tells the open page through here.
let columnHeard: (() => void) | null = null;
export function setColumn(mode: string): void { columnPref.set(mode); columnHeard?.(); }
const oldColumnPref = textPref('bfb-page-column-v1');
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

// HTML reads as its source here; its rendered page is Chrome's own, or the editor's Rich view.
const renderBody = (text: string, ext: string, href: string): string => renderFile(text, ext, href, 'page');

function scrollMemory(): Record<string, Spot> {
  return scrollPref.get();
}
function rememberScroll(path: string, spot: Spot): void {
  const m = scrollMemory();
  m[path] = spot;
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
        <button id="fe-fp-edit" class="btn" data-variant="solid" title="Edit this file">${GLYPH.edit}Edit</button>
        <button id="fe-fp-raw" class="btn" title="Raw text">${GLYPH.raw}<span>Raw</span></button>
        <button id="fe-fp-column" class="btn" title="Cycle reading width">${GLYPH.column}<span class="fe-fp-column-label">Full width</span></button>
        <span id="fe-fp-tabs" hidden>${ddHtml('fe-fp-tabs-level', [], 'Show the headings of one level as tabs', 'quiet')}</span>
        <button id="fe-fp-wrap" class="btn" title="Wrap long lines in raw text and code">${GLYPH.wrap}<span>Wrap</span></button>
        ${KEEP_BTN}
        <button id="fe-fp-copy" class="btn" title="Copy the file">${GLYPH.copyPage}<span>Copy</span></button>
        <button id="fe-fp-export" class="btn" title="Save or copy in another format" aria-haspopup="menu" hidden>${UI_ICON.export}<span>Export</span></button>
        <span class="fe-bar-end">
        <span id="fe-ff" title="Find · ↩ next, ⇧↩ previous">
          ${GLYPH.find}
          <input id="fe-ff-q" type="text" placeholder="Find" spellcheck="false" autocomplete="off" aria-label="Find in this file" title="Find · ↩ next, ⇧↩ previous">
          <span id="fe-ff-n" aria-live="polite"></span>
          <button id="fe-ff-prev" class="btn" data-icon data-size="xs" title="Previous match (⇧↩)" disabled>${GLYPH.prev}</button>
          <button id="fe-ff-next" class="btn" data-icon data-size="xs" title="Next match (↩)" disabled>${GLYPH.next}</button>
        </span>
        <span class="fe-fp-panes">
          <button id="fe-fp-toc" class="btn" data-icon title="On this page: the headings" aria-label="On this page" hidden>${UI_ICON.contents}</button>
          <button id="fe-fp-cm" class="btn" data-icon title="Comments" aria-label="Comments" hidden>${UI_ICON.comment}<span id="fe-fp-cm-n"></span></button>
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

/** The file on the page, as its parts share it. */
export interface FileState {
  text: string;
  /** Shown as plain text instead of rendered. */
  raw: boolean;
  /** How many rows the contents list has. */
  headings: number;
  editor: FileEditor | null; comments: CommentsPanel | null;
}

export function mountFileContent(opts: { ext: string; text: string; rawPath: string; href: string; column?: boolean | ColumnMode;
  /** The icon this file picks for itself is another one now. */
  iconChanged?(): void;
  /** Open another file at a line, for a name defined there. */
  openAt?(path: string, line: number): void;
  /** Rename this file on disk, asking beside `anchor`; `done` hears the new path. */
  rename?(anchor: HTMLElement, done: (to: string) => void): void;
  /** Move this file to .trash and go elsewhere. False when it stayed. */
  del?(root: string, rel: string): Promise<boolean>;
}): FileContent {
  const { ext, rawPath, href } = opts;
  const state: FileState = { text: opts.text, raw: false, headings: 0, editor: null, comments: null };
  // Set before the first draw, so a view finds the words as soon as the page has them.
  setPageDoc({ path: rawPath, text: () => state.text, save: change => editing.saveChange(change) });
  const page = document.getElementById('fe-page')!;
  // The reading column holds focus on arrival, so PageDown, Space and the arrows scroll it straight away.
  page.tabIndex = -1;
  page.focus({ preventScroll: true });
  const toc = document.getElementById('fe-toc')!;
  const card = document.getElementById('fe-toc-rail')!;
  const rawBtn = document.getElementById('fe-fp-raw')!;
  const colBtn = document.getElementById('fe-fp-column')!;
  const findBox = document.getElementById('fe-ff')!;
  const find = attachFind(page, document.getElementById('fe-ff-q') as HTMLInputElement, document.getElementById('fe-ff-n')!,
    document.getElementById('fe-ff-prev')!, document.getElementById('fe-ff-next')!);
  const isMd = isMarkdownExt(ext);
  if (TABLE_EXTS.has(ext)) {
    let of = '', table: DSVTable | null = null;
    wireTable(page, () => { if (state.raw) return null; if (of !== state.text) { of = state.text; table = readTable(of, ext); } return table; });
  }
  // In code the side card lists the file's symbols, and a click on a name looks it up.
  const code = mountCodeNav({ page, path: rawPath, ext, text: () => state.text, open: (path, line) => opts.openAt?.(path, line), taken: (x, y) => !!state.comments?.at(x, y) });
  let column = savedColumnMode(opts.column);
  const fe = document.getElementById('fe')!;

  // One record of the file's facts feeds the file bar, status bar and count.
  const paintMeta = (shown = state.text) => {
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
    colBtn.style.display = isMd && !state.raw ? '' : 'none';
    // While editing, the editor's own Raw / Split / Rich switch is the only view control.
    rawBtn.style.display = state.editor ? 'none' : '';
    rail.paint();
    findBox.hidden = !!state.editor;
  };
  const iconBtn = document.getElementById('fe-fp-icon')!;
  iconBtn.hidden = !isMd;
  if (isMd) wireMarkPicker(iconBtn);
  const render = () => {
    if (isMd) { if (learnDoc(rawPath, state.text)) opts.iconChanged?.(); showMark(iconBtn, rawPath); }
    paintMeta();
    const top = page.scrollTop, spot = spotOf(page);
    const diags = diagnose(ext, state.text);
    // What a strict YAML reader said about the front matter shows inside the
    // front matter box, which still lists every value it could read.
    const fmEnd = isMd && !state.raw && /^---\r?\n/.test(state.text) ? state.text.split('\n').findIndex((l, k) => k > 0 && /^(---|\.\.\.)\s*$/.test(l)) + 1 : 0;
    const inBox = fmEnd > 0 ? diags.filter(d => d.line <= fmEnd) : [];
    page.innerHTML = diagStrip(diags.filter(d => !inBox.includes(d))) + (state.raw ? renderCode(state.text, JSONL_EXTS.has(ext) || ext === 'ipynb' ? 'json' : ext) : renderBody(state.text, ext, href));
    const box = inBox.length ? page.querySelector('.fe-md-fm') : null;
    if (box) box.closest('details')?.setAttribute('open', '');
    if (box) box.insertAdjacentHTML('beforeend', `<div class="fe-md-fm-warn notice" data-tone="warn">${inBox.map(diagRow).join('')}<span class="fe-md-fm-note">Shown as written; a strict YAML reader would not accept it.</span></div>`);
    else if (inBox.length) page.insertAdjacentHTML('afterbegin', diagStrip(inBox));
    markRows(page.querySelectorAll('.fe-cl'), diags);
    clearTabs(); drawInParts(page);
    state.headings = code ? code.draw(toc) : !state.raw && isMd ? buildToc(page, toc) : 0;
    page.scrollTop = topOf(page, spot) ?? top;
    rawBtn.classList.toggle('on', state.raw);
    paint();
    if (code) code.spy(toc); else spy(page, toc);
    find.refresh();
    state.comments?.redraw();
  };
  const rail: FileRail = fileRail({ path: rawPath, page, toc, card, isMd, code, state, paint });
  render();
  rail.start();
  columnHeard = () => { const next = savedColumnMode(columnPref.get()); if (next !== column) { column = next; paint(); rail.refit(); } };
  columnPref.onChange(columnHeard);
  colBtn.addEventListener('click', () => { column = COLUMN_MODES[(COLUMN_MODES.indexOf(column) + 1) % COLUMN_MODES.length]; columnPref.set(column); paint(); rail.refit(); });
  page.addEventListener('scroll', () => { if (code) { if (!card.hidden) code.spy(toc); } else if (isMd && !state.raw) spy(page, toc); });
  // A problem's line number opens the source at that line.
  page.addEventListener('click', e => {
    const row = (e.target as Element).closest<HTMLElement>('.fe-diag-row');
    if (!row) return;
    if (!state.raw) { state.raw = true; render(); }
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
  const toLine = () => { if (wanted) drawAll(); if (wanted && ((code?.goLine(...wanted) ?? goLinePlain(page, wanted)) || (!state.raw && !code && goLineRendered(page, state.text, wanted[0])))) wanted = null; };
  toLine();
  window.addEventListener('hashchange', () => { wanted = lineFrom(location.hash); toLine(); });
  const remembered = lineFrom(location.hash) ? page.scrollTop : scrollMemory()[rawPath];
  if (!remembered && location.hash) drawAll(), document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  let scrollTimer: ReturnType<typeof setTimeout> | null = null;
  const held = holdScroll(page, () => topOf(page, remembered ?? 0) ?? 0, () => {
    if (scrollTimer) clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => rememberScroll(rawPath, spotOf(page)), 300);
  }, () => partDrawn(page));
  // Leaving within the save's pause still keeps the spot.
  addEventListener('pagehide', () => { if (scrollTimer) clearTimeout(scrollTimer); rememberScroll(rawPath, held() ? remembered! : spotOf(page)); });

  // Wrap applies to every code view, here and in previews, and is remembered.
  const wrapBtn = document.getElementById('fe-fp-wrap')!;
  let wrapFixed = false;
  const toggleRaw = () => { if (!state.editor) { state.raw = !state.raw; render(); } };

  const syncWrap = () => {
    wrapBtn.classList.toggle('on', !wrapFixed && fe.dataset.wrap === 'on');
    (wrapBtn as HTMLButtonElement).disabled = wrapFixed;
    wrapBtn.title = wrapFixed ? 'A file this large does not wrap while editing' : 'Wrap long lines in raw text and code';
  };
  const editing = fileEditing({
    ext, path: rawPath, href, page, state, find, paint, render, paintMeta, rename: opts.rename, del: opts.del,
    showComments: () => rail.show('cm'), noWrap: fixed => { wrapFixed = fixed; syncWrap(); },
  });
  const { toast, status } = editing;
  // Markdown takes comments on its drawn words, and a file shown line by line on the lines themselves.
  if (isMd || page.querySelector('.fe-cl')) state.comments = mountComments({
    page, box: document.getElementById('fe-cm')!, href, path: rawPath,
    root: editing.root, rel: () => rawPath.slice((editing.root() ?? '').length + 1), text: () => state.text,
    allow: editing.askHere, status, toast, changed: () => { paint(); state.editor?.marks(); },
    reveal: () => rail.show('cm'), toggle: () => rail.toggle('cm'),
    picked: span => state.editor?.select(span.offset, span.offset + span.length),
    view: () => (state.editor && !state.editor.dirty() ? document.querySelector<HTMLElement>('#fe-fe-view:not([hidden])') : null),
    editing: () => !!state.editor,
    edited: fresh => { state.text = fresh; paintMeta(); render(); },
    raw: () => state.raw || !isMd,
  });
  paint();
  // Find splits text into marks, which moves the highlights' text; draw them again.
  document.getElementById('fe-ff-q')!.addEventListener('input', () => setTimeout(() => state.comments?.redraw(), 0));
  rawBtn.addEventListener('click', toggleRaw);
  syncWrap();
  wrapBtn.addEventListener('click', () => {
    const s = getSettings();
    s.wrapLines = fe.dataset.wrap !== 'on';
    fe.dataset.wrap = s.wrapLines ? 'on' : 'off';
    saveSettings(s); syncWrap();
  });
  document.getElementById('fe-fp-copy')!.addEventListener('click', () => {
    void copyWithCheck(document.getElementById('fe-fp-copy'), state.text).then(ok => { if (!ok) document.getElementById('fe-status-text')!.textContent = 'copy failed'; });
  });
  const exportBtn = document.getElementById('fe-fp-export')!;
  exportBtn.hidden = !isMd;
  if (isMd) wireDocExport(exportBtn, () => ({ text: state.text, href }), page, toast);

  followDisk(href, state, fresh => { state.text = fresh; paintMeta(); render(); });

  return {
    toggleRaw,
    edit: () => void editing.edit(),
    comment: a => !state.editor && !!state.comments?.act(a),
    commentable: () => !state.editor && !!state.comments,
    commentHeld: () => !state.editor && !!state.comments?.held(),
    peeking: () => rail.peeking() && !state.comments?.held(),
    closePeek: rail.closePeek,
    editing: () => !!state.editor,
    unsaved: () => !!state.editor?.dirty(),
    setText(fresh) {
      state.text = fresh;
      paintMeta();
      render();
      toLine();
    },
  };
}
