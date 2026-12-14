// Filing feedback from anywhere: the bug button in the top bar (or ⇧F) opens a
// small box, and what is typed goes into the feedback doc in the notes folder
// under today's heading. It takes Markdown and pasted or dropped pictures. The
// words are kept until they are filed, so closing the box loses nothing.
import type { App } from './app';
import { openLayer, type Layer } from './layer';
import { UI_ICON } from './control-icons';
import { gripHtml } from './grow-box';
import { notes, NotesError, stampUpdated } from './notes';
import { errorText } from './errors';
import { textPref, getSettings } from './storage';
import { addPicture, formatEdit, formatKey, wirePictures, type PictureHost } from './note-tools';
import { insertAtCursor, continueList } from './editor';
import { addFeedback, NEW_FEEDBACK_DOC, dayName } from './feedback-model';
import { esc, fileHref } from './utils';

const draft = textPref('bfb-feedback-draft-v1');
const TRIES = 4;

let app: App | null = null;
const folder = (): string => (getSettings().notesRoot ?? '').replace(/\/+$/, '');
const fileName = (): string => (getSettings().feedbackFile ?? '').trim().replace(/^\/+/, '') || 'feedback.md';

/** Whether a page is the feedback doc named in Settings. */
export const isFeedbackFile = (path: string): boolean => !!folder() && path === `${folder()}/${fileName()}`;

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

let layer: Layer | null = null;

export function openFeedback(anchor?: HTMLElement | null): void {
  if (!app) return;
  if (layer?.open) { layer.close('api'); return; }
  const a = app;
  if (!folder()) { a.toast('Feedback goes in your notes folder. Choose one first.'); a.openSettings('notes'); return; }
  const at = anchor?.checkVisibility() ? anchor : document.getElementById('fe-bug-btn')!;
  const box = document.createElement('div');
  box.className = 'fe-bug';
  box.innerHTML = `
    <div class="fe-bug-h"><b>Feedback</b><span>${esc(dayName(new Date()))}</span><a class="btn" data-size="sm" href="${esc(fileHref(`${folder()}/${fileName()}`))}" title="Open the feedback doc">${UI_ICON.external}Open</a></div>
    <textarea class="tb" aria-label="Feedback" placeholder="What is wrong, or what would help" spellcheck="true"></textarea>${gripHtml}
    <div class="fe-bug-pics" hidden></div>
    <div class="fe-bug-f">
      <button type="button" class="btn" data-icon data-size="sm" data-a="pic" title="Add a picture, or paste or drop one" aria-label="Add a picture">${UI_ICON.image}</button>
      <button type="button" class="btn" data-size="sm" data-a="here" title="Add a link to ${esc(a.fileMode ? a.fileName : 'this folder')}">${UI_ICON.link}This page</button>
      <span class="fe-bug-say" role="status"></span>
      <button type="button" class="btn" data-size="sm" data-variant="solid" data-a="file" title="File it (⌘↵)">${UI_ICON.check}File</button>
      <input type="file" accept="image/*" multiple hidden>
    </div>`;
  const ta = box.querySelector('textarea')!, pics = box.querySelector<HTMLElement>('.fe-bug-pics')!, say = box.querySelector<HTMLElement>('.fe-bug-say')!;
  const go = box.querySelector<HTMLButtonElement>('[data-a="file"]')!, pick = box.querySelector<HTMLInputElement>('input[type="file"]')!;
  ta.value = draft.get();

  const paint = () => {
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight + 2, innerHeight * 0.5) + 'px';
    go.disabled = !ta.value.trim();
    const refs = [...ta.value.matchAll(/!\[[^\]]*\]\((attachments\/[^)\s]+)\)/g)].map(m => m[1]);
    if (pics.dataset.refs !== refs.join('|')) {
      pics.dataset.refs = refs.join('|');
      pics.hidden = !refs.length;
      const dir = fileName().includes('/') ? fileName().replace(/[^/]*$/, '') : '';
      pics.innerHTML = refs.map(r => `<img src="${esc(fileHref(`${folder()}/${dir}${r}`))}" alt="">`).join('');
    }
  };
  const host: PictureHost = {
    root: folder, rel: fileName, notesRoot: folder,
    insert: t => insertAtCursor(ta, t), failed: t => { say.textContent = t; }, warn: t => { say.textContent = t; },
  };
  wirePictures(ta, pick, host);
  // A picture let go anywhere on the box is meant for it; Chrome would otherwise open the picture.
  box.addEventListener('dragover', e => e.preventDefault());
  box.addEventListener('drop', e => {
    if (e.defaultPrevented) return;
    e.preventDefault();
    [...(e.dataTransfer?.files ?? [])].filter(f => f.type.startsWith('image/')).forEach(f => void addPicture(f, host));
  });
  ta.addEventListener('input', () => { draft.set(ta.value); paint(); });

  let busy = false, mine: Layer | null = null;
  const send = async () => {
    const typed = ta.value;
    if (busy || !typed.trim()) return;
    busy = true; go.disabled = true; say.textContent = '';
    try {
      await editorSettled();
      await file(typed);
      // Words added while it was being filed are not filed yet, so they stay.
      const rest = ta.value === typed ? '' : ta.value.startsWith(typed) ? ta.value.slice(typed.length).trim() : ta.value;
      if (rest) ta.value = rest;
      draft.set(rest);
      if (!rest) mine?.close('pick');
      const path = `${folder()}/${fileName()}`;
      a.toast(`Filed under ${dayName(new Date())}`, 5000, a.rawPath === path ? undefined : { label: 'Open', run: () => a.strip.go(path) });
    } catch (err) { say.textContent = errorText(err, 'Filing it'); }
    finally { busy = false; paint(); }
  };
  ta.addEventListener('keydown', e => {
    if (e.isComposing) return;
    const sel = { start: ta.selectionStart, end: ta.selectionEnd };
    const put = (r: { text: string; start: number; end: number }) => { e.preventDefault(); ta.value = r.text; ta.setSelectionRange(r.start, r.end); ta.dispatchEvent(new Event('input')); };
    const name = formatKey(e);
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); void send(); }
    else if (name) { const r = formatEdit(name, ta.value, sel); if (r) put(r); }
    else if (e.key === 'Enter' && !e.shiftKey && !e.altKey) { const r = continueList(ta.value, sel); if (r) put(r); }
  });
  box.addEventListener('click', e => {
    const act = (e.target as Element).closest<HTMLElement>('[data-a]')?.dataset.a;
    if (act === 'file') void send();
    else if (act === 'pic') pick.click();
    else if (act === 'here') { const gap = ta.value && !/\s$/.test(ta.value.slice(0, ta.selectionStart)) ? ' ' : ''; insertAtCursor(ta, `${gap}${location.href.split('#')[0]} `); }
  });
  mine = layer = openLayer(box, { kind: 'popover', anchor: at, align: 'end', offset: 8, role: 'dialog', label: 'File feedback', group: 'feedback', focus: ta });
  paint();
  ta.setSelectionRange(ta.value.length, ta.value.length);
}

export function initFeedback(a: App): void {
  app = a;
  const btn = document.getElementById('fe-bug-btn');
  btn?.addEventListener('click', () => openFeedback(btn));
}
