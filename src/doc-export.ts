// Taking a markdown document out of bfb. The Export menu on a file page saves
// the doc as a web page, a Word file, a PDF, one tall picture, or a zip with its
// pictures, or copies it with its formatting; and any table or code block on a
// page can be saved as an SVG or PNG picture (diagrams carry their own Download menu).
//
// Every export starts from a fresh render of the file, not the page on screen,
// so a doc view's extras (a directions doc's bar and pills, folded rows) stay
// out. A web page keeps the look it had in bfb (doc-page.ts); the others are
// dark ink on white. Diagrams come from the page, where they are already drawn.
import { renderFile } from './formats';
import { toDocx } from './docx';
import { esc } from './utils';
import { openLayer, type Layer } from './layer';
import { UI_ICON } from './control-icons';
import type { Toast } from './toast';
import { openSite } from './nav';
import { relativeHref, standalonePage, type PageDoc, type PageUse } from './doc-page';
import { docAndPictures } from './doc-zip';
import { zip } from './zip';
import { notes } from './notes';

type Format = 'copy' | 'gdoc' | FileFormat;
/** The formats that are a file of their own. */
export type FileFormat = 'html' | 'docx' | 'pdf' | 'png' | 'zip';
const FORMATS: { id: Format; label: string; hint: string; icon: string }[] = [
  { id: 'copy', label: 'Copy formatted', hint: 'Paste it into a mail, a chat or a document', icon: UI_ICON.copy },
  { id: 'gdoc', label: 'Google Doc', hint: 'Copies the doc and opens a new Google Doc to paste it into', icon: UI_ICON.external },
  { id: 'docx', label: 'Word document', hint: 'A .docx with real headings, lists and tables', icon: UI_ICON.file },
  { id: 'pdf', label: 'PDF', hint: 'Light pages with page numbers and an outline', icon: UI_ICON.export },
  { id: 'html', label: 'Web page', hint: 'One .html file that looks like this page', icon: UI_ICON.fmtCode },
  { id: 'png', label: 'Long picture', hint: 'The whole doc as one PNG', icon: UI_ICON.image },
  { id: 'zip', label: 'Zip with pictures', hint: 'The Markdown file and every picture it shows', icon: UI_ICON.archive },
];

/** Save a blob under a file name, through the browser's own download. */
export function saveBlob(blob: Blob, name: string): void {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// The styles a still copy of a diagram needs, read off the drawn one.
const SVG_PROPS = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'opacity', 'color', 'font-family', 'font-size', 'font-weight', 'font-style', 'line-height', 'background-color', 'border-radius', 'text-anchor', 'dominant-baseline', 'display', 'marker-end', 'marker-start', 'rx', 'ry',
  'text-align', 'align-items', 'justify-content', 'flex-direction', 'box-sizing', 'padding', 'margin', 'white-space', 'letter-spacing'];

/** A drawn diagram as a self-contained SVG: in dark ink on white, or with `ink` off in the colours it has now on nothing. */
export function diagramSvg(svg: SVGSVGElement, ink = true): { svg: string; w: number; h: number } {
  const host = svg.closest<HTMLElement>('.dl') ?? svg.parentElement!;
  if (ink) host.classList.add('fe-ink-light');
  try {
    const c = svg.cloneNode(true) as SVGSVGElement;
    const a = svg.querySelectorAll('*'), b = c.querySelectorAll('*');
    a.forEach((el, i) => { const cs = getComputedStyle(el); (b[i] as Element).setAttribute('style', SVG_PROPS.map(p => `${p}:${cs.getPropertyValue(p)}`).join(';')); });
    c.querySelectorAll('.dl-guides, .dl-ehit').forEach(n => n.remove());
    const vb = svg.viewBox.baseVal;
    const w = Math.round(vb?.width || svg.getBoundingClientRect().width), h = Math.round(vb?.height || svg.getBoundingClientRect().height);
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    c.setAttribute('width', String(w));
    c.setAttribute('height', String(h));
    c.removeAttribute('class');
    if (!ink) { c.removeAttribute('style'); return { svg: new XMLSerializer().serializeToString(c), w, h }; }
    c.style.cssText = 'background:#fff';
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    Object.entries({ x: vb?.x ?? 0, y: vb?.y ?? 0, width: w, height: h, fill: '#fff' }).forEach(([k, v]) => bg.setAttribute(k, String(v)));
    c.prepend(bg);
    return { svg: new XMLSerializer().serializeToString(c), w, h };
  } finally { host.classList.remove('fe-ink-light'); }
}

