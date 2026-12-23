// The comments panel's side of a web page it cannot reach into: the page runs
// as its own document, so the panel sends it what to draw and hears back what
// was selected or pressed. Turning a comment into words to look for, and a
// selection into a place in the file, both happen here, where the file's text is.
import type { DocThread } from './notes';
import { elementAt, quoteOfSpan, spanOfElement, spanOfQuote, squeezeHtml, type PageSpot, type Squeezed } from './page-anchor';
import { PAGE_MSG, wrap, type FromPage, type PageMark, type ToPage } from './page-wire';

/** The longest stretch of the file one comment can hold on to (native/comments.py). */
const SPAN_MAX = 1000;

/** A comment as the page should look for it, or null when it has no place there. */
export function markOf(text: string, map: Squeezed, t: Pick<DocThread, 'id' | 'anchor' | 'place'>, look: PageMark['look']): PageMark | null {
  const { spot } = t.anchor, at = t.place.offset;
  const base = { id: t.id, look, ...(spot?.hash ? { hash: spot.hash } : {}) };
  if (at !== null) {
    const quote = spot?.kind === 'el' ? null : quoteOfSpan(map, at, t.place.length);
    if (quote) return { ...base, quote };
    const tag = elementAt(text, at);
    return tag && { ...base, el: { ...tag, path: spot?.path, fx: spot?.fx ?? 0, fy: spot?.fy ?? 0 } };
  }
  // Words taken out of the file have no place; words a script draws were never in it.
  if (t.anchor.exact || !spot) return null;
  if (spot.quote) return { ...base, quote: spot.quote };
  return spot.kind === 'el' ? { ...base, el: spot } : null;
}

/** Where in the file a spot from the page stands; null when a script drew it. */
export function spanOfSpot(text: string, map: Squeezed, spot: PageSpot): { start: number; end: number } | null {
  if (spot.kind === 'el') { const s = spanOfElement(text, spot); return s && s.end - s.start <= SPAN_MAX ? s : null; }
  const span = spot.quote && spanOfQuote(map, spot.quote);
  if (!span) return null;
  // A long selection holds on by its beginning, at a whole character.
  if (span.end - span.start > SPAN_MAX) span.end = [...map.e].reverse().find(v => v <= span.start + SPAN_MAX) ?? span.start + SPAN_MAX;
  return span;
}

/** A place to comment on: the spot, and its span of the file when it has one. */
export interface PagePlace { spot: PageSpot; span: { start: number; end: number } | null }

export interface PageLink {
  draw(threads: { t: DocThread; look: PageMark['look'] }[], draft: PageMark | null): void;
  reveal(id: string): void;
  /** Comment on what is selected, or ask for a place on the page. */
  take(): void;
  stop(): void;
  /** Whether a thread's spot is on the page but hidden, or not on it at all. */
  state(id: string): 'shown' | 'hidden' | 'gone' | 'unknown';
  markFor(p: PagePlace): PageMark;
  /** The page is about to load again; put the reader back where they were. */
  keepPlace(): void;
  close(): void;
}

export function linkPage(o: {
  target: () => Window | null | undefined;
  text: () => string;
  comment: (p: PagePlace) => void;
  open: (id: string) => void;
  picking: (on: boolean) => void;
  seen: () => void;
}): PageLink {
  let map: Squeezed | null = null, of = '';
  const squeezed = () => { if (!map || of !== o.text()) { of = o.text(); map = squeezeHtml(of); } return map; };
  let marks: PageMark[] = [], known = false;
  let found = new Set<string>(), hidden = new Set<string>();
  let at: { x: number; y: number } | null = null, back: { x: number; y: number } | null = null;
  const say = (m: ToPage) => o.target()?.postMessage(wrap(m), '*');
  const ends = new AbortController();
  addEventListener('message', e => {
    const m = e.data as (FromPage & { type?: string }) | null;
    if (m?.type !== PAGE_MSG || !e.source || e.source !== o.target()) return;
    if (m.k === 'ready') { known = false; o.picking(false); say({ k: 'hello' }); say({ k: 'draw', marks }); if (back) { say({ k: 'scroll', x: back.x, y: back.y }); back = null; } }
    else if (m.k === 'comment' && m.spot) o.comment({ spot: m.spot, span: spanOfSpot(o.text(), squeezed(), m.spot) });
    else if (m.k === 'open') o.open(String(m.id));
    else if (m.k === 'picking') o.picking(!!m.on);
    else if (m.k === 'scrolled') at = { x: Number(m.x) || 0, y: Number(m.y) || 0 };
    else if (m.k === 'seen' && Array.isArray(m.found) && Array.isArray(m.hidden)) { found = new Set(m.found); hidden = new Set(m.hidden); known = true; o.seen(); }
  }, { signal: ends.signal });
  say({ k: 'hello' });
  return {
    draw: (threads, draft) => {
      marks = threads.map(({ t, look }) => markOf(o.text(), squeezed(), t, look)).filter((m): m is PageMark => !!m);
      if (draft) marks.push(draft);
      say({ k: 'draw', marks });
    },
    reveal: id => say({ k: 'reveal', id }),
    take: () => say({ k: 'take' }),
    stop: () => say({ k: 'stop' }),
    state: id => !known ? 'unknown' : hidden.has(id) ? 'hidden' : found.has(id) ? 'shown' : 'gone',
    markFor: ({ spot }) => ({ id: 'draft', look: 'on', ...(spot.kind === 'words' && spot.quote ? { quote: spot.quote } : { el: spot }) }),
    keepPlace: () => { back = at; },
    close: () => { say({ k: 'bye' }); ends.abort(); },
  };
}
