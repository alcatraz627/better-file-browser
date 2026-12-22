// Which names the filter lets through, and which letters of each it matched.
// Plain words are matched where they are drawn. A pattern runs in a worker, so
// a slow one cannot freeze the page, and the rows follow once it answers.
import { errorText } from './errors';
import type { ListingState } from './listing';
import { spotsOf, type Spot } from './marked';
import { filterNames } from './name-filter';
import type { Entry } from './types';

export interface NameMatches {
  /** Read the filter again and draw the rows. */
  refresh(): void;
  /** Names a pattern let through; nothing while plain words are typed. */
  set(): Set<string> | undefined;
  /** The matched letters of a name. */
  spots(name: string): Spot[];
  ready(): Promise<void>;
  busy(): boolean;
  /** Why the pattern could not be used, or ''. */
  failure(): string;
  stop(): void;
}

/** `entries` are all names a pattern may be asked about: this folder's and any read below it. */
export function nameMatching(ls: ListingState, o: { entries(): Entry[]; applyAll(): void; failed(why: string): void }): NameMatches {
  const { applyAll } = o;
  let nameMatches: Set<string> | null = null;
  let nameFilterAbort: AbortController | null = null;
  let nameFilterReady: Promise<void> = Promise.resolve();
  let nameFilterFailure = '';
  // What the filter matched in a name. A pattern is run here only once the worker has got through every name with it in time.
  const nameSpots = (name: string): Spot[] => {
    const { q, regex } = ls.filter;
    if (!q || !regex) return spotsOf(name, [q]);
    const m = nameMatches?.size ? name.match(new RegExp(q, 'i')) : null;
    return m?.[0] ? [[m.index!, m.index! + m[0].length]] : [];
  };
  function refreshNameMatches(): void {
    nameFilterAbort?.abort();
    nameFilterAbort = null;
    nameFilterFailure = '';
    if (!ls.filter.regex || !ls.filter.q) {
      nameMatches = null;
      nameFilterReady = Promise.resolve();
      applyAll();
      return;
    }
    const controller = new AbortController();
    nameFilterAbort = controller;   // set first, so the paint below knows a filter is still running
    nameMatches = new Set();
    applyAll();
    nameFilterReady = filterNames(o.entries(), ls.filter.q, controller.signal).then(matches => {
      if (nameFilterAbort !== controller) return;
      nameMatches = matches;
      nameFilterAbort = null;
      applyAll();
    }).catch(error => {
      if (nameFilterAbort !== controller) return;
      nameMatches = new Set();
      nameFilterAbort = null;
      nameFilterFailure = errorText(error, 'Filtering names');
      applyAll();
      o.failed(nameFilterFailure);
    });
  }
  return {
    refresh: refreshNameMatches, set: () => nameMatches ?? undefined, spots: nameSpots, ready: () => nameFilterReady,
    busy: () => !!nameFilterAbort, failure: () => nameFilterFailure, stop: () => nameFilterAbort?.abort(),
  };
}
