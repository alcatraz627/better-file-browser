// Quick Look overlay — macOS-style file preview inside the explorer.
// Fetches file:// content over XHR (the same trick the crumb dropdown uses)
// and hands it to a renderer picked by extension. No new permissions needed.
import { fadeAway } from './motion';
import { resizable } from './resize';
import { barLead, barEnd, showState, wireSplit } from './editor-bar';
import type { Entry, IconRule, PreviewLayout } from './types';
import { ARCHIVE_EXTS, esc, fmtSize, getExt, copyToClipboard, fileHref, whenText } from './utils';
import { copyWithCheck } from './copy-done';
import { onKvChange } from './kv';
import { PREVIEW_LAYOUT_KEY, getPreviewLayout, savePreviewLayout, getSettings, isSaved, toggleSavedWithUndo } from './storage';
import { openSplitHtml, openWithMenu, ownCommands } from './open-with';
import type { Toast } from './toast';
import { rememberFocus, restoreFocus } from './dialog';
import { raise, lower, focusTrap } from './layer';
import { getIcon, IMG_EXTS, PI } from './icons';
import { UI_ICON, GLYPH } from './control-icons';
import { SIZE_BTN, wireSize } from './panel-size';
import { kindName } from './file-meta';
import { sniffBinary } from './renderers';
import { renderMarkdown } from './markdown';
import { fetchFileText } from './file-fetch';
import { hasClash, isoNow } from './notefmt';
import { formatButtons, fileButtons, wireBar, formatEdit, formatKey, tableAt, mountVersions, wirePictures } from './note-tools';
import { notes, NotesError, noteTitle, stampUpdated, slugForTitle, settleClash, clashSides, splitNote, readProps, setField, setFirstLine, applyChange, changedKeys, frontmatterDrift, type Keep, type NoteDoc, createFree } from './notes';
import { mountMetaBar, closePropsMenu } from './note-meta-ui';
import {
  attachBuffer, moveLines, duplicateLines, indentLines, continueList, absorbTypedMarker, autoMarkerAfter, type AutoMarker, type TextEdit,
  diffText, mapCaret,
} from './editor';
import { watch } from './watch';
import { lineDiffHtml } from './line-diff';
import { go } from './nav';
import { mountPreviewComments, COMMENTS_BTN, COMMENTS_PANE, type PreviewComments } from './preview-comments';
import { mountPreviewAsk, ASK_PANE, type AskBeside, type PreviewAsk } from './preview-ask';
import { errorText } from './errors';
import { morphInto } from './morph-view';
import { FILES_NAV, STEP_HTML, LIST_BTN, initPreviewFiles, paintPreviewFiles } from './preview-files';
import { mountFileView, openNative, isMedia, PDF_EXTS, VIDEO_EXTS, AUDIO_EXTS, FONT_EXTS, type FileView } from './file-view';
import { runCommand } from './commands';
import { ranAs } from './key-overrides';
import { KEYMAP } from './keymap';

export function canPreview(e: Entry): boolean {
  if (e.isDir || e.isParent) return false;
  return true;   // a type bfb does not know still shows its text, or what its bytes say
}

interface PreviewDeps {
  iconRules: () => IconRule[] | null;
  askAbout?: (e: Entry) => void;   // hand a file to the sidebar's Ask
  askBeside?: (e: Entry, host: HTMLElement, left: () => void) => AskBeside | undefined;   // the chat, in a pane of the preview
  keepTab?:  (path: string) => void;     // keep the previewed file as a background strip tab
  saveError?: (message: string) => void;
  toast?: Toast;
  savedChanged?: () => void;               // Saved changed from the preview's own button
  openInTerminal?: (folder: string) => void;
  dockRoom?: (docked: boolean) => void;   // a docked preview is showing (true) or not (false)
  rename?: (anchor: HTMLElement, path: string) => void;   // rename the previewed file on disk
}
export function previewEntry(): Entry | null { return currentEntry; }
/** The file the preview shows beside or over the listing; null when closed, in the Gallery's stage, or editing a note. */
export function lookedAt(): Entry | null { return overlay && overlay.style.display !== 'none' && !galleryHost && !edit ? currentEntry : null; }
let onLook: () => void = () => {};
/** Hear when the preview opens on a file, moves to another, or closes. */
export function watchPreview(fn: () => void): void { onLook = fn; }
/** Show or hide the comments on the web page in the preview. */
export function togglePreviewComments(): void { pageComments.toggle(); }
// The file in the panel: a previewed file comes from currentEntry; a note
// being edited nulls that, so it falls back to the note's own path.
function previewedPath(): string | null {
  return currentEntry ? decodeURIComponent(new URL(currentEntry.href, location.href).pathname)
       : edit ? edit.root.replace(/\/$/, '') + '/' + edit.rel : null;
}
// Whether a row has text to copy or ask about: not a folder, not a picture,
// film, sound, font or PDF.
export function hasText(e: Entry): boolean {
  const ext = getExt(e);
  return canPreview(e) && !ARCHIVE_EXTS.has(ext) && !IMG_EXTS.has(ext) && !PDF_EXTS.has(ext) && !VIDEO_EXTS.has(ext) && !AUDIO_EXTS.has(ext) && !FONT_EXTS.has(ext);
}
// Images take Ask too: the vision model reads them.
export function canAsk(e: Entry): boolean { return hasText(e) || (!e.isDir && IMG_EXTS.has(getExt(e))); }
// Copy a file's whole text without opening it, as the preview's Copy does.
export function copyContents(e: Entry, say: (m: string) => void): void {
  fetchFileText(e.href)
    .then(text => sniffBinary(text) ? say(`${e.name} is not a text file`) : copyToClipboard(text).then(ok => say(ok ? `Copied the contents of ${e.name}` : 'Copy failed')))
    .catch(() => say(`Could not read ${e.name}`));
}
// Ask about a row from its menu, in the sidebar.
export function askAbout(e: Entry): void { deps.askAbout?.(e); }
export function keepPreviewedAsTab(): void {
  const path = previewedPath();
  if (path && deps.keepTab) deps.keepTab(path);
}
// The Save button shows whether the file in the panel is saved.
function syncSaveBtn(): void {
  const p = previewedPath(), b = document.getElementById('fe-ql-save');
  if (!b) return;
  const on = !!p && isSaved(p);
  b.classList.toggle('on', on);
  b.title = on ? 'Remove from Saved' : 'Save this file';
}

