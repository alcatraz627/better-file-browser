// The page's end of the extension's recorder frame (recorder.ts): puts the
// frame on the page when it is first needed, and asks it over a private port.
import { MicError, type Mic, type MicEvents, type MicInfo, type Take } from './mic';

export interface FrameAsk { n: number; ask: 'list' | 'start' | 'stop'; device?: string }
export interface FrameSay { n?: number; value?: unknown; code?: string; message?: string; level?: number; ended?: boolean; ready?: boolean }

const READY_MS = 5000;

export function frameMic(): Mic {
  let on: MicEvents | null = null, seq = 0;
  let opening: Promise<chrome.runtime.Port> | null = null;
  const waiting = new Map<number, { ok(v: unknown): void; no(e: MicError): void }>();

  const open = () => opening ??= new Promise<chrome.runtime.Port>((ok, no) => {
    const key = crypto.randomUUID(), f = document.createElement('iframe');
    const fail = () => { opening = null; f.remove(); no(new MicError('NoRecorder', 'the recorder did not open')); };
    const late = setTimeout(fail, READY_MS);
    f.src = `${chrome.runtime.getURL('recorder.html')}#${key}`;
    f.allow = 'microphone; autoplay';
    f.className = 'fe-recorder';
    f.tabIndex = -1;
    f.setAttribute('aria-hidden', 'true');
    f.onload = () => {
      const port = chrome.runtime.connect({ name: `bfb-recorder:${key}` });
      port.onMessage.addListener((m: FrameSay) => {
        if (m.ready) { clearTimeout(late); ok(port); return; }
        if (m.level !== undefined) { on?.level(m.level); return; }
        if (m.ended) { on?.ended(); return; }
        const w = waiting.get(m.n!);
        waiting.delete(m.n!);
        if (m.code) w?.no(new MicError(m.code, m.message)); else w?.ok(m.value);
      });
      port.onDisconnect.addListener(() => {
        opening = null;
        f.remove();
        for (const w of waiting.values()) w.no(new MicError('NoRecorder', 'the recorder closed'));
        waiting.clear();
      });
    };
    document.body.append(f);
  });
  const ask = async <T>(what: Omit<FrameAsk, 'n'>): Promise<T> => {
    const port = await open(), n = ++seq;
    return new Promise<T>((ok, no) => { waiting.set(n, { ok: v => ok(v as T), no }); port.postMessage({ n, ...what }); });
  };
  return {
    list: () => ask<MicInfo[]>({ ask: 'list' }),
    start: (device, events) => { on = events; return ask({ ask: 'start', device }); },
    stop: () => ask<Take>({ ask: 'stop' }).finally(() => { on = null; }),
  };
}
