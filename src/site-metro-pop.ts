// The card that opens on a station, a line or an area, and the small tip that
// follows the pointer. Both float over the map and never move it.
import { shadowHost, type GMap, type GMaps, type GProjection } from './site-metro-map';
import type { Line } from './site-transit-data';

const POP_MARGIN = 8;
const POP_GAP = 14;
const TIP_GAP = 14;

export interface Spot { lat: number; lng: number }
export interface Card { build: () => HTMLElement; at: Spot; line?: Line }
export type Popup = ReturnType<typeof metroPopup>;

export interface PopupHost {
  projection(): GProjection | undefined;
  /** The card on top is about this line, or about none. */
  showing(line: Line | null): void;
  closed(): void;
}

export function metroPopup(map: GMap, g: GMaps, sheet: CSSStyleSheet, o: PopupHost) {
  // The tip and popup float above everything and never move the map.
  const floating = shadowHost('data-bfb-metro-layer', sheet);
  floating.host.style.cssText = 'position:absolute;inset:0;z-index:1000;pointer-events:none';
  const layer = document.createElement('div');
  layer.className = 'layer';
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.hidden = true;
  const pop = document.createElement('div');
  pop.className = 'pop';
  pop.hidden = true;
  const popTop = document.createElement('div');
  popTop.className = 'pop-top';
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = '‹';
  back.setAttribute('aria-label', 'Back');
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.textContent = '×';
  closeBtn.setAttribute('aria-label', 'Close');
  popTop.append(back, closeBtn);
  const popBody = document.createElement('div');
  popBody.style.cssText = 'display:flex;flex-direction:column;min-height:0';
  pop.append(popBody, popTop);
  layer.append(tip, pop);
  floating.root.append(layer);
  map.getDiv().append(floating.host);

  // The popup: a stack of cards, so a line opened from a station can go back.
  let stack: Card[] = [];
  let anchor: { lat: number; lng: number } | null = null;

  const placePop = () => {
    if (pop.hidden || !anchor) return;
    const p = o.projection()?.fromLatLngToContainerPixel(new g.LatLng(anchor.lat, anchor.lng));
    if (!p) return;
    const w = pop.offsetWidth;
    const h = pop.offsetHeight;
    const boxW = layer.clientWidth;
    const boxH = layer.clientHeight;
    const above = p.y - POP_GAP - h >= POP_MARGIN || p.y > boxH / 2;
    const y = above ? p.y - POP_GAP - h : p.y + POP_GAP;
    pop.style.left = `${Math.max(POP_MARGIN, Math.min(boxW - w - POP_MARGIN, p.x - w / 2))}px`;
    pop.style.top = `${Math.max(POP_MARGIN, Math.min(boxH - h - POP_MARGIN, y))}px`;
  };

  const renderTop = () => {
    const view = stack[stack.length - 1];
    if (!view) return;
    popBody.replaceChildren(view.build());
    back.hidden = stack.length < 2;
    pop.classList.toggle('back', stack.length > 1);
    anchor = view.at;
    o.showing(view.line ?? null);
    pop.hidden = false;
    tip.hidden = true;
    placePop();
  };

  // A popup covers part of the map, and a tip for something hidden under it is noise.
  const underPopup = (x: number, y: number) => {
    if (pop.hidden) return false;
    const r = pop.getBoundingClientRect();
    const box = layer.getBoundingClientRect();
    return x >= r.left - box.left && x <= r.right - box.left && y >= r.top - box.top && y <= r.bottom - box.top;
  };

  const closePop = () => {
    stack = [];
    anchor = null;
    pop.hidden = true;
    o.closed();
  };

  back.addEventListener('click', () => { stack.pop(); renderTop(); });
  closeBtn.addEventListener('click', closePop);
  // Booking closes its whole map on Esc, so an open popup takes the key first.
  window.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || pop.hidden) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    closePop();
  }, true);
  // The map must not pan or zoom under a pointer that is working in the popup.
  for (const type of ['wheel', 'pointerdown', 'mousedown', 'dblclick', 'click', 'touchstart']) {
    pop.addEventListener(type, e => e.stopPropagation());
  }

  // The tip follows the pointer, flipping before it would leave the map.
  const showTip = (content: HTMLElement, x: number, y: number) => {
    if (underPopup(x, y)) { tip.hidden = true; return; }
    tip.replaceChildren(content);
    tip.hidden = false;
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    const left = x + TIP_GAP + w > layer.clientWidth ? x - TIP_GAP - w : x + TIP_GAP;
    const top = y + TIP_GAP + h > layer.clientHeight ? y - TIP_GAP - h : y + TIP_GAP;
    tip.style.left = `${Math.max(0, left)}px`;
    tip.style.top = `${Math.max(0, top)}px`;
  };

  const pointerIn = (ev: MouseEvent) => {
    const r = layer.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top };
  };
  return {
    isOpen: () => !pop.hidden,
    /** Where the open card points. */
    at: () => anchor,
    /** Open a card on its own, or on top of the one shown, which Back returns to. */
    open(card: Card): void { stack = [card]; renderTop(); },
    push(card: Card): void { stack.push(card); renderTop(); },
    close: closePop, place: placePop,
    /** Build the open card again from what is known now. */
    refresh(): void { if (!pop.hidden) renderTop(); },
    tip: showTip, hideTip(): void { tip.hidden = true; }, pointerIn,
  };
}
