// The comments panel on a markdown file page: every thread on the file in
// the rail beside the text, with the commented words highlighted in place
// (the CSS Custom Highlight API adds no elements, so find and copy still
// work). Select words and press `c` to start a thread. The native host owns
// all anchoring; this file only maps spans between source and page.
// Spec: .claude/specs/bfb-docs.md.
import { threadShows } from './doc-comments';
import { askYesNo } from './ask-yes-no';
import { notes, companionStamp, type DocThread, type CommentAuthor, type CommentOp, type CommentsReply } from './notes';
import { esc, fileHref, spotOf, whenText, withSpot } from './utils';
import { copyWithCheck } from './copy-done';
import { growFrom, collapseOut, riseIn, pulse, reduced } from './motion';
import { gripHtml } from './grow-box';
import { revealInTab } from './doc-tabs';
import { mdInline } from './markdown';
import { UI_ICON } from './control-icons';
import { openLayer } from './layer';
import { fetchFileText } from './file-fetch';
import { visibleOf, rangeFor, sourceSpan, rawRange, rawSpan, wordsOf, type SourceSpan } from './comment-anchor';
import { emptyHtml } from './empty-state';
import { DISCLOSE } from './icons';
import { errorText } from './errors';
import { watch } from './watch';
import { linkPage, type PageLink, type PagePlace } from './page-link';
import { readable, type PageSpot } from './page-anchor';

/** What a page link calls back with: a place to comment on, a thread to open, and picking starting or stopping. */
export interface LinkHands { comment: (p: PagePlace) => void; open: (id: string) => void; picking: (on: boolean) => void }

export { visibleOf };

type Filter = 'open' | 'me' | 'done' | 'all';
const FILTERS: { id: Filter; label: string; icon: string; hint: string }[] = [
  { id: 'open', label: 'Open', icon: UI_ICON.circle, hint: 'Threads still open' },
  { id: 'me', label: 'For me', icon: UI_ICON.at, hint: 'Threads waiting on you' },
  { id: 'done', label: 'Done', icon: UI_ICON.check, hint: 'Closed threads' },
  { id: 'all', label: 'All', icon: UI_ICON.stack, hint: 'Every thread' },
];
// Typed after @, these set the due date rather than mention someone.
const DATE_WORDS = ['due', 'today', 'tomorrow'];

