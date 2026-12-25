// The chat as a window over the page: the sidebar's own chat moves into it, so
// nothing restarts, beside a panel with two tabs. Chats lists every chat;
// File shows what the open chat is about, drawn by the same viewer as the
// folder preview.
import type { Entry } from './types';
import { mountChatList, type ChatListParts } from './ask-list';
import { segHtml, upgradeControls, type ValuedEl } from './controls';
import { UI_ICON } from './control-icons';
import { emptyHtml } from './empty-state';
import { fetchFileText } from './file-fetch';
import { placeOf } from './file-links';
import { mountFileView } from './file-view';
import { PI, getIcon } from './icons';
import { openLayer, type Layer } from './layer';
import { wireSize } from './panel-size';
import { parseListing } from './parse';
import { resizable } from './resize';
import { NARROW } from './screen-fit';
import { flagPref, jsonPref, textPref } from './storage';
import { esc, fileHref } from './utils';

export interface Linked { path: string; name: string; folder: boolean }
export interface ChatWindowParts {
  /** The chat itself, which lives in the sidebar the rest of the time. */
  box: HTMLElement;
  /** The button in the chat's header that brings the side panel back, and the one that steps through the sizes. */
  sideBtn: HTMLElement;
  sizeBtn: HTMLElement;
  focus: HTMLElement;
  list: ChatListParts;
  linked(): Linked;
  goTo(path: string): void;
  notify(message: string): void;
  onClose(): void;
}
export interface ChatWindow { isOpen(): boolean; open(): void; close(): void; refresh(): void }

const sideShown = flagPref('bfb-ask-side-v1', true);
const sideTab = textPref('bfb-ask-side-tab-v1', 'chats');
// A list needs less room than a file, so each tab keeps a width of its own.
const WIDTH: Record<string, number> = { chats: 300, file: 520 };
const widths = jsonPref<Record<string, number>>('bfb-ask-side-w-v1', {}, v => !!v && typeof v === 'object');
const entryOf = (path: string): Entry => ({ name: path.split('/').pop() ?? path, href: fileHref(path), isDir: false, isParent: false, isHidden: false, rawBytes: -1, dateMs: NaN, dateStr: '' });

