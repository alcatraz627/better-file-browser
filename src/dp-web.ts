// A decision page outside the extension: gcc's page server serves this bundle
// at /dp-assets/dp-web.js and a one-line shell at /dp/<slug>/, so a page opened
// over http (another device on the tailnet) is drawn by the same view, cards
// and answer panel as in bfb. Everything is read and sent by relative or
// same-origin URL; no host is written into the page.
import { CSS } from './styles';
import { UI_CSS } from './styles-ui';
import { SHELL_CSS } from './styles-shell';
import { decisionPageView } from './dp-page';
import { setDpIo, type DpVerb } from './dp-io';
import type { SayFills } from './ears';
import { NotesError } from './notes';
import type { CaptureList } from './dp-capture-cards';
import { makeToast } from './toast';
import { bind, listenForKeys, setContext } from './commands';
import { setThemeMode, followSystem } from './theme';
import { homeDir, textPref } from './storage';
import { setLinkHome } from './markdown';
import { markDocView } from './docview';
import { copyToClipboard, esc } from './utils';
import { KEYMAP } from './keymap';
import { openLayer } from './layer';
import { webBarHtml, wireWebBar } from './dp-web-bar';
import { initTooltips } from './tooltip';
import { initGrips } from './grow-box';
import { dressWindow } from './theme';
import { getSettings } from './storage';
import { placeOf } from './file-links';
import { openSite } from './nav';
import { fitScreen } from './screen-fit';

/** The keys a decision page answers, as the key map lists them, plus the help and theme keys. */
export const pageKeys = () => KEYMAP.filter(d => d.group === 'Decision page' || d.id === 'keys');

// Only what this page needs beyond the shared styles: bfb's title row over the
// page in its sheet, with no sidebar or foot, and no buttons for things only
// the extension can do.
const WEB_CSS = `html,body{margin:0;height:100%;background:var(--bg)}#fe.fe-dp-web{container:web/inline-size;position:fixed;inset:0;display:flex;flex-direction:column}
.fe-dp-web #fe-main{flex:1;min-width:0;min-height:0;margin:0 var(--sp-4) var(--sp-4)}
.fe-dp-web #fe-main::before{inset:0;background:var(--glass)}
.fe-dp-web #fe-bar{display:flex;flex:none;margin:0;min-height:var(--head-h);padding:0 calc(var(--sp-4) + var(--gut));gap:var(--sp-2)}
.fe-dp-web #fe-bc{width:auto;height:auto;padding:0;gap:var(--sp-3);cursor:default}
.fe-dp-web #fe-bc>b{min-width:0;overflow:hidden;text-overflow:ellipsis;font-weight:600;color:var(--tx)}
@container web (max-width:720px){.fe-dp-web #fe-dp-web-all>span{display:none}.fe-dp-web #fe-main{margin:0}}
.fe-dp-web [data-docview-files],.fe-dp-web [data-img="open"],.fe-dp-web [data-img="copy"]{display:none}
.fe-dp-web-keys{min-width:300px;padding:var(--sp-4) var(--sp-5);font-size:var(--fs-sm)}
.fe-dp-web-keys-h{margin:0 0 var(--sp-3);font-weight:600;color:var(--tx)}
.fe-dp-web-key{display:flex;justify-content:space-between;gap:var(--sp-6);padding:var(--sp-1) 0;color:var(--mt)}
.fe-dp-web-key kbd{font-family:var(--mono);font-size:var(--fs-xs);padding:0 var(--sp-2);border:1px solid var(--bd);border-radius:var(--r-xs);color:var(--tx)}
.fe-dp-web-fail{max-width:640px;margin:15vh auto;padding:0 var(--sp-6);color:var(--mt)}`;

/** The page's name from its address, /dp/<slug>/. */
export const slugFromPath = (p: string): string | null => /^\/dp\/([a-z0-9][a-z0-9._-]{0,80})\/?$/.exec(p)?.[1] ?? null;

const code = (status: number) => (status === 409 ? 'dp_conflict' : 'dp_failed');