/** An SVG drawn onto a canvas at twice its size, as a PNG data URL. */
export function svgToPng(svg: string, w: number, h: number, scale = 2): Promise<string> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas');
      cv.width = Math.round(w * scale); cv.height = Math.round(h * scale);
      const ctx = cv.getContext('2d')!;
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0, w, h);
      try { res(cv.toDataURL('image/png')); } catch (e) { rej(e); }
    };
    img.onerror = () => rej(new Error('the picture would not draw'));
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
}

/** An image on the page as a PNG data URL, or null when the browser will not hand its pixels over. */
function imageData(img: HTMLImageElement): string | null {
  if (!img.complete || !img.naturalWidth) return null;
  try {
    const cv = document.createElement('canvas');
    cv.width = img.naturalWidth; cv.height = img.naturalHeight;
    cv.getContext('2d')!.drawImage(img, 0, 0);
    return cv.toDataURL('image/png');
  } catch { return null; }
}

interface Clean {
  root: HTMLElement;
  title: string;
  /** The doc's front matter, as written, for the exported page's header. */
  meta: [string, string][];
  diagrams: { el: HTMLElement; svg: string; w: number; h: number }[];
}

/** A fresh render of the file with the page's controls taken out and its diagrams drawn still. */
function cleanDoc(text: string, href: string, page: HTMLElement): Clean {
  const holder = document.createElement('div');
  holder.innerHTML = renderFile(text, 'md', href, 'page');
  const root = holder.querySelector<HTMLElement>('.fe-md') ?? holder;
  const meta: [string, string][] = [...root.querySelectorAll('.fe-md-fm dt')].map(dt => [dt.textContent?.trim() ?? '', dt.nextElementSibling?.textContent?.trim() ?? '']);
  root.querySelectorAll('.fe-md-fm, .fe-md-anchor, .fe-md-code-bar, .fe-col-rz, .fe-md-mermaid-source, button').forEach(n => n.remove());
  const live = [...page.querySelectorAll<HTMLElement>('.fe-md-mermaid')];
  const diagrams: Clean['diagrams'] = [];
  root.querySelectorAll<HTMLElement>('.fe-md-mermaid').forEach((el, i) => {
    const svg = live[i]?.querySelector<SVGSVGElement>('.dl-world > svg');
    if (svg) diagrams.push({ el, ...diagramSvg(svg) });
    else el.remove();
  });
  // Pictures the page already shows travel inside the file when the browser allows it.
  const shown = new Map([...page.querySelectorAll<HTMLImageElement>('.fe-md img')].map(i => [i.src, i]));
  root.querySelectorAll<HTMLImageElement>('img').forEach(img => {
    const src = img.src;
    const data = shown.get(src) && imageData(shown.get(src)!);
    if (data) { img.src = data; img.setAttribute('width', String(shown.get(src)!.naturalWidth)); img.setAttribute('height', String(shown.get(src)!.naturalHeight)); }
    else img.src = src;
  });
  const title = root.querySelector('h1')?.textContent?.trim() || decodeURIComponent(href.split('/').pop() || 'Document').replace(/\.\w+$/, '');
  return { root, title, meta, diagrams };
}

