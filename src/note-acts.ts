// What can be done to a note from the list: open it, step to the next, rename,
// change its properties, duplicate, delete with Undo, and make a new one. The
// list is redrawn once the disk has answered.
import type { App } from './app';
import { el, els } from './el';
import { errorText } from './errors';
import { inlineEdit } from './inline-edit';
import { collapseOut } from './motion';
import { openPropsMenu } from './note-meta-ui';
import { noteName, notePath, type NotesShared } from './note-rows';
import { applyChange, changedKeys, clipboardNote, createFree, duplicateText, frontmatterDrift, nameIsId, notes, noteTitle, readProps, retitle, slugForTitle, type NotesError } from './notes';
import { editingRel, openNote, settleNote, type NoteActions } from './note-editor';
import { copyToClipboard } from './utils';

export interface NoteActs {
  open(root: string, rel: string): void;
  /** Rename in the list; `reopen` goes back to the editor after. */
  rename(root: string, rel: string, reopen: boolean): void;
  remove(root: string, rel: string): Promise<void>;
  /** A second note with the same words, tags, colour and link, named from its title and opened for editing. */
  duplicate(root: string, rel: string): Promise<void>;
  props(root: string, rel: string, anchor: HTMLElement): void;
  make(copyPath: boolean): void;
  /** A new note holding whatever text is on the clipboard, named from its first line, opened for editing. */
  fromClipboard(): void;
}

/** `edited` runs when a rename in place ends; `beforeRename` drops a click on the row that is still waiting to open it. */
export function noteActs(o: NotesShared, w: { openSettings: App['openSettings']; edited(): void; beforeRename(): void }): NoteActs {
  // The editor's arrows walk the rows as the sidebar shows them: grouped, filtered, and past what is folded away.
  function stepNote(root: string, rel: string, dir: 1 | -1): void {
    const rows = els<HTMLElement>('.fe-nt-item', o.list).filter(r => r.dataset.rel === rel || !r.closest('.fe-nt-gbody[hidden]')).map(r => r.dataset.rel!);
    const pool = rows.includes(rel) ? rows : o.all().map(n => n.rel);
    const at = pool.indexOf(rel);
    const next = at < 0 ? undefined : pool[at + dir];
    if (!next) { o.toast(dir > 0 ? 'That is the last note' : 'That is the first note'); return; }
    openNoteRel(root, next);
  }
  // Rename keeps the file for a shared-store note (the title is a property) and renames the file otherwise.
  // The list redraws once the disk answers, possibly under a new file name. Until it settles,
  // focus that fell out of the list returns to this note's row, unless the person has moved on.
  function keepFocusOnNote(rel: string): void {
    const until = Date.now() + 1500;
    const tick = () => {
      const on = document.activeElement;
      if (on && on !== document.body && !on.closest('#fe-nt-list')) return;
      if (!on || on === document.body) o.list.querySelector<HTMLElement>(`.fe-nt-item[data-rel="${CSS.escape(rel)}"] .fe-si-link`)?.focus({ preventScroll: true });
      if (Date.now() < until) setTimeout(tick, 100);
    };
    tick();
  }

  function renameNote(root: string, rel: string, reopen: boolean): void {
    const row = els<HTMLElement>('.fe-nt-item', o.list).find(i => i.dataset.rel === rel);
    const label = row?.querySelector<HTMLElement>('.fe-nt-label');
    if (!label) { o.toast('That note is not in the list. Clear the filter first.'); return; }
    w.beforeRename();
    row!.scrollIntoView({ block: 'nearest' });
    const meta = o.all().find(n => n.rel === rel);
    label.textContent = meta ? noteName(meta) : noteTitle(rel);   // the box holds the whole title, every line of it
    const back = () => { o.render(root); if (reopen) openNoteRel(root, rel); };
    inlineEdit(label, w.edited, val => {
      // An emptied box means "never mind", not "call it untitled".
      if (!val.trim()) { back(); return; }
      notes.read(root, rel).then(async doc => {
        // Rename puts the title where this note keeps it (its properties
        // block, or else its first line). A note named after its title also
        // takes the new title's file name, moved first so a name already
        // taken changes nothing; a note whose name is its id keeps it.
        const to = nameIsId(rel) ? rel : rel.replace(/[^/]+$/, slugForTitle(val));
        if (to.toLowerCase() !== rel.toLowerCase() && o.all().some(n => n.rel.toLowerCase() === to.toLowerCase())) {
          o.toast(`A note named ${to.split('/').pop()} already exists. Pick another title.`);
          back();
          return;
        }
        let now = rel;
        if (to !== rel) { await notes.rename(root, rel, to); now = to; }
        const titled = retitle(doc.text, val);
        if (titled !== null) await notes.write(root, now, titled, doc.mtime);
        o.refresh();
        if (reopen) openNoteRel(root, now); else keepFocusOnNote(now);
      }).catch((err: NotesError) => o.toast(errorText(err, 'Renaming the note')));
    }, back);
  }
  async function deleteNote(root: string, rel: string): Promise<void> {
    // Words typed in the last moment go with the note, so Undo brings them back too.
    if (editingRel() === rel) {
      const open = await settleNote();
      if (open && !open.ok) { o.toast('Not moved: its last words are not saved yet'); return; }
      if (open) { rel = open.rel; open.close(); }
    }
    notes.delete(root, rel).then(r => {
      void collapseOut(o.list.querySelector<HTMLElement>(`.fe-nt-item[data-rel="${CSS.escape(rel)}"]`)).then(o.refresh);
      o.toast('Moved to Trash', 6000, { label: 'Undo', run: () => {
        notes.restore(root, r.trashed, rel).then(() => { o.refresh(); o.toast('Put back'); })
          .catch((err: NotesError) => o.toast(errorText(err, 'Putting the note back')));
      } });
    }).catch((err: NotesError) => o.toast(errorText(err, 'Moving the note to Trash')));
  }
  /// A second note with the same words, tags, colour and link, named from its title and opened for editing.
  async function duplicateNote(root: string, rel: string): Promise<void> {
    try {
      const doc = await notes.read(root, rel);
      const text = duplicateText(doc.text);
      const base = slugForTitle(noteTitle(rel, doc.text)).replace(/\.md$/, '');
      const to = await createFree(root, base, text);
      o.refresh(); o.toast('Duplicated'); openNoteRel(root, to);
    } catch (err) { o.toast(errorText(err as NotesError, 'Duplicating the note')); }
  }
  function openNoteRel(root: string, rel: string): void {
    const actions: NoteActions = {
      step: (r, dir) => stepNote(root, r, dir),
      // The editor's scrim covers the sidebar, so close the editor, rename in the list, then reopen the note.
      rename: r => { void settleNote().then(open => {
        if (open && !open.ok) { o.toast('Not renamed: its last words are not saved yet'); return; }
        open?.close();
        renameNote(root, open?.rel ?? r, true);
      }); },
      del: r => void deleteNote(root, r),
    };
    notes.read(root, rel).then(doc => openNote(root, doc, o.refresh, actions))
      .catch((err: NotesError) => o.toast(errorText(err, 'Opening the note')));
  }
  function openProps(root: string, rel: string, anchor: HTMLElement): void {
    notes.read(root, rel).then(doc => openPropsMenu(anchor, readProps(rel, doc.text), async c => {
      const cur = await notes.read(root, rel);
      const next = applyChange(cur.text, c);
      if (frontmatterDrift(cur.text, next, changedKeys(c)).length) { o.toast('Not saved: that would change other properties'); return; }
      try { await notes.write(root, rel, next, cur.mtime); } catch (err) { o.toast(errorText(err, 'Saving the change')); return; }
      o.refresh();
      return readProps(rel, next);
    })).catch((err: NotesError) => o.toast(errorText(err, 'Reading the note')));
  }


  function makeNote(copyPath: boolean): void {
    const root = o.root();
    if (!root) { w.openSettings('notes'); el<HTMLInputElement>('fe-st-notes-root').focus(); return; }
    const d = new Date(), two = (n: number) => String(n).padStart(2, '0');
    const stamp = `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}${two(d.getHours())}${two(d.getMinutes())}${two(d.getSeconds())}`;
    createFree(root, `untitled-${stamp}`, '')
      .then(async rel => {
        if (copyPath) o.toast(await copyToClipboard(notePath(root, rel)) ? 'Made a new note and copied its path' : 'Made a new note; copying its path failed');
        openNoteRel(root, rel);
      })
      .catch((err: NotesError) => o.toast(errorText(err, 'Making the note')));
  }
  /// A new note holding whatever text is on the clipboard, named from its first line, opened for editing.
  const fromClipboard = (): void => {
    const root = o.root();
    if (!root) { w.openSettings('notes'); return; }
    void (async () => {
      let raw = '';
      try { raw = await navigator.clipboard.readText(); } catch { /* blocked: say so below */ }
      const made = clipboardNote(raw);
      if (!made) { o.toast('The clipboard has no text to save'); return; }
      try {
        const to = await createFree(root, made.base, made.text);
        o.refresh(); o.toast('Saved the clipboard as a note'); openNoteRel(root, to);
      } catch (err) { o.toast(errorText(err as NotesError, 'Making the note')); }
    })();
  };
  return { open: openNoteRel, rename: renameNote, remove: deleteNote, duplicate: duplicateNote, props: openProps, make: makeNote, fromClipboard };
}

