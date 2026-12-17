// How often each action runs, and how: by its key, by a click on its control,
// or from the command palette. It stays on this Mac. Settings, Keyboard lists
// what is clicked often: its key, so the keys worth learning are the ones a
// person already reaches for, or a free key to give a control that has none.
import { jsonPref } from './storage';

export type Way = 'key' | 'click' | 'palette';
// `title` names a control that has no row in the key map yet, and `sel` finds it again.
type Use = Partial<Record<Way, number>> & { title?: string; sel?: string };
type Uses = Record<string, Use>;
const store = jsonPref<Uses>('bfb-key-use-v1', {}, v => !!v && typeof v === 'object' && !Array.isArray(v));

export function countUse(id: string, way: Way, control?: { title: string; sel: string }): void {
  const all = store.get(), one = all[id] ?? {};
  one[way] = (one[way] ?? 0) + 1;
  if (control) Object.assign(one, control);
  all[id] = one;
  store.set(all);
}

export interface Often { id: string; clicks: number; title?: string; sel?: string }
/** Controls clicked at least `min` times and more often than their key was pressed, most clicked first. */
export function clickedOften(min = 5): Often[] {
  return Object.entries(store.get())
    .filter(([, u]) => (u.click ?? 0) >= min && (u.click ?? 0) > (u.key ?? 0))
    .sort(([, a], [, b]) => (b.click ?? 0) - (a.click ?? 0))
    .map(([id, u]) => ({ id, clicks: u.click ?? 0, title: u.title, sel: u.sel }));
}

/**
 * How to find a control again on a later visit, and what to call it, for one
 * with no row in the key map. Only a control its id or its label picks out
 * alone counts; anything else could be a different control next time.
 */
export function controlOf(b: Element): { title: string; sel: string } | null {
  const label = (b.getAttribute('aria-label') || b.getAttribute('title') || b.textContent || '').replace(/\s*\(.*\)\s*$/, '').trim();
  if (!label || label.length > 40) return null;
  const sel = b.id ? `#${CSS.escape(b.id)}` : `${b.localName}[aria-label="${CSS.escape(b.getAttribute('aria-label') ?? '')}"]`;
  if (!b.id && !b.getAttribute('aria-label')) return null;
  return document.querySelectorAll(sel).length === 1 ? { title: label, sel } : null;
}
