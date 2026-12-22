// A frame of the extension's own over a website, and the wire to it: the page
// panel and the spoken form's card are both drawn this way (site-frame.ts), so
// the site can read and press nothing in them.
import { onLightsChange } from './site-lights';
import { onEsc, overlay, syncTheme } from './site-tools-overlay';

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
  frame.src = `${chrome.runtime.getURL('site-frame.html')}#${key}`;
  box.append(frame);
  let port: chrome.runtime.Port | null = null, open = true;
  const ends = [
    onLightsChange(() => { syncTheme(); if (port) o.lit(); }),
    onEsc(e => { if (o.esc?.() === false) return; e.stopPropagation(); close(); }),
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
    port = chrome.runtime.connect({ name: o.port + key });
    port.onMessage.addListener((m: From) => o.hear(m));
    port.onDisconnect.addListener(close);
    o.lit();
  }, { once: true });
  overlay().append(box);
  return { box, frame, tell: m => { try { port?.postMessage(m); } catch { /* the extension was reloaded */ } }, close };
}