/** Strip the app's own markup so the HTML reads as a plain document. */
function plainHtml(root: HTMLElement, opts: { wrapTables?: boolean } = {}): string {
  root.querySelectorAll<HTMLElement>('.fe-md-code').forEach(box => {
    const pre = box.querySelector('pre');
    if (!pre) { box.remove(); return; }
    const out = document.createElement('pre');
    const code = document.createElement('code');
    code.innerHTML = pre.innerHTML;
    out.append(code);
    box.replaceWith(out);
  });
  root.querySelectorAll<HTMLElement>('.fe-md-l').forEach(l => l.replaceWith(...l.childNodes));
  root.querySelectorAll<HTMLElement>('.fe-md-tablewrap').forEach(w => {
    // On a phone a wide table scrolls inside its own box rather than widening the page.
    if (opts.wrapTables) { w.className = 'table-wrap'; w.removeAttribute('data-sl'); } else w.replaceWith(...w.childNodes);
  });
  root.querySelectorAll<HTMLElement>('*').forEach(el => {
    // A diagram's own styles are what draw it.
    if (el.closest('svg')) return;
    for (const a of [...el.attributes]) {
      if (a.name === 'class') {
        const keep = [...el.classList].filter(c => c.startsWith('tok-') || c === 'fe-task' || c === 'table-wrap' || c === 'anchor');
        if (keep.length) el.setAttribute('class', keep.join(' ')); else el.removeAttribute('class');
      } else if (a.name.startsWith('data-') || a.name === 'style' || a.name === 'title' && el.tagName !== 'ABBR') el.removeAttribute(a.name);
    }
  });
  return root.innerHTML;
}

/** A picture's bytes as a data URL, read by the worker since a page may not read a file's pixels; null when it cannot be had. */
function pictureData(src: string): Promise<string | null> {
  return new Promise(res => {
    try {
      chrome.runtime.sendMessage({ type: 'bfb-fetch-image', url: src }, (r?: { ok: boolean; base64?: string; type?: string }) =>
        res(!chrome.runtime.lastError && r?.ok && r.base64 ? `data:${r.type || 'image/png'};base64,${r.base64}` : null));
    } catch { res(null); }
  });
}

/** The doc as bfb draws it, whole and still: controls out, pictures in, links as they read from beside the file. */
async function styledDoc(text: string, href: string, page: HTMLElement, use: PageUse): Promise<PageDoc> {
  const holder = document.createElement('div');
  holder.innerHTML = renderFile(text, 'md', href, 'page');
  const root = holder.querySelector<HTMLElement>('.fe-md') ?? holder;
  root.querySelectorAll('button, .fe-col-rz, .fe-md-mermaid-source, .fe-fm-ico').forEach(n => n.remove());
  // bfb's own keys say how bfb shows the file, which means nothing elsewhere.
  root.querySelectorAll<HTMLElement>('.fe-md-fm dt').forEach(dt => { if (/^bfb-/.test(dt.textContent?.trim() ?? '')) { const row = dt.parentElement!; if (row.matches('.fe-md-fm')) { dt.nextElementSibling?.remove(); dt.remove(); } else row.remove(); } });
  const live = [...page.querySelectorAll<HTMLElement>('.fe-md-mermaid')];
  root.querySelectorAll<HTMLElement>('.fe-md-mermaid').forEach((el, i) => {
    const svg = live[i]?.querySelector<SVGSVGElement>('.dl-world > svg');
    if (svg) el.outerHTML = `<figure class="bfb-fig">${diagramSvg(svg, use === 'paper').svg}</figure>`; else el.remove();
  });
  await Promise.all([...root.querySelectorAll<HTMLImageElement>('img')].map(async img => {
    if (/^(data|https?):/.test(img.src) && new URL(img.src).origin !== new URL(href).origin) return;
    img.setAttribute('src', await pictureData(img.src) ?? relativeHref(href, img.src));
    img.removeAttribute('loading');
  }));
  root.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(a => {
    a.setAttribute('href', relativeHref(href, a.href));
    if (a.getAttribute('href')!.startsWith('#')) a.removeAttribute('target');
  });
  // Line numbers in the source and the file's own address are for the app.
  for (const el of root.querySelectorAll('*')) for (const a of [...el.attributes]) if (a.name === 'data-sl' || a.name.startsWith('data-') && a.value.includes('file:')) el.removeAttribute(a.name);
  if (use !== 'web') root.querySelectorAll('details').forEach(d => { d.open = true; });
  const meta = new Map([...root.querySelectorAll('.fe-md-fm dt')].map(dt => [dt.textContent?.trim().toLowerCase(), dt.nextElementSibling?.textContent?.trim() ?? '']));
  const title = root.querySelector('h1')?.textContent?.trim() || meta.get('title') || fileName(href, 'x').slice(0, -2);
  const first = (root.querySelector(':scope > p')?.textContent ?? '').replace(/\s+/g, ' ').trim();
  return { root, title, description: (meta.get('description') || meta.get('summary') || first).slice(0, 160) };
}

