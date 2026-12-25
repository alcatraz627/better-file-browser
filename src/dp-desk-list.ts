// The list of questions on a phone. A question whose options have pictures
// shows them as one row to swipe along: each option's picture, its words and
// the choice are one tile, so nothing is a scroll away from what it is about.
// The page's own tools wait behind one "…" beside its title.
import { buttonSheet, rowsOf } from './button-sheet';
import { UI_ICON } from './control-icons';
import { choiceParts } from './docview-card';
import { nearest, shotsOf } from './docview-stage';
import type { DpConfig } from './dp-form';
import { esc } from './utils';

interface Tile { of: string; screen: string; src: string; html: boolean; words: string }

const thumb = (t: Tile) => `<button type="button" class="fe-desk-thumb" data-thumb="${esc(t.of)}" data-screen="${esc(t.screen)}" aria-label="Open ${esc(t.screen)}">${t.html
  ? `<span class="fe-desk-mock"><iframe sandbox="allow-scripts" loading="lazy" src="${esc(t.src)}" tabindex="-1" title="${esc(t.screen)}"></iframe></span>`
  : `<img src="${esc(t.src)}" alt="" loading="lazy" draggable="false">`}</button>`;

/** Pictures of one card in one theme: the first screen of each option, or every screen of the question's own. */
function tilesOf(card: HTMLElement, of: string, theme: 'light' | 'dark'): Omit<Tile, 'words'>[] {
  const mine = [...card.querySelectorAll<HTMLElement>('.fe-dv-media')].filter(f => (f.closest<HTMLElement>('[data-media-choice]')?.dataset.mediaChoice ?? '') === of);
  const shots = shotsOf(mine.map(f => f.dataset.name!)), screens = [...new Set(shots.map(s => s.screen))];
  return (of ? screens.slice(0, 1) : screens).map(screen => { const f = mine[nearest(shots, { screen, theme, size: '' })]; return { of, screen, src: f.dataset.src!, html: f.dataset.kind === 'html' }; });
}

