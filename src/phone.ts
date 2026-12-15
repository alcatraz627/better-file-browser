// bfb on the phone: the Settings switch that puts this Mac's folders on the
// tailnet, the link a toolbar button copies for any file or folder, and the
// copy of the Mac's settings the phone starts from. The phone build itself is
// web.ts; its server is native/web_server.py.
import { notes, type PhoneState } from './notes';
import { kvGet, kvSet, kvKeys, onKvChange } from './kv';
import { copyToClipboard, esc } from './utils';
import { errorText } from './errors';
import { routeLink, copyTarget } from './address';
import { go, openSite } from './nav';

const URL_KEY = 'bfb-phone-url';
const ON_KEY = 'bfb-phone-on';
const phoneIsOn = () => kvGet(ON_KEY) === '1';
/** Whether this page is the phone build rather than the extension. */
export const onPhone = (): boolean => /^https?:$/.test(location.protocol);

/** A file's or folder's address on the phone, or '' while phone access is off. */
export function phoneLink(path: string): string {
  const base = onPhone() ? location.origin : (phoneIsOn() ? kvGet(URL_KEY) || '' : '');
  return base ? base + path.split('/').map(encodeURIComponent).join('/') : '';
}

/** Copy the one address for a path: the phone link when phone access is on (it opens on the Mac and the phone), else a file link, saying so. */
export async function copyLink(path: string, toast: (m: string) => void): Promise<void> {
  const { text, say } = copyTarget(path, { onPhone: onPhone(), phoneLink: phoneLink(path) });
  toast(await copyToClipboard(text) ? say : 'Copy failed');
}

/** Follow a link on the device you are holding: a file link on the phone opens through the phone server, a phone-server link on the Mac opens the file. */
export function initAddressRouting(): void {
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0) return;
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    const href = a?.getAttribute('href') ?? '';
    if (!a || !/^(file|https?):\/\//i.test(href)) return;
    const r = routeLink(href, { onPhone: onPhone(), origin: location.origin, phoneBase: onPhone() ? '' : (phoneIsOn() ? kvGet(URL_KEY) || '' : '') });
    if (!r.to || r.to === href) return;
    e.preventDefault();
    if (a.target === '\x5fblank' || e.metaKey || e.ctrlKey) openSite(r.to); else go(r.to, 'here', { exact: true });
  }, true);
}

/** The Copy link buttons on rows, tabs and the top bar all follow the one-address rule of `copyLink`. */
export const copyPhoneLink = copyLink;

// The Mac is the phone's source of settings: send them when access turns on,
// on each page while it is on, and a moment after any setting changes.
// While it is off nothing is written, and turning it off deletes the copy.
// What bfb itself keeps goes (Saved, Notes, settings, Ask chats); this Mac's own
// tab strips, and dark mode and marks for web pages, which a phone has no use for, stay behind.
export const phoneNeeds = (k: string): boolean => k.startsWith('bfb-') && !/^bfb-(strip-v2:|lights|marks)/.test(k) && k !== 'bfb-kv-migrated';
let seedT = 0;
export function pushSeed(): void {
  if (onPhone() || !phoneIsOn()) return;
  clearTimeout(seedT);
  seedT = window.setTimeout(() => {
    if (!phoneIsOn()) return;   // turned off while this waited
    void chrome.storage.local.get(null).then(all => {
      if (!phoneIsOn()) return undefined;   // or while they were read
      const kv: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(all)) if (phoneNeeds(k)) kv[k] = v;
      for (const k of kvKeys()) { const v = kvGet(k); if (v != null && phoneNeeds(k)) kv[k] = v; }
      return notes.phoneSeed(kv);
    }).catch(() => { /* the host is missing: the phone keeps its last copy */ });
  }, 1500);
}
export function initPhoneSeed(): void {
  if (onPhone()) return;
  pushSeed();
  onKvChange(pushSeed);
}

/** The top bar's phone button copies this page's link; each Saved row's copies the row's. */
export function initPhoneButtons(currentPath: string, toast: (m: string) => void): void {
  document.addEventListener('click', e => {
    const t = e.target as HTMLElement;
    if (t.closest('#fe-phone-btn')) { e.preventDefault(); void copyPhoneLink(currentPath, toast); return; }
    const row = t.closest<HTMLElement>('.fe-phone-row-btn');
    if (row?.dataset.path) { e.preventDefault(); e.stopPropagation(); void copyPhoneLink(row.dataset.path.split('#')[0], toast); }
  }, true);
}

/** Bind the Settings card; returns the function that rereads the state when Settings opens. */
export function initPhoneSettings(toast: (m: string) => void): () => void {
  const sw = document.getElementById('fe-st-phone') as HTMLInputElement | null;
  const out = document.getElementById('fe-st-phone-url');
  const hint = document.getElementById('fe-st-phone-hint');
  const copy = document.getElementById('fe-st-phone-copy') as HTMLButtonElement | null;
  if (!sw || !out || !hint) return () => {};
  if (onPhone()) {
    // On the phone itself the switch would turn off the page you are reading.
    sw.closest('.fe-set-group')?.setAttribute('hidden', '');
    return () => {};
  }
  const show = (s: PhoneState | null, err?: unknown) => {
    sw.disabled = false;
    sw.checked = !!s?.on;
    kvSet(ON_KEY, s?.on ? '1' : '0');
    if (s?.url) kvSet(URL_KEY, s.url);
    out.innerHTML = s?.on && s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener" title="Open bfb as the phone sees it">${esc(s.url.replace(/^https?:\/\//, ''))}</a>` : '<span>Off</span>';
    if (copy) copy.disabled = !(s?.on && s.url);
    (out.closest('.fe-set') as HTMLElement | null)?.toggleAttribute('hidden', !(s?.on && s.url));
    hint.textContent = err ? errorText(err, 'Phone access')
      : s?.why ? s.why
      : s?.on ? 'Open the link on any device signed in to your tailnet. Nobody else can reach it.'
      : s?.server && !s.served ? 'The server is running but not on the tailnet yet; switch on again.'
      : 'Shows this Mac’s folders, files and comments to your own devices on the tailnet.';
    if (s?.on) pushSeed();
  };
  const refresh = () => { void notes.phone('status').then(s => show(s), e => show(null, e)); };
  sw.addEventListener('change', () => {
    const want = sw.checked;
    sw.disabled = true;
    hint.textContent = want ? 'Starting the phone server…' : 'Turning it off…';
    void notes.phone(want ? 'on' : 'off').then(s => { show(s); toast(s.on ? 'bfb is on your tailnet' : 'Phone access is off'); }, e => { show(null, e); toast(errorText(e, 'Phone access')); });
  });
  copy?.addEventListener('click', () => { const u = kvGet(URL_KEY); if (u) void copyToClipboard(u).then(ok => toast(ok ? 'Link copied' : 'Copy failed')); });
  return refresh;
}
