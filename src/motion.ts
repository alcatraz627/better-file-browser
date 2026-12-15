// Shared motion for the shell: the sidebar slides open and shut instead of
// popping, and anyone who asks the system for less motion gets the snap.
import { el } from './el';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'cubic-bezier(.2,.8,.2,1)';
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
    { duration: 200, easing: EASE });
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
  box.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 200, easing: EASE })
    .onfinish = () => { box.style.overflow = ''; };
}

/// Shrink a block to nothing and fade it, for something leaving its list.
/// Resolves when it is gone from view; the caller removes or repaints it.
export function collapseOut(box: HTMLElement): Promise<void> {
  if (reduced()) return Promise.resolve();
  box.style.overflow = 'hidden';
  const a = box.animate([{ height: box.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0, marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }],
    { duration: 200, easing: EASE, fill: 'forwards' });
  return a.finished.then(() => undefined, () => undefined);
}

/// Something new arrives: it rises into place.
export function riseIn(el: HTMLElement): void {
  if (reduced()) return;
  el.animate([{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: EASE });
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
    layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' }).finished.then(gone, gone);
  });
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
  const shown = side.style.display !== 'none';
  if (show === shown) return;
  if (reduced()) { side.style.display = rz.style.display = show ? '' : 'none'; return; }
  if (show) side.style.display = rz.style.display = '';
  const w = side.offsetWidth;
  const open = [{ width: '0px', opacity: 0, marginRight: '-10px' }, { width: w + 'px', opacity: 1, marginRight: '0px' }];
  running = side.animate(show ? open : [...open].reverse(), { duration: 220, easing: EASE });
  running.onfinish = () => {
    running = null;
    if (!show) side.style.display = rz.style.display = 'none';
  };
}
