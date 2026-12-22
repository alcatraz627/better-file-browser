// Talk instead of typing: a small microphone in the corner of whichever text
// box the caret is in. Press it, or the talk key, and speak; press again and
// the words go in at the caret. It never sends or saves anything, and Esc
// stops without writing.
import { currentKeys } from './key-overrides';
import { keyToken, takeKeys } from './commands';
import { listen, type Hearing } from './voice-mic';
import { clock } from './dp-capture-cards';
import { UI_ICON } from './control-icons';
import type { Toast } from './toast';

const canTalk = (t: EventTarget | null): t is HTMLTextAreaElement =>
  t instanceof HTMLTextAreaElement && !t.readOnly && !t.disabled && t.dataset.voice !== 'off';

/** Put words in at the caret as if typed, standing clear of the words on each side, so ⌘Z takes them out again. */
export function typeIn(ta: HTMLTextAreaElement, words: string, at = { start: ta.selectionStart, end: ta.selectionEnd }): void {
  const before = ta.value.slice(0, at.start), after = ta.value.slice(at.end);
  const text = (before && !/[\s([{"'“‘]$/.test(before) ? ' ' : '') + words + (after && !/^[\s.,;:!?)\]}"'”’]/.test(after) ? ' ' : '');
  ta.focus({ preventScroll: true });
  ta.setSelectionRange(at.start, at.end);
  // Typed through the browser, so the box's own undo and every listener hear it as typing.
  if (!document.execCommand('insertText', false, text)) { ta.setRangeText(text, at.start, at.end, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true })); }
}

/** The key that starts and stops talking, as it is now. */
export const talkKey = (): string => currentKeys('talk')[0] ?? '';

/** Wire every text box under `root`, those drawn later included. Returns whether a box took the talk key. */
export function initVoiceBoxes(root: HTMLElement, toast: Toast): { toggle(): boolean } {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn fe-voice';
  btn.dataset.size = 'sm';
  btn.innerHTML = `${UI_ICON.mic}<span></span>`;
  const say = btn.querySelector('span')!;
  let ta: HTMLTextAreaElement | null = null, on: Hearing | null = null;
  let caret = { start: 0, end: 0 };

  // It sits inside the box's own corner. As a neighbour of the box it scrolls and closes with it, and it is
  // anchored to it, so nothing drawn around them can part them. An older browser has it measured instead.
  const anchors = CSS.supports('anchor-name', '--a');
  btn.toggleAttribute('data-anchored', anchors);
  const place = () => {
    if (anchors || !ta?.isConnected) return;
    btn.style.left = `${ta.offsetLeft + ta.offsetWidth - btn.offsetWidth}px`;
    btn.style.top = `${ta.offsetTop + ta.offsetHeight - btn.offsetHeight}px`;
  };
  const sizes = new ResizeObserver(place);
  const dress = (state: 'off' | 'starting' | 'listening' | 'writing') => {
    btn.dataset.state = state;
    btn.toggleAttribute('data-icon', state === 'off' || state === 'starting');
    btn.setAttribute('aria-busy', String(state === 'writing'));
    btn.title = state === 'off' ? `Talk (${talkKey()})` : state === 'writing' ? 'Writing it down' : `Stop and write it (${talkKey()})`;
    btn.setAttribute('aria-label', btn.title);
    btn.firstElementChild!.outerHTML = state === 'listening' ? UI_ICON.stop : UI_ICON.mic;
    say.textContent = state === 'listening' ? '0:00' : '';
    place();
  };
  const show = (t: HTMLTextAreaElement) => {
    if (ta !== t) on?.cancel();
    sizes.disconnect();
    ta?.style.removeProperty('anchor-name');
    ta = t;
    if (anchors) t.style.setProperty('anchor-name', '--fe-voice-box');
    t.before(btn);
    dress('off');
    sizes.observe(t);
  };
  const hide = () => { sizes.disconnect(); btn.remove(); ta?.style.removeProperty('anchor-name'); ta = null; };

  const start = () => {
    const box = ta!;
    caret = { start: box.selectionStart, end: box.selectionEnd };
    on = listen({
      state: s => { dress(s); if (s === 'off') { on = null; btn.style.removeProperty('--lv'); if (document.activeElement !== box) hide(); } },
      level: (v, seconds) => { btn.style.setProperty('--lv', String(Math.sqrt(v))); say.textContent = clock(seconds); },
      // Words typed while talking stay; what was said goes where the caret is now.
      words: text => { if (box.isConnected) typeIn(box, text, document.activeElement === box ? undefined : caret); },
      failed: why => toast(why),
    });
  };
  const toggle = (): boolean => {
    if (on) { on.stop(); return true; }
    if (!canTalk(document.activeElement)) return false;
    if (ta !== document.activeElement) show(document.activeElement);
    start();
    return true;
  };

  root.addEventListener('focusin', e => { if (canTalk(e.target) && e.target !== ta) show(e.target); });
  root.addEventListener('focusout', e => { if (e.target === ta && !on && e.relatedTarget !== btn) hide(); });
  root.addEventListener('input', e => { if (e.target === ta) place(); });
  btn.addEventListener('mousedown', e => e.preventDefault());   // the caret stays in the box
  btn.addEventListener('click', e => { e.stopPropagation(); if (on) on.stop(); else if (ta) { ta.focus({ preventScroll: true }); start(); } });
  // While listening, Esc is for the microphone alone. The talk key also reaches boxes in windows that keep the page's keys to themselves.
  takeKeys(e => {
    if (on && e.key === 'Escape') { on.cancel(); return true; }
    return canTalk(e.target) && root.contains(e.target) && currentKeys('talk').includes(keyToken(e)) && toggle();
  });
  return { toggle };
}
