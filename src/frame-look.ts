// A page of the extension drawn inside a panel on a website: bfb's own styles
// and palette. The website's side draws only the box's edge and shadow.
import { BASE_CSS } from './css/base';
import { CONTROLS_CSS } from './css/controls';
import { FOUND_FILE_CSS } from './css/found-file';
import { FRAME_CSS } from './css/frame';
import { OVERLAYS_CSS } from './css/overlays';
import { PALETTES_CSS } from './css/palettes';
import { PARTS_CSS } from './css/parts';
import { VOICE_CSS } from './css/voice';
import { applyFonts, dressPage, resolveTheme, wearLook } from './theme';

// Only what these frames draw, in the order styles.ts joins it: they open over other people's pages, where each byte is a wait.
const LOOK = BASE_CSS + PARTS_CSS + OVERLAYS_CSS + FRAME_CSS + FOUND_FILE_CSS + VOICE_CSS + PALETTES_CSS + CONTROLS_CSS;

/** Put the content in, styled. Returns its root and what makes it dark or light with the panel. */
export function frameLook(html: string, css = ''): { fe: HTMLElement; dress(dark: boolean): void } {
  const style = document.createElement('style');
  style.textContent = LOOK + 'body{margin:0}#fe{background:none;min-height:0;height:100vh;padding:0;overflow:auto}' + css;
  document.head.append(style);
  document.body.innerHTML = `<div id="fe">${html}</div>`;
  const fe = document.getElementById('fe')!;
  dressPage(fe);
  return { fe, dress(dark) { fe.dataset.mode = dark ? 'dark' : 'light'; fe.dataset.theme = resolveTheme(dark ? 'dark' : 'light'); wearLook(fe); applyFonts(fe); } };
}
