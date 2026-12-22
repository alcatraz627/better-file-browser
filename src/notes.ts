// Client for the notes native host: one request, one reply, through the
// background worker's one-shot relay (content scripts cannot connectNative).
// Every call names the notes root the owner picked in Settings.

import type { NetDisk } from './network-disks';
import PROTOCOL from '../native/protocol.json';
import type { SayField, SayFills } from './ears';
import type { CaptureList } from './dp-capture-cards';
import { crc32 } from './crc32';
import { parseNote, parseTagList, hasClash, settle, validId, newId, deriveTitle, KNOWN_KEYS, type Keep as FmtKeep } from './notefmt';

export interface NoteMeta { rel: string; size: number; mtime: number; title?: string; color?: string; pinned?: boolean; tags?: string[]; pos?: string; created?: number; conflicted?: boolean;
  /** The header fields bfb shows beyond title, colour, pin and tags (spec: agent, url, device, expires, reminders). */
  agent?: string; source?: string; url?: string; device?: string; expires?: string; remindAt?: string; remindRepeat?: string; remindOn?: string; remindPersist?: boolean }
/// A deleted note as .trash holds it: `trashed` is its path under the notes folder, `name` the file name it had, `deleted` epoch ms.
/// `history` marks a note found in the folder's git history (deleted on another device), not in .trash.
export interface TrashedNote { trashed: string; name: string; title: string; size: number; mtime: number; deleted: number; history?: boolean }
export interface NoteDoc  { rel: string; text: string; mtime: number }

export class NotesError extends Error {
  constructor(public code: string, message: string) { super(message); this.name = 'NotesError'; }
}

/// Who wrote a comment: the owner, or an agent by its claude-ipc alias.
export interface CommentAuthor { kind: 'human' | 'agent'; name?: string; ipc?: string; alias?: string; session?: string; role?: string }
export interface DocComment { id: string; author: CommentAuthor; created: string; updated?: string; text: string; edited?: string; deleted?: boolean; suggestion?: { replace: string; state: string; decidedAt?: string; was?: string } }
/// Where a thread sits now: anchored where it was, moved (its words were edited), ambiguous (its words
/// stand in several `places`), or detached (gone; `near` is where they used to be).
export interface ThreadPlace { state: 'anchored' | 'moved' | 'ambiguous' | 'detached' | 'page' | 'doc'; offset: number | null; length: number; line: number | null; places?: number[]; near?: number; nearLine?: number }
export interface DocThread {
  id: string; status: 'open' | 'done'; tags?: string[]; mentions?: string[]; due?: string; created: string; updated?: string;
  anchor: { exact: string; line: number; offset: number; headings?: string[]; spot?: import('./page-anchor').PageSpot; whole?: boolean };
  comments: DocComment[]; place: ThreadPlace; doneBy?: CommentAuthor; doneAt?: string;
  /// The agent it was last handed to, and when.
  sent?: { to: string; at: string };
}
export interface CommentsReply { rel: string; threads: DocThread[]; where: string; companion: string; notes: string[]; doc: { id: string } | null; results?: { thread?: string; comment?: string }[];
  /// Which version of the companion this came from, as companionStamp names it; '' when there is none yet.
  stamp?: string }
export type CommentOp = { op: string; thread?: string; comment?: string; text?: string; start?: number; end?: number; tags?: string[]; replace?: string; due?: string; state?: 'accepted' | 'rejected'; was?: string; spot?: import('./page-anchor').PageSpot; to?: string;
  /// The id a new comment will have, chosen here, so sending it twice leaves one.
  cid?: string };

/// The short name of one version of a companion file, the same one docs_store.stamp gives it.
export function companionStamp(text: string): string {
  if (!text) return '';
  const raw = new TextEncoder().encode(text);
  return `${raw.length}:${crc32(raw)}`;
}

/** A decision page in gcc's registry. */
export interface DpRow {
  slug: string; path: string; title?: string; items?: number; mtime: number; answered?: number | null;
  state: 'waiting' | 'answered' | 'cleared' | 'never' | 'broken'; seen?: boolean; broken?: boolean;
  origin?: { project?: string; topic?: string; session?: string; goal?: string; milestone?: string; card?: string; board?: string };
  /** For a waiting page gcc lists as pending: whether the agent that asked can be woken. */
  reach?: 'hot' | 'cold' | 'absent' | 'unknown';
  /** For an answered page: whether the agent that asked was told. */
  told?: 'requested' | 'queued' | 'undelivered' | 'no-origin' | null;
}
/** Something an agent left for the owner to do on a live goal. */
export interface GoalAsk { goal: string; project?: string; outcome: string; row: string; ask: string; do?: string | null; about?: string | null; at: string }
/** A document with comments, from the bfb-docs index. */
export interface DocRow { doc: string; name: string; open: number; done: number; due?: string[]; mentions?: string[]; tags?: string[]; exists?: boolean; updated?: string }
/** What a search finds: matching lines in a file, a matching name, and how it ended. */
export interface FoundLine { n: number; text: string; at: [number, number][]; best?: boolean }
export interface FoundFile { path: string; mtime: number; size: number; count: number; lines: FoundLine[] }
export interface FoundName { path: string; mtime: number; size: number; at: [number, number][] }
export interface SearchEnd { ms: number; capped: boolean; copies: number }

/// Whether bfb is reachable from the phone: the server running, the tailnet route in place, and its address.
export interface PhoneState { on: boolean; server: boolean; served: boolean; url: string; why: string }
export interface ServiceState { name: string; label: string; about: string; up: boolean; url: string }

