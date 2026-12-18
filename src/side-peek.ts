// While the sidebar is hidden, the left edge of the page brings it back for a
// moment. A thin zone along the edge brightens as the pointer comes near and
// slides the sidebar over the page when the pointer reaches it. The sidebar
// stays while the pointer is on it, or left of it at the screen's edge, and
// slides away as soon as the pointer leaves (Settings, Sidebar, Peek closes
// can make it wait), on Esc, or on a click elsewhere. A menu opened from it,
// or typing in one of its fields, keeps it open; Esc there belongs to the field.
import { el } from './el';
import { getSettings } from './storage';
import { slidePeek } from './motion';
import { sidebarShown } from './side-shown';
import { openLayer, type Layer } from './layer';

/// How far past its own edge the pointer still counts as on the sidebar.
const SLACK_PX = 10;
const AT_ONCE = 1;
// Settings, Sidebar, Edge peek tunes these; each is read when it is used, so a change applies at once.
const nearPx = () => getSettings().peekNearPx ?? 48;
const openMs = () => getSettings().peekOpenMs ?? 0;

export function initSidePeek(): void {
  const fe = el('fe'), side = el('fe-side');
  const edge = document.createElement('div');
  edge.id = 'fe-edge';
  edge.title = 'Show the sidebar';
  edge.dataset.size = getSettings().peekEdge ?? 'normal';
  fe.append(edge);
  let layer: Layer | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  const peeking = () => !!layer?.open;
  const typing = () => !!side.querySelector('input:focus, textarea:focus, [contenteditable="true"]:focus');
  const syncEdge = () => { edge.hidden = peeking() || sidebarShown(); };
  const stay = () => { if (timer) { clearTimeout(timer); timer = null; } };

  // As a layer it sits above the page, takes Esc before the editor under it,
  // and closes on a press elsewhere.
  let leaving: Animation | null = null;
  const open = () => {
    if (peeking() || sidebarShown()) return;
    leaving?.cancel();
    leaving = null;
    side.style.display = '';
    side.classList.add('peek');
    edge.classList.remove('near');
    layer = openLayer(side, { kind: 'popover', place: 'none', focus: 'none', label: 'Sidebar', keepOnEsc: typing,
      onClose: () => {
        stay();
        layer = null;
        const away = () => {
          leaving = null;
          side.classList.remove('peek');
          if (!sidebarShown()) side.style.display = 'none';
          syncEdge();
        };
        // Shown for good mid-peek: it is part of the page now, so nothing slides away.
        if (sidebarShown() || !side.classList.contains('peek')) away(); else leaving = slidePeek(side, false, away);
        syncEdge();
      } });
    slidePeek(side, true);
    syncEdge();
  };
  const close = () => { stay(); layer?.close('api'); };
  const later = () => {
    if (timer) return;
    const ms = getSettings().peekCloseMs ?? AT_ONCE;
    if (ms) timer = setTimeout(() => { timer = null; if (!typing()) close(); }, ms);
  };
  const follow = (e: PointerEvent) => {
    if (!peeking() || e.buttons) return;
    const r = side.getBoundingClientRect();
    const on = e.clientX <= r.right + SLACK_PX && e.clientY >= r.top - SLACK_PX && e.clientY <= r.bottom + SLACK_PX;
    const over = e.target instanceof Element ? e.target.closest('[data-layer]') : null;
    if (on || (over && over !== side)) stay(); else later();
  };

  // With a delay set, the pointer has to rest on the edge; passing over it opens nothing.
  let opening: ReturnType<typeof setTimeout> | null = null;
  edge.addEventListener('pointerenter', () => { const ms = openMs(); if (!ms) open(); else opening = setTimeout(() => { opening = null; open(); }, ms); });
  edge.addEventListener('pointerleave', () => { if (opening) { clearTimeout(opening); opening = null; } });
  side.addEventListener('pointerenter', () => { if (leaving) open(); });
  document.addEventListener('pointermove', follow, { passive: true });
  document.documentElement.addEventListener('pointerleave', follow);
  side.addEventListener('focusout', () => { if (peeking() && !side.matches(':hover')) later(); });
  // The zone shows itself only as the pointer nears the edge.
  document.addEventListener('pointermove', e => {
    if (edge.hidden) return;
    edge.classList.toggle('near', e.clientX < nearPx());
  }, { passive: true });
  document.addEventListener('pointerleave', () => edge.classList.remove('near'));
  // The sidebar shown or hidden for good (the toolbar button, Settings, editing) ends a peek.
  new MutationObserver(() => {
    if (peeking() && !side.classList.contains('peek')) close();
    syncEdge();
  }).observe(side, { attributes: true, attributeFilter: ['style', 'class'] });
  syncEdge();
}
