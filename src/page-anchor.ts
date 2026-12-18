// Where a comment on a web page points, in the file that page was made from.
//
// A reader selects words on the rendered page; the comment has to hang on the
// same words in the HTML source, and be found again on the page later. The page
// and the source break lines and space words differently, so both sides compare
// with every space taken out, and the words around tell copies apart. A picture
// or a button has no words of its own: it is known as "the third <img>", which
// the source can be asked as well. Nothing here touches a page.
import { findQuote, makeQuote, type Quote } from './site-marks-anchor';

export type { Quote };

/** An element a comment sits on, and the spot within it. */
export interface PageSpot {
  /** `words` for a selection, `el` for a spot on an element. */
  kind: 'words' | 'el';
  /** The words selected, or the element's own label: its text, alt text or file name. */
  text: string;
  /** Words that stand on the page but not in the file, since a script drew them. */
  quote?: Quote;
  tag?: string;
  /** Which element of that tag, counted from the top, out of how many. */
  nth?: number; of?: number;
  /** A CSS path, for a page whose count no longer matches. */
  path?: string;
  /** Where on the element, as fractions of its width and height. */
  fx?: number; fy?: number;
  /** A box drawn on a picture: its width and height as fractions of the picture's. */
  fw?: number; fh?: number;
  /** What had to be open to see it: the page's hash, and the ids of open panels. */
  hash?: string; panels?: string[];
  /** The window it was seen in, so a picture can be taken the same way. */
  view?: { w: number; h: number; dark: boolean };
}

/** A source text without its tags and spaces, with where each character starts and ends in the file. */
export interface Squeezed { s: string; o: number[]; e: number[] }

// What never shows as text, whatever stands inside it.
const HIDDEN = new Set(['script', 'style', 'template', 'noscript', 'title', 'textarea']);
/** Spaces of every kind, and the marks a browser draws as nothing. */
const BLANK = /[\s­​-‍⁠﻿]/;

const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '…', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
  copy: '©', reg: '®', trade: '™', times: '×', middot: '·', bull: '•', deg: '°', larr: '←', rarr: '→', uarr: '↑', darr: '↓', check: '✓', shy: '­',
};
/** One character reference, or '' when it is not one. Names outside the short list are asked of the browser once. */
function entity(name: string): string {
  if (name[0] === '#') {
    const n = /^#x/i.test(name) ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
    return n > 0 && n <= 0x10FFFF ? String.fromCodePoint(n) : '';
  }
  if (!(name in ENTITIES)) {
    const got = typeof DOMParser === 'undefined' ? '' : new DOMParser().parseFromString(`&${name};`, 'text/html').body.textContent ?? '';
    ENTITIES[name] = got.startsWith('&' + name) ? '' : got;
  }
  return ENTITIES[name];
}

/** One opening tag as the source has it. */
export interface SourceTag { tag: string; start: number; end: number }
type Piece = { text: [number, number] } | { tag: SourceTag };

