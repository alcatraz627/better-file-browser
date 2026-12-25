// What a large picture says about the question it came from: the question as
// the window's title, the whole text of the answer it belongs to above the
// picture, and a note under it. The card on the page stays the one record.
// Everything here presses the card's own controls and follows them, so what
// is saved, counted and sent is what the page already does.
import { esc } from './utils';
import { onKeys } from './docview';
import { gripHtml } from './grow-box';
import { pictureButton } from './dp-note-pictures';
import type { MediaCategory } from './docview-media';

/** The longest name a choice keeps when its label has no natural end to the name. */
const KEY_MAX = 32;

/** A choice's name without its answer code, which shows beside it: "C. Answer first" with code c reads "Answer first". */
export function choiceName(code: string, label: string): string {
  const lead = label.slice(0, code.length).toLowerCase() === code.toLowerCase() ? label.slice(code.length) : '';
  return /^[.):]\s+\S/.test(lead) ? lead.replace(/^[.):]\s+/, '') : label;
}

/**
 * What a choice is called, split from what is said about it: "v2 Sentence:
 * each rule reads as plain words" is the choice "v2 Sentence". A label with no
 * such break, or a long one, is all name.
 */
export function choiceParts(label: string): { key: string; rest: string } {
  const m = /^(.{2,}?)(?::\s+|;\s+|\s+[-–—]\s+|\.\s+(?=\S)|,\s+)(\S.*)$/s.exec(label);
  return m && m[1].length <= KEY_MAX ? { key: m[1], rest: m[2] } : { key: label, rest: '' };
}

/** The box above a large picture: which answer it belongs to, in full. */
export function choiceBoxHtml(cat: MediaCategory, name: string): string {
  const { key, rest } = choiceParts(cat.label);
  return `<kbd class="fe-dp-num">${esc(cat.num)}</kbd>
    <p class="fe-dv-choice-tx"><b>${esc(key)}</b>${rest ? ` <span>${esc(rest)}</span>` : ''}</p>
    ${cat.rec ? '<span class="badge fe-dp-rec" data-size="sm" data-tone="quiet">Recommended</span>' : ''}
    <span class="fe-dv-choice-file">${esc(name)}</span>`;
}

/** The question a card asks, its id, and the first line of what is said under it. */
export function cardTitle(card: HTMLElement): { id: string; title: string; sub: string } {
  const first = card.querySelector<HTMLElement>('.fe-dv-clamp-in .fe-md > :first-child')?.textContent ?? '';
  return { id: card.dataset.id ?? '', title: card.querySelector('.fe-dp-q')?.textContent?.trim() ?? '', sub: first.replace(/\s+/g, ' ').trim() };
}

/** Let the rail choose an option, and put the card's note under the picture. */
export function linkToCard(rail: HTMLElement, main: HTMLElement, card: HTMLElement): void {
  const radios = [...card.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  const paintPicks = () => {
    const on = radios.find(r => r.checked)?.value;
    rail.querySelectorAll<HTMLElement>('[data-pick]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.pick === on)));
  };
  rail.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-pick]');
    if (!b) return;
    radios.find(r => r.value === b.dataset.pick)?.click();
    paintPicks();
  });
  card.addEventListener('change', paintPicks);
  paintPicks();
  const source = card.querySelector<HTMLTextAreaElement>('textarea[data-note]');
  if (!source) return;
  const box = document.createElement('label');
  box.className = 'fe-dv-view-note';
  box.innerHTML = `<textarea class="tb" rows="1" placeholder="A note for Claude" aria-label="Note on this question"></textarea>${gripHtml}${pictureButton(source.dataset.note!)}`;
  main.append(box);
  const note = box.querySelector('textarea')!;
  note.value = source.value;
  onKeys(note, e => { if (e.key !== 'Escape') e.stopPropagation(); });
  note.addEventListener('input', () => {
    source.value = note.value;
    if (note.value.trim()) card.querySelector<HTMLElement>('.fe-dp-note')?.removeAttribute('hidden');
    source.dispatchEvent(new Event('input', { bubbles: true }));
  });
  source.addEventListener('input', () => {
    if (note.value === source.value) return;
    note.value = source.value;
    note.setSelectionRange(source.selectionStart, source.selectionEnd);
  });
  givePictures(box, note, source, card);
}

/** Pictures given to the note under a large picture go in through the card's own note, at the same place in the words. */
function givePictures(box: HTMLElement, note: HTMLTextAreaElement, source: HTMLTextAreaElement, card: HTMLElement): void {
  const samePlace = () => source.setSelectionRange(note.selectionStart, note.selectionEnd);
  const theirs = card.querySelector<HTMLButtonElement>('[data-note-pic]'), mine = box.querySelector<HTMLButtonElement>('[data-note-pic]');
  if (mine) mine.hidden = !theirs || theirs.hidden;
  mine?.addEventListener('click', e => { e.preventDefault(); samePlace(); theirs?.click(); });
  const pass = (e: Event, dt: DataTransfer | null, copy: Event) => {
    if (!dt?.files.length) return;
    samePlace();
    if (!source.dispatchEvent(copy)) e.preventDefault();
  };
  note.addEventListener('paste', e => pass(e, e.clipboardData, new ClipboardEvent('paste', { clipboardData: e.clipboardData, bubbles: true, cancelable: true })));
  note.addEventListener('dragover', e => { if (theirs && !theirs.hidden && e.dataTransfer?.types.includes('Files')) e.preventDefault(); });
  note.addEventListener('drop', e => pass(e, e.dataTransfer, new DragEvent('drop', { dataTransfer: e.dataTransfer, bubbles: true, cancelable: true })));
  // The card is behind the picture, so typing carries on here.
  source.addEventListener('focus', () => { if (note.isConnected) note.focus(); });
}
