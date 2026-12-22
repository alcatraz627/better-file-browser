// Shared motion for the shell: what opens, closes, moves or changes size does it
// with one curve and three lengths, and anyone who asks the system for less
// motion gets the snap (docs/system/motion.md).
import { el } from './el';
import { EASE, FAST, BASE, SLOW, RING, FLASH } from './motion-scale';
export { EASE, FAST, BASE, SLOW } from './motion-scale';

/// Whether the reader asked the system for less motion.
export const reduced = () => typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches;
let running: Animation | null = null;

// Where a fold still running is headed.
const folding = new WeakMap<HTMLElement, { anim: Animation; open: boolean }>();
/// Whether a block is open, or on its way there: while it closes its contents are still drawn, so what the page shows
/// would say otherwise. Undefined when nothing is moving.
export const foldingTo = (box: HTMLElement): boolean | undefined => folding.get(box)?.open;
/// Open or shut a block (a sidebar section, a tag group, Pinned) with its height easing between the two. `set` draws
/// the state it is given, and may be called more than once with the same one. A press while it moves turns it round
/// from where it stands. `done` runs once the block has settled.
export function foldTo(box: HTMLElement, open: boolean, set: (open: boolean) => void, done?: () => void): void {
  const from = box.offsetHeight;
  folding.get(box)?.anim.cancel();
  folding.delete(box);
  box.style.overflow = '';
  set(open);
  if (reduced()) { done?.(); return; }
  const to = box.offsetHeight;
  if (!open) set(true);   // what is in it stays in sight while the block shrinks
  box.style.overflow = 'hidden';
  // Shut means nothing left of it, its own padding included.
  const tall = (h: number) => h ? { height: h + 'px' } : { height: '0px', paddingTop: '0px', paddingBottom: '0px' };
  const anim = box.animate(
    [{ ...tall(from), opacity: open ? 0.4 : 1 }, { ...tall(to), opacity: open ? 1 : 0.4 }],
    { duration: BASE, easing: EASE });
  folding.set(box, { anim, open });
  anim.onfinish = () => {
    if (folding.get(box)?.anim !== anim) return;
    folding.delete(box);
    box.style.overflow = '';
    set(open);
    done?.();
  };
}

/// A block that just changed size eases from its old height to its new one,
/// as a comment thread does when it opens to show its reply box. Resolves once it has.
export function growFrom(box: HTMLElement, from: number): Promise<void> {
  const to = box.offsetHeight;
  if (reduced() || !from || Math.abs(to - from) < 2) return Promise.resolve();
  box.style.overflow = 'hidden';
  const settled = () => { box.style.overflow = ''; };
  return box.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: BASE, easing: EASE }).finished.then(settled, settled);
}

/// Shrink a block to nothing and fade it, for something leaving its list.
/// Resolves when it is gone from view; the caller removes or repaints it.
export function collapseOut(box: HTMLElement | null): Promise<void> {
  if (!box || reduced()) return Promise.resolve();
  box.style.overflow = 'hidden';
  const a = box.animate([{ height: box.offsetHeight + 'px', opacity: 1 }, { height: '0px', minHeight: '0px', opacity: 0, marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }],
    { duration: FAST, easing: 'ease-in', fill: 'forwards' });
  return a.finished.then(() => undefined, () => undefined);
}

