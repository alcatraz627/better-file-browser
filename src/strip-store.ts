// Where a strip is kept: with its Chrome tab, so a reload finds it, and a copy
// for a day in the extension's own storage, so a fresh tab can bring it back.
import { jsonPref } from './storage';
import { isStale, isTabState, labelFor, normalize, type RecoveryEntry, type Tab, type TabState } from './tabs';

const SESSION_KEY = 'bfb-strip-v2';
const RECOVERY_PREFIX = 'bfb-strip-v2:';

/** The tabs of a Chrome tab that was closed, offered in Recent. */
export interface ClosedSet { id: string; at: number; labels: string[] }

const storageArea = () => (typeof chrome !== 'undefined' && chrome.storage?.local) || null;

/** A closed tab and the place it had. */
export interface Closed { tab: Tab; index: number }
// This tab's strip, kept for the tab's life so a reload finds it.
const sessionPref = jsonPref<{ sid?: unknown; state?: unknown; closed?: unknown } | null>(SESSION_KEY, null, () => true, 'tab');
export function readSession(): { sid: string; state: TabState; closed: Closed[] } | null {
  const v = sessionPref.get();
  return v && typeof v.sid === 'string' && isTabState(v.state)
    ? { sid: v.sid, state: normalize(v.state), closed: Array.isArray(v.closed) ? v.closed : [] }
    : null;
}
export function writeSession(sid: string, state: TabState, closed: Closed[]): void {
  sessionPref.set({ sid, state, closed });
}
export function writeRecovery(sid: string, state: TabState, closed: boolean): void {
  if (state.list.length) putRecovery(sid, { state, at: Date.now(), closed }); else dropRecovery(sid);
}
export function readRecoveries(): Promise<Record<string, RecoveryEntry>> {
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
/** Keep a strip's copy, or let it go. Neither matters once the extension was reloaded under this page. */
export function putRecovery(sid: string, entry: RecoveryEntry): void {
  try { storageArea()?.set({ [RECOVERY_PREFIX + sid]: entry }, () => void chrome.runtime.lastError); } catch { /* extension context gone */ }
}
export function dropRecovery(sid: string): void {
  try { storageArea()?.remove(RECOVERY_PREFIX + sid, () => void chrome.runtime.lastError); } catch { /* extension context gone */ }
}

// Tab sets of Chrome tabs closed in the last day, newest first. A set seen
// closed for under 2.5s may be a live tab mid-navigation; the caller waits
// until it is older before showing it.
export async function closedSets(sid: string): Promise<ClosedSet[]> {
  const all = await readRecoveries();
  const now = Date.now();
  for (const [k, e] of Object.entries(all)) if (isStale(e, now)) { dropRecovery(k); delete all[k]; }
  return Object.entries(all)
    .filter(([k, e]) => k !== sid && e.closed)
    .sort((a, b) => b[1].at - a[1].at)
    .map(([k, e]) => ({ id: k, at: e.at, labels: e.state.list.map(t => labelFor(t.path)) }));
}
