// The sidebar: the Saved list (star or + adds, tags group, drag reorders,
// a filter box), the Notes list from the Settings folder, and the bookmark
// gestures shared by sidebar rows, crumbs and the crumb dropdown.
import type { App } from './app';
import type { NotesError } from './notes';
import { el, els } from './el';
import { esc, fileHref, fileBase, isFileUrl } from './utils';
import { PI } from './icons';
import { UI_ICON } from './control-icons';
import { getSaved, getTags, saveSettings, setPref, flagPref, keptNotesList, keepNotesList, SAVED_KEY, TAGS_KEY, SETTINGS_KEY, notesFolder } from './storage';
import { kvGet, onKvChange } from './kv';
import { startSavedSync } from './saved-sync';
import { notes, NOTE_COLORS, noteTitle, sharedOrder, filterNotes, type NoteMeta } from './notes';
import { isViewPath } from './find';
import { foldTo, flow } from './motion';
import { addPaletteSource } from './commands';
import { keyCap } from './key-overrides';
import { emptyHtml, CLEAR } from './empty-state';
import { errorText } from './errors';
import { noteActs } from './note-acts';
import { noteDrag } from './note-drag';
import { noteMenu } from './note-menu';
import { laneOpen, noteRows, type NotesShared } from './note-rows';
import { noteTrash } from './note-trash';
import { insideSaved } from './saved-inside';
import { foldSections } from './side-fold';
import { noteSync, showSavedWhere } from './side-where';
import { initLenses } from './lens-rail';
import { savedList } from './saved-list';
import { wireNoteRows } from './note-acts';

