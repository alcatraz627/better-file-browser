// Home in the sidebar: the one thing most worth doing next, what was written
// lately in the project on screen, what else waits on the owner grouped by
// project, and where they left off. `sideModel` decides what each part holds
// and is plain data; `paintSide` draws it; home-lens.ts loads it and answers clicks.
import { esc, whenText } from './utils';
import { UI_ICON } from './control-icons';
import { ago, REACH } from './dp-lens';
import { projectName, projectTile } from './project-id';
import { DISCLOSE, PI, icoPath } from './icons';
import { emptyHtml } from './empty-state';

import type { AskChat } from './ask-history';
import type { RepoSummary } from './home-model';
import type { LateFile, DpRow } from './notes';
import type { WaitItem } from './waiting';

const DAY = 86400_000;
/** A decision page older than this is counted under Waiting, not listed. */
export const FRESH_DAYS = 14;
const FILES = 5, RECENT = 5, CHATS = 3, CHAT_DAYS = 3;

export interface SideInput {
  /** The folder or file on screen, and the project it is in, if any. */
  here: string; project: string | null; home: string;
  files: LateFile[];
  pages: DpRow[]; repos: RepoSummary[]; waiting: WaitItem[];
  /** Notes agents left this week: something to read, never something that waits. */
  agentNotes: WaitItem[];
  chats: { subject: string; chat: AskChat }[];
  recents: { path: string; ts: number }[];
  /** Pages put off until a time, by slug. */
  later: Record<string, number>;
}
export interface WaitRow { kind: 'page' | 'directions' | 'other'; title: string; why: string; path: string; at: number; unseen?: boolean; slug?: string }
export interface WaitGroup { project: string; rows: WaitRow[] }
export interface SideModel {
  next: { page: DpRow; project: string } | null;
  files: LateFile[];
  directions: RepoSummary | null;
  groups: WaitGroup[]; waitingCount: number; older: number;
  recents: { path: string; ts: number }[];
  chats: SideInput['chats']; moreChats: number;
}

const plural = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const shortPath = (p: string, home: string) => home && (p === home || p.startsWith(home + '/')) ? '~' + p.slice(home.length) : p;
const inside = (path: string, dir: string | null) => !!dir && (path === dir || path.startsWith(dir + '/'));
const pageProject = (p: DpRow, home: string) => (p.origin?.project ?? '').replace(/^~(?=\/|$)/, home).replace(/\/+$/, '');
/** The repo a directions doc speaks for. */
const repoOf = (doc: string) => doc.replace(/\/(docs\/plan\/)?DIRECTIONS\.md$/, '');

/** The page to answer first: this project's, then one whose agent is still there, then the newest. */
export function pickNext(pages: DpRow[], project: string | null, home: string, later: Record<string, number>, now = Date.now()): DpRow | null {
  const rank = (p: DpRow) => (inside(pageProject(p, home), project) ? 0 : 10) + (p.reach === 'hot' ? 0 : p.reach === 'absent' ? 2 : 1);
  return pages.filter(p => p.state === 'waiting' && now - p.mtime * 1000 < FRESH_DAYS * DAY && !((later[p.slug] ?? 0) > now))
    .sort((a, b) => rank(a) - rank(b) || b.mtime - a.mtime)[0] ?? null;
}