let deps: PreviewDeps;
let overlay: HTMLElement;
let layout: PreviewLayout = { mode: 'modal' };   // read in initPreview, once settings have loaded
function setLayout(next: PreviewLayout): void {
  layout = next;
  savePreviewLayout(next);
  if (overlay) applyLayout();
}
/** Open the preview as a window or docked beside the list, from now on and where it is open. */
export const setPreviewMode = (mode: PreviewLayout['mode']): void => setLayout({ ...getPreviewLayout(), mode });
/** Forget the sizes it was dragged to. */
export const resetPreviewSizes = (): void => setLayout({ mode: getPreviewLayout().mode });
let currentEntry: Entry | null = null;
let currentText: string | null = null;   // raw fetched contents, for copy
let fileView: FileView;
let pageComments: PreviewComments;
let askPane: PreviewAsk;

export function initPreview(d: PreviewDeps): void {
  deps = d;
  layout = getPreviewLayout();
  // Moved or resized in another tab: this one opens the same way next time.
  onKvChange(k => { if (k === PREVIEW_LAYOUT_KEY && !isPreviewOpen()) { layout = getPreviewLayout(); applyLayout(); } });
  overlay = document.createElement('div');
  overlay.id = 'fe-qlook';
  overlay.style.display = 'none';
  overlay.innerHTML = `
    <div id="fe-ql-bg" class="scrim"></div>
    <div id="fe-ql-dialog" class="panel">
      <div id="fe-ql-hdr" class="bar">
        ${LIST_BTN}
        <span id="fe-ql-icon"></span>
        <a id="fe-ql-name" target="_blank" rel="noopener" title="Open in a new tab"></a>
        <span id="fe-ql-meta"></span>
        ${STEP_HTML}
        <span id="fe-ql-modes" hidden></span>
        <span id="fe-ql-pic" hidden></span>
        <span class="bar-sep" aria-hidden="true"></span>
        <button id="fe-ql-copy" class="btn" data-icon title="Copy the file" aria-label="Copy the file" disabled>${GLYPH.copySmall}</button>
        <button id="fe-ql-rename" class="btn" data-icon title="Rename this file (F2 in the list)">${UI_ICON.rename}</button>
        <span class="bar-sep" aria-hidden="true"></span>
        <a id="fe-ql-open" class="btn" data-icon target="_blank" rel="noopener" title="The raw file, in a new tab" aria-label="The raw file, in a new tab">${UI_ICON.file}</a>
        <button id="fe-ql-go" class="btn" data-icon title="Open in this tab" aria-label="Open in this tab">${UI_ICON.files}</button>
        <button id="fe-ql-tab" class="btn" data-icon title="Keep as a tab" aria-label="Keep as a strip tab">${UI_ICON.tab}</button>
        <span id="fe-ql-app-group">
          <span class="bar-sep" aria-hidden="true"></span>
          ${openSplitHtml('id="fe-ql-app"', 'id="fe-ql-app-more"')}
        </span>
        <button id="fe-ql-term" class="btn" data-icon title="Open its folder in the terminal">${UI_ICON.terminal}</button>
        <button id="fe-ql-save" class="btn" data-icon title="Save this file">${PI.bm}</button>
        <span class="bar-sep" aria-hidden="true"></span>
        ${COMMENTS_BTN}
        <button id="fe-ql-ai-btn" class="btn" data-icon title="Ask about this file" aria-label="Ask about this file" hidden>${UI_ICON.ai}</button>
        <span class="bar-sep" aria-hidden="true"></span>
        ${SIZE_BTN('fe-ql-size')}
        <button id="fe-ql-dock" class="btn" data-icon title="Dock the preview to the side">
          ${GLYPH.dock}
        </button>
        <button id="fe-ql-close" class="btn" data-icon title="Close (Esc)">${UI_ICON.close}</button>
      </div>
      <div id="fe-ql-rz" title="Drag to resize"></div>
      <div id="fe-ql-rz-side" title="Drag to resize"></div>
      <div id="fe-ql-main">
        ${FILES_NAV}
        <div id="fe-ql-body" tabindex="-1"></div>
        ${COMMENTS_PANE}
        ${ASK_PANE}
      </div>
    </div>`;
  document.getElementById('fe')!.appendChild(overlay);

  document.getElementById('fe-ql-close')!.addEventListener('click', closePreview);
  document.getElementById('fe-ql-go')!.addEventListener('click', () => {
    if (currentEntry) go(currentEntry.href);
    else if (edit) go(fileHref(edit.root.replace(/\/$/, '') + '/' + edit.rel));
  });
  document.getElementById('fe-ql-tab')!.addEventListener('click', keepPreviewedAsTab);
  document.getElementById('fe-ql-app')!.addEventListener('click', () => {
    const p = previewedPath();
    if (p) void openNative(p).then(ok => { if (!ok) deps.toast?.('Open in app needs the native host: run native/install.sh'); });
  });
  document.getElementById('fe-ql-app-more')!.addEventListener('click', e => {
    const p = previewedPath();
    if (p) openWithMenu(e.currentTarget as HTMLElement, p, false, ownCommands(getSettings()), m => deps.toast?.(m));
  });
  document.getElementById('fe-ql-save')!.addEventListener('click', () => {
    const p = previewedPath();
    if (!p) return;
    toggleSavedWithUndo(p, p.split('/').pop() || p, deps.toast ?? (() => {}), () => { syncSaveBtn(); deps.savedChanged?.(); });
  });
  document.getElementById('fe-ql-rename')!.addEventListener('click', e => {
    // A note open in the panel renames the way notes do: by its title.
    if (!currentEntry) { noteAction('rename'); return; }
    const p = previewedPath();
    if (p) deps.rename?.(e.currentTarget as HTMLElement, p);
  });
  document.getElementById('fe-ql-term')!.addEventListener('click', () => {
    const p = previewedPath();
    if (p) deps.openInTerminal?.(p.replace(/\/[^/]*$/, '') || '/');
  });
  const bodyEl = document.getElementById('fe-ql-body')!;
  initPreviewFiles(() => currentEntry);
  // One pane at a time stands beside the file: its comments or the chat.
  pageComments = mountPreviewComments({ body: bodyEl, toast: () => deps.toast, onShow: () => askPane.close(), reshow: () => { if (currentEntry) fileView.show(currentEntry); } });
  askPane = mountPreviewAsk({ start: (e, host, left) => deps.askBeside?.(e, host, left), onOpen: () => pageComments.hide() });
  fileView = mountFileView({
    body: bodyEl, modes: document.getElementById('fe-ql-modes')!, pic: document.getElementById('fe-ql-pic')!,
    onSize: words => { if (currentEntry) document.getElementById('fe-ql-meta')!.textContent = `${factsOf(currentEntry)} · ${words}`; },
    notify: m => deps.toast?.(m),
    onText: (text, facts) => {
      currentText = text;
      (document.getElementById('fe-ql-copy') as HTMLButtonElement).disabled = false;
      document.getElementById('fe-ql-meta')!.textContent = facts;
      pageComments.show(currentEntry, text);
    },
    onBinary: () => { document.getElementById('fe-ql-ai-btn')!.hidden = true; askPane.follow(null); },
    onPicture: () => pageComments.show(currentEntry),
    onKey: tok => {
      // A page with the keyboard takes a comment on c, as a file page does.
      if (tok === 'c') { pageComments.comment(); return; }
      const d = FRAME_COMMANDS.find(x => ranAs(x, tok));
      if (d) runCommand(d.id, ranAs(d, tok));
    },
  });
  document.getElementById('fe-ql-bg')!.addEventListener('click', closePreview);
  document.getElementById('fe-ql-dock')!.addEventListener('click', () => {
    setPreviewMode(layout.mode === 'side' ? 'modal' : 'side');
  });
  applyLayout();

  // While the floating preview is open, Tab moves through its own controls
  // and wraps, rather than walking the listing hidden behind its scrim.
  focusTrap(overlay, { when: () => !isPreviewDocked() });

  // The corner grip (floating) sets the window's size; the left edge (docked)
  // sets the panel's width. Both are the shared resize handle.
  const dialog = document.getElementById('fe-ql-dialog')!;
  const sizer = wireSize(document.getElementById('fe-ql-size')!, dialog, 'preview', () => applyLayout());
  resizable(document.getElementById('fe-ql-rz')!, {
    axis: 'xy', label: 'Resize the preview',
    size: () => { const r = dialog.getBoundingClientRect(); return { w: r.width, h: r.height }; },
    apply: (w, h) => {
      const r = dialog.getBoundingClientRect();
      layout.modalW = Math.min(window.innerWidth - r.left - 8, Math.max(360, w));
      layout.modalH = Math.min(window.innerHeight - r.top - 8, Math.max(240, h));
      // A hand-set size replaces large and extra large.
      if (dialog.dataset.size) sizer.set('md');
      applyLayout();
    },
    reset: () => { delete layout.modalW; delete layout.modalH; if (dialog.dataset.size) sizer.set('md'); applyLayout(); },
    commit: () => savePreviewLayout(layout),
  });
  resizable(document.getElementById('fe-ql-rz-side')!, {
    axis: 'x', dir: -1, label: 'Resize the preview',
    size: () => ({ w: overlay.getBoundingClientRect().width, h: 0 }),
    apply: w => { layout.sideW = Math.min(window.innerWidth * 0.8, Math.max(280, w)); applyLayout(); },
    reset: () => { delete layout.sideW; applyLayout(); },
    commit: () => savePreviewLayout(layout),
  });

  const copyBtn = document.getElementById('fe-ql-copy') as HTMLButtonElement;
  copyBtn.addEventListener('click', () => {
    if (currentText === null) return;
    void copyWithCheck(copyBtn, currentText).then(ok => { if (!ok) deps.toast?.('Copy failed'); });
  });

  document.getElementById('fe-ql-ai-btn')!.addEventListener('click', () => { if (!closePreviewAsk()) askInPreview(); });
}

