// A long doc read one part at a time: with `bfb-tabs: true` in its front
// matter, each main heading becomes a tab and only that part shows. The title
// and front matter stay above; text before the first heading is its own tab.
// The contents rail lists the tabs, with the headings of the open one under
// it. Anything that points into a part (a heading link, a comment) opens it
// first, and Find looks through the whole doc.
import { bfbKey } from './page-doc';
import { UI_ICON } from './control-icons';
import { rovingFocus } from './layer';
import { textPref } from './storage';
import { markPlace } from './nav';
import { esc } from './utils';

interface Part { id: string; name: string; head: HTMLElement | null; els: HTMLElement[] }

/** How a doc splits: the highest heading level that appears more than once, so a lone title is not a tab. */
export function splitParts(blocks: HTMLElement[]): { top: HTMLElement[]; parts: Part[] } | null {
  const level = [1, 2, 3].find(l => blocks.filter(b => b.tagName === `H${l}`).length > 1);
  if (!level) return null;
  const first = blocks.findIndex(b => b.tagName === `H${level}`);
  const before = blocks.slice(0, first);
  const title = before.find(b => /^H[12]$/.test(b.tagName));
  const top = before.filter(b => b === title || b.matches('.fe-md-fm, .fe-diag'));
  const lead = before.filter(b => !top.includes(b));
  const parts: Part[] = lead.some(b => b.textContent?.trim()) ? [{ id: 'start', name: 'Start', head: null, els: lead }] : [];
  for (const b of blocks.slice(first)) {
    if (b.tagName === `H${level}`) parts.push({ id: b.id, name: (b.textContent ?? '').replace(/#$/, '').trim(), head: b, els: [b] });
    else parts[parts.length - 1].els.push(b);
  }
  return { top, parts };
}

interface Live { md: HTMLElement; parts: Part[]; bar: HTMLElement; show(i: number, o?: { place?: boolean }): void; at: number }
let live: Live | null = null;
const current = () => live && live.md.isConnected ? live : null;

/** Open the tab that holds this element, if the doc is in tabs; true when it had to switch. */
export function revealInTab(el: Node | null): boolean {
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

/** Put a rendered doc in tabs when its front matter asks for it. Safe to call again. */
export function mountTabs(md: HTMLElement, text: string, path: string): void {
  if (md.dataset.tabbed !== undefined) return;
  md.dataset.tabbed = '';
  if (bfbKey(text, 'bfb-tabs') !== 'true') return;
  const split = splitParts([...md.children] as HTMLElement[]);
  if (!split) return;
  const { top, parts } = split;
  const page = md.closest<HTMLElement>('#fe-page')!, toc = document.getElementById('fe-toc');
  const openPref = textPref(`bfb-doc-tab:${path}`, '', 'tab');

  const bar = document.createElement('div');
  bar.className = 'fe-tabs-bar';
  bar.setAttribute('role', 'tablist');
  bar.setAttribute('aria-label', 'Parts of this file');
  bar.innerHTML = parts.map((p, i) => `<button type="button" role="tab" class="fe-tabs-b" data-i="${i}" aria-selected="false" tabindex="-1" title="${esc(p.name)}">${esc(p.name)}</button>`).join('');
  const anchor = top[top.length - 1];
  if (anchor) anchor.after(bar); else md.prepend(bar);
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
      // The rail keeps every tab's own row and only the open tab's headings under it.
      const heads = new Set(parts[i].els.flatMap(e => [e, ...e.querySelectorAll<HTMLElement>('h1,h2,h3,h4')]).map(e => e.id).filter(Boolean));
      const tabIds = new Set(parts.map(p => p.id)), topIds = new Set(top.map(e => e.id));
      toc?.querySelectorAll<HTMLElement>('a[data-id]').forEach(a => {
        const id = a.dataset.id!;
        a.hidden = !heads.has(id) && !tabIds.has(id) && !topIds.has(id);
        a.classList.toggle('tab', tabIds.has(id));
      });
      openPref.set(parts[i].id);
      if (o.place) {
        if (parts[i].head) markPlace('#' + encodeURIComponent(parts[i].id));
        // The bar sticks, so its own place says nothing; what stands above it does.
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
      t.md.removeAttribute('data-tabs-all');
      revealInTab(hit);
    } else t.md.toggleAttribute('data-tabs-all', on);
  };
  let lastHit: Node | null = null;
  q?.addEventListener('input', follow, true);
  // Esc empties the box without saying so.
  q?.addEventListener('keydown', e => { if (e.key === 'Escape') { lastHit = document.querySelector('#fe-page mark.fe-ff-hit.on')?.closest('[data-sl], li, p, td') ?? lastHit; setTimeout(follow); } }, true);
  document.getElementById('fe-page')?.addEventListener('scroll', () => { lastHit = document.querySelector('#fe-page mark.fe-ff-hit.on')?.closest('[data-sl], li, p, td') ?? lastHit; }, { passive: true });
}
