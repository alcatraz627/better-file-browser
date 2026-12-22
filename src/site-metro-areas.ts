// What each part of the region is like: a soft patch of colour on the map and a
// label to hover or click. The patches let every click through, so the site's
// own pins keep working.
import { AREAS, KIND_COLOUR, KIND_ORDER, KIND_WORD, type Area, type AreaKind } from './site-areas-data';
import { filterAreas, labelsThatFit } from './site-areas-model';
import { areaCard, areaTip, type CardContext } from './site-metro-cards';
import { readFlag, saveFlag, type GMap, type GMaps, type GPoint, type GPolyline, type GProjection } from './site-metro-map';
import type { Popup } from './site-metro-pop';
import type { Station } from './site-transit-data';

const AREA_KINDS_KEY = 'bfbAreaKinds';
const AREA_EVENTS_KEY = 'bfbAreaEvents';
// Below this the whole region is one smudge, so no areas show.
const MIN_AREA_ZOOM = 8;
// Further out an area is one coloured dot, for the rough shape of the city. From here it has a name and its patch.
const LABEL_ZOOM = 13;
// From here a label has room to say what the area is like as well as its name.
const TAG_ZOOM = 14;
const CHAR_PX = 6.6;
const PILL_H = 26;
// A label's coloured dots say what the area is, at a glance, without any words.
const MAX_KIND_DOTS = 3;

function readKinds(): Set<AreaKind> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(AREA_KINDS_KEY) ?? '[]');
    return new Set(Array.isArray(saved) ? saved.filter((k): k is AreaKind => KIND_ORDER.includes(k)) : []);
  } catch { return new Set(); }
}

function metresBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const dLat = (a.lat - b.lat) * 111_320;
  const dLng = (a.lng - b.lng) * 111_320 * Math.cos((a.lat * Math.PI) / 180);
  return Math.hypot(dLat, dLng);
}

export interface AreasHost {
  pop: Popup; cards: CardContext;
  /** Where the labels go, and the row of filters. */
  pillLayer: HTMLElement; chips: HTMLElement;
  projection(): GProjection | undefined;
  stations(): Station[];
  /** An area's card is about to open, so no station is picked. */
  opening(): void;
}

