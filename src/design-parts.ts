// The design system, drawn by the app's own code: every token and every shared
// part, in whatever theme and palette is on. Settings shows it as a tab and
// design.html shows it alone (design-page.ts). A part shown here is the part
// the app uses, and the lists of steps and levels are read out of the
// stylesheet, so a change to the app shows here by itself.
// tests/design-parts.test.ts fails when a part in docs/system/ is missing.
import { CSS as APP_CSS } from './styles';
import { segHtml, ddHtml, sliderHtml, chipsHtml, switchHtml, checkHtml, upgradeControls, type ValuedEl } from './controls';
import { UI_ICON } from './control-icons';
import { DISCLOSE } from './icons';
import { COLORS, COLOR_HEX, swatchesHtml } from './colours';
import { GLOWS, MOTIONS, SKIES } from './sky';
import { KEYMAP } from './keymap';
import { emptyHtml } from './empty-state';
import { stackHeadings } from './heading-stack';
import { mdInline } from './markdown';
import { copyToClipboard, esc } from './utils';

export const DESIGN_CSS = `
.ds-sec{margin-bottom:var(--sp-9);scroll-margin-top:var(--sp-7)}
.ds-sec > :is(h2,h3){display:flex;gap:var(--sp-4);align-items:baseline;font-size:var(--type-title);font-weight:600;margin:0 0 var(--sp-2)}
.ds-sec > h2 b{font:500 var(--type-small) var(--mono);color:var(--dm)}
.ds-sec > p{color:var(--mt);margin:0 0 var(--sp-5);max-width:72ch}
.ds-card{background:var(--card);border:1px solid var(--bd);border-radius:var(--pop-r);padding:var(--sp-5) var(--sp-6)}
.ds-card + .ds-card{margin-top:var(--sp-4)}
.ds-from{margin-top:var(--sp-3);font-size:var(--type-micro);color:var(--dm)}
.ds-from code{font-family:var(--mono);overflow-wrap:anywhere}
.ds-row{display:flex;align-items:center;gap:var(--sp-4);flex-wrap:wrap;padding:var(--sp-3) 0}
.ds-row + .ds-row{border-top:1px solid var(--bd)}
.ds-lbl{min-width:150px;color:var(--mt);font-size:var(--type-small)}
.ds-sws{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:var(--sp-3);flex:1}
.ds-sw{display:grid;grid-template-rows:var(--bar-h) auto auto;gap:var(--sp-1);padding:var(--sp-2);border:0;border-radius:var(--row-r);background:none;color:var(--tx);font:inherit;text-align:left;cursor:copy}
.ds-sw:hover{background:var(--hover)}
.ds-sw i{border-radius:var(--r-sm);border:1px solid var(--bd)}
.ds-sw span{font:500 var(--type-micro) var(--mono)}
.ds-sw small{font:var(--type-micro) var(--mono);color:var(--dm);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* Where there is no room beside the label, the swatches take the row under it. */
@container dlg (max-width:480px){.ds-lbl:has(+ .ds-sws){flex-basis:100%}}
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
.ds-jump{display:flex;flex-wrap:wrap;gap:var(--sp-2);margin-bottom:var(--sp-7)}
.ds-in .ds-sec{scroll-margin-top:calc(4 * var(--ctl-md) + var(--sp-4))}
.ds-sample{position:static;width:min(100%,420px);margin:var(--sp-2) 0}
.ds-sample .bar{border-bottom:1px solid var(--bd)}
.ds-sample-in{padding:var(--sp-5) var(--sp-6);color:var(--mt)}
.ds-rz{position:relative;width:120px;height:calc(2 * var(--ctl-lg));border-radius:var(--r-sm);background:var(--s2)}
.ds-rz > .rz{position:absolute}
.ds-rz > [data-axis="x"]{right:0;top:0;width:8px;height:100%}
.ds-rz > [data-axis="y"]{left:0;bottom:0;width:100%;height:var(--sp-5)}
.ds-rz > [data-axis="xy"]{right:0;bottom:0;width:var(--sp-6);height:var(--sp-6)}
`;

/** Every token of a scale, in the order the stylesheet declares it: `tokens('sp')` is --sp-1 to --sp-9. */
export function tokens(family: string): string[] {
  return [...new Set([...APP_CSS.matchAll(new RegExp(`(--${family}-[a-z0-9]+):`, 'g'))].map(m => m[1]))];
}

