// The page's Google map, as far as the metro and areas switches use it.
import type { MapLike } from './site-metro-model';

// The small part of Google's Maps API this plugin calls.
export interface GLatLng { lat(): number; lng(): number }
export interface GMouse { latLng?: GLatLng; domEvent?: MouseEvent }
export interface GPoint { x: number; y: number }
export interface GProjection {
  fromLatLngToDivPixel(p: GLatLng): GPoint | null;
  fromLatLngToContainerPixel(p: GLatLng): GPoint | null;
}
export interface GOverlay {
  setMap(map: GMap | null): void;
  getPanes(): { overlayMouseTarget: HTMLElement } | null;
  getProjection(): GProjection | undefined;
}
export interface GOverlayClass {
  new (): GOverlay;
  preventMapHitsAndGesturesFrom(el: HTMLElement): void;
}
export interface GBounds { toJSON(): { south: number; west: number; north: number; east: number } }
export interface GMap extends MapLike {
  getBounds(): GBounds | undefined;
  getCenter(): GLatLng | undefined;
  addListener(event: string, fn: (e: GMouse) => void): unknown;
  setOptions(opts: { draggableCursor?: string | null }): void;
  controls: { push(el: HTMLElement): void }[];
}
export interface GPolyline { setMap(map: GMap | null): void }
export interface GMaps {
  Circle?: new (opts: { center: { lat: number; lng: number }; radius: number; fillColor: string; fillOpacity: number; strokeColor: string; strokeOpacity: number; strokeWeight: number; zIndex: number; clickable: boolean }) => GPolyline;
  TransitLayer: new () => { setMap(map: GMap | null): void };
  OverlayView: GOverlayClass;
  LatLng: new (lat: number, lng: number) => GLatLng;
  Polyline: new (opts: { path: { lat: number; lng: number }[]; strokeColor: string; strokeWeight: number; strokeOpacity: number; zIndex: number; clickable: boolean }) => GPolyline;
  ControlPosition: { TOP_LEFT: number };
}

export const gmaps = (): GMaps | undefined => (window as unknown as { google?: { maps?: GMaps } }).google?.maps;

export function readFlag(key: string): boolean {
  try { return localStorage.getItem(key) === '1'; } catch { return false; }
}

export function saveFlag(key: string, on: boolean): void {
  try { localStorage.setItem(key, on ? '1' : '0'); } catch { /* storage blocked: the switch still works for this page */ }
}

/** An element of this plugin's own on the page, with its styles kept apart from the site's. */
export function shadowHost(mark: string, sheet: CSSStyleSheet): { host: HTMLElement; root: ShadowRoot } {
  const host = document.createElement('div');
  host.setAttribute(mark, '');
  const root = host.attachShadow({ mode: 'open' });
  root.adoptedStyleSheets = [sheet];
  return { host, root };
}
