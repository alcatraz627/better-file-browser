// The sidebar: the Saved list (star or + adds, tags group, drag reorders,
// a filter box), the Notes list from the Settings folder, and the bookmark
// gestures shared by sidebar rows, crumbs and the crumb dropdown.
import { lensOrder, lensShown } from './lens-list';
import type { App } from './app';
import type { NotesError } from './notes';
import { el, els } from './el';
import { esc, copyToClipboard, midHtml, fileHref, whenText, fileBase, isFileUrl } from './utils';
import { copyLink, onPhone } from './phone';
import { runOpenWith } from './open-with';
import { PI, DISCLOSE } from './icons';
import { UI_ICON } from './control-icons';
import { getSaved, saveSaved, removeSavedWithUndo, getTags, saveTags, saveSettings, getFoldedGroups, saveFoldedGroups, homeDir, textPref, setPref, flagPref, keptNotesList, keepNotesList, jsonPref, SAVED_KEY, TAGS_KEY } from './storage';
import { kvGet, onKvChange } from './kv';
import { samePlace, upsertPlace, removePlace, renamePlace, movePlace, setTags, cycleTagColor, isWebPath } from './places';
import { renderSavedList } from './render';
import { describeSync } from './sync-state';
import { startSavedSync, savedWhere, onSavedWhere, enableSavedFolder, restoreBackup, settleSave } from './saved-sync';
import type { Keep } from './notefmt';
import { whenShort, openTagsMenu } from './note-meta-ui';
import { notes, NOTE_COLORS, duplicateText, clipboardNote, splitNote, reminderState, isExpired, noteTitle, slugForTitle, retitle, nameIsId, sharedOrder, filterNotes, colorName, readProps, applyChange, changedKeys, frontmatterDrift, arrangeWrites, setPos, setPinned, type NoteMeta, type TrashedNote } from './notes';
import { openPropsMenu } from './note-meta-ui';
import { openNote, editingRel, settleNote, type NoteActions } from './preview';
import { isViewPath } from './find';
import { fetchFileText } from './file-fetch';
import { parseListing } from './parse';
import { foldTo, flow, reduced, BASE, EASE } from './motion';
import { addPaletteSource } from './commands';
import { dismissOutside, openLayer, raise, rovingFocus, type Layer } from './layer';
import { emptyHtml, CLEAR } from './empty-state';
import { errorText } from './errors';

