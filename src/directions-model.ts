// What a rendered directions doc says, read once into plain records: its
// sections (directions, goals, the Waiting-on-you table) and its task rows
// with their state, when, and the owner's ask. The head, the views and the
// outline all read this, so they agree on what each row is. Docs drift from
// the standard shape, so a state can come from a mark, from a word in a state
// column, or from sitting under "Waiting on you"; a row with none is kept as
// unmarked rather than dropped. A doc also holds tables that are not work at
// all (a demo script, what each app runs on): their rows are kept to read, and
// never counted or offered as something to pick up.
import { DIR_STATES, rowState, type DirState } from './directions-state';
import { leadState } from './docview-status';
import { rowLinks, wordsOf, type LinkStates, type RowLink } from './directions-links';

export type DirWhen = 'now' | 'next' | 'later';
export type SectionKind = 'direction' | 'goal' | 'waiting' | 'plain';

export interface DirSection {
  el: HTMLElement;
  level: number;
  title: string;
  kind: SectionKind;
  /** The "accepted when" or "done when" line under it, if the doc has one. */
  accepted: string;
  /** The paragraph or list line that says it. */
  acceptedEl: HTMLElement | null;
  parent: DirSection | null;
  /** When its work is for, from its overview line or the words that open it. */
  when: DirWhen | null;
  /** Its line in the doc's overview table, if it has one. */
  overview: DirRow | null;
}

export interface DirRow {
  el: HTMLTableRowElement;
  /** What the doc calls it ("B5", "#12", "V1, V4", "Audit"), or empty. */
  id: string;
  /** Each id in that, for matching an ask to its tasks. */
  refs: string[];
  state: DirState | null;
  /** The state as the doc words it ("running", "Built"), and what it says after that ("on K1"). */
  said: string;
  note: string;
  /** When it is for: its own mark, or its direction's. */
  when: DirWhen | null;
  /** What the row is about: its ask, task or item cell. */
  text: string;
  /** From a Waiting-on-you table: what the owner must do or give, and what happens if they say nothing. */
  need: string;
  silent: string;
  section: DirSection | null;
  /** The row sits in the doc's Waiting-on-you table. */
  asks: boolean;
  /** What the row links to. */
  links: RowLink[];
  /** The row only names a section of the doc (an overview line), rather than being a task. */
  summary: boolean;
  /** The section it names, when it is one of those. */
  names: DirSection | null;
  /** Work, or an ask: it counts. A row of any other table is only there to read. */
  task: boolean;
  /** The bold line right above its table ("Before the demo"), if any. */
  part: string;
}

export interface DirModel {
  sections: DirSection[];
  rows: DirRow[];
  lastUpdated: Date | null;
  /** The doc's own pointer to the work in order ("What comes next: the work list"), if it has one. */
  nextLine: HTMLElement | null;
}

const WHEN_MARKS: [string, DirWhen][] = [['⏩', 'now'], ['⏭', 'next'], ['⏸', 'later']];
const STATE_WORDS: [RegExp, DirState][] = [
  [/\b(needs you|blocked on you|on you)\b/i, 'needs'],
  [/\b(waiting|running|in progress|in review|blocked)\b/i, 'waiting'],
  [/\b(ready)\b/i, 'ready'],
  [/\b(parked|paused|deferred)\b/i, 'parked'],
  [/\b(done|shipped|merged|closed)\b/i, 'done'],
];
// A row naming three marks of one set is the doc's key to them, not a task.
const KEY_SETS = [['🔴', '🟠', '🟢', '💤', '✅'], ['⏩', '⏭', '⏸'], ['🗣', '📏', '💭'], ['🧭', '🎯', '✅', '🕳']];
// What a column holds, by its heading. A row is called by the first of these it has…
const SUBJECT = /^(ask|task|work|finding|to ?do|item|bucket|direction|goal)\b/;
// …else by the first column that is none of these.
const NOT_SUBJECT = /^(#|id|no\.?|state|status|left|when|where|who|owner|why|before|needs?|phase|size|date|outcome|rule)(\b|$)/;
const WORK = /^(ask|task|work|finding|to ?do)\b/;
export const STATE_COL = /^(state|status)\b/;
const isAskHeading = (t: string) => /\b(waiting on you|needs you|for you)\b/i.test(t);
const clean = (t: string | null | undefined) => (t ?? '').replace(/\s+/g, ' ').trim();
/** Words without the doc's marks, which the pills and headings already say. */
export const plain = (t: string): string => t.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u23E9-\u23FA\uFE0F]/gu, '').replace(/\s{2,}/g, ' ').trim();

