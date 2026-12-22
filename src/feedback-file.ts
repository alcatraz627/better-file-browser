// Filing feedback from anywhere: the bug button in the top bar (or ⇧F) opens a
// small box, and what is typed goes into the feedback doc in the notes folder
// under today's heading. It takes Markdown, pasted or dropped pictures, and the
// last few screenshots. The words are kept until they are filed, so closing the
// box loses nothing. The same form also sits inline on the feedback page, and
// "Edit in page" carries what is in the box there.
import type { App } from './app';
import { openLayer, type Layer } from './layer';
import { UI_ICON } from './control-icons';
import { gripHtml } from './grow-box';
import { notes, NotesError, stampUpdated } from './notes';
import { errorText } from './errors';
import { textPref, jsonPref, notesFolder, feedbackDocPath, homeDir } from './storage';
import { addPicture, formatEdit, formatKey, wirePictures, type PictureHost } from './note-tools';
import { insertAtCursor, continueList } from './editor';
import { addFeedback, NEW_FEEDBACK_DOC, dayName } from './feedback-model';
import { mountShots, shotFile } from './feedback-shots';
import { esc, fileHref } from './utils';

const draft = textPref('bfb-feedback-draft-v1');
/** The screenshots picked for the feedback, kept with the words until it is filed. */
const picks = jsonPref<string[]>('bfb-feedback-picks-v1', [], v => Array.isArray(v) && v.every(x => typeof x === 'string'));
/** Set when the box is carried to the feedback page, which opens the form inline on arriving. */
const carried = textPref('bfb-feedback-carried-v1', '', 'tab');
const TRIES = 4;

let app: App | null = null;
let openInline: (() => void) | null = null;
const folder = (): string => notesFolder();
const fileName = (): string => feedbackDocPath().slice(folder().length + 1) || 'feedback.md';

/** Whether a page is the feedback doc named in Settings. */
export const isFeedbackFile = (path: string): boolean => !!path && path === feedbackDocPath();

/** The feedback page says how to open its inline form, for a box carried there while it is on screen. */
export function onInlineForm(fn: () => void): void { openInline = fn; }
/** Whether the box was carried here since the page last asked; asking clears it. */
export function takeCarried(): boolean {
  const was = carried.get() === '1';
  if (was) carried.set('');
  return was;
}

/** Add words to what the box holds, for it to be opened with. */
export function addToFeedback(words: string): void { draft.set([draft.get().trimEnd(), words].filter(Boolean).join('\n')); }

/** Add to the doc on disk. Another writer in between means reading it again, never writing over it. */
async function file(typed: string): Promise<void> {
  const root = folder(), rel = fileName();
  for (let i = 0; ; i++) {
    let doc: { text: string; mtime: number };
    try { doc = await notes.read(root, rel); }
    catch (err) {
      if ((err as NotesError).code !== 'notes_missing') throw err;
      const made = await notes.create(root, rel, NEW_FEEDBACK_DOC);
      doc = { text: NEW_FEEDBACK_DOC, mtime: made.mtime };
    }
    try { await notes.write(root, rel, stampUpdated(addFeedback(doc.text, typed)), doc.mtime); return; }
    catch (err) { if ((err as NotesError).code !== 'notes_conflict' || i >= TRIES) throw err; }
  }
}

// The doc open in this page's own editor saves itself a moment after the last
// key. Filing waits for that, so the two never ask the owner to choose.
async function editorSettled(): Promise<void> {
  if (!app?.filePage || !isFeedbackFile(app.rawPath)) return;
  for (let i = 0; i < 30 && app.filePage.unsaved(); i++) await new Promise(r => setTimeout(r, 100));
}

export interface FeedbackForm { el: HTMLElement; focus(): void }
interface FormHost {
  /** Close the surface the form is in, once it has filed. */
  close(): void;
  /** Esc in the words closes it too, where nothing else would. */
  escCloses?: boolean;
  /** Where a dropped picture is taken: the form, or the box around it. */
  zone?: HTMLElement;
}

