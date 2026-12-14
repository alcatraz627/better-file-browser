// Moves parts that already exist; adds no feature. The rail becomes a column of the window, the path
// joins the tools it shares a line with, and the tools that act on this page sit at the end of the tabs.
export function layout() {
  const $ = id => document.getElementById(id);
  const fe = $('fe'), side = $('fe-side'), rail = $('fe-rail'), bar = $('fe-bar'), tabs = $('fe-tabbar');
  if (!fe || !side || !rail || !bar || !tabs || $('ck-rail') || document.documentElement.classList.contains('bfb-web')) return;

  const col = document.createElement('div');
  col.id = 'ck-rail';
  fe.prepend(col);
  col.append($('fe-side-toggle'), rail, $('fe-bug-btn'), $('fe-theme-btn'), $('fe-help-btn'), $('fe-settings-btn'));
  rail.setAttribute('aria-orientation', 'vertical');

  tabs.after(bar);
  tabs.append($('fe-phone-btn'), $('fe-term-btn'), $('fe-bm-btn'));
  if ($('fe-fp-meta')) $('fe-statusbar').prepend($('fe-fp-meta'));
  document.documentElement.dataset.ck = '';

  // The rail now stays when the sidebar is hidden, so a press on it has to bring the sidebar back.
  // In a narrow window, a second press on the open lens still closes it, as it did inside the sidebar.
  let was = null;
  addEventListener('pointerdown', e => { was = side.classList.contains('open') ? e.target.closest?.('.fe-rail-btn.on') : null; }, true);
  rail.addEventListener('click', e => {
    const b = e.target.closest('.fe-rail-btn');
    if (!b) return;
    if (side.style.display === 'none') $('fe-side-toggle').click();
    else if (b === was) side.classList.remove('open');
  });
}