// A web page in the preview passes on the keys it does not use, and could send
// anything, so only keys that close, move or dock the preview count.
const FRAME_COMMANDS = KEYMAP.filter(d => ['pv-close', 'pv-step', 'pv-dock', 'pv-list', 'pv-comments'].includes(d.id));

export function isPreviewOpen(): boolean {
  return overlay?.style.display !== 'none';
}

export function isPreviewDocked(): boolean {
  return layout.mode === 'side' || !!galleryHost;
}

// The Gallery view holds the preview in its stage above the thumbnails. While
// it does, the panel is part of the page: it never floats, folds the sidebar
// or closes on Esc, and follows the selected thumbnail.
let galleryHost: HTMLElement | null = null;
/** Put the preview in a gallery stage, or give it back to its own layout with null. */
export function setPreviewHost(host: HTMLElement | null): void {
  galleryHost = host;
  if (overlay) applyLayout();
}

// Modal: a fixed overlay under #fe with a scrim. Side: the same element moved
// into #fe-body as a flex sibling of the listing, no scrim, owner-set width.
function applyLayout(): void {
  const dialog = document.getElementById('fe-ql-dialog')!;
  const side = layout.mode === 'side' || !!galleryHost;
  overlay.classList.toggle('side', side);
  overlay.classList.toggle('gal', !!galleryHost);
  dialog.toggleAttribute('data-dock', side);
  // Docked, the header's text buttons show their icon alone; their title names them.
  overlay.querySelectorAll<HTMLElement>('#fe-ql-hdr > .btn').forEach(b => {
    if (!b.querySelector(':scope > span')) return;
    if (side) { b.dataset.icon = ''; b.dataset.dockIcon = ''; }
    else if ('dockIcon' in b.dataset) { delete b.dataset.icon; delete b.dataset.dockIcon; }
  });
  const host = galleryHost ?? (side ? document.getElementById('fe-body') : document.getElementById('fe'));
  if (host && overlay.parentElement !== host) host.appendChild(overlay);
  if (galleryHost) paintPreviewFiles(null, null); else if (currentEntry) paintPreviewFiles(currentEntry, deps.iconRules(), side);
  // Remembered sizes are pixels from a wider window; cap them by the window
  // now, so a narrower window keeps room for the listing and the close button.
  overlay.style.width = side && !galleryHost && layout.sideW ? `min(${layout.sideW}px, max(280px, calc(100vw - 600px)))` : '';
  // Large and extra large take their size from the window, not the grip.
  const own = !side && !dialog.dataset.size;
  dialog.style.width  = own && layout.modalW ? `min(${layout.modalW}px, calc(100vw - 16px))` : '';
  dialog.style.height = own && layout.modalH ? `min(${layout.modalH}px, calc(100vh - 16px))` : '';
  // Floating, it stacks with the other floating parts; docked, it is part of the page.
  if (side) lower(overlay);
  else if (overlay.style.display !== 'none') raise(overlay);
  if (overlay.style.display !== 'none') deps.dockRoom?.(side && !galleryHost);
  const dock = document.getElementById('fe-ql-dock')!;
  dock.title = side ? 'Float the preview as a window' : 'Dock the preview to the side';
  dock.classList.toggle('on', side);
}