/** The source as runs of text and opening tags, in order; comments and what hidden elements hold are left out. */
function* pieces(src: string): Generator<Piece> {
  const tagAt = /<!--[\s\S]*?(?:-->|$)|<!\[CDATA\[[\s\S]*?(?:\]\]>|$)|<[!?][^>]*>|<(\/?)([a-zA-Z][^\s/>]*)(?:[^>"']|"[^"]*"|'[^']*')*>/g;
  let at = 0;
  for (let m = tagAt.exec(src); m; m = tagAt.exec(src)) {
    if (m.index > at) yield { text: [at, m.index] };
    at = tagAt.lastIndex;
    if (!m[2] || m[1]) continue;
    const tag = m[2].toLowerCase();
    yield { tag: { tag, start: m.index, end: at } };
    if (HIDDEN.has(tag)) {
      const close = new RegExp(`</${tag}\\s*>`, 'ig');
      close.lastIndex = at;
      const end = close.exec(src);
      at = end ? close.lastIndex : src.length;
      tagAt.lastIndex = at;
    }
  }
  if (at < src.length) yield { text: [at, src.length] };
}

/** The text of an HTML file as a page would show it, spaces taken out, each character with its place in the file. */
export function squeezeHtml(src: string): Squeezed {
  const s: string[] = [], o: number[] = [], e: number[] = [];
  for (const p of pieces(src)) {
    if (!('text' in p)) continue;
    for (let i = p.text[0]; i < p.text[1]; i++) {
      let ch = src[i], end = i + 1;
      if (ch === '&') {
        const m = /^&(#[xX]?[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/.exec(src.slice(i, i + 34));
        const got = m ? entity(m[1]) : '';
        if (got) { ch = got; end = i + m![0].length; }
      }
      for (const c of ch) for (const unit of c.split('')) if (!BLANK.test(unit)) { s.push(unit); o.push(i); e.push(end); }
      i = end - 1;
    }
  }
  return { s: s.join(''), o, e };
}

/** Text with every space taken out, and the index each kept character had. */
export function squeezeText(text: string): { s: string; o: number[] } {
  let s = ''; const o: number[] = [];
  for (let i = 0; i < text.length; i++) if (!BLANK.test(text[i])) { s += text[i]; o.push(i); }
  return { s, o };
}

/** The span of the file a quote from the page stands on, or null when the file does not hold those words. */
export function spanOfQuote(map: Squeezed, q: Quote): { start: number; end: number } | null {
  const hit = findQuote(map.s, q);
  return hit && { start: map.o[hit.start], end: map.e[hit.end - 1] };
}

/** The quote to look for on the page, for a span of the file; null when the span holds no words. */
export function quoteOfSpan(map: Squeezed, offset: number, length: number): Quote | null {
  let a = map.o.findIndex(v => v >= offset);
  // A span that starts inside a character reference takes that character.
  if (a > 0 && map.e[a - 1] > offset) a--;
  if (a < 0) return null;
  let b = a;
  while (b < map.o.length && map.o[b] < offset + length) b++;
  return b > a ? makeQuote(map.s, a, b) : null;
}

/** Every opening tag in the file that becomes an element on the page. */
export function tagsIn(src: string): SourceTag[] {
  const out: SourceTag[] = [];
  for (const p of pieces(src)) if ('tag' in p) out.push(p.tag);
  return out;
}

const attr = (tag: string, name: string) => {
  const m = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(tag);
  return m ? m[1] ?? m[2] ?? m[3] ?? '' : '';
};

/** The opening tag in the file for an element on the page. The count is trusted
 *  only when page and file have the same number of them; otherwise one whose
 *  name says the same thing, if there is just one. */
export function spanOfElement(src: string, spot: Pick<PageSpot, 'tag' | 'nth' | 'of' | 'path' | 'text'>): { start: number; end: number } | null {
  const same = tagsIn(src).filter(t => t.tag === spot.tag);
  if (spot.nth !== undefined && same.length === spot.of && same[spot.nth]) return span(same[spot.nth]);
  const id = /#([\w-]+)$/.exec(spot.path ?? '')?.[1];
  const named = same.filter(t => {
    const raw = src.slice(t.start, t.end);
    if (id) return attr(raw, 'id') === id;
    return !!spot.text && ['alt', 'aria-label', 'title', 'src', 'placeholder'].some(a => { const v = attr(raw, a); return !!v && (v === spot.text || v.split(/[?#]/)[0].endsWith('/' + spot.text)); });
  });
  return named.length === 1 ? span(named[0]) : null;
}
const span = (t: SourceTag) => ({ start: t.start, end: t.end });

/** Which element a tag's place in the file stands for, to look for it on the page. */
export function elementAt(src: string, offset: number): { tag: string; nth: number; of: number } | null {
  const all = tagsIn(src);
  const hit = all.find(t => t.start === offset) ?? all.find(t => t.start <= offset && offset < t.end);
  if (!hit) return null;
  const same = all.filter(t => t.tag === hit.tag);
  return { tag: hit.tag, nth: same.indexOf(hit), of: same.length };
}

/** A stretch of HTML as someone would read it, on one line. */
export function readable(src: string): string {
  let out = '';
  for (const p of pieces(src)) out += 'text' in p ? src.slice(p.text[0], p.text[1]).replace(/&(#[xX]?[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g, (all, name: string) => entity(name) || all) : /^(br|p|div|li|tr|td|th|h[1-6]|section|article|dt|dd)$/.test(p.tag.tag) ? ' ' : '';
  return out.replace(/\s+/g, ' ').trim();
}