/// One saved version of a note, from the folder's git log: short hash, epoch ms, the commit's reason.
export interface NoteVersion { sha: string; when: number; reason: string }

/** One thing inside an archive: its path there, its size, its size while packed, and when it was changed (seconds). */
export interface ArchiveEntry { name: string; size: number; packed: number | null; when: number; dir: boolean }

/** An Office file to read: one sheet's rows with the names of all of them, or a whole document as a page. `total` is what the sheet says it holds. */
export interface OfficeFile { kind: 'table' | 'page'; names: string[]; at: number; rows?: string[][]; total?: number | null; cut?: boolean; html?: string }

/// A document written lately, the project it is in, and when (seconds).
export interface LateFile { path: string; mtime: number; project: string }

const HOST = 'com.better_file_browser.notes';

type Spec = { reply: string; fields: Record<string, string> };
const kindOf = (v: unknown): string => Array.isArray(v) ? 'array' : typeof v;

/// What is wrong with a reply, as the field at fault, or '' when it is the one this request should get.
/// Both sides read native/protocol.json; the host checks requests against it.
export function replyFault(op: string, reply: unknown): string {
  const spec = (PROTOCOL as Record<string, Spec | undefined>)[op], f = reply as Record<string, unknown> | null | undefined;
  if (!spec || !f || typeof f !== 'object' || f.t !== spec.reply) return 'kind';
  return Object.entries(spec.fields).find(([name, kind]) => {
    const v = f[name];
    if (v === null || v === undefined) return !kind.endsWith('?') && (kind !== 'any' || v === undefined);
    const want = kind.replace('?', '');
    return want !== 'any' && kindOf(v) !== want;
  })?.[0] ?? '';
}

function call<T = unknown>(payload: { op: string } & Record<string, unknown>): Promise<T> {
  return new Promise((resolve, reject) => {
    try {
      chrome.runtime.sendMessage({ type: 'bfb-native-oneshot', host: HOST, payload }, (res?: { ok: boolean; response?: unknown; error?: string }) => {
        const err = chrome.runtime.lastError;
        if (err || !res) return reject(new NotesError('unavailable', err?.message || 'no answer from the extension worker'));
        if (!res.ok) return reject(new NotesError('unavailable', res.error || 'notes host not installed'));
        const f = res.response as { t?: string; code?: string; message?: string } | null | undefined;
        if (f?.t === 'error') return reject(new NotesError(String(f.code), String(f.message)));
        const fault = replyFault(payload.op, f);
        if (fault) return reject(new NotesError('notes_bad_reply', `the answer to ${payload.op} came without its ${fault}`));
        resolve(f as T);
      });
    } catch (e) { reject(new NotesError('unavailable', String(e))); }
  });
}

const fileRead = (root: string, rel: string) => call<{ text: string; mtime: number }>({ op: 'fileRead', root, rel });

/** One thing in the Trash: where it was and where it is. */
export interface Trashed { from: string; to: string }

