// The form controls every page is built from: a row of toggle buttons, a
// slider that steps through set values, a dropdown that lists options with
// icons, a check box and a switch. The first three are plain elements with a
// `value` property and a `change` event, so the code that reads and saves a
// setting treats them like a <select>. upgradeControls() wires every one
// under a root, once; the check box and switch are native and need no wiring.
import { esc } from './utils';
import { CHEVRON_DOWN } from './icons';
import { UI_ICON } from './control-icons';
import { openLayer, rovingFocus } from './layer';

export interface Opt { value: string; label?: string; icon?: string; hint?: string; group?: string; font?: string }
// An option that names a font shows in that font.
const fontAttr = (o: Opt) => o.font ? ` data-font="${esc(o.font)}"` : '';
const drawFonts = (box: HTMLElement) => box.querySelectorAll<HTMLElement>('[data-font]').forEach(e => { e.style.fontFamily = e.dataset.font!; });

/// A row of buttons where one is on, like a segmented control. Options with
/// an icon and no label show only the icon, with the hint as their tooltip.
/// Size lg is for dialogs, where every control is 32px; round is a small pill, for a bar of pills.
export function segHtml(id: string, opts: Opt[], title: string, size: 'md' | 'lg' | 'round' = 'md'): string {
  return `<div class="fe-seg"${id ? ` id="${id}"` : ''}${size === 'md' ? '' : size === 'round' ? ' data-round' : ` data-size="${size}"`} role="radiogroup" aria-label="${esc(title)}" title="${esc(title)}">${opts.map(o =>
    `<button type="button" role="radio" class="fe-seg-b${o.label ? '' : ' ico'}" data-v="${esc(o.value)}" aria-checked="false" tabindex="-1" title="${esc(o.hint ?? o.label ?? o.value)}"${o.label ? '' : ` aria-label="${esc(o.hint ?? o.value)}"`}>${o.icon ?? ''}${o.label ? `<span>${esc(o.label)}</span>` : ''}</button>`).join('')}</div>`;
}

/// A slider over a fixed list of values, with the chosen one shown beside it
/// and a tick for each stop. With `names`, each stop shows its name instead
/// of its number.
export function sliderHtml(id: string, values: number[], unit: string, title: string, names?: string[]): string {
  return `<div class="fe-sld" id="${id}" data-values="${values.join(',')}" data-unit="${esc(unit)}"${names ? ` data-names="${esc(names.join('|'))}"` : ''} title="${esc(title)}">
    <input type="range" min="0" max="${values.length - 1}" step="1" aria-label="${esc(title)}" title="${esc(title)}">
    <output></output>
  </div>`;
}

/// A dropdown button whose list shows each option's icon and a short hint.
/// Options that share a `group` sit under that group's name in the list.
/// Size lg is for dialogs, where every control is 32px; quiet is for a bar of plain buttons.
export function ddHtml(id: string, opts: Opt[], title: string, size: 'md' | 'lg' | 'quiet' = 'md'): string {
  return `<div class="fe-dd" id="${id}"${size === 'md' ? '' : size === 'quiet' ? ' data-quiet' : ` data-size="${size}"`} data-opts="${esc(JSON.stringify(opts))}">
    <button type="button" class="fe-dd-btn" aria-haspopup="listbox" aria-expanded="false" title="${esc(title)}"><span class="fe-dd-cur"></span>${CHEVRON_DOWN}</button>
  </div>`;
}

/// A check box with its label, for an option that is on or off inside a
/// form. A setting in Settings is a Switch instead.
export function checkHtml(id: string, label: string, title: string, checked = false): string {
  return `<label class="fe-check" title="${esc(title)}"><input type="checkbox" id="${id}" title="${esc(title)}"${checked ? ' checked' : ''}><span>${esc(label)}</span></label>`;
}

/// A switch for a setting that takes effect at once. Small sits inside a row
/// of other controls.
export function switchHtml(o: { id?: string; title: string; label?: string; checked?: boolean; small?: boolean; cls?: string; attrs?: string }): string {
  return `<input type="checkbox" role="switch" class="fe-switch${o.small ? ' sm' : ''}${o.cls ? ' ' + o.cls : ''}"${o.id ? ` id="${o.id}"` : ''} title="${esc(o.title)}" aria-label="${esc(o.label ?? o.title)}"${o.checked ? ' checked' : ''}${o.attrs ? ' ' + o.attrs : ''}>`;
}

/// A list edited as chips: each entry a pill with its own remove button, and
/// a box at the end to add more (Enter, comma or leaving the box adds).
/// The value is the entries joined by ", ".
export function chipsHtml(id: string, placeholder: string, title: string, spaces = false): string {
  return `<div class="fe-chipin"${spaces ? ' data-spaces' : ''} id="${id}" title="${esc(title)}"><input class="fe-chipin-in" placeholder="${esc(placeholder)}" spellcheck="false" aria-label="${esc(title)}"></div>`;
}

