// The list at the left of a window: the files beside a preview, the pictures
// beside a large one. Its right edge drags, the arrows move it, a double click
// puts it back, and each kind of window remembers its own width. The sidebar
// keeps its own copy, since its width is also a setting.
import { resizable } from './resize';
import type { Pref } from './storage';

/** The edge to place last inside the pane, which must be positioned. */
export const PANE_EDGE = '<div class="fe-pane-rz"></div>';

/** Make a pane as wide as it was left, and let its edge change that. The pane reads its width from `--pane-w`. */
export function sidePane(pane: HTMLElement, o: { width: Pref<number>; min: number; label: string }): void {
  const size = (w: number) => {
    if (w) pane.style.setProperty('--pane-w', `${Math.round(Math.max(o.min, w))}px`);
    else pane.style.removeProperty('--pane-w');
  };
  size(o.width.get());
  resizable(pane.querySelector<HTMLElement>('.fe-pane-rz')!, {
    axis: 'x', label: o.label,
    size: () => ({ w: pane.getBoundingClientRect().width, h: 0 }),
    apply: w => size(Math.min(w, pane.parentElement!.clientWidth * .5)),
    commit: () => o.width.set(pane.style.getPropertyValue('--pane-w') ? Math.round(pane.getBoundingClientRect().width) : 0),
    reset: () => size(0),
  });
}
