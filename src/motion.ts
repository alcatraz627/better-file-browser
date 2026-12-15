// Shared motion for the shell: what opens, closes, moves or changes size does it
// with one curve and three lengths, and anyone who asks the system for less
// motion gets the snap (docs/system/motion.md).
import { el } from './el';

/// Whether the reader asked the system for less motion.
export const reduced = () => typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches;
/// The curve and the lengths every move shares, the same as --ease and --t-* in styles.ts.
export const EASE = 'cubic-bezier(.22,1,.36,1)';
export const FAST = 140, BASE = 240, SLOW = 360;
let running: Animation | null = null;

// A fold still running, and the step that ends it, so a second click can
// land the first one before it measures.
const folding = new WeakMap<HTMLElement, { anim: Animation; end: () => void }>();
/// Fold or unfold a block (a sidebar section, a tag group, Pinned) with its
/// height easing between the two states. `flip` toggles the state and must
/// undo itself when called twice; it runs twice up front to measure the
/// target height, then once more for real: at the start when opening, at the
/// end when closing, so the contents stay visible while the block shrinks.
/// `done` runs once the new state is in place.
export function foldTo(box: HTMLElement, flip: () => void, done?: () => void): void {
  const prev = folding.get(box);
  if (prev) { prev.anim.cancel(); prev.end(); }
  if (reduced()) { flip(); done?.(); return; }
  const from = box.offsetHeight;
  flip();
  const to = box.offsetHeight;
  flip();
  const closing = to < from;
  if (!closing) flip();
  box.style.overflow = 'hidden';
  const anim = box.animate(
    [{ height: from + 'px', opacity: closing ? 1 : 0.4 }, { height: to + 'px', opacity: closing ? 0.4 : 1 }],
    { duration: BASE, easing: EASE });
  const end = () => {
    folding.delete(box);
    box.style.overflow = '';
    if (closing) flip();
    done?.();
  };
  folding.set(box, { anim, end });
  anim.onfinish = () => { if (folding.get(box)?.anim === anim) end(); };
}

/// A block that just changed size eases from its old height to its new one,
/// as a comment thread does when it opens to show its reply box.
export function growFrom(box: HTMLElement, from: number): void {
  const to = box.offsetHeight;
  if (reduced() || !from || Math.abs(to - from) < 2) return;
  box.style.overflow = 'hidden';
  box.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: BASE, easing: EASE })
    .onfinish = () => { box.style.overflow = ''; };
}

/// Shrink a block to nothing and fade it, for something leaving its list.
/// Resolves when it is gone from view; the caller removes or repaints it.
export function collapseOut(box: HTMLElement): Promise<void> {
  if (reduced()) return Promise.resolve();
  box.style.overflow = 'hidden';
  const a = box.animate([{ height: box.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0, marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }],
    { duration: BASE, easing: EASE, fill: 'forwards' });
  return a.finished.then(() => undefined, () => undefined);
}

/// Something new arrives: it rises into place.
export function riseIn(el: HTMLElement): void {
  if (reduced()) return;
  el.animate([{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], { duration: BASE, easing: EASE });
}

/// Draw the eye to something the reader just jumped to.
export function pulse(el: HTMLElement): void {
  if (reduced()) return;
  el.animate([{ boxShadow: '0 0 0 0 color-mix(in srgb, var(--ac) 45%, transparent)' }, { boxShadow: '0 0 0 8px transparent' }], { duration: 600, easing: 'ease-out' });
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
  const at = box.getBoundingClientRect();
  if (!at.width || !at.height) return;
  // What is out of sight (a dialog's other pages) is copied as an empty shell.
  const pairs: [HTMLElement, HTMLElement][] = [];
  let whole = true;
  const still = (from: HTMLElement): HTMLElement => {
    const to = from.cloneNode(false) as HTMLElement;
    pairs.push([from, to]);
    // A frame would load again in the copy, and a canvas or a film would go blank.
    if (pairs.length > COPY_MAX || /^(IFRAME|EMBED|CANVAS|VIDEO|AUDIO)$/.test(from.tagName)) whole = false;
    if (whole && from.checkVisibility()) for (const kid of from.childNodes) to.append(kid.nodeType === 1 ? still(kid as HTMLElement) : kid.cloneNode());
    return to;
  };
  const copy = still(box);
  if (!whole) return;
  copy.removeAttribute('popover');
  Object.assign(copy.style, { position: 'fixed', inset: 'auto', left: at.left + 'px', top: at.top + 'px', width: at.width + 'px', height: at.height + 'px', maxWidth: 'none', maxHeight: 'none', margin: '0' });
  const host = document.createElement('div');
  host.className = 'fe-leaving';
  host.inert = true;
  host.setAttribute('aria-hidden', 'true');
  host.setAttribute('popover', 'manual');
  // Its own tree: the copy keeps its ids and classes for the styles, and the page's own lookups never meet them.
  const root = host.attachShadow({ mode: 'open' });
  for (const s of document.head.querySelectorAll('style')) root.append(s.cloneNode(true));
  const calm = document.createElement('style');
  calm.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}#fe{display:contents!important}';
  const stage = fe.cloneNode(false) as HTMLElement;
  stage.append(copy);
  root.append(calm, stage);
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
  const a = side.animate(show ? [away, here] : [here, away], { duration: show ? 130 : 100, easing: EASE });
  a.onfinish = () => done?.();
  return a;
}

// Windows this wide fold the sidebar away to give the page room; narrower
// ones keep the lens rail, which opens the sidebar over the page.
export const FOLD_SIDE_QUERY = '(max-width: 960px) and (min-width: 521px)';

// Where the sidebar is headed, set the moment it is asked to move, so a
// second press during the slide reverses it rather than repeating it.
let wanted: boolean | null = null;

/** Whether the sidebar is showing, or on its way to showing. */
export function sidebarShown(): boolean {
  return wanted ?? el('fe-side').style.display !== 'none';
}

/// Start with the sidebar hidden, with no slide, for a page that opens that way.
export function startSidebarHidden(): void {
  wanted = false;
  el('fe-side').style.display = el('fe-side-rz').style.display = 'none';
}

/// Show or hide the sidebar card and its resize gutter. The card's width
/// animates to and from zero, so the page beside it widens smoothly.
export function setSidebarShown(show: boolean): void {
  wanted = show;
  const side = el('fe-side'), rz = el('fe-side-rz');
  side.classList.remove('peek');   // a peek ends when the sidebar is shown or hidden for good
  running?.cancel();
  running = null;
  side.classList.remove('sliding');
  const shown = side.style.display !== 'none';
  if (show === shown) return;
  if (reduced()) { side.style.display = rz.style.display = show ? '' : 'none'; return; }
  if (show) side.style.display = rz.style.display = '';
  const w = side.offsetWidth;
  // What is in it keeps its full width and is uncovered, so nothing reflows on the way.
  side.style.setProperty('--full', w + 'px');
  side.classList.add('sliding');
  const open = [{ width: '0px', opacity: 0, marginRight: '-10px' }, { width: w + 'px', opacity: 1, marginRight: '0px' }];
  running = side.animate(show ? open : [...open].reverse(), { duration: BASE, easing: EASE });
  running.onfinish = () => {
    running = null;
    side.classList.remove('sliding');
    if (!show) side.style.display = rz.style.display = 'none';
  };
}