type Valued = HTMLElement & { value: string };
const fire = (host: HTMLElement) => host.dispatchEvent(new Event('change', { bubbles: true }));

function upgradeSeg(host: HTMLElement): void {
  const btns = [...host.querySelectorAll<HTMLButtonElement>('.fe-seg-b')];
  let cur = '';
  const paint = () => btns.forEach(b => {
    const on = b.dataset.v === cur;
    b.classList.toggle('on', on);
    b.setAttribute('aria-checked', String(on));
    b.tabIndex = on || (!cur && b === btns[0]) ? 0 : -1;
  });
  Object.defineProperty(host, 'value', { get: () => cur, set: (v: string) => { cur = String(v); paint(); } });
  btns.forEach(b => b.addEventListener('click', () => { if (cur !== b.dataset.v) { cur = b.dataset.v!; paint(); fire(host); } }));
  // Arrows move the choice, as in a radio group; Home and End jump.
  rovingFocus(host, '.fe-seg-b', { axis: 'both', onMove: b => b.click() });
  paint();
}

function upgradeSlider(host: HTMLElement): void {
  const values = host.dataset.values!.split(',').map(Number);
  const unit = host.dataset.unit ?? '';
  const names = host.dataset.names?.split('|');
  const range = host.querySelector('input')!;
  const out = host.querySelector('output')!;
  const show = () => {
    const v = values[Number(range.value)];
    out.textContent = names?.[Number(range.value)] ?? `${v}${unit}`;
    if (names) range.setAttribute('aria-valuetext', out.textContent);
    host.style.setProperty('--pct', `${(Number(range.value) / (values.length - 1)) * 100}%`);
  };
  Object.defineProperty(host, 'value', {
    get: () => String(values[Number(range.value)]),
    set: (v: string) => {
      const n = Number(v);
      let best = 0;
      values.forEach((x, i) => { if (Math.abs(x - n) < Math.abs(values[best] - n)) best = i; });
      range.value = String(best); show();
    },
  });
  // Dragging previews live through `input`; letting go saves through `change`.
  range.addEventListener('input', () => { show(); host.dispatchEvent(new Event('input', { bubbles: true })); });
  range.addEventListener('change', e => { e.stopPropagation(); fire(host); });
  show();
}

// One floating list serves every dropdown; it lives on #fe so a dialog's
// scrolling pane cannot clip it.
let list: HTMLElement | null = null;
let closeList: (() => void) | null = null;
function upgradeDd(host: HTMLElement): void {
  const btn = host.querySelector<HTMLButtonElement>('.fe-dd-btn')!;
  const curEl = host.querySelector<HTMLElement>('.fe-dd-cur')!;
  let opts: Opt[] = JSON.parse(host.dataset.opts || '[]');
  let cur = '';
  const paint = () => {
    // Mirrored as an attribute, which pages and tests outside this script can read.
    host.dataset.value = cur;
    const o = opts.find(x => x.value === cur);
    // A saved value missing from the list (a model since removed) still shows.
    curEl.innerHTML = o ? `${o.icon ?? ''}<span${fontAttr(o)}>${esc(o.label ?? o.value)}</span>` : cur ? `<span>${esc(cur)}</span>` : '<span class="fe-dd-none">None</span>';
    drawFonts(curEl);
  };
  Object.defineProperty(host, 'value', { get: () => cur, set: (v: string) => { cur = String(v); paint(); } });
  // Options can change after load (the AI model list arrives late).
  (host as HTMLElement & { setOptions: (o: Opt[]) => void }).setOptions = (o: Opt[]) => { opts = o; host.dataset.opts = JSON.stringify(o); paint(); };

  // While the list is open, keys on the button move through it; focus stays on the button.
  let keys: ((e: KeyboardEvent) => void) | null = null;
  function open(): void {
    closeList?.();
    list = document.createElement('div');
    list.className = 'fe-dd-list';
    const optHtml = (o: Opt) => `<div role="option" class="row fe-dd-opt${o.value === cur ? ' on' : ''}" data-v="${esc(o.value)}" aria-selected="${o.value === cur}">`
      + `${o.icon ?? ''}<span class="fe-dd-l"${fontAttr(o)}>${esc(o.label ?? o.value)}</span>${o.hint ? `<span class="fe-dd-h">${esc(o.hint)}</span>` : ''}</div>`;
    // Options sharing a group sit in a named group, in the order the groups first appear.
    const groups = [...new Set(opts.map(o => o.group ?? ''))];
    list.innerHTML = groups.map(g => {
      const inner = opts.filter(o => (o.group ?? '') === g).map(optHtml).join('');
      return g ? `<div role="group" aria-label="${esc(g)}"><div class="fe-dd-g" aria-hidden="true">${esc(g)}</div>${inner}</div>` : inner;
    }).join('');
    drawFonts(list);
    list.style.minWidth = `${btn.getBoundingClientRect().width}px`;
    const layer = openLayer(list, { kind: 'popover', anchor: btn, align: 'end', role: 'listbox', group: 'menu', onClose: () => { keys = null; list = null; closeList = null; } });
    if (!layer.open) return;
    const items = [...list.querySelectorAll<HTMLElement>('.fe-dd-opt')];
    let at = Math.max(0, items.findIndex(i => i.dataset.v === cur));
    const mark = () => { items.forEach((it, i) => it.classList.toggle('kb', i === at)); items[at]?.scrollIntoView({ block: 'nearest' }); };
    mark();
    const pick = (v: string) => { const changed = v !== cur; cur = v; paint(); layer.close('pick'); btn.focus(); if (changed) fire(host); };
    list.addEventListener('click', e => { const it = (e.target as Element).closest<HTMLElement>('.fe-dd-opt'); if (it) pick(it.dataset.v!); });
    list.addEventListener('mousemove', e => { const it = (e.target as Element).closest<HTMLElement>('.fe-dd-opt'); if (it) { at = items.indexOf(it); mark(); } });
    let typed = '', typedAt = 0;
    keys = e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { at = (at + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; mark(); }
      else if (e.key === 'Home' || e.key === 'End') { at = e.key === 'Home' ? 0 : items.length - 1; mark(); }
      else if (e.key === 'Enter' || (e.key === ' ' && !(typed && Date.now() - typedAt < 700))) { if (items[at]) pick(items[at].dataset.v!); }
      else if (e.key === 'Tab') { layer.close('blur'); return; }
      else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
        // Typing jumps to the first option starting with what was typed.
        typed = Date.now() - typedAt > 700 ? e.key.toLowerCase() : typed + e.key.toLowerCase();
        typedAt = Date.now();
        const hit = items.findIndex(it => (it.querySelector('.fe-dd-l')?.textContent ?? '').toLowerCase().startsWith(typed));
        if (hit >= 0) { at = hit; mark(); }
      } else return;
      e.preventDefault(); e.stopPropagation();
    };
    closeList = () => layer.close('api');
  }
  btn.addEventListener('click', () => { if (btn.getAttribute('aria-expanded') === 'true') closeList?.(); else open(); });
  btn.addEventListener('keydown', e => {
    if (keys) keys(e);
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); }
  });
  paint();
}

