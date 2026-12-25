// Markdown drawn as bfb shows it, the same on the file page, the preview,
// decision pages, exports and the phone. renderMarkdown is long on purpose: it is
// one line-by-line state machine, read in order. Why it is shaped this way, the
// data-sl contract every other part relies on, and what it costs:
// docs/system/markdown.md
import { esc, isIsoStamp, whenText, fileHref, fileBase, isFileUrl } from './utils';
import { UI_ICON } from './control-icons';
import { COL_HANDLE } from './col-resize';
import { highlightCode, splitHighlighted } from './renderers';

/** A small button on a table or code block that saves it as a picture (doc-export.ts opens its menu). */
const BLOCK_SHOT_BTN = `<button type="button" class="btn fe-blk-x" data-icon data-size="sm" title="Save as a picture (SVG or PNG)" aria-label="Save as a picture">${UI_ICON.image}</button>`;

/** A highlighted code block as one element per line, so each line can carry a
 *  number (drawn by CSS, never copied) and a hover. Every line but the last
 *  keeps its newline inside it, so the block's text and a copy read as before. */
function codeLines(html: string): string {
  const rows = splitHighlighted(html);
  return rows.map((r, i) => `<span class="fe-md-l">${r}${i < rows.length - 1 ? '\n' : ''}</span>`).join('');
}

// ── Markdown ────────────────────────────────────────────────────────
// Small hand-rolled renderer covering the constructs READMEs actually use.
// Everything passes through esc() before any tags are added.

function badUrl(url: string): boolean {
  return /^\s*(javascript|data|vbscript):/i.test(url);
}
/** A picture written into the document itself. An SVG is left out: it can hold more than a picture. */
const picInText = (url: string) => /^data:image\/(png|jpeg|gif|webp);base64,[a-z0-9+/=]+$/i.test(url);

function localFileUrl(path: string): string {
  const filePath = path.replace(/:\d+(?::\d+)?$/, '');
  return fileHref(filePath);
}

// The home folder whose bare paths in text become file links. The page sets it
// from the path model; until then no bare path is linked.
let linkHome = '';
export function setLinkHome(home: string): void { linkHome = home.replace(/\/$/, ''); }
const underHome = (path: string) => !!linkHome && (path === linkHome || path.startsWith(linkHome + '/'));
// Links that leave the page open in a new tab: web pages, and files under home.
const opensNewTab = (url: string) => isFileUrl(url) ? underHome(decodeURIComponent(url.slice(fileBase().length))) : /^https?:/i.test(url);

// Resolve a markdown image/link target against the file's own URL so relative
// paths (logo.svg, ./docs/x.md, ../y.png) point at the right file:// location.
// URLs that already carry a scheme, protocol-relative //, or #anchors pass through.
export function resolveMdUrl(base: string, url: string): string {
  if (underHome(url)) return localFileUrl(url);
  if (!base) return url;
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('//') || url.startsWith('#')) return url;
  try { return new URL(url, base).href; } catch { return url; }
}

// READMEs routinely open with raw HTML (centered logo divs, badge imgs).
// Rather than escaping them into tag soup, keep a safe subset.
const HTML_TAGS = new Set([
  'div', 'span', 'p', 'br', 'hr', 'img', 'a', 'strong', 'em', 'b', 'i', 'u', 's',
  'code', 'pre', 'center', 'sub', 'sup', 'details', 'summary', 'kbd', 'picture', 'source',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li',
  'table', 'thead', 'tbody', 'tr', 'th', 'td', 'blockquote',
]);
const HTML_ATTRS = new Set(['src', 'href', 'alt', 'title', 'width', 'height', 'align', 'colspan', 'rowspan', 'start']);
const HTML_BOOL_ATTRS = new Set(['open', 'reversed']);
const VOID_TAGS  = new Set(['br', 'hr', 'img', 'source']);