/** A row's when, from a mark or a when-column word. */
export function whenOf(text: string): DirWhen | null {
  for (const [m, w] of WHEN_MARKS) if (text.includes(m)) return w;
  return null;
}

/** A state written as a word, for docs whose state cells carry no mark. */
export function stateWord(text: string): DirState | null {
  for (const [re, s] of STATE_WORDS) if (re.test(text)) return s;
  return null;
}

/** A section's kind, from its heading's mark or words. */
export function sectionKind(title: string): SectionKind {
  if (isAskHeading(title)) return 'waiting';
  if (title.includes('🧭')) return 'direction';
  if (title.includes('🎯')) return 'goal';
  // A numbered section ("1. Hotfixes") is a bucket, the older docs' word for a direction.
  if (/^\d+[.)]\s+\S/.test(title)) return 'direction';
  return 'plain';
}

/** The date in a "Last updated" line, if the doc has one. */
export function lastUpdatedOf(text: string): Date | null {
  const m = text.match(/last updated:?\s*\**\s*(\d{4}-\d\d-\d\d)/i);
  if (!m) return null;
  const d = new Date(m[1] + 'T00:00:00');
  return isNaN(d.getTime()) ? null : d;
}

/**
 * The group a row belongs to: its nearest 🧭 (or numbered) section, the doc's
 * ask table, or otherwise the top heading above it.
 */
export function directionOf(s: DirSection | null): DirSection | null {
  for (let x = s; x; x = x.parent) if (x.kind === 'waiting' || x.kind === 'direction' || !x.parent) return x;
  return null;
}

/** The rows that count: work and asks, not overview lines or tables to read. */
export const tasksOf = (m: DirModel): DirRow[] => m.rows.filter(r => r.task && !r.summary);

/** The tasks the doc's own asks are already about. The ask stands for them, so one thing is not counted twice. */
export function askedFor(m: DirModel): Set<DirRow> {
  const asked = new Set(m.rows.filter(r => r.asks && r.state === 'needs').flatMap(r => r.refs));
  return new Set(tasksOf(m).filter(r => !r.asks && r.state === 'needs' && r.refs.some(x => asked.has(x))));
}

export interface DirCounts {
  /** Rows in each state, an ask and the tasks it covers counted once. */
  by: Record<DirState, number>;
  /** How far the work is, over tasks alone; null when the doc does not say (it lists only what is left, or mostly reads). */
  share: { done: number; of: number } | null;
}
/** How the doc stands. The bar, the top of the page and the Chrome tab all say these numbers. */
export function countsOf(m: DirModel): DirCounts {
  const by = { needs: 0, waiting: 0, ready: 0, parked: 0, done: 0 }, asked = askedFor(m);
  for (const r of tasksOf(m)) if (r.state && !asked.has(r)) by[r.state]++;
  return { by, share: shareOf(m.rows) };
}
/** How much of some rows is done, when their work is tracked: most of them are tasks, and one at least is done. */
export function shareOf(rows: DirRow[]): DirCounts['share'] {
  const own = rows.filter(r => !r.summary && !r.asks), tasks = own.filter(r => r.task), done = tasks.filter(r => r.state === 'done').length;
  return done && tasks.length * 2 >= own.length && tasks.every(r => r.state) ? { done, of: tasks.length } : null;
}

