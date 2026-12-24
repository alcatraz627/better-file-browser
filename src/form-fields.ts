// The form on a web page, as data and back: the fields a person can see, each
// with its label, kind, choices and what it holds, and a way to put a value in
// that the page takes as typing. Fields that hold a secret are never read,
// named or filled. Nothing here submits, and a page that submits or leaves
// because a field changed is held until the person touches it again.

import type { SayField, SayKind as Kind, SayValue as Value } from './ears';

/** A field with its place on the page. */
export interface Handle { field: SayField; el: HTMLElement; get(): Value; set(v: Value): void }
/** A value that went in: what the field held, and what it holds now. */
export interface Filled { id: string; was: Value; now: Value }

/** The most `lm hear form` takes at once (ears.ts, which would bring the whole notes client onto every website). */
const MOST = 60;
const SETTLE_MS = 120;
/// Long enough for a page that waits a moment before it submits by itself.
const HOLD_MS = 1500;
const TOUCH = ['pointerdown', 'keydown', 'beforeinput'];
const KIND: Record<string, Kind> = { '': 'text', text: 'text', search: 'text', email: 'email', url: 'url', tel: 'tel', number: 'number', range: 'number', date: 'date', month: 'month', time: 'time', 'datetime-local': 'datetime' };
// A postal PIN code is an address, not a secret. Beside a bank, a card or an ATM it is one.
const BANK_PIN = /\b(?:bank|card|atm)\b.*\bpin\b|\bpin\b.*\b(?:bank|card|atm)\b/i;
const SECRET = /passw|passcode|\bpin\b(?!\s*-?\s*code)|\bcvv?\b|\bcvc\b|card.?(number|no\b)|security.?code|one.?time|\botp\b|\bssn\b|aadhaar|\bcc-|verification.?code/i;
const BOX = 'input[type=checkbox],[role=checkbox],[role=switch]', RADIO = 'input[type=radio],[role=radio]';
const FIELD = `input,textarea,select,${BOX},${RADIO}`;

const tidy = (s: string | null | undefined, most = 160): string => { const t = (s ?? '').replace(/\s+/g, ' ').replace(/\s*[*:]+\s*$/, '').trim(); return t.length > most ? `${t.slice(0, most - 1)}…` : t; };

/** Every field under a node, through the open shadow roots that web components draw in. */
function* fieldsUnder(root: ParentNode): Generator<HTMLElement> {
  for (const e of root.querySelectorAll<HTMLElement>('*')) {
    if (e.hasAttribute('data-bfb-overlay')) continue;
    if (e.matches(FIELD)) yield e;
    if (e.shadowRoot) yield* fieldsUnder(e.shadowRoot);
  }
}

/** Whether a person can see it and change it. A field parked off the page is a trap for robots, not a question. */
function usable(e: HTMLElement): boolean {
  if ((e as HTMLInputElement).disabled || (e as HTMLInputElement).readOnly || e.getAttribute('aria-disabled') === 'true' || e.getAttribute('aria-readonly') === 'true') return false;
  if (e.closest('[aria-hidden="true"],[inert],fieldset[disabled]') || e.checkVisibility?.({ visibilityProperty: true }) === false) return false;
  const r = e.getBoundingClientRect();
  return r.right + scrollX >= 0 && r.bottom + scrollY >= 0;
}

