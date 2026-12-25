// The Settings dialog's contents. Each row names a setting in a few words and
// keeps its control on the right; a choice between a few values is a row of
// buttons, a range is a slider, a longer list is a dropdown with icons. Control
// ids are what settings-ui.ts binds to.
import { previewHtml, previewToggleHtml } from './settings-preview';
import { lookControls } from './dp-look';
import type { DialogSpec } from './dialog';
import { PI } from './icons';
import { UI_ICON, VIEW_ICONS, line, DIE } from './control-icons';
import { segHtml, sliderHtml, ddHtml, chipsHtml, switchHtml, type Opt } from './controls';
import { APP_ICONS, TEXT_FONTS, HEAD_FONTS, CODE_FONTS, type FontChoice } from './theme';
import { MODE_OPTS } from './settings-web';
import { EXPORT_PARTS } from './export-parts';
import { DENSITY_NAMES } from './storage';
import { SKIES, GLOWS, MOTIONS, LOOK_OFF } from './sky';
import { RANDOM } from './random-look';
import { keysPane } from './settings-keys';

// A view drawn small: bars for rows, boxes for tiles.
const bars = (n: number, w: (i: number) => string) => Array.from({ length: n }, (_, i) => `<i style="width:${w(i)}"></i>`).join('');
const boxes = (cols: number, n: number, h: number) => `<b style="grid-template-columns:repeat(${cols},1fr)">${Array.from({ length: n }, () => `<i style="height:${h}px"></i>`).join('')}</b>`;
const VIEW_MINI: Record<string, string> = {
  details: bars(5, i => (i === 4 ? '60%' : '100%')),
  list: bars(4, () => '72%'),
  tree: bars(5, i => (i % 2 ? '58%;margin-left:16%' : '70%')),
  tiles: boxes(3, 6, 14),
  icons: boxes(2, 2, 22),
  gallery: `<i style="height:22px"></i>${boxes(3, 3, 7)}`,
};

const WEB_ICON = line('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>');

const row = (label: string, desc: string, ctl: string, attrs = '') =>
  `<div class="fe-set"${attrs}><div class="fe-set-tx"><span class="fe-set-l">${label}</span>${desc ? `<span class="fe-set-d">${desc}</span>` : ''}</div><div class="fe-set-c">${ctl}</div></div>`;
// A row whose control needs the full width sits under its label.
const wide = (label: string, desc: string, ctl: string, attrs = '') =>
  `<div class="fe-set wide"${attrs}><div class="fe-set-tx"><span class="fe-set-l">${label}</span>${desc ? `<span class="fe-set-d">${desc}</span>` : ''}</div><div class="fe-set-c">${ctl}</div></div>`;
const card = (title: string, rows: string, action = '') =>
  `<section class="fe-set-group"><h3 class="sect fe-set-h" data-level="group"><span>${title}</span>${action}</h3><div class="fe-set-card card">${rows}</div></section>`;
const sw = (id: string, title: string) => switchHtml({ id, title });
const iconBtn = (id: string, icon: string, title: string) => `<button type="button" id="${id}" class="btn fe-ibtn" data-icon data-size="lg" title="${title}" aria-label="${title}">${icon}</button>`;
// Each font in the list is drawn in itself.
const fontOpts = (list: FontChoice[]): Opt[] => list.map(f => ({ value: f.id, label: f.name, font: f.stack }));
const note = (text: string, id = '') => `<p class="fe-set-note"${id ? ` id="${id}"` : ''}>${text}</p>`;

// A small window drawn in the colours it picks and the ones already on, which
// shows what the choice will look like. System is dark with a light half over it.
const WINDOW = '<i class="sb"></i><i class="r1"></i><i class="r2"></i><i class="pill"></i>';
const thumb = (group: string, value: string, name: string, kind: 'mode' | 'p' | 'sky' | 'glow' | 'motion') =>
  `<label class="fe-set-sw" title="${name}"><input type="radio" name="${group}" value="${value}" title="${name}"><span class="fe-set-thumb fe-sky" data-${kind}="${value}">${
    kind === 'mode' || kind === 'p' ? WINDOW : kind === 'motion' ? '<i></i><i></i><i></i>' : ''}${value === 'system' ? `<span class="fe-set-half fe-sky" data-mode="light">${WINDOW}</span>` : ''}</span><span>${name}${kind === 'glow' ? `<span class="fe-set-dots fe-sky" data-glow="${value}"><i></i><i></i></span>` : ''}</span></label>`;