/** Read a rendered directions doc. Pure over the DOM: it changes nothing. */
export function readDirections(root: HTMLElement): DirModel {
  const sections: DirSection[] = [];
  const rows: DirRow[] = [];
  const stack: DirSection[] = [];
  let lastUpdated: Date | null = null;

  for (const p of root.querySelectorAll<HTMLElement>('p, li')) {
    lastUpdated = lastUpdatedOf(p.textContent ?? '');
    if (lastUpdated) break;
  }

  // Walk the doc in order so each table knows the heading above it.
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
    acceptNode: n => /^(H[23]|TABLE|P|LI)$/.test((n as Element).tagName) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP,
  });
  for (let n = walker.nextNode() as HTMLElement | null; n; n = walker.nextNode() as HTMLElement | null) {
    if (/^H[23]$/.test(n.tagName)) {
      const level = Number(n.tagName[1]);
      while (stack.length && stack[stack.length - 1].level >= level) stack.pop();
      const title = clean(n.firstChild?.textContent ?? n.textContent);
      const s: DirSection = { el: n, level, title, kind: sectionKind(title), accepted: '', acceptedEl: null, parent: stack[stack.length - 1] ?? null, when: null, overview: null };
      // "Now. A kit release should reach…": the line under a heading may open with when.
      const under = n.nextElementSibling;
      if (under?.tagName === 'P') s.when = whenOf(clean(under.textContent).slice(0, 4)) ?? (/^(now|next|later)[.:]/i.exec(clean(under.textContent))?.[1].toLowerCase() as DirWhen | undefined) ?? null;
      sections.push(s);
      stack.push(s);
      continue;
    }
    const section = stack[stack.length - 1] ?? null;
    if (n.tagName === 'P' || n.tagName === 'LI') {
      const t = clean(n.textContent);
      if (section && !section.accepted && /^(✅|accepted when|done when)/i.test(t)) {
        section.accepted = t.replace(/^✅\s*/, '').replace(/^(accepted|done) when\s*:?\s*/i, '');
        section.acceptedEl = n;
      }
      continue;
    }
    readTable(n as HTMLTableElement, section, rows);
  }
  // Overview rows name a section ("🧭 Seeds", "1 | Hotfixes", a link to its heading); they summarise it rather than add a task.
  const bare = (x: string) => plain(x).replace(/^\d+[.)]?\s*/, '').trim().toLowerCase();
  for (const r of rows) {
    const cells = [...r.el.cells].slice(0, 2);
    const to = cells[0]?.querySelector('a[href^="#"]')?.getAttribute('href')?.slice(1);
    const names = cells.map(td => bare(td.textContent ?? '')).filter(Boolean);
    r.names = sections.find(s => to && s.el.id === decodeURIComponent(to)) ?? sections.find(s => names.includes(bare(s.title))) ?? null;
    if (!r.names) continue;
    r.summary = true;
    r.names.overview ??= r;
    r.names.when ??= r.when;
    // A section the overview lists is a direction, whether or not its heading has the mark.
    if (r.names.kind === 'plain' && r.names.level === 2) r.names.kind = 'direction';
  }
  for (const r of rows) for (let s = r.section; s && !r.when && !r.asks; s = s.parent) r.when = s.when;
  const nextLine = [...root.querySelectorAll<HTMLElement>('p')].find(p => /^(what comes next|next work)\b/i.test(clean(p.textContent)) && p.querySelector('a[href]')) ?? null;
  return { sections, rows, lastUpdated, nextLine };
}

/** Make every open task that links something waiting on the owner wait on them too. True when a row changed. */
export function applyLinks(m: DirModel, states: LinkStates): boolean {
  let changed = false;
  for (const r of m.rows) {
    if (r.summary || !r.task || r.state === 'needs' || r.state === 'done' || !r.links.some(l => states.get(l.href)?.waits)) continue;
    r.state = 'needs';
    r.said = '';
    changed = true;
  }
  return changed;
}

/** The bold line right above a table, which says what the table is: "Before the demo". */
function partOf(table: HTMLElement): string {
  const above = (table.closest('.fe-md-tablewrap') ?? table).previousElementSibling;
  const bold = above?.tagName === 'P' && above.children.length === 1 ? above.querySelector('strong') : null;
  return bold && clean(bold.textContent) === clean(above!.textContent).replace(/:$/, '') ? clean(bold.textContent) : '';
}