const who = (a: CommentAuthor) => a.kind === 'human' ? 'You' : (a.alias || 'agent') + (a.role ? ` · ${a.role}` : '');
function ago(iso: string): string {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return '';
  const s = Math.max(0, (Date.now() - t) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  if (s < 86400) return `${Math.floor(s / 3600)}h`;
  if (s < 86400 * 7) return `${Math.floor(s / 86400)}d`;
  return new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
function dueLabel(d: string): string {
  const t = new Date(d + 'T00:00:00');
  return isNaN(t.getTime()) ? d : t.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}
/** Whether an open thread waits on the owner: an agent spoke last, or someone mentioned them since they last spoke. */
export function forOwner(t: DocThread): boolean {
  if (t.status === 'done' || !t.comments.length) return false;
  const last = t.comments[t.comments.length - 1].author;
  if (last.kind === 'agent') return true;
  let mine = -1;
  t.comments.forEach((c, i) => { if (c.author.kind === 'human') mine = i; });
  return t.comments.slice(mine + 1).some(c => /(^|\s)@(user|owner)\b/i.test(c.text || ''));
}

/** A comment's text as the reader sees it: its own line breaks kept, and
 *  lines starting with "- " or "* " drawn as a list. A tag someone typed shows
 *  as they typed it, so a comment cannot draw anything of its own. */
export function commentHtml(text: string): string {
  const out: string[] = [];
  let list: string[] = [];
  const flush = () => { if (list.length) { out.push(`<ul>${list.map(l => `<li>${l}</li>`).join('')}</ul>`); list = []; } };
  let para: string[] = [];
  const end = () => { if (para.length) { out.push(`<p>${para.join('<br>')}</p>`); para = []; } };
  for (const line of text.split('\n')) {
    const item = /^\s*[-*]\s+(.*)$/.exec(line);
    if (item) { end(); list.push(mdInline(item[1], '', { html: false })); continue; }
    flush();
    if (!line.trim()) { end(); continue; }
    para.push(mdInline(line, '', { html: false }));
  }
  flush(); end();
  return out.join('');
}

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

/** Threads written up for an agent that has none of this page's context: what
 *  each one says, where it sits, and the bfb-docs commands that answer it. */
export function agentBrief(path: string, href: string, threads: DocThread[]): string {
  const name = (a: CommentAuthor) => a.kind === 'human' ? (a.name || 'owner') : (a.alias || 'agent');
  const one = threads.length === 1;
  const short = (id: string) => id.slice(0, 10);
  const head = [
    `${one ? 'Comment' : `${threads.length} comments`} on ${path}`,
    `Answer: bfb-docs comments reply|done ${path} <thread> "text"`,
    'The owner reads the drawn page, which has no line numbers: quote the words you mean.',
  ];
  const body = threads.map(t => {
    const where = t.place.state === 'doc' ? 'the whole document' : t.place.line !== null ? `line ${t.place.line}` : t.place.state === 'page' ? 'drawn by a script on the page' : t.place.nearLine ? `its words are gone, was near line ${t.place.nearLine}` : 'not found in the file';
    const spot = t.anchor.spot, said = spot?.text || t.anchor.exact;
    const meta = [short(t.id), where, t.status, ...(t.tags ?? []).map(g => '#' + g), t.due ? `due ${t.due}` : ''].filter(Boolean).join(' · ');
    const quote = said.length > 200 ? said.slice(0, 199) + '…' : said;
    return [
      '', meta,
      ...(t.anchor.whole ? [] : quote.split('\n').map(l => '> ' + l)),
      ...(spot?.kind === 'el' && spot.tag ? [`On <${spot.tag}>${spot.path ? ` at ${spot.path}` : ''}`] : []),
      ...t.comments.filter(c => !c.deleted).map(c => `${name(c.author)}: ${(c.text || '').trim()}`),
    ].join('\n');
  });
  const link = one ? [`\n${href.split('#')[0]}#c=${threads[0].id}`] : [];
  return [...head, ...body, ...link].join('\n') + '\n';
}

export interface CommentsPanel {
  /** The page re-rendered: draw the highlights and markers again. */
  redraw(): void;
  /** How many open threads the file has. */
  open(): number;
  /** Show the panel and the given thread. */
  show(threadId?: string): void;
  /** Open threads with a place in the text, in document order, for the editor's gutter. */
  marks(): { id: string; offset: number; length: number }[];
  /** Comment, reply, show the panel or move between threads; false when there was nothing to act on. */
  act(a: CommentAction): boolean;
  /** Whether a thread is being looked at or a comment written, which Esc lets go of. */
  held(): boolean;
  /** Start a comment on the words selected on the rendered page; false when none are. */
  fromSelection(): boolean;
}

export type CommentAction = 'comment' | 'reply' | 'panel' | 'next' | 'prev' | 'clear' | 'link' | 'brief' | 'send' | 'due' | 'attach';

/** What a comment is put on: a span of the file, a spot on a web page drawn from it, or both. No span is a start of -1. */
type Place = SourceSpan & { spot?: PageSpot; whole?: boolean };
type Draft = Place & { quote: string };

export function mountComments(o: {
  page: HTMLElement; box: HTMLElement; href: string; path: string;
  root: () => string | null; rel: () => string; text: () => string;
  /** The rendered side of the editor while it shows the saved text, which can take a comment too. */
  view?: () => HTMLElement | null;
  allow: () => Promise<boolean>; status: (t: string) => void; changed: () => void;
  /** Show the rail on the Comments tab; show or hide it. */
  reveal: () => void; toggle: () => void;
  /** A short message with one action, for taking back marking a thread done. */
  toast?: (msg: string, ms?: number, action?: { label: string; run: () => void }) => void;
  /** A thread was opened from the panel (the editor selects its words). */
  picked?: (span: { offset: number; length: number }) => void;
  /** Whether the file is open in the editor, where an accepted edit would clash. */
  editing?: () => boolean;
  /** The file was rewritten by an accepted suggestion; show the new text. */
  edited?: (text: string) => void;
  /** The window of a web page this panel cannot reach into. Marks, picks and places then go by message (page-link.ts). */
  remote?: () => Window | null | undefined;
  /** Read such a page's file again and show it anew when it changed. */
  reread?: () => Promise<unknown>;
  /** Ends the panel. Given when it sits in a preview, whose address is not this file's. */
  signal?: AbortSignal;
  /** Whether the page shows the file as it is (Raw), one row a line, rather than drawn. */
  raw?: () => boolean;
  /** Marks drawn by this page itself rather than a web page, such as pins on a picture (picture-link.ts). */
  local?: (h: LinkHands) => PageLink;
}): CommentsPanel {
  const { signal } = o;
  // What a comment's marks hang on: a drawn block, or a line in Raw.
  const blockSel = () => o.raw?.() ? '.fe-cl' : '[data-sl]';
  const hash = () => signal ? '' : spotOf(location.hash);
  let threads: DocThread[] = [];
  let notesLine: string[] = [];
  let filter: Filter = 'open';
  let active = '';
  let loaded = false, failed = '';
  let lastCompanion: string | null = null, lastText = '';
  let draft: Draft | null = null;
  let editing = '';   // the id of the comment being edited
  let busy = false;
  let dueOpen = '';
  let picking = '';   // what is waiting for new words: 'new' for the draft, else a thread's id
  const seen = new Set<string>();
  const ranges = new Map<string, Range>();
  // Unsent text per box ('new' for the composer, 'edit:<id>' for an edit), kept across repaints.
  const typed = new Map<string, string>();
  // Room given to a box with its grip, per box, kept the same way.
  const roomy = new Map<string, string>();
  // Which of several matching places a thread is being shown at, while its owner looks for the right one.
  const spot = new Map<string, number>();
  const placeOf = (t: DocThread) => {
    const i = spot.get(t.id), p = t.place;
    return i !== undefined && p.state === 'ambiguous' && p.places?.[i] !== undefined ? { ...p, offset: p.places[i] } : p;
  };
  let linked = hash().startsWith('#c=') ? decodeURIComponent(hash().slice(3)) : '';
  // Opened from the Comments lens: show the panel straight away, and open
  // the first open thread once the threads are in.
  let fromLens = hash() === '#comments';
  if (fromLens) setTimeout(() => o.reveal(), 0);
  // The same links followed while already on this page change only the hash.
  addEventListener('hashchange', () => {
    if (hash() === '#comments') { fromLens = true; o.reveal(); void load(); }
    else if (hash().startsWith('#c=')) { linked = decodeURIComponent(hash().slice(3)); void load(); }
  }, { signal });
  let link: PageLink | null = null;
  // A thread stands on the words of the file or on a spot of the page drawn from it.
  const said = (src: string) => link ? readable(src) || src : visibleOf(src) || src;
  const placeOp = (p: Pick<Place, 'start' | 'end' | 'spot' | 'whole'>) => p.whole ? { whole: true } : ({ ...(p.start >= 0 ? { start: p.start, end: p.end } : {}), ...(p.spot ? { spot: p.spot } : {}) });
  // Agents claude-ipc sees, asked for once the first time someone types @.
  let peers: { alias: string; cwd: string; status: string; seen?: number }[] | null = null;
  const loadPeers = () => { if (peers === null) { peers = []; notes.people().then(p => { peers = p; }).catch(() => {}); } };

  // Send a thread to an agent: the ones it mentions first, then every agent
  // claude-ipc sees. The agent gets the doc, the quote, the thread and how to answer.
  const openSendMenu = async (btn: HTMLElement, t: DocThread): Promise<void> => {
    if (!peers?.length) peers = await notes.people().catch(() => []);
    const named = (t.mentions ?? []).map(m => m.replace(/^claude:/i, '')).filter(m => !['user', 'owner', 'claude'].includes(m.toLowerCase()));
    const all = [...new Set([...named, ...(peers ?? []).map(p => p.alias)])];
    const menu = document.createElement('div');
    menu.className = 'fe-ctx fe-cm-send';
    menu.innerHTML = (all.length
      ? `<div class="sect fe-ctx-h" data-level="group">Send to</div>` + all.map(a => `<div class="row fe-ctx-item" data-to="${esc(a)}" role="menuitem">${UI_ICON.bot}<span>${esc(a)}</span>${named.includes(a) ? '<span class="fe-ctx-key">mentioned</span>' : ''}</div>`).join('')
      : '<div class="row fe-ctx-item" aria-disabled="true"><span>No agents are running</span></div>')
      + `<div class="row fe-ctx-item" data-fresh role="menuitem" title="Claude, in this file's project">${UI_ICON.terminal}<span>New session</span></div>`;
    (document.getElementById('fe') ?? document.body).append(menu);
    const r = btn.getBoundingClientRect();
    const layer = openLayer(menu, { kind: 'popover', place: 'point', point: { x: r.left, y: r.bottom + 4 }, origin: btn, role: 'menu', group: 'menu', onClose: () => menu.remove() });
    menu.addEventListener('click', e => {
      if ((e.target as HTMLElement).closest('[data-fresh]')) { layer.close('pick'); void newSession(t); return; }
      const to = (e.target as HTMLElement).closest<HTMLElement>('[data-to]')?.dataset.to;
      if (!to) return;
      layer.close('pick');
      const root = o.root();
      if (!root) return;
      o.status(`Sending to ${to}…`);
      notes.sendThread(root, o.rel(), t.id, to).then(() => o.status(`Sent to ${to}, which wakes it if idle. Its answer appears in this thread.`), err => o.status(errorText(err, `Sending to ${to}`)));
    });
  };

  // A new Claude session in the file's project, told which thread to answer.
  const newSession = async (t: DocThread): Promise<void> => {
    const cwd = await notes.projectOf(o.path).catch(() => null) ?? o.path.slice(0, o.path.lastIndexOf('/'));
    chrome.runtime.sendMessage({ type: 'bfb-native-oneshot', host: 'com.better_file_browser.ghostty', payload: { action: 'answer', cwd, run: 'clo', doc: o.path, thread: t.id } }, res => {
      if (chrome.runtime.lastError || !res?.ok || !res.response?.success) { o.status(`Could not start a session${res?.response?.error ? `: ${res.response.error}` : ''}`); return; }
      o.status(`Session started in ${cwd.split('/').pop()}`);
      void write([{ op: 'sent', thread: t.id, to: 'a new session' }], 'Send');
    });
  };

  // Where the host keeps the comments: beside the file, or in the main checkout for a file in a worktree.
  let companion = o.href + '.bfb.json';
  const readCompanion = () => fetchFileText(companion).then(companionStamp, () => '');
  let turn = 0;   // counts replies taken, so a slow read cannot put back threads a later change replaced
  const take = (r: CommentsReply) => {
    turn++;
    if (r.companion) companion = fileHref(r.companion);
    if (r.stamp !== undefined) lastCompanion = r.stamp;
    const fresh = r.threads.flatMap(t => t.comments.filter(c => !seen.has(c.id) && c.author.kind === 'agent').map(c => c.author));
    if (loaded && fresh.length) o.status(`New reply from ${fresh[fresh.length - 1].alias}`);
    r.threads.forEach(t => t.comments.forEach(c => seen.add(c.id)));
    threads = r.threads.filter(threadShows); failed = ''; loaded = true;
    restoreTyped();
  };
  const load = async () => {
    const root = o.root();
    if (!root) { loaded = true; paint(); return; }
    lastText = o.text();
    const asked = turn;
    try {
      const r = await notes.commentsRead(root, o.rel());
      if (asked !== turn) return;
      take(r); notesLine = r.notes;
    } catch (e) { lastCompanion = await readCompanion(); failed = errorText(e, 'Reading the comments'); loaded = true; }
    paint(); redraw(); o.changed();
    // A #c= link opens its thread once the threads are in.
    const hit = linked && threads.find(t => t.id.startsWith(linked));
    if (hit) { linked = ''; o.reveal(); focusThread(hit.id); }
    const first = fromLens && (threads.find(t => t.status !== 'done' && t.place.offset !== null) ?? threads.find(t => t.status !== 'done'));
    if (first) { fromLens = false; focusThread(first.id); }
  };

  // Every change goes through the host as the owner; the reply carries the threads after it.
  // A comment keeps the id it was first sent under until a reply comes, so sending it again after a lost reply leaves one.
  const unsent = new Map<string, string>();
  const named = (op: CommentOp): CommentOp => {
    if (op.op !== 'new' && op.op !== 'reply') return op;
    const key = JSON.stringify(op);
    if (!unsent.has(key)) unsent.set(key, 'c-' + [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join(''));
    return { ...op, cid: unsent.get(key) };
  };
  const write = async (ops: CommentOp[], what: string): Promise<CommentsReply | null> => {
    const root = o.root();
    if (!root || busy) return null;
    busy = true;
    try {
      const r = await notes.commentsWrite(root, o.rel(), ops.map(named));
      ops.forEach(op => unsent.delete(JSON.stringify(op)));
      take(r);
      const said = r.notes.filter(n => !notesLine.includes(n));
      if (said.length) o.status(said.join('; '));
      lastText = o.text();
      return r;
    } catch (e) {
      o.status(errorText(e, `Saving the ${what.toLowerCase()}`));
      return null;
    } finally {
      busy = false;
      paint(); redraw(); o.changed();
    }
  };

  // Accepting a suggestion is the one comment action that writes the
  // document. The host replaces the anchored words and records the decision as
  // one step, and refuses when the file is no longer the one shown here.
  // Why an Accept did not apply, shown under that suggestion's own buttons.
  const sugSay = (commentId: string, text: string) => { sugMsg = { id: commentId, text }; o.status(text); paint(); };
  const accept = async (t: DocThread, commentId: string) => {
    const root = o.root();
    const c = t.comments.find(x => x.id === commentId);
    if (!root || busy || !c?.suggestion || t.place.offset === null) return;
    sugMsg = null;
    if (o.editing?.()) { sugSay(commentId, 'The file is open in the editor. Press Done there, then accept.'); return; }
    const shown = o.text();
    let cur: { text: string; mtime: number };
    try { cur = await notes.fileRead(root, o.rel()); } catch (e) { sugSay(commentId, errorText(e, 'Applying the suggestion')); return; }
    if (cur.text !== shown) { sugSay(commentId, 'The file changed on disk since this page loaded it. Reload, then accept again.'); return; }
    const start = t.place.offset, end = start + t.place.length;
    if (busy) return;
    busy = true;
    try {
      const r = await notes.suggestAccept(root, o.rel(), { thread: t.id, comment: commentId, start, end, expectMtime: cur.mtime });
      o.edited?.(r.text);
      take(r);
      lastText = o.text();
      o.status('Suggestion applied; the old text is in the backups');
    } catch (e) { sugSay(commentId, errorText(e, 'Applying the suggestion')); return; }
    finally { busy = false; }
    paint(); redraw(); o.changed();
  };

  // Who can be mentioned: the owner, any agent (`claude`), each live agent by
  // `claude:<alias>`, and whoever already took part here.
  const people = () => ['user', 'claude', ...[...(peers ?? [])].sort((a, b) => (b.seen ?? 0) - (a.seen ?? 0)).map(p => 'claude:' + p.alias),
    ...threads.flatMap(t => [...(t.mentions ?? []), ...t.comments.map(c => c.author.kind === 'agent' ? c.author.alias ?? '' : '')])].filter(Boolean);
  const hintFor = (x: string) => {
    if (x === 'user') return 'you';
    if (x === 'claude') return 'any agent';
    if (DATE_WORDS.includes(x)) return 'due date';
    const p = x.startsWith('claude:') && peers?.find(q => q.alias === x.slice(7));
    return p ? `${p.cwd.split('/').pop() || p.cwd} · ${p.status}` : '';
  };
  const allTags = () => threads.flatMap(t => t.tags ?? []);
  // Live agents and the two standing names list first, idle agents next, past participants last.
  const rankOf = (x: string) => {
    if (x === 'user' || x === 'claude') return 0;
    const p = x.startsWith('claude:') ? peers?.find(q => q.alias === x.slice(7)) : undefined;
    return p ? (p.status === 'live' ? 0 : 1) : 2;
  };

  const visible = () => threads.filter(t =>
    filter === 'all' ? true : filter === 'done' ? t.status === 'done' : filter === 'me' ? forOwner(t) : t.status !== 'done');

  const box = (id: string, label: string, place: string, start = '') => `
    <div class="fe-cm-box">
      <textarea class="tb" data-for="${esc(id)}" rows="2" aria-label="${esc(label)}" placeholder="${esc(place)}"${roomy.has(id) ? ` style="min-height:${roomy.get(id)}"` : ''}>${esc(typed.get(id) ?? start)}</textarea>${gripHtml}
    </div>`;
  const notice = (text: string, why = '', tools = '') => `<div class="fe-cm-state"${why ? ` title="${esc(why)}"` : ''}>${UI_ICON.info}<span>${esc(text)}</span>${tools}</div>`;
  const iconBtn = (a: string, icon: string, title: string, v = '') => `<button type="button" class="btn fe-cm-ib" data-icon data-size="sm" data-a="${a}"${v ? ` data-v="${esc(v)}"` : ''} title="${esc(title)}" aria-label="${esc(title)}">${icon}</button>`;

  // A suggested edit reads as a small diff: the words now, struck through, and
  // what would replace them. A pending one can be accepted or rejected here.
  let sugMsg: { id: string; text: string } | null = null;
  const sugHtml = (t: DocThread, c: DocThread['comments'][number], on: boolean) => {
    const s = c.suggestion!;
    const placed = t.place.offset !== null;
    // Once accepted, the thread sits on the new words; the old ones were kept with the decision.
    const now = s.state === 'accepted' ? s.was ?? '' : placed ? o.text().slice(t.place.offset!, t.place.offset! + t.place.length) : t.anchor.exact;
    const cut = (x: string) => x.length > 200 ? x.slice(0, 199) + '…' : x;
    const diff = `<div class="fe-cm-diff">${now ? `<del>${esc(cut(now))}</del>` : ''}${s.replace ? `<ins>${esc(cut(s.replace))}</ins>` : `<i>${s.state === 'accepted' ? 'removed' : 'remove these words'}</i>`}</div>`;
    if (s.state !== 'pending') return `<div class="fe-cm-sug ${esc(s.state)}">${diff}<span class="fe-cm-sug-state">${s.state === 'accepted' ? UI_ICON.check + 'Accepted' : UI_ICON.close + 'Rejected'}</span></div>`;
    const can = placed && t.place.state !== 'ambiguous';
    const tools = on ? `<div data-inset class="bar fe-cm-tools">
        <button type="button" class="btn" data-size="sm" data-a="reject" data-v="${esc(c.id)}" title="Keep the text as it is">${UI_ICON.close}Reject</button>
        <button type="button" class="btn" data-size="sm" data-variant="solid" data-a="accept" data-v="${esc(c.id)}"${can ? '' : ' disabled'} title="${can ? 'Replace the words in the file (a backup is kept)' : 'The words are no longer in the file, so this cannot be applied'}">${UI_ICON.check}Accept</button></div>` : '';
    const said = on && sugMsg?.id === c.id ? `<p class="fe-cm-sug-msg" role="status">${UI_ICON.info}<span>${esc(sugMsg.text)}</span></p>` : '';
    return `<div class="fe-cm-sug pending">${diff}${tools}${said}</div>`;
  };

  const quoteHtml = (q: string) => `<blockquote class="fe-cm-q">${esc(q.length > 140 ? q.slice(0, 139) + '…' : q)}</blockquote>`;
  // The words a comment sits on, with the way to change them beside them.
  const repick = (q: string) => `<div class="fe-cm-on">${quoteHtml(q)}${iconBtn('attach', UI_ICON.pickText, 'Change these words')}</div>`;
  // A thread about the whole document has no words to show; it says so in their place.
  const wholeHtml = '<blockquote class="fe-cm-q" data-whole>Whole document</blockquote>';

  const threadHtml = (t: DocThread) => {
    const on = t.id === active;
    const spotted = t.anchor.spot, moved = t.place.state === 'moved' && t.place.offset !== null;
    const quote = spotted && (!moved || spotted.kind === 'el') ? spotted.text : said(moved ? o.text().slice(t.place.offset!, t.place.offset! + t.place.length) : t.anchor.exact);
    const x = (a: string, v: string, label: string) => on ? `<button type="button" class="btn fe-cm-x" data-icon data-size="xs" data-a="${a}" data-v="${esc(v)}" aria-label="${esc(label)}" title="${esc(label)}">${UI_ICON.close}</button>` : '';
    // Handed over, and no agent has written since.
    const waiting = t.sent && t.status !== 'done' && !t.comments.some(c => c.author.kind === 'agent' && Date.parse(c.created) > Date.parse(t.sent!.at));
    const chips = [
      ...(t.tags ?? []).map(g => `<span class="chip fe-cm-chip" data-fill data-tone="quiet">#${esc(g)}${x('untag', g, `Remove tag ${g}`)}</span>`),
      waiting ? `<span class="chip fe-cm-chip" data-fill data-tone="quiet" title="To ${esc(t.sent!.to)}, ${esc(ago(t.sent!.at))}">${UI_ICON.plane}Sent</span>` : '',
      t.due ? `<span class="chip fe-cm-chip" data-fill data-tone="due">${UI_ICON.clock}${esc(dueLabel(t.due))}${x('undue', '', 'Clear the due date')}</span>` : '',
    ].join('');
    const cs = t.comments.map(c => {
      const mine = on && c.author.kind === 'human' && !c.deleted;
      const body = editing === c.id
        ? `${box('edit:' + c.id, 'Edit comment', '', c.text || '')}<div data-inset class="bar fe-cm-tools"><span class="fe-cm-grow"></span>
            <button type="button" class="btn" data-size="sm" data-a="edit-cancel" title="Cancel (Esc)">${UI_ICON.close}Cancel</button>
            <button type="button" class="btn" data-size="sm" data-variant="solid" data-a="edit-save" data-v="${esc(c.id)}" title="Save (⌘↵)">${UI_ICON.check}Save</button></div>`
        : `<div class="fe-cm-tx">${c.deleted ? '<i>Deleted</i>' : commentHtml(c.text || '')}</div>`;
      return `
      <div class="fe-cm-c${c.deleted ? ' gone' : ''}" data-c="${esc(c.id)}">
        <div class="fe-cm-who"><b class="${c.author.kind}">${c.author.kind === 'agent' ? UI_ICON.ai : ''}${esc(who(c.author))}</b><time title="${esc(whenText(c.created))}">${esc(ago(c.created))}${c.edited ? ' · edited' : ''}</time>
          ${mine && editing !== c.id ? `<span class="fe-cm-own">${iconBtn('edit', UI_ICON.edit, 'Edit this comment', c.id)}${iconBtn('del', UI_ICON.trash, 'Delete this comment', c.id)}</span>` : ''}</div>
        ${body}
        ${c.suggestion ? sugHtml(t, c, on) : ''}
      </div>`;
    }).join('');
    // A thread closed by accepting its own suggestion did what it asked; the
    // words it quoted being gone is the point, not a lost comment.
    const applied = t.status === 'done' && t.comments.some(c => c.suggestion?.state === 'accepted');
    const many = t.place.places?.length ?? 0, at = many ? placeOf(t).offset! : 0;
    const where = applied ? '' : t.place.state === 'moved' ? notice('Words edited', 'This is how they read now')
      : t.place.state === 'ambiguous' ? (on && many ? notice(`Place ${t.place.places!.indexOf(at) + 1} of ${many}`, '', `<span class="fe-cm-spots">${iconBtn('spot', UI_ICON.prev, 'Previous place', '-1')}${iconBtn('spot', UI_ICON.next, 'Next place', '1')}<button type="button" class="btn" data-size="sm" data-variant="outline" data-a="spot-keep" title="The comment belongs here">${UI_ICON.check}This one</button></span>`) : notice(many ? `In ${many} places` : 'In several places'))
      : t.place.state === 'detached' ? notice('Words gone')
      : link?.state(t.id) === 'gone' ? notice('Not on the page now') : link?.state(t.id) === 'hidden' ? notice('Hidden on the page', 'In a closed tab, menu or section') : '';
    const done = t.status === 'done';
    // Open or done, as an icon in its colour: in the corner of a folded card, left of the toggle in an open one.
    const status = `<span class="fe-cm-status" data-state="${done ? 'done' : 'open'}" role="img" aria-label="${done ? 'Done' : 'Open'}" title="${done ? 'Done' : 'Open'}">${done ? UI_ICON.circleCheck : UI_ICON.circleDashed}</span>`;
    // One row of icons; each tooltip names the action and its key. The two
    // agent actions sit together as one group, apart from the thread's own.
    const tools = on ? `
      ${box(t.id, 'Reply', done ? 'Reply to reopen…' : 'Reply… @ to mention, # to tag')}
      <div data-inset class="bar fe-cm-tools">
        ${status}${done ? iconBtn('reopen', UI_ICON.reset, 'Reopen this thread (⌘⇧↵)') : iconBtn('done', UI_ICON.check, 'Mark done (⌘⇧↵)')}
        ${dueOpen === t.id ? `<input type="date" class="tb fe-cm-date" data-size="sm" data-a="due-in" aria-label="Due date" value="${esc(t.due ?? '')}">`
          : iconBtn('due', UI_ICON.clock, 'Set a due date')}
        ${iconBtn('link', UI_ICON.link, 'Copy a link to this thread')}
        <span class="fe-cm-grow"></span>
        <span class="fe-cm-grp" role="group" aria-label="For an agent">
          ${iconBtn('brief', UI_ICON.bot, 'Copy as a brief for an agent')}
          ${iconBtn('send-agent', UI_ICON.plane, 'Send to an agent · It wakes and answers in this thread')}
        </span>
        <button type="button" class="btn" data-icon data-size="sm" data-variant="solid" data-a="reply" title="Reply (⌘↵)" aria-label="Reply">${UI_ICON.send}</button>
      </div>` : '';
    const whole = !!t.anchor.whole;
    return `<article class="fe-cm-th card${on ? ' on' : ''}${picking === t.id ? ' picking' : ''}" data-id="${esc(t.id)}" tabindex="0" aria-label="${whole ? 'Comment on the whole document' : `Comment on: ${esc(quote.slice(0, 80))}`}">
      ${whole ? (on ? '' : status) + wholeHtml : on ? (applied ? quoteHtml(quote) : repick(quote)) : status + quoteHtml(quote)}${where}${cs}
      ${chips ? `<div class="fe-cm-chips">${chips}</div>` : ''}${tools}</article>`;
  };

  const draftHtml = () => draft ? `<form class="fe-cm-th card fe-cm-new on${picking === 'new' ? ' picking' : ''}" data-new aria-label="New comment">
      ${draft.whole ? wholeHtml : repick(draft.quote)}
      ${draft.block ? notice('On the whole block', 'These words could not be placed exactly, so the comment covers the whole block.') : ''}
      ${box('new', 'New comment', 'Comment… @ to mention, # to tag')}
      <div data-inset class="bar fe-cm-tools"><span class="fe-cm-grow"></span>
        <button type="button" class="btn" data-size="sm" data-a="cancel" title="Cancel (Esc)">${UI_ICON.close}Cancel</button>
        <button type="submit" class="btn" data-size="sm" data-variant="solid" data-a="post" title="Comment (⌘↵)">${UI_ICON.comment}Comment</button></div>
    </form>` : '';

  const noneHtml = () => threads.length
    ? emptyHtml('filtered', 'Nothing here', { icon: UI_ICON.comment, actions: [{ a: 'show-all', label: 'Show all', title: 'Show every thread, open and done' }] })
    : emptyHtml('empty', 'No comments yet', { icon: UI_ICON.comment, hintHtml: o.local ? 'Pick a spot,<br>then click or drag a box' : link ? 'Select words on the page,<br>or pick a spot' : 'Select some text,<br>then press <kbd>c</kbd>' });

  // Which boxes are on screen now; text typed in a box that is going away is not kept.
  const wanted = (id: string) => id === 'new' ? !!draft : id.startsWith('edit:') ? editing === id.slice(5) : true;   // a reply waits for its thread to reopen

  const paint = () => {
    // Keep what was being typed, and where, across the repaint.
    const ae = document.activeElement as HTMLTextAreaElement | null;
    const focus = ae && o.box.contains(ae) && ae.dataset.for ? { id: ae.dataset.for, s: ae.selectionStart, e: ae.selectionEnd } : null;
    o.box.querySelectorAll<HTMLTextAreaElement>('textarea[data-for]').forEach(ta => {
      const id = ta.dataset.for!;
      if (ta.value && wanted(id)) typed.set(id, ta.value); else typed.delete(id);
      if (ta.style.minHeight && wanted(id)) roomy.set(id, ta.style.minHeight); else roomy.delete(id);
    });
    const listTop = o.box.querySelector('.fe-cm-list')?.scrollTop ?? 0;
    const root = o.root();
    if (!root) {
      o.box.innerHTML = emptyHtml('empty', 'Comments are saved beside this file', { icon: UI_ICON.lock, actions: [{ a: 'allow', label: 'Allow this folder', title: 'Let comments be written in this folder' }] });
      return;
    }
    if (!loaded) { o.box.innerHTML = emptyHtml('loading', 'Loading comments…'); return; }
    if (failed) { o.box.innerHTML = emptyHtml('failed', 'Comments could not be read', { icon: UI_ICON.info, hint: failed, actions: [{ a: 'retry', label: 'Try again', title: 'Read the comments again' }] }); return; }
    const list = visible();
    const groups: [string, DocThread[]][] = filter === 'done' || filter === 'all'
      ? [['', list]]
      : [['', list.filter(t => t.place.state === 'anchored' || t.place.state === 'ambiguous' || t.place.state === 'page' || t.place.state === 'doc')],
         ['Moved', list.filter(t => t.place.state === 'moved')],
         ['Words gone', list.filter(t => t.place.state === 'detached')]];
    const done = filter === 'open' ? threads.filter(t => t.status === 'done') : [];
    const count = (f: Filter) => threads.filter(t => f === 'all' ? true : f === 'done' ? t.status === 'done' : f === 'me' ? forOwner(t) : t.status !== 'done').length;
    o.box.innerHTML = `
      <div class="fe-cm-top">
        <div class="fe-cm-filters" role="tablist">${FILTERS.map(f => `<button type="button" role="tab" data-f="${f.id}" class="${f.id === filter ? 'on' : ''}" aria-selected="${f.id === filter}" title="${f.hint}">${f.icon}<span class="fe-cm-fl">${f.label}</span><span class="fe-cm-fn">${count(f.id) || ''}</span></button>`).join('')}</div>
        ${iconBtn('whole', UI_ICON.file, 'Comment on the whole document')}
        ${list.length ? iconBtn('brief-all', UI_ICON.bot, 'Copy the threads shown as a brief') : ''}
      </div>
      <div class="fe-cm-list">
        ${draftHtml()}
        ${notesLine.map(n => `<p class="fe-cm-note">${esc(n)}</p>`).join('')}
        ${list.length || draft ? '' : noneHtml()}
        ${groups.filter(([, ts]) => ts.length).map(([name, ts]) => `${name ? `<h4 class="sect fe-cm-group" data-level="group">${name} <span>${ts.length}</span></h4>` : ''}${ts.map(threadHtml).join('')}`).join('')}
        ${done.length ? `<details class="fe-cm-done"${done.some(t => t.id === active) ? ' open' : ''}><summary class="sect fe-cm-group" data-level="group">${DISCLOSE}Done <span>${done.length}</span></summary>${done.map(threadHtml).join('')}</details>` : ''}
      </div>
      <div class="fe-cm-ac" role="listbox" hidden></div>`;
    o.box.querySelector('.fe-cm-list')!.scrollTop = listTop;
    acFor = null;
    if (focus) {
      const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="${CSS.escape(focus.id)}"]`);
      if (ta) { ta.focus({ preventScroll: true }); ta.setSelectionRange(focus.s, focus.e); }
    }
  };

  const lineOf = (text: string, off: number) => { let n = 1; for (let p = text.indexOf('\n'); p !== -1 && p < off; p = text.indexOf('\n', p + 1)) n++; return n; };
  const rangeOfSpan = (offset: number, length: number) => {
    const text = o.text();
    if (o.raw?.()) return rawRange(o.page, text, offset, offset + length);
    const src = text.slice(offset, offset + length);
    const line = lineOf(text, offset);
    return rangeFor(o.page, line, line + (src.match(/\n/g)?.length ?? 0), visibleOf(src), { text, start: offset });
  };

  const reg = (CSS as unknown as { highlights?: Map<string, unknown> }).highlights;
  const H = (window as unknown as { Highlight?: new (...r: Range[]) => unknown }).Highlight;
  // Highlights and the per-block counts follow the rendered page.
  const redraw = () => {
    if (link) {
      link.draw(threads.map(t => ({ t: { ...t, place: placeOf(t) }, look: t.id === active ? 'on' : t.status === 'done' ? 'done' : 'open' })), draft?.spot ? link.markFor({ spot: draft.spot, span: null }) : null);
      return;
    }
    ranges.clear();
    o.page.querySelectorAll('[data-cm]').forEach(b => b.removeAttribute('data-cm'));
    // Open threads are tinted; done ones keep only a faint dashed underline,
    // so their words can still be found and opened without calling for attention.
    const all: Range[] = [], closed: Range[] = [];
    for (const t of threads) {
      const p = placeOf(t);
      if (p.offset === null || p.line === null) continue;
      const r = rangeOfSpan(p.offset, p.length);
      if (!r) continue;
      ranges.set(t.id, r);
      if (t.status === 'done') { closed.push(r); continue; }
      all.push(r);
      const block = (r.startContainer.nodeType === 1 ? r.startContainer as Element : r.startContainer.parentElement)?.closest<HTMLElement>(blockSel());
      if (block) block.dataset.cm = String(Number(block.dataset.cm || 0) + 1);
    }
    if (reg && H) {
      reg.set('bfb-cm', new H(...all));
      reg.set('bfb-cm-done', new H(...closed));
      const on = draft ? rangeOfSpan(draft.start, draft.end - draft.start) : ranges.get(active);
      if (on) reg.set('bfb-cm-on', new H(on)); else reg.delete('bfb-cm-on');
      reg.delete('bfb-cm-hover'); hovered = '';
    }
  };

  // Bring a thread's words into view, or the block they used to stand in.
  const showPlace = (t?: DocThread) => {
    if (link) { if (t) link.reveal(t.id); return; }
    const r = t && ranges.get(t.id);
    const block = !r && t?.place.near !== undefined ? rangeOfSpan(t.place.near, 1) : null;
    const to = r ?? block;
    if (!to) return;
    revealInTab(to.startContainer);
    const box = to.getBoundingClientRect(), pg = o.page.getBoundingClientRect();
    // The page glides there, so the reader sees where it went.
    if (box.top < pg.top + 40 || box.bottom > pg.bottom - 40) {
      o.page.scrollBy({ top: box.top - pg.top - pg.height / 3, behavior: glide() });
    }
    const el = block && (block.startContainer.nodeType === 1 ? block.startContainer as Element : block.startContainer.parentElement)?.closest<HTMLElement>(blockSel());
    if (el) pulse(el);
  };

  const glide = (): ScrollBehavior => reduced() ? 'auto' : 'smooth';
  // `scroll` false: the reader picked the words on the page, so the page stays
  // put and the card in the panel glides into view and pulses once.
  const focusThread = (id: string, scroll = true) => {
    const opening = id !== active;
    if (opening) stopPick();
    hidePeek();
    const cardOf = () => o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`);
    const was = opening ? cardOf()?.offsetHeight ?? 0 : 0;
    active = id; dueOpen = ''; editing = '';
    paint(); redraw();
    const card = o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`);
    if (!card) {   // filtered out: show everything so the thread is there
      filter = 'all'; paint(); redraw();
    }
    const th = o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`);
    const behavior: ScrollBehavior = opening ? glide() : 'auto';
    const grown = th && opening ? growFrom(th, was) : Promise.resolve();
    if (th && opening && !scroll) pulse(th);
    th?.scrollIntoView({ block: 'nearest', behavior });
    // A long thread can run past the card: keep its reply box in sight, again once the card has finished growing.
    const replyInView = (how: ScrollBehavior) => o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"] textarea[data-for="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'nearest', behavior: how });
    replyInView(behavior);
    if (opening) void grown.then(() => { if (active === id) replyInView(glide()); });
    const t = threads.find(x => x.id === id);
    if (scroll) showPlace(t);
    if (t && t.place.offset !== null) o.picked?.({ offset: t.place.offset, length: t.place.length });
    // While editing, a thread opened from its card takes the next key as a reply, never as an edit.
    if (o.editing?.()) o.box.querySelector<HTMLElement>('.fe-cm-th.on textarea[data-for]')?.focus({ preventScroll: true });
  };

  // ── Starting a thread from a selection on the page ───────────────────────
  const selected = (): { span: SourceSpan; range: Range } | null => {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || sel.isCollapsed) return null;
    const picked = sel.getRangeAt(0);
    const view = o.view?.();
    // Where it starts decides: a triple click on the last block ends outside the page.
    const root = view?.contains(picked.startContainer) ? view : o.page;
    if (root === o.page && (o.page.style.display === 'none' || !o.page.contains(picked.startContainer))) return null;
    if (root === o.page && o.raw?.()) { const span = rawSpan(o.page, o.text(), picked); return span ? { span, range: picked } : null; }
    const range = wordsOf(root, picked) ?? picked;
    const span = sourceSpan(root, o.text(), range);
    return span ? { span, range } : null;
  };
  // A selection seen just before a click in the panel, which may clear it. It
  // goes stale as soon as the reader is back on the page.
  let held: SourceSpan | null = null;
  o.page.addEventListener('pointerdown', () => { held = null; }, { signal });

  // Words typed in a comment box survive leaving the doc and coming back with Back.
  const typedKey = `bfb-cm-typed:${o.path}`;
  let restored = false;
  const restoreTyped = () => {
    if (restored) return;
    restored = true;
    try {
      const was = JSON.parse(sessionStorage.getItem(typedKey) ?? 'null') as { typed: [string, string][]; parked: [string, string][]; draft: Draft | null } | null;
      sessionStorage.removeItem(typedKey);
      if (!was) return;
      was.typed.forEach(([k, v]) => typed.set(k, v));
      was.parked.forEach(([k, v]) => parked.set(k, v));
      if (was.draft) { draft = was.draft; o.reveal(); }
    } catch { /* storage blocked or an old shape: nothing to bring back */ }
  };
  const stow = () => {
    o.box.querySelectorAll<HTMLTextAreaElement>('textarea[data-for]').forEach(ta => { if (ta.value) typed.set(ta.dataset.for!, ta.value); });
    if (!typed.size && !parked.size && !draft) return;
    try { sessionStorage.setItem(typedKey, JSON.stringify({ typed: [...typed], parked: [...parked], draft })); } catch { /* storage blocked */ }
  };
  window.addEventListener('pagehide', stow, { signal });

  // The caret goes after what is already written.
  const focusDraft = () => { const ta = o.box.querySelector<HTMLTextAreaElement>('textarea[data-for="new"]'); ta?.focus(); ta?.setSelectionRange(ta.value.length, ta.value.length); };
  const startDraft = async (span: Place) => {
    if (!o.root()) {
      if (!(await o.allow())) return;
      loaded = false; void load();
    }
    // A new selection is a new comment: nothing typed for an earlier one
    // carries over, except a draft put away with Esc on these same words.
    if (!draft || spanKey(draft) !== spanKey(span)) {
      typed.delete('new');
      const kept = parked.get(spanKey(span));
      if (kept !== undefined) typed.set('new', kept);
    }
    parked.delete(spanKey(span));
    draft = { ...span, quote: quoteOf(span) };
    active = ''; stopPick();
    window.getSelection()?.removeAllRanges();
    addBtn.hidden = true;
    o.reveal();
    paint(); redraw();
    o.box.querySelector<HTMLElement>('.fe-cm-new')?.scrollIntoView({ block: 'nearest' });
    focusDraft();
  };
  // Esc puts a typed comment away rather than throwing it out; selecting the
  // same words again brings it back, even after commenting on other words in
  // between. Cancel discards it.
  const parked = new Map<string, string>();
  const spanKey = (s: Place) => s.whole ? 'whole' : `${s.start}:${s.end}${s.spot ? `:${s.spot.kind}:${s.spot.path ?? s.spot.text}` : ''}`;
  const quoteOf = (s: Place) => s.whole ? '' : s.spot?.text || said(o.text().slice(s.start, s.end));
  const cancelDraft = (keep = false) => {
    // The box's own value: what was typed may not have been copied out yet.
    const raw = o.box.querySelector<HTMLTextAreaElement>('textarea[data-for="new"]')?.value ?? typed.get('new') ?? '';
    if (draft) {
      if (keep && raw.trim()) {
        parked.set(spanKey(draft), raw);
        o.status('Comment put away. Select the same words and press c to pick it up');
      } else parked.delete(spanKey(draft));
    }
    draft = null; typed.delete('new'); stopPick(); paint(); redraw();
  };
  const post = async () => {
    if (!draft) return;
    const d = draft;
    const ta = o.box.querySelector<HTMLTextAreaElement>('textarea[data-for="new"]');
    const text = (ta?.value ?? '').trim();
    if (!text) { ta?.focus(); return; }
    const r = await write([{ op: 'new', ...placeOp(d), text }], 'Comment');
    if (!r) return;
    draft = null; typed.delete('new');
    const id = r.results?.[0]?.thread;
    if (id) { if (filter === 'done') filter = 'open'; focusThread(id); } else paint();
  };
  // A reply; with `close`, also mark the thread done (or reopen it).
  const reply = async (id: string, close = false) => {
    const t = threads.find(x => x.id === id);
    if (!t) return;
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="${CSS.escape(id)}"]`);
    const text = (ta?.value ?? '').trim();
    const ops: CommentOp[] = [];
    const wasOpen = t.status !== 'done';
    if (close) ops.push({ op: t.status === 'done' ? 'reopen' : 'done', thread: id, text });
    else if (text) ops.push({ op: t.status === 'done' ? 'reopen' : 'reply', thread: id, text });
    if (!ops.length) { ta?.focus(); return; }
    if (ta) ta.value = '';   // the repaint after the write keeps no stale draft
    typed.delete(id);
    const seen = new Set(t.comments.map(c => c.id));
    // A thread marked done folds away out of the open list.
    const leaving = close && wasOpen && (filter === 'open' || filter === 'me') ? o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`) : null;
    // It folds first: the write repaints the list, which would cut the fold short.
    if (leaving) await collapseOut(leaving);
    if (!(await write(ops, 'Reply'))) { typed.set(id, text); paint(); return; }
    const fresh = threads.find(x => x.id === id)?.comments.filter(c => !seen.has(c.id)) ?? [];
    for (const c of fresh) { const el = o.box.querySelector<HTMLElement>(`.fe-cm-c[data-c="${CSS.escape(c.id)}"]`); if (el) riseIn(el); }
    // A thread marked done leaves the open list; it must not stay expanded in
    // the folded Done group, so the group closes and the focus moves on.
    if (close && wasOpen && (filter === 'open' || filter === 'me')) {
      active = ''; paint(); redraw();
      o.box.querySelector<HTMLElement>('.fe-cm-list > .fe-cm-th, .fe-cm-done > summary')?.focus({ preventScroll: true });
      // Undo reopens only a thread that is still done; one reopened by hand meanwhile stays as it is.
      o.toast?.('Marked done', 6000, { label: 'Undo', run: () => {
        if (threads.find(x => x.id === id)?.status !== 'done') { focusThread(id); return; }
        void reply(id, true).then(() => focusThread(id));
      } });
      return;
    }
    o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true });
  };
  const startEdit = (cid: string) => {
    editing = cid; paint();
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="edit:${CSS.escape(cid)}"]`);
    if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
  };
  const cancelEdit = () => { typed.delete('edit:' + editing); editing = ''; paint(); };
  const saveEdit = async (cid: string) => {
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="edit:${CSS.escape(cid)}"]`);
    const text = (ta?.value ?? '').trim();
    if (!text) { ta?.focus(); return; }
    if (await write([{ op: 'edit', thread: active, comment: cid, text }], 'Edit')) { typed.delete('edit:' + cid); editing = ''; paint(); }
  };
  const copy = (text: string, said: string, btn?: HTMLElement | null) => copyWithCheck(btn, text).then(ok => o.status(ok ? said : 'copy failed'));
  const threadLink = (id: string) => withSpot(o.remote ? o.href : location.href, '#c=' + encodeURIComponent(id));
  const copyBrief = (btn?: HTMLElement | null) => { const ts = visible(); return copy(agentBrief(o.path, o.href, ts), `${ts.length} thread${ts.length === 1 ? '' : 's'} copied as a brief for an agent`, btn); };
  const openDue = () => {
    dueOpen = active; paint();
    const inp = o.box.querySelector<HTMLInputElement>('.fe-cm-date');
    inp?.focus();
    try { inp?.showPicker(); } catch { /* not allowed here; the field still takes typing */ }
  };

  // Changing the words a comment sits on. With words already selected they are
  // used at once; with none, the page waits for a selection, and the button
  // over it (or Enter) puts the comment there. Esc leaves it where it was.
  const pickBar = document.createElement('div');
  pickBar.className = 'fe-cm-pick';
  pickBar.setAttribute('role', 'status');
  pickBar.hidden = true;
  pickBar.innerHTML = `${UI_ICON.pickText}<span>Select the new words</span><button type="button" class="btn" data-size="sm" title="Leave it where it is (Esc)">${UI_ICON.close}Cancel</button>`;
  (document.getElementById('fe') ?? document.body).appendChild(pickBar);
  const stopPick = () => {
    if (!picking) return;
    picking = ''; pickBar.hidden = true; link?.stop();
    o.page.classList.remove('fe-cm-picking');
    addBtn.hidden = true; drawAdd();
  };
  pickBar.querySelector('button')!.addEventListener('click', () => { stopPick(); paint(); });
  const startPick = (what: string) => {
    picking = what; held = null;
    if (link) { paint(); link.take(); return; }
    o.page.classList.add('fe-cm-picking');
    pickBar.hidden = false;
    const pg = o.page.getBoundingClientRect();
    pickBar.style.left = `${pg.left + (pg.width - pickBar.offsetWidth) / 2}px`;
    pickBar.style.top = `${pg.top + 12}px`;
    riseIn(pickBar);
    drawAdd(); paint();
    o.page.focus({ preventScroll: true });
  };
  const putOn = async (what: string, span: Place) => {
    held = null;
    window.getSelection()?.removeAllRanges();
    stopPick();
    if (what === 'new') {
      if (!draft) return;
      draft = { ...span, quote: quoteOf(span) };
      paint(); redraw();
      focusDraft();
      return;
    }
    const had = threads.find(x => x.id === what), was = had?.place, spotWas = had?.anchor.spot;
    spot.delete(what);
    if (!(await write([{ op: 'attach', thread: what, ...placeOp(span) }], 'place'))) return;
    focusThread(what);
    const back = was && was.offset !== null && was.state !== 'ambiguous' ? placeOp({ start: was.offset, end: was.offset + was.length, spot: spotWas }) : spotWas ? placeOp({ start: -1, end: -1, spot: spotWas }) : null;
    const before = o.text();
    o.toast?.('Comment moved', 6000, back ? { label: 'Undo', run: () => {
      if (o.text() !== before) { o.status('The file changed since, so the old place is gone'); return; }
      void write([{ op: 'attach', thread: what, ...back }], 'place').then(() => focusThread(what));
    } } : undefined);
  };
  const changeWords = () => {
    const what = draft ? 'new' : active;
    if (!what) return;
    if (picking) { stopPick(); paint(); return; }
    const span = held ?? selected()?.span;
    if (span) void putOn(what, span); else startPick(what);
  };
  // Step through the places the same words stand in, or settle on the one shown.
  const stepSpot = (t: DocThread, by: number) => {
    const all = t.place.places ?? [];
    if (!all.length) return;
    spot.set(t.id, (all.indexOf(placeOf(t).offset!) + by + all.length) % all.length);
    paint(); redraw(); showPlace(t);
  };

  // The floating Comment button sits just above the end of a selection.
  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.id = 'fe-cm-add';
  addBtn.className = 'btn';
  addBtn.hidden = true;
  function drawAdd(): void {
    addBtn.toggleAttribute('data-picking', !!picking); addBtn.title = picking ? 'Put the comment here (↵)' : 'Comment on the selection';
    addBtn.innerHTML = picking ? `${UI_ICON.check}Use these words` : `${UI_ICON.comment}Comment`;
  }
  drawAdd();
  (document.getElementById('fe') ?? document.body).appendChild(addBtn);
  addBtn.addEventListener('pointerdown', e => e.preventDefault());   // keep the selection
  const useSelection = () => { const s = selected(); if (!s) return; if (picking) void putOn(picking, s.span); else void startDraft(s.span); };
  addBtn.addEventListener('click', useSelection);
  document.addEventListener('keydown', e => {
    if (!picking || e.key !== 'Enter' || e.isComposing || (e.target as Element).closest?.('textarea, input, button') || !selected()) return;
    e.preventDefault(); e.stopPropagation();
    useSelection();
  }, { capture: true, signal });
  let selTimer = 0;
  const placeAdd = () => {
    clearTimeout(selTimer);
    selTimer = window.setTimeout(() => {
      const s = selected();
      if (!s) { addBtn.hidden = true; return; }
      const rects = s.range.getClientRects();
      const r = rects[rects.length - 1] ?? s.range.getBoundingClientRect();
      const pane = (o.page.contains(s.range.startContainer) ? o.page : o.view!()!).getBoundingClientRect();
      if (r.bottom < pane.top || r.top > pane.bottom) { addBtn.hidden = true; return; }   // scrolled out of sight
      addBtn.hidden = false;
      addBtn.style.top = `${Math.max(8, r.top - addBtn.offsetHeight - 6)}px`;
      addBtn.style.left = `${Math.min(innerWidth - addBtn.offsetWidth - 8, Math.max(8, r.right - addBtn.offsetWidth / 2))}px`;
    }, 120);
  };
  document.addEventListener('selectionchange', placeAdd, { signal });
  // Out of the way while the page moves, then back over the words.
  o.page.addEventListener('scroll', () => { addBtn.hidden = true; placeAdd(); }, { passive: true, signal });

  // ── Mention and tag completion in every box ──────────────────────────────
  // One list for the panel, placed under (or over) the box being typed in,
  // so the panel's own scrolling never cuts it off.
  let acFor: HTMLTextAreaElement | null = null, acAt = 0;
  const acList = () => o.box.querySelector<HTMLElement>('.fe-cm-ac');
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
    const t = ta.getBoundingClientRect(), b = o.box.getBoundingClientRect();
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
  o.box.addEventListener('input', e => {
    const ta = e.target as HTMLTextAreaElement;
    if (!ta.dataset?.for) return;
    if (ta.value.includes('@')) loadPeers();
    acAt = 0; acShow(ta);
  });
  o.box.addEventListener('scroll', acClose, true);
  // Leaving the box (a click elsewhere, Tab away) ends the completion; picking
  // an option keeps focus in the box, so it never blurs first.
  o.box.addEventListener('focusout', e => { if (e.target === acFor) acClose(); });
  o.box.addEventListener('pointerdown', e => {
    // Opening a card clears the page selection, so the one before it is kept for Attach.
    const s = selected();
    if (s) held = s.span;
    const opt = (e.target as Element).closest<HTMLElement>('.fe-cm-ac [data-v]');
    if (opt && acFor) { e.preventDefault(); acPick(acFor, opt.dataset.v!); }
  });

  o.box.addEventListener('keydown', e => {
    const el = e.target as HTMLElement;
    const ta = el.closest<HTMLTextAreaElement>('textarea[data-for]');
    if (ta) {
      const list = acList();
      if (list && !list.hidden && acFor === ta) {
        const n = list.children.length;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); acAt = (acAt + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; acShow(ta); return; }
        if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); acPick(ta, (list.children[acAt] as HTMLElement).dataset.v!); return; }
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); acClose(); return; }
      }
      const id = ta.dataset.for!;
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (id === 'new') void post();
        else if (id.startsWith('edit:')) void saveEdit(id.slice(5));
        else void reply(id, e.shiftKey);
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault(); e.stopPropagation();
        if (id === 'new') cancelDraft(true);
        else if (id.startsWith('edit:')) cancelEdit();
        else { ta.blur(); o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true }); }
      }
      return;
    }
    if (el.closest('.fe-cm-new')) {
      if (e.key === 'Escape') { e.preventDefault(); cancelDraft(true); }
      else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); void post(); }
      return;
    }
    const th = el.closest<HTMLElement>('.fe-cm-th[data-id]');
    if (!th) return;
    if (el === th && (e.key === 'Enter' || e.key === ' ') && !e.metaKey) { e.preventDefault(); focusThread(th.dataset.id!); return; }
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && e.shiftKey) { e.preventDefault(); void reply(th.dataset.id!, true); return; }
    if (e.key === 'Escape' && active) {
      e.preventDefault(); e.stopPropagation();
      active = ''; paint(); redraw();
      o.page.focus({ preventScroll: true });
    }
  });

  o.box.addEventListener('submit', e => { e.preventDefault(); void post(); });
  o.box.addEventListener('change', e => {
    const inp = e.target as HTMLInputElement;
    if (inp.dataset.a === 'due-in' && active) { dueOpen = ''; void write([{ op: 'due', thread: active, due: inp.value || undefined }], 'Due date'); }
  });

  o.box.addEventListener('click', async e => {
    const el = e.target as HTMLElement;
    const f = el.closest<HTMLElement>('[data-f]')?.dataset.f as Filter | undefined;
    if (f) { filter = f; paint(); redraw(); return; }
    const act = el.closest<HTMLElement>('[data-a]');
    const a = act?.dataset.a;
    if (a === 'allow') { if (await o.allow()) { loaded = false; paint(); void load(); } return; }
    if (a === 'retry') { failed = ''; loaded = false; paint(); void load(); return; }
    if (a === 'show-all') { filter = 'all'; paint(); redraw(); return; }
    if (a === 'cancel') { cancelDraft(); return; }
    if (a === 'post') { e.preventDefault(); void post(); return; }
    if (a === 'brief-all') { void copyBrief(act); return; }
    if (a === 'whole') { void startDraft({ start: -1, end: -1, block: false, whole: true }); return; }
    if (a === 'attach') { changeWords(); return; }
    if (a && active) {
      const v = act!.dataset.v ?? '';
      const t = threads.find(x => x.id === active);
      if (a === 'reply') { void reply(active); return; }
      if (a === 'done' || a === 'reopen') { void reply(active, true); return; }
      if (a === 'send-agent' && t) { void openSendMenu(act!, t); return; }
      if (a === 'untag') { void write([{ op: 'untag', thread: active, tags: [v] }], 'Tag'); return; }
      if (a === 'undue') { void write([{ op: 'due', thread: active }], 'Due date'); return; }
      if (a === 'del') {
        const thread = active;
        void askYesNo({ title: 'Delete comment?', yes: 'Delete comment', icon: UI_ICON.trash, danger: true, lasting: true }).then(yes => { if (yes) void write([{ op: 'delete', thread, comment: v }], 'Delete'); });
        return;
      }
      if (a === 'edit') { startEdit(v); return; }
      if (a === 'edit-cancel') { cancelEdit(); return; }
      if (a === 'edit-save') { void saveEdit(v); return; }
      if (a === 'due') { openDue(); return; }
      if (a === 'reject') { void write([{ op: 'decide', thread: active, comment: v, state: 'rejected' }], 'Reject'); return; }
      if (a === 'accept' && t) { void accept(t, v); return; }
      if (a === 'link') { void copy(threadLink(active), 'Link to this thread copied', act); return; }
      if (a === 'brief' && t) { void copy(agentBrief(o.path, o.href, [t]), 'Thread copied as a brief for an agent', act); return; }
      if (a === 'spot' && t) { stepSpot(t, Number(v)); return; }
      if (a === 'spot-keep' && t) { const p = placeOf(t); void putOn(t.id, { start: p.offset!, end: p.offset! + p.length, block: false }); return; }
    }
    if (el.closest('a, textarea, input, .fe-cm-tools, .fe-cm-ac, .fe-cm-new, button')) return;
    const th = el.closest<HTMLElement>('.fe-cm-th[data-id]');
    if (th && th.dataset.id !== active) focusThread(th.dataset.id!);
  });

  // The thread under the pointer: commented words darken a little on hover.
  const threadAt = (x: number, y: number) => {
    const pos = (document as unknown as { caretRangeFromPoint?: (x: number, y: number) => Range | null }).caretRangeFromPoint?.(x, y);
    if (!pos) return '';
    // Where an open thread and a done one share words, the open one answers.
    for (const [id, r] of [...ranges].sort(([a], [b]) => Number(isDone(a)) - Number(isDone(b)))) {
      try { if (r.isPointInRange(pos.startContainer, pos.startOffset)) return id; } catch { /* other document part */ }
    }
    return '';
  };
  const isDone = (id: string) => threads.find(t => t.id === id)?.status === 'done';
  // Resting on commented words for a few seconds shows the comment above them;
  // a click on it opens the thread, as a click on the words does.
  const PEEK_MS = 3000;
  const peekEl = document.createElement('div');
  peekEl.className = 'fe-cm-peek';
  peekEl.setAttribute('role', 'tooltip');
  peekEl.hidden = true;
  (o.page.closest('#fe') ?? document.body).appendChild(peekEl);
  let peekTimer = 0, peekGrace = 0;
  const hidePeek = () => { clearTimeout(peekTimer); clearTimeout(peekGrace); peekTimer = 0; peekEl.hidden = true; delete peekEl.dataset.id; };
  const showPeek = (id: string) => {
    const t = threads.find(x => x.id === id), r = ranges.get(id);
    if (!t || !r || id === active) return;
    const first = t.comments.find(c => !c.deleted);
    if (!first) return;
    const more = t.comments.filter(c => !c.deleted).length - 1;
    peekEl.innerHTML = `<div class="fe-cm-who"><b class="${first.author.kind}">${first.author.kind === 'agent' ? UI_ICON.ai : ''}${esc(who(first.author))}</b><time>${esc(ago(first.created))}</time></div>`
      + `<div class="fe-cm-peek-tx">${esc((first.text || '').slice(0, 220))}${(first.text || '').length > 220 ? '…' : ''}</div>`
      + (more > 0 ? `<div class="fe-cm-peek-more">${more} more repl${more === 1 ? 'y' : 'ies'}</div>` : '');
    peekEl.dataset.id = id;
    peekEl.hidden = false;
    const at = r.getClientRects()[0] ?? r.getBoundingClientRect();
    const w = peekEl.offsetWidth, hgt = peekEl.offsetHeight;
    const left = Math.min(Math.max(8, at.left), innerWidth - w - 8);
    const top = at.top - hgt - 8 >= 8 ? at.top - hgt - 8 : at.bottom + 8;
    peekEl.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
  };
  // The pointer may cross plain text on its way up to the preview; it stays while the pointer is on it.
  const leaveSoon = () => { clearTimeout(peekGrace); peekGrace = window.setTimeout(() => { if (!peekEl.matches(':hover')) hidePeek(); }, 250); };
  peekEl.addEventListener('click', () => { const id = peekEl.dataset.id; hidePeek(); if (id) { o.reveal(); focusThread(id, false); o.changed(); } });
  peekEl.addEventListener('mouseenter', () => clearTimeout(peekGrace));
  peekEl.addEventListener('mouseleave', leaveSoon);
  o.page.addEventListener('scroll', hidePeek, { passive: true, signal });

  let hovered = '', hoverFrame = 0;
  // Where the pointer last was over the page; a repaint can forget what was
  // hovered, so the preview asks again when its time comes.
  let pt: { x: number; y: number } | null = null;
  o.page.addEventListener('mousemove', e => {
    pt = { x: e.clientX, y: e.clientY };
    if (hoverFrame || !ranges.size) return;
    hoverFrame = requestAnimationFrame(() => {
      hoverFrame = 0;
      const id = threadAt(e.clientX, e.clientY);
      if (id === hovered || !reg || !H) return;
      hovered = id;
      const r = id && id !== active ? ranges.get(id) : undefined;
      if (r) reg.set('bfb-cm-hover', new H(r));
      o.page.classList.toggle('fe-cm-pointing', !!r);
      clearTimeout(peekTimer);
      if (r) { clearTimeout(peekGrace); if (peekEl.dataset.id !== id) { peekEl.hidden = true; peekTimer = window.setTimeout(() => { if (pt && threadAt(pt.x, pt.y) === id) showPeek(id); }, PEEK_MS); } }
      else if (!peekEl.hidden) leaveSoon();
    });
  }, { signal });
  o.page.addEventListener('mouseleave', () => {
    hovered = ''; pt = null; o.page.classList.remove('fe-cm-pointing'); clearTimeout(peekTimer);
    if (!peekEl.hidden) leaveSoon();
  }, { signal });

  // A click on highlighted words, or on a block's count, opens that thread.
  o.page.addEventListener('click', e => {
    const me = e as MouseEvent;
    const block = (me.target as Element).closest<HTMLElement>('[data-cm]');
    // In Raw the count is the line's number, at the row's left.
    if (block && (me.clientX > block.getBoundingClientRect().right - 4 || (me.target as Element).closest('.fe-cl-n'))) {
      const id = [...ranges].find(([k, r]) => !isDone(k) && block.contains(r.startContainer))?.[0];
      if (id) { o.reveal(); focusThread(id, false); o.changed(); return; }
    }
    if (picking || window.getSelection()?.toString()) return;
    const id = threadAt(me.clientX, me.clientY);
    if (id) { o.reveal(); focusThread(id, false); o.changed(); return; }
    // A click away lets go of the lit words, as it does for a selection. Words being written keep them.
    if ((!active && !draft) || (me.target as Element).closest('a, button, summary, input')) return;
    if ([...o.box.querySelectorAll<HTMLTextAreaElement>('textarea[data-for]')].some(ta => ta.value.trim())) return;
    if (draft) cancelDraft();
    active = ''; paint(); redraw();
  }, { signal });

  // Watch the companion by its file URL (no host process) and ask the host
  // to re-anchor only when it or the document changed; runs while editing too.
  const unwatch = watch(async live => {
    if (link && o.reread) { link.keepPlace(); await o.reread(); }
    const comp = await readCompanion();
    if (!live() || comp === lastCompanion && o.text() === lastText) return;
    await load();
  }, { pause: () => !o.root() || lastCompanion === null || busy });

  // Open threads with a place, in document order (the host sorts them so).
  const placed = () => threads.filter(t => t.status !== 'done' && (t.place.offset !== null || t.place.state === 'page'));
  const step = (dir: 1 | -1) => {
    const list = placed();
    if (!list.length) return;
    const i = list.findIndex(t => t.id === active);
    const next = list[i === -1 ? (dir === 1 ? 0 : list.length - 1) : (i + dir + list.length) % list.length];
    o.reveal();
    focusThread(next.id);
    o.box.querySelector<HTMLElement>(`.fe-cm-th[data-id="${CSS.escape(next.id)}"]`)?.focus({ preventScroll: true });
  };

  // With no words selected, a comment goes on the paragraph being read: the
  // one holding focus, else the first one showing at the top of the page.
  const readingBlock = (): HTMLElement | null => {
    const at = document.activeElement?.closest<HTMLElement>(blockSel());
    if (at && o.page.contains(at)) return at;
    const top = o.page.getBoundingClientRect().top + 8;
    return [...o.page.querySelectorAll<HTMLElement>(blockSel())]
      .find(b => !b.querySelector(blockSel()) && b.getBoundingClientRect().bottom > top && b.textContent!.trim()) ?? null;
  };
  const act = (a: CommentAction): boolean => {
    if (a === 'panel') { o.toggle(); return true; }
    if (a === 'clear') {
      if (picking) { stopPick(); paint(); return true; }
      if (!active && !draft) return false;
      if (draft) cancelDraft(true);
      active = ''; paint(); redraw();
      return true;
    }
    if (a === 'next' || a === 'prev') { step(a === 'next' ? 1 : -1); return placed().length > 0; }
    // The open thread's own actions; with none open they say how to get one.
    const open = threads.find(x => x.id === active);
    if (a === 'attach' && draft) { changeWords(); return true; }
    if (a === 'send' || a === 'due' || a === 'attach') {
      if (!open) { o.status('Open a comment first'); return true; }
      o.reveal();
      if (a === 'send') { const b = o.box.querySelector<HTMLElement>('.fe-cm-th.on [data-a="send-agent"]'); if (b) void openSendMenu(b, open); }
      else if (a === 'due') openDue();
      else changeWords();
      return true;
    }
    if (a === 'brief' && open) {
      void copy(agentBrief(o.path, o.href, [open]), 'Thread copied as a brief for an agent', o.box.querySelector<HTMLElement>('.fe-cm-th.on [data-a="brief"]'));
      return true;
    }
    if (a === 'brief') {
      if (!visible().length) return false;
      void copyBrief(o.box.querySelector<HTMLElement>('[data-a="brief-all"]'));
      return true;
    }
    if (a === 'link') {
      if (!active) { o.status('Open a comment first, then copy its link'); return true; }
      void copy(threadLink(active), 'Link to this thread copied', o.box.querySelector<HTMLElement>(`[data-a="link"]`));
      return true;
    }
    if (a === 'comment' && link) { link.take(); return true; }
    if (a === 'comment') {
      if (selected()) { useSelection(); return true; }
      const block = readingBlock();
      if (!block) return false;
      const r = document.createRange();
      r.selectNodeContents(block);
      const span = o.raw?.() ? rawSpan(o.page, o.text(), r) : sourceSpan(o.page, o.text(), r);
      if (!span) { o.status('This part of the page cannot take a comment'); return true; }
      void startDraft(span);
      return true;
    }
    // Reply: the open thread's box, else the first thread from here on.
    if (!active || !threads.some(t => t.id === active && t.status !== 'done')) {
      if (!placed().length) { o.status('No open comments to reply to'); return true; }
      step(1);
    }
    o.reveal();
    const ta = o.box.querySelector<HTMLTextAreaElement>(`textarea[data-for="${CSS.escape(active)}"]`);
    ta?.focus();
    ta?.scrollIntoView({ block: 'nearest' });
    return true;
  };

  if (o.remote || o.local) {
    const onPlace = (p: PagePlace) => {
      const place: Place = { start: p.span?.start ?? -1, end: p.span?.end ?? -1, block: false, spot: p.spot };
      if (picking) void putOn(picking, place); else void startDraft(place);
    };
    const hands: LinkHands = {
      comment: onPlace,
      open: id => { o.reveal(); focusThread(id, false); o.changed(); },
      // The page says it stopped just before it says where; only a stop with nothing after it is a change of mind.
      picking: on => { if (!on && picking) { const was = picking; setTimeout(() => { if (picking === was) { picking = ''; paint(); } }, 80); } },
    };
    link = o.remote ? linkPage({ target: o.remote, text: o.text, seen: () => paint(), ...hands }) : o.local!(hands);
  }
  signal?.addEventListener('abort', () => { stow(); unwatch(); link?.close(); [pickBar, addBtn, peekEl].forEach(e => e.remove()); }, { once: true });
  paint();
  void load();
  return {
    act,
    redraw,
    open: () => threads.filter(t => t.status !== 'done').length,
    fromSelection: () => { if (link) { link.take(); return true; } const s = selected(); if (s) void startDraft(s.span); return !!s; },
    show: (id?: string) => { if (id) focusThread(id); else paint(); },
    marks: () => placed().filter(t => t.place.offset !== null).map(t => ({ id: t.id, offset: t.place.offset!, length: t.place.length })),
    held: () => !!active || !!draft || !!picking,
  };
}