/** The doc as rich text for pasting into a Google Doc: plain blocks only, so nothing arrives indented or padded. */
function pasteHtml(doc: Clean): string {
  const body = plainHtml(doc.root);
  const box = document.createElement('div');
  box.innerHTML = body;
  // Google Docs takes table borders and cell padding from inline styles; nothing else needs them.
  box.querySelectorAll<HTMLElement>('table').forEach(t => { t.setAttribute('style', 'border-collapse:collapse;width:100%'); });
  box.querySelectorAll<HTMLElement>('th, td').forEach(c => { c.setAttribute('style', `border:1px solid #d6dde2;padding:4px 8px;vertical-align:top${c.tagName === 'TH' ? ';background:#eef2f4;font-weight:bold' : ''}`); });
  box.querySelectorAll<HTMLElement>('pre').forEach(p => { p.setAttribute('style', 'font-family:Consolas,Menlo,monospace;font-size:10pt;background:#f3f5f7;margin:0'); });
  box.querySelectorAll<HTMLElement>('blockquote').forEach(q => { q.setAttribute('style', 'margin:0 0 0 12px;color:#4a5a64'); });
  return `<meta charset="utf-8">${box.innerHTML}`;
}

const fileName = (href: string, ext: string) => decodeURIComponent(href.split('/').pop() || 'document').replace(/\.[^.]+$/, '') + '.' + ext;

const bytesOf = (base64: string) => Uint8Array.from(atob(base64), c => c.charCodeAt(0));

/** The doc as a whole web page, drawn for a browser, for paper or for a picture. */
export async function docPage(text: string, href: string, page: HTMLElement, use: PageUse): Promise<string> {
  return standalonePage(await styledDoc(text, href, page, use), { app: document.getElementById('fe')!, page }, use);
}

/** The doc's text and the pictures it shows, zipped, with how many of those were not there. */
export async function docZip(text: string, href: string): Promise<{ blob: Blob; missing: number }> {
  const holder = document.createElement('div');
  holder.innerHTML = renderFile(text, 'md', href, 'page');
  const shown = new Set([...holder.querySelectorAll('img')].map(i => i.src));
  const { files, missing } = await docAndPictures(text, href, shown, async url => { const d = await pictureData(url); return d === null ? null : bytesOf(d.slice(d.indexOf(',') + 1)); });
  return { blob: zip(files), missing };
}

/** The doc as a Word file. */
export async function docWord(text: string, href: string, page: HTMLElement): Promise<Blob> {
  const doc = await pictured(cleanDoc(text, href, page));
  return toDocx(doc.root, doc.title);
}

/** Word, and whatever formatted text is pasted into, takes pictures and not SVG. */
async function pictured(doc: Clean): Promise<Clean> {
  for (const d of doc.diagrams) {
    const img = document.createElement('img');
    img.src = await svgToPng(d.svg, d.w, d.h);
    img.alt = 'Diagram';
    img.setAttribute('width', String(d.w));
    img.setAttribute('height', String(d.h));
    d.el.replaceWith(img);
  }
  return doc;
}

