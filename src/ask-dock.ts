// The chat docked at the right of the page: the sidebar's own chat moves into a
// pane there, full height, with the page live beside it. The place is
// remembered, and a window too narrow for it has the chat back in the sidebar.
import { emptyHtml } from './empty-state';
import { UI_ICON } from './control-icons';
import { onPhone } from './phone';
import { PANE_EDGE, sidePane } from './side-pane';
import { flagPref, jsonPref, numberPref } from './storage';

const MIN = 340;
const want = flagPref('bfb-ask-dock-v1', false);
const width = numberPref('bfb-ask-dock-w-v1', 0, n => n === 0 || n >= MIN);

export interface DockParts {
  /** The chat, wherever it stands now. */
  box: HTMLElement;
  /** The button in its header that docks it and puts it back. */
  btn: HTMLElement;
  /** Before the chat changes place: whatever lies over the page with the chat in it closes. */
  leaving(): void;
  /** It moved, by hand or because the window's size changed. */
  moved(docked: boolean, byHand: boolean): void;
}
export interface Dock { docked(): boolean; toggle(): void }

export function chatDock(p: DockParts): Dock {
  const body = document.getElementById('fe-body');
  const room = matchMedia('(min-width:1100px)');
  let pane: HTMLElement | null = null;
  const gap = document.createElement('div');
  gap.className = 'fe-ask-away';
  gap.innerHTML = emptyHtml('empty', 'The chat is docked', { icon: UI_ICON.ai, actions: [{ a: 'back', label: 'Bring back', title: 'Show the chat here again', icon: UI_ICON.prev }] });
  gap.querySelector('[data-a="back"]')!.addEventListener('click', () => toggle());

  // What stands in the pane: the chat, or the note the preview left there while it has the chat beside a file.
  const inPane = () => pane?.querySelector<HTMLElement>(':scope > :is(#fe-ask,.fe-ask-away)') ?? null;
  function make(): HTMLElement {
    const el = document.createElement('aside');
    el.id = 'fe-ask-dock';
    el.setAttribute('aria-label', 'Chat');
    el.innerHTML = PANE_EDGE;
    body!.append(el);
    const wide = matchMedia('(min-width:1800px)'), tight = () => el.toggleAttribute('data-tight', !wide.matches);
    wide.addEventListener('change', tight);
    tight();
    sidePane(el, { width, min: MIN, label: 'Resize the chat', at: 'right' });
    return el;
  }
  function paint(): void {
    const on = !!inPane();
    p.btn.classList.toggle('on', on);
    p.btn.title = on ? 'Back to the sidebar' : 'Dock at the right';
    p.btn.setAttribute('aria-label', p.btn.title);
  }
  function place(byHand: boolean): void {
    const on = want.get() && room.matches && !!body && !onPhone();
    if (on === !!inPane()) return;
    p.leaving();
    if (on) {
      pane ??= make();
      pane.hidden = false;
      // Only a dock asked for slides in; one a page opens with is simply there.
      pane.classList.toggle('arriving', byHand);
      const chat = p.box;
      chat.replaceWith(gap);
      pane.prepend(chat);
    } else {
      gap.replaceWith(inPane()!);
      pane!.hidden = true;
    }
    paint();
    p.moved(on, byHand);
  }
  function toggle(): void { want.set(!inPane()); place(true); }

  p.btn.hidden = !body || onPhone() || !room.matches;
  room.addEventListener('change', () => { p.btn.hidden = !room.matches; place(false); });
  want.onChange(() => place(false));
  p.btn.addEventListener('click', toggle);
  paint();
  place(false);
  return { docked: () => !!inPane(), toggle };
}

/** The chat to go on showing on the next page: the one whose answer linked to it. */
interface Carried { to: string; subject: string; id: string }
const carried = jsonPref<Carried | null>('bfb-ask-carry-v1', null, v => v === null || typeof (v as Carried)?.subject === 'string', 'tab');
const same = (a: string, b: string) => a.replace(/\/$/, '') === b.replace(/\/$/, '');

/** An answer's link is being followed to `to`: the chat it came from comes along. */
export const carryChat = (to: string, subject: string, id: string): void => carried.set({ to, subject, id });
/** The chat that came along to this page, which stays through a reload until the page's own chat is asked for. */
export function carriedTo(page: string): Carried | null {
  const c = carried.get();
  if (c && !same(c.to, page)) { carried.set(null); return null; }
  return c;
}
export const dropCarried = (): void => { if (carried.get()) carried.set(null); };
