// A switch on Booking and Airbnb maps that shows metro and rail lines with their
// stations. Hovering names a line or station, and clicking opens a popup with its
// details and a link to Google Maps.
//
// Google's transit layer paints the lines at once, but only as pictures. The dots,
// the hovering and the details come from OpenStreetMap data fetched by
// site-bridge.ts, so they arrive a little later, the first time an area is viewed.

import { UI_ICON } from './control-icons';
import { findMapFor } from './site-metro-model';
import { METRO_CSS } from './site-metro-cards';
import { gmaps, readFlag, saveFlag, shadowHost, type GMap, type GMaps } from './site-metro-map';
import { metroPopup, type Popup } from './site-metro-pop';
import { metroLines } from './site-metro-lines';
import { metroAreas } from './site-metro-areas';

const STORE_KEY = 'bfbMetroOn';
const CHECK_MS = 1000;
const MAX_TRIES = 15;
// Thumbnails and small previews are not a map anyone plans a stay on.
const MIN_MAP_WIDTH = 280;
const AREAS_KEY = 'bfbAreasOn';

function readOn(): boolean { return readFlag(STORE_KEY); }
function saveOn(on: boolean): void { saveFlag(STORE_KEY, on); }

/** Adds the switch to one map and runs everything the switch turns on. */
function attach(map: GMap, g: GMaps): void {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(METRO_CSS);

  // The switch, in Google's own control layout.
  const control = shadowHost('data-bfb-metro', sheet);
  const bar = document.createElement('div');
  bar.className = 'bar';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.innerHTML = `${UI_ICON.train}<span>Metro</span>`;
  toggle.title = 'Show metro and rail lines and stations. Hover or click one for details';
  const status = document.createElement('span');
  status.className = 'status';
  status.hidden = true;
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.className = 'retry';
  retry.textContent = 'Retry';
  retry.hidden = true;
  const areasToggle = document.createElement('button');
  areasToggle.type = 'button';
  areasToggle.dataset.areas = '';
  areasToggle.innerHTML = `${UI_ICON.areas}<span>Areas</span>`;
  areasToggle.title = 'Show what each part of the region is like, and what is on during the trip';
  bar.append(toggle, areasToggle, status, retry);
  const chips = document.createElement('div');
  chips.className = 'chips';
  chips.hidden = true;
  control.root.append(bar, chips);

  const dots = shadowHost('data-bfb-metro-dots', sheet);
  const dotLayer = document.createElement('div');
  dotLayer.className = 'dots';
  // Labels sit under the station dots, so a station is never hidden by its area's name.
  const pillLayer = document.createElement('div');
  pillLayer.className = 'pills';
  dots.root.append(pillLayer, dotLayer);

  const transit = new g.TransitLayer();
  let on = false;
  const setStatus = (text: string, canRetry = false) => {
    status.textContent = text;
    status.hidden = !text;
    retry.hidden = !canRetry;
  };
  const pop: Popup = metroPopup(map, g, sheet, { projection: () => overlay.getProjection(), showing: line => lines.showing(line), closed: () => { lines.showing(null); lines.unmark(); areas.unmark(); } });
  const lines = metroLines(map, g, { pop, dotLayer, projection: () => overlay.getProjection(), status: setStatus });
  const areas = metroAreas(map, g, { pop, cards: lines.cards, pillLayer, chips, projection: () => overlay.getProjection(), stations: lines.stations, opening: lines.unmark });
  retry.addEventListener('click', lines.retry);

  // Drawn again by Google whenever the map moves.
  const OverlayBase = g.OverlayView;
  class Dots extends OverlayBase {
    onAdd() {
      this.getPanes()?.overlayMouseTarget.append(dots.host);
      OverlayBase.preventMapHitsAndGesturesFrom(dots.host);
    }
    onRemove() { dots.host.remove(); }
    draw() { lines.draw(this.getProjection()); areas.draw(this.getProjection()); pop.place(); }
  }
  const overlay = new Dots();
  const syncOverlay = () => overlay.setMap(on || areas.on() ? map : null);
  areasToggle.addEventListener('click', () => { const next = !areas.on(); saveFlag(AREAS_KEY, next); applyAreas(next); });

  const apply = (next: boolean) => {
    on = next;
    toggle.setAttribute('aria-pressed', String(on));
    transit.setMap(on ? map : null);
    syncOverlay();
    lines.apply(on);
  };
  const applyAreas = (next: boolean) => {
    areasToggle.setAttribute('aria-pressed', String(next));
    chips.hidden = !next;
    areas.apply(next);
    syncOverlay();
    if (!next && !on) pop.hideTip();
  };
  toggle.addEventListener('click', () => { saveOn(!on); apply(!on); });
  map.controls[g.ControlPosition.TOP_LEFT].push(control.host);
  apply(readOn());
  applyAreas(readFlag(AREAS_KEY));
}

/**
 * Watches the page for maps and adds the switch to each.
 *
 * Both sites build and drop their map as the visitor opens and closes it, so
 * this keeps looking for the life of the page. The check is one selector a
 * second; the tree walk only runs for a map not yet settled, and gives up on an
 * element after a few tries.
 */
export function startMetro(): void {
  const tries = new WeakMap<Element, number>();
  const check = () => {
    const g = gmaps();
    if (!g?.TransitLayer || !g.OverlayView) return;
    for (const el of document.querySelectorAll('.gm-style')) {
      const count = tries.get(el) ?? 0;
      if (count >= MAX_TRIES) continue;
      if (el.getBoundingClientRect().width < MIN_MAP_WIDTH) continue;
      const found = findMapFor(el);
      if (!found) { tries.set(el, count + 1); continue; }
      tries.set(el, MAX_TRIES);
      attach(found as GMap, g);
    }
  };
  check();
  setInterval(check, CHECK_MS);
}
