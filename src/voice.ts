// Voice on a bfb page: the microphone in every text box, the Talk button in the
// top bar, and the one key for both. It shows only where a page can listen.
import type { App } from './app';
import { bind } from './commands';
import { pageMic } from './voice-mic';
import { initVoiceBoxes } from './voice-box';
import { talkAnywhere } from './voice-talk';

export function initVoice(app: App): void {
  const btn = document.getElementById('fe-talk-btn')!;
  // A phone at a plain address has no microphone here; its own keyboard has one.
  if (!pageMic()) { btn.hidden = true; return; }
  const boxes = initVoiceBoxes(app.fe, app.toast);
  btn.addEventListener('click', () => talkAnywhere(app, btn));
  bind('talk', () => { if (!boxes.toggle()) talkAnywhere(app, btn); });
}
