// The command layer: every action with a name, run by its key, from the
// command palette (⌘K), or from a key sequence such as "g h". Modules bind
// the actions they own with bind(); the keys themselves come from keymap.ts.
import { KEYMAP, GROUPS, type KeyDef, type Scope } from './keymap';
import { ranAs, sendMoved, wasSent, currentKeys } from './key-overrides';
import { PI } from './icons';
import { UI_ICON, GLYPH } from './control-icons';
import { esc } from './utils';
import { openLayer, raise, escTaken } from './layer';
import { emptyHtml } from './empty-state';
import { countUse } from './key-use';
import { marked, spotsOf } from './marked';
import { setTooltipKeys } from './tooltip';

interface Bound { run: (key?: string) => void; when?: () => boolean }
const bound = new Map<string, Bound>();

/// Make the command `id` from the key map do something. `run` gets the key
/// that ran it (such as "↑"), or nothing when it came from the palette.
export function bind(id: string, run: (key?: string) => void, when?: () => boolean): void {
  bound.set(id, { run, when });
}
export function canRun(id: string): boolean {
  const b = bound.get(id);
  return !!b && (!b.when || b.when());
}
export function runCommand(id: string, key?: string): boolean {
  if (!canRun(id)) return false;
  bound.get(id)!.run(key);
  return true;
}

/// The key-map row a control on screen belongs to, so its tooltip and badge can show the key.
export const rowOfButton = (el: Element): KeyDef | undefined => KEYMAP.find(d => d.button && el.matches(d.button));

/// The keys a control's tooltip shows: those of the rows that name it, where this page answers them.
const tipKeys = (el: Element): string[] => {
  const rows = KEYMAP.filter(x => (x.button && el.matches(x.button)) || (x.named && el.matches(x.named)));
  return rows.filter(d => !d.own || bound.has(d.id)).flatMap(d => d.keys);
};

/// Give every key whose row names a button, and that no module has bound, the plain job of
/// pressing that button while it is shown. A module that binds the key itself wins.
export function bindButtons(): void {
  for (const d of KEYMAP) {
    if (!d.button || bound.has(d.id)) continue;
    const sel = d.button;
    const shown = () => [...document.querySelectorAll<HTMLElement>(sel)].find(b => b.checkVisibility() && !(b as HTMLButtonElement).disabled);
    bind(d.id, () => shown()?.click(), () => !!shown());
  }
}

/// The key as written in the key map for a key event, such as "⌘K", "⇧T",
/// "⇧[" or "↩".
const NAMED: Record<string, string> = {
  ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Enter: '↩', Backspace: '⌫', Delete: '⌫',
  Escape: 'Esc', ' ': 'Space', Tab: '⇥', PageUp: 'PgUp', PageDown: 'PgDn', Home: 'Home', End: 'End',
};
const SHIFT_OF: Record<string, string> = { '{': '[', '}': ']', '~': '`' };
// Off a Mac, Ctrl does what ⌘ does (Ctrl+A, Ctrl+C), so it reads as ⌘.
const MAC = typeof navigator === 'undefined' || /Mac|iPhone|iPad/.test(navigator.platform);
export function keyToken(ev: KeyboardEvent): string {
  const e = MAC ? ev : { key: ev.key, code: ev.code, shiftKey: ev.shiftKey, altKey: ev.altKey, metaKey: ev.metaKey || ev.ctrlKey, ctrlKey: false };
  const named = NAMED[e.key];
  let k = named ?? e.key;
  let shift = e.shiftKey;
  if (named) { /* arrows and the like keep ⇧ */ }
  else if (SHIFT_OF[k]) { k = SHIFT_OF[k]; shift = true; }
  else if (/^[a-z]$/i.test(k)) {
    if (/^[A-Z]$/.test(k) && !e.metaKey) shift = true;   // a capital is ⇧, Caps Lock included
    k = shift || e.metaKey ? k.toUpperCase() : k.toLowerCase();
  }
  else if (k.length === 1) shift = false;   // "?" and "#" already say shift
  // ⌥ turns letters into other characters on a Mac; read the key's place instead.
  if (e.altKey && /^(Key[A-Z]|Digit\d)$/.test(e.code)) k = e.code.slice(-1);
  return (e.metaKey ? '⌘' : '') + (e.ctrlKey ? '⌃' : '') + (e.altKey ? '⌥' : '') + (shift ? '⇧' : '') + k;
}

