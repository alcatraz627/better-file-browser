// Help, as pages of small cards rather than paragraphs: a keyboard map you
// can hover, a quick tour, mouse gestures, what files open as, notes and AI,
// and how the app holds together. Every key shown comes from keymap.ts.
import type { DialogTab } from './dialog';
import { KEYMAP, GROUPS, capsFor } from './keymap';
import { UI_ICON, line } from './control-icons';
import { PI } from './icons';
import { esc } from './utils';

const kbd = (k: string) => k.startsWith('hold ')
  ? `<i class="fe-km-then">hold</i><kbd>${esc(k.slice(5))}</kbd>`
  : k.split(' ').map(p => `<kbd>${esc(p)}</kbd>`).join('<i class="fe-km-then">then</i>');
const keys = (list: string[]) => list.map(kbd).join('<i class="fe-km-or">or</i>');

/// The first key each action has now, as one hint.
const keyFor = (...ids: string[]) => keys(ids.map(id => KEYMAP.find(d => d.id === id)?.keys[0] ?? '').filter(Boolean));

// A Mac keyboard, row by row: [cap id, label, width in key units].
type Cap = [string, string, number?];
const ROWS: Cap[][] = [
  [['esc', 'esc', 1.5], ...Array.from({ length: 12 }, (_, i): Cap => [`f${i + 1}`, `F${i + 1}`])],
  [['`', '`'], ...'1234567890'.split('').map((c): Cap => [c, c]), ['-', '-'], ['=', '='], ['backspace', '⌫', 2]],
  [['tab', '⇥', 1.5], ...'qwertyuiop'.split('').map((c): Cap => [c, c.toUpperCase()]), ['[', '['], [']', ']'], ['\\', '\\', 1.5]],
  [['caps', '⇪', 1.75], ...'asdfghjkl'.split('').map((c): Cap => [c, c.toUpperCase()]), [';', ';'], ["'", "'"], ['enter', '↩', 2.25]],
  [['shift', '⇧', 2.25], ...'zxcvbnm'.split('').map((c): Cap => [c, c.toUpperCase()]), [',', ','], ['.', '.'], ['/', '/'], ['shift', '⇧', 2.75]],
  [['fn', 'fn'], ['ctrl', '⌃'], ['alt', '⌥'], ['meta', '⌘', 1.25], ['space', '', 5], ['meta', '⌘', 1.25], ['alt', '⌥'], ['left', '←'], ['updown', '', 1], ['right', '→']],
];

function keyboardMap(): string {
  const uses = new Map<string, number>();
  for (const d of KEYMAP) for (const k of d.keys) for (const c of capsFor(k)) uses.set(c, (uses.get(c) ?? 0) + 1);
  const cap = ([id, label, w = 1]: Cap) => id === 'updown'
    ? `<span class="fe-km-ud"><span class="fe-km-cap half${uses.has('up') ? ' used' : ''}" data-cap="up">↑</span><span class="fe-km-cap half${uses.has('down') ? ' used' : ''}" data-cap="down">↓</span></span>`
    : `<span class="fe-km-cap${uses.has(id) ? ' used' : ''}${/^f\d/.test(id) || id === 'esc' ? ' fn' : ''}" data-cap="${esc(id)}" style="--w:${w}">${esc(label)}</span>`;
  const board = `<div class="fe-km-board" aria-hidden="true">${ROWS.map(r => `<div class="fe-km-row-k">${r.map(cap).join('')}</div>`).join('')}</div>`;
  const list = GROUPS.map(g => {
    const defs = KEYMAP.filter(d => d.group === g.name);
    if (!defs.length) return '';
    return `<section class="fe-km-g card"><h3 class="sect" data-level="group">${PI[g.icon] ?? ''}${esc(g.name)}</h3>${defs.map(d =>
      `<div class="row fe-km-i" data-caps="${esc([...new Set(d.keys.flatMap(capsFor))].join(' '))}" data-q="${esc((d.title + ' ' + d.keys.join(' ') + ' ' + g.name).toLowerCase())}"><span>${esc(d.title)}</span><span class="fe-km-k">${keys(d.keys)}</span></div>`).join('')}</section>`;
  }).join('');
  return `<div class="fe-km">
    ${board}
    <div class="fe-km-bar"><input type="search" class="tb fe-km-q" data-size="lg" data-lead="search" placeholder="Find a key or an action" spellcheck="false" aria-label="Find a key or an action">
      <span class="fe-km-legend">${keyFor('palette')} run any of these · hold <kbd>⌥</kbd> to see keys on screen</span>
      <button type="button" class="btn fe-km-edit" data-size="lg" data-variant="outline" title="Change keys in Settings">${UI_ICON.edit}Change keys</button></div>
    <div class="fe-km-list">${list}</div>
  </div>`;
}