const swatch = (token: string) => `<button type="button" class="ds-sw" data-copy="var(${token})" title="Copy var(${token})"><i style="background:var(${token})"></i><span>${esc(token.slice(2))}</span><small data-val="${token}"></small></button>`;
const swatches = (list: string[]) => `<div class="ds-sws">${list.map(swatch).join('')}</div>`;
const row = (label: string, body: string) => `<div class="ds-row"><span class="ds-lbl">${esc(label)}</span>${body}</div>`;
const value = (token: string) => `<span class="ds-val" data-val="${token}"></span>`;
const names = (list: string[]) => list.map(n => `<span class="ds-kbd">${esc(n)}</span>`).join('');

/** One part of the system: what it is, samples of it, and the files that own it. */
export interface DesignPart { id: string; title: string; intro: string; body: string; where: string }
export interface DesignGroup { name: string; parts: DesignPart[] }

export function designGroups(): DesignGroup[] {
  return [
    { name: 'Foundations', parts: foundations() },
    { name: 'Parts', parts: [...controls(), ...surfaces()] },
    { name: 'Guides', parts: guides() },
  ];
}

function foundations(): DesignPart[] {
  const icons = Object.entries(UI_ICON).filter(([, svg]) => typeof svg === 'string' && svg.includes('viewBox'));
  return [
    { id: 'colour', title: 'Colour', where: 'src/css/frame.ts, src/css/base.ts', intro: 'Surfaces step one layer at a time; text has three weights; states and tones are mixed from these. Every surface reads a token, never a raw colour.', body: [
      row('Surfaces', swatches(['--bg', '--s1', '--s2', '--s3', '--card', '--lit', '--side'])),
      row('Glass', swatches(['--glass', '--pane', '--group', '--field', '--well', '--raise'])),
      row('Text', swatches(['--tx', '--mt', '--dm'])),
      row('Lines and accent', swatches(['--bd', '--bd2', '--rule', '--ac', '--on', '--soft', '--wash', '--hover', '--shade', '--shade2'])),
      row('Tones', swatches(tokens('tone'))),
      row('Code', swatches(tokens('syn'))),
    ].join('') },
    { id: 'note-colours', title: 'The eight colours', where: 'src/colours.ts', intro: 'Every colour a person picks (an icon rule, a command, a doc icon, a note, a tag) is one of these eight, by name. Each is drawn from the theme, so it reads in dark and light; tags keep the fixed value too, since other apps read them.', body: [
      row('Tokens', swatches(COLORS.map(c => `--nc-${c}`))),
      row('Fixed values', `<div class="ds-sws">${COLORS.map(c => `<button type="button" class="ds-sw" data-copy="${COLOR_HEX[c]}" title="Copy ${COLOR_HEX[c]}"><i style="background:${COLOR_HEX[c]}"></i><span>${c}</span><small>${COLOR_HEX[c]}</small></button>`).join('')}</div>`),
      row('As a picker', `<div class="fe-rp-sw" style="grid-template-columns:repeat(8,26px)">${swatchesHtml('green')}</div>`),
    ].join('') },
    { id: 'sky', title: 'The aurora', where: 'src/sky.ts, src/live-sky.ts', intro: 'One soft sky sits behind everything, and what you read lies on glass above it. Its shape, colours and movement are picked in Settings, Look.', body: [
      row('Shape', names(SKIES.map(s => s[1]))), row('Colours', names(GLOWS.map(g => g[1]))), row('Movement', names(MOTIONS.map(m => m[1]))),
    ].join('') },
    { id: 'type', title: 'Type', where: 'src/css/frame.ts', intro: 'Five roles; every text in the app maps to one.', body: tokens('type').map(t =>
      row(t, `<span class="ds-copy" data-copy="var(${t})" title="Copy var(${t})" style="font-size:var(${t})${/strong|title/.test(t) ? ';font-weight:600' : ''}">Read the folder, open the file</span>${value(t)}`)).join('') },
    { id: 'space', title: 'Space', where: 'src/css/frame.ts', intro: 'Every gap and padding is one of these steps.', body: tokens('sp').map(t =>
      row(t, `<span class="ds-bar ds-copy" data-copy="var(${t})" title="Copy var(${t})" style="width:var(${t})"></span>${value(t)}`)).join('') },
    { id: 'shape', title: 'Sizes and shape', where: 'src/css/frame.ts', intro: 'Control, row and bar heights, and the corners. Corners nest: what sits inside a sheet is rounder by less.', body: [
      ...[...tokens('ctl'), '--row-h', '--foot-h', '--bar-h', '--head-h'].map(t => row(t, `<span class="ds-box ds-copy" data-copy="var(${t})" title="Copy var(${t})" style="width:120px;height:var(${t});border-radius:var(--row-r)"></span>${value(t)}`)),
      ...[...tokens('r'), '--row-r', '--pop-r'].map(t => row(t, `<span class="ds-box ds-copy" data-copy="var(${t})" title="Copy var(${t})" style="width:64px;height:40px;border-radius:var(${t})"></span>${value(t)}`)),
      ...['--lift', '--card-sh', '--sheet-sh', '--pop-sh', '--ring'].map(t => row(t, `<span class="ds-box ds-copy" data-copy="var(${t})" title="Copy var(${t})" style="width:120px;height:40px;border:0;border-radius:var(--row-r);background:var(--lit);box-shadow:var(${t})"></span>`)),
    ].join('') },
    { id: 'layers', title: 'Layer levels', where: 'src/layer.ts', intro: 'Each floating kind has a base level; a layer opened from another sits one step above it.', body: tokens('z').map(t => row(t, value(t))).join('') },
    { id: 'motion', title: 'Motion', where: 'docs/system/motion.md, src/motion-scale.ts', intro: 'A few durations and one ease; reduced motion sets them all to nothing. Hover a row to see its speed.', body:
      tokens('t').map(t => row(t, `<span class="ds-mo" style="transition:transform var(${t}) var(--ease)"></span>${value(t)}`)).join('') },
    { id: 'icons', title: 'Icons', where: 'src/control-icons.ts', intro: `One family of ${icons.length} outline icons on a 24-unit grid. Click one to copy its name.`, body:
      `<input data-ico-q class="tb" type="search" placeholder="Find an icon" spellcheck="false" style="width:min(260px,100%)" title="Find an icon">`
      + `<div class="ds-icons">${icons.map(([name, svg]) => `<button type="button" class="ds-ico" data-copy="UI_ICON.${name}" data-name="${esc(name.toLowerCase())}" title="Copy UI_ICON.${name}">${svg}<span class="ds-ico-n">${esc(name)}</span></button>`).join('')}</div>` },
  ];
}

