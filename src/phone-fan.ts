// The floating bar of a page on a phone: the few things you do most there, in
// thumb reach over the page. Its round button folds the bar away and brings it
// back. Pressing that button and sliding up instead opens every action as a
// list to run a finger along; letting go does the one under it. Holding the
// button first picks the whole bar up, to leave it at either side and any height.
import { fanPref } from './storage';
import { UI_ICON } from './control-icons';
import { esc } from './utils';

export interface FanItem {
  label: string; icon: string;
  run(): void;
  /** False while this page has nothing for it to do. */
  can?(): boolean;
}

const HOLD = 320;      // ms a finger rests before it picks the bar up
const SLIDE = 14;      // px of travel that turn a press into a slide

/** A tick in the hand, on phones that have one. */
export const tick = (ms = 8): void => { navigator.vibrate?.(ms); };

/** Put a floating bar on the page. `kind` keeps where it was left for pages of one kind; `more` shows in the list only. */
export function mountFan(host: HTMLElement, kind: string, main: FanItem[], more: FanItem[], startOpen: boolean): void {
  const el = document.createElement('div');
  el.id = 'bfb-fan';
  el.setAttribute('role', 'toolbar');
  el.setAttribute('aria-label', 'Actions');
  el.innerHTML = `<div class="bfb-fan-list" role="presentation"></div><div class="bfb-fan-row"></div><button type="button" class="bfb-fan-knob" aria-label="Actions">${UI_ICON.stack}</button>`;
  host.append(el);
  const row = el.querySelector<HTMLElement>('.bfb-fan-row')!, list = el.querySelector<HTMLElement>('.bfb-fan-list')!, knob = el.querySelector<HTMLElement>('.bfb-fan-knob')!;
  const kept = () => fanPref.get()[kind] ?? { side: 'right', up: 0, open: startOpen };
  const keep = (change: Partial<ReturnType<typeof kept>>) => { fanPref.set({ ...fanPref.get(), [kind]: { ...kept(), ...change } }); place(); };
  const usable = (l: FanItem[]) => l.filter(i => i.can?.() ?? true);
  let shown: FanItem[] = [];

  function place(): void {
    const k = kept();
    el.dataset.side = k.side;
    el.toggleAttribute('data-open', k.open);
    el.style.setProperty('--up', `${k.up}px`);
    knob.setAttribute('aria-expanded', String(k.open));
  }
  let drawn = '';
  /** Draw the bar only when what it offers has changed, so a press never loses its button. */
  const draw = () => {
    const html = usable(main).map(i => `<button type="button" data-do="${main.indexOf(i)}">${i.icon}<span>${esc(i.label)}</span></button>`).join('');
    if (html !== drawn) row.innerHTML = drawn = html;
  };
  row.addEventListener('click', e => {
    const at = (e.target as Element).closest<HTMLElement>('[data-do]')?.dataset.do;
    if (at) { tick(); main[Number(at)].run(); }
  });
  // Buttons on the page come and go (an editor opens, a file has no headings), so the bar is drawn again when it is about to be used.
  let due = 0;
  new MutationObserver(() => { due ||= requestAnimationFrame(() => { due = 0; if (!el.dataset.busy) draw(); }); }).observe(document.getElementById('fe-main')!, { subtree: true, attributes: true, attributeFilter: ['hidden'] });

  knob.addEventListener('contextmenu', e => e.preventDefault());
  knob.addEventListener('pointerdown', e => {
    const y0 = e.clientY, x0 = e.clientX, up0 = kept().up;
    let mode: 'press' | 'slide' | 'move' = 'press', at = -1;
    knob.setPointerCapture(e.pointerId);
    const hold = setTimeout(() => { mode = 'move'; el.dataset.busy = 'move'; tick(18); }, HOLD);
    const under = (y: number) => [...list.children].findIndex(c => { const r = c.getBoundingClientRect(); return y >= r.top && y < r.bottom; });
    const move = (m: PointerEvent) => {
      if (mode === 'press') {
        if (Math.hypot(m.clientX - x0, m.clientY - y0) < SLIDE) return;
        clearTimeout(hold);
        mode = 'slide';
        shown = usable([...main, ...more]).reverse();
        list.innerHTML = shown.map(i => `<span>${i.icon}${esc(i.label)}</span>`).join('');
        el.dataset.busy = 'slide';
        // Up near the top the list hangs down instead, with the first action nearest again.
        const down = el.getBoundingClientRect().top < list.offsetHeight + 12;
        el.toggleAttribute('data-down', down);
        if (down) { shown.reverse(); list.append(...[...list.children].reverse()); }
        tick(12);
      }
      if (mode === 'slide') {
        const to = under(m.clientY);
        if (to === at) return;
        list.children[at]?.classList.remove('on');
        at = to;
        if (at >= 0) { list.children[at].classList.add('on'); tick(); }
      } else {
        const room = host.clientHeight - el.offsetHeight - 160, up = Math.round(Math.max(0, Math.min(room, up0 + y0 - m.clientY)));
        const side = m.clientX < innerWidth / 2 ? 'left' : 'right';
        el.style.setProperty('--up', `${up}px`);
        if (side !== el.dataset.side) { el.dataset.side = side; tick(); }
      }
    };
    const end = (u: PointerEvent) => {
      clearTimeout(hold);
      knob.removeEventListener('pointermove', move);
      delete el.dataset.busy;
      if (u.type === 'pointercancel') { place(); return; }
      if (mode === 'press') { tick(); keep({ open: !kept().open }); }
      else if (mode === 'move') { tick(12); keep({ side: el.dataset.side === 'left' ? 'left' : 'right', up: parseInt(el.style.getPropertyValue('--up'), 10) || 0 }); }
      else if (at >= 0) { tick(18); shown[at].run(); }
    };
    knob.addEventListener('pointermove', move);
    knob.addEventListener('pointerup', end, { once: true });
    knob.addEventListener('pointercancel', end, { once: true });
  });
  // A keyboard or a screen reader presses it without a pointer.
  knob.addEventListener('click', e => { if (e.detail === 0) keep({ open: !kept().open }); });
  draw(); place();
}