export function initSidebar(app: App): void {
  const { settings, toast } = app;
  initLenses(app);
  foldSections(settings.tooltips !== false);
  // One box searches whichever of Saved and Notes is open; the other list is whole meanwhile.
  const lensFilter = el<HTMLInputElement>('fe-lens-filter');
  const openLens = () => document.querySelector<HTMLElement>('#fe-rail .fe-rail-btn.on')?.dataset.lens;
  const queryIn = (lens: 'saved' | 'notes') => openLens() === lens ? lensFilter.value.trim() : '';
  let noteTags: string[] = [];   // filled when notes load; the saved list renders first

  // The tag row under the box offers only the open lens's tags.
  function syncLens(): void {
    const box = document.getElementById('fe-lens-filter') as HTMLInputElement | null;
    const row = document.getElementById('fe-lens-tags');
    if (!box || !row) return;
    const inNotes = openLens() === 'notes';
    const colour = new Map(getTags().map(t => [t.name, t.color]));
    const names = [...new Set(inNotes ? noteTags : getSaved().flatMap(p => p.tags ?? []))].sort();
    const on = box.value.trim().toLowerCase();
    row.hidden = !names.length;
    // Notes also get a colour row: All, then the eight colours. A chip filters on `colour:<name>`.
    const cr = document.getElementById('fe-lens-colours');
    if (cr) {
      cr.hidden = !inNotes;
      const cur = /^colour:(\w+)$/.exec(on)?.[1] ?? '';
      cr.innerHTML = inNotes ? [['', 'All', 'var(--dm)'], ...NOTE_COLORS.map(c => [c, c[0].toUpperCase() + c.slice(1), `var(--nc-${c})`])].map(([c, label, dot]) =>
        `<button type="button" class="chip fe-lens-tag fe-lens-colour${cur === c ? ' on' : ''}" aria-pressed="${cur === c}" data-colour="${c}" style="--chip:${dot}" title="${c ? `Show only ${c} notes` : 'Show every colour'}"><i style="--dot:${dot}"></i>${label}</button>`).join('') : '';
    }
    row.innerHTML = names.map(n => `<button type="button" class="chip fe-lens-tag${on === '#' + n.toLowerCase() ? ' on' : ''}" aria-pressed="${on === '#' + n.toLowerCase()}" data-tag="${esc(n)}" data-size="sm"${colour.get(n) ? ` style="--chip:${esc(colour.get(n)!)}"` : ''} title="Show only items tagged ${esc(n)}">${colour.get(n) ? `<i style="--dot:${esc(colour.get(n)!)}"></i>` : ''}${esc(n)}</button>`).join('');
  }
  // A Saved-row single click navigates, a double-click renames; defer the
  // navigation so the double-click can cancel it and rename instead.
  let clickTimer: ReturnType<typeof setTimeout> | undefined;
  const afterClick = { run(go: () => void) { clearTimeout(clickTimer); clickTimer = setTimeout(go, 250); }, cancel() { clearTimeout(clickTimer); } };
  const saved = savedList(app, { query: () => queryIn('saved'), drawn: () => syncLens(), afterClick });
  const { refresh: refreshSaved } = saved;
  app.refreshSaved = refreshSaved;
  // The keyboard's answer to dragging a row.
  app.canMoveRow = row => row.classList.contains('fe-pl-item') ? !queryIn('saved') : row.classList.contains('fe-nt-item') ? row.draggable : false;
  app.moveRow = (row, dir) => {
    if (row.classList.contains('fe-nt-item')) {
      const root = notesRoot(), rel = row.dataset.rel!, pinned = row.classList.contains('pinned');
      const group = allNotes.filter(n => !!n.pinned === pinned), at = group.findIndex(n => n.rel === rel);
      const next = group[at + dir];
      if (!root || at < 0) return;
      if (!next) { toast(dir > 0 ? 'Already last' : 'Already first'); return; }
      drag.drop(root, rel, pinned, next.rel, dir > 0);
      els<HTMLElement>('.fe-nt-item', ntList).find(i => i.dataset.rel === rel)?.querySelector<HTMLElement>('.fe-si-link')?.focus();
      return;
    }
    saved.move(row, dir);
  };
  // Notes: the folder from Settings, listed newest first, edited in the
  // preview panel.
  const ntList = el('fe-nt-list');
  const ntHint = el('fe-st-notes-hint');
  const notesRoot = (): string => notesFolder(settings);
  // The list, what was found inside the notes and the trash all belong to one folder. Once another is chosen, an answer
  // about the old one is nobody's, and the newest of several lists is the one that counts.
  let allNotes: NoteMeta[] = [], notesOf = '', listing = 0;
  const still = (root: string) => root === notesRoot();
  const shared: NotesShared = {
    list: ntList, toast, root: notesRoot, all: () => allNotes, set: next => { allNotes = next; },
    render: root => renderNotes(root), refresh: () => refreshNotes(),
  };
  const drag = noteDrag(shared);
  const trash = noteTrash(shared, ntHint);
  const acts = noteActs(shared, { openSettings: app.openSettings, edited: refreshSaved, beforeRename: afterClick.cancel });
  const openNtMenu = noteMenu(shared, acts, app.strip.go);
  const noteFoldsPref = setPref('bfb-notes-folded-v1');
  const noteFolds = (): Set<string> => noteFoldsPref.get();
  ntList.addEventListener('click', e => {
    const g = (e.target as Element).closest<HTMLElement>('.fe-nt-grp');
    if (!g) return;
    const body = g.nextElementSibling as HTMLElement;
    const folds = noteFolds(), key = g.dataset.grp!;
    if (folds.has(key)) folds.delete(key); else folds.add(key);
    const open = laneOpen(key, folds);
    g.setAttribute('aria-expanded', String(open));
    g.title = `${open ? 'Fold' : 'Show'} ${g.dataset.label}`;
    noteFoldsPref.set(folds);
    foldTo(body, open, o => { body.hidden = !o; });
  });
  // Notes whose text (not just title or tags) holds every word typed, with the
  // first matching line; filled a moment after typing stops.
  let bodyHits = new Map<string, string>();
  const shownNotes = () => {
    const byMeta = filterNotes(allNotes, queryIn('notes'));
    return [...byMeta, ...allNotes.filter(n => bodyHits.has(n.rel) && !byMeta.includes(n))];
  };
  function renderNotes(root: string): void {
    if (trash.open()) return;   // the list is hidden behind the Trash view; leaving it redraws
    // A refresh landing while a title is being renamed would replace the box
    // under the cursor; the rename re-renders the list itself when it ends.
    if (ntList.querySelector('.fe-nt-label.editing') || drag.dragging()) return;
    keepNotes(root, allNotes);   // the next page starts from the list as drawn here, drags and pins included
    const filtering = !!queryIn('notes');
    noteTags = [...new Set(allNotes.flatMap(n => n.tags ?? []))];
    syncLens();
    const shown = shownNotes();
    ntHint.textContent = filtering
      ? `${shown.length} of ${allNotes.length} notes in ${root}`
      : `${allNotes.length} note${allNotes.length !== 1 ? 's' : ''} in ${root}`;
    // A redraw while the keyboard is on a row must not drop it.
    const heldRel = (document.activeElement as HTMLElement | null)?.matches('.fe-si-link') ? (document.activeElement as HTMLElement).closest<HTMLElement>('.fe-nt-item')?.dataset.rel : undefined;
    flow(ntList, '.fe-nt-item', r => r.dataset.rel, () => { ntList.innerHTML = shown.length
      ? noteRows(shown, { root, filtering, hits: bodyHits, folds: noteFolds() })
      : allNotes.length
        ? emptyHtml('filtered', `No note matches "${queryIn('notes')}"`, { inline: true, actions: [CLEAR] })
        : emptyHtml('empty', 'No notes yet', { inline: true, hintHtml: keyCap('new-note') ? `Press ${keyCap('new-note')} or + to write one` : 'Press + to write one' }); });
    wireNoteRows(ntList, root, { acts, menu: openNtMenu, go: app.strip.go, afterClick });
    if (heldRel) els<HTMLElement>('.fe-nt-item', ntList).find(i => i.dataset.rel === heldRel)?.querySelector<HTMLElement>('.fe-si-link')?.focus();
  }
  addPaletteSource(() => {
    const root = notesRoot();
    return root ? allNotes.map(n => ({ title: n.title || noteTitle(n.rel), path: root + '/' + n.rel, sub: (n.tags ?? []).map(t => '#' + t).join(' ') || 'note', group: 'Notes', icon: PI.docs,
      run: () => app.strip.go(root + '/' + n.rel), runAlt: () => app.strip.open(root + '/' + n.rel, true) })) : [];
  });
  function toggleTagFilter(tag: string): void {
    const q = '#' + tag;
    lensFilter.value = lensFilter.value.trim().toLowerCase() === q.toLowerCase() ? '' : q;
    applyLensFilter();
  }
  // Names matches names and tags; Deep also looks inside: the text of each
  // note, and the names in each saved folder. The choice is kept.
  const deepPref = flagPref('bfb-lens-deep-v1', false);
  const depthBtn = el<HTMLButtonElement>('fe-lens-depth');
  const deep = () => deepPref.get();
  function syncDepth(): void {
    const on = deep(), inNotes = openLens() === 'notes';
    depthBtn.innerHTML = (on ? UI_ICON.contents : UI_ICON.file) + (on ? 'Deep' : 'Names');
    depthBtn.classList.toggle('on', on);
    depthBtn.setAttribute('aria-pressed', String(on));
    depthBtn.title = on ? `Deep: also matches ${inNotes ? 'the text inside notes' : 'the names inside saved folders'}. Click for names only` : 'Names only. Click to search inside too';
    lensFilter.placeholder = on ? (inNotes ? 'Search inside notes' : 'Search inside folders') : 'Filter';
  }
  depthBtn.addEventListener('click', e => {
    e.preventDefault();
    deepPref.set(!deep());
    syncDepth();
    applyLensFilter();
    lensFilter.focus();
  });
  const applyLensFilter = () => {
    bodyHits = new Map();
    saved.show(new Map());
    if (notesRoot()) renderNotes(notesRoot());
    searchInside();
  };
  // The deep half of the search, a moment after typing stops and only in the lens that is open.
  let insideTimer: ReturnType<typeof setTimeout> | null = null;
  function searchInside(): void {
    if (insideTimer) clearTimeout(insideTimer);
    const lens = openLens(), root = notesRoot();
    if (lens !== 'saved' && lens !== 'notes') return;
    const q = queryIn(lens);
    if (!q || q.startsWith('#') || !deep() || (lens === 'notes' && !root)) return;
    insideTimer = setTimeout(async () => {
      const current = () => queryIn(lens) === q && deep() && still(root);
      if (lens === 'saved') {
        const found = await insideSaved(q);
        if (current()) saved.show(found);
        return;
      }
      const hits = await notes.search(root, q).catch(() => []);   // a host without search: titles and tags still filter
      if (current()) { bodyHits = new Map(hits.map(h => [h.rel, h.line])); renderNotes(root); }
    }, 250);
  }
  lensFilter.addEventListener('input', applyLensFilter);
  for (const list of [el('fe-sv-list'), ntList]) list.addEventListener('click', e => {
    const a = (e.target as Element).closest<HTMLElement>('.empty [data-a]')?.dataset.a;
    if (a === 'clear') { lensFilter.value = ''; applyLensFilter(); lensFilter.focus(); }
    else if (a === 'retry') refreshNotes();
  });
  lensFilter.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); if (lensFilter.value) { lensFilter.value = ''; applyLensFilter(); } else lensFilter.blur(); }
    e.stopPropagation();   // page keys must not fire while typing
  });
  document.addEventListener('bfb-lens', e => {
    const lens = (e as CustomEvent).detail;
    if (lens !== 'saved' && lens !== 'notes') return;
    syncDepth();
    if (lensFilter.value) { lensFilter.value = ''; applyLensFilter(); } else syncLens();
  });
  syncDepth();
  el('fe-lens-colours').addEventListener('click', e => {
    const chip = (e.target as Element).closest<HTMLElement>('.fe-lens-colour');
    if (!chip) return;
    const c = chip.dataset.colour ?? '', q = c ? `colour:${c}` : '';
    lensFilter.value = !c || lensFilter.value.trim().toLowerCase() === q ? '' : q;
    applyLensFilter();
  });
  el('fe-lens-tags').addEventListener('click', e => {
    const chip = (e.target as Element).closest<HTMLElement>('.fe-lens-tag');
    if (!chip) return;
    const tag = chip.dataset.tag!, hadFocus = document.activeElement === chip;
    toggleTagFilter(tag);
    // The row is redrawn; a chip picked by keyboard keeps the focus.
    if (hadFocus) [...el('fe-lens-tags').querySelectorAll<HTMLElement>('.fe-lens-tag')].find(c => c.dataset.tag === tag)?.focus();
  });
  const keptNotes = (root: string) => keptNotesList<NoteMeta>(root);
  const keepNotes = (root: string, list: NoteMeta[]) => keepNotesList(root, list);
  function refreshNotes(): void {
    const root = notesRoot(), asked = ++listing;
    if (root !== notesOf) {
      notesOf = root;
      allNotes = []; bodyHits = new Map();
      if (trash.forget(root)) return;
    }
    if (!root) {
      noteTags = []; syncLens();
      ntHint.textContent = '';
      el<HTMLAnchorElement>('fe-notes-root').removeAttribute('href');
      ntList.innerHTML = emptyHtml('empty', 'Choose a folder to store your notes', { inline: true, actions: [
        { id: 'fe-nt-pick', label: 'Choose folder', title: 'Pick the notes folder in the system chooser', icon: UI_ICON.folderOpen },
        { id: 'fe-nt-setup', label: 'Type it in Settings', title: 'Type the notes folder in Settings', icon: UI_ICON.edit }] });
      el('fe-nt-pick').addEventListener('click', () => app.pickNotesFolder());
      el('fe-nt-setup').addEventListener('click', () => {
        app.openSettings('notes');
        el<HTMLInputElement>('fe-st-notes-root').focus();
      });
      return;
    }
    el<HTMLAnchorElement>('fe-notes-root').href = fileHref(root + '/');
    // The list as the last page saw it shows at once, so moving between pages
    // never blanks it; the host's answer replaces it only if something changed.
    if (!allNotes.length) {
      const kept = keptNotes(root);
      // A kept list that cannot be drawn must not stop the real one being asked for.
      if (kept) { try { allNotes = kept; renderNotes(root); } catch { allNotes = []; } }
    }
    notes.list(root).then(unsorted => {
      if (drag.writing() || asked !== listing || !still(root)) return;
      const next = sharedOrder(unsorted);
      const same = JSON.stringify(next) === JSON.stringify(allNotes);
      allNotes = next;
      keepNotes(root, next);
      paintSync();
      if (!same || !ntList.querySelector('.fe-nt-item, .fe-empty')) renderNotes(root);
    }).catch((err: NotesError) => {
      if (asked !== listing || !still(root)) return;
      ntHint.textContent = errorText(err, 'Listing the notes');
      ntList.innerHTML = err.code === 'unavailable'
        ? emptyHtml('failed', errorText(err), { inline: true, actions: [{ a: 'retry', label: 'Try again', title: 'On a new Mac, run native/install.sh first' }] })
        : emptyHtml('failed', 'Notes could not be listed', { inline: true, hint: errorText(err), actions: [{ a: 'retry', label: 'Try again', title: 'List the notes again' }] });
    });
  }
  app.refreshNotes = refreshNotes;
  app.editNoteProps = (rel, anchor) => { const root = notesRoot(); if (root) acts.props(root, rel, anchor); };
  app.newNote = () => acts.make(false);
  app.newNoteCopyPath = () => acts.make(true);
  app.newNoteFromClipboard = acts.fromClipboard;
  app.pickNotesFolder = () => {
    notes.pick(notesRoot() || undefined).then(root => {
      if (!root) return;   // cancelled
      settings.notesRoot = root; saveSettings(settings);
      const field = document.getElementById('fe-st-notes-root') as HTMLInputElement | null;
      if (field) field.value = root;
      refreshNotes();
    }).catch((err: NotesError) => toast(errorText(err, 'Picking the folder')));
  };
  el('fe-nt-add').addEventListener('click', () => app.newNote());
  refreshNotes();
  // Another folder chosen in another tab: main.ts has taken the setting, and the list follows it.
  onKvChange(k => { if (k === SETTINGS_KEY && !still(notesOf)) refreshNotes(); });
  const paintSync = noteSync(shared, acts);
  app.paintSync = paintSync;
  startSavedSync({ refresh: refreshSaved, toast: (m, ms, a) => toast(m, ms, a) });
  // A place saved or a tag changed in another tab shows here without a reload.
  // A key that was removed (a reset, an import) is left alone: reading Saved
  // while it is absent would rebuild it from the old rows and write that back.
  onKvChange(k => { if ((k === SAVED_KEY || k === TAGS_KEY) && kvGet(k) !== null) refreshSaved(); });
  showSavedWhere();

  // Sidebar rows are bookmarks: a plain click switches to the strip tab that
  // already holds the place, or keeps a new one, and goes there. Crumbs and
  // dropdown items just go. Alt keeps a background tab everywhere, as a middle
  // click does (file-links.ts); Chrome's own modifiers pass through. Notes rows keep the editor.
  const anchorPath = (a: HTMLAnchorElement) => decodeURIComponent(a.href.slice(fileBase().length));
  for (const host of [el('fe-side'), el('fe-bc'), el('fe-crumb-menu')]) {
    host.addEventListener('click', e => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
      if (!a || !isFileUrl(a.href) || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const path = anchorPath(a);
      if (e.altKey) { e.preventDefault(); app.strip.open(isViewPath(path) ? path.split('#')[0] : path, true); return; }
      if (host.id !== 'fe-side' || a.closest('#fe-nt-list, .fe-ask-file') || isViewPath(path)) return;
      // Prevent the anchor's own navigation on both clicks, so the second click
      // of a double-click cannot navigate before the rename fires.
      e.preventDefault();
      if (e.detail > 1) return;
      if (a.closest('.fe-pl-item')) {
        // A Saved row renames on double-click; defer the go so a rename cancels it.
        afterClick.run(() => app.strip.go(path));
      } else {
        app.strip.go(path);
      }
    });
  }
}
