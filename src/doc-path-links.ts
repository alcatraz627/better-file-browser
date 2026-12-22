// File and folder paths written in a document, as `docs/plan.md` in code, become
// links to what they name, each with a card on hover. The file itself is never
// changed, and a path that names nothing stays as it was written.
import type { Entry } from './types';
import { PathReader, writtenPath, type Found } from './doc-paths';
import { cardFacts, fileCard, folderCard, jsonFacts, scriptFacts, tableFacts, type CardOf } from './file-card';
import { claudeRoot, refOf } from './gcc-refs';
import { fetchFileText } from './file-fetch';
import { parseListing } from './parse';
import { hoverCard } from './layer';
import { placeOf } from './file-links';
import { fileHref, fmtSize, getExt, isMarkdownExt, whenText } from './utils';

const MOST = 600;            // spans in one document
const FRESH_MS = 5000;       // how long a folder's listing is trusted
const READ_MB = 2;           // a larger file's card shows its size and date only
const PICTURES = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'avif', 'heic']);
const SCRIPTS = new Set(['sh', 'bash', 'zsh', 'py', 'ts', 'tsx', 'mjs', 'js', 'jsx', 'rb', 'go', 'rs', 'swift', 'yml', 'yaml', 'toml']);

const listings = new Map<string, { at: number; got: Promise<Entry[] | null> }>();
function listDir(dir: string): Promise<Entry[] | null> {
  const had = listings.get(dir);
  if (had && Date.now() - had.at < FRESH_MS) return had.got;
  const url = fileHref(dir), got = fetchFileText(url).then(t => parseListing(t, url).filter(e => !e.isParent), () => null);
  listings.set(dir, { at: Date.now(), got });
  return got;
}

/** How a file's card reads it, by its type; nothing for one that is not words. */
function readerFor(e: Entry | undefined, name: string): CardOf['read'] {
  const ext = e ? getExt(e) : '';
  if (!e || e.rawBytes > READ_MB * 1024 * 1024) return undefined;
  if (isMarkdownExt(ext)) return cardFacts;
  if (ext === 'csv' || ext === 'tsv') return t => tableFacts(t, name);
  if (ext === 'json' || ext === 'jsonl' || ext === 'ndjson') return t => jsonFacts(t, name);
  return SCRIPTS.has(ext) ? t => scriptFacts(t, name) : undefined;
}

function cardFor(f: Found, link: HTMLElement): HTMLElement {
  const name = f.path.split('/').filter(Boolean).pop() ?? f.path;
  if (f.matches) return folderCard(link.textContent ?? name, f.path, f.matches.entries, `${f.matches.entries.length} files`);
  if (f.isDir) {
    const el = folderCard(name, f.path, []);
    void listDir(f.path).then(all => { if (all) el.replaceChildren(...folderCard(name, f.path, all).childNodes); });
    return el;
  }
  const e = f.entry, ext = e ? getExt(e) : '';
  const about = [e && e.rawBytes >= 0 ? fmtSize(e.rawBytes) : '', e && Number.isFinite(e.dateMs) ? whenText(e.dateMs) : ''].filter(Boolean).join(' · ');
  return fileCard({ badge: ext || 'file', name, path: f.path, url: fileHref(f.path), read: readerFor(e, name), foot: about || name, picture: PICTURES.has(ext) }, link);
}

function linkSpan(code: HTMLElement, f: Found): void {
  if (!code.isConnected || code.closest('a')) return;
  const a = document.createElement('a');
  a.className = 'fe-ref';
  a.href = fileHref(f.path) + (f.line ? `#L${f.line}` : '');
  a.dataset.kind = f.isDir ? 'folder' : 'file';
  a.setAttribute('aria-label', `${code.textContent}, ${f.path}`);
  code.replaceWith(a);
  a.append(code);
  hoverCard(a, () => cardFor(f, a), { place: 'below', align: 'start' });
}

const looked = new WeakSet<HTMLElement>();
const blockOf = (el: Element) => el.closest('td, th, li, p, dd, dt, h1, h2, h3, h4, h5, h6');

/** Link the paths in every document on the page that says where it is from. */
export function linkDocPaths(): void {
  const claude = claudeRoot();
  document.querySelectorAll<HTMLElement>('.fe-md[data-md-base]').forEach(md => {
    const spans = [...md.querySelectorAll<HTMLElement>('code')].filter(c => !looked.has(c) && !c.closest('pre, a')).slice(0, MOST);
    if (!spans.length) return;
    spans.forEach(c => looked.add(c));
    const from = placeOf(md.dataset.mdBase!)?.path;
    // References between the files of ~/.claude have a reader of their own.
    const paths = spans.filter(c => writtenPath(c.textContent ?? '') && !(claude && refOf(c.textContent ?? '', new Set())));
    if (!from || !paths.length) return;
    const home = /^\/(?:Users|home)\/[^/]+/.exec(from)?.[0] ?? '';
    const reader = new PathReader(from.replace(/[^/]*$/, ''), home, listDir);
    void (async () => {
      let before: { block: Element | null; found: Found | null } = { block: null, found: null };
      for (const c of paths) {
        const block = blockOf(c), found = await reader.find(c.textContent ?? '', block === before.block ? before.found : null);
        if (found) linkSpan(c, found);
        before = { block, found: found ?? (block === before.block ? before.found : null) };
      }
    })();
  });
}
