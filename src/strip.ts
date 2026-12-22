// The tab strip of one Chrome tab. State lives in sessionStorage, so it
// survives navigation and refresh in that Chrome tab and dies with it; a
// copy in chrome.storage.local, keyed by a per-tab session id, lets a fresh
// Chrome tab bring back a strip whose tab was closed in the last day.
// Mounted by the explorer and by the file page; the pure list operations
// are in tabs.ts.
import { esc, fileHref, withSpot } from './utils';
import { icoPath, icoFolder } from './icons';
import { currentKeys, onKeysChange } from './key-overrides';
import { UI_ICON } from './control-icons';
import { EMPTY, openTab, closeTab, closeOthers, closeToRight, distinctKeeps, activate, togglePin, step, moveTab, labelFor, kindOf, insertTab, joinStrips, restoreClosed, displayLabels, retargetTabs, openFrom, parentOf, type TabState, type Tab } from './tabs';
import type { Toast } from './toast';
import { go, goSpot } from './nav';
import { wireTabDrag } from './strip-drag';
import { wireTabWheel } from './strip-wheel';
import { readSession, writeSession, writeRecovery, readRecoveries, putRecovery, dropRecovery, closedSets, type ClosedSet, type Closed } from './strip-store';
import { tabDrawing } from './strip-draw';
import { tabMenu } from './strip-menu';

export interface StripHost {
  el: HTMLElement;
  rawPath: string;
  toast: Toast;
  onSavedChange?: () => void;
  openInTerminal?: (folder: string) => void;
  /** This page is Home (~/#home), which is no folder's tab. */
  homeMode?: boolean;
  /** The home folder, where Home lives; empty until it is known. */
  homePath?: () => string;
}
export interface Strip {
  // The tab of this page: keep it, pin or unpin it (keeping it first). Home is not a place to keep or pin.
  keepHere(): void;
  pinHere(): void;
  // Bring back the tab closed last, and go to it.
  reopenLast(): void;
  // To the tab beside this page's, or to the nth.
  step(dir: 1 | -1): void;
  jump(n: number): void;
  // Open a tab's menu under it.
  openMenu(id: string, anchor: HTMLElement): void;
  // Keep a path as a tab; in the background it does not become active. Paths here are plain ones, never file:// addresses.
  open(path: string, background?: boolean): void;
  // A bookmark's click: switch to the tab that already holds the path, or
  // keep a new one, then navigate there.
  go(path: string, hash?: string): void;
  // Open the place a link on this page names; with `focus`, go there too.
  openLink(path: string, spot: string, focus: boolean): void;
  // The tab this page was opened from, and the way back to it.
  parent(): Tab | null;
  back(): void;
  // Draw the tabs again, for an icon that changed.
  redraw(): void;
  state(): TabState;
  // Every tab the strip shows, the current page included while it is not kept
  // yet (its id is empty).
  shown(): Tab[];
  closedSets(): Promise<ClosedSet[]>;
  // Add a closed set's tabs to this strip, with undo.
  restoreSet(id: string): Promise<void>;
  // Move a tab one place left or right, within its pinned or unpinned block.
  move(id: string, dir: 1 | -1): void;
  // To Home, keeping the page you were on as a tab.
  goHome(): void;
  // Tabs closed in this strip that are not open now, newest first.
  closedTabs(): Tab[];
  // Bring one of them back where it was.
  reopen(id: string): void;
  // Called after every change to the strip, so History can follow it.
  onChange(fn: () => void): void;
  // A file was renamed on disk: its tab follows it.
  retarget(from: string, to: string): void;
  // Close the page you are on and go to the tab that takes its place, or Home.
  closeHere(pinnedToo?: boolean): void;
}

