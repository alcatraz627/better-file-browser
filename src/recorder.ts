// The recorder a decision page uses on file://. It is a page of the extension
// in a frame nobody sees, because Chrome then asks for the microphone once for
// Better File Browser and remembers it, where a file:// page of its own would
// be asked about each time.
//
// Any file on the disk can put this page in a frame, so it never listens to the
// page around it: it records only for bfb's own script in the same tab, which
// is the only one that can open the port named with this frame's key.
import { localMic, micError } from './mic';
import type { FrameAsk, FrameSay } from './mic-frame';

const key = location.hash.slice(1);
chrome.runtime.onConnect.addListener(port => {
  if (!key || port.name !== `bfb-recorder:${key}` || port.sender?.id !== chrome.runtime.id || !port.sender.tab?.url?.startsWith('file://')) return;
  const mic = localMic();
  const say = (m: FrameSay) => { try { port.postMessage(m); } catch { /* the page has gone */ } };
  const answer = (n: number, work: Promise<unknown>) => void work.then(value => say({ n, value }), e => say({ n, code: e?.code ?? micError(e).code, message: String(e?.message ?? '') }));
  port.onMessage.addListener((m: FrameAsk) => {
    if (m.ask === 'list') answer(m.n, mic.list());
    else if (m.ask === 'start') answer(m.n, mic.start(m.device ?? '', { level: v => say({ level: v }), ended: () => say({ ended: true }) }));
    else if (m.ask === 'stop') answer(m.n, mic.stop());
  });
  port.onDisconnect.addListener(() => void mic.stop().catch(() => { /* nothing was being recorded */ }));
  say({ ready: true });
});
