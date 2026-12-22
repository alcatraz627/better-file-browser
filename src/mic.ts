// Recording a voice in the browser: one take at a time, in the encoding the
// browser records, with the microphone's name and how loud it is hearing.
// Used where the page itself may use the microphone, and by the extension's
// own recorder frame (recorder.ts), which bfb's file:// pages talk to.

export interface MicInfo { id: string; name: string }
export interface Take { base64: string; mime: string; bytes: number; seconds: number; mic: string }
/** `level` is 0 to 1, about ten times a second; `ended` means the microphone went away mid-take. */
export interface MicEvents { level(v: number): void; ended(): void }
export interface Mic {
  /** The microphones there are. Their names are empty until the microphone has been allowed once. */
  list(): Promise<MicInfo[]>;
  /** Resolves once sound is being kept. Rejects with the browser's own error name in `code`. */
  start(device: string, on: MicEvents): Promise<{ mic: string; mics: MicInfo[] }>;
  stop(): Promise<Take>;
}

const KINDS = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'];
const VOICE_BITS = 96_000;

/** A file's bytes as base64, which is how they travel to the Mac's helper. */
export const toBase64 = (b: Blob): Promise<string> => new Promise((res, rej) => {
  const r = new FileReader();
  r.onload = () => res(String(r.result).split(',')[1] ?? '');
  r.onerror = () => rej(r.error);
  r.readAsDataURL(b);
});

export class MicError extends Error { constructor(readonly code: string, message = '') { super(message || code); } }
export const micError = (e: unknown): MicError => new MicError((e as DOMException)?.name || 'Error', (e as Error)?.message);

export const list = async (): Promise<MicInfo[]> =>
  (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput' && d.label).map(d => ({ id: d.deviceId, name: d.label }));

/** Report how loud the stream is until told to stop. Without an audio clock there is simply no level. */
function meter(stream: MediaStream, level: (v: number) => void): () => void {
  const ctx = new AudioContext(), ear = ctx.createAnalyser();
  ctx.createMediaStreamSource(stream).connect(ear);
  void ctx.resume().catch(() => {});
  const wave = new Float32Array(ear.fftSize);
  const t = setInterval(() => {
    if (ctx.state !== 'running') return;
    ear.getFloatTimeDomainData(wave);
    level(Math.min(1, wave.reduce((m, v) => Math.max(m, Math.abs(v)), 0)));
  }, 100);
  return () => { clearInterval(t); void ctx.close().catch(() => {}); };
}

export function localMic(): Mic {
  let now: { rec: MediaRecorder; stream: MediaStream; parts: Blob[]; from: number; mic: string; quiet: () => void } | null = null;
  return {
    list,
    async start(device, on) {
      if (now) throw new MicError('Busy');
      let stream: MediaStream;
      // The chosen microphone may be unplugged; the browser then takes another, and the page shows which.
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: device ? { deviceId: { ideal: device } } : true }); } catch (e) { throw micError(e); }
      const track = stream.getAudioTracks()[0], parts: Blob[] = [];
      const rec = new MediaRecorder(stream, { mimeType: KINDS.find(k => MediaRecorder.isTypeSupported(k)), audioBitsPerSecond: VOICE_BITS });
      rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
      const going = new Promise<void>(res => { rec.onstart = () => res(); });
      rec.start(1000);
      await going;
      now = { rec, stream, parts, from: performance.now(), mic: track.label, quiet: meter(stream, on.level) };
      track.onended = () => on.ended();
      return { mic: track.label, mics: await list() };
    },
    async stop() {
      const t = now;
      now = null;
      if (!t) throw new MicError('NotRecording');
      const seconds = (performance.now() - t.from) / 1000;
      if (t.rec.state !== 'inactive') await new Promise<void>(res => { t.rec.onstop = () => res(); t.rec.stop(); });
      t.quiet();
      t.stream.getTracks().forEach(x => x.stop());
      const blob = new Blob(t.parts, { type: t.rec.mimeType });
      return { base64: await toBase64(blob), mime: t.rec.mimeType, bytes: blob.size, seconds, mic: t.mic };
    },
  };
}
