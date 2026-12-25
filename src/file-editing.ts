// Editing a file on its own page: the reading view hides while the editor is
// open, one bar serves both, and a save shows in the reading view on the way
// back. Views over the page (the feedback doc's ticks) change the file here too.
import { askToAllow } from './allow-folder';
import { UI_ICON } from './control-icons';
import { errorText } from './errors';
import { editableFoldersOf, editableRoot, openFileEditor } from './file-editor';
import { fetchFileText } from './file-fetch';
import type { FileState } from './file-page';
import { readingOffset } from './file-reading';
import type { FindInPage } from './find-in-page';
import { openLayer } from './layer';
import { go } from './nav';
import { notes, stampIfKept } from './notes';
import { askSidebar } from './side-shown';
import { getSettings, homeDir, textPref } from './storage';
import { makeToast } from './toast';
import { esc, fileHref } from './utils';

/// The file to open for editing when its page loads: one just renamed while being edited.
const editAgain = textPref('bfb-edit-again-v1', '', 'tab');

export interface EditingHost {
  ext: string; path: string; href: string; page: HTMLElement; state: FileState; find: FindInPage;
  paint(): void; render(): void; paintMeta(text?: string): void;
  showComments(): void;
  /** Whether this text is too large to wrap while it is edited. */
  noWrap(fixed: boolean): void;
  rename?(anchor: HTMLElement, done: (to: string) => void): void;
  del?(root: string, rel: string): Promise<boolean>;
}

