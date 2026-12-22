// One dialog chrome for Help and Settings: the title and the list of tabs
// down the left, one scrolling pane at a time on the right. A tab with an
// icon gets a coloured tile in the list and a page header (tile, title, a
// line on what the page covers) at the top of its pane. Esc closes, and
// focus goes back to where it was; the preview shares the focus half
// through the two helpers.
import { esc } from './utils';
import { GLYPH, UI_ICON } from './control-icons';
import { openLayer, focusTrap, type Layer } from './layer';
import { bind } from './commands';
import { SIZE_BTN, wireSize } from './panel-size';
import { getDialogPlace, numberPref, saveDialogPlace, textPref } from './storage';
import { resizable } from './resize';
import { isHearing } from './voice-mic';

// Every mounted dialog; the page keys act on the one that is open.
const mounted: { isOpen: () => boolean; step: (dir: 1 | -1) => void; inSide: () => boolean; close: () => void; box: HTMLElement }[] = [];
const openOne = () => mounted.find(d => d.isOpen());
bind('dlg-tabs', key => openOne()?.step(key === '[' ? -1 : 1), () => !!openOne());

export interface DialogTab { key: string; label: string; hint?: string; icon?: string; tone?: string; desc?: string; body: string }
// `acts` are more header buttons, before the dock button; `top` sits above the open page (Settings' live preview).
export interface DialogSpec { id: string; mark: string; title: string; subtitle: string; tabs: DialogTab[]; acts?: string; top?: string }

const tile = (t: DialogTab, size = '') =>
  `<span class="fe-dlg-tile ${size}" style="--tone:${t.tone ?? 'var(--ac)'}" aria-hidden="true">${t.icon}</span>`;

export function renderDialog(d: DialogSpec): string {
  return `
  <div id="${esc(d.id)}" class="fe-dlg" hidden>
    <div class="fe-dlg-bg scrim"></div>
    <div class="fe-dlg-box panel" role="dialog" aria-labelledby="${esc(d.id)}-title" tabindex="-1">
      <div class="sect fe-dlg-title" data-level="page">
        <span class="fe-dlg-mark">${d.mark}</span>
        <span class="sect-tx"><b id="${esc(d.id)}-title">${esc(d.title)}</b><i>${esc(d.subtitle)}</i></span>
      </div>
      <div class="fe-dlg-acts">${d.acts ?? ''}<button class="btn fe-dlg-place" data-icon title="Dock to the side">${GLYPH.dock}</button>${SIZE_BTN(`${esc(d.id)}-size`)}<button class="btn fe-dlg-close" data-icon title="Close (Esc)">${UI_ICON.close}</button></div>
      <div class="fe-dlg-tabs" role="tablist">
        ${d.tabs.map(t => `<button class="fe-dlg-tab" role="tab" data-tab="${esc(t.key)}" title="${esc(t.label)} · [ ] switch tabs · Esc closes"><span class="fe-dlg-tab-main">${t.icon ? tile(t) : ''}<b>${esc(t.label)}</b></span>${t.hint ? `<i>${esc(t.hint)}</i>` : ''}</button>`).join('')}
      </div>
      ${d.top ?? ''}
      ${d.tabs.map(t => `<div class="fe-dlg-pane" role="tabpanel" data-tab="${esc(t.key)}">${t.icon ? `<header class="sect fe-dlg-ph" data-level="page">${tile(t, 'lg')}<div class="sect-tx"><h2>${esc(t.label)}</h2>${t.desc || t.hint ? `<p>${esc(t.desc || t.hint!)}</p>` : ''}</div></header>` : ''}${t.body}</div>`).join('')}
    </div>
  </div>`;
}

// The preview remembers focus here until it opens through the layer service
// too. A stack, not one slot, so nested openings each return to their opener.
const focusStack: (HTMLElement | null)[] = [];
export function rememberFocus(): void {
  focusStack.push(document.activeElement as HTMLElement | null);
}
export function restoreFocus(): void {
  const el = focusStack.pop() ?? null;
  if (el && document.contains(el) && typeof el.focus === 'function') el.focus();
}

export interface Dialog { open(tab?: string): void; close(): void; isOpen(): boolean; show(tab: string): void }

// The pane at the right of the page that holds a docked dialog; one at a time.
// A window too narrow for the page beside it has none, so the dialog floats.
const PANE_MIN = 340;
const paneWidth = numberPref('bfb-dialog-pane-w-v1', 0, n => n === 0 || n >= PANE_MIN);
const ROOM = '(min-width:900px)';
function sidePane(): HTMLElement | null {
  const body = document.getElementById('fe-body');
  if (!body || !matchMedia(ROOM).matches) return null;
  const had = document.getElementById('fe-side-pane');
  if (had) return had;
  const pane = document.createElement('div');
  pane.id = 'fe-side-pane';
  pane.hidden = true;
  const edge = document.createElement('div');
  edge.className = 'fe-side-pane-rz';
  pane.append(edge);
  const size = (w: number) => { if (w) pane.style.width = `min(${Math.round(Math.max(PANE_MIN, w))}px, 50vw)`; else pane.style.removeProperty('width'); };
  size(paneWidth.get());
  resizable(edge, {
    axis: 'x', dir: -1, label: 'Resize the panel',
    size: () => ({ w: pane.getBoundingClientRect().width, h: 0 }),
    apply: size,
    commit: () => paneWidth.set(pane.style.width ? Math.round(pane.getBoundingClientRect().width) : 0),
    reset: () => size(0),
  });
  body.append(pane);
  return pane;
}

