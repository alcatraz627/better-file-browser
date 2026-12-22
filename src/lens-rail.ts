// The row of icons at the top of the sidebar: which lens is open, the slide from
// one to the next, and the arrow keys and wheel that step through them.
import type { App } from './app';
import { el, els } from './el';
import { dismissOutside, rovingFocus } from './layer';
import { lensOrder, lensShown } from './lens-list';
import { BASE, EASE, reduced } from './motion';
import { textPref } from './storage';

// The rail of lenses: one panel at a time, the choice remembered across tabs.
const lensPref = textPref('bfb-lens-v1', 'notes');

// The sidebar's list stays where it was across a page change, per lens and per Chrome
// tab. Lists fill in after load, so the place is retried briefly until it can be reached.
function keepLensScroll(lens: () => string): void {
  const box = document.getElementById('fe-lenses');
  if (!box) return;
  const KEY = 'bfb-lens-scroll';
  const read = (): Record<string, number> => { try { return JSON.parse(sessionStorage.getItem(KEY) ?? '{}'); } catch { return {}; } };
  window.addEventListener('pagehide', () => {
    try { sessionStorage.setItem(KEY, JSON.stringify({ ...read(), [lens()]: box.scrollTop })); } catch { /* storage blocked */ }
  });
  const want = read()[lens()];
  if (!want) return;
  // Held for a moment even once reached: a status line drawn above would otherwise push the list by a row.
  let frames = 60;
  const stop = () => { frames = 0; };
  for (const ev of ['wheel', 'keydown', 'pointerdown', 'touchstart']) box.addEventListener(ev, stop, { once: true, passive: true });
  const place = () => {
    if (frames-- <= 0) return;
    box.scrollTop = want;
    requestAnimationFrame(place);
  };
  place();
}

