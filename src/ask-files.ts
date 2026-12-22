// Files sent along with a question: chips above the box, from the attach menu
// or a file link dropped on it.
import { menuOf } from './ask-actions';
import type { App } from './app';
import { isImageName } from './ask-quote';
import { fileChip, iconForBroken, type ChatNow } from './ask-turns';
import { UI_ICON } from './control-icons';
import { el } from './el';
import { errorText } from './errors';
import { fetchFileText } from './file-fetch';
import { ASK_FILES_MAX } from './llm';
import { notes } from './notes';
import { parseListing } from './parse';
import type { Entry } from './types';
import { fileHref, isFileUrl } from './utils';

const COPY_MAX = 20 * 1024 * 1024;

export const listDir = async (url: string): Promise<Entry[]> => parseListing(await fetchFileText(url), url);

export interface AskFiles {
  clear(): void;
  /** They went with a question: only the pinned ones stay for the next. */
  sent(): void;
  /** Put back the files of a question that could not be sent. */
  giveBack(paths: string[]): void;
}

/** `changed` runs when the list does. */
export function askFiles(app: App, now: ChatNow, box: HTMLElement, changed: () => void): AskFiles {
  // Attachments: chips above the box, from the attach menu or a dropped file link.
  const filesBox = el('fe-ask-files');
  iconForBroken(filesBox);
  // Pinned ones go with every question; the rest leave the box once sent.
  const pinned = new Set<string>();
  // Attached files stay with the page in this Chrome tab, like the question being typed.
  const filesKey = `bfb-ask-files:${now.key}`;
  const paintFiles = () => {
    filesBox.hidden = !now.attached.length;
    filesBox.innerHTML = now.attached.map(p => fileChip(p, { pinned: pinned.has(p) })).join('');
    changed();
    try { if (now.attached.length) sessionStorage.setItem(filesKey, JSON.stringify(now.attached.map(p => ({ p, pin: pinned.has(p) })))); else sessionStorage.removeItem(filesKey); } catch { /* storage blocked */ }
  };
  try {
    const was = JSON.parse(sessionStorage.getItem(filesKey) ?? '[]');
    if (Array.isArray(was) && was.length) {
      for (const f of was.slice(0, ASK_FILES_MAX)) if (typeof f?.p === 'string') { now.attached.push(f.p); if (f.pin) pinned.add(f.p); }
      paintFiles();
    }
  } catch { /* storage blocked or an old value: start empty */ }
  const keep = (left: string[]) => { if (left.length === now.attached.length) return; now.attached = left; paintFiles(); };
  // An image being asked about is read with the files, so it takes one of their places.
  const room = () => ASK_FILES_MAX - now.attached.length - (now.about?.image && !now.attached.includes(now.key) ? 1 : 0);
  const attach = (p: string) => {
    if (now.attached.includes(p)) return;
    if (room() < 1) { app.toast(`Up to ${ASK_FILES_MAX} files with a question`); return; }
    now.attached.push(p); paintFiles();
  };
  filesBox.addEventListener('click', e => {
    const pin = (e.target as Element).closest<HTMLElement>('[data-pin]')?.dataset.pin;
    if (pin) { if (!pinned.delete(pin)) pinned.add(pin); paintFiles(); filesBox.querySelector<HTMLElement>(`[data-pin="${CSS.escape(pin)}"]`)?.focus(); return; }
    const b = (e.target as Element).closest<HTMLElement>('[data-unattach]');
    if (b) { pinned.delete(b.dataset.unattach!); keep(now.attached.filter(p => p !== b.dataset.unattach)); el('fe-ask-q').focus(); }
  });
  el('fe-ask-attach').addEventListener('click', async e => {
    const anchor = e.currentTarget as HTMLElement;
    const dir = app.folderPath.replace(/\/?$/, '/');
    let entries: Entry[] = [];
    try { entries = (await listDir(fileHref(dir))).filter(x => !x.isDir && !x.isParent && !x.name.startsWith('.') && dir + x.name !== app.rawPath); }
    catch { app.toast('Could not list this folder'); return; }
    if (!entries.length) { app.toast('No other files in this folder'); return; }
    const menu = menuOf(anchor, 'Attach from this folder', entries.slice(0, 60).map(x => ({ label: x.name, icon: isImageName(x.name) ? UI_ICON.image : UI_ICON.file })), i => {
      const p = dir + entries[i].name;
      if (now.attached.includes(p)) { now.attached = now.attached.filter(x => x !== p); paintFiles(); } else attach(p);
    }, true);
    menu.querySelectorAll<HTMLElement>('.fe-ctx-item').forEach((r, i) => r.classList.toggle('on', now.attached.includes(dir + entries[i].name)));
  });
  // A file from Finder or the clipboard comes without its place, so a copy is kept and that is attached.
  const attachCopy = async (f: File) => {
    if (room() < 1) { app.toast(`Up to ${ASK_FILES_MAX} files with a question`); return; }
    if (f.size > COPY_MAX) { app.toast(`${f.name} is over 20 MB`); return; }
    try {
      const url = await new Promise<string>((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = () => rej(r.error); r.readAsDataURL(f); });
      attach(await notes.keepFile(f.name || 'picture.png', url.slice(url.indexOf(',') + 1)));
    } catch (err) { app.toast(errorText(err, 'Attaching it')); }
  };
  el('fe-ask-q').addEventListener('paste', e => {
    const list = [...(e.clipboardData?.files ?? [])];
    // Copied words from Word or a web page come with a picture of themselves; the words are what was meant.
    if (!list.length || e.clipboardData!.getData('text/plain')) return;
    e.preventDefault();
    for (const f of list) void attachCopy(f);
  });
  // Anywhere on the chat takes a drop. A file link dragged from the listing, the sidebar or a tab carries its file:// address.
  const formBox = box.querySelector<HTMLElement>('.fe-ask-box')!;
  const takes = (e: DragEvent) => !!e.dataTransfer?.types.some(t => t === 'text/uri-list' || t === 'Files');
  box.addEventListener('dragover', e => { if (takes(e)) { e.preventDefault(); formBox.classList.add('drop'); } });
  box.addEventListener('dragleave', e => { if (!box.contains(e.relatedTarget as Node | null)) formBox.classList.remove('drop'); });
  box.addEventListener('drop', e => {
    formBox.classList.remove('drop');
    const uris = (e.dataTransfer?.getData('text/uri-list') ?? '').split(/\r?\n/).filter(isFileUrl);
    const list = [...(e.dataTransfer?.files ?? [])];
    if (!uris.length && !list.length) return;
    e.preventDefault();
    if (uris.length) for (const u of uris) attach(decodeURIComponent(new URL(u).pathname));
    else for (const f of list) void attachCopy(f);
  });
  return {
    clear: () => { pinned.clear(); keep([]); },
    sent: () => keep(now.attached.filter(p => pinned.has(p))),
    giveBack: paths => keep([...new Set([...now.attached, ...paths])].slice(0, ASK_FILES_MAX)),
  };
}
