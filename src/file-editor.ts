// Editing a text file in place on its file page. Only files inside a folder
// the owner allowed (or a file allowed on its own) can be edited; the native
// host enforces that boundary and keeps a backup of the previous text on
// every save. The reading column becomes coloured, numbered source; its bar
// holds the format and file buttons, then the save state, the problem count,
// the Raw / Split / Rich switch for formats with a rendered view, and Done.
// The text saves itself shortly after you stop typing (⌘S saves at once, ⌘↩
// saves and closes).
import { askYesNo } from './ask-yes-no';
import { splitHighlighted } from './renderers';
import { formatFor, diagnose, type Diagnostic } from './formats';
import { textPref, notesFolder } from './storage';
import { notes } from './notes';
import { attachBuffer, diffText, mapCaret } from './editor';
import { formatButtons, fileButtons, wireBar, formatEdit, tableAt, mountVersions, wirePictures } from './note-tools';
import { wholeText, windowedText, lineStart, type TextWindow } from './text-window';
import { UI_ICON } from './control-icons';
import { barLead, barEnd, showState, wireSplit } from './editor-bar';
import { upgradeControls, type ValuedEl } from './controls';
import { carrier } from './comment-anchor';
import { errorText } from './errors';
import { morphInto } from './morph-view';
import { NARROW } from './screen-fit';
import { watch } from './watch';
import { lineDiffHtml } from './line-diff';
import { frontSlips } from './front-keys';
import { inNotesFolder } from './front-keys-ui';
import { folderPath } from './places';
import { sourceSheet } from './editor-source';
import { fileSaving } from './editor-save';
import { richBlocks } from './editor-rich';
import { editorKeys } from './editor-keys';

const CHECK_MS = 300;
const RENDER_MS = 150;      // the rendered side waits this long after a key, so typing never waits on a redraw
export const modePref = textPref('bfb-edit-mode-v1');
type Mode = 'raw' | 'split' | 'rich';
const MODES: { value: Mode; label: string; icon: string; hint: string }[] = [
  { value: 'raw', label: 'Raw', icon: UI_ICON.fmtCode, hint: 'The text alone' },
  { value: 'split', label: 'Split', icon: UI_ICON.split, hint: 'Text beside the rendered view' },
  { value: 'rich', label: 'Rich', icon: UI_ICON.eye, hint: 'Rendered; click a block to edit it' },
];
// Past this size a file edits in large mode (editor-source.ts).
const BIG_LINES = 4000, BIG_CHARS = 400_000;
// Checks and the rendered view parse the whole text, so very large files skip
// the checks and redraw the rendered view only after a longer pause.
const CHECK_MAX = 2_000_000, BIG_RENDER_MS = 1000;
const TA_LINES = 3000;      // lines the textarea holds at once in large mode

export { splitHighlighted };

/** The folders whose text files can be edited: the ones allowed, plus the notes folder, whose
 *  files bfb already writes. */
export function editableFoldersOf(s: { editableFolders?: string[]; notesRoot?: string }): string[] {
  return [...(s.editableFolders ?? []), ...(s.notesRoot ? [s.notesRoot] : [])];
}

/** The allowed folder holding `path`, or null; ~ and trailing slashes are tolerated.
 *  An entry naming the file itself allows that file alone, with its folder as root. */
export function editableRoot(path: string, folders: string[] | undefined, home = ''): string | null {
  for (const raw of folders ?? []) {
    const f = folderPath(raw, home);
    if (!f) continue;
    if (path.startsWith(f + '/')) return f;
    if (path === f) return f.slice(0, f.lastIndexOf('/'));
  }
  return null;
}

export interface FileEditorHost {
  root: string; rel: string; ext: string; href: string;
  status(text: string): void;
  /** The file cannot be opened for editing, and why. */
  cannotEdit?(why: string): void;
  // The saved text, so the reading view shows it when the editor closes.
  saved(text: string): void;
  /** The file as already read, so the page can keep showing until the editor is ready. */
  doc?: { text: string; mtime: number };
  /** Where in the text the caret starts: the spot being read when Edit was pressed. Top when absent. */
  startAt?(text: string): number;
  /** Whether this folder may still be written: it can leave the allowed list while the file is open. Yes when absent. */
  allowed?(): boolean;
  /** Ask to allow it again. */
  allow?(): Promise<boolean>;
  /** Ask a yes or no question in the page's own style. */
  /** Another way to ask, for the tests. */
  confirm?: typeof askYesNo;
  /** Whether this text is too large to wrap while it is edited. */
  noWrap?(fixed: boolean): void;
  /** A short message at the bottom of the page. */
  notify?(text: string): void;
  /** The text as it stands while editing, so the counts around the page follow it. */
  typed?(text: string): void;
  closed(): void;
  /** Ask for a new name beside `anchor`. The page goes to the renamed file, so the editor needs nothing back. */
  rename?(anchor: HTMLElement): void;
  /** Move the file to .trash and leave the page. False when it stayed. */
  del?(): Promise<boolean>;
  /** Comment threads on the file, marked in the gutter; offsets are in the text as last saved. */
  comments?: { marks(): { id: string; offset: number; length: number }[]; open(id: string): void; fromSelection(): boolean };
}

