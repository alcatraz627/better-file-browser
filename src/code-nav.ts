// Finding your way around a code file: click a name to see where it comes from
// and where the file uses it, list the file's symbols, and give every line an
// address. What a name means is read by symbols.ts; which file an import is,
// by module-paths.ts (docs/plan/symbol-lookup.md).
import { parseListing } from './parse';
import { addPaletteSource } from './commands';
import { UI_ICON } from './control-icons';
import { fetchFileText } from './file-fetch';
import { openLayer, type Layer } from './layer';
import { modulePaths, type Files } from './module-paths';
import { markPlace } from './nav';
import { highlightCode } from './renderers';
import { scan, codeLang, defsFor, docFor, isReserved, type Def, type Import, type Scan, type SymbolKind } from './symbols';
import { esc, fileHref, pageHref } from './utils';

/** The end of an address that lands on a line: `#L42`, or `&L=42` where the address already names the file after its `#`. */
export const lineHash = (path: string, line: number) => (pageHref(fileHref(path)).includes('#view=') ? `&L=${line}` : `#L${line}`);
/** The line, or the first and last line, an address asks for. */
export function lineFrom(hash: string): [number, number] | null {
  const m = /(?:^#L|&L=)(\d+)(?:-L?(\d+))?$/.exec(hash);
  return m ? [Number(m[1]), Number(m[2] ?? m[1])] : null;
}

export interface CodeNavParts {
  page: HTMLElement;
  path: string;
  ext: string;
  text(): string;
  /** Open another file at a line. */
  open(path: string, line: number): void;
}
export interface CodeNav {
  /** Read the file again and fill the symbol list; returns how many it has. */
  draw(toc: HTMLElement): number;
  /** Mark the symbol being read. */
  spy(toc: HTMLElement): void;
  /** Go to a line and light it, and everything to `last`; false when the page has no such line. */
  goLine(line: number, last?: number, mark?: boolean): boolean;
}

const KIND: Record<SymbolKind, [string, string]> = {
  function: ['f', 'Function'], class: ['C', 'Class'], interface: ['I', 'Interface'], type: ['T', 'Type'], enum: ['E', 'Enum'],
  const: ['c', 'Constant'], method: ['m', 'Method'], field: ['p', 'Field'], param: ['a', 'Parameter'], local: ['v', 'Variable'],
};
const badge = (k: SymbolKind) => `<i class="fe-sym-k" data-k="${k}" title="${KIND[k][1]}">${KIND[k][0]}</i>`;
const HOVER = 'bfb-sym-hover', USES = 'bfb-sym-uses';
const MAX_USES = 80;
/** Rows the symbol list draws; a generated file can hold a hundred thousand, and every one would slow each key while editing. */
const MAX_LISTED = 1500;

const disk: Files = {
  text: p => fetchFileText(fileHref(p)).catch(() => null),
  list: async d => {
    const url = fileHref(d);
    try { return parseListing(await fetchFileText(url), url).filter(e => !e.isParent).map(e => e.name + (e.isDir ? '/' : '')); } catch { return null; }
  },
};

export function mountCodeNav(p: CodeNavParts): CodeNav | null {
  const lang = codeLang(p.ext);
  if (!lang) return null;
  const { page } = p;
  let s: Scan | null = null;
  let src = '', lines: string[] = [], starts: number[] = [];
  let modules: ReturnType<typeof modulePaths> | null = null;
  const highlights = typeof CSS !== 'undefined' && 'highlights' in CSS && typeof Highlight !== 'undefined';
  const lineEl = (n: number) => page.querySelector<HTMLElement>(`.fe-cl-blk:nth-of-type(${Math.ceil(n / 200)}) > .fe-cl:nth-child(${(n - 1) % 200 + 1})`);

  type Word = Scan['words'][number];
  const isMember = (at: number) => src[at - 1] === '.' && src[at - 2] !== '.';
  /** What a word on the page refers to: definitions here, or an import. Null when neither is known. */
  function meaning(w: Word): { defs: Def[]; from: Import | null; orig: string } | null {
    if (!s) return null;
    const member = isMember(w.at);
    if (member) {
      // "path.join", where path is a whole module: join is looked for there.
      const before = s.words.find(x => x.at + x.name.length === w.at - 1 - (src[w.at - 2] === '?' ? 1 : 0));
      const ns = before && !isMember(before.at) ? s.imports.find(i => i.name === before.name && i.orig === '*') : undefined;
      if (ns) return { defs: [], from: ns, orig: w.name };
    }
    const defs = defsFor(s, w.name, w.at, member);
    if (defs.length) return { defs, from: null, orig: '' };
    const from = member || isReserved(w.name, lang!) ? undefined : s.imports.find(i => i.name === w.name);
    return from ? { defs: [], from, orig: from.orig } : null;
  }
  const usesOf = (w: Word, m: { defs: Def[]; from: Import | null }) => s!.words.filter(x => {
    if (x.name !== w.name) return false;
    if (x.at === w.at) return true;
    const other = meaning(x);
    return m.from ? other?.from === m.from : !!other && other.defs.some(d => m.defs.some(e => e.at === d.at));
  });

  // The word under the pointer, when the pointer is really on it.
  function wordAt(x: number, y: number): Word | null {
    const doc = document as Document & { caretPositionFromPoint?(x: number, y: number): { offsetNode: Node; offset: number } | null };
    const c = doc.caretPositionFromPoint?.(x, y) ?? (r => r && { offsetNode: r.startContainer, offset: r.startOffset })(document.caretRangeFromPoint?.(x, y));
    const row = c && (c.offsetNode.parentElement)?.closest<HTMLElement>('.fe-cl-t');
    if (!s || !row || !page.contains(row)) return null;
    const line = Number(row.previousElementSibling?.textContent);
    const r = document.createRange();
    r.setStart(row, 0); r.setEnd(c.offsetNode, c.offset);
    const at = starts[line - 1] + r.toString().length;
    const w = s.words.find(v => v.line === line && v.at <= at && at <= v.at + v.name.length);
    if (!w) return null;
    const box = rangeOf(w)?.getBoundingClientRect();
    return box && x >= box.left - 1 && x <= box.right + 1 && y >= box.top && y <= box.bottom ? w : null;
  }
  function rangeOf(w: Word): Range | null {
    const row = lineEl(w.line)?.querySelector<HTMLElement>('.fe-cl-t');
    if (!row) return null;
    const r = document.createRange();
    const from = w.at - starts[w.line - 1], to = from + w.name.length;
    const walk = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    let seen = 0, set = false;
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const len = n.nodeValue!.length;
      if (!set && from < seen + len) { r.setStart(n, from - seen); set = true; }
      if (set && to <= seen + len) { r.setEnd(n, to - seen); return r; }
      seen += len;
    }
    return null;
  }

  let hover: Word | null = null, frame = 0;
  const setHover = (w: Word | null) => {
    if (w === hover) return;
    hover = w;
    page.classList.toggle('fe-sym-on', !!w);
    const r = w && rangeOf(w);
    if (highlights) { if (r) CSS.highlights.set(HOVER, new Highlight(r)); else CSS.highlights.delete(HOVER); }
  };
  page.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || e.buttons) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => { const w = wordAt(e.clientX, e.clientY); setHover(w && meaning(w) ? w : null); });
  });
  page.addEventListener('pointerleave', () => { cancelAnimationFrame(frame); setHover(null); });

  let card: Layer | null = null;
  page.addEventListener('click', e => {
    const num = (e.target as Element).closest<HTMLElement>('.fe-cl-n');
    if (num) { goLine(Number(num.textContent), undefined, true); return; }
    // A drag or a double click selects text; only a plain click asks about a name.
    if (e.button || e.detail > 1 || e.metaKey || e.altKey || e.shiftKey || getSelection()?.toString()) return;
    const w = wordAt(e.clientX, e.clientY), m = w && meaning(w);
    if (w && m) showCard(w, m);
  });

  const codeLine = (text: string, ext: string) => highlightCode(text.trim().slice(0, 160), ext);
  const defRow = (path: string, line: number, text: string, kind: SymbolKind, ext: string, doc: string, where: string) =>
    `<div class="row fe-ctx-item fe-sym-def" data-path="${esc(path)}" data-line="${line}" title="${esc(path)}">
      <span class="fe-sym-tx"><span class="fe-sym-where">${badge(kind)}${esc(where)}<b>:${line}</b></span><code>${codeLine(text, ext)}</code>${doc ? `<span class="fe-sym-doc">${esc(doc)}</span>` : ''}</span></div>`;
  const short = (path: string) => {
    const dir = p.path.slice(0, p.path.lastIndexOf('/') + 1);
    if (path.startsWith(dir)) return path.slice(dir.length);
    const pkg = path.lastIndexOf('/node_modules/');
    if (pkg >= 0) return path.slice(pkg + 14);
    return path.split('/').slice(-3).join('/');
  };

  function showCard(w: Word, m: NonNullable<ReturnType<typeof meaning>>): void {
    const uses = usesOf(w, m), here = m.defs.filter(d => d.at !== w.at);
    const kind = m.defs[0]?.kind;
    const el = document.createElement('div');
    el.className = 'fe-ctx fe-sym-card';
    const doc = (d: Def) => docFor(src, d, p.ext);
    el.innerHTML = `<div class="fe-sym-head">${kind ? badge(kind) : ''}<b>${esc(w.name)}</b><span class="fe-sym-sub">${kind ? `${KIND[kind][1]}${m.defs[0].owner ? ` of ${esc(m.defs[0].owner)}` : ''}` : `from ${esc(m.from!.module)}`}</span></div>
      <div class="fe-sym-defs">${m.from ? '<div class="fe-hint fe-sym-wait">Finding where it is defined…</div>'
        : here.length ? here.map(d => defRow(p.path, d.line, lines[d.line - 1], d.kind, p.ext, doc(d), 'This file')).join('')
        : m.defs[0] && doc(m.defs[0]) ? `<div class="fe-sym-doc alone">${esc(doc(m.defs[0]))}</div>` : ''}</div>
      <div class="fe-sym-h">${uses.length} ${uses.length === 1 ? 'place' : 'places'} in this file</div>
      <div class="fe-sym-uses">${uses.slice(0, MAX_USES).map(u => `<div class="row fe-ctx-item" data-line="${u.line}"${u.at === w.at ? ' data-here' : ''}><span class="fe-sym-n">${u.line}</span><code>${codeLine(lines[u.line - 1], p.ext)}</code></div>`).join('')}${uses.length > MAX_USES ? `<div class="fe-hint">${uses.length - MAX_USES} more</div>` : ''}</div>`;
    el.addEventListener('click', e => {
      const row = (e.target as Element).closest<HTMLElement>('.fe-ctx-item');
      if (!row) return;
      const path = row.dataset.path ?? p.path, line = Number(row.dataset.line);
      card?.close('pick');
      if (path === p.path) goLine(line, undefined, true); else p.open(path, line);
    });
    const r = rangeOf(w)?.getBoundingClientRect();
    if (highlights) CSS.highlights.set(USES, new Highlight(...uses.slice(0, 500).map(rangeOf).filter((x): x is Range => !!x)));
    const mine = card = openLayer(el, { kind: 'popover', place: 'point', point: { x: r?.left ?? 0, y: (r?.bottom ?? 0) + 4 }, origin: page, role: 'menu', label: `About ${w.name}`,
      onClose: () => { if (highlights) CSS.highlights.delete(USES); card = null; } });
    (el.querySelector('.fe-sym-defs .fe-ctx-item') ?? el.querySelector('[data-here]'))?.classList.add('kb');
    if (!m.from) return;
    modules ??= modulePaths(disk);
    void modules.find(p.path, m.from.module, m.orig).catch(() => null).then(hit => {
      if (card !== mine) return;
      const box = el.querySelector<HTMLElement>('.fe-sym-defs')!;
      if (!hit) box.innerHTML = '<div class="fe-hint">Not found in this project</div>';
      else {
        const ext = hit.path.split('.').pop()!, text = hit.text.split('\n');
        box.innerHTML = hit.def ? defRow(hit.path, hit.def.line, text[hit.def.line - 1] ?? '', hit.def.kind, ext, docFor(hit.text, hit.def, ext), short(hit.path))
          : `<div class="row fe-ctx-item fe-sym-def" data-path="${esc(hit.path)}" data-line="1" title="${esc(hit.path)}"><span class="fe-sym-tx"><span class="fe-sym-where">${UI_ICON.file}${esc(short(hit.path))}</span><span class="fe-sym-doc">${m.orig === '*' ? 'The whole module' : `The file it comes from; ${esc(w.name)} is not defined in it by name`}</span></span></div>`;
        if (!el.querySelector('.kb:not([data-here])')) { el.querySelector('.kb')?.classList.remove('kb'); box.querySelector('.fe-ctx-item')?.classList.add('kb'); }
      }
      mine.place();
    });
  }

  function goLine(line: number, last = line, mark = false): boolean {
    const el = lineEl(line);
    if (!el) return false;
    page.querySelectorAll('.fe-cl.at').forEach(x => x.classList.remove('at'));
    for (let n = line; n <= Math.min(last, line + 2000); n++) lineEl(n)?.classList.add('at');
    const r = el.getBoundingClientRect(), b = page.getBoundingClientRect();
    // A line already comfortably in view stays where it is.
    if (r.top < b.top + 40 || r.bottom > b.bottom - 60) el.scrollIntoView({ block: 'center' });
    if (mark) {
      const now = location.hash.startsWith('#view=') ? location.hash.replace(/&L=[\d-]+$/, '') + `&L=${line}` : `#L${line}`;
      markPlace(now);
    }
    return true;
  }

  const listed = () => (s?.defs ?? []).filter(d => d.top || (d.owner && d.kind === 'method'));
  addPaletteSource(() => listed().slice(0, 400).map(d => ({
    title: d.name, sub: `${KIND[d.kind][1].toLowerCase()}${d.owner ? ` of ${d.owner}` : ''} · line ${d.line}`, group: 'Symbols', tab: 'here' as const, icon: UI_ICON.fmtCode,
    run: () => { goLine(d.line, undefined, true); },
  })));

  return {
    goLine,
    draw(toc) {
      src = p.text();
      lines = src.split('\n');
      starts = []; let at = 0;
      for (const l of lines) { starts.push(at); at += l.length + 1; }
      hover = null; page.classList.remove('fe-sym-on');
      s = scan(src, p.ext);
      const list = listed();
      toc.innerHTML = list.slice(0, MAX_LISTED).map(d => `<a href="${esc(pageHref(fileHref(p.path)) + lineHash(p.path, d.line))}" class="row fe-sym${d.owner ? ' in' : ''}" data-line="${d.line}" title="${KIND[d.kind][1]}${d.owner ? ` of ${esc(d.owner)}` : ''}, line ${d.line}">${badge(d.kind)}<span>${esc(d.name)}</span></a>`).join('') + (list.length > MAX_LISTED ? `<div class="fe-hint">${(list.length - MAX_LISTED).toLocaleString()} more</div>` : '');
      return list.length;
    },
    spy(toc) {
      const box = page.getBoundingClientRect();
      const row = document.elementFromPoint(box.left + 12, box.top + 60)?.closest('.fe-cl');
      const line = Number(row?.querySelector('.fe-cl-n')?.textContent || 1);
      let on: HTMLElement | null = null;
      for (const a of toc.querySelectorAll<HTMLElement>('a[data-line]')) { a.classList.remove('on'); if (Number(a.dataset.line) <= line) on = a; }
      on?.classList.add('on');
      if (on && (on.offsetTop < toc.scrollTop || on.offsetTop + on.offsetHeight > toc.scrollTop + toc.clientHeight)) toc.scrollTop = on.offsetTop - toc.clientHeight / 3;
    },
  };
}
