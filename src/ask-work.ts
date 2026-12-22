// The one line above an answer that says what the model is doing: reading,
// starting, thinking or writing, with the seconds. Once the answer has ended
// it reads "Worked 8 s" and opens to what was read, the thinking and the
// tokens.
import type { AskTurn } from './ask-history';
import { UI_ICON } from './control-icons';
import { renderMarkdown } from './markdown';
import { esc } from './utils';

/** What the question was about, for naming what was read. */
export interface WorkSubject { name: string; folder: boolean }

export const WORK_HTML = `<details class="fe-ask-work" data-empty><summary><i class="fe-ask-live"></i><span data-say>Thinking</span><span data-secs></span>${UI_ICON.next}</summary><div class="fe-ask-work-in"></div></details>`;

/** How long something took, as a person says it. */
export function tookText(ms: number): string {
  if (ms < 9950) return `${(ms / 1000).toFixed(1)} s`;
  const s = Math.round(ms / 1000);
  return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60} s`;
}

/** What went into an answer, as rows: what was read, anything the helper had to say, and the tokens. */
export function workRows(t: AskTurn, about: WorkSubject, said: string[] = []): string[] {
  const n = (v: number) => v.toLocaleString('en-US');
  const read = [about.folder ? `the list of files in ${about.name}` : about.name, ...(t.files ?? []).map(f => f.split('/').filter(Boolean).pop() ?? f)];
  return [
    ...[...new Set(read)].map(r => `Read ${r}`),
    ...said.filter(s => s && !s.startsWith('Reading ')),
    t.tokensIn || t.tokensOut ? [t.tokensIn && `${n(t.tokensIn)} tokens in`, t.tokensOut && `${n(t.tokensOut)} out`].filter(Boolean).join(', ') : '',
  ].filter(Boolean);
}

const timers = new WeakMap<HTMLElement, number>();
const parts = (turn: HTMLElement) => {
  const box = turn.querySelector<HTMLDetailsElement>('.fe-ask-work')!;
  return { box, say: box.querySelector<HTMLElement>('[data-say]')!, secs: box.querySelector<HTMLElement>('[data-secs]')!, body: box.querySelector<HTMLElement>('.fe-ask-work-in')! };
};

/** Say what is happening now. The first call starts the clock, from when the question was asked. */
export function workSay(turn: HTMLElement, state: string, since: number): void {
  const { box, say, secs } = parts(turn);
  if (say.textContent !== state) say.textContent = state;
  if (timers.has(turn)) return;
  box.classList.add('live');
  const tick = () => { const s = Math.round((Date.now() - since) / 1000); secs.textContent = s > 0 ? `${s} s` : ''; };
  tick();
  timers.set(turn, window.setInterval(tick, 1000));
}

/** Show the model's thinking inside the line, as it comes or once it is whole. */
export function workThought(turn: HTMLElement, thinking: string, done: boolean): void {
  const { box, body } = parts(turn);
  let at = body.querySelector<HTMLElement>('.fe-ask-think');
  if (!thinking) { at?.remove(); return; }
  if (!at) { at = document.createElement('div'); at.className = 'fe-ask-think'; body.append(at); }
  if (done) at.innerHTML = renderMarkdown(thinking); else at.textContent = thinking;
  delete box.dataset.empty;
}

function stopClock(turn: HTMLElement): void {
  clearInterval(timers.get(turn));
  timers.delete(turn);
  parts(turn).box.classList.remove('live');
}

/** The answer ended: say how long it took, and list what went into it. */
export function workDone(turn: HTMLElement, t: AskTurn, about: WorkSubject, said: string[] = []): void {
  stopClock(turn);
  const { box, say, secs, body } = parts(turn);
  box.hidden = !t.a;
  say.textContent = !t.ms ? 'Worked' : `${t.stopped || t.error ? 'Stopped after' : 'Worked'} ${tookText(t.ms)}`;
  secs.textContent = '';
  body.querySelector('ul')?.remove();
  body.insertAdjacentHTML('afterbegin', `<ul>${workRows(t, about, said).map(r => `<li>${esc(r)}</li>`).join('')}</ul>`);
  delete box.dataset.empty;
}

/** Nothing came, so there is nothing to say about how. */
export function workNone(turn: HTMLElement): void {
  stopClock(turn);
  parts(turn).box.hidden = true;
}