/** The form itself: the screenshots to pick from, the words, their pictures, and the buttons. Null until a notes folder is chosen. */
export function feedbackForm(o: FormHost): FeedbackForm | null {
  const a = app;
  if (!a) return null;
  const el = document.createElement('div');
  el.className = 'fe-bug-body';
  el.innerHTML = `
    <div class="fe-bug-shots" hidden></div>
    <textarea class="tb" aria-label="Feedback" placeholder="What is wrong, or what would help" spellcheck="true"></textarea>${gripHtml}
    <div class="fe-bug-pics" hidden></div>
    <div class="fe-bug-f">
      <button type="button" class="btn" data-icon data-size="sm" data-a="pic" title="Add a picture, or paste or drop one" aria-label="Add a picture">${UI_ICON.image}</button>
      <button type="button" class="btn" data-size="sm" data-a="here" title="Add a link to ${esc(a.fileMode ? a.fileName : 'this folder')}">${UI_ICON.link}This page</button>
      <span class="fe-bug-say" role="status"></span>
      <button type="button" class="btn" data-size="sm" data-variant="solid" data-a="file" title="File it (⌘↵)">${UI_ICON.check}File</button>
      <input type="file" accept="image/*" multiple hidden>
    </div>`;
  const ta = el.querySelector('textarea')!, pics = el.querySelector<HTMLElement>('.fe-bug-pics')!, say = el.querySelector<HTMLElement>('.fe-bug-say')!;
  const go = el.querySelector<HTMLButtonElement>('[data-a="file"]')!, pick = el.querySelector<HTMLInputElement>('input[type="file"]')!;
  ta.value = draft.get();
  const shots = mountShots(el.querySelector<HTMLElement>('.fe-bug-shots')!, { home: homeDir(''), picks, notify: a.toast, changed: () => ready() });

  let busy = false;
  // Words or a picked screenshot are enough to file.
  const ready = () => { go.disabled = busy || !(ta.value.trim() || shots.picked().length); };
  const paint = () => {
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight + 2, innerHeight * 0.5) + 'px';
    ready();
    const refs = [...ta.value.matchAll(/!\[[^\]]*\]\((attachments\/[^)\s]+)\)/g)].map(m => m[1]);
    if (pics.dataset.refs !== refs.join('|')) {
      pics.dataset.refs = refs.join('|');
      pics.hidden = !refs.length;
      const dir = fileName().includes('/') ? fileName().replace(/[^/]*$/, '') : '';
      pics.innerHTML = refs.map(r => `<img src="${esc(fileHref(`${folder()}/${dir}${r}`))}" alt="">`).join('');
    }
  };
  // What is put in at the caret stands clear of the word before it.
  const put = (t: string) => insertAtCursor(ta, (/\S$/.test(ta.value.slice(0, ta.selectionStart)) ? ' ' : '') + t);
  const host: PictureHost = {
    root: folder, rel: fileName, notesRoot: folder,
    insert: put, failed: t => { say.textContent = t; }, warn: t => { say.textContent = t; },
  };
  wirePictures(ta, pick, host);
  // A picture let go anywhere on the form is meant for it; Chrome would otherwise open the picture.
  const zone = o.zone ?? el;
  zone.addEventListener('dragover', e => e.preventDefault());
  zone.addEventListener('drop', e => {
    if (e.defaultPrevented) return;
    e.preventDefault();
    [...(e.dataTransfer?.files ?? [])].filter(f => f.type.startsWith('image/')).forEach(f => void addPicture(f, host));
  });
  ta.addEventListener('input', () => { draft.set(ta.value); paint(); });

  // The screenshots picked go in as pictures after the words, the same way a pasted one does. One that cannot be
  // added stops the filing, with its name, so it is never left out unseen; a second try does not copy the others again.
  const added = new Map<string, string>();
  const pickedLinks = async (): Promise<string[]> => {
    const all = shots.picked();
    for (const s of all) {
      if (added.has(s.path)) continue;
      const f = await shotFile(s);
      if (!f) throw new Error(`${s.name} could not be read`);
      let why = '';
      await addPicture(f, { ...host, insert: t => { added.set(s.path, t); }, failed: t => { why = t; } });
      if (!added.has(s.path)) throw new Error(why || `${s.name} could not be added`);
    }
    return all.map(s => added.get(s.path)!);
  };
  const send = async () => {
    const typed = ta.value;
    if (busy) return;
    busy = true; go.disabled = true; say.textContent = '';
    try {
      await shots.ready;
      if (!typed.trim() && !shots.picked().length) return;
      await editorSettled();
      await file([typed.trimEnd(), ...await pickedLinks()].filter(Boolean).join(' '));
      shots.clear(); added.clear();
      // Words added while it was being filed are not filed yet, so they stay.
      const rest = ta.value === typed ? '' : ta.value.startsWith(typed) ? ta.value.slice(typed.length).trim() : ta.value;
      if (rest) ta.value = rest;
      draft.set(rest);
      if (!rest) o.close();
      const path = `${folder()}/${fileName()}`;
      a.toast(`Filed under ${dayName(new Date())}`, 5000, a.rawPath === path ? undefined : { label: 'Open', run: () => a.strip.go(path) });
    } catch (err) { say.textContent = errorText(err, 'Filing it'); }
    finally { busy = false; paint(); }
  };
  ta.addEventListener('keydown', e => {
    if (e.isComposing) return;
    const sel = { start: ta.selectionStart, end: ta.selectionEnd };
    const write = (r: { text: string; start: number; end: number }) => { e.preventDefault(); ta.value = r.text; ta.setSelectionRange(r.start, r.end); ta.dispatchEvent(new Event('input')); };
    const name = formatKey(e);
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); void send(); }
    else if (e.key === 'Escape' && o.escCloses) { e.preventDefault(); e.stopPropagation(); o.close(); }
    else if (name) { const r = formatEdit(name, ta.value, sel); if (r) write(r); }
    else if (e.key === 'Enter' && !e.shiftKey && !e.altKey) { const r = continueList(ta.value, sel); if (r) write(r); }
  });
  el.addEventListener('click', e => {
    const act = (e.target as Element).closest<HTMLElement>('[data-a]')?.dataset.a;
    if (act === 'file') void send();
    else if (act === 'pic') pick.click();
    else if (act === 'here') put(`${location.href.split('#')[0]} `);
  });
  paint();
  return { el, focus: () => { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); paint(); } };
}

