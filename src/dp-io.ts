// Where a decision page reads its files and sends its answer work. In the
// extension that is file:// through the worker and gcc's command through the
// notes host; the web build of the page (dp-web.ts) swaps in plain http
// against gcc's page server, so one page draws the same in both places.
import { fetchFileText, fileExists } from './file-fetch';
import { notes } from './notes';
import { llmQuery } from './llm';
import type { CaptureList } from './dp-capture-cards';

export type DpVerb = 'compose' | 'submit' | 'seen' | 'parse';
/** A recording or file on its way into a box. `replace` is the take it stands in for. */
export interface CaptureNew { kind: 'audio' | 'image' | 'file'; base64: string; mime: string; name?: string; seconds?: number; mic?: string; line?: number; prompt?: string; replace?: number }
/** What a page's boxes hold, on disk beside the page. Every change answers with the whole list. */
export interface CaptureStore {
  list(): Promise<CaptureList>;
  add(id: string, item: CaptureNew): Promise<CaptureList>;
  drop(id: string, n: number): Promise<CaptureList>;
  /** Save typed words. `was` is the text they were typed over; when that has changed it is refused with notes_conflict. */
  text(id: string, text: string, was: string): Promise<CaptureList>;
  /** Turn a take into words, kept beside it. */
  words(id: string, n: number): Promise<CaptureList>;
}
export interface DpIo {
  /** A file of the page as text; throws when it cannot be read. */
  text: (url: string) => Promise<string>;
  /** Whether a file of the page is there, without an error when it is not. */
  exists: (url: string) => Promise<boolean>;
  /**
   * gcc's answer work: compose resolves {answer}, parse the picks in gcc's
   * shape, submit the server's reply with how the asker was told as notify.
   * A refusal rejects with a code: dp_conflict, dp_unavailable or dp_failed.
   */
  dp: (verb: DpVerb, slug: string, payload?: unknown) => Promise<unknown>;
  /**
   * Where gcc's boards are, for the link to a page's board: its loopback address in the
   * extension, '' (this origin) on the web at loopback, null where no board can be reached.
   */
  server: string | null;
  /** Ask the small model on this Mac to read spoken answers against the form; absent where there is no model. */
  fill?: (form: string, ask: string) => Promise<string>;
  /** Where recordings and files for this page go; absent where nothing can be kept. */
  captures?: (page: { path: string; slug?: string }) => CaptureStore;
}

/** The small model by its own name, whatever Ask's default is: what is said here never leaves the Mac. */
const fillHere = (form: string, ask: string): Promise<string> => new Promise((resolve, reject) => {
  let text = '';
  llmQuery({ ctx: form, ctxName: 'form', intent: 'qa', question: ask, model: 'small' }, {
    onChunk: t => { text += t; }, onDone: () => resolve(text), onError: (code, message) => reject(Object.assign(new Error(message), { code })),
  });
});

let io: DpIo = { text: url => fetchFileText(url), exists: fileExists, dp: notes.dp, server: 'http://127.0.0.1:5106', fill: fillHere,
  captures: ({ path }) => ({
    list: () => notes.captures(path),
    add: (id, item) => notes.captureSave(path, { do: 'add', id, ...item }),
    drop: (id, n) => notes.captureSave(path, { do: 'drop', id, n }),
    text: (id, text, was) => notes.captureSave(path, { do: 'text', id, text, was }),
    words: (id, n) => notes.captureWords(path, id, n),
  }) };

export const dpIo = (): DpIo => io;
/** Replace where the page reads and sends; the web build calls this once before drawing. */
export function setDpIo(next: DpIo): void { io = next; }
