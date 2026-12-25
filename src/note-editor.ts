// Writing a note: the text beside its render, saved as you pause, kept in step
// with the disk, and never dropped. It is drawn in the preview panel, which
// lends it a few functions (NotePanel).
import { barLead, barEnd, showState, wireSplit } from './editor-bar';
import { copyToClipboard, esc, fileHref, whenText } from './utils';
import { UI_ICON } from './control-icons';
import { renderMarkdown } from './markdown';
import { hasClash, isoNow } from './notefmt';
import { formatButtons, fileButtons, wireBar, formatEdit, formatKey, tableAt, mountVersions, wirePictures } from './note-tools';
import { notes, NotesError, noteTitle, stampUpdated, slugForTitle, settleClash, clashSides, splitNote, readProps, setField, setFirstLine, applyChange, changedKeys, frontmatterDrift, type Keep, type NoteDoc, createFree } from './notes';
import { mountMetaBar } from './note-meta-ui';
import { attachBuffer, moveLines, duplicateLines, indentLines, continueList, absorbTypedMarker, autoMarkerAfter, type AutoMarker, type TextEdit, diffText, mapCaret } from './editor';
import { watch } from './watch';
import { lineDiffHtml } from './line-diff';
import { errorText } from './errors';
import { morphInto } from './morph-view';

interface EditState {
  root: string; rel: string; mtime: number; text: string;
  // text is always head + the editor's text: the properties block is never in the textarea
  head: string; base: string; touched: Set<string>; ta?: HTMLTextAreaElement; redrawMeta?: () => void;
  dirty: boolean; saving: boolean; inFlight?: Promise<void>; version: number; timer: ReturnType<typeof setTimeout> | null;
  onSaved?: (rel: string) => void; actions?: NoteActions;
  stopWatch?: () => void;
  // A note made in this editor keeps following its title until the editor closes,
  // so a pause halfway through typing the title does not name the file for good.
  autoName?: boolean;
}
let edit: EditState | null = null;

/** What the editor needs of the panel it is drawn in. */
export interface NotePanel {
  toast(message: string): void;
  /** Put away the file that was shown. */
  clear(): void;
  /** Open on this note, with its address and its whole text for Open and Copy. */
  show(href: string, text: string): void;
  /** The whole text as it is now, for Copy. */
  text(text: string): void;
  close(): void;
}
let panel: NotePanel;
export function initNoteEditor(p: NotePanel): void { panel = p; }

/** The path of the note in the editor, or null. */
export const editingPath = (): string | null => edit ? edit.root.replace(/\/$/, '') + '/' + edit.rel : null;

/** Let go of the note, saving what is typed. False, with the banner lit, while it is in conflict and `force` is not given: closing would throw away the words on screen. */
export function leaveEditor(force = false): boolean {
  if (!edit) return true;
  const clash = document.getElementById('fe-ed-conflict');
  if (clash && !force) {
    clash.classList.add('flash');
    setTimeout(() => clash.classList.remove('flash'), 700);
    panel.toast('Choose one first.');
    return false;
  }
  // Leaving the editor flushes a pending autosave; the write completes
  // after the panel is gone and the sidebar refreshes from its callback.
  if (edit.timer) clearTimeout(edit.timer);
  if (edit.dirty) void saveNote();
  leaveNote(edit);
  edit = null;
  clash?.remove();
  return true;
}

/// Done with a note: stop watching the disk, and a new note nothing was ever written in leaves no file behind.
function leaveNote(st: EditState): void {
  st.stopWatch?.();
  st.autoName = false;
  if (st.base === '' && !st.dirty && !st.head && /^untitled-/.test(st.rel.split('/').pop()!) && !st.ta?.value.trim()) {
    void notes.delete(st.root, st.rel).then(r => notes.purge(st.root, r.trashed)).then(() => st.onSaved?.(st.rel)).catch(() => {});
  }
}

// Leaving the page with words not yet saved: save them and let the browser ask.
window.addEventListener('beforeunload', e => {
  if (!edit?.dirty) return;
  void saveNote();
  e.preventDefault();
});

