// Reads a diff or patch file into the files it changes, their hunks and their
// lines, and works out which words differ between a removed line and the line
// that replaced it. No page here; diff-view.ts draws what this returns.
import { lineDiff } from './line-diff';

export type LineKind = 'same' | 'gone' | 'new';
/** One line of a hunk. `a` and `b` are its numbers in the old and new file. */
export interface DiffLine { kind: LineKind; text: string; a?: number; b?: number; noEol?: boolean }
export interface Hunk { head: string; context: string; lines: DiffLine[] }
export type FileState = 'changed' | 'added' | 'deleted' | 'renamed' | 'copied';
export interface DiffFile {
  from: string; to: string; state: FileState;
  hunks: Hunk[]; plus: number; minus: number;
  /** What git says besides the lines: a mode change, a similarity, a binary file. */
  notes: string[];
  /** Text standing before this file, such as a commit message. */
  lead: string;
}
export interface DiffProblem { line: number; message: string }
export interface Diff { files: DiffFile[]; problems: DiffProblem[] }

const HUNK = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/;
// A header written by hand, with words where the line numbers go.
const LOOSE = /^@@ (?![-+]\d)(.+?) @@ ?(.*)$/;
// `git diff --word-diff` keeps one line and writes its changes as [-old-]{+new+}.
const WORDS = /\[-([\s\S]*?)-\]|\{\+([\s\S]*?)\+\}/g;
// Comparing two files outside a repo writes `a/Users/me/x`, where the path was `/Users/me/x`.
const ROOTS = /^(?:Users|home|private|tmp|var|etc|opt|usr|Volumes|Library)\//;

/** A path as a diff header writes it: the a/ or b/ in front, quotes and a trailing date come off. */
export function headerPath(raw: string): string {
  let p = raw.replace(/\t.*$/, '').trim();
  if (p.startsWith('"') && p.endsWith('"')) p = unquote(p.slice(1, -1));
  if (p === '/dev/null') return '';
  if (/^[abciwo]\//.test(p)) p = p.slice(2);
  return ROOTS.test(p) ? '/' + p : p;
}

// Git writes a name with unusual characters in quotes, its bytes as octal.
function unquote(s: string): string {
  const bytes: number[] = [];
  const enc = new TextEncoder();
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== '\\') { bytes.push(...enc.encode(s[i])); continue; }
    const oct = /^[0-3][0-7]{2}/.exec(s.slice(i + 1));
    if (oct) { bytes.push(parseInt(oct[0], 8)); i += 3; continue; }
    i++;
    bytes.push(...enc.encode(({ n: '\n', t: '\t' } as Record<string, string>)[s[i]] ?? s[i] ?? ''));
  }
  return new TextDecoder().decode(new Uint8Array(bytes));
}

// `diff --git a/x b/x` names both sides on one line; the split is where the two halves agree.
function gitPaths(rest: string): [string, string] {
  const quoted = /^("(?:\\.|[^"\\])*"|\S+) ("(?:\\.|[^"\\])*"|\S+)$/.exec(rest);
  if (quoted) return [headerPath(quoted[1]), headerPath(quoted[2])];
  for (let i = rest.indexOf(' '); i > 0; i = rest.indexOf(' ', i + 1)) {
    const a = headerPath(rest.slice(0, i)), b = headerPath(rest.slice(i + 1));
    if (a === b) return [a, b];
  }
  const mid = rest.indexOf(' b/');
  return mid > 0 ? [headerPath(rest.slice(0, mid)), headerPath(rest.slice(mid + 1))] : [headerPath(rest), headerPath(rest)];
}

/** Read a unified diff, git's or plain. What it cannot place is kept as the next file's `lead`. */
export function parseDiff(text: string): Diff {
  const src = text.replace(/\r\n/g, '\n').split('\n');
  if (src[src.length - 1] === '') src.pop();
  const files: DiffFile[] = [], problems: DiffProblem[] = [];
  let file: DiffFile | null = null, lead: string[] = [];
  const open = (from: string, to: string) => {
    file = { from, to, state: 'changed', hunks: [], plus: 0, minus: 0, notes: [], lead: lead.join('\n').trim() };
    lead = [];
    files.push(file);
    return file;
  };
  for (let i = 0; i < src.length; i++) {
    const l = src[i];
    const git = /^diff --git (.+)$/.exec(l);
    if (git) { open(...gitPaths(git[1])); continue; }
    if (l.startsWith('--- ') && src[i + 1]?.startsWith('+++ ')) {
      const from = headerPath(l.slice(4)), to = headerPath(src[i + 1].slice(4));
      // Under a git header these name the same file again, better; alone they start one.
      const f: DiffFile = file && !(file as DiffFile).hunks.length ? file : open(from, to);
      if (!from) f.state = 'added'; else if (!to) f.state = 'deleted';
      f.from = from || to; f.to = to || from;
      i++;
      continue;
    }
    const h = HUNK.exec(l);
    if (h && file) { i = wordHunk(src, i) ? readWords(src, i, h, file) : readHunk(src, i, h, file, problems); continue; }
    const loose = file && LOOSE.exec(l);
    if (loose) { i = readLoose(src, i, loose, file!); continue; }
    if (file && !(file as DiffFile).hunks.length && header(l, file)) continue;
    lead.push(l);
  }
  return { files, problems };
}

