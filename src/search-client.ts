// Runs one search through the native helper and hands back what it finds in
// batches. On the phone, where nothing streams, the whole answer comes at once.
import { notes } from './notes';
import { onPhone } from './phone';
import type { toRequest } from './search-query';

export interface FoundLine { n: number; text: string; at: [number, number][]; best?: boolean }
export interface FoundFile { path: string; mtime: number; size: number; count: number; lines: FoundLine[] }
export interface FoundName { path: string; mtime: number; size: number; at: [number, number][] }
export interface SearchEnd { ms: number; capped: boolean; copies: number }
export interface SearchSink {
  found(files: FoundFile[], names: FoundName[]): void;
  end(e: SearchEnd): void;
  fail(code: string, message: string): void;
}
type Frame = { t: string; files?: FoundFile[]; names?: FoundName[]; code?: string; message?: string } & Partial<SearchEnd>;

/** Start a search. The function it returns stops it; nothing reaches the sink after that. */
export function startSearch(q: ReturnType<typeof toRequest>, sink: SearchSink): () => void {
  let over = false;
  const done = (f: () => void) => { if (!over) { over = true; f(); } };
  if (onPhone()) {
    notes.find(q).then(r => done(() => { sink.found(r.files, r.names); sink.end(r.end); }), e => done(() => sink.fail((e as { code?: string }).code ?? 'unavailable', (e as Error).message)));
    return () => { over = true; };
  }
  let port: chrome.runtime.Port;
  try { port = chrome.runtime.connect({ name: 'bfb-find' }); } catch (e) { sink.fail('unavailable', String(e)); return () => {}; }
  port.onMessage.addListener((m: Frame) => {
    if (over) return;
    if (m.t === 'found') sink.found(m.files ?? [], m.names ?? []);
    else if (m.t === 'end') done(() => sink.end(m as SearchEnd));
    else if (m.t === 'error') done(() => sink.fail(m.code ?? 'failed', m.message ?? ''));
    else if (m.t === 'gone') done(() => sink.fail('unavailable', m.message ?? ''));
  });
  port.onDisconnect.addListener(() => done(() => sink.fail('unavailable', '')));
  port.postMessage({ op: 'find', q });
  return () => { over = true; try { port.disconnect(); } catch { /* already closed */ } };
}