/// The note the editor holds right now, or null; it follows the first-save rename.
export function editingRel(): string | null { return edit ? edit.rel : null; }
/// Save the open note and wait until it is on disk, whatever was already under way. `ok` is false when its words are
/// still only in the editor, and `rel` is the name it ended up with. `close` shuts that note's editor, and leaves
/// another one opened meanwhile alone. Null when no note is open.
export async function settleNote(): Promise<{ ok: boolean; rel: string; close(): void } | null> {
  const st = edit;
  if (!st) return null;
  for (let i = 0; i < 10; i++) {
    if (st.saving) { await st.inFlight; continue; }
    if (!st.dirty) break;
    await saveNote(st);
    if (!st.saving && st.dirty) break;   // refused: the banner or the header says why
  }
  return { ok: !st.dirty && !st.saving, rel: st.rel, close: () => { if (edit === st) discardEditor(); } };
}

function editHeader(status: string): void {
  if (!edit) return;
  // The title has its own field just below, so the header names the file only.
  const nameEl = document.getElementById('fe-ql-name') as HTMLAnchorElement;
  nameEl.hidden = true;
  document.getElementById('fe-ql-meta')!.textContent = `${edit.dirty ? '● ' : ''}${edit.rel} · ${status}`;
  const kind = status.startsWith('saved') ? 'saved' : status === 'unsaved' ? 'dirty' : 'failed';
  showState(document.getElementById('fe-ed-state'), kind, status);
}

const stripFrontMatter = (t: string) => splitNote(t).body;

/// What the editor's prev, next, rename and delete buttons do; the sidebar owns the list they act on.
/// `rename`'s `now` is for a key press, which has no pointer click left to wait out.
export interface NoteActions { step(rel: string, dir: 1 | -1): void; rename(rel: string, now?: boolean): void; del(rel: string): void }

/// Rename or delete the open note from a key; false when no note with those actions is open.
export function noteAction(name: 'rename' | 'delete'): boolean {
  if (!edit?.actions) return false;
  if (name === 'rename') edit.actions.rename(edit.rel); else edit.actions.del(edit.rel);
  return true;
}

/// Close the editor without saving: the note is about to be moved away, and an autosave would bring it back.
export function discardEditor(): void {
  if (edit) { if (edit.timer) clearTimeout(edit.timer); edit.dirty = false; }
  document.getElementById('fe-ed-conflict')?.remove();
  panel.close();
}