// Which keys are live depends on what has the keyboard right now.
// `widget`: the sidebar, the tabs or a toolbar has focus, and its own
// moving and acting keys (MOVING) are not commands for anywhere else.
export interface Context { scopes: Set<Scope>; typing: boolean; blocked: boolean; widget?: boolean; docked?: boolean }
let contextOf: () => Context = () => ({ scopes: new Set(['any']), typing: false, blocked: false });
export function setContext(fn: () => Context): void { contextOf = fn; }

// Read each time: a control given a key in Settings joins the map after this module loads.
const ownRows = (): KeyDef[] => KEYMAP.filter(d => d.own);
const MOVING = new Set(['↑', '↓', '←', '→', '↩', 'Space', '⌫', 'Home', 'End']);
// The keys the preview's own commands answer; a docked preview claims only these.
const previewHas = (tok: string) => KEYMAP.some(d => d.scope === 'preview' && !!ranAs(d, tok));
// The base key of a token, without modifiers: "⌘↑" is "↑".
const baseOf = (tok: string) => tok.replace(/^[⌘⌃⌥⇧]+/, '');
const live = (d: KeyDef, ctx: Context, tok = '') => {
  const scope = d.scope ?? 'any';
  // The preview's moving keys too belong to a focused sidebar, tab bar or toolbar.
  if (scope === 'preview' && ctx.widget && MOVING.has(baseOf(tok))) return false;
  if (scope !== 'any') return ctx.scopes.has(scope);
  if (!ctx.scopes.has('any')) return false;
  if (ctx.widget && MOVING.has(baseOf(tok))) return false;
  if (!ctx.scopes.has('preview') || d.over === true || (!!tok && !!d.over?.includes(ranAs(d, tok)))) return true;
  return !!ctx.docked && !!tok && !previewHas(tok);
};

// A sequence such as "g h": the first key waits a moment for the second, with
// a small pill showing what was typed.
let pending = '';
let pendingTimer: ReturnType<typeof setTimeout> | null = null;
let pill: HTMLElement | null = null;
function setPending(p: string): void {
  pending = p;
  if (pendingTimer) clearTimeout(pendingTimer);
  if (!p) { pill?.remove(); pill = null; return; }
  pendingTimer = setTimeout(() => setPending(''), 1600);
  if (!pill) { pill = document.createElement('div'); pill.className = 'fe-chord'; (document.getElementById('fe') ?? document.body).appendChild(pill); raise(pill); }
  const next = ownRows().filter(d => canRun(d.id) && d.keys.some(k => k.startsWith(p + ' ')));
  pill.innerHTML = `<kbd>${esc(p)}</kbd><span>then</span>${next.slice(0, 8).map(d => `<span class="fe-chord-o"><kbd>${esc(d.keys.find(k => k.startsWith(p + ' '))!.slice(p.length + 1))}</kbd>${esc(d.title)}</span>`).join('')}`;
}

/// Route a key press to its command. Returns true when one ran.
export function dispatch(e: KeyboardEvent): boolean {
  const ctx = contextOf();
  const tok = keyToken(e);
  // The note editor binds ⌘K to Link, and a name being edited in place keeps its keys; every other box still opens the palette.
  const ae = document.activeElement as HTMLElement | null;
  const palette = currentKeys('palette').includes(tok) && (/^[⌘⌃⌥]/.test(tok) || !ctx.typing);
  if (palette && !(ae?.id === 'fe-ed-src' || ae?.isContentEditable)) { e.preventDefault(); return runCommand('palette'); }
  if (ctx.blocked || (tok === 'Esc' && escTaken())) { setPending(''); return false; }
  if (sendMoved(e, tok, d => ctx.scopes.has(d.scope ?? 'any'))) { setPending(''); return true; }
  if (ctx.typing) {
    setPending('');
    const d = ownRows().find(x => x.field && ranAs(x, tok) && live(x, ctx, tok) && canRun(x.id));
    if (d) { e.preventDefault(); e.stopImmediatePropagation(); if (runCommand(d.id, ranAs(d, tok))) countUse(d.id, 'key'); return true; }
    return false;
  }
  if (pending) {
    const want = `${pending} ${tok}`;
    setPending('');
    const seq = ownRows().filter(x => ranAs(x, want) && live(x, ctx, want) && canRun(x.id));
    const d = seq.find(x => (x.scope ?? 'any') !== 'any') ?? seq[0];
    if (d && runCommand(d.id, ranAs(d, want))) { countUse(d.id, 'key'); e.preventDefault(); e.stopImmediatePropagation(); return true; }
    return false;
  }
  // A command for where the keyboard is beats one that works anywhere.
  const all = ownRows().filter(x => ranAs(x, tok) && live(x, ctx, tok) && canRun(x.id));
  const d = all.find(x => (x.scope ?? 'any') !== 'any') ?? all[0];
  if (d) { e.preventDefault(); e.stopImmediatePropagation(); if (!(d.once && e.repeat) && runCommand(d.id, ranAs(d, tok))) countUse(d.id, 'key'); return true; }
  if (ownRows().some(x => live(x, ctx, tok + ' ') && canRun(x.id) && x.keys.some(k => k.startsWith(tok + ' ')))) {
    e.preventDefault(); e.stopImmediatePropagation();
    setPending(tok);
    return true;
  }
  return false;
}

