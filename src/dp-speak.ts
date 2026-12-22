// Speak: say your answers to a decision page and it fills them in. The words
// are made on this Mac and read by the small local model, what changed is
// listed with an Undo, and nothing is ever submitted. Words no card could be
// read out of go to the notes; words that change nothing offer to.
import type { DpConfig, DpState } from './dp-form';
import { askText, asNote, changeWords, editedSince, formText, readFill, withChanges, type Change } from './dp-speak-model';
import { dpIo } from './dp-io';
import { listen, pageMic, type Hearing } from './voice-mic';
import { takeKeys } from './commands';
import { clock } from './dp-capture-cards';
import { UI_ICON } from './control-icons';
import { esc } from './utils';

/** What the page lends it. */
export interface SpeakHost {
  state(): DpState;
  /** Put these answers in and save them, as if picked by hand. */
  set(s: DpState): void;
  /** Go to a card; an empty id is the notes at the end. */
  go(id: string): void;
}

export const speakBtnHtml = (): string => `<button type="button" class="btn" id="fe-dp-speak" title="Say your answers (v)" hidden>${UI_ICON.mic}<span>Speak</span></button>`;
export const saidHtml = (): string => '<section class="card fe-dp-said" id="fe-dp-said" aria-label="What you said" hidden></section>';

/** Wire the Speak button. Returns what its key does; the button stays hidden where a page cannot listen or ask. */
export function wireSpeak(cfg: DpConfig, box: HTMLElement, host: SpeakHost): { toggle(): void; ready: boolean } {
  const btn = box.querySelector<HTMLButtonElement>('#fe-dp-speak')!, card = box.querySelector<HTMLElement>('#fe-dp-said')!;
  const fill = dpIo().fill, items = (cfg.decisions?.length ?? 0) + (cfg.sections?.length ?? 0);
  if (!fill || !items || !pageMic()) return { toggle() {}, ready: false };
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
    card.innerHTML = `${body}${said ? `<q class="fe-dp-said-words">${esc(said)}</q>` : ''}`;
  };
  const head = (words: string, undo = false, keep = false) => `<p class="fe-dp-said-head"><strong role="status">${esc(words)}</strong>${undo ? `<button type="button" class="btn" data-size="sm" data-said="undo">${UI_ICON.reset}Undo</button>` : ''}${keep ? `<button type="button" class="btn" data-size="sm" data-said="keep" title="Add your words to the notes">${UI_ICON.notes}Keep words</button>` : ''}<button type="button" class="btn" data-icon data-size="sm" data-said="close" title="Close" aria-label="Close">${UI_ICON.close}</button></p>`;

  const listHtml = (list: Change[]) => list.length ? `<ul class="fe-dp-said-list">${list.map(c => { const w = changeWords(cfg, c); return `<li><button type="button" class="row" data-go="${esc(c.id)}"><span class="fe-dp-said-item">${esc(w.item)}</span><span class="fe-dp-said-now">${w.was ? `<s>${esc(w.was)}</s> ` : ''}${c.kind === 'note' || c.kind === 'end' ? `<q>${esc(w.now)}</q>` : esc(w.now)}</span></button></li>`; }).join('')}</ul>` : '';

  let changes: Change[] = [], unread = '';
  const apply = (said: string, got: Change[] | null, why = '') => {
    // Not one card could be read out of it, so the words themselves are kept.
    changes = got ?? (cfg.notes === false ? [] : [asNote(host.state(), said)]);
    if (changes.length) host.set(withChanges(host.state(), changes));
    const n = changes.length;
    show(said, head(got ? n ? `${n} filled in` : 'Nothing to change' : why || 'Kept in the notes', n > 0, !n && cfg.notes !== false) + listHtml(changes));
    unread = n ? '' : said;
  };
  const heard = (said: string) => {
    const mine = ++round;
    dress('filling');
    show(said, head('Filling in'));
    fill(formText(cfg, host.state()), askText(cfg, said)).then(
      raw => { if (mine === round) apply(said, readFill(cfg, host.state(), raw, said)); },
      () => { if (mine === round) apply(said, null, 'The local model did not answer'); },
    ).finally(() => { if (mine === round) dress('off'); });
  };
  // Closing the card, or Esc, drops whatever is still on its way.
  const drop = () => { round++; on?.cancel(); dress('off'); shut(); };
  const undo = () => {
    const kept = editedSince(host.state(), changes);
    host.set(withChanges(host.state(), changes, true));
    changes = [];
    if (kept.length) show('', head(`Undone, ${kept.length} edited since`) + listHtml(kept)); else shut();
  };
  const start = () => {
    round++;
    freeEsc = takeKeys(e => { if (e.key !== 'Escape' || !on) return false; drop(); return true; });
    show('', `<p class="fe-dp-said-head"><strong role="status">Listening</strong><span class="fe-talk-live" aria-hidden="true"><i></i></span><span class="fe-dp-said-time"></span></p>`);
    const bar = card.querySelector<HTMLElement>('.fe-talk-live')!, time = card.querySelector<HTMLElement>('.fe-dp-said-time')!;
    on = listen({
      state: s => { dress(s); if (s === 'writing') show('', head('Writing it down')); if (s === 'off') { on = null; freeEsc(); } },
      level: (v, seconds) => { bar.style.setProperty('--lv', String(Math.sqrt(v))); time.textContent = clock(seconds); },
      words: heard,
      failed: why => show('', head(why)),
    });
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
  return { toggle, ready: true };
}
