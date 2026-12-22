// A decision page's boxes at work: record, play, redo and delete a take, read
// a list of lines one after another, attach files, type. Each thing is saved
// in the page's folder the moment it exists, so Submit has nothing to lose,
// and a take that could not be saved stays on the page with a way to try again.
import type { DpCapture, DpConfig, Given } from './dp-form';
import { takeKey, clock, keptHtml, linesHtml, takesKind, tallyOf, type CaptureList, type Kept } from './dp-capture-cards';
import { dpIo, type CaptureNew, type CaptureStore } from './dp-io';
import { BoxTexts } from './dp-cap-text';
import { upgradeControls, type DropdownEl } from './controls';
import { toBase64, type MicInfo } from './mic';
import { micPref, micWords, pageMic } from './voice-mic';
import { updateOutline } from './docview-outline';
import { UI_ICON } from './control-icons';
import { errorText } from './errors';
import { esc } from './utils';

const MOST_MB = 45;      // the same cap as native/dp_captures.py
const SILENT = 0.01;     // a take never louder than this heard nobody
/** One box on the page. `line` is a line picked by hand, `redo` the take the next one stands in for. */
interface Box { cap: DpCapture; el: HTMLElement; line: number | null; redo: number | null; unsaved: CaptureNew[] }
const part = <T extends HTMLElement>(b: Box, sel: string) => b.el.querySelector<T>(sel);
const isTake = (t: Kept, line: number | null) => line !== null && t.line === line && t.kind === 'audio';

/** The page's one line of news in a box: what went wrong, and a button when it can be tried again. */
function say(b: Box, text: string, tone: 'danger' | 'warn' = 'danger', retry = false): void {
  const p = part(b, '.notice')!;
  p.hidden = !text;
  p.dataset.tone = tone;
  p.innerHTML = text ? `<span>${esc(text)}</span>${retry ? `<button type="button" class="btn" data-size="sm" data-variant="outline" data-cap="retry">${UI_ICON.refresh}Try again</button>` : ''}` : '';
}

/** What every box holds, and the only way to change it: one change at a time, each answered with the whole list. */
class Shelf {
  list: CaptureList = { takes: [], texts: {} };
  private last: Promise<unknown> = Promise.resolve();
  /** Files and takes on their way to disk. */
  readonly saving = new Set<Promise<unknown>>();
  /** Takes whose words are being read now. */
  readonly reading = new Set<string>();
  constructor(readonly store: CaptureStore, private readonly drawn: () => void) {}
  /** Read the words of a take that has none yet. It runs beside the saves, so the next take never waits for it, and a
   *  Mac without the speech model simply shows no words. */
  read(t: Kept): void {
    const key = takeKey(t);
    if (t.kind !== 'audio' || t.words !== undefined || this.reading.has(key)) return;
    this.reading.add(key);
    this.drawn();
    this.store.words(t.id, t.n).catch(() => { /* the take itself is safe */ }).then(() => { this.reading.delete(key); return this.change(s => s.list()); }).catch(() => {});
  }
  of(b: Box): Kept[] { return this.list.takes.filter(t => t.id === b.cap.id); }
  /** Count work as saving until it ends, so Submit and closing the page wait for it. */
  hold<T>(work: Promise<T>): Promise<T> { this.saving.add(work); const done = () => this.saving.delete(work); work.then(done, done); return work; }
  change(work: (s: CaptureStore) => Promise<CaptureList>): Promise<void> {
    const next = this.last.then(() => work(this.store)).then(l => { this.list = l; this.drawn(); });
    this.last = next.catch(() => {});
    return next;
  }
  /** Keep a take or file; one that fails waits in the box for another try. */
  async keep(b: Box, item: CaptureNew): Promise<boolean> {
    try { await this.change(s => s.add(b.cap.id, item)); this.list.takes.filter(t => t.id === b.cap.id).slice(-1).forEach(t => this.read(t)); return true; }
    catch (e) { b.unsaved.push(item); say(b, errorText(e, 'Saving'), 'danger', true); return false; }
  }
}