// One card: a coloured icon tile, a few words, and the keys or gesture.
const toned = (tone: string) => ` style="--tone:${tone}"`;
const card = (icon: string, tone: string, title: string, text: string, how = '') =>
  `<div class="fe-hc card"${toned(tone)}><span class="fe-hc-ico">${icon}</span><div class="fe-hc-tx"><b>${title}</b><span>${text}</span></div>${how ? `<div class="fe-hc-how">${how}</div>` : ''}</div>`;
const cards = (title: string, body: string) => `<section class="fe-hs"><h3 class="sect" data-level="group">${title}</h3><div class="fe-hcs">${body}</div></section>`;
const i = (body: string) => line(body, 18);
// One journey: a few steps through the app, each with the keys the key map
// gives that action, so the card and the map cannot disagree.
const journey = (icon: string, tone: string, title: string, steps: [string, string][]) =>
  `<div class="fe-hj card"${toned(tone)}><div class="fe-hj-h"><span class="fe-hc-ico">${icon}</span><b>${title}</b></div><ol class="fe-hj-steps">${
    steps.map(([label, id]) => { const k = KEYMAP.find(d => d.id === id); return `<li data-key="${id}"><span>${label}</span>${k ? `<span class="fe-hc-how">${keys(k.keys)}</span>` : ''}</li>`; }).join('')}</ol></div>`;
const T = { blue: 'var(--nc-blue)', teal: 'var(--nc-teal)', green: 'var(--nc-green)', orange: 'var(--nc-orange)', pink: 'var(--nc-pink)', purple: 'var(--nc-purple)', red: 'var(--nc-red)', yellow: 'var(--nc-yellow)' };
const POINTER = i('<path d="M4 4l7 17 2.5-7.5L21 11z"/>');

