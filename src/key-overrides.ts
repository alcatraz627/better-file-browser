// The owner's own keys. Settings, Keyboard changes any key in the map; this
// keeps those choices, puts them into KEYMAP so every reader of it (palette,
// Help, tooltips, badges) shows them, and says when two actions would clash.
//
// A command that acts differently per key ("Previous or next") is told the key
// it shipped with, so its code never learns that the person moved it.
import { KEYMAP, type KeyDef, type Scope } from './keymap';
import { jsonPref } from './storage';
import { onKvChange } from './kv';

export const KEYS_KEY = 'bfb-keys-v1';
type Stored = Record<string, string[]>;
const isStored = (v: unknown): boolean => !!v && typeof v === 'object' && !Array.isArray(v)
  && Object.values(v).every(l => Array.isArray(l) && l.every(k => typeof k === 'string'));
const store = jsonPref<Stored>(KEYS_KEY, {}, isStored);

// Controls the person gave a key in Settings, Keyboard, that ship without one.
export const OWN_KEY = 'bfb-key-own-v1';
export interface OwnRow { id: string; sel: string; title: string }
const isOwn = (v: unknown): boolean => Array.isArray(v) && v.every(r => !!r && typeof r.id === 'string' && typeof r.sel === 'string' && typeof r.title === 'string');
const ownStore = jsonPref<OwnRow[]>(OWN_KEY, [], isOwn);

const DEFAULTS = new Map(KEYMAP.map(d => [d.id, [...d.keys]]));
// What each command answers now, place by place; '' is a place with no key.
const now = new Map<string, string[]>(KEYMAP.map(d => [d.id, [...d.keys]]));
const byId = new Map(KEYMAP.map(d => [d.id, d]));
const DIGITS = '1…9';

export const defaultKeys = (id: string): string[] => DEFAULTS.get(id) ?? [];
export const currentKeys = (id: string): string[] => now.get(id) ?? [];
export const isChanged = (id: string): boolean => currentKeys(id).join('\n') !== defaultKeys(id).join('\n');
export const changedIds = (): string[] => KEYMAP.filter(d => isChanged(d.id)).map(d => d.id);

const watchers: (() => void)[] = [];
/** Run `fn` after any key changes, here or in another tab. */
export function onKeysChange(fn: () => void): void { watchers.push(fn); }

const ownDef = (r: OwnRow): KeyDef => ({ id: r.id, group: 'Your keys', title: r.title, keys: [], own: true, button: r.sel, icon: 'keyboard' });
// Put the person's own controls in the map, once each, before their keys are applied.
function addOwnRows(): void {
  for (const r of ownStore.get()) {
    if (byId.has(r.id)) continue;
    const d = ownDef(r);
    KEYMAP.push(d);
    byId.set(d.id, d);
    DEFAULTS.set(d.id, []);
    now.set(d.id, []);
  }
}

function apply(): void {
  addOwnRows();
  const mine = store.get();
  for (const d of KEYMAP) {
    const keys = d.fixed ? defaultKeys(d.id) : mine[d.id] ?? defaultKeys(d.id);
    now.set(d.id, [...keys]);
    d.keys = keys.filter(Boolean);
  }
}

/** Put the stored keys in force. Called once, before the page is drawn. */
export function loadKeys(): void {
  apply();
  onKvChange(k => { if (k === KEYS_KEY || k === OWN_KEY) { apply(); watchers.forEach(f => f()); } });
}

/** Give a command these keys, or its own back with null. */
export function setKeys(changes: Record<string, string[] | null>): void {
  const mine = store.get();
  for (const [id, keys] of Object.entries(changes)) {
    if (!keys || keys.join('\n') === defaultKeys(id).join('\n')) delete mine[id];
    else mine[id] = keys;
  }
  store.set(mine);
  apply();
  watchers.forEach(f => f());
}

const capText = (k: string) => k.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));

/** The key an action answers to now, as a key cap; '' when it has none. A cap drawn here follows a key changed in Settings. */
export function keyCap(id: string, cls = '', tag = 'kbd', digit?: number): string {
  const k = capOf(id, digit);
  return k ? `<${tag} data-key-of="${id}"${digit ? ` data-key-digit="${digit}"` : ''}${cls ? ` class="${cls}"` : ''}>${capText(k)}</${tag}>` : '';
}
// A digit row ('v 1…9') drawn for one of its digits reads 'v 3'.
const capOf = (id: string, digit?: number): string => {
  const k = currentKeys(id).find(Boolean) ?? '';
  return digit && k.endsWith(DIGITS) ? k.slice(0, -DIGITS.length) + digit : k;
};

