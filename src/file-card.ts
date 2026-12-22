// What a link to a file or folder says before it is opened: a card on hover
// with what the file is, read from the file itself, and buttons to read it
// right here or keep it in a window. References in ~/.claude and paths written
// in any document show the same card.
import type { Entry } from './types';
import { fetchFileText } from './file-fetch';
import { frontMatterRows, mdInline } from './markdown';
import { closeLayer } from './layer';
import { UI_ICON } from './control-icons';
import { getIcon, icoFolder, icoPath } from './icons';
import { openInlinePeek, openPeek } from './peek-window';
import { esc, fileHref, fmtSize, isIsoStamp, whenText } from './utils';

/** What a card says about a file, from its front matter, or from its first
 *  heading and paragraph when it has none. */
export interface CardFacts { name?: string; about?: string; triggers: string[]; sections: string[]; hint?: string; updated?: string;
  /** More lines of its own, such as a table's columns. */
  lines?: [label: string, value: string][] }
export function cardFacts(text: string): CardFacts {
  const fm = /^---\n([\s\S]*?)\n---/.exec(text);
  const rows = fm ? frontMatterRows(fm[1].split('\n')) : [];
  const get = (k: string) => rows.find(r => r.key === k);
  const body = fm ? text.slice(fm[0].length) : text;
  const heading = /^#\s+(.+)$/m.exec(body)?.[1];
  const para = body.split(/\n\s*\n/).map(p => p.trim()).find(p => p && !p.startsWith('#') && !p.startsWith('>') && !p.startsWith('|'));
  return {
    name: get('name')?.value || heading,
    about: get('description')?.value || get('brief')?.value || para?.replace(/\s+/g, ' ').slice(0, 280),
    triggers: get('triggers')?.items ?? [],
    sections: [...body.replace(/^(```|~~~)[\s\S]*?^\1/gm, '').matchAll(/^##\s+(.+?)\s*#*$/gm)].map(m => m[1].replace(/[`*_]/g, '')),
    hint: get('argument-hint')?.value,
    updated: get('updated')?.value,
  };
}

/** What a card says about a script: the comment block at its top, after the
 *  shebang, or a Python docstring. */