export function closePreview(): void {
  if (galleryHost && overlay.style.display !== 'none') return;
  if (edit) {
    // A note in conflict stays open: closing would throw away the words on screen.
    const clash = document.getElementById('fe-ed-conflict');
    if (clash) {
      clash.classList.add('flash');
      setTimeout(() => clash.classList.remove('flash'), 700);
      deps.toast?.('Choose one first.');
      return;
    }
    // Leaving the editor flushes a pending autosave; the write completes
    // after the panel is gone and the sidebar refreshes from its callback.
    if (edit.timer) clearTimeout(edit.timer);
    if (edit.dirty) void saveNote();
    leaveNote(edit);
    edit = null;
  }
  if (!isPreviewDocked()) fadeAway(overlay);
  overlay.style.display = 'none';
  deps.dockRoom?.(false);
  askPane.close();
  restoreFocus();
  document.getElementById('fe-ql-body')!.classList.remove('fe-editing');
  currentEntry = null;
  currentText  = null;
  paintPreviewFiles(null, null);
  pageComments.show(null);
  fileView.clear();
  onLook();
}

/** Open the chat beside the file in the preview. */
export function askInPreview(): boolean {
  if (!currentEntry || !canAsk(currentEntry)) return false;
  askPane.open(currentEntry);
  return true;
}
/** Put the chat beside the file away; false when there is none. */
export function closePreviewAsk(): boolean {
  const was = askPane.isOpen();
  askPane.close();
  return was;
}

// ── Note editor: the same panel, a textarea beside the render ─────────
interface EditState {
  root: string; rel: string; mtime: number; text: string;
  // text is always head + the editor's text: the properties block is never in the textarea
  head: string; base: string; touched: Set<string>; ta?: HTMLTextAreaElement; redrawMeta?: () => void;
  dirty: boolean; saving: boolean; inFlight?: Promise<void>; version: number; timer: ReturnType<typeof setTimeout> | null;
  onSaved?: (rel: string) => void; actions?: NoteActions;
  stopWatch?: () => void;
  // A note made in this editor keeps following its title until the editor closes,
  // so a pause halfway through typing the title does not name the file for good.
  autoName?: boolean;
}
let edit: EditState | null = null;

/// Done with a note: stop watching the disk, and a new note nothing was ever written in leaves no file behind.
function leaveNote(st: EditState): void {
  st.stopWatch?.();
  st.autoName = false;
  if (st.base === '' && !st.dirty && !st.head && /^untitled-/.test(st.rel.split('/').pop()!) && !st.ta?.value.trim()) {
    void notes.delete(st.root, st.rel).then(r => notes.purge(st.root, r.trashed)).then(() => st.onSaved?.(st.rel)).catch(() => {});
  }
}

// Leaving the page with words not yet saved: save them and let the browser ask.
window.addEventListener('beforeunload', e => {
  if (!edit?.dirty) return;
  void saveNote();
  e.preventDefault();
});

/// The note the editor holds right now, or null; it follows the first-save rename.
export function editingRel(): string | null { return edit ? edit.rel : null; }
/// Save the open note and wait until it is on disk, whatever was already under way. `ok` is false when its words are
/// still only in the editor, and `rel` is the name it ended up with. `close` shuts that note's editor, and leaves
/// another one opened meanwhile alone. Null when no note is open.
export async function settleNote(): Promise<{ ok: boolean; rel: string; close(): void } | null> {
  const st = edit;
  if (!st) return null;
  for (let i = 0; i < 10; i++) {
    if (st.saving) { await st.inFlight; continue; }
    if (!st.dirty) break;
    await saveNote(st);
    if (!st.saving && st.dirty) break;   // refused: the banner or the header says why
  }
  return { ok: !st.dirty && !st.saving, rel: st.rel, close: () => { if (edit === st) discardEditor(); } };
}