export const notes = {
  stat:   (root: string) => call<{ t: 'stat'; root: string; count: number }>({ op: 'stat', root }),
  list:   (root: string) => call<{ notes: NoteMeta[] }>({ op: 'list', root }).then(f => f.notes),
  read:   (root: string, rel: string) => call<NoteDoc>({ op: 'read', root, rel }),
  write:  (root: string, rel: string, text: string, expectMtime?: number) =>
            call<{ rel: string; mtime: number }>({ op: 'write', root, rel, text, expectMtime }),
  create: (root: string, rel: string, text = '') => call<{ rel: string; mtime: number }>({ op: 'create', root, rel, text }),
  rename: (root: string, rel: string, to: string) => call({ op: 'rename', root, rel, to }),
  writeBinary: (root: string, rel: string, base64: string) =>
            call<{ rel: string; mtime: number }>({ op: 'writeBinary', root, rel, base64 }),
  /// Move a note to .trash, with its comments and the pictures only it uses.
  delete: (root: string, rel: string) => call<{ rel: string; trashed: string }>({ op: 'delete', root, rel, notes: true }),
  /// The same for any other file, which owns nothing but itself and its comments.
  deleteFile: (root: string, rel: string) => call<{ rel: string; trashed: string }>({ op: 'delete', root, rel }),
  /// What .trash holds, newest first.
  trashList: (root: string) => call<{ notes: TrashedNote[] }>({ op: 'trashList', root }).then(f => f.notes),
  /// Put a deleted note back, at `to` when that name is free (otherwise a numbered name beside it).
  restore: (root: string, trashed: string, to?: string) => call<{ rel: string; trashed: string }>({ op: 'restore', root, trashed, to, notes: true }),
  restoreFile: (root: string, trashed: string, to?: string) => call<{ rel: string; trashed: string }>({ op: 'restore', root, trashed, to }),
  /// Remove a deleted note for good: it leaves .trash for the macOS Trash, so even that can be undone.
  purge: (root: string, trashed: string) => call({ op: 'purge', root, trashed }),
  /// A note's words on the Pi screen. The Pi being off is `ok: false` with a sentence to show, never an error.
  piShow: (root: string, rel: string) => call<{ ok: boolean; message: string }>({ op: 'piShow', root, rel }),
  /// The system chooser: a folder, or with kind 'any' a file or a folder (a folder ends in /). Empty when cancelled.
  pick: (start?: string, kind?: 'any') => call<{ root: string }>({ op: 'pick', start, kind }).then(f => f.root),
  /// The account's home folder, so Places can offer Home before any visit under it.
  home: () => call<{ home: string }>({ op: 'home' }).then(f => f.home),
  history: (root: string, rel: string) => call<{ versions: NoteVersion[]; repo?: boolean }>({ op: 'history', root, rel }),
  version: (root: string, rel: string, sha: string) => call<{ rel: string; sha: string; text: string }>({ op: 'version', root, rel, sha }),
  /// Notes whose text holds every word of the query, each with its first matching line.
  search: (root: string, query: string) => call<{ hits: { rel: string; line: string }[] }>({ op: 'search', root, query }).then(f => f.hits),
  /// Any text file inside a folder allowed for editing; root is that folder.
  fileRead,
  /// A file's modified time and size, without reading it.
  fileStat: (root: string, rel: string) => call<{ mtime: number; size: number }>({ op: 'fileStat', root, rel }),
  /** Files and folders into the macOS Trash, by their paths under `root`; the reply is what `fileUntrash` takes. */
  fileTrash: (root: string, rels: string[]) => call<{ moved: Trashed[]; left: number }>({ op: 'fileTrash', root, rels }),
  fileUntrash: (moved: Trashed[]) => call<{ paths: string[]; left: number }>({ op: 'fileUntrash', moved }),
  /// Every comment thread on a document, each with where it sits in the text now (bfb-docs).
  commentsRead: (root: string, rel: string) => call<CommentsReply>({ op: 'commentsRead', root, rel }),
  /// Apply comment operations as the owner; the document itself is never written.
  commentsWrite: (root: string, rel: string, ops: CommentOp[]) => call<CommentsReply>({ op: 'commentsWrite', root, rel, ops }),
  /// Put a suggested edit into the document and mark it accepted, both or neither; the spans are in the text as of `expectMtime`.
  suggestAccept: (root: string, rel: string, at: { thread: string; comment: string; start: number; end: number; expectMtime: number }) =>
            call<CommentsReply & { text: string; mtime: number }>({ op: 'suggestAccept', root, rel, ...at }),
  /// Finder's sidebar as it is now: favourites in their order, then mounted disks.
  finderPlaces: () => call<{ favourites: { path: string; label: string }[]; disks: { path: string; label: string }[]; network?: NetDisk[] }>({ op: 'finderPlaces' }).then(({ favourites, disks, network = [] }) => ({ favourites, disks, network })),
  /** Add, remove, find or join a network disk. Joining may open macOS's own sign-in window. */
  netDisk: (ask: { action: string; device?: string; address?: string; share?: string; shares?: string[] }) =>
    call<{ disks: NetDisk[]; devices?: { device: string; address: string }[]; shares?: { share: string; about: string }[]; path?: string }>({ op: 'netDisk', ...ask }),
  /// Every document with comments, from the bfb-docs index.
  /// Every page in gcc's decision-page registry with whether it waits on the owner (read only).
  /** Where pull requests stand, by their address; `waits` is open, ready, and either asking the owner's review or raised under their account. */
  prStates: (urls: string[]) => call<{ prs: Record<string, { state: string; waits: boolean; title: string }> }>({ op: 'prStates', urls }).then(f => f.prs ?? {}),
  dpPages: () => call<{ pages: DpRow[] }>({ op: 'dpPages' }).then(f => f.pages ?? []),
  /** The same read with the goal asks beside the pages. A helper from before they existed sends none. */
  dpWaiting: () => call<{ pages: DpRow[]; goals?: GoalAsk[] }>({ op: 'dpPages' }).then(f => ({ pages: f.pages ?? [], goals: f.goals ?? [] })),
  /** Each repo's directions doc with its text, newest first. */
  directionsDocs: () => call<{ docs: { path: string; repo: string; mtime: number; text: string }[] }>({ op: 'directionsDocs' }).then(f => f.docs ?? []),
  /// Hand a decision page's answer work (compose, submit, seen, parse) to gcc's own command.
  dp: (verb: 'compose' | 'submit' | 'seen' | 'parse', slug: string, payload?: unknown) =>
            call<{ result: unknown }>({ op: 'dp', verb, slug, payload }).then(f => f.result),
  /// What a decision page's boxes hold, and changes to it (native/dp_captures.py). root is the page's folder.
  captures: (root: string) => call<CaptureList>({ op: 'captures', root }),
  captureSave: (root: string, ask: { do: 'add' | 'drop' | 'text'; id: string } & Record<string, unknown>) => call<CaptureList>({ op: 'captureSave', root, ...ask }),
  /** Read what was said in one take; the words come back in the list, kept beside the take. */
  captureWords: (root: string, id: string, n: number) => call<CaptureList>({ op: 'captureWords', root, id, n }),
  /** What was said, as words, by the speech model on this Mac. Empty when nobody spoke. */
  hear: (base64: string, mime: string) => call<{ text: string }>({ op: 'hear', base64, mime }).then(f => f.text),
  /** Load the speech model, and for a form the one that reads the words, so both are quick once the person stops. */
  hearWarm: (form = false) => call<{ ok: boolean }>({ op: 'hearWarm', form }).then(f => f.ok),
  /** What a spoken line asks for, by the local model: where it goes ('' when it cannot tell), its words, and a time said. */
  hearMeant: (text: string) => call<{ to: string; text: string; when: string }>({ op: 'hearMeant', text }),
  /** Which of a form's fields each part of a spoken line fills, by the local model, and the words that fit none. */
  hearForm: (fields: SayField[], text: string) => call<SayFills>({ op: 'hearForm', fields, text }),
  /// A whole search in one reply, for the phone; the extension streams instead (search-client.ts).
  find: (q: unknown) => call<{ files: FoundFile[]; names: FoundName[]; end: SearchEnd }>({ op: 'find', q }),
  /// The text about one line of a file, for the preview beside search results.
  around: (path: string, line: number) => call<{ from: number; total: number; lines: string[] }>({ op: 'around', path, line }),
  /// The repo a folder is in, or null.
  /** What an archive holds; a long list comes in parts. */
  archive: (path: string) => call<{ kind: string; bytes: number; capped: boolean; entries: ArchiveEntry[] }>({ op: 'archive', path, parts: true }),
  /** An Office file to read; `sheet` picks one of a workbook's by its place. */
  office: (path: string, sheet = 0) => call<OfficeFile>({ op: 'office', path, sheet, parts: true }),
  /** Keep a copy of a file pasted or dropped into the chat, whose own place a browser never tells. */
  keepFile: (name: string, base64: string) => call<{ path: string }>({ op: 'keepFile', name, base64 }).then(r => r.path),
  /** One file from inside an archive, or its first part. */
  archiveFile: (path: string, name: string) => call<{ size: number; cut: boolean; base64: string }>({ op: 'archiveFile', path, name, parts: true }),
  /** The first 64 KB of any file. */
  fileHead: (path: string) => call<{ size: number; base64: string }>({ op: 'fileHead', path }),
  /** Remember that a file of a type bfb has no reader for was opened, for the next feedback round. */
  unmapped: (path: string) => call({ op: 'unmapped', path }).then(() => {}, () => { /* nothing is lost without it */ }),
  projectOf: (path: string) => call<{ project: string | null }>({ op: 'projectOf', path }).then(f => f.project),
  /// The project the folder on screen is in, and the documents written there lately (or in the projects opened last, outside one).
  lately: (path: string, recent: string[]) => call<{ project: string | null; files: LateFile[] }>({ op: 'lately', path, recent }),
  /// Every document with comments, for the Docs lens.
  /// A whole web page printed to a PDF on this Mac, as base64.
  pdf: (html: string) => call<{ base64: string }>({ op: 'pdf', html, parts: true }).then(f => f.base64),
  /// Answers asked for with `zbfb ask` that no page has kept yet. `filed` names those now kept, and `localOnly` passes
  /// on the Only on this Mac switch, which the terminal honours too.
  terminalAsks: (o: { filed?: string[]; localOnly?: boolean }) => call<{ list: import('./llm').FinishedAnswer[] }>({ op: 'terminalAsks', ...o }).then(f => f.list ?? []),
  /// The same page as one tall PNG, as base64.
  picture: (html: string) => call<{ base64: string }>({ op: 'picture', html, parts: true }).then(f => f.base64),
  /// The front matter lines that pick an icon, for each Markdown file in a folder that has one.
  docIcons: (path: string) => call<{ icons: Record<string, string> }>({ op: 'docIcons', path }).then(f => f.icons ?? {}),
  docsIndex: () => call<{ docs: DocRow[] }>({ op: 'docsIndex' }).then(f => f.docs ?? []),
  /// Agent sessions claude-ipc sees as live or idle, for offering @claude:<alias>.
  people: () => call<{ peers: { alias: string; cwd: string; status: string; seen?: number }[] }>({ op: 'people' }).then(f => f.peers ?? []),
  /// Hand one comment thread to an agent through claude-ipc.
  sendThread: (root: string, rel: string, thread: string, to: string) => call({ op: 'sendThread', root, rel, thread, to }),
  /// Phone access: whether bfb is on the tailnet and where, or turn it on or off.
  phone: (action: 'status' | 'on' | 'off' = 'status') => call<PhoneState>({ op: 'phone', action }),
  /// Comment threads, across every document in the comment index, whose text holds every word typed.
  commentsSearch: (query: string) => call<{ hits: { doc: string; thread: string; anchor: string; line: string; status: string }[] }>({ op: 'commentsSearch', query }).then(f => f.hits ?? []),
  /// What Switchboard last reported about syncing this folder (read from the repo's state file); see sync-state.ts.
  syncState: (root: string) => call<import('./sync-state').SyncReply>({ op: 'syncState', root }),
  /// Every save in .saved of the notes folder, with its tag colours; `exists` is false before the folder is first made.
  savedList: (root: string) => call<{ exists: boolean; items: { key: string; text: string; mtime: number; stamp?: string }[]; tags: Record<string, string> | null }>({ op: 'savedList', root }),
  /// Write and remove save files and merge tag colours in one locked batch; createOnly leaves existing files alone.
  /// `expect` names the version (stamp) each file must still be, '' for not there; those that are not come back in `changed`, untouched.
  savedSync: (root: string, batch: { writes?: { key: string; text: string }[]; removes?: string[]; tags?: Record<string, string | null>; createOnly?: boolean; expect?: Record<string, string> }) =>
            call<{ written: string[]; skipped: string[]; removed: string[]; changed?: string[]; stamps?: Record<string, string> }>({ op: 'savedSync', root, ...batch }),
  /// Local tools (small local web apps that stop when idle): each one and whether it is up.
  services: () => call<{ services: ServiceState[] }>({ op: 'services' }).then(f => f.services ?? []),
  /// Start or stop one local tool; answers once its port is up or gone.
  service: (name: string, action: 'start' | 'stop') => call<ServiceState>({ op: 'service', name, action }),
  /// The Mac's settings, for the phone to start from.
  phoneSeed: (kv: Record<string, unknown>) => call({ op: 'phoneSeed', kv }),
  /// Put back a file that went missing while it was edited; refused (notes_exists) when there is one there again.
  fileCreate: (root: string, rel: string, text: string) => call<{ mtime: number }>({ op: 'fileCreate', root, rel, text }),
  fileWrite: (root: string, rel: string, text: string, expectMtime: number) =>
            call<{ mtime: number; backup?: string }>({ op: 'fileWrite', root, rel, text, expectMtime }),
};