export function openNote(root: string, doc: NoteDoc, onSaved?: (rel: string) => void, actions?: NoteActions): void {
  if (edit && edit.dirty) void saveNote();
  if (edit) leaveNote(edit);
  document.getElementById('fe-ed-conflict')?.remove();
  document.getElementById('fe-ed-diff')?.remove();
  panel.clear();
  const { head, body: noteBody } = splitNote(doc.text);
  edit = { root, rel: doc.rel, mtime: doc.mtime, text: doc.text, head, base: doc.text, touched: new Set(), dirty: false, saving: false, version: 0, timer: null, onSaved, actions };
  const noteHref = fileHref(root.replace(/\/$/, '') + '/' + doc.rel);
  panel.show(noteHref, doc.text);

  const body = document.getElementById('fe-ql-body')!;
  body.classList.add('fe-editing');
  body.innerHTML = `
    <div id="fe-ed-meta"></div>
    <div id="fe-ed-bar" class="bar">
      ${barLead('fe-ed', null)}
      <span class="fe-ed-tools"><span class="bar-sep" aria-hidden="true"></span>
      ${formatButtons({ linkKey: true })}
      <span class="bar-sep" aria-hidden="true"></span>
      ${fileButtons({ steps: !!actions, manage: !!actions })}</span>
      ${barEnd('fe-ed')}
    </div>
    <div id="fe-ed-hist" hidden></div>
    <div class="fe-ed"><textarea id="fe-ed-src" spellcheck="true"></textarea><div id="fe-ed-rz"></div><div id="fe-ed-view" class="fe-md"></div></div>`;
  const ta = document.getElementById('fe-ed-src') as HTMLTextAreaElement;
  const view = document.getElementById('fe-ed-view')!;
  // This note's own state. What is wired below answers to it, not to whichever note is open by the time it runs.
  const st = edit;
  const here = () => edit === st;
  ta.value = noteBody;
  st.ta = ta;
  wireSplit(body.querySelector<HTMLElement>('.fe-ed')!, ta, document.getElementById('fe-ed-rz')!);
  const buf = attachBuffer(ta, `note:${root}/${doc.rel}`);
  st.autoName = doc.text === '' && /^untitled-/.test(doc.rel.split('/').pop()!);
  const apply = (r: TextEdit) => {
    buf.snap();
    ta.value = r.text;
    ta.setSelectionRange(r.start, r.end);
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    ta.focus();
  };
  const sel = () => ({ start: ta.selectionStart, end: ta.selectionEnd });
  const act = (name: string) => {
    const change = formatEdit(name, ta.value, sel());
    if (change) { apply(change); return; }
    if (name === 'table')  buf.insert(tableAt(ta.value, ta.selectionStart));
    if (name === 'image')  body.querySelector<HTMLInputElement>('.fe-ed-file')!.click();
    if (name === 'versions') toggleVersions();
    if (name === 'prev')   actions?.step(st.rel, -1);
    if (name === 'next')   actions?.step(st.rel, 1);
    if (name === 'rename') actions?.rename(st.rel);
    if (name === 'delete') actions?.del(st.rel);
    if (name === 'done') panel.close();
  };
  const toggleVersions = mountVersions(document.getElementById('fe-ed-hist')!, {
    root: () => root,
    // The note may have been renamed since it opened (a first save names it), so ask under its current name.
    rel: () => st.rel,
    show: (head, text) => { view.innerHTML = head + renderMarkdown(stripFrontMatter(text), noteHref); },
    use: text => { buf.snap(); ta.value = splitNote(text).body; ta.dispatchEvent(new Event('input', { bubbles: true })); ta.focus(); },
    back: () => renderView(),
    emptyHint: notRepo => notRepo
      ? 'The notes folder is not a git repository; Switchboard makes it one on its first save.'
      : 'This note has not been committed to the notes folder\'s git history.',
  });
  wireBar(document.getElementById('fe-ed-bar')!, act);
  wirePictures(ta, body.querySelector<HTMLInputElement>('.fe-ed-file'), {
    root: () => root,
    rel: () => st.rel,
    notesRoot: () => root,
    insert: t => { if (here()) buf.insert(t); else void linkAtEnd(st, t); },
    failed: t => { if (here()) editHeader(t); else panel.toast(t); },
    warn: t => panel.toast(t),
  });
  const drawInto = morphInto(view);
  const renderView = () => { drawInto(renderMarkdown(ta.value, noteHref)); };
  renderView();
  // a note edited in two places: keep one side or both (owner ruling N1)
  const showClash = () => {
    document.getElementById('fe-ed-clash')?.remove();
    const sides = clashSides(ta.value);
    if (!sides) return;
    document.getElementById('fe-ql-body')!.insertAdjacentHTML('afterbegin',
      `<div id="fe-ed-clash" class="notice fe-ql-note">Two versions, keep: `
      + `<button class="btn" data-keep="first">${UI_ICON.files}<span>${esc(sides[0])}</span></button> `
      + `<button class="btn" data-keep="second">${UI_ICON.files}<span>${esc(sides[1])}</span></button> `
      + `<button class="btn" data-keep="both">${UI_ICON.notes}<span>both</span></button></div>`);
    document.querySelectorAll<HTMLButtonElement>('#fe-ed-clash [data-keep]').forEach(b => b.addEventListener('click', () => {
      ta.value = settleClash(ta.value, b.dataset.keep as Keep);
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      void saveNote();
    }));
  };
  showClash();
  let viewTimer: ReturnType<typeof setTimeout> | null = null;
  // The marker Enter just put on a new list line; a person typing the same marker over it is folded into it.
  let autoMarker: AutoMarker | null = null;
  ta.addEventListener('input', () => {
    if (!here()) return;
    if (autoMarker) {
      const fix = absorbTypedMarker(ta.value, sel(), autoMarker);
      if (fix) { autoMarker = null; apply(fix); return; }
      const typed = ta.value.slice(autoMarker.lineStart + autoMarker.prefix.length, ta.selectionStart);
      if (!ta.value.startsWith(autoMarker.prefix, autoMarker.lineStart) || ta.selectionStart < autoMarker.lineStart + autoMarker.prefix.length || !/^[-*+\d.)[\] xX]*$/.test(typed)) autoMarker = null;
    }
    if (!!document.getElementById('fe-ed-clash') !== !!clashSides(ta.value)) showClash();
    st.text = st.head + ta.value; st.dirty = true; st.version++; panel.text(st.text);
    editHeader('unsaved');
    if (viewTimer) clearTimeout(viewTimer);
    viewTimer = setTimeout(renderView, 120);
    if (st.timer) clearTimeout(st.timer);
    st.timer = setTimeout(() => void saveNote(st), 1500);
  });
  ta.addEventListener('keydown', e => {
    if (e.isComposing) { e.stopPropagation(); return; }   // these keys belong to the input method
    const mod = e.metaKey || e.ctrlKey;
    const k = e.key.toLowerCase();
    const stop = () => { e.preventDefault(); e.stopPropagation(); };
    if (mod && k === 's') { stop(); void saveNote(); }
    else if (mod && !e.shiftKey && e.key === 'Enter') { stop(); panel.close(); }
    else if (e.key === 'Escape') { stop(); panel.close(); }
    else if (mod && !e.shiftKey && k === 'k') { stop(); act('link'); }
    else if (formatKey(e)) { stop(); act(formatKey(e)!); }
    else if (mod && e.altKey && !e.shiftKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown') && actions) {
      stop(); actions.step(st.rel, e.key === 'ArrowDown' ? 1 : -1);
    }
    else if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      stop();
      apply(e.shiftKey ? duplicateLines(ta.value, sel()) : moveLines(ta.value, sel(), e.key === 'ArrowDown' ? 1 : -1));
    }
    else if (e.key === 'Tab') { stop(); apply(indentLines(ta.value, sel(), e.shiftKey)); }
    else if (e.key === 'Enter' && !mod && !e.shiftKey) {
      const r = continueList(ta.value, sel());
      if (r) { stop(); apply(r); autoMarker = autoMarkerAfter(r); }
    }
  });
  // The chip row above the text: title, pin, colour, tags. Each change edits only its own line of the properties block.
  const change = (fn: (head: string) => string, keys: string[]): boolean => {
    if (hasClash(st.text)) { editHeader('settle the two versions before changing properties'); return false; }
    st.head = fn(st.head);
    keys.forEach(k => st.touched.add(k));
    st.text = st.head + ta.value; st.dirty = true; st.version++; panel.text(st.text);
    editHeader('unsaved');
    if (st.timer) clearTimeout(st.timer);
    st.timer = setTimeout(() => void saveNote(st), 1500);
    return true;
  };
  st.redrawMeta = mountMetaBar(document.getElementById('fe-ed-meta')!, {
    props: () => readProps(st.rel, st.text),
    untitled: () => !st.head && !ta.value.trim(),
    // A note with a properties block keeps its title there; one without keeps it
    // as its first line, so the chip writes the heading line in the text.
    setTitle: v => {
      if (st.head) { change(h => setField(h, 'title', JSON.stringify(v)), ['title']); st.redrawMeta?.(); return; }
      const next = setFirstLine(ta.value, v) ?? `# ${v}\n\n`;
      apply({ text: next, start: next.length, end: next.length });
      st.redrawMeta?.();
    },
    apply: c => { change(h => applyChange(h, c), changedKeys(c)); return readProps(st.rel, st.text); },
    text: () => st.text,
    restore: (text, keys) => {
      const { head, body } = splitNote(text);
      if (change(() => head, keys) && body !== ta.value) apply({ text: body, start: 0, end: 0 });
    },
  });
  editHeader('saved');
  // Open at the top, where the render starts; focusing alone leaves the caret
  // and the scroll at the end of a long note.
  ta.setSelectionRange(0, 0);
  ta.focus();
  ta.scrollTop = 0;
  // Another device or program writing the note: a clean editor follows it,
  // keeping the caret on its words; one holding typed text asks at once.
  st.stopWatch = watch(async live => {
    const current = () => live() && edit === st && !st.saving;
    if (!current()) return;
    try {
      if ((await notes.fileStat(st.root, st.rel)).mtime === st.mtime || !current()) return;
      const now = await notes.read(st.root, st.rel);
      if (!current() || now.mtime === st.mtime) return;
      if (now.text === st.base) { st.mtime = now.mtime; return; }
      if (st.dirty) { showNoteClash(st, 'Changed on disk.'); return; }
      const parts = splitNote(now.text), was = sel(), change = diffText(ta.value, parts.body), top = ta.scrollTop;
      buf.snap();
      ta.value = parts.body;
      ta.setSelectionRange(mapCaret(was.start, change), mapCaret(was.end, change));
      ta.scrollTop = top;
      buf.snap();
      st.head = parts.head; st.text = now.text; st.base = now.text; st.mtime = now.mtime; panel.text(now.text);
      renderView();
      st.redrawMeta?.();
      editHeader('saved');
    } catch (err) {
      if ((err as NotesError).code === 'notes_missing' && current()) showNoteClash(st, 'Moved or deleted. Your text is only here.', true);
    }
  }, { pause: () => st.saving });
}

