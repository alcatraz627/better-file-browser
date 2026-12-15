// The files around the one being previewed: a list down the side of the
// floating preview, and Previous and Next with the place in the folder. The
// folder itself is behind the scrim then, so this is how you see and reach
// its other files without closing the preview.
import type { Entry, IconRule } from './types';
import { getIcon } from './icons';
import { flagPref } from './storage';
import { UI_ICON } from './control-icons';
import { esc } from './utils';

export interface Around { files: Entry[]; at: number }
interface Source {
  /** The folder's files that have a preview, in the order on screen, and where this one sits (-1: not among them). */
  around(e: Entry): Around;
  show(e: Entry): void;
}

let source: Source | null = null;
export function setPreviewFiles(s: Source): void { source = s; }

const open = flagPref('bfb-preview-files-v1', true);
// A folder can hold thousands of files; the list draws this many on each side.
const REACH = 100;

export const STEP_HTML = `
  <span id="fe-ql-step" role="group" aria-label="Files in this folder" hidden>
    <button id="fe-ql-prev" class="btn" data-icon title="Previous file (↑)" aria-label="Previous file">${UI_ICON.prev}</button>
    <span id="fe-ql-at"></span>
    <button id="fe-ql-next" class="btn" data-icon title="Next file (↓)" aria-label="Next file">${UI_ICON.next}</button>
  </span>`;
export const LIST_BTN = `<button id="fe-ql-list" class="btn" data-icon title="Files in this folder (l)" aria-label="Files in this folder" hidden>${UI_ICON.list}</button>`;

const el = (id: string) => document.getElementById(id)!;
let drawn: { files: Entry[]; from: number; to: number } | null = null;
const same = (a: Entry[], b: Entry[]) => a.length === b.length && a.every((x, i) => x === b[i]);

/** Show the file before or after this one; false when there is none that way. */
export function stepPreview(e: Entry, dir: 1 | -1): boolean {
  const a = source?.around(e);
  const to = a && a.at >= 0 ? a.files[a.at + dir] : undefined;
  if (!to) return false;
  source!.show(to);
  return true;
}

export function toggleFileList(): void {
  open.set(!open.get());
  paintOpen();
}
function paintOpen(): void {
  const on = open.get(), btn = el('fe-ql-list');
  btn.classList.toggle('on', on);
  btn.setAttribute('aria-pressed', String(on));
  el('fe-ql-files').hidden = btn.hidden || !on;
  if (!el('fe-ql-files').hidden) el('fe-ql-files').querySelector('.active')?.scrollIntoView({ block: 'nearest' });
}

/** Redraw for the file now shown, or put it all away with null (a note being edited, a file from elsewhere). */
export function paintPreviewFiles(e: Entry | null, rules: IconRule[] | null): void {
  const a = e && source ? source.around(e) : null;
  const some = !!a && a.at >= 0 && a.files.length > 1;
  el('fe-ql-step').hidden = el('fe-ql-list').hidden = !some;
  const list = el('fe-ql-files');
  if (!some) { list.replaceChildren(); drawn = null; paintOpen(); return; }
  const { files, at } = a!;
  el('fe-ql-at').textContent = `${at + 1} of ${files.length}`;
  (el('fe-ql-prev') as HTMLButtonElement).disabled = at === 0;
  (el('fe-ql-next') as HTMLButtonElement).disabled = at === files.length - 1;
  if (!drawn || at < drawn.from || at >= drawn.to || !same(drawn.files, files)) {
    const from = Math.max(0, at - REACH), to = Math.min(files.length, at + REACH + 1);
    const more = (n: number) => n ? `<div class="fe-ql-more">${n} more</div>` : '';
    // Arrows walk the list from anywhere in the preview, so its rows stay out of the Tab order.
    list.innerHTML = more(from)
      + files.slice(from, to).map((f, i) => `<a href="${esc(f.href)}" class="row" tabindex="-1" data-at="${from + i}" title="${esc(f.name)}">${getIcon(f, rules)}<span>${esc(f.name)}</span></a>`).join('')
      + more(files.length - to);
    drawn = { files, from, to };
  }
  list.querySelectorAll<HTMLElement>('.row').forEach(r => {
    const on = Number(r.dataset.at) === at;
    r.classList.toggle('active', on);
    if (on) r.setAttribute('aria-current', 'true'); else r.removeAttribute('aria-current');
  });
  paintOpen();
}

export function initPreviewFiles(current: () => Entry | null): void {
  el('fe-ql-list').addEventListener('click', toggleFileList);
  const step = (dir: 1 | -1) => { const e = current(); if (e) stepPreview(e, dir); };
  el('fe-ql-prev').addEventListener('click', () => step(-1));
  el('fe-ql-next').addEventListener('click', () => step(1));
  // Each row is a link, so a middle click, a ⌘ click and the browser's own menu open the file in a new tab.
  el('fe-ql-files').addEventListener('click', ev => {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    const row = (ev.target as HTMLElement).closest<HTMLElement>('.row');
    const f = row && drawn?.files[Number(row.dataset.at)];
    if (f) { ev.preventDefault(); source?.show(f); }
  });
}