export function sideModel(i: SideInput, allChats = false, now = Date.now()): SideModel {
  const next = pickNext(i.pages, i.project, i.home, i.later, now);
  const waitingPages = i.pages.filter(p => p.state === 'waiting' && p !== next);
  const fresh = waitingPages.filter(p => now - p.mtime * 1000 < FRESH_DAYS * DAY);
  const groups = new Map<string, WaitRow[]>();
  const add = (project: string, row: WaitRow) => { const g = groups.get(project); if (g) g.push(row); else groups.set(project, [row]); };
  for (const p of fresh) add(pageProject(p, i.home), {
    kind: 'page', title: p.title ?? p.slug, path: p.path, slug: p.slug, at: p.mtime * 1000, unseen: !p.seen,
    why: [p.items ? plural(p.items, 'question') : '', (i.later[p.slug] ?? 0) > now ? 'tomorrow' : ''].filter(Boolean).join(' · '),
  });
  for (const r of i.repos) if (r.onYou && repoOf(r.path) !== i.project) add(repoOf(r.path), { kind: 'directions', title: 'Directions', why: `${r.onYou} on you`, path: r.path, at: r.mtime * 1000 });
  const roots = i.repos.map(r => repoOf(r.path)).sort((a, b) => b.length - a.length);
  for (const w of i.waiting) if (w.kind !== 'decision' && !w.faded)
    add(roots.find(r => inside(w.path, r)) ?? w.path.slice(0, w.path.lastIndexOf('/')), { kind: 'other', title: w.title, why: w.why, path: w.path, at: w.since });
  const list = [...groups].map(([project, rows]) => ({ project, rows: rows.sort((a, b) => b.at - a.at) }))
    .sort((a, b) => Number(b.project === i.project) - Number(a.project === i.project) || b.rows[0].at - a.rows[0].at);

  const directions = i.repos.find(r => repoOf(r.path) === i.project) ?? null;
  const files = i.files.filter(f => f.path !== i.here && f.path !== directions?.path).slice(0, FILES);
  const shown = new Set([i.here.replace(/\/$/, ''), ...files.map(f => f.path)]);
  // A chat is worth a row when it is about this project or only days old.
  const near = i.chats.filter(c => inside(c.subject, i.project) || now - c.chat.at < CHAT_DAYS * DAY);
  const chats = allChats ? i.chats : near.slice(0, CHATS);
  return {
    next: next && { page: next, project: pageProject(next, i.home) },
    files,
    directions,
    groups: list, waitingCount: list.reduce((s, g) => s + g.rows.length, 0),
    older: waitingPages.length - fresh.length + i.pages.filter(p => p.state === 'never').length,
    recents: i.recents.filter(r => !shown.has(r.path.replace(/\/$/, '')) && !i.agentNotes.some(n => n.path === r.path)).slice(0, RECENT),
    chats, moreChats: i.chats.length - chats.length,
  };
}

const age = (ms: number) => `<span class="fe-home-age" title="${esc(whenText(ms))}">${esc(ago(ms / 1000))}</span>`;
interface Row { attr: string; icon: string; title: string; sub?: string; at?: number; unseen?: boolean; tip?: string }
const row = (r: Row) =>
  `<button type="button" class="row fe-home-row${r.unseen ? ' unseen' : ''}" ${r.attr}${r.tip ? ` title="${esc(r.tip)}"` : ''}>${r.icon}<span class="fe-home-tx"><span class="fe-home-t">${esc(r.title)}</span>${r.sub ? `<span class="fe-home-s">${esc(r.sub)}</span>` : ''}</span>${r.at ? age(r.at) : ''}</button>`;
const ico = (html: string) => `<span class="fe-row-ico">${html}</span>`;
const fileIcon = (path: string) => ico(path.endsWith('/') ? PI.folder : icoPath(path));
const base = (path: string) => path.split('/').filter(Boolean).pop() || '/';
const folderOf = (path: string, root: string) => path.slice(root.length + 1).split('/').slice(0, -1).join('/');
const section = (id: string, head: string, n: number | null, body: string, folded: Set<string>) =>
  `<details class="fe-grp fe-home-grp" data-grp="${id}"${folded.has(id) ? '' : ' open'}><summary class="sect" data-level="group">${DISCLOSE}${head}${n ? `<span class="fe-grp-n">${n}</span>` : ''}</summary><div class="fe-grp-body">${body}</div></details>`;

const waitAttr = (r: WaitRow) => r.kind === 'page' ? `data-page="${esc(r.path)}"` : `data-doc="${esc(r.path)}"`;
const waitIcon = (r: WaitRow) => ico(r.kind === 'page' ? UI_ICON.opinion : r.kind === 'directions' ? UI_ICON.contents : UI_ICON.notes);
/** One project's waiting things: a lone one is a row by itself, several fold under the project's name. */
function groupHtml(g: WaitGroup, project: string | null, folded: Set<string>, opened: Set<string>): string {
  const name = g.project ? projectName(g.project) : 'Other', tile = projectTile(g.project || 'other');
  if (g.rows.length === 1) {
    const r = g.rows[0];
    return row({ attr: waitAttr(r), icon: tile, title: r.title, sub: [name, r.why].filter(Boolean).join(' · '), at: r.at, unseen: r.unseen });
  }
  const id = 'wait:' + g.project, open = opened.has(id) || (g.project === project && !folded.has(id));
  return `<details class="fe-hs-proj" data-grp="${esc(id)}"${open ? ' open' : ''}><summary class="row fe-home-row">${tile}<span class="fe-home-tx"><span class="fe-home-t">${esc(name)}</span><span class="fe-home-s fe-hs-peek">${esc(g.rows[0].title)}</span></span><span class="fe-grp-n">${g.rows.length}</span></summary>${
    g.rows.map(r => row({ attr: waitAttr(r), icon: waitIcon(r), title: r.title, sub: r.why, at: r.at, unseen: r.unseen })).join('')}</details>`;
}

