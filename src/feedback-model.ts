// The owner's feedback doc, read and added to as plain Markdown. Items are the
// top-level bullets under dated headings ("### Dec 08"); an agent answers with
// an indented bullet that starts "bfb 2026-12-14:". Nothing here draws. The
// terminal's `zbfb feedback add` files the same way (native/note_lists.py); both are
// held to tests/fixtures/feedback.json.

export interface Reply { who: string; date: string; from: number; to: number }
/** A nested bullet with a box of its own. */
export interface SubTask { line: number; text: string; done: boolean; at: string }
/** The lines of one bullet, counted from 0, in the whole file. */
export interface Span { from: number; to: number }
export interface FeedbackItem {
  /** First and last line, counted from 0, in the whole file. */
  from: number; to: number;
  /** The item's first line without its bullet, box and filing time. */
  text: string;
  /** When it was filed, as "2026-12-17 14:03", or '' when nobody wrote it down. */
  at: string;
  done: boolean;
  /** The heading it sits under, such as "Dec 08". */
  day: string;
  /** A heading of the owner's own inside that day, or ''. */
  topic: string;
  replies: Reply[];
  subs: SubTask[];
  /** What the owner added under an answer. */
  asks: Span[];
  /** done; check (an agent answered last, so it waits on the owner); open (waits on an agent). */
  state: 'open' | 'check' | 'done';
}

