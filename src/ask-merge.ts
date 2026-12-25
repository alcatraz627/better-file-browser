// Joining two copies of Ask's chat history without losing either's chats. The
// phone starts from the Mac's copy on every load, so what was asked on the phone
// has to be kept beside it. Plain data in and out, so the phone shim can use it
// before the app has started.
interface Turn { at: number; q: string; a?: string; pending?: boolean }
interface Chat { id: string; at: number; title: string; turns: Turn[]; namedAt?: number; star?: boolean; starAt?: number; gone?: Gone }
export type AskStore = Record<string, Chat[]>;

const CHATS_PER_SUBJECT = 20, SUBJECTS = 100;

/** Turns taken back, by when they were asked: when that was, or minus when it was undone. The later of the two counts. */
export type Gone = Record<string, number>;
export const isGone = (gone: Gone | undefined, at: number): boolean => (gone?.[at] ?? 0) > 0;
/** Both copies' marks, the later one of each. */
export function joinGone(a: Gone = {}, b: Gone = {}): Gone {
  const out = { ...a };
  for (const [at, when] of Object.entries(b)) if (Math.abs(when) > Math.abs(out[at] ?? 0)) out[at] = when;
  return out;
}

/** One subject's chats, newest first, with the oldest dropped past the limit. A starred one is never dropped. */
export function capChats<T extends { at: number; star?: boolean }>(list: T[]): T[] {
  let room = CHATS_PER_SUBJECT;
  return list.sort((a, b) => b.at - a.at).filter(c => c.star || room-- > 0);
}
/** Drop the subjects asked about longest ago past the limit, never one with a starred chat. */
export function capSubjects(store: Record<string, { at: number; star?: boolean }[]>): void {
  const over = Object.keys(store).length - SUBJECTS;
  if (over <= 0) return;
  const last = (k: string) => Math.max(...store[k].map(c => c.at));
  Object.keys(store).filter(k => !store[k].some(c => c.star)).sort((a, b) => last(a) - last(b)).slice(0, over).forEach(k => { delete store[k]; });
}

// Two copies of one turn: an answer beats a question still waiting, and the fuller answer beats a shorter one.
const better = (a: Turn, b: Turn) => (a.pending !== b.pending ? (a.pending ? b : a) : (b.a?.length ?? 0) > (a.a?.length ?? 0) ? b : a);

/** Both copies' turns in the order they were asked. A turn is known by when it was asked and its words, so a
 *  follow-up asked on each device is two turns, and both stay. */
function joinTurns(a: Turn[], b: Turn[], gone: Gone): Turn[] {
  const out = new Map<string, Turn>();
  for (const t of [...a, ...b]) {
    if (!t || isGone(gone, t.at)) continue;
    const k = `${t.at} ${t.q}`, had = out.get(k);
    out.set(k, had ? better(had, t) : t);
  }
  const all = [...out.values()].sort((x, y) => x.at - y.at);
  // A question left waiting and then asked again was taken back.
  return all.filter((t, i) => !t.pending || !all.some((u, j) => j > i && u.q === t.q));
}

const isStore = (v: unknown): v is AskStore => !!v && typeof v === 'object' && !Array.isArray(v);

/** Every chat from both copies. The same chat in both keeps the turns of both, under the title given last. */
export function mergeAskStores(a: unknown, b: unknown): AskStore {
  const out: AskStore = {};
  for (const store of [a, b]) {
    if (!isStore(store)) continue;
    for (const [subject, list] of Object.entries(store)) {
      if (!Array.isArray(list)) continue;
      const mine = out[subject] ?? [];
      for (const chat of list) {
        if (!chat || typeof chat.id !== 'string' || !Array.isArray(chat.turns)) continue;
        const at = mine.findIndex(c => c.id === chat.id);
        if (at < 0) mine.push(chat);
        else {
          const was = mine[at];
          const named = (chat.namedAt ?? 0) > (was.namedAt ?? 0) ? chat : was;
          const starred = (chat.starAt ?? 0) > (was.starAt ?? 0) ? chat : was, gone = joinGone(was.gone, chat.gone);
          mine[at] = { ...was, ...chat, at: Math.max(was.at, chat.at), title: named.title, turns: joinTurns(was.turns, chat.turns, gone), ...(named.namedAt ? { namedAt: named.namedAt } : {}),
            ...(starred.starAt ? { star: starred.star, starAt: starred.starAt } : {}), ...(Object.keys(gone).length ? { gone } : {}) };
        }
      }
      out[subject] = mine;
    }
  }
  for (const [subject, list] of Object.entries(out)) {
    out[subject] = capChats(list);
    if (!out[subject].length) delete out[subject];
  }
  capSubjects(out);
  return out;
}

/** The same join for the stored form, which keeps the history as JSON text. */
export function mergeAskHistory(a: unknown, b: unknown): string {
  const parse = (x: unknown) => { if (typeof x !== 'string') return x; try { return JSON.parse(x); } catch { return undefined; } };
  return JSON.stringify(mergeAskStores(parse(a), parse(b)));
}
