// Following a file on disk: while the tab is visible the file is looked at, and a
// change is shown, or announced when Follow changes on disk is off.
import { fetchFileText } from './file-fetch';
import type { FileState } from './file-page';
import { pulse } from './motion';
import { getSettings } from './storage';
import { whenText } from './utils';
import { watch } from './watch';

/** `show` puts newer text on the page. */
export function followDisk(href: string, state: FileState, show: (fresh: string) => void): void {
  const reloadEl = document.getElementById('fe-fp-reload')!;
  // Silent while all is well: it says "Updated from disk" for a moment after
  // a reload, and stays only while the file cannot be watched.
  let liveTimer = 0;
  const live = (ok: boolean, label: string) => {
    clearTimeout(liveTimer);
    reloadEl.hidden = false;
    reloadEl.classList.toggle('off', !ok);
    reloadEl.textContent = ok ? 'Updated from disk' : 'Not watching for changes';
    reloadEl.title = label;
    if (ok) liveTimer = window.setTimeout(() => { reloadEl.hidden = true; }, 4000);
  };
  // With Follow changes on disk off (Settings, Reading), a change is announced
  // and waits for a click, so the page never moves under the reader.
  let waiting: string | null = null;
  const take = (fresh: string) => {
    stopWaiting();
    show(fresh);
    live(true, 'reloaded ' + whenText(Date.now()).replace('Today ', '')); pulse(reloadEl);
  };
  const stopWaiting = () => {
    waiting = null;
    reloadEl.classList.remove('waiting');
    reloadEl.removeAttribute('role');
    reloadEl.removeAttribute('tabindex');
  };
  reloadEl.addEventListener('click', () => { if (waiting !== null) take(waiting); });
  reloadEl.addEventListener('keydown', e => { if (waiting !== null && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); take(waiting); } });
  watch(current => fetchFileText(href).then(fresh => {
      if (!current()) return;
      // Changed back to what is shown: nothing waits any more.
      if (fresh === state.text) { if (waiting !== null) { stopWaiting(); reloadEl.hidden = true; } return; }
      if (fresh === waiting) return;
      if (getSettings().followDisk === false) {
        waiting = fresh;
        clearTimeout(liveTimer);
        reloadEl.hidden = false;
        reloadEl.classList.remove('off');
        reloadEl.classList.add('waiting');
        reloadEl.setAttribute('role', 'button');
        reloadEl.tabIndex = 0;
        reloadEl.textContent = 'Changed on disk · Reload';
        reloadEl.title = 'The file changed elsewhere. Click to show it.';
        return;
      }
      take(fresh);
    }).catch(() => { if (current()) { stopWaiting(); live(false, 'not watching'); } }), { pause: () => !!state.editor });
}