/// The banner for a note that cannot simply be saved: what happened and every way out.
function showNoteClash(st: EditState, why: string, gone = false): void {
  if (edit !== st) return;
  editHeader(gone ? 'not on disk' : 'changed on disk, not saved');
  document.getElementById('fe-ed-conflict')?.remove();
  document.getElementById('fe-ql-body')!.insertAdjacentHTML('afterbegin',
    `<div id="fe-ed-conflict" class="notice fe-ql-note" data-tone="danger">${esc(why)} `
    + (gone
      ? `<button id="fe-ed-resave" class="btn" data-size="sm" data-variant="outline" title="Write your text back as this note">${UI_ICON.check}<span>Save again</span></button> <button id="fe-ed-drop" class="btn" data-size="sm" data-variant="outline" title="Close and lose the text on screen">${UI_ICON.trash}<span>Discard</span></button>`
      : `<button id="fe-ed-compare" class="btn" data-size="sm" data-variant="outline" title="Show what differs from your text">${UI_ICON.versions}<span>Compare</span></button> <button id="fe-ed-reload" class="btn" data-size="sm" data-variant="outline" title="Replace your text with the disk copy">${UI_ICON.rotate}<span>Reload</span></button> <button id="fe-ed-force" class="btn" data-size="sm" data-variant="outline" title="Save yours; the disk copy is backed up">${UI_ICON.check}<span>Keep mine</span></button>`)
    + '</div>');
  const on = (id: string, run: () => void) => document.getElementById(id)?.addEventListener('click', run);
  const clear = () => { document.getElementById('fe-ed-conflict')?.remove(); document.getElementById('fe-ed-diff')?.remove(); };
  // Only where there is still no file: one made there meanwhile is somebody's, and the two are compared instead.
  on('fe-ed-resave', () => void settleWith(st, text => notes.create(st.root, st.rel, text)).catch(err => {
    if ((err as NotesError).code === 'notes_exists') showNoteClash(st, 'Another note has this name now.');
    else showNoteClash(st, errorText(err, 'Saving'), true);
  }));
  on('fe-ed-drop', () => { clear(); discardEditor(); });
  const said = (what: string) => (err: unknown) => { if (edit === st) editHeader(errorText(err, what)); };
  on('fe-ed-reload', () => void notes.read(st.root, st.rel).then(d => {
    if (edit !== st) return;
    // The reader chose the copy on disk, so the words here are dropped, not saved on the way out.
    if (st.timer) clearTimeout(st.timer);
    st.dirty = false;
    openNote(st.root, d, st.onSaved, st.actions);
  }).catch(said('Reading the file on disk')));
  on('fe-ed-force', () => void settleWith(st, async text => notes.fileWrite(st.root, st.rel, text, (await notes.read(st.root, st.rel)).mtime)).catch(said('Saving')));
  on('fe-ed-compare', () => {
    const open = document.getElementById('fe-ed-diff');
    if (open) { open.remove(); return; }
    void notes.read(st.root, st.rel).then(d => {
      if (edit === st) document.getElementById('fe-ed-conflict')?.insertAdjacentHTML('afterend', `<div id="fe-ed-diff">${lineDiffHtml(d.text, st.text)}</div>`);
    }).catch(said('Reading the file on disk'));
  });
}

