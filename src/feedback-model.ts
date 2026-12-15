// The owner's feedback doc, read and added to as plain Markdown. Items are the
// top-level bullets under dated headings ("### Dec 08"); an agent answers with
// an indented bullet that starts "bfb 2026-12-14:". Nothing here draws. The
// terminal's `zbfb feedback add` files the same way (native/note_lists.py); both are
// held to tests/fixtures/feedback.json.

export interface Reply { who: string; date: string; from: number; to: number }
export interface FeedbackItem {
  /** First and last line, counted from 0, in the whole file. */
  from: number; to: number;
  /** The item's first line without its bullet and box. */
  text: string;
  done: boolean;
  /** The heading it sits under, such as "Dec 08". */
  day: string;
  replies: Reply[];
  /** done; check (an agent answered last, so it waits on the owner); open (waits on an agent). */
  state: 'open' | 'check' | 'done';
}

const ITEM = /^[-*+] (?:\[([ xX])\] ?)?(.*)$/;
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
  let day = '', fence = false, cur: FeedbackItem | null = null, ownerLast = false;
  const close = (last: number) => {
    if (!cur) return;
    let to = last;
    while (to > cur.from && !lines[to].trim()) to--;
    cur.to = to;
    const tail = cur.replies[cur.replies.length - 1];
    if (tail) tail.to = Math.min(tail.to, to);
    cur.state = cur.done ? 'done' : cur.replies.length && !ownerLast ? 'check' : 'open';
    if (cur.text.trim() || cur.to > cur.from) out.push(cur);
    cur = null;
  };
  for (let i = bodyStart(lines); i < lines.length; i++) {
    const l = lines[i];
    if (FENCE.test(l)) { fence = !fence; continue; }
    if (fence) continue;
    const head = /^#{1,6}\s+(.*)$/.exec(l);
    if (head || /^(---|\*\*\*|___)\s*$/.test(l)) { close(i - 1); if (head) day = head[1].trim(); else day = ''; continue; }
    const m = ITEM.exec(l);
    if (m) {
      close(i - 1);
      cur = { from: i, to: i, text: m[2], done: /[xX]/.test(m[1] ?? ''), day, replies: [], state: 'open' };
      ownerLast = false;
      continue;
    }
    if (!cur) continue;
    const r = REPLY.exec(l);
    if (r) { cur.replies.push({ who: r[1], date: r[2], from: i, to: i }); ownerLast = false; }
    else if (/^\s+[-*+] /.test(l)) {
      // A nested bullet right under a reply belongs to it; one at the reply's own depth is the owner again.
      const last = cur.replies[cur.replies.length - 1];
      const deep = (s: string) => s.match(/^\s*/)![0].length;
      if (last && deep(l) > deep(lines[last.from])) last.to = i; else if (last) ownerLast = true;
    } else if (cur.replies.length && l.trim() && !ownerLast) cur.replies[cur.replies.length - 1].to = i;
  }
  close(lines.length - 1);
  return out;
}

/** Tick or untick the item that starts with this line's words. The line may have moved since the page was drawn. */
export function setDone(text: string, item: Pick<FeedbackItem, 'from' | 'text'>, done: boolean): string | null {
  const lines = text.split('\n');
  const is = (l: string | undefined) => { const m = l === undefined ? null : ITEM.exec(l.replace(/\r$/, '')); return !!m && m[2] === item.text; };
  let at = is(lines[item.from]) ? item.from : lines.findIndex(is);
  if (at < 0) return null;
  const mark = lines[at].slice(0, 2);
  lines[at] = `${mark}[${done ? 'x' : ' '}] ${item.text}${lines[at].endsWith('\r') ? '\r' : ''}`;
  return lines.join('\n');
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const dayName = (d: Date): string => `${MONTHS[d.getMonth()]} ${String(d.getDate()).padStart(2, '0')}`;

/** What was typed, as it goes into the list: bullets and headings stay as written, anything else becomes one bullet. */
export function asItems(typed: string): string {
  const lines = typed.replace(/\r\n/g, '\n').replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n');
  if (/^\s*([-*+] |\d+[.)] |#{1,6} )/.test(lines[0])) return lines.join('\n');
  return lines.map((l, i) => (i === 0 ? '- ' : l.trim() ? '  ' : '') + l).join('\n');
}

/**
 * Put feedback under today's heading: at the end of the day's list when the
 * heading is there ("Dec 8" counts as "Dec 08"), else under a new heading above
 * the newest day.
 */
export function addFeedback(text: string, typed: string, now = new Date()): string {
  const body = asItems(typed);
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
