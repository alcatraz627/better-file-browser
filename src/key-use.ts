// How often each action runs, and how: by its key, by a click on its control,
// or from the command palette. It stays on this Mac. Settings, Keyboard lists
// the actions clicked often that have a key, so the keys worth learning are
// the ones a person already reaches for.
import { jsonPref } from './storage';

export type Way = 'key' | 'click' | 'palette';
type Uses = Record<string, Partial<Record<Way, number>>>;
const store = jsonPref<Uses>('bfb-key-use-v1', {}, v => !!v && typeof v === 'object' && !Array.isArray(v));

export function countUse(id: string, way: Way): void {
  const all = store.get(), one = all[id] ?? {};
  one[way] = (one[way] ?? 0) + 1;
  all[id] = one;
  store.set(all);
}

/** Actions clicked at least `min` times and more often than their key was pressed, most clicked first. */
export function clickedOften(hasKey: (id: string) => boolean, min = 5): { id: string; clicks: number }[] {
  return Object.entries(store.get())
    .map(([id, u]) => ({ id, clicks: u.click ?? 0, keys: u.key ?? 0 }))
    .filter(u => u.clicks >= min && u.clicks > u.keys && hasKey(u.id))
    .sort((a, b) => b.clicks - a.clicks)
    .map(({ id, clicks }) => ({ id, clicks }));
}
