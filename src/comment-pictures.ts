// Pictures in comments: picked with the button, pasted or dropped. The Mac keeps
// a copy where the chat keeps its files, and the comment holds a link to it, so
// an agent reading the thread can open it too.
import { openFocus } from './docview-media';
import { errorText } from './errors';
import { toBase64 } from './mic';
import { notes } from './notes';
import { commentPicturesPref } from './storage';
import { fileHref } from './utils';

const MOST_MB = 20;   // the same cap as native/chat_files.py
const LINK = /!\[[^\]]*\]\(([^)\s]+)\)/g;

const noBrackets = (s: string) => s.replace(/[()]/g, c => c === '(' ? '%28' : '%29');
/** A path as a markdown link target: no space, bracket or tag sign is left bare. */
const linkTarget = (path: string): string => path.split('/').map(p => noBrackets(encodeURIComponent(p))).join('/');
/** The same words with each kept picture at the address this page can load it from: a file:// one, or the phone server's. */
export const withPictureAddresses = (text: string): string => text.replace(LINK, (all, to: string) => {
  if (!to.startsWith('/') || to.startsWith('//')) return all;
  try { return `![picture](${noBrackets(fileHref(decodeURIComponent(to)))})`; } catch { return all; }
});
/** The words of a comment where a picture cannot be drawn. */
export const withoutPictures = (text: string): string => text.replace(LINK, 'Picture');

// While a comment is written its pictures read "[picture 1]": the path of the copy is five lines long in a narrow box.
// The links wait here for the tab's life, as the unsent words do, and go in when the comment is sent.
const links = commentPicturesPref.get();
const nameFor = (link: string): string => {
  if (!links.includes(link)) commentPicturesPref.set((links.push(link), links));
  return `[picture ${links.indexOf(link) + 1}]`;
};
/** A comment as it is written, and as it is saved. */
export const asWritten = (text: string): string => text.replace(LINK, l => nameFor(l));
export const asSaved = (text: string): string => text.replace(/\[picture (\d+)\]/g, (all, n: string) => links[Number(n) - 1] ?? all);

/** `typed` keeps the words of a box that is not on screen, which is where a slow picture then goes. */
export function wireCommentPictures(box: HTMLElement, typed: Map<string, string>, status: (text: string) => void): void {
  const pick = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*', multiple: true });
  let picking = '';
  const boxOf = (id: string) => box.querySelector<HTMLTextAreaElement>(`textarea[data-for="${CSS.escape(id)}"]`);
  const put = (id: string, link: string) => {
    // The list may have been drawn again while the picture was on its way, so the box is looked up now.
    const ta = boxOf(id), text = ta?.value ?? typed.get(id) ?? '', at = ta?.selectionEnd ?? text.length;
    const add = (/\S$/.test(text.slice(0, at)) ? ' ' : '') + link, now = text.slice(0, at) + add + text.slice(at);
    if (!ta) { typed.set(id, now); return; }
    ta.value = now;
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(at + add.length, at + add.length);
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const take = async (id: string, files: File[]) => {
    for (const f of files) {
      if (f.size > MOST_MB * 1024 * 1024) { status(`${f.name} is over ${MOST_MB} MB`); continue; }
      try { put(id, nameFor(`![picture](${linkTarget(await notes.keepFile(f.name || 'picture.png', await toBase64(f)))})`)); }
      catch (e) { status(errorText(e, 'Adding the picture')); }
    }
  };
  pick.addEventListener('change', () => { void take(picking, [...pick.files ?? []]); pick.value = ''; });
  box.addEventListener('click', e => {
    const t = e.target as Element, b = t.closest<HTMLElement>('[data-a="picture"]'), img = t.closest<HTMLImageElement>('.fe-cm-tx img');
    if (b) { picking = b.dataset.v!; pick.click(); }
    else if (img) openFocus([{ src: img.src, name: decodeURIComponent(img.src.split('/').pop()!), kind: 'img' }], 0, status);
  });
  const given = (e: Event, dt: DataTransfer | null) => {
    const id = (e.target as HTMLElement).dataset?.for, files = [...dt?.files ?? []].filter(f => f.type.startsWith('image/'));
    // Words copied from an office app come with a picture of themselves; the words are what was meant.
    if (!id || !files.length || e.type === 'paste' && dt!.types.includes('text/plain')) return;
    e.preventDefault();
    void take(id, files);
  };
  box.addEventListener('paste', e => given(e, e.clipboardData));
  box.addEventListener('drop', e => given(e, e.dataTransfer));
  box.addEventListener('dragover', e => { if ((e.target as HTMLElement).dataset?.for && e.dataTransfer?.types.includes('Files')) e.preventDefault(); });
}
