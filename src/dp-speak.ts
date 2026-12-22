// Speak: say your answers to a decision page and it fills them in. The words
// are made and read by lm on this Mac, what changed is listed with an Undo,
// and nothing is ever submitted. Words that fit no card go to the notes; words
// that change nothing offer to.
import type { DpConfig, DpState } from './dp-form';
import { asNote, changeWords, editedSince, readFills, speakFields, withChanges, type Change } from './dp-speak-model';
import { dpIo } from './dp-io';
import { pageMic, type Hearing } from './voice-mic';
import { listenInto, saidHead, saidList, saidWords, type SaidAct } from './said-card';
import { takeKeys } from './commands';
import { UI_ICON } from './control-icons';

/** What the page lends it. */
export interface SpeakHost {
  state(): DpState;
  /** Put these answers in and save them, as if picked by hand. */
  set(s: DpState): void;
  /** Go to a card; an empty id is the notes at the end. */
  go(id: string): void;
  /** The card being read. */
  at(): string;
  toast(words: string): void;
}

export const speakBtnHtml = (): string => `<button type="button" class="btn" id="fe-dp-speak" title="Say your answers (v)" hidden>${UI_ICON.mic}<span>Speak</span></button>`;
export const saidHtml = (): string => '<section class="card fe-dp-said" id="fe-dp-said" aria-label="What you said" hidden></section>';

/** Wire the Speak button. Returns what its key does, which says why where the button is hidden because nothing can be said. */
export function wireSpeak(cfg: DpConfig, box: HTMLElement, host: SpeakHost): { toggle(): void } {
  const btn = box.querySelector<HTMLButtonElement>('#fe-dp-speak')!, card = box.querySelector<HTMLElement>('#fe-dp-said')!;
  const { ears } = dpIo(), items = (cfg.decisions?.length ?? 0) + (cfg.sections?.length ?? 0);
  if (!items || !pageMic()) return { toggle: () => host.toast(items ? 'This address cannot use the microphone' : 'Nothing here to answer') };
  btn.hidden = false;
  let on: Hearing | null = null, freeEsc = () => {}, round = 0;

  const dress = (s: 'off' | 'starting' | 'listening' | 'writing' | 'filling') => {
    btn.dataset.state = s;
    btn.innerHTML = `${s === 'listening' ? UI_ICON.stop : UI_ICON.mic}<span>${s === 'listening' ? 'Stop' : 'Speak'}</span>`;
    btn.setAttribute('aria-busy', String(s === 'writing' || s === 'filling' || s === 'starting'));
    btn.title = s === 'listening' ? 'Stop and fill in (v)' : 'Say your answers (v)';
  };
  const shut = () => { card.hidden = true; card.innerHTML = ''; };
  const show = (said: string, body: string) => {
    card.hidden = false;
    card.innerHTML = body + saidWords(said);
  };
  const listHtml = (list: Change[]) => saidList(list.map(c => ({ id: c.id, ...changeWords(cfg, c), quoted: c.kind === 'note' || c.kind === 'end' })));

  let changes: Change[] = [], unread = '';
  const apply = (said: string, got: Change[] | null, why = '') => {
    // Nothing could read it, so the words themselves are kept.
    changes = got ?? (cfg.notes === false ? [] : [asNote(host.state(), said)]);
    if (changes.length) host.set(withChanges(host.state(), changes));
    const n = changes.length, acts: SaidAct[] = n ? ['undo'] : cfg.notes !== false ? ['keep'] : [];
    show(said, saidHead(got ? n ? `${n} filled in` : 'Nothing to change' : why || 'Kept in the notes', acts) + listHtml(changes));
    unread = n ? '' : said;
  };
  const heard = (said: string) => {
    const mine = ++round;
    dress('filling');
    show(said, saidHead('Filling in'));
    ears.fill(speakFields(cfg, host.state(), host.at()), said).then(
      got => { if (mine === round) apply(said, readFills(cfg, host.state(), got)); },
      () => { if (mine === round) apply(said, null, 'The local model did not answer'); },
    ).finally(() => { if (mine === round) dress('off'); });
  };
  // Closing the card, or Esc, drops whatever is still on its way.
  const drop = () => { round++; on?.cancel(); dress('off'); shut(); };
  const undo = () => {
    const kept = editedSince(host.state(), changes);
    host.set(withChanges(host.state(), changes, true));
    changes = [];
    if (kept.length) show('', saidHead(`Undone, ${kept.length} edited since`) + listHtml(kept)); else shut();
  };
  const start = () => {
    round++;
    freeEsc = takeKeys(e => { if (e.key !== 'Escape' || !on) return false; drop(); return true; });
    card.hidden = false;
    on = listenInto(card, {
      state: s => { dress(s); if (s === 'off') { on = null; freeEsc(); } },
      words: heard,
      failed: why => show('', saidHead(why)),
    }, [], { ears });
  };
  const toggle = () => { if (on) on.stop(); else if (btn.getAttribute('aria-busy') !== 'true') start(); };

  btn.addEventListener('click', toggle);
  card.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('button');
    if (b?.dataset.said === 'close') drop();
    else if (b?.dataset.said === 'undo') undo();
    else if (b?.dataset.said === 'keep') apply(unread, null);
    else if (b && 'go' in b.dataset) host.go(b.dataset.go!);
  });
  dress('off');
  return { toggle };
}
