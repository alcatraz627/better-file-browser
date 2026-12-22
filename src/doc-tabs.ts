// A long doc read one part at a time: each heading of the chosen level becomes
// a tab under the toolbar, and only that part shows. The level is picked in the
// toolbar and remembered per file; `bfb-tabs` in the front matter sets it for a
// file nobody has picked one for. The title and front matter stay above; text
// before the first heading is its own tab. The contents card lists the open
// tab alone. Anything that points into a part (a heading link, a comment)
// opens it first, and Find looks through the whole doc.
import { drawAll } from './long-doc';
import { bfbKey } from './page-doc';
import { UI_ICON } from './control-icons';
import { rovingFocus } from './layer';
import { textPref, jsonPref } from './storage';
import { upgradeControls, type Opt, type ValuedEl } from './controls';
import { markPlace } from './nav';
import { esc } from './utils';

interface Part { id: string; name: string; head: HTMLElement | null; els: HTMLElement[] }

type Level = 1 | 2 | 3;
const levelOf = (b: Element): number => /^H[1-6]$/.test(b.tagName) ? Number(b.tagName[1]) : 0;

/** How a doc splits at a heading level: every heading of that level or above starts a part, and a
 *  lone title does not. With no level given, the highest one that appears more than once. */
export function splitParts(blocks: HTMLElement[], level?: Level): { top: HTMLElement[]; parts: Part[] } | null {
  const count = (l: number) => blocks.filter(b => levelOf(b) === l).length;
  const at = level ?? ([1, 2, 3] as const).find(l => count(l) > 1);
  if (!at) return null;
  const lead1 = blocks.find(levelOf);
  const title = lead1 && levelOf(lead1) < at && count(levelOf(lead1)) === 1 ? lead1 : undefined;
  const starts = (b: HTMLElement) => b !== title && levelOf(b) > 0 && levelOf(b) <= at;
  const first = blocks.findIndex(starts);
  if (first < 0 || blocks.filter(starts).length < 2) return null;
  const before = blocks.slice(0, first);
  const top = before.filter(b => b === title || b.matches('.fe-md-fm, .fe-diag'));
  const lead = before.filter(b => !top.includes(b));
  const parts: Part[] = lead.some(b => b.textContent?.trim()) ? [{ id: 'start', name: 'Start', head: null, els: lead }] : [];
  for (const b of blocks.slice(first)) {
    if (starts(b)) parts.push({ id: b.id, name: (b.textContent ?? '').replace(/#$/, '').trim(), head: b, els: [b] });
    else parts[parts.length - 1].els.push(b);
  }
  return { top, parts };
}

// The level picked for each file, the newest 200.
const levelPref = jsonPref<Record<string, string>>('bfb-doc-tab-level-v1', {}, v => !!v && typeof v === 'object');
function keepLevel(path: string, v: string): void {
  const m = { ...levelPref.get() };
  delete m[path];
  m[path] = v;
  const keys = Object.keys(m);
  keys.slice(0, Math.max(0, keys.length - 200)).forEach(k => delete m[k]);
  levelPref.set(m);
}

interface Live { md: HTMLElement; parts: Part[]; bar: HTMLElement; show(i: number, o?: { place?: boolean }): void; at: number }
let live: Live | null = null;
const current = () => live && live.md.isConnected ? live : null;

/** Open the tab that holds this element, if the doc is in tabs; true when it had to switch. */
export function revealInTab(el: Node | null): boolean {
  drawAll();
  const t = current();
  if (!t || !el) return false;
  const i = t.parts.findIndex(p => p.els.some(x => x === el || x.contains(el)));
  if (i < 0 || i === t.at) return false;
  t.show(i);
  return true;
}

/** The previous or next tab; false when the doc has none. */
export function stepTab(by: 1 | -1): boolean {
  const t = current();
  if (!t) return false;
  t.show(Math.min(t.parts.length - 1, Math.max(0, t.at + by)), { place: true });
  return true;
}
export const hasTabs = (): boolean => !!current();

const host = () => document.getElementById('fe-doc-tabs');
const picker = () => document.getElementById('fe-fp-tabs');

/** The page is being drawn again, or shows something with no headings: no tabs until mountTabs says so. */
export function clearTabs(): void {
  live = null;
  for (const e of [host(), picker()]) if (e) e.hidden = true;
  host()?.replaceChildren();
}

/** Offer a rendered doc's heading levels in the toolbar, and show it in tabs when one is picked. Safe to call again. */
export function mountTabs(md: HTMLElement, text: string, path: string): void {
  if (md.dataset.tabbed !== undefined) return;
  md.dataset.tabbed = '';
  const box = picker(), dd = document.getElementById('fe-fp-tabs-level') as (ValuedEl & { setOptions?(o: Opt[]): void }) | null;
  if (!box || !dd || !host()) return;
  const blocks = [...md.children] as HTMLElement[];
  const levels = ([1, 2, 3] as const).map(l => ({ l, n: blocks.some(b => levelOf(b) === l) ? splitParts(blocks, l)?.parts.length ?? 0 : 0 })).filter(x => x.n > 1);
  if (!levels.length) return;
  if (!dd.setOptions) upgradeControls(box);
  dd.setOptions!([{ value: 'off', label: 'No tabs', icon: UI_ICON.docTabs }, ...levels.map(x => ({ value: `h${x.l}`, label: `H${x.l} tabs`, icon: UI_ICON.docTabs, hint: String(x.n) }))]);
  const asked = bfbKey(text, 'bfb-tabs').toLowerCase();
  const auto = levels.find(x => blocks.filter(b => levelOf(b) === x.l).length > 1) ?? levels[0];
  const had = levelPref.get()[path] ?? (asked === 'true' ? `h${auto.l}` : asked);
  dd.value = levels.some(x => `h${x.l}` === had) ? had : 'off';
  box.hidden = false;
  box.onchange = () => { keepLevel(path, dd.value); unsplit(md); split(md, blocks, dd.value, path); };
  split(md, blocks, dd.value, path);
}

/** Back to one long page: every part and every contents row shows. */
function unsplit(md: HTMLElement): void {
  live = null;
  md.removeAttribute('data-tabs-all');
  md.querySelector(':scope > .fe-tabs-foot')?.remove();
  md.querySelectorAll('[data-tab-off]').forEach(e => e.removeAttribute('data-tab-off'));
  document.querySelectorAll<HTMLElement>('#fe-toc a[data-id]').forEach(a => { a.hidden = false; });
  const h = host();
  if (h) { h.hidden = true; h.replaceChildren(); }
  md.closest('#fe-page')?.dispatchEvent(new Event('scroll'));
}

function split(md: HTMLElement, blocks: HTMLElement[], picked: string, path: string): void {
  const made = picked === 'off' ? null : splitParts(blocks, Number(picked[1]) as Level);
  if (!made) return;
  const { top, parts } = made;
  const page = md.closest<HTMLElement>('#fe-page')!, toc = document.getElementById('fe-toc');
  const openPref = textPref(`bfb-doc-tab:${path}`, '', 'tab');

  const bar = document.createElement('div');
  bar.className = 'fe-tabs-bar';
  bar.setAttribute('role', 'tablist');
  bar.setAttribute('aria-label', 'Parts of this file');
  bar.innerHTML = parts.map((p, i) => `<button type="button" role="tab" class="fe-tabs-b" data-i="${i}" aria-selected="false" tabindex="-1" title="${esc(p.name)}">${esc(p.name)}</button>`).join('');
  const anchor = top[top.length - 1];
  host()!.replaceChildren(bar);
  host()!.hidden = false;
  // Read to the end of a part, and the next one is one click away.
  const foot = document.createElement('div');
  foot.className = 'fe-tabs-foot';
  md.append(foot);

  const btns = [...bar.querySelectorAll<HTMLElement>('.fe-tabs-b')];
  const t: Live = {
    md, parts, bar, at: -1,
    show(i, o = {}) {
      if (i === t.at) return;
      t.at = i;
      parts.forEach((p, k) => p.els.forEach(e => e.toggleAttribute('data-tab-off', k !== i)));
      btns.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      btns[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
      const step = (k: number, side: 'prev' | 'next') => parts[k] ? `<button type="button" class="btn" data-go="${k}" title="${side === 'prev' ? 'Previous part (⌥←)' : 'Next part (⌥→)'}">${side === 'prev' ? UI_ICON.prev : ''}<span>${esc(parts[k].name)}</span>${side === 'next' ? UI_ICON.next : ''}</button>` : '<span></span>';
      foot.innerHTML = step(i - 1, 'prev') + step(i + 1, 'next');
      // The contents card is the open tab's own: its headings, pictures and tables.
      const here = new Set(parts[i].els.flatMap(e => [e, ...e.querySelectorAll<HTMLElement>('h1,h2,h3,h4,[data-figure]')]).map(e => e.id).filter(Boolean));
      toc?.querySelectorAll<HTMLElement>('a[data-id]').forEach(a => { a.hidden = !here.has(a.dataset.id!); });
      openPref.set(parts[i].id);
      if (o.place) {
        if (parts[i].head) markPlace('#' + encodeURIComponent(parts[i].id));
        // Back to where the part starts, under the title, unless the title is still showing.
        const edge = anchor ? anchor.getBoundingClientRect().bottom - page.getBoundingClientRect().top + page.scrollTop : 0;
        page.scrollTop = Math.min(page.scrollTop, edge);
      }
      page.dispatchEvent(new Event('scroll'));   // the rail marks the heading in view again
    },
  };
  live = t;
  bar.addEventListener('click', e => { const b = (e.target as Element).closest<HTMLElement>('.fe-tabs-b'); if (b) t.show(Number(b.dataset.i), { place: true }); });
  rovingFocus(bar, '.fe-tabs-b', { axis: 'horizontal', onMove: b => t.show(Number(b.dataset.i), { place: true }) });
  foot.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('[data-go]');
    if (!b) return;
    t.show(Number(b.dataset.go), { place: true });
    btns[t.at].focus({ preventScroll: true });
  });

  const byHash = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  const start = byHash && md.contains(byHash) ? parts.findIndex(p => p.els.some(x => x === byHash || x.contains(byHash))) : parts.findIndex(p => p.id === openPref.get());
  t.show(Math.max(0, start));
  if (byHash && start >= 0 && byHash !== parts[start].head) byHash.scrollIntoView();
}

/** Wire links into a tabbed doc and the find box, once per page. */
export function initTabs(): void {
  // A link to a heading in another tab opens that tab before the browser jumps.
  document.addEventListener('click', e => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('#fe-page a[href^="#"]');
    if (a) revealInTab(document.getElementById(decodeURIComponent(a.getAttribute('href')!.slice(1))));
  }, true);
  addEventListener('hashchange', () => {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (revealInTab(el)) el?.scrollIntoView();
  });
  // While something is being looked for the whole doc shows, so every match counts; the tab with the last match stays open.
  const q = document.getElementById('fe-ff-q') as HTMLInputElement | null;
  const follow = () => {
    const t = current();
    if (!t) return;
    const on = !!q?.value;
    if (!on && t.md.hasAttribute('data-tabs-all')) {
      const hit = lastHit;
      [t.md, t.bar].forEach(e => e.removeAttribute('data-tabs-all'));
      revealInTab(hit);
    } else [t.md, t.bar].forEach(e => e.toggleAttribute('data-tabs-all', on));
  };
  let lastHit: Node | null = null;
  q?.addEventListener('input', follow, true);
  // Esc empties the box without saying so.
  q?.addEventListener('keydown', e => { if (e.key === 'Escape') { lastHit = document.querySelector('#fe-page mark.fe-ff-hit.on')?.closest('[data-sl], li, p, td') ?? lastHit; setTimeout(follow); } }, true);
  document.getElementById('fe-page')?.addEventListener('scroll', () => { lastHit = document.querySelector('#fe-page mark.fe-ff-hit.on')?.closest('[data-sl], li, p, td') ?? lastHit; }, { passive: true });
}