function editHeader(status: string): void {
  if (!edit) return;
  // The title has its own field just below, so the header names the file only.
  const nameEl = document.getElementById('fe-ql-name') as HTMLAnchorElement;
  nameEl.hidden = true;
  document.getElementById('fe-ql-meta')!.textContent = `${edit.dirty ? '● ' : ''}${edit.rel} · ${status}`;
  const kind = status.startsWith('saved') ? 'saved' : status === 'unsaved' ? 'dirty' : 'failed';
  showState(document.getElementById('fe-ed-state'), kind, status);
}

const stripFrontMatter = (t: string) => splitNote(t).body;

/// What the editor's prev, next, rename and delete buttons do; the sidebar owns the list they act on.
/// `rename`'s `now` is for a key press, which has no pointer click left to wait out.
export interface NoteActions { step(rel: string, dir: 1 | -1): void; rename(rel: string, now?: boolean): void; del(rel: string): void }

/// Rename or delete the open note from a key; false when no note with those actions is open.
export function noteAction(name: 'rename' | 'delete'): boolean {
  if (!edit?.actions) return false;
  if (name === 'rename') edit.actions.rename(edit.rel); else edit.actions.del(edit.rel);
  return true;
}

/// Close the editor without saving: the note is about to be moved away, and an autosave would bring it back.
export function discardEditor(): void {
  if (edit) { if (edit.timer) clearTimeout(edit.timer); edit.dirty = false; }
  document.getElementById('fe-ed-conflict')?.remove();
  closePreview();
}

