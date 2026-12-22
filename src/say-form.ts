// Say what goes in a website's form. This is a page of the extension in a frame
// over the site, so the recording and the words said never reach the site: it
// is given only the values that go in its fields. The words are made and read
// by the models on this Mac, every change is listed with an Undo, and nothing
// is ever submitted.
//
// It listens only for bfb's own script on the page, which is the only one that
// can open the port named with this frame's key. A site that puts this page in
// a frame of its own gets a blank one.
import { loadKv } from './kv';
import { errorText } from './errors';
import { frameLook } from './frame-look';
import { listenInto, saidHead, saidList, saidWords, type SaidAct } from './said-card';
import { SAY_PORT, type FromFrame, type ToFrame } from './say-wire';
import { localMic, type Mic } from './mic';
import { unseenMic } from './mic-frame';
import type { Hearing } from './voice-mic';
import { notes } from './notes';

const key = location.hash.slice(1);

/** The microphone here, or outside the page where the site forbids it to everything it shows. */
function micHere(): Mic {
  const rules = (document as { featurePolicy?: { allowsFeature(name: string): boolean } }).featurePolicy;
  return rules && !rules.allowsFeature('microphone') ? unseenMic() : localMic();
}

/** Draw the card, and return what answers the page's side. */
function start(port: chrome.runtime.Port): (m: ToFrame) => void {
  const { fe, dress } = frameLook('<section class="fe-dp-said" aria-label="Speak into this form"></section>', '.fe-dp-said{margin:0;padding:var(--sp-4) var(--sp-5)}');
  const card = fe.querySelector<HTMLElement>('.fe-dp-said')!;
  const tell = (m: FromFrame) => { try { port.postMessage(m); } catch { /* the page has gone */ } };
  let mic: Mic | null = null, on: Hearing | null = null, busy = false, round = 0, said = '', left = '';
  new ResizeObserver(() => tell({ k: 'size', h: Math.ceil(card.getBoundingClientRect().height) })).observe(card);

  const show = (words: string, acts: SaidAct[] = [], body = '', quote = said) => { card.innerHTML = saidHead(words, acts) + body + saidWords(quote); };
  const stopped = (why: string) => { busy = false; show(why, said ? ['copy', 'again'] : ['again']); };
  const listenNow = () => {
    round++;
    said = left = '';
    on = listenInto(card, {
      state: s => { busy = s === 'starting' || s === 'writing'; if (s === 'off') on = null; },
      words: text => { said = text; busy = true; show('Filling in'); tell({ k: 'read', n: ++round }); },
      failed: stopped,
    }, ['stop', 'close'], mic ??= micHere(), () => notes.hearWarm(true));
  };
  const toggle = () => { if (on) on.stop(); else if (!busy) listenNow(); };
  const close = () => { round++; on?.cancel(); tell({ k: 'close' }); };

  const hear = (m: ToFrame) => {
    if (m.k === 'dark') dress(m.dark);
    else if (m.k === 'toggle') toggle();
    else if (m.k === 'undone') { if (m.rows.length) show(`Undone, ${m.rows.length} edited since`, ['again'], saidList(m.rows), ''); else show('Undone', ['again'], '', ''); }
    else if (m.n !== round) return;
    else if (m.k === 'fields') {
      if (!m.fields.length) { stopped('No form here'); return; }
      notes.hearForm(m.fields, said).then(
        got => { if (m.n === round) { left = got.left; tell({ k: 'fill', n: round, fills: got.fills }); } },
        e => { if (m.n === round) stopped(errorText(e, 'Filling in')); },
      );
    } else if (m.k === 'filled') {
      busy = false;
      const n = m.rows.length;
      // With some of it used, only the words that found no field are worth showing again.
      const spare = n ? left : said;
      said = spare;
      show(n ? `${n} filled in` : 'Nothing to fill in', [...(n ? ['undo' as const] : []), ...(spare ? ['copy' as const] : []), 'again'], saidList(m.rows) + (n && spare ? '<p class="fe-said-spare">No field for</p>' : ''), spare);
    }
  };
  card.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('button');
    const act = b?.dataset.said as SaidAct | undefined;
    if (act === 'close') close();
    else if (act === 'stop' || act === 'again') toggle();
    else if (act === 'undo') tell({ k: 'undo' });
    else if (act === 'copy') void navigator.clipboard.writeText(said).then(() => { b!.lastChild!.textContent = 'Copied'; }, () => { b!.lastChild!.textContent = 'Could not copy'; });
    else if (b && 'go' in b.dataset) tell({ k: 'go', id: b.dataset.go! });
  });
  // On the key's release, as the find box does: closing takes this page away, and the press has to end somewhere.
  addEventListener('keyup', e => { if (e.key === 'Escape') close(); });
  port.onDisconnect.addListener(() => { round++; on?.cancel(); });
  return hear;
}

const ready = loadKv().catch(() => { /* the usual look and microphone are used */ });
chrome.runtime.onConnect.addListener(port => {
  if (!key || port.name !== SAY_PORT + key || port.sender?.id !== chrome.runtime.id) return;
  // Nothing said before the settings are read is lost: each message waits for the card.
  const card = ready.then(() => start(port));
  port.onMessage.addListener((m: ToFrame) => void card.then(hear => hear(m)));
});