/** Export the doc in one format. Resolves to what to tell the person. */
export async function exportDoc(fmt: Format, text: string, href: string, page: HTMLElement): Promise<string> {
  if (fmt !== 'copy' && fmt !== 'gdoc') {
    const name = fileName(href, fmt);
    let blob: Blob, also = '';
    if (fmt === 'zip') {
      const z = await docZip(text, href);
      blob = z.blob;
      if (z.missing) also = `, without ${z.missing} missing picture${z.missing === 1 ? '' : 's'}`;
    } else if (fmt === 'docx') blob = await docWord(text, href, page);
    else if (fmt === 'html') blob = new Blob([await docPage(text, href, page, 'web')], { type: 'text/html' });
    else if (fmt === 'png') blob = new Blob([bytesOf(await notes.picture(await docPage(text, href, page, 'picture')))], { type: 'image/png' });
    else {
      const html = await docPage(text, href, page, 'paper');
      // With no helper to make the file, the browser's own print dialog still can.
      try { blob = new Blob([bytesOf(await notes.pdf(html))], { type: 'application/pdf' }); } catch { window.print(); return 'Choose Save as PDF in the print window'; }
    }
    saveBlob(blob, name);
    return `Saved ${name}${also}`;
  }
  const doc = await pictured(cleanDoc(text, href, page));
  // Rich text keeps headings, lists, tables, links and pictures wherever it is pasted.
  await navigator.clipboard.write([new ClipboardItem({
    'text/html': new Blob([pasteHtml(doc)], { type: 'text/html' }),
    'text/plain': new Blob([text], { type: 'text/plain' }),
  })]);
  if (fmt === 'copy') return 'Copied with its formatting';
  openSite('https://docs.new');
  return 'Copied. Paste it into the new Google Doc with ⌘V';
}

/** Wire the Export button on a markdown file page. */
export function wireDocExport(btn: HTMLElement, doc: () => { text: string; href: string }, page: HTMLElement, toast: Toast): void {
  const menu = document.createElement('div');
  menu.className = 'fe-ctx fe-export-menu';
  menu.innerHTML = FORMATS.map(f => `<div class="row fe-ctx-item" data-fmt="${f.id}" title="${esc(f.hint)}">${f.icon}<span>${esc(f.label)}</span></div>`).join('');
  let layer: Layer | null = null;
  btn.addEventListener('click', () => { layer = openLayer(menu, { kind: 'popover', anchor: btn, role: 'menu', group: 'menu', label: 'Export' }); });
  menu.addEventListener('click', e => {
    const item = (e.target as Element).closest<HTMLElement>('[data-fmt]');
    if (!item) return;
    layer?.close('pick');
    const { text, href } = doc();
    const fmt = item.dataset.fmt as Format;
    // An unseen Chrome makes these two, which takes a few seconds.
    if (fmt === 'pdf' || fmt === 'png') toast(`Making ${fileName(href, fmt)}`, 60_000);
    void exportDoc(fmt, text, href, page)
      .then(msg => { if (msg) toast(msg, 4000); })
      .catch(err => toast(`Export failed: ${err instanceof Error ? err.message : String(err)}`, 5000));
  });
}

// One pixel of canvas turns any colour the browser can compute (oklch, color-mix)
// into plain numbers that every program reading the SVG understands.
let colourCtx: CanvasRenderingContext2D | null = null;
function plainColour(c: string): { hex: string; alpha: number } | null {
  if (!c || c === 'transparent') return null;
  colourCtx ??= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!;
  colourCtx.clearRect(0, 0, 1, 1);
  colourCtx.fillStyle = c;
  colourCtx.fillRect(0, 0, 1, 1);
  const [r, g, bl, a] = colourCtx.getImageData(0, 0, 1, 1).data;
  if (!a) return null;
  return { hex: `#${[r, g, bl].map(n => n.toString(16).padStart(2, '0')).join('')}`, alpha: Math.round(a / 255 * 100) / 100 };
}
const fillOf = (c: { hex: string; alpha: number }) => `fill="${c.hex}"${c.alpha < 1 ? ` fill-opacity="${c.alpha}"` : ''}`;
const num = (n: number) => String(Math.round(n * 10) / 10);
const xmlText = (t: string) => t.replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]!));

/** The pieces of a text node as they sit on screen, one per line it wraps onto. */
function textLines(node: Text): { text: string; x: number; top: number; bottom: number }[] {
  const out: { text: string; x: number; top: number; bottom: number }[] = [];
  const range = document.createRange();
  const data = node.data;
  for (let i = 0; i < data.length; i++) {
    range.setStart(node, i); range.setEnd(node, i + 1);
    const r = range.getClientRects()[0];
    if (!r || !r.width) continue;
    const last = out[out.length - 1];
    if (last && Math.abs(last.top - r.top) < r.height / 2) last.text += data[i];
    else out.push({ text: data[i], x: r.left, top: r.top, bottom: r.bottom });
  }
  return out;
}

