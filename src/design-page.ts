// The design-system page: every token and every shared part, drawn with the
// app's own stylesheet and controls, in either theme and any palette. It is the
// reference a review compares against: a part shown here is the part the app
// uses, so a change to the app shows here by itself. Click a token or an icon
// to copy its name.
import { CSS } from './styles';
import { UI_CSS } from './styles-ui';
import { SHELL_CSS } from './styles-shell';
import { segHtml, ddHtml, sliderHtml, chipsHtml, switchHtml, checkHtml, upgradeControls, type ValuedEl } from './controls';
import { UI_ICON } from './control-icons';
import { PALETTES } from './storage';
import { COLORS, COLOR_HEX, swatchesHtml } from './colours';
import { MOTIONS } from './sky';
import { KEYMAP } from './keymap';
import { emptyHtml } from './empty-state';
import { esc } from './utils';

const PAGE_CSS = `
html,body{height:auto;overflow:auto;margin:0;background:var(--bg)}
#fe{display:block;height:auto;min-height:100vh;color:var(--tx);font:var(--type-ui) -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}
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
.ds-sec{margin-bottom:var(--sp-9);scroll-margin-top:var(--sp-7)}
.ds-sec > h2{display:flex;gap:var(--sp-4);align-items:baseline;font-size:var(--type-title);font-weight:600;margin:0 0 var(--sp-2)}
.ds-sec > h2 b{font:500 var(--type-small) var(--mono);color:var(--dm)}
.ds-sec > p{color:var(--mt);margin:0 0 var(--sp-5);max-width:72ch}
.ds-card{background:var(--card);border:1px solid var(--bd);border-radius:var(--pop-r);padding:var(--sp-5) var(--sp-6)}
.ds-card + .ds-card{margin-top:var(--sp-4)}
.ds-from{margin-top:var(--sp-3);font-size:var(--type-micro);color:var(--dm)}
.ds-from code{font-family:var(--mono)}
.ds-row{display:flex;align-items:center;gap:var(--sp-4);flex-wrap:wrap;padding:var(--sp-3) 0}
.ds-row + .ds-row{border-top:1px solid var(--bd)}
.ds-lbl{min-width:150px;color:var(--mt);font-size:var(--type-small)}
.ds-sws{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:var(--sp-3);flex:1}
.ds-sw{display:grid;grid-template-rows:var(--bar-h) auto auto;gap:var(--sp-1);padding:var(--sp-2);border:0;border-radius:var(--row-r);background:none;color:var(--tx);font:inherit;text-align:left;cursor:copy}
.ds-sw:hover{background:var(--hover)}
.ds-sw i{border-radius:var(--r-sm);border:1px solid var(--bd)}
.ds-sw span{font:500 var(--type-micro) var(--mono)}
.ds-sw small{font:var(--type-micro) var(--mono);color:var(--dm);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ds-copy{cursor:copy}
[data-copied] small,[data-copied] .ds-ico-n{color:var(--tone-ok)}
.ds-bar{height:var(--sp-5);background:var(--ac);border-radius:var(--r-xs)}
.ds-box{display:inline-block;background:var(--s2);border:1px solid var(--bd2)}
.ds-val{font:var(--type-micro) var(--mono);color:var(--dm)}
.ds-icons{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:var(--sp-2);margin-top:var(--sp-4)}
.ds-ico{display:grid;justify-items:center;gap:var(--sp-2);padding:var(--sp-4) var(--sp-2);border:0;border-radius:var(--row-r);background:none;color:var(--tx);cursor:copy;font:inherit}
.ds-ico:hover{background:var(--hover)}
.ds-ico svg{width:20px;height:20px}
.ds-ico-n{font:var(--type-micro) var(--mono);color:var(--mt)}
.ds-ico[hidden]{display:none}
.ds-mo{width:var(--sp-6);height:var(--sp-6);border-radius:var(--r-sm);background:var(--ac)}
.ds-row:hover .ds-mo{transform:translateX(160px)}
.ds-kbd{display:inline-flex;align-items:center;justify-content:center;min-width:var(--ctl-sm);height:var(--ctl-sm);padding:0 var(--sp-3);border-radius:var(--r-xs);border:1px solid var(--bd2);background:var(--s2);font:500 var(--type-micro) var(--mono);color:var(--tx)}
.ds-keys{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:var(--sp-2) var(--sp-6)}
.ds-key{display:flex;justify-content:space-between;gap:var(--sp-4);padding:var(--sp-2) 0;border-bottom:1px solid var(--bd)}
#fe .ds-menu{position:static;display:flex;flex-direction:column;width:240px;margin-bottom:var(--sp-5);opacity:1;transform:none;visibility:visible}
.ds-guides{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:var(--sp-4)}
.ds-guide{background:var(--card);border:1px solid var(--bd);border-radius:var(--pop-r);padding:var(--sp-5) var(--sp-6)}
.ds-guide h3{margin:0 0 var(--sp-2);font-size:var(--type-ui-strong);font-weight:600}
.ds-guide p{margin:0 0 var(--sp-4);color:var(--mt)}
.ds-dd{display:grid;gap:var(--sp-2)}
.ds-dd div{display:flex;gap:var(--sp-3);align-items:baseline}
.ds-do{flex:none;font-size:var(--type-micro);font-weight:600;min-width:42px;color:var(--tone-ok)}
.ds-dont{flex:none;font-size:var(--type-micro);font-weight:600;min-width:42px;color:var(--tone-danger)}
`;