export function metroAreas(map: GMap, g: GMaps, o: AreasHost) {
  const { pop, pillLayer, chips } = o;
  let areasOn = false;
  const areaKinds = readKinds();
  let eventsOnly = readFlag(AREA_EVENTS_KEY);
  const pills = new Map<string, HTMLElement>();
  const patches = new Map<string, GPolyline>();
  let activePill: HTMLElement | null = null;

  const markPill = (p: HTMLElement | null) => {
    activePill?.classList.remove('on');
    activePill = p;
    activePill?.classList.add('on');
  };

  const openArea = (area: Area) => {
    const here = o.stations().filter(s => metresBetween(s, area) <= area.radiusM);
    o.opening();
    pop.open({ build: () => areaCard(area, here, o.cards), at: { lat: area.lat, lng: area.lng } });
    markPill(pills.get(area.id) ?? null);
  };

  const pillFor = (area: Area) => {
    let pill = pills.get(area.id);
    if (pill) return pill;
    pill = document.createElement('button');
    pill.className = 'pill';
    pill.dataset.area = area.id;
    pill.style.setProperty('--c', KIND_COLOUR[area.kinds[0]]);
    pill.setAttribute('aria-label', `${area.name}: ${area.tag}`);
    const dotsEl = document.createElement('span');
    dotsEl.className = 'pill-kinds';
    for (const k of area.kinds.slice(0, MAX_KIND_DOTS)) {
      const d = document.createElement('i');
      d.style.background = KIND_COLOUR[k];
      dotsEl.append(d);
    }
    const name = document.createElement('span');
    name.textContent = area.name;
    const tag = document.createElement('span');
    tag.className = 'pill-tag';
    tag.textContent = area.tag;
    pill.append(dotsEl, name, tag);
    if (area.events.length) {
      const n = document.createElement('span');
      n.className = 'pill-n';
      n.textContent = String(area.events.length);
      n.title = `${area.events.length} on during the trip`;
      pill.append(n);
    }
    pill.addEventListener('pointerenter', e => {
      if (pop.at()?.lat !== area.lat) {
        const at = pop.pointerIn(e);
        pop.tip(areaTip(area), at.x, at.y);
      }
    });
    pill.addEventListener('pointerleave', pop.hideTip);
    pill.addEventListener('click', e => { e.stopPropagation(); openArea(area); });
    pillLayer.append(pill);
    pills.set(area.id, pill);
    return pill;
  };

  const drawAreas = (proj: GProjection | undefined) => {
    if (!proj) return;
    const zoom = map.getZoom() ?? 0;
    const b = map.getBounds()?.toJSON();
    const wanted = areasOn && zoom >= MIN_AREA_ZOOM && b ? filterAreas(AREAS, areaKinds, eventsOnly) : [];
    const rough = zoom < LABEL_ZOOM;
    const keep = new Set(rough ? [] : wanted.map(a => a.id));
    for (const [id, patch] of patches) {
      if (!keep.has(id)) { patch.setMap(null); patches.delete(id); }
    }
    for (const area of wanted) {
      // A map loaded without Google's shapes still gets the labels, which carry the meaning.
      if (rough || patches.has(area.id) || !g.Circle) continue;
      const colour = KIND_COLOUR[area.kinds[0]];
      const patch = new g.Circle({
        center: { lat: area.lat, lng: area.lng }, radius: area.radiusM, fillColor: colour, fillOpacity: 0.24,
        strokeColor: colour, strokeOpacity: 0.6, strokeWeight: 1, zIndex: 5, clickable: false,
      });
      patch.setMap(map);
      patches.set(area.id, patch);
    }
    const withTag = zoom >= TAG_ZOOM;
    const boxes = [];
    const spots = new Map<string, GPoint>();
    for (const area of wanted) {
      if (!b || area.lat < b.south || area.lat > b.north || area.lng < b.west || area.lng > b.east) continue;
      const p = proj.fromLatLngToDivPixel(new g.LatLng(area.lat, area.lng));
      if (!p) continue;
      spots.set(area.id, p);
      const w = area.name.length * CHAR_PX + 34 + area.kinds.slice(0, MAX_KIND_DOTS).length * 10;
      boxes.push({ id: area.id, x: p.x, y: p.y, w, fullW: withTag ? w + (area.tag.length + 2) * CHAR_PX : w, h: PILL_H });
    }
    // Dots take almost no room and may touch, since a cluster of them is the picture wanted.
    const fit = rough ? null : labelsThatFit(boxes);
    for (const [id, pill] of pills) {
      if (!spots.has(id) || (fit && !fit.has(id))) pill.hidden = true;
    }
    for (const area of wanted) {
      const p = spots.get(area.id);
      if (!p || (fit && !fit.has(area.id))) continue;
      const pill = pillFor(area);
      pill.hidden = false;
      pill.classList.toggle('rough', rough);
      pill.style.setProperty('--c', KIND_COLOUR[area.kinds.find(k => areaKinds.has(k)) ?? area.kinds[0]]);
      pill.style.left = `${p.x}px`;
      pill.style.top = `${p.y}px`;
      pill.querySelector<HTMLElement>('.pill-tag')!.hidden = !(withTag && fit?.get(area.id));
    }
  };

  const chipFor = (label: string, colour: string, pressed: boolean, onPress: (next: boolean) => void) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = label;
    chip.style.setProperty('--c', colour);
    chip.setAttribute('aria-pressed', String(pressed));
    chip.addEventListener('click', () => {
      const next = chip.getAttribute('aria-pressed') !== 'true';
      chip.setAttribute('aria-pressed', String(next));
      onPress(next);
      if (activePill) pop.close();
      drawAreas(o.projection());
    });
    return chip;
  };
  for (const kind of KIND_ORDER) {
    chips.append(chipFor(KIND_WORD[kind], KIND_COLOUR[kind], areaKinds.has(kind), next => {
      if (next) areaKinds.add(kind); else areaKinds.delete(kind);
      try { localStorage.setItem(AREA_KINDS_KEY, JSON.stringify([...areaKinds])); } catch { /* storage blocked: the filter still works for this page */ }
    }));
  }
  chips.append(chipFor('Events', '#202124', eventsOnly, next => {
    eventsOnly = next;
    saveFlag(AREA_EVENTS_KEY, next);
  }));

  const applyAreas = (next: boolean) => {
    areasOn = next;
    chips.hidden = !next;
    if (!next) {
      if (activePill) pop.close();
      patches.forEach(p => p.setMap(null));
      patches.clear();
      pills.forEach(p => p.remove());
      pills.clear();
    } else {
      drawAreas(o.projection());
    }
  };
  return { on: () => areasOn, apply: applyAreas, draw: drawAreas, unmark: () => markPill(null) };
}
