// A frame of the extension's own over a website, and the wire to it: the page
// panel and the spoken form's card are both drawn this way (site-frame.ts), so
// the site can read and press nothing in them.
import { onLightsChange } from './site-lights';
import { frameRoot, onEsc, syncTheme } from './site-tools-overlay';

const SILENT_MS = 1000;

export interface SiteFrame<To> {
  box: HTMLElement;
  frame: HTMLIFrameElement;
  tell(m: To): void;
  close(): void;
}

/** Open a frame in a box over the page. `port` names what to draw in it; `lit` runs when it is ready and whenever dark mode changes. */
export function openSiteFrame<To, From>(o: {
  port: string; name: string; label: string;
  hear(m: From): void; lit(): void; closed(): void;
  /** False keeps an Esc on the page from closing it. */
  esc?(): boolean;
}): SiteFrame<To> {
  const key = crypto.randomUUID(), box = document.createElement('aside'), frame = document.createElement('iframe');
  box.className = o.name;
  box.setAttribute('aria-label', o.label);
  frame.title = o.label;
  // Any origin, since Chrome serves this frame from an address that changes and a plain grant names the wrong one.
  frame.allow = 'microphone *; clipboard-write *';
  const load = (bare: boolean) => { (frame as { credentialless?: boolean }).credentialless = bare; frame.src = `${chrome.runtime.getURL('site-frame.html')}#${key}`; };
  // A site that isolates itself blocks every frame but one with no storage of its own. Some say so, and the rest show it by a frame that stays silent.
  let bare = crossOriginIsolated, heard = false;
  load(bare);
  box.append(frame);
  let port: chrome.runtime.Port | null = null, open = true;
  const ends = [
    onLightsChange(() => { syncTheme(); if (port) o.lit(); }),
    onEsc(e => { if (o.esc?.() === false) return; e.stopPropagation(); e.preventDefault(); close(); }),
  ];
  function close(): void {
    if (!open) return;
    open = false;
    for (const end of ends) end();
    port?.disconnect();
    box.remove();
    o.closed();
  }
  frame.addEventListener('load', () => {
    if (!open) return;
    const mine = port = chrome.runtime.connect({ name: o.port + key });
    mine.onMessage.addListener((m: From) => { heard = true; o.hear(m); });
    mine.onDisconnect.addListener(() => { if (port === mine) close(); });
    o.lit();
    if (!bare) setTimeout(() => {
      if (heard || !open) return;
      bare = true; port = null;
      mine.disconnect();
      load(true);
    }, SILENT_MS);
  });
  frameRoot().append(box);
  return { box, frame, tell: m => { try { port?.postMessage(m); } catch { /* the extension was reloaded */ } }, close };
}
