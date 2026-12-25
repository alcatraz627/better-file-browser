// The pictures of one question on a phone: a strip to swipe through, one screen
// at a time, where another option, light or dark, or another width replaces the
// picture in its place. A tap lets the picture fill the page.
import { UI_ICON } from './control-icons';
import { marksHtml, marksOf } from './docview-media';
import { nearest, shotsOf, type Shot } from './docview-stage';
import { esc } from './utils';

/** One picture or mock page of a question; `of` is the option it belongs to, '' for the question's own. */
interface Pic { of: string; src: string; name: string; html: boolean; marks: string }
const MOCK_W = 1280;   // the width a mock page is laid out at, as in docview-media.ts

export const deskStageHtml = (): string => `<section class="fe-desk-stage" hidden aria-label="Pictures"><div class="fe-desk-strip"></div>
    <div class="fe-desk-row fe-desk-cap"><span class="fe-desk-screens" role="group" aria-label="Screen"></span><span class="fe-desk-vars" role="group" aria-label="Look"></span></div></section>`;

export function wireDeskStage(root: HTMLElement, tone: () => 'light' | 'dark'): { load(card: HTMLElement | null): string[]; look(of: string): void } {
  const el = root.querySelector<HTMLElement>('.fe-desk-stage')!, strip = el.querySelector<HTMLElement>('.fe-desk-strip')!;
  let pics: Pic[] = [], shots: Shot[] = [], of = '', at = 0, theme: Shot['theme'] = '', size = '';
  const screensOf = (o: string) => [...new Set(shots.filter(s => s.of === o).map(s => s.screen))];
  const picture = (screen: string, o = of) => pics[nearest(shots, { screen, theme: theme || tone(), size, of: o })];
  const slide = (p: Pic) => `<div class="fe-desk-slide" data-src="${esc(p.src)}">${p.html
    ? `<span class="fe-desk-mock"><iframe sandbox="allow-scripts" src="${esc(p.src)}" title="${esc(p.name)}"></iframe></span>`
    : `<span class="fe-desk-pic"><img src="${esc(p.src)}" alt="${esc(p.name)}" draggable="false">${p.marks ? marksHtml(marksOf(JSON.parse(p.marks))) : ''}</span>`}</div>`;
  const caption = () => {
    const screens = screensOf(of), on = screens[at], mine = shots.filter(s => s.of === of);
    el.querySelector('.fe-desk-screens')!.innerHTML = screens.length > 1 ? screens.map((s, i) => `<button type="button" class="btn" data-screen="${i}" aria-pressed="${i === at}">${esc(s)}</button>`).join('') : `<span class="fe-desk-screen">${esc(on ?? '')}</span>`;
    const sizes = [...new Set(mine.filter(s => s.screen === on).map(s => s.size).filter(Boolean))];
    const tones = new Set(mine.map(s => s.theme).filter(Boolean)).size > 1;
    el.querySelector('.fe-desk-vars')!.innerHTML = (sizes.length > 1 ? sizes.map(s => `<button type="button" class="btn" data-size-set="${esc(s)}" aria-pressed="${s === (size || shots[pics.indexOf(picture(on))].size)}">${esc(s)}</button>`).join('') : '')
      + (tones ? `<button type="button" class="btn" data-icon data-tone-pick="light" aria-pressed="${(theme || tone()) === 'light'}" title="Light pictures" aria-label="Light pictures">${UI_ICON.appearance}</button><button type="button" class="btn" data-icon data-tone-pick="dark" aria-pressed="${(theme || tone()) === 'dark'}" title="Dark pictures" aria-label="Dark pictures">${UI_ICON.moon}</button>` : '')
      + `<button type="button" class="btn" data-icon data-desk="full" title="Fill the page" aria-label="Fill the page">${UI_ICON.size}</button>`;
    // Only the row of names moves to keep the open one in sight.
    const row = el.querySelector<HTMLElement>('.fe-desk-screens')!, b = row.children[at] as HTMLElement | undefined;
    if (b && screens.length > 1) row.scrollLeft = b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2;
    // The same screen of every other option loads now, so flipping does not blink.
    for (const o of new Set(shots.map(s => s.of ?? ''))) if (o !== of && on) { const p = picture(screensOf(o).includes(on) ? on : screensOf(o)[0], o); if (p && !p.html) new Image().src = p.src; }
  };
  const place = () => { strip.scrollLeft = at * strip.clientWidth; };
  /** Change the pictures in place; a slide that already shows the right one is left alone, zoom and all. */
  const draw = () => {
    const want = screensOf(of).map(s => picture(s));
    while (strip.children.length > want.length) strip.lastElementChild!.remove();
    want.forEach((p, i) => {
      const was = strip.children[i] as HTMLElement | undefined;
      if (!was) strip.insertAdjacentHTML('beforeend', slide(p));
      else if (was.dataset.src !== p.src) { const top = was.scrollTop; was.outerHTML = slide(p); (strip.children[i] as HTMLElement).scrollTop = top; }
    });
    at = Math.min(at, Math.max(0, want.length - 1));
    place(); caption();
  };
  let timer = 0, width = 0;
  strip.addEventListener('scroll', () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (strip.clientWidth !== width) return;   // the page was resized under it, which is not a swipe
      const now = Math.round(strip.scrollLeft / Math.max(1, width));
      if (now !== at) { at = now; caption(); }
    }, 60);
  }, { passive: true });
  new ResizeObserver(() => { width = strip.clientWidth; strip.style.setProperty('--mock', String(width / MOCK_W)); place(); }).observe(strip);
  el.addEventListener('click', e => {
    const t = e.target as Element, get = (k: string) => t.closest<HTMLElement>(`[data-${k}]`)?.getAttribute(`data-${k}`);
    const screen = get('screen'), tone_ = get('tone-pick'), wide = get('size-set');
    if (screen) { at = Number(screen); strip.scrollTo({ left: at * strip.clientWidth, behavior: 'smooth' }); caption(); }
    else if (tone_) { theme = tone_ as Shot['theme']; draw(); }
    else if (wide) { size = wide; draw(); }
  });
  return {
    /** Take a card's pictures; the options that have some come back, '' standing for the question's own. */
    load(card) {
      pics = [...card?.querySelectorAll<HTMLElement>('.fe-dv-media') ?? []].map(f => ({ of: f.closest<HTMLElement>('[data-media-choice]')?.dataset.mediaChoice ?? '', src: f.dataset.src!, name: f.dataset.name!, html: f.dataset.kind === 'html', marks: f.dataset.marks ?? '' }));
      const groups = [...new Set(pics.map(p => p.of))];
      pics = groups.flatMap(g => pics.filter(p => p.of === g));
      shots = groups.flatMap(g => shotsOf(pics.filter(p => p.of === g).map(p => p.name)).map(s => ({ ...s, of: g })));
      strip.replaceChildren();
      at = 0; size = ''; of = groups[0] ?? '';
      el.hidden = !pics.length;
      return groups;
    },
    look(o) {
      if (!pics.length) return;
      const screen = screensOf(of)[at], has = shots.some(s => s.of === o);
      of = has ? o : of;
      const same = screensOf(of).indexOf(screen);
      if (same >= 0) at = same;
      draw();
    },
  };
}