export function fileEditing(o: EditingHost) {
  const { ext, path, href, page, state, find, paint, render, paintMeta } = o;
  const fe = document.getElementById('fe')!;
  // Edit in place: the reading view hides while the editor is open, and a
  // save re-renders it with the new text.
  const editBox = document.getElementById('fe-fe')!;
  const editBtn = document.getElementById('fe-fp-edit')!;
  const toast = makeToast(document.getElementById('fe-toast')!);
  // A message in the status line says what just happened, then leaves.
  let statusTimer = 0;
  const status = (t: string) => {
    const el = document.getElementById('fe-status-text')!;
    el.textContent = t;
    clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => { if (el.textContent === t) { el.textContent = ''; paintMeta(); } }, 8000);
  };
  const home = homeDir(path);
  // Asked of the settings each time: a folder can be allowed or taken off the list while this page is open.
  const rootNow = () => editableRoot(path, editableFoldersOf(getSettings()), home);
  editBtn.title = 'Edit this file';

  // A folder not allowed yet asks once, next to the button you pressed.
  const askHere = (): Promise<boolean> => askToAllow(path, home, editBtn).then(r => !!r);

  // A failure to open says so next to the button, where the eye already is.
  const noteAtButton = (msg: string) => {
    const pop = document.createElement('div');
    pop.id = 'fe-allow';
    pop.className = 'fe-allow-note';
    pop.innerHTML = `<div class="fe-allow-title">${UI_ICON.lock}Cannot edit this file</div><p>${esc(msg)}</p>`;
    const layer = openLayer(pop, { kind: 'popover', anchor: editBtn, align: 'end', offset: 8, role: 'alert', group: 'allow', focus: 'none' });
    setTimeout(() => layer.close('api'), 8000);
  };

  // While editing there is one bar: the editor's takes the file bar's buttons, as icons, and gives them back on Done.
  const fileBar = document.getElementById('fe-fp-bar')!, panes = fileBar.querySelector<HTMLElement>('.fe-fp-panes')!;
  const all = (q: string) => [...fileBar.querySelectorAll<HTMLElement>(q)];
  const mark = all('#fe-fp-icon'), reads = all('#fe-fp-column, #fe-fp-wrap'), acts = all('#fe-fp-keep, #fe-fp-copy, #fe-fp-export');
  let barOrder: Element[] = [];   // the bar's own order, to put everything back in
  const oneBar = (on: boolean) => {
    fe.classList.toggle('fe-file-editing', on);
    const end = editBox.querySelector<HTMLElement>('#fe-fe-bar .fe-ed-end');
    [...reads, ...acts].forEach(b => b.toggleAttribute('data-icon', on));
    const bar = end?.parentElement;
    if (bar && end && on) {
      // Each group keeps the slot it has while reading: the mode, how it reads, what is done to the file, the panes.
      barOrder = [...fileBar.children];
      const lead = bar.querySelector('.fe-ed-lead')!;
      lead.prepend(...mark); bar.querySelector('.fe-ed-tools')!.prepend(...reads);
      bar.querySelector('[data-act="versions"]')!.before(...acts);
      end.append(panes);
    } else if (barOrder.length) { fileBar.append(...barOrder); document.getElementById('fe-ff')!.after(panes); barOrder = []; }
  };
  const edit = async () => {
    if (state.editor || editBtn.classList.contains('busy')) return;
    if (!rootNow() && !(await askHere())) return;
    const root = rootNow();
    if (!root) return;
    editBtn.classList.add('busy');
    // The page stays until the text is here, so pressing Edit never shows a blank frame.
    let doc: { text: string; mtime: number };
    try { doc = await notes.fileRead(root, path.slice(root.length + 1)); }
    catch (err) { const why = errorText(err, 'Opening it for editing'); status(why); noteAtButton(why); editBtn.classList.remove('busy'); return; }
    const readingAt = readingOffset(page, doc.text);
    // Editing gets the room: the sidebar folds away (its edge still opens it) and comes back on Done.
    askSidebar('editor', false);
    // The read view leaves the document while editing: hidden, a large file's
    // highlighted lines still cost every key a style pass over each of them.
    const held = [...page.childNodes];
    page.replaceChildren();
    const restore = () => { if (!page.firstChild) page.append(...held); };
    page.style.display = 'none'; editBox.hidden = false;
    find.clear();
    editBtn.classList.add('on');
    state.editor = await openFileEditor(editBox, {
      root, rel: path.slice(root.length + 1), ext, href, doc,
      startAt: () => readingAt,
      status,
      notify: msg => toast(msg, 5000),
      allowed: () => !!rootNow(),
      allow: askHere,
      noWrap: fixed => { o.noWrap(fixed); },
      typed: t => paintMeta(t),
      cannotEdit: why => { status(why); noteAtButton(why); },
      saved: fresh => { state.text = fresh; paintMeta(); },   // the pill shows Saved
      // The renamed file opens on its own page, still being edited.
      rename: o.rename && (anchor => o.rename!(anchor, to => { editAgain.set(to); go(fileHref(to)); })),
      del: o.del && (() => o.del!(root, path.slice(root.length + 1))),
      // The file may have changed while editing (a reload from disk), so read it again.
      closed: () => {
        state.editor = null; editBox.hidden = true; restore(); page.style.display = ''; editBtn.classList.remove('on'); oneBar(false); askSidebar('editor', null);
        fetchFileText(href).then(fresh => { state.text = fresh; paintMeta(); }).catch(() => {}).finally(render);
      },
      comments: state.comments ? { marks: () => state.comments!.marks(), open: id => { o.showComments(); state.comments!.show(id); }, fromSelection: () => { o.showComments(); return state.comments!.fromSelection(); } } : undefined,
    });
    editBtn.classList.remove('busy');
    if (state.editor) oneBar(true);
    paint();
    if (!state.editor) { editBox.hidden = true; restore(); page.style.display = ''; editBtn.classList.remove('on'); askSidebar('editor', null); render(); }
  };
  editBtn.addEventListener('click', () => void edit());
  // Views over the page (the feedback doc's ticks) change the file through here.
  const saveChange = async (change: (t: string) => string | null): Promise<boolean> => {
    if (state.editor) return false;
    if (!rootNow() && !(await askHere())) return false;
    const root = rootNow();
    if (!root) return false;
    const rel = path.slice(root.length + 1);
    try {
      const now = await notes.fileRead(root, rel);
      const next = change(now.text);
      if (next === null) { toast('The file changed. Try again.'); state.text = now.text; render(); return false; }
      const out = stampIfKept(next);
      await notes.fileWrite(root, rel, out, now.mtime);
      state.text = out;
      render();
      return true;
    } catch (err) { toast(errorText(err, 'Saving')); return false; }
  };
  if (editAgain.get() === path) { editAgain.set(''); void edit(); }
  return { edit, saveChange, status, toast, askHere, /** The allowed folder this file is in, or null. */ root: rootNow };
}
