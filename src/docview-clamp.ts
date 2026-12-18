// Long prose in a doc view shows its first few lines with a More button, so
// a page of many items reads as a list of items rather than a wall of text.
// The button appears only when the text is really cut off, and is checked
// again whenever the text's width changes. Text that runs over by only a line
// or two is shown whole: a button that saves two lines costs more than it gives.
import { UI_ICON } from './control-icons';

/** This many lines past the fold are shown rather than folded away. */
const SLACK = 2;

/** Prose shown to `lines` lines until More is pressed. */
export const clampHtml = (inner: string, lines = 3): string =>
  `<div class="fe-dv-clamp" style="--lines:${lines}"><div class="fe-dv-clamp-in">${inner}</div><button type="button" class="btn fe-dv-more" data-size="sm" aria-expanded="false" hidden>${UI_ICON.chevronDown}More</button></div>`;

/** Show each clamp's More button when its text is cut off, and let it open and close the text. */
export function wireClamps(root: HTMLElement): void {
  const check = (c: HTMLElement) => {
    if (c.classList.contains('open')) return;
    const inner = c.querySelector<HTMLElement>('.fe-dv-clamp-in')!;
    c.classList.remove('whole');
    if (!inner.clientHeight) return;
    const over = inner.scrollHeight - inner.clientHeight, line = parseFloat(getComputedStyle(inner.querySelector('p, li') ?? inner).lineHeight) || 20;
    c.classList.toggle('whole', over > 1 && over <= line * (SLACK + .5));
    c.querySelector<HTMLElement>('.fe-dv-more')!.hidden = over <= line * (SLACK + .5);
  };
  const ro = new ResizeObserver(entries => entries.forEach(e => check((e.target as HTMLElement).parentElement!)));
  root.querySelectorAll<HTMLElement>('.fe-dv-clamp-in').forEach(i => ro.observe(i));
  root.addEventListener('click', e => {
    const more = (e.target as HTMLElement).closest<HTMLElement>('.fe-dv-more');
    if (!more) return;
    e.stopPropagation();
    const c = more.closest<HTMLElement>('.fe-dv-clamp')!;
    const open = c.classList.toggle('open');
    more.innerHTML = UI_ICON.chevronDown + (open ? 'Less' : 'More');
    more.setAttribute('aria-expanded', String(open));
  });
}