export interface FileEditor {
  dirty(): boolean; close(): void;
  /** Show a span given in the text as last saved, carried over unsaved edits: its line comes into view and the caret goes there, while focus stays where it is. */
  select(start: number, end: number): void;
  /** The comment threads changed: mark the gutter again. */
  marks(): void;
}

export async function openFileEditor(box: HTMLElement, host: FileEditorHost): Promise<FileEditor | null> {
  let doc: { text: string; mtime: number };
  try { doc = host.doc ?? await notes.fileRead(host.root, host.rel); }
  catch (err) { const why = errorText(err, 'Opening it for editing'); if (host.cannotEdit) host.cannotEdit(why); else host.status(why); return null; }
  let lineCount = 1;
  for (let p = doc.text.indexOf('\n'); p !== -1 && lineCount <= BIG_LINES; p = doc.text.indexOf('\n', p + 1)) lineCount++;
  const big = lineCount > BIG_LINES || doc.text.length > BIG_CHARS;

  // The box outlives the editor, so everything listening on it, the page and the window ends with the editor.
  const ends = new AbortController(), { signal } = ends;
  const fmt = formatFor(host.ext);
  const isMd = fmt?.id === 'markdown';
  box.innerHTML = `
    <div id="fe-fe-diff" hidden></div>
    <div id="fe-fe-bar" class="bar" role="toolbar" aria-label="Editing">
      ${barLead('fe-fe', fmt ? MODES : null)}
      <span class="fe-ed-tools">${isMd ? `<span class="bar-sep" aria-hidden="true"></span>${formatButtons({ linkKey: false })}` : ''}
      <span class="bar-sep" aria-hidden="true"></span>
      ${fileButtons({ steps: false, manage: !!host.rename })}</span>
      ${barEnd('fe-fe')}
    </div>
    <div id="fe-ed-hist" hidden></div>
    <div id="fe-fe-stage">
    <div id="fe-fe-banner" class="notice" data-tone="warn" hidden></div>
    <div id="fe-fe-scroll">
      <div id="fe-fe-col">
        <div id="fe-fe-src">
          <pre id="fe-fe-paint" aria-hidden="true">${big ? '<div id="fe-fe-win"></div>' : ''}</pre>
          <textarea id="fe-fe-ta" spellcheck="false" aria-label="File text"${big ? ' wrap="off"' : ''}></textarea>
        </div>
        ${fmt ? `<div id="fe-fe-rz"></div><div id="fe-fe-view" class="${isMd ? 'fe-md' : 'fe-fe-rich'}" hidden></div>` : ''}
      </div>
    </div>
    </div>`;
  upgradeControls(box);
  const modeSeg = box.querySelector<ValuedEl>('#fe-fe-modes');
  // The comments card hangs below the bar, which can wrap to a second row.
  const bar = box.querySelector<HTMLElement>('#fe-fe-bar')!, pane = box.parentElement;
  const barSize = new ResizeObserver(() => pane?.style.setProperty('--ed-bar', `${bar.offsetHeight}px`));
  barSize.observe(bar);
  const rz = box.querySelector<HTMLElement>('#fe-fe-rz');
  if (rz) wireSplit(box.querySelector<HTMLElement>('#fe-fe-col')!, box.querySelector<HTMLElement>('#fe-fe-src')!, rz);
  const ta = box.querySelector<HTMLTextAreaElement>('#fe-fe-ta')!;
  const paintEl = box.querySelector<HTMLElement>('#fe-fe-paint')!;
  const src = box.querySelector<HTMLElement>('#fe-fe-src')!;
  const view = box.querySelector<HTMLElement>('#fe-fe-view');
  const state = box.querySelector<HTMLElement>('#fe-fe-state')!;
  const banner = box.querySelector<HTMLElement>('#fe-fe-banner')!;
  const diffBox = box.querySelector<HTMLElement>('#fe-fe-diff')!;
  box.classList.toggle('fe-fe-big', big);
  host.noWrap?.(big);
  // Painted rows round their height to whole pixels while textarea lines keep
  // the fraction (22 against 22.1 px), so the two drift apart a line every few
  // hundred lines. A whole-pixel line height keeps them in step.
  const lhPx = Math.round(parseFloat(getComputedStyle(ta).fontSize) * 1.7);
  paintEl.style.lineHeight = ta.style.lineHeight = lhPx + 'px';
  const tw: TextWindow = big ? windowedText(ta, doc.text, TA_LINES) : wholeText(ta, doc.text);
  // An undo far from the view brings the caret's line back into it, once the rows are painted.
  const buf = attachBuffer(ta, `file:${host.root}/${host.rel}`, { get: tw.text, set: tw.set, caret: big ? undefined : at => { tw.select(at, at); requestAnimationFrame(() => sheet.reveal('nearest')); } });
  const saved = modePref.get() as Mode;
  let mode: Mode = fmt && saved && MODES.some(m => m.value === saved) ? saved : 'raw';
  // Two panes side by side do not fit a phone, so it opens on the text alone.
  if (mode === 'split' && matchMedia(NARROW).matches) mode = 'raw';
  let diags: Diagnostic[] = [];
  let checkTimer = 0;
  const sheet = sourceSheet(box, ta, tw, big, {
    ext: host.ext, signal, mode: () => mode, problems: () => diags, saved: () => keep.base(),
    marks: () => host.comments?.marks() ?? [], openComment: id => host.comments?.open(id),
  });
  const keep = fileSaving(host, doc, { tw, buf, signal, banner, diffBox, paint: () => paint(), take: takeFromDisk, check: () => check() });
  const findings = (t: string): Diagnostic[] => t.length > CHECK_MAX ? []
    : [...diagnose(host.ext, t), ...(isMd ? frontSlips(t, inNotesFolder(`${host.root}/${host.rel}`)).map(s => ({ ...s, severity: 'warn' as const })) : [])].sort((a, b) => a.line - b.line);
  const check = () => { const t = tw.text(); diags = findings(t); sheet.markProblems(); host.typed?.(t); };
  const checkLater = () => { clearTimeout(checkTimer); checkTimer = window.setTimeout(check, CHECK_MS); };
  const paint = () => {
    const dirty = keep.isDirty(), why = keep.why();
    showState(state, keep.busy() ? 'busy' : why && dirty ? 'failed' : dirty ? 'dirty' : 'saved', why);
    renderView();
  };
  // The rendered view follows the text; an HTML frame is only rebuilt when
  // the text changed, so typing elsewhere does not reload the page in it.
  let shown = '';
  let renderTimer = 0;
  let due: string | null = null;   // the text a redraw is already waiting to show, so a save does not start the wait again
  const renderView = () => {
    const t = tw.text();
    if (!view || !fmt || mode === 'raw' || shown === t || due === t) return;
    if (!shown) { drawView(); return; }
    due = t;
    clearTimeout(renderTimer);
    renderTimer = window.setTimeout(drawView, big ? BIG_RENDER_MS : RENDER_MS);
  };
  const morphView = view ? morphInto(view) : () => {};
  const drawView = () => {
    const t = tw.text();
    due = null;
    // A block being edited in Rich is its own textarea; redrawing would take it away mid-word.
    if (!view || !fmt || mode === 'raw' || shown === t || rich?.open()) return;
    const top = view.scrollTop;
    morphView(fmt.rich(t, host.href));
    view.scrollTop = top;
    shown = t;
  };
  const setMode = (m: Mode) => {
    if (!view) return;
    rich?.close();
    mode = m;
    modePref.set(m);
    box.dataset.mode = m;
    view.hidden = m === 'raw'; src.hidden = m === 'rich';
    if (m !== 'rich') sheet.shown();
    if (modeSeg) modeSeg.value = m;
    renderView();
    if (m !== 'rich') ta.focus({ preventScroll: true });
  };
  const nextMode = () => setMode(MODES[(MODES.findIndex(x => x.value === mode) + 1) % MODES.length].value);

  // Undo, versions and the file on disk all go through the whole text, so an open block ends first.
  const rich = view ? richBlocks({ view, ta, tw, buf, on: () => mode === 'rich' && isMd, redraw: () => { shown = ''; drawView(); }, save: () => keep.save(), close: () => void close() }) : null;
  // In Split the rendered side keeps pace with the text side.
  box.addEventListener('scroll', e => {
    if (mode !== 'split' || !view || e.target !== src) return;
    const sc = src;
    const ratio = sc.scrollTop / Math.max(1, sc.scrollHeight - sc.clientHeight);
    view.scrollTop = ratio * (view.scrollHeight - view.clientHeight);
  }, { capture: true, signal });

  // New text from disk: the caret keeps its words and the view stays put.
  function takeFromDisk(next: string): void {
    // An open Rich block holds offsets into the old text; it must end before the text moves.
    rich?.close();
    const was = tw.selection(), change = diffText(tw.text(), next), vp = sheet.viewport(), top = vp.scrollTop;
    buf.snap();
    tw.set(next);
    tw.select(mapCaret(was.start, change), mapCaret(was.end, change));
    sheet.paint();
    vp.scrollTop = top;
  }

  const close = async () => {
    if (!(await keep.settle()) && !(await (host.confirm ?? askYesNo)({ title: 'Leave without saving?', note: 'Your last changes will be lost.', yes: 'Leave without saving', icon: UI_ICON.edit, danger: true }))) return;
    keep.stop();
    ends.abort();
    stopWatch();
    clearTimeout(checkTimer);
    clearTimeout(renderTimer);
    sheet.stop();
    barSize.disconnect();
    pane?.style.removeProperty('--ed-bar');
    host.noWrap?.(false);
    box.innerHTML = '';
    host.closed();
  };

  const selectSpan = (pos: number, end: number) => { if (mode === 'rich') setMode('split'); sheet.select(pos, end); };
  const goToLine = (line: number) => {
    const t = tw.text();
    const pos = lineStart(t, line - 1);
    const end = t.indexOf('\n', pos);
    selectSpan(pos, end === -1 ? t.length : end);
  };
  modeSeg?.addEventListener('change', () => setMode(modeSeg.value as Mode));
  box.addEventListener('click', e => {
    const act = (e.target as HTMLElement).closest<HTMLElement>('[data-act]')?.dataset.act;
    if (act === 'save') keep.save();
    else if (act === 'done') void close();
    else if (act === 'diag' && diags.length) goToLine(diags[0].line);
    else if (act) void keep.act(act);
  }, { signal });
  const touched = () => { sheet.paint(); paint(); keep.later(); checkLater(); };
  ta.addEventListener('input', () => { touched(); if (!big) sheet.keepCaretClear(); sheet.markLine(); });
  box.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 's') { e.preventDefault(); e.stopPropagation(); keep.save(); }
    else if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); void close(); }
    else if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'p' && fmt) { e.preventDefault(); nextMode(); }
    else if (e.key === 'Escape' && mode === 'rich') { e.preventDefault(); setMode('raw'); }
  }, { signal });
  // In Rich with no block open nothing in the editor has focus, so undo, redo
  // and save-and-close are taken from the window, unless another field is being typed in.
  function richUndo(e: KeyboardEvent): void {
    const k = e.key.toLowerCase();
    if (mode !== 'rich' || rich?.open() || !box.isConnected || !(e.metaKey || e.ctrlKey) || (k !== 'z' && k !== 'y' && k !== 'enter')) return;
    const on = document.activeElement as HTMLElement | null;
    if (on && on !== document.body && (on.matches('input, textarea, [contenteditable="true"]') || !box.contains(on) && on.closest('[role="dialog"]'))) return;
    e.preventDefault();
    e.stopPropagation();
    if (k === 'enter') void close(); else if (k === 'y' || e.shiftKey) buf.redo(); else buf.undo();
  }
  window.addEventListener('keydown', richUndo, { capture: true, signal });
  // Renaming or deleting takes the words typed so far along; if they cannot be saved, nothing moves.
  const whenSaved = async (then: () => void) => {
    if (await keep.settle()) then();
    else (host.notify ?? host.status)('Not saved yet, so the file stays where it is.');
  };
  const rename = () => { const b = box.querySelector<HTMLElement>('#fe-fe-bar [data-act="rename"]'); if (b) void whenSaved(() => host.rename?.(b)); };
  const del = () => { void whenSaved(() => void host.del?.()); };
  const fileName = () => host.rel.split('/').pop() ?? host.rel;
  // Looking at an old version: Markdown shows it rendered, in Split so the text stays
  // in sight; other files show how it differs from the text now.
  let modeWas: Mode | null = null;
  const leaveVersion = () => {
    diffBox.hidden = true;
    if (view) { view.innerHTML = ''; shown = ''; if (modeWas && modeWas !== mode) setMode(modeWas); else renderView(); }
    modeWas = null;
  };
  const toggleVersions = mountVersions(box.querySelector<HTMLElement>('#fe-ed-hist')!, {
    root: () => host.root,
    rel: () => host.rel,
    show: (head, text) => {
      if (view && fmt) {
        modeWas ??= mode;
        if (mode === 'raw') setMode('split');
        clearTimeout(renderTimer); due = null;
        shown = tw.text();
        view.innerHTML = head + fmt.rich(text, host.href);
      } else { diffBox.innerHTML = head + lineDiffHtml(text, tw.text()); diffBox.hidden = false; }
    },
    use: text => { rich?.close(); buf.snap(); tw.set(text); leaveVersion(); touched(); host.typed?.(text); ta.focus({ preventScroll: true }); },
    back: leaveVersion,
    emptyHint: notRepo => notRepo
      ? 'This folder is not a git repository, so earlier saves are not kept here.'
      : `${fileName()} has not been committed to this folder's git history.`,
  });
  wireBar(box.querySelector<HTMLElement>('#fe-fe-bar')!, name => {
    // With a Rich block open, a format button works on the block, not the hidden text behind it.
    if (rich?.format(name)) return;
    const change = formatEdit(name, ta.value, { start: ta.selectionStart, end: ta.selectionEnd });
    if (change) { applyEdit(change); return; }
    if (name === 'table') buf.insert(tableAt(ta.value, ta.selectionStart));
    if (name === 'image') box.querySelector<HTMLInputElement>('.fe-ed-file')?.click();
    if (name === 'versions') toggleVersions();
    if (name === 'rename') rename();
    if (name === 'delete') del();
  });
  if (isMd) wirePictures(ta, box.querySelector<HTMLInputElement>('.fe-ed-file'), {
    root: () => host.root,
    rel: () => host.rel,
    notesRoot: () => notesFolder(),
    insert: t => { if (!signal.aborted) buf.insert(t); },
    failed: t => (host.notify ?? host.status)(t),
    warn: t => (host.notify ?? host.status)(t),
  });
  const { applyEdit } = editorKeys(ta, { host, big, isMd, buf, sheet, view, touched, save: () => keep.save(), close: () => void close(), rename, del });
  const stopWatch = watch(keep.external, { pause: keep.busy });
  const onUnload = (e: BeforeUnloadEvent) => { if (box.isConnected && keep.isDirty()) e.preventDefault(); };
  window.addEventListener('beforeunload', onUnload, { signal });
  // Focus can fall out of the text (a closed field, a click on the status bar).
  // A plain key then belongs in the text, never to the page commands behind it.
  function strayKey(e: KeyboardEvent): void {
    const on = document.activeElement as HTMLElement | null;
    const lost = !on || on === document.body || on === document.documentElement || !!on.closest?.('#fe-fe-bar, #fe-ed-hist, #fe-status, #fe-ed-meta');
    if (!lost || e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1 || mode === 'rich' || [...document.querySelectorAll<HTMLElement>('[role="dialog"], .fe-dlg')].some(d => d.checkVisibility())) return;
    e.stopPropagation();
    ta.focus({ preventScroll: true });
  }
  window.addEventListener('keydown', strayKey, { capture: true, signal });

  diags = findings(doc.text);
  sheet.paint();
  paint();
  if (fmt) setMode(mode);
  ta.focus({ preventScroll: true });
  // The caret starts at the spot being read, not at the end of the file.
  const startAt = Math.min(host.startAt?.(doc.text) ?? 0, tw.text().length);
  tw.select(startAt, startAt);
  if (big) { if (startAt) selectSpan(startAt, startAt); }
  else if (startAt) sheet.reveal('start');
  return {
    dirty: keep.isDirty, close: () => void close(),
    select: (start) => {
      // Selecting would let the next key replace the words a comment is about, so the caret just goes to them.
      const pos = carrier(keep.base(), tw.text())(start);
      if (mode === 'rich') setMode('split');
      const was = document.activeElement as HTMLElement | null;
      if (big) selectSpan(pos, pos);
      else { tw.select(pos, pos); sheet.reveal('center'); }
      if (was && was !== ta) was.focus?.({ preventScroll: true });
    },
    marks: sheet.markComments,
  };
}