/** What a press on a note's row or one of its buttons does. */
export function wireNoteRows(list: HTMLElement, root: string, o: { acts: NoteActs; menu: (root: string, item: HTMLElement, x: number, y: number) => void; go(path: string): void; afterClick: { run(go: () => void): void } }): void {
  const { acts } = o;
  els('.fe-nt-item', list).forEach(item => {
    const rel = item.dataset.rel!;
    item.querySelector<HTMLElement>('.fe-si-link')!.addEventListener('click', e => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;   // the shell's gestures take those
      e.preventDefault();
      if (e.detail > 1) return;   // a double-click renames; ignore the second click
      // Defer the editor open so a double-click can cancel it and rename.
      o.afterClick.run(() => acts.open(root, rel));
    });
    item.addEventListener('contextmenu', e => {
      e.preventDefault();
      o.menu(root, item, e.clientX, e.clientY);
    });
    item.querySelector<HTMLElement>('.fe-nt-label')!.addEventListener('dblclick', e => {
      e.preventDefault(); e.stopPropagation();
      acts.rename(root, rel, false);
    });
    item.querySelector('.fe-rm-btn')!.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      void acts.remove(root, rel);
    });
    item.querySelector<HTMLElement>('.fe-nt-props')!.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      acts.props(root, rel, e.currentTarget as HTMLElement);
    });
    item.querySelector('.fe-nt-tab')!.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      o.go(notePath(root, rel));
    });
  });
}