function controls(): DesignPart[] {
  const btns = (attrs: string) => ['', 'shade', 'outline', 'solid'].map(v =>
    `<button class="btn" ${attrs} ${v ? `data-variant="${v}"` : ''} title="${v || 'plain'}">${UI_ICON.copy}${v ? v[0].toUpperCase() + v.slice(1) : 'Plain'}</button>`).join('');
  const iconBtns = ['', 'shade', 'outline', 'solid'].map(v =>
    `<button class="btn" data-icon ${v ? `data-variant="${v}"` : ''} title="${v || 'plain'} icon button" aria-label="${v || 'plain'}">${UI_ICON.copy}</button>`).join('');
  return [
    { id: 'buttons', title: 'Buttons', where: 'docs/system/button.md', intro: 'One button for every action: one to three words with an icon, or an icon alone with a tooltip.', body: [
      row('Text, md', btns('')),
      row('Text, sm', btns('data-size="sm"')),
      row('Icon', iconBtns),
      row('States', `<button class="btn on" title="on">${UI_ICON.check}On</button><button class="btn" disabled title="disabled">${UI_ICON.check}Disabled</button><button class="btn" aria-busy="true" title="busy">${UI_ICON.export}Saving</button><button class="btn" data-variant="solid" data-tone="danger" title="danger">${UI_ICON.trash}Delete</button>`),
    ].join('') },
    { id: 'controls', title: 'Controls', where: 'docs/system/segmented.md, docs/system/dropdown.md, docs/system/slider.md, docs/system/check-switch.md, docs/system/textbox.md', intro: 'The controls Settings, the filter bar and the sort panel use. Each has a value and a change event, like a select.', body: [
      row('Segmented', segHtml('ds-seg', [{ value: 'a', label: 'Name' }, { value: 'b', label: 'Size' }, { value: 'c', label: 'Modified' }], 'Segmented')),
      row('Segmented, icons', segHtml('ds-seg-i', [{ value: 'a', icon: UI_ICON.list, hint: 'List' }, { value: 'b', icon: UI_ICON.table, hint: 'Table' }, { value: 'c', icon: UI_ICON.image, hint: 'Images' }], 'Segmented with icons')),
      row('Dropdown', ddHtml('ds-dd', [{ value: 'a', label: 'As listed', icon: UI_ICON.list }, { value: 'b', label: 'Name', icon: UI_ICON.file }, { value: 'c', label: 'Modified', icon: UI_ICON.clock }], 'Dropdown')),
      row('Slider', sliderHtml('ds-sld', [1, 2, 3, 4, 5], '', 'Detail', ['Overview', 'Large', 'Standard', 'Detailed', 'Full detail'])),
      row('Switch', switchHtml({ title: 'A setting, on at once', checked: true }) + switchHtml({ title: 'Small', small: true })),
      row('Check', checkHtml('ds-check', 'Match case', 'An option inside a form', true)),
      row('Text box', `<input class="tb" type="text" data-lead="search" placeholder="Filter" title="Text box" style="width:200px"><input class="tb" type="text" aria-invalid="true" value="[a-" title="A value that cannot be used" data-mono style="width:120px">`),
      row('Values', chipsHtml('ds-chips', 'Add a tag', 'Values')),
    ].join('') },
    { id: 'chips', title: 'Chips and badges', where: 'docs/system/chip.md, docs/system/badge.md', intro: 'A chip is a word: a tag, a fact, a filter. A badge is a count.', body: [
      row('Chips', `<span class="chip">a fact</span><button type="button" class="chip on" aria-pressed="true" title="A filter" style="--chip:var(--nc-green)"><i style="background:var(--nc-green)"></i>a filter, on</button><span class="chip" data-fill data-tone="due">${UI_ICON.clock}Tue, Nov 3</span><button type="button" class="chip" data-add title="Add">suggested</button>`),
      row('Badges', '<span class="badge">3</span><span class="badge" data-tone="solid">12</span><span class="badge" data-tone="quiet">5</span><span class="badge" data-size="sm" data-tone="solid">2</span>'),
    ].join('') },
    { id: 'keys', title: 'Keys', where: 'docs/system/keys.md, src/keymap.ts', intro: 'Every key is one row in the key map, which also names the control it presses. Tooltips and the badges under held ⌥ read it from there.', body:
      `<div class="ds-keys">${KEYMAP.filter(d => d.button && d.keys.length).map(d => `<div class="ds-key"><span>${esc(d.title)}</span><span>${d.keys.slice(0, 2).map(k => `<span class="ds-kbd">${esc(k)}</span>`).join(' ')}</span></div>`).join('')}</div>` },
  ];
}

