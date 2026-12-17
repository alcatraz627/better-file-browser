// What the two editors share around the text: the two ends of their bar (Done
// and the view at the left, where Edit was; what is saved at the right) and the line between the text and its
// rendered side, which drags. The file page's editor and the note editor in
// the preview both use these, so they read and answer alike.
import { UI_ICON } from './control-icons';
import { segHtml, type Opt } from './controls';
import { resizable } from './resize';
import { numberPref } from './storage';

export type SaveState = 'saved' | 'dirty' | 'busy' | 'failed';
const SAID: Record<SaveState, string> = {
  saved: `${UI_ICON.check}Saved`, dirty: '<span class="fe-fe-dot"></span>Edited', busy: 'Saving', failed: '<span class="fe-fe-dot"></span>Not saved',
};

/** The start of an editor's bar, where Edit stands while reading. `modes` adds the view switch. */
export function barLead(id: string, modes: Opt[] | null): string {
  return `<span class="fe-ed-lead">
      <button type="button" class="btn" data-variant="solid" data-act="done" title="Save and close (⌘↩)">${UI_ICON.check}Done</button>
      ${modes ? segHtml(`${id}-modes`, modes, 'View (⌘⇧P)') : ''}
    </span>`;
}

/** The end of an editor's bar: problems found, then what is saved. */
export function barEnd(id: string): string {
  return `<span class="fe-ed-end">
      <button type="button" class="btn" data-size="sm" id="${id}-diag" data-act="diag" hidden></button>
      <span id="${id}-state" aria-live="polite"></span>
    </span>`;
}

/** Say what is saved; `why` explains a failure on hover. */
export function showState(el: HTMLElement | null, s: SaveState, why = ''): void {
  if (!el) return;
  if (el.className !== s) { el.className = s; el.innerHTML = SAID[s]; }
  el.title = s === 'failed' ? why : '';
}

const MIN = 20, MAX = 80, START = 60;
const splitPref = numberPref('bfb-split-v1', START, n => n >= MIN && n <= MAX);

/** The line between the text and its rendered side: drag it, arrow keys move it, a double click puts it back. */
export function wireSplit(row: HTMLElement, text: HTMLElement, handle: HTMLElement): void {
  let pct = splitPref.get();
  const show = () => row.style.setProperty('--split', `${pct}%`);
  show();
  resizable(handle, {
    axis: 'x', label: 'Text and rendered widths',
    size: () => ({ w: text.offsetWidth, h: 0 }),
    apply: w => { pct = Math.round(Math.min(MAX, Math.max(MIN, (w / Math.max(1, row.clientWidth)) * 100))); show(); },
    commit: () => splitPref.set(pct),
    reset: () => { pct = START; show(); },
  });
}