// What reads a token now, for the line under its swatch.
const valueOf = (token: string) => getComputedStyle(document.getElementById('fe')!).getPropertyValue(token).trim().replace(/\s+/g, ' ');
const swatch = (token: string) => `<button type="button" class="ds-sw" data-copy="var(${token})" title="Copy var(${token})"><i style="background:var(${token})"></i><span>${esc(token.slice(2))}</span><small data-val="${token}"></small></button>`;
const row = (label: string, body: string) => `<div class="ds-row"><span class="ds-lbl">${esc(label)}</span>${body}</div>`;
const from = (where: string) => `<div class="ds-from">from <code>${esc(where)}</code></div>`;

interface Sec { id: string; title: string; intro: string; body: string; where?: string }
const GROUPS: { name: string; secs: Sec[] }[] = [];

const SPACE = ['--sp-1', '--sp-2', '--sp-3', '--sp-4', '--sp-5', '--sp-6', '--sp-7', '--sp-8', '--sp-9'];
const CTL = ['--ctl-xs', '--ctl-sm', '--ctl-md', '--ctl-lg', '--row-h', '--bar-h'];
const RADII = ['--r-xs', '--r-sm', '--row-r', '--pop-r', '--r-full'];
const TYPE = ['--type-micro', '--type-small', '--type-ui', '--type-ui-strong', '--type-title'];
const LEVELS = ['--z-sticky', '--z-panel', '--z-popover', '--z-overlay', '--z-command', '--z-toast', '--z-tip'];
const TIMES = ['--t-fast', '--t-base', '--t-slow', '--t-arrive'];

