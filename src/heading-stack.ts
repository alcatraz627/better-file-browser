// The section headings of a long list, kept at the top as they scroll past, so
// you always see which groups are above you and can jump back to one. The last
// three passed stay in view, in order; any older ones fold into a "+N more" chip
// above them that opens the whole stack. A click on a heading eases back to its
// section (at once under Reduce Motion). Settings' Keyboard and Design tabs use
// it; the shape follows Switchboard's pinned plates so the two feel the same.
import { reduced } from './motion';

const SHOWN = 3;

/**
 * Stack `host`'s section headings (each `section > h3`) at the top of `scroller`
 * as they pass. The stack sits just before `host` and takes no room in the list.
 * Returns a function to call after the list is drawn again.
 */
export function stackHeadings(scroller: HTMLElement, host: HTMLElement): () => void {
  const stack = document.createElement('nav');
  stack.className = 'fe-hstack';
  stack.setAttribute('aria-label', 'Groups above');
  stack.innerHTML = '<div class="fe-hstack-in"></div>';
  host.before(stack);
  const inner = stack.firstElementChild as HTMLElement;
  let open = false;
  let passed: HTMLElement[] = [];
  let drawn = '';

  // The line the stack hangs from: under the pane's own sticky header.
  const line = () => scroller.getBoundingClientRect().top + (scroller.querySelector<HTMLElement>('.fe-dlg-ph')?.offsetHeight ?? 0);
  const plate = (h: HTMLElement, i: number) =>
    `<button type="button" class="fe-hstack-p" data-i="${i}" title="Back to ${h.textContent?.trim() ?? ''}">${h.innerHTML}</button>`;

  // A plate's height, from the token the plates are drawn with.
  const plateH = () => parseFloat(getComputedStyle(stack).getPropertyValue('--ctl-md')) || 28;
  /** How far below the line the stack reaches with `n` headings in it, folded as it shows. */
  const depth = (n: number) => (Math.min(n, SHOWN) + (n > SHOWN ? 1 : 0)) * plateH();

  function paint(): void {
    const at = line();
    stack.style.setProperty('--hstack-top', `${at - scroller.getBoundingClientRect().top}px`);
    // In order, each heading counts once it slides under the stack as it stands, so the answer is one per scroll position.
    passed = [];
    for (const h of host.querySelectorAll<HTMLElement>(':scope > section > h3')) {
      if (h.getBoundingClientRect().top >= at + depth(passed.length)) break;
      passed.push(h);
    }
    if (!passed.length) open = false;
    const hidden = open ? 0 : Math.max(0, passed.length - SHOWN);
    const key = `${passed.length}:${hidden}:${open}`;
    if (key === drawn) return;
    drawn = key;
    stack.classList.toggle('open', open);
    inner.innerHTML = (hidden ? `<button type="button" class="fe-hstack-more" title="Show every group above">+${hidden} more</button>` : '')
      + passed.slice(hidden).map((h, i) => plate(h, i + hidden)).join('');
  }

  let queued = false;
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; paint(); }); } };
  // A scroll folds an opened stack back, so it never sits over the list it describes.
  scroller.addEventListener('scroll', () => { if (open) { open = false; drawn = ''; } later(); }, { passive: true });
  stack.addEventListener('click', e => {
    const t = e.target as Element;
    if (t.closest('.fe-hstack-more')) { open = true; drawn = ''; paint(); return; }
    const b = t.closest<HTMLElement>('.fe-hstack-p');
    const h = b && passed[Number(b.dataset.i)];
    if (!h) return;
    open = false;
    // The heading lands just under the plates of the groups above it, so it is in view and not yet in the stack.
    const above = [...host.querySelectorAll(':scope > section > h3')].indexOf(h);
    const top = scroller.scrollTop + h.getBoundingClientRect().top - line() - depth(above) - 1;
    scroller.scrollTo({ top: Math.max(0, top), behavior: reduced() ? 'auto' : 'smooth' });
  });
  return () => { drawn = ''; paint(); };
}