/** The line the next take is for: the one picked, else the first without a take, else none. */
function nextLine(b: Box, shelf: Shelf): number | null {
  if (!b.cap.prompts?.length) return null;
  if (b.line !== null) return b.line;
  const i = b.cap.prompts.findIndex((_p, n) => !shelf.of(b).some(t => isTake(t, n)));
  return i < 0 ? null : i;
}

/** Playing one take at a time. */
function wirePlayer(base: string, redraw: (id: string) => void) {
  const audio = new Audio();
  let at: { id: string; n: number } | null = null;
  const stop = () => { if (!at) return; audio.pause(); const { id } = at; at = null; redraw(id); };
  audio.addEventListener('ended', stop);
  return {
    stop,
    of: (b: Box) => at?.id === b.cap.id ? at.n : null,
    toggle(b: Box, t: Kept) {
      const same = at?.id === t.id && at.n === t.n;
      stop();
      if (same) return;
      at = { id: t.id, n: t.n };
      audio.src = base + t.file;
      audio.play().catch(e => { if ((e as Error).name === 'AbortError') return; stop(); say(b, 'This recording cannot be played here.'); });
      redraw(t.id);
    },
  };
}

/** Recording into a box: one take at a time on the whole page. */
function wireRecorder(shelf: Shelf, stopPlaying: () => void, redraw: (b?: Box) => void) {
  const mic = pageMic();
  let mics: MicInfo[] = [], busy = false;
  let live: { box: Box; from: number; peak: number; heard: boolean; tick: ReturnType<typeof setInterval> } | null = null;

  const finish = async () => {
    const { box: b, tick, heard, peak } = live!;
    live = null;
    clearInterval(tick);
    const line = nextLine(b, shelf), replace = b.redo ?? shelf.of(b).find(t => isTake(t, line))?.n;
    redraw(b);
    try {
      const { base64, mime, seconds, mic: name } = await shelf.hold(mic!.stop());
      b.line = b.redo = null;
      const ok = await shelf.keep(b, { kind: 'audio', base64, mime, seconds, mic: name, ...(line === null ? {} : { line, prompt: b.cap.prompts![line] }), ...(replace === undefined ? {} : { replace }) });
      if (ok && heard && peak < SILENT) say(b, `No sound from ${name || 'the microphone'}. Pick another and redo it.`, 'warn');
    } catch (e) { say(b, micWords(e)); }
    redraw(b);
  };
  const begin = async (b: Box) => {
    if (b.cap.prompts?.length && nextLine(b, shelf) === null) return;
    stopPlaying();
    say(b, '');
    if (!mic) { part<HTMLInputElement>(b, '[data-cap-voice]')!.click(); return; }
    const time = part(b, '.fe-dp-cap-time')!, bar = part(b, '.fe-dp-cap-live')!;
    try {
      const got = await mic.start(micPref.get(), {
        level: v => { if (live) { live.heard = true; live.peak = Math.max(live.peak, v); bar.style.setProperty('--lv', String(Math.sqrt(v))); } },
        ended: () => { if (live) void alone(finish); },
      });
      mics = got.mics;
      time.textContent = '0:00';
      live = { box: b, from: Date.now(), peak: 0, heard: false, tick: setInterval(() => { if (live) time.textContent = clock((Date.now() - live.from) / 1000); }, 250) };
      redraw(b);
      // The one in use may not be the one picked, when that one is unplugged.
      const used = mics.find(m => m.name === got.mic);
      if (used) part<DropdownEl>(b, '.fe-dp-cap-mic .fe-dd')!.value = used.id;
    } catch (e) { say(b, micWords(e)); }
  };
  /** Starting and stopping never overlap, however fast the key is pressed. */
  let now: Promise<void> = Promise.resolve();
  const alone = (work: () => Promise<void>): Promise<void> => {
    if (busy) return now;
    busy = true;
    return now = work().finally(() => { busy = false; });
  };

  return {
    live: () => live?.box ?? null,
    /** Stop and save a take that is running or being saved. */
    settle: async () => { await now; if (live) await alone(finish); },
    /** Start in this box, or stop there; a take running in another box is saved first. */
    toggle: (b: Box) => alone(async () => { const was = live?.box; if (live) await finish(); if (was !== b) await begin(b); }),
    /** Ask for the microphones' names, which Chrome gives once one has been allowed. */
    name: () => mic?.list().then(l => { mics = l; redraw(); }, () => { /* named once the first take starts */ }),
    paint(b: Box) {
      const btn = part<HTMLButtonElement>(b, '[data-cap="record"]');
      if (!btn) return;
      const on = live?.box === b, line = nextLine(b, shelf), done = !on && !!b.cap.prompts?.length && line === null;
      const again = b.redo !== null || shelf.of(b).some(t => isTake(t, line));
      btn.innerHTML = on ? `${UI_ICON.stop}<span>Stop</span>` : `${UI_ICON.mic}<span>${again ? 'Redo' : 'Record'}${line === null ? '' : ` line ${line + 1}`}</span>`;
      btn.toggleAttribute('data-live', on);
      btn.disabled = done;
      btn.title = done ? 'Every line has a take' : on ? 'Stop and save (r)' : 'Record (r)';
      part(b, '.fe-dp-cap-live')!.hidden = !on;
      part(b, '.fe-dp-cap-mic')!.hidden = !mics.length;
      if (!mics.length) return;
      const dd = part<DropdownEl>(b, '.fe-dp-cap-mic .fe-dd')!;
      // A take keeps the microphone it began with, so there is nothing to pick until it ends.
      dd.querySelector('button')!.disabled = !!live;
      dd.setOptions(mics.map(m => ({ value: m.id, label: m.name, icon: UI_ICON.mic })));
      dd.value = mics.some(m => m.id === micPref.get()) ? micPref.get() : mics[0].id;
    },
  };
}

