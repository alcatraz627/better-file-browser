// A diff or patch drawn the way a code review shows it: each changed file
// under its own header with its counts, the old and new lines numbered and
// coloured, and the words that changed inside a line marked. One column or
// two, the same wherever a diff is shown (file page, preview, the editor's
// Rich view).
import { esc, fileBase, fileHref } from './utils';
import { highlightCode, renderCode, splitHighlighted, RENDER_CAPS } from './renderers';
import { segHtml, upgradeControls, type ValuedEl } from './controls';
import { UI_ICON } from './control-icons';
import { choicePref } from './storage';
import { copyWithCheck } from './copy-done';
import { fileExists } from './file-fetch';
import { go } from './nav';
import { parseDiff, pairLines, wordChanges, markHtml, type DiffFile, type DiffLine, type Hunk, type Range } from './diff-model';
import type { Toast } from './toast';

type Layout = 'one' | 'two';
const layoutPref = choicePref<Layout>('bfb-diff-layout', ['one', 'two'], 'one');
// A file with more lines than this starts folded, and draws when it is opened.
const FOLD_OVER = 800;
const STATE: Record<string, string> = { added: 'New', deleted: 'Deleted', renamed: 'Renamed', copied: 'Copied' };

// The parsed files behind each drawn diff, so a fold or a layout change draws from them again.
const drawn = new Map<string, { files: DiffFile[]; href: string }>();
let serial = 0;

const baseName = (p: string) => p.slice(p.lastIndexOf('/') + 1);
const extOf = (p: string) => { const n = baseName(p).toLowerCase(); return n.includes('.') ? n.split('.').pop()! : n; };
const count = (f: { plus: number; minus: number }) =>
  `<span class="fe-df-n" title="${f.plus} added, ${f.minus} removed">${f.plus ? `<b data-k="new">+${f.plus}</b>` : ''}${f.minus ? `<b data-k="gone">−${f.minus}</b>` : ''}</span>`;

// Five squares that show how much of a file's change is new and how much went.
function squares(f: DiffFile): string {
  const all = f.plus + f.minus;
  if (!all) return '';
  const fresh = f.plus ? Math.max(1, Math.min(f.minus ? 4 : 5, Math.round((f.plus / all) * 5))) : 0;
  return `<span class="fe-df-sq" aria-hidden="true">${Array.from({ length: 5 }, (_, i) => `<i data-k="${i < fresh ? 'new' : 'gone'}"></i>`).join('')}</span>`;
}

// The file's name first and its folder after it; a rename shows both names.
function title(f: DiffFile): string {
  const dir = (p: string) => { const d = p.slice(0, p.lastIndexOf('/') + 1); return d && `<span class="fe-df-dir">${esc(d)}</span>`; };
  const moved = f.from !== f.to && f.from && f.to;
  const old = moved ? `<span class="fe-df-from">${esc(baseName(f.from) === baseName(f.to) ? f.from : baseName(f.from))}</span><span class="fe-df-arrow" aria-label="to">→</span>` : '';
  return `<span class="fe-df-name" title="${esc(moved ? `${f.from} → ${f.to}` : f.to)}">${old}<b>${esc(baseName(f.to))}</b>${dir(f.to)}</span>`;
}

// Each side is coloured as one text, so a comment that runs over lines stays a comment.
function coloured(h: Hunk, ext: string): Map<DiffLine, string> {
  const out = new Map<DiffLine, string>();
  for (const side of ['gone', 'new'] as const) {
    const lines = h.lines.filter(l => l.kind === side || l.kind === 'same');
    const html = splitHighlighted(highlightCode(lines.map(l => l.text).join('\n'), ext));
    lines.forEach((l, i) => out.set(l, html[i] ?? esc(l.text)));
  }
  for (const p of pairLines(h.lines)) {
    if (!p.old || !p.new || p.old === p.new) continue;
    const w = wordChanges(p.old.text, p.new.text);
    if (!w) continue;
    const mark = (l: DiffLine, r: Range[]) => out.set(l, markHtml(out.get(l)!, r, 'fe-df-w'));
    mark(p.old, w.a); mark(p.new, w.b);
  }
  return out;
}

const num = (n?: number) => `<span class="fe-df-ln"${n === undefined ? '' : ` data-n="${n}"`}></span>`;
const words = (l: DiffLine, html: string) =>
  `<span class="fe-df-t">${html || ' '}${l.noEol ? '<i class="fe-df-eol" title="No line break at the end">no newline</i>' : ''}</span>`;