/// Something new arrives: it rises into place.
export function riseIn(el: HTMLElement): void {
  if (reduced()) return;
  el.animate([{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], { duration: BASE, easing: EASE });
}

/// Draw the eye to something the reader just jumped to.
export function pulse(el: HTMLElement): void {
  // With less motion the ring stands still for a moment, so the place is still shown.
  const ring = 'inset 0 0 0 2px var(--ac)';
  if (reduced()) { el.animate?.([{ boxShadow: ring }, { boxShadow: ring }], { duration: FLASH }); return; }
  el.animate([{ boxShadow: '0 0 0 0 color-mix(in srgb, var(--ac) 45%, transparent)' }, { boxShadow: '0 0 0 8px transparent' }], { duration: RING, easing: 'ease-out' });
}

/// A message replaced while it is still up comes in again, so the same words twice are seen twice.
export function comeAgain(el: HTMLElement): void {
  if (reduced()) return;
  el.animate?.([{ transform: 'translateX(-50%) translateY(6px)' }, { transform: 'translateX(-50%)' }], { duration: FAST, easing: EASE });
}

/// Change how the window looks, letting the old sky fade out over the new one, in the window and in an open
/// dialog. The change itself is on at once. (A view transition would do the whole page, but Chrome drops every
/// click made while one runs, and someone trying palettes clicks fast.)
export function softly(fe: HTMLElement, apply: () => void): void {
  const beds = reduced() ? [] : [fe, ...fe.querySelectorAll<HTMLElement>('.fe-dlg-box')].filter(b => b.checkVisibility());
  const painted = (b: HTMLElement) => { const c = getComputedStyle(b); return { image: c.backgroundImage, colour: c.backgroundColor }; };
  const was = beds.map(painted);
  apply();
  beds.forEach((bed, n) => {
    const now = painted(bed), old = was[n];
    if (old.image === 'none' || (now.image === old.image && now.colour === old.colour)) return;
    bed.querySelector(':scope > .fe-old-sky')?.remove();
    const layer = document.createElement('div');
    layer.className = 'fe-old-sky';
    layer.style.backgroundImage = old.image;
    layer.style.backgroundColor = old.colour;
    bed.append(layer);
    const gone = () => layer.remove();
    layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: SLOW, easing: 'ease-out' }).finished.then(gone, gone);
  });
}

// More elements than this and a copy would cost more than the fade is worth.
const COPY_MAX = 2500;
/// Let something that is about to go fade from where it stands. The thing itself closes at once, so no click, key
/// or focus waits for it; what fades is a still copy laid over the page, which nothing can press or find.
export function fadeAway(box: HTMLElement): void {
  const fe = document.getElementById('fe');
  if (!fe || reduced() || !box.showPopover || 'booting' in fe.dataset || document.documentElement.classList.contains('bfb-web')) return;
  // Closing never depends on it: what cannot be copied goes without a fade.
  try { fadeCopy(box, fe); } catch { document.querySelectorAll('.fe-leaving').forEach(h => h.remove()); }
}
// The page's styles for such copies, read once: a page's sheets do not change after it has loaded.
let sheet: CSSStyleSheet | null = null;
function pageSheet(): CSSStyleSheet {
  if (!sheet) {
    sheet = new CSSStyleSheet();
    sheet.replaceSync([...document.head.querySelectorAll('style')].map(s => s.textContent ?? '').join('\n')
      + '*,*::before,*::after{animation:none!important;transition:none!important}#fe{display:contents!important}');
  }
  return sheet;
}
function fadeCopy(box: HTMLElement, fe: HTMLElement): void {
  const at = box.getBoundingClientRect();
  if (!at.width || !at.height) return;
  // What is out of sight (a dialog's other pages) is copied as an empty shell.
  const pairs: [HTMLElement, HTMLElement][] = [];
  // Null as soon as it turns out there is too much, or a frame that would load again or a canvas or film that would go blank.
  const still = (from: HTMLElement): HTMLElement | null => {
    if (pairs.length >= COPY_MAX || /^(IFRAME|EMBED|CANVAS|VIDEO|AUDIO)$/.test(from.tagName)) return null;
    const to = from.cloneNode(false) as HTMLElement;
    pairs.push([from, to]);
    if (from.checkVisibility()) for (const kid of from.childNodes) {
      const twin = kid.nodeType === 1 ? still(kid as HTMLElement) : kid.cloneNode();
      if (!twin) return null;
      to.append(twin);
    }
    return to;
  };
  const copy = still(box);
  if (!copy) return;
  copy.removeAttribute('popover');
  Object.assign(copy.style, { position: 'fixed', inset: 'auto', left: at.left + 'px', top: at.top + 'px', width: at.width + 'px', height: at.height + 'px', maxWidth: 'none', maxHeight: 'none', margin: '0' });
  const host = document.createElement('div');
  host.className = 'fe-leaving';
  host.inert = true;
  host.setAttribute('aria-hidden', 'true');
  host.setAttribute('popover', 'manual');
  // Its own tree: the copy keeps its ids and classes for the styles, and the page's own lookups never meet them.
  const root = host.attachShadow({ mode: 'open' });
  root.adoptedStyleSheets = [pageSheet()];
  const stage = fe.cloneNode(false) as HTMLElement;
  stage.append(copy);
  root.append(stage);
  fe.append(host);
  host.showPopover();
  // What was scrolled or typed is not part of a copy.
  for (const [from, to] of pairs) {
    if (from.scrollTop) to.scrollTop = from.scrollTop;
    if (from instanceof HTMLTextAreaElement || (from instanceof HTMLInputElement && from.type !== 'file')) { (to as HTMLInputElement).value = from.value; (to as HTMLInputElement).checked = (from as HTMLInputElement).checked; }
  }
  const gone = () => host.remove();
  const panel = copy.querySelector<HTMLElement>('.fe-dlg-box,.panel,.fe-pal');
  const rise = getComputedStyle(box).getPropertyValue('--rise').trim() || '0px';
  (panel ?? copy).animate([{ transform: 'none' }, { transform: panel ? 'translateY(8px) scale(.985)' : `translateY(${rise}) scale(.97)` }], { duration: FAST, easing: 'ease-in', fill: 'forwards' });
  copy.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FAST, easing: 'ease-out', fill: 'forwards' }).finished.then(gone, gone);
}

