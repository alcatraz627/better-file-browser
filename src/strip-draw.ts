// How a tab is drawn: its icon and a name that keeps its extension when cut
// short, and pinned tabs held at the left edge while the rest scroll under them.
import { UI_ICON } from './control-icons';
import { icoFolder, icoPath } from './icons';
import { currentKeys } from './key-overrides';
import { splitLabel, type Tab } from './tabs';
import { esc, fileHref } from './utils';

export function tabDrawing(el: HTMLElement) {
  // A cut-off name keeps its start and any extension: the head is trimmed to
  // the room left and ends in an ellipsis, measured so no gap opens before
  // the extension (a CSS ellipsis stops a part-character short of the edge).
  function fitHeads(): void {
    for (const head of el.querySelectorAll<HTMLElement>('.fe-tab-head')) {
      const full = head.dataset.full ?? head.textContent ?? '';
      head.dataset.full = full;
      head.textContent = full;
      if (head.scrollWidth <= head.clientWidth) continue;
      let lo = 0, hi = full.length;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        head.textContent = full.slice(0, mid) + '…';
        if (head.scrollWidth <= head.clientWidth) lo = mid; else hi = mid - 1;
      }
      head.textContent = full.slice(0, lo).trimEnd() + '…';
    }
  }
  function lblHtml(label: string, keep = 0): string {
    const { head, tail } = splitLabel(label, keep);
    return `<span class="fe-tab-lbl"><span class="fe-tab-head">${esc(head)}</span>${tail ? `<span class="fe-tab-tail">${esc(tail)}</span>` : ''}</span>`;
  }
  function tabHtml(t: Tab, i: number, on: boolean, label: string, keep: number, up: Tab | null): string {
    const ico = t.kind === 'file'
      ? `<span class="fe-tab-ico">${icoPath(t.path)}</span>`
      : `<span class="fe-tab-ico">${icoFolder(t.label)}</span>`;
    const jump = i < 9 ? currentKeys('tab-jump')[0]?.replace('1…9', String(i + 1)) : '';
    const tip = t.path + (up ? `\nEsc goes back to ${up.label}` : jump && !on ? `\n${jump} jumps here` : '');
    return `<a class="fe-tab${on ? ' on' : ''}${t.pinned ? ' pinned' : ''}"${on ? ' aria-current="page"' : ''} draggable="false" data-id="${esc(t.id)}" href="${esc(fileHref(t.path))}" title="${esc(tip)}">
      ${ico}${lblHtml(label, keep)}
      <button class="btn fe-tab-more" data-icon data-size="xs" data-id="${esc(t.id)}" title="Path, save, pin, close others">${UI_ICON.more}</button>
      ${t.pinned ? '' : `<button class="btn fe-tab-x" data-icon data-size="xs" data-tone="danger" data-id="${esc(t.id)}" title="Close">${UI_ICON.close}</button>`}
    </a>`;
  }
  // Pinned tabs stay at the left edge while the rest scroll under them, side
  // by side, each stuck where the ones before it end.
  // A pinned tab that changes size later (a font, density or a strip that was
  // hidden while drawing) moves the ones after it.
  const pinSizes = new ResizeObserver(() => pinLeft());
  function pinLeft(): void {
    let x = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const pins = [...el.querySelectorAll<HTMLElement>('.fe-tab.pinned')];
    for (const a of pins) {
      a.classList.toggle('pin-end', a === pins[pins.length - 1]);
      a.style.left = x + 'px';
      x += a.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0);
    }
    el.style.scrollPaddingLeft = (pins.length ? x + 24 : x) + 'px';
    slideUnder();
  }
  // Nothing is painted over the sky to hide a tab that slides under the pinned ones: the tab itself fades there.
  function slideUnder(): void {
    const end = el.querySelector<HTMLElement>('.fe-tab.pin-end')?.getBoundingClientRect().right;
    for (const t of el.querySelectorAll<HTMLElement>('.fe-tab:not(.pinned)')) {
      const under = end === undefined ? 0 : Math.round(end - t.getBoundingClientRect().left);
      t.classList.toggle('under', under > 0);
      if (under > 0) t.style.setProperty('--under', under + 'px');
    }
  }
  el.addEventListener('scroll', slideUnder, { passive: true });
  function watchPins(): void {
    pinSizes.disconnect();
    el.querySelectorAll<HTMLElement>('.fe-tab.pinned').forEach(a => pinSizes.observe(a, { box: 'border-box' }));
  }
  return {
    /** One tab; `up` is the tab it was opened from, when this one is in front. */
    tab: tabHtml, label: lblHtml,
    /** Fit what was just drawn to the room there is. */
    settle(): void { pinLeft(); watchPins(); fitHeads(); },
  };
}
