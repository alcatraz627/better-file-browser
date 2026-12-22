// Finding one's place in a file being read: the contents list and the heading in
// view, the lines with a problem, and the way from a line to its spot on the page.
import type { Diagnostic } from './formats';
import { UI_ICON } from './control-icons';
import { esc } from './utils';

/** One problem: its line number, which jumps to the source, and what is wrong. */
export const diagRow = (d: Diagnostic) =>
  `<button type="button" class="fe-diag-row ${d.severity}" data-line="${d.line}" title="Show line ${d.line} in the source"><span class="fe-diag-ln">${d.line}</span><span>${esc(d.message)}</span></button>`;

/** The problems a checker found, as one quiet strip; each line number jumps to the source. */
export function diagStrip(diags: Diagnostic[]): string {
  if (!diags.length) return '';
  const errors = diags.filter(d => d.severity === 'error').length;
  const warns = diags.length - errors;
  const head = [errors && `${errors} error${errors > 1 ? 's' : ''}`, warns && `${warns} warning${warns > 1 ? 's' : ''}`].filter(Boolean).join(', ');
  const rows = diags.slice(0, 8).map(diagRow).join('');
  const more = diags.length > 8 ? `<span class="fe-diag-more">and ${diags.length - 8} more</span>` : '';
  return `<details class="fe-diag card ${errors ? 'error' : 'warn'}"${errors ? ' open' : ''}><summary>${head}</summary>${rows}${more}</details>`;
}

/** Marks the source rows that have a problem, with the message on hover. */
export function markRows(rows: ArrayLike<Element>, diags: Diagnostic[]): void {
  for (const d of diags) {
    const row = rows[d.line - 1] as HTMLElement | undefined;
    if (!row) continue;
    if (!row.classList.contains('err')) row.classList.add(d.severity === 'error' ? 'err' : 'warn');
    if (d.severity === 'error') row.classList.replace('warn', 'err');
    row.title = row.title ? `${row.title}\n${d.message}` : d.message;
    row.dataset.tip = 'problem';
    row.dataset.line = String(d.line);
  }
}