function sections(): void {
  const btns = (attrs: string) => ['', 'shade', 'outline', 'solid'].map(v =>
    `<button class="btn" ${attrs} ${v ? `data-variant="${v}"` : ''} title="${v || 'plain'}">${UI_ICON.copy}${v ? v[0].toUpperCase() + v.slice(1) : 'Plain'}</button>`).join('');
  const iconBtns = ['', 'shade', 'outline', 'solid'].map(v =>
    `<button class="btn" data-icon ${v ? `data-variant="${v}"` : ''} title="${v || 'plain'} icon button" aria-label="${v || 'plain'}">${UI_ICON.copy}</button>`).join('');
  const icons = Object.entries(UI_ICON).filter(([, svg]) => typeof svg === 'string' && svg.includes('viewBox'));
  const keyed = KEYMAP.filter(d => d.button && d.keys.length);

  GROUPS.push({ name: 'Foundations', secs: [
    { id: 'colour', title: 'Colour', where: 'src/styles.ts, the palettes', intro: 'Surfaces step one layer at a time; text has three weights; states and tones are mixed from these. Every surface reads a token, never a raw colour.', body: [
      row('Surfaces', `<div class="ds-sws">${['--bg', '--s1', '--s2', '--s3', '--card', '--side'].map(swatch).join('')}</div>`),
      row('Text', `<div class="ds-sws">${['--tx', '--mt', '--dm'].map(swatch).join('')}</div>`),
      row('Lines and accent', `<div class="ds-sws">${['--bd', '--bd2', '--ac', '--on', '--hover', '--shade'].map(swatch).join('')}</div>`),
      row('Tones', `<div class="ds-sws">${['--tone-ok', '--tone-warn', '--tone-danger', '--tone-info'].map(swatch).join('')}</div>`),
    ].join('') },
    { id: 'note-colours', title: 'The eight colours', where: 'src/colours.ts', intro: 'Every colour a person picks (an icon rule, a command, a doc icon, a note, a tag) is one of these eight, by name. Each is drawn from the theme, so it reads in dark and light; tags keep the fixed value too, since other apps read them.', body: [
      row('Tokens', `<div class="ds-sws">${COLORS.map(c => swatch(`--nc-${c}`)).join('')}</div>`),
      row('Fixed values', `<div class="ds-sws">${COLORS.map(c => `<button type="button" class="ds-sw" data-copy="${COLOR_HEX[c]}" title="Copy ${COLOR_HEX[c]}"><i style="background:${COLOR_HEX[c]}"></i><span>${c}</span><small>${COLOR_HEX[c]}</small></button>`).join('')}</div>`),
      row('As a picker', `<div class="fe-rp-sw" style="grid-template-columns:repeat(8,26px)">${swatchesHtml('green')}</div>`),
    ].join('') },
    { id: 'type', title: 'Type', where: 'src/styles.ts', intro: 'Five roles; every text in the app maps to one.', body: TYPE.map(t =>
      row(t, `<span class="ds-copy" data-copy="var(${t})" title="Copy var(${t})" style="font-size:var(${t})${t === '--type-ui-strong' || t === '--type-title' ? ';font-weight:600' : ''}">Read the folder, open the file</span>`)).join('') },
    { id: 'space', title: 'Space', where: 'src/styles.ts', intro: 'Every gap and padding is one of these steps.', body: SPACE.map(t =>
      row(t, `<span class="ds-bar ds-copy" data-copy="var(${t})" title="Copy var(${t})" style="width:var(${t})"></span><span class="ds-val" data-val="${t}"></span>`)).join('') },
    { id: 'shape', title: 'Sizes and shape', where: 'src/styles.ts', intro: 'Control heights, row and bar heights, and the corner radii.', body: [
      ...CTL.map(t => row(t, `<span class="ds-box ds-copy" data-copy="var(${t})" title="Copy var(${t})" style="width:120px;height:var(${t});border-radius:var(--row-r)"></span><span class="ds-val" data-val="${t}"></span>`)),
      ...RADII.map(t => row(t, `<span class="ds-box ds-copy" data-copy="var(${t})" title="Copy var(${t})" style="width:64px;height:40px;border-radius:var(${t})"></span><span class="ds-val" data-val="${t}"></span>`)),
    ].join('') },
    { id: 'layers', title: 'Layer levels', where: 'src/layer.ts', intro: 'Each floating kind has a base level; a layer opened from another sits one step above it.', body: LEVELS.map(t =>
      row(t, `<span class="ds-val" data-val="${t}"></span>`)).join('') },
    { id: 'motion', title: 'Motion', where: 'src/motion.ts, src/live-sky.ts', intro: 'Four durations and one ease; reduced motion sets them all to nothing. Hover a row to see its speed. The sky behind the app moves in one of these ways.', body: [
      ...TIMES.map(t => row(t, `<span class="ds-mo" style="transition:transform var(${t}) var(--ease)"></span><span class="ds-val" data-val="${t}"></span>`)),
      row('Movement', MOTIONS.map(([, name]) => `<span class="ds-kbd">${esc(name)}</span>`).join('')),
    ].join('') },
    { id: 'icons', title: 'Icons', where: 'src/control-icons.ts', intro: `One family of ${icons.length} outline icons on a 24-unit grid. Click one to copy its name.`, body:
      `<input id="ds-ico-q" class="tb" type="search" placeholder="Find an icon" spellcheck="false" style="width:260px" title="Find an icon">`
      + `<div class="ds-icons">${icons.map(([name, svg]) => `<button type="button" class="ds-ico" data-copy="UI_ICON.${name}" data-name="${esc(name.toLowerCase())}" title="Copy UI_ICON.${name}">${svg}<span class="ds-ico-n">${esc(name)}</span></button>`).join('')}</div>` },
  ] });

  GROUPS.push({ name: 'Parts', secs: [
    { id: 'buttons', title: 'Buttons', where: 'docs/system/button.md', intro: 'One button for every action: one to three words with an icon, or an icon alone with a tooltip.', body: [
      row('Text, md', btns('')),
      row('Text, sm', btns('data-size="sm"')),
      row('Icon', iconBtns),
      row('States', `<button class="btn on" title="on">${UI_ICON.check}On</button><button class="btn" disabled title="disabled">${UI_ICON.check}Disabled</button><button class="btn" aria-busy="true" title="busy">${UI_ICON.export}Saving</button><button class="btn" data-variant="solid" data-tone="danger" title="danger">${UI_ICON.trash ?? UI_ICON.close}Delete</button>`),
    ].join('') },
    { id: 'controls', title: 'Controls', where: 'src/controls.ts', intro: 'The controls Settings, the filter bar and the sort panel use. Each has a value and a change event, like a select.', body: [
      row('Segmented', segHtml('ds-seg', [{ value: 'a', label: 'Name' }, { value: 'b', label: 'Size' }, { value: 'c', label: 'Modified' }], 'Segmented')),
      row('Segmented, icons', segHtml('ds-seg-i', [{ value: 'a', icon: UI_ICON.list, hint: 'List' }, { value: 'b', icon: UI_ICON.table, hint: 'Table' }, { value: 'c', icon: UI_ICON.image, hint: 'Images' }], 'Segmented with icons')),
      row('Dropdown', ddHtml('ds-dd', [{ value: 'a', label: 'As listed', icon: UI_ICON.list }, { value: 'b', label: 'Name', icon: UI_ICON.file }, { value: 'c', label: 'Modified', icon: UI_ICON.clock }], 'Dropdown')),
      row('Slider', sliderHtml('ds-sld', [1, 2, 3, 4, 5], '', 'Detail', ['Overview', 'Large', 'Standard', 'Detailed', 'Full detail'])),
      row('Switch', switchHtml({ title: 'A setting, on at once', checked: true }) + switchHtml({ title: 'Small', small: true })),
      row('Check', checkHtml('ds-check', 'Match case', 'An option inside a form', true)),
      row('Chips', chipsHtml('ds-chips', 'Add a tag', 'Chips')),
      row('Text box', `<label class="fe-in-box" style="width:260px"><input class="tb" type="text" placeholder="Pattern" title="Text box"><span class="fe-in-chips"><button type="button" class="btn fe-in-chip active" data-size="sm" data-variant="outline" data-mono title="Regex">.*</button></span></label>`),
    ].join('') },
    { id: 'menus', title: 'Menus and rows', where: 'docs/system/list-row.md', intro: 'A menu is rows with an icon and a word or two; a line starts a new section.', body:
      `<div class="fe-ctx ds-menu" data-layer role="menu">${[[UI_ICON.eye, 'Preview'], [UI_ICON.external, 'Open in Zed'], [UI_ICON.copy, 'Copy path']].map(([i, t]) => `<div class="row fe-ctx-item" role="menuitem">${i}<span>${t}</span></div>`).join('')}<div class="fe-ctx-sep"></div><div class="row fe-ctx-item" role="menuitem">${UI_ICON.export}<span>Export</span></div></div>` },
    { id: 'empty', title: 'Empty states', where: 'docs/system/empty-state.md', intro: 'An empty list says what it is in a few words, and offers the one thing to do next.', body:
      emptyHtml('empty', 'No notes yet', { icon: UI_ICON.notes, hint: 'Notes you write show here', actions: [{ label: 'New note', title: 'Write a note', icon: UI_ICON.add }] }) },
    { id: 'keys', title: 'Keys', where: 'docs/system/keys.md, src/keymap.ts', intro: `Every key is one row in the key map, which also names the control it presses. ${keyed.length} controls have a key; their tooltips and the badges under held ⌥ read it from there.`, body:
      `<div class="ds-keys">${keyed.map(d => `<div class="ds-key"><span>${esc(d.title)}</span><span>${d.keys.slice(0, 2).map(k => `<span class="ds-kbd">${esc(k)}</span>`).join(' ')}</span></div>`).join('')}</div>` },
  ] });

  const guide = (title: string, why: string, yes: string, no: string) =>
    `<article class="ds-guide"><h3>${esc(title)}</h3><p>${esc(why)}</p><div class="ds-dd"><div><span class="ds-do">Do</span><span>${esc(yes)}</span></div><div><span class="ds-dont">Don't</span><span>${esc(no)}</span></div></div></article>`;
  GROUPS.push({ name: 'Guides', secs: [
    { id: 'guides', title: 'Do and don\'t', intro: 'The rules a new screen is held to. Each comes from a part above.', body: `<div class="ds-guides">${[
      guide('A button says what it does', 'One to three words and an icon; the tooltip adds one short line.', 'Save, with the export icon.', 'Save the document to your downloads folder now.'),
      guide('A status is a word', 'What something is now, as a word, a chip or a number.', 'Drawing · 3 agents · Sent.', 'The preview is being drawn, please wait.'),
      guide('Colours come by name', 'A picked colour is one of the eight, so dark and light both read.', 'color: green, drawn as var(--nc-green).', 'A hex typed into a component.'),
      guide('Keys come from the key map', 'The row names the control; the tooltip and badge follow.', "button: '#fe-fp-wrap' on the Wrap row.", 'Wrap (z) written into a title.'),
      guide('One soft aurora', 'The sky sits behind tinted glass; parts stay quiet on it.', 'A card on the glass, a token border.', 'A second gradient, a glow, an ornament.'),
      guide('Use the part that exists', 'A new row, bar or chip matches its siblings.', 'segHtml for three choices.', 'A hand-built group of buttons with its own on look.'),
    ].join('')}</div>` },
  ] });
}

