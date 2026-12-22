// Speak to a part of bfb: say what should change, and it changes. The page
// lends its fields and a way to fill them; the words are made and read by the
// models on this Mac, and a card lists each change with an Undo.
import { macEars, type SayField, type SayFills } from './ears';
import { errorText } from './errors';
import { hideChanged, showChanged } from './changed-card';
import { listenInto, saidHead, saidWords, type SaidRow } from './said-card';
import { pageMic, type Hearing } from './voice-mic';
import { takeKeys } from './commands';
import { UI_ICON } from './control-icons';

export interface SpeakPlace {
  /** The button, found anew each time: the row it stands in may be drawn again. */
  button(): HTMLElement | null;
  card: HTMLElement;
  tip: string;
  fields(): SayField[];
  put(fills: SayFills['fills']): Promise<{ rows: SaidRow[]; undo(): Promise<SaidRow[]> }>;
  go?(id: string): void;
}
export interface SpeakInto {
  toggle(): void;
  /** Drop what is on its way, and the card. */
  close(): void;
  /** Dress the button again after its row was drawn. */
  paint(): void;
}

/** Whether this page has a microphone to speak into. */
export const canSpeak = (): boolean => !!pageMic();

export function speakInto(p: SpeakPlace): SpeakInto {
  let on: Hearing | null = null, freeEsc = () => {}, round = 0, state = 'off';
  const paint = () => {
    const b = p.button();
    if (!b) return;
    const live = state === 'listening', label = b.querySelector('span');
    b.dataset.state = state;
    b.querySelector('svg')!.outerHTML = live ? UI_ICON.stop : UI_ICON.mic;
    if (label) label.textContent = live ? 'Stop' : 'Speak';
    b.title = live ? 'Stop and fill in' : p.tip;
    b.setAttribute('aria-label', live ? 'Stop' : 'Speak');
    b.setAttribute('aria-busy', String(state !== 'off' && !live));
  };
  const dress = (s: string) => { state = s; paint(); };
  const close = () => { round++; on?.cancel(); dress('off'); hideChanged(p.card); };
  const say = (words: string, said = '') => showChanged(p.card, { words, rows: [], spare: said, acts: ['again'], act });
  const heard = async (said: string) => {
    const mine = ++round, fields = p.fields();
    dress('filling');
    p.card.innerHTML = saidHead('Filling in') + saidWords(said);
    try {
      const got = await macEars.fill(fields, said);
      if (mine !== round) return;
      const { rows, undo } = await p.put(got.fills);
      if (mine !== round) return;
      if (rows.length) showChanged(p.card, { words: `${rows.length} changed`, rows, undo, go: p.go, spare: got.left, heard: said, acts: ['again'], act });
      else say('Nothing to change', said);
    } catch (e) { if (mine === round) say(errorText(e, 'Filling in'), said); }
    if (mine === round) dress('off');
  };
  const start = () => {
    round++;
    // While the words are on their way, the card's own Close is the way out.
    p.card.hidden = false;
    p.card.onclick = e => { const a = (e.target as Element).closest<HTMLElement>('[data-said]')?.dataset.said; if (a === 'stop') on?.stop(); else if (a === 'close') close(); };
    freeEsc = takeKeys(e => { if (e.key !== 'Escape' || !on) return false; close(); return true; });
    on = listenInto(p.card, {
      state: s => { dress(s); if (s === 'off') { on = null; freeEsc(); } },
      words: said => void heard(said),
      failed: why => say(why),
    }, ['stop', 'close'], {});
  };
  const toggle = () => { if (on) on.stop(); else if (state === 'off') start(); };
  function act(a: string): void { if (a === 'again') toggle(); }
  return { toggle, close, paint };
}
