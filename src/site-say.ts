// Speak into a form on any website: this side finds the page's fields and puts
// the values in. Listening, the words and the list of changes are in a frame of
// the extension's own (say-form.ts), so the site never hears or reads them.
import { changedRows, fillForm, live, readForm, unfillForm, type Filled, type Handle } from './form-fields';
import { SAY_PORT, type FromFrame, type ToFrame } from './say-wire';
import { openSiteFrame } from './site-frame-host';
import { hint, inOverlay, isDark } from './site-tools-overlay';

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
  let form: Handle[] = [], done: Filled[] = [], started = false;
  const card = openSiteFrame<ToFrame, FromFrame>({
    port: SAY_PORT, name: 'say', label: 'Speak into this form',
    hear: m => void hear(m),
    lit: () => { card.tell({ k: 'dark', dark: isDark() }); if (!started) card.tell({ k: 'toggle' }); },
    closed: () => { open = null; },
  });
  card.frame.height = '40';
  async function hear(m: FromFrame): Promise<void> {
    started = true;
    if (m.k === 'size') card.frame.style.height = `${Math.max(40, Math.min(Number(m.h) || 0, innerHeight * 0.6))}px`;
    else if (m.k === 'close') card.close();
    else if (m.k === 'read') { form = readForm(document, nearest()); done = []; card.tell({ k: 'fields', n: m.n, fields: form.map(h => h.field) }); }
    else if (m.k === 'fill') { done = await fillForm(form, m.fills); card.tell({ k: 'filled', n: m.n, rows: changedRows(form, done) }); }
    else if (m.k === 'undo') { const kept = await unfillForm(form, done); done = []; card.tell({ k: 'undone', rows: changedRows(form, kept) }); }
    else if (m.k === 'go') { const h = form.find(x => x.field.id === m.id), e = h && live(h).el; e?.scrollIntoView({ block: 'center' }); e?.focus({ preventScroll: true }); }
  }
  return { toggle: () => card.tell({ k: 'toggle' }), close: card.close };
}
