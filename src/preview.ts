// Quick Look overlay — macOS-style file preview inside the explorer.
// Fetches file:// content over XHR (the same trick the crumb dropdown uses)
// and hands it to a renderer picked by extension. No new permissions needed.
import { fadeAway } from './motion';
import { resizable } from './resize';
import type { Entry, IconRule, PreviewLayout } from './types';
import { ARCHIVE_EXTS, fmtSize, getExt, copyToClipboard, fileHref } from './utils';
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
import { fetchFileText } from './file-fetch';
import { closePropsMenu } from './note-meta-ui';
import { go } from './nav';
import { mountPreviewComments, COMMENTS_BTN, COMMENTS_PANE, type PreviewComments } from './preview-comments';
import { mountPreviewAsk, ASK_PANE, type AskBeside, type PreviewAsk } from './preview-ask';
import { FILES_NAV, STEP_HTML, LIST_BTN, initPreviewFiles, paintPreviewFiles } from './preview-files';
import { mountFileView, openNative, isMedia, PDF_EXTS, VIDEO_EXTS, AUDIO_EXTS, FONT_EXTS, type FileView } from './file-view';
import { runCommand } from './commands';
import { ranAs } from './key-overrides';
import { KEYMAP } from './keymap';
import { editingPath, initNoteEditor, leaveEditor, noteAction } from './note-editor';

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
export function lookedAt(): Entry | null { return overlay && overlay.style.display !== 'none' && !galleryHost && !editingPath() ? currentEntry : null; }
const lookers: (() => void)[] = [];
const onLook = () => lookers.forEach(f => f());
/** Hear when the preview opens on a file, moves to another, or closes. */
export function watchPreview(fn: () => void): void { lookers.push(fn); }
/** Show or hide the comments on the web page in the preview. */
export function togglePreviewComments(): void { pageComments.toggle(); }
/** Stop asking for a spot to comment on; false when the preview was not. */
export const stopPreviewPick = (): boolean => pageComments.stopPicking();
// The file in the panel: a previewed file comes from currentEntry; a note
// being edited nulls that, so it falls back to the note's own path.
function previewedPath(): string | null {
  return currentEntry ? decodeURIComponent(new URL(currentEntry.href, location.href).pathname)
       : editingPath();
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
  initNoteEditor(notePanel);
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
    else { const p = editingPath(); if (p) go(fileHref(p)); }
  });
  document.getElementById('fe-ql-tab')!.addEventListener('click', keepPreviewedAsTab);
  document.getElementById('fe-ql-app')!.addEventListener('click', () => {
    const p = previewedPath();
    if (p) void openNative(p).then(ok => { if (!ok) deps.toast?.('Could not open it'); });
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
  if (!leaveEditor()) return;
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

/** The panel as the note editor uses it. */
const notePanel = {
  toast: (m: string) => deps.toast?.(m),
  clear() { currentEntry = null; fileView.clear(); paintPreviewFiles(null, null); },
  show(href: string, text: string) {
    currentText = text;
    document.getElementById('fe-ql-icon')!.innerHTML = '';
    document.getElementById('fe-ql-modes')!.hidden = true;
    (document.getElementById('fe-ql-name') as HTMLAnchorElement).href = href;
    (document.getElementById('fe-ql-open') as HTMLAnchorElement).href = href;
    const copyBtn = document.getElementById('fe-ql-copy') as HTMLButtonElement;
    copyBtn.style.display = ''; copyBtn.disabled = false;
    if (overlay.style.display === 'none') rememberFocus();
    overlay.style.display = 'flex';
    deps.dockRoom?.(layout.mode === 'side' && !galleryHost);
    if (!isPreviewDocked()) raise(overlay);
    syncSaveBtn();
    onLook();
  },
  text(text: string) { currentText = text; },
  close: () => closePreview(),
};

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


const factsOf = (e: Entry) => [kindName(getExt(e)), e.rawBytes >= 0 ? fmtSize(e.rawBytes) : ''].filter(Boolean).join(' · ');

export function openPreview(e: Entry): void {
  if (!canPreview(e)) return;
  leaveEditor(true);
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
