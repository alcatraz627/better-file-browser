// Joining two copies of Ask's chat history without losing either's chats. The
// phone starts from the Mac's copy on every load, so what was asked on the phone
// has to be kept beside it. Plain data in and out, so the phone shim can use it
// before the app has started.
interface Turn { at: number; q: string; a?: string; pending?: boolean }
interface Chat { id: string; at: number; title: string; turns: Turn[]; namedAt?: number }
export type AskStore = Record<string, Chat[]>;

const CHATS_PER_SUBJECT = 20, SUBJECTS = 100;

// Two copies of one turn: an answer beats a question still waiting, and the fuller answer beats a shorter one.
const better = (a: Turn, b: Turn) => (a.pending !== b.pending ? (a.pending ? b : a) : (b.a?.length ?? 0) > (a.a?.length ?? 0) ? b : a);

/** Both copies' turns in the order they were asked. A turn is known by when it was asked and its words, so a
 *  follow-up asked on each device is two turns, and both stay. */
function joinTurns(a: Turn[], b: Turn[]): Turn[] {
  const out = new Map<string, Turn>();
  for (const t of [...a, ...b]) {
    if (!t) continue;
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
          mine[at] = { ...was, ...chat, at: Math.max(was.at, chat.at), title: named.title, turns: joinTurns(was.turns, chat.turns), ...(named.namedAt ? { namedAt: named.namedAt } : {}) };
        }
      }
      out[subject] = mine;
    }
  }
  for (const [subject, list] of Object.entries(out)) {
    out[subject] = list.sort((x, y) => y.at - x.at).slice(0, CHATS_PER_SUBJECT);
    if (!out[subject].length) delete out[subject];
  }
  const subjects = Object.keys(out);
  if (subjects.length > SUBJECTS) {
    const last = (k: string) => Math.max(...out[k].map(c => c.at));
    subjects.sort((x, y) => last(x) - last(y)).slice(0, subjects.length - SUBJECTS).forEach(k => { delete out[k]; });
  }
  return out;
}

/** The same join for the stored form, which keeps the history as JSON text. */
export function mergeAskHistory(a: unknown, b: unknown): string {
  const parse = (x: unknown) => { if (typeof x !== 'string') return x; try { return JSON.parse(x); } catch { return undefined; } };
  return JSON.stringify(mergeAskStores(parse(a), parse(b)));
}
