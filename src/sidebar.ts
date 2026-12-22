// The sidebar: the Saved list (star or + adds, tags group, drag reorders,
// a filter box), the Notes list from the Settings folder, and the bookmark
// gestures shared by sidebar rows, crumbs and the crumb dropdown.
import { lensOrder, lensShown } from './lens-list';
import type { App } from './app';
import type { NotesError } from './notes';
import { el, els } from './el';
import { esc, fileHref, fileBase, isFileUrl } from './utils';
import { PI } from './icons';
import { UI_ICON } from './control-icons';
import { getSaved, saveSaved, removeSavedWithUndo, getTags, saveTags, saveSettings, getFoldedGroups, saveFoldedGroups, textPref, setPref, flagPref, keptNotesList, keepNotesList, SAVED_KEY, TAGS_KEY, SETTINGS_KEY, notesFolder } from './storage';
import { kvGet, onKvChange } from './kv';
import { samePlace, upsertPlace, renamePlace, movePlace, setTags, cycleTagColor } from './places';
import { renderSavedList } from './render';
import { startSavedSync, settleSave } from './saved-sync';
import type { Keep } from './notefmt';
import { openTagsMenu } from './note-meta-ui';
import { notes, NOTE_COLORS, noteTitle, sharedOrder, filterNotes, type NoteMeta } from './notes';
import { isViewPath } from './find';
import { foldTo, foldingTo, flow, reduced, BASE, EASE } from './motion';
import { addPaletteSource } from './commands';
import { keyCap } from './key-overrides';
import { dismissOutside, openLayer, rovingFocus, type Layer } from './layer';
import { emptyHtml, CLEAR } from './empty-state';
import { errorText } from './errors';
import { inlineEdit } from './inline-edit';
import { noteActs } from './note-acts';
import { noteDrag } from './note-drag';
import { noteMenu } from './note-menu';
import { laneOpen, notePath, noteRows, type NotesShared } from './note-rows';
import { noteTrash } from './note-trash';
import { savedCard } from './saved-card';
import { insideSaved } from './saved-inside';
import { foldSections } from './side-fold';
import { noteSync, showSavedWhere } from './side-where';

// The rail of lenses: one panel at a time, the choice remembered across tabs.
const lensPref = textPref('bfb-lens-v1', 'notes');