function nextCard(m: SideModel): string {
  if (!m.next) return m.waitingCount ? '' : `<section class="fe-hs-next" data-tone="calm">${UI_ICON.circleCheck}<span>Nothing waits on you</span></section>`;
  const p = m.next.page, reach = p.reach && REACH[p.reach];
  return `<section class="fe-hs-next" data-tone="you">
    <div class="fe-hs-next-h">${projectTile(m.next.project || 'other')}<span class="fe-hs-next-p">${esc(m.next.project ? projectName(m.next.project) : 'Next')}</span>${age(p.mtime * 1000)}</div>
    <div class="fe-hs-next-t">${esc(p.title ?? p.slug)}</div>
    <div class="fe-hs-next-s">${[p.items ? plural(p.items, 'question') : '', reach ? `<span title="${esc(reach.tip)}">${esc(reach.label)}</span>` : ''].filter(Boolean).join(' · ')}</div>
    <div class="fe-hs-next-b"><button type="button" class="btn" data-variant="solid" data-size="sm" data-page="${esc(p.path)}" title="Open the questions">${UI_ICON.opinion}Answer</button><button type="button" class="btn" data-size="sm" data-later="${esc(p.slug)}" title="Back here tomorrow">${UI_ICON.clock}Later</button></div>
  </section>`;
}

/** What Home shows in place of decision pages it could not read, so it never says nothing waits. */
export const pagesFailedHtml = (why: string): string => emptyHtml('failed', 'Decision pages could not be listed',
  { inline: true, hint: why, actions: [{ a: 'retry', label: 'Try again', title: 'List the decision pages again' }] });

/** The whole list. `pagesFailed` is why the decision pages could not be read, or ''. `opened` holds project groups opened by hand, `folded` the sections shut by hand. */
export function paintSide(m: SideModel, i: SideInput, folded: Set<string>, opened: Set<string>, pagesFailed: string): string {
  const late = m.files.map(f => row({ attr: `data-doc="${esc(f.path)}"`, icon: fileIcon(f.path), title: base(f.path), tip: shortPath(f.path, i.home), at: f.mtime * 1000,
    sub: i.project ? folderOf(f.path, f.project) : projectName(f.project) }));
  const d = m.directions;
  const dirs = d ? row({ attr: `data-doc="${esc(d.path)}"`, icon: ico(UI_ICON.contents), title: 'Directions', sub: [d.onYou ? `${d.onYou} on you` : '', d.ready ? `${d.ready} ready for an agent` : ''].filter(Boolean).join(' · ') || 'nothing open' }) : '';
  const here = late.join('') + dirs;
  const wait = m.groups.map(g => groupHtml(g, i.project, folded, opened)).join('')
    + (m.older ? `<button type="button" class="btn fe-home-more" data-hp-lens="decisions" data-size="sm" title="In the Decisions list">${UI_ICON.list}${m.older} older</button>` : '');
  const pick = [
    ...i.agentNotes.map(n => ({ at: n.since, html: row({ attr: `data-doc="${esc(n.path)}"`, icon: fileIcon(n.path), title: n.title, tip: shortPath(n.path, i.home), sub: n.why, at: n.since }) })),
    ...m.recents.map(r => ({ at: r.ts, html: row({ attr: `data-doc="${esc(r.path)}"`, icon: fileIcon(r.path), title: base(r.path), tip: shortPath(r.path, i.home), sub: shortPath(r.path.replace(/\/$/, '').replace(/\/[^/]*$/, '') || '/', i.home), at: r.ts }) })),
    ...m.chats.map(c => ({ at: c.chat.at, html: row({ attr: `data-chat="${esc(c.chat.id)}" data-subject="${esc(c.subject)}"`, icon: ico(UI_ICON.ai), title: c.chat.title, sub: base(c.subject), tip: shortPath(c.subject, i.home), at: c.chat.at }) })),
  ].sort((a, b) => b.at - a.at).map(x => x.html).join('') + (m.moreChats ? `<button type="button" class="btn fe-home-more" data-more data-size="sm" title="Every Ask chat">${UI_ICON.ai}All chats</button>` : '');
  const html = (pagesFailed ? pagesFailedHtml(pagesFailed) : nextCard(m))
    + (here ? section('here', i.project ? `${projectTile(i.project)}<span>${esc(projectName(i.project))}</span>` : 'Written lately', null, here, folded) : '')
    + (wait ? section('waiting', 'Waiting', m.waitingCount, wait, folded) : '')
    + (pick ? section('pick', 'Pick up', null, pick, folded) : '');
  return html || emptyHtml('empty', 'Nothing here yet');
}
