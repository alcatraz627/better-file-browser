// Talk: say something from anywhere in bfb and choose where it goes. The words
// appear in a box to correct, with the place they seem meant for picked out: a
// note, the chat, search, feedback, or a place to open. Nothing happens until
// one is pressed, and the chat only gets the words typed in, never sent.
import type { App } from './app';
import { listen, type Hearing } from './voice-mic';
import { readTalk, timeIn, type Meant, type TalkTo } from './voice-intent';
import { openLayer, rovingFocus, type Layer } from './layer';
import { clipboardNote, createFree, notes, setReminder } from './notes';
import { typeIn } from './voice-box';
import { openFeedback, addToFeedback } from './feedback-file';
import { keyToken, openPalette, takeKeys } from './commands';
import { currentKeys } from './key-overrides';
import { clock } from './dp-capture-cards';
import { UI_ICON, LINE_ICON, line } from './control-icons';
import { notesFolder } from './storage';
import { checkHtml } from './controls';
import { errorText } from './errors';
import { copyToClipboard, esc } from './utils';

const PLACES: { to: TalkTo; label: string; icon: string; title: string }[] = [
  { to: 'note', label: 'Note', icon: UI_ICON.notes, title: 'Save it as a note' },
  { to: 'ask', label: 'Ask', icon: UI_ICON.ai, title: 'Put it in the chat, ready to send' },
  { to: 'search', label: 'Search', icon: line(LINE_ICON.search), title: 'Search files for it' },
  { to: 'open', label: 'Open', icon: UI_ICON.folderOpen, title: 'Find a place or command by that name' },
  { to: 'feedback', label: 'Feedback', icon: UI_ICON.bug, title: 'Add it to the feedback box' },
];

const ringAt = (d: Date): string => d.toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });

let layer: Layer | null = null;

/** The words into the chat's box, with the caret after them. */
function toAsk(app: App, words: string): void {
  if (!app.toDockedChat?.()) app.showLens?.('ask');
  const q = document.getElementById('fe-ask-q') as HTMLTextAreaElement | null;
  if (q) typeIn(q, words, { start: q.value.length, end: q.value.length });
}

async function toNote(app: App, words: string, at: Date | null): Promise<void> {
  const root = notesFolder();
  // Words that found no home go to the clipboard, never nowhere.
  const spare = async (why: string) => { app.toast(await copyToClipboard(words) ? `${why} The words are copied.` : why, 8000); };
  if (!root) { app.openSettings('notes'); await spare('Pick a notes folder first.'); return; }
  const made = clipboardNote(words);
  if (!made) return;
  try {
    const rel = await createFree(root, made.base, at ? setReminder(made.text, { at: at.toISOString().replace(/\.\d{3}Z$/, 'Z') }) : made.text);
    app.refreshNotes();
    app.toast(at ? `Saved. Reminds you ${ringAt(at)}` : 'Saved to Notes', 6000, { label: 'Open', run: () => app.strip.go(`${root}/${rel}`) });
  } catch (err) { await spare(errorText(err, 'Saving the note')); }
}