/** Files picked, dropped or pasted. `voice` is a recording from the phone's own recorder, which fills a line as a take does. */
async function attach(b: Box, files: File[], shelf: Shelf, voice = false): Promise<void> {
  say(b, '');
  for (const f of files) {
    const kind = f.type.startsWith('audio/') ? 'audio' : f.type.startsWith('image/') ? 'image' : 'file';
    if (!takesKind(b.cap, kind) && !takesKind(b.cap, 'file')) { say(b, `${f.name}: this box does not take that kind of file.`); continue; }
    if (f.size > MOST_MB * 1024 * 1024) { say(b, `${f.name} is over ${MOST_MB} MB.`); continue; }
    const line = voice ? nextLine(b, shelf) : null, replace = voice ? b.redo ?? shelf.of(b).find(t => isTake(t, line))?.n : undefined;
    if (voice) b.line = b.redo = null;
    await shelf.keep(b, { kind, base64: await toBase64(f), mime: f.type, name: f.name, ...(line === null ? {} : { line, prompt: b.cap.prompts![line] }), ...(replace === undefined ? {} : { replace }) });
  }
}

/** Typed words, saved after a pause and when the box is left. */
function wireText(root: HTMLElement, boxOf: (el: Element) => Box | undefined, texts: BoxTexts): void {
  const typed = (e: Event, wait: boolean) => {
    const t = e.target as HTMLTextAreaElement, b = 'capText' in t.dataset ? boxOf(t) : undefined;
    if (b) texts.typed(b.cap.id, t.value, wait);
  };
  root.addEventListener('input', e => typed(e, true));
  root.addEventListener('change', e => typed(e, false));
}

