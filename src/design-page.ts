// The design system on a page of its own, design.html, with a theme and a
// palette to try. What it shows is design-parts.ts, the same as Settings' Design tab.
// `design.html?light,rose` opens it in one look, for a screenshot.
import { CSS } from './styles';
import { UI_CSS } from './styles-ui';
import { SHELL_CSS } from './styles-shell';
import { segHtml, ddHtml, type ValuedEl } from './controls';
import { PALETTES } from './storage';
import { dressPage } from './theme';
import { DESIGN_CSS, mountDesign } from './design-parts';

const PAGE_CSS = `
html,body{height:auto;overflow:auto;margin:0}
#fe{container:ds/inline-size;display:block;height:auto;min-height:100vh;background:var(--sky);color:var(--tx);font:var(--type-ui) -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}
.ds-page{display:grid;grid-template-columns:200px minmax(0,1fr);gap:var(--sp-8);max-width:1240px;margin:0 auto;padding:var(--sp-8) var(--sp-6) var(--sp-9)}
.ds-nav{position:sticky;top:var(--sp-8);align-self:start;display:flex;flex-direction:column;gap:var(--sp-1);max-height:calc(100vh - var(--sp-9));overflow:auto}
.ds-nav-g{font-size:var(--type-micro);font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--dm);margin:var(--sp-5) 0 var(--sp-2) var(--sp-3)}
.ds-nav-g:first-child{margin-top:0}
.ds-nav a{display:flex;gap:var(--sp-3);align-items:baseline;padding:var(--sp-2) var(--sp-3);border-radius:var(--row-r);color:var(--mt);text-decoration:none}
.ds-nav a:hover{background:var(--hover);color:var(--tx)}
.ds-nav a.on{background:var(--on);color:var(--ac)}
.ds-nav b{font:500 var(--type-micro) var(--mono);color:var(--dm);min-width:2ch}
.ds-head{display:flex;align-items:center;gap:var(--sp-5);flex-wrap:wrap;margin-bottom:var(--sp-7)}
.ds-head h1{font-size:var(--type-title);font-weight:600;margin:0 auto 0 0}
.ds-head p{flex-basis:100%;margin:0;color:var(--mt)}
/* On a phone the list of sections goes above them, as rows that wrap. */
@container ds (max-width:720px){
  .ds-page{grid-template-columns:minmax(0,1fr);padding:var(--sp-6) var(--sp-5) var(--sp-9)}
  .ds-nav{position:static;flex-flow:row wrap;max-height:none}
  .ds-nav-g{flex-basis:100%}
}
`;

const style = document.createElement('style');
style.textContent = CSS + UI_CSS + SHELL_CSS + DESIGN_CSS + PAGE_CSS;
document.head.appendChild(style);
const fe = document.createElement('div');
fe.id = 'fe';
const [askedTheme, askedPalette] = location.search.slice(1).split(',');
fe.dataset.theme = askedTheme === 'light' ? 'light' : 'dark';
fe.dataset.palette = PALETTES.includes(askedPalette) ? askedPalette : 'slate';
fe.dataset.sky = 'aurora';
fe.dataset.glow = 'palette';
document.body.appendChild(fe);
dressPage(fe);
const design = mountDesign(fe, {
  alone: true,
  head: `<div class="ds-head">
      <h1>Better File Browser design system</h1>
      ${segHtml('ds-theme', [{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }], 'Theme')}
      ${ddHtml('ds-palette', PALETTES.map(p => ({ value: p, label: p[0].toUpperCase() + p.slice(1) })), 'Palette')}
      <p>Every token and shared part, drawn by the app's own code. Click a token or an icon to copy it.</p>
    </div>`,
});
const theme = document.getElementById('ds-theme') as ValuedEl, palette = document.getElementById('ds-palette') as ValuedEl;
theme.value = fe.dataset.theme; palette.value = fe.dataset.palette;
theme.addEventListener('change', () => { fe.dataset.theme = theme.value; design.values(); });
palette.addEventListener('change', () => { fe.dataset.palette = palette.value; design.values(); });
// The sections are drawn after Chrome looked for the one in the address.
document.getElementById(location.hash.slice(1))?.scrollIntoView();
