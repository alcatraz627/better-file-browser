// Answers as they come: streamed into the turn that asked, left to finish in the
// background when another chat is opened, and filed into their chats when they
// ended while no page watched.
import type { App } from './app';
import { saveAllowed } from './ask-edit-card';
import { addTurn, chatsFor, endedTurn, turnMeta, type AskChat, type AskTurn } from './ask-history';
import type { AskModel } from './ask-model';
import { NOTHING_SAID, type ChatNow, type ChatView } from './ask-turns';
import { UI_ICON } from './control-icons';
import { kvFlush } from './kv';
import { llmAttach, llmFiled, llmOrphans, llmRunning, type Answer, type FinishedAnswer, type LlmCallbacks } from './llm';
import { riseIn } from './motion';
import { notes } from './notes';
import { onPhone } from './phone';
import { esc } from './utils';

/** The images read for an answer, folded away once there are several. */
function readHtml(steps: string[]): string {
  const read = steps.map(s => esc(s.replace(/^Reading/, 'Read')));
  return read.length === 1 ? `<div class="fe-ask-step fe-ask-work">${UI_ICON.image}<span>${read[0]}</span></div>`
    : read.length ? `<details class="fe-ask-think fe-ask-work"><summary>${UI_ICON.image}<span>Read ${read.length} images</span></summary><div class="fe-md">${read.map(s => `<p>${s}</p>`).join('')}</div></details>` : '';
}

export interface RunHost {
  models: AskModel;
  chatChanged(): void;
  giveBack(t: Pick<AskTurn, 'q' | 'intent'>): void;
  openChat(c: AskChat): void;
  /** Whether the person has opened no chat or list of their own, so a finished answer may be shown. */
  idle(): boolean;
}
export type AskRuns = ReturnType<typeof askRuns>;

