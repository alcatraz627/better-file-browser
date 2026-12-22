// The comments on one file as the native host holds them: reading them, sending
// changes, and noticing when the file or its comments changed elsewhere. The
// host owns where each comment sits; this keeps the last answer it gave.
import { threadShows } from './doc-comments';
import { errorText } from './errors';
import { fetchFileText } from './file-fetch';
import { companionStamp, notes, type CommentOp, type CommentsReply, type DocThread } from './notes';
import { fileHref } from './utils';

export interface StoreParts {
  /** The file: its address, its folder as the host knows it (null while the host may not write there), and its place in it. */
  href: string; root(): string | null; rel(): string; text(): string;
  status(text: string): void;
  /** Whether the file is open in the editor, where an accepted edit would clash. */
  editing?(): boolean;
  /** The file was rewritten by an accepted suggestion; show the new text. */
  edited?(text: string): void;
  /** Threads came in, and are not drawn yet. */
  taken(): void;
  /** What is held changed, so draw it. */
  draw(): void;
}

export function commentStore(o: StoreParts) {
  let threads: DocThread[] = [], notesLine: string[] = [];
  let loaded = false, failed = '', busy = false;
  let lastCompanion: string | null = null, lastText = '';
  const seen = new Set<string>();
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
    o.taken();
  };

  // A comment keeps the id it was first sent under until a reply comes, so sending it again after a lost reply leaves one.
  const unsent = new Map<string, string>();
  const named = (op: CommentOp): CommentOp => {
    if (op.op !== 'new' && op.op !== 'reply') return op;
    const key = JSON.stringify(op);
    if (!unsent.has(key)) unsent.set(key, 'c-' + [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join(''));
    return { ...op, cid: unsent.get(key) };
  };

  return {
    get threads() { return threads; },
    /** What the host had to say about the file as a whole, shown above the threads. */
    get notes() { return notesLine; },
    get loaded() { return loaded; },
    get failed() { return failed; },
    /** Show it as loading again, before another read. */
    forget() { loaded = false; failed = ''; },

    /** Read the comments. False when there was nowhere to read from, or a change overtook the read. */
    async load(): Promise<boolean> {
      const root = o.root();
      if (!root) { loaded = true; o.draw(); return false; }
      lastText = o.text();
      const asked = turn;
      try {
        const r = await notes.commentsRead(root, o.rel());
        if (asked !== turn) return false;
        take(r); notesLine = r.notes;
      } catch (e) { lastCompanion = await readCompanion(); failed = errorText(e, 'Reading the comments'); loaded = true; }
      o.draw();
      return true;
    },

    /** Send changes, as the owner; the reply carries the threads after them. Null when nothing was saved. */
    async write(ops: CommentOp[], what: string): Promise<CommentsReply | null> {
      const root = o.root();
      if (!root || busy) return null;
      busy = true;
      try {
        const r = await notes.commentsWrite(root, o.rel(), ops.map(named));
        ops.forEach(op => unsent.delete(JSON.stringify(op)));
        take(r);
        const said = r.notes.filter(n => !notesLine.includes(n) && !n.startsWith('git: '));
        if (said.length) o.status(said.join('; '));
        lastText = o.text();
        return r;
      } catch (e) {
        o.status(errorText(e, `Saving the ${what.toLowerCase()}`));
        return null;
      } finally {
        busy = false;
        o.draw();
      }
    },

    /** Put a suggested edit into the file: the one comment action that writes the document. The host replaces the
     *  words and records the decision as one step, and refuses when the file is no longer the one shown here. */
    async accept(t: DocThread, comment: string, refuse: (why: string) => void): Promise<void> {
      const root = o.root();
      if (!root || busy || !t.comments.find(c => c.id === comment)?.suggestion || t.place.offset === null) return;
      if (o.editing?.()) { refuse('The file is open in the editor. Press Done there, then accept.'); return; }
      const shown = o.text();
      let cur: { text: string; mtime: number };
      try { cur = await notes.fileRead(root, o.rel()); } catch (e) { refuse(errorText(e, 'Applying the suggestion')); return; }
      if (cur.text !== shown) { refuse('The file changed on disk since this page loaded it. Reload, then accept again.'); return; }
      if (busy) return;
      busy = true;
      try {
        const start = t.place.offset;
        const r = await notes.suggestAccept(root, o.rel(), { thread: t.id, comment, start, end: start + t.place.length, expectMtime: cur.mtime });
        o.edited?.(r.text);
        take(r);
        lastText = o.text();
        o.status('Suggestion applied; the old text is in the backups');
      } catch (e) { refuse(errorText(e, 'Applying the suggestion')); return; }
      finally { busy = false; }
      o.draw();
    },

    /** Whether the comments or the file differ from what was last read here. Looks at the file itself, with no host started. */
    async moved(): Promise<boolean> { return await readCompanion() !== lastCompanion || o.text() !== lastText; },
    /** Nothing has been read yet, or a change is on its way, so there is nothing to compare. */
    unsettled: () => !o.root() || lastCompanion === null || busy,
  };
}
