// What is inside an archive, to look around in: its folders and files at the
// left with their sizes, and the one picked at the right. Word, Excel and
// Android files are zips, so they open here too. A file nobody can read shows
// the words found in it and its first bytes.
import { UI_ICON } from './control-icons';
import { emptyHtml } from './empty-state';
import { errorText } from './errors';
import { renderFile } from './formats';
import { DISCLOSE, IMG_EXTS, icoFolder, icoPath } from './icons';
import { rovingFocus } from './layer';
import { notes, type ArchiveEntry } from './notes';
import { sniffBinary } from './renderers';
import { esc, fmtSize } from './utils';

/** What kind of thing this is and where its interesting part lives. */
const ABOUT: [RegExp, string][] = [
  [/^docx|^docm/, 'A zip of XML. The text is word/document.xml, pictures are in word/media.'],
  [/^xlsx|^xlsm/, 'A zip of XML. Each sheet is in xl/worksheets, shared text in xl/sharedStrings.xml.'],
  [/^pptx/, 'A zip of XML. Each slide is in ppt/slides, pictures in ppt/media.'],
  [/^od[tsp]/, 'A zip of XML. The text is content.xml.'],
  [/^apk|^aab/, 'A zip. classes.dex is the code, res the layouts and pictures, AndroidManifest.xml the permissions.'],
  [/^ipa/, 'A zip. The app is the folder in Payload.'],
  [/^jar|^war/, 'A zip of compiled Java classes. META-INF/MANIFEST.MF names the one that starts.'],
  [/^crx|^xpi|^vsix/, 'A zip. manifest.json or package.json says what it adds.'],
  [/^epub/, 'A zip of web pages. The .opf file lists them in order.'],
  [/^whl/, 'A zip of Python files. METADATA names what it needs.'],
  [/^pkg|^xar/, 'A macOS installer. Distribution says what it asks, each .pkg folder holds a Payload.'],
  [/^deb/, 'An ar file. control.tar is about the package, data.tar is what it installs.'],
];
/** What to open first, by how much it says about the rest. */
const FIRST = [/^word\/document\.xml$/, /^xl\/workbook\.xml$/, /^ppt\/presentation\.xml$/, /^content\.xml$/, /^AndroidManifest\.xml$/, /^META-INF\/MANIFEST\.MF$/, /^Distribution$/, /^(package|manifest)\.json$/, /\.opf$/, /^[^/]*\/?readme(\.\w+)?$/i];
const ROWS_MAX = 2000, STRINGS_MAX = 300, HEX_ROWS = 64;

const extOf = (name: string) => /\.([^./]+)$/.exec(name)?.[1].toLowerCase() ?? '';
export const bytesOf = (base64: string): Uint8Array => Uint8Array.from(atob(base64), c => c.charCodeAt(0));