/** Close whichever dialog is docked; false when none is. */
export function closeSideDialog(): boolean {
  const d = mounted.find(m => m.inSide());
  d?.close();
  return !!d;
}

// Wire a rendered dialog: close button and scrim, tab switching (the last
// tab is remembered per dialog), Esc, and focus in and out. It opens as a
// window over the page or docked at its right, from the same markup,
// and remembers which (docs/system/dialog.md).
export function mountDialog(id: string, hooks: { onOpen?: () => void; onClose?: () => void; onTab?: (tab: string) => void } = {}): Dialog {
  const root = document.getElementById(id)!;
  const box = root.querySelector<HTMLElement>('.fe-dlg-box')!;
  const tabs = [...root.querySelectorAll<HTMLElement>('.fe-dlg-tab')];
  const panes = [...root.querySelectorAll<HTMLElement>('.fe-dlg-pane')];
  const lastTab = textPref(`bfb-dialog-tab:${id}`);
  const placeBtn = root.querySelector<HTMLElement>('.fe-dlg-place')!;
  wireSize(root.querySelector<HTMLElement>(`#${id}-size`)!, box, id);
  let place = getDialogPlace(id);
  const inSide = () => box.parentElement?.id === 'fe-side-pane' && !box.parentElement.hidden;
  const isOpen = () => !root.hidden || inSide();

  function show(tab: string): void {
    if (!tabs.some(t => t.dataset.tab === tab)) tab = tabs[0]?.dataset.tab ?? '';
    tabs.forEach(t => t.classList.toggle('on', t.dataset.tab === tab));
    panes.forEach(p => { p.classList.toggle('on', p.dataset.tab === tab); if (p.dataset.tab === tab) p.scrollTop = 0; });
    lastTab.set(tab);
    hooks.onTab?.(tab);
  }
  const paintPlace = () => {
    placeBtn.title = place === 'side' ? 'Open as a window' : 'Dock to the side';
    placeBtn.classList.toggle('on', place === 'side');
  };
  paintPlace();
  let layer: Layer | null = null;
  function open(tab?: string): void {
    hooks.onOpen?.();
    show(tab ?? lastTab.get());
    const pane = place === 'side' ? sidePane() : null;
    if (pane) {
      // Another dialog in the pane gives way to this one.
      mounted.find(m => m.inSide() && m.box !== box)?.close();
      box.dataset.dock = '';
      pane.appendChild(box);
      pane.hidden = false;
      box.focus();
      return;
    }
    root.hidden = false;
    if (layer?.open) { box.focus(); return; }
    // Esc and focus going back to the opener come from the layer. While someone is speaking, Esc drops that instead.
    layer = openLayer(root, { kind: 'dialog', place: 'none', focus: box, keepOnEsc: () => isHearing() || !!document.activeElement?.closest('[data-own-esc]'), backdrop: root.querySelector<HTMLElement>('.fe-dlg-bg'), onClose: () => { root.hidden = true; hooks.onClose?.(); } });
  }
  function close(): void {
    if (inSide()) {
      const pane = box.parentElement!;
      pane.hidden = true;
      delete box.dataset.dock;
      root.appendChild(box);
      hooks.onClose?.();
      return;
    }
    layer?.close('api');
  }
  // Move between the window and the side, keeping the page that is open.
  placeBtn.addEventListener('click', () => {
    const tab = tabs.find(t => t.classList.contains('on'))?.dataset.tab;
    close();
    place = place === 'side' ? 'window' : 'side';
    saveDialogPlace(id, place);
    paintPlace();
    open(tab);
  });

  tabs.forEach(t => t.addEventListener('click', () => show(t.dataset.tab!)));
  root.querySelector('.fe-dlg-close')!.addEventListener('click', close);
  // As a window, Tab stays inside it; docked, it is part of the page.
  focusTrap(box, { when: () => isOpen() && !inSide() });
  const step = (dir: 1 | -1) => {
    const i = tabs.findIndex(t => t.classList.contains('on'));
    show(tabs[(i + dir + tabs.length) % tabs.length].dataset.tab!);
  };
  // [ and ] step through its pages while it is a window, or while the
  // keyboard is inside it docked; elsewhere they move strip tabs.
  const owns = () => !root.hidden || (inSide() && box.contains(document.activeElement));
  mounted.push({ isOpen: owns, step, inSide, close, box });
  return { open, close, isOpen, show };
}