async function post(route: string, body: unknown): Promise<Record<string, unknown>> {
  let r: Response;
  try {
    r = await fetch(route, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  } catch {
    throw new NotesError('dp_unavailable', "gcc's page server is not answering; nothing was written");
  }
  const j = await r.json().catch(() => ({})) as Record<string, unknown>;
  if (!r.ok) throw new NotesError(code(r.status), typeof j.error === 'string' ? j.error : `the server answered ${r.status}`);
  return j;
}

// The server answers a submit at once and wakes the asker after, as gcc's own
// command does: wait for a .notify.json written by this submit, up to 12 seconds.
async function notifyAfter(since: number): Promise<unknown> {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch('.notify.json', { cache: 'no-store' });
      if (r.ok) { const n = await r.json() as { at?: string }; if (n.at && Date.parse(n.at) >= since) return n; }
    } catch { /* not there yet */ }
    await new Promise(res => setTimeout(res, 200));
  }
  return null;
}

async function dp(verb: DpVerb, slug: string, payload?: unknown): Promise<unknown> {
  const s = encodeURIComponent(slug);
  const p = (payload ?? {}) as { answer?: string; replace?: boolean };
  if (verb === 'compose') return { answer: (await post(`/api/dp-compose/${s}`, { state: payload ?? null })).answer };
  if (verb === 'parse') return (await post(`/api/dp-parse/${s}`, { answer: p.answer ?? '' })).state;
  if (verb === 'seen') return post(`/api/dp-seen/${s}`, {});
  const since = Date.now() - 1000;
  const body = await post(`/api/dp-submit/${s}`, { answer: p.answer ?? '', replace: p.replace === true, via: 'page' });
  return { ...body, notify: await notifyAfter(since) };
}

/** What the page's boxes hold, through gcc's page server. A server from before it had boxes answers 404. */
async function captures(slug: string, ask: Record<string, unknown>): Promise<CaptureList> {
  const r = await fetch(`/api/dp-captures/${encodeURIComponent(slug)}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(ask) })
    .catch(() => { throw new NotesError('dp_unavailable', "gcc's page server is not answering"); });
  const j = await r.json().catch(() => null) as (CaptureList & { code?: string; message?: string }) | null;
  if (r.status === 404) throw new NotesError('no_captures', 'the page server has no boxes');
  if (!r.ok || !j?.takes) throw new NotesError(j?.code ?? 'dp_failed', j?.message ?? `the server answered ${r.status}`);
  return j;
}

/** This Mac's ears through gcc's page server, which hands each request to native/hear.py. A server from before it could answers 404. */
async function ears(slug: string, ask: Record<string, unknown>): Promise<Record<string, unknown>> {
  const r = await fetch(`/api/dp-hear/${encodeURIComponent(slug)}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(ask) })
    .catch(() => { throw new NotesError('dp_unavailable', "gcc's page server is not answering"); });
  if (r.status === 404) throw new NotesError('hear_missing', 'the page server cannot listen yet');
  const j = await r.json().catch(() => ({})) as Record<string, unknown>;
  if (!r.ok || j.t === 'error') throw new NotesError(String(j.code ?? 'hear_failed'), String(j.message ?? `the server answered ${r.status}`));
  return j;
}

