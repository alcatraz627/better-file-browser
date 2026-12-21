// A file in a small window that floats over the page without blocking it: drag it by
// its title bar, size it from its corner, keep several open, and press one to bring it
// to the front. Or the same file inside the page, under the line that names it.
// Its body is the shared file viewer, so Markdown, code, pictures and tables look as
// they do in the preview.
import type { Entry } from './types';
import { mountFileView } from './file-view';
import { UI_ICON } from './control-icons';
import { icoPath } from './icons';
import { escTaken } from './layer';
import { resizable, startDrag } from './resize';
import { jsonPref, numberPref } from './storage';
import { esc, fileHref } from './utils';

/** What a window needs from the page around it. */
export interface PeekHost {
  notify(message: string): void;
  /** Keep a file as a tab here and go to it. */
  openTab(path: string): void;
  /** Put away what lies over the page, such as the floating preview, which would hide a new window behind it. */
  makeRoom?(): void;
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

/** A file with a title bar, its buttons and its body: what a window and an inline peek have in common. */
function frame(path: string, o: { extra?: string; onShown?: (body: HTMLElement) => void; onGone?: () => void }): { el: HTMLElement; close: () => void } {
  const name = path.split('/').filter(Boolean).pop() ?? path;
  const opener = document.activeElement as HTMLElement | null;
  const el = document.createElement('div');
  el.className = 'panel fe-peek';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', name);
  el.tabIndex = -1;
  el.dataset.path = path;
  el.innerHTML = `<header class="bar fe-peek-head"><span class="fe-peek-ico">${icoPath(path)}</span><b class="fe-peek-name" title="${esc(path)}">${esc(name)}</b><span data-modes hidden></span>${o.extra ?? ''}`
    + `<button type="button" class="btn" data-icon data-size="sm" data-act="tab" title="Open as tab" aria-label="Open as tab">${UI_ICON.tab}</button>`
    + `<button type="button" class="btn" data-icon data-size="sm" data-act="close" title="Close (Esc)" aria-label="Close">${UI_ICON.close}</button></header>`
    + '<div class="fe-peek-body"></div><div class="fe-peek-rz"></div>';
  const gone = new AbortController();
  const close = () => {
    const held = el.contains(document.activeElement);
    gone.abort();
    o.onGone?.();
    el.remove();
    if (held && opener?.isConnected) opener.focus({ preventScroll: true });
  };
  const body = el.querySelector<HTMLElement>('.fe-peek-body')!;
  const view = mountFileView({
    body, modes: el.querySelector<HTMLElement>('[data-modes]')!, notify: host.notify,
    // The viewer hands over the text just before it draws it, and the page dresses what was drawn before the next frame.
    onText: () => requestAnimationFrame(() => o.onShown?.(body)),
    onKey: tok => { if (tok === 'Esc') close(); }, signal: gone.signal,
  });
  view.show(entryOf(path));
  el.addEventListener('click', e => {
    const act = (e.target as Element).closest<HTMLElement>('[data-act]')?.dataset.act;
    if (act === 'close') close();
    else if (act === 'tab') host.openTab(path);
  });
  return { el, close };
}

/** Open a file in a window at `at` (its top left), or bring up the one already open for it. */
export function openPeek(path: string, at?: { x: number; y: number }): HTMLElement {
  host.makeRoom?.();
  const had = windows.get(path);
  if (had?.isConnected) { toFront(had); return had; }
  const { el } = frame(path, { onGone: () => windows.delete(path) });
  (document.getElementById('fe') ?? document.body).append(el);

  const s = sizeOf.get(), n = windows.size;
  el.style.width = `${Math.min(s.w, innerWidth - 16)}px`;
  el.style.height = `${Math.min(s.h, innerHeight - 16)}px`;
  place(el, at?.x ?? innerWidth - s.w - 48 - n * STEP, at?.y ?? 72 + n * STEP);
  windows.set(path, el);
  toFront(el);

  el.addEventListener('pointerdown', () => toFront(el), true);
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

const inlineHeight = numberPref('bfb-peek-inline-h-v1', 360, n => n >= 140);
let inline: { el: HTMLElement; close: () => void } | null = null;

/** The block of the page a link sits in, which an inline peek opens under. */
function blockOf(link: HTMLElement): HTMLElement {
  const table = link.closest<HTMLElement>('table');
  if (table) return table.closest<HTMLElement>('.fe-md-tablewrap') ?? table;
  return link.closest<HTMLElement>('li, p, blockquote, h1, h2, h3, h4, h5, h6') ?? link;
}

/**
 * Open a file inside the page, under the line that names it, and push the rest down: read it there, then close it and
 * carry on. One at a time; `heading` scrolls to that section. The pin in its head makes it a window.
 */
export function openInlinePeek(link: HTMLElement, path: string, heading?: string): HTMLElement {
  inline?.close();
  const { el, close } = frame(path, {
    extra: `<button type="button" class="btn" data-icon data-size="sm" data-act="window" title="Keep open" aria-label="Keep open">${UI_ICON.pin}</button>`,
    onShown: body => {
      const to = heading && [...body.querySelectorAll<HTMLElement>('.fe-md :is(h1,h2,h3)')].find(x => x.textContent?.trim().startsWith(heading));
      if (to) body.scrollTop += to.getBoundingClientRect().top - body.getBoundingClientRect().top - 8;
      // The page's own headings keep their addresses: a link to one must not land in here.
      body.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'));
    },
    onGone: () => { inline = null; seen.disconnect(); },
  });
  el.classList.add('inline');
  el.setAttribute('role', 'region');
  const block = blockOf(link);
  if (block.tagName === 'LI') block.append(el); else block.after(el);
  // A line put out of sight, by a tab or a folded section, takes its peek with it.
  const seen = new ResizeObserver(() => { el.hidden = !link.getClientRects().length; });
  seen.observe(block);
  inline = { el, close };
  const size = (h: number) => { el.style.height = `${Math.round(Math.max(140, Math.min(h, innerHeight * .8)))}px`; };
  size(inlineHeight.get());
  resizable(el.querySelector<HTMLElement>('.fe-peek-rz')!, {
    axis: 'y', label: 'Resize the preview',
    size: () => ({ w: 0, h: el.offsetHeight }),
    apply: (_w, h) => size(h),
    commit: () => inlineHeight.set(el.offsetHeight),
    reset: () => size(360),
  });
  el.querySelector('[data-act="window"]')!.addEventListener('click', () => {
    const at = el.getBoundingClientRect();
    close();
    openPeek(path, { x: at.left, y: at.top });
  });
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: 'nearest' });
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
