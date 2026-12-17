// How the items of a doc view stand, drawn three ways that share one tone per
// state: a pill naming one item's state, a meter of how a group of items
// stands, and a bar of filter chips that narrows the view to one state.
// Tones come from `[data-state]` in the stylesheet, so a view picks state
// names and gets their colours.
import { esc } from './utils';

export interface Tally { state: string; n: number; label: string }

/** A small pill naming one item's state, dot first. */
export const pillHtml = (state: string, label: string): string =>
  `<span class="chip fe-dv-pill" data-size="sm" data-fill data-state="${esc(state)}"><i></i><span>${esc(label)}</span></span>`;

// States docs write as words, at the start of a cell. The first that fits wins, so "Not built" is never read as built.
// Built and staging are steps on the way, so they are named without a state of their own.
const AFTER = String.raw`(?=\s*$|\s*[.,:;·(]|\s+(?:since|on|in|with|until|for|and|as|off|by|at|to|through)\b)`;
const LEADS: [RegExp, 'needs' | 'waiting' | 'ready' | 'parked' | 'done' | null][] = (([
  ['not (?:built|started|done|yet)|none yet|built|on staging|staging|open', null],
  ['needs you|blocked on you|waiting on you|on you', 'needs'],
  ['waiting|running|started|in progress|in review|under way|blocked', 'waiting'],
  ['ready', 'ready'],
  ['parked|paused|deferred', 'parked'],
  ['done|complete|completed|shipped|merged|closed|live|on production|ruled|approved', 'done'],
]) as [string, never][]).map(([words, s]) => [new RegExp(`^(?:${words})${AFTER}`, 'i'), s]);
/** A state written out at the start of a cell ("Ready. Docs open on…"): the word, its state if it is one, and the rest. */
export function leadState(text: string): { word: string; state: (typeof LEADS)[number][1]; rest: string } | null {
  for (const [re, state] of LEADS) {
    const m = re.exec(text);
    if (m) return { word: m[0], state, rest: text.slice(m[0].length).replace(/^[\s.,:;·]+/, '') };
  }
  return null;
}

/** Colour the state a cell of a State, Status or Left column opens with. The words stay as written. */
export function toneStates(root: ParentNode): void {
  for (const table of root.querySelectorAll<HTMLElement>('table:not([data-toned])')) {
    table.dataset.toned = '';
    const cols = [...table.querySelectorAll('thead th')].flatMap((th, i) => /^\s*(state|status|left)\s*$/i.test(th.textContent ?? '') ? [i] : []);
    if (cols.length) for (const tr of table.querySelectorAll<HTMLTableRowElement>('tbody tr')) for (const i of cols) {
      const td = tr.cells[i], at = td?.firstChild;
      if (!(at instanceof Text)) continue;
      const lead = leadState(at.data.trimStart());
      if (!lead?.state) continue;
      const b = document.createElement('span');
      b.className = 'fe-stw';
      b.dataset.state = lead.state;
      const from = at.data.length - at.data.trimStart().length;
      const word = from ? at.splitText(from) : at;
      word.splitText(lead.word.length);
      word.replaceWith(b);
      b.append(word);
    }
  }
}

/**
 * A meter of a group: one equal segment per item, grouped by state in the
 * order given, then a short caption. Empty when there are no items.
 */
export function meterHtml(parts: Tally[], caption: string, title = caption): string {
  if (!parts.some(p => p.n)) return '';
  const segs = parts.filter(p => p.n).map(p => `<i data-state="${esc(p.state)}" title="${p.n} ${esc(p.label)}"></i>`.repeat(p.n)).join('');
  return `<span class="fe-dv-meter" title="${esc(title)}"><span class="fe-dv-bar">${segs}</span><span class="fe-dv-meter-n">${esc(caption)}</span></span>`;
}

/** A bar of chips, one per state with items, each counting them; `extra` follows the chips. A state in `on` is filtering, so its chip stays to be put out even with none left. */
export function chipBarHtml(parts: Tally[], extra = '', on: string[] = []): string {
  return parts.filter(p => p.n || on.includes(p.state)).map(p =>
    `<button type="button" class="chip fe-dv-chip" data-state="${esc(p.state)}" aria-pressed="false" title="Show only ${esc(p.label)}"><i></i><span>${esc(p.label)}</span><b>${p.n}</b></button>`).join('') + extra;
}