// Those who take a key before the commands and the layers do, while they are busy with it.
const takers = new Set<(e: KeyboardEvent) => boolean>();
/// Look at every key press first, and answer true to keep it. A microphone that is on takes Esc this way.
/// Returns a function that stops it.
export function takeKeys(taker: (e: KeyboardEvent) => boolean): () => void { takers.add(taker); return () => { takers.delete(taker); }; }

/// Send every key press on the page to its command. Capture runs before every
/// surface's own handler, so a command key wins only when it is live; anything
/// else falls through untouched. `first` gets a look before the commands do.
export function listenForKeys(first?: (e: KeyboardEvent) => boolean): void {
  setTooltipKeys(tipKeys);
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || wasSent(e)) return;
    if ([...takers].some(t => t(e))) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    if (first?.(e)) return;
    dispatch(e);
  }, true);
}

// The palette: every command that can run now with its key, then places to
// go, in tabs (actions, tabs, saved, recent, notes, this folder, comments, chats,
// every Settings row and every Help card), all filtered by what is typed. A
// source may answer later, as the
// comments list does; its entries appear when they arrive.
export type PaletteTab = 'actions' | 'tabs' | 'saved' | 'recent' | 'notes' | 'here' | 'comments' | 'chats' | 'settings' | 'help';
/** `path` is the file or folder it opens, so one place found by several sources is listed once. */
export interface PaletteItem { title: string; path?: string; sub?: string; icon?: string; keys?: string[]; group: string; tab?: PaletteTab; run: () => void; runAlt?: () => void }
type Source = () => PaletteItem[] | Promise<PaletteItem[]>;
const sources: Source[] = [];
export function addPaletteSource(fn: Source): void { sources.push(fn); }

const TABS: { id: PaletteTab | 'all'; label: string; icon: string }[] = [
  { id: 'all', label: 'All', icon: PI.apps },
  { id: 'actions', label: 'Actions', icon: UI_ICON.keyboard },
  { id: 'tabs', label: 'Tabs', icon: PI.tabset },
  { id: 'saved', label: 'Saved', icon: PI.bm },
  { id: 'recent', label: 'Recent', icon: PI.recent },
  { id: 'notes', label: 'Notes', icon: UI_ICON.notes },
  { id: 'here', label: 'Here', icon: PI.folder },
  { id: 'comments', label: 'Comments', icon: UI_ICON.comment },
  { id: 'chats', label: 'Chats', icon: UI_ICON.ai },
  { id: 'settings', label: 'Settings', icon: PI.gear },
  { id: 'help', label: 'Help', icon: PI.help },
];
const TAB_OF_GROUP: Record<string, PaletteTab> = { Tabs: 'tabs', Saved: 'saved', Recent: 'recent', Notes: 'notes', 'This folder': 'here', Comments: 'comments', Chats: 'chats' };
const tabOf = (it: PaletteItem): PaletteTab => it.tab ?? TAB_OF_GROUP[it.group] ?? 'actions';

/// An action's icon: its own, named on its key row, or else its group's.
export const iconFor = (d: KeyDef): string =>
  (d.icon ? (d.icon.startsWith('pi:') ? PI[d.icon.slice(3) as keyof typeof PI] : UI_ICON[d.icon as keyof typeof UI_ICON]) : '') || PI[GROUPS.find(g => g.name === d.group)?.icon as keyof typeof PI ?? 'apps'] || '';

