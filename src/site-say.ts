// Speak into a form on any website: this side finds the page's fields and puts
// the values in. Listening, the words and the list of changes are in a frame of
// the extension's own (say-form.ts), so the site never hears or reads them.
import { changedRows, fillForm, readForm, unfillForm, type Filled, type Handle } from './form-fields';
import { SAY_PORT, type FromFrame, type ToFrame } from './say-wire';
import { onLightsChange } from './site-lights';
import { hint, inOverlay, isDark, onEsc, overlay, syncTheme } from './site-tools-overlay';

let open: { toggle(): void; close(): void } | null = null;

// The field last used, since the panel or the browser's own bar may hold the focus by the time a key is pressed.
let last: Element | null = null;
const deepFocus = (): Element | null => { let e = document.activeElement; while (e?.shadowRoot?.activeElement) e = e.shadowRoot.activeElement; return e; };
addEventListener('focusin', e => { if (!inOverlay(e.target)) last = deepFocus(); }, true);
const nearest = () => last?.isConnected ? last : null;

/** How many fields the page has to speak into. */
export const formSize = (): number => readForm(document, nearest()).length;

/** Start listening for this page's form, or stop and fill it in when it already is. */
export function speakToForm(): void {
  if (open) { open.toggle(); return; }
  if (!formSize()) { hint('No form here'); return; }
  open = openCard();
}

function openCard() {
  const key = crypto.randomUUID(), box = document.createElement('aside'), frame = document.createElement('iframe');
  box.className = 'say';
  box.setAttribute('aria-label', 'Speak into this form');
  frame.title = 'Speak into this form';
  frame.height = '40';
  // Any origin, since Chrome serves this frame from an address that changes and a plain grant names the wrong one.
  frame.allow = 'microphone *; clipboard-write *';
  frame.src = `${chrome.runtime.getURL('say-form.html')}#${key}`;
  box.append(frame);

  let port: chrome.runtime.Port | null = null, form: Handle[] = [], done: Filled[] = [];
  const tell = (m: ToFrame) => { try { port?.postMessage(m); } catch { /* the extension was reloaded */ } };
  const ends = [onLightsChange(() => { syncTheme(); tell({ k: 'dark', dark: isDark() }); }), onEsc(e => { e.stopPropagation(); close(); })];
  const close = () => {
    if (!box.isConnected && !open) return;
    open = null;
    for (const end of ends) end();
    port?.disconnect();
    box.remove();
  };

  const hear = async (m: FromFrame) => {
    if (m.k === 'size') frame.style.height = `${Math.max(40, Math.min(Number(m.h) || 0, innerHeight * 0.6))}px`;
    else if (m.k === 'close') close();
    else if (m.k === 'read') { form = readForm(document, nearest()); done = []; tell({ k: 'fields', n: m.n, fields: form.map(h => h.field) }); }
    else if (m.k === 'fill') { done = await fillForm(form, m.fills); tell({ k: 'filled', n: m.n, rows: changedRows(form, done) }); }
    else if (m.k === 'undo') { const kept = await unfillForm(form, done); done = []; tell({ k: 'undone', rows: changedRows(form, kept) }); }
    else if (m.k === 'go') { const e = form.find(h => h.field.id === m.id)?.el; e?.scrollIntoView({ block: 'center' }); e?.focus({ preventScroll: true }); }
  };
  frame.addEventListener('load', () => {
    port = chrome.runtime.connect({ name: SAY_PORT + key });
    port.onMessage.addListener((m: FromFrame) => void hear(m));
    port.onDisconnect.addListener(close);
    tell({ k: 'dark', dark: isDark() });
    tell({ k: 'toggle' });
  }, { once: true });
  overlay().append(box);
  return { toggle: () => tell({ k: 'toggle' }), close };
}
