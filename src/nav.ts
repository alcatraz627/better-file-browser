// Every way the page leaves for another place: open a folder or file here,
// open one in a new Chrome tab, reload, or note where the reader is in the
// address without reloading. One module owns the address so a file that
// needs a viewer (a download-only type) always gets one.
import { pageHref, withSpot } from './utils';

/** Where a link opens: in this tab, or in a new Chrome tab. */
export type How = 'here' | 'chrome-tab';

/**
 * Open a folder or file. `hash` names a spot in it; `exact` keeps the
 * address as given, for a folder URL that must not be read as a file name.
 */
export function go(href: string, how: How = 'here', o: { hash?: string; exact?: boolean } = {}): void {
  if (how === 'chrome-tab') { window.open(href, '_blank'); return; }
  const to = o.exact ? href : pageHref(href);
  location.href = o.hash ? withSpot(to, o.hash) : to;
}

/** Open a web page in a new Chrome tab, at exactly this address and with no way back to this one. */
export function openSite(url: string): void {
  window.open(url, '_blank', 'noopener');
}

/** Move to a spot in this page, so Back returns to where the reader was. */
export function goSpot(hash: string): void {
  location.hash = hash;
}

/** Take a step into this page without changing its address, so the phone's Back comes out of it again. `n` counts them. */
export function stepIn(n: number): void {
  history.pushState({ ...history.state, steps: n }, '');
}
/** How many steps in this page is. */
export const stepsIn = (): number => (history.state as { steps?: number } | null)?.steps ?? 0;
/** Come out of the last step, as Back does. */
export function stepOut(): void {
  history.back();
}
/** Hear each step out, by Back or by `stepOut`. */
export const onStepOut = (fn: () => void): void => window.addEventListener('popstate', fn);

/** Load this page again, for a change only a fresh page can show. */
export function reload(): void {
  location.reload();
}

/** Put a spot in the address so the link can be shared, without moving and without a step in Back. Empty clears it. */
export function markPlace(hash: string): void {
  history.replaceState(history.state, '', hash || location.pathname + location.search);
}