let layer: Layer | null = null;

export function openFeedback(anchor?: HTMLElement | null): void {
  if (!app) return;
  if (layer?.open) { layer.close('api'); return; }
  const a = app;
  if (!folder()) { a.toast('Feedback goes in your notes folder. Choose one first.'); a.openSettings('notes'); return; }
  // On the feedback page the form is already there, under the bar.
  const inline = document.querySelector<HTMLTextAreaElement>('.fe-fb-form textarea');
  if (inline) { inline.focus(); return; }
  const at = anchor?.checkVisibility() ? anchor : document.getElementById('fe-bug-btn')!;
  const path = `${folder()}/${fileName()}`;
  const box = document.createElement('div');
  box.className = 'fe-bug';
  box.innerHTML = `
    <div class="fe-bug-h"><span class="fe-bug-ico">${UI_ICON.bug}</span><span class="fe-bug-tt"><b>Feedback</b><span>${esc(dayName(new Date()))}</span></span>`
    + `<button type="button" class="btn" data-icon data-size="sm" data-a="edit" title="Edit in page" aria-label="Edit in page">${UI_ICON.edit}</button>`
    + `<button type="button" class="btn" data-icon data-size="sm" data-a="open" title="Open feedback" aria-label="Open feedback">${UI_ICON.external}</button></div>`;
  const form = feedbackForm({ close: () => layer?.close('pick'), zone: box });
  if (!form) return;
  box.append(form.el);
  box.querySelector('.fe-bug-h')!.addEventListener('click', e => {
    const act = (e.target as Element).closest<HTMLElement>('[data-a]')?.dataset.a;
    if (!act) return;
    layer?.close('pick');
    if (act === 'open') { a.strip.go(path); return; }
    // The words and pictures are already kept, and so are the picks; the page opens its form over them.
    if (a.rawPath === path && openInline) { openInline(); return; }
    carried.set('1');
    a.strip.go(path);
  });
  layer = openLayer(box, { kind: 'popover', anchor: at, align: 'end', offset: 8, role: 'dialog', label: 'File feedback', group: 'feedback', focus: form.el.querySelector('textarea')! });
  form.focus();
}

export function initFeedback(a: App): void {
  app = a;
  const btn = document.getElementById('fe-bug-btn');
  btn?.addEventListener('click', () => openFeedback(btn));
}