/// A note that could not be saved after its editor closed: its words go to a new note beside it, never nowhere.
function rescueNote(st: EditState, text: string): void {
  const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
  createFree(st.root, st.rel.replace(/\.md$/, '') + `-rescued-${stamp}`, text).then(rel => { panel.toast(`Could not save it, so your text is in ${rel}`); st.onSaved?.(rel); })
    .catch(async () => panel.toast(await copyToClipboard(text) ? 'Could not save the note. Your text is on the clipboard.' : 'Could not save the note'));
}
/// A picture that was stored after its note was closed: its link goes at the end of that note.
async function linkAtEnd(st: EditState, link: string): Promise<void> {
  try {
    if (st.saving) await st.inFlight;
    const now = await notes.read(st.root, st.rel);
    await notes.write(st.root, st.rel, stampUpdated(now.text.replace(/\n*$/, '\n\n') + link + '\n'), now.mtime);
    panel.toast(`The picture is at the end of ${st.rel}`);
  } catch (err) { panel.toast(errorText(err, 'Adding the image')); }
}
/** What is true once `text` is this note on disk; words typed while it was written stay unsaved. */
function landed(st: EditState, text: string, version: number, mtime: number): void {
  st.mtime = mtime; st.base = text; st.dirty = st.version !== version;
}
/** Put the note on disk some other way than the usual guarded write, after the reader settled what stood in its way. */
function settleWith(st: EditState, write: (text: string) => Promise<{ mtime: number }>): Promise<void> {
  if (st.saving) return (st.inFlight ?? Promise.resolve()).then(() => settleWith(st, write));
  return st.inFlight = (async () => {
    if (st.timer) { clearTimeout(st.timer); st.timer = null; }
    st.saving = true;
    const version = st.version, text = stampUpdated(st.text);
    let wrote = false;
    try {
      landed(st, text, version, (await write(text)).mtime);
      wrote = true;
      if (edit === st) { document.getElementById('fe-ed-conflict')?.remove(); document.getElementById('fe-ed-diff')?.remove(); editHeader(st.dirty ? 'unsaved' : 'saved'); }
      st.onSaved?.(st.rel);
    } finally {
      st.saving = false;
      if (wrote && st.dirty) void saveNote(st);
    }
  })();
}
function saveNote(st = edit): Promise<void> {
  if (!st) return Promise.resolve();
  if (st.saving) return st.inFlight ?? Promise.resolve();
  return st.inFlight = writeNote(st);
}
async function writeNote(st: EditState): Promise<void> {
  if (st.timer) { clearTimeout(st.timer); st.timer = null; }
  st.saving = true;
  const version = st.version;
  // A note made here and saved for the first time gets the moment it was made, as every note in the folder carries one.
  if (st.base === '' && !st.head && /^untitled-/.test(st.rel.split('/').pop()!) && st.ta?.value.trim()) {
    st.head = setField(st.head, 'created', isoNow());
    st.touched.add('created');
    st.text = st.head + st.ta.value;
  }
  let text = stampUpdated(st.text);
  // Guard: the saved properties block must equal what was read, apart from fields set through the chips.
  // A pasted --- block at the top of a note without properties would otherwise be read as properties.
  // Settling a clash legitimately turns a header-less file into one with a header, so the guard waits until it is settled.
  if (!hasClash(st.base) && frontmatterDrift(st.base, text, st.touched).length) {
    if (st.ta && !st.head) {
      st.ta.value = '\n' + st.ta.value;
      st.text = st.head + st.ta.value;
      text = stampUpdated(st.text);
    }
    if (frontmatterDrift(st.base, text, st.touched).length) {
      st.saving = false;
      if (edit === st) editHeader('not saved: this would change the note properties');
      return;
    }
  }
  let wrote = false;
  try {
    const r = await notes.write(st.root, st.rel, text, st.mtime);
    wrote = true;
    landed(st, text, version, r.mtime);
    // A note created as "untitled-…" takes its title as file name on first save.
    const want = slugForTitle(noteTitle(st.rel, st.text));
    if ((/^untitled-/.test(st.rel.split('/').pop()!) || st.autoName) && !/^untitled/.test(want)) {
      const to = st.rel.replace(/[^/]+$/, want);
      if (to !== st.rel) try { await notes.rename(st.root, st.rel, to); st.rel = to; st.autoName = true; } catch { /* keep the old name */ }
    }
    if (edit === st) { editHeader(st.dirty ? 'unsaved' : 'saved ' + whenText(Date.now()).replace('Today ', '')); st.redrawMeta?.(); }
    st.onSaved?.(st.rel);
  } catch (err) {
    const e = err as NotesError;
    if (edit === st) {
      if (e.code === 'notes_conflict') { if (!document.getElementById('fe-ed-conflict')) showNoteClash(st, 'Changed on disk.'); }
      else if (e.code === 'notes_missing') showNoteClash(st, 'Moved or deleted. Your text is only here.', true);
      else {
        editHeader(errorText(e, 'Saving'));
        // A passing failure (a locked file, a busy disk) tries again by itself.
        if (st.timer) clearTimeout(st.timer);
        st.timer = setTimeout(() => void saveNote(st), 4000);
      }
    } else rescueNote(st, text);
  } finally {
    st.saving = false;
    if (wrote && st.dirty) void saveNote(st);
  }
}