export function mountStrip(host: StripHost): Strip {
  const { el, rawPath, toast } = host;
  const homeMode = !!host.homeMode;
  // On Home, no tab is this page: the home folder's own tab, if kept, is not "here".
  const hereIn = (s: TabState) => homeMode ? undefined : s.list.find(t => t.path === rawPath);
  // On load, point active at this page's tab; if the page has no tab (go-up to
  // a folder that was never kept), clear active so [ ] and the next insert
  // anchor on the page you are on, not a stale tab.
  const activateHere = (s: TabState) => { const h = hereIn(s); return h ? activate(s, h.id) : { ...s, active: null }; };

  let sid = '';
  let state: TabState = EMPTY;
  let closed: Closed[] = [];   // the reopen stack, newest last
  const listeners: (() => void)[] = [];

  function commit(next: TabState): void {
    // Anything that left the list goes on the reopen stack with its place.
    state.list.forEach((t, i) => { if (!next.list.some(x => x.id === t.id)) closed.push({ tab: t, index: i }); });
    if (closed.length > 20) closed = closed.slice(-20);
    state = next;
    writeSession(sid, state, closed);
    writeRecovery(sid, state, false);
    render();
    listeners.forEach(f => f());
  }
  // Close several tabs at once, and offer to put them all back where they were,
  // with the tab that was active. The page itself stays where it is.
  function closeMany(next: TabState): void {
    const gone = state.list.map((t, index) => ({ t, index })).filter(x => !next.list.some(n => n.id === x.t.id));
    if (!gone.length) return;
    const wasActive = state.active;
    commit(next);
    toast(`Closed ${gone.length} tab${gone.length === 1 ? '' : 's'}`, 6000, {
      label: 'undo',
      run: () => {
        // Put each back at its old place; tabs opened meanwhile stay.
        closed = closed.filter(c => !gone.some(x => x.t.id === c.tab.id));
        commit(restoreClosed(state, gone, wasActive));
      },
    });
  }
  function reopenClosed(): void {
    const last = closed.pop();
    if (!last) return;
    writeSession(sid, state, closed);
    // Already open (reopened, then opened again by hand): switch to it rather
    // than toast a reopen that insertTab would silently drop as a duplicate.
    const open = state.list.find(t => t.path === last.tab.path);
    if (open) { goTab(open.id); return; }
    commit(insertTab(state, last.tab, last.index));
    // As in Chrome, the reopened tab is where you land.
    const back = state.list.find(t => t.path === last.tab.path);
    if (back) goTab(back.id);
  }
  // Switching away from a page that was never kept keeps it as a background
  // tab first, the same as a sidebar click, so the doc you were reading is
  // never lost by switching.
  function goTab(id: string): void {
    const t = state.list.find(x => x.id === id);
    if (!t) return;
    const s = !homeMode && t.path !== rawPath && rawPath && !hereIn(state) ? openTab(state, rawPath, true) : state;
    commit(activate({ ...s, list: s.list.map(x => x.id === id && x.spot ? { ...x, spot: '' } : x) }, id));
    if (homeMode || t.path !== rawPath) go(fileHref(t.path), 'here', { hash: t.spot });
    else if (t.spot) goSpot(withSpot(location.hash, t.spot));
  }
  // Close the page you are on, kept or not, and go to the tab that takes its
  // place; with no tab left, Home is where you land.
  function closeHere(pinnedToo = false): void {
    const here = hereIn(state);
    if (homeMode || (here?.pinned && !pinnedToo)) return;
    const next = here ? closeTab(state, here.id) : state;
    if (here) commit(next);
    const to = next.list.find(t => t.id === next.active) ?? next.list[next.list.length - 1];
    if (to) { if (to.path !== rawPath) go(fileHref(to.path)); }
    else toHome();
  }
  function toHome(): void {
    const home = host.homePath?.();
    if (home) go(fileHref(home + '/'), 'here', { hash: '#home' });
  }
  // To Home, keeping the page you were on as a tab, the same as any switch.
  function goHome(): void {
    if (homeMode || !host.homePath?.()) return;
    if (rawPath && !hereIn(state)) commit(openTab(state, rawPath, true));
    toHome();
  }
  function closeById(id: string): void {
    if (hereIn(state)?.id === id) closeHere(true);
    else commit(closeTab(state, id));
  }

  // ── Hover menu ────────────────────────────────────────────────────
  const listBtn = document.getElementById('fe-tab-list');
  const menu = tabMenu(host, {
    find: id => state.list.find(x => x.id === id), go: goTab, close: closeById, pin: id => commit(togglePin(state, id)),
    closeOthers: id => closeMany(closeOthers(state, id)), closeRight: id => closeMany(closeToRight(state, id)),
  });

  // ── Render ────────────────────────────────────────────────────────
  const draw = tabDrawing(el);
  function shown(): Tab[] {
    if (hereIn(state) || !rawPath) return state.list;
    return [...state.list, { id: '', path: rawPath, kind: kindOf(rawPath), label: labelFor(rawPath), pinned: false }];
  }
  // Home is always the first tab. It sits before the strip, outside the tab
  // list, so it never scrolls away and cannot be closed, moved or lost with a
  // closed set. It shows once the home folder is known.
  const homeTab = document.getElementById('fe-tab-home') as HTMLAnchorElement | null;
  function paintHome(): void {
    const home = host.homePath?.() ?? '';
    if (!homeTab) return;
    homeTab.hidden = !home;
    if (!home) return;
    homeTab.href = fileHref(home + '/') + '#home';
    // Home is where you are when no tab is: it never draws as the selected tab.
    if (homeMode) homeTab.setAttribute('aria-current', 'page'); else homeTab.removeAttribute('aria-current');
  }
  homeTab?.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    goHome();
  });
  function render(): void {
    const here = hereIn(state);
    const labels = displayLabels(state.list);
    const keeps = distinctKeeps(labels);
    paintHome();
    const rows = state.list.map((t, i) => draw.tab(t, i, t.id === here?.id, labels[i], keeps[i], t.id === here?.id ? parentOf(state, t.path) : null));
    if (!here && !homeMode) {
      const ico = kindOf(rawPath) === 'file' ? `<span class="fe-tab-ico">${icoPath(rawPath)}</span>` : `<span class="fe-tab-ico">${icoFolder(labelFor(rawPath))}</span>`;
      const keep = currentKeys('tab-keep')[0];
      rows.push(`<a class="fe-tab on temp" data-id="" href="${esc(fileHref(rawPath))}" title="${esc(rawPath)}\nNot kept${keep ? ` (${esc(keep)})` : ''}">${ico}${draw.label(labelFor(rawPath))}`
        + `<button class="btn fe-tab-x" data-icon data-size="xs" data-tone="danger" data-id="" title="Close">${UI_ICON.close}</button></a>`);
    }
    el.innerHTML = rows.join('');
    draw.settle();
    el.classList.toggle('is-empty', state.list.length === 0);
    const all = shown();
    if (listBtn) listBtn.hidden = all.length < 2;   // before the scroll below: it takes room from the strip
    const onTab = el.querySelector<HTMLElement>('.fe-tab.on');
    onTab?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    // The last tab goes all the way to the end, so its edge is never left a sub-pixel outside.
    if (onTab && onTab === el.lastElementChild) el.scrollLeft = el.scrollWidth;
    if (listBtn) {
      listBtn.onclick = e => {
        e.preventDefault(); e.stopPropagation();
        menu.list(all, labels, here?.id ?? '', listBtn);
      };
    }
    el.querySelectorAll<HTMLElement>('.fe-tab').forEach(a => {
      a.addEventListener('click', e => {
        if ((e.target as HTMLElement).closest('button')) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;   // Chrome's own new-window gestures keep the anchor
        e.preventDefault();
        if (e.detail > 1) return;                            // a double-click is not two switches
        if (a.dataset.id) goTab(a.dataset.id);
      });
      a.addEventListener('dblclick', e => { e.preventDefault(); if (!a.dataset.id) commit(openTab(state, rawPath)); });
      a.addEventListener('auxclick', e => {
        if (e.button !== 1) return;
        e.preventDefault();                                  // middle click closes, as in Chrome's strip
        const t = state.list.find(x => x.id === a.dataset.id);
        if (t && !t.pinned) closeById(t.id);
      });
    });
    el.querySelectorAll<HTMLElement>('.fe-tab-x').forEach(btn => {
      btn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); if (btn.dataset.id) closeById(btn.dataset.id); else closeHere(); });
    });
    el.querySelectorAll<HTMLElement>('.fe-tab-more').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        const t = state.list.find(x => x.id === btn.dataset.id);
        if (t) menu.open(t, btn);
      });
    });
  }

  // ── Closed tab sets, restored only on request ─────────────────────
  async function restoreSet(id: string): Promise<void> {
    const old = (await readRecoveries())[id];
    if (!old) { toast('That tab set is gone'); return; }
    dropRecovery(id);
    // Merge, never replace: a tab kept while the re-read waited stays.
    const { state: merged, added } = joinStrips(state, old.state);
    commit(activateHere(merged));
    const n = added.length;
    toast(`Restored ${n} tab${n === 1 ? '' : 's'}`, 6000, {
      label: 'undo',
      run: () => {
        // Remove only the restored tabs, so anything opened during the 6s
        // toast window survives; wiping to EMPTY dropped those too.
        let back = state;
        for (const id of added) back = closeTab(back, id);
        commit(back);
        putRecovery(id, old);
      },
    });
  }

  const stored = readSession();
  if (stored) {
    sid = stored.sid;
    closed = stored.closed;
    state = stored.state;
    commit(activateHere(stored.state));
  } else {
    sid = Math.random().toString(36).slice(2, 12);
    writeSession(sid, state, closed);
    render();
  }
  window.addEventListener('pagehide', () => writeRecovery(sid, state, true));
  onKeysChange(render);   // each tab's tooltip names the key that jumps to it
  wireTabDrag(el, { state: () => state, move: (id, toId) => commit(moveTab(state, id, toId)) });
  wireTabWheel(el.closest<HTMLElement>('#fe-tabbar') ?? el, { tabs: () => [...el.querySelectorAll<HTMLElement>('.fe-tab')], go: t => { if (t.dataset.id) goTab(t.dataset.id); } });

  return {
    keepHere() { if (!homeMode) commit(openTab(state, rawPath)); },
    pinHere() {
      if (homeMode) return;
      const here = hereIn(state), s = here ? state : openTab(state, rawPath);
      commit(togglePin(s, here?.id ?? s.active!));
    },
    reopenLast: reopenClosed,
    step(dir) {
      const t = step({ ...state, active: hereIn(state)?.id ?? null }, dir);
      if (t) goTab(t.id);
    },
    jump(n) { const t = state.list[n - 1]; if (t) goTab(t.id); },
    openMenu(id, anchor) { const t = state.list.find(x => x.id === id); if (t) menu.open(t, anchor); },
    retarget(from, to) { commit(retargetTabs(state, from, to)); },
    closeHere,
    move(id, dir) {
      const i = state.list.findIndex(t => t.id === id);
      const to = state.list[i + dir];
      if (i >= 0 && to) commit(moveTab(state, id, to.id));
    },
    openLink(path, spot, focus) {
      // The page a link is on becomes a tab, so there is one to come back to.
      let s = homeMode || hereIn(state) ? state : openTab(state, rawPath, true);
      s = homeMode ? openTab(s, path, true) : openFrom(s, rawPath, path, spot);
      commit(activateHere(s));
      const t = s.list.find(x => x.path === path);
      if (focus && t) goTab(t.id);
    },
    parent: () => homeMode ? null : parentOf(state, rawPath),
    back() { const up = homeMode ? null : parentOf(state, rawPath); if (up) goTab(up.id); },
    open: (path, background = false) => commit(openTab(state, path, background)),
    go: (path, hash = '') => {
      // Keep the current place: if this folder or file was only a temp tab,
      // insert it as a kept background tab before navigating away, so a sidebar
      // click adds the target and never drops the tab the user was on.
      let s = state;
      if (!homeMode && rawPath && !s.list.some(t => t.path === rawPath)) s = openTab(s, rawPath, true);
      commit(openTab(s, path));
      if (homeMode || path !== rawPath) go(fileHref(path), 'here', { hash });
      else if (hash) goSpot(withSpot(location.hash, hash));
    },
    closedTabs: () => closed.map(c => c.tab).reverse().filter(t => !state.list.some(x => x.path === t.path)),
    reopen(id) {
      const c = closed.find(x => x.tab.id === id);
      if (!c) return;
      closed = closed.filter(x => x !== c);
      writeSession(sid, state, closed);
      commit(insertTab(state, c.tab, c.index));
      const back = state.list.find(t => t.path === c.tab.path);
      if (back) goTab(back.id);
    },
    onChange: fn => { listeners.push(fn); },
    redraw: render,
    state: () => state,
    shown,
    closedSets: () => closedSets(sid),
    restoreSet,
    goHome,
  };
}
