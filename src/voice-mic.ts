// Listening to the person and handing back what they said. Everything in bfb
// that takes a voice goes through here: the microphone they picked, the words
// for a microphone that will not work, and one listening at a time on a page.
// The words are made on this Mac (native/hear.py); nothing said is sent on.
import { localMic, type Mic } from './mic';
import { frameMic } from './mic-frame';
import { macEars, type Ears } from './ears';
import { textPref } from './storage';
import { errorText } from './errors';

/** The microphone picked by hand, on this device; empty means the usual one. */
export const micPref = textPref('bfb-dp-mic-v1', '');

// What stopped the microphone, by the browser's own name for it.
const MIC_WORDS: Record<string, string> = {
  NotAllowedError: 'Microphone blocked. Allow it when Chrome asks, and for Chrome in macOS Settings, Privacy, Microphone.',
  NoAsk: 'This site blocks the microphone. Press Talk in bfb once to allow it.',
  NotFoundError: 'No microphone found.',
  Busy: 'Already recording on this page.',
  NotReadableError: 'The microphone is in use by another app.',
};
export const micWords = (e: unknown, doing = 'Recording'): string => MIC_WORDS[(e as { code?: string })?.code ?? ''] ?? errorText(e, doing);

let mic: Mic | null | undefined;
/** The microphone this page can use: the extension's recorder on file://, the browser's own where the address is safe enough, else none. */
export const pageMic = (): Mic | null => mic ??= location.protocol === 'file:' ? frameMic() : navigator.mediaDevices && 'MediaRecorder' in window ? localMic() : null;

export type Listening = 'starting' | 'listening' | 'writing' | 'off';
export interface Listener {
  state(s: Listening): void;
  /** How loud it is, 0 to 1, and how long it has listened. */
  level(v: number, seconds: number): void;
  words(text: string): void;
  failed(why: string): void;
}
export interface Hearing { stop(): void; cancel(): void }
/** Another microphone or other ears than the page's usual ones, and whether the words are for a form. */
export interface ListenWith { mic?: Mic | null; ears?: Ears; form?: boolean }

let current: Hearing | null = null;
/** Whether something on this page is listening or writing down what it heard. */
export const isHearing = (): boolean => !!current;

/** Listen until told to stop, then hand over the words. Starting again elsewhere drops the one before. */
export function listen(to: Listener, { mic: m = pageMic(), ears = macEars, form = false }: ListenWith = {}): Hearing {
  current?.cancel();
  let dropped = false, stopAsked = false, live = false, from = 0;
  const end = () => { if (current === me) current = null; to.state('off'); };
  const finish = async () => {
    live = false;
    to.state('writing');
    try {
      const take = await m!.stop();
      if (dropped) return;
      const text = await ears.hear(take.base64, take.mime);
      if (dropped) return;
      end();
      if (text) to.words(text); else to.failed('Nothing heard');
    } catch (e) { if (!dropped) { end(); to.failed(micWords(e, 'Listening')); } }
  };
  const me: Hearing = {
    stop() { if (live) void finish(); else stopAsked = true; },
    cancel() {
      if (dropped) return;
      dropped = true;
      if (live) { live = false; void m?.stop().catch(() => { /* already gone */ }); }
      end();
    },
  };
  current = me;
  if (!m) { end(); to.failed('This page cannot use a microphone.'); return me; }
  to.state('starting');
  // The model loads while they talk, so the words come soon after they stop.
  void ears.warm(form).catch(() => { /* it loads on the first words instead */ });
  m.start(micPref.get(), {
    level: v => { if (live) to.level(v, (performance.now() - from) / 1000); },
    ended: () => { if (live) void finish(); },
  }).then(() => {
    if (dropped) { void m.stop().catch(() => { /* already gone */ }); return; }
    live = true;
    from = performance.now();
    to.state('listening');
    if (stopAsked) void finish();
  }, e => { if (!dropped) { end(); to.failed(micWords(e, 'Listening')); } });
  return me;
}
