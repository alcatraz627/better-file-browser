// Resting on a saved row shows a card with its path and tags. It sits over the
// listing, so it takes no clicks: the pointer passes through it to the row
// underneath, and it goes away once the pointer leaves the list.
import { el } from './el';
import { isViewPath } from './find';
import { raise } from './layer';
import { getSaved, getTags, homeDir } from './storage';
import { esc } from './utils';

/** Show the card for rows of `list`; the page's own path decides which home folder reads as "~". */
export function savedCard(list: HTMLElement, rawPath: string): { hide(): void } {
  const card = document.createElement('div');
  card.id = 'fe-sv-card';
  card.hidden = true;
  el('fe').append(card);
  let cardTimer: ReturnType<typeof setTimeout> | null = null, cardFor: HTMLElement | null = null;
  function hideCard(): void {
    if (cardTimer) { clearTimeout(cardTimer); cardTimer = null; }
    card.hidden = true; cardFor = null;
  }
  function showCard(item: HTMLElement): void {
    const p = getSaved().find(x => x.path === item.dataset.path);
    if (!p) return;
    const colour = new Map(getTags().map(t => [t.name, t.color]));
    const home = homeDir(rawPath);
    const where = isViewPath(p.path) ? 'Saved view in ' + p.path.split('#')[0] : p.path;
    card.innerHTML = `<b>${esc(p.label || where)}</b><span class="fe-svc-path">${esc(home && where.startsWith(home) ? '~' + where.slice(home.length) : where)}</span>`
      + ((p.tags ?? []).length ? `<span class="fe-svc-tags">${p.tags!.map(t => `<span class="chip fe-lens-tag" data-size="sm"><i style="--dot:${esc(colour.get(t) ?? '#8b949e')}"></i>${esc(t)}</span>`).join('')}</span>` : '')
      + `<span class="fe-svc-hint">Double-click to rename · drag to reorder</span>`;
    const r = item.getBoundingClientRect();
    card.hidden = false;
    raise(card);
    const h = card.offsetHeight, w = card.offsetWidth;
    // Beside the sidebar, level with the row, so it never covers the rows a
    // person moves on to; below the row only when the window is too narrow.
    const sideRight = el('fe-side').getBoundingClientRect().right;
    if (sideRight + 8 + w <= innerWidth - 8) {
      card.style.left = `${Math.round(sideRight + 8)}px`;
      card.style.top = `${Math.round(Math.max(8, Math.min(r.top - 4, innerHeight - h - 8)))}px`;
    } else {
      card.style.left = `${Math.round(r.left + 24)}px`;
      card.style.top = `${Math.round(r.bottom + h + 8 > innerHeight ? r.top - h - 4 : r.bottom + 4)}px`;
    }
    cardFor = item;
  }
  list.addEventListener('pointerover', e => {
    const item = (e.target as Element).closest<HTMLElement>('.fe-pl-item');
    if (item === cardFor) { if (cardTimer) { clearTimeout(cardTimer); cardTimer = null; } return; }
    if (cardTimer) clearTimeout(cardTimer);
    if (!item || item.classList.contains('dragging') || item.querySelector('.editing')) { cardTimer = setTimeout(hideCard, 150); return; }
    cardTimer = setTimeout(() => { cardTimer = null; hideCard(); showCard(item); }, card.hidden ? 450 : 120);
  });
  list.addEventListener('pointerleave', () => { if (cardTimer) clearTimeout(cardTimer); cardTimer = setTimeout(hideCard, 200); });
  list.addEventListener('scroll', hideCard, true);
  list.addEventListener('pointerdown', hideCard);
  list.addEventListener('dragstart', hideCard);
  return { hide: hideCard };
}