function render(): string {
  let n = 0;
  const all = GROUPS.flatMap(g => g.secs.map(s => ({ ...s, n: String(++n).padStart(2, '0') })));
  const nav = GROUPS.map(g => `<span class="ds-nav-g">${esc(g.name)}</span>${g.secs.map(s => { const x = all.find(a => a.id === s.id)!; return `<a href="#${s.id}" data-sec="${s.id}"><b>${x.n}</b>${esc(s.title)}</a>`; }).join('')}`).join('');
  const body = all.map(s => `<section class="ds-sec" id="${s.id}"><h2><b>${s.n}</b>${esc(s.title)}</h2>${s.intro ? `<p>${esc(s.intro)}</p>` : ''}${s.id === 'guides' ? s.body : `<div class="ds-card">${s.body}${s.where ? from(s.where) : ''}</div>`}</section>`).join('');
  return `
<div class="ds-page">
  <nav class="ds-nav" aria-label="Sections">${nav}</nav>
  <main>
    <div class="ds-head">
      <h1>Better File Browser design system</h1>
      ${segHtml('ds-theme', [{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }], 'Theme')}
      ${ddHtml('ds-palette', PALETTES.map(p => ({ value: p, label: p[0].toUpperCase() + p.slice(1) })), 'Palette')}
      <p>Every token and shared part, drawn by the app's own code. Click a token or an icon to copy it.</p>
    </div>
    ${body}
  </main>
</div>`;
}