/** Build the rows of tiles and the "…". `paint` marks what is chosen. */
export function mountList(box: HTMLElement, cfg: DpConfig): { paint(picks: Record<string, string>): void; /** Show the pictures light or dark, as picked up close. */ tone(t: 'light' | 'dark'): void } {
  const themed = box.closest<HTMLElement>('[data-theme]') ?? document.documentElement;
  const rows: { el: HTMLElement; draw(): void }[] = [];
  let toned: 'light' | 'dark' | '' = '';
  let picks: Record<string, string> = {};
  const mark = () => box.querySelectorAll<HTMLElement>('[data-to-tile]').forEach(b => {
    const on = picks[b.closest<HTMLElement>('.fe-dp-card')!.dataset.id!] === b.dataset.toTile;
    b.toggleAttribute('data-chosen', on);
  });
  const markTiles = () => rows.forEach(({ el }) => el.querySelectorAll<HTMLElement>('[data-choose]').forEach(b => {
    const on = picks[el.dataset.tiles!] === b.dataset.choose;
    if (b.getAttribute('aria-checked') === String(on)) return;
    b.setAttribute('aria-checked', String(on)); b.classList.toggle('on', on);
    b.innerHTML = on ? `${UI_ICON.check}Chosen` : 'Choose';
  }));
  const row = (card: HTMLElement, before: Element, html: () => string) => {
    const el = document.createElement('div');
    el.className = 'fe-desk-tiles';
    el.dataset.tiles = card.dataset.id!;
    before.before(el);
    const draw = () => { const x = el.scrollLeft; el.innerHTML = html(); el.scrollLeft = x; };
    rows.push({ el, draw });
    draw();
  };
  const theme = () => toned || (themed.dataset.theme === 'light' ? 'light' : 'dark');

  for (const card of box.querySelectorAll<HTMLElement>('.fe-dp-card')) {
    const own = card.querySelector('.fe-dv-stage:not(:has([data-media-choice])),.fe-dv-strip');
    if (own) row(card, own, () => tilesOf(card, '', theme()).map((t, i, all) => `<div class="fe-desk-tile"${all.length === 1 ? ' data-only' : ''}>${thumb({ ...t, words: '' })}${all.length > 1 ? `<span class="fe-desk-named">${esc(t.screen)}</span>` : ''}</div>`).join(''));
    const d = cfg.decisions?.find(x => x.id === card.dataset.id), opts = card.querySelector<HTMLElement>('.fe-dp-opts');
    if (!d || !opts || !card.querySelector('[data-media-choice] .fe-dv-media')) continue;
    card.dataset.tiled = '';
    row(card, opts, () => [...opts.querySelectorAll<HTMLElement>('.fe-dp-opt')].map(o => {
      const code = o.dataset.code!, { key, rest } = choiceParts(o.dataset.mediaName!), why = d.options.find(x => x.code === code)?.why;
      return `<div class="fe-desk-tile">${tilesOf(card, code, theme()).map(t => thumb({ ...t, words: '' })).join('')}<div class="fe-desk-pick" data-thumb-of="${esc(code)}"><kbd class="fe-dp-num">${esc(o.dataset.mediaNum!)}</kbd><span><b>${esc(key)}</b>${'mediaRec' in o.dataset ? ' <span class="badge" data-size="sm" data-tone="quiet">Recommended</span>' : ''}<span class="fe-desk-about">${esc([rest, why].filter(Boolean).join('. '))}</span></span></div><button type="button" class="btn fe-desk-take" data-variant="outline" role="radio" aria-checked="" aria-label="Choose ${esc(key)}" data-choose="${esc(code)}"></button></div>`;
    }).join(''));
    // Every option's number stays in sight under the row, the chosen one lit; a tap brings its tile.
    const jump = document.createElement('span');
    jump.className = 'fe-desk-jump';
    jump.innerHTML = [...opts.querySelectorAll<HTMLElement>('.fe-dp-opt')].map(o => `<button type="button" class="btn" data-icon data-to-tile="${esc(o.dataset.code!)}" aria-label="${esc(choiceParts(o.dataset.mediaName!).key)}">${esc(o.dataset.mediaNum!)}</button>`).join('');
    // The one lit is the tile in view; the chosen one carries a mark.
    const tiles = rows[rows.length - 1].el;
    const here = () => { const w = tiles.firstElementChild?.clientWidth || 1, n = tiles.scrollLeft + tiles.clientWidth > tiles.scrollWidth - 2 ? jump.children.length - 1 : Math.round(tiles.scrollLeft / w); [...jump.children].forEach((b, i) => { b.setAttribute('aria-current', String(i === n)); b.classList.toggle('on', i === n); }); };
    tiles.addEventListener('scroll', here, { passive: true });
    here();
    const foot = card.querySelector('.fe-dp-notefoot');
    if (foot) foot.prepend(jump); else opts.after(jump);
  }
  box.addEventListener('click', e => {
    const to = (e.target as Element).closest<HTMLElement>('[data-to-tile]');
    if (to) to.closest('.fe-dp-card')!.querySelector(`[data-choose="${CSS.escape(to.dataset.toTile!)}"]`)?.closest('.fe-desk-tile')?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    const b = (e.target as Element).closest<HTMLElement>('[data-choose]');
    if (b) b.closest('.fe-dp-card')!.querySelector<HTMLInputElement>(`.fe-dp-opt[data-code="${CSS.escape(b.dataset.choose!)}"] input`)?.click();
  });
  const redraw = () => { rows.forEach(r => r.draw()); markTiles(); };
  new MutationObserver(() => { toned = ''; redraw(); }).observe(themed, { attributes: true, attributeFilter: ['data-theme'] });
  // A mock page is laid out wide and shown small, so it needs to know how small.
  const fit = new ResizeObserver(l => l.forEach(x => (x.target as HTMLElement).style.setProperty('--mock', String((x.target.querySelector('.fe-desk-thumb')?.clientWidth ?? 280) / 1280))));
  rows.forEach(r => fit.observe(r.el));

  const more = document.createElement('button');
  Object.assign(more, { type: 'button', className: 'btn fe-desk-more', innerHTML: UI_ICON.more, title: 'More' });
  more.dataset.icon = '';
  more.setAttribute('aria-label', 'More');
  more.setAttribute('aria-haspopup', 'menu');
  // In bfb itself the top bar has its own "…" with the app's tools.
  const web: [string, string][] = box.closest('.fe-dp-web') ? [['fe-dp-web-all', 'All decisions'], ['fe-phone-btn', 'Copy the link'], ['fe-theme-btn', 'Dark or light'], ['fe-bug-btn', 'Feedback'], ['fe-settings-btn', 'Settings']] : [];
  more.addEventListener('click', () => buttonSheet(more, rowsOf([['fe-dp-speak', 'Speak'], ['fe-dp-panel', 'Preview the answer'], ['fe-dp-copy', 'Copy the answer'], ['fe-dp-reset', 'Clear answers'], ...web]), 'below'));
  box.querySelector('.fe-dp-titlebar')!.append(more);
  return { tone(t) { toned = t; redraw(); }, paint(p) { picks = p; mark(); markTiles(); } };
}
