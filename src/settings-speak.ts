// Speak to Settings: "light mode, bigger text, and hide the dates' year". Every
// choice, switch and slider can be said. Boxes that are typed in are left out,
// because what they hold is a path, a command or a prompt, and so is the switch
// that puts this Mac's folders on the network.
import { bind } from './commands';
import type { Opt, ValuedEl } from './controls';
import type { Dialog } from './dialog';
import { MOST_FIELDS, type SayField } from './ears';
import { changedRows, fillForm, unfillForm, type Handle } from './form-fields';
import { hideChanged } from './changed-card';
import { revealSetting } from './settings-search';
import { canSpeak, speakInto } from './speak-into';

const CONTROL = '.fe-switch,.fe-seg,.fe-sld,.fe-dd,input[type=radio]';
const NOT_SAID = '#fe-st-phone';
type Bare = { field: Omit<SayField, 'id' | 'label' | 'group' | 'hint'>; find(): HTMLElement | null; get(): string; set(v: unknown): void };

const words = (e: Element | null | undefined): string => {
  const own = e?.cloneNode(true) as Element | undefined;
  own?.querySelectorAll('[data-key-of],input,button').forEach(x => x.remove());
  return own?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
};

/** The choices a control offers, in the words it shows. */
function optionsOf(e: HTMLElement): { value: string; label: string }[] {
  if (e.matches('.fe-seg')) return [...e.querySelectorAll<HTMLElement>('.fe-seg-b')].map(b => ({ value: b.dataset.v!, label: words(b) || b.getAttribute('aria-label') || b.dataset.v! }));
  if (e.matches('.fe-dd')) return (JSON.parse(e.dataset.opts || '[]') as Opt[]).map(o => ({ value: o.value, label: o.label ?? o.value }));
  const names = e.dataset.names?.split('|');
  return e.dataset.values!.split(',').map((v, i) => ({ value: v, label: names?.[i] ?? `${v}${e.dataset.unit ?? ''}` }));
}

/** A control as something to fill. It is found by its id each time, since a list may be drawn again under it. */
function bare(root: HTMLElement, e: HTMLElement): Bare | null {
  if (e.matches('input[type=radio]')) {
    const name = (e as HTMLInputElement).name, row = e.closest<HTMLElement>('.fe-set')!;
    const all = () => [...root.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)];
    const get = () => all().find(r => r.checked)?.value ?? '';
    return { field: { type: 'choice', value: get(), options: all().map(r => ({ value: r.value, label: r.title })) }, find: () => all()[0] ?? null, get,
      // Nothing picked is the part switched off.
      set: v => { if (v === '') row.querySelector<HTMLElement>('.fe-switch:checked')?.click(); else all().find(r => r.value === v)?.click(); } };
  }
  if (!e.id) return null;
  const find = () => root.querySelector<HTMLElement>(`#${e.id}`);
  if (e.matches('.fe-switch')) {
    // As two choices, which the reader gets right more often than true and false.
    const get = () => (find() as HTMLInputElement | null)?.checked ? 'on' : 'off';
    return { field: { type: 'choice', value: get(), options: [{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }] }, find, get, set: v => { if (get() !== v) find()?.click(); } };
  }
  const get = () => (find() as unknown as ValuedEl | null)?.value ?? '';
  const options = optionsOf(e);
  if (options.length < 2) return null;
  return { field: { type: 'choice', value: get(), options }, find, get, set: v => { const c = find() as unknown as ValuedEl; c.value = String(v); c.dispatchEvent(new Event('change', { bubbles: true })); } };
}

/** Every setting that can be said, those on the open page first. */
export function settingFields(root: HTMLElement): Handle[] {
  const panes = [...root.querySelectorAll<HTMLElement>('.fe-dlg-pane[data-tab]')].sort((a, b) => Number(b.classList.contains('on')) - Number(a.classList.contains('on')));
  const seen = new Set<string>(), out: Handle[] = [];
  for (const pane of panes) for (const row of pane.querySelectorAll<HTMLElement>('.fe-set')) {
    if (row.closest('[hidden]') && row.closest('[hidden]') !== root) continue;
    const name = words(row.querySelector('.fe-set-l')) || row.querySelector('[role="radiogroup"]')?.getAttribute('aria-label') || '';
    const controls = [...row.querySelectorAll<HTMLElement>(CONTROL)].filter(c => !c.matches(`${NOT_SAID},:disabled`));
    const main = controls.find(c => !c.closest('.fe-set-l')) ?? controls[0];
    for (const c of controls) {
      const key = (c as HTMLInputElement).type === 'radio' ? (c as HTMLInputElement).name : c.id;
      const b = !key || seen.has(key) ? null : bare(root, c);
      if (!b) continue;
      seen.add(key);
      const own = c.title || c.getAttribute('aria-label') || '', label = c === main ? name : !name || own.startsWith(name) ? own : `${name}: ${own.toLowerCase()}`;
      if (!label) continue;
      const tab = words(root.querySelector(`.fe-dlg-tab[data-tab="${pane.dataset.tab}"] b`)), card = words(row.closest('section')?.querySelector('h3 > span'));
      out.push({ field: { id: key, label, group: [tab, card].filter(Boolean).join(', '), hint: c === main ? words(row.querySelector('.fe-set-d')) || (c.matches('input[type=radio]') ? undefined : c.title) || undefined : undefined, ...b.field }, get el() { return b.find() ?? c; }, get: b.get, set: b.set });
    }
  }
  return out.slice(0, MOST_FIELDS);
}

/** Wire the button in the dialog's header. Returns what to do when Settings closes. */
export function initSettingsSpeak(root: HTMLElement, dialog: () => Dialog): () => void {
  const btn = root.querySelector<HTMLElement>('#fe-st-speak')!, card = root.querySelector<HTMLElement>('#fe-st-said')!;
  if (!canSpeak()) { btn.hidden = true; return () => hideChanged(card); }
  const box = root.querySelector<HTMLElement>('.fe-dlg-box')!;
  let form: Handle[] = [];
  const speak = speakInto({
    button: () => btn, card, tip: 'Say what to change',
    fields: () => (form = settingFields(box)).map(h => h.field),
    put: async fills => {
      const mine = form, done = await fillForm(mine, fills);
      return { rows: changedRows(mine, done), undo: async () => changedRows(mine, await unfillForm(mine, done)) };
    },
    go: id => {
      const row = form.find(h => h.field.id === id)?.el.closest<HTMLElement>('.fe-set'), tab = row?.closest<HTMLElement>('.fe-dlg-pane')?.dataset.tab;
      if (!row || !tab) return;
      dialog().show(tab);
      requestAnimationFrame(() => revealSetting(row));
    },
  });
  btn.addEventListener('click', speak.toggle);
  bind('st-speak', speak.toggle, () => !root.hidden || (dialog().isOpen() && box.contains(document.activeElement)));
  return speak.close;
}