export function openNote(root: string, doc: NoteDoc, onSaved?: (rel: string) => void, actions?: NoteActions): void {
  if (edit && edit.dirty) void saveNote();
  if (edit) leaveNote(edit);
  document.getElementById('fe-ed-conflict')?.remove();
  document.getElementById('fe-ed-diff')?.remove();
  currentEntry = null;
  fileView.clear();
  paintPreviewFiles(null, null);
  const { head, body: noteBody } = splitNote(doc.text);
  edit = { root, rel: doc.rel, mtime: doc.mtime, text: doc.text, head, base: doc.text, touched: new Set(), dirty: false, saving: false, version: 0, timer: null, onSaved, actions };
  currentText = doc.text;
  document.getElementById('fe-ql-icon')!.innerHTML = '';
  document.getElementById('fe-ql-modes')!.hidden = true;
  const nameEl = document.getElementById('fe-ql-name') as HTMLAnchorElement;
  nameEl.href = fileHref(root.replace(/\/$/, '') + '/' + doc.rel);
  (document.getElementById('fe-ql-open') as HTMLAnchorElement).href = nameEl.href;
  const copyBtn = document.getElementById('fe-ql-copy') as HTMLButtonElement;
  copyBtn.style.display = ''; copyBtn.disabled = false;
  if (overlay.style.display === 'none') rememberFocus();
  overlay.style.display = 'flex';
  deps.dockRoom?.(layout.mode === 'side' && !galleryHost);
  if (!isPreviewDocked()) raise(overlay);
  syncSaveBtn();

  const body = document.getElementById('fe-ql-body')!;
  body.classList.add('fe-editing');
  body.innerHTML = `
    <div id="fe-ed-meta"></div>
    <div id="fe-ed-bar" class="bar">
      ${barLead('fe-ed', null)}
      <span class="bar-sep" aria-hidden="true"></span>
      ${formatButtons({ linkKey: true })}
      <span class="bar-sep" aria-hidden="true"></span>
      ${fileButtons({ steps: !!actions, manage: !!actions })}
      ${barEnd('fe-ed')}
    </div>
    <div id="fe-ed-hist" hidden></div>
    <div class="fe-ed"><textarea id="fe-ed-src" spellcheck="true"></textarea><div id="fe-ed-rz"></div><div id="fe-ed-view" class="fe-md"></div></div>`;
  const ta = document.getElementById('fe-ed-src') as HTMLTextAreaElement;
  const view = document.getElementById('fe-ed-view')!;
  // This note's own state. What is wired below answers to it, not to whichever note is open by the time it runs.
  const st = edit;
  const here = () => edit === st;
  ta.value = noteBody;
  st.ta = ta;
  wireSplit(body.querySelector<HTMLElement>('.fe-ed')!, ta, document.getElementById('fe-ed-rz')!);
  const buf = attachBuffer(ta, `note:${root}/${doc.rel}`);
  st.autoName = doc.text === '' && /^untitled-/.test(doc.rel.split('/').pop()!);
  const apply = (r: TextEdit) => {
    buf.snap();
    ta.value = r.text;
    ta.setSelectionRange(r.start, r.end);
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    ta.focus();
  };
  const sel = () => ({ start: ta.selectionStart, end: ta.selectionEnd });
  const act = (name: string) => {
    const change = formatEdit(name, ta.value, sel());
    if (change) { apply(change); return; }
    if (name === 'table')  buf.insert(tableAt(ta.value, ta.selectionStart));
    if (name === 'image')  body.querySelector<HTMLInputElement>('.fe-ed-file')!.click();
    if (name === 'versions') toggleVersions();
    if (name === 'prev')   actions?.step(st.rel, -1);
    if (name === 'next')   actions?.step(st.rel, 1);
    if (name === 'rename') actions?.rename(st.rel);
    if (name === 'delete') actions?.del(st.rel);
    if (name === 'done') closePreview();
  };
  const toggleVersions = mountVersions(document.getElementById('fe-ed-hist')!, {
    root: () => root,
    // The note may have been renamed since it opened (a first save names it), so ask under its current name.
    rel: () => st.rel,
    show: (head, text) => { view.innerHTML = head + renderMarkdown(stripFrontMatter(text), nameEl.href); },
    use: text => { buf.snap(); ta.value = splitNote(text).body; ta.dispatchEvent(new Event('input', { bubbles: true })); ta.focus(); },
    back: () => renderView(),
    emptyHint: notRepo => notRepo
      ? 'The notes folder is not a git repository; Switchboard makes it one on its first save.'
      : 'This note has not been committed to the notes folder\'s git history.',
  });
  wireBar(document.getElementById('fe-ed-bar')!, act);
  wirePictures(ta, body.querySelector<HTMLInputElement>('.fe-ed-file'), {
    root: () => root,
    rel: () => st.rel,
    notesRoot: () => root,
    insert: t => { if (here()) buf.insert(t); else void linkAtEnd(st, t); },
    failed: t => { if (here()) editHeader(t); else deps.toast?.(t); },
    warn: t => deps.toast?.(t),
  });
  const drawInto = morphInto(view);
  const renderView = () => { drawInto(renderMarkdown(ta.value, nameEl.href)); };
  renderView();
  // a note edited in two places: keep one side or both (owner ruling N1)
  const showClash = () => {
    document.getElementById('fe-ed-clash')?.remove();
    const sides = clashSides(ta.value);
    if (!sides) return;
    document.getElementById('fe-ql-body')!.insertAdjacentHTML('afterbegin',
      `<div id="fe-ed-clash" class="notice fe-ql-note">Two versions, keep: `
      + `<button class="btn" data-keep="first">${UI_ICON.files}<span>${esc(sides[0])}</span></button> `
      + `<button class="btn" data-keep="second">${UI_ICON.files}<span>${esc(sides[1])}</span></button> `
      + `<button class="btn" data-keep="both">${UI_ICON.notes}<span>both</span></button></div>`);
    document.querySelectorAll<HTMLButtonElement>('#fe-ed-clash [data-keep]').forEach(b => b.addEventListener('click', () => {
      ta.value = settleClash(ta.value, b.dataset.keep as Keep);
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      void saveNote();
    }));
  };
  showClash();
  let viewTimer: ReturnType<typeof setTimeout> | null = null;
  // The marker Enter just put on a new list line; a person typing the same marker over it is folded into it.
  let autoMarker: AutoMarker | null = null;
  ta.addEventListener('input', () => {
    if (!here()) return;
    if (autoMarker) {
      const fix = absorbTypedMarker(ta.value, sel(), autoMarker);
      if (fix) { autoMarker = null; apply(fix); return; }
      const typed = ta.value.slice(autoMarker.lineStart + autoMarker.prefix.length, ta.selectionStart);
      if (!ta.value.startsWith(autoMarker.prefix, autoMarker.lineStart) || ta.selectionStart < autoMarker.lineStart + autoMarker.prefix.length || !/^[-*+\d.)[\] xX]*$/.test(typed)) autoMarker = null;
    }
    if (!!document.getElementById('fe-ed-clash') !== !!clashSides(ta.value)) showClash();
    st.text = st.head + ta.value; st.dirty = true; st.version++; currentText = st.text;
    editHeader('unsaved');
    if (viewTimer) clearTimeout(viewTimer);
    viewTimer = setTimeout(renderView, 120);
    if (st.timer) clearTimeout(st.timer);
    st.timer = setTimeout(() => void saveNote(st), 1500);
  });
  ta.addEventListener('keydown', e => {
    if (e.isComposing) { e.stopPropagation(); return; }   // these keys belong to the input method
    const mod = e.metaKey || e.ctrlKey;
    const k = e.key.toLowerCase();
    const stop = () => { e.preventDefault(); e.stopPropagation(); };
    if (mod && k === 's') { stop(); void saveNote(); }
    else if (mod && !e.shiftKey && e.key === 'Enter') { stop(); closePreview(); }
    else if (e.key === 'Escape') { stop(); closePreview(); }
    else if (mod && !e.shiftKey && k === 'k') { stop(); act('link'); }
    else if (formatKey(e)) { stop(); act(formatKey(e)!); }
    else if (mod && e.altKey && !e.shiftKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown') && actions) {
      stop(); actions.step(st.rel, e.key === 'ArrowDown' ? 1 : -1);
    }
    else if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      stop();
      apply(e.shiftKey ? duplicateLines(ta.value, sel()) : moveLines(ta.value, sel(), e.key === 'ArrowDown' ? 1 : -1));
    }
    else if (e.key === 'Tab') { stop(); apply(indentLines(ta.value, sel(), e.shiftKey)); }
    else if (e.key === 'Enter' && !mod && !e.shiftKey) {
      const r = continueList(ta.value, sel());
      if (r) { stop(); apply(r); autoMarker = autoMarkerAfter(r); }
    }
  });
  // The chip row above the text: title, pin, colour, tags. Each change edits only its own line of the properties block.
  const change = (fn: (head: string) => string, keys: string[]): boolean => {
    if (hasClash(st.text)) { editHeader('settle the two versions before changing properties'); return false; }
    st.head = fn(st.head);
    keys.forEach(k => st.touched.add(k));
    st.text = st.head + ta.value; st.dirty = true; st.version++; currentText = st.text;
    editHeader('unsaved');
    if (st.timer) clearTimeout(st.timer);
    st.timer = setTimeout(() => void saveNote(st), 1500);
    return true;
  };
  st.redrawMeta = mountMetaBar(document.getElementById('fe-ed-meta')!, {
    props: () => readProps(st.rel, st.text),
    untitled: () => !st.head && !ta.value.trim(),
    // A note with a properties block keeps its title there; one without keeps it
    // as its first line, so the chip writes the heading line in the text.
    setTitle: v => {
      if (st.head) { change(h => setField(h, 'title', JSON.stringify(v)), ['title']); st.redrawMeta?.(); return; }
      const next = setFirstLine(ta.value, v) ?? `# ${v}\n\n`;
      apply({ text: next, start: next.length, end: next.length });
      st.redrawMeta?.();
    },
    apply: c => { change(h => applyChange(h, c), changedKeys(c)); return readProps(st.rel, st.text); },
    text: () => st.text,
    restore: (text, keys) => {
      const { head, body } = splitNote(text);
      if (change(() => head, keys) && body !== ta.value) apply({ text: body, start: 0, end: 0 });
    },
  });
  editHeader('saved');
  // Open at the top, where the render starts; focusing alone leaves the caret
  // and the scroll at the end of a long note.
  ta.setSelectionRange(0, 0);
  ta.focus();
  ta.scrollTop = 0;
  // Another device or program writing the note: a clean editor follows it,
  // keeping the caret on its words; one holding typed text asks at once.
  st.stopWatch = watch(async live => {
    const current = () => live() && edit === st && !st.saving;
    if (!current()) return;
    try {
      if ((await notes.fileStat(st.root, st.rel)).mtime === st.mtime || !current()) return;
      const now = await notes.read(st.root, st.rel);
      if (!current() || now.mtime === st.mtime) return;
      if (now.text === st.base) { st.mtime = now.mtime; return; }
      if (st.dirty) { showNoteClash(st, 'Changed on disk.'); return; }
      const parts = splitNote(now.text), was = sel(), change = diffText(ta.value, parts.body), top = ta.scrollTop;
      buf.snap();
      ta.value = parts.body;
      ta.setSelectionRange(mapCaret(was.start, change), mapCaret(was.end, change));
      ta.scrollTop = top;
      buf.snap();
      st.head = parts.head; st.text = now.text; st.base = now.text; st.mtime = now.mtime; currentText = now.text;
      renderView();
      st.redrawMeta?.();
      editHeader('saved');
    } catch (err) {
      if ((err as NotesError).code === 'notes_missing' && current()) showNoteClash(st, 'Moved or deleted. Your text is only here.', true);
    }
  }, { pause: () => st.saving });
}