/** Rewrite every key cap on the page after a key moves. */
export function repaintKeyCaps(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-key-of]').forEach(e => { const k = capOf(e.dataset.keyOf!, Number(e.dataset.keyDigit) || undefined); e.textContent = k; e.hidden = !k; });
}
if (typeof document !== 'undefined') onKeysChange(() => repaintKeyCaps());

/** The stored choices as they are, so a change can be taken back whole. */
export const keysSnapshot = (): Stored => store.get();
export function restoreKeys(s: Stored): void { store.set(s); apply(); watchers.forEach(f => f()); }

/** The shipped key a press stands for in this command, or '' when the press is not one of its keys. */
export function ranAs(d: KeyDef, tok: string): string {
  const keys = currentKeys(d.id), was = defaultKeys(d.id);
  for (let i = 0; i < keys.length; i++) {
    const own = was[i] ?? was[0] ?? tok;
    if (keys[i].endsWith(DIGITS)) {
      const n = tok.slice(-1);
      if (/[1-9]/.test(n) && tok === keys[i].slice(0, -3) + n) return own.slice(0, -3) + n;
    } else if (keys[i] && keys[i] === tok) return own;
  }
  return '';
}

/** How a key that some screen writes by hand ("⌘B" in a tooltip) reads now, where `scopes` are the places that screen belongs to. */
export function shownKey(written: string, scopes: Scope[]): string {
  const key = written.replace('↵', '↩');
  for (const d of KEYMAP) {
    if (!d.scope || !scopes.includes(d.scope)) continue;
    const at = defaultKeys(d.id).indexOf(key);
    if (at >= 0 && isChanged(d.id)) return currentKeys(d.id)[at] || '';
  }
  return written;
}

// Editing a key.

const base = (k: string) => k.replace(/^[⌘⌃⌥⇧]+(?=.)/, '');
const isChord = (k: string) => /^[⌘⌃⌥]/.test(k) || /^⇧?F\d+$/.test(k);
// Chrome and macOS take these before the page hears them.
const TAKEN = new Set(['⌘T', '⌘W', '⌘N', '⌘Q', '⌘M', '⌘H', '⌘⇧T', '⌘⇧W', '⌘⇧N', '⌘⌥I', '⌘L', '⌘⇧Q', '⌘`', '⌘Space', '⌃Space', '⌘⇧3', '⌘⇧4', '⌘⇧5']);
const typesText = (d: KeyDef) => !!d.field || d.scope === 'editor' || d.scope === 'comment';

/** Why this command cannot have this key, in a few words; '' when it can. */
export const refuse = (id: string, key: string): string => refuseFor(byId.get(id)!, key);
function refuseFor(d: KeyDef, key: string): string {
  if (TAKEN.has(key)) return 'Chrome or macOS uses this key';
  if (key.split(' ').some(p => base(p) === 'Esc' || base(p) === '⇥')) return 'Esc and Tab stay as they are';
  if (typesText(d) && (key.includes(' ') || !isChord(key))) return 'Needs ⌘, ⌥, ⌃ or an F key, since you type here';
  if (!d.own && key.includes(' ')) return 'One key only here';
  const held = clashesFor(d, key).find(c => !c.both && byId.get(c.id)!.fixed);
  if (held) return `${held.title}: that key cannot move`;
  return '';
}

export interface Clash { id: string; title: string; key: string; /** Both can stay: each runs in its own place. */ both: boolean }
const scopeOf = (d: KeyDef) => d.scope ?? 'any';
const samePlace = (a: string, b: string) => a === b || (a === 'tree' && b === 'listing') || (a === 'listing' && b === 'tree');
const MAIN = new Set(['listing', 'tree', 'file']);
const firstOf = (k: string) => k.split(' ')[0];

