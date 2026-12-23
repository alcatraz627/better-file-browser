// The comments panel for a web page opened on its own. It runs in a frame that
// page-bar.ts lays over the page, as a page of the extension, so it can look
// and work like bfb and the web page under it cannot read or touch it. Which
// file it is for comes from the tab, never from the page.
import { CSS } from './styles';
import { UI_CSS } from './styles-ui';
import { SHELL_CSS } from './styles-shell';
import { loadKv, onKvChange } from './kv';
import { loadKeys } from './key-overrides';
import { getSettings, homeDir, setHomeDir } from './storage';
import { applyFonts, followSystem, resolveTheme, themeMode, wearLook } from './theme';
import { initTooltips } from './tooltip';
import { UI_ICON } from './control-icons';
import { makeToast } from './toast';
import { fetchFileText } from './file-fetch';
import { editableFoldersOf, editableRoot } from './file-editor';
import { askToAllow } from './allow-folder';
import { mountComments } from './comments-ui';
import { lightPick } from './comment-placing';
import { PAGE_MSG, wrap, type ToPage } from './page-wire';

async function start(): Promise<void> {
  await loadKv().catch(() => {});
  loadKeys();
  const tab = await chrome.tabs.getCurrent();
  const href = (tab?.url ?? '').split(/[?#]/)[0];
  if (!href.startsWith('file://')) return;
  const path = decodeURIComponent(new URL(href).pathname);
  const home = homeDir(path);
  if (home) setHomeDir(home);
  const css = document.createElement('style');
  css.textContent = CSS + UI_CSS + SHELL_CSS;
  document.head.append(css);
  document.body.innerHTML = `<div id="fe" class="fe-cm-page"><header class="bar"><h3 class="sect" data-level="panel">${UI_ICON.comment}Comments</h3><span class="fe-cm-grow"></span>
      <button type="button" class="btn" data-icon id="fe-cmp-dock" title="Put the panel back" aria-label="Put the panel back" hidden>${UI_ICON.reset}</button>
      <button type="button" class="btn" data-icon id="fe-cmp-add" title="Comment on this page" aria-label="Comment on this page">${UI_ICON.pickText}</button>
      <button type="button" class="btn" data-icon id="fe-cmp-close" title="Close (Esc)" aria-label="Close">${UI_ICON.close}</button></header>
    <div id="fe-cm"></div><p id="fe-cmp-say" role="status"></p><div id="fe-toast"></div></div>`;
  const fe = document.getElementById('fe')!, box = document.getElementById('fe-cm')!;
  const dress = () => { fe.dataset.mode = themeMode(); fe.dataset.theme = resolveTheme(themeMode()); wearLook(fe); applyFonts(fe); };
  dress();
  followSystem(fe);
  onKvChange(dress);
  initTooltips(fe);
  const toast = makeToast(document.getElementById('fe-toast')!);
  const said = document.getElementById('fe-cmp-say')!;
  let timer = 0;
  const status = (t: string) => { said.textContent = t; clearTimeout(timer); timer = window.setTimeout(() => { said.textContent = ''; }, 8000); };

  let text = await fetchFileText(href).catch(() => '');
  const root = () => editableRoot(path, editableFoldersOf(getSettings()), home);
  const close = () => parent.postMessage(wrap({ k: 'bye' }), '*');
  const add = document.getElementById('fe-cmp-add')!, dock = document.getElementById('fe-cmp-dock')!;
  const comments = mountComments({
    picking: on => lightPick(add, on, 'Comment on this page'),
    page: document.createElement('div'), box, href, path,
    root, rel: () => path.slice((root() ?? '').length + 1), text: () => text,
    allow: async () => !!(await askToAllow(path, home, box.querySelector<HTMLElement>('[data-a="allow"]') ?? add, { title: 'Allow comments here?', note: 'The page itself is never changed.' })),
    status, toast, changed: () => {}, reveal: () => {}, toggle: close,
    remote: () => parent,
    reread: async () => {
      const fresh = await fetchFileText(href).catch(() => text);
      if (fresh === text) return false;
      text = fresh;
      // The page under the panel still shows the old file; loading it again closes this frame, and its address brings it back.
      if (tab?.id !== undefined) { await chrome.tabs.update(tab.id, { url: href + '#comments' }); await chrome.tabs.reload(tab.id); }
      return true;
    },
  });
  add.addEventListener('click', () => void comments.act('comment'));
  // The page holds the panel's box, so it says when that was moved and is asked to put it back.
  addEventListener('message', e => {
    const m = e.data as (ToPage & { type?: string }) | null;
    if (e.source === parent && m?.type === PAGE_MSG && m.k === 'moved') dock.hidden = !m.on;
  });
  dock.addEventListener('click', () => parent.postMessage(wrap({ k: 'dock' }), '*'));
  parent.postMessage(wrap({ k: 'panel' }), '*');
  document.getElementById('fe-cmp-close')!.addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || (e.target as Element).closest?.('input, textarea')) return;
    if (e.key === 'Escape') { if (!comments.act('clear')) close(); }
    else if (e.key === 'c' && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); comments.act('comment'); }
  });
  if (location.hash === '#take') comments.act('comment');
}
void start();