// Random comes first in each: a die, on the look that is on.
const random = (group: string) =>
  `<label class="fe-set-sw" title="Another one each day"><input type="radio" name="${group}" value="${RANDOM}" title="Random"><span class="fe-set-thumb fe-sky" data-random>${DIE}</span><span>Random</span></label>`;
const swatches = (group: string, kind: 'p' | 'sky' | 'glow' | 'motion', list: string[][]) =>
  `<div class="fe-set-sws grid8">${random(group)}${list.map(([v, n]) => thumb(group, v, n, kind)).join('')}</div>`;

// A part of the gradient: its switch beside the name, then its tiles. Off is the switch, so it has no tile.
const part = (label: string, desc: string, kind: keyof typeof LOOK_OFF, list: string[][], attrs = '') =>
  wide(`${label}${switchHtml({ id: `fe-st-${kind}-on`, title: `${label} on or off`, small: true })}`, desc,
    swatches(`bfb-${kind}`, kind, list.filter(([v]) => v !== LOOK_OFF[kind])), attrs);

export const PALETTE_NAMES: [string, string][] = [
  ['slate', 'Slate'], ['pine', 'Pine'], ['rose', 'Rose'], ['copper', 'Copper'], ['teal', 'Teal'], ['violet', 'Violet'], ['sand', 'Sand'], ['ink', 'Ink'],
  ['ocean', 'Ocean'], ['forest', 'Forest'], ['ember', 'Ember'], ['nord', 'Nord'],
  ['mocha', 'Mocha'], ['solar', 'Solar'], ['grove', 'Grove'], ['velvet', 'Velvet'],
  ['coral', 'Coral'], ['neon', 'Neon'], ['matcha', 'Matcha'], ['plum', 'Plum'],
];

const i = (body: string) => line(body, 14);
export const SORT_OPTS: Opt[] = [
  { value: '', label: 'As listed', icon: i('<path d="M3 6h18M3 12h18M3 18h18"/>') },
  { value: 'name', label: 'Name', icon: i('<path d="M4 18 8 6l4 12M5.5 14h5M15 6h5l-5 12h5"/>') },
  { value: 'date', label: 'Modified', icon: i('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>') },
  { value: 'size', label: 'Size', icon: i('<path d="M3 20h18M6 20v-5M10 20V9M14 20v-8M18 20V4"/>') },
  { value: 'type', label: 'Type', icon: i('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h6"/>') },
  { value: 'ext', label: 'Extension', icon: i('<path d="M4 7V5h16v2M9 19h6M12 5v14"/>') },
];
export const SORT_DIR_OPTS: Opt[] = [
  { value: 'asc', icon: i('<path d="M12 19V5M5 12l7-7 7 7"/>'), hint: 'Ascending: A first, oldest first' },
  { value: 'desc', icon: i('<path d="M12 5v14M19 12l-7 7-7-7"/>'), hint: 'Descending: Z first, newest first' },
];
export const GROUP_OPTS: Opt[] = [
  { value: 'none', label: 'None', icon: i('<path d="M3 6h18M3 12h18M3 18h18"/>') },
  { value: 'folders-first', label: 'Folders first', icon: i('<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>') },
  { value: 'files-first', label: 'Files first', icon: i('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/>') },
  { value: 'ext', label: 'By extension', icon: i('<path d="M4 7V5h16v2M9 19h6M12 5v14"/>') },
  { value: 'type', label: 'By type', icon: i('<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/>') },
];
const PEEK_OPTS: Opt[] = [
  { value: '1', label: 'At once' }, { value: '250', label: '¼ second' }, { value: '500', label: '½ second' },
  { value: '1000', label: '1 second' }, { value: '0', label: 'Never', hint: 'Esc or a click away' },
];
const PEEK_OPEN_OPTS: Opt[] = [
  { value: '0', label: 'At once' }, { value: '150', label: 'After a moment', hint: '0.15 s' },
  { value: '300', label: 'After a pause', hint: '0.3 s' }, { value: '600', label: 'After a rest', hint: '0.6 s' },
];
const PEEK_NEAR_OPTS: Opt[] = [
  { value: '0', label: 'Never', hint: 'only when on it' }, { value: '24', label: 'Close' }, { value: '48', label: 'Normal' }, { value: '96', label: 'Far' },
];
const PAN_OPTS: Opt[] = [
  { value: 'Shift', label: 'Shift' }, { value: 'Alt', label: 'Option' }, { value: 'Meta', label: 'Command' }, { value: 'off', label: 'Off' },
];
const TERM_OPTS: Opt[] = [
  { value: 'ghostty', label: 'Ghostty' }, { value: 'terminal', label: 'Terminal' }, { value: 'iterm', label: 'iTerm2' },
  { value: 'wezterm', label: 'WezTerm' }, { value: 'kitty', label: 'Kitty' }, { value: 'custom', label: 'Custom', hint: 'your own command' },
].map(o => ({ ...o, icon: UI_ICON.terminal }));

