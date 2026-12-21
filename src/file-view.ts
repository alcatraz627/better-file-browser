// A file drawn inside a panel: the folder preview and the chat window both show
// files through this one viewer, so a picture, a PDF, a table or a web page
// looks and works the same in each. The panel owns its own bar; the viewer
// owns the body and the Page and Source switch.
import type { Entry } from './types';
import { ARCHIVE_EXTS, esc, fmtSize, getExt } from './utils';
import { IMG_EXTS } from './icons';
import { UI_ICON } from './control-icons';
import { segHtml, upgradeControls, type ValuedEl } from './controls';
import { TABLE_EXTS, JSONL_EXTS, CODE_EXTS, renderCode, sortDSVRows, renderDSVTable, sniffBinary, unrenderableNote, readTable, type DSVTable } from './renderers';
import { fetchFileText, FileFetchError } from './file-fetch';
import { fileMeta, metaSummary } from './file-meta';
import { mountImageTools } from './image-tools';
import { openWithMenu, ownCommands } from './open-with';
import { getSettings } from './storage';
import { formatFor, renderFile } from './formats';
import { bytesHtml, bytesOf, mountArchive } from './archive-view';
import { notes } from './notes';
import { keyToken } from './commands';
import { FRAME_KEY } from './frame-keys';
import { reload } from './nav';

const FETCH_WARN_BYTES = 8 * 1024 * 1024;

// Media types rendered straight from file:// (like images): no fetch, no text
// copy, no AI bar. Only formats Chrome plays/renders natively are claimed.
export const PDF_EXTS   = new Set(['pdf']);
export const VIDEO_EXTS = new Set(['mp4', 'm4v', 'webm', 'ogv', 'mov']);
export const AUDIO_EXTS = new Set(['mp3', 'wav', 'ogg', 'm4a', 'aac', 'flac']);
export const FONT_EXTS  = new Set(['ttf', 'otf', 'woff', 'woff2']);
export const isMedia = (ext: string) => IMG_EXTS.has(ext) || PDF_EXTS.has(ext) || VIDEO_EXTS.has(ext) || AUDIO_EXTS.has(ext) || FONT_EXTS.has(ext);

/** Whether bfb has a way of its own to show this kind of file. */
export const isMapped = (ext: string) => isMedia(ext) || ARCHIVE_EXTS.has(ext) || CODE_EXTS.has(ext) || TABLE_EXTS.has(ext) || JSONL_EXTS.has(ext) || ext === 'json';

/** Hand a file to its default app. The Ghostty host does this too; a missing host answers not-ok. */
export const openNative = (path: string) => new Promise<boolean>(res => chrome.runtime.sendMessage(
  { type: 'bfb-native-oneshot', host: 'com.better_file_browser.ghostty', payload: { action: 'open_file', path } },
  r => res(!chrome.runtime.lastError && !!r?.ok && r.response?.success === true)));

function fontSpecimen(href: string): string {
  const sample = 'The quick brown fox jumps over the lazy dog 0123456789';
  const sizes = [14, 20, 28, 40, 56];
  return `<style>@font-face{font-family:'bfb-spec';src:url("${esc(href)}")}</style>
    <div class="fe-ql-font">
      ${sizes.map(s => `<div style="--fs:${s}px">${sample}</div>`).join('')}
      <div style="--fs:30px">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz</div>
    </div>`;
}

export interface FileViewParts {
  body: HTMLElement;
  /** Holds the Page and Source switch of an HTML file; hidden for everything else. */
  modes: HTMLElement;
  /** Holds a picture's zoom, turn and copy, in a window whose bar has room for them; without it they get a bar of their own. */
  pic?: HTMLElement;
  /** A picture's size in pixels. */
  onSize?(words: string): void;
  notify(message: string): void;
  /** The file's text has been read: what it says, and its size, lines and words in one line. */
  onText?(text: string, facts: string): void;
  /** The text turned out to be binary, so there is nothing for a model to read. */
  onBinary?(): void;
  /** A picture is up, ready to take comments on its spots. */
  onPicture?(): void;
  /** A key pressed inside a web page shown here that the page had no use for. */
  onKey?(token: string): void;
  /** Ends what the viewer listens for on the page, for a viewer that goes away before the page does. */
  signal?: AbortSignal;
}
export interface FileView { show(e: Entry): void; clear(): void }

// Scroll position per file, for this page's lifetime.
const scrollMemo = new Map<string, number>();
// Page or Source holds for the next HTML file.
let htmlSource = false;

