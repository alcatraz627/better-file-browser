// Back to the newest message: a button over the box that shows while the end of
// the chat is out of sight.
import { UI_ICON } from './control-icons';
import { reduced } from './motion';

// Closer to the end than this and the newest words are in view already.
const NEAR = 160;

export function latestButton(form: HTMLElement, thread: HTMLElement, live: () => boolean): void {
  const row = document.createElement('div');
  row.className = 'fe-ask-latest';
  row.hidden = true;
  row.innerHTML = `<span><button type="button" class="btn" data-size="sm" data-shape="pill" title="Go to the newest message">${UI_ICON.chevronDown}Latest</button></span>`;
  form.prepend(row);
  const paint = () => { row.hidden = thread.scrollHeight - thread.scrollTop - thread.clientHeight < NEAR; };
  thread.addEventListener('scroll', paint, { passive: true });
  let frame = 0;
  const soon = () => { frame ||= requestAnimationFrame(() => { frame = 0; paint(); }); };
  new MutationObserver(soon).observe(thread, { childList: true, subtree: true });
  new ResizeObserver(soon).observe(thread);
  // An answer still coming moves the end, so there the jump is at once and the reading follows on from it.
  row.querySelector('button')!.addEventListener('click', () => thread.scrollTo({ top: thread.scrollHeight, behavior: live() || reduced() ? 'auto' : 'smooth' }));
}