/** Make a note named `base`, or `base-2`, `base-3` and on when the name is taken; resolves to the name it got. */
export async function createFree(root: string, base: string, text: string): Promise<string> {
  for (let n = 1; n < 100; n++) {
    const rel = `${base}${n > 1 ? `-${n}` : ''}.md`;
    try { await notes.create(root, rel, text); return rel; }
    catch (err) { if ((err as NotesError).code !== 'notes_exists') throw err; }
  }
  throw new NotesError('notes_exists', `too many notes named ${base}`);
}

// A note's file name from its first heading or first line, as the spec's id pattern allows
// ([A-Za-z0-9][A-Za-z0-9_-]{0,63}): ASCII letters and digits joined by hyphens. A title with none
// (all Japanese, say) gets a stamp id, `YYYYMMDD-HHMMSS-xxxx`; an empty title stays "untitled".
export function slugForTitle(title: string, now = new Date()): string {
  const bare = title.replace(/^#+\s*/, '').trim();
  const s = bare.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
  return (s || (bare ? newId(now) : 'untitled')) + '.md';
}

// The title a note shows, by the one spec rule (notefmt.parseNote): the `title` key, else the
// first non-empty body line with leading #, > and spaces removed, else the file name.
// A file holding a clash is not parsed for a header, so its title is its file name.
export function noteTitle(rel: string, text?: string): string {
  const name = rel.split('/').pop()!.replace(/\.md$/i, '');
  if (!text) return name;
  const p = parseNote(text, name);
  // The spec keeps an empty `title:` as empty; the list still shows the note's first line rather than a stamp.
  return p.title || (p.conflicted ? name : deriveTitle(p.body, name));
}

// Set the title field inside existing front matter, JSON-quoted as Switchboard
// writes it. Returns null for a note without front matter: the contract never
// adds front matter, so such a note is renamed by its file name instead.
export function setTitle(text: string, title: string): string | null {
  return splitNote(text).head ? setField(text, 'title', JSON.stringify(title)) : null;
}

// For a note without front matter the title is its first line. A rename
// rewrites that line only when it is a heading; otherwise the first line is
// the person's own writing, so a new heading goes above it instead. Returns
// null when the note is empty and only its file name can carry the title.
export function setFirstLine(text: string, title: string): string | null {
  const m = text.match(/^(\s*)([^\n]*)/);
  if (!m || !m[2].trim()) return null;
  // Only a real markdown heading (#, then a space) is a title line; "#work" is a tag.
  const marks = m[2].match(/^#{1,6}[ \t]+/)?.[0];
  if (marks) return m[1] + marks + title + text.slice(m[0].length);
  return `# ${title}\n\n` + text;
}

/** Whether a note's file name is its id: Switchboard and the phone name a
 *  note by the moment it was made (20261009-203134.md, with an optional
 *  -a1b2), and its place in their order and its git history hang on that
 *  name, so a rename changes only its title. */
export function nameIsId(rel: string): boolean {
  return /^\d{8}-\d{6}(-[0-9a-f]{4})?\.md$/i.test(rel.split('/').pop() ?? '');
}

// Give a note a new title wherever it keeps one now: the properties block
// when that names a title, otherwise the first line of the writing. Pinning or
// colouring adds a properties block without a title, and the title then still
// lives in the first line, so that is the line a rename changes.
export function retitle(text: string, title: string): string | null {
  const { head, body } = splitNote(text);
  if (head && /^title:/m.test(head)) return setTitle(text, title);
  const lined = setFirstLine(body, title);
  if (lined !== null) return head + lined;
  return head ? setTitle(text, title) : null;
}

// A note edited in two places holds both sides between git-style markers. settleClash keeps
// the first side, the second, or both (first then second); same rules as Switchboard and the Pi.
export type Keep = FmtKeep;
export const settleClash = (text: string, keep: Keep): string => settle(text, keep);

/// The two sides of a note's first clash, named as a person says them; null when there is none.
export function clashSides(text: string): [string, string] | null {
  if (!hasClash(text)) return null;
  // Markers with no label (a bare opener, or a block never closed) still get a bar, with plain names.
  const a = text.match(/^<<<<<<< (.+)$/m)?.[1] ?? 'the first version', b = text.match(/^>>>>>>> (.+)$/m)?.[1] ?? 'the second version';
  const name = (m: string) => m === 'the first version' || m === 'the second version' ? m : m === 'HEAD' ? "this Mac's" : m === 'origin/main' ? "the other device's" : m === 'github' ? "the saved version's"
    : /^pi\b|csync/.test(m) ? "the Pi's" : m === 'phone' ? "the phone's" : `${m}'s`;
  return [name(a.trim()), name(b.trim())];
}

// Refresh `updated` inside existing front matter; a note without front
// matter is left exactly as written (contract: never add front matter).
export function stampUpdated(text: string, now = new Date()): string {
  return splitNote(text).head ? setField(text, 'updated', now.toISOString()) : text;
}

/// Refresh `updated` only where the file already keeps a full time there, as notes do. A file that
/// keeps a plain date, or none, is the writer's own business.
export const stampIfKept = (text: string, now = new Date()): string =>
  /^updated: \d{4}-\d{2}-\d{2}T/m.test(splitNote(text).head) ? stampUpdated(text, now) : text;

// ── Properties: title, colour, pin and tags, read and written the way Switchboard does ──

/// The eight colours Switchboard and the phone offer, in their order.
export const NOTE_COLORS = ['red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink'] as const;
export type NoteColor = typeof NOTE_COLORS[number];
const LEGACY_COLORS: Record<string, NoteColor> = { indigo: 'purple', mint: 'green', brown: 'orange', gray: 'blue', cyan: 'teal' };

/// A saved colour name as one of the eight, or null when it is none of them.
export function colorName(v: string | undefined): NoteColor | null {
  if (!v) return null;
  const n = LEGACY_COLORS[v] ?? v;
  return (NOTE_COLORS as readonly string[]).includes(n) ? n as NoteColor : null;
}

/// `pos` is the shared order key, kept as the raw text on the line (`no`, `1e5` and `null` are all just strings).
export interface NoteProps {
  title: string; color: NoteColor | null; pinned: boolean; tags: string[]; pos?: string;
  agent?: string; url?: string; device?: string; expires?: string;
  remindAt?: string; remindRepeat?: 'daily' | 'weekly' | 'monthly'; remindOn?: 'mac' | 'phone'; remindPersist?: boolean;
}

/// Frontmatter keys in the order the spec writes them (notefmt.KNOWN_KEYS).
const KEY_ORDER: readonly string[] = KNOWN_KEYS;

/// Splits a note into its header block (exactly as written, closing fence and its newline included, or '')
/// and the body; head + body is always the original text. The fence is a line that is exactly `---`.
/// A file holding a clash is not parsed for a header: the whole file is its body.
export function splitNote(text: string): { head: string; body: string } {
  if (!text.startsWith('---\n') || hasClash(text)) return { head: '', body: text };
  let at = 4;
  for (;;) {
    const nl = text.indexOf('\n', at);
    const line = nl < 0 ? text.slice(at) : text.slice(at, nl);
    if (line === '---') { const end = nl < 0 ? text.length : nl + 1; return { head: text.slice(0, end), body: text.slice(end) }; }
    if (nl < 0) return { head: '', body: text };
    at = nl + 1;
  }
}

function fmLines(head: string): string[] {
  if (!head) return [];
  const lines = head.replace(/\n$/, '').split('\n');
  return lines.slice(1, -1);
}

/// The properties a note's header holds: title as noteTitle reads it, colour, pin, tags and place.
export function readProps(rel: string, text: string): NoteProps {
  const p = parseNote(text, rel.split('/').pop()!.replace(/\.md$/i, ''));
  return {
    title: p.title, color: colorName(p.color ?? undefined), pinned: p.pinned, tags: p.tags, ...(p.pos ? { pos: p.pos } : {}),
    ...(p.agent ? { agent: p.agent } : {}), ...(p.url ? { url: p.url } : {}), ...(p.device ? { device: p.device } : {}), ...(p.expires ? { expires: p.expires } : {}),
    ...(p.remindAt ? { remindAt: p.remindAt } : {}), ...(p.remindRepeat ? { remindRepeat: p.remindRepeat as NoteProps['remindRepeat'] } : {}),
    ...(p.remindOn ? { remindOn: p.remindOn as NoteProps['remindOn'] } : {}), ...(p.remindPersist ? { remindPersist: true } : {}),
  };
}

// `a, b` and the YAML flow list `[a, b]` read the same, as in notes_host.py.
export const parseTags = parseTagList;

/// Set (string) or remove (null) one frontmatter field, touching only that line.
/// A new line goes where Switchboard would put it; a note with no frontmatter gets
/// a block holding just that field, so every app still reads its title the same way.
export function setField(text: string, key: string, value: string | null): string {
  const line = value === null ? null : `${key}: ${value}`;
  const { head, body } = splitNote(text);
  if (!head) return line === null ? text : `---\n${line}\n---\n${text}`;
  const lines = fmLines(head);
  const at = lines.findIndex(l => l.slice(0, Math.max(l.indexOf(':'), 0)) === key);
  if (at >= 0) { if (line === null) lines.splice(at, 1); else lines[at] = line; }
  else if (line !== null) {
    const rank = KEY_ORDER.indexOf(key);
    let pos = lines.length;
    if (rank >= 0) {
      // Known keys come in KEY_ORDER, unknown ones (like `updated`) after them all.
      const later = lines.findIndex(l => { const r = KEY_ORDER.indexOf(l.slice(0, Math.max(l.indexOf(':'), 0))); return r < 0 || r > rank; });
      if (later >= 0) pos = later;
    }
    lines.splice(pos, 0, line);
  }
  if (!lines.length && at >= 0) return body;   // the last property went: drop the block with it
  return `---\n${lines.length ? lines.join('\n') + '\n' : ''}---\n${body}`;
}

export const setPinned = (text: string, on: boolean) => setField(text, 'pinned', on ? 'true' : null);
export const setPos    = (text: string, pos: string) => setField(text, 'pos', pos);
export const setColor  = (text: string, c: NoteColor | null) => setField(text, 'color', c);
export const setTags   = (text: string, tags: string[]) =>
  setField(text, 'tags', tags.length ? JSON.stringify(tags.join(', ')) : null);

/// The frontmatter lines that differ between two texts, ignoring the named keys and `updated`.
/// Empty means the block round-trips unchanged except for what the person changed.
export function frontmatterDrift(before: string, after: string, allowed: Iterable<string>): string[] {
  const skip = new Set([...allowed, 'updated']);
  const keep = (t: string) => fmLines(splitNote(t).head).filter(l => !skip.has(l.slice(0, Math.max(l.indexOf(':'), 0)).trim()));
  const a = keep(before), b = keep(after);
  return a.length === b.length && a.every((l, i) => l === b[i]) ? [] : [...a.filter(l => !b.includes(l)).map(l => `- ${l}`), ...b.filter(l => !a.includes(l)).map(l => `+ ${l}`)];
}

/// The shared note order (specs/order.md): pinned first, then notes never arranged (newest created first),
/// then arranged notes by `pos` in byte order; the file name breaks ties. Editing a note does not move it.
export function sharedOrder<T extends { rel: string; pinned?: boolean; pos?: string; created?: number; mtime: number }>(list: T[]): T[] {
  // A note with no `created` counts as the oldest; the id (file name without .md) breaks ties, in byte order.
  const made = (n: T) => n.created ?? 0;
  const id = (n: T) => n.rel.replace(/\.md$/i, '');
  const cmp = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
  return [...list].sort((x, y) => {
    if (!!x.pinned !== !!y.pinned) return x.pinned ? -1 : 1;
    if (!x.pos !== !y.pos) return x.pos ? 1 : -1;
    if (!x.pos) return made(y) - made(x) || cmp(id(x), id(y));
    return cmp(x.pos!, y.pos!) || cmp(id(x), id(y));
  });
}

/// Notes whose title, file name, tags or colour contain every word typed; `#work` matches a tag only.
export function filterNotes<T extends { rel: string; title?: string; color?: string; tags?: string[] }>(list: T[], query: string): T[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return list;
  return list.filter(n => {
    const tags = (n.tags ?? []).map(t => t.toLowerCase());
    const hay = `${n.title || noteTitle(n.rel)} ${n.rel} ${colorName(n.color) ?? ''} ${tags.join(' ')}`.toLowerCase();
    return words.every(w => w.startsWith('colour:') ? w.slice(7) === (colorName(n.color) ?? '') : w.startsWith('#') ? w.length > 1 && tags.some(t => t.includes(w.slice(1))) : hay.includes(w));
  });
}

/// An order key that sorts strictly between `a` and `b` (null means no bound on that side).
/// Keys compare as plain strings; the result uses only 1-9 and a-z, so it never ends in the
/// lowest character and a later key can always go below it. Existing keys may use any text.
export function keyBetween(a: string | null, b: string | null): string {
  const PICK = '123456789abcdefghijklmnopqrstuvwxyz';
  if (a !== null && b !== null && a >= b) b = null;   // keys out of order: settle for "after a"
  const lo = a ?? '';
  let hi = b, out = '';
  for (let i = 0; i < 64; i++) {
    const lc = i < lo.length ? lo.charCodeAt(i) : 47;               // just below '0'
    const hc = hi !== null && i < hi.length ? hi.charCodeAt(i) : 123; // just above 'z'
    const between = [...PICK].filter(d => d.charCodeAt(0) > lc && d.charCodeAt(0) < hc);
    if (between.length) return out + between[Math.floor(between.length / 2)];
    // Nothing fits at this place: take lo's character (or '0') and look one place further.
    const c = i < lo.length ? lo[i] : '0';
    if (c.charCodeAt(0) < hc) hi = null;
    out += c;
  }
  return out + 'i';
}

/// The `pos` writes that make the shared order read as `order`, after `rel` was dropped at its place in it.
/// `order` is one group (pinned or not) as it should read. Unarranged notes above the dropped one stay
/// unarranged; from the dropped note down, each note that would not already sort after the one before
/// it gets a key, so a drop below arranged notes writes one file.
export function arrangeWrites(order: { rel: string; pos?: string }[], rel: string): Map<string, string> {
  const out = new Map<string, string>();
  const k = order.findIndex(n => n.rel === rel);
  if (k < 0) return out;
  let prev: string | null = null;
  for (let i = k - 1; i >= 0; i--) if (order[i].pos) { prev = order[i].pos!; break; }
  for (let i = k; i < order.length; i++) {
    const own = i === k ? undefined : order[i].pos;
    if (own && (prev === null || own > prev)) break;
    let upper: string | null = null;
    for (let j = i + 1; j < order.length; j++) if (order[j].pos) { upper = order[j].pos!; break; }
    if (upper !== null && prev !== null && upper <= prev) upper = null;
    prev = keyBetween(prev, upper);
    out.set(order[i].rel, prev);
  }
  return out;
}

/// A reminder to set: when it rings (ISO 8601 UTC), how it repeats, which device rings it (the Mac when left out), and whether it keeps ringing.
export interface Reminder { at: string; repeat?: 'daily' | 'weekly' | 'monthly'; on?: 'mac' | 'phone'; persist?: boolean }
export interface PropChange { color?: NoteColor | null; pinned?: boolean; tags?: string[]; remind?: Reminder | null; expires?: string | null }

/// Applies chip changes to a note's text: only the changed fields' lines are touched.
export function applyChange(text: string, c: PropChange): string {
  let t = text;
  if (c.color !== undefined) t = setColor(t, c.color);
  if (c.pinned !== undefined) t = setPinned(t, c.pinned);
  if (c.tags !== undefined) t = setTags(t, c.tags);
  if (c.remind !== undefined) t = setReminder(t, c.remind);
  if (c.expires !== undefined) t = setField(t, 'expires', c.expires);
  return t;
}

/// The header lines a reminder owns. `reminder_id` is the ringing device's own handle, so it goes when the reminder does.
export const REMIND_KEYS = ['remind_at', 'remind_repeat', 'remind_on', 'remind_persist', 'reminder_id'] as const;

/// Set a reminder, or with null clear it. The Mac is the default device, so `remind_on` is written only for the phone.
export function setReminder(text: string, r: Reminder | null): string {
  let t = text;
  for (const k of REMIND_KEYS) t = setField(t, k, null);
  if (!r) return t;
  t = setField(t, 'remind_at', r.at);
  if (r.repeat) t = setField(t, 'remind_repeat', r.repeat);
  if (r.on === 'phone') t = setField(t, 'remind_on', 'phone');
  if (r.persist) t = setField(t, 'remind_persist', 'true');
  return t;
}

/// The text of a second note with the same words, tags, colour and link. It is never pinned, has no place in the
/// shared order and carries no reminder or expiry, so nothing rings or expires twice. A note without a header keeps none.
export function duplicateText(text: string, now = new Date()): string {
  if (!splitNote(text).head) return text;
  let t = setPinned(text, false);
  t = setReminder(t, null);
  for (const k of ['expires', 'pos', 'updated', 'agent']) t = setField(t, k, null);
  return setField(t, 'created', now.toISOString().replace(/\.\d{3}Z$/, 'Z'));
}

/// A new note made from text on the clipboard: null when there is no text, else the name to give it (from the first
/// line, without `.md`) and its full text, with the time it was made.
export function clipboardNote(raw: string, now = new Date()): { base: string; text: string } | null {
  const text = raw.replace(/\r\n/g, '\n').trim();
  if (!text) return null;
  const first = text.split('\n').find(l => l.trim()) ?? text;
  return { base: slugForTitle(first, now).replace(/\.md$/, ''), text: `---\ncreated: ${now.toISOString().replace(/\.\d{3}Z$/, 'Z')}\n---\n${text}\n` };
}

/// What happens when a reminder is dismissed: a one-off is cleared; a repeating one moves to its next time after `now`.
export function dismissReminder(text: string, now = new Date()): string {
  const p = readProps('x.md', text);
  if (!p.remindAt) return text;
  if (!p.remindRepeat) return setReminder(text, null);
  const next = nextRing(p.remindAt, p.remindRepeat, now);
  return setReminder(text, { at: next, repeat: p.remindRepeat, on: p.remindOn, persist: p.remindPersist });
}

/// The next ring of a repeating reminder: one period on from `at`, and further if that has also passed by `now`.
export function nextRing(at: string, repeat: 'daily' | 'weekly' | 'monthly', now = new Date()): string {
  const d = new Date(at);
  const step = () => { if (repeat === 'daily') d.setUTCDate(d.getUTCDate() + 1); else if (repeat === 'weekly') d.setUTCDate(d.getUTCDate() + 7); else d.setUTCMonth(d.getUTCMonth() + 1); };
  step();
  for (let i = 0; i < 4000 && d <= now; i++) step();
  return d.toISOString().replace(/\.\d{3}Z$/, 'Z');
}

/// Where a note's reminder stands: coming up, missed (past and never dismissed), or none.
export function reminderState(p: { remindAt?: string }, now = Date.now()): 'none' | 'upcoming' | 'missed' {
  if (!p.remindAt) return 'none';
  const t = Date.parse(p.remindAt);
  return !isFinite(t) ? 'none' : t > now ? 'upcoming' : 'missed';
}

/// Whether a note's `expires` time has passed. It stays in the folder, shown under Expired.
export const isExpired = (p: { expires?: string }, now = Date.now()): boolean => { const t = Date.parse(p.expires ?? ''); return isFinite(t) && t <= now; };

/// The frontmatter keys a change writes.
export function changedKeys(c: PropChange): string[] {
  return [...(['color', 'pinned', 'tags'] as const).filter(k => c[k] !== undefined), ...(c.remind !== undefined ? REMIND_KEYS : []), ...(c.expires !== undefined ? ['expires'] : [])];
}

/// The path of a new picture or file under attachments/, named `<id>-<stamp>.<ext>` by the spec.
/// A note whose file name is not a valid id (older names with spaces or dots) lends a cleaned-up
/// form of its name instead; nothing ties the file to the note afterwards.
export function attachmentRel(noteRel: string, ext: string, now = Date.now()): string {
  const base = noteRel.split('/').pop()!.replace(/\.md$/i, '');
  const id = validId(base) ? base : (base.replace(/[^A-Za-z0-9_-]+/g, '-').replace(/^[^A-Za-z0-9]+/, '').slice(0, 64) || 'note');
  const clean = ext.toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin';
  return `attachments/${id}-${now.toString(36)}.${clean}`;
}
