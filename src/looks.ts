// Trial looks: four whole designs for bfb, each cut into six parts, so colours
// can come from one and layout from another. Nothing here runs until a part is
// chosen in Settings, Look; with none chosen the page is drawn as it always was.
// Where they came from and what each gives up: docs/plan/looks.md.
import { jsonPref } from './storage';
import cockpitColour from './looks/cockpit/colour.css';
import cockpitType from './looks/cockpit/type.css';
import cockpitShape from './looks/cockpit/shape.css';
import cockpitRows from './looks/cockpit/rows.css';
import cockpitLayout from './looks/cockpit/layout.css';
import cockpitMotion from './looks/cockpit/motion.css';
import { layout as cockpitMoves } from './looks/cockpit/layout';
import readingColour from './looks/reading-room/colour.css';
import readingType from './looks/reading-room/type.css';
import readingShape from './looks/reading-room/shape.css';
import readingRows from './looks/reading-room/rows.css';
import readingLayout from './looks/reading-room/layout.css';
import readingMotion from './looks/reading-room/motion.css';
import { layout as readingMoves } from './looks/reading-room/layout';
import chartColour from './looks/chart-table/colour.css';
import chartType from './looks/chart-table/type.css';
import chartShape from './looks/chart-table/shape.css';
import chartRows from './looks/chart-table/rows.css';
import chartLayout from './looks/chart-table/layout.css';
import chartMotion from './looks/chart-table/motion.css';
import { layout as chartMoves } from './looks/chart-table/layout';
import studioColour from './looks/studio/colour.css';
import studioType from './looks/studio/type.css';
import studioShape from './looks/studio/shape.css';
import studioRows from './looks/studio/rows.css';
import studioLayout from './looks/studio/layout.css';
import studioMotion from './looks/studio/motion.css';
import { layout as studioMoves } from './looks/studio/layout';

export const LOOK_PARTS = ['colour', 'type', 'shape', 'rows', 'layout', 'motion'] as const;
export type LookPart = typeof LOOK_PARTS[number];
export const LOOKS: { id: string; name: string; css: Record<LookPart, string>; moves(): void }[] = [
  { id: 'cockpit', name: 'Cockpit', css: { colour: cockpitColour, type: cockpitType, shape: cockpitShape, rows: cockpitRows, layout: cockpitLayout, motion: cockpitMotion }, moves: cockpitMoves },
  { id: 'reading-room', name: 'Reading room', css: { colour: readingColour, type: readingType, shape: readingShape, rows: readingRows, layout: readingLayout, motion: readingMotion }, moves: readingMoves },
  { id: 'chart-table', name: 'Chart table', css: { colour: chartColour, type: chartType, shape: chartShape, rows: chartRows, layout: chartLayout, motion: chartMotion }, moves: chartMoves },
  { id: 'studio', name: 'Studio', css: { colour: studioColour, type: studioType, shape: studioShape, rows: studioRows, layout: studioLayout, motion: studioMotion }, moves: studioMoves },
];

/** The look each part is taken from; a part left out keeps today's. */
export type LookMix = Partial<Record<LookPart, string>>;
export const lookPref = jsonPref<LookMix>('bfb-look-v1', {}, v => !!v && typeof v === 'object' && !Array.isArray(v));
const lookOf = (part: LookPart, mix: LookMix) => LOOKS.find(l => l.id === mix[part]);

/** The mix with one part, or all of them, taken from a look; an empty id is today's. */
export function withLook(mix: LookMix, part: LookPart | 'all', id: string): LookMix {
  const next = { ...mix };
  for (const p of part === 'all' ? LOOK_PARTS : [part]) if (id) next[p] = id; else delete next[p];
  return next;
}
/** The one look every part comes from: its id, '' for today's, or null for a mix. */
export function wholeLook(mix: LookMix): string | null {
  const ids = new Set(LOOK_PARTS.map(p => lookOf(p, mix)?.id ?? ''));
  return ids.size === 1 ? [...ids][0] : null;
}

/** Lay the chosen parts over the page's own styles. A layout also moves elements, once, so a page keeps the one it loaded with until it loads again. */
export function applyLooks(fe: HTMLElement): void {
  const mix = lookPref.get();
  if (fe.dataset.lookLayout === undefined) {
    const first = lookOf('layout', mix);
    fe.dataset.lookLayout = first?.id ?? '';
    first?.moves();
  }
  const worn: LookMix = { ...mix, layout: fe.dataset.lookLayout };
  const css = LOOK_PARTS.map(p => lookOf(p, worn)?.css[p] ?? '').join('\n');
  let style = document.getElementById('fe-looks');
  if (!style && css.trim()) { style = document.createElement('style'); style.id = 'fe-looks'; document.head.append(style); }
  if (style && style.textContent !== css) style.textContent = css;
  // A look brings its own colours, so a palette chosen under today's look steps aside while one is on.
  if (lookOf('colour', mix)) fe.dataset.palette = 'slate';
}
/** Whether the page still wears a layout the mix no longer asks for, or lacks the one it does. */
export const needsFreshPage = (fe: HTMLElement) => (fe.dataset.lookLayout ?? '') !== (lookOf('layout', lookPref.get())?.id ?? '');