function wireDrops(b: Box, shelf: Shelf): void {
  const taken = (e: Event, dt: DataTransfer | null) => {
    const files = [...dt?.files ?? []];
    b.el.classList.remove('dropping');
    // Words copied from an office app come with a picture of themselves; in a text field the words are what was meant.
    if (!files.length || e.type === 'paste' && (e.target as Element).matches('textarea') && dt!.types.includes('text/plain')) return;
    e.preventDefault(); e.stopPropagation();
    void shelf.hold(attach(b, files, shelf));
  };
  b.el.addEventListener('dragover', e => { if (e.dataTransfer?.types.includes('Files')) { e.preventDefault(); e.stopPropagation(); b.el.classList.add('dropping'); } });
  b.el.addEventListener('dragleave', e => { if (!b.el.contains(e.relatedTarget as Node)) b.el.classList.remove('dropping'); });
  b.el.addEventListener('drop', e => taken(e, e.dataTransfer));
  b.el.addEventListener('paste', e => taken(e, e.clipboardData));
}

/** What the page asks of its boxes. */
export interface Captures {
  /** What they hold, for the answer. */
  given(): Record<string, Given>;
  /** The record key. */
  record(card: HTMLElement): void;
  /** Finish and save whatever is still being typed, recorded or attached. False when something could not be saved. */
  settle(): Promise<boolean>;
}