export function settingsDialog(): DialogSpec {
  const look = lookControls('fe-st-dp', 'lg');
  return {
    id: 'fe-settings-modal', mark: PI.gear, title: 'Settings', subtitle: 'Changes apply at once',
    acts: `<button type="button" class="btn" id="fe-st-speak" data-icon title="Say what to change" aria-label="Speak">${UI_ICON.mic}</button>${previewToggleHtml()}`,
    top: `${previewHtml()}<section class="card fe-dp-said" id="fe-st-said" aria-label="What you said" hidden></section>`,
    tabs: [
      { key: 'look', label: 'Look', hint: 'Theme, fonts, size', icon: UI_ICON.appearance, tone: 'var(--nc-pink)', desc: 'Theme, fonts, size and icon.', body:
        card('Theme',
          row('Mode', '', `<div class="fe-set-sws fe-set-modes">${thumb('bfb-theme', 'dark', 'Dark', 'mode') + thumb('bfb-theme', 'light', 'Light', 'mode') + thumb('bfb-theme', 'system', 'System', 'mode')}</div>`) +
          wide('Palette', '', swatches('bfb-palette', 'p', PALETTE_NAMES))) +
        card('Gradient',
          part('Shape', '', 'sky', SKIES) +
          part('Colours', '', 'glow', GLOWS.map(([v, n]) => [v, n]), ' data-for="glow"') +
          part('Movement', 'Still while another window is in front', 'motion', MOTIONS, ' data-for="motion"')) +
        card('Fonts',
          `<div class="fe-st-fontsample" id="fe-st-fontsample" aria-hidden="true"><b>A heading looks like this</b><span>Text reads like this, in lists and pages.</span><code>code_looks("like this")</code></div>` +
          row('Headings', '', ddHtml('fe-st-font-head', fontOpts(HEAD_FONTS), 'Font for titles in pages and notes', 'lg')) +
          row('Text', '', ddHtml('fe-st-font-text', fontOpts(TEXT_FONTS), 'Font for everything else', 'lg')) +
          row('Code', '', ddHtml('fe-st-font-code', fontOpts(CODE_FONTS), 'Font for code, raw files and paths', 'lg'))) +
        card('Size',
          row('Interface', 'Everything', sliderHtml('fe-st-uiscale', [80, 90, 100, 110, 125, 150], '%', 'Interface size')) +
          row('Text', 'Page text; lists and the sidebar scale with it', sliderHtml('fe-st-rd-size', [12, 13, 14, 15, 16, 17, 18], ' px', 'Text size')) +
          row('Code', 'Code blocks and raw files', sliderHtml('fe-st-rd-code', [11, 12, 13, 14, 15, 16], ' px', 'Code size')) +
          row('Detail', 'Bigger items, or more facts; the toolbar slider', sliderHtml('fe-st-density', [1, 2, 3, 4, 5], '', 'Detail', DENSITY_NAMES)) +
          row('Tooltips', '', sw('fe-st-tooltips', 'Labels on hover, on every control'))) +
        card('App icon',
          wide('', '', `<div class="fe-appicons" role="radiogroup" aria-label="App icon" title="Shows in the tab and app window">${APP_ICONS.map(a =>
            `<label class="fe-appicon" title="${a.name}"><input type="radio" name="bfb-appicon" value="${a.id}" aria-label="${a.name}" title="${a.name}"><img alt="" data-src="assets/app-icons/${a.file}"><span>${a.name}</span></label>`).join('')}</div>`)) },

      { key: 'folders', label: 'Browse', hint: 'View, order, clicks', icon: UI_ICON.folderOpen, tone: 'var(--nc-blue)', desc: 'How a folder opens, and what a click does.', body:
        card('Opening a folder',
          wide('View', 'Each drawn as it looks', segHtml('fe-st-defview', VIEW_ICONS.map(v => ({ value: v.id, label: v.label, icon: `<span class="fe-st-mini" aria-hidden="true">${VIEW_MINI[v.id]}</span>`, hint: v.label })), 'View a folder opens in', 'lg')) +
          row('Sort', '', ddHtml('fe-st-sort', SORT_OPTS, 'Order a folder opens in', 'lg') + segHtml('fe-st-sort-dir', SORT_DIR_OPTS, 'Direction', 'lg')) +
          row('Group', '', ddHtml('fe-st-group', GROUP_OPTS, 'Grouping a folder opens with', 'lg')) +
          row('Folders on top', 'Whatever the sort', sw('fe-st-dirs-first', 'Keep folders above files')) +
          row('Hidden files', 'Dotfiles and comment files', sw('fe-st-hidden', 'Show hidden files')) +
          row('Dates', '', segHtml('fe-st-datefmt', [{ value: 'short', label: 'Apr 17' }, { value: 'full', label: 'April 17, 2025' }], 'How dates read', 'lg'))) +
        card('Own-view folders',
          `<div class="fe-fv-bar"><span class="fe-fv-l">Show</span>${segHtml('fe-st-fv-shape', [{ value: 'list', label: 'List' }, { value: 'view', label: 'By view' }], 'Show as a list, or grouped by view', 'lg')}<label class="fe-fv-tree" title="Indent folders inside other kept folders">${switchHtml({ id: 'fe-st-fv-tree', title: 'Indent nested folders', small: true })}<span>Tree</span></label></div>
          <div id="fe-st-fv-list"></div>` +
          note('Pin a folder with the keep button beside the view switch.')) +
        card('Opening a file',
          row('Click a file', '', segHtml('fe-st-click', [
            { value: 'look', label: 'Preview', icon: UI_ICON.eye },
            { value: 'go', label: 'Open', icon: UI_ICON.external }], 'What a click on a file does', 'lg')) +
          row('Preview', '', segHtml('fe-st-panel', [
            { value: 'modal', label: 'Float', icon: i('<rect width="14" height="12" x="5" y="6" rx="2"/>') },
            { value: 'side', label: 'Dock', icon: UI_ICON.preview }], 'Where the preview opens', 'lg') + iconBtn('fe-st-panel-reset', UI_ICON.reset, 'Reset dragged sizes: preview, sidebar and columns'))) },

      { key: 'files', label: 'Reading', hint: 'Pages, editing', icon: UI_ICON.files, tone: 'var(--nc-teal)', desc: 'How a file reads, and which ones bfb opens.', body:
        card('Reading',
          `<div class="fe-st-readsample" id="fe-st-readsample" aria-hidden="true"><div><b>A sample of a page</b><p>Width and line height change this text as you set them, the same way they change a page behind this window.</p><pre><code>const long_line = "code wraps here when Wrap lines is on, and scrolls sideways when it is off";</code></pre></div></div>` +
          row('Width', 'Markdown pages', segHtml('fe-st-rd-column', [
            { value: 'unset', label: 'Full' }, { value: 'xl', label: 'Wide' }, { value: 'lg', label: 'Medium' }, { value: 'md', label: 'Narrow' }], 'Reading width', 'lg')) +
          row('Line height', '', sliderHtml('fe-st-rd-lh', [1.4, 1.5, 1.65, 1.8, 2], '', 'Line height')) +
          row('Wrap lines', 'Raw text and code', sw('fe-st-wrap', 'Wrap long lines')) +
          row('Follow changes on disk', 'Off: a change made elsewhere waits behind a Reload link', sw('fe-st-follow', 'Pages and the editor take changes made on disk at once')) +
          row('Contents beside pages', 'From the next page on', sw('fe-st-toc', 'Show a page’s contents beside it')) +
          row('Drag to scroll', '', ddHtml('fe-st-pan', PAN_OPTS, 'Hold this key and drag to scroll', 'lg'))) +
        card('Decision pages',
          row('Pictures', 'Drag a picture’s edge to size one question', look.pic) +
          row('Crop', '', look.crop) +
          row('Text', '', look.text)) +
        card('Which files open here',
          row('Text files in bfb', '', segHtml('fe-st-filepages', [
            { value: 'all', label: 'All' }, { value: 'not-md', label: 'All but Markdown' }, { value: 'off', label: 'None' }], 'Which files open as pages', 'lg')) +
          row('Leave to Chrome', 'Chrome’s own viewer opens these', chipsHtml('fe-st-excluded-exts', '.ext', 'Extensions Chrome opens itself') + iconBtn('fe-st-excluded-reset', UI_ICON.reset, 'Restore .pdf .html .htm'))) +
        card('Editing',
          row('Editor opens in', '', segHtml('fe-st-edit-mode', [{ value: 'raw', label: 'Raw' }, { value: 'split', label: 'Split' }, { value: 'rich', label: 'Rich' }], 'How the editor opens', 'lg')) +
          wide('Editable folders', 'Text files inside can be edited. Saves keep a 14-day backup.', `<div class="fe-st-folders"><div id="fe-st-edit-list"></div>
            <div class="fe-st-folder"><input type="text" id="fe-st-edit-add" class="tb fe-st-input" data-size="lg" placeholder="Add a folder, for example ~/Code" spellcheck="false" title="A folder whose text files can be edited">${iconBtn('fe-st-edit-pick', UI_ICON.folderOpen, 'Choose a folder')}<button type="button" id="fe-st-edit-addbtn" class="btn" data-size="lg" data-variant="outline" title="Allow editing in this folder">${UI_ICON.add}Add</button><span></span></div></div>`)) },

      { key: 'sidebar', label: 'Sidebar and Home', hint: 'Sidebar, new tabs', icon: i('<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'), tone: 'var(--nc-yellow)', desc: 'The sidebar, and what a new tab shows.', body:
        card('Sidebar',
          row('Sidebar', '', sw('fe-st-sidebar', 'Show the sidebar')) +
          row('Fold for docked preview', 'In a window under 1600 wide', sw('fe-st-dock-fold', 'Fold the sidebar while a docked preview is open')) +
          wide('Sections', 'Switch one off to take it off the sidebar. Drag to reorder.', '<div id="fe-st-lenses" class="fe-st-lenses"></div>')) +
        card('Edge peek',
          row('Edge', 'The strip at the left that opens a hidden sidebar', segHtml('fe-st-peek-edge', [{ value: 'thin', label: 'Thin' }, { value: 'normal', label: 'Normal' }, { value: 'wide', label: 'Wide' }], 'How wide the edge is', 'lg')) +
          row('Opens', '', ddHtml('fe-st-peek-open', PEEK_OPEN_OPTS, 'How long the pointer rests on the edge before it opens', 'lg')) +
          row('Glows from', '', ddHtml('fe-st-peek-near', PEEK_NEAR_OPTS, 'How near the pointer comes before the edge shows', 'lg')) +
          row('Closes', '', ddHtml('fe-st-peek-close', PEEK_OPTS, 'How long after the pointer leaves it closes', 'lg'))) +
        card('Network places',
          wide('', 'Shared folders on other devices. They stay in Places while the device is off.', '<div id="fe-st-disks" class="fe-st-disks"></div>'),
          `<button type="button" class="btn fe-nd-add" data-icon data-size="sm" title="Add a network disk" aria-label="Add a network disk">${UI_ICON.add}</button>`) +
        card('Home',
          row('New tabs open Home', '', sw('fe-st-newtab-home', 'Every new Chrome tab shows Home instead of Chrome’s own page')) +
          row('Home address', '', `<input type="text" id="fe-st-home-url" class="tb fe-st-input" data-size="lg" readonly spellcheck="false" title="For Chrome’s start-up page or Home button">${iconBtn('fe-st-home-copy', UI_ICON.copy, 'Copy the Home address')}`)) },

      { key: 'tools', label: 'Tools', hint: 'Terminal, icons', icon: UI_ICON.terminal, tone: 'var(--nc-red)', desc: 'Your terminal, your commands and icon rules.', body:
        card('Terminal',
          row('Terminal app', '', ddHtml('fe-st-terminal', TERM_OPTS, 'Terminal app', 'lg')) +
          row('Command to copy', 'A custom command is copied, not run. ${p} is the folder.', `<input type="text" id="fe-st-term-custom" class="tb fe-st-input" data-size="lg" placeholder='open -a MyTerm "\${p}"' spellcheck="false" title='The terminal button copies this. \${p} is the folder.'>`, ' id="fe-st-term-custom-row" hidden') +
          note('', 'fe-st-term-hint') +
          wide('Open with', 'Your own commands, in the Open with menu. The path goes last, quoted.',
            `<div id="fe-st-ow-list" class="fe-ow-list"></div><button type="button" id="fe-st-ow-add" class="btn" data-size="sm" data-variant="outline" title="Add a command">${UI_ICON.add}Command</button>`)) +
        card('File menu',
          wide('Rows', 'What a right click shows. Drag to reorder; a line starts a new section.',
            `<div id="fe-st-menu-list" class="fe-st-lenses"></div>`),
          `<span class="sect-acts">${iconBtn('fe-st-menu-reset', UI_ICON.reset, 'Reset the file menu')}<button type="button" id="fe-st-menu-line" class="btn" data-size="sm" data-variant="outline" title="Split the longest section">${UI_ICON.add}Line</button></span>`) +
        card('Icon rules', `
          <div class="fe-rule-sugg" id="fe-st-rule-sugg"></div>
          <div class="fe-rule-try"><input type="text" id="fe-st-rule-try" class="tb" data-size="lg" placeholder="Try a file name, e.g. notes.md" spellcheck="false" title="Which rule wins; end with / for folders"><span id="fe-st-rule-try-out" aria-live="polite"></span></div>
          <div id="fe-st-rules-list"></div>`,
          `<span class="sect-acts">${iconBtn('fe-st-reset-rules', UI_ICON.reset, 'Reset to the built-in rules')}<button id="fe-st-add-rule" class="btn" data-size="lg" data-variant="outline" title="Add a rule">${UI_ICON.add}Rule</button></span>`) },

      { key: 'keys', label: 'Keyboard', hint: 'Change any key', icon: UI_ICON.keyboard, tone: 'var(--nc-purple)', desc: 'Click a key, then press the new one. Press two in a row for a pair.', body:
        keysPane(switchHtml({ id: 'fe-st-keys-changed', title: 'Only the keys you changed', small: true })) },

      { key: 'web', label: 'Web pages', hint: 'Dark mode, marks', icon: WEB_ICON, tone: 'var(--nc-blue)', desc: 'Dark mode on websites, and the comments and pins you leave on them.', body:
        card('Dark mode',
          row('Every site', 'Sites without a mode of their own', segHtml('fe-st-web-default', MODE_OPTS, 'Dark mode for every site', 'lg')) +
          note('', 'fe-st-web-default-note') +
          note('<b>Auto</b> picks per page. <b>Site</b> turns on the site\'s own dark theme. <b>Smart</b> rewrites its colours and keeps pictures. <b>Invert</b> flips the page.')) +
        card('Own-mode sites',
          '<div id="fe-st-web-sites"></div>' +
          row('Add a site', '', `<input type="text" id="fe-st-web-add-host" class="tb fe-st-input" data-size="lg" placeholder="github.com" spellcheck="false" title="A site, such as github.com">${ddHtml('fe-st-web-add-mode', MODE_OPTS, 'Mode for the new site', 'lg')}<button type="button" id="fe-st-web-add" class="btn" data-size="lg" data-variant="outline" title="Give this site its own mode">${UI_ICON.add}Add</button>`)) +
        card('Keys',
          row('On any page', '<span id="fe-st-web-keys"></span>',
            `<button type="button" id="fe-st-web-shortcuts" class="btn" data-size="lg" data-variant="outline" title="Change these keys in Chrome">${UI_ICON.keyboard}Change</button>`)) +
        card('Your own HTML files',
          row('Comment button', 'In the corner of a page opened from disk', sw('fe-st-page-comments', 'Show the comment button'))) +
        card('Marked pages', '<div id="fe-st-web-marks"></div>', '<span class="sect-acts fe-set-d" id="fe-st-web-marks-count"></span>') },

      { key: 'notes', label: 'Notes and Saved', hint: 'Folder, tags', icon: UI_ICON.notes, tone: 'var(--nc-orange)', desc: 'Your notes folder, where Saved lives, and tag colours.', body:
        card('Notes',
          row('Folder', 'Markdown files, for example ~/Notes', `<input type="text" id="fe-st-notes-root" class="tb fe-st-input" data-size="lg" placeholder="Not set" spellcheck="false" title="Notes folder">${iconBtn('fe-st-notes-pick', UI_ICON.folderOpen, 'Choose a folder')}`) +
          note('', 'fe-st-notes-hint') +
          row('Feedback', 'Where the bug button files', `<input type="text" id="fe-st-feedback" class="tb fe-st-input" data-size="lg" placeholder="feedback.md" spellcheck="false" title="A note inside the notes folder">`) +
          row('Saved', '<span id="fe-st-saved-where"></span>', `<button id="fe-st-saved-move" class="btn" data-size="lg" data-variant="outline" title="Keep Saved in the notes folder" hidden>${UI_ICON.notes}Move to Notes</button>`)) +
        card('Tag colours',
          note('', 'fe-st-tags-note') +
          '<div id="fe-st-tags" class="fe-tc"></div>') },

      { key: 'ai', label: 'AI', hint: 'Models, prompts', icon: UI_ICON.ai, tone: 'var(--nc-purple)', desc: 'Who answers in Ask, and what they are always told.', body: `
        <div id="fe-st-ai-card" class="card fe-ai-hero">
          <span class="fe-st-ai-head"><span class="fe-st-ai-blink"><span class="dot"></span></span></span>
          <div class="fe-ai-hero-tx"><b class="fe-st-ai-state">Checking…</b><span id="fe-st-ai-sub"></span></div>
          ${iconBtn('fe-st-ai-refresh', UI_ICON.refresh, 'Check again')}
        </div>` +
        card('Answering',
          row('Default model', 'Ask uses this unless you pick another there', ddHtml('fe-st-ai-model', [], 'Choose the default', 'lg')) +
          row('Keep warm', 'Replies start at once', sw('fe-st-ai-warm', 'Keep the model loaded')) +
          row('Only on this Mac', 'Online models leave every picker and nothing is sent off this computer', sw('fe-st-local-only', 'Never send text to an online model')) +
          `<div class="fe-st-ai-grid" id="fe-st-ai-grid"></div>` +
          note('', 'fe-st-ai-hint')) +
        card('Models', `<div class="fe-ai-models" id="fe-st-ai-models"><p class="fe-set-note">Loading…</p></div>`) +
        card('File changes',
          row('Offer changes', 'The chat can write and edit files, each shown before it is saved', sw('fe-st-ai-edits', 'Let the chat offer changes to files')) +
          `<div id="fe-st-ai-rules"></div>
          <form class="fe-ai-add" id="fe-st-ai-rule-form"><input type="text" id="fe-st-ai-rule-add" class="tb fe-st-input" data-size="lg" placeholder="Allow a folder, for example ~/Notes" spellcheck="false" title="A folder the chat may change without asking">${iconBtn('fe-st-ai-rule-pick', UI_ICON.folderOpen, 'Choose a folder')}<button type="submit" class="btn" data-size="lg" data-variant="outline" title="Allow it for this session">${UI_ICON.add}Allow</button></form>` +
          note('What is listed here saves without asking, with Undo. Hidden files such as .env always ask.')) +
        card('Folder prompts', `<div id="fe-st-ai-folders"></div>
          <form class="fe-ai-add" id="fe-st-ai-addform"><input type="text" id="fe-st-ai-add" class="tb fe-st-input" data-size="lg" placeholder="Add a folder, for example ~/Code" spellcheck="false" title="A folder whose questions get a prompt">${iconBtn('fe-st-ai-pick', UI_ICON.folderOpen, 'Choose a folder')}<button type="submit" id="fe-st-ai-addbtn" class="btn" data-size="lg" data-variant="outline" title="Write a prompt for it">${UI_ICON.add}Add</button></form>` +
          note('Prompts stack: family, model, then folders from the outside in. Where two disagree, the last one wins.')) },

      { key: 'data', label: 'Data', hint: 'Export, import, phone', icon: UI_ICON.data, tone: 'var(--nc-green)', desc: 'Move your settings and Saved list, or read on your phone.', body:
        card('On my phone',
          row('Open on my phone', 'This Mac’s folders on your tailnet only', sw('fe-st-phone', 'Put bfb on your tailnet')) +
          row('Link', '', `<span id="fe-st-phone-url" class="fe-st-phone-url">Off</span>${iconBtn('fe-st-phone-copy', UI_ICON.copy, 'Copy the link')}`) +
          note('', 'fe-st-phone-hint')) +
        card('Your data',
          row('Export', 'A dated .json file with what is switched on', `<button id="fe-st-export" class="btn" data-size="lg" data-variant="outline" title="Save the parts switched on below">${UI_ICON.export}Export</button>`) +
          `<div class="fe-st-parts" id="fe-st-export-parts">${EXPORT_PARTS.map(p => `<label class="fe-st-part" title="${p.title}">${switchHtml({ title: p.title, label: p.label, small: true, cls: 'fe-st-part-sw' }).replace('<input', `<input data-part="${p.id}"`)}<span>${p.label}</span></label>`).join('')}</div>` +
          row('Import', 'Shows what changes before it applies', `<button id="fe-st-import" class="btn" data-size="lg" data-variant="outline" title="Choose a .json export to import">${UI_ICON.import}Import</button><input type="file" id="fe-st-import-file" accept="application/json" hidden>`) +
          `<div id="fe-st-import-plan" class="notice fe-st-plan" data-tone="warn" role="status" hidden><span id="fe-st-import-plan-tx"></span><span class="fe-st-plan-acts"><button id="fe-st-import-apply" class="btn" data-size="sm" data-tone="accent">${UI_ICON.check}Apply</button><button id="fe-st-import-cancel" class="btn" data-size="sm">${UI_ICON.close}Cancel</button></span></div>` +
          row('Reset', 'Every preference back to its default. Saved places, your folders, commands and icon rules stay.', `<button id="fe-st-reset" class="btn" data-size="lg" data-variant="outline" data-tone="danger" title="Reset every setting; Undo stays briefly">${UI_ICON.reset}Reset</button>`)) },
      { key: 'design', label: 'Design', hint: 'Tokens, parts', icon: UI_ICON.palette, tone: 'var(--nc-blue)', desc: 'Every colour, size and part, as bfb draws it now. Click one to copy its name.', body: '' },
    ],
  };
}
