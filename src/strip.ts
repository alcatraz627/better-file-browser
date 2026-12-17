// The tab strip of one Chrome tab. State lives in sessionStorage, so it
// survives navigation and refresh in that Chrome tab and dies with it; a
// copy in chrome.storage.local, keyed by a per-tab session id, lets a fresh
// Chrome tab bring back a strip whose tab was closed in the last day.
// Mounted by the explorer and by the file page; the pure list operations
// are in tabs.ts.
import { esc, copyToClipboard, fileHref, withSpot } from './utils';
import { copyPhoneLink } from './phone';
import { icoPath, icoFolder, PI } from './icons';
import { isSaved, toggleSavedWithUndo, jsonPref } from './storage';
import { currentKeys, keyCap } from './key-overrides';
import { UI_ICON } from './control-icons';
import {
  EMPTY, openTab, closeTab, closeOthers, closeToRight, distinctKeeps, activate, togglePin, step, moveTab, labelFor, kindOf, insertTab, joinStrips, restoreClosed, displayLabels, splitLabel, retargetTabs, openFrom, parentOf,
  isTabState, normalize, isStale, type TabState, type Tab, type RecoveryEntry,
} from './tabs';
import type { Toast } from './toast';
import { openLayer, type Layer } from './layer';
import { go, goSpot } from './nav';

const SESSION_KEY = 'bfb-strip-v2';
const RECOVERY_PREFIX = 'bfb-strip-v2:';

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
// The tabs of a Chrome tab that was closed, offered in Recent.
export interface ClosedSet { id: string; at: number; labels: string[] }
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

const storageArea = () => (typeof chrome !== 'undefined' && chrome.storage?.local) || null;

