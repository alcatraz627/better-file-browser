// Ask's chat history: the conversations held about each file or folder, newest
// first, so one can be reopened or deleted. Kept in the extension's own
// storage, never beside the file. Capped so a long-lived history cannot grow
// without bound.
import { jsonPref } from './storage';
import { onKvChange } from './kv';
import { mergeAskStores, type AskStore } from './ask-merge';
import { isWithin } from './places';
import { whenText } from './utils';
import type { EditState } from './ask-edit-card';

/** An answer split into the model's thinking and what it said. Some local
 *  models write their reasoning inside <think> tags before the answer;
 *  `open` means the thinking has not ended yet, as while it streams. */
export function splitThinking(text: string): { thinking: string; answer: string; open: boolean } {
  const m = /^\s*<think>([\s\S]*?)(<\/think>|$)/.exec(text);
  if (!m) return { thinking: '', answer: text, open: false };
  return { thinking: m[1].trim(), answer: text.slice(m[0].length).replace(/^\s+/, ''), open: !m[2] };
}

/** One question and its answer. `pending` marks a question still waiting for
 *  its answer; `stopped` and `error` mark one that did not finish; `files`
 *  names what was attached; `via` marks a second opinion. */
export interface AskTurn {
  q: string; a: string; model: string; ms: number; at: number;
  tokensIn?: number; tokensOut?: number; stopped?: boolean; error?: string; files?: string[]; via?: string; intent?: string; pending?: boolean;
  /** Whether file changes were asked for with this question, so its answer may hold some. Unset on older turns. */
  offers?: boolean;
  /** The model was shown only the start of the document. */
  cut?: boolean;
  /** What became of each file change the answer offered, by its place in the answer. */
  edits?: Record<number, EditState>;
}

/** The line under an answer: model, tokens in and out, time, and how it ended.
 *  A part that is not known is left out rather than shown as zero. */
export function turnMeta(t: AskTurn, truncated = false): string {
  // Turns saved before `stopped` existed kept "stopped" as their model.
  if (t.model === 'stopped') return 'Stopped';
  const n = (v: number) => v.toLocaleString('en-US');
  return [
    t.model,
    t.tokensIn ? `in ${n(t.tokensIn)}` : '',
    t.tokensOut ? `out ${n(t.tokensOut)}` : '',
    t.ms ? `${(t.ms / 1000).toFixed(1)}s` : '',
    truncated ? 'shortened to fit' : '',
    t.stopped ? 'stopped' : '',
  ].filter(Boolean).join(' · ');
}
/** The turn an answer became once it ended: finished, or cut off with what it
 *  had said kept as a stopped answer, or failed with nothing said. */
export function endedTurn(base: Omit<AskTurn, 'a' | 'ms'>, text: string,
  end: { t: string; model?: string; ms?: number; tokens_in?: number; tokens_out?: number; truncated?: boolean; code?: string }): AskTurn {
  if (end.t === 'done') return { ...base, a: text, model: end.model || base.model, ms: end.ms ?? 0, tokensIn: end.tokens_in || undefined, tokensOut: end.tokens_out || undefined, ...(end.truncated ? { cut: true } : {}) };
  if (text.trim()) return { ...base, a: text, ms: Date.now() - base.at, stopped: true };
  return { ...base, a: '', ms: 0, error: end.code || 'unknown' };
}

/** `namedAt` is when the person last gave the chat a title of their own. */
export interface AskChat { id: string; at: number; title: string; turns: AskTurn[]; namedAt?: number }
type Store = Record<string, AskChat[]>;

const HISTORY_KEY = 'bfb-ask-history-v1';
const historyPref = jsonPref<Store>(HISTORY_KEY, {}, v => !!v && typeof v === 'object');
// Chats the person deleted, by id, with when. An answer still on its way for one is not filed, and a copy of one
// coming back from another tab or the Mac stays out of sight.
const deletedPref = jsonPref<Record<string, number>>('bfb-ask-deleted-v1', {}, v => !!v && typeof v === 'object' && !Array.isArray(v));
const DELETED_KEPT = 300;
const CHATS_PER_SUBJECT = 20, SUBJECTS = 100, ANSWER_MAX = 20_000;