/// The banner for a note that cannot simply be saved: what happened and every way out.
function showNoteClash(st: EditState, why: string, gone = false): void {
  if (edit !== st) return;
  editHeader(gone ? 'not on disk' : 'changed on disk, not saved');
  document.getElementById('fe-ed-conflict')?.remove();
  document.getElementById('fe-ql-body')!.insertAdjacentHTML('afterbegin',
    `<div id="fe-ed-conflict" class="notice fe-ql-note" data-tone="danger">${esc(why)} `
    + (gone
      ? `<button id="fe-ed-resave" class="btn" data-size="sm" data-variant="outline" title="Write your text back as this note">${UI_ICON.check}<span>Save again</span></button> <button id="fe-ed-drop" class="btn" data-size="sm" data-variant="outline" title="Close and lose the text on screen">${UI_ICON.trash}<span>Discard</span></button>`
      : `<button id="fe-ed-compare" class="btn" data-size="sm" data-variant="outline" title="Show what differs from your text">${UI_ICON.versions}<span>Compare</span></button> <button id="fe-ed-reload" class="btn" data-size="sm" data-variant="outline" title="Replace your text with the disk copy">${UI_ICON.rotate}<span>Reload</span></button> <button id="fe-ed-force" class="btn" data-size="sm" data-variant="outline" title="Save yours; the disk copy is backed up">${UI_ICON.check}<span>Keep mine</span></button>`)
    + '</div>');
  const on = (id: string, run: () => void) => document.getElementById(id)?.addEventListener('click', run);
  const clear = () => { document.getElementById('fe-ed-conflict')?.remove(); document.getElementById('fe-ed-diff')?.remove(); };
  // Only where there is still no file: one made there meanwhile is somebody's, and the two are compared instead.
  on('fe-ed-resave', () => void settleWith(st, text => notes.create(st.root, st.rel, text)).catch(err => {
    if ((err as NotesError).code === 'notes_exists') showNoteClash(st, 'Another note has this name now.');
    else showNoteClash(st, errorText(err, 'Saving'), true);
  }));
  on('fe-ed-drop', () => { clear(); discardEditor(); });
  const said = (what: string) => (err: unknown) => { if (edit === st) editHeader(errorText(err, what)); };
  on('fe-ed-reload', () => void notes.read(st.root, st.rel).then(d => {
    if (edit !== st) return;
    // The reader chose the copy on disk, so the words here are dropped, not saved on the way out.
    if (st.timer) clearTimeout(st.timer);
    st.dirty = false;
    openNote(st.root, d, st.onSaved, st.actions);
  }).catch(said('Reading the file on disk')));
  on('fe-ed-force', () => void settleWith(st, async text => notes.fileWrite(st.root, st.rel, text, (await notes.read(st.root, st.rel)).mtime)).catch(said('Saving')));
  on('fe-ed-compare', () => {
    const open = document.getElementById('fe-ed-diff');
    if (open) { open.remove(); return; }
    void notes.read(st.root, st.rel).then(d => {
      if (edit === st) document.getElementById('fe-ed-conflict')?.insertAdjacentHTML('afterend', `<div id="fe-ed-diff">${lineDiffHtml(d.text, st.text)}</div>`);
    }).catch(said('Reading the file on disk'));
  });
}