// A git header line under `diff --git`; false when the line is something else.
function header(l: string, f: DiffFile): boolean {
  let m: RegExpExecArray | null;
  if (/^(index [0-9a-f]+\.\.|old mode |GIT binary patch|=+$)/.test(l)) { if (l.startsWith('GIT binary')) f.notes.push('Binary file'); return true; }
  if (l.startsWith('new file')) f.state = 'added';
  else if (l.startsWith('deleted file')) f.state = 'deleted';
  else if ((m = /^new mode (\d+)/.exec(l))) f.notes.push(m[1].endsWith('755') ? 'Made executable' : `Mode ${m[1].slice(-3)}`);
  else if ((m = /^(rename|copy) (from|to) (.+)$/.exec(l))) { f.state = m[1] === 'rename' ? 'renamed' : 'copied'; f[m[2] as 'from' | 'to'] = headerPath(m[3]); }
  else if ((m = /^(?:dis)?similarity index (\d+)%/.exec(l))) { if (l[0] === 's' && m[1] !== '100') f.notes.push(`${m[1]}% the same`); }
  else if (/^Binary files .* differ$/.test(l)) f.notes.push('Binary file');
  else return false;
  return true;
}

// Reads one hunk by the counts in its header and returns the last row it used.
function readHunk(src: string[], at: number, h: RegExpExecArray, file: DiffFile, problems: DiffProblem[]): number {
  let a = Number(h[1]), b = Number(h[3]);
  const wantA = Number(h[2] ?? 1), wantB = Number(h[4] ?? 1);
  const endA = a + wantA, endB = b + wantB;
  const hunk: Hunk = { head: h[0].slice(0, h[0].indexOf('@@', 2) + 2), context: h[5], lines: [] };
  file.hunks.push(hunk);
  let i = at + 1;
  for (; i < src.length && (a < endA || b < endB || src[i].startsWith('\\')); i++) {
    const c = src[i][0] ?? ' ', t = src[i].slice(1);
    if (c === ' ') hunk.lines.push({ kind: 'same', text: t, a: a++, b: b++ });
    else if (c === '-') { hunk.lines.push({ kind: 'gone', text: t, a: a++ }); file.minus++; }
    else if (c === '+') { hunk.lines.push({ kind: 'new', text: t, b: b++ }); file.plus++; }
    else if (c === '\\') { const last = hunk.lines[hunk.lines.length - 1]; if (last) last.noEol = true; }
    else break;
  }
  if (a !== endA || b !== endB) {
    const got = `${a - Number(h[1])} old and ${b - Number(h[3])} new`;
    problems.push({ line: at + 1, message: `This hunk promises ${wantA} old and ${wantB} new lines but holds ${got}` });
  }
  return i - 1;
}

const endsHunk = (src: string[], i: number) => /^(@@ |diff --git )/.test(src[i]) || (src[i].startsWith('--- ') && !!src[i + 1]?.startsWith('+++ '));

// A word diff's lines carry no sign in front, only the marks inside them.
function wordHunk(src: string[], at: number): boolean {
  let bare = false, marked = false;
  for (let i = at + 1; i < src.length && !endsHunk(src, i); i++) {
    if (/^[^ +\-\\]/.test(src[i])) bare = true;
    if (src[i].search(WORDS) >= 0) marked = true;
    if (bare && marked) return true;
  }
  return false;
}