export function openTalk(app: App, anchor: HTMLElement): void {
  if (layer?.open) { layer.close('api'); return; }
  const box = document.createElement('div');
  box.className = 'fe-ctx fe-talk';
  box.innerHTML = `
    <div class="fe-talk-top"><button type="button" class="btn" data-variant="solid" data-talk="mic">${UI_ICON.mic}<span></span></button>
      <span class="fe-talk-live" aria-hidden="true"><i></i></span><span class="fe-talk-say" role="status"></span></div>
    <textarea class="tb" rows="2" data-voice="off" placeholder="Say it, or type it" aria-label="What you said" spellcheck="true"></textarea>
    <div class="fe-talk-when" hidden>${checkHtml('fe-talk-ring', 'Remind me', 'Save it with this reminder', true)}</div>
    <div class="fe-talk-to" role="group" aria-label="Where it goes">${PLACES.map(p => `<button type="button" class="btn" data-variant="outline" data-to="${p.to}" title="${esc(p.title)}">${p.icon}<span>${p.label}</span></button>`).join('')}</div>`;
  const q = <T extends HTMLElement>(s: string) => box.querySelector<T>(s)!;
  const mic = q<HTMLButtonElement>('[data-talk="mic"]'), ta = q<HTMLTextAreaElement>('textarea'), say = q('.fe-talk-say'), when = q('.fe-talk-when'), live = q('.fe-talk-live');
  let on: Hearing | null = null, meant: Meant | null = null, touched = false;

  const draw = () => {
    const none = !ta.value.trim();
    box.querySelectorAll<HTMLButtonElement>('[data-to]').forEach(b => { b.disabled = none; const on = !none && b.dataset.to === meant?.to; b.dataset.variant = on ? 'solid' : 'outline'; b.title = PLACES.find(p => p.to === b.dataset.to)!.title + (on ? ' (⌘↩)' : ''); });
    when.hidden = none || !meant?.at || meant.to !== 'note';
    if (meant?.at) when.querySelector('span')!.textContent = `Remind me ${ringAt(meant.at)}`;
  };
  const state = (s: 'starting' | 'listening' | 'writing' | 'off') => {
    box.dataset.state = s;
    mic.innerHTML = `${s === 'listening' ? UI_ICON.stop : UI_ICON.mic}<span>${s === 'listening' ? 'Stop' : ta.value.trim() ? 'Say more' : 'Talk'}</span>`;
    mic.setAttribute('aria-busy', String(s === 'writing' || s === 'starting'));
    mic.title = s === 'listening' ? 'Stop' : 'Talk';
    if (s !== 'listening') live.style.removeProperty('--lv');
    if (s === 'off') { on = null; say.textContent = ''; }
  };
  const put = (guess: Meant) => {
    meant = guess;
    const more = ta.value.trim();
    ta.value = more ? `${more} ${guess.words}` : guess.words;
    draw();
    box.querySelector<HTMLButtonElement>(`[data-to="${guess.to}"]`)?.focus();
  };
  // The first words decide where it goes; what is said after only adds to them.
  const heard = (text: string) => {
    const guess = readTalk(text);
    if (ta.value.trim()) { put({ ...(meant ?? guess), words: text }); return; }
    put(guess);
    if (guess.sure) return;
    // Nothing in the line named a place, so the local model is asked. Its answer counts only if nobody has chosen since.
    const was = ta.value;
    notes.hearMeant(text).then(m => {
      if (touched || ta.value !== was || !layer?.open || !PLACES.some(p => p.to === m.to)) return;
      const at = m.when ? timeIn(m.when)?.at ?? null : null;
      meant = { ...guess, to: m.to as TalkTo, at: m.to === 'note' ? at : null, sure: true };
      draw();
      if ((document.activeElement as HTMLElement | null)?.dataset.to) box.querySelector<HTMLButtonElement>(`[data-to="${meant.to}"]`)?.focus();
    }, () => { /* the note stays the guess */ });
  };
  const start = () => {
    on = listen({
      state, words: heard, failed: why => { say.textContent = why; ta.focus(); },
      level: (v, seconds) => { live.style.setProperty('--lv', String(Math.sqrt(v))); say.textContent = clock(seconds); },
    });
  };
  const toggle = () => { if (on) on.stop(); else start(); };
  const send = (to: TalkTo) => {
    const words = ta.value.trim(), at = to === 'note' && !when.hidden && when.querySelector('input')!.checked ? meant!.at : null;
    if (!words) return;
    layer?.close('pick');
    if (to === 'note') void toNote(app, words, at);
    else if (to === 'ask') toAsk(app, words);
    else if (to === 'search') app.openSearch?.(words);
    else if (to === 'open') openPalette(words);
    else { addToFeedback(words); openFeedback(); }
  };

  ta.addEventListener('input', () => { touched = true; meant ??= { to: 'note', words: '', at: null, sure: false }; draw(); });
  box.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('button');
    if (b === mic) toggle(); else if (b?.dataset.to) send(b.dataset.to as TalkTo);
  });
  rovingFocus(q('.fe-talk-to'), '[data-to]', { axis: 'horizontal', onMove: () => { touched = true; } });
  // The window has the keyboard to itself while it is open, the talk key included.
  const keys = takeKeys(e => {
    if (currentKeys('talk').includes(keyToken(e))) { toggle(); return true; }
    if (e.key !== 'Enter' || !(e.metaKey || e.ctrlKey) || !meant || !box.contains(e.target as Node)) return false;
    send(meant.to);
    return true;
  });
  state('off');
  draw();
  layer = openLayer(box, { kind: 'popover', anchor, align: 'end', offset: 8, role: 'dialog', label: 'Talk', group: 'feedback', focus: mic, onClose: () => { keys(); on?.cancel(); toggleOpen = null; } });
  if (!layer.open) { keys(); return; }
  toggleOpen = toggle;
  start();
}

/** Start or stop the open Talk window's microphone; null while it is shut. */
let toggleOpen: (() => void) | null = null;
/** The talk key away from any text box: opens Talk listening, then stops it, then talks again. */
export function talkAnywhere(app: App, anchor: HTMLElement): void {
  if (layer?.open && toggleOpen) toggleOpen(); else openTalk(app, anchor);
}