const style = document.createElement('style');
style.textContent = CSS + UI_CSS + SHELL_CSS + PAGE_CSS;
document.head.appendChild(style);
const fe = document.createElement('div');
fe.id = 'fe';
fe.dataset.theme = 'dark';
fe.dataset.palette = 'slate';
document.body.appendChild(fe);
sections();
fe.innerHTML = render();
upgradeControls(fe);
const theme = document.getElementById('ds-theme') as ValuedEl, palette = document.getElementById('ds-palette') as ValuedEl;
theme.value = 'dark'; palette.value = 'slate';
(document.getElementById('ds-dd') as ValuedEl).value = 'a';
(document.getElementById('ds-seg') as ValuedEl).value = 'a';
(document.getElementById('ds-seg-i') as ValuedEl).value = 'b';
(document.getElementById('ds-sld') as ValuedEl).value = '3';

// The value under each token follows the theme and palette.
const paintValues = () => fe.querySelectorAll<HTMLElement>('[data-val]').forEach(e => { e.textContent = e.title = valueOf(e.dataset.val!) || '?'; });
// The page reads its starting theme and palette from the query, so a screenshot can ask for one.
const [hTheme, hPalette] = location.search.slice(1).split(',');
if (hTheme === 'light') { theme.value = 'light'; fe.dataset.theme = 'light'; }
if (hPalette && PALETTES.includes(hPalette)) { palette.value = hPalette; fe.dataset.palette = hPalette; }
paintValues();
theme.addEventListener('change', () => { fe.dataset.theme = theme.value; paintValues(); });
palette.addEventListener('change', () => { fe.dataset.palette = palette.value; paintValues(); });

