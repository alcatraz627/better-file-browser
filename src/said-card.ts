// What was said and what it filled in, as a card: listening with a level and a
// clock, then the changes with an Undo and the words. A decision page's Speak
// and the one for a website's form both draw it from here.
import { clock } from './dp-capture-cards';
import { UI_ICON } from './control-icons';
import { listen, type Hearing, type Listening, type ListenWith } from './voice-mic';
import { esc } from './utils';

export type SaidAct = 'undo' | 'keep' | 'copy' | 'again' | 'stop' | 'close';
const ACT: Record<SaidAct, { icon: string; label: string; tip?: string; bare?: true }> = {
  undo: { icon: UI_ICON.reset, label: 'Undo' },
  keep: { icon: UI_ICON.notes, label: 'Keep words', tip: 'Add your words to the notes' },
  copy: { icon: UI_ICON.copy, label: 'Copy words' },
  again: { icon: UI_ICON.mic, label: 'Speak' },
  stop: { icon: UI_ICON.stop, label: 'Stop' },
  close: { icon: UI_ICON.close, label: 'Close', bare: true },
};
const actHtml = (a: SaidAct): string => {
  const { icon, label, tip, bare } = ACT[a];
  return `<button type="button" class="btn"${bare ? ' data-icon' : ''} data-size="sm" data-said="${a}"${bare || tip ? ` title="${tip ?? label}"` : ''}${bare ? ` aria-label="${label}"` : ''}>${icon}${bare ? '' : label}</button>`;
};

/** The card's top line: a few words on how it stands, then what can be done about it. */
export const saidHead = (words: string, acts: SaidAct[] = []): string =>
  `<p class="fe-dp-said-head"><strong role="status">${esc(words)}</strong>${[...acts, 'close' as const].map(actHtml).join('')}</p>`;
/** Put the words on the clipboard; the button says how it went. */
export const copySaid = (b: HTMLElement, words: string): void => {
  const say = (t: string) => () => { b.lastChild!.textContent = t; };
  void navigator.clipboard.writeText(words).then(say('Copied'), say('Could not copy'));
};
export const saidWords = (said: string): string => said ? `<q class="fe-dp-said-words">${esc(said)}</q>` : '';

/** One change: where it is, what was there, and what is there now. */
export interface SaidRow { id: string; item: string; was: string; now: string; quoted?: boolean }
export const saidList = (rows: SaidRow[]): string => rows.length ? `<ul class="fe-dp-said-list">${rows.map(r =>
  `<li><button type="button" class="row" data-go="${esc(r.id)}"><span class="fe-dp-said-item">${esc(r.item)}</span><span class="fe-dp-said-now">${r.was ? `<s>${esc(r.was)}</s> ` : ''}${r.quoted ? `<q>${esc(r.now)}</q>` : esc(r.now)}</span></button></li>`).join('')}</ul>` : '';

/** Listen, with the card showing that it hears. `acts` are the buttons beside the clock. */
export function listenInto(card: HTMLElement, to: { state(s: Listening): void; words(said: string): void; failed(why: string): void }, acts: SaidAct[], how: ListenWith): Hearing {
  card.innerHTML = `<p class="fe-dp-said-head"><strong role="status">Listening</strong><span class="fe-talk-live" aria-hidden="true"><i></i></span><span class="fe-dp-said-time"></span>${acts.map(actHtml).join('')}</p>`;
  const bar = card.querySelector<HTMLElement>('.fe-talk-live')!, time = card.querySelector<HTMLElement>('.fe-dp-said-time')!;
  return listen({
    state: s => { if (s === 'writing') card.innerHTML = saidHead('Writing it down'); to.state(s); },
    level: (v, seconds) => { bar.style.setProperty('--lv', String(Math.sqrt(v))); time.textContent = clock(seconds); },
    words: to.words,
    failed: to.failed,
  }, { form: true, ...how });
}
