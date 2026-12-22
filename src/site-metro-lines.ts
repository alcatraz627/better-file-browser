// Metro and rail lines with their stations: a dot for each station in view, the
// line under the pointer drawn thick, and the data, fetched a square at a time.
import { chooserCard, lineCard, lineTip, stationCard, stationTip, type CardContext } from './site-metro-cards';
import type { GLatLng, GMap, GMaps, GMouse, GPolyline, GProjection } from './site-metro-map';
import type { Popup } from './site-metro-pop';
import {
  groupLines, linesAtStation, mergeArea, mergeStations, STAGES, stationsOnLine, tilesFor, TrackIndex,
  type Line, type Stage, type Station, type Tile, type TransitArea,
} from './site-transit-data';

// Below this a view covers too many squares to fetch, and dots would overlap.
const MIN_DATA_ZOOM = 11;
const MAX_SQUARES_PER_VIEW = 6;
const HOVER_REACH_PX = 8;

let askCount = 0;

/** Asks the bridge for one stage of one square and waits for its answer. */
function requestArea(tile: Tile, stage: Stage): Promise<TransitArea> {
  const id = ++askCount;
  return new Promise((resolve, reject) => {
    const onAnswer = (e: MessageEvent) => {
      if (e.source !== window || e.data?.bfbTransit !== 'answer' || e.data.id !== id) return;
      window.removeEventListener('message', onAnswer);
      if (e.data.error) reject(new Error(e.data.error));
      else resolve(JSON.parse(e.data.text));
    };
    window.addEventListener('message', onAnswer);
    window.postMessage({ bfbTransit: 'ask', id, tile: { ...tile }, stage }, location.origin);
  });
}

function metresPerPixel(lat: number, zoom: number): number {
  return (156543.03 * Math.cos((lat * Math.PI) / 180)) / 2 ** zoom;
}

function dotSize(zoom: number): number {
  if (zoom < 13) return 9;
  if (zoom < 15) return 12;
  return 15;
}

export interface LinesHost {
  pop: Popup; dotLayer: HTMLElement;
  projection(): GProjection | undefined;
  /** Say how the data is coming along, or nothing; `canRetry` offers to try again. */
  status(text: string, canRetry?: boolean): void;
}