export function askRuns(app: App, now: ChatNow, thread: HTMLElement, view: ChatView, o: RunHost) {
  const { turnEl, turnData, asks, paint, paintError } = view, { chatChanged, giveBack, openChat } = o, { showStop } = o.models;
  // One answer as it streams into its turn, whether it was just asked or is a
  // background answer this page picked up again (`resume` replays what it had).
  function run(turn: HTMLElement, base: Omit<AskTurn, 'a' | 'ms'>, chat: { subject: string; id: string }, jobId: string, begin: (cb: LlmCallbacks, resume: { replay: (text: string, steps: string[]) => void; gone: () => void }) => Answer): void {
    const out = turn.querySelector<HTMLElement>('.fe-ask-a')!;
    const meta = turn.querySelector<HTMLElement>('.fe-ask-meta')!;
    const started = base.at;
    const save = (t: AskTurn) => {
      turnData.set(turn, t);
      // The chat on screen may be another one by now; the answer goes to the one it was asked in.
      if (chat.subject === now.key && chat.id === now.chatId) {
        const at = now.turns.findIndex(x => x.at === t.at && x.q === t.q);
        if (at < 0) now.turns.push(t); else now.turns[at] = t;
      }
      addTurn(chat.subject, chat.id, t);
      filed([jobId]);
      chatChanged();
    };
    const steps: string[] = [];
    const showSteps = () => { if (!full) out.innerHTML = steps.map((x, i) => `<div class="fe-ask-step">${UI_ICON.image}<span>${esc(x)}…</span>${i === steps.length - 1 ? '<i class="fe-ask-live"></i>' : ''}</div>`).join(''); };
    let full = '';
    let frame = 0;
    // Some models send nothing until they finish, so the wait shows it is alive.
    const waiting = window.setInterval(() => { if (full) return; const s = `${Math.round((Date.now() - started) / 1000)}s`, wait = out.querySelector('.fe-ask-wait > span'); if (wait) wait.textContent = `Thinking… ${s}`; else meta.textContent = s; }, 1000);
    const own: { cancel: () => void; leave: () => void } = { cancel: () => {}, leave: () => {} };
    const done = () => { clearInterval(waiting); if (!full) meta.textContent = ''; cancelAnimationFrame(frame); if (now.cancel === own.cancel) { now.cancel = now.leave = null; showStop(false); } };
    // Stopping ends the answer: the button returns to Ask and what arrived is
    // kept, marked as stopped. Opening another chat only leaves it, and the
    // background worker finishes it.
    let over = false;
    const stopped = () => {
      if (over) return;
      over = true; done();
      if (!full.trim()) { out.textContent = NOTHING_SAID; save({ ...base, a: '', ms: Date.now() - started, stopped: true }); return; }
      paint(turn, full, true);
      const t: AskTurn = { ...base, a: full, ms: Date.now() - started, stopped: true };
      meta.textContent = turnMeta(t);
      save(t);
    };
    const answer = begin(
      {
        // Reading an image takes a while; each one shows as a step until the answer starts.
        onStep: s => { steps.push(s); showSteps(); },
        // At most one paint per frame, however fast the text arrives.
        onChunk: t => {
          if (!full) meta.textContent = '';
          full += t;
          // A selection inside the answer would vanish on repaint, so the text waits until it is let go.
          const s = getSelection();
          if (s && !s.isCollapsed && out.contains(s.anchorNode)) return;
          frame ||= requestAnimationFrame(() => { frame = 0; paint(turn, full, false); });
        },
        onDone: info => {
          over = true; done();
          if (!full.trim()) { paintError(turn, 'empty', ''); save({ ...base, a: '', ms: info.ms, model: info.model || base.model, error: 'empty' }); return; }
          const t: AskTurn = { ...base, a: full, model: info.model || base.model, ms: info.ms, tokensIn: info.tokensIn, tokensOut: info.tokensOut, ...(info.truncated ? { cut: true } : {}) };
          turnData.set(turn, t); paint(turn, full, true);
          out.insertAdjacentHTML('afterbegin', readHtml(steps));
          meta.textContent = turnMeta(t, info.truncated); riseIn(meta);
          save(t);
          if (base.offers && app.settings.askEdits !== 'off') void saveAllowed(out);
        },
        onError: (code, message) => {
          if (code === 'cancelled') { stopped(); return; }
          over = true; done();
          o.models.recheck();   // the light beside the model's name must not go on saying Ready
          // What had arrived stays on screen and in the chat, with the failure under it.
          const kept = !!full.trim();
          // A question that got no answer at all goes back in the box, so it is not typed again.
          if (!kept) giveBack(base);
          if (kept) paint(turn, full, true);
          paintError(turn, code, message, kept);
          save({ ...base, a: full, ms: Date.now() - started, error: code });
        },
      },
      {
        replay: (text, had) => { steps.push(...had); full = text; if (full) paint(turn, full, false); else showSteps(); },
        // It ended between the check and the pick-up; it is parked, so file it and show the chat.
        gone: () => { over = true; done(); void settleOrphans().then(() => { const c = chatsFor(now.key).find(x => x.id === now.chatId); if (c) openChat(c); }); },
      });
    // A question refused at once is already over.
    if (over) return;
    own.cancel = now.cancel = () => { answer.stop(); stopped(); };
    own.leave = now.leave = () => { if (over) return; over = true; done(); answer.leave(); watchAway(); };
    showStop(true);
  }

  // Answers that finished after their page had gone are filed into their chats.
  async function settleOrphans(): Promise<void> {
    const done = fileAnswers(await llmOrphans());
    if (done.length) { filed(done); chatChanged(); }
  }
  // So are answers asked for with `zbfb ask`. The helper that holds them takes a moment to start, so nothing waits for
  // this. The newest is shown unless the person has opened a chat or the list meanwhile.
  async function settleTyped(): Promise<void> {
    if (onPhone()) return;
    const list = await notes.terminalAsks({ localOnly: app.settings.localOnly === true }).catch(() => []);
    const done = fileAnswers(list);
    if (!done.length) return;
    chatChanged();
    if (await kvFlush()) notes.terminalAsks({ filed: done }).catch(() => { /* filed again next time, which adds nothing */ });
    const last = chatsFor(now.key)[0];
    if (o.idle() && last && list.some(o => o.job.chatId === last.id)) openChat(last);
  }
  function fileAnswers(list: FinishedAnswer[]): string[] {
    const done: string[] = [];
    // One answer that cannot be filed must not cost the rest.
    for (const o of list) {
      try { addTurn(o.job.subject, o.job.chatId, endedTurn(o.job.turn as Omit<AskTurn, 'a' | 'ms'>, o.text, o.frame)); done.push(o.job.id); }
      catch (e) { console.warn('[BFB] a finished answer could not be filed', e); }
    }
    return done;
  }
  // The worker keeps a finished answer until the chat history that holds it is in storage.
  function filed(ids: string[]): void { void kvFlush().then(ok => { if (ok) llmFiled(ids); }); }
  // While answers finish in the background, look in now and then so their chats fill in.
  let awayTimer = 0;
  function watchAway(): void {
    if (awayTimer) return;
    awayTimer = window.setInterval(() => void (async () => {
      const left = (await llmRunning()).length;
      await settleOrphans();
      if (!left) { clearInterval(awayTimer); awayTimer = 0; }
    })(), 2000);
  }
  // A question on screen still waiting: join its answer if it is running, show
  // it if it ended meanwhile, or say that none came.
  async function pickUp(): Promise<void> {
    const waiting = (l: AskTurn[]) => l.filter(t => t.pending);
    const forChat = now.chatId;
    const job = (await llmRunning()).find(r => r.job.subject === now.key && (!now.chatId || r.job.chatId === now.chatId));
    if (now.cancel || now.chatId !== forChat) return;
    if (!job) {
      await settleOrphans();
      const c = chatsFor(now.key).find(x => x.id === now.chatId);
      if (!c || now.cancel || now.chatId !== forChat) return;
      if (waiting(c.turns).length < waiting(now.turns).length) { openChat(c); return; }
      // Another tab may be a moment away from sending it.
      const lost = waiting(now.turns).filter(t => Date.now() - t.at > 4000);
      if (lost.length < waiting(now.turns).length) setTimeout(() => { if (now.chatId === forChat) void pickUp(); }, 4000);
      thread.querySelectorAll<HTMLElement>('.fe-ask-turn').forEach(t => { if (lost.includes(turnData.get(t)!)) paintError(t, 'lost', 'No answer came.'); });
      return;
    }
    if (job.job.chatId !== now.chatId) {
      const c = chatsFor(now.key).find(x => x.id === job.job.chatId);
      if (c) { openChat(c); return; }
      now.chatId = job.job.chatId; now.turns = []; view.clear();
    }
    const base = job.job.turn as Omit<AskTurn, 'a' | 'ms'>;
    const there = [...thread.querySelectorAll<HTMLElement>('.fe-ask-turn')].find(t => turnData.get(t)?.at === base.at);
    const turn = there ?? turnEl(base.q, base.files ?? [], base.via);
    asks.set(turn, { intent: base.intent ?? 'qa', question: base.intent && base.intent !== 'qa' ? undefined : base.q });
    run(turn, base, { subject: now.key, id: now.chatId }, job.id, (cb, resume) => llmAttach(job.id, { ...cb, onReplay: resume.replay, onGone: resume.gone }));
  }
  return { run, settleOrphans, settleTyped, watchAway, pickUp };
}
