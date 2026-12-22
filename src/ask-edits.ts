// File changes a model offers in a chat answer. It writes each one as a marked
// block (the wording it is taught is EDIT_GUIDE in native/llm_host.py); this
// reads the blocks out of the answer, works out the file they would leave, and
// says which path they mean. Nothing here touches the disk: ask-edit-card.ts
// shows the change and saves it once the person agrees.

/** How long and how widely a permission reaches; the model may ask for one, and only the person gives it. */
export type RuleFor = 'session' | '1h' | '1d' | 'always';
export interface RuleAsk { folder: boolean; for: RuleFor }

export interface Change { find: string; put: string }
/** One change the model offers. `closed` is false when the answer stopped inside it, so it is never saved. */
export interface Proposal {
  path: string;
  /** The whole file, for a new or rewritten one. */
  text?: string;
  /** Parts to swap, for a change to a file that is there. */
  changes?: Change[];
  closed: boolean;
  /** The block's own fence could also belong to code inside the file, so where it ends is a guess. It is never saved. */
  unclear?: true;
  ask?: RuleAsk;
}

const OPEN = /^\s*(`{3,}|~{3,})\s*bfb-(file|edit)\b(.*)$/;
const attr = (s: string, name: string): string => {
  const m = new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|(\\S+))`).exec(s);
  return (m?.[1] ?? m?.[2] ?? m?.[3] ?? '').trim();
};
const FORS: RuleFor[] = ['session', '1h', '1d', 'always'];

function askOf(attrs: string): RuleAsk | undefined {
  const reach = attr(attrs, 'ask');
  if (reach !== 'file' && reach !== 'folder') return undefined;
  const time = attr(attrs, 'for') as RuleFor;
  return { folder: reach === 'folder', for: FORS.includes(time) ? time : 'session' };
}

// A swap is three marker lines round two runs of text. The marks are read loosely, since small models vary their length.
const FIND = /^\s*<{4,}/, MID = /^\s*={4,}\s*$/, END = /^\s*>{4,}/;
function changesOf(lines: string[]): { changes: Change[]; whole: boolean } {
  const changes: Change[] = [];
  let find: string[] | null = null, put: string[] | null = null;
  for (const l of lines) {
    if (put && END.test(l)) { changes.push({ find: find!.join('\n'), put: put.join('\n') }); find = put = null; }
    else if (put) put.push(l);
    else if (find && MID.test(l)) put = [];
    else if (find) find.push(l);
    else if (FIND.test(l)) find = [];
  }
  return { changes, whole: !find && changes.length > 0 };
}

/** An answer cut into its words and its file changes, in order. */
export function splitAnswer(answer: string): (string | Proposal)[] {
  const out: (string | Proposal)[] = [], lines = answer.split('\n');
  let words: string[] = [];
  const flush = () => { if (words.join('').trim()) out.push(words.join('\n')); words = []; };
  let other = '';   // an ordinary code block, whose lines are left alone
  for (let i = 0; i < lines.length; i++) {
    const m = other ? null : OPEN.exec(lines[i]);
    if (!m || !attr(m[3], 'path')) {
      const f = /^\s*(`{3,}|~{3,})(.*)$/.exec(lines[i]);
      if (f && !other) other = f[1];
      else if (f && f[1][0] === other[0] && f[1].length >= other.length && !f[2].trim()) other = '';
      words.push(lines[i]);
      continue;
    }
    flush();
    // The block ends at a fence of its own kind and at least its own length, alone on its line.
    const end = new RegExp(`^\\s*\\${m[1][0]}{${m[1].length},}\\s*$`);
    const body: string[] = [];
    let closed = false;
    let inner = false;   // code inside the file, opened by a fence that names its language
    for (i++; i < lines.length; i++) {
      if (end.test(lines[i])) { if (!inner) { closed = true; break; } inner = false; }
      else if (new RegExp(`^\\s*\\${m[1][0]}{${m[1].length},}\\s*\\w`).test(lines[i])) inner = true;
      body.push(lines[i]);
    }
    // A bare fence coming next means this one may have closed at code inside the file, with the rest of it left behind.
    const next = closed ? lines.slice(i + 1).find(l => /^\s*(`{3,}|~{3,})/.test(l)) : undefined;
    const unclear = m[1].length === 3 && !!next && end.test(next);
    const base = { path: attr(m[3], 'path'), ask: askOf(m[3]), ...(unclear ? { unclear } : {}) };
    if (m[2] === 'file') out.push({ ...base, text: body.length ? body.join('\n').replace(/\n*$/, '\n') : '', closed });
    else { const { changes, whole } = changesOf(body); out.push({ ...base, changes, closed: closed && whole }); }
  }
  flush();
  return out;
}

export type Outcome = { ok: true; text: string } | { ok: false; why: 'missing' | 'not-found' | 'twice' | 'same' | 'cut' };

/** Whether a rewrite drops a good part of the file, which a person should see before it is written. */
export const dropsMuch = (p: Proposal, now: string | null): boolean => p.text !== undefined && !!now && now.length > 400 && p.text.length < now.length * 0.7;

/** The file after a change, from the text it has now (null when there is no file). Every part to swap must be there
 *  exactly once. `cut` says the model was shown only the start of what it was asked about, so a rewrite of a file that
 *  is there would lose the rest. */
export function outcomeOf(p: Proposal, now: string | null, cut = false): Outcome {
  if (cut && p.text !== undefined && now !== null) return { ok: false, why: 'cut' };
  if (p.text !== undefined) return p.text === now ? { ok: false, why: 'same' } : { ok: true, text: p.text };
  if (now === null) return { ok: false, why: 'missing' };
  let text = now;
  for (const c of p.changes ?? []) {
    const at = c.find ? text.indexOf(c.find) : -1;
    if (at < 0) return { ok: false, why: 'not-found' };
    if (text.indexOf(c.find, at + 1) >= 0) return { ok: false, why: 'twice' };
    text = text.slice(0, at) + c.put + text.slice(at + c.find.length);
  }
  return text === now ? { ok: false, why: 'same' } : { ok: true, text };
}

/** The full path a change means: from the chat's own folder, from home, or as written. '' for one that names no file. */
export function pathOf(written: string, folder: string, home: string): string {
  const full = written.startsWith('/') ? written : /^~\//.test(written) ? (home ? home + written.slice(1) : '') : `${folder.replace(/\/+$/, '')}/${written}`;
  if (!full || /\/$/.test(full) || full.includes('\0')) return '';
  const parts: string[] = [];
  for (const s of full.split('/')) { if (s === '..') parts.pop(); else if (s && s !== '.') parts.push(s); }
  return parts.length ? '/' + parts.join('/') : '';
}