function surfaces(): DesignPart[] {
  const btn = (icon: string, title: string) => `<button type="button" class="btn" data-icon title="${title}" aria-label="${title}">${icon}</button>`;
  return [
    { id: 'toolbar', title: 'Toolbars', where: 'docs/system/toolbar.md', intro: 'A control goes by what it does: mode first, then how it reads, then what is done to it, and finding your way at the right end.', body:
      `<div class="bar">${btn(UI_ICON.edit, 'Edit')}<span class="bar-sep" aria-hidden="true"></span>${btn(UI_ICON.fmtCode, 'Raw')}${btn(UI_ICON.split, 'Width')}<span class="bar-sep" aria-hidden="true"></span>${btn(UI_ICON.copy, 'Copy')}${btn(UI_ICON.export, 'Export')}</div>` },
    { id: 'panels', title: 'Panels and dialogs', where: 'docs/system/panel.md, docs/system/dialog.md, src/peek-window.ts', intro: 'Anything that floats is one surface with a head, a body and one shadow. The preview, Settings, a kept window and a menu all wear it.', body:
      `<div class="panel ds-sample"><div class="bar"><b>notes.md</b><span class="bar-sep" aria-hidden="true"></span>${btn(UI_ICON.pin, 'Keep open')}${btn(UI_ICON.close, 'Close')}</div><div class="ds-sample-in">What it shows, on its own scroll.</div></div>` },
    { id: 'menus', title: 'Menus and rows', where: 'docs/system/list-row.md', intro: 'A menu is rows with an icon and a word or two; a line starts a new section.', body:
      `<div class="fe-ctx ds-menu" data-layer role="menu">${[[UI_ICON.eye, 'Preview'], [UI_ICON.external, 'Open in Zed'], [UI_ICON.copy, 'Copy path']].map(([i, t]) => `<div class="row fe-ctx-item" role="menuitem">${i}<span>${t}</span></div>`).join('')}<div class="fe-ctx-sep"></div><div class="row fe-ctx-item" role="menuitem">${UI_ICON.export}<span>Export</span></div></div>` },
    { id: 'cards', title: 'Cards, titles and folds', where: 'docs/system/card.md, docs/system/section-title.md, docs/system/disclosure.md', intro: 'A card groups things inside a panel. A heading comes at one of three levels, and a chevron turns when its group folds.', body: [
      row('Titles', `<h3 class="sect" data-level="panel">${UI_ICON.comment}Comments</h3><h3 class="sect" data-level="group">This week</h3>`),
      row('Folds', `<button type="button" class="btn" aria-expanded="true" title="Open">${DISCLOSE}Open</button><button type="button" class="btn" aria-expanded="false" title="Folded">${DISCLOSE}Folded</button>`),
      row('Card', '<div class="card ds-sample-in">One group, on the panel.</div>'),
    ].join('') },
    { id: 'resize', title: 'Handles', where: 'docs/system/resize.md', intro: 'One way to change a size: drag, or focus it and press the arrows; a double click puts it back. Hover one.', body:
      row('Edge, divider, corner', ['x', 'y', 'xy'].map(a => `<span class="ds-rz"><span class="rz" data-axis="${a}"></span></span>`).join('')) },
    { id: 'notices', title: 'Notices', where: 'docs/system/notice.md', intro: 'A line about the page itself: it is empty, it was cut short, it could not be read.', body:
      ['', 'ok', 'warn', 'danger'].map((t, i) => `<div class="notice"${t ? ` data-tone="${t}"` : ''}>${['Empty file.', 'Saved.', 'Only the first part is shown.', 'Could not read file.'][i]}</div>`).join('') },
    { id: 'empty', title: 'Empty states', where: 'docs/system/empty-state.md', intro: 'An empty list says what it is in a few words, and offers the one thing to do next.', body:
      emptyHtml('empty', 'No notes yet', { icon: UI_ICON.notes, hint: 'Notes you write show here', actions: [{ label: 'New note', title: 'Write a note', icon: UI_ICON.add }] }) },
    { id: 'markdown', title: 'Markdown', where: 'docs/system/markdown.md', intro: 'One renderer draws every document, so it looks the same in the page, the preview, a card and the chat.', body:
      `<div class="fe-md ds-sample-in">${mdInline('Text with **weight**, `code`, *stress* and [a link](https://example.com).')}</div>` },
  ];
}