export function mountFileView(p: FileViewParts): FileView {
  const { body, modes } = p;
  // An HTML file's Page and Source. A click leaves the keys with the file, so arrows still step through the folder.
  modes.innerHTML = segHtml('', [{ value: 'page', icon: UI_ICON.eye, hint: 'Show the rendered page' }, { value: 'src', icon: UI_ICON.fmtCode, hint: 'Show the HTML source' }], 'View');
  upgradeControls(modes);
  const modeSeg = modes.firstElementChild as ValuedEl;
  let shownHtml = () => {};
  modeSeg.addEventListener('change', () => {
    htmlSource = modeSeg.value === 'src';
    if (!modes.querySelector(':focus-visible')) (document.activeElement as HTMLElement | null)?.blur();
    shownHtml();
  });
  let entry: Entry | null = null;
  let seq = 0;
  // Table-sort state for the .tsv or .csv on screen.
  let table: DSVTable | null = null;
  let sort: { col: number; dir: 'asc' | 'desc' } | null = null;
  body.classList.add('fe-fv');
  body.addEventListener('scroll', () => { if (entry) scrollMemo.set(entry.href, body.scrollTop); });
  // Table headers sort; the body is drawn again per click, so it listens here.
  body.addEventListener('click', e => {
    const th = (e.target as HTMLElement).closest<HTMLElement>('.fe-ql-table th');
    if (!th || !table) return;
    const col = parseInt(th.dataset.col!);
    sort = sort?.col === col ? { col, dir: sort.dir === 'asc' ? 'desc' : 'asc' } : { col, dir: 'asc' };
    body.innerHTML = renderDSVTable(table.head, sortDSVRows(table.rows, col, sort.dir, table.num.has(col)), table.num, sort);
  });
  keepKeys();

  // A page or PDF shown here takes the keyboard when it is clicked, and the
  // panel's own keys would go quiet. A PDF gives it straight back, since
  // Chrome's reader cannot be listened to; an HTML page keeps it and passes on
  // what it does not use (frame-keys.ts).
  function keepKeys(): void {
    body.tabIndex = -1;
    // The reader sends no focus event of its own; the window losing the keyboard to it is the sign.
    window.addEventListener('blur', () => setTimeout(() => {
      const on = document.activeElement;
      if (on?.matches('.fe-ql-pdf') && body.contains(on)) body.focus({ preventScroll: true });
    }), { signal: p.signal });
    window.addEventListener('message', e => {
      const frame = body.querySelector<HTMLIFrameElement>('iframe.fe-ql-html');
      if (frame && e.source === frame.contentWindow && e.data?.type === FRAME_KEY) p.onKey?.(keyToken(e.data as KeyboardEvent));
    }, { signal: p.signal });
  }

  const note = (text: string, o: { tone?: string; act?: string; title?: string; icon?: string; label?: string } = {}) => {
    body.innerHTML = `<div class="fe-ql-center"><div class="notice fe-ql-note"${o.tone ? ` data-tone="${o.tone}"` : ''}>${text}</div>${o.act ? `<button type="button" class="btn fe-ql-${o.act}" title="${o.title}">${o.icon}${o.label}</button>` : ''}</div>`;
    return body.querySelector<HTMLElement>('button');
  };

  function clear(): void {
    seq++; entry = null;
    table = null; sort = null;
    modes.hidden = true;
    if (p.pic) { p.pic.hidden = true; p.pic.replaceChildren(); }
    body.innerHTML = '';
  }

  function show(e: Entry): void {
    clear();
    entry = e;
    const mine = seq, ext = getExt(e);
    if (IMG_EXTS.has(ext)) {
      const path = decodeURIComponent(new URL(e.href, location.href).pathname);
      body.innerHTML = '<div class="fe-ql-imgwrap"></div>';
      mountImageTools(body.querySelector<HTMLElement>('.fe-ql-imgwrap')!, {
        href: e.href, name: e.name, path, notify: p.notify, openNative, bar: p.pic, onSize: words => { if (mine === seq) p.onSize?.(words); },
        openMore: anchor => openWithMenu(anchor, path, false, ownCommands(getSettings()), p.notify),
      });
      if (p.pic) p.pic.hidden = false;
      p.onPicture?.();
      return;
    }
    if (PDF_EXTS.has(ext))   { body.innerHTML = `<embed class="fe-ql-pdf" src="${esc(e.href)}" type="application/pdf">`; return; }
    if (VIDEO_EXTS.has(ext)) { body.innerHTML = `<div class="fe-ql-media-wrap"><video class="fe-ql-media" src="${esc(e.href)}" controls autoplay muted></video></div>`; return; }
    if (AUDIO_EXTS.has(ext)) { body.innerHTML = `<div class="fe-ql-center"><audio src="${esc(e.href)}" controls></audio></div>`; return; }
    if (FONT_EXTS.has(ext))  { body.innerHTML = fontSpecimen(e.href); return; }
    const path = decodeURIComponent(new URL(e.href, location.href).pathname);
    if (ARCHIVE_EXTS.has(ext)) { void mountArchive(body, path); return; }
    if (!isMapped(ext)) { void readUnknown(e, ext, path, mine); return; }
    readText(e, ext, mine);
  }

  // A type bfb does not know: its first bytes say whether it is text, which is coloured as well as can be guessed, or
  // data, which shows the words in it. Either way the type is noted, so a reader for it can be weighed later.
  async function readUnknown(e: Entry, ext: string, path: string, mine: number): Promise<void> {
    if (ext) void notes.unmapped(path);
    note('Loading…');
    const head = await notes.fileHead(path).catch(() => null);
    if (mine !== seq) return;
    const bytes = head && bytesOf(head.base64);
    if (!bytes?.length || !sniffBinary(new TextDecoder().decode(bytes))) { readText(e, ext, mine); return; }
    p.onBinary?.();
    body.innerHTML = bytesHtml(bytes);
  }

  function readText(e: Entry, ext: string, mine: number): void {
    if (e.rawBytes > FETCH_WARN_BYTES) {
      note(`This file is ${fmtSize(e.rawBytes)}, so it may render slowly.`, { act: 'force', title: 'Render despite the size', icon: UI_ICON.eye, label: 'Load anyway' })!
        .addEventListener('click', () => void read(e, ext, mine));
      return;
    }
    void read(e, ext, mine);
  }

  async function read(e: Entry, ext: string, mine: number): Promise<void> {
    note('Loading…');
    try {
      const text = await fetchFileText(e.href);
      if (mine !== seq) return;
      p.onText?.(text, metaSummary(fileMeta(text, ext, e.href, e.rawBytes >= 0 ? e.rawBytes : undefined)));
      render(e, text, ext);
    } catch (err) {
      if (mine !== seq) return;
      console.error('[BFB] preview failed:', e.href, err);
      const stale = err instanceof FileFetchError && err.code === 'context-invalidated';
      const again = stale
        ? note('The extension was reloaded; this page needs a refresh.', { tone: 'danger', act: 'retry', title: 'Reload this page', icon: UI_ICON.refresh, label: 'Refresh page' })
        : note('Could not read file.', { tone: 'danger', act: 'retry', title: 'Try reading the file again', icon: UI_ICON.refresh, label: 'Retry' });
      again!.addEventListener('click', () => { if (stale) reload(); else void read(e, ext, mine); });
    }
  }

  function render(e: Entry, text: string, ext: string): void {
    const bad = unrenderableNote(text);
    if (bad) {
      if (sniffBinary(text)) p.onBinary?.();
      body.innerHTML = `<div class="fe-ql-center">${bad}</div>`;
      return;
    }
    if (TABLE_EXTS.has(ext)) {
      table = readTable(text, ext);
      if (!table) { body.innerHTML = `<div class="fe-ql-center">${unrenderableNote('')}</div>`; return; }
    }
    // HTML runs live here, with a Source toggle; everything else is the file page's renderer.
    if (formatFor(ext)?.id === 'html') { renderHtml(e, text); return; }
    body.innerHTML = table ? renderDSVTable(table.head, table.rows, table.num) : renderFile(text, ext, e.href, 'preview');
    // Links leave the explorer in place: every one opens a new tab.
    body.querySelectorAll<HTMLAnchorElement>('.fe-md a[href]:not(.fe-md-anchor)').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
    const top = scrollMemo.get(e.href);
    if (top) body.scrollTop = top;
  }

  // HTML shows as the page it describes: the frame loads the file itself, so
  // its relative images, styles and scripts resolve as they would opened
  // directly. A sandboxed srcdoc copy cannot do that: its opaque origin is
  // refused every file:// image. Each file:// file is its own origin in Chrome,
  // so the page still cannot reach the explorer around it.
  function renderHtml(e: Entry, text: string): void {
    modes.hidden = false;
    modeSeg.value = htmlSource ? 'src' : 'page';
    body.innerHTML = htmlSource ? renderCode(text, 'html') : '<iframe class="fe-ql-html" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe>';
    const frame = body.querySelector<HTMLIFrameElement>('iframe.fe-ql-html');
    if (frame) frame.src = e.href;
    shownHtml = () => renderHtml(e, text);
  }

  return { show, clear };
}