function hunkHtml(h: Hunk, ext: string, layout: Layout): string {
  const html = coloured(h, ext);
  const head = `<div class="fe-df-h">${h.head ? `<span>${esc(h.head)}</span>` : ''}${h.context ? `<span class="fe-df-ctx">${esc(h.context)}</span>` : ''}</div>`;
  if (layout === 'one') {
    return head + h.lines.map(l => `<div class="fe-df-l" data-k="${l.kind}">${num(l.a)}${num(l.b)}${words(l, html.get(l)!)}</div>`).join('');
  }
  const side = (l: DiffLine | undefined, which: 'old' | 'new') => l
    ? `<div class="fe-df-c" data-side="${which}" data-k="${l.kind}">${num(which === 'old' ? l.a : l.b)}${words(l, html.get(l)!)}</div>`
    : `<div class="fe-df-c none" data-side="${which}"></div>`;
  return head + pairLines(h.lines).map(p => `<div class="fe-df-2">${side(p.old, 'old')}${side(p.new, 'new')}</div>`).join('');
}

function bodyHtml(f: DiffFile, layout: Layout): string {
  const notes = [...f.notes, ...(!f.hunks.length && !f.notes.length ? [f.state === 'renamed' ? 'Moved, nothing else changed' : 'No lines changed'] : [])];
  const ext = extOf(f.to);
  return (notes.length ? `<div class="notice fe-df-note">${notes.map(esc).join(' · ')}</div>` : '') + f.hunks.map(h => hunkHtml(h, ext, layout)).join('');
}

function fileHtml(f: DiffFile, i: number, layout: Layout): string {
  const shut = f.plus + f.minus > FOLD_OVER;
  const act = (a: string, icon: string, tip: string) => `<button type="button" class="btn" data-icon data-size="sm" data-a="${a}" title="${tip}" aria-label="${tip}">${icon}</button>`;
  return `${f.lead ? `<details class="fe-df-lead"${i ? '' : ' open'}><summary>${esc(f.lead.split('\n').find(l => /^Subject:/.test(l))?.slice(9) ?? f.lead.split('\n')[0])}</summary><pre>${esc(f.lead)}</pre></details>` : ''}
  <details class="fe-df-f card" data-i="${i}"${shut ? '' : ' open'}>
    <summary><span class="fe-df-fold">${UI_ICON.chevronDown}</span>${STATE[f.state] ? `<span class="badge" data-state="${f.state}">${STATE[f.state]}</span>` : ''}${title(f)}${count(f)}${squares(f)}<span class="fe-df-acts">${act('copy', UI_ICON.copy, 'Copy the path')}${f.state === 'deleted' ? '' : act('open', UI_ICON.external, 'Open the file')}</span></summary>
    <div class="fe-df-b">${shut ? '' : bodyHtml(f, layout)}</div>
  </details>`;
}

/** A whole diff as HTML. Text holding no changed file reads as plain coloured source instead. */
export function renderDiff(text: string, href: string): string {
  const cut = text.length > RENDER_CAPS.codeChars;
  const { files } = parseDiff(cut ? text.slice(0, text.lastIndexOf('\n', RENDER_CAPS.codeChars)) : text);
  if (!files.length) return renderCode(text, 'diff');
  const id = String(++serial), layout = layoutPref.get();
  drawn.set(id, { files, href });
  // Only what is on the page is worth keeping.
  for (const k of drawn.keys()) if (Number(k) < serial - 8 && !document.querySelector(`.fe-df[data-diff="${k}"]`)) drawn.delete(k);
  const all = files.reduce((s, f) => ({ plus: s.plus + f.plus, minus: s.minus + f.minus }), { plus: 0, minus: 0 });
  const list = files.length < 2 ? '' : `<details class="fe-df-list"${files.length <= 12 ? ' open' : ''}><summary>Files</summary>${files.map((f, i) =>
    `<button type="button" class="row" data-go="${i}" title="${esc(f.to)}"><span class="fe-df-st" data-state="${f.state}" aria-hidden="true"></span><span class="fe-df-path">${esc(f.to)}</span>${count(f)}${squares(f)}</button>`).join('')}</details>`;
  return `${cut ? `<div class="notice fe-ql-note">Showing first ${RENDER_CAPS.codeChars.toLocaleString()} characters. Open the raw file for the rest.</div>` : ''}<div class="fe-df" data-diff="${id}" data-layout="${layout}">
    <div class="fe-df-bar"><span class="fe-df-sum"><b>${files.length}</b> file${files.length === 1 ? '' : 's'}</span>${count(all)}<span class="fe-df-sp"></span>
      ${files.length > 1 ? `<button type="button" class="btn" data-size="sm" data-a="fold" title="Fold or open every file">${UI_ICON.list}<span>Fold all</span></button>` : ''}
      ${segHtml(`fe-df-layout-${id}`, [{ value: 'one', label: 'Unified', hint: 'Old and new in one column' }, { value: 'two', label: 'Split', hint: 'Old beside new' }], 'How the changes are laid out')}</div>
    ${list}${files.map((f, i) => fileHtml(f, i, layout)).join('')}
  </div>`;
}

