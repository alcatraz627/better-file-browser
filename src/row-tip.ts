// The card that shows while the pointer rests on a row: its facts, and a warning
// when there is one, from the row's data-tip JSON.
import { el } from './el';
import { raise, topmost } from './layer';
import { esc } from './utils';

/** Returns what puts the card away. */
export function rowTip(scroll: HTMLElement): () => void {
  const tip = el('fe-tip');
  let tipTimeout: ReturnType<typeof setTimeout>;
  scroll.addEventListener('mousemove', e => {
    if (matchMedia('(hover:none)').matches) return;   // a tap also moves the mouse, and nothing would take the card away
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-tip]');
    if (!target) { hideTip(); return; }
    clearTimeout(tipTimeout);
    tipTimeout = setTimeout(() => showTip(target, e), 300);
  });
  scroll.addEventListener('mouseleave', hideTip);
  function showTip(target: HTMLElement, ev: MouseEvent): void {
    // While a menu or dialog is open, the row under the pointer is not what
    // the person is looking at; its card would cover the menu.
    if (topmost()) return;
    try {
      const d = JSON.parse(target.getAttribute('data-tip') ?? '{}');
      const iconHtml  = d.icon  ? `<span class="tip-icon">${d.icon}</span>` : '';
      const linesHtml = (d.lines || []).map((l: string) => `<div class="tip-line">${esc(l)}</div>`).join('');
      const warnHtml  = d.warn  ? `<div class="tip-warn">⚠ ${esc(d.warn)}</div>` : '';
      tip.innerHTML = `<div class="tip-header">${iconHtml}<span class="tip-name">${esc(d.name || '')}</span></div>${linesHtml}${warnHtml}`;
    } catch {
      tip.innerHTML = `<div class="tip-name">${esc(target.getAttribute('data-tip') ?? '')}</div>`;
    }
    raise(tip);
    tip.classList.add('show');
    positionTip(ev);
  }
  function hideTip(): void { clearTimeout(tipTimeout); tip.classList.remove('show'); }
  document.addEventListener('mousemove', e => { if (tip.classList.contains('show')) positionTip(e); });
  function positionTip(e: MouseEvent): void {
    const vw = window.innerWidth, vh = window.innerHeight;
    const tw = tip.offsetWidth || 280, th = tip.offsetHeight || 100;
    let x = e.clientX + 14, y = e.clientY + 14;
    if (x + tw > vw - 8) x = e.clientX - tw - 10;
    if (y + th > vh - 8) y = e.clientY - th - 10;
    tip.style.left = x + 'px';
    tip.style.top  = y + 'px';
  }
  return hideTip;
}