export function initLenses(app: App): void {
  const rail = el('fe-rail');
  const btns = els<HTMLButtonElement>('#fe-rail .fe-rail-btn');
  const lenses = els<HTMLElement>('#fe-lenses .fe-lens');
  // The lens itself switches at once; the bar's look (which button is wide and
  // lit) goes through `paint`, so a switch can hand it to a view transition.
  // A lens switched off in Settings is not offered on the rail, but one asked for
  // by name (Ask from a menu, a Home link) still opens when `named` is set.
  const show = (lens: string, paint: (f: () => void) => void = f => f(), quiet = false, named = false) => {
    const usable = btns.filter(b => !b.hidden).map(b => b.dataset.lens!);
    const pick = usable.includes(lens) || (named && btns.some(b => b.dataset.lens === lens)) ? lens : usable.includes('notes') ? 'notes' : usable[0] ?? 'notes';
    for (const b of btns) { const on = b.dataset.lens === pick; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; }
    for (const l of lenses) l.hidden = l.dataset.lens !== pick;
    // The open lens shows its name already; its tooltip would only sit over
    // the lens's first row while the pointer rests where it clicked.
    paint(() => { for (const b of btns) { const on = b.dataset.lens === pick; b.classList.toggle('on', on); b.title = on ? '' : b.dataset.hint ?? ''; b.setAttribute('aria-label', b.dataset.hint ?? ''); } fitBar(); });
    document.dispatchEvent(new CustomEvent('bfb-lens', { detail: pick }));
    // A lens that takes focus does so only when someone opened it, never as a page loads.
    if (!quiet) document.dispatchEvent(new CustomEvent('bfb-lens-open', { detail: pick }));
  };
  // A narrow sidebar first squeezes the closed icons so the open lens keeps
  // its name; only when even that does not fit does the name go.
  function fitBar(): void {
    rail.classList.remove('tight', 'tighter');
    const over = () => rail.scrollWidth > rail.clientWidth + 1;
    if (!over()) return;
    rail.classList.add('tight');
    if (over()) rail.classList.add('tighter');
  }
  new ResizeObserver(fitBar).observe(rail);
  // Each button holds its own highlight and only the open one shows it, so at
  // rest it always fits its button. A switch plays one slide from where the
  // old highlight was; nothing is measured or kept between switches.
  for (const b of btns) b.prepend(Object.assign(document.createElement('span'), { className: 'fe-rail-hl' }));
  const hlRect = () => rail.querySelector('.fe-rail-btn.on .fe-rail-hl')?.getBoundingClientRect();
  const spot = () => btns.filter(b => !b.hidden).sort((a, b) => a.offsetLeft - b.offsetLeft).findIndex(b => b.classList.contains('on'));
  const switchTo = (lens: string) => show(lens, f => {
    const from = hlRect(), was = spot();
    f();
    // Only a lens picked by hand slides in; one shown as a page loads is simply there.
    const now = lenses.find(l => !l.hidden);
    // It comes from the side its icon lies on.
    if (now) { now.style.setProperty('--way', spot() < was ? '-1' : '1'); now.classList.add('entering'); now.addEventListener('animationend', () => now.classList.remove('entering'), { once: true }); }
    const to = hlRect(), hl = rail.querySelector<HTMLElement>('.fe-rail-btn.on .fe-rail-hl');
    if (!from || !to || !hl || !to.width || reduced()) return;
    hl.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})` }, { transform: 'none' }],
      { duration: BASE, easing: EASE });
  });
  app.showLens = (lens, hideHistory) => {
    if (hideHistory !== undefined) el('fe-rail-history').hidden = hideHistory;
    show(lens ?? lensPref.get(), undefined, false, !!lens);
  };
  // Settings changed the lenses' order or which are on: redraw the rail in place.
  app.arrangeLenses = s => {
    for (const l of lensOrder(s)) {
      const b = btns.find(x => x.dataset.lens === l.id);
      if (!b) continue;
      b.hidden = !lensShown(s, l.id);
      rail.append(b);
    }
    const open = btns.find(b => b.classList.contains('on'));
    show(open && !open.hidden ? open.dataset.lens! : lensPref.get(), undefined, true);
  };
  // In a narrow window the sidebar is only its rail; picking a lens opens it
  // over the page, and picking it again, Esc or a click outside closes it.
  const side = el('fe-side');
  const narrow = () => matchMedia('(max-width: 520px)').matches;
  const closeOverlay = () => side.classList.remove('open');
  // Open a lens from its bar button and remember it.
  const pick = (b: HTMLElement) => { lensPref.set(b.dataset.lens!); switchTo(b.dataset.lens!); };
  rail.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('.fe-rail-btn');
    if (!b) return;
    if (narrow()) side.classList.toggle('open', !(b.classList.contains('on') && side.classList.contains('open')));
    pick(b);
  });
  dismissOutside(side, () => side.classList.contains('open'), closeOverlay);
  // Esc (area-leave) closes it too.
  app.closeSideOverlay = () => { const was = side.classList.contains('open'); closeOverlay(); return was; };
  const step = (dir: 1 | -1) => {
    const usable = btns.filter(b => !b.hidden);
    const i = usable.findIndex(b => b.classList.contains('on'));
    pick(usable[(i + dir + usable.length) % usable.length]);
  };
  // The arrow keys move between lenses, and so does the wheel over the bar:
  // one step per mouse notch, and one per trackpad swipe, which arrives as a
  // stream of small deltas and counts as one gesture until it pauses.
  rovingFocus(rail, '.fe-rail-btn', { axis: 'both', onMove: pick });
  let wheelAt = 0, steppedAt = 0;
  rail.addEventListener('wheel', e => {
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (!d) return;
    e.preventDefault();
    const notch = e.deltaMode !== 0 || Math.abs(d) >= 40;
    const quiet = e.timeStamp - wheelAt;
    wheelAt = e.timeStamp;
    if (notch ? e.timeStamp - steppedAt < 120 : quiet < 220) return;
    steppedAt = e.timeStamp;
    step(d > 0 ? 1 : -1);
  }, { passive: false });
  // Saved and Notes use one search box and one tag row, moved to whichever of
  // the two is open: the box sits right of that lens's buttons, the tags below.
  // initSidebar empties the box on the move so a query never follows you across.
  const box = document.querySelector<HTMLElement>('.fe-lens-box');
  const tagRow = document.getElementById('fe-lens-tags');
  document.addEventListener('bfb-lens', e => {
    const lens = (e as CustomEvent).detail;
    const tools = document.querySelector(`#fe-lens-${lens} .fe-lens-tools`);
    if (!box || !tagRow || !tools || (lens !== 'saved' && lens !== 'notes')) return;
    tools.append(box);
    tools.after(tagRow);
    const colourRow = document.getElementById('fe-lens-colours');
    if (colourRow) tagRow.after(colourRow);   // the colour row follows the tag row
  });
  lensPref.onChange(() => show(lensPref.get(), undefined, true));
  show(lensPref.get(), undefined, true);
  keepLensScroll(() => lensPref.get());
}
