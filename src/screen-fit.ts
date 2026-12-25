// Keep the app inside the part of a phone's screen that can be seen. A mobile
// browser may lay a page out taller than what shows, behind its own address
// bar or the keyboard, and the foot of the app is then out of reach.

/** Little room: the page takes the phone's layout, whatever points at it. */
export const NARROW = '(max-width:760px),(max-height:500px) and (pointer:coarse)';
/** A finger points at it: controls are a fingertip high. */
export const TOUCH = '(pointer:coarse)';
/** Both, so a phone: its keyboard takes half the screen, and its browser covers the foot of the page. */
export const PHONE = '(max-width:760px) and (pointer:coarse),(max-height:500px) and (pointer:coarse)';
/** Whether the page is in the phone's layout now. Only the phone's own page has one. */
export const phoneLayout = (): boolean => document.documentElement.classList.contains('bfb-web') && matchMedia(NARROW).matches;

/** Hold `el`, which is fixed to the window, to the visible height for as long as this is a phone. */
export function fitScreen(el: HTMLElement): void {
  const seen = window.visualViewport, phone = matchMedia(PHONE);
  if (!seen) return;
  let tallest = 0, wide = 0;
  const fit = () => {
    // Zoomed in by fingers, the visible part is a window onto the page and says nothing about its size.
    if (seen.scale > 1.01) return;
    if (phone.matches) {
      el.style.setProperty('--seen-h', `${Math.round(seen.height)}px`);
      // What is fixed to the window's foot stands this far above it.
      el.style.setProperty('--below', `${Math.max(0, Math.round(document.documentElement.clientHeight - seen.height))}px`);
      el.dataset.fit = '';
      // Turned, the phone has a new height of its own. Much less than it had is the keyboard.
      if (innerWidth !== wide) { wide = innerWidth; tallest = 0; }
      tallest = Math.max(tallest, seen.height);
      el.toggleAttribute('data-typing', seen.height < tallest * .8);
    } else { delete el.dataset.fit; el.removeAttribute('data-typing'); }
    // The browser may push the page up to show the box being typed in; the app has made room itself.
    if (phone.matches && (window.scrollY || seen.offsetTop)) window.scrollTo(0, 0);
  };
  seen.addEventListener('resize', fit);
  seen.addEventListener('scroll', fit);
  phone.addEventListener('change', fit);
  fit();
}