const ITEM = /^[-*+] (?:\[([ xX])\] ?)?(.*)$/;
const SUB = /^\s+[-*+] \[([ xX])\] ?(.*)$/;
// The filing time sits at the end of an item's first line, where Markdown readers do not show it.
const AT = /\s*<!-- (\d{4}-\d\d-\d\d \d\d:\d\d) -->\s*$/;
const DAY = /^(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2}\b|\d{4}-\d\d-\d\d)/i;
const depth = (l: string): number => l.length - l.trimStart().length;
const bare = (l: string): string => l.replace(AT, '');
const REPLY = /^\s+[-*+] ([a-z][\w-]*) (\d{4}-\d{2}-\d{2}):/;
const FENCE = /^\s*(```|~~~)/;

/** Where the writing starts, past the properties block. */
function bodyStart(lines: string[]): number {
  if (lines[0] !== '---') return 0;
  const end = lines.indexOf('---', 1);
  return end < 0 ? 0 : end + 1;
}

export function readFeedback(text: string): FeedbackItem[] {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const out: FeedbackItem[] = [];
  let day = '', dated = false, topic = '', fence = false, cur: FeedbackItem | null = null, ownerLast = false;
  const close = (last: number) => {
    if (!cur) return;
    let to = last;
    while (to > cur.from && !lines[to].trim()) to--;
    cur.to = to;
    for (const s of [cur.replies[cur.replies.length - 1], cur.asks[cur.asks.length - 1]]) if (s) s.to = Math.min(s.to, to);
    cur.state = cur.done ? 'done' : cur.replies.length && !ownerLast ? 'check' : 'open';
    if (cur.text.trim() || cur.to > cur.from) out.push(cur);
    cur = null;
  };
  for (let i = bodyStart(lines); i < lines.length; i++) {
    const l = lines[i];
    if (FENCE.test(l)) { fence = !fence; continue; }
    if (fence) continue;
    const head = /^#{1,6}\s+(.*)$/.exec(l);
    if (head || /^(---|\*\*\*|___)\s*$/.test(l)) {
      close(i - 1);
      const name = head?.[1].trim() ?? '';
      // Under a dated heading, one that is not a date is the owner's own, and the day goes on.
      if (head && dated && !DAY.test(name) && !/^##?\s/.test(l)) { topic = name; continue; }
      day = name; topic = ''; dated = DAY.test(name);
      continue;
    }
    const m = ITEM.exec(l);
    if (m) {
      close(i - 1);
      cur = { from: i, to: i, text: bare(m[2]), at: AT.exec(m[2])?.[1] ?? '', done: /[xX]/.test(m[1] ?? ''), day, topic, replies: [], subs: [], asks: [], state: 'open' };
      ownerLast = false;
      continue;
    }
    if (!cur) continue;
    const r = REPLY.exec(l), box = SUB.exec(l);
    if (box) cur.subs.push({ line: i, text: bare(box[2]), done: box[1] !== ' ', at: AT.exec(box[2])?.[1] ?? '' });
    if (r) { cur.replies.push({ who: r[1], date: r[2], from: i, to: i }); ownerLast = false; }
    else if (/^\s+[-*+] /.test(l)) {
      // A nested bullet right under a reply belongs to it; one at the reply's own depth is the owner again.
      const last = cur.replies[cur.replies.length - 1];
      if (last && depth(l) > depth(lines[last.from]) && !(ownerLast || cur.asks.some(a => a.from > last.from))) last.to = i;
      else if (last && depth(l) <= depth(lines[last.from])) {
        cur.asks.push({ from: i, to: i });
        // A box already ticked asks for nothing.
        if (!box || box[1] === ' ') ownerLast = true;
      } else if (last) cur.asks[cur.asks.length - 1].to = i;
    } else if (cur.replies.length && l.trim()) {
      const last = cur.replies[cur.replies.length - 1], ask = cur.asks[cur.asks.length - 1];
      (ask && ask.from > last.from ? ask : last).to = i;
    }
  }
  close(lines.length - 1);
  return out;
}

/** The line an item's words are on now. It may have moved since the page was drawn. */
function lineOf(lines: string[], item: Pick<FeedbackItem, 'from' | 'text'>): number {
  const is = (l: string | undefined) => { const m = l === undefined ? null : ITEM.exec(l.replace(/\r$/, '')); return !!m && bare(m[2]) === item.text; };
  return is(lines[item.from]) ? item.from : lines.findIndex(is);
}
const tickLine = (l: string, done: boolean): string => l.replace(/^(\s*[-*+] )(?:\[[ xX]\] ?)?/, `$1[${done ? 'x' : ' '}] `);

/** Tick or untick an item. */
export function setDone(text: string, item: Pick<FeedbackItem, 'from' | 'text'>, done: boolean): string | null {
  const lines = text.split('\n'), at = lineOf(lines, item);
  if (at < 0) return null;
  lines[at] = tickLine(lines[at], done);
  return lines.join('\n');
}

/** Tick or untick one sub-task of an item. */
export function setSubDone(text: string, item: FeedbackItem, sub: SubTask, done: boolean): string | null {
  const lines = text.split('\n'), at = lineOf(lines, item);
  const line = at + sub.line - item.from, now = at < 0 ? null : SUB.exec((lines[line] ?? '').replace(/\r$/, ''));
  if (!now || bare(now[2]) !== sub.text) return null;
  lines[line] = tickLine(lines[line], done);
  return lines.join('\n');
}

/** The lines an edit of an item covers: the owner's words, down to the first answer. */
export const wordsSpan = (item: FeedbackItem): Span => ({ from: item.from, to: item.replies.length ? item.replies[0].from - 1 : item.to });

/** One bullet's lines as they read in an edit box: no bullet, box, filing time or indent. */
export function spanText(text: string, span: Span): string {
  const lines = text.replace(/\r\n/g, '\n').split('\n').slice(span.from, span.to + 1);
  const lead = depth(lines[0]) + 2;
  return [bare(lines[0].replace(/^\s*[-*+] (?:\[[ xX]\] ?)?/, '')), ...lines.slice(1).map(l => l.slice(Math.min(depth(l), lead)))].join('\n').trimEnd();
}

/** Put new words in a bullet, keeping its box, its time and everything around it. Null when the old words are no longer there. */
export function editSpan(text: string, item: FeedbackItem, span: Span, old: string, next: string): string | null {
  const lines = text.split('\n'), at = lineOf(lines, item);
  if (at < 0 || !next.trim()) return null;
  const now = { from: at + span.from - item.from, to: at + span.to - item.from };
  if (now.to >= lines.length || spanText(text, now) !== old) return null;
  const first = lines[now.from].replace(/\r$/, ''), mark = /^\s*[-*+] (?:\[[ xX]\] ?)?/.exec(first)![0], pad = ' '.repeat(depth(first) + 2);
  const typed = next.replace(/\r\n/g, '\n').trim().split('\n');
  const cr = lines[now.from].endsWith('\r') ? '\r' : '';
  lines.splice(now.from, now.to - now.from + 1, ...typed.map((l, i) => (i ? (l.trim() ? pad + l : '') : mark + l + (AT.exec(first)?.[0].trimEnd() ?? '')) + cr));
  return lines.join('\n');
}

/** Add a sub-task at the end of an item. Under an answer, that puts the item back to open. */
export function addSub(text: string, item: FeedbackItem, words: string, now = new Date()): string | null {
  const lines = text.split('\n'), at = lineOf(lines, item);
  if (at < 0 || !words.trim()) return null;
  // The item may have grown since the page was drawn, so its end is read again.
  const live = readFeedback(text).find(i => i.from === at)!;
  const nested = lines.slice(live.from + 1, live.to + 1).filter(l => /^\s+[-*+] /.test(l)).map(depth);
  const cr = lines[at].endsWith('\r') ? '\r' : '';
  lines.splice(live.to + 1, 0, `${' '.repeat(nested.length ? Math.min(...nested) : 2)}- [ ] ${words.trim().replace(/\s*\n\s*/g, ' ')} <!-- ${stampOf(now)} -->${cr}`);
  return lines.join('\n');
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const dayName = (d: Date): string => `${MONTHS[d.getMonth()]} ${String(d.getDate()).padStart(2, '0')}`;

const two = (n: number): string => String(n).padStart(2, '0');
export const stampOf = (d: Date): string => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`;

/**
 * What was typed, as it goes into the list: bullets stay as written, anything
 * else becomes one bullet, and a heading drops to a level below the day's.
 * With a time, each item carries it.
 */
export function asItems(typed: string, now?: Date): string {
  const lines = typed.replace(/\r\n/g, '\n').replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n');
  const out = /^\s*([-*+] |\d+[.)] |#{1,6} )/.test(lines[0]) ? lines : lines.map((l, i) => (i === 0 ? '- ' : l.trim() ? '  ' : '') + l);
  let fence = false;
  return out.map(l => {
    if (FENCE.test(l)) { fence = !fence; return l; }
    if (fence) return l;
    if (/^#{1,3}\s/.test(l)) return l.replace(/^#+/, '####');
    return now && ITEM.test(l) && !AT.test(l) && !/(```|~~~)/.test(l) ? `${l.trimEnd()} <!-- ${stampOf(now)} -->` : l;
  }).join('\n');
}

/**
 * Put feedback under today's heading: at the end of the day's list when the
 * heading is there ("Dec 8" counts as "Dec 08"), else under a new heading above
 * the newest day.
 */
export function addFeedback(text: string, typed: string, now = new Date()): string {
  const body = asItems(typed, now);
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const start = bodyStart(lines);
  const today = new RegExp(`^###\\s+${MONTHS[now.getMonth()]}[a-z]*\\.?\\s+0?${now.getDate()}\\s*$`, 'i');
  let at = lines.findIndex((l, i) => i >= start && today.test(l));
  if (at >= 0) {
    let end = at + 1;
    for (let fence = false; end < lines.length; end++) {
      if (FENCE.test(lines[end])) fence = !fence;
      else if (!fence && /^(#{1,6}\s|---\s*$)/.test(lines[end])) break;
    }
    let last = end;
    while (last > at + 1 && !lines[last - 1].trim()) last--;
    lines.splice(last, 0, body);
    return lines.join('\n');
  }
  at = lines.findIndex((l, i) => i >= start && /^###\s/.test(l));
  const block = [`### ${dayName(now)}`, ...body.split('\n')];
  if (at < 0) {
    // No days yet: under the doc's title when it has one, else at the top.
    const title = lines.findIndex((l, i) => i >= start && /^#{1,2}\s/.test(l));
    at = title >= 0 ? title + 1 : start;
    if (title >= 0) block.unshift('');
    while (at < lines.length && title >= 0 && !lines[at].trim()) lines.splice(at, 1);
  }
  if (at < lines.length && lines[at].trim()) block.push('');
  lines.splice(at, 0, ...block);
  return lines.join('\n').replace(/\n*$/, '\n');
}

/** A new feedback doc, for when the file is not there yet. */
export const NEW_FEEDBACK_DOC = '---\npinned: true\nbfb-view: feedback\n---\n## Feedback\n';