/** An element's words without those of the controls inside it. */
function wordsOf(e: Element | null | undefined): string {
  if (!e) return '';
  if (!e.querySelector('input,select,textarea,button,option,script,style')) return tidy(e.textContent);
  const c = e.cloneNode(true) as Element;
  c.querySelectorAll('input,select,textarea,button,script,style').forEach(x => x.remove());
  return tidy(c.textContent);
}
const byIds = (e: Element, attr: string): string => {
  const root = e.getRootNode() as Document | ShadowRoot;
  return tidy((e.getAttribute(attr) ?? '').split(/\s+/).filter(Boolean).map(id => wordsOf(root.getElementById(id))).join(' '));
};
/** The words just before a field that has no label of its own, as older forms and tables lay them out. */
function wordsBefore(e: Element): string {
  for (let at: Element | null = e, up = 0; at && up < 3 && !at.matches('form,fieldset,body'); at = at.parentElement, up++) {
    const near = at.previousSibling?.nodeType === Node.TEXT_NODE ? tidy(at.previousSibling.textContent) : '';
    const prev = at.previousElementSibling;
    const said = near || (prev && !prev.matches(FIELD) && !prev.querySelector(FIELD) ? wordsOf(prev) : '');
    if (said && said.length <= 120) return said;
  }
  return '';
}
const human = (s: string): string => tidy(s.replace(/\[|\]|[_.-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2'));

const ownLabel = (e: HTMLElement): string =>
  tidy([...((e as HTMLInputElement).labels ?? [])].map(wordsOf).join(' ')) || byIds(e, 'aria-labelledby') || tidy(e.getAttribute('aria-label'));
const labelOf = (e: HTMLElement): string =>
  ownLabel(e) || wordsBefore(e) || tidy(e.getAttribute('placeholder')) || tidy(e.title) || human(e.getAttribute('name') || e.id || '');
/** A tick or a dot is labelled by what stands after it when nothing names it. */
const optionLabel = (e: HTMLElement): string => ownLabel(e) || (e.matches('input') ? '' : wordsOf(e)) || tidy(e.nextSibling?.textContent) || human((e as HTMLInputElement).value || '');
const legendOf = (e: Element): string => wordsOf(e.closest('fieldset')?.querySelector(':scope > legend'));
const groupBox = (e: Element): Element | null => e.closest('[role="radiogroup"],[role="group"],fieldset');
const groupLabel = (e: Element): string => {
  const box = groupBox(e);
  return box ? byIds(box, 'aria-labelledby') || tidy(box.getAttribute('aria-label')) || legendOf(e) || wordsBefore(box) : '';
};

const isSecret = (e: HTMLElement, label: string): boolean => {
  const about = `${groupLabel(e)} ${label} ${human(e.getAttribute('name') ?? '')} ${human(e.id)}`;
  return /password|^cc-|one-time-code/.test(e.getAttribute('autocomplete') ?? '') || SECRET.test(about) || BANK_PIN.test(about);
};

const isOn = (e: HTMLElement): boolean => e instanceof HTMLInputElement ? e.checked : e.getAttribute('aria-checked') === 'true';
/** Ticked and unticked by a click, which is what every page listens for. */
const turn = (e: HTMLElement, on: boolean): void => {
  if (isOn(e) === on) return;
  e.click();
  // A radio cannot be clicked off, which Undo may need.
  if (!on && e instanceof HTMLInputElement && e.checked) { e.checked = false; tell(e); }
};
const tell = (e: HTMLElement): void => { e.dispatchEvent(new Event('input', { bubbles: true, composed: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
const list = (v: Value): string[] => Array.isArray(v) ? v : v === '' || typeof v === 'boolean' ? [] : [v];

type Bare = Omit<Handle, 'field'> & { field: Omit<SayField, 'id'> };

function typed(e: HTMLInputElement | HTMLTextAreaElement): Bare {
  const type = e instanceof HTMLTextAreaElement ? 'longtext' : KIND[e.type];
  return { el: e, field: { label: labelOf(e), type, value: e.value, group: legendOf(e) }, get: () => e.value, set: v => { e.value = String(v); tell(e); } };
}
function select(e: HTMLSelectElement): Bare {
  const many = e.multiple, options = [...e.options].filter(o => !o.disabled && (o.value || many)).map(o => ({ value: o.value, label: tidy(o.label || o.text) }));
  const get = (): Value => many ? [...e.selectedOptions].map(o => o.value) : e.value;
  return { el: e, field: { label: labelOf(e), type: many ? 'many' : 'choice', value: get(), options, group: legendOf(e) }, get, set: v => {
    if (many) for (const o of e.options) o.selected = list(v).includes(o.value);
    // Back to nothing chosen, when that is how it stood.
    else if (v === '') e.selectedIndex = [...e.options].findIndex(o => !o.value); else e.value = String(v);
    tell(e);
  } };
}
/** Dots or ticks that answer one question together. */
function group(all: HTMLElement[], many: boolean): Bare {
  const options = all.map((o, i) => ({ value: String(i), label: optionLabel(o) }));
  const on = () => all.flatMap((o, i) => isOn(o) ? [String(i)] : []);
  const get = (): Value => many ? on() : on()[0] ?? '';
  return { el: all[0], field: { label: groupLabel(all[0]) || human(all[0].getAttribute('name') ?? ''), type: many ? 'many' : 'choice', value: get(), options }, get, set: v => {
    const want = many ? list(v) : [String(v)];
    if (!many && v !== '') { const o = all[Number(v)]; if (o) turn(o, true); return; }
    all.forEach((o, i) => turn(o, want.includes(String(i))));
  } };
}
const tick = (e: HTMLElement): Bare => ({ el: e, field: { label: optionLabel(e) || labelOf(e), type: 'yesno', value: isOn(e), group: groupLabel(e) }, get: () => isOn(e), set: v => turn(e, v === true) });

/** The fields to fill. The form that holds `near`, the last field used, comes alone when it asks for more than one thing. */
export function readForm(root: ParentNode = document, near: Element | null = null): Handle[] {
  const seen = [...fieldsUnder(root)].filter(usable), taken = new Set<HTMLElement>(), found: Bare[] = [];
  const together = (e: HTMLElement, sel: string): HTMLElement[] => {
    const name = e.getAttribute('name'), form = (e as HTMLInputElement).form ?? null, box = groupBox(e);
    return seen.filter(o => o.matches(sel) && (name ? o.getAttribute('name') === name && ((o as HTMLInputElement).form ?? null) === form : !!box && groupBox(o) === box && !o.getAttribute('name')));
  };
  for (const e of seen) {
    if (taken.has(e)) continue;
    if (e.matches(RADIO)) {
      const all = together(e, RADIO);
      all.forEach(o => taken.add(o));
      if (all.length > 1) found.push(group(all, false));
    } else if (e.matches(BOX)) {
      // Ticks that share a name are one question; ticks that only stand together are each their own.
      const all = e.getAttribute('name') ? together(e, BOX) : [e];
      all.forEach(o => taken.add(o));
      found.push(all.length > 1 ? group(all, true) : tick(e));
    } else if (e instanceof HTMLSelectElement) found.push(select(e));
    else if (e instanceof HTMLTextAreaElement || (e instanceof HTMLInputElement && KIND[e.type])) found.push(typed(e));
  }
  let kept = found.filter(f => f.field.label && !isSecret(f.el, f.field.label) && (!f.field.options || f.field.options.length > 0));
  const form = near?.closest('form');
  const inForm = form ? kept.filter(f => form.contains(f.el)) : [];
  if (inForm.length > 1) kept = inForm;
  // A site's own search box is not part of its form.
  const asks = kept.filter(f => !f.el.matches('[type="search"],[role="searchbox"],[role="search"] *'));
  if (asks.length) kept = asks;
  return kept.slice(0, MOST).map((f, i) => ({ ...f, field: { id: `f${i}`, ...f.field, group: f.field.group !== f.field.label && f.field.group || undefined } }));
}

export const same = (a: Value, b: Value): boolean => JSON.stringify(a) === JSON.stringify(b);

/** The value a field can really take, or null. Long text already there is kept, with the new words after it. */
function fits(h: Handle, v: unknown): Value | null {
  const { type, options } = h.field, was = h.get();
  if (type === 'yesno') return typeof v === 'boolean' ? v : null;
  if (type === 'many') { const got = (Array.isArray(v) ? v : [v]).map(String).filter(x => options!.some(o => o.value === x)); return got.length ? options!.map(o => o.value).filter(x => got.includes(x)) : null; }
  if (typeof v !== 'string' && typeof v !== 'number') return null;
  const s = String(v);
  if (type === 'choice') return options!.some(o => o.value === s) ? s : null;
  return type === 'longtext' && was ? `${String(was).trimEnd()}\n${s}` : s || null;
}

/** The field as it is on the page now. A page that draws its form again puts a new one in its place, known by its label. */
export function live(h: Handle): Handle {
  if (h.el.isConnected) return h;
  const now = readForm().filter(x => x.field.label === h.field.label && x.field.type === h.field.type && x.field.group === h.field.group);
  return now.length === 1 ? now[0] : h;
}

let letGo = (): void => {};
/** Keep the page from submitting or leaving by itself, until the person next presses something in it. */
function holdBack(): void {
  letGo();
  const submit = (e: Event) => { e.preventDefault(); e.stopImmediatePropagation(); };
  // form.submit() fires no submit event, only this one; a change of address within the page is let through.
  const leave = (e: Event) => { const n = e as Event & { destination?: { sameDocument: boolean }; navigationType?: string }; if (!n.destination?.sameDocument && n.navigationType !== 'reload') e.preventDefault(); };
  const touched = (e: Event) => { if (e.isTrusted) letGo(); };
  const nav = (window as { navigation?: EventTarget }).navigation;
  const timer = setTimeout(() => letGo(), HOLD_MS);
  letGo = () => {
    letGo = () => {};
    clearTimeout(timer);
    removeEventListener('submit', submit, true);
    nav?.removeEventListener('navigate', leave);
    for (const t of TOUCH) removeEventListener(t, touched, true);
  };
  addEventListener('submit', submit, true);
  nav?.addEventListener('navigate', leave);
  for (const t of TOUCH) addEventListener(t, touched, true);
}

/** Do something to the fields with the page held back, and read them once it has settled, or just before the person's own first edit. */
async function quietly<T>(work: () => void, read: () => T): Promise<T> {
  let early: { read: T } | null = null;
  const touched = (e: Event) => { if (e.isTrusted) early ??= { read: read() }; };
  for (const t of TOUCH) addEventListener(t, touched, true);
  holdBack();
  try { work(); await new Promise(r => setTimeout(r, SETTLE_MS)); } finally { for (const t of TOUCH) removeEventListener(t, touched, true); }
  return early ? (early as { read: T }).read : read();
}

/** Put the values in. What comes back is read from the page afterwards, so a value the page refused is not in it. */
export async function fillForm(form: Handle[], fills: { id: string; value: unknown }[]): Promise<Filled[]> {
  const going = fills.flatMap(f => {
    const known = form.find(x => x.field.id === f.id), h = known && live(known), v = h?.el.isConnected ? fits(h, f.value) : null;
    return h && v !== null && !same(v, h.get()) ? [{ id: f.id, h, v, was: h.get() }] : [];
  });
  return quietly(() => { for (const { h, v } of going) live(h).set(v); },
    () => going.map(({ id, h, was }) => ({ id, was, now: live(h).get() })).filter(x => !same(x.was, x.now)));
}

/** Put the fields back as they were. One edited since, or gone from the page, is left alone and comes back in the answer. */
export async function unfillForm(form: Handle[], done: Filled[]): Promise<Filled[]> {
  const holds = (d: Filled, v: Value) => { const h = live(form.find(x => x.field.id === d.id)!); return h.el.isConnected && same(h.get(), v); };
  const back = done.filter(d => holds(d, d.now));
  return quietly(() => { for (const d of back) live(form.find(x => x.field.id === d.id)!).set(d.was); }, () => done.filter(d => !holds(d, d.was)));
}

/** What changed in each field, for the list: its label, with its group when another field has the same one, and only the
 *  words that were added when the rest was there before. */
export function changedRows(form: Handle[], done: Filled[]): { id: string; item: string; was: string; now: string; quoted: boolean }[] {
  return done.map(({ id, was, now }) => {
    const { field } = form.find(h => h.field.id === id)!;
    const twin = field.group && form.some(h => h.field.id !== id && h.field.label === field.label);
    const added = field.type === 'longtext' && was && String(now).startsWith(`${String(was).trimEnd()}\n`);
    return { id, item: twin ? `${field.group}: ${field.label}` : field.label, was: added ? '' : valueWords(field, was), now: added ? String(now).slice(String(was).trimEnd().length + 1) : valueWords(field, now), quoted: field.type === 'longtext' };
  });
}

/** A value in the words the page shows for it. */
export function valueWords(f: SayField, v: Value): string {
  if (typeof v === 'boolean') return v ? 'On' : 'Off';
  if (f.type === 'date' && typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v)) return new Date(`${v}T00:00`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const name = (x: string) => f.options?.find(o => o.value === x)?.label ?? x;
  return Array.isArray(v) ? v.map(name).join(', ') : name(v);
}