/// A note that could not be saved after its editor closed: its words go to a new note beside it, never nowhere.
function rescueNote(st: EditState, text: string): void {
  const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
  createFree(st.root, st.rel.replace(/\.md$/, '') + `-rescued-${stamp}`, text).then(rel => { deps.toast?.(`Could not save it, so your text is in ${rel}`); st.onSaved?.(rel); })
    .catch(() => { void navigator.clipboard.writeText(text).catch(() => {}); deps.toast?.('Could not save the note. Your text is on the clipboard.'); });
}
/// A picture that was stored after its note was closed: its link goes at the end of that note.
async function linkAtEnd(st: EditState, link: string): Promise<void> {
  try {
    if (st.saving) await st.inFlight;
    const now = await notes.read(st.root, st.rel);
    await notes.write(st.root, st.rel, stampUpdated(now.text.replace(/\n*$/, '\n\n') + link + '\n'), now.mtime);
    deps.toast?.(`The picture is at the end of ${st.rel}`);
  } catch (err) { deps.toast?.(errorText(err, 'Adding the image')); }
}
/** What is true once `text` is this note on disk; words typed while it was written stay unsaved. */
function landed(st: EditState, text: string, version: number, mtime: number): void {
  st.mtime = mtime; st.base = text; st.dirty = st.version !== version;
}
/** Put the note on disk some other way than the usual guarded write, after the reader settled what stood in its way. */
function settleWith(st: EditState, write: (text: string) => Promise<{ mtime: number }>): Promise<void> {
  if (st.saving) return (st.inFlight ?? Promise.resolve()).then(() => settleWith(st, write));
  return st.inFlight = (async () => {
    if (st.timer) { clearTimeout(st.timer); st.timer = null; }
    st.saving = true;
    const version = st.version, text = stampUpdated(st.text);
    let wrote = false;
    try {
      landed(st, text, version, (await write(text)).mtime);
      wrote = true;
      if (edit === st) { document.getElementById('fe-ed-conflict')?.remove(); document.getElementById('fe-ed-diff')?.remove(); editHeader(st.dirty ? 'unsaved' : 'saved'); }
      st.onSaved?.(st.rel);
    } finally {
      st.saving = false;
      if (wrote && st.dirty) void saveNote(st);
    }
  })();
}
function saveNote(st = edit): Promise<void> {
  if (!st) return Promise.resolve();
  if (st.saving) return st.inFlight ?? Promise.resolve();
  return st.inFlight = writeNote(st);
}
async function writeNote(st: EditState): Promise<void> {
  if (st.timer) { clearTimeout(st.timer); st.timer = null; }
  st.saving = true;
  const version = st.version;
  // A note made here and saved for the first time gets the moment it was made, as every note in the folder carries one.
  if (st.base === '' && !st.head && /^untitled-/.test(st.rel.split('/').pop()!) && st.ta?.value.trim()) {
    st.head = setField(st.head, 'created', isoNow());
    st.touched.add('created');
    st.text = st.head + st.ta.value;
  }
  let text = stampUpdated(st.text);
  // Guard: the saved properties block must equal what was read, apart from fields set through the chips.
  // A pasted --- block at the top of a note without properties would otherwise be read as properties.
  // Settling a clash legitimately turns a header-less file into one with a header, so the guard waits until it is settled.
  if (!hasClash(st.base) && frontmatterDrift(st.base, text, st.touched).length) {
    if (st.ta && !st.head) {
      st.ta.value = '\n' + st.ta.value;
      st.text = st.head + st.ta.value;
      text = stampUpdated(st.text);
    }
    if (frontmatterDrift(st.base, text, st.touched).length) {
      st.saving = false;
      if (edit === st) editHeader('not saved: this would change the note properties');
      return;
    }
  }
  let wrote = false;
  try {
    const r = await notes.write(st.root, st.rel, text, st.mtime);
    wrote = true;
    landed(st, text, version, r.mtime);
    // A note created as "untitled-…" takes its title as file name on first save.
    const want = slugForTitle(noteTitle(st.rel, st.text));
    if ((/^untitled-/.test(st.rel.split('/').pop()!) || st.autoName) && !/^untitled/.test(want)) {
      const to = st.rel.replace(/[^/]+$/, want);
      if (to !== st.rel) try { await notes.rename(st.root, st.rel, to); st.rel = to; st.autoName = true; } catch { /* keep the old name */ }
    }
    if (edit === st) { editHeader(st.dirty ? 'unsaved' : 'saved ' + whenText(Date.now()).replace('Today ', '')); st.redrawMeta?.(); }
    st.onSaved?.(st.rel);
  } catch (err) {
    const e = err as NotesError;
    if (edit === st) {
      if (e.code === 'notes_conflict') { if (!document.getElementById('fe-ed-conflict')) showNoteClash(st, 'Changed on disk.'); }
      else if (e.code === 'notes_missing') showNoteClash(st, 'Moved or deleted. Your text is only here.', true);
      else {
        editHeader(errorText(e, 'Saving'));
        // A passing failure (a locked file, a busy disk) tries again by itself.
        if (st.timer) clearTimeout(st.timer);
        st.timer = setTimeout(() => void saveNote(st), 4000);
      }
    } else rescueNote(st, text);
  } finally {
    st.saving = false;
    if (wrote && st.dirty) void saveNote(st);
  }
}

const factsOf = (e: Entry) => [kindName(getExt(e)), e.rawBytes >= 0 ? fmtSize(e.rawBytes) : ''].filter(Boolean).join(' · ');

export function openPreview(e: Entry): void {
  if (!canPreview(e)) return;
  if (edit) { if (edit.timer) clearTimeout(edit.timer); if (edit.dirty) void saveNote(); leaveNote(edit); edit = null; document.getElementById('fe-ed-conflict')?.remove(); }
  document.getElementById('fe-ql-body')!.classList.remove('fe-editing');
  closePropsMenu();
  pageComments.show(null);
  currentEntry = e;
  const ext = getExt(e);

  document.getElementById('fe-ql-icon')!.innerHTML = getIcon(e, deps.iconRules());
  const nameEl = document.getElementById('fe-ql-name') as HTMLAnchorElement;
  nameEl.hidden = false;
  nameEl.textContent = e.name;
  nameEl.href = e.href;
  document.getElementById('fe-ql-meta')!.textContent = factsOf(e);
  (document.getElementById('fe-ql-open') as HTMLAnchorElement).href = e.href;
  paintPreviewFiles(galleryHost ? null : e, deps.iconRules(), layout.mode === 'side');
  if (overlay.style.display === 'none') rememberFocus();
  overlay.style.display = 'flex';
  deps.dockRoom?.(layout.mode === 'side' && !galleryHost);
  if (!isPreviewDocked()) raise(overlay);
  syncSaveBtn();
  currentText = null;
  document.getElementById('fe-ql-ai-btn')!.hidden = !canAsk(e);
  askPane.follow(canAsk(e) ? e : null);
  const copyBtn = document.getElementById('fe-ql-copy') as HTMLButtonElement;
  copyBtn.disabled = true;
  copyBtn.style.display = isMedia(ext) ? 'none' : '';
  fileView.show(e);
  onLook();
}
