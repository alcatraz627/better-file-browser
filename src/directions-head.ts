// The top of a directions doc answers "what do I do next" in two short
// lists: what waits on the owner (the Waiting-on-you asks first) and what an
// agent can pick up now, three of each. An item is its whole line, with what is
// needed and what happens on silence under it, and it jumps to its row. Whether
// the doc has gone stale sits in the state bar beside it.
import { esc } from './utils';
import { askedFor, plain, tasksOf, type DirCounts, type DirModel, type DirRow } from './directions-model';
import { chipsHtml, type LinkStates } from './directions-links';
import { DIR_STATES, type DirState } from './directions-state';

const CAP = 3;
const STALE_DAYS = 3;
const WHEN_ORDER = { now: 0, next: 1, later: 3 } as const;

export interface NextHead {
  you: DirRow[];
  ready: DirRow[];
  /** Whole days since the doc's last update, when that is more than a few. */
  staleDays: number | null;
}

const TAB_WORD: Record<DirState, string> = { needs: 'You', waiting: 'Waiting', ready: 'Ready', parked: 'Parked', done: 'Done' };
/** The project a doc belongs to: the folder holding its docs, or the one it sits in. */
const projectOf = (path: string): string => {
  const dirs = path.split('/').slice(1, -1), at = dirs.findIndex(d => /^(docs?|plans?|notes|\.claude)$/i.test(d));
  return dirs[at > 0 ? at - 1 : dirs.length - 1] ?? '';
};
/** What the Chrome tab says: the state most in need of someone, how much is done when the doc keeps count, and the project. "Done" only when the doc shows all of it is. */
export function tabTitle({ by, share }: DirCounts, path: string): string {
  const open = (['needs', 'ready', 'waiting', 'parked'] as const).find(s => by[s]) ?? (share && share.done === share.of ? 'done' : null);
  return [open ? `${DIR_STATES.find(s => s.id === open)!.mark} ${TAB_WORD[open]}` : '', share ? `${share.done}/${share.of}` : '', projectOf(path)].filter(Boolean).join(' · ');
}

/** Sort the doc's rows into the three lists. */
export function nextHead(m: DirModel, now = new Date()): NextHead {
  const tasks = tasksOf(m), asked = askedFor(m);
  const needs = tasks.filter(r => r.state === 'needs' && !asked.has(r));
  const you = [...needs.filter(r => r.asks), ...needs.filter(r => !r.asks)];
  const ready = tasks
    .map((r, i) => ({ r, i }))
    .filter(x => x.r.state === 'ready')
    .sort((a, b) => (WHEN_ORDER[a.r.when ?? 'next'] + (a.r.when ? 0 : 0.5)) - (WHEN_ORDER[b.r.when ?? 'next'] + (b.r.when ? 0 : 0.5)) || a.i - b.i)
    .map(x => x.r);
  const days = m.lastUpdated ? Math.floor((now.getTime() - m.lastUpdated.getTime()) / 86400000) : null;
  return { you, ready, staleDays: days !== null && days > STALE_DAYS ? days : null };
}

// An item: the id and the whole line, then what goes with it underneath.
const item = (r: DirRow, i: number, under: string[], links: string) => `<li><button type="button" class="fe-dir-next-i" data-row="${i}"><span>${r.id ? `<span class="fe-dir-next-id">${esc(r.id)}</span> ` : ''}<span class="fe-dir-next-t">${esc(plain(r.text || r.section?.title || 'Row'))}</span></span>${under.map(u => `<span class="fe-dir-next-sub">${u}</span>`).join('')}</button>${links}</li>`;
/** What an ask needs, and what happens with no answer. */
export const askLines = (r: DirRow): string[] => !r.task ? [esc(plain(r.silent))].filter(Boolean) : [r.need && esc(plain(r.need)), r.silent && `<b>No reply</b> ${esc(plain(r.silent))}`].filter(Boolean) as string[];

/** The head's markup. Row numbers index into the model's rows. */
export function nextHeadHtml(m: DirModel, h: NextHead, states?: LinkStates): string {
  const at = (r: DirRow) => m.rows.indexOf(r);
  const group = (key: string, title: string, rows: DirRow[], under: (r: DirRow) => string[], empty: string, more: string) => `
    <div class="fe-dir-next-g" data-g="${key}">
      <div class="sect" data-level="group" role="heading" aria-level="3">${title}<span class="fe-grp-n">${rows.length || ''}</span>${rows.length > CAP ? `<button type="button" class="fe-dir-next-more" data-more="${more}" title="Show every row in this state">all ${rows.length}</button>` : ''}</div>
      ${rows.length ? `<ol>${rows.slice(0, CAP).map(r => item(r, at(r), under(r), chipsHtml(r.links.filter(l => l.attached).slice(0, 3), states))).join('')}</ol>` : `<p class="fe-dir-next-none">${empty}</p>`}
    </div>`;
  const where = (r: DirRow) => [r.when, r.section && plain(r.section.title)].filter(Boolean).map(s => esc(s!)).join(' · ');
  // A doc that keeps its work elsewhere says where; that line answers better than "nothing".
  const none = m.nextLine ? m.nextLine.innerHTML : 'Nothing is ready to pick up.';
  return `${group('you', 'On you', h.you, r => r.asks ? askLines(r) : [where(r)], 'Nothing waits on you.', 'needs')}${group('ready', 'Ready for an agent', h.ready, r => [where(r)], none, 'ready')}`;
}