// A path in a diff is relative to the repo the diff came from, so it is looked
// for from the diff's own folder upwards.
async function findFile(path: string, href: string): Promise<string | null> {
  if (path.startsWith('/')) return await fileExists(fileHref(path)) ? fileHref(path) : null;
  let dir = decodeURIComponent(new URL('.', href).pathname);
  for (let k = 0; k < 10; k++) {
    if (await fileExists(fileHref(dir + path))) return fileHref(dir + path);
    const up = dir.replace(/[^/]*\/$/, '');
    if (up === dir || !up) break;
    dir = up;
  }
  return null;
}

/** Wire every diff on the page, now and later. `fe` is the app's root. */
export function initDiffUi(fe: HTMLElement, toast: Toast): void {
  const of = (el: Element) => { const root = el.closest<HTMLElement>('.fe-df'); return root ? { root, d: drawn.get(root.dataset.diff!) } : null; };
  const fill = (box: HTMLDetailsElement, files: DiffFile[], layout: Layout) => {
    const b = box.querySelector<HTMLElement>('.fe-df-b')!;
    if (!b.firstChild) b.innerHTML = bodyHtml(files[Number(box.dataset.i)], layout);
  };
  const boxes = (root: HTMLElement) => [...root.querySelectorAll<HTMLDetailsElement>('.fe-df-f')];
  const paintFold = (root: HTMLElement) => {
    const label = root.querySelector('[data-a="fold"] span');
    if (label) label.textContent = boxes(root).some(b => b.open) ? 'Fold all' : 'Open all';
  };
  const wire = () => fe.querySelectorAll<HTMLElement>('.fe-df:not([data-wired])').forEach(root => {
    root.dataset.wired = '';
    upgradeControls(root);
    const seg = root.querySelector<ValuedEl>('.fe-seg')!;
    seg.value = root.dataset.layout!;
    seg.addEventListener('change', () => {
      const d = drawn.get(root.dataset.diff!), layout = seg.value as Layout;
      if (!d) return;
      layoutPref.set(layout);
      root.dataset.layout = layout;
      for (const b of boxes(root)) { b.querySelector('.fe-df-b')!.innerHTML = ''; if (b.open) fill(b, d.files, layout); }
    });
    paintFold(root);
  });
  wire();
  new MutationObserver(wire).observe(fe, { childList: true, subtree: true });

  fe.addEventListener('toggle', e => {
    const box = e.target as HTMLDetailsElement, at = box.matches?.('.fe-df-f') ? of(box) : null;
    if (!at?.d) return;
    if (box.open) fill(box, at.d.files, at.root.dataset.layout as Layout);
    paintFold(at.root);
  }, true);
  // Selecting in one side of a split diff picks up that side only.
  fe.addEventListener('pointerdown', e => {
    const cell = (e.target as Element).closest<HTMLElement>('.fe-df-c');
    if (cell) cell.closest<HTMLElement>('.fe-df')!.dataset.pick = cell.dataset.side;
  });
  fe.addEventListener('click', e => {
    const t = (e.target as Element).closest<HTMLElement>('.fe-df [data-a], .fe-df [data-go]');
    const at = t && of(t);
    if (!t || !at?.d) return;
    e.preventDefault();
    const all = boxes(at.root);
    if (t.dataset.go !== undefined) {
      const box = all[Number(t.dataset.go)];
      // Its lines go in before the scroll is measured, or a folded last file could not reach the top.
      fill(box, at.d.files, at.root.dataset.layout as Layout);
      box.open = true;
      box.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      return;
    }
    if (t.dataset.a === 'fold') { const open = !all.some(b => b.open); all.forEach(b => { b.open = open; }); return; }
    const f = at.d.files[Number(t.closest<HTMLElement>('.fe-df-f')!.dataset.i)], href = at.d.href;
    if (t.dataset.a === 'copy') void copyWithCheck(t, f.to);
    else void findFile(f.to, href || fileBase() + location.pathname).then(url => { if (url) go(url, e.metaKey || e.ctrlKey ? 'chrome-tab' : 'here'); else toast(`${baseName(f.to)} is not on this Mac`); });
  });
}
