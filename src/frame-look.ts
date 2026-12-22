// A page of the extension drawn inside a panel on a website: bfb's own styles
// and look, with nothing behind it, since the panel draws the box.
import { CSS } from './styles';
import { UI_CSS } from './styles-ui';
import { applyFonts, dressPage, resolveTheme, wearLook } from './theme';

/** Put the content in, styled. Returns its root and what makes it dark or light with the panel. */
export function frameLook(html: string, css = ''): { fe: HTMLElement; dress(dark: boolean): void } {
  const style = document.createElement('style');
  style.textContent = CSS + UI_CSS + 'html,body,#fe{background:transparent!important;margin:0}#fe{min-height:0;height:100vh;padding:0;overflow:auto}' + css;
  document.head.append(style);
  document.body.innerHTML = `<div id="fe">${html}</div>`;
  const fe = document.getElementById('fe')!;
  dressPage(fe);
  return { fe, dress(dark) { fe.dataset.mode = dark ? 'dark' : 'light'; fe.dataset.theme = resolveTheme(dark ? 'dark' : 'light'); wearLook(fe); applyFonts(fe); } };
}