export const helpTabs = (): DialogTab[] => [
  { key: 'keys', label: 'Keyboard', hint: 'Every key, on a map', icon: UI_ICON.keyboard, tone: 'var(--nc-purple)', desc: 'Hover a row to see its keys. Hover a key to see what it does.', body: keyboardMap() },

  { key: 'start', label: 'Tour', hint: 'The basics', icon: UI_ICON.ai, tone: 'var(--nc-pink)', desc: 'Fourteen things worth knowing, and eight journeys by keyboard.', body:
    cards('Move around',
      card(PI.folder, T.blue, 'Browse', 'Folders open in place.', keyFor('open', 'up')) +
      card(UI_ICON.eye, T.teal, 'Preview', 'Look without leaving.', keyFor('look')) +
      card(UI_ICON.tab, T.green, 'Tabs', 'Keep places open.', keyFor('tab-keep', 'tab-close')) +
      card(PI.bm, T.orange, 'Save', 'A folder for later.', keyFor('save'))) +
    cards('Find things',
      card(PI.search, T.purple, 'Filter', 'Narrow this folder.', keyFor('filter')) +
      card(UI_ICON.stack, T.pink, 'Palette', 'Any command, place, setting or help card.', keyFor('palette')) +
      card(UI_ICON.link, T.blue, 'Go to a path', 'Type or paste one.', keyFor('path')) +
      card(PI.recent, T.teal, 'History', 'Where you have been.', keyFor('lens-recent')) +
      card(PI.root, T.green, 'Network disks', 'The + in Places or Settings adds one.') +
      card(UI_ICON.terminal, T.orange, 'In a terminal', 'Type zbfb help.')) +
    cards('Make things',
      card(UI_ICON.notes, T.orange, 'Notes', 'Markdown, saved as you type.', keyFor('new-note')) +
      card(UI_ICON.edit, T.green, 'Edit', 'Any text file you allow.', keyFor('fp-edit')) +
      card(UI_ICON.comment, T.yellow, 'Comment', 'On a selection in a doc or code.', keyFor('fp-comment')) +
      card(UI_ICON.ai, T.purple, 'Ask', 'A model reads the file.', keyFor('lens-ask'))) +
    cards('Journeys, by keyboard',
      journey(UI_ICON.eye, T.teal, 'Preview and sidebar', [['Preview a file', 'look'], ['Dock or float it', 'pv-dock'], ['Close it', 'pv-close'], ['Sidebar on or off', 'sidebar']]) +
      journey(PI.bm, T.orange, 'Saved, by tag', [['Go to Saved', 'lens-saved'], ['Pick a tag', 'lens-tags'], ['Filter the list', 'lens-filter'], ['Preview a file', 'side-look'], ['Open it as a tab', 'side-open'], ['Or keep it in the background', 'side-bg']]) +
      journey(UI_ICON.tab, T.green, 'Tabs and back', [['Focus the sidebar', 'to-sidebar'], ['Open as a tab', 'side-open'], ['Type a path', 'path'], ['Step through tabs', 'tab-step'], ['Back to the listing', 'to-listing']]) +
      journey(UI_ICON.link, T.blue, 'Path picker', [['Type or paste a path', 'path'], ['Open it as a background tab', 'goto-bg'], ['All tabs', 'tab-list']]) +
      journey(UI_ICON.comment, T.yellow, 'Comments', [['Comments panel', 'fp-comments'], ['Step through threads', 'fp-cm-step'], ['Comment on a selection', 'fp-comment'], ['Post it', 'fp-cm-post'], ['Reply', 'fp-cm-reply']]) +
      journey(UI_ICON.ai, T.purple, 'Ask', [['Ask about the previewed file', 'pv-ask'], ['Go to Ask', 'lens-ask'], ['Dock it at the right', 'ask-dock'], ['Back to the listing', 'to-listing']]) +
      journey(UI_ICON.notes, T.pink, 'Notes', [['New note', 'new-note'], ['Save', 'ed-save'], ['Rename', 'note-rename'], ['Colour, pin and tags', 'side-props'], ['Move to .trash', 'note-delete']]) +
      journey(PI.gear, T.red, 'Settings', [['Open Settings', 'settings'], ['Next page', 'dlg-tabs'], ['Next control', 'dlg-fields'], ['Change a choice', 'dlg-choice']])) },

  { key: 'mouse', label: 'Mouse', hint: 'Clicks and drags', icon: i('<rect width="12" height="18" x="6" y="3" rx="6"/><path d="M12 7v4"/>'), tone: 'var(--nc-blue)', desc: 'The same gestures work on rows, sidebar items and tabs.', body:
    cards('Gestures',
      card(POINTER, T.blue, 'Click', 'File previews, folder opens.', '<span class="fe-hc-tag">click</span>') +
      card(POINTER, T.teal, 'Double-click', 'Open the file page.', '<span class="fe-hc-tag">2×</span>') +
      card(UI_ICON.tab, T.green, '⌥-click', 'Keep as a background tab.', '<kbd>⌥</kbd>') +
      card(UI_ICON.tab, T.orange, 'Middle-click', 'The same, on any link or row.', '<span class="fe-hc-tag">middle</span>') +
      card(UI_ICON.folderOpen, T.blue, 'A folder in Tree', 'Click unfolds, double-click opens.', keyFor('tree-all')) +
      card(UI_ICON.link, T.teal, 'A link in a file', '⌥-click for a tab, then back.', keyFor('tab-back')) +
      card(UI_ICON.list, T.purple, 'Right-click', 'The item menu. Again on it: Chrome\'s.', keyFor('menu')) +
      card(UI_ICON.check, T.pink, '⇧ or ⌘-click', 'Pick several.', '<kbd>⇧</kbd><kbd>⌘</kbd>') +
      card(PI.drag, T.blue, 'Drag over rows', 'Picks what the box touches.', '<span class="fe-hc-tag">drag</span>') +
      card(PI.drag, T.yellow, 'Drag', 'Reorder tabs and Saved.', '<span class="fe-hc-tag">drag</span>') +
      card(UI_ICON.tab, T.teal, 'Wheel on tabs', 'Steps through, wrapping.', '<span class="fe-hc-tag">wheel</span>') +
      card(UI_ICON.history, T.purple, 'Recent pages', 'The clock after the tabs.') +
      card(UI_ICON.rename, T.red, 'Double-click a name', 'Rename in the sidebar.', keyFor('side-rename')) +
      card(UI_ICON.trash, T.orange, 'Move to Trash', 'The selected files, with Undo in the message.', keyFor('list-trash'))) +
    cards('Panels',
      card(UI_ICON.preview, T.blue, 'Dock the preview', 'Float it, or pin it right.', keyFor('pv-dock')) +
      card(UI_ICON.ai, T.purple, 'Dock the chat', 'At the right, with the page live beside it.', keyFor('ask-dock')) +
      card(UI_ICON.fit, T.teal, 'Resize', 'Drag any edge or corner.', '<span class="fe-hc-tag">drag</span>') +
      card(UI_ICON.pin, T.yellow, 'Kept preview', 'A hover card opens here in the page, or pinned as a window.', '<span class="fe-hc-tag">drag</span>') +
      card(i('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>'), T.green, 'Sidebar', 'Toggle, or drag its edge.', keyFor('sidebar'))) },

  { key: 'files', label: 'Files', hint: 'What opens as what', icon: UI_ICON.files, tone: 'var(--nc-teal)', desc: 'Files show as pages, with the sidebar and tabs still there.', body:
    cards('Shown as',
      card(UI_ICON.fmtCode, T.blue, 'Code', 'Highlighted, numbered.') +
      card(UI_ICON.table, T.green, 'CSV, TSV', 'A sortable table.') +
      card(i('<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>'), T.orange, 'JSON', 'A tree you can fold.') +
      card(UI_ICON.files, T.purple, 'Markdown', 'Rendered, with diagrams.') +
      card(UI_ICON.palette, T.yellow, 'File icons', 'Pick one in its toolbar.') +
      card(UI_ICON.image, T.pink, 'Images', 'Fit, zoom, rotate, copy.') +
      card(i('<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/>'), T.red, 'Media, PDF', 'Played or embedded.')) +
    cards('On a file page',
      card(UI_ICON.contents, T.blue, 'Contents', 'Jump between headings.', keyFor('fp-toc')) +
      card(PI.search, T.teal, 'Find', 'Inside this file.', keyFor('filter')) +
      card(UI_ICON.fmtCode, T.green, 'Raw', 'See the source.', keyFor('fp-raw')) +
      card(i('<path d="M3 12h18M3 6h18M3 18h18"/>'), T.orange, 'Width', 'Full to narrow.', keyFor('fp-width')) +
      card(UI_ICON.link, T.blue, 'Paths', 'A path in code is a link. Hover for a card.') +
      card(UI_ICON.stack, T.teal, 'Archives', 'Zip, apk, tar: look inside.') +
      card(UI_ICON.file, T.green, 'Office files', 'Excel as a table, Word as pages.') +
      card(UI_ICON.export, T.pink, 'Export', 'Word, PDF, picture, zip, copy. Preview first.')) },

  { key: 'notes', label: 'Notes and AI', hint: 'Write, ask, comment', icon: UI_ICON.notes, tone: 'var(--nc-orange)', desc: 'Plain Markdown on your disk, and models that read it.', body:
    cards('Notes',
      card(UI_ICON.add, T.orange, 'New note', 'Untitled until you type.', keyFor('new-note')) +
      card(UI_ICON.check, T.green, 'Autosave', 'A pause saves.', keyFor('ed-save')) +
      card(UI_ICON.pin, T.yellow, 'Pin and colour', 'Pinned notes sit on top.') +
      card(UI_ICON.tag, T.pink, 'Tags', 'Filter with #tag.') +
      card(UI_ICON.image, T.blue, 'Images', 'Paste one in.') +
      card(UI_ICON.versions, T.purple, 'Versions', 'Every save, from git.') +
      card(UI_ICON.mic, T.teal, 'Talk', 'In a text box, the words go in at the caret. Anywhere else, pick where they go. Nothing is sent. The words are made on this Mac.', keyFor('talk')) +
      card(UI_ICON.edit, T.teal, 'Speak into a form', 'On any website, say what goes in its form and press again. Each change is listed, with Undo. Nothing is submitted.', '<kbd>⌥⇧S</kbd>') +
      card(PI.gear, T.teal, 'Speak to Settings', 'Or to an open note: title, tags, colour, reminder. Each change is listed, with Undo.', keyFor('st-speak')) +
      card(UI_ICON.bug, T.teal, 'Feedback', 'File it, with screenshots. Edit it in the page.', keyFor('feedback'))) +
    cards('AI',
      card(UI_ICON.ai, T.purple, 'Ask', 'Chat about a file, folder or pasted picture.', keyFor('lens-ask')) +
      card(UI_ICON.refresh, T.purple, 'Ask another way', 'Edit a question, ask again, or continue a stopped answer.') +
      card(UI_ICON.star, T.yellow, 'Star a chat', 'It stays on top of the list.') +
      card(UI_ICON.bot, T.green, 'On this Mac', 'Local models stay local.') +
      card(UI_ICON.edit, T.green, 'File changes', 'Ask for one. You see it, then Save.') +
      card(UI_ICON.quote, T.purple, 'Prompts', 'Settings, AI. Per model or folder.') +
      card(i('<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9"/>'), T.blue, 'Gemini and GPT', 'Send the file to Google or OpenAI.')) +
    cards('Comments',
      card(UI_ICON.comment, T.yellow, 'Comment', 'Select words first.', keyFor('fp-comment')) +
      card(UI_ICON.at, T.teal, 'Mention', '@claude answers in the file.') +
      card(UI_ICON.check, T.green, 'Suggest', 'Accept or reject edits.')) },

  { key: 'how', label: 'How it works', hint: 'The idea, and your data', icon: UI_ICON.info, tone: 'var(--nc-green)', desc: 'Three actions on four things.', body:
    cards('Three actions',
      card(UI_ICON.next, T.blue, 'Go', 'Move to it.', keyFor('open')) +
      card(UI_ICON.eye, T.teal, 'Look', 'See it, stay put.', keyFor('look')) +
      card(UI_ICON.pin, T.orange, 'Keep', 'Make it stay.', keyFor('tab-keep', 'save'))) +
    cards('Four things',
      card(PI.folder, T.blue, 'Place', 'A folder.') +
      card(UI_ICON.file, T.green, 'File', 'Something in it.') +
      card(UI_ICON.notes, T.orange, 'Note', 'A file you write here.') +
      card(UI_ICON.list, T.purple, 'View', 'How a place is shown.')) +
    cards('Where things live',
      card(UI_ICON.data, T.teal, 'Settings, Saved', 'In this browser.') +
      card(UI_ICON.tab, T.pink, 'Tabs', 'In this Chrome tab only.') +
      card(UI_ICON.lock, T.green, 'Your files', 'Leave the Mac only when you ask Gemini or GPT.')) },
];

