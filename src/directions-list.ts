// The List layout of a directions doc: every task row in one table, grouped by
// direction, each group with a bar of how its rows stand. It shows exactly the
// rows the doc would show under the same filter, because it reads what the doc
// view left visible rather than filtering on its own. A row jumps to its place
// in the doc; a group heading folds its rows or opens its section.
import { esc } from './utils';
import { jsonPref } from './storage';
import { segHtml, upgradeControls } from './controls';
import { UI_ICON } from './control-icons';
import { leadState, pillHtml, meterHtml } from './docview-status';
import { chipsHtml, type LinkStates } from './directions-links';
import { askLines } from './directions-head';
import { countsOf, directionOf, plain, type DirModel, type DirRow, type DirSection } from './directions-model';
import { isFiltered, type DirFilter, type DirLayout, type DirState } from './directions-state';

const layoutPref = jsonPref<Record<string, DirLayout>>('bfb-dir-layout-v1', {}, v => !!v && typeof v === 'object' && !Array.isArray(v));
const docKey = () => decodeURIComponent(location.pathname);
export const savedLayout = (): DirLayout | undefined => layoutPref.get()[docKey()];
export const saveLayout = (l: DirLayout) => layoutPref.set({ ...layoutPref.get(), [docKey()]: l });

const STATES: { id: DirState; label: string }[] = [
  { id: 'needs', label: 'needs you' }, { id: 'waiting', label: 'waiting' }, { id: 'ready', label: 'ready' }, { id: 'parked', label: 'parked' }, { id: 'done', label: 'done' },
];
interface Group { key: string; title: string; section: DirSection | null; rows: DirRow[] }

/** Task rows in doc order, grouped by direction, with the ask table first. */
export function groupRows(m: DirModel): Group[] {
  const groups = new Map<string, Group>();
  for (const r of m.rows) {
    if (r.summary) continue;
    const d = directionOf(r.section);
    const key = d ? String(m.sections.indexOf(d)) : 'none';
    if (!groups.has(key)) groups.set(key, { key, title: d ? plain(d.title) : 'Before the first heading', section: d, rows: [] });
    groups.get(key)!.rows.push(r);
  }
  return [...groups.values()].sort((a, b) => Number(b.section?.kind === 'waiting') - Number(a.section?.kind === 'waiting'));
}

// How a group's work stands. It counts done of all only in a doc that keeps its done rows; one that lists what is left says how much.
const meterOf = (rows: DirRow[], counted: boolean) => {
  const tasks = rows.filter(r => r.task), n = (s: DirState) => tasks.filter(r => r.el.dataset.state === s).length;
  const done = n('done'), left = tasks.length - done;
  return meterHtml([...STATES.map(s => ({ state: s.id as string, n: n(s.id), label: s.label })), { state: 'none', n: tasks.filter(r => !r.el.dataset.state).length, label: 'unmarked' }], counted && !rows[0].asks ? `${done}/${tasks.length}` : `${left} open`, counted ? `${done} of ${tasks.length} done` : `${left} open`);
};
// "waiting on K1" fits in the pill; a longer reason goes under the task.
const inPill = (r: DirRow) => r.state === 'waiting' && /^(on|for) \S/.test(r.note) && r.note.length <= 12;
// A state as its own pill, or as a coloured word in a row that is not a task.
const stateHtml = (r: DirRow): string => {
  const st = r.el.dataset.state as DirState | undefined, label = STATES.find(s => s.id === st)?.label;
  if (st) return pillHtml(st, r.state === st && r.said ? [r.said, inPill(r) && r.note].filter(Boolean).join(' ') : label!);
  if (r.said) return `<span class="fe-stw"${toneOf(r)}>${esc(r.said)}</span>`;
  return r.task ? '<span class="fe-dl-none">unmarked</span>' : '';
};
const toneOf = (r: DirRow) => { const s = leadState(r.said)?.state; return s ? ` data-state="${s}"` : ''; };

// A ring of how much of a direction is done, with the share written inside.
const ringHtml = (done: number, total: number) => {
  const C = 2 * Math.PI * 18, share = total ? done / total : 0;
  return `<svg class="fe-dc-ring" viewBox="0 0 44 44" role="img" aria-label="${done} of ${total} done"><circle cx="22" cy="22" r="18"/>`
    // No arc at 0%: its rounded end would still draw a dot.
    + (share ? `<circle class="on" cx="22" cy="22" r="18" stroke-dasharray="${(share * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 22 22)"/>` : '')
    + `<text x="22" y="26" text-anchor="middle">${Math.round(share * 100)}%</text></svg>`;
};

