// Text with the letters a search matched marked in it. Every list that shows why
// a name or a line was found draws it here.
import { esc } from './utils';

export type Spot = [from: number, to: number];

/** The text as HTML with each spot marked. Spots come in order; one that overlaps the last is left out. */
export function marked(text: string, at: Spot[]): string {
  let out = '', i = 0;
  for (const [a, b] of at) { if (a < i) continue; out += esc(text.slice(i, a)) + `<mark>${esc(text.slice(a, b))}</mark>`; i = b; }
  return out + esc(text.slice(i));
}

/** Where each word first appears in the text, ignoring case, in order. Words that are not there are left out. */
export function spotsOf(text: string, words: string[]): Spot[] {
  const low = text.toLowerCase();
  // A few letters change length in lower case, which would put the marks beside the match.
  if (low.length !== text.length) return [];
  return words.map(w => w.toLowerCase()).filter(w => w && low.includes(w))
    .map((w): Spot => [low.indexOf(w), low.indexOf(w) + w.length]).sort((a, b) => a[0] - b[0]);
}

/** A line cut to start near its first match, which a narrow list would otherwise leave out of sight. */
export function nearHit(text: string, at: Spot[], room: number): [string, Spot[]] {
  const first = at[0]?.[0] ?? 0;
  if (first <= room) return [text, at];
  // At a word's start, unless the word before is so long that the match would still be far in.
  const word = text.lastIndexOf(' ', first - 12) + 1, cut = first - word < room ? word : first - 12;
  return ['…' + text.slice(cut), at.map(([a, b]) => [a - cut + 1, b - cut + 1])];
}
