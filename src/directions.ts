// A directions doc (DIRECTIONS.md, or any *directions*.md) is a plan the owner
// reads to pick what comes next: tables of tasks, each row carrying a state
// mark (needs you, waiting, ready, parked, done). It is one of the doc views
// (docview.ts). On its file page the doc gains what to do next at the top,
// then one pinned row of controls: Doc or List, a chip per state (any mix),
// Overview or Full, a filter box, and a line saying what is showing. One
// filter record drives the doc, the list and the page address
// (directions-state.ts). Bare marks read as named pills, the doc's key to the
// marks folds away, and pictures open large. The markdown is untouched.
import { esc } from './utils';
import type { DocView } from './docview';
import { markDocView } from './docview';
import { pillHtml, meterHtml, chipBarHtml, toneStates, type Tally } from './docview-status';
import { wireMedia } from './docview-media';
import { readDirections, applyLinks, askedFor, countsOf, sayOf, tasksOf, STATE_COL } from './directions-model';
import { chipsHtml, isAttached, linkStates, rowLinks, type LinkStates } from './directions-links';
import { nextHead, nextHeadHtml, tabTitle } from './directions-head';
import { applyView, mountDepth, markOutline, savedDepth, saveDepth } from './directions-views';
import { markDone } from './directions-done';
import { UI_ICON } from './control-icons';
import { mountList, mountLayoutSeg, listRow, savedLayout, saveLayout } from './directions-list';
import { startFilter, hashFor, filterFromHash, isFiltered, isDirectionsDoc, ownsHash, DIR_STATES, rowState, type DirFilter, type DirState } from './directions-state';
import { markPlace } from './nav';
import { reduced } from './motion';
import { BASE, FLASH } from './motion-scale';

/** Light a row up for a moment, so the eye finds it after a jump. */
function flashRow(row: HTMLTableRowElement): void {
  row.dataset.flash = '';
  // With less motion the tint holds still instead of fading.
  const still = reduced(), lit = 'color-mix(in srgb, var(--ac) 24%, transparent)', ms = still ? FLASH : FLASH + BASE;
  for (const td of row.cells) td.animate([{ backgroundColor: lit }, { backgroundColor: still ? lit : 'transparent' }], { duration: ms, easing: 'ease-out' });
  window.setTimeout(() => delete row.dataset.flash, ms);
}

export { DIR_STATES, isDirectionsDoc, rowState, type DirState };

const marksIn = (text: string) => DIR_STATES.filter(s => text.includes(s.mark)).length;
/** The doc's key to its own marks: a line naming three or more of them, which repeats what the state bar says. */
export const isMarkKey = (text: string): boolean => /^\s*\**(marks|key|legend|states?)\**\s*:?/i.test(text) && marksIn(text) >= 3;
/** A table row that is the key rather than a task: no task row carries three state marks. */
const isKeyRow = (text: string): boolean => marksIn(text) >= 3;

const tallies = (t: Record<DirState, number>): Tally[] => DIR_STATES.map(s => ({ state: s.id, n: t[s.id], label: s.label }));