/** One card per direction above the list: how far along it is (the ring
 *  counts every task, and shows only where the doc keeps count), where the doc
 *  says it stands, then the states and next rows of what the filter shows.
 *  The asks table gets no card, nor a section the doc does not call a
 *  direction, and a direction the filter empties drops out. */
export function cardsHtml(m: DirModel, groups: Group[]): string {
  const marked = m.sections.some(s => s.kind === 'direction'), counted = !!countsOf(m).share;
  const cards = groups.filter(g => g.section && (marked ? g.section.kind === 'direction' : g.section.kind !== 'waiting')).map(g => {
    const shown = g.rows.filter(r => !r.el.hidden);
    if (!shown.length) return '';
    const n = (rs: DirRow[], s: DirState) => rs.filter(r => r.el.dataset.state === s).length;
    const legend = STATES.filter(s => n(shown, s.id)).map(s => `<span data-state="${s.id}"><i></i>${n(shown, s.id)} ${s.label}</span>`).join('');
    const tasks = g.rows.filter(r => r.task), open = (...st: DirState[]) => shown.filter(r => st.includes(r.el.dataset.state as DirState));
    const next = [...open('needs', 'ready'), ...open('waiting')].slice(0, 3);
    // Where the doc's overview says it stands, when it says so in words.
    const o = g.section!.overview, says = o && !o.state ? `<span class="fe-dc-say">${o.said ? `<span class="fe-stw"${toneOf(o)}>${esc(o.said)}</span>${/^[a-z(]/.test(o.note) ? ' ' : o.note ? '. ' : ''}` : ''}${esc(plain(o.note))}</span>` : '';
    const nextHtml = next.length
      ? next.map(r => `<span class="fe-dc-row" data-state="${r.el.dataset.state}"><i></i><span>${r.id ? `<b>${esc(r.id)}</b> ` : ''}${esc(plain(r.text || 'Row'))}</span></span>`).join('')
      : tasks.length && tasks.every(r => r.el.dataset.state === 'done') ? '<span class="fe-dc-none">All done</span>' : '';
    const ring = counted && tasks.length > 0 && tasks.length * 2 >= g.rows.length;
    return `<button type="button" class="fe-dc" data-goto="${esc(g.key)}" title="Show these rows in the list">`
      + `<span class="fe-dc-hd">${ring ? ringHtml(n(tasks, 'done'), tasks.length) : ''}<span class="fe-dc-t">${esc(g.title)}</span>${g.section!.when ? `<span class="fe-dl-when">${g.section!.when}</span>` : ''}</span>${says}`
      + `<span class="fe-dc-legend">${legend}</span><span class="fe-dc-next">${nextHtml}</span></button>`;
  }).join('');
  return cards ? `<div class="fe-dc-grid">${cards}</div>` : '';
}

/** The list's markup for the rows the doc view shows; `brief` folds every group to its heading. */
export function listHtml(m: DirModel, groups: Group[], brief: boolean, open: Set<string>, known?: LinkStates): string {
  const at = (r: DirRow) => m.rows.indexOf(r);
  // The links column shows only when some row has a link; each row lists its own.
  const linked = groups.some(g => g.rows.some(r => r.links.length));
  const cols = linked ? 5 : 4, counted = !!countsOf(m).share;
  const body = groups.map(g => {
    const shown = brief ? g.rows : g.rows.filter(r => !r.el.hidden);
    if (!shown.length) return '';
    const folded = brief ? !open.has(g.key) : open.has('-' + g.key);
    // The goal, or the bold line a table sits under, is said once above its rows.
    let under = '';
    const rows = folded ? '' : shown.map(r => {
      const st = r.el.dataset.state as DirState | undefined;
      const part = [r.section && r.section !== g.section ? plain(r.section.title) : '', r.part].filter(Boolean).join(' · ');
      const head = part && part !== under ? `<tr class="fe-dl-part"><th colspan="${cols}">${esc(part)}</th></tr>` : '';
      under = part;
      const subs = [...r.asks ? askLines(r) : [], ...r.note && !inPill(r) ? [esc(plain(r.note))] : []];
      return `${head}<tr data-row="${at(r)}"${st ? ` data-state="${st}"` : ''}><td class="fe-dl-st">${stateHtml(r)}</td>`
        + `<td class="fe-dl-id">${esc(r.id)}</td><td class="fe-dl-t"><span class="fe-dl-tx">${esc(plain(r.text || 'Row'))}</span>${subs.map(s => `<span class="fe-dl-sub">${s}</span>`).join('')}</td>`
        + (linked ? `<td class="fe-dl-links">${chipsHtml(r.links, known)}</td>` : '')
        + `<td class="fe-dl-when">${r.when && r.when !== g.section?.when ? r.when : ''}</td></tr>`;
    }).join('');
    return `<tbody data-group="${esc(g.key)}" data-kind="${g.section?.kind ?? 'plain'}"><tr class="fe-dl-g"><th colspan="${cols}"><span class="fe-dl-gh">`
      + `<button type="button" class="fe-dl-fold" aria-expanded="${!folded}" title="${folded ? 'Show' : 'Hide'} these rows">${esc(g.title)}</button>`
      + `${g.section?.when ? `<span class="fe-dl-when">${g.section.when}</span>` : ''}${meterOf(g.rows, counted)}${shown.length !== g.rows.length ? `<span class="fe-dl-n">${shown.length} shown</span>` : ''}`
      + `${g.section ? `<button type="button" class="fe-dl-go" data-sec="${esc(g.section.el.id)}" title="Read this section in the doc">In doc</button>` : ''}</span></th></tr>${rows}</tbody>`;
  }).join('');
  return body ? `<table class="fe-dl">${body}</table>` : '<p class="fe-dl-empty">No row matches the filter.</p>';
}

/** The Doc / List switch, for the state bar; `onChange` hears the user's picks. */
export function mountLayoutSeg(host: HTMLElement, onChange: (l: DirLayout) => void): { set(l: DirLayout): void } {
  const wrap = document.createElement('div');
  wrap.className = 'fe-dir-layout';
  wrap.innerHTML = segHtml('fe-dir-layout', [
    { value: 'doc', icon: UI_ICON.file, hint: 'Doc: the doc as written' },
    { value: 'list', icon: UI_ICON.list, hint: 'List: every row in one list, grouped by direction' },
  ], 'Doc or list', 'round');
  host.prepend(wrap);
  upgradeControls(wrap);
  const seg = wrap.querySelector<HTMLElement & { value: string }>('.fe-seg')!;
  let quiet = false;
  seg.addEventListener('change', () => { if (!quiet) onChange(seg.value as DirLayout); });
  return { set(l) { if (seg.value === l) return; quiet = true; seg.value = l; quiet = false; } };
}

export interface ListHooks {
  /** Show a row in the doc. */
  row(row: HTMLTableRowElement): void;
  /** Read a section in the doc. */
  section(id: string): void;
}

/** The list box, placed after the bar; `paint` draws it for a filter. */
export function mountList(bar: HTMLElement, m: DirModel, hooks: ListHooks): { paint(f: DirFilter): void; known(s: LinkStates): void } {
  const box = document.createElement('div');
  box.className = 'fe-dir-list';
  box.hidden = true;
  bar.after(box);
  const groups = groupRows(m);
  const open = new Set<string>();
  let last: DirFilter | null = null, states: LinkStates | undefined;
  const paint = (f: DirFilter) => {
    last = f;
    box.hidden = f.layout !== 'list';
    if (!box.hidden) box.innerHTML = cardsHtml(m, groups) + listHtml(m, groups, f.depth === 'overview' && !isFiltered(f), open, states);
  };
  const brief = (f: DirFilter) => f.depth === 'overview' && !isFiltered(f);
  box.addEventListener('click', e => {
    const t = e.target as Element;
    if (t.closest('.fe-dl-link')) return;   // a link chip opens its link, not the row
    // A card opens its group, if folded, and brings it into view.
    const card = t.closest<HTMLElement>('.fe-dc');
    if (card && last) {
      const key = card.dataset.goto!;
      if (brief(last)) open.add(key); else open.delete('-' + key);
      paint(last);
      box.querySelector(`tbody[data-group="${CSS.escape(key)}"]`)?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      return;
    }
    const fold = t.closest<HTMLElement>('.fe-dl-fold');
    if (fold && last) {
      const key = fold.closest<HTMLElement>('[data-group]')!.dataset.group!;
      const k = brief(last) ? key : '-' + key;
      if (open.has(k)) open.delete(k); else open.add(k);
      paint(last);
      return;
    }
    const sec = t.closest<HTMLElement>('[data-sec]');
    if (sec) { hooks.section(sec.dataset.sec!); return; }
    const row = m.rows[Number(t.closest<HTMLElement>('tr[data-row]')?.dataset.row)]?.el;
    if (row) hooks.row(row);
  });
  return { paint, known: s => { states = s; } };
}

/** A row of the list, for the head's links while the list shows. */
export function listRow(box: ParentNode, at: number): HTMLTableRowElement | null {
  return box.querySelector<HTMLTableRowElement>(`.fe-dir-list tr[data-row="${at}"]`);
}