export function scriptFacts(text: string, rel: string): CardFacts {
  const lines = text.replace(/^#!.*\n/, '').split('\n');
  const doc = /^\s*(?:"""|''')([\s\S]*?)(?:"""|''')/.exec(lines.join('\n'))?.[1];
  const head: string[] = [];
  for (const l of lines) {
    const c = /^\s*(?:#|\/\/)\s?(.*)$/.exec(l);
    if (!c) break;
    if (/^(?:shellcheck|eslint|-\*-)/.test(c[1])) continue;
    head.push(c[1].trim());
  }
  const about = (head.join(' ').trim() || doc?.trim() || '').replace(/\s+/g, ' ').slice(0, 280);
  return { name: rel.split('/').pop(), about: about || undefined, triggers: [], sections: [] };
}

/** A description cut where it can be scanned: what the thing is, then one point a line. Sentences are the cuts, and a
 *  long single sentence is cut at its semicolons. A stop inside code, brackets or an abbreviation is not an end. */
export function aboutParts(about: string): { lead: string; points: string[] } {
  const cut = (text: string, ends: RegExp) => {
    const out: string[] = [];
    let from = 0, depth = 0, code = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === '`') code = !code;
      else if (!code && c === '(') depth++;
      else if (!code && c === ')') depth = Math.max(0, depth - 1);
      else if (!code && !depth && ends.test(c) && /\s/.test(text[i + 1] ?? '') && !/\b(?:e\.g|i\.e|vs|etc|no)$/i.test(text.slice(from, i))) {
        out.push(text.slice(from, c === ';' ? i : i + 1).trim());
        from = i + 1;
      }
    }
    return [...out, text.slice(from).trim()].filter(Boolean);
  };
  let parts = cut(about, /[.!?]/);
  if (parts.length === 1 && about.length > 120) parts = cut(about, /;/);
  const cap = (t: string) => t.replace(/^[a-z]/, c => c.toUpperCase());
  return { lead: parts[0] ?? '', points: parts.slice(1).map(cap) };
}

/** Triggers by their kind, in the order they first appear: topic, phrase, tool. */
export function triggerRows(triggers: string[]): [string, string[]][] {
  const by = new Map<string, string[]>();
  for (const t of triggers) {
    const m = /^([a-z]+):(.+)$/.exec(t);
    const kind = m ? m[1] : 'also', value = (m ? m[2] : t).trim();
    by.set(kind, [...(by.get(kind) ?? []), value]);
  }
  return [...by];
}

/** What a card says about a table of values: how long it is and what its columns are. */
export function tableFacts(text: string, name: string): CardFacts {
  const lines = text.split('\n').filter(l => l.trim()), sep = /\.tsv$/i.test(name) ? '\t' : ',';
  const cols = (lines[0] ?? '').split(sep).map(c => c.trim().replace(/^"|"$/g, '')).filter(Boolean);
  return { name, triggers: [], sections: [], lines: [['Rows', Math.max(0, lines.length - 1).toLocaleString('en-US')], ['Columns', cols.join(', ')]] };
}

/** What a card says about data in JSON, one value or one a line: how many there are and what each holds. */
export function jsonFacts(text: string, name: string): CardFacts {
  const none = { name, triggers: [], sections: [] };
  const keys = (v: unknown) => v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).join(', ') : '';
  try {
    if (/\.(jsonl|ndjson)$/i.test(name)) {
      const rows = text.split('\n').filter(l => l.trim());
      return { ...none, lines: [['Rows', rows.length.toLocaleString('en-US')], ['Holds', keys(JSON.parse(rows[0] ?? 'null'))]].filter(l => l[1]) as [string, string][] };
    }
    const v: unknown = JSON.parse(text);
    return { ...none, lines: (Array.isArray(v) ? [['Items', v.length.toLocaleString('en-US')], ['Holds', keys(v[0])]] : [['Holds', keys(v)]]).filter(l => l[1]) as [string, string][] };
  } catch { return none; }
}

/** What kind of thing the card is about: its icon, with the word very small beneath. */
const kindHtml = (icon: string, word: string) => `<span class="fe-ref-kind">${icon}<small>${esc(word)}</small></span>`;

const facts = new Map<string, Promise<CardFacts | null>>();
const cardBtn = (act: string, icon: string, title: string) =>
  `<button type="button" class="btn" data-icon data-size="xs" data-${act} title="${title}" aria-label="${title}">${icon}</button>`;
/** How many points and sections a card shows; the file has the rest. */
const POINTS = 4, SECTIONS = 5;

/** The card's words: what the file is, then its points, its sections and what brings it up, each a line of its own. */
function cardBody(f: CardFacts): string {
  const { lead, points } = aboutParts(f.about ?? '');
  const md = (t: string) => mdInline(t, '', { html: false });
  const line = (label: string, body: string) => `<dt>${esc(label)}</dt><dd>${body}</dd>`;
  const lines = [
    f.hint ? line('Takes', `<code>${esc(f.hint)}</code>`) : '',
    f.sections.length ? line('Inside', f.sections.slice(0, SECTIONS).map(t => `<button type="button" class="fe-ref-sec" data-sec="${esc(t)}" title="Read this part">${esc(t)}</button>`).join('')) : '',
    ...(f.lines ?? []).map(([label, value]) => line(label, `<span title="${esc(value)}">${esc(value)}</span>`)),
    ...triggerRows(f.triggers).map(([kind, values]) => line(kind[0].toUpperCase() + kind.slice(1), `<span title="${esc(values.join(', '))}">${values.map(esc).join(', ')}</span>`)),
  ].join('');
  return (lead ? `<p class="fe-ref-lead">${md(lead)}</p>` : '')
    + (points.length ? `<ul class="fe-ref-points">${points.slice(0, POINTS).map(t => `<li>${md(t)}</li>`).join('')}</ul>` : '')
    + (lines ? `<dl class="fe-ref-lines">${lines}</dl>` : '');
}

/** One card: its kind, its name, and how to read the file. With no `read` the file is named and dated, not opened. */
export interface CardOf { badge: string; name: string; path: string; url: string; read?: (text: string) => CardFacts; facts?: CardFacts; foot?: string; picture?: boolean }

/** The card for a file. It draws at once and fills in when the file has been read. With the link it hangs from,
 *  it can also open the file inside the page, under that link's line. */
export function fileCard(o: CardOf, link?: HTMLElement): HTMLElement {
  const el = document.createElement('div');
  el.className = 'fe-ctx fe-ref-card';
  const inPage = !!link?.closest('.fe-md') && !link.closest('.fe-peek');
  const head = (name: string) => `<div class="fe-ref-head">${kindHtml(icoPath(o.path), o.badge)}<span class="fe-ref-name">${esc(name)}</span>`
    + `<span class="fe-ref-do">${inPage ? cardBtn('here', UI_ICON.expand, 'Open here') : ''}${cardBtn('keep', UI_ICON.pin, 'Keep open')}</span></div>`;
  const draw = (f: CardFacts) => {
    el.innerHTML = head(f.name ?? o.name) + (o.picture ? `<img class="fe-ref-pic" src="${esc(o.url)}" alt="">` : '') + cardBody(f)
      + `<div class="fe-ref-foot">${esc(o.foot ?? o.name)}${f.updated ? ` · updated ${esc(isIsoStamp(f.updated) ? whenText(f.updated) : f.updated)}` : ''}</div>`;
  };
  el.innerHTML = `${head(o.name)}<p class="fe-ref-lead">Reading…</p>`;
  el.addEventListener('click', e => {
    const t = e.target as Element, sec = t.closest<HTMLElement>('[data-sec]');
    if (inPage && (sec || t.closest('[data-here]'))) { closeLayer(el); openInlinePeek(link!, o.path, sec?.dataset.sec); return; }
    if (!sec && !t.closest('[data-keep]')) return;
    // The card becomes a window of its own at the same spot, and the page keeps working beside it.
    const at = el.getBoundingClientRect();
    closeLayer(el);
    openPeek(o.path, { x: at.left, y: at.top });
  });
  if (!o.read) { draw({ name: o.name, triggers: [], sections: [], ...o.facts }); return el; }
  const read = o.read;
  if (!facts.has(o.url)) facts.set(o.url, fetchFileText(o.url).then(read).catch(() => null));
  void facts.get(o.url)!.then(f => { if (f) draw(f); else el.querySelector('.fe-ref-lead')!.textContent = 'Could not read this file.'; });
  return el;
}

/** How many entries a folder's card names; the folder has the rest. */
const ENTRIES = 8;
/** The card for a folder, or for the files a pattern matched in it: the first few, each a link. */
export function folderCard(name: string, dir: string, entries: Entry[], badge = 'folder'): HTMLElement {
  const el = document.createElement('div');
  el.className = 'fe-ctx fe-ref-card';
  const shown = entries.filter(e => !e.isParent && !e.isHidden).sort((a, b) => Number(b.isDir) - Number(a.isDir) || a.name.localeCompare(b.name, undefined, { numeric: true }));
  const more = shown.length - ENTRIES;
  el.innerHTML = `<div class="fe-ref-head">${kindHtml(icoFolder(), badge)}<span class="fe-ref-name">${esc(name)}</span></div>`
    + `<div class="fe-ref-list">${shown.slice(0, ENTRIES).map(e => `<a class="row" href="${esc(fileHref(dir + e.name) + (e.isDir ? '/' : ''))}">${getIcon(e, null)}<span>${esc(e.name)}</span><small>${e.isDir ? '' : esc(fmtSize(e.rawBytes))}</small></a>`).join('') || '<p class="fe-ref-lead">Empty</p>'}</div>`
    + `<div class="fe-ref-foot">${esc(dir)}${more > 0 ? ` · ${more} more` : ''}</div>`;
  return el;
}
