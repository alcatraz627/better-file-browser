// Key badges: hold ⌥ alone for a moment and every control with a key shows it.
import { currentKeys, keyCap } from './key-overrides';
import { KEYMAP } from './keymap';
import { raise } from './layer';
import { esc } from './utils';

const visible = (x: Element | null): x is HTMLElement => !!x && (x as HTMLElement).checkVisibility();

export function keyBadges(fe: HTMLElement): void {
  let hintTimer: ReturnType<typeof setTimeout> | null = null;
  let hints: HTMLElement | null = null;
  const hideHints = () => { if (hintTimer) clearTimeout(hintTimer); hintTimer = null; hints?.remove(); hints = null; };
  // Badges of neighbouring controls (the lens rail, the view switcher) are
  // wider than the controls are apart, so a badge that would cover another
  // drops one line lower until it has room.
  function layOutHints(box: HTMLElement): void {
    const placed: { x0: number; x1: number; y: number }[] = [];
    const badges = [...box.querySelectorAll<HTMLElement>(':scope > kbd')].sort((a, b) => Number(a.dataset.x) - Number(b.dataset.x));
    for (const b of badges) {
      const cx = Number(b.dataset.x), w = b.offsetWidth;
      let y = Number(b.dataset.y);
      const hit = () => placed.some(p => Math.abs(p.y - y) < 22 && cx - w / 2 < p.x1 + 3 && cx + w / 2 > p.x0 - 3);
      for (let n = 0; hit() && n < 6; n++) y += 22;
      placed.push({ x0: cx - w / 2, x1: cx + w / 2, y });
      b.style.setProperty('--x', cx + 'px');
      b.style.setProperty('--y', y + 'px');
    }
  }
  function showHints(): void {
    hideHints();
    hints = document.createElement('div');
    hints.className = 'fe-hints';
    const spots: [HTMLElement, string][] = [];
    // Controls that repeat down a list (a row's Copy path) would cover the page in badges, so only one-off controls get one.
    for (const d of KEYMAP) {
      const key = currentKeys(d.id)[0];
      if (!d.button?.startsWith('#') || !key) continue;
      document.querySelectorAll<HTMLElement>(d.button).forEach(x => { if (visible(x)) spots.push([x, key]); });
    }
    const jump = currentKeys('tab-jump')[0];
    if (jump) document.querySelectorAll<HTMLElement>('#fe-tabs .fe-tab').forEach((t, i) => { if (i < 9 && visible(t)) spots.push([t, jump.replace('1…9', String(i + 1))]); });
    // Sort has no key of its own: the first key of its chords (s n, s m, ...) starts them, and the chord pill lists the rest.
    const sort = document.getElementById('fe-sg-btn'), chord = currentKeys('sort-name')[0]?.split(' ')[0];
    if (chord && visible(sort)) spots.push([sort, chord]);
    hints.innerHTML = spots.map(([x, k]) => { const r = x.getBoundingClientRect(); return `<kbd data-x="${Math.round(r.left + r.width / 2)}" data-y="${Math.round(r.bottom - 6)}">${esc(k)}</kbd>`; }).join('')
      + `<div class="fe-hints-tip">${[['palette', 'every command'], ['keys', 'keyboard map'], ['area-next', 'next area']].map(([id, what]) => { const cap = keyCap(id); return cap && `${cap} ${what}`; }).filter(Boolean).join(' · ')}</div>`;
    fe.appendChild(hints);
    raise(hints);
    layOutHints(hints);
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Alt' && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.repeat) { hideHints(); hintTimer = setTimeout(showHints, 450); }
    else hideHints();
  }, true);
  document.addEventListener('keyup', e => { if (e.key === 'Alt') hideHints(); }, true);
  window.addEventListener('blur', hideHints);
  document.addEventListener('pointerdown', hideHints, true);
}