// The sidebar's list stays where it was across a page change, per lens and per Chrome
// tab. Lists fill in after load, so the place is retried briefly until it can be reached.
function keepLensScroll(lens: () => string): void {
  const box = document.getElementById('fe-lenses');
  if (!box) return;
  const KEY = 'bfb-lens-scroll';
  const read = (): Record<string, number> => { try { return JSON.parse(sessionStorage.getItem(KEY) ?? '{}'); } catch { return {}; } };
  window.addEventListener('pagehide', () => {
    try { sessionStorage.setItem(KEY, JSON.stringify({ ...read(), [lens()]: box.scrollTop })); } catch { /* storage blocked */ }
  });
  const want = read()[lens()];
  if (!want) return;
  // Held for a moment even once reached: a status line drawn above would otherwise push the list by a row.
  let frames = 60;
  const stop = () => { frames = 0; };
  for (const ev of ['wheel', 'keydown', 'pointerdown', 'touchstart']) box.addEventListener(ev, stop, { once: true, passive: true });
  const place = () => {
    if (frames-- <= 0) return;
    box.scrollTop = want;
    requestAnimationFrame(place);
  };
  place();
}
function initLenses(app: App): void {
  const rail = el('fe-rail');
  const btns = els<HTMLButtonElement>('#fe-rail .fe-rail-btn');
  const lenses = els<HTMLElement>('#fe-lenses .fe-lens');
  // The lens itself switches at once; the bar's look (which button is wide and
  // lit) goes through `paint`, so a switch can hand it to a view transition.
  // A lens switched off in Settings is not offered on the rail, but one asked for
  // by name (Ask from a menu, a Home link) still opens when `named` is set.
  const show = (lens: string, paint: (f: () => void) => void = f => f(), quiet = false, named = false) => {
    const usable = btns.filter(b => !b.hidden).map(b => b.dataset.lens!);
    const pick = usable.includes(lens) || (named && btns.some(b => b.dataset.lens === lens)) ? lens : usable.includes('notes') ? 'notes' : usable[0] ?? 'notes';
    for (const b of btns) { const on = b.dataset.lens === pick; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; }
    for (const l of lenses) l.hidden = l.dataset.lens !== pick;
    // The open lens shows its name already; its tooltip would only sit over
    // the lens's first row while the pointer rests where it clicked.
    paint(() => { for (const b of btns) { const on = b.dataset.lens === pick; b.classList.toggle('on', on); b.title = on ? '' : b.dataset.hint ?? ''; b.setAttribute('aria-label', b.dataset.hint ?? ''); } fitBar(); });
    document.dispatchEvent(new CustomEvent('bfb-lens', { detail: pick }));
    // A lens that takes focus does so only when someone opened it, never as a page loads.
    if (!quiet) document.dispatchEvent(new CustomEvent('bfb-lens-open', { detail: pick }));
  };
  // A narrow sidebar first squeezes the closed icons so the open lens keeps
  // its name; only when even that does not fit does the name go.
  function fitBar(): void {
    rail.classList.remove('tight', 'tighter');
    const over = () => rail.scrollWidth > rail.clientWidth + 1;
    if (!over()) return;
    rail.classList.add('tight');
    if (over()) rail.classList.add('tighter');
  }
  new ResizeObserver(fitBar).observe(rail);
  // Each button holds its own highlight and only the open one shows it, so at
  // rest it always fits its button. A switch plays one slide from where the
  // old highlight was; nothing is measured or kept between switches.
  for (const b of btns) b.prepend(Object.assign(document.createElement('span'), { className: 'fe-rail-hl' }));
  const hlRect = () => rail.querySelector('.fe-rail-btn.on .fe-rail-hl')?.getBoundingClientRect();
  const spot = () => btns.filter(b => !b.hidden).sort((a, b) => a.offsetLeft - b.offsetLeft).findIndex(b => b.classList.contains('on'));
  const switchTo = (lens: string) => show(lens, f => {
    const from = hlRect(), was = spot();
    f();
    // Only a lens picked by hand slides in; one shown as a page loads is simply there.
    const now = lenses.find(l => !l.hidden);
    // It comes from the side its icon lies on.
    if (now) { now.style.setProperty('--way', spot() < was ? '-1' : '1'); now.classList.add('entering'); now.addEventListener('animationend', () => now.classList.remove('entering'), { once: true }); }
    const to = hlRect(), hl = rail.querySelector<HTMLElement>('.fe-rail-btn.on .fe-rail-hl');
    if (!from || !to || !hl || !to.width || reduced()) return;
    hl.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})` }, { transform: 'none' }],
      { duration: BASE, easing: EASE });
  });
  app.showLens = (lens, hideHistory) => {
    if (hideHistory !== undefined) el('fe-rail-history').hidden = hideHistory;
    show(lens ?? lensPref.get(), undefined, false, !!lens);
  };
  // Settings changed the lenses' order or which are on: redraw the rail in place.
  app.arrangeLenses = s => {
    for (const l of lensOrder(s)) {
      const b = btns.find(x => x.dataset.lens === l.id);
      if (!b) continue;
      b.hidden = !lensShown(s, l.id);
      rail.append(b);
    }
    const open = btns.find(b => b.classList.contains('on'));
    show(open && !open.hidden ? open.dataset.lens! : lensPref.get(), undefined, true);
  };
  // In a narrow window the sidebar is only its rail; picking a lens opens it
  // over the page, and picking it again, Esc or a click outside closes it.
  const side = el('fe-side');
  const narrow = () => matchMedia('(max-width: 520px)').matches;
  const closeOverlay = () => side.classList.remove('open');
  // Open a lens from its bar button and remember it.
  const pick = (b: HTMLElement) => { lensPref.set(b.dataset.lens!); switchTo(b.dataset.lens!); };
  rail.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('.fe-rail-btn');
    if (!b) return;
    if (narrow()) side.classList.toggle('open', !(b.classList.contains('on') && side.classList.contains('open')));
    pick(b);
  });
  dismissOutside(side, () => side.classList.contains('open'), closeOverlay);
  // Esc (area-leave) closes it too.
  app.closeSideOverlay = () => { const was = side.classList.contains('open'); closeOverlay(); return was; };
  const step = (dir: 1 | -1) => {
    const usable = btns.filter(b => !b.hidden);
    const i = usable.findIndex(b => b.classList.contains('on'));
    pick(usable[(i + dir + usable.length) % usable.length]);
  };
  // The arrow keys move between lenses, and so does the wheel over the bar:
  // one step per mouse notch, and one per trackpad swipe, which arrives as a
  // stream of small deltas and counts as one gesture until it pauses.
  rovingFocus(rail, '.fe-rail-btn', { axis: 'both', onMove: pick });
  let wheelAt = 0, steppedAt = 0;
  rail.addEventListener('wheel', e => {
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (!d) return;
    e.preventDefault();
    const notch = e.deltaMode !== 0 || Math.abs(d) >= 40;
    const quiet = e.timeStamp - wheelAt;
    wheelAt = e.timeStamp;
    if (notch ? e.timeStamp - steppedAt < 120 : quiet < 220) return;
    steppedAt = e.timeStamp;
    step(d > 0 ? 1 : -1);
  }, { passive: false });
  // Saved and Notes use one search box and one tag row, moved to whichever of
  // the two is open: the box sits right of that lens's buttons, the tags below.
  // initSidebar empties the box on the move so a query never follows you across.
  const box = document.querySelector<HTMLElement>('.fe-lens-box');
  const tagRow = document.getElementById('fe-lens-tags');
  document.addEventListener('bfb-lens', e => {
    const lens = (e as CustomEvent).detail;
    const tools = document.querySelector(`#fe-lens-${lens} .fe-lens-tools`);
    if (!box || !tagRow || !tools || (lens !== 'saved' && lens !== 'notes')) return;
    tools.append(box);
    tools.after(tagRow);
    const colourRow = document.getElementById('fe-lens-colours');
    if (colourRow) tagRow.after(colourRow);   // the colour row follows the tag row
  });
  lensPref.onChange(() => show(lensPref.get(), undefined, true));
  show(lensPref.get(), undefined, true);
  keepLensScroll(() => lensPref.get());
}

