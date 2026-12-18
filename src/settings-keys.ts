// Settings, Keyboard: every action with the keys it answers. Click a key and
// press a new one, or two in a row for a pair such as "g h". A key another
// action has is never taken silently: the row says which, and asks.
import { el } from './el';
import { PI } from './icons';
import { stackHeadings } from './heading-stack';
import { esc } from './utils';
import { UI_ICON } from './control-icons';
import { KEYMAP, GROUPS, type KeyDef } from './keymap';
import { keyToken } from './commands';
import { currentKeys, defaultKeys, isChanged, changedIds, setKeys, onKeysChange, refuse, clashes, asWritten, keysSnapshot, restoreKeys, freeKeyFor, giveKey, type Clash } from './key-overrides';
import type { Toast } from './toast';
import { clickedOften, type Often } from './key-use';

// A second key pressed within this long makes a pair.
const PAIR_MS = 900;

const caps = (k: string) => k.split(' ').map(p => `<kbd>${esc(p)}</kbd>`).join('');
const matches = (d: KeyDef, q: string) => !q || `${d.title} ${d.group} ${currentKeys(d.id).join(' ')}`.toLowerCase().includes(q);

interface Asking { id: string; slot: number; key: string; found: Clash[] }

export function initKeySettings(toast: Toast): () => void {
  const host = el('fe-st-keys-list');
  const restack = stackHeadings(host.closest<HTMLElement>('.fe-dlg-pane')!, host);
  const search = el<HTMLInputElement>('fe-st-keys-q');
  const only = el<HTMLInputElement>('fe-st-keys-changed');
  const resetAll = el<HTMLButtonElement>('fe-st-keys-reset');
  // Settings search lifts the panes off the page, so the parts are held, not looked up.
  const count = el('fe-st-keys-n');
  let rec: { id: string; slot: number; first: string; timer: number } | null = null;
  let asking: Asking | null = null;
  let refused: { id: string; text: string } | null = null;

  function slotHtml(d: KeyDef, slot: number, key: string): string {
    const place = d.slots?.[slot] ?? '';
    const on = rec?.id === d.id && rec.slot === slot;
    const name = place ? `${d.title}, ${place}` : d.title;
    const face = on ? (rec!.first ? `${caps(rec!.first)}<i>then</i>` : '<i>Press a key</i>') : key ? caps(key) : '<i>None</i>';
    return `<span class="fe-key-slot">${place ? `<span class="fe-key-place">${esc(place)}</span>` : ''}<button type="button" class="fe-key-k${on ? ' on' : ''}" data-slot="${slot}" title="Change the key" aria-label="Change the key: ${esc(name)}">${face}</button>${
      on ? `<button type="button" class="btn fe-key-none" data-icon data-size="sm" title="Remove this key" aria-label="Remove this key">${UI_ICON.trash}</button>` : ''}</span>`;
  }

  function rowHtml(d: KeyDef): string {
    const keys = currentKeys(d.id), changed = isChanged(d.id);
    const adding = rec?.id === d.id && rec.slot >= keys.length;
    const shown = adding ? [...keys, ''] : keys;
    const slots = shown.map((k, i) => slotHtml(d, i, k)).join('');
    const ctl = d.fixed
      ? `<span class="fe-key-fixed" title="A standard key">${keys.map(k => caps(k.replace('hold ', ''))).join('')}${UI_ICON.lock}</span>`
      : slots
        + (d.slots || adding ? '' : `<button type="button" class="btn fe-key-add" data-icon data-size="sm" title="Add a key" aria-label="Add a key for ${esc(d.title)}">${UI_ICON.add}</button>`)
        + `<button type="button" class="btn fe-key-reset" data-icon data-size="sm" title="Back to ${esc(defaultKeys(d.id).join(' or ') || 'no key')}" aria-label="Reset ${esc(d.title)}"${changed ? '' : ' disabled'}>${UI_ICON.reset}</button>`;
    return `<div class="fe-set fe-key${changed ? ' changed' : ''}" data-id="${d.id}"><div class="fe-set-tx"><span class="fe-set-l">${esc(d.title)}</span></div><div class="fe-set-c fe-key-c">${ctl}</div>${noticeHtml(d)}</div>`;
  }

  // A control clicked often: its key row when it has one, or a free key to give it.
  function oftenHtml(u: Often): string {
    const d = KEYMAP.find(x => x.id === u.id);
    if (d && currentKeys(d.id).some(Boolean)) return rowHtml(d);
    const title = d?.title ?? u.title, sel = d?.button ?? u.sel;
    const key = title && sel && !d?.fixed ? freeKeyFor(title, d?.id ?? u.id) : '';
    if (!key) return '';
    return `<div class="fe-set fe-key" data-id="${esc(u.id)}"><div class="fe-set-tx"><span class="fe-set-l">${esc(title!)}</span><span class="fe-set-d">${u.clicks} clicks</span></div><div class="fe-set-c fe-key-c">`
      + `<button type="button" class="btn" data-size="sm" data-tone="accent" data-give="${esc(key)}" data-sel="${esc(sel!)}" data-title="${esc(title!)}" title="Press ${esc(key)} to click it">${UI_ICON.keyboard}Use ${caps(key)}</button></div></div>`;
  }

  function noticeHtml(d: KeyDef): string {
    if (refused?.id === d.id) return `<div class="notice fe-key-ask" data-tone="warn" role="status"><span>${esc(refused.text)}</span></div>`;
    if (asking?.id !== d.id) return '';
    const { key, found } = asking;
    const both = found.every(c => c.both);
    const names = found.slice(0, 3).map(c => `${c.title} (${c.key})`).join(', ') + (found.length > 3 ? ` and ${found.length - 3} more` : '');
    return `<div class="notice fe-key-ask" data-tone="warn" role="alert"><span><kbd>${esc(key)}</kbd> is used by ${esc(names)}</span><span class="fe-st-plan-acts">
      <button type="button" class="btn" data-size="sm" data-tone="accent" data-ask="take" title="Take the key from there">${UI_ICON.check}Replace</button>
      ${both ? `<button type="button" class="btn" data-size="sm" data-ask="both" title="Each runs in its own place">${UI_ICON.stack}Keep both</button>` : ''}
      <button type="button" class="btn" data-size="sm" data-ask="no" title="Leave the keys as they are">${UI_ICON.close}Cancel</button></span></div>`;
  }

  function render(): void {
    const at = document.activeElement?.closest<HTMLElement>('.fe-key')?.dataset.id;
    const q = search.value.trim().toLowerCase();
    const show = (d: KeyDef) => matches(d, q) && (!only.checked || isChanged(d.id));
    // The keys of what is clicked most, first, while nothing narrows the list.
    const often = q || only.checked ? [] : clickedOften().map(oftenHtml).filter(Boolean).slice(0, 6);
    host.innerHTML = (often.length ? `<section class="fe-set-group"><h3 class="sect fe-set-h" data-level="group">${PI.recent}<span>Clicked often</span></h3><div class="fe-set-card card">${often.join('')}</div></section>` : '') + GROUPS.map(g => {
      const defs = KEYMAP.filter(d => d.group === g.name && show(d));
      return defs.length ? `<section class="fe-set-group"><h3 class="sect fe-set-h" data-level="group">${PI[g.icon] ?? ''}<span>${esc(g.name)}</span></h3><div class="fe-set-card card">${defs.map(rowHtml).join('')}</div></section>` : '';
    }).join('') || `<p class="fe-set-note">${only.checked && !q ? 'No keys changed' : 'No action matches'}</p>`;
    const n = changedIds().length;
    count.textContent = n ? String(n) : '';
    resetAll.disabled = !n;
    if (at && !host.contains(document.activeElement)) host.querySelector<HTMLElement>(`.fe-key[data-id="${at}"] button:not(:disabled)`)?.focus({ preventScroll: true });
    restack();
  }

  // While a key is being recorded every press belongs to it, before any command.
  function onPress(e: KeyboardEvent): void {
    if (!rec) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (/^(Shift|Meta|Alt|Control|CapsLock|Fn)$/.test(e.key) || e.repeat) return;
    const tok = keyToken(e);
    if (tok === 'Esc') { stop(); render(); return; }
    clearTimeout(rec.timer);
    if (rec.first) { take(`${rec.first} ${tok}`); return; }
    rec.first = tok;
    // A pair starts with a plain key and never belongs to a surface that takes one key only.
    const d = KEYMAP.find(x => x.id === rec!.id)!;
    if (/^[⌘⌃⌥]/.test(tok) || !d.own || d.field || defaultKeys(d.id)[rec.slot]?.endsWith('1…9')) { take(tok); return; }
    rec.timer = window.setTimeout(() => { if (rec) take(rec.first); }, PAIR_MS);
    render();
  }
  function stop(): void {
    if (rec) clearTimeout(rec.timer);
    rec = null;
    window.removeEventListener('keydown', onPress, true);
    document.removeEventListener('pointerdown', onAway, true);
  }
  const onAway = (e: PointerEvent) => { if (!(e.target as Element).closest('.fe-key-k.on, .fe-key-none')) { const first = rec?.first; if (first) take(first); else { stop(); render(); } } };
  function record(id: string, slot: number): void {
    stop();
    asking = null; refused = null;
    rec = { id, slot, first: '', timer: 0 };
    window.addEventListener('keydown', onPress, true);
    document.addEventListener('pointerdown', onAway, true);
    render();
    host.querySelector<HTMLElement>('.fe-key-k.on')?.focus({ preventScroll: true });
  }

  function take(pressed: string): void {
    const { id, slot } = rec!;
    stop();
    const key = asWritten(id, slot, pressed);
    const why = refuse(id, key);
    if (why) { refused = { id, text: why }; render(); return; }
    const found = clashes(id, key);
    if (currentKeys(id)[slot] === key) { render(); return; }
    if (found.length) { asking = { id, slot, key, found }; render(); host.querySelector<HTMLElement>('[data-ask="take"]')?.focus(); return; }
    put(id, slot, key, []);
  }

  function put(id: string, slot: number, key: string, from: Clash[]): void {
    const before = keysSnapshot();
    const d = KEYMAP.find(x => x.id === id)!;
    const next = [...currentKeys(id)];
    next[slot] = key;
    const changes: Record<string, string[]> = { [id]: d.slots ? next : next.filter(Boolean) };
    for (const c of from) {
      const o = KEYMAP.find(x => x.id === c.id)!;
      const left = currentKeys(c.id).map(k => (k === c.key ? '' : k));
      changes[c.id] = o.slots ? left : left.filter(Boolean);
    }
    asking = null;
    setKeys(changes);
    toast(key ? `${d.title}: ${key}` : `${d.title}: key removed`, 6000, { label: 'Undo', run: () => restoreKeys(before) });
  }

  host.addEventListener('click', e => {
    const t = e.target as Element, row = t.closest<HTMLElement>('.fe-key');
    if (!row) return;
    const id = row.dataset.id!;
    const k = t.closest<HTMLElement>('.fe-key-k');
    const ask = t.closest<HTMLElement>('[data-ask]')?.dataset.ask;
    const give = t.closest<HTMLElement>('[data-give]');
    if (give) {
      const before = keysSnapshot(), key = give.dataset.give!, title = give.dataset.title!;
      if (KEYMAP.some(x => x.id === id)) setKeys({ [id]: [key] });
      else giveKey({ id, sel: give.dataset.sel!, title }, key);
      toast(`${title}: ${key}`, 6000, { label: 'Undo', run: () => restoreKeys(before) });
    } else if (t.closest('.fe-key-none')) { const slot = rec?.slot ?? 0; stop(); if (slot < currentKeys(id).length) put(id, slot, '', []); else render(); }
    else if (k) record(id, Number(k.dataset.slot));
    else if (t.closest('.fe-key-add')) record(id, currentKeys(id).length);
    else if (t.closest('.fe-key-reset')) { const before = keysSnapshot(); setKeys({ [id]: null }); toast('Key reset', 6000, { label: 'Undo', run: () => restoreKeys(before) }); }
    else if (ask && asking) {
      const a = asking;
      if (ask === 'no') { asking = null; render(); }
      else put(a.id, a.slot, a.key, ask === 'take' ? a.found : []);
    }
  });
  search.addEventListener('input', render);
  only.addEventListener('change', render);
  resetAll.addEventListener('click', () => {
    const before = keysSnapshot();
    restoreKeys({});
    toast('Every key reset', 8000, { label: 'Undo', run: () => restoreKeys(before) });
  });
  onKeysChange(() => { asking = null; refused = null; render(); });
  render();
  // Closing Settings while a key is being recorded must give the keyboard back.
  return () => { stop(); asking = null; refused = null; render(); };
}

/** The Keyboard tab's fixed parts; the list is drawn by initKeySettings. */
export const keysPane = (switchOn: string): string => `
  <div class="fe-keys-bar">
    <input type="search" id="fe-st-keys-q" class="tb" data-size="lg" data-lead="search" placeholder="Find an action or a key" spellcheck="false" title="Filter the list" aria-label="Find an action or a key">
    <label class="fe-fv-tree" title="Only the keys you changed">${switchOn}<span>Changed</span><span class="badge" id="fe-st-keys-n"></span></label>
    <button type="button" id="fe-st-keys" class="btn" data-size="lg" data-variant="outline" title="Open the keyboard map">${UI_ICON.keyboard}Map</button>
    <button type="button" id="fe-st-keys-reset" class="btn" data-size="lg" data-variant="outline" title="Every key back to its default">${UI_ICON.reset}Reset all</button>
  </div>
  <div id="fe-st-keys-list"></div>`;
