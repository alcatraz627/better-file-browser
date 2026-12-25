// Pictures in a decision page's notes: picked with the button, pasted or
// dropped. Each is kept in the page's own captures folder, and the note holds a
// link to it, so the answer carries it wherever the words go.
import type { DpConfig } from './dp-form';
import { dpIo } from './dp-io';
import { insertAtCursor } from './editor';
import { errorText } from './errors';
import { toBase64 } from './mic';
import { UI_ICON } from './control-icons';
import { esc } from './utils';

const MOST_MB = 45;   // the same cap as native/dp_captures.py
/** The names native/dp_captures.py gives the notes' folders; an id it would not take has no picture button. */
export const noteBox = (id: string | null): string => id === null ? 'notes-end' : `note-${id}`;
export const canHoldPictures = (id: string | null): boolean => /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(noteBox(id));
const LINK = /!\[[^\]]*\]\((captures\/note[\w-]*\/[\w.-]+)\)/g;
/** The pictures a note links to, in order. */
export const picturesIn = (text: string): string[] => [...text.matchAll(LINK)].map(m => m[1]);

export const pictureButton = (id: string | null): string => canHoldPictures(id)
  ? `<button type="button" class="btn" data-icon data-size="sm" data-note-pic title="Add a picture" aria-label="Add a picture">${UI_ICON.image}</button>` : '';
export const picturesRow = `<div class="fe-dp-pics" hidden></div>`;

/** `open` shows a card's note before its picture lands in it. Settles once nothing is on its way to disk. */
export function wireNotePictures(cfg: DpConfig, root: HTMLElement, where: { path: string; slug?: string; base: string }, open: (card: HTMLElement) => void, toast: (m: string) => void): { settle(): Promise<void>; paint(): void; keep(id: string | null, files: File[]): Promise<string[]> } {
  const store = cfg.notes === false ? undefined : dpIo().captures?.(where);
  const saving = new Set<Promise<void>>();
  const NOTE = 'textarea[data-note], #fe-dp-endnotes';
  const holder = (el: Element) => el.closest<HTMLElement>('.fe-dp-card, .fe-dp-end');
  const noteIn = (h: HTMLElement | null) => h?.querySelector<HTMLTextAreaElement>(NOTE) ?? null;
  const pick = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*', multiple: true, hidden: true });
  let picking: HTMLTextAreaElement | null = null;
  root.append(pick);
  if (!store) root.querySelectorAll<HTMLElement>('[data-note-pic]').forEach(b => { b.hidden = true; });

  const paintOne = (ta: HTMLTextAreaElement) => {
    const row = holder(ta)?.querySelector<HTMLElement>('.fe-dp-pics'), refs = picturesIn(ta.value);
    if (!row || row.dataset.refs === refs.join('|')) return;
    row.dataset.refs = refs.join('|');
    row.hidden = !refs.length;
    row.innerHTML = refs.map(r => `<img src="${esc(where.base + r)}" alt="">`).join('');
  };
  /** Keep each picture in the note's folder, and hand its link over as it lands. */
  const keepEach = async (id: string | null, files: File[], link: (l: string) => void) => {
    const box = noteBox(id);
    for (const f of files) {
      if (f.size > MOST_MB * 1024 * 1024) { toast(`${f.name} is over ${MOST_MB} MB`); continue; }
      try {
        const kept = (await store!.add(box, { kind: 'image', base64: await toBase64(f), mime: f.type, name: f.name })).takes.filter(t => t.id === box).pop()!;
        link(`![picture](${kept.file})`);
      } catch (e) { toast(errorText(e, 'Adding the picture')); }
    }
  };
  const busy = (work: Promise<void>): Promise<void> => { const w = work.finally(() => saving.delete(w)); saving.add(w); return w; };
  const take = (ta: HTMLTextAreaElement, files: File[]) => void busy(keepEach(ta.dataset.note ?? null, files,
    l => insertAtCursor(ta, (/\S$/.test(ta.value.slice(0, ta.selectionStart)) ? ' ' : '') + l)));
  const images = (dt: DataTransfer | null) => [...dt?.files ?? []].filter(f => f.type.startsWith('image/'));

  root.addEventListener('click', e => {
    const h = (e.target as Element).closest('[data-note-pic]') && holder(e.target as Element);
    if (!h) return;
    if (h.matches('.fe-dp-card')) open(h);
    picking = noteIn(h);
    pick.click();
  });
  pick.addEventListener('change', () => { if (picking) take(picking, [...pick.files ?? []]); pick.value = ''; });
  root.addEventListener('input', e => { if ((e.target as Element).matches(NOTE)) paintOne(e.target as HTMLTextAreaElement); });
  const given = (e: Event, dt: DataTransfer | null) => {
    const t = e.target as Element, ta = t.matches(NOTE) ? t as HTMLTextAreaElement : null, files = images(dt);
    // Words copied from an office app come with a picture of themselves; the words are what was meant.
    if (!store || !ta || !files.length || !canHoldPictures(ta.dataset.note ?? null) || e.type === 'paste' && dt!.types.includes('text/plain')) return;
    e.preventDefault();
    take(ta, files);
  };
  root.addEventListener('paste', e => given(e, e.clipboardData));
  root.addEventListener('drop', e => given(e, e.dataTransfer));
  root.addEventListener('dragover', e => { if ((e.target as Element).matches(NOTE) && e.dataTransfer?.types.includes('Files')) e.preventDefault(); });
  return {
    settle: async () => { while (saving.size) await Promise.allSettled(saving); },
    async keep(id, files) {
      const links: string[] = [];
      if (!store || !canHoldPictures(id)) toast('Pictures cannot be kept on this page');
      else await busy(keepEach(id, files, l => links.push(l)));
      return links;
    },
    paint: () => root.querySelectorAll<HTMLTextAreaElement>(NOTE).forEach(paintOne),
  };
}
