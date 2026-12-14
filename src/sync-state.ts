// What Switchboard last said about syncing the notes folder, in words a person can act on.
// Switchboard writes `<repo>/.git/mnt-sync-state.json` (spec: "The state file"); the host
// reads it and this turns it into one line. A report older than ten minutes means sync is
// not running, whatever it last said.

export interface SyncReport {
  at?: string; ok?: boolean; problem?: string | null; ahead?: number; behind?: number; clashes?: number;
  cameBack?: string[]; lastOk?: string; unreadable?: boolean;
}
export interface SyncReply { repo: boolean; state: SyncReport | null; now: number }

/** How serious the line is: good, something waiting, needs a look, or not syncing at all. */
export type SyncLevel = 'ok' | 'waiting' | 'trouble' | 'off';
export interface SyncView { level: SyncLevel; text: string; why: string; clashes: number; cameBack: string[] }

export const STALE_SECONDS = 10 * 60;

const plural = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;

function ago(seconds: number): string {
  const m = Math.floor(seconds / 60);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 48) return `${h} h ago`;
  return `${Math.floor(h / 24)} d ago`;
}

/** The sync state of the notes folder, as a few words and the reason behind them. */
export function describeSync(r: SyncReply): SyncView {
  const none = { clashes: 0, cameBack: [] as string[] };
  if (!r.repo) return { level: 'off', text: 'This Mac only', why: 'The notes folder is not in a synced repository', ...none };
  const s = r.state;
  if (!s) return { level: 'off', text: 'Not syncing', why: 'No report from Switchboard for this folder', ...none };
  if (s.unreadable) return { level: 'trouble', text: 'Sync status damaged', why: 'The state file Switchboard writes is unreadable', ...none };
  const at = s.at ? Date.parse(s.at) / 1000 : NaN;
  const clashes = s.clashes ?? 0, cameBack = s.cameBack ?? [];
  if (!isFinite(at) || r.now - at > STALE_SECONDS) {
    return { level: 'off', text: 'Not syncing', why: `${isFinite(at) ? `Last report ${ago(r.now - at)}. ` : ''}Notes still save on this Mac`, clashes, cameBack };
  }
  if (s.ok === false) return { level: 'trouble', text: 'Sync failed', why: s.problem || 'No reason given', clashes, cameBack };
  const parts = [
    clashes ? plural(clashes, 'conflict') : '', s.behind ? `${s.behind} to receive` : '', s.ahead ? `${s.ahead} to send` : '', cameBack.length ? `${cameBack.length} restored` : '',
  ].filter(Boolean);
  const why = [clashes ? 'Same note changed on two devices' : '', cameBack.length ? 'Deleted here, edited on another device' : ''].filter(Boolean).join('. ');
  if (!parts.length) return { level: 'ok', text: `Synced ${ago(r.now - at)}`, why, clashes, cameBack };
  return { level: clashes ? 'trouble' : 'waiting', text: parts.join(' · '), why: why || `Synced ${ago(r.now - at)}`, clashes, cameBack };
}