function readWords(src: string[], at: number, h: RegExpExecArray, file: DiffFile): number {
  let a = Number(h[1]), b = Number(h[3]), i = at + 1;
  const lines: DiffLine[] = [];
  let fresh: DiffLine[] = [];
  const flush = () => { lines.push(...fresh); fresh = []; };
  for (; i < src.length && !endsHunk(src, i); i++) {
    const l = src[i];
    if (l.search(WORDS) < 0) { flush(); lines.push({ kind: 'same', text: l, a: a++, b: b++ }); continue; }
    const old = l.replace(WORDS, (_, g) => g ?? ''), now = l.replace(WORDS, (_, _g, n) => n ?? '');
    const rest = l.replace(WORDS, '').trim();
    // A line that is one mark and nothing else was only removed, or only added.
    if (rest || /\[-/.test(l)) { lines.push({ kind: 'gone', text: old, a: a++ }); file.minus++; }
    if (rest || /\{\+/.test(l)) { fresh.push({ kind: 'new', text: now, b: b++ }); file.plus++; }
  }
  flush();
  file.hunks.push({ head: h[0].slice(0, h[0].indexOf('@@', 2) + 2), context: h[5], lines });
  return i - 1;
}

function readLoose(src: string[], at: number, h: RegExpExecArray, file: DiffFile): number {
  const hunk: Hunk = { head: '', context: h[1], lines: [] };
  let i = at + 1;
  for (; i < src.length && !endsHunk(src, i) && /^([ +\-\\]|$)/.test(src[i]); i++) {
    const kind = ({ '+': 'new', '-': 'gone' } as Record<string, LineKind>)[src[i][0]] ?? 'same';
    if (src[i][0] === '\\') continue;
    if (kind === 'new') file.plus++; else if (kind === 'gone') file.minus++;
    hunk.lines.push({ kind, text: src[i].slice(1) });
  }
  file.hunks.push(hunk);
  return i - 1;
}

export interface Pair { old?: DiffLine; new?: DiffLine }

/** A hunk as rows with two sides: a removed line beside the line that replaced it. */
export function pairLines(lines: DiffLine[]): Pair[] {
  const out: Pair[] = [];
  for (let i = 0; i < lines.length;) {
    if (lines[i].kind === 'same') { out.push({ old: lines[i], new: lines[i] }); i++; continue; }
    const gone: DiffLine[] = [], fresh: DiffLine[] = [];
    while (i < lines.length && lines[i].kind !== 'same') { (lines[i].kind === 'gone' ? gone : fresh).push(lines[i]); i++; }
    for (let k = 0; k < Math.max(gone.length, fresh.length); k++) out.push({ old: gone[k], new: fresh[k] });
  }
  return out;
}

export type Range = [from: number, to: number];
const WORD_MAX = 4000;

/**
 * The stretches of each line that the other does not have. Null when the two
 * share too little for marks to help, so the whole line reads as changed.
 */
export function wordChanges(a: string, b: string): { a: Range[]; b: Range[] } | null {
  if (!a.trim() || !b.trim() || a.length > WORD_MAX || b.length > WORD_MAX) return null;
  const cut = (s: string) => s.match(/[\p{L}\p{N}_]+|\s+|[^\p{L}\p{N}_\s]/gu) ?? [];
  // lineDiff compares line by line, so one word per line compares words.
  const rows = lineDiff(cut(a).join('\n'), cut(b).join('\n'));
  const ra: Range[] = [], rb: Range[] = [];
  let x = 0, y = 0, shared = 0;
  const add = (list: Range[], s: string, from: number, to: number) => {
    const last = list[list.length - 1];
    // A space or a comma left between two changed words joins them into one mark.
    if (last && !/[\p{L}\p{N}]/u.test(s.slice(last[1], from))) last[1] = to;
    else list.push([from, to]);
  };
  for (const r of rows) {
    const n = r.text.length;
    if (r.kind === 'same') { if (r.text.trim()) shared += n; x += n; y += n; }
    else if (r.kind === 'gone') { add(ra, a, x, x + n); x += n; }
    else { add(rb, b, y, y + n); y += n; }
  }
  const trim = (s: string, l: Range[]) => l.map(([f, t]): Range => [f + (/^\s*/.exec(s.slice(f, t))?.[0].length ?? 0), t - (/\s*$/.exec(s.slice(f, t))?.[0].length ?? 0)]).filter(([f, t]) => t > f);
  const ink = (s: string) => s.replace(/\s/g, '').length;
  return shared / Math.max(1, Math.min(ink(a), ink(b))) < 0.3 ? null : { a: trim(a, ra), b: trim(b, rb) };
}

/** Put a mark around stretches of a line that is already coloured HTML, counting only the characters a reader sees. */
export function markHtml(html: string, ranges: Range[], cls: string): string {
  if (!ranges.length) return html;
  let out = '', pos = 0, k = 0, on = false;
  const open = `<span class="${cls}">`;
  for (const m of html.match(/<[^>]*>|&(?:#\d+|#x[\da-f]+|\w+);|[\s\S]/giu) ?? []) {
    if (m[0] === '<') { out += on ? `</span>${m}${open}` : m; continue; }
    if (on && pos >= ranges[k][1]) { out += '</span>'; on = false; k++; }
    if (!on && k < ranges.length && pos >= ranges[k][0] && pos < ranges[k][1]) { out += open; on = true; }
    out += m;
    pos += m[0] === '&' && m.length > 1 ? 1 : m.length;
  }
  return (on ? out + '</span>' : out).split(`${open}</span>`).join('');
}