async function start(): Promise<void> {
  document.head.insertAdjacentHTML('beforeend', '<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">');
  const style = document.createElement('style');
  style.textContent = CSS + UI_CSS + SHELL_CSS + WEB_CSS;
  document.head.appendChild(style);
  document.body.innerHTML = `<div id="fe" class="fe-dp-page fe-dp-web">${webBarHtml()}<main id="fe-main"><div id="fe-dp"></div></main><div id="fe-toast"></div></div>`;
  const fe = document.getElementById('fe')!, box = document.getElementById('fe-dp')!;
  // gcc's pages share one dark and light choice under kanban-theme; this page follows it and keeps it.
  const kanbanPref = textPref('kanban-theme');
  const kanbanTheme = (): 'dark' | 'light' | null => { const t = kanbanPref.get(); return t === 'dark' || t === 'light' ? t : null; };
  dressWindow(fe, getSettings());
  fitScreen(fe);
  initTooltips(document.body);
  initGrips(fe);
  // Nothing chosen yet: follow the system, as a page met for the first time should.
  setThemeMode(fe, kanbanTheme() ?? 'system', false);
  followSystem(fe);
  const toast = makeToast(document.getElementById('fe-toast')!);
  const fail = (msg: string) => { box.innerHTML = `<p class="fe-dp-web-fail">${esc(msg)}</p>`; };

  const slug = slugFromPath(location.pathname);
  if (!slug) { fail('This address is not a decision page. Pages live at /dp/<name>/.'); return; }
  // Paths under home become links, as in bfb. Home is read from the page's own text, and remembered for a page that only writes ~/.
  const learnHome = (text: string) => { setLinkHome(homeDir(text.match(/\/Users\/(?!Shared\b)[^/\s"'\\]+/)?.[0] ?? '')); return text; };
  setDpIo({
    text: url => fetch(url, { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error(`${r.status}`); return r.text(); }).then(learnHome),
    exists: url => fetch(url, { cache: 'no-store' }).then(r => r.ok, () => false),
    dp,
    // gcc's boards are served on its loopback listener only, so over the tailnet there is nothing to link to.
    server: ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname) ? '' : null,
    ears: {
      hear: (base64, mime) => ears(slug, { base64, mime }).then(j => String(j.text ?? '')),
      warm: form => ears(slug, { warm: true, form }),
      fill: (fields, text) => ears(slug, { fields, text }) as Promise<unknown> as Promise<SayFills>,
    },
    captures: () => ({
      list: () => captures(slug, { do: 'list' }),
      add: (id, item) => captures(slug, { do: 'add', id, ...item }),
      drop: (id, n) => captures(slug, { do: 'drop', id, n }),
      text: (id, text, was) => captures(slug, { do: 'text', id, text, was }),
      words: (id, n) => captures(slug, { do: 'words', id, n }),
    }),
  });
  // The page's own keys work everywhere on it; a field keeps its typing.
  setContext(() => {
    const ae = document.activeElement as HTMLElement | null;
    return { scopes: new Set(['any', 'decision']), typing: !!ae && (ae.tagName === 'TEXTAREA' || ae.tagName === 'INPUT' && (ae as HTMLInputElement).type === 'text' || ae.isContentEditable), blocked: false };
  });
  listenForKeys();
  bind('theme', () => {
    const next = fe.dataset.theme === 'dark' ? 'light' : 'dark';
    setThemeMode(fe, next);
    kanbanPref.set(next);
  });

  const base = new URL('.', location.href).href;
  const ok = await Promise.resolve(decisionPageView.mount({ root: box, base, path: location.pathname, toast: m => toast(m), slug })).catch(() => false);
  if (!ok) { fail('This page could not be drawn: its config.json is missing or is not a decision page.'); return; }
  markDocView(box, decisionPageView.id);
  document.title = box.querySelector('.fe-dp-title')?.textContent || 'Decision page';
  // The page's keys, read from the key map, on ? or the button.
  const help = document.getElementById('fe-help-btn')!;
  let card: ReturnType<typeof openLayer> | null = null;
  const toggleKeys = () => {
    if (card?.open) { card.close(); return; }
    const el = document.createElement('div');
    el.className = 'fe-ctx fe-dp-web-keys';
    el.innerHTML = `<p class="fe-dp-web-keys-h">Keys on this page</p>${pageKeys().map(k => `<div class="fe-dp-web-key"><span>${k.keys.map(x => `<kbd>${esc(x)}</kbd>`).join(' ')}</span><span>${esc(k.title)}</span></div>`).join('')}`;
    document.body.appendChild(el);
    card = openLayer(el, { kind: 'popover', anchor: help, place: 'below', align: 'end', label: 'Keys on this page', onClose: () => el.remove() });
  };
  help.addEventListener('click', toggleKeys);
  bind('keys', toggleKeys);
  wireWebBar(fe, { title: document.title, toast, theme: mode => { setThemeMode(fe, mode); if (mode === 'system') kanbanPref.set(''); else kanbanPref.set(mode); } });
  // A browser does not follow a link from the web to a file on disk. One to
  // another decision page opens it here; any other copies its path.
  box.addEventListener('click', e => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="file:"]');
    const to = a && !e.defaultPrevented ? placeOf(a.href) : null;
    if (!to) return;
    e.preventDefault();
    const page = /\/decision-pages\/([^/]+)\/?$/.exec(to.path)?.[1];
    if (page) openSite(`/dp/${page}/`);
    else void copyToClipboard(to.path).then(ok => toast(ok ? 'Copied the path. Open it in bfb.' : 'Copy failed'));
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => void start());
else void start();
