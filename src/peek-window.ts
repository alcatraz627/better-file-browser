// A file in a small window that floats over the page without blocking it: drag it by
// its title bar, size it from its corner, keep several open, and press one to bring it
// to the front. Its body is the shared file viewer, so Markdown, code, pictures and
// tables look as they do in the preview.
import type { Entry } from './types';
import { mountFileView } from './file-view';
import { UI_ICON } from './control-icons';
import { icoPath } from './icons';
import { escTaken } from './layer';
import { resizable, startDrag } from './resize';
import { jsonPref } from './storage';
import { esc, fileHref } from './utils';

/** What a window needs from the page around it. */
export interface PeekHost {
  notify(message: string): void;
  /** Keep a file as a tab here and go to it. */
  openTab(path: string): void;
}
interface Size { w: number; h: number }

const FIRST: Size = { w: 560, h: 420 };
const MIN: Size = { w: 280, h: 160 };
/** How much of a window must stay on screen, so its title bar can always be reached. */
const KEEP = 72;
const STEP = 28;

const sizeOf = jsonPref<Size>('bfb-peek-size-v1', FIRST, v => {
  const s = v as Size | null;
  return !!s && Number.isFinite(s.w) && Number.isFinite(s.h) && s.w >= MIN.w && s.h >= MIN.h;
});

let host: PeekHost = { notify: () => {}, openTab: () => {} };
export const initPeek = (h: PeekHost): void => { host = h; };

const windows = new Map<string, HTMLElement>();
let raised = 0;

/** Whether an element sits inside a kept window. The keyboard there is treated like a text box: only keys that work in a field run. */
export const peekHolds = (el: Element | null): boolean => !!el?.closest('.fe-peek');

function toFront(el: HTMLElement): void {
  el.style.setProperty('--peek-n', String(++raised));
  if (!el.contains(document.activeElement)) el.focus({ preventScroll: true });
}

function place(el: HTMLElement, x: number, y: number): void {
  el.style.left = `${Math.round(Math.max(KEEP - el.offsetWidth, Math.min(x, innerWidth - KEEP)))}px`;
  el.style.top = `${Math.round(Math.max(0, Math.min(y, innerHeight - KEEP / 2)))}px`;
}

function fit(el: HTMLElement, w: number, h: number): void {
  el.style.width = `${Math.round(Math.max(MIN.w, Math.min(w, innerWidth - el.offsetLeft - 8)))}px`;
  el.style.height = `${Math.round(Math.max(MIN.h, Math.min(h, innerHeight - el.offsetTop - 8)))}px`;
}

const entryOf = (path: string): Entry => ({ name: path.split('/').pop() ?? path, href: fileHref(path), isDir: false, isParent: false, isHidden: false, rawBytes: -1, dateMs: NaN, dateStr: '' });

/** Open a file in a window at `at` (its top left), or bring up the one already open for it. */
export function openPeek(path: string, at?: { x: number; y: number }): HTMLElement {
  const had = windows.get(path);
  if (had?.isConnected) { toFront(had); return had; }
  const name = path.split('/').filter(Boolean).pop() ?? path;
  const opener = document.activeElement as HTMLElement | null;
  const el = document.createElement('div');
  el.className = 'panel fe-peek';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', name);
  el.tabIndex = -1;
  el.dataset.path = path;
  el.innerHTML = `<header class="bar fe-peek-head"><span class="fe-peek-ico">${icoPath(path)}</span><b class="fe-peek-name" title="${esc(path)}">${esc(name)}</b><span data-modes hidden></span>`
    + `<button type="button" class="btn" data-icon data-size="sm" data-act="tab" title="Open as tab" aria-label="Open as tab">${UI_ICON.tab}</button>`
    + `<button type="button" class="btn" data-icon data-size="sm" data-act="close" title="Close (Esc)" aria-label="Close">${UI_ICON.close}</button></header>`
    + '<div class="fe-peek-body"></div><div class="fe-peek-rz"></div>';
  (document.getElementById('fe') ?? document.body).append(el);

  const gone = new AbortController();
  const close = () => {
    const held = el.contains(document.activeElement);
    gone.abort();
    windows.delete(path);
    el.remove();
    if (held && opener?.isConnected) opener.focus({ preventScroll: true });
  };
  const view = mountFileView({
    body: el.querySelector<HTMLElement>('.fe-peek-body')!, modes: el.querySelector<HTMLElement>('[data-modes]')!, notify: host.notify,
    onKey: tok => { if (tok === 'Esc') close(); }, signal: gone.signal,
  });
  view.show(entryOf(path));

  const s = sizeOf.get(), n = windows.size;
  el.style.width = `${Math.min(s.w, innerWidth - 16)}px`;
  el.style.height = `${Math.min(s.h, innerHeight - 16)}px`;
  place(el, at?.x ?? innerWidth - s.w - 48 - n * STEP, at?.y ?? 72 + n * STEP);
  windows.set(path, el);
  toFront(el);

  el.addEventListener('pointerdown', () => toFront(el), true);
  el.addEventListener('click', e => {
    const act = (e.target as Element).closest<HTMLElement>('[data-act]')?.dataset.act;
    if (act === 'close') close();
    else if (act === 'tab') host.openTab(path);
  });
  el.querySelector('.fe-peek-head')!.addEventListener('pointerdown', e => {
    const p = e as PointerEvent;
    if (p.button !== 0 || (p.target as Element).closest('button, a, [data-modes]')) return;
    const x0 = el.offsetLeft, y0 = el.offsetTop;
    startDrag(p, 'grabbing', (dx, dy) => place(el, x0 + dx, y0 + dy), () => {});
  });
  resizable(el.querySelector<HTMLElement>('.fe-peek-rz')!, {
    axis: 'xy', label: 'Resize the preview',
    size: () => ({ w: el.offsetWidth, h: el.offsetHeight }),
    apply: (w, h) => fit(el, w, h),
    commit: () => sizeOf.set({ w: el.offsetWidth, h: el.offsetHeight }),
    reset: () => fit(el, FIRST.w, FIRST.h),
  });
  return el;
}

/** Esc closes the window the keyboard is in, ahead of the page's own keys. A menu open over it takes the key first. */
export function peekKeys(e: KeyboardEvent): boolean {
  if (e.key !== 'Escape' || e.isComposing || escTaken()) return false;
  const el = document.activeElement?.closest<HTMLElement>('.fe-peek');
  if (!el) return false;
  e.preventDefault(); e.stopImmediatePropagation();
  el.querySelector<HTMLElement>('[data-act="close"]')!.click();
  return true;
}