/** Notes deleted on another device that the person chose to hide from the deleted list (they stay in git). */
const hiddenHistory = jsonPref<string[]>('bfb-trash-hidden-v1', [], v => Array.isArray(v));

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
  const collapsedPref = setPref('bfb-sidebar-collapsed-v1');
  const sections = els<HTMLElement>('#fe-side .fe-sec[data-collapse]');
  const collapsed = (): Set<string> => collapsedPref.get();
  const applyCollapsed = (keys: Set<string>): void => {
    for (const section of sections) {
      const key = section.dataset.collapse!;
      const isCollapsed = keys.has(key);
      section.classList.toggle('fe-collapsed', isCollapsed);
      const toggle = section.querySelector<HTMLButtonElement>('.fe-sh-collapse')!;
      const label = toggle.dataset.label!;
      toggle.setAttribute('aria-expanded', String(!isCollapsed));
      toggle.setAttribute('aria-label', `${isCollapsed ? 'Expand' : 'Collapse'} ${label}`);
      if (settings.tooltips !== false) toggle.title = `${isCollapsed ? 'Expand' : 'Collapse'} ${label}`;
      else toggle.removeAttribute('title');
    }
  };
  for (const section of sections) {
    const header = section.querySelector<HTMLElement>(':scope > .fe-sh')!;
    const labelNode = header.querySelector<HTMLElement>('.fe-sh-label')!;
    const label = labelNode.textContent!.trim();
    const key = section.dataset.collapse!;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'fe-sh-collapse';
    toggle.id = `fe-sec-toggle-${key}`;
    toggle.dataset.label = label;
    toggle.innerHTML = DISCLOSE;
    toggle.append(labelNode);
    toggle.addEventListener('click', () => {
      const keys = collapsed();
      if (section.classList.contains('fe-collapsed')) keys.delete(key); else keys.add(key);
      // The choice is saved at once; only the look waits for the fold to finish.
      collapsedPref.set(keys);
      toggle.setAttribute('aria-expanded', String(!keys.has(key)));   // the chevron turns as the fold starts
      foldTo(section, () => { section.classList.toggle('fe-collapsed'); }, () => applyCollapsed(keys));
    });
    header.prepend(toggle);
  }
  applyCollapsed(collapsed());
  collapsedPref.onChange(() => applyCollapsed(collapsed()));
  const svList = el('fe-sv-list');
  const svFilter = el<HTMLInputElement>('fe-sv-filter');
  // Saved places found by looking inside them, with the name that matched.
  let svHits = new Map<string, string>();
  // Resting on a saved row shows a card with its path and tags. It sits over
  // the listing, so it takes no clicks: the pointer passes through it to the
  // row underneath, and it goes away once the pointer leaves the list.
  const card = document.createElement('div');
  card.id = 'fe-sv-card';
  card.hidden = true;
  el('fe').append(card);
  let cardTimer: ReturnType<typeof setTimeout> | null = null, cardFor: HTMLElement | null = null;
  function hideCard(): void {
    if (cardTimer) { clearTimeout(cardTimer); cardTimer = null; }
    card.hidden = true; cardFor = null;
  }
  function showCard(item: HTMLElement): void {
    const p = getSaved().find(x => x.path === item.dataset.path);
    if (!p) return;
    const colour = new Map(getTags().map(t => [t.name, t.color]));
    const home = homeDir(rawPath);
    const where = isViewPath(p.path) ? 'Saved view in ' + p.path.split('#')[0] : p.path;
    card.innerHTML = `<b>${esc(p.label || where)}</b><span class="fe-svc-path">${esc(home && where.startsWith(home) ? '~' + where.slice(home.length) : where)}</span>`
      + ((p.tags ?? []).length ? `<span class="fe-svc-tags">${p.tags!.map(t => `<span class="chip fe-lens-tag" data-size="sm"><i style="--dot:${esc(colour.get(t) ?? '#8b949e')}"></i>${esc(t)}</span>`).join('')}</span>` : '')
      + `<span class="fe-svc-hint">Double-click to rename · drag to reorder</span>`;
    const r = item.getBoundingClientRect();
    card.hidden = false;
    raise(card);
    const h = card.offsetHeight, w = card.offsetWidth;
    // Beside the sidebar, level with the row, so it never covers the rows a
    // person moves on to; below the row only when the window is too narrow.
    const sideRight = el('fe-side').getBoundingClientRect().right;
    if (sideRight + 8 + w <= innerWidth - 8) {
      card.style.left = `${Math.round(sideRight + 8)}px`;
      card.style.top = `${Math.round(Math.max(8, Math.min(r.top - 4, innerHeight - h - 8)))}px`;
    } else {
      card.style.left = `${Math.round(r.left + 24)}px`;
      card.style.top = `${Math.round(r.bottom + h + 8 > innerHeight ? r.top - h - 4 : r.bottom + 4)}px`;
    }
    cardFor = item;
  }
  svList.addEventListener('pointerover', e => {
    const item = (e.target as Element).closest<HTMLElement>('.fe-pl-item');
    if (item === cardFor) { if (cardTimer) { clearTimeout(cardTimer); cardTimer = null; } return; }
    if (cardTimer) clearTimeout(cardTimer);
    if (!item || item.classList.contains('dragging') || item.querySelector('.editing')) { cardTimer = setTimeout(hideCard, 150); return; }
    cardTimer = setTimeout(() => { cardTimer = null; hideCard(); showCard(item); }, card.hidden ? 450 : 120);
  });
  svList.addEventListener('pointerleave', () => { if (cardTimer) clearTimeout(cardTimer); cardTimer = setTimeout(hideCard, 200); });
  svList.addEventListener('scroll', hideCard, true);
  svList.addEventListener('pointerdown', hideCard);
  svList.addEventListener('dragstart', hideCard);

  let dragSrc: HTMLElement | null = null;
  // What the lens filter and tag row need from the notes list, filled when
  // notes load; declared here because the saved list renders first.
  const lensNotes = { count: 0, tags: [] as string[] };

  function syncStar(): void {
    const on = getSaved().some(p => samePlace(p.path, rawPath));
    const btn = el('fe-bm-btn');
    btn.classList.toggle('on', on);
    const what = app.fileMode ? 'file' : 'folder';
    btn.title = on ? `Remove this ${what} from Saved` : `Save this ${what} (sidebar)`;
    el('fe-bm-path').setAttribute('fill', on ? 'currentColor' : 'none');
  }
  function refreshSaved(): void {
    hideCard();
    flow(svList, '.fe-pl-item', r => r.dataset.path, () => { svList.innerHTML = renderSavedList(getSaved(), getTags(), rawPath, svFilter.value, foldedGroups(), svHits); });
    attachSavedEvents();
    syncStar();
    syncLens();
  }

  // One filter and one tag row, in whichever of Saved and Notes is open. The
  // box writes into each list's own filter, so Saved keeps its label, path and
  // tag match and Notes keeps its tag and full-text search. It shows only once
  // the open lens holds more than eight rows, or while it has text, and the
  // tag row offers only that lens's tags.
  const openLens = () => document.querySelector<HTMLElement>('#fe-rail .fe-rail-btn.on')?.dataset.lens;
  function syncLens(): void {
    const box = document.getElementById('fe-lens-filter') as HTMLInputElement | null;
    const row = document.getElementById('fe-lens-tags');
    if (!box || !row) return;
    const inNotes = openLens() === 'notes';
    const colour = new Map(getTags().map(t => [t.name, t.color]));
    const names = [...new Set(inNotes ? lensNotes.tags : getSaved().flatMap(p => p.tags ?? []))].sort();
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
  svFilter.addEventListener('input', refreshSaved);
  svFilter.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); svFilter.value = ''; refreshSaved(); svFilter.blur(); }
  });

  // Inline edit of a label or a tag list: contentEditable on the span,
  // Enter saves, Esc restores, blur saves.
  function inlineEdit(target: HTMLElement, onSave: (val: string) => void, onCancel?: () => void): void {
    const orig = target.textContent || '';
    target.contentEditable = 'true';
    target.classList.add('editing');
    target.focus();
    const range = document.createRange(); range.selectNodeContents(target);
    const sel = window.getSelection(); sel?.removeAllRanges(); sel?.addRange(range);
    let done = false;
    const finish = (save: boolean) => {
      if (done) return; done = true;
      const val = (target.textContent || '').trim();
      target.contentEditable = 'false'; target.classList.remove('editing');
      if (save && val !== orig) onSave(val); else onCancel?.();
      refreshSaved();
    };
    // Finishing by key leaves the row in focus, redrawn or not, so the next key acts on that row.
    const holder = target.closest<HTMLElement>('[data-path],[data-rel]');
    const rowKey = holder?.dataset.path ? `[data-path="${CSS.escape(holder.dataset.path)}"]` : holder?.dataset.rel ? `[data-rel="${CSS.escape(holder.dataset.rel)}"]` : '';
    const backToRow = () => setTimeout(() => {
      const on = document.activeElement;
      if (rowKey && (!on || on === document.body)) document.querySelector<HTMLElement>(`#fe-lenses ${rowKey} .fe-si-link, #fe-lenses ${rowKey}.fe-si-link`)?.focus({ preventScroll: true });
    }, 60);
    target.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); finish(true); backToRow(); }
      else if (e.key === 'Escape') { e.preventDefault(); target.textContent = orig; finish(false); backToRow(); }
      e.stopPropagation();
    });
    target.addEventListener('blur', () => finish(true), { once: true });
  }
  // A Saved-row single click navigates, a double-click renames; defer the
  // navigation so the double-click can cancel it and rename instead.
  let clickTimer: ReturnType<typeof setTimeout> | null = null;
  function attachSavedEvents(): void {
    // A folded tag group stays folded across pages.
    // A filter opens every group on its own; those opens are not the person's.
    els<HTMLDetailsElement>('details.fe-grp', svList).forEach(d => d.querySelector('summary')!.addEventListener('click', e => {
      if ((e.target as Element).closest('.fe-sv-dot')) return;
      e.preventDefault();
      if (!svFilter.value.trim()) {
        const folded = foldedGroups();
        if (d.open) folded.add(d.dataset.tag!); else folded.delete(d.dataset.tag!);
        saveFoldedGroups(folded);
      }
      foldTo(d, () => { d.open = !d.open; });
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
        if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
        const path = lbl.closest<HTMLElement>('.fe-pl-item')!.dataset.path!;
        inlineEdit(lbl, val => { if (val) saveSaved(renamePlace(getSaved(), path, val)); });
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
  app.canMoveRow = row => row.classList.contains('fe-pl-item') ? !svFilter.value.trim() : row.classList.contains('fe-nt-item') ? row.draggable : false;
  app.moveRow = (row, dir) => {
    if (row.classList.contains('fe-nt-item')) {
      const root = notesRoot(), rel = row.dataset.rel!, pinned = row.classList.contains('pinned');
      const group = allNotes.filter(n => !!n.pinned === pinned), at = group.findIndex(n => n.rel === rel);
      const next = group[at + dir];
      if (!root || at < 0) return;
      if (!next) { toast(dir > 0 ? 'Already last' : 'Already first'); return; }
      dropNote(root, rel, pinned, next.rel, dir > 0);
      els<HTMLElement>('.fe-nt-item', ntList).find(i => i.dataset.rel === rel)?.querySelector<HTMLElement>('.fe-si-link')?.focus();
      return;
    }
    const sibs = savedSiblings(row), at = sibs.indexOf(row), next = sibs[at + dir];
    if (!next) { toast(dir > 0 ? 'Already last' : 'Already first'); return; }
    const path = row.dataset.path!;
    // A place with several tags shows once per tag group; the redraw replaces
    // every row, so the moved one is found again by which of its copies it was.
    const copy = els<HTMLElement>('.fe-pl-item', svList).filter(i => i.dataset.path === path).indexOf(row);
    saveSaved(movePlace(getSaved(), path, next.dataset.path!));
    refreshSaved();
    els<HTMLElement>('.fe-pl-item', svList).filter(i => i.dataset.path === path)[Math.max(0, copy)]?.querySelector<HTMLElement>('.fe-si-link, .fe-si')?.focus();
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
  function notesRoot(): string { return (settings.notesRoot || '').replace(/\/$/, ''); }
  const ntFilter = el<HTMLInputElement>('fe-nt-filter');
  let allNotes: NoteMeta[] = [];
  // Dragging a note places it in its group, and dropping it in the other group
  // (or on the pin zone that shows while nothing is pinned) pins or unpins it.
  // The list moves at once; the order keys reach the files after.
  let ntDrag: string | null = null;
  const clearDropMarks = () => els('.drop-before, .drop-after, .drop-in', ntList).forEach(x => x.classList.remove('drop-before', 'drop-after', 'drop-in'));
  function dropNote(root: string, rel: string, toPinned: boolean, beforeRel: string | null, after: boolean): void {
    const src = allNotes.find(n => n.rel === rel);
    if (!src) return;
    const group = allNotes.filter(n => !!n.pinned === toPinned && n.rel !== rel);
    const t = beforeRel ? group.findIndex(n => n.rel === beforeRel) : -1;
    const order = [...group];
    order.splice(t < 0 ? 0 : t + (after ? 1 : 0), 0, src);
    const writes = arrangeWrites(order, rel);
    const pinChange = !!src.pinned !== toPinned;
    if (!pinChange && order.every((n, i) => n === allNotes.filter(m => !!m.pinned === toPinned)[i])) return;
    allNotes = sharedOrder(allNotes.map(n => {
      const pos = writes.get(n.rel);
      return pos || (n.rel === rel && pinChange) ? { ...n, ...(pos ? { pos } : {}), ...(n.rel === rel ? { pinned: toPinned } : {}) } : n;
    }));
    renderNotes(root);
    if (pinChange) toast(toPinned ? 'Pinned' : 'Unpinned');
    const rels = [...new Set([...writes.keys(), ...(pinChange ? [rel] : [])])];
    arranging++;
    // Moves write one after another, so a second quick move reads what the first wrote.
    arrangeChain = arrangeChain.then(async () => {
      for (const r of rels) {
        const cur = await notes.read(root, r);
        let next = cur.text;
        if (writes.has(r)) next = setPos(next, writes.get(r)!);
        if (r === rel && pinChange) next = setPinned(next, toPinned);
        if (frontmatterDrift(cur.text, next, ['pos', 'pinned']).length) throw new Error('that would change other properties');
        await notes.write(root, r, next, cur.mtime);
      }
    }).catch(err => { toast(errorText(err, 'Saving the new order')); })
      .finally(() => { if (--arranging === 0) refreshNotes(); });
  }
  let arrangeChain: Promise<void> = Promise.resolve();
  // While a drop's files are being written, a listing would see half the new
  // order and jump a note back; refreshes wait until the last write lands.
  let arranging = 0;
  ntList.addEventListener('dragstart', e => {
    const item = (e.target as Element).closest<HTMLElement>('.fe-nt-item[draggable="true"]');
    if (!item) return;
    ntDrag = item.dataset.rel!;
    e.dataTransfer!.effectAllowed = 'move';
    e.dataTransfer!.setData('text/plain', ntDrag);
    setTimeout(() => item.classList.add('dragging'), 0);
    if (!ntList.querySelector('.fe-nt-grp[data-grp="pinned"]')) {
      ntList.insertAdjacentHTML('afterbegin', `<div class="fe-nt-pinzone"><span class="fe-nt-grp-pin">${UI_ICON.pin}</span><span>Drop here to pin</span></div>`);
    }
  });
  ntList.addEventListener('dragend', () => {
    ntDrag = null;
    clearDropMarks();
    els('.dragging', ntList).forEach(x => x.classList.remove('dragging'));
    ntList.querySelector('.fe-nt-pinzone')?.remove();
  });
  // Where a drop would land: the upper half of a row puts the note above it, the
  // lower half below it; a group header or the pin zone puts it at the top.
  const dropAt = (e: DragEvent) => {
    const t = e.target as Element;
    const row = t.closest<HTMLElement>('.fe-nt-item');
    if (row) { const r = row.getBoundingClientRect(); return { el: row, rel: row.dataset.rel!, pinned: row.classList.contains('pinned'), after: e.clientY > r.top + r.height / 2 }; }
    const head = t.closest<HTMLElement>('.fe-nt-grp, .fe-nt-pinzone');
    if (head) return { el: head, rel: null, pinned: head.classList.contains('fe-nt-pinzone') || head.dataset.grp === 'pinned', after: false };
    return null;
  };
  ntList.addEventListener('dragover', e => {
    if (!ntDrag) return;
    const at = dropAt(e);
    clearDropMarks();
    if (!at || at.rel === ntDrag) return;
    e.preventDefault();
    e.dataTransfer!.dropEffect = 'move';
    at.el.classList.add(at.rel ? (at.after ? 'drop-after' : 'drop-before') : 'drop-in');
  });
  ntList.addEventListener('drop', e => {
    if (!ntDrag) return;
    e.preventDefault();
    const at = dropAt(e), rel = ntDrag;
    ntDrag = null;
    clearDropMarks();
    ntList.querySelector('.fe-nt-pinzone')?.remove();
    if (at && at.rel !== rel) dropNote(notesRoot(), rel, at.pinned, at.rel, at.after);
  });
  // Lanes the owner did not write start folded; the set below keeps whichever groups were flipped from their start.
  const LANES_FOLDED = new Set(['agents', 'expired']);
  const noteFoldsPref = setPref('bfb-notes-folded-v1');
  const noteFolds = (): Set<string> => noteFoldsPref.get();
  ntList.addEventListener('click', e => {
    const g = (e.target as Element).closest<HTMLElement>('.fe-nt-grp');
    if (!g) return;
    const body = g.nextElementSibling as HTMLElement;
    const folds = noteFolds(), key = g.dataset.grp!;
    if (folds.has(key)) folds.delete(key); else folds.add(key);
    const open = LANES_FOLDED.has(key) ? folds.has(key) : !folds.has(key);
    g.setAttribute('aria-expanded', String(open));
    g.title = `${open ? 'Fold' : 'Show'} ${g.dataset.label}`;
    noteFoldsPref.set(folds);
    foldTo(body, () => { body.hidden = !body.hidden; });
  });
  // Notes whose text (not just title or tags) holds every word typed, with the
  // first matching line; filled a moment after typing stops.
  let bodyHits = new Map<string, string>();
  const shownNotes = () => {
    const byMeta = filterNotes(allNotes, ntFilter.value);
    return [...byMeta, ...allNotes.filter(n => bodyHits.has(n.rel) && !byMeta.includes(n))];
  };
  // The Trash view takes the list's place: what .trash holds, each note with a Restore button.
  let trashOpen = false;
  let trashed: TrashedNote[] = [];
  const trashBtn = el<HTMLButtonElement>('fe-nt-trash');
  function renderTrash(root: string): void {
    ntHint.textContent = `Trash: ${trashed.length} deleted note${trashed.length !== 1 ? 's' : ''} in ${root}/.trash`;
    const head = `<div class="sect fe-nt-trash-head" data-level="group">${UI_ICON.trash}Trash<span class="fe-grp-n">${trashed.length}</span></div>`;
    ntList.innerHTML = head + (trashed.length ? trashed.map(t => `
      <div class="row fe-bm-item fe-nt-trashed" data-trashed="${esc(t.trashed)}">
        <span class="fe-si-link" title="${esc(t.name)}">${PI.docs ?? PI.folder}<span class="fe-nt-main"><span class="fe-nt-label">${midHtml(t.title || noteTitle(t.name))}</span><span class="fe-nt-when">Deleted ${t.history ? 'elsewhere ' : ''}${esc(whenText(t.deleted))}</span></span></span>
        <button class="btn fe-nt-restore" data-size="sm" data-trashed="${esc(t.trashed)}" title="Put this note back in the notes folder" aria-label="Restore ${esc(t.title || noteTitle(t.name))}">${UI_ICON.reset}<span>Restore</span></button>
        <button class="btn fe-nt-purge" data-icon data-size="sm" data-tone="danger" data-trashed="${esc(t.trashed)}" title="${t.history ? 'Hide this note from the list (it stays in the folder history)' : 'Remove this note for good (it goes to the macOS Trash)'}" aria-label="Remove ${esc(t.title || noteTitle(t.name))} for good">${UI_ICON.close}</button>
      </div>`).join('')
      : emptyHtml('empty', 'The trash is empty', { inline: true, hint: 'Deleted notes wait here until you restore them' }));
  }
  function showTrash(root: string, on: boolean): void {
    trashOpen = on;
    trashBtn.classList.toggle('on', on);
    el('fe-lens-notes').classList.toggle('trashing', on);
    trashBtn.setAttribute('aria-pressed', String(on));
    trashBtn.title = on ? 'Back to the notes' : 'Trash: notes you deleted';
    if (!on) { refreshNotes(); return; }
    notes.trashList(root).then(list => { const hide = hiddenHistory.get(); trashed = list.filter(t => !(t.history && hide.includes(t.trashed))); if (trashOpen) renderTrash(root); })
      .catch((err: NotesError) => toast(errorText(err, 'Listing the trash')));
  }
  trashBtn.addEventListener('click', () => { const root = notesRoot(); if (root) showTrash(root, !trashOpen); });
  ntList.addEventListener('click', e => {
    const p = (e.target as Element).closest<HTMLElement>('.fe-nt-purge');
    if (p) {
      const root = notesRoot(), item = trashed.find(t => t.trashed === p.dataset.trashed);
      if (!root || !item) return;
      const gone = () => { trashed = trashed.filter(t => t !== item); if (trashOpen) renderTrash(root); };
      if (item.history) {
        // A note deleted on another device lives in the folder's git history: removing it only hides it here.
        hiddenHistory.set([...hiddenHistory.get(), item.trashed]); gone(); toast('Hidden from the list');
      } else {
        notes.purge(root, item.trashed).then(() => { gone(); toast('Removed. It is in the macOS Trash if you change your mind'); })
          .catch((err: NotesError) => toast(errorText(err, 'Removing the note')));
      }
      return;
    }
    const b = (e.target as Element).closest<HTMLElement>('.fe-nt-restore');
    if (!b) return;
    const root = notesRoot(), item = trashed.find(t => t.trashed === b.dataset.trashed);
    if (!root || !item) return;
    notes.restore(root, item.trashed).then(r => {
      trashed = trashed.filter(t => t !== item);
      if (trashOpen) renderTrash(root);
      refreshNotes();
      toast(`Restored ${item.title || noteTitle(r.rel)}`);
    }).catch((err: NotesError) => toast(errorText(err, 'Restoring the note')));
  });
  function renderNotes(root: string): void {
    if (trashOpen) return;   // the list is hidden behind the Trash view; leaving it redraws
    // A refresh landing while a title is being renamed would replace the box
    // under the cursor; the rename re-renders the list itself when it ends.
    if (ntList.querySelector('.fe-nt-label.editing') || ntDrag) return;
    keepNotes(root, allNotes);   // the next page starts from the list as drawn here, drags and pins included
    // A filtered list shows only some of a group, so a drop there has no clear place; drag only unfiltered.
    const filtering = !!ntFilter.value.trim();
    lensNotes.count = allNotes.length;
    lensNotes.tags = [...new Set(allNotes.flatMap(n => n.tags ?? []))];
    syncLens();
    const shown = shownNotes();
    ntHint.textContent = ntFilter.value.trim()
      ? `${shown.length} of ${allNotes.length} notes in ${root}`
      : `${allNotes.length} note${allNotes.length !== 1 ? 's' : ''} in ${root}`;
    const row = (n: NoteMeta) => {
      const c = colorName(n.color);
      return `
          <div class="row fe-bm-item fe-nt-item${n.pinned ? ' pinned' : ''}${c ? ' coloured' : ''}${(n.tags ?? []).length || n.agent || n.url || n.remindAt ? ' two' : ''}" data-rel="${esc(n.rel)}"${c ? ` style="--c:var(--nc-${c})"` : ''}${filtering ? '' : ' draggable="true"'}>
            ${filtering ? '' : `<span class="fe-drag-h" aria-hidden="true">${PI.drag}</span>`}
            <a href="${esc(fileHref(root + '/' + n.rel))}" class="fe-si-link" title="${esc(n.rel)}">
              ${PI.docs ?? PI.folder}${noteRowText(n)}${bodyHits.has(n.rel) ? `<span class="fe-nt-hit" title="${esc(bodyHits.get(n.rel)!)}">${esc(bodyHits.get(n.rel)!)}</span>` : ''}
            </a>
            <span class="fe-nt-acts">
              <button class="btn fe-nt-props" data-icon data-size="sm" data-rel="${esc(n.rel)}" title="Colour, pin and tags" aria-label="Colour, pin and tags for ${esc(n.title || noteTitle(n.rel))}">${UI_ICON.palette}</button>
              <button class="btn fe-nt-tab" data-icon data-size="sm" data-rel="${esc(n.rel)}" title="Open in a page tab" aria-label="Open ${esc(n.title || noteTitle(n.rel))} in a page tab">${UI_ICON.tab}</button>
              <button class="btn fe-rm-btn" data-icon data-size="sm" data-tone="danger" data-rel="${esc(n.rel)}" title="Move to .trash" aria-label="Move ${esc(n.title || noteTitle(n.rel))} to .trash">${UI_ICON.trash}</button>
            </span>
          </div>`;
    };
    // With any pinned note in view the list splits into Pinned and All notes,
    // each folding on its header; with none it is one plain list.
    // Agents' notes and expired ones sit in their own lanes, folded until opened (a pinned note stays in Pinned).
    const pinned = shown.filter(n => n.pinned);
    const lane = (n: NoteMeta) => !n.pinned && (n.agent ? 'agents' : isExpired(n) ? 'expired' : '');
    const agents = shown.filter(n => lane(n) === 'agents'), expired = shown.filter(n => lane(n) === 'expired');
    const rest = shown.filter(n => !n.pinned && !lane(n));
    const folded = noteFolds();
    const group = (key: string, label: string, list: NoteMeta[]) => {
      // The folds set holds the groups the person flipped from their start: lanes start folded, the rest start open.
      const open = (LANES_FOLDED.has(key) ? folded.has(key) : !folded.has(key)) || !!ntFilter.value.trim();
      return `<button type="button" class="sect fe-nt-grp" data-level="group" data-grp="${key}" data-label="${esc(label.toLowerCase())}" aria-expanded="${open}" title="${open ? 'Fold' : 'Show'} ${esc(label.toLowerCase())}">`
        + `${DISCLOSE}${key === 'pinned' ? `<span class="fe-nt-grp-pin">${UI_ICON.pin}</span>` : ''}${label}<span class="fe-grp-n">${list.length}</span></button>`
        + `<div class="fe-nt-gbody"${open ? '' : ' hidden'}>${list.map(row).join('')}</div>`;
    };
    // A redraw while the keyboard is on a row must not drop it.
    const heldRel = (document.activeElement as HTMLElement | null)?.matches('.fe-si-link') ? (document.activeElement as HTMLElement).closest<HTMLElement>('.fe-nt-item')?.dataset.rel : undefined;
    flow(ntList, '.fe-nt-item', r => r.dataset.rel, () => { ntList.innerHTML = shown.length
      ? (pinned.length || agents.length || expired.length
          ? (pinned.length ? group('pinned', 'Pinned', pinned) : '') + (pinned.length || rest.length ? group('all', 'All notes', rest) : '')
            + (agents.length ? group('agents', 'Agents', agents) : '') + (expired.length ? group('expired', 'Expired', expired) : '')
          : shown.map(row).join(''))
      : allNotes.length
        ? emptyHtml('filtered', `No note matches "${ntFilter.value.trim()}"`, { inline: true, actions: [CLEAR] })
        : emptyHtml('empty', 'No notes yet', { inline: true, hintHtml: 'Press <kbd>n</kbd> or + to write one' }); });
    attachNoteEvents(root);
    if (heldRel) els<HTMLElement>('.fe-nt-item', ntList).find(i => i.dataset.rel === heldRel)?.querySelector<HTMLElement>('.fe-si-link')?.focus();
  }
  addPaletteSource(() => {
    const root = notesRoot();
    return root ? allNotes.map(n => ({ title: n.title || noteTitle(n.rel), sub: (n.tags ?? []).map(t => '#' + t).join(' ') || 'note', group: 'Notes', icon: PI.docs,
      run: () => app.strip.go(root + '/' + n.rel), runAlt: () => app.strip.open(root + '/' + n.rel, true) })) : [];
  });
  let searchTimer: ReturnType<typeof setTimeout> | null = null;
  ntFilter.addEventListener('input', () => {
    const root = notesRoot();
    if (!root) return;
    const q = ntFilter.value.trim();
    bodyHits = new Map();
    renderNotes(root);
    if (searchTimer) clearTimeout(searchTimer);
    if (!q || q.startsWith('#') || !deep()) return;
    searchTimer = setTimeout(() => {
      notes.search(root, q).then(hits => {
        if (ntFilter.value.trim() !== q) return;
        bodyHits = new Map(hits.map(h => [h.rel, h.line]));
        renderNotes(root);
      }).catch(() => { /* host without search: titles and tags still filter */ });
    }, 250);
  });
  ntFilter.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); ntFilter.value = ''; ntFilter.dispatchEvent(new Event('input')); ntFilter.blur(); }
  });

  const lensFilter = el<HTMLInputElement>('fe-lens-filter');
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
    svFilter.value = ntFilter.value = lensFilter.value;
    svHits = new Map();
    refreshSaved();
    searchInsideSaved();
    ntFilter.dispatchEvent(new Event('input'));
  };
  // Deep search in Saved reads each saved folder's listing (one level, kept for
  // a minute) and shows the folders holding a name with every typed word.
  const listings = new Map<string, { at: number; names: Promise<string[]> }>();
  const namesIn = (path: string): Promise<string[]> => {
    const hit = listings.get(path);
    if (hit && Date.now() - hit.at < 60_000) return hit.names;
    const href = fileHref(path);
    const names = fetchFileText(href).then(t => parseListing(t, href).map(e => e.name)).catch(() => [] as string[]);
    listings.set(path, { at: Date.now(), names });
    return names;
  };
  let insideTimer: ReturnType<typeof setTimeout> | null = null;
  function searchInsideSaved(): void {
    if (insideTimer) clearTimeout(insideTimer);
    const q = svFilter.value.trim().toLowerCase();
    if (!q || q.startsWith('#') || !deep()) return;
    const words = q.split(/\s+/);
    insideTimer = setTimeout(async () => {
      const found = new Map<string, string>();
      await Promise.all(getSaved().filter(p => p.path.endsWith('/') && !isViewPath(p.path) && !isWebPath(p.path)).map(async p => {
        const name = (await namesIn(p.path)).find(n => words.every(w => n.toLowerCase().includes(w)));
        if (name) found.set(p.path, name);
      }));
      if (svFilter.value.trim().toLowerCase() !== q || !deep()) return;
      svHits = found;
      refreshSaved();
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
    const root = notesRoot();
    if (!root) {
      lensNotes.count = 0; lensNotes.tags = []; syncLens();
      ntHint.textContent = '';
      el<HTMLAnchorElement>('fe-notes-root').removeAttribute('href');
      ntList.innerHTML = emptyHtml('empty', 'Choose a folder to store your notes', { inline: true, actions: [
        { id: 'fe-nt-pick', label: 'Choose folder', title: 'Pick the notes folder in the system chooser', icon: UI_ICON.folderOpen },
        { id: 'fe-nt-setup', label: 'Type it in Settings', title: 'Type the notes folder in Settings' }] });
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
      if (arranging) return;
      const next = sharedOrder(unsorted);
      const same = JSON.stringify(next) === JSON.stringify(allNotes);
      allNotes = next;
      keepNotes(root, next);
      paintSync();
      if (!same || !ntList.querySelector('.fe-nt-item, .fe-empty')) renderNotes(root);
    }).catch((err: NotesError) => {
      ntHint.textContent = errorText(err, 'Listing the notes');
      ntList.innerHTML = err.code === 'unavailable'
        ? emptyHtml('failed', 'Notes host not installed', { inline: true, hint: errorText(err) })
        : emptyHtml('failed', 'Notes could not be listed', { inline: true, hint: errorText(err), actions: [{ a: 'retry', label: 'Try again', title: 'List the notes again' }] });
    });
  }
  app.refreshNotes = refreshNotes;
  function noteRowText(n: NoteMeta): string {
    const colour = new Map(getTags().map(t => [t.name, t.color]));
// The title owns the row: a tag you gave a colour is its dot, every tag's name is on hover and beside it only where a wide sidebar has room.
    const hued = (n.tags ?? []).filter(t => colour.has(t));
    const tags = (n.tags ?? []).length ? `<span class="fe-nt-tags" title="${esc(n.tags!.map(t => '#' + t).join('  '))}">${hued.map(t => `<span class="fe-nt-tag"><i style="--dot:${esc(colour.get(t)!)}"></i><b>${esc(t)}</b></span>`).join('')}</span>` : '';
    const pin = n.pinned ? `<span class="fe-nt-pin" title="Pinned">${UI_ICON.pin}</span>` : '';
    const rs = reminderState(n);
    const marks = [
      n.agent ? `<span class="fe-nt-mark agent" title="By ${esc(n.agent)}">${UI_ICON.ai}</span>` : '',
      rs !== 'none' ? `<span class="fe-nt-mark rem${rs === 'missed' ? ' missed' : ''}" title="${rs === 'missed' ? 'Missed' : 'Reminder'} ${esc(whenShort(n.remindAt!))}${n.remindOn === 'phone' ? ', on the phone' : ''}">${UI_ICON.clock}</span>` : '',
      n.url ? `<span class="fe-nt-mark url" title="${esc(n.url)}">${UI_ICON.link}</span>` : '',
    ].join('');
    const marked = marks ? `<span class="fe-nt-marks">${marks}</span>` : '';
    return `<span class="fe-nt-main"><span class="fe-nt-label" title="${esc(noteName(n))}&#10;Double-click to rename (F2)">${esc(noteName(n))}</span>${tags}${marked}</span>${pin}`;
  }
  const noteName = (n: NoteMeta) => n.title || noteTitle(n.rel);
  const notePath = (root: string, rel: string) => root.replace(/\/$/, '') + '/' + rel;
  // The editor's arrows walk the list as the sidebar shows it, filter included.
  function stepNote(root: string, rel: string, dir: 1 | -1): void {
    const shown = shownNotes();
    const pool = shown.some(n => n.rel === rel) ? shown : allNotes;
    const at = pool.findIndex(n => n.rel === rel);
    const next = at < 0 ? undefined : pool[at + dir];
    if (!next) { toast(dir > 0 ? 'That is the last note' : 'That is the first note'); return; }
    openNoteRel(root, next.rel);
  }
  // Rename keeps the file for a shared-store note (the title is a property) and renames the file otherwise.
  // The list redraws once the disk answers, possibly under a new file name. Until it settles,
  // focus that fell out of the list returns to this note's row, unless the person has moved on.
  function keepFocusOnNote(rel: string): void {
    const until = Date.now() + 1500;
    const tick = () => {
      const on = document.activeElement;
      if (on && on !== document.body && !on.closest('#fe-nt-list')) return;
      if (!on || on === document.body) ntList.querySelector<HTMLElement>(`.fe-nt-item[data-rel="${CSS.escape(rel)}"] .fe-si-link`)?.focus({ preventScroll: true });
      if (Date.now() < until) setTimeout(tick, 100);
    };
    tick();
  }

  function renameNote(root: string, rel: string, reopen: boolean): void {
    const row = els<HTMLElement>('.fe-nt-item', ntList).find(i => i.dataset.rel === rel);
    const label = row?.querySelector<HTMLElement>('.fe-nt-label');
    if (!label) { toast('That note is not in the list. Clear the filter first.'); return; }
    if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
    row!.scrollIntoView({ block: 'nearest' });
    const meta = allNotes.find(n => n.rel === rel);
    label.textContent = meta ? noteName(meta) : noteTitle(rel);   // the box holds the whole title, every line of it
    const back = () => { renderNotes(root); if (reopen) openNoteRel(root, rel); };
    inlineEdit(label, val => {
      // An emptied box means "never mind", not "call it untitled".
      if (!val.trim()) { back(); return; }
      notes.read(root, rel).then(async doc => {
        // Rename puts the title where this note keeps it (its properties
        // block, or else its first line). A note named after its title also
        // takes the new title's file name, moved first so a name already
        // taken changes nothing; a note whose name is its id keeps it.
        const to = nameIsId(rel) ? rel : rel.replace(/[^/]+$/, slugForTitle(val));
        if (to.toLowerCase() !== rel.toLowerCase() && allNotes.some(n => n.rel.toLowerCase() === to.toLowerCase())) {
          toast(`A note named ${to.split('/').pop()} already exists. Pick another title.`);
          back();
          return;
        }
        let now = rel;
        if (to !== rel) { await notes.rename(root, rel, to); now = to; }
        const titled = retitle(doc.text, val);
        if (titled !== null) await notes.write(root, now, titled, doc.mtime);
        refreshNotes();
        if (reopen) openNoteRel(root, now); else keepFocusOnNote(now);
      }).catch((err: NotesError) => toast(errorText(err, 'Renaming the note')));
    }, back);
  }
  async function deleteNote(root: string, rel: string): Promise<void> {
    // Words typed in the last moment go with the note, so Undo brings them back too.
    if (editingRel() === rel) {
      const open = await settleNote();
      if (open && !open.ok) { toast('Not moved: its last words are not saved yet'); return; }
      if (open) { rel = open.rel; open.close(); }
    }
    notes.delete(root, rel).then(r => {
      refreshNotes();
      toast('Moved to .trash', 6000, { label: 'Undo', run: () => {
        notes.restore(root, r.trashed, rel).then(() => { refreshNotes(); toast('Put back'); })
          .catch((err: NotesError) => toast(errorText(err, 'Putting the note back')));
      } });
    }).catch((err: NotesError) => toast(errorText(err, 'Moving the note to .trash')));
  }
  /// A second note with the same words, tags, colour and link, named from its title and opened for editing.
  async function duplicateNote(root: string, rel: string): Promise<void> {
    try {
      const doc = await notes.read(root, rel);
      const text = duplicateText(doc.text);
      const base = slugForTitle(noteTitle(rel, doc.text)).replace(/\.md$/, '');
      for (let n = 1; n < 100; n++) {
        const to = `${base}${n > 1 ? `-${n}` : ''}.md`;
        try { await notes.create(root, to, text); refreshNotes(); toast('Duplicated'); openNoteRel(root, to); return; }
        catch (err) { if ((err as NotesError).code !== 'notes_exists') throw err; }
      }
      toast('Too many copies of this note already');
    } catch (err) { toast(errorText(err as NotesError, 'Duplicating the note')); }
  }
  function openNoteRel(root: string, rel: string): void {
    const actions: NoteActions = {
      step: (r, dir) => stepNote(root, r, dir),
      // The editor's scrim covers the sidebar, so close the editor, rename in the list, then reopen the note.
      rename: r => { void settleNote().then(open => {
        if (open && !open.ok) { toast('Not renamed: its last words are not saved yet'); return; }
        open?.close();
        renameNote(root, open?.rel ?? r, true);
      }); },
      del: r => void deleteNote(root, r),
    };
    notes.read(root, rel).then(doc => openNote(root, doc, refreshNotes, actions))
      .catch((err: NotesError) => toast(errorText(err, 'Opening the note')));
  }
  app.editNoteProps = (rel, anchor) => { const root = notesRoot(); if (root) openProps(root, rel, anchor); };
  function openProps(root: string, rel: string, anchor: HTMLElement): void {
    notes.read(root, rel).then(doc => openPropsMenu(anchor, readProps(rel, doc.text), async c => {
      const cur = await notes.read(root, rel);
      const next = applyChange(cur.text, c);
      if (frontmatterDrift(cur.text, next, changedKeys(c)).length) { toast('Not saved: that would change other properties'); return; }
      try { await notes.write(root, rel, next, cur.mtime); } catch (err) { toast(errorText(err, 'Saving the change')); return; }
      refreshNotes();
      return readProps(rel, next);
    })).catch((err: NotesError) => toast(errorText(err, 'Reading the note')));
  }

  // Right-click menu on a note row; the same actions the keys and the hover buttons carry.
  const ntMenu = document.createElement('div');
  ntMenu.id = 'fe-nt-ctx';
  ntMenu.className = 'fe-ctx';
  let ntLayer: Layer | null = null;
  const closeNtMenu = () => ntLayer?.close('pick');
  function openNtMenu(root: string, item: HTMLElement, x: number, y: number): void {
    const rel = item.dataset.rel!;
    ntMenu.innerHTML = [
      `<div class="row fe-ctx-item" data-act="open">${UI_ICON.files}<span>Open</span><span class="fe-ctx-key">Enter</span></div>`,
      `<div class="row fe-ctx-item" data-act="tab">${UI_ICON.tab}<span>Open in a page tab</span></div>`,
      `<div class="row fe-ctx-item" data-act="rename">${UI_ICON.rename}<span>Rename</span><span class="fe-ctx-key">F2</span></div>`,
      `<div class="row fe-ctx-item" data-act="props">${UI_ICON.palette}<span>Colour, pin and tags</span></div>`,
      `<div class="row fe-ctx-item" data-act="duplicate">${UI_ICON.copy}<span>Duplicate</span></div>`,
      `<div class="fe-ctx-sep"></div>`,
      `<div class="row fe-ctx-item" data-act="send">${UI_ICON.external}<span>Send…</span></div>`,
      `<div class="row fe-ctx-item" data-act="pi">${UI_ICON.tab}<span>Show on the Pi screen</span></div>`,
      `<div class="fe-ctx-sep"></div>`,
      `<div class="row fe-ctx-item" data-act="cp-path">${UI_ICON.copy}<span>Copy path</span></div>`,
      `<div class="row fe-ctx-item" data-act="cp-title">${UI_ICON.copy}<span>Copy title</span></div>`,
      `<div class="row fe-ctx-item" data-act="cp-text">${UI_ICON.copy}<span>Copy text</span></div>`,
      `<div class="row fe-ctx-item" data-act="cp-all">${UI_ICON.copy}<span>Copy title and text</span></div>`,
      `<div class="row fe-ctx-item" data-act="cp-link">${UI_ICON.phone}<span>Copy link</span></div>`,
      ...(onPhone() ? [] : [`<div class="row fe-ctx-item" data-act="ow:finder">${UI_ICON.external}<span>Show in Finder</span></div>`]),
      `<div class="fe-ctx-sep"></div>`,
      `<div class="row fe-ctx-item" data-act="delete">${UI_ICON.trash}<span>Move to .trash</span><span class="fe-ctx-key">Delete</span></div>`,
    ].join('');
    ntMenu.dataset.rel = rel;
    ntMenu.dataset.root = root;
    ntLayer = openLayer(ntMenu, { kind: 'popover', place: 'point', point: { x, y }, origin: item, role: 'menu', group: 'menu' });
  }
  ntMenu.addEventListener('click', e => {
    const item = (e.target as HTMLElement).closest<HTMLElement>('.fe-ctx-item');
    if (!item) return;
    const { rel, root } = ntMenu.dataset as { rel: string; root: string };
    closeNtMenu();
    const row = els<HTMLElement>('.fe-nt-item', ntList).find(i => i.dataset.rel === rel);
    const meta = allNotes.find(n => n.rel === rel);
    switch (item.dataset.act) {
      case 'open': openNoteRel(root, rel); break;
      case 'tab': app.strip.go(notePath(root, rel)); break;
      case 'rename': renameNote(root, rel, false); break;
      case 'props': if (row) openProps(root, rel, row.querySelector<HTMLElement>('.fe-nt-props')!); break;
      case 'cp-path': void copyToClipboard(notePath(root, rel)).then(ok => toast(ok ? 'Copied path' : 'Copy failed')); break;
      case 'cp-title': void copyToClipboard(meta ? noteName(meta) : noteTitle(rel)).then(ok => toast(ok ? 'Copied title' : 'Copy failed')); break;
      case 'cp-link': void copyLink(notePath(root, rel), toast); break;
      case 'cp-text': case 'cp-all': {
        const all = item.dataset.act === 'cp-all';
        void notes.read(root, rel).then(doc => {
          const body = splitNote(doc.text).body.replace(/^\n+/, '').replace(/\s+$/, '');
          const title = meta ? noteName(meta) : noteTitle(rel, doc.text);
          return copyToClipboard(all ? [title, body].filter(Boolean).join('\n\n') : body);
        }).then(ok => toast(ok ? (all ? 'Copied title and text' : 'Copied text') : 'Copy failed'))
          .catch((err: NotesError) => toast(errorText(err, 'Reading the note')));
        break;
      }
      case 'duplicate': void duplicateNote(root, rel); break;
      case 'ow:finder': runOpenWith('ow:finder', notePath(root, rel), [], toast); break;
      case 'pi':
        toast('Sending to the Pi…');
        notes.piShow(root, rel).then(r => toast(r.message)).catch((err: NotesError) => toast(errorText(err, 'Showing on the Pi')));
        break;
      case 'send':
        // One explicit click puts the note's words in the system share menu; nothing here wakes an agent.
        void notes.read(root, rel).then(async doc => {
          const body = splitNote(doc.text).body.replace(/^\n+/, '').replace(/\s+$/, '');
          const title = meta ? noteName(meta) : noteTitle(rel, doc.text);
          const text = [title, body].filter(Boolean).join('\n\n');
          if (typeof navigator.share === 'function') {
            try { await navigator.share({ title, text }); } catch (e) { if ((e as Error).name !== 'AbortError') toast('Sharing failed'); }
          } else toast(await copyToClipboard(text) ? 'This browser has no share menu, so the note’s text was copied' : 'This browser has no share menu');
        }).catch((err: NotesError) => toast(errorText(err, 'Reading the note')));
        break;
      case 'delete': deleteNote(root, rel); break;
    }
  });

  function attachNoteEvents(root: string): void {
    els('.fe-nt-item', ntList).forEach(item => {
      const rel = item.dataset.rel!;
      item.querySelector<HTMLElement>('.fe-si-link')!.addEventListener('click', e => {
        if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;   // the shell's gestures take those
        e.preventDefault();
        if (e.detail > 1) return;   // a double-click renames; ignore the second click
        // Defer the editor open so a double-click can cancel it and rename.
        if (clickTimer) clearTimeout(clickTimer);
        clickTimer = setTimeout(() => { clickTimer = null; openNoteRel(root, rel); }, 250);
      });
      item.addEventListener('contextmenu', e => {
        e.preventDefault();
        openNtMenu(root, item, e.clientX, e.clientY);
      });
      item.querySelector<HTMLElement>('.fe-nt-label')!.addEventListener('dblclick', e => {
        e.preventDefault(); e.stopPropagation();
        renameNote(root, rel, false);
      });
      item.querySelector('.fe-rm-btn')!.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        deleteNote(root, rel);
      });
      item.querySelector<HTMLElement>('.fe-nt-props')!.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        openProps(root, rel, e.currentTarget as HTMLElement);
      });
      item.querySelector('.fe-nt-tab')!.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        app.strip.go(notePath(root, rel));
      });
    });
  }
  function makeNote(copyPath: boolean): void {
    const root = notesRoot();
    if (!root) { app.openSettings('notes'); el<HTMLInputElement>('fe-st-notes-root').focus(); return; }
    const d = new Date(), two = (n: number) => String(n).padStart(2, '0');
    const stamp = `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}${two(d.getHours())}${two(d.getMinutes())}${two(d.getSeconds())}`;
    const rel = `untitled-${stamp}.md`;
    notes.create(root, rel, '')
      .then(async () => {
        if (copyPath) toast(await copyToClipboard(notePath(root, rel)) ? 'Made a new note and copied its path' : 'Made a new note; copying its path failed');
        openNoteRel(root, rel);
      })
      .catch((err: NotesError) => toast(errorText(err, 'Making the note')));
  }
  app.newNote = () => makeNote(false);
  app.newNoteCopyPath = () => makeNote(true);
  /// A new note holding whatever text is on the clipboard, named from its first line, opened for editing.
  app.newNoteFromClipboard = () => {
    const root = notesRoot();
    if (!root) { app.openSettings('notes'); return; }
    void (async () => {
      let raw = '';
      try { raw = await navigator.clipboard.readText(); } catch { /* blocked: say so below */ }
      const made = clipboardNote(raw);
      if (!made) { toast('The clipboard has no text to save'); return; }
      for (let n = 1; n < 100; n++) {
        const to = `${made.base}${n > 1 ? `-${n}` : ''}.md`;
        try { await notes.create(root, to, made.text); refreshNotes(); toast('Saved the clipboard as a note'); openNoteRel(root, to); return; }
        catch (err) { if ((err as NotesError).code !== 'notes_exists') { toast(errorText(err as NotesError, 'Making the note')); return; } }
      }
    })();
  };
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
  // The sync state above the notes, in a word or a count. A conflict is a way to the note that has it.
  const ntWhere = el('fe-nt-where');
  let syncTimer: ReturnType<typeof setTimeout> | null = null;
  const paintSync = (): void => {
    const root = notesRoot();
    if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; }
    if (!root) { ntWhere.hidden = true; return; }
    notes.syncState(root).then(r => {
      const v = describeSync(r);
      const torn = allNotes.filter(n => n.conflicted), more = torn.length && !v.clashes ? `${torn.length} conflict${torn.length === 1 ? '' : 's'}` : '';
      ntWhere.hidden = false; ntWhere.dataset.state = more ? 'trouble' : v.level;
      ntWhere.innerHTML = torn.length
        ? `<button type="button" class="btn" data-size="sm" title="Open the note and choose a version">${UI_ICON.versions}<span>${esc([more, v.text].filter(Boolean).join(' · '))}</span></button>`
        : `<span title="${esc(v.why)}">${esc(v.text)}</span>`;
      ntWhere.querySelector('button')?.addEventListener('click', () => openNoteRel(root, torn[0].rel));
    }, () => { ntWhere.hidden = false; ntWhere.dataset.state = 'off'; ntWhere.innerHTML = '<span title="No answer from the notes helper">Sync unknown</span>'; });
    syncTimer = setTimeout(paintSync, 60_000);
  };
  app.paintSync = paintSync;
  startSavedSync({ refresh: refreshSaved, toast: (m, ms, a) => toast(m, ms, a) });
  // A place saved or a tag changed in another tab shows here without a reload.
  // A key that was removed (a reset, an import) is left alone: reading Saved
  // while it is absent would rebuild it from the old rows and write that back.
  onKvChange(k => { if ((k === SAVED_KEY || k === TAGS_KEY) && kvGet(k) !== null) refreshSaved(); });
  // One plain line under the Saved filter: where this list is kept, and what is wrong when it cannot reach the folder.
  const svWhere = el('fe-sv-where');
  const paintWhere = () => {
    const { where, why, clashes, backup } = savedWhere();
    svWhere.hidden = where === 'unknown';
    svWhere.dataset.state = where;
    const two = clashes ? ` · ${clashes} to settle` : '';
    const back = backup ? ` <button type="button" class="btn" data-size="sm" data-variant="outline" id="fe-sv-where-back" title="Rows from before the move, beside today's">${UI_ICON.versions}<span>Restore rows</span></button>` : '';
    svWhere.innerHTML = where === 'folder' ? `In your notes folder${two}${back}`
      : where === 'unreachable' ? `<span title="${esc(why)}">Last copy: folder not answering</span>`
      : `<span title="${esc(why)}">Only in this browser</span>${why.includes('moved back') ? ` <button type="button" class="btn" data-size="sm" data-variant="outline" id="fe-sv-where-on" title="Keep Saved in the notes folder">${UI_ICON.notes}<span>Move to Notes</span></button>` : ''}`;
    document.getElementById('fe-sv-where-on')?.addEventListener('click', () => void enableSavedFolder());
    document.getElementById('fe-sv-where-back')?.addEventListener('click', () => void restoreBackup());
  };
  onSavedWhere(paintWhere);
  paintWhere();

  // Sidebar rows are bookmarks: a plain click switches to the strip tab that
  // already holds the place, or keeps a new one, and goes there. Crumbs and
  // dropdown items just go. Alt keeps a background tab everywhere; Chrome's
  // own modifier and middle clicks pass through. Notes rows keep the editor.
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
        if (clickTimer) clearTimeout(clickTimer);
        clickTimer = setTimeout(() => { clickTimer = null; app.strip.go(path); }, 250);
      } else {
        app.strip.go(path);
      }
    });
  }
}