export function chatWindow(p: ChatWindowParts): ChatWindow {
  let layer: Layer | null = null;
  let wrap: HTMLElement | null = null;
  let refresh = () => {};
  let over = false;

  function build(): HTMLElement {
    const w = document.createElement('div');
    w.className = 'fe-dlg fe-ask-large';
    w.innerHTML = `<div class="fe-dlg-bg scrim"></div>
      <div class="panel fe-ask-large-box" role="dialog" aria-label="Chat">
        <aside class="fe-ask-side" aria-label="Chats and the linked file">
          <div class="fe-ask-side-top">
            ${segHtml('fe-ask-side-tab', [{ value: 'chats', label: 'Chats', icon: UI_ICON.comment }, { value: 'file', label: 'File', icon: UI_ICON.file }], 'What the side shows')}
            <button type="button" class="btn" data-icon data-fold title="Hide the side" aria-label="Hide the side">${UI_ICON.split}</button>
          </div>
          <div class="fe-ask-side-chats"></div>
          <div class="fe-ask-side-file">
            <div class="bar fe-ask-file-bar">
              <button type="button" class="btn" data-icon data-up hidden aria-label="Back to what the chat is about">${UI_ICON.prev}</button>
              <a class="fe-ask-file-name"></a>
              <span class="fe-ask-file-facts"></span>
              <span data-modes hidden></span>
            </div>
            <div class="fe-ask-file-body"></div>
          </div>
          <div class="fe-ask-side-rz"></div>
        </aside>
      </div>`;
    const q = <T extends HTMLElement = HTMLElement>(s: string) => w.querySelector<T>(s)!;
    const side = q('.fe-ask-side'), panel = q('.fe-ask-large-box');
    upgradeControls(w);
    const tab = q('#fe-ask-side-tab') as HTMLElement & ValuedEl;
    const list = mountChatList(q('.fe-ask-side-chats'), { ...p.list, open: (subject, id) => { over = false; p.list.open(subject, id); } });
    const name = q<HTMLAnchorElement>('.fe-ask-file-name'), facts = q('.fe-ask-file-facts'), up = q('[data-up]');
    const body = q('.fe-ask-file-body');
    const view = mountFileView({
      body, modes: q('[data-modes]'), notify: p.notify,
      onText: (_text, line) => { facts.textContent = line; },
      onKey: tok => { if (tok === 'Esc') layer?.close('esc'); },
    });
    wireSize(p.sizeBtn, panel, 'ask');

    // What the File tab shows: the chat's file, or one picked from the chat's folder.
    let shown = '', inside: string | null = null, about = '';
    async function paintFile(): Promise<void> {
      const on = p.linked(), path = inside ?? on.path;
      up.hidden = !inside;
      up.title = `Back to ${on.name}`;
      name.textContent = path.split('/').filter(Boolean).pop() ?? '/';
      name.href = fileHref(path);
      name.title = 'Open its page';
      if (shown === path) return;
      shown = path;
      facts.textContent = '';
      if (inside || !on.folder) { view.show(entryOf(path)); return; }
      view.clear();
      const url = fileHref(path.replace(/\/?$/, '/'));
      const files = await fetchFileText(url).then(t => parseListing(t, url)).catch(() => null);
      if (shown !== path) return;
      const here = files?.filter(f => !f.isParent && !f.isHidden);
      facts.textContent = here ? `${here.length} item${here.length === 1 ? '' : 's'}` : '';
      body.innerHTML = !here ? emptyHtml('empty', 'Could not list this folder', { inline: true })
        : `<div class="fe-ask-files-in">${here.map(f => `<button type="button" class="row" data-path="${esc(path.replace(/\/?$/, '/') + f.name)}"${f.isDir ? ' data-dir' : ''} title="${esc(f.name)}">${f.isDir ? PI.folder : getIcon(f, null)}<span>${esc(f.name)}</span></button>`).join('')}</div>`;
    }
    body.addEventListener('click', e => {
      const row = (e.target as Element).closest<HTMLElement>('.fe-ask-files-in .row');
      if (!row) return;
      if ('dir' in row.dataset) { layer?.close('api'); p.goTo(row.dataset.path! + '/'); return; }
      inside = row.dataset.path!;
      void paintFile();
    });
    up.addEventListener('click', () => { inside = null; void paintFile(); });
    name.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.button) return;
      e.preventDefault();
      layer?.close('api');
      p.goTo(inside ?? p.linked().path);
    });

    const at = () => (sideTab.get() === 'file' ? 'file' : 'chats');
    const size = () => {
      const want = widths.get()[at()] ?? WIDTH[at()];
      side.style.width = `min(${want}px, 60%)`;
    };
    // A narrow window has room for one of the two, so the side lies over the chat, starts away and leaves once a chat is picked.
    const room = matchMedia(NARROW);
    const narrow = () => room.matches;
    room.addEventListener('change', () => { if (layer) paintSide(); });
    const paintSide = () => {
      const on = narrow() ? over : sideShown.get();
      side.hidden = !on;
      p.sideBtn.hidden = on;
      tab.value = side.dataset.tab = at();
      size();
      if (!on) return;
      if (at() === 'file') void paintFile(); else list.paint();
    };
    tab.addEventListener('change', () => { sideTab.set(tab.value); paintSide(); });
    const fold = (on: boolean) => { if (narrow()) over = on; else sideShown.set(on); paintSide(); (on ? tab.querySelector<HTMLElement>('button.on') : p.sideBtn)?.focus(); };
    q('[data-fold]').addEventListener('click', () => fold(false));
    p.sideBtn.addEventListener('click', () => fold(true));
    resizable(q('.fe-ask-side-rz'), {
      axis: 'x', label: 'Resize the side',
      size: () => ({ w: side.getBoundingClientRect().width, h: 0 }),
      apply: x => { side.style.width = `${Math.round(Math.min(panel.clientWidth * .6, Math.max(220, x)))}px`; },
      commit: () => widths.set({ ...widths.get(), [at()]: Math.round(side.getBoundingClientRect().width) }),
      reset: () => { const { [at()]: _, ...rest } = widths.get(); widths.set(rest); size(); },
    });
    // A file an answer links to opens beside the answer. ⌘ or ⌥ and a folder go where a link always goes.
    panel.addEventListener('click', e => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('.fe-ask-a a[href], .fe-ask-file > a'), to = a && placeOf(a.href);
      if (!to || to.path.endsWith('/') || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.button) return;
      e.preventDefault();
      inside = to.path === p.linked().path ? null : to.path;
      sideTab.set('file');
      if (narrow()) over = true; else sideShown.set(true);
      paintSide();
    });
    refresh = () => {
      if (about !== p.linked().path) { about = p.linked().path; inside = null; }
      paintSide();
    };
    return w;
  }

  function open(): void {
    if (layer) return;
    const { box } = p;
    const home = box.parentElement!, next = box.nextSibling;
    wrap ??= build();
    (document.getElementById('fe') ?? document.body).append(wrap);
    wrap.querySelector('.fe-ask-large-box')!.append(box);
    over = false;
    refresh();
    layer = openLayer(wrap, {
      kind: 'dialog', place: 'none', focus: p.focus, backdrop: wrap.querySelector<HTMLElement>('.fe-dlg-bg'),
      keepOnEsc: () => !!document.activeElement?.closest('[data-own-esc]'),
      onClose: () => { home.insertBefore(box, next); wrap!.remove(); layer = null; p.onClose(); },
    });
  }
  return { isOpen: () => !!layer, open, close: () => layer?.close('api'), refresh: () => { if (layer) refresh(); } };
}