/// Draw every Help page again, after a key changed.
export function drawHelp(root: HTMLElement): void {
  for (const t of helpTabs()) {
    const pane = root.querySelector<HTMLElement>(`.fe-dlg-pane[data-tab="${t.key}"]`);
    if (!pane) continue;
    [...pane.children].forEach(c => { if (!c.matches('.fe-dlg-ph')) c.remove(); });
    pane.insertAdjacentHTML('beforeend', t.body);
  }
  wireKeyboardMap(root);
}

/// Make the keyboard map respond: hovering an action lights its keys,
/// hovering a key shows the actions that use it, typing filters both.
export function wireKeyboardMap(root: HTMLElement): void {
  const km = root.querySelector<HTMLElement>('.fe-km');
  if (!km) return;
  const caps = [...km.querySelectorAll<HTMLElement>('.fe-km-cap')];
  const rows = [...km.querySelectorAll<HTMLElement>('.fe-km-i')];
  const q = km.querySelector<HTMLInputElement>('.fe-km-q')!;
  let pinned: string | null = null;
  const light = (ids: string[]) => caps.forEach(c => c.classList.toggle('hl', ids.includes(c.dataset.cap!)));
  const filter = () => {
    const s = q.value.trim().toLowerCase();
    rows.forEach(r => {
      const hit = (!s || r.dataset.q!.includes(s)) && (!pinned || r.dataset.caps!.split(' ').includes(pinned));
      r.hidden = !hit;
    });
    km.querySelectorAll<HTMLElement>('.fe-km-g').forEach(g => { g.hidden = !g.querySelector('.fe-km-i:not([hidden])'); });
    caps.forEach(c => c.classList.toggle('pin', c.dataset.cap === pinned));
  };
  km.addEventListener('mouseover', e => {
    const row = (e.target as Element).closest<HTMLElement>('.fe-km-i');
    const cap = (e.target as Element).closest<HTMLElement>('.fe-km-cap');
    if (row) { light(row.dataset.caps!.split(' ')); rows.forEach(r => r.classList.toggle('on', r === row)); }
    else if (cap) { light([cap.dataset.cap!]); rows.forEach(r => r.classList.toggle('on', r.dataset.caps!.split(' ').includes(cap.dataset.cap!))); }
  });
  km.addEventListener('mouseleave', () => { light([]); rows.forEach(r => r.classList.remove('on')); });
  km.addEventListener('click', e => {
    const cap = (e.target as Element).closest<HTMLElement>('.fe-km-cap.used');
    if (!cap) return;
    pinned = pinned === cap.dataset.cap ? null : cap.dataset.cap!;
    filter();
  });
  q.addEventListener('input', filter);
  q.addEventListener('keydown', e => { if (e.key === 'Escape' && (q.value || pinned)) { e.stopPropagation(); q.value = ''; pinned = null; filter(); } });
}