/**
 * A table or code block as an SVG picture of how it looks on the page now. It is
 * plain rectangles, lines and text, with no embedded web page, so design tools and
 * image viewers can all open it.
 */
export function blockSvg(el: HTMLElement): { svg: string; w: number; h: number } {
  const box = el.getBoundingClientRect();
  const w = Math.ceil(Math.max(box.width, el.scrollWidth)), h = Math.ceil(Math.max(box.height, el.scrollHeight));
  const dx = box.left - el.scrollLeft, dy = box.top - el.scrollTop;
  const shapes: string[] = [];
  const draw = (n: Node): void => {
    if (n.nodeType === Node.TEXT_NODE) {
      if (!n.textContent?.trim()) return;
      const cs = getComputedStyle(n.parentElement!);
      const size = parseFloat(cs.fontSize);
      const ink = plainColour(cs.color);
      if (!ink) return;
      const face = cs.fontFamily.replace(/"/g, "'");
      const weight = cs.fontWeight !== '400' ? ` font-weight="${cs.fontWeight}"` : '';
      const slant = cs.fontStyle === 'italic' ? ' font-style="italic"' : '';
      for (const line of textLines(n as Text)) {
        if (!line.text.trim()) continue;
        // The baseline sits about a fifth of the size above the bottom of the line's glyph box.
        const y = line.bottom - (line.bottom - line.top - size) / 2 - size * 0.2 - dy;
        shapes.push(`<text x="${num(line.x - dx)}" y="${num(y)}" font-family="${xmlText(face)}" font-size="${num(size)}"${weight}${slant} ${fillOf(ink)} xml:space="preserve">${xmlText(line.text)}</text>`);
      }
      return;
    }
    if (n.nodeType !== Node.ELEMENT_NODE) return;
    const e = n as HTMLElement;
    if (e.matches('button, .fe-col-rz, .fe-blk-x') || !e.checkVisibility()) return;
    const cs = getComputedStyle(e);
    const r = e.getBoundingClientRect();
    const fill = plainColour(cs.backgroundColor);
    const radius = parseFloat(cs.borderTopLeftRadius) || 0;
    if (fill && r.width && r.height) shapes.push(`<rect x="${num(r.left - dx)}" y="${num(r.top - dy)}" width="${num(r.width)}" height="${num(r.height)}"${radius ? ` rx="${num(radius)}"` : ''} ${fillOf(fill)}/>`);
    const edges: [string, number, number, number, number][] = [
      ['Top', r.left, r.top, r.right, r.top], ['Bottom', r.left, r.bottom, r.right, r.bottom],
      ['Left', r.left, r.top, r.left, r.bottom], ['Right', r.right, r.top, r.right, r.bottom],
    ];
    for (const [side, x1, y1, x2, y2] of edges) {
      const width = parseFloat(cs.getPropertyValue(`border-${side.toLowerCase()}-width`));
      const ink = width && cs.getPropertyValue(`border-${side.toLowerCase()}-style`) !== 'none' ? plainColour(cs.getPropertyValue(`border-${side.toLowerCase()}-color`)) : null;
      if (ink) shapes.push(`<line x1="${num(x1 - dx)}" y1="${num(y1 - dy)}" x2="${num(x2 - dx)}" y2="${num(y2 - dy)}" stroke="${ink.hex}"${ink.alpha < 1 ? ` stroke-opacity="${ink.alpha}"` : ''} stroke-width="${num(width)}"/>`);
    }
    e.childNodes.forEach(draw);
  };
  draw(el);
  // The colour showing behind the block on screen, so a transparent block keeps its look.
  const back = plainColour(backdrop(el)) ?? { hex: '#ffffff', alpha: 1 };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${back.hex}"/>${shapes.join('')}</svg>`;
  return { svg, w, h };
}

/** A rendered table as Markdown: links, bold, italics and code stay, and a pipe in a cell stays a pipe. */
export function tableMarkdown(table: HTMLTableElement): string {
  const inline = (n: Node): string => {
    if (n.nodeType === Node.TEXT_NODE) return (n.textContent ?? '').replace(/\s+/g, ' ');
    if (n.nodeType !== Node.ELEMENT_NODE) return '';
    const e = n as HTMLElement;
    if (e.matches('button, .fe-col-rz, .fe-blk-x')) return '';
    const inner = [...e.childNodes].map(inline).join('');
    switch (e.tagName) {
      case 'STRONG': case 'B': return `**${inner}**`;
      case 'EM': case 'I': return `_${inner}_`;
      case 'CODE': return `\`${inner}\``;
      case 'DEL': case 'S': return `~~${inner}~~`;
      case 'BR': return '<br>';
      case 'A': return `[${inner}](${e.getAttribute('href') ?? ''})`;
      default: return inner;
    }
  };
  const rows = [...table.rows].map(r => [...r.cells].map(c => [...c.childNodes].map(inline).join('').trim().replace(/\|/g, '\\|')));
  if (!rows.length) return '';
  const cols = Math.max(...rows.map(r => r.length));
  const line = (cells: string[]) => `| ${Array.from({ length: cols }, (_, i) => cells[i] ?? '').join(' | ')} |`;
  return [line(rows[0]), `|${' --- |'.repeat(cols)}`, ...rows.slice(1).map(line)].join('\n') + '\n';
}

/** The first solid colour behind an element, walking out to the page. */
function backdrop(el: Element): string {
  for (let n: Element | null = el; n; n = n.parentElement) {
    const c = getComputedStyle(n).backgroundColor;
    if (c && !/^rgba\(0, 0, 0, 0\)$|^transparent$/.test(c)) return c;
  }
  return '#fff';
}

/** Save a table or code block as an SVG or a PNG. */
export async function saveBlock(el: HTMLElement, fmt: 'svg' | 'png', base: string): Promise<string> {
  const { svg, w, h } = blockSvg(el);
  const name = `${base}.${fmt}`;
  if (fmt === 'svg') saveBlob(new Blob([svg], { type: 'image/svg+xml' }), name);
  else saveBlob(await (await fetch(await svgToPng(svg, w, h))).blob(), name);
  return `Saved ${name}`;
}


/** Open the SVG / PNG choice for the block a picture button belongs to. */
export function openBlockMenu(btn: HTMLElement, toast: Toast): void {
  const block = btn.closest<HTMLElement>('.fe-md-code, .fe-md-tablewrap');
  if (!block) return;
  const target = block.matches('.fe-md-tablewrap') ? block.querySelector<HTMLElement>('table') ?? block : block;
  const kind = block.matches('.fe-md-tablewrap') ? 'table' : 'code';
  const doc = decodeURIComponent(location.pathname.split('/').pop() || 'doc').replace(/\.[^.]+$/, '');
  const n = [...document.querySelectorAll(block.matches('.fe-md-tablewrap') ? '.fe-md-tablewrap' : '.fe-md-code')].indexOf(block) + 1;
  const menu = document.createElement('div');
  menu.className = 'fe-ctx fe-export-menu';
  menu.innerHTML = `<div class="row fe-ctx-item" data-fmt="svg">${UI_ICON.image}<span>SVG, sharp at any size</span></div><div class="row fe-ctx-item" data-fmt="png">${UI_ICON.image}<span>PNG, twice the size</span></div>${kind === 'table' ? `<div class="row fe-ctx-item" data-fmt="md">${UI_ICON.copy}<span>Copy as Markdown</span></div>` : ''}`;
  const layer = openLayer(menu, { kind: 'popover', anchor: btn, role: 'menu', group: 'menu', label: 'Save or copy this block' });
  menu.addEventListener('click', e => {
    const fmt = (e.target as Element).closest<HTMLElement>('[data-fmt]')?.dataset.fmt as 'svg' | 'png' | 'md' | undefined;
    if (!fmt) return;
    layer.close('pick');
    if (fmt === 'md') {
      void navigator.clipboard.writeText(tableMarkdown(target as HTMLTableElement)).then(() => toast('Copied the table as Markdown'), () => toast('Copy failed'));
      return;
    }
    void saveBlock(target, fmt, `${doc}-${kind}-${n}`).then(m => toast(m), err => toast(`Could not save the picture: ${err instanceof Error ? err.message : String(err)}`, 5000));
  });
}