/** Reduce arbitrary HTML to a whitelisted subset; unknown tags are unwrapped. */
export function sanitizeHtml(html: string, baseUrl = ''): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const walk = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return esc(node.textContent ?? '');
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const el = node as Element;
    const tag = el.tagName.toLowerCase();
    const kids = Array.from(el.childNodes).map(walk).join('');
    if (!HTML_TAGS.has(tag)) return kids;
    let attrs = '';
    for (const a of Array.from(el.attributes)) {
      if (HTML_BOOL_ATTRS.has(a.name)) { attrs += ` ${a.name}`; continue; }
      if (!HTML_ATTRS.has(a.name)) continue;
      let val = a.value;
      if (a.name === 'src' || a.name === 'href') {
        if (badUrl(val)) continue;
        val = resolveMdUrl(baseUrl, val);
      }
      attrs += ` ${a.name}="${esc(val)}"`;
    }
    if (tag === 'a' && opensNewTab(resolveMdUrl(baseUrl, el.getAttribute('href') ?? ''))) {
      attrs += ' target="_blank" rel="noopener"';
    }
    return VOID_TAGS.has(tag) ? `<${tag}${attrs}>` : `<${tag}${attrs}>${kids}</${tag}>`;
  };
  return Array.from(doc.body.childNodes).map(walk).join('');
}

/** Inline markdown: code spans, images, links, bold, italic, strikethrough. */
export function mdInline(s: string, baseUrl = '', o: { html?: boolean } = {}): string {
  const htmlTags: string[] = [];
  let source = '';
  let codeTicks = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '`') {
      let end = i;
      while (s[end] === '`') end++;
      const count = end - i;
      if (!codeTicks) codeTicks = count;
      else if (codeTicks === count) codeTicks = 0;
      source += s.slice(i, end);
      i = end - 1;
      continue;
    }
    const note = s.startsWith('<!--', i) && !codeTicks && o.html !== false ? s.indexOf('-->', i + 4) : -1;
    if (note > 0) { i = note + 2; continue; }
    if (s[i] !== '<' || codeTicks || o.html === false || !/^<\/?[a-z][\w-]*\b/i.test(s.slice(i))) { source += s[i]; continue; }
    let end = i + 1, quote = '';
    for (; end < s.length; end++) {
      if (quote) { if (s[end] === quote) quote = ''; }
      else if (s[end] === '"' || s[end] === "'") quote = s[end];
      else if (s[end] === '>') break;
    }
    if (end === s.length) { source += s[i]; continue; }
    const raw = s.slice(i, end + 1);
    const name = raw.match(/^<\/?([a-z][\w-]*)/i)![1].toLowerCase();
    if (!HTML_TAGS.has(name)) { source += raw; i = end; continue; }
    const safe = sanitizeHtml(raw.startsWith('</') ? `<${name}></${name}>` : `${raw}${VOID_TAGS.has(name) ? '' : `</${name}>`}`, baseUrl);
    const tag = raw.startsWith('</') ? `</${name}>` : safe.slice(0, safe.indexOf('>') + 1);
    htmlTags.push(tag);
    source += `\uE000${htmlTags.length - 1}\uE001`;
    i = end;
  }
  let out = esc(source);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+?)\)/g, (_m, alt, url) => {
    if (badUrl(url) && !picInText(url)) return alt;
    return `<img src="${resolveMdUrl(baseUrl, url)}" alt="${alt}" loading="lazy">`;
  });
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+?)\)/g, (_m, t, url) => {
    if (badUrl(url)) return t;
    const u = resolveMdUrl(baseUrl, url);
    return `<a href="${u}"${opensNewTab(u) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
  });
  // <https://…> autolinks lose their brackets; the bare-URL pass links them.
  out = out.replace(/&lt;((?:https?|file):\/\/[^\s<>]+?)&gt;/gi, '$1');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  // Underscores emphasise only at word edges, so snake_case_names stay whole,
  // and never inside code, a tag (a link's address) or a bare URL.
  out = out.split(/(<code>[\s\S]*?<\/code>|<[^>]+>|\b(?:https?|file):\/\/\S+)/).map((part, i) => i % 2 ? part : part
    .replace(/(^|[^\w])__([^_\s][^_]*?)__(?!\w)/g, '$1<strong>$2</strong>')
    .replace(/(^|[^\w])_([^_\s][^_]*?)_(?!\w)/g, '$1<em>$2</em>')).join('');
  out = out.replace(/~~([^~]+)~~/g, '<del>$1</del>');
  return out.replace(/\uE000(\d+)\uE001/g, (_m, index) => htmlTags[Number(index)]);
}

// Bare web and file:// addresses in prose become links, the way GitHub and
// most readers treat them. Trailing sentence punctuation stays outside the
// link, and a closing bracket only belongs to the URL when it opened one.
const BARE_URL = /\b(?:https?|file):\/\/[^\s<>"'`]+/gi;