// What a picture or table is called in the contents: the picture's own words or
// file name, the table's first row. A picture inside a link is a badge or a button, and is left out.
function figureName(f: HTMLElement): string {
  if (f instanceof HTMLImageElement) return f.closest('a') ? '' : f.alt.trim() || decodeURIComponent(f.src.startsWith('data:') ? 'Picture' : f.src.split(/[?#]/)[0].split('/').pop() || 'Picture');
  return [...f.querySelector('tr')?.children ?? []].map(c => c.textContent!.trim()).filter(Boolean).join(', ') || 'Table';
}

// List the headings (the renderer gave them ids) in the rail, with the pictures
// and tables under the heading they follow; returns how many rows.
export function buildToc(page: HTMLElement, toc: HTMLElement): number {
  const heads = [...page.querySelectorAll<HTMLElement>('.fe-md :is(h1,h2,h3,h4,img,table)')];
  let under = 1, n = 0;
  toc.innerHTML = heads.map(h => {
    if (/^(IMG|TABLE)$/.test(h.tagName)) {
      const name = figureName(h);
      if (!name) return '';
      h.id ||= `bfb-figure-${++n}`;
      h.dataset.figure = '';
      return `<a href="#${esc(h.id)}" class="row fe-toc-fig fe-toc-h${Math.min(4, under + 1)}" data-id="${esc(h.id)}" title="${esc(name)}">${h.tagName === 'IMG' ? UI_ICON.image : UI_ICON.table}<span>${esc(name)}</span></a>`;
    }
    under = Number(h.tagName[1]);
    const text = (h.textContent || '').replace(/#$/, '').trim();
    return `<a href="#${esc(h.id)}" class="row fe-toc-${h.tagName.toLowerCase()}" data-id="${esc(h.id)}" title="${esc(text)}">${esc(text)}</a>`;
  }).join('');
  return toc.childElementCount;
}

// Mark the ToC row of the heading in view, on every scroll of the page.
export function spy(page: HTMLElement, toc: HTMLElement): void {
  // Headings in a tab that is not open are not on the page to be read.
  const heads = [...page.querySelectorAll<HTMLElement>('.fe-md h1, .fe-md h2, .fe-md h3, .fe-md h4')].filter(h => !h.closest('[data-tab-off]'));
  const top = page.getBoundingClientRect().top + 40;
  // The section you are reading: the last heading above the line, the first
  // one before any is reached, and the last one once a page that scrolls is
  // scrolled to its end. A page too short to scroll sits at its top, so its
  // first heading stays marked there.
  let current: HTMLElement | null = heads[0] ?? null;
  for (const h of heads) { if (h.getBoundingClientRect().top <= top) current = h; else break; }
  if (heads.length && page.scrollTop > 0 && page.scrollTop + page.clientHeight >= page.scrollHeight - 2) current = heads[heads.length - 1];
  // A heading picked from the contents stays marked while it is on screen,
  // even when the page cannot scroll it to the top.
  const picked = toc.dataset.pin ? document.getElementById(toc.dataset.pin) : null;
  if (picked) {
    const r = picked.getBoundingClientRect(), p = page.getBoundingClientRect();
    if (r.top >= p.top - 1 && r.top < p.bottom) current = picked;
  }
  let on: HTMLElement | null = null;
  toc.querySelectorAll<HTMLElement>('a').forEach(a => { const hit = !!current && a.dataset.id === current.id; a.classList.toggle('on', hit); if (hit) on = a; });
  // Keep the marked row in view inside the rail.
  const box = toc;
  const row = on as HTMLElement | null;
  if (row) {
    const r = row.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (r.top < b.top || r.bottom > b.bottom) box.scrollTop += r.top - b.top - box.clientHeight / 3;
  }
}

/** A line asked for in a file with no symbols still lights and comes into view. */
export function goLinePlain(page: HTMLElement, [from, to]: [number, number]): boolean {
  const rows = page.querySelectorAll<HTMLElement>('.fe-cl');
  if (!rows[from - 1]) return false;
  for (let n = from; n <= Math.min(to, rows.length); n++) rows[n - 1].classList.add('at');
  rows[from - 1].scrollIntoView({ block: 'center' });
  return true;
}

/** A rendered document has no lines, so the block holding the line's first words is shown and lit for a moment. */
export function goLineRendered(page: HTMLElement, text: string, line: number): boolean {
  const words = (text.split('\n')[line - 1] ?? '').replace(/^[\s>#*+|-]+|^\s*\d+[.)]\s+|\[[ x]\]/g, ' ').replace(/[*_`|]|\]\([^)]*\)|\[/g, ' ').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return false;
  const flat = (s: string) => s.replace(/\s+/g, ' ').trim();
  for (const n of [8, 4, 2, 1]) {
    const want = words.slice(0, n).join(' ');
    const hit = [...page.querySelectorAll<HTMLElement>('h1,h2,h3,h4,h5,h6,p,li,tr,pre,dt,dd')].filter(b => flat(b.textContent ?? '').includes(want)).pop();
    if (!hit) continue;
    hit.scrollIntoView({ block: 'center' });
    hit.classList.add('fe-area-flash');
    setTimeout(() => hit.classList.remove('fe-area-flash'), 1600);
    return true;
  }
  return false;
}

/** Where in the source the reader is: the first block at the top of the view, found by its words. Zero when it cannot be placed. */
export function readingOffset(page: HTMLElement, text: string): number {
  if (page.scrollTop < 8) return 0;
  const top = page.getBoundingClientRect().top;
  const blocks = page.querySelectorAll<HTMLElement>('h1,h2,h3,h4,h5,h6,p,li,pre,td,.fe-cl');
  for (let i = 0; i < blocks.length && i < 20000; i++) {
    const r = blocks[i].getBoundingClientRect();
    if (r.bottom <= top) continue;
    // The first few words as written; marks like ** can split longer runs, so try shorter ones too.
    const words = (blocks[i].textContent ?? '').replace(/^\d+(?=\D)/, '').trim().split(/\s+/);
    for (const n of [6, 3, 1]) {
      const at = text.indexOf(words.slice(0, n).join(' '));
      if (words[0] && at >= 0) return at;
    }
    return 0;
  }
  return 0;
}