/** Add the bar, the meters, the pills and the row marks to a rendered directions doc. Safe to call again. */
export function enhanceDirections(root: HTMLElement): void {
  if (root.dataset.directions) return;
  // Read before anything below rewrites the cells.
  const model = readDirections(root);
  const allRows = [...root.querySelectorAll<HTMLTableRowElement>('tbody tr')];
  const keyRows = allRows.filter(r => isKeyRow(r.textContent ?? ''));
  const rows = model.rows.map(r => r.el);
  if (!model.rows.some(r => r.state)) return;
  root.dataset.directions = 'on';
  // A line of the overview table only names a direction; it is not a task, so it takes no state and no count.
  // Nor is a task an ask is already about counted again, though it shows its state.
  const paintStates = () => {
    const asked = askedFor(model);
    for (const r of model.rows) if (r.state && !r.summary) { r.el.dataset.state = r.state; r.el.toggleAttribute('data-asked', asked.has(r)); }
  };
  paintStates();
  let counts = countsOf(model);
  document.title = tabTitle(counts, decodeURIComponent(location.pathname));

  // A cell that starts with a mark gets a pill naming it: the mark alone or the
  // mark and its own name become the pill, and the words after that stay
  // ("🟠 waiting on K1" is a waiting pill, then "on K1").
  const stateCol = (td: HTMLTableCellElement) => STATE_COL.test((td.closest('table')?.tHead?.rows[0]?.cells[td.cellIndex]?.textContent ?? '').trim().toLowerCase());
  for (const td of rows.flatMap(r => [...r.cells])) {
    const text = td.textContent?.trim() ?? '';
    const s = DIR_STATES.find(x => text.startsWith(x.mark));
    if (!s) continue;
    const { said, note } = sayOf(text, s.id, stateCol(td));
    if (!note) { td.innerHTML = pillHtml(s.id, said); continue; }
    const walker = document.createTreeWalker(td, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode() as Text | null; n; n = walker.nextNode() as Text | null) {
      const at = n.data.indexOf(s.mark);
      if (at < 0) continue;
      const after = n.splitText(at);
      const own = after.data.slice(s.mark.length).trimStart();
      after.data = ' ' + (own.toLowerCase().startsWith(s.label) ? own.slice(s.label.length).replace(/^[\s,.:;·]+/, '') : own);
      after.before(document.createRange().createContextualFragment(pillHtml(s.id, s.label)));
      break;
    }
  }
  toneStates(root);
  // What is attached to a row reads as chips after its words.
  const drawLinks = (known?: LinkStates) => {
    for (const r of model.rows) {
      const ls = r.links.length ? rowLinks(r.el) : [];
      for (const a of r.el.querySelectorAll<HTMLAnchorElement>('td > a[href]')) {
        const l = ls.find(x => x.href === a.href);
        if (l && (a.classList.contains('chip') || isAttached(a))) a.outerHTML = chipsHtml([l], known);
      }
    }
  };
  drawLinks();
  // The doc's key to the marks moves into the legend, its note to agents steps
  // aside, and its date moves into the state bar.
  for (const r of keyRows) r.hidden = true;
  const keys: Element[] = [];
  for (const p of root.querySelectorAll<HTMLElement>(':scope > p, :scope > ul > li')) {
    const text = p.textContent ?? '';
    if (isMarkKey(text) && p.matches('p')) keys.push(p.cloneNode(true) as Element);
    if (isMarkKey(text) || /^\s*\**reader\**\s*:/i.test(text) || (model.lastUpdated && /^\s*\**last updated/i.test(text))) p.hidden = true;
  }

  // A cell of the overview naming a section links to it, with a meter of that
  // section's tasks, if it has any. The headings themselves stay plain: the
  // pills and the Contents counts say it.
  const within = (r: (typeof model.rows)[number], top: (typeof model.sections)[number]) => { for (let s = r.section; s; s = s.parent) if (s === top) return true; return false; };
  const drawMeters = () => { for (const line of model.rows) {
    const s = line.names;
    if (!s?.el.id || s.overview !== line) continue;
    const name = (s.el.firstChild?.textContent ?? '').trim();
    const bare = (x: string) => x.replace(/^[^\p{L}\p{N}]+/u, '').replace(/^\d+[.)]?\s*/, '').trim().toLowerCase();
    const td = [...line.el.cells].slice(0, 2).find(c => c.dataset.dirLink || c.querySelector('a[href^="#"]') || bare(c.textContent ?? '') === bare(name));
    if (!td) continue;
    td.dataset.dirLink = s.el.id;
    if (!td.querySelector('a')) td.innerHTML = `<a href="#${esc(s.el.id)}">${esc(td.textContent!.trim())}</a>`;
    td.querySelector('.fe-dv-meter')?.remove();
    const mine = tasksOf(model).filter(r => within(r, s)), n = { needs: 0, waiting: 0, ready: 0, parked: 0, done: 0 };
    for (const r of mine) if (r.state) n[r.state]++;
    const open = `${mine.length - n.done} open`;
    td.insertAdjacentHTML('beforeend', meterHtml(tallies(n), counts.share ? `${n.done}/${mine.length}` : open, counts.share ? `${n.done} of ${mine.length} done` : open));
  } };
  drawMeters();

  const tasks = model.rows.filter(r => !r.summary).map(r => r.el);
  let next = nextHead(model);
  // One row of controls: Doc or List, the state chips, Overview or Full, the
  // filter box, then a status line that says what is showing.
  const bar = document.createElement('div');
  bar.className = 'fe-dir-sum';
  bar.innerHTML = `<div class="fe-dir-chips">${chipBarHtml(tallies(counts.by))}</div>`
    + `<label class="fe-dir-q" title="Narrow the rows to those holding these words"><input type="search" class="tb" data-size="sm" data-lead="search" placeholder="Filter rows" spellcheck="false" autocomplete="off" aria-label="Filter rows"></label>`
    + `<span class="fe-dir-status" aria-live="polite"></span>`;
  const h1 = root.querySelector('h1');
  if (h1) h1.after(bar); else root.prepend(bar);
  const chips = bar.querySelector<HTMLElement>('.fe-dir-chips')!;
  const qBox = bar.querySelector<HTMLInputElement>('.fe-dir-q input')!;
  const status = bar.querySelector<HTMLElement>('.fe-dir-status')!;
  // Rows the doc gives no state are counted, not silently left out.
  const unmarked = tasksOf(model).filter(r => !r.state).length;

  // What to do next, above the bar; each item jumps to its row and flashes it.
  const head = document.createElement('section');
  head.className = 'fe-dir-next';
  head.setAttribute('aria-label', 'What to do next');
  head.innerHTML = nextHeadHtml(model, next);
  bar.before(head);

  markDone(model);
  let f: DirFilter = startFilter(location.hash, { layout: savedLayout(), depth: savedDepth() });
  const layoutSeg = mountLayoutSeg(bar, l => { saveLayout(l); set({ layout: l }); });
  const depthSeg = mountDepth(bar, d => { saveDepth(d); set({ depth: d }); });
  bar.append(qBox.parentElement!, status);

  // Show a row in the doc: a row the filter hides brings the whole doc back.
  const jump = (row: HTMLTableRowElement) => {
    if (row.hidden || f.layout !== 'doc') set({ layout: 'doc', ...(row.hidden ? { states: new Set(), q: '', depth: 'full' as const } : {}) });
    row.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' });
    flashRow(row);
  };
  const list = mountList(bar, model, {
    row: jump,
    section: id => { set({ layout: 'doc' }); document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' }); },
  });

  // The doc's "How to read this" section explains the marks and the layout;
  // it folds into a legend at the end of the bar instead of taking a screen.
  // A doc that explains its marks in a line of its own gets one too.
  const howTo = model.sections.find(s => s.level === 2 && /^how to read/i.test(s.title) && !model.rows.some(r => !r.summary && r.section === s));
  if (howTo || keys.length) {
    const parts: Element[] = howTo ? [] : keys;
    for (let n = howTo?.el.nextElementSibling; n && !/^H[12]$/.test(n.tagName) && !n.matches('.fe-dir-next, .fe-dir-sum, .fe-dir-list'); n = n.nextElementSibling) parts.push(n);
    const legend = document.createElement('details');
    legend.className = 'fe-dir-legend';
    legend.innerHTML = `<summary class="fe-dir-legend-b" title="How to read this doc">${UI_ICON.info}</summary><div class="fe-dir-legend-body"><div class="fe-dir-legend-h">${esc(howTo?.title ?? 'How to read this')}</div></div>`;
    legend.querySelector('.fe-dir-legend-body')!.append(...parts);
    // The marks key hides from the doc because the chips name each state; in the legend it is the point.
    legend.querySelectorAll<HTMLElement>('[hidden]').forEach(n => { n.hidden = false; });
    bar.append(legend);
    if (howTo) {
      howTo.el.hidden = true;
      document.querySelector(`#fe-toc a[data-id="${CSS.escape(howTo.el.id)}"]`)?.remove();
    }
    // A click outside closes it, as a menu would.
    document.addEventListener('pointerdown', e => { if (legend.open && !legend.contains(e.target as Node)) legend.open = false; });
  }

  // Draw everything from the filter, then write it to the address.
  function render(): void {
    applyView(root, model, f);
    list.paint(f);
    root.dataset.dirLayout = f.layout;
    layoutSeg.set(f.layout);
    depthSeg.set(f.depth);
    chips.querySelectorAll<HTMLElement>('.fe-dv-chip').forEach(c => c.setAttribute('aria-pressed', String(f.states.has(c.dataset.state as DirState))));
    if (qBox.value !== f.q && document.activeElement !== qBox) qBox.value = f.q;
    const shown = tasks.filter(r => !r.hidden).length;
    status.innerHTML = isFiltered(f)
      ? `Showing ${shown} of ${tasks.length} <button type="button" class="fe-dir-clear" title="Show every row again">Clear</button>`
      : [counts.share ? `<span class="fe-dir-total" title="${counts.share.done} of ${counts.share.of} tasks done">${counts.share.done}/${counts.share.of} done</span>` : '',
        unmarked ? `<span class="fe-dir-unmarked" title="Rows with no state mark or state word">${unmarked} unmarked</span>` : '',
        next.staleDays !== null ? `<span class="fe-dir-next-stale" title="The doc's Last updated line">updated ${next.staleDays} days ago</span>`
          : model.lastUpdated ? `<span title="The doc's Last updated line">updated ${model.lastUpdated.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>` : ''].filter(Boolean).join('');
    status.dataset.filtered = String(isFiltered(f));
    if (ownsHash(location.hash)) {
      const want = hashFor(f);
      const cur = location.hash.startsWith('#dir?') ? location.hash : '';
      if (want !== cur && (want || cur)) markPlace(want || '');
    }
  }
  function set(p: Partial<DirFilter>): void { f = { ...f, ...p }; render(); }

  chips.addEventListener('click', e => {
    const c = (e.target as Element).closest<HTMLElement>('.fe-dv-chip');
    if (!c) return;
    const s = new Set(f.states), id = c.dataset.state as DirState;
    if (s.has(id)) s.delete(id); else s.add(id);
    set({ states: s });
  });
  let typing = 0;
  qBox.addEventListener('input', () => { clearTimeout(typing); typing = window.setTimeout(() => set({ q: qBox.value }), 120); });
  qBox.addEventListener('keydown', e => { if (e.key === 'Escape' && qBox.value) { e.stopPropagation(); qBox.value = ''; set({ q: '' }); } });
  status.addEventListener('click', e => { if ((e.target as Element).closest('.fe-dir-clear')) { qBox.value = ''; set({ states: new Set(), q: '' }); } });
  head.addEventListener('click', e => {
    const t = e.target as Element;
    const more = t.closest<HTMLElement>('[data-more]');
    if (more) { qBox.value = ''; set({ states: new Set([more.dataset.more as DirState]), q: '' }); return; }
    const at = Number(t.closest<HTMLElement>('[data-row]')?.dataset.row);
    const row = model.rows[at]?.el;
    if (!row) return;
    // While the list shows, the head's links find the row in the list.
    if (f.layout === 'list') {
      if (row.hidden) set({ states: new Set(), q: '', depth: 'full' });
      const hit = listRow(root, at);
      if (hit) { hit.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' }); flashRow(hit); return; }
    }
    jump(row);
  });
  // The contents rail lists the doc's headings; picking one reads it in the doc.
  document.getElementById('fe-toc')?.addEventListener('click', e => { if (f.layout === 'list' && (e.target as Element).closest('a')) set({ layout: 'doc' }); }, true);
  // An address edited by hand, or pasted in, takes over.
  addEventListener('hashchange', () => { const p = filterFromHash(location.hash); if (p) { f = { ...f, ...p }; render(); } });
  // The bar stays pinned while the doc scrolls; the list's group headings sit under it.
  new ResizeObserver(() => root.style.setProperty('--dir-bar-h', `${bar.offsetHeight}px`)).observe(bar);
  render();
  markOutline(model);

  // Then what the links say now. A task whose page or pull request waits on the owner joins the others that do.
  const linked = model.rows.flatMap(r => r.links);
  if (linked.some(l => l.kind === 'decision' || l.kind === 'pr')) void linkStates(linked).then(known => {
    if (!known.size || !root.isConnected) return;
    drawLinks(known);
    const was = new Map(model.rows.map(r => [r, r.el.dataset.state]));
    if (applyLinks(model, known)) {
      for (const r of model.rows) if (r.state === 'needs' && was.get(r) !== 'needs' && !r.summary) {
        const pill = r.el.querySelector<HTMLElement>('.fe-dv-pill');
        if (pill) { pill.outerHTML = pillHtml('needs', 'needs you').replace('<span ', `<span title="Marked ${esc(pill.textContent ?? '')}; what it links waits on you" `); }
      }
      paintStates();
      counts = countsOf(model);
      document.title = tabTitle(counts, decodeURIComponent(location.pathname));
      next = nextHead(model);
      chips.innerHTML = chipBarHtml(tallies(counts.by), '', [...f.states]);
      drawMeters();
      markOutline(model);
    }
    head.innerHTML = nextHeadHtml(model, next, known);
    list.known(known);
    render();
  });
}

/** The directions view: decorates a rendered directions doc in place, and opens its pictures large. */
export const directionsView: DocView = {
  id: 'directions',
  on: 'file',
  claims: path => isDirectionsDoc(path),
  mount({ root, toast }) {
    if (root.dataset.docview) return true;
    enhanceDirections(root);
    markDocView(root, 'directions');
    wireMedia(root, toast);
    return true;
  },
};