export function metroLines(map: GMap, g: GMaps, o: LinesHost) {
  const { pop, dotLayer, status: setStatus } = o;
  let on = false;
  let area: TransitArea = { routes: [], stations: [] };
  let lines: Line[] = [];
  let stations: Station[] = [];
  let index = new TrackIndex([]);
  const linesByStation = new Map<number, Line[]>();
  const dotEls = new Map<number, HTMLElement>();

  const center = () => {
    const c = map.getCenter();
    return c ? { lat: c.lat(), lng: c.lng() } : { lat: 0, lng: 0 };
  };

  // Highlight: the line under the pointer or on the open card, in its own colour.
  const lineShapes = new Map<string, GPolyline[]>();
  let hoverLine: Line | null = null;
  let openedLine: Line | null = null;
  const shapesFor = (line: Line) => {
    let shapes = lineShapes.get(line.key);
    if (!shapes) {
      shapes = line.paths.map(path => new g.Polyline({
        path: path.map(([lat, lng]) => ({ lat, lng })),
        strokeColor: line.colour, strokeWeight: 6, strokeOpacity: 0.95, zIndex: 50, clickable: false,
      }));
      lineShapes.set(line.key, shapes);
    }
    return shapes;
  };
  const shown = new Set<Line>();
  const refreshHighlight = () => {
    const want = new Set([hoverLine, openedLine].filter((l): l is Line => !!l));
    for (const line of [...shown]) {
      if (!want.has(line)) { shapesFor(line).forEach(s => s.setMap(null)); shown.delete(line); }
    }
    for (const line of want) {
      if (!shown.has(line)) { shapesFor(line).forEach(s => s.setMap(map)); shown.add(line); }
    }
  };

  let activeDot: HTMLElement | null = null;
  const stopsOnLine = new Map<string, Station[]>();
  const ctx: CardContext = {
    linesAt: s => linesByStation.get(s.id) ?? [],
    stopsOf: line => {
      let stops = stopsOnLine.get(line.key);
      if (!stops) { stops = stationsOnLine(line, stations); stopsOnLine.set(line.key, stops); }
      return stops;
    },
    openStation: s => {
      markDot(s);
      pop.push({ build: () => stationCard(s, ctx), at: { lat: s.lat, lng: s.lng } });
    },
    openLine: line => {
      pop.push({ build: () => lineCard(line, ctx), at: pop.at() ?? center(), line });
    },
  };

  const markDot = (s: Station | null) => {
    activeDot?.classList.remove('on');
    activeDot = s ? dotEls.get(s.id) ?? null : null;
    activeDot?.classList.add('on');
  };

  const drawDots = (proj: GProjection | undefined) => {
    if (!proj) return;
    const zoom = map.getZoom() ?? 0;
    const b = map.getBounds()?.toJSON();
    const showing = on && zoom >= MIN_DATA_ZOOM && b;
    const seen = new Set<number>();
    if (showing) {
      dotLayer.style.setProperty('--size', `${dotSize(zoom)}px`);
      for (const s of stations) {
        if (s.lat < b.south || s.lat > b.north || s.lng < b.west || s.lng > b.east) continue;
        const p = proj.fromLatLngToDivPixel(new g.LatLng(s.lat, s.lng));
        if (!p) continue;
        seen.add(s.id);
        const dot = dotEls.get(s.id) ?? makeDot(s);
        dot.style.left = `${p.x}px`;
        dot.style.top = `${p.y}px`;
      }
    }
    for (const [id, dot] of dotEls) {
      if (!seen.has(id)) { dot.remove(); dotEls.delete(id); }
    }
  };

  // A one-line station wears its line's colour; an interchange gets a heavier dark ring.
  const styleDot = (dot: HTMLElement, s: Station) => {
    const served = linesByStation.get(s.id) ?? [];
    dot.classList.toggle('hub', served.length > 1);
    dot.style.setProperty('--ring', served.length === 1 ? served[0].colour : '#202124');
  };

  const makeDot = (s: Station) => {
    const dot = document.createElement('div');
    dot.className = 'dot';
    styleDot(dot, s);
    dot.dataset.station = String(s.id);
    dot.tabIndex = 0;
    dot.setAttribute('role', 'button');
    dot.setAttribute('aria-label', `${s.name} station`);
    dot.addEventListener('pointerenter', e => {
      if (pop.at()?.lat !== s.lat) {
        const at = pop.pointerIn(e);
        pop.tip(stationTip(s, linesByStation.get(s.id) ?? []), at.x, at.y);
      }
    });
    dot.addEventListener('pointerleave', pop.hideTip);
    const open = (e: Event) => {
      e.stopPropagation();
      markDot(s);
      pop.open({ build: () => stationCard(s, ctx), at: { lat: s.lat, lng: s.lng } });
    };
    dot.addEventListener('click', open);
    dot.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(e); } });
    dotLayer.append(dot);
    dotEls.set(s.id, dot);
    return dot;
  };

  const redraw = () => drawDots(o.projection());

  // Whatever is known so far becomes lines, stations and the hover index.
  const rebuild = () => {
    shown.forEach(line => shapesFor(line).forEach(s => s.setMap(null)));
    shown.clear();
    lineShapes.clear();
    hoverLine = null;
    lines = groupLines(area.routes);
    stations = mergeStations(area.stations);
    index = new TrackIndex(lines);
    linesByStation.clear();
    stopsOnLine.clear();
    for (const s of stations) linesByStation.set(s.id, linesAtStation(s, lines));
    // Dots are updated, not replaced: a click in progress must still land.
    const known = new Map(stations.map(s => [s.id, s]));
    for (const [id, dot] of dotEls) {
      const s = known.get(id);
      if (s) styleDot(dot, s);
      else { dot.remove(); dotEls.delete(id); }
    }
    redraw();
    refreshHighlight();
    pop.refresh();
  };

  // Fetching: one request at a time. Every square's stations come first, because
  // they answer in seconds, then metro lines, then trains.
  const loaded = new Set<string>();
  const failed = new Set<string>();
  let loading = false;

  const showDataState = () => {
    if (!on) { setStatus(''); return; }
    if (loading) return;
    if ((map.getZoom() ?? 0) < MIN_DATA_ZOOM) setStatus('Zoom in for stations');
    else if (failed.size) setStatus(stations.length ? "Couldn't load all lines" : "Couldn't load stations", true);
    else setStatus('');
  };

  const nextRequest = (tiles: Tile[]) => {
    for (const stage of STAGES) {
      for (const tile of tiles) {
        const id = `${tile.key}|${stage}`;
        if (!loaded.has(id) && !failed.has(id)) return { tile, stage, id };
      }
    }
    return null;
  };

  const loadView = async () => {
    if (loading || !on || (map.getZoom() ?? 0) < MIN_DATA_ZOOM) { showDataState(); return; }
    const b = map.getBounds()?.toJSON();
    if (!b) return;
    const next = nextRequest(tilesFor(b).slice(0, MAX_SQUARES_PER_VIEW));
    if (!next) { showDataState(); return; }
    loading = true;
    setStatus(next.stage === 'stations' ? 'Loading stations…' : 'Loading lines…');
    try {
      area = mergeArea(area, await requestArea(next.tile, next.stage));
      loaded.add(next.id);
      rebuild();
    } catch (err) {
      failed.add(next.id);
      console.warn('[bfb] metro data', err);
    } finally {
      loading = false;
      void loadView();
    }
  };

  // Hovering and clicking on track.
  const linesUnder = (at: GLatLng) => {
    const reach = HOVER_REACH_PX * metresPerPixel(at.lat(), map.getZoom() ?? 13);
    return index.near(at.lat(), at.lng(), reach);
  };

  let moveQueued: GMouse | null = null;
  let frame = 0;
  const handleMove = () => {
    frame = 0;
    const e = moveQueued;
    moveQueued = null;
    if (!on || !e?.latLng) return;
    const near = linesUnder(e.latLng);
    const next = near[0] ?? null;
    if (next !== hoverLine) { hoverLine = next; refreshHighlight(); }
    map.setOptions({ draggableCursor: next ? 'pointer' : null });
    if (next && e.domEvent) {
      const at = pop.pointerIn(e.domEvent);
      pop.tip(lineTip(near), at.x, at.y);
    } else {
      pop.hideTip();
    }
  };

  map.addListener('mousemove', e => {
    moveQueued = e;
    if (!frame) frame = requestAnimationFrame(handleMove);
  });

  map.addListener('click', e => {
    if (!on) pop.close();
    if (!on || !e.latLng) return;
    const near = linesUnder(e.latLng);
    pop.close();
    if (!near.length) return;
    const at = { lat: e.latLng.lat(), lng: e.latLng.lng() };
    if (near.length === 1) pop.open({ build: () => lineCard(near[0], ctx), at, line: near[0] });
    else pop.open({ build: () => chooserCard(near, ctx), at });
  });

  map.addListener('idle', () => { if (on) void loadView(); });

  return {
    /** What the cards ask about lines and stations, and how they open each other. */
    cards: ctx,
    stations: () => stations,
    draw: drawDots,
    /** The card open now is about this line. */
    showing(line: Line | null): void { openedLine = line; refreshHighlight(); },
    unmark: () => markDot(null),
    retry(): void { failed.clear(); void loadView(); },
    apply(next: boolean): void {
      on = next;
      if (on) { void loadView(); return; }
      pop.close();
      hoverLine = null;
      refreshHighlight();
      pop.hideTip();
      map.setOptions({ draggableCursor: null });
      dotEls.forEach(dot => dot.remove());
      dotEls.clear();
      setStatus('');
    },
  };
}
