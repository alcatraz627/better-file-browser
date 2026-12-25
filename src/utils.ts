import type { Entry, Settings } from './types';

export function esc(s: unknown): string {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Where a file's address starts: file:// in the extension, or the phone
// server's own origin when bfb runs as a web page (web.ts sets it first).
let base = 'file://';
export const fileBase = (): string => base;
export function setFileBase(b: string): void { base = b.replace(/\/$/, ''); }
/** Whether an address is a file's or folder's own address in this page's world. */
export const isFileUrl = (u: string): boolean => u.startsWith(base + '/');

// A file's address with each path segment encoded, so a # or ? in a name is not
// read as a fragment or query when the browser follows the anchor.
export function fileHref(path: string): string {
  return base + path.split('/').map(encodeURIComponent).join('/');
}

/** Office files that are zips of parts, and all the ones shown to read (native/office.py). */
export const PACKED_OFFICE_EXTS = new Set(['docx', 'xlsx', 'pptx', 'docm', 'xlsm', 'odt', 'ods', 'odp', 'pages', 'numbers', 'key']);
export const OFFICE_EXTS = new Set([...PACKED_OFFICE_EXTS, 'xls', 'doc', 'ppt', 'rtf']);

/** Files the notes host opens for bfb: Office files, zips by any name, then what bsdtar reads (native/file_peek.py). */
export const ARCHIVE_EXTS = new Set([...OFFICE_EXTS, 'zip', 'jar', 'war', 'apk', 'aab', 'ipa', 'crx', 'xpi', 'whl', 'vsix', 'nupkg', 'epub',
  'tar', 'tgz', 'tbz', 'txz', 'gz', 'bz2', 'xz', 'pkg', 'xar', '7z', 'rar', 'iso', 'deb', 'rpm', 'cpio']);

/** Markdown by any of its names: drawn as a page, and takes comments on its words. */
export const MARKDOWN_EXTS = new Set(['md', 'mdx', 'markdown']);
export const isMarkdownExt = (ext: string) => MARKDOWN_EXTS.has(ext.toLowerCase());

// Chrome downloads these instead of showing them, so the explorer opens them
// inside their folder's page (folder/#view=name) and renders them there.
export const DOWNLOAD_EXTS = new Set(['yaml', 'yml', 'sql', 'csv', 'tsv', 'xml', ...ARCHIVE_EXTS]);

/** The address that shows a file in the explorer: its own URL, or its folder's view route for a download type. */
export function pageHref(href: string): string {
  if (!/^[a-z]+:/i.test(href) && typeof location !== 'undefined') { try { href = new URL(href, location.href).href; } catch { /* keep as is */ } }
  if (!isFileUrl(href)) return href;
  const m = href.match(/^([^?#]*\/)([^/?#]+)$/);
  if (!m || !m[2].includes('.')) return href;
  return DOWNLOAD_EXTS.has(m[2].split('.').pop()!.toLowerCase()) ? `${m[1]}#view=${m[2].replace(/&/g, '%26')}` : href;
}

// What follows the # of an address: a spot in the file (#L42, #c=<comment>, #comments, #ask=<chat>), and for a file
// shown through its folder the view route first, with the spot after it (#view=a.csv&L=42, #view=a.csv&ask=<chat>).
const SPOT = /&(?=L=\d|c=|ask=|comments$)/;
const cut = (hash: string): [string, string] => {
  if (!hash.startsWith('#view=')) return ['', hash];
  const at = hash.search(SPOT);
  return at < 0 ? [hash, ''] : [hash.slice(0, at), hash.slice(at + 1)];
};
/** The file a folder's address shows through the view route, encoded as it stands there; '' when there is none. */
export const viewOf = (hash: string): string => cut(hash)[0].slice(6);
/** The spot an address names, written the plain way whichever route it came by: '#L42', '#ask=<chat>', or ''. */
export function spotOf(hash: string): string {
  const [view, spot] = cut(hash);
  return view ? spot && '#' + spot.replace(/^L=/, 'L') : spot;
}
/** An address with its spot replaced by this one; the view route stays. */
export function withSpot(address: string, spot: string): string {
  const at = address.indexOf('#'), [view] = cut(at < 0 ? '' : address.slice(at)), base = at < 0 ? address : address.slice(0, at);
  return base + (view ? view + (spot && '&' + spot.slice(1).replace(/^L(?=\d)/, 'L=')) : spot);
}

export function fmtSize(b: number): string {
  if (b < 0 || b === 0) return '—';
  if (b < 1024)         return b + ' B';
  if (b < 1048576)      return (b / 1024).toFixed(1) + ' KB';
  if (b < 1073741824)   return (b / 1048576).toFixed(1) + ' MB';
  return (b / 1073741824).toFixed(2) + ' GB';
}

// Format a modified-date for display. Prefers the unambiguous epoch (dateMs);
// the raw listing string is a last-resort fallback only, because Chrome renders
// it locale-formatted (e.g. "12/06/2026") which new Date() misreads as MM/DD.
export function fmtDate(dateMs: number, settings?: Pick<Settings, 'dateFormat'>, rawFallback = ''): string {
  let d: Date | null = null;
  if (Number.isFinite(dateMs)) {
    d = new Date(dateMs);
  } else if (rawFallback) {
    const p = new Date(rawFallback);
    if (!isNaN(p.getTime())) d = p;
  }
  if (!d || isNaN(d.getTime())) return rawFallback || '—';
  // A file touched today shows when, since the date alone says nothing new.
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return `Today ${TIME_FMT.format(d)}`;
  return DATE_FMT[settings?.dateFormat === 'full' ? 'full' : 'short'].format(d);
}
const TIME_FMT = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });

/** A moment as a person says it, tersely: "Today 16:23", "Yesterday 09:05",
 *  "Mon 14:02" within the week, "Oct 12 14:02" this year, "Oct 12 2025" before.
 *  Takes epoch ms or any date string; empty when it cannot be read. */
export function whenText(at: number | string, now = new Date()): string {
  const d = new Date(typeof at === 'string' ? Date.parse(at) : at);
  if (isNaN(d.getTime())) return '';
  const t = TIME_FMT.format(d);
  const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round((day(now) - day(d)) / 86400000);
  if (days === 0) return `Today ${t}`;
  if (days === 1) return `Yesterday ${t}`;
  if (days > 1 && days < 7) return `${WEEKDAY_FMT.format(d)} ${t}`;
  if (d.getFullYear() === now.getFullYear()) return `${MONTH_DAY_FMT.format(d)} ${t}`;
  return `${MONTH_DAY_FMT.format(d)} ${d.getFullYear()}`;
}
const WEEKDAY_FMT = new Intl.DateTimeFormat('en-US', { weekday: 'short' });
const MONTH_DAY_FMT = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
/** A value that is a full ISO timestamp ("2026-10-27T16:23:00Z"), as front matter and agents write them. */
export const isIsoStamp = (v: string): boolean => /^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/.test(v.trim());
// Built once: a formatter per call cost about 0.1 ms a row, most of a big folder's first draw.
const DATE_FMT = {
  short: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  full: new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
};

// A file type's name in words, the one place the listing, the preview header
// and the file bar all read it from.
const KINDS: Record<string, string> = {
  md: 'Markdown', mdx: 'MDX', txt: 'Text', log: 'Log', json: 'JSON', jsonl: 'JSON Lines', ndjson: 'JSON Lines', jsonc: 'JSON',
  yaml: 'YAML', yml: 'YAML', toml: 'TOML', xml: 'XML', csv: 'CSV', tsv: 'TSV', sql: 'SQL', html: 'HTML', htm: 'HTML',
  css: 'CSS', scss: 'SCSS', js: 'JavaScript', mjs: 'JavaScript', cjs: 'JavaScript', ts: 'TypeScript', tsx: 'TypeScript',
  jsx: 'JavaScript', py: 'Python', rb: 'Ruby', go: 'Go', rs: 'Rust', java: 'Java', kt: 'Kotlin', swift: 'Swift',
  c: 'C', h: 'C header', cpp: 'C++', cs: 'C#', php: 'PHP', sh: 'Shell', bash: 'Shell', zsh: 'Shell', fish: 'Shell',
  env: 'Env', ini: 'INI', conf: 'Config', diff: 'Diff', patch: 'Patch', svg: 'SVG', proto: 'Protobuf', graphql: 'GraphQL',
  png: 'PNG image', jpg: 'JPEG image', jpeg: 'JPEG image', gif: 'GIF image', webp: 'WebP image', heic: 'HEIC image',
  ico: 'Icon', pdf: 'PDF', zip: 'ZIP archive', gz: 'Gzip archive', tar: 'Tar archive', dmg: 'Disk image',
  docx: 'Word', doc: 'Word', xlsx: 'Excel', xls: 'Excel', pptx: 'PowerPoint', ppt: 'PowerPoint', pages: 'Pages', numbers: 'Numbers', key: 'Keynote', rtf: 'Rich text', ipynb: 'Notebook',
  mp4: 'Video', mov: 'Video', mp3: 'Audio', wav: 'Audio', makefile: 'Makefile', dockerfile: 'Dockerfile', gitignore: 'Git ignore',
};
export const kindName = (ext: string): string => KINDS[ext.toLowerCase()] ?? (ext ? `${ext.toUpperCase()} file` : 'File');

export function fmtType(e: Entry): string {
  if (e.isParent) return '';
  if (e.isDir)    return 'Folder';
  return kindName(getExt(e));
}

const DOTFILE_KINDS = new Set(['env', 'gitignore', 'dockerignore', 'npmrc', 'editorconfig']);

export function getExt(e: Entry): string {
  if (e.isDir || e.isParent) return '';
  const bare = e.name.split('/').pop()!.toLowerCase();
  if (['dockerfile', 'containerfile', 'makefile', 'gitignore'].includes(bare)) return bare;
  // A dotfile's name is not an extension (.DS_Store is not a "DS_STORE file"),
  // except the few whose name says what they hold.
  if (bare.startsWith('.') && bare.indexOf('.', 1) === -1) return DOTFILE_KINDS.has(bare.slice(1)) ? bare.slice(1) : '';
  const ext = bare.includes('.') ? bare.split('.').pop()! : '';
  return ext.length > 10 ? '' : ext;   // a long tail after a dot is part of the name
}

/** Absolute path of an entry within rawPath (dirs get a trailing slash). */
export function fullPath(rawPath: string, e: Pick<Entry, 'name' | 'isDir'>): string {
  return rawPath.replace(/\/$/, '') + '/' + e.name + (e.isDir ? '/' : '');
}

/** Copy text to the clipboard. Resolves to whether it worked, and never throws.
    A phone opens these pages over plain http, where the browser has no `navigator.clipboard` at all, so the older way stands in. */
export async function copyToClipboard(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { return copyOldWay(text); }
}
function copyOldWay(text: string): boolean {
  const from = document.activeElement as HTMLElement | null;
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';   // in view, so the page does not scroll to it
  // Everything outside an open dialog is inert, and an inert box cannot be selected.
  (document.querySelector('dialog:modal') ?? document.body).append(ta);
  try { ta.select(); return document.execCommand('copy'); } catch { return false; } finally { ta.remove(); from?.focus?.({ preventScroll: true }); }
}

/// A long title cut in two so one line can keep both ends: the head takes the ellipsis, the tail stays whole.
export function splitMiddle(text: string, tail = 10): { head: string; tail: string } {
  const chars = Array.from(text);
  if (chars.length <= tail + 6) return { head: text, tail: '' };
  return { head: chars.slice(0, chars.length - tail).join(''), tail: chars.slice(chars.length - tail).join('') };
}

/// The one-line, middle-truncated title markup; CSS (.fe-mid) does the cutting at whatever width the row has.
export function midHtml(text: string): string {
  const { head, tail } = splitMiddle(text);
  return `<span class="fe-mid"><span class="fe-mid-h">${esc(head)}</span>${tail ? `<span class="fe-mid-t">${esc(tail)}</span>` : ''}</span>`;
}