/** A state cell in two parts: the state as written, and what follows it. "🟠 waiting on K1" is "waiting" and "on K1". */
export function sayOf(cell: string, state: DirState | null, column: boolean): { said: string; note: string } {
  const mark = DIR_STATES.find(s => cell.startsWith(s.mark));
  if (!mark) { const l = leadState(cell); return l ? { said: l.word, note: l.rest } : { said: '', note: state ? '' : cell }; }
  const rest = cell.slice(mark.mark.length).trim();
  if (rest.toLowerCase().startsWith(mark.label)) return { said: mark.label, note: rest.slice(mark.label.length).replace(/^[\s,.:;·]+/, '') };
  // In a state column, a word or two in place of the usual name ("🟠 running") is the state in the doc's own words.
  return column && rest && rest.split(' ').length <= 2 ? { said: rest, note: '' } : { said: mark.label, note: rest };
}

function readTable(table: HTMLTableElement, section: DirSection | null, out: DirRow[]): void {
  const heads = [...table.querySelectorAll('thead th')].map(th => clean(th.textContent).toLowerCase());
  const col = (re: RegExp) => heads.findIndex(h => re.test(h));
  const cId = col(/^id$/), cNum = col(/^(#|no\.?)$/);
  const cNeed = col(/what i need|need from you/);
  const cSilent = col(/say nothing|silent/);
  const cState = col(STATE_COL), cLeft = col(/^left\b/);
  const cWhen = col(/^when\b/);
  const cText = col(SUBJECT) >= 0 ? col(SUBJECT) : heads.some(Boolean) ? heads.findIndex((h, i) => h && i !== cId && !NOT_SUBJECT.test(h)) : -1;
  // An ask table also counts when the heading two levels up names it.
  const asks = !!section && (section.kind === 'waiting' || (section.parent?.kind === 'waiting'));
  const body = [...table.querySelectorAll<HTMLTableRowElement>('tbody tr')];
  // A table is work when its column says so, or when its rows carry the doc's marks.
  const work = asks || col(WORK) >= 0 || body.some(tr => rowState(tr.textContent ?? ''));
  const part = partOf(table);
  for (const tr of body) {
    const cells = [...tr.cells].map(wordsOf);
    const all = cells.join(' | ');
    // The doc's own key to its marks is not a task.
    if (KEY_SETS.some(set => set.filter(m => all.includes(m)).length >= 3)) continue;
    const first = cells[0] ?? '';
    // A column headed "id" is believed; elsewhere only what looks like one is.
    const id = (cId >= 0 ? cells[cId] : first.length <= 12 && /^[`#]?[A-Za-z]{0,3}\d{1,4}[a-z]?`?$/.test(first) ? first : '').replace(/`/g, '');
    const need = cNeed >= 0 ? cells[cNeed] ?? '' : '';
    const textCol = cText >= 0 && id && cells[cText] === first ? cText + 1 : cText;
    const text = (textCol >= 0 ? cells[textCol] : '') || cells.filter(c => c !== id).reduce((a, b) => (b.length > a.length ? b : a), '');
    // A line among the asks that asks for nothing is there to inform.
    const idle = asks && (/^(none|nothing|no action|n\/a|[-–])\.?$/i.test(need) || /^nothing to\b/i.test(text));
    const stateCell = cells[cState >= 0 ? cState : cLeft] ?? '';
    const state = !work || idle ? null
      : rowState(all)
        ?? (cState >= 0 ? leadState(stateCell)?.state ?? (stateCell.length <= 40 ? stateWord(stateCell) : null) : null)
        ?? (asks ? 'needs' : null);
    const marked = cells.find(c => DIR_STATES.some(s => c.startsWith(s.mark)));
    const { said, note } = sayOf(stateCell || (marked ?? ''), state, !!stateCell);
    const when = whenOf(all) ?? (cWhen >= 0 ? (/\b(now|next|later)\b/i.exec(cells[cWhen] ?? '')?.[1].toLowerCase() as DirWhen | undefined) ?? null : null);
    // A row to read says its state, or failing that its longest other cell.
    const about = work || said || note ? note : cells.filter((c, i) => c !== text && c !== id && i !== cNum).reduce((a, b) => (b.length > a.length ? b : a), '');
    out.push({
      el: tr, id, refs: id.split(/[\s,]+/).filter(x => /[a-z#]/i.test(x)), state, said, note: about, when, text: text ?? '',
      need, silent: cSilent >= 0 ? cells[cSilent] ?? '' : '',
      section, asks, links: rowLinks(tr), summary: false, names: null, task: work && !idle, part,
    });
  }
}