function trimUrl(url: string): string {
  let u = url.replace(/[.,;:!?*_]+$/, '');
  for (const [open, close] of [['(', ')'], ['[', ']']]) {
    while (u.endsWith(close) && u.split(open).length < u.split(close).length) u = u.slice(0, -1).replace(/[.,;:!?*_]+$/, '');
  }
  return u;
}

function linkBareUrls(root: DocumentFragment): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);
  for (const node of textNodes) {
    if (node.parentElement?.closest('a, pre, svg, style, script')) continue;
    const value = node.textContent || '';
    BARE_URL.lastIndex = 0;
    if (!BARE_URL.test(value)) continue;
    BARE_URL.lastIndex = 0;
    const replacement = document.createDocumentFragment();
    let cursor = 0;
    for (const m of value.matchAll(BARE_URL)) {
      const url = trimUrl(m[0]);
      const start = m.index ?? 0;
      replacement.append(value.slice(cursor, start));
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = url;
      replacement.append(link);
      cursor = start + url.length;
    }
    replacement.append(value.slice(cursor));
    node.parentNode?.replaceChild(replacement, node);
  }
}

/** Text with its ~/ paths written out, so they become links as any other path under home does. */
export const homeInFull = (text: string): string => linkHome ? text.replace(/(^|[\s("'`])~\/(?=[\w.])/g, (_, lead: string) => `${lead}${linkHome}/`) : text;

/** Plain text as HTML, its web and file addresses and paths under home made into links. */
export const linkText = (text: string): string => linkLocalPaths(esc(homeInFull(text)));

function linkLocalPaths(html: string): string {
  if (!(linkHome && html.includes(linkHome)) && !/(?:https?|file):\/\//i.test(html)) return html;
  const template = document.createElement('template');
  template.innerHTML = html;
  linkBareUrls(template.content);
  const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);
  for (const node of textNodes) {
    if (node.parentElement?.closest('a, pre, svg, style, script')) continue;
    const value = node.textContent || '';
    const replacement = document.createDocumentFragment();
    let cursor = 0;
    while (cursor < value.length) {
      const start = linkHome ? value.indexOf(linkHome, cursor) : -1;
      if (start < 0) break;
      const afterHome = value[start + linkHome.length];
      if ((start && /[\w/:]/.test(value[start - 1])) || (afterHome && afterHome !== '/' && !/\s|[),.;!?]/.test(afterHome))) {
        replacement.append(value.slice(cursor, start + 1));
        cursor = start + 1;
        continue;
      }
      let end = start + linkHome.length;
      let depth = 0;
      const opener = start ? value[start - 1] : '';
      const delimiter = opener === '"' || opener === "'" ? opener : opener === '<' ? '>' : '';
      const delimited = node.parentElement?.tagName === 'CODE' || !!delimiter;
      while (end < value.length) {
        const char = value[end];
        if ((delimiter && char === delimiter) || (!delimited && /[\n\r<>"']/.test(char)) || (!delimited && char === ')' && depth === 0) || (!delimited && char === ']')) break;
        if (char === '(') depth++;
        if (char === ')') depth--;
        if (!delimited && /\s/.test(char)) {
          const prefix = value.slice(start, end);
          const hasLaterPathPart = /\/|\.[a-zA-Z0-9_-]{1,15}(?=:\d+|\s|$|[),;!?])/.test(value.slice(end + 1, end + 100));
          if (/\/$/.test(prefix) || /(?:\.[a-zA-Z0-9_-]{1,15}|:\d+(?::\d+)?)[.,;!?]*$/.test(prefix) || !hasLaterPathPart) break;
        }
        end++;
      }
      let path = value.slice(start, end);
      if (!delimited) path = path.replace(/[.,;!?]+$/, '');
      replacement.append(value.slice(cursor, start));
      const link = document.createElement('a');
      link.href = localFileUrl(path);
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = path;
      replacement.append(link);
      cursor = start + path.length;
    }
    if (cursor) {
      replacement.append(value.slice(cursor));
      node.parentNode?.replaceChild(replacement, node);
    }
  }
  return template.innerHTML;
}

// Heading ids come from the text, deduplicated per document, so the file
// page's table of contents and the hover anchors agree. They follow GitHub's
// rule (drop punctuation, spaces become hyphens), so a link written for GitHub,
// such as #211-what-must-be-confirmed for "2.11 What must be confirmed",
// works here too.
export function headingId(text: string, seen: Map<string, number>): string {
  let id = text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-') || 'section';
  const n = seen.get(id) ?? 0; seen.set(id, n + 1);
  if (n) id += '-' + n;
  return id;
}

// GitHub's alert labels: > [!NOTE] and friends open a coloured callout.
const ALERTS: Record<string, string> = { NOTE: 'Note', TIP: 'Tip', IMPORTANT: 'Important', WARNING: 'Warning', CAUTION: 'Caution' };
const LIST_ITEM = /^(\s*)([-*+]|\d{1,9}[.)])(?:\s+(.*)|\s*)$/;

// Front matter read as well as it can be, without a YAML parser that gives
// up on the first odd line: `key: value` rows, a `[a, b]` list, a list of
// `- item` lines under a key, and indented lines that carry a value on. The
// file page shows what a strict YAML reader complained about inside the box.
export function frontMatterRows(lines: string[]): { key: string; value: string; items?: string[] }[] {
  const rows: { key: string; value: string; items?: string[] }[] = [];
  const unquote = (s: string) => s.trim().replace(/^(["'])(.*)\1$/, '$2');
  for (const l of lines) {
    const kv = /^([\w.-]+)\s*:\s*(.*)$/.exec(l);
    const item = /^\s+-\s+(.*)$/.exec(l);
    const last = rows[rows.length - 1];
    if (kv) {
      const v = kv[2].trim();
      const flow = /^\[(.*)\]$/.exec(v);
      rows.push(flow ? { key: kv[1], value: '', items: flow[1].split(',').map(unquote).filter(Boolean) } : { key: kv[1], value: unquote(v) });
    } else if (item && last) {
      (last.items ??= []).push(unquote(item[1]));
    } else if (/^\s+\S/.test(l) && last && !last.items) {
      // A block scalar (`|` or `>`) starts empty and takes the lines below it.
      last.value = (/^[|>][-+]?$/.test(last.value) ? '' : last.value + ' ') + l.trim();
    }
  }
  return rows;
}

// A front matter value that names a file or folder ("features/llm-mini.md",
// "../notes/", "~/x.md") is marked, and becomes a link once the page finds
// where it is (md-ui.ts). Anything else renders as inline markdown.
const FM_PATH = /^(~\/|\.{1,2}\/|\/)?[\w@.-]+(\/[\w@.-]+)*\/?$/;
const fmPath = (v: string) => FM_PATH.test(v) && !/^\d/.test(v) && (v.includes('/') || /\.[a-z][\w]{0,5}$/i.test(v));
function fmValue(v: string, baseUrl: string): string {
  if (isIsoStamp(v)) return `<time datetime="${esc(v.trim())}">${esc(whenText(v.trim()))}</time>`;
  return fmPath(v) ? `<span class="fe-fm-path" data-fm-path="${esc(v)}">${esc(v)}</span>` : mdInline(v, baseUrl);
}

export function renderMarkdown(src: string, baseUrl = '', inner = false, nested = false): string {
  let lines = src.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let para: string[] = [];
  const seenIds = new Map<string, number>();
  // Footnote definitions ([^id]: text) leave the flow and list at the end.
  const notes = new Map<string, string>();
  // Each top-level block carries data-sl="first-last", its 1-based source
  // lines, so a comment anchored to source text can find its place on the
  // page. `srcLine` maps a line index here back to the file's own numbering
  // once footnote definitions are taken out.
  let srcLine = lines.map((_, k) => k + 1);
  if (!inner) {
    let inFence = false;
    const keep: number[] = [];
    lines = lines.filter((l, k) => {
      if (/^ {0,3}(`{3,}|~{3,})/.test(l)) inFence = !inFence;
      const m = !inFence && l.match(/^\[\^([^\]\s]+)\]:\s*(.*)$/);
      if (m) { notes.set(m[1], m[2]); return false; }
      keep.push(k + 1);
      return true;
    });
    srcLine = keep;
  }
  const marking = !inner && !nested;
  const mark = (from: number, start: number) => {
    if (!marking) return;
    const a = srcLine[from] ?? from + 1, b = srcLine[Math.max(from, i - 1)] ?? i;
    // A paragraph flushed by this block already carries its own lines.
    for (let k = start; k < out.length; k++) if (!/^<[^>]* data-sl=/.test(out[k])) out[k] = out[k].replace(/^(<[a-z][a-z0-9]*\b[^>]*?)>/, `$1 data-sl="${a}-${b}">`);
  };
  // Front matter: a --- block at the top renders as a key and value list.
  let i = 0;
  if (!inner && lines[0] === '---') {
    const end = lines.slice(1, 60).findIndex(l => l === '---');
    if (end >= 0) {
      const rows = frontMatterRows(lines.slice(1, end + 1));
      if (rows.length) out.push(`<dl class="fe-md-fm" data-fm-base="${esc(baseUrl)}">${rows.map(r =>
        `<dt>${esc(r.key)}</dt><dd>${r.items ? `<span class="fe-fm-items">${r.items.map(v => fmPath(v) ? `<span class="fe-fm-item">${fmValue(v, baseUrl)}</span>` : `<span class="fe-fm-item chip" data-size="sm" data-tone="quiet"><span>${esc(v)}</span></span>`).join('')}</span>` : fmValue(r.value, baseUrl)}</dd>`).join('')}</dl>`);
      i = end + 2;
    }
  }
  // Two trailing spaces or a backslash end a line with a hard break.
  let paraFrom = 0, paraTo = 0;
  const flush = () => {
    if (!para.length) return;
    const text = para.map((l, k) => k < para.length - 1 && /( {2,}|\\)$/.test(l) ? l.replace(/( {2,}|\\)$/, '') + '\uE002' : l.trim()).join(' ');
    out.push(`<p${marking ? ` data-sl="${srcLine[paraFrom]}-${srcLine[paraTo]}"` : ''}>${mdInline(text, baseUrl).replace(/\uE002 ?/g, '<br>')}</p>`);
    para = [];
  };
  while (i < lines.length) {
    const line = lines[i];
    const from = i, outAt = out.length;

    const fence = line.match(/^( {0,3})(`{3,}|~{3,})([^\r\n]*)$/);
    if (fence) {
      flush();
      const buf: string[] = []; i++;
      const marker = fence[2][0], width = fence[2].length, indent = fence[1].length;
      const close = new RegExp(`^ {0,3}${marker === '`' ? '`' : '~'}{${width},}\\s*$`);
      while (i < lines.length && !close.test(lines[i])) {
        buf.push(lines[i++].replace(new RegExp(`^ {0,${indent}}`), ''));
      }
      if (i < lines.length) i++;
      const code = buf.join('\n');
      const language = fence[3].trim().split(/\s+/)[0] || '';
      if (language.toLowerCase() === 'mermaid') {
        out.push(`<div class="fe-md-mermaid"><div class="fe-md-mermaid-view"></div><pre class="fe-md-mermaid-source" hidden>${esc(code)}</pre></div>`);
      } else {
        out.push(`<div class="fe-md-code"><div class="bar fe-md-code-bar" data-inset><span class="fe-md-lang">${esc(language || 'text')}</span><span class="fe-md-code-acts">${BLOCK_SHOT_BTN}<button type="button" class="btn fe-md-copy" data-icon data-size="sm" title="Copy this block" aria-label="Copy this block">${UI_ICON.copy}</button></span></div><pre class="fe-md-pre fe-md-lines">${codeLines(highlightCode(code, language || 'md'))}</pre></div>`);
      }
      mark(from, outAt);
      continue;
    }

    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      flush();
      const n = h[1].length;
      const id = headingId(h[2].replace(/[*_`]/g, ''), seenIds);
      out.push(`<h${n} id="${esc(id)}">${mdInline(h[2], baseUrl)}<a class="fe-md-anchor" href="#${esc(id)}" title="Link to this heading"></a></h${n}>`);
      i++; mark(from, outAt); continue;
    }

    // Raw HTML block: consume until the next blank line, keep a safe subset
    if (/^\s*<[a-zA-Z!/]/.test(line)) {
      flush();
      const buf: string[] = [];
      // A comment ends where it is closed, blank lines or not, so a heading on the next line is still a heading.
      const closed = /^\s*<!--/.test(line) ? lines.findIndex((l, k) => k >= i && (k > i ? l : l.slice(l.indexOf('<!--') + 4)).includes('-->')) : -1;
      if (closed >= 0) while (i <= closed) buf.push(lines[i++]);
      else while (i < lines.length && !/^\s*$/.test(lines[i])) buf.push(lines[i++]);
      const safe = sanitizeHtml(buf.join('\n'), baseUrl);
      if (safe.trim()) out.push(`<div class="fe-md-html">${safe}</div>`);
      mark(from, outAt);
      continue;
    }

    if (para.length === 0 && /^\s*(?:\*{3,}|-{3,}|_{3,})\s*$/.test(line)) {
      flush(); out.push('<hr>'); i++; mark(from, outAt); continue;
    }

    if (/^\s*>/.test(line)) {
      flush();
      const buf: string[] = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) buf.push(lines[i++].replace(/^\s*>\s?/, ''));
      const alert = buf[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i);
      if (alert) {
        const kind = alert[1].toUpperCase();
        out.push(`<div class="fe-md-alert fe-md-alert-${kind.toLowerCase()}"><p class="fe-md-alert-title">${ALERTS[kind]}</p>${renderMarkdown(buf.slice(1).join('\n'), baseUrl, true)}</div>`);
      } else out.push(`<blockquote>${renderMarkdown(buf.join('\n'), baseUrl, false, true)}</blockquote>`);
      mark(from, outAt);
      continue;
    }

    // Lists nest by indentation. An item owns every following line indented
    // past its marker, plus unindented lines that continue its paragraph; its
    // body renders as markdown, so nested lists, code and quotes work inside.
    const li = line.match(LIST_ITEM);
    if (li && (li[3] !== undefined || para.length === 0)) {
      flush();
      const baseIndent = li[1].length;
      const ordered = /\d/.test(li[2]);
      const items: string[] = [];
      let loose = false;
      while (i < lines.length) {
        const m = lines[i].match(LIST_ITEM);
        if (!m || m[1].length !== baseIndent || /\d/.test(m[2]) !== ordered) break;
        const contentIndent = m[1].length + m[2].length + 1;
        const body: string[] = [m[3] ?? ''];
        i++;
        while (i < lines.length) {
          const l = lines[i];
          if (/^\s*$/.test(l)) {
            const next = lines.slice(i + 1).find(x => !/^\s*$/.test(x));
            if (next !== undefined && next.match(/^\s*/)![0].length >= contentIndent) { body.push(''); i++; loose = true; continue; }
            break;
          }
          const ind = l.match(/^\s*/)![0].length;
          if (ind >= contentIndent || (ind > baseIndent && LIST_ITEM.test(l))) { body.push(l.slice(Math.min(ind, contentIndent))); i++; continue; }
          // A lazy continuation: plain text right after the item's own text.
          if (!LIST_ITEM.test(l) && body[body.length - 1] !== '' && !/^\s*(#|>|```|~~~|\|)/.test(l)) { body.push(l.trim()); i++; continue; }
          break;
        }
        const task = body[0].match(/^\[( |x|X)\]\s+(.*)$/);
        if (task) body[0] = task[2];
        let html = renderMarkdown(body.join('\n'), baseUrl, true);
        const tight = html.match(/^<p>([\s\S]*?)<\/p>(\n?[\s\S]*)$/);
        if (tight && !loose) html = tight[1] + tight[2];
        items.push(task
          ? `<li class="fe-task"><input type="checkbox" disabled${task[1] === ' ' ? '' : ' checked'}> ${html}</li>`
          : `<li>${html}</li>`);
        // One blank line between siblings keeps the list going.
        if (i < lines.length && /^\s*$/.test(lines[i]) && lines[i + 1]?.match(LIST_ITEM)?.[1].length === baseIndent) { i++; loose = true; }
      }
      const start = ordered ? parseInt(li[2], 10) : 1;
      out.push(ordered ? `<ol${start !== 1 ? ` start="${start}"` : ''}>${items.join('')}</ol>` : `<ul>${items.join('')}</ul>`);
      mark(from, outAt);
      continue;
    }

    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|[\s:|-]*\s*$/.test(lines[i + 1])) {
      flush();
      const cells = (l: string) => {
        const parts: string[] = [];
        let cell = '';
        let codeTicks = 0;
        for (let p = 0; p < l.length; p++) {
          if (l[p] === '\\' && l[p + 1] === '|') { cell += '|'; p++; continue; }
          if (l[p] === '`') {
            let end = p;
            while (l[end] === '`') end++;
            const ticks = end - p;
            if (!codeTicks) codeTicks = ticks;
            else if (codeTicks === ticks) codeTicks = 0;
            cell += l.slice(p, end);
            p = end - 1;
            continue;
          }
          if (l[p] === '|' && !codeTicks) { parts.push(cell); cell = ''; continue; }
          cell += l[p];
        }
        parts.push(cell);
        if (/^\s*\|/.test(l)) parts.shift();
        if (/\|\s*$/.test(l) && !/\\\|\s*$/.test(l)) parts.pop();
        return parts.map(c => mdInline(c.trim(), baseUrl));
      };
      const head = cells(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes('|')) rows.push(cells(lines[i++]));
      out.push(`<div class="fe-md-tablewrap">${BLOCK_SHOT_BTN}<table class="fe-md-table fe-rz"><thead><tr>${
        head.map(c => `<th>${c}${COL_HANDLE}</th>`).join('')
      }</tr></thead><tbody>${
        rows.map(r => `<tr>${Array.from({ length: head.length }, (_, n) => `<td>${r[n] ?? ''}</td>`).join('')}</tr>`).join('')
      }</tbody></table></div>`);
      mark(from, outAt);
      continue;
    }

    if (/^\s*$/.test(line)) { flush(); i++; continue; }
    if (!para.length) paraFrom = i;
    paraTo = i;
    para.push(line.replace(/^\s+/, '')); i++;
  }
  flush();
  if (inner) return out.join('\n');
  let html = out.join('\n');
  if (notes.size) {
    const order: string[] = [];
    html = html.replace(/\[\^([^\]\s]+)\]/g, (m, id: string) => {
      if (!notes.has(id)) return m;
      if (!order.includes(id)) order.push(id);
      const n = order.indexOf(id) + 1;
      return `<sup class="fe-md-fnref"><a href="#fn-${esc(id)}" id="fnref-${esc(id)}">${n}</a></sup>`;
    });
    const listed = [...order, ...[...notes.keys()].filter(k => !order.includes(k))];
    html += `<section class="fe-md-footnotes"><ol>${listed.map(id =>
      `<li id="fn-${esc(id)}">${mdInline(notes.get(id)!, baseUrl)} <a href="#fnref-${esc(id)}" class="fe-md-fnback" title="Back to the text">↩</a></li>`).join('')}</ol></section>`;
  }
  // The document's own address, for reading the paths written in it.
  return linkLocalPaths(`<div class="fe-md"${baseUrl && !nested ? ` data-md-base="${esc(baseUrl)}"` : ''}>${html}</div>`);
}

