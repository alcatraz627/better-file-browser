// Which file or folder a path written in a document means. People write paths
// from the document's own folder, from the project's, from the folder that
// holds the project, as a bare script name, as a pattern, or as only the end
// of the name before it. Each is looked for on the disk and given up on when
// it names nothing, or more than one thing. No page here, so it is unit-tested.
import type { Entry } from './types';

/** Folder listings by absolute path (ending in /); null for a folder that cannot be read. */
export type List = (dir: string) => Promise<Entry[] | null>;
/** What a written path came to: one place, or every match of a pattern, which all sit in `dir`. */
export interface Found { path: string; isDir: boolean; line?: number; matches?: { dir: string; entries: Entry[] }; entry?: Entry }
export interface Written { segs: string[]; folder: boolean; from: 'here' | 'home' | 'root'; ending: boolean; glob: boolean; line?: number }

const MOST_PARENTS = 8;
/** How many folders are looked in for a name written without its folder. */
const MOST_BESIDE = 40;
const EXT = /[^/.\s]\.[A-Za-z][A-Za-z0-9]{0,9}$/;
const DOTFILE = /^\.[A-Za-z][\w.-]+$/;
const SKIP = new Set(['node_modules', 'dist', 'build', 'target', 'venv', '__pycache__']);

/** Read a code span as a path, or null when it does not look like one. Whether it names anything is asked of the disk. */
export function writtenPath(text: string): Written | null {
  let t = text.trim();
  if (!t || t.length > 260 || /[\n<>|"`$;&=]|^\w+:\/\/|\/\//.test(t)) return null;
  const at = /:(\d+)(?:[:-]\d+)?$/.exec(t);
  if (at) t = t.slice(0, at.index);
  const from = t.startsWith('~/') ? 'home' : t.startsWith('/') ? 'root' : 'here';
  const body = t.replace(/^~?\//, ''), folder = body.endsWith('/');
  const segs = body.split('/').filter(s => s && s !== '.');
  if (!segs.length) return null;
  const last = segs[segs.length - 1], ending = segs.length === 1 && /^-[\w.-]+$/.test(last) && EXT.test(last);
  if (from === 'here' && segs.length === 1 && !folder && !EXT.test(last) && !DOTFILE.test(last)) return null;
  // Words with spaces are a path only when they end as a file does ("All Items 10.30.xlsx").
  if (/\s/.test(t) && !EXT.test(last)) return null;
  return { segs, folder, from, ending, glob: segs.some(isGlob), ...(at ? { line: Number(at[1]) } : {}) };
}

const isGlob = (s: string) => /[*…]/.test(s);
const globRe = (s: string) => new RegExp(`^${s.split(/[*…]+/).map(p => p.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')}$`);
const parentOf = (dir: string) => dir.replace(/[^/]+\/$/, '') || '/';

/** Follow the written names down from one folder. */
async function follow(from: string, w: Written, list: List): Promise<Found | null> {
  let dir = from;
  for (let i = 0; i < w.segs.length; i++) {
    const seg = w.segs[i], last = i === w.segs.length - 1;
    if (seg === '..') { dir = parentOf(dir); if (last) return { path: dir, isDir: true }; continue; }
    const entries = await list(dir);
    if (!entries) return null;
    if (isGlob(seg)) {
      const re = globRe(seg), hits = entries.filter(e => re.test(e.name) && (!w.folder || !last || e.isDir));
      if (!hits.length) return null;
      if (hits.length === 1 && !last) { if (!hits[0].isDir) return null; dir += hits[0].name + '/'; continue; }
      // Several folders matched half way down: the folder they sit in is as far as the pattern leads.
      if (hits.length === 1) return { path: dir + hits[0].name + (hits[0].isDir ? '/' : ''), isDir: hits[0].isDir, entry: hits[0] };
      return { path: dir, isDir: true, matches: { dir, entries: hits } };
    }
    const hit = entries.find(e => e.name === seg);
    if (!hit || !hit.isDir && (!last || w.folder)) return null;
    if (last) return { path: dir + seg + (hit.isDir ? '/' : ''), isDir: hit.isDir, entry: hit };
    dir += seg + '/';
  }
  return null;
}

/** Reads the paths of one document in the order they are written, since one may lean on those before it. */
export class PathReader {
  private root: Promise<string> | null = null;
  /** Folders named so far, the latest last: "kept in `extractor/`" says where the bare names after it are. */
  private readonly named: string[] = [];
  constructor(private readonly docDir: string, private readonly home: string, private readonly list: List) {}

  private readonly above = (): string[] => {
    const out = [this.docDir];
    for (let d = this.docDir; out.length < MOST_PARENTS && d !== '/' && d !== `${this.home}/`;) out.push(d = parentOf(d));
    return this.home ? out.filter(d => d.startsWith(`${this.home}/`) || !this.docDir.startsWith(`${this.home}/`)) : out;
  };
  /** The project's folder: the nearest one holding .git, else the document's own. */
  private project(): Promise<string> {
    return this.root ??= (async () => {
      for (const d of this.above()) if ((await this.list(d))?.some(e => e.name === '.git')) return d;
      return this.docDir;
    })();
  }

  /** `before` is the file the span just before it, in the same line or cell, came to. */
  async find(text: string, before?: Found | null): Promise<Found | null> {
    const w = writtenPath(text);
    if (!w) return null;
    const got = w.ending ? await this.ending(w.segs[0], before) : await this.place(w);
    if (got?.isDir && !got.matches) this.named.push(got.path);
    return got && w.line && !got.isDir ? { ...got, line: w.line } : got;
  }

  private async place(w: Written): Promise<Found | null> {
    if (w.from === 'root') return follow('/', w, this.list);
    if (w.from === 'home') return this.home ? follow(`${this.home}/`, w, this.list) : null;
    const root = await this.project();
    for (const d of this.above()) {
      // Past the project a single common name, such as docs/, would find some other project's.
      if (!d.startsWith(root) && w.segs.length < 2) break;
      const got = await follow(d, w, this.list);
      if (got) return got;
    }
    return w.segs.length === 1 && !w.glob ? this.beside(w, root) : null;
  }

  /** A name written without its folder: the one folder under the document's or the project's that holds it. */
  private async beside(w: Written, root: string): Promise<Found | null> {
    const hits = new Map<string, Found>();
    for (const top of new Set([this.docDir, root])) {
      const dirs = (await this.list(top) ?? []).filter(e => e.isDir && !e.name.startsWith('.') && !SKIP.has(e.name)).slice(0, MOST_BESIDE);
      const got = await Promise.all(dirs.map(d => follow(`${top}${d.name}/`, w, this.list)));
      got.forEach(g => { if (g) hits.set(g.path, g); });
    }
    if (hits.size < 2) return [...hits.values()][0] ?? null;
    for (const dir of [...this.named].reverse()) { const own = [...hits.values()].filter(h => h.path.startsWith(dir)); if (own.length === 1) return own[0]; }
    return null;
  }

  /** `-batch2.jsonl` after `run/20261110-batch1.jsonl`: the file there that ends so and starts most like the one before. */
  private async ending(end: string, before?: Found | null): Promise<Found | null> {
    if (!before || before.isDir) return null;
    const cut = before.path.lastIndexOf('/') + 1, dir = before.path.slice(0, cut), name = before.path.slice(cut);
    const shared = (a: string) => { let i = 0; while (i < a.length && a[i] === name[i]) i++; return i; };
    const hits = (await this.list(dir) ?? []).filter(e => !e.isDir && e.name.endsWith(end) && shared(e.name) > 0).sort((a, b) => shared(b.name) - shared(a.name) || a.name.length - b.name.length);
    if (!hits.length || hits.length > 1 && shared(hits[0].name) === shared(hits[1].name) && hits[0].name.length === hits[1].name.length) return null;
    return { path: dir + hits[0].name, isDir: false, entry: hits[0] };
  }
}