// A list longer than this redraws without moving its rows.
const FLOW_MAX = 200;
/// Redraw a list so its rows travel: one that moved glides from its old place to its new one, and one that was
/// not there fades in. `key` names a row across the two drawings.
export function flow(box: HTMLElement, rows: string, key: (row: HTMLElement) => string | undefined, draw: () => void): void {
  const before = reduced() || 'booting' in (document.getElementById('fe')?.dataset ?? {}) || !box.checkVisibility?.() ? [] : [...box.querySelectorAll<HTMLElement>(rows)];
  if (!before.length || before.length > FLOW_MAX) { draw(); return; }
  const was = new Map(before.map(r => [key(r), r.getBoundingClientRect()]));
  draw();
  const now = [...box.querySelectorAll<HTMLElement>(rows)];
  if (now.length > FLOW_MAX) return;
  const moves = now.map(r => ({ r, to: r.getBoundingClientRect(), from: was.get(key(r)) }));
  const seen = (r: DOMRect) => r.height > 0 && r.bottom > 0 && r.top < innerHeight;
  for (const { r, to, from } of moves) {
    if (!seen(to) && !(from && seen(from))) continue;
    if (!from?.height) { if (seen(to)) r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: BASE, easing: EASE }); continue; }
    const x = from.left - to.left, y = from.top - to.top;
    if (Math.abs(x) + Math.abs(y) > 1) r.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], { duration: BASE, easing: EASE });
  }
}

/// Slide the peeking sidebar in from the left edge, or back out. `done` runs
/// when it has left; cancelling the returned animation skips it.
export function slidePeek(side: HTMLElement, show: boolean, done?: () => void): Animation | null {
  if (reduced()) { done?.(); return null; }
  const away = { transform: 'translateX(-28px)', opacity: 0 }, here = { transform: 'none', opacity: 1 };
  const a = side.animate(show ? [away, here] : [here, away], { duration: FAST, easing: show ? EASE : 'ease-in' });
  a.onfinish = () => done?.();
  return a;
}

/// Show or hide the sidebar card and its resize gutter. The card's width
/// animates to and from zero, so the page beside it widens smoothly. `still`
/// skips that, for a page that opens with it hidden. side-shown.ts decides which.
export function slideSidebar(show: boolean, still = false): void {
  const side = el('fe-side'), rz = el('fe-side-rz');
  side.classList.remove('peek');   // a peek ends when the sidebar is shown or hidden for good
  running?.cancel();
  running = null;
  side.classList.remove('sliding');
  const shown = side.style.display !== 'none';
  if (show === shown) return;
  if (still || reduced()) { side.style.display = rz.style.display = show ? '' : 'none'; return; }
  if (show) side.style.display = rz.style.display = '';
  const w = side.offsetWidth;
  // What is in it keeps its full width and is uncovered, so nothing reflows on the way.
  side.style.setProperty('--full', w + 'px');
  side.classList.add('sliding');
  // Closed, the gap the resize grip holds goes with the card.
  const open = [{ width: '0px', opacity: 0, marginRight: -rz.offsetWidth + 'px' }, { width: w + 'px', opacity: 1, marginRight: '0px' }];
  running = side.animate(show ? open : [...open].reverse(), { duration: show ? BASE : FAST, easing: show ? EASE : 'ease-in' });
  running.onfinish = () => {
    running = null;
    side.classList.remove('sliding');
    if (!show) side.style.display = rz.style.display = 'none';
  };
}
