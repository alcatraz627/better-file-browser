// A pane at one side of a window: the files beside a preview, the pictures
// beside a large one, the comments or the chat about a file. Its inner edge
// drags, the arrows move it, a double click puts it back, and each kind of
// window remembers its own width. The sidebar keeps its own copy, since its
// width is also a setting.
import { resizable } from './resize';
import type { Pref } from './storage';

/** The edge to place last inside the pane, which must be positioned. */
export const PANE_EDGE = '<div class="fe-pane-rz"></div>';

/** Make a pane as wide as it was left, and let its edge change that. The pane reads its width from `--pane-w`. */
export function sidePane(pane: HTMLElement, o: {
  width: Pref<number>; min: number; label: string;
  /** Which side of the window the pane stands at; left unless named. */
  at?: 'left' | 'right';
}): void {
  const right = o.at === 'right';
  const size = (w: number) => {
    if (w) pane.style.setProperty('--pane-w', `${Math.round(Math.max(o.min, w))}px`);
    else pane.style.removeProperty('--pane-w');
  };
  size(o.width.get());
  const edge = pane.querySelector<HTMLElement>('.fe-pane-rz')!;
  edge.toggleAttribute('data-left', right);
  resizable(edge, {
    axis: 'x', dir: right ? -1 : 1, label: o.label,
    size: () => ({ w: pane.getBoundingClientRect().width, h: 0 }),
    apply: w => size(Math.min(w, pane.parentElement!.clientWidth * (right ? .6 : .5))),
    commit: () => o.width.set(pane.style.getPropertyValue('--pane-w') ? Math.round(pane.getBoundingClientRect().width) : 0),
    reset: () => size(0),
  });
}