interface Closed { tab: Tab; index: number }
// This tab's strip, kept for the tab's life so a reload finds it.
const sessionPref = jsonPref<{ sid?: unknown; state?: unknown; closed?: unknown } | null>(SESSION_KEY, null, () => true, 'tab');
function readSession(): { sid: string; state: TabState; closed: Closed[] } | null {
  const v = sessionPref.get();
  return v && typeof v.sid === 'string' && isTabState(v.state)
    ? { sid: v.sid, state: normalize(v.state), closed: Array.isArray(v.closed) ? v.closed : [] }
    : null;
}
function writeSession(sid: string, state: TabState, closed: Closed[]): void {
  sessionPref.set({ sid, state, closed });
}
function writeRecovery(sid: string, state: TabState, closed: boolean): void {
  const area = storageArea();
  if (!area) return;
  try {
    if (!state.list.length) area.remove(RECOVERY_PREFIX + sid, () => void chrome.runtime.lastError);
    else area.set({ [RECOVERY_PREFIX + sid]: { state, at: Date.now(), closed } satisfies RecoveryEntry }, () => void chrome.runtime.lastError);
  } catch { /* extension context gone */ }
}
function readRecoveries(): Promise<Record<string, RecoveryEntry>> {
  return new Promise(resolve => {
    const area = storageArea();
    if (!area) return resolve({});
    try {
      area.get(null, all => {
        const out: Record<string, RecoveryEntry> = {};
        for (const [k, v] of Object.entries(all || {})) {
          if (!k.startsWith(RECOVERY_PREFIX)) continue;
          const e = v as RecoveryEntry;
          if (e && isTabState(e.state) && typeof e.at === 'number') out[k.slice(RECOVERY_PREFIX.length)] = { state: normalize(e.state), at: e.at, closed: !!e.closed };
        }
        resolve(out);
      });
    } catch { resolve({}); }
  });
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
  let drag: string | null = null;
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
  const menu = document.createElement('div');
  menu.className = 'fe-ctx fe-tab-menu';
  let layer: Layer | null = null;
  const closeMenu = () => layer?.close('pick');
  // Right-click on any tab opens its menu; a pinned tab has no "…" button,
  // so this is how it reaches Copy path, Save, Unpin and Close others.
  el.addEventListener('contextmenu', e => {
    const a = (e.target as Element).closest<HTMLElement>('.fe-tab[data-id]');
    const t = a && state.list.find(x => x.id === a.dataset.id);
    if (!t) return;
    e.preventDefault();
    openMenu(t, a!);
  });
  function openMenu(t: Tab, anchor: HTMLElement): void {
    const saved = isSaved(t.path);
    menu.innerHTML = [
      `<div class="row fe-ctx-item" data-act="copy">${UI_ICON.copy}<span>Copy path</span></div>`,
      `<div class="row fe-ctx-item" data-act="phone">${UI_ICON.phone}<span>Copy link</span></div>`,
      `<div class="row fe-ctx-item" data-act="save">${PI.bm}<span>${saved ? 'Unsave' : 'Save'}</span></div>`,
      host.openInTerminal ? `<div class="row fe-ctx-item" data-act="term">${UI_ICON.terminal}<span>Open in terminal</span></div>` : '',
      `<div class="row fe-ctx-item" data-act="pin">${UI_ICON.pin}<span>${t.pinned ? 'Unpin' : 'Pin'}</span>${keyCap('tab-pin', 'fe-ctx-key', 'span')}</div>`,
      `<div class="fe-ctx-sep"></div>`,
      `<div class="row fe-ctx-item" data-act="close">${UI_ICON.close}<span>Close</span>${keyCap('tab-close', 'fe-ctx-key', 'span')}</div>`,
      `<div class="row fe-ctx-item" data-act="others">${UI_ICON.stack}<span>Close others</span></div>`,
      `<div class="row fe-ctx-item" data-act="right">${UI_ICON.next}<span>Close to the right</span></div>`,
    ].join('');
    menu.dataset.id = t.id;
    layer = openLayer(menu, { kind: 'popover', anchor, role: 'menu', group: 'menu' });
  }
  menu.addEventListener('click', e => {
    const item = (e.target as HTMLElement).closest<HTMLElement>('.fe-ctx-item');
    closeMenu();
    if (item?.dataset.go) { goTab(item.dataset.go); return; }
    const t = state.list.find(x => x.id === menu.dataset.id);
    if (!item || !t) return;
    const act = item.dataset.act;
    if (act === 'copy') void copyToClipboard(t.path).then(ok => toast(ok ? 'Copied path' : 'Copy failed'));
    else if (act === 'phone') void copyPhoneLink(t.path, toast);
    else if (act === 'save') toggleSavedWithUndo(t.path, t.label, toast, () => host.onSavedChange?.());
    else if (act === 'term') host.openInTerminal?.(t.kind === 'file' ? t.path.replace(/\/[^/]*$/, '') || '/' : t.path);
    else if (act === 'pin') commit(togglePin(state, t.id));
    else if (act === 'close') closeById(t.id);
    else if (act === 'others') closeMany(closeOthers(state, t.id));
    else if (act === 'right') closeMany(closeToRight(state, t.id));
  });

  // ── Render ────────────────────────────────────────────────────────
  // A cut-off name keeps its start and any extension: the head is trimmed to
  // the room left and ends in an ellipsis, measured so no gap opens before
  // the extension (a CSS ellipsis stops a part-character short of the edge).
  function fitHeads(): void {
    for (const head of el.querySelectorAll<HTMLElement>('.fe-tab-head')) {
      const full = head.dataset.full ?? head.textContent ?? '';
      head.dataset.full = full;
      head.textContent = full;
      if (head.scrollWidth <= head.clientWidth) continue;
      let lo = 0, hi = full.length;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        head.textContent = full.slice(0, mid) + '…';
        if (head.scrollWidth <= head.clientWidth) lo = mid; else hi = mid - 1;
      }
      head.textContent = full.slice(0, lo).trimEnd() + '…';
    }
  }
  function lblHtml(label: string, keep = 0): string {
    const { head, tail } = splitLabel(label, keep);
    return `<span class="fe-tab-lbl"><span class="fe-tab-head">${esc(head)}</span>${tail ? `<span class="fe-tab-tail">${esc(tail)}</span>` : ''}</span>`;
  }
  function tabHtml(t: Tab, i: number, on: boolean, label: string, keep: number): string {
    const ico = t.kind === 'file'
      ? `<span class="fe-tab-ico">${icoPath(t.path)}</span>`
      : `<span class="fe-tab-ico">${icoFolder(t.label)}</span>`;
    const up = on ? parentOf(state, t.path) : null;
    const tip = `${t.path}\n${up ? `Esc goes back to ${up.label} · ` : ''}${i < 9 ? `${i + 1} jumps · ` : ''}click switches · ${t.pinned ? 'pinned (p unpins, right-click for more)' : 'middle-click closes'} · drag reorders`;
    return `<a class="fe-tab${on ? ' on' : ''}${t.pinned ? ' pinned' : ''}"${on ? ' aria-current="page"' : ''} draggable="true" data-id="${esc(t.id)}" href="${esc(fileHref(t.path))}" title="${esc(tip)}">
      ${ico}${lblHtml(label, keep)}
      <button class="btn fe-tab-more" data-icon data-size="xs" data-id="${esc(t.id)}" title="Path, save, pin, close others">${UI_ICON.more}</button>
      ${t.pinned ? '' : `<button class="btn fe-tab-x" data-icon data-size="xs" data-tone="danger" data-id="${esc(t.id)}" title="Close (w)">${UI_ICON.close}</button>`}
    </a>`;
  }
  // Pinned tabs stay at the left edge while the rest scroll under them, side
  // by side, each stuck where the ones before it end.
  // A pinned tab that changes size later (a font, density or a strip that was
  // hidden while drawing) moves the ones after it.
  const pinSizes = new ResizeObserver(() => pinLeft());
  function pinLeft(): void {
    let x = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const pins = [...el.querySelectorAll<HTMLElement>('.fe-tab.pinned')];
    for (const a of pins) {
      a.classList.toggle('pin-end', a === pins[pins.length - 1]);
      a.style.left = x + 'px';
      x += a.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0);
    }
    el.style.scrollPaddingLeft = (pins.length ? x + 24 : x) + 'px';
    slideUnder();
  }
  // Nothing is painted over the sky to hide a tab that slides under the pinned ones: the tab itself fades there.
  function slideUnder(): void {
    const end = el.querySelector<HTMLElement>('.fe-tab.pin-end')?.getBoundingClientRect().right;
    for (const t of el.querySelectorAll<HTMLElement>('.fe-tab:not(.pinned)')) {
      const under = end === undefined ? 0 : Math.round(end - t.getBoundingClientRect().left);
      t.classList.toggle('under', under > 0);
      if (under > 0) t.style.setProperty('--under', under + 'px');
    }
  }
  el.addEventListener('scroll', slideUnder, { passive: true });
  function watchPins(): void {
    pinSizes.disconnect();
    el.querySelectorAll<HTMLElement>('.fe-tab.pinned').forEach(a => pinSizes.observe(a, { box: 'border-box' }));
  }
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
    const rows = state.list.map((t, i) => tabHtml(t, i, t.id === here?.id, labels[i], keeps[i]));
    if (!here && !homeMode) {
      const ico = kindOf(rawPath) === 'file' ? `<span class="fe-tab-ico">${icoPath(rawPath)}</span>` : `<span class="fe-tab-ico">${icoFolder(labelFor(rawPath))}</span>`;
      rows.push(`<a class="fe-tab on temp" data-id="" href="${esc(fileHref(rawPath))}" title="${esc(rawPath)}\nNot kept yet · t or double-click keeps · p pins">${ico}${lblHtml(labelFor(rawPath))}`
        + `<button class="btn fe-tab-x" data-icon data-size="xs" data-tone="danger" data-id="" title="Close (w)">${UI_ICON.close}</button></a>`);
    }
    el.innerHTML = rows.join('');
    pinLeft();
    watchPins();
    fitHeads();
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
        // The jump key as it is now, such as "e " from "e 1…9".
        const jump = currentKeys('tab-jump')[0]?.replace('1…9', '') ?? '';
        menu.innerHTML = all.map((t, i) => `<div class="row fe-ctx-item${t.id === (here?.id ?? '') ? ' on' : ''}" data-go="${esc(t.id)}">`
          + `${t.kind === 'file' ? icoPath(t.path) : icoFolder(t.label)}<span>${esc(labels[i] ?? t.label)}</span>${i < 9 && t.id && jump ? `<kbd>${esc(jump)}${i + 1}</kbd>` : ''}</div>`).join('');
        menu.dataset.id = '';
        layer = openLayer(menu, { kind: 'popover', anchor: listBtn, align: 'end', role: 'menu', group: 'menu' });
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
      a.addEventListener('dragstart', () => { drag = a.dataset.id || null; });
      a.addEventListener('dragover', e => { e.preventDefault(); a.classList.add('drag-over'); });
      a.addEventListener('dragleave', () => a.classList.remove('drag-over'));
      a.addEventListener('drop', e => {
        e.preventDefault(); a.classList.remove('drag-over');
        if (drag && a.dataset.id && drag !== a.dataset.id) commit(moveTab(state, drag, a.dataset.id));
        drag = null;
      });
    });
    el.querySelectorAll<HTMLElement>('.fe-tab-x').forEach(btn => {
      btn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); if (btn.dataset.id) closeById(btn.dataset.id); else closeHere(); });
    });
    el.querySelectorAll<HTMLElement>('.fe-tab-more').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        const t = state.list.find(x => x.id === btn.dataset.id);
        if (t) openMenu(t, btn);
      });
    });
  }

  // ── Closed tab sets, restored only on request ─────────────────────
  // Tab sets of Chrome tabs closed in the last day, newest first. A set seen
  // closed for under 2.5s may be a live tab mid-navigation; the caller waits
  // until it is older before showing it.
  async function closedSets(): Promise<ClosedSet[]> {
    const all = await readRecoveries();
    const now = Date.now();
    const area = storageArea();
    for (const [k, e] of Object.entries(all)) if (isStale(e, now)) { try { area?.remove(RECOVERY_PREFIX + k, () => void chrome.runtime.lastError); } catch { /* gone */ } delete all[k]; }
    return Object.entries(all)
      .filter(([k, e]) => k !== sid && e.closed)
      .sort((a, b) => b[1].at - a[1].at)
      .map(([k, e]) => ({ id: k, at: e.at, labels: e.state.list.map(t => labelFor(t.path)) }));
  }
  async function restoreSet(id: string): Promise<void> {
    const old = (await readRecoveries())[id];
    if (!old) { toast('That tab set is gone'); return; }
    const area = storageArea();
    try { area?.remove(RECOVERY_PREFIX + id, () => void chrome.runtime.lastError); } catch { /* gone */ }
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
        try { area?.set({ [RECOVERY_PREFIX + id]: old }, () => void chrome.runtime.lastError); } catch { /* gone */ }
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
    openMenu(id, anchor) { const t = state.list.find(x => x.id === id); if (t) openMenu(t, anchor); },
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
    closedSets,
    restoreSet,
    goHome,
  };
}
