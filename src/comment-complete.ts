// Names, tags and due dates offered while a comment is typed. `@` lists the
// owner, any agent, each agent claude-ipc sees and whoever took part already;
// `#` lists the tags in use. One list serves every box in the panel, placed
// under (or over) the box being typed in, so the panel's scrolling never cuts it off.
import { notes, type DocThread } from './notes';
import { esc } from './utils';

interface Peer { alias: string; cwd: string; status: string; seen?: number }

/** The agents claude-ipc sees, asked for once, the first time someone needs them. */
export interface Peers { ask(): void; now(): Peer[]; fresh(): Promise<Peer[]> }
export function agentPeers(): Peers {
  let peers: Peer[] | null = null;
  return {
    ask() { if (peers === null) { peers = []; notes.people().then(p => { peers = p; }).catch(() => {}); } },
    now: () => peers ?? [],
    async fresh() { if (!peers?.length) peers = await notes.people().catch(() => []); return peers; },
  };
}

// Typed after @, these set the due date rather than mention someone.
const DATE_WORDS = ['due', 'today', 'tomorrow'];

/** What to offer while typing a mention or tag: where the word being typed
 *  before the caret starts, its sigil, and the names that complete it. */
export function completions(value: string, caret: number, people: string[], tags: string[], rank: (x: string) => number = () => 0): { from: number; sigil: string; items: string[] } | null {
  const m = /(^|\s)([@#])([\w:.-]*)$/.exec(value.slice(0, caret));
  if (!m) return null;
  const q = m[3].toLowerCase();
  const pool = m[2] === '@' ? [...people, ...DATE_WORDS] : tags;
  // A name matches anywhere; higher-ranked names (live agents) come first, then names that start with what was typed.
  const items = [...new Set(pool)].filter(x => x.toLowerCase().includes(q) && x.toLowerCase() !== q)
    .map((x, i) => ({ x, i, r: rank(x), p: x.toLowerCase().startsWith(q) ? 0 : 1 }))
    .sort((a, b) => a.r - b.r || a.p - b.p || a.i - b.i).map(e => e.x).slice(0, 8);
  return items.length ? { from: caret - m[3].length - 1, sigil: m[2], items } : null;
}

/** Offer names in every comment box inside `box`. `key` answers a press while the list is open, and says whether it did. */
export function wireCompletion(box: HTMLElement, threads: () => DocThread[], peers: Peers): { close(): void; key(e: KeyboardEvent, ta: HTMLTextAreaElement): boolean } {
  // Who can be mentioned: the owner, any agent (`claude`), each live agent by
  // `claude:<alias>`, and whoever already took part here.
  const people = () => ['user', 'claude', ...[...(peers.now())].sort((a, b) => (b.seen ?? 0) - (a.seen ?? 0)).map(p => 'claude:' + p.alias),
    ...threads().flatMap(t => [...(t.mentions ?? []), ...t.comments.map(c => c.author.kind === 'agent' ? c.author.alias ?? '' : '')])].filter(Boolean);
  const hintFor = (x: string) => {
    if (x === 'user') return 'you';
    if (x === 'claude') return 'any agent';
    if (DATE_WORDS.includes(x)) return 'due date';
    const p = x.startsWith('claude:') && peers.now().find(q => q.alias === x.slice(7));
    return p ? `${p.cwd.split('/').pop() || p.cwd} · ${p.status}` : '';
  };
  const allTags = () => threads().flatMap(t => t.tags ?? []);
  // Live agents and the two standing names list first, idle agents next, past participants last.
  const rankOf = (x: string) => {
    if (x === 'user' || x === 'claude') return 0;
    const p = x.startsWith('claude:') ? peers.now().find(q => q.alias === x.slice(7)) : undefined;
    return p ? (p.status === 'live' ? 0 : 1) : 2;
  };

  let acFor: HTMLTextAreaElement | null = null, acAt = 0;
  const acList = () => box.querySelector<HTMLElement>('.fe-cm-ac');
  const acClose = () => { const l = acList(); if (l) { l.hidden = true; l.innerHTML = ''; } acFor = null; };
  const acShow = (ta: HTMLTextAreaElement) => {
    const list = acList();
    const c = completions(ta.value, ta.selectionStart, people(), allTags(), rankOf);
    if (!list || !c) { acClose(); return; }
    acFor = ta; acAt = Math.min(acAt, c.items.length - 1);
    list.hidden = false;
    list.innerHTML = c.items.map((x, i) => {
      const hint = hintFor(x);
      return `<div role="option" data-v="${esc(x)}" class="${i === acAt ? 'on' : ''}" aria-selected="${i === acAt}">${esc(c.sigil + x)}${hint ? ` <span>${esc(hint)}</span>` : ''}</div>`;
    }).join('');
    const t = ta.getBoundingClientRect(), b = box.getBoundingClientRect();
    list.style.left = `${t.left - b.left}px`;
    list.style.width = `${t.width}px`;
    const below = t.bottom + list.offsetHeight + 8 < innerHeight;
    list.style.top = `${below ? t.bottom - b.top + 4 : t.top - b.top - list.offsetHeight - 4}px`;
  };
  const acPick = (ta: HTMLTextAreaElement, v: string) => {
    const c = completions(ta.value, ta.selectionStart, people(), allTags(), rankOf);
    if (!c) return;
    ta.setRangeText(c.sigil + v + ' ', c.from, ta.selectionStart, 'end');
    acClose();
    ta.focus();
  };
  box.addEventListener('input', e => {
    const ta = e.target as HTMLTextAreaElement;
    if (!ta.dataset?.for) return;
    if (ta.value.includes('@')) peers.ask();
    acAt = 0; acShow(ta);
  });
  box.addEventListener('scroll', acClose, true);
  // Leaving the box (a click elsewhere, Tab away) ends the completion; picking
  // an option keeps focus in the box, so it never blurs first.
  box.addEventListener('focusout', e => { if (e.target === acFor) acClose(); });
  box.addEventListener('pointerdown', e => {
    const opt = (e.target as Element).closest<HTMLElement>('.fe-cm-ac [data-v]');
    if (opt && acFor) { e.preventDefault(); acPick(acFor, opt.dataset.v!); }
  });
  return {
    close: acClose,
    key(e, ta) {
      const list = acList();
      if (!list || list.hidden || acFor !== ta) return false;
      const n = list.children.length;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); acAt = (acAt + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; acShow(ta); return true; }
      if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); acPick(ta, (list.children[acAt] as HTMLElement).dataset.v!); return true; }
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); acClose(); return true; }
      return false;
    },
  };
}