// A loose match: every typed character in order, earlier and tighter is better.
export function score(text: string, q: string): number {
  if (!q) return 1;
  const t = text.toLowerCase(), s = q.toLowerCase();
  const at = t.indexOf(s);
  if (at >= 0) return 1000 - at - (t.length - s.length) * 0.1 + (at === 0 || t[at - 1] === ' ' ? 200 : 0);
  let i = 0, gaps = 0, last = -1, initials = true;
  for (const ch of s) {
    const j = t.indexOf(ch, last + 1);
    if (j < 0) return 0;
    if (j > 0 && !/[\s\-_/.]/.test(t[j - 1])) initials = false;
    gaps += j - last - 1; last = j; i++;
  }
  // Letters scattered across the text are not a match ("sett" is not in "Copy
  // selected paths"); only initials ("sbn" for "Sort by name") or a near-miss
  // such as a dropped letter count.
  if (!initials && gaps > s.length) return 0;
  return 100 - gaps;
}

let paletteEl: HTMLElement | null = null;
let closePalette: (() => void) | null = null;
export function paletteOpen(): boolean { return !!paletteEl; }
/** The palette key: opens the palette, or closes it when it is already up. */
export function togglePalette(): void {
  if (paletteEl) closePalette?.(); else openPalette();
}

