// The chat beside the file in the preview: the sidebar's own chat moves into a
// pane there, follows the file as you step through the folder, and goes back
// to the sidebar when the pane or the preview closes.
import type { Entry } from './types';
import { resizable } from './resize';
import { numberPref } from './storage';

export const ASK_PANE = '<aside id="fe-ql-ask-pane" aria-label="Chat about this file" hidden><div class="fe-ql-ask-rz"></div></aside>';

/** The chat while it stands outside the sidebar. */
export interface AskBeside { about(e: Entry): void; end(): void }
export interface PreviewAsk {
  isOpen(): boolean;
  open(e: Entry): void;
  close(): void;
  /** The file now in the preview, or null for one the chat cannot read. */
  follow(e: Entry | null): void;
}

const MIN = 280;
const width = numberPref('bfb-preview-ask-w-v1', 0, n => n === 0 || n >= MIN);

export function mountPreviewAsk(o: { start: (e: Entry, host: HTMLElement, close: () => void) => AskBeside | undefined; onOpen: () => void }): PreviewAsk {
  const btn = document.getElementById('fe-ql-ai-btn')!, pane = document.getElementById('fe-ql-ask-pane')!;
  let chat: AskBeside | null = null;
  const paint = (on: boolean) => { pane.hidden = !on; btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', String(on)); };
  const size = () => { const w = width.get(); if (w) pane.style.setProperty('--ask-w', `${w}px`); else pane.style.removeProperty('--ask-w'); };
  size();
  resizable(pane.querySelector<HTMLElement>('.fe-ql-ask-rz')!, {
    axis: 'x', dir: -1, label: 'Resize the chat',
    size: () => ({ w: pane.getBoundingClientRect().width, h: 0 }),
    apply: w => pane.style.setProperty('--ask-w', `${Math.round(Math.max(MIN, Math.min(pane.parentElement!.clientWidth * .6, w)))}px`),
    commit: () => width.set(Math.round(pane.getBoundingClientRect().width)),
    reset: () => { width.set(0); size(); },
  });
  const close = () => {
    if (!chat) return;
    const was = chat;
    chat = null;
    was.end();
    paint(false);
  };
  return {
    isOpen: () => !!chat,
    open(e) {
      if (chat) { chat.about(e); return; }
      o.onOpen();
      paint(true);
      chat = o.start(e, pane, close) ?? null;
      if (!chat) paint(false);
    },
    close,
    follow(e) { if (!chat) return; if (e) chat.about(e); else close(); },
  };
}
