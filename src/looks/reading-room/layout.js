// The path bar joins the sheet: its path becomes the sheet's title and its seven buttons sit at the end of the tab
// row. The bar element itself stays whole around both, so the keyboard's "path" area still finds everything in it.
export function layout() {
  const fe = document.getElementById('fe'), main = document.getElementById('fe-main'), bar = document.getElementById('fe-bar');
  if (!fe || !main || !bar || document.documentElement.classList.contains('bfb-web')) return;
  const keys = document.createElement('div');
  keys.id = 'fe-keys';
  keys.append(...[...bar.children].filter(b => b.matches('button') && b.id !== 'fe-side-toggle'));
  bar.append(keys);
  main.prepend(bar);
  fe.dataset.room = '';
}