export function openPalette(prefill = ''): void {
  if (paletteEl) { paletteEl.querySelector('input')?.focus(); return; }
  const ctx = contextOf();
  const cmds: PaletteItem[] = KEYMAP.filter(d => d.id !== 'palette' && canRun(d.id) && (d.scope === undefined || d.scope === 'any' || ctx.scopes.has(d.scope)))
    .map(d => ({ title: d.title, keys: d.keys, group: d.group, tab: 'actions', icon: iconFor(d), run: () => { if (runCommand(d.id)) countUse(d.id, 'palette'); } }));
  const items: PaletteItem[] = [...cmds];
  const late: Promise<PaletteItem[]>[] = [];
  for (const f of sources) {
    try { const r = f(); if (Array.isArray(r)) items.push(...r); else late.push(r); } catch { /* a broken source leaves the rest */ }
  }
  const box = document.createElement('div');
  box.className = 'fe-pal-wrap';
  box.innerHTML = `<div class="fe-pal" role="dialog" aria-label="Command palette">
    <div class="fe-pal-q">${GLYPH.search}
      <input type="text" placeholder="Type a command or a place" spellcheck="false" autocomplete="off" aria-label="Command or place"><kbd>esc</kbd></div>
    <div class="fe-pal-tabs" role="tablist"></div>
    <div class="fe-pal-list" role="listbox"></div>
    <div class="fe-pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↩</kbd> run</span><span><kbd>⌥↩</kbd> background tab</span><span><kbd>⇥</kbd><kbd>⇧⇥</kbd> tabs</span></div>
  </div>`;
  paletteEl = box;
  const input = box.querySelector('input')!;
  const tabsEl = box.querySelector<HTMLElement>('.fe-pal-tabs')!;
  const list = box.querySelector<HTMLElement>('.fe-pal-list')!;
  let shown: PaletteItem[] = [];
  let at = 0;
  let tab: PaletteTab | 'all' = 'all';
  // Settings rows and Help cards are about bfb, so on equal terms the thing itself comes first.
  const about = (t: PaletteTab) => t === 'settings' ? 60 : t === 'help' ? 90 : 0;
  const matches = (it: PaletteItem, q: string) => Math.max(score(it.title, q), score(it.sub ?? '', q) * 0.6, q ? score((it.keys ?? []).join(' '), q) * 0.9 : 0);
  const paint = () => {
    const q = input.value.trim();
    // Each entry is scored once; the tabs count the matches, and an empty one dims.
    const hits = items.map(it => ({ it, s: matches(it, q), t: tabOf(it) })).filter(x => x.s > 0);
    // One of those found only by the page it is on ("read" and everything under Reading) waits in its own tab, unless nothing else matches.
    const named = hits.filter(x => !about(x.t) || !q || score(x.it.title, q) > 0), all = named.length ? named : hits;
    const counts = new Map<string, number>([['all', all.length]]);
    for (const x of hits) counts.set(x.t, (counts.get(x.t) ?? 0) + 1);
    tabsEl.innerHTML = TABS.map(t => `<button type="button" role="tab" class="fe-pal-tab${t.id === tab ? ' on' : ''}${counts.get(t.id) ? '' : ' is-empty'}" data-tab="${t.id}" title="${t.label}" aria-selected="${t.id === tab}" tabindex="-1">${t.icon}<span>${t.label}</span>${counts.get(t.id) ? `<i>${counts.get(t.id)}</i>` : ''}</button>`).join('');
    if (tab !== 'all') tabsEl.querySelector('.on')?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    const listed = new Set<string>();
    shown = (tab === 'all' ? all : hits.filter(x => x.t === tab))
      .sort((a, b) => q ? b.s - about(b.t) - a.s + about(a.t) : 0)
      .filter(({ it }) => { const p = it.path?.replace(/(.)\/$/, '$1'); if (!q || tab !== 'all' || !p) return true; const fresh = !listed.has(p); listed.add(p); return fresh; })
      .slice(0, 80).map(x => x.it);
    at = Math.min(at, Math.max(0, shown.length - 1));
    let lastGroup = '';
    list.innerHTML = shown.length ? shown.map((it, i) => {
      const head = !q && it.group !== lastGroup ? `<div class="fe-pal-g sect" data-level="group">${esc(it.group)}</div>` : '';
      lastGroup = it.group;
      return `${head}<div class="row fe-pal-i${i === at ? ' on' : ''}" role="option" aria-selected="${i === at}" data-i="${i}" data-tab="${tabOf(it)}">${it.icon ?? ''}<span class="fe-pal-t">${marked(it.title, q ? spotsOf(it.title, [q]) : [])}</span>${it.sub ? `<span class="fe-pal-s">${esc(it.sub)}</span>` : ''}${(it.keys ?? []).slice(0, 1).map(k => `<kbd>${esc(k)}</kbd>`).join('')}</div>`;
    }).join('') : (late.length && tab !== 'all' && !counts.get(tab) ? emptyHtml('loading', 'Loading…') : emptyHtml('filtered', 'Nothing matches', { hint: 'Try fewer letters, or another tab' }));
    if (at > 0 || list.scrollTop > 0) list.querySelector('.on')?.scrollIntoView({ block: 'nearest' });
  };
  const setTab = (t: PaletteTab | 'all') => { tab = t; at = 0; paint(); };
  const fire = (i: number, alt = false) => {
    const it = shown[i];
    if (!it) return;
    layer.close('pick');
    if (alt && it.runAlt) it.runAlt(); else it.run();
  };
  input.addEventListener('input', () => { at = 0; paint(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % Math.max(1, shown.length); paint(); }
    else if (e.key === 'Enter') { e.preventDefault(); fire(at, e.altKey); }
    // The first Esc clears the words and the second closes, so a press too many never reaches the box underneath.
    else if (e.key === 'Escape') { e.preventDefault(); input.value = ''; at = 0; paint(); }
    else if (e.key === 'Tab') {
      // Tab and Shift+Tab walk the tabs, skipping the empty ones.
      e.preventDefault();
      const ids = TABS.map(t => t.id);
      const live = ids.filter(id => id === 'all' || tabsEl.querySelector(`[data-tab="${id}"]:not(.is-empty)`));
      const i = live.indexOf(tab);
      setTab(live[(i + (e.shiftKey ? -1 : 1) + live.length) % live.length]);
    }
    e.stopPropagation();
  });
  tabsEl.addEventListener('click', e => { const b = (e.target as Element).closest<HTMLElement>('.fe-pal-tab'); if (b) { setTab(b.dataset.tab as PaletteTab | 'all'); input.focus(); } });
  list.addEventListener('mousemove', e => {
    const row = (e.target as Element).closest<HTMLElement>('.fe-pal-i');
    if (row && Number(row.dataset.i) !== at) { at = Number(row.dataset.i); list.querySelectorAll('.fe-pal-i').forEach(r => { r.classList.toggle('on', r === row); r.setAttribute('aria-selected', String(r === row)); }); }
  });
  list.addEventListener('click', e => { const row = (e.target as Element).closest<HTMLElement>('.fe-pal-i'); if (row) fire(Number(row.dataset.i), e.altKey); });
  input.value = prefill;
  paint();
  for (const p of late) p.then(r => { if (paletteEl !== box) return; items.push(...r); paint(); }).catch(() => { /* that tab stays empty */ });
  // The palette sits over every other layer; focus goes back to where it was when it closes.
  const layer = openLayer(box, { kind: 'command', place: 'none', focus: input, backdrop: box, keepOnEsc: () => !!input.value, onClose: () => { paletteEl = null; closePalette = null; } });
  closePalette = () => layer.close('api');
}