export function wireCaptures(cfg: DpConfig, root: HTMLElement, where: { path: string; slug?: string; base: string }, changed: () => void): Captures {
  const none: Captures = { given: () => ({}), record: () => {}, settle: async () => true };
  const boxes = (cfg.captures ?? []).map((cap): Box => ({ cap, el: root.querySelector<HTMLElement>(`.fe-dp-card[data-kind="capture"][data-id="${CSS.escape(cap.id)}"]`)!, line: null, redo: null, unsaved: [] }));
  if (!boxes.length) return none;
  upgradeControls(root);
  const shut = (why: string) => boxes.forEach(b => {
    b.el.querySelectorAll<HTMLButtonElement | HTMLTextAreaElement>('.fe-dp-cap-tools .btn, [data-cap-text]').forEach(x => { x.disabled = true; });
    say(b, why, 'warn');
  });
  const store = dpIo().captures?.(where);
  if (!store) { shut(errorText({ code: 'no_captures' })); return none; }

  const rail = root.querySelector<HTMLElement>('.fe-dv-outline')!;
  const boxOf = (el: Element) => boxes.find(b => b.el === el.closest('.fe-dp-card'));
  const paint = (b: Box) => {
    const lines = part(b, '.fe-dp-cap-lines'), kept = part(b, '.fe-dp-cap-kept')!, ta = part<HTMLTextAreaElement>(b, '[data-cap-text]');
    if (lines) lines.innerHTML = linesHtml(b.cap, shelf.of(b), nextLine(b, shelf), player.of(b), shelf.reading);
    kept.innerHTML = keptHtml(b.cap, shelf.of(b), where.base, player.of(b), shelf.reading);
    kept.hidden = !kept.children.length;
    if (ta && document.activeElement !== ta) { texts.drew(b.cap.id); ta.value = texts.text(b.cap.id); }
    const tally = tallyOf(b.cap, shelf.list), badge = part(b, '.fe-dp-cap-tally')!;
    badge.textContent = tally || (b.cap.optional ? 'Optional' : '');
    badge.hidden = !badge.textContent;
    if (tally) b.el.dataset.flag = 'noted'; else delete b.el.dataset.flag;
    updateOutline(rail, b.cap.id, { state: tally ? 'noted' : 'drafted', value: tally });
    recorder.paint(b);
  };
  const shelf = new Shelf(store, () => { boxes.forEach(paint); changed(); });
  const texts = new BoxTexts({
    change: work => shelf.change(work),
    saved: id => shelf.list.texts[id] ?? '',
    told: (id, how) => {
      const b = boxes.find(x => x.cap.id === id)!;
      if (typeof how === 'object') { say(b, errorText(how.failed, 'Saving'), 'danger', true); return; }
      if (how === 'joined') { part<HTMLTextAreaElement>(b, '[data-cap-text]')!.value = texts.text(id); say(b, 'Also typed in another tab. Both are kept.', 'warn'); }
      else if (!b.unsaved.length) say(b, '');
      changed();
    },
  });
  const player = wirePlayer(where.base, id => { const b = boxes.find(x => x.cap.id === id); if (b) paint(b); });
  const recorder = wireRecorder(shelf, player.stop, b => b ? paint(b) : boxes.forEach(paint));

  root.addEventListener('click', e => {
    const t = e.target as Element, b = boxOf(t);
    if (!b) return;
    const btn = t.closest<HTMLElement>('[data-cap]'), take = shelf.of(b).find(x => x.n === Number(btn?.dataset.n));
    const doing = btn?.dataset.cap;
    if (doing === 'record') void recorder.toggle(b);
    else if (doing === 'attach') part<HTMLInputElement>(b, '[data-cap-files]')!.click();
    else if (doing === 'retry') { const again = b.unsaved.splice(0); say(b, ''); void texts.flush(); void shelf.hold(again.reduce((p, item) => p.then(() => shelf.keep(b, item)), Promise.resolve(true))); }
    else if (take && doing === 'drop') { if (player.of(b) === take.n) player.stop(); shelf.change(s => s.drop(b.cap.id, take.n)).catch(err => say(b, errorText(err, 'Deleting'))); }
    else if (recorder.live()) return;   // nothing else plays or moves while a take runs
    else if (take && doing === 'play') player.toggle(b, take);
    else if (take && doing === 'redo') { b.redo = take.n; b.line = take.line ?? null; void recorder.toggle(b); }
    else if (t.closest('.fe-dp-cap-line')) { b.redo = null; b.line = Number(t.closest<HTMLElement>('.fe-dp-cap-line')!.dataset.line); paint(b); }
  });
  root.addEventListener('change', e => {
    const t = e.target as HTMLElement, b = boxOf(t);
    if (!b) return;
    if (t instanceof HTMLInputElement && t.type === 'file') { void shelf.hold(attach(b, [...t.files ?? []], shelf, 'capVoice' in t.dataset)); t.value = ''; }
    else if (t.closest('.fe-dp-cap-mic')) { micPref.set((t as DropdownEl).value); boxes.forEach(paint); }
  });
  wireText(root, boxOf, texts);
  boxes.forEach(b => wireDrops(b, shelf));
  const unsaved = () => texts.unsaved() || boxes.some(b => b.unsaved.length > 0);
  // Leaving mid-take, or before something is saved, would lose it.
  addEventListener('beforeunload', e => { if (!recorder.live() && !shelf.saving.size && !unsaved()) return; void texts.flush(); e.preventDefault(); });
  // What another tab or device added shows when this one is looked at again.
  document.addEventListener('visibilitychange', () => { if (document.hidden) void texts.flush(); else if (root.isConnected) shelf.change(s => s.list()).catch(() => { /* the next save says so */ }); });

  if (boxes.some(b => takesKind(b.cap, 'audio'))) void recorder.name();
  shelf.change(s => s.list()).catch(e => shut(errorText(e, 'Reading what is here')));

  return {
    given: () => Object.fromEntries(boxes.flatMap(b => {
      const all = shelf.of(b), takes = all.filter(t => t.kind === 'audio').length, text = texts.text(b.cap.id).trim();
      return all.length || text ? [[b.cap.id, { takes, files: all.length - takes, text }]] : [];
    })),
    record: el => { const b = boxOf(el); if (b && takesKind(b.cap, 'audio')) void recorder.toggle(b); },
    settle: async () => {
      await recorder.settle();
      while (shelf.saving.size) await Promise.allSettled(shelf.saving);
      await texts.flush();
      return !unsaved();
    },
  };
}