function upgradeChips(host: HTMLElement): void {
  const input = host.querySelector<HTMLInputElement>('.fe-chipin-in')!;
  let items: string[] = [];
  const paint = () => {
    host.dataset.value = items.join(', ');   // readable from outside this script, like the dropdown's
    host.querySelectorAll('.chip').forEach(c => c.remove());
    input.insertAdjacentHTML('beforebegin', items.map((t, i) =>
      `<span class="chip" data-fill data-mono><span>${esc(t)}</span><button type="button" class="btn" data-icon data-size="xs" data-tone="danger" data-i="${i}" title="Remove ${esc(t)}" aria-label="Remove ${esc(t)}">${UI_ICON.close}</button></span>`).join(''));
  };
  const commit = () => {
    const add = input.value.split(host.hasAttribute('data-spaces') ? /,/ : /[,\s]+/).map(x => x.trim()).filter(Boolean);
    input.value = '';
    if (!add.length) return;
    items = [...items, ...add.filter(a => !items.includes(a))];
    paint(); fire(host);
  };
  Object.defineProperty(host, 'value', {
    get: () => items.join(', '),
    set: (v: string) => { items = String(v).split(',').map(x => x.trim()).filter(Boolean); paint(); },
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); commit(); }
    else if (e.key === 'Backspace' && !input.value && items.length) { items.pop(); paint(); fire(host); }
  });
  input.addEventListener('blur', commit);
  input.addEventListener('change', e => e.stopPropagation());
  host.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('.chip button');
    if (b) { items.splice(Number(b.dataset.i), 1); paint(); fire(host); input.focus(); }
    else if (e.target === host) input.focus();
  });
}

/// Wire every control under `root` that is not wired yet.
export function upgradeControls(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('.fe-seg:not([data-up])').forEach(h => { h.dataset.up = '1'; upgradeSeg(h); });
  root.querySelectorAll<HTMLElement>('.fe-sld:not([data-up])').forEach(h => { h.dataset.up = '1'; upgradeSlider(h); });
  root.querySelectorAll<HTMLElement>('.fe-dd:not([data-up])').forEach(h => { h.dataset.up = '1'; upgradeDd(h); });
  root.querySelectorAll<HTMLElement>('.fe-chipin:not([data-up])').forEach(h => { h.dataset.up = '1'; upgradeChips(h); });
}

export type ValuedEl = Valued;
export type DropdownEl = Valued & { setOptions: (o: Opt[]) => void };