function read(): Store {
  const gone = deletedPref.get(), store = historyPref.get();
  for (const [subject, list] of Object.entries(store)) {
    const left = list.filter(c => !gone[c.id]);
    if (left.length !== list.length) { if (left.length) store[subject] = left; else delete store[subject]; }
  }
  return store;
}

// Two tabs that each change the history write the whole of it, and the later write would drop the earlier one's turn.
// For a few seconds after its own change, a tab that hears a history without it joins the two.
const GUARD_MS = 5000;
let mine: { store: Store; at: number } | null = null;
let guarding = false;
function write(store: Store, subject: string, chatId: string): void {
  const chat = store[subject]?.find(c => c.id === chatId);
  mine = chat ? { store: { [subject]: [structuredClone(chat)] }, at: Date.now() } : null;
  if (!guarding) {
    guarding = true;
    onKvChange(key => {
      if (key !== HISTORY_KEY || !mine || Date.now() - mine.at > GUARD_MS) return;
      const now = read();
      const both = mergeAskStores(now as unknown as AskStore, mine.store as unknown as AskStore) as unknown as Store;
      const turns = (s: Store) => Object.values(s).flat().reduce((n, c) => n + c.turns.filter(t => !t.pending).length * 2 + c.turns.length, 0);
      if (turns(both) > turns(now)) historyPref.set(both);
    });
  }
  historyPref.set(store);
}
/** Whether the person deleted this chat. */
export const chatDeleted = (chatId: string): boolean => !!deletedPref.get()[chatId];

/** Every chat about every file or folder, newest first, with what it is about. */
export function allChats(): { subject: string; chat: AskChat }[] {
  return Object.entries(read()).flatMap(([subject, list]) => list.map(chat => ({ subject, chat }))).sort((a, b) => b.chat.at - a.chat.at);
}

/** Chats about a folder and about what is inside it, up to `depth` levels
 *  down, newest first. Reads only the stored history, never the disk, so a
 *  deep tree costs nothing. */
export function chatsUnder(folder: string, depth = 4): { subject: string; chat: AskChat }[] {
  return allChats().filter(({ subject }) => isWithin(subject, folder, depth));
}

/** The chats about one subject, newest first. */
export function chatsFor(subject: string): AskChat[] {
  return (read()[subject] ?? []).slice().sort((a, b) => b.at - a.at);
}

/** Add a turn to a chat, starting the chat if it is new; returns the chat. A
 *  question is filed the moment it is sent, marked pending, and filing it again
 *  with its answer takes that one's place. */
export function addTurn(subject: string, chatId: string, turn: AskTurn): AskChat {
  if (chatDeleted(chatId)) return { id: chatId, at: turn.at, title: turn.q.slice(0, 80), turns: [turn] };
  const store = read();
  const list = store[subject] ?? [];
  let chat = list.find(c => c.id === chatId);
  if (!chat) { chat = { id: chatId, at: turn.at, title: turn.q.slice(0, 80), turns: [] }; list.push(chat); }
  const had = chat.turns.findIndex(t => t.at === turn.at && t.q === turn.q);
  // Two tabs watching one answer both finish it; the first one filed stays.
  if (had >= 0 && !chat.turns[had].pending) return chat;
  const kept = { ...turn, a: turn.a.slice(0, ANSWER_MAX) };
  if (had >= 0) chat.turns[had] = kept; else chat.turns.push(kept);
  chat.at = Math.max(chat.at, turn.at);
  store[subject] = list.sort((a, b) => b.at - a.at).slice(0, CHATS_PER_SUBJECT);
  // Past the subject cap, the subjects asked about longest ago go first.
  const subjects = Object.keys(store);
  if (subjects.length > SUBJECTS) {
    const last = (k: string) => Math.max(...store[k].map(c => c.at));
    subjects.sort((a, b) => last(a) - last(b)).slice(0, subjects.length - SUBJECTS).forEach(k => { delete store[k]; });
  }
  write(store, subject, chatId);
  return chat;
}