export function initSidebar(app: App): void {
  const { rawPath, settings, toast } = app;
  initLenses(app);
  foldSections(settings.tooltips !== false);
  const svList = el('fe-sv-list');
  // One box searches whichever of Saved and Notes is open; the other list is whole meanwhile.
  const lensFilter = el<HTMLInputElement>('fe-lens-filter');
  const openLens = () => document.querySelector<HTMLElement>('#fe-rail .fe-rail-btn.on')?.dataset.lens;
  const queryIn = (lens: 'saved' | 'notes') => openLens() === lens ? lensFilter.value.trim() : '';
  // Saved places found by looking inside them, with the name that matched.
  let svHits = new Map<string, string>();
  const card = savedCard(svList, rawPath);
  let dragSrc: HTMLElement | null = null;
  let noteTags: string[] = [];   // filled when notes load; the saved list renders first

  function syncStar(): void {
    const on = getSaved().some(p => samePlace(p.path, rawPath));
    const btn = el('fe-bm-btn');
    btn.classList.toggle('on', on);
    const what = app.fileMode ? 'file' : 'folder';
    btn.title = on ? `Remove this ${what} from Saved` : `Save this ${what}`;
    el('fe-bm-path').setAttribute('fill', on ? 'currentColor' : 'none');
  }
  function refreshSaved(): void {
    card.hide();
    flow(svList, '.fe-pl-item', r => r.dataset.path, () => { svList.innerHTML = renderSavedList(getSaved(), getTags(), rawPath, queryIn('saved'), foldedGroups(), svHits); });
    attachSavedEvents();
    syncStar();
    syncLens();
  }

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
  const foldedGroups = getFoldedGroups;
  app.refreshSaved = refreshSaved;

  // A Saved-row single click navigates, a double-click renames; defer the
  // navigation so the double-click can cancel it and rename instead.
  let clickTimer: ReturnType<typeof setTimeout> | undefined;
  const afterClick = { run(go: () => void) { clearTimeout(clickTimer); clickTimer = setTimeout(go, 250); }, cancel() { clearTimeout(clickTimer); } };
  function attachSavedEvents(): void {
    // A folded tag group stays folded across pages.
    // A filter opens every group on its own; those opens are not the person's.
    els<HTMLDetailsElement>('details.fe-grp', svList).forEach(d => d.querySelector('summary')!.addEventListener('click', e => {
      if ((e.target as Element).closest('.fe-sv-dot')) return;
      e.preventDefault();
      const open = !(foldingTo(d) ?? d.open);
      if (!queryIn('saved')) {
        const folded = foldedGroups();
        if (open) folded.delete(d.dataset.tag!); else folded.add(d.dataset.tag!);
        saveFoldedGroups(folded);
      }
      foldTo(d, open, o => { d.open = o; });
    }));
    els('.fe-rm-btn', svList).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation(); e.preventDefault();
        removeSavedWithUndo(btn.dataset.path!, toast, refreshSaved);
      });
    });
    els('.fe-pl-label', svList).forEach(lbl => {
      lbl.addEventListener('dblclick', e => {
        e.preventDefault(); e.stopPropagation();
        afterClick.cancel();
        const path = lbl.closest<HTMLElement>('.fe-pl-item')!.dataset.path!;
        inlineEdit(lbl, refreshSaved, val => { if (val) saveSaved(renamePlace(getSaved(), path, val)); });
      });
    });
    els('.fe-tag-btn', svList).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation(); e.preventDefault();
        const item = btn.closest<HTMLElement>('.fe-pl-item')!;
        const path = item.dataset.path!;
        openTagsMenu(btn, getSaved().find(p => p.path === path)?.tags ?? [], tags => {
          saveSaved(setTags(getSaved(), path, tags));
          app.refreshSaved();
        });
      });
    });
    els('.fe-clash-btn', svList).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation(); e.preventDefault();
        const key = btn.dataset.key!;
        const menu = document.createElement('div');
        menu.className = 'fe-pmenu fe-clash-menu';
        menu.innerHTML = `<div class="fe-pm-lbl">Keep</div>
          <button class="btn" data-size="sm" data-keep="first" role="menuitem">${UI_ICON.file}The first version</button>
          <button class="btn" data-size="sm" data-keep="second" role="menuitem">${UI_ICON.file}The second version</button>
          <button class="btn" data-size="sm" data-keep="both" role="menuitem">${UI_ICON.copy}Both</button>`;
        let layer: Layer | null = null;
        menu.addEventListener('click', ev => {
          const k = (ev.target as HTMLElement).closest<HTMLElement>('[data-keep]')?.dataset.keep as Keep | undefined;
          if (!k) return;
          layer?.close('pick');
          void settleSave(key, k).then(() => toast('Settled'), err => toast(errorText(err, 'Settling the save')));
        });
        layer = openLayer(menu, { kind: 'popover', anchor: btn, role: 'menu', group: 'menu' });
      });
    });
    els('.fe-sv-dot', svList).forEach(dot => {
      dot.addEventListener('click', e => {
        e.stopPropagation(); e.preventDefault();
        saveTags(cycleTagColor(getTags(), dot.dataset.tag!));
        refreshSaved();
      });
    });
    els('.fe-pl-item', svList).forEach(item => {
      item.addEventListener('dragstart', e => {
        dragSrc = item; (e as DragEvent).dataTransfer!.effectAllowed = 'move';
        setTimeout(() => item.classList.add('dragging'), 0);
      });
      item.addEventListener('dragend',  () => item.classList.remove('dragging'));
      item.addEventListener('dragover', e => { e.preventDefault(); item.classList.add('drag-over'); });
      item.addEventListener('dragleave', () => item.classList.remove('drag-over'));
      item.addEventListener('drop', e => {
        e.stopPropagation(); e.preventDefault();
        item.classList.remove('drag-over');
        if (!dragSrc || dragSrc === item) return;
        saveSaved(movePlace(getSaved(), dragSrc.dataset.path!, item.dataset.path!));
        refreshSaved();
      });
    });
  }
  // The keyboard's answer to dragging a row: one place up or down within its list or group.
  const savedSiblings = (row: HTMLElement) => els<HTMLElement>('.fe-pl-item', row.parentElement!).filter(x => x.parentElement === row.parentElement);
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
    const sibs = savedSiblings(row), at = sibs.indexOf(row), next = sibs[at + dir];
    if (!next) { toast(dir > 0 ? 'Already last' : 'Already first'); return; }
    const path = row.dataset.path!;
    saveSaved(movePlace(getSaved(), path, next.dataset.path!));
    refreshSaved();
    els<HTMLElement>('.fe-pl-item', svList).find(i => i.dataset.path === path)?.querySelector<HTMLElement>('.fe-si-link, .fe-si')?.focus();
  };
  function addCurrentFolder(rename: boolean): void {
    const label = rawPath.split('/').filter(Boolean).pop() || '/';
    saveSaved(upsertPlace(getSaved(), { path: rawPath, label }));
    refreshSaved();
    toast('Saved');
    if (!rename) return;
    const fresh = els('.fe-pl-item', svList).find(i => samePlace(i.dataset.path!, rawPath));
    const lbl = fresh?.querySelector<HTMLElement>('.fe-pl-label');
    if (lbl) lbl.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
  }
  el('fe-sv-add').addEventListener('click', () => addCurrentFolder(true));
  el('fe-bm-btn').addEventListener('click', () => {
    if (getSaved().some(p => samePlace(p.path, rawPath))) removeSavedWithUndo(rawPath, toast, refreshSaved);
    else addCurrentFolder(false);
  });
  attachSavedEvents();
  syncStar();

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
    list: ntList, toast, root: notesRoot, all: () => allNotes, set: next => { allNotes = next; }, shown: () => shownNotes(),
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
    attachNoteEvents(root);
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
    svHits = new Map(); bodyHits = new Map();
    refreshSaved();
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
        if (current()) { svHits = found; refreshSaved(); }
        return;
      }
      const hits = await notes.search(root, q).catch(() => []);   // a host without search: titles and tags still filter
      if (current()) { bodyHits = new Map(hits.map(h => [h.rel, h.line])); renderNotes(root); }
    }, 250);
  }
  lensFilter.addEventListener('input', applyLensFilter);
  for (const list of [svList, ntList]) list.addEventListener('click', e => {
    const a = (e.target as Element).closest<HTMLElement>('.empty [data-a]')?.dataset.a;
    if (a === 'clear') { lensFilter.value = ''; applyLensFilter(); lensFilter.focus(); }
    else if (a === 'retry') refreshNotes();
  });
  lensFilter.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); lensFilter.value = ''; applyLensFilter(); lensFilter.blur(); }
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
        ? emptyHtml('failed', 'Notes host not installed', { inline: true, hint: errorText(err) })
        : emptyHtml('failed', 'Notes could not be listed', { inline: true, hint: errorText(err), actions: [{ a: 'retry', label: 'Try again', title: 'List the notes again' }] });
    });
  }
  app.refreshNotes = refreshNotes;
  function attachNoteEvents(root: string): void {
    els('.fe-nt-item', ntList).forEach(item => {
      const rel = item.dataset.rel!;
      item.querySelector<HTMLElement>('.fe-si-link')!.addEventListener('click', e => {
        if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;   // the shell's gestures take those
        e.preventDefault();
        if (e.detail > 1) return;   // a double-click renames; ignore the second click
        // Defer the editor open so a double-click can cancel it and rename.
        afterClick.run(() => acts.open(root, rel));
      });
      item.addEventListener('contextmenu', e => {
        e.preventDefault();
        openNtMenu(root, item, e.clientX, e.clientY);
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
        app.strip.go(notePath(root, rel));
      });
    });
  }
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
      if (host.id !== 'fe-side' || a.closest('#fe-nt-list') || isViewPath(path)) return;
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