/** The other actions that would stop working, or share the key, if `id` took it. */
export const clashes = (id: string, key: string): Clash[] => clashesFor(byId.get(id)!, key);
function clashesFor(d: KeyDef, key: string): Clash[] {
  const id = d.id, out: Clash[] = [];
  for (const o of KEYMAP) {
    if (o.id === id) continue;
    const same = samePlace(scopeOf(o), scopeOf(d));
    // An anywhere key and a page's own key meet on the listing and on a file page. In the sidebar, a
    // preview or a dialog the place's own key simply wins while the keyboard is there, as it ships.
    const pair = [scopeOf(o), scopeOf(d)];
    const near = same || (pair.includes('any') && pair.some(s => MAIN.has(s)));
    if (!near || (!same && (typesText(d) || typesText(o)))) continue;
    for (const k of currentKeys(o.id)) {
      if (!k) continue;
      const digits = k.endsWith(DIGITS) && key.endsWith(DIGITS) ? k === key : k.endsWith(DIGITS) && /[1-9]$/.test(key) && key.slice(0, -1) === k.slice(0, -3);
      // A key that starts a pair ("g" before "g h") cannot also run something alone.
      const starts = !k.includes(' ') !== !key.includes(' ') && firstOf(k) === firstOf(key) && same;
      if (k === key || digits || starts) { out.push({ id: o.id, title: o.title, key: k, both: !same }); break; }
    }
  }
  return out;
}

/** The map writes "e 1…9" for nine keys; recording any one of them means all nine. */
export const asWritten = (id: string, slot: number, key: string): string =>
  defaultKeys(id)[slot]?.endsWith(DIGITS) ? (key.includes(' ') ? key.split(' ')[0] : key) + ' ' + DIGITS : key;

// Keys a surface answers itself (the editor's ⌘B) are moved by sending it the key it knows.
const MODS: Record<string, 'metaKey' | 'shiftKey' | 'altKey' | 'ctrlKey'> = { '⌘': 'metaKey', '⇧': 'shiftKey', '⌥': 'altKey', '⌃': 'ctrlKey' };
const REAL: Record<string, string> = { '↑': 'ArrowUp', '↓': 'ArrowDown', '←': 'ArrowLeft', '→': 'ArrowRight', '↩': 'Enter', '⌫': 'Backspace' };
const sent = new WeakSet<Event>();
export const wasSent = (e: Event): boolean => sent.has(e);

function eventFor(tok: string): KeyboardEvent {
  const init: KeyboardEventInit = { bubbles: true, cancelable: true };
  let k = tok;
  while (k.length > 1 && MODS[k[0]]) { init[MODS[k[0]]] = true; k = k.slice(1); }
  init.key = REAL[k] ?? (/^[A-Z]$/.test(k) && !init.shiftKey ? k.toLowerCase() : k);
  if (/^[a-z0-9]$/i.test(k)) init.code = /\d/.test(k) ? `Digit${k}` : `Key${k.toUpperCase()}`;
  const e = new KeyboardEvent('keydown', init);
  sent.add(e);
  return e;
}

/** Hand a moved key to the surface that answers it. True when the press was used up here. */
export function sendMoved(e: KeyboardEvent, tok: string, inScope: (d: KeyDef) => boolean): boolean {
  const here = KEYMAP.filter(d => !d.own && !d.fixed && isChanged(d.id) && inScope(d));
  const to = here.map(d => ranAs(d, tok)).find(Boolean);
  if (!to && !here.some(d => defaultKeys(d.id).includes(tok))) return false;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (to) (e.target ?? document).dispatchEvent(eventFor(to));
  return true;
}

// Keys for controls that have none.

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
/**
 * A key no action uses anywhere, for a control clicked often: a letter of its
 * name first, then any letter, then the same with ⇧. '' when none is free.
 */
export function freeKeyFor(title: string, id = ''): string {
  const used = new Set(KEYMAP.flatMap(d => currentKeys(d.id)).filter(Boolean).map(firstOf));
  const d: KeyDef = byId.get(id) ?? { id, group: 'Your keys', title, keys: [], own: true };
  const named = [...new Set(title.toLowerCase().replace(/[^a-z]/g, ''))];
  const plain = [...named, ...LETTERS];
  const order = [...plain, ...plain.map(c => '⇧' + c.toUpperCase())];
  return order.find(k => !used.has(k) && !refuseFor(d, k) && !clashesFor(d, k).length) ?? '';
}

/** Give a control on screen a key: it joins the map as one of the person's own rows. */
export function giveKey(r: OwnRow, key: string): void {
  if (!byId.has(r.id)) ownStore.set([...ownStore.get(), r]);
  apply();
  setKeys({ [r.id]: [key] });
}