/** Remember what became of a turn's file changes. */
export function keepEdits(subject: string, chatId: string, at: number, edits: Record<number, EditState>): void {
  const store = read();
  const turn = store[subject]?.find(c => c.id === chatId)?.turns.find(t => t.at === at);
  if (!turn) return;
  turn.edits = edits;
  write(store, subject, chatId);
}

/** Take back a question that never got an answer, so asking it again does not leave the dead one above. */
export function dropTurn(subject: string, chatId: string, at: number): void {
  const store = read();
  const chat = store[subject]?.find(c => c.id === chatId);
  if (!chat) return;
  chat.turns = chat.turns.filter(t => t.at !== at || !!t.a);
  write(store, subject, chatId);
}

/** Give a chat a title of the person's own; an empty one goes back to its first question. */
export function renameChat(subject: string, chatId: string, title: string): void {
  const store = read();
  const chat = store[subject]?.find(c => c.id === chatId);
  if (!chat) return;
  chat.title = title.replace(/\s+/g, ' ').trim().slice(0, 120) || (chat.turns[0]?.q.slice(0, 80) ?? 'Chat');
  chat.namedAt = Date.now();
  write(store, subject, chatId);
}

/** The model that gave a chat's latest answer, for the grey line under its title. */
export function chatModel(c: AskChat): string {
  return [...c.turns].reverse().find(t => t.model && t.model !== 'stopped')?.model ?? '';
}

/** Delete a chat for good: an answer it is still waiting for is not kept either. */
export function deleteChat(subject: string, chatId: string): void {
  const gone = Object.entries({ ...deletedPref.get(), [chatId]: Date.now() }).sort((a, b) => b[1] - a[1]).slice(0, DELETED_KEPT);
  deletedPref.set(Object.fromEntries(gone));
  mine = null;
  historyPref.set(read());
}

/** A follow-up question carrying the chat so far, last few turns only, so the
 *  model answers in context without the document being crowded out. */
export function withHistory(turns: AskTurn[], question: string, maxChars = 4000): string {
  if (!turns.length) return question;
  const parts: string[] = [];
  let used = 0;
  for (const t of turns.slice(-4).reverse()) {
    const block = `Q: ${t.q}\nA: ${t.a}`;
    if (used + block.length > maxChars) break;
    parts.unshift(block); used += block.length;
  }
  return parts.length ? `Earlier in this chat:\n${parts.join('\n\n')}\n\nNow: ${question}` : question;
}

/** A chat as markdown, the way it reads: a title, what it was about, then each
 *  question as a heading and its answer under it. Thinking is left out; a turn
 *  that failed says so. One turn alone gives just that question and answer. */
export function chatMarkdown(subject: string, turns: AskTurn[], title = turns[0]?.q ?? 'Chat'): string {
  const name = subject.split('/').filter(Boolean).pop() ?? subject;
  const head = `# ${title.replace(/\s+/g, ' ').trim().slice(0, 120)}\n\n_Asked about [${name}](file://${encodeURI(subject)})${turns[0] ? `, ${whenText(turns[0].at)}` : ''}_\n`;
  const body = turns.map(t => {
    const answer = t.error ? `_No answer: ${t.error}_` : t.pending ? '_Still waiting for its answer_' : splitThinking(t.a).answer.trim();
    return `## ${t.via ? `Second opinion: ${t.via}` : t.q.replace(/\s+/g, ' ').trim()}\n\n${answer}\n\n<sub>${t.model}${t.stopped ? ' · stopped' : ''}</sub>`;
  }).join('\n\n');
  return `${head}\n${body}\n`;
}
