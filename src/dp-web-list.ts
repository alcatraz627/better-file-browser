// Every decision page over plain http, at /dp/ on gcc's page server: the same
// list as bfb's Decisions lens, with room around it, and beside it the goal rows
// an agent left for the owner. Read only, apart from archiving in this browser.
import { initDpLens, ago } from './dp-lens';
import type { DpRow } from './notes';
import { esc, whenText } from './utils';

export interface GoalRow { id: string; ask?: string; do?: string; subject?: string; at?: string }
export interface GoalAsk { id: string; outcome: string; rows: GoalRow[] }

export const LIST_CSS = `.fe-dp-list{max-width:1180px;margin:0 auto}
.fe-dp-list .fe-lens-tools[hidden]{display:none}
.fe-dp-list .fe-dp-titlebar{padding:0 calc(var(--gut) + var(--row-px))}
.fe-dp-list-cols:has(>.fe-dp-list-goals:empty){grid-template-columns:minmax(0,820px);justify-content:center}
.fe-dp-list-cols{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:var(--sp-8);margin-top:var(--sp-6);align-items:start}
.fe-dp-list-cols .fe-dpl-title{white-space:normal}
.fe-dp-list-goals-h{margin:0 0 var(--sp-4)}
.fe-dp-goal{margin:0 0 var(--sp-6)}
.fe-dp-goal-name{margin:0 0 var(--sp-3);color:var(--dm);font-size:var(--fs-sm);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.fe-dp-goal-row{padding:var(--sp-4) 0;border-top:1px solid var(--bd)}
.fe-dp-goal-top{display:flex;align-items:baseline;gap:var(--sp-5)}
.fe-dp-goal-ask{flex:1;min-width:0;margin:0;color:var(--tx);font-size:var(--row-fs);line-height:1.45;overflow-wrap:anywhere}
.fe-dp-goal-age{flex:none;color:var(--dm);font-size:var(--fs-sm)}
.fe-dp-goal-sub{margin:var(--sp-1) 0 0;color:var(--dm);font-size:var(--fs-sm);line-height:1.4;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
@media (max-width:820px){#fe-dp:has(.fe-dp-list){padding:var(--sp-6) var(--sp-3)}.fe-dp-list-goals{padding:0 calc(var(--gut) + var(--row-px))}.fe-dp-list-cols{grid-template-columns:minmax(0,1fr)}.fe-dp-list .fe-dpl-arch{opacity:1}}`;

const stamp = (r: GoalRow) => Date.parse(r.at ?? '') || 0;

/** Goals by their newest waiting row, rows newest first. */
export const goalsByNewest = (goals: GoalAsk[]): GoalAsk[] => goals.filter(g => g.rows.length)
  .map(g => ({ ...g, rows: [...g.rows].sort((a, b) => stamp(b) - stamp(a)) }))
  .sort((a, b) => stamp(b.rows[0]) - stamp(a.rows[0]));

export function goalsHtml(goals: GoalAsk[]): string {
  const rows = goalsByNewest(goals);
  const n = rows.reduce((t, g) => t + g.rows.length, 0);
  if (!n) return '';
  return `<h2 class="sect fe-dp-list-goals-h" data-level="group">Goals waiting on you<span class="fe-grp-n">${n}</span></h2>` + rows.map(g => `<section class="fe-dp-goal">
    <p class="fe-dp-goal-name" title="${esc(g.outcome)}">${esc(g.outcome)}</p>
    ${g.rows.map(r => {
      const at = stamp(r);
      const age = at ? `<span class="fe-dp-goal-age" title="${esc(whenText(at))}">${esc(ago(at / 1000))}</span>` : '';
      return `<div class="fe-dp-goal-row"${r.subject ? ` title="${esc(r.subject)}"` : ''}><div class="fe-dp-goal-top"><p class="fe-dp-goal-ask">${esc((r.ask ?? '').replace(/^USER:\s*/, '') || r.subject || '')}</p>${age}</div>${r.do ? `<p class="fe-dp-goal-sub" title="${esc(r.do)}">${esc(r.do)}</p>` : ''}</div>`;
    }).join('')}
  </section>`).join('');
}

const read = async <T>(url: string): Promise<T> => {
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) throw new Error(`the page server answered ${r.status}`);
  return r.json() as Promise<T>;
};

export function mountDecisionList(box: HTMLElement, themeButton: HTMLElement): void {
  document.title = 'Decisions';
  box.innerHTML = `<div class="fe-dp-list">
    <div class="fe-dp-titlebar"><h1 class="fe-dp-title">Decisions</h1></div>
    <div class="fe-dp-list-cols"><div class="fe-dp-list-pages"></div><aside class="fe-dp-list-goals"></aside></div>
  </div>`;
  box.querySelector('.fe-dp-titlebar')!.append(themeButton);
  const pages = box.querySelector<HTMLElement>('.fe-dp-list-pages')!, goals = box.querySelector<HTMLElement>('.fe-dp-list-goals')!;
  const href = (path: string) => `/dp/${encodeURIComponent(path.split('/').filter(Boolean).pop()!)}/`;
  // The rows are buttons; a middle click or a held Cmd opens the page in a new tab, as a link would.
  const newTab = (e: MouseEvent) => {
    const row = (e.target as Element).closest<HTMLElement>('.fe-dpl-row');
    if (!row || (e.target as Element).closest('[data-arch]') || !(e.button === 1 || e.metaKey || e.ctrlKey)) return;
    e.preventDefault(); e.stopPropagation();
    window.open(href(row.dataset.path!), '_blank');
  };
  pages.addEventListener('click', newTab, true);
  pages.addEventListener('auxclick', newTab, true);
  let drawn = '';
  // The goals are read with the pages, so one refresh keeps both current.
  const loadGoals = () => read<{ goals?: GoalAsk[] }>('/api/waiting').then(w => {
    const html = goalsHtml(w.goals ?? []);
    if (html !== drawn) { drawn = html; goals.innerHTML = html; }
  }).catch(() => { /* the last known goals stay; the list beside them says when the server is down */ });
  initDpLens(pages, path => { location.href = href(path); }, () => { void loadGoals(); return read<{ pages: DpRow[] }>('/api/dp-list').then(r => r.pages); });
  document.dispatchEvent(new CustomEvent('bfb-lens', { detail: 'decisions' }));
}
