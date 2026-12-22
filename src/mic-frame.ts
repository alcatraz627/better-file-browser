// This side of the extension's recorder (recorder.ts): puts it somewhere it can
// record when it is first needed, and asks it over a private port. On a file://
// page that is a frame. A website may forbid the microphone to everything in its
// pages, so there it is a page of the extension that Chrome keeps out of sight.
import { MicError, type Mic, type MicEvents, type MicInfo, type Take } from './mic';

export interface FrameAsk { n: number; ask: 'list' | 'start' | 'stop'; device?: string }
export interface FrameSay { n?: number; value?: unknown; code?: string; message?: string; level?: number; ended?: boolean; ready?: boolean }

const READY_MS = 5000;

/** Where the recorder goes: put there, named by a key only this side knows, and taken away again. */
interface Place { put(url: string): Promise<void>; away(): void }

const frame = (): Place => {
  let f: HTMLIFrameElement;
  return {
    put: url => new Promise(ok => {
      f = document.createElement('iframe');
      f.src = url;
      f.allow = 'microphone; autoplay';
      f.className = 'fe-recorder';
      f.tabIndex = -1;
      f.setAttribute('aria-hidden', 'true');
      f.onload = () => ok();
      document.body.append(f);
    }),
    away: () => f.remove(),
  };
};
const unseen = (): Place => ({
  // Chrome keeps one such page at a time, and one left behind by a closed tab is in the way.
  async put(url) {
    await chrome.offscreen.closeDocument().catch(() => { /* there was none */ });
    await chrome.offscreen.createDocument({ url, reasons: ['USER_MEDIA' as chrome.offscreen.Reason], justification: 'Hear what you say to fill in a form' });
  },
  away: () => void chrome.offscreen.closeDocument().catch(() => { /* already gone */ }),
});

/** The recorder in a frame of this page. */
export const frameMic = (): Mic => recorderAt(frame());
/** The recorder outside the page, for one of the extension's own frames on a site that forbids the microphone. Chrome cannot ask for it there. */
export function unseenMic(): Mic {
  const mic = recorderAt(unseen());
  return { ...mic, start: (device, on) => mic.start(device, on).catch((e: MicError) => { throw e.code === 'NotAllowedError' ? new MicError('NoAsk') : e; }) };
}

function recorderAt(place: Place): Mic {
  let on: MicEvents | null = null, seq = 0;
  let opening: Promise<chrome.runtime.Port> | null = null;
  const waiting = new Map<number, { ok(v: unknown): void; no(e: MicError): void }>();

  const open = () => opening ??= new Promise<chrome.runtime.Port>((ok, no) => {
    const key = crypto.randomUUID();
    const fail = () => { clearTimeout(late); opening = null; place.away(); no(new MicError('NoRecorder', 'the recorder did not open')); };
    const late = setTimeout(fail, READY_MS);
    place.put(`${chrome.runtime.getURL('recorder.html')}#${key}`).then(() => {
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
        place.away();
        for (const w of waiting.values()) w.no(new MicError('NoRecorder', 'the recorder closed'));
        waiting.clear();
      });
    }).catch(fail);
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