/** XML kept on one line, with a line for each element. Text stays with the tags around it. */
export function layXml(text: string): string {
  if (text.length > 1_500_000 || (text.match(/\n/g)?.length ?? 0) > text.length / 400) return text;
  let depth = 0;
  return text.replace(/>\s*</g, '>\n<').split('\n').map(l => {
    if (/^<\//.test(l)) depth = Math.max(0, depth - 1);
    const out = '  '.repeat(depth) + l;
    if (/^<[^!?/]/.test(l) && !/\/>$/.test(l) && !/<\/[^<>]+>$/.test(l)) depth++;
    return out;
  }).join('\n');
}

/** Runs of readable text in a binary file, plain or two bytes a letter as Windows and Android write it. */
export function stringsIn(bytes: Uint8Array, min = 6): string[] {
  const found = new Set<string>();
  for (const step of [1, 2]) for (let start = 0; start < step; start++) {
    let run = '';
    for (let i = start; i <= bytes.length; i += step) {
      const c = bytes[i];
      if (c >= 32 && c < 127 && (step === 1 || bytes[i + 1] === 0)) { run += String.fromCharCode(c); continue; }
      if (run.length >= min) found.add(run);
      run = '';
      if (found.size >= STRINGS_MAX) return [...found];
    }
  }
  return [...found];
}

/** The bytes sixteen to a row: where, what, and what they spell. */
export function hexRows(bytes: Uint8Array, rows = HEX_ROWS): string {
  const out: string[] = [];
  for (let at = 0; at < bytes.length && out.length < rows; at += 16) {
    const part = [...bytes.subarray(at, at + 16)];
    out.push(`${at.toString(16).padStart(6, '0')}  ${part.map(b => b.toString(16).padStart(2, '0')).join(' ').padEnd(47)}  ${part.map(b => b >= 32 && b < 127 ? String.fromCharCode(b) : '·').join('')}`);
  }
  return out.join('\n');
}

/** A file with no reader: the words in it, then its first bytes. */
export function bytesHtml(bytes: Uint8Array): string {
  const said = stringsIn(bytes);
  return `<div class="fe-hex">${said.length ? `<div class="sect" data-level="group">Text inside</div><pre class="fe-hex-s">${esc(said.join('\n'))}</pre>` : ''}`
    + `<div class="sect" data-level="group">First bytes</div><pre class="fe-hex-b">${esc(hexRows(bytes))}</pre></div>`;
}

interface Node { name: string; path: string; file?: ArchiveEntry; kids: Map<string, Node>; size: number; n: number }
/** The flat list of paths as folders, each with the size and number of files below it. */
export function treeOf(entries: ArchiveEntry[]): Node {
  const top: Node = { name: '', path: '', kids: new Map(), size: 0, n: 0 };
  for (const e of entries) {
    let at = top;
    const parts = e.name.split('/');
    if (!e.dir) { top.size += e.size; top.n++; }
    parts.forEach((part, i) => {
      let next = at.kids.get(part);
      if (!next) at.kids.set(part, next = { name: part, path: parts.slice(0, i + 1).join('/'), kids: new Map(), size: 0, n: 0 });
      if (!e.dir) { next.size += e.size; next.n++; }
      at = next;
    });
    if (!e.dir) at.file = e;
  }
  return top;
}

/** Draw the archive at `path` into `host`. Returns once its list is there. */
export async function mountArchive(host: HTMLElement, path: string): Promise<void> {
  host.innerHTML = emptyHtml('loading', 'Reading…');
  const still = () => host.isConnected && host.firstElementChild === box;
  const box = document.createElement('div');
  box.className = 'fe-ar';
  let got: Awaited<ReturnType<typeof notes.archive>>;
  const mark = host.firstElementChild;
  try { got = await notes.archive(path); }
  catch (err) { if (host.firstElementChild === mark) host.innerHTML = emptyHtml('failed', errorText(err, 'Opening it'), { icon: UI_ICON.file }); return; }
  if (host.firstElementChild !== mark) return;   // another file took the place meanwhile
  const ext = extOf(path), about = ABOUT.find(([re]) => re.test(ext))?.[1] ?? '';
  // macOS puts a shadow file beside each one it packs; they say nothing.
  const entries = got.entries.filter(e => !/(^|\/)(\._[^/]*|__MACOSX(\/.*)?)$/.test(e.name));
  const top = treeOf(entries);
  box.innerHTML = `<div class="fe-ar-side">
      <div class="fe-ar-h"><b>${top.n.toLocaleString('en')} file${top.n === 1 ? '' : 's'}</b>${top.size ? `<span>${fmtSize(top.size)} unpacked</span>` : ''}${got.capped ? '<span>first 20,000</span>' : ''}</div>
      ${top.n > 12 ? '<input type="search" class="tb" data-size="sm" data-lead="search" placeholder="Filter" spellcheck="false" autocomplete="off" aria-label="Filter the files inside">' : ''}
      <div class="fe-ar-list"></div>
      ${about ? `<p class="fe-ar-about">${esc(about)}</p>` : ''}
    </div><div class="fe-ar-main"></div>`;
  host.replaceChildren(box);
  const list = box.querySelector<HTMLElement>('.fe-ar-list')!, main = box.querySelector<HTMLElement>('.fe-ar-main')!, q = box.querySelector<HTMLInputElement>('input');

  // Folders start open while the whole list is short; a folder with one thing in it opens with it.
  const open = new Set<string>();
  const unfold = (n: Node) => { for (const k of n.kids.values()) if (k.kids.size) { open.add(k.path); unfold(k); } };
  const lone = (n: Node) => { const k = [...n.kids.values()]; if (k.length === 1 && k[0].kids.size) { open.add(k[0].path); lone(k[0]); } };
  if (top.n <= 40) unfold(top); else lone(top);
  let picked = '';
  const paint = () => {
    const words = (q?.value ?? '').trim().toLowerCase();
    const rows: string[] = [];
    const file = (n: Node, depth: number, name: string) =>
      `<button type="button" class="row fe-ar-row${n.path === picked ? ' on' : ''}" data-file="${esc(n.path)}" style="--depth:${depth}" title="${esc(n.path)}"><span class="fe-ar-chev"></span>${icoPath(n.path)}<span>${esc(name)}</span><em>${n.size ? fmtSize(n.size) : ''}</em></button>`;
    const add = (n: Node, depth: number) => {
      for (const k of [...n.kids.values()].sort((a, b) => Number(!a.kids.size) - Number(!b.kids.size) || a.name.localeCompare(b.name))) {
        if (rows.length > ROWS_MAX) return;
        if (k.file) { rows.push(file(k, depth, k.name)); continue; }
        const on = open.has(k.path);
        rows.push(`<button type="button" class="row fe-ar-row" data-dir="${esc(k.path)}" aria-expanded="${on}" style="--depth:${depth}" title="${esc(k.path)}"><span class="fe-ar-chev">${DISCLOSE}</span>${icoFolder(k.name)}<span>${esc(k.name)}</span><em>${k.n || ''}</em></button>`);
        if (on) add(k, depth + 1);
      }
    };
    if (words) for (const e of entries) { if (!e.dir && e.name.toLowerCase().includes(words)) rows.push(file({ name: e.name, path: e.name, kids: new Map(), size: e.size, n: 1 }, 0, e.name)); if (rows.length > ROWS_MAX) break; }
    else add(top, 0);
    list.innerHTML = rows.slice(0, ROWS_MAX).join('') + (rows.length > ROWS_MAX ? '<div class="fe-hint">More, with a filter</div>' : '') || emptyHtml('filtered', 'Nothing matches', { inline: true });
  };
  async function show(name: string): Promise<void> {
    picked = name;
    list.querySelectorAll<HTMLElement>('[data-file]').forEach(r => r.classList.toggle('on', r.dataset.file === name));
    const kind = extOf(name), head = `<div class="fe-ar-name"><b>${esc(name.split('/').pop()!)}</b><span>${esc(name)}</span></div>`;
    main.innerHTML = head + emptyHtml('loading', 'Reading…');
    let body: string;
    try {
      const f = await notes.archiveFile(path, name);
      if (picked !== name || !still()) return;
      const bytes = bytesOf(f.base64), text = new TextDecoder().decode(bytes);
      const cut = f.cut ? `<div class="notice fe-ql-note">The first ${fmtSize(bytes.length)} of ${fmtSize(f.size)}</div>` : '';
      if (IMG_EXTS.has(kind) && kind !== 'svg' && !f.cut) body = `<div class="fe-ar-pic"><img alt="" src="data:image/${kind === 'jpg' ? 'jpeg' : kind === 'ico' ? 'x-icon' : kind};base64,${f.base64}"></div>`;
      else if (bytes.length && sniffBinary(text)) body = cut + bytesHtml(bytes);
      // A page from inside is shown as its source: its own links lead nowhere here.
      else body = cut + renderFile(/^(xml|rels|opf|plist|xhtml|svg|vml|ncx)$/.test(kind) || /^\s*<\?xml/.test(text) ? layXml(text) : text, /^(md|html?|xhtml)$/.test(kind) ? 'xml' : /^\s*<\?xml/.test(text) ? 'xml' : kind, '', 'preview');
    } catch (err) { if (picked !== name || !still()) return; body = emptyHtml('failed', errorText(err, 'Reading it')); }
    main.innerHTML = head + body;
    main.scrollTop = 0;
  }
  list.addEventListener('click', e => {
    const row = (e.target as Element).closest<HTMLElement>('.fe-ar-row');
    if (!row) return;
    if (row.dataset.file) { void show(row.dataset.file); return; }
    const dir = row.dataset.dir!;
    if (!open.delete(dir)) open.add(dir);
    paint();
    list.querySelector<HTMLElement>(`[data-dir="${CSS.escape(dir)}"]`)?.focus({ preventScroll: true });
  });
  rovingFocus(list, '.fe-ar-row', { wrap: false });
  q?.addEventListener('input', paint);
  const first = FIRST.map(re => entries.find(e => !e.dir && re.test(e.name))).find(Boolean) ?? (top.n === 1 ? entries.find(e => !e.dir) : undefined);
  if (first) for (let cut = first.name.indexOf('/'); cut > 0; cut = first.name.indexOf('/', cut + 1)) open.add(first.name.slice(0, cut));
  paint();
  if (first) void show(first.name); else main.innerHTML = emptyHtml('empty', 'Pick a file');
}