// Click to copy: the line under the item says Copied for a moment.
fe.addEventListener('click', e => {
  const el = (e.target as Element).closest<HTMLElement>('[data-copy]');
  if (!el) return;
  void navigator.clipboard.writeText(el.dataset.copy!).then(() => {
    const label = el.querySelector<HTMLElement>('small, .ds-ico-n');
    const was = label?.textContent ?? '';
    el.dataset.copied = '';
    if (label) label.textContent = 'Copied';
    setTimeout(() => { delete el.dataset.copied; if (label) label.textContent = was; }, 1200);
  });
});

// Find an icon by name.
document.getElementById('ds-ico-q')!.addEventListener('input', e => {
  const q = (e.target as HTMLInputElement).value.trim().toLowerCase();
  fe.querySelectorAll<HTMLElement>('.ds-ico').forEach(b => { b.hidden = !!q && !b.dataset.name!.includes(q); });
});

// The section in view is marked in the list on the left.
const links = new Map([...fe.querySelectorAll<HTMLAnchorElement>('.ds-nav a')].map(a => [a.dataset.sec!, a]));
const io = new IntersectionObserver(entries => {
  for (const en of entries) if (en.isIntersecting) { links.forEach(a => a.classList.remove('on')); links.get(en.target.id)?.classList.add('on'); }
}, { rootMargin: '-20% 0px -70% 0px' });
fe.querySelectorAll('.ds-sec').forEach(s => io.observe(s));