function guides(): DesignPart[] {
  const guide = (title: string, why: string, yes: string, no: string) =>
    `<article class="ds-guide"><h3>${esc(title)}</h3><p>${esc(why)}</p><div class="ds-dd"><div><span class="ds-do">Do</span><span>${esc(yes)}</span></div><div><span class="ds-dont">Don't</span><span>${esc(no)}</span></div></div></article>`;
  return [
    { id: 'guides', title: 'Do and don\'t', where: '', intro: 'The rules a new screen is held to. Each comes from a part above.', body: `<div class="ds-guides">${[
      guide('A button says what it does', 'One to three words and an icon; the tooltip adds one short line.', 'Save, with the export icon.', 'Save the document to your downloads folder now.'),
      guide('A status is a word', 'What something is now, as a word, a chip or a number.', 'Drawing · 3 agents · Sent.', 'The preview is being drawn, please wait.'),
      guide('Colours come by name', 'A picked colour is one of the eight, so dark and light both read.', 'color: green, drawn as var(--nc-green).', 'A hex typed into a component.'),
      guide('Keys come from the key map', 'The row names the control; the tooltip and badge follow.', "button: '#fe-fp-wrap' on the Wrap row.", 'Wrap (z) written into a title.'),
      guide('One soft aurora', 'The sky sits behind tinted glass; parts stay quiet on it.', 'A card on the glass, a token border.', 'A second gradient, a glow, an ornament.'),
      guide('Use the part that exists', 'A new row, bar or chip matches its siblings.', 'segHtml for three choices.', 'A hand-built group of buttons with its own on look.'),
    ].join('')}</div>` },
  ];
}

/** Draw the system into `host` and bring it to life. Alone it has a list at the left and addresses for its sections;
 *  inside Settings, which has a list of its own, a row of chips jumps between them. */
