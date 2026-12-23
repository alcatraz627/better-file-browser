// Comments on a web page opened from disk. In bfb's preview the panel is in the
// page around this one, and this only answers it. Opened on its own, the page
// gets one small button in the corner with its count of open comments; pressing
// it opens the panel in a frame over the page (page-comments.ts). Settings, Web
// pages turns the button off.
import { PAGE_MSG, wrap, type FromPage, type ToPage } from './page-wire';
import { startPageMarks, type PageMarks } from './page-marks';
import { UI_ICON } from './control-icons';
import { fetchFileText } from './file-fetch';
import { watch } from './watch';
import { openThreads } from './doc-comments';
import { loadKv } from './kv';
import { panelBox, type PanelBox } from './page-bar-box';

const SETTINGS = 'bfb-settings-v1';

/** Answer whoever holds the panel: it says hello when it can take comments, and nothing is drawn before that. */
function answer(peer: () => Window | null | undefined, panel?: { closed(): void; hear(m: ToPage): void }): void {
  let on: PageMarks | null = null;
  const say = (m: FromPage) => peer()?.postMessage(wrap(m), '*');
  window.addEventListener('message', e => {
    const m = e.data as (ToPage & { type?: string }) | null;
    if (!e.source || e.source !== peer() || m?.type !== PAGE_MSG) return;
    if (m.k === 'hello') on ??= startPageMarks(say);
    else if (m.k === 'bye') { on?.stop(); on = null; panel?.closed(); }
    else if (m.k === 'panel' || m.k === 'dock') panel?.hear(m);
    else on?.hear(m);
  });
  say({ k: 'ready' });
}

async function standalone(): Promise<void> {
  const stored = (await chrome.storage.local.get(SETTINGS))[SETTINGS];
  try { if (typeof stored === 'string' && JSON.parse(stored).pageComments === false) return; } catch { /* unreadable settings: the default */ }
  const host = document.createElement('bfb-page-bar');
  const shadow = host.attachShadow({ mode: 'open' });
  shadow.innerHTML = `<style>
    :host{all:initial}
    button{all:unset;box-sizing:border-box;position:fixed;right:14px;bottom:14px;z-index:2147483645;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:32px;height:32px;padding:0 9px;border:1px solid rgb(128 140 160 / .35);border-radius:999px;
      background:#fff;color:#1b2430;font:600 12px/1 -apple-system,system-ui,sans-serif;box-shadow:0 2px 8px rgb(0 0 0 / .18);opacity:.5;cursor:pointer;transition:opacity .12s}
    button:hover,button:focus-visible,button.some{opacity:1}
    button:focus-visible{outline:2px solid #3f6fd8;outline-offset:2px}
    button svg{width:14px;height:14px}
aside{position:fixed;top:10px;right:10px;z-index:2147483647;width:min(360px,calc(100vw - 20px));height:calc(100vh - 20px);border-radius:16px;box-shadow:0 10px 40px rgb(0 0 0 / .35)}
    aside iframe{width:100%;height:100%;border:0;border-radius:inherit;color-scheme:normal}
    .hold{position:absolute;top:0;left:0;right:116px;height:42px;cursor:grab;touch-action:none}
    aside[data-moving] .hold{cursor:grabbing}
    aside[data-moving] iframe,aside:has(.grip.drag) iframe{pointer-events:none}
    .grip{position:absolute;left:0;bottom:0;width:18px;height:18px;border-bottom-left-radius:16px;cursor:nesw-resize;touch-action:none;outline:0}
    .grip::before{content:'';position:absolute;left:5px;bottom:5px;width:7px;height:7px;border:solid rgb(128 140 160 / .8);border-width:0 0 2px 2px;border-bottom-left-radius:5px}
    .grip:is(:hover,.drag,:focus-visible)::before{border-color:#5b8cff}
    @media (prefers-color-scheme:dark){button{background:#262d37;color:#eef1f6}}
    @media print{button,aside{display:none}}
  </style><button type="button" title="Comments on this page" aria-label="Comments on this page">${UI_ICON.comment}<span></span></button>`;
  document.documentElement.append(host);
  const btn = shadow.querySelector('button')!, n = btn.querySelector('span')!;
  let frame: HTMLIFrameElement | null = null, box: PanelBox | null = null, moved = false;
  const count = async (live = () => true) => {
    const text = await fetchFileText(location.href.split(/[?#]/)[0] + '.bfb.json').catch(() => '');
    if (!live()) return;
    const open = openThreads(text);
    n.textContent = open ? String(open) : ''; n.hidden = !open;
    btn.classList.toggle('some', !!open);
  };
  const tell = () => frame?.contentWindow?.postMessage(wrap({ k: 'moved', on: moved }), '*');
  const close = () => { box?.stop(); box = null; frame = null; btn.hidden = false; btn.style.display = ''; void count(); };
  let ready: Promise<void> | null = null;   // where the panel was left, read once and only when it opens
  const show = async (hash = '') => {
    await (ready ??= loadKv());
    if (frame) return;
    frame = document.createElement('iframe');
    frame.title = 'Comments';
    frame.src = chrome.runtime.getURL('page-comments.html') + hash;
    btn.style.display = 'none';
    box = panelBox(frame, on => { moved = on; tell(); });
    moved = box.moved;
    shadow.append(box.el);
    box.fit();
  };
  answer(() => frame?.contentWindow, { closed: close, hear: m => { if (m.k === 'dock') box?.reset(); else tell(); } });
  btn.addEventListener('click', () => void show());
  // The same shortcut that comments on a website opens the panel here.
  chrome.runtime.onMessage.addListener(m => { if (m?.type === 'bfb-page-comments') { if (frame) frame.focus(); else void show('#take'); } });
  if (location.hash.startsWith('#c=') || location.hash === '#comments') void show(location.hash);
  await count();
  watch(count, { pause: () => !!frame });
}

const page = /\.(x?html?)$/i.exec(location.pathname)?.[1].toLowerCase();
if (window !== top) { if (parent === top && page) answer(() => parent); }
else if (page) {
  // bfb can be set to show HTML files as source; then it has the page and its own panel.
  let taken = '';
  try { taken = localStorage.getItem('bfbHtmlTakeover') || ''; } catch { /* storage blocked */ }
  if (!taken.split(' ').includes(page)) void standalone();
}
