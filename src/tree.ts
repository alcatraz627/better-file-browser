// The Tree view's folds: which folders are open, what is inside them, and
// opening or shutting many at once. A folder opened anywhere is open wherever
// it shows next, in this tab, in others and after a restart. The listing draws
// the rows; this says what is under each folder.
import type { Entry } from './types';
import { DEFAULT_SKIP_DIRS } from './deep-search';
import { parseListing } from './parse';
import { SearchFileReader } from './search-session';
import { setPref } from './storage';
import { fileBase } from './utils';

// Open folders by path, the latest last; the oldest are forgotten past this many.
const KEEP = 4000;
const folds = setPref('bfb-tree-open-v1');
/** The tree draws every row, so opening many folders at once stops here. */
export const ROW_CAP = 3000;
const AT_ONCE = 6;

const leaf = (e: Entry) => e.name.slice(e.name.lastIndexOf('/') + 1);

/**
 * Matches from a search of the folders below, put back under the folders that
 * lead to them. Each key is a folder's name relative to the top ('' for the
 * top itself); `all` is every entry the search read.
 */
export function nestMatches(matches: Entry[], all: Entry[]): Map<string, Entry[]> {
  const byName = new Map(all.map(e => [e.name, e]));
  const out = new Map<string, Entry[]>(), placed = new Set<string>();
  const place = (e: Entry) => {
    if (placed.has(e.name)) return;
    placed.add(e.name);
    const cut = e.name.lastIndexOf('/'), up = cut < 0 ? '' : e.name.slice(0, cut);
    out.set(up, [...(out.get(up) ?? []), e]);
    const parent = byName.get(up);
    if (parent) place(parent);
  };
  matches.forEach(place);
  return out;
}

export interface Tree {
  isOpen(en: Entry): boolean;
  /** What is inside an open folder, read the first time it is asked for. */
  inside(en: Entry): Entry[] | 'loading' | 'failed';
  toggle(en: Entry): void;
  /** Open every folder below `under`, or below the top, this many levels down. Resolves false when it stopped at the row cap. */
  openLevels(levels: number, under?: Entry): Promise<boolean>;
  closeAll(under?: Entry): void;
  /** Every entry read so far, for a name filter that runs apart. */
  known(): Entry[];
  stop(): void;
}

export function initTree(o: { rootUrl: string; top: Entry[]; hiddenShown: () => boolean; redraw: () => void; read: () => void }): Tree {
  const kids = new Map<string, Entry[]>(), failed = new Set<string>(), reading = new Map<string, Promise<void>>();
  let reader: SearchFileReader | null = null, run = 0, drawing = 0;
  const url = (en: Entry) => new URL(en.href, location.href).href;
  const pathOf = (href: string) => { try { return decodeURIComponent(href.slice(fileBase().length)); } catch { return href; } };
  const draw = () => { if (!drawing) drawing = requestAnimationFrame(() => { drawing = 0; o.redraw(); }); };

  // Read once and kept, since every row asks.
  let open: Set<string> | null = null;
  const opened = () => open ??= folds.get();
  const keep = (next: Iterable<string>) => { open = new Set([...next].slice(-KEEP)); folds.set(open); };
  folds.onChange(() => { open = null; });
  const isOpen = (en: Entry) => opened().has(pathOf(url(en)));

  function load(en: Entry): Promise<void> {
    const at = url(en), now = reading.get(at);
    if (now) return now;
    if (kids.has(at)) return Promise.resolve();
    failed.delete(at);
    reader ??= new SearchFileReader();
    const using = reader;
    const job = using.read(at).then(html => {
      kids.set(at, parseListing(html, at).filter(c => !c.isParent).map(c => {
        const name = c.href.startsWith(o.rootUrl) ? decodeURIComponent(c.href.slice(o.rootUrl.length)).replace(/\/$/, '') : c.name;
        return { ...c, name, isHidden: name.split('/').some(p => p.startsWith('.')) };
      }));
      o.read();
    }).catch(() => { failed.add(at); if (reader === using) { using.close(); reader = null; } }).finally(() => { reading.delete(at); draw(); });
    reading.set(at, job);
    return job;
  }

  // Opening many at once leaves out what nobody reads: dependency folders, and hidden ones while they are hidden.
  const walkable = (en: Entry) => en.isDir && !en.isParent && !DEFAULT_SKIP_DIRS.has(leaf(en)) && (o.hiddenShown() || !en.isHidden);
  const below = (under?: Entry) => under ? pathOf(url(under)) : pathOf(o.rootUrl);

  return {
    isOpen,
    inside(en) {
      const at = url(en), have = kids.get(at);
      if (have) return have;
      if (failed.has(at)) return 'failed';
      void load(en);
      return 'loading';
    },
    toggle(en) {
      const next = new Set(opened()), path = pathOf(url(en));
      if (!next.delete(path)) { next.add(path); failed.delete(url(en)); }
      keep(next);
      o.redraw();
    },
    async openLevels(levels, under) {
      const mine = ++run;
      let level = under ? [under] : o.top.filter(walkable), rows = o.top.length;
      for (let d = 0; d < levels && level.length; d++) {
        const queue = [...level];
        await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (queue.length && mine === run) await load(queue.shift()!); }));
        if (mine !== run) return true;
        const next: Entry[] = [], now: string[] = [];
        let full = false;
        for (const en of level) {
          const in_ = kids.get(url(en)) ?? [];
          if (rows + in_.length > ROW_CAP) { full = true; continue; }
          rows += in_.length;
          now.push(pathOf(url(en)));
          next.push(...in_.filter(walkable));
        }
        // The first level shows as it lands, in place of whatever was open before.
        const at = below(under);
        keep(new Set([...[...opened()].filter(p => d || !p.startsWith(at)), ...now]));
        draw();
        if (full) return false;
        level = next;
      }
      return true;
    },
    closeAll(under) {
      run++;
      const at = below(under);
      keep([...opened()].filter(p => !p.startsWith(at)));
      o.redraw();
    },
    known: () => [...kids.values()].flat(),
    stop() { run++; reader?.close(); reader = null; },
  };
}