export function mountDesign(host: HTMLElement, o: { alone: boolean; head?: string }): { values(): void } {
  const groups = designGroups(), all = groups.flatMap(g => g.parts);
  const h = o.alone ? 'h2' : 'h3';
  const no = (p: DesignPart) => String(all.indexOf(p) + 1).padStart(2, '0');
  const sections = all.map(p => `<section class="ds-sec" data-sec="${p.id}"${o.alone ? ` id="${p.id}"` : ''}><${h}>${o.alone ? `<b>${no(p)}</b>` : ''}${esc(p.title)}</${h}>${p.intro ? `<p>${esc(p.intro)}</p>` : ''}`
    + `${p.where ? `<div class="ds-card">${p.body}<div class="ds-from">from <code>${esc(p.where)}</code></div></div>` : p.body}</section>`).join('');
  host.innerHTML = o.alone
    ? `<div class="ds-page"><nav class="ds-nav" aria-label="Sections">${groups.map(g => `<span class="ds-nav-g">${esc(g.name)}</span>${g.parts.map(p => `<a href="#${p.id}" data-to="${p.id}"><b>${no(p)}</b>${esc(p.title)}</a>`).join('')}`).join('')}</nav><main>${o.head ?? ''}${sections}</main></div>`
    : `<nav class="ds-jump" aria-label="Parts">${all.map(p => `<button type="button" class="chip" data-to="${p.id}" title="Go to ${esc(p.title)}">${esc(p.title)}</button>`).join('')}</nav>${sections}`;
  upgradeControls(host);
  const pick = (id: string, v: string) => { (host.querySelector(`#${id}`) as unknown as ValuedEl).value = v; };
  pick('ds-dd', 'a'); pick('ds-seg', 'a'); pick('ds-seg-i', 'b'); pick('ds-sld', '3');

  // The value under each token follows the theme and palette.
  const values = () => {
    const now = getComputedStyle(host);
    host.querySelectorAll<HTMLElement>('[data-val]').forEach(e => { e.textContent = e.title = now.getPropertyValue(e.dataset.val!).trim().replace(/\s+/g, ' ') || '?'; });
  };
  values();

  host.addEventListener('click', e => {
    const t = e.target as Element, to = t.closest<HTMLElement>('button[data-to]');
    if (to) { host.querySelector(`[data-sec="${to.dataset.to}"]`)?.scrollIntoView({ block: 'start' }); return; }
    // Click to copy: the line under the item says Copied for a moment.
    const el = t.closest<HTMLElement>('[data-copy]');
    if (!el) return;
    void copyToClipboard(el.dataset.copy!).then(ok => {
      if (!ok) return;
      const label = el.querySelector<HTMLElement>('small, .ds-ico-n');
      const was = label?.textContent ?? '';
      el.dataset.copied = '';
      if (label) label.textContent = 'Copied';
      setTimeout(() => { delete el.dataset.copied; if (label) label.textContent = was; }, 1200);
    });
  });
  host.querySelector('[data-ico-q]')!.addEventListener('input', e => {
    const q = (e.target as HTMLInputElement).value.trim().toLowerCase();
    host.querySelectorAll<HTMLElement>('.ds-ico').forEach(b => { b.hidden = !!q && !b.dataset.name!.includes(q); });
  });

  // The section in view is marked in the list.
  const links = new Map([...host.querySelectorAll<HTMLElement>('[data-to]')].map(a => [a.dataset.to!, a]));
  const seen = new IntersectionObserver(entries => {
    for (const en of entries) if (en.isIntersecting) { links.forEach(a => a.classList.remove('on')); links.get((en.target as HTMLElement).dataset.sec!)?.classList.add('on'); }
  }, { rootMargin: '-20% 0px -70% 0px' });
  host.querySelectorAll('.ds-sec').forEach(x => seen.observe(x));
  return { values };
}

/** Settings' Design tab: drawn the first time it is opened, and kept in step with the look after that. */
export function designTab(settings: HTMLElement): () => void {
  const pane = settings.querySelector<HTMLElement>('.fe-dlg-pane[data-tab="design"]')!;
  let on: { values(): void } | null = null;
  return () => {
    if (on) { on.values(); return; }
    const style = document.createElement('style');
    style.textContent = DESIGN_CSS;
    const box = document.createElement('div');
    box.className = 'ds-in';
    pane.append(style, box);
    on = mountDesign(box, { alone: false });
    stackHeadings(pane, box)();
  };
}
