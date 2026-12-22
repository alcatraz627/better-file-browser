// Every key the app answers to, in one list. The command palette, the key
// hints and the keyboard map in Help all read it, so they cannot disagree.
// A key is written as it is pressed: modifiers then the key ("⌘K", "⇧T"), a
// sequence with a space ("g h"). `own` marks the keys the command layer
// binds itself; the rest are answered by the surface that owns them.
export type Scope = 'any' | 'listing' | 'tree' | 'preview' | 'file' | 'editor' | 'comment' | 'sidebar' | 'tabs' | 'menu' | 'dialog' | 'goto' | 'bar' | 'decision' | 'list-find' | 'child';
/// `child` is a page opened from a link in another tab, while nothing else on it has a use for Esc.
/// `comment` is the box a comment or reply is typed in, wherever the panel is.
/// `field`: the key is a chord no text box types (such as ⌥↩), so it runs while typing too.
/// `over`: an anywhere key that also works over the open preview; true for all its keys, or the ones listed.
/// `fixed`: a standard key (Esc, Tab, arrows in a menu) that Settings shows but does not change.
/// `once`: holding the key down runs it one time, for what should not repeat.
/// `slots`: what each key does when a command's keys differ ("Up", "Down"); such a command keeps one key per place.
/// `icon`: the action's icon by name, from control-icons (`pi:` for the sidebar's set).
/// `setting`: a selector for the Settings control this key changes; that row shows the key.
/// `button`: the control on screen that does the same thing. Its tooltip and its badge under held ⌥ show the key,
///   and a key with no code of its own presses it while it is shown.
/// `named`: more controls that do the same thing, such as the one on every card. Their tooltips show the key; the key does
///   not press them.
export interface KeyDef { id: string; group: string; title: string; keys: string[]; scope?: Scope; own?: boolean; field?: boolean; over?: true | string[]; fixed?: true; once?: true; slots?: string[]; button?: string; named?: string; icon?: string; setting?: string }

export const GROUPS: { name: string; icon: string }[] = [
  { name: 'Anywhere', icon: 'apps' },
  { name: 'Go', icon: 'home' },
  { name: 'Listing', icon: 'folder' },
  { name: 'View', icon: 'pics' },
  { name: 'Tabs', icon: 'tabset' },
  { name: 'Sidebar', icon: 'bm' },
  { name: 'Preview', icon: 'search' },
  { name: 'File page', icon: 'docs' },
  { name: 'Editor', icon: 'code' },
  { name: 'Decision page', icon: 'docs' },
  { name: 'Menus and dialogs', icon: 'gear' },
  { name: 'Your keys', icon: 'keyboard' },
];

export const KEYMAP: KeyDef[] = [
  // Anywhere
  { id: 'palette', group: 'Anywhere', title: 'Command palette', keys: ['⌘K'], own: true, over: true, named: '[data-hp-act="palette"]' },
  { id: 'keys', group: 'Anywhere', title: 'Keyboard map', keys: ['?'], own: true, over: true, button: '#fe-help-btn', icon: 'keyboard', named: '[data-hp-act="keys"]' },
  { id: 'keys-any', group: 'Anywhere', title: 'Keyboard map, while typing too', keys: ['⌘/'], own: true, over: true, field: true, icon: 'keyboard' },
  { id: 'undo-shown', group: 'Anywhere', title: 'Undo, while a message offers it', keys: ['⌘Z'], own: true, over: true, icon: 'reset' },
  { id: 'settings', group: 'Anywhere', title: 'Settings', keys: [','], own: true, over: true, button: '#fe-settings-btn', icon: 'pi:gear', named: '[data-hp-act="settings"]' },
  { id: 'hints', group: 'Anywhere', title: 'Show keys on screen', keys: ['hold ⌥'], own: true, over: true, fixed: true, icon: 'keyboard' },
  { id: 'area-next', group: 'Anywhere', title: 'Next area', keys: ['F6', '⌃`'], own: true, over: true, icon: 'stack' },
  { id: 'area-prev', group: 'Anywhere', title: 'Previous area', keys: ['⇧F6', '⌃⇧`'], own: true, over: true, icon: 'stack' },
  { id: 'sidebar', group: 'Anywhere', title: 'Sidebar on or off', keys: ['\\'], own: true, over: true, button: '#fe-side-toggle', icon: 'preview', setting: '#fe-st-sidebar' },
  { id: 'theme', group: 'Anywhere', title: 'Dark or light', keys: ['t'], own: true, over: true, button: '#fe-theme-btn', icon: 'appearance', setting: 'input[name="bfb-theme"]' },
  { id: 'feedback', group: 'Anywhere', title: 'File feedback', keys: ['⇧F'], own: true, over: true, button: '#fe-bug-btn', icon: 'bug', named: '.fe-fb-new' },
  { id: 'talk', group: 'Anywhere', title: 'Talk: into this text box, or choose where it goes', keys: ['⌥M'], own: true, over: true, field: true, button: '#fe-talk-btn', icon: 'mic', named: '.fe-voice, .fe-talk [data-talk]' },
  { id: 'esc', group: 'Anywhere', title: 'Close, or step back', keys: ['Esc'], fixed: true, icon: 'close' },

  // Go
  { id: 'up', group: 'Go', title: 'Parent folder', keys: ['⌫', '⌘↑', 'h'], own: true, over: ['⌘↑'], icon: 'prev' },
  { id: 'home', group: 'Go', title: 'Home', keys: ['g h', 'e 0'], own: true, over: true, icon: 'pi:home', named: '#fe-tab-home' },
  { id: 'path', group: 'Go', title: 'Type a path', keys: ['l'], own: true, button: '#fe-open-path', icon: 'link' },
  { id: 'goto-bg', group: 'Go', title: 'Open the typed path as a background tab', keys: ['⌥↩'], scope: 'goto', own: true, field: true, icon: 'link' },
  { id: 'open-pick', group: 'Go', title: 'Open a file or folder', keys: ['o'], own: true, button: '#fe-open-pick', icon: 'folderOpen', named: '[data-hp-act="pick"]' },
  { id: 'save', group: 'Go', title: 'Save or unsave folder', keys: ['b'], own: true, button: '#fe-bm-btn', icon: 'pi:bm' },
  { id: 'here-link', group: 'Go', title: 'Copy a link to this page', keys: ['⇧L'], own: true, button: '#fe-phone-btn', icon: 'phone' },
  { id: 'here-path', group: 'Go', title: 'Copy the path of this page', keys: ['⇧P'], own: true, button: '#fe-path-btn', icon: 'copyPath' },
  { id: 'here-with', group: 'Go', title: 'Open this page with another app', keys: ['⇧X'], own: true, button: '#fe-open-with', icon: 'external' },
  { id: 'terminal', group: 'Go', title: 'Terminal here', keys: ['`'], own: true, button: '#fe-term-btn', icon: 'terminal' },
  { id: 'terminal-copy', group: 'Go', title: 'Copy terminal command', keys: ['⇧`'], own: true, icon: 'copy' },
  { id: 'to-listing', group: 'Go', title: 'Focus the listing', keys: ['g l'], own: true, icon: 'list' },
  { id: 'area-leave', group: 'Go', title: 'Close the sidebar over the page, or go back to the listing', keys: ['Esc'], own: true, over: true, fixed: true },
  { id: 'crumb-menu', group: 'Go', title: 'Folder menu of a path crumb', keys: ['↓'], scope: 'bar', own: true },
  { id: 'to-sidebar', group: 'Go', title: 'Focus the sidebar', keys: ['g s'], own: true, icon: 'preview' },
  { id: 'to-tabs', group: 'Go', title: 'Focus the tabs', keys: ['g t'], own: true, icon: 'tab' },
  { id: 'to-toolbar', group: 'Go', title: 'Focus the toolbar', keys: ['g b'], own: true, icon: 'stack' },
  { id: 'to-path', group: 'Go', title: 'Focus the path bar', keys: ['g p'], own: true, icon: 'link' },
  { id: 'lens-home', group: 'Go', title: 'Home', keys: ['g 0'], own: true },
  { id: 'lens-places', group: 'Go', title: 'Places', keys: ['g 1'], own: true, button: '#fe-rail-places', icon: 'disk' },
  { id: 'lens-saved', group: 'Go', title: 'Saved', keys: ['g 2'], own: true, button: '#fe-rail-saved', icon: 'pi:bm' },
  { id: 'lens-notes', group: 'Go', title: 'Notes', keys: ['g 3'], own: true, button: '#fe-rail-notes', icon: 'notes' },
  { id: 'lens-recent', group: 'Go', title: 'History', keys: ['g 4'], own: true, button: '#fe-rail-history', icon: 'pi:recent' },
  { id: 'lens-search', group: 'Go', title: 'Search', keys: ['g 5'], own: true, button: '#fe-rail-search', icon: 'pi:search' },
  { id: 'search-large', group: 'Go', title: 'Search in a large window', keys: ['g f'], own: true, icon: 'pi:search' },
  { id: 'lens-ask', group: 'Go', title: 'Ask', keys: ['g 6'], own: true, button: '#fe-rail-ask', icon: 'ai' },
  { id: 'ask-dock', group: 'Go', title: 'Dock the chat at the right, or put it back', keys: ['g d'], own: true, button: '#fe-ask-dock-btn', icon: 'preview' },
  { id: 'lens-docs', group: 'Go', title: 'Comments', keys: ['g 7'], own: true, button: '#fe-rail-comments', icon: 'comment' },
  { id: 'lens-dp', group: 'Go', title: 'Decisions', keys: ['g 8'], own: true },

  // Listing
  { id: 'move', group: 'Listing', title: 'Move', keys: ['↑', '↓', 'k', 'j'], scope: 'listing', own: true, slots: ['Up', 'Down', 'Up', 'Down'] },
  { id: 'extend-up', group: 'Listing', title: 'Select upward', keys: ['⇧↑'], scope: 'listing', own: true },
  { id: 'extend-down', group: 'Listing', title: 'Select downward', keys: ['⇧↓'], scope: 'listing', own: true },
  { id: 'first', group: 'Listing', title: 'First item', keys: ['Home', 'g g'], scope: 'listing', own: true },
  { id: 'last', group: 'Listing', title: 'Last item', keys: ['End', '⇧G'], scope: 'listing', own: true },
  { id: 'page-up', group: 'Listing', title: 'Page up', keys: ['PgUp'], scope: 'listing', own: true },
  { id: 'list-rename', group: 'Listing', title: 'Rename the file', keys: ['F2'], scope: 'listing', own: true },
  { id: 'list-trash', group: 'Listing', title: 'Move the selected to the Trash', keys: ['⌘⌫'], scope: 'listing', own: true, once: true, icon: 'trash' },
  { id: 'page-down', group: 'Listing', title: 'Page down', keys: ['PgDn'], scope: 'listing', own: true },
  { id: 'open', group: 'Listing', title: 'Open', keys: ['↩', '⌘↓'], scope: 'listing', own: true },
  { id: 'open-bg', group: 'Listing', title: 'Keep as a background tab', keys: ['⌥↩'], scope: 'listing', own: true, icon: 'tab' },
  { id: 'open-chrome', group: 'Listing', title: 'Open in a Chrome tab', keys: ['⌘↩'], scope: 'listing', own: true, icon: 'external' },
  { id: 'look', group: 'Listing', title: 'Preview', keys: ['Space'], scope: 'listing', own: true, named: '.fe-act-pv' },
  { id: 'tree-open', group: 'Listing', title: 'Expand folder (Tree)', keys: ['→'], scope: 'tree', own: true, icon: 'folderOpen' },
  { id: 'tree-close', group: 'Listing', title: 'Collapse folder (Tree)', keys: ['←'], scope: 'tree', own: true, icon: 'pi:folder' },
  { id: 'tree-all', group: 'Listing', title: 'Expand all (Tree)', keys: ['⇧→'], scope: 'tree', own: true },
  { id: 'tree-none', group: 'Listing', title: 'Collapse all (Tree)', keys: ['⇧←'], scope: 'tree', own: true },
  { id: 'tree-levels', group: 'Listing', title: 'Expand 1 to 9 levels (Tree)', keys: ['v 1…9'], scope: 'tree', own: true, slots: ['Levels'] },
  { id: 'tree-reach', group: 'Listing', title: 'Filter opens folders (Tree)', keys: ['v f'], scope: 'tree', own: true },
  { id: 'menu', group: 'Listing', title: 'Item menu', keys: ['x', '⇧F10'], scope: 'listing', own: true, icon: 'list' },
  { id: 'select-all', group: 'Listing', title: 'Select all', keys: ['⌘A'], scope: 'listing', own: true, icon: 'task' },
  { id: 'list-clear', group: 'Listing', title: 'Keep only the last one selected', keys: ['Esc'], scope: 'listing', own: true, fixed: true },
  { id: 'copy-paths', group: 'Listing', title: 'Copy selected paths', keys: ['⌘C'], scope: 'listing', own: true, icon: 'copyPath' },
  { id: 'copy-path', group: 'Listing', title: 'Copy path', keys: ['y'], scope: 'listing', own: true, button: '.fe-act-cp', icon: 'copyPath' },
  { id: 'copy-name', group: 'Listing', title: 'Copy name', keys: ['⇧Y'], scope: 'listing', own: true, button: '.fe-act-nm', icon: 'copy' },
  { id: 'filter', group: 'Listing', title: 'Filter', keys: ['/', '⌘F'], own: true, button: '#fe-search', icon: 'pi:search' },
  { id: 'new-note', group: 'Listing', title: 'New note', keys: ['n'], own: true, icon: 'add', button: '#fe-nt-add', named: '[data-hp-act="note"]' },
  { id: 'new-note-path', group: 'Listing', title: 'New note and copy its path', keys: [], own: true, icon: 'add' },
  { id: 'new-note-clip', group: 'Listing', title: 'New note from the clipboard', keys: [], own: true, icon: 'add' },

  // View
  { id: 'view-details', group: 'View', title: 'Details', keys: ['v d'], own: true, button: '#fe-view-group [data-v="details"]', icon: 'table' },
  { id: 'view-list', group: 'View', title: 'List', keys: ['v l'], own: true, button: '#fe-view-group [data-v="list"]', icon: 'list' },
  { id: 'view-tree', group: 'View', title: 'Tree', keys: ['v t'], own: true, button: '#fe-view-group [data-v="tree"]', icon: 'contents' },
  { id: 'view-tiles', group: 'View', title: 'Tiles', keys: ['v i'], own: true, button: '#fe-view-group [data-v="tiles"]', icon: 'pi:apps' },
  { id: 'view-icons', group: 'View', title: 'Large icons', keys: ['v g'], own: true, button: '#fe-view-group [data-v="icons"]', icon: 'image' },
  { id: 'view-gallery', group: 'View', title: 'Gallery', keys: ['v s'], own: true, button: '#fe-view-group [data-v="gallery"]' },
  { id: 'sort-name', group: 'View', title: 'Sort by name', keys: ['s n'], own: true, icon: 'contents' },
  { id: 'sort-date', group: 'View', title: 'Sort by modified', keys: ['s m'], own: true, icon: 'clock' },
  { id: 'sort-size', group: 'View', title: 'Sort by size', keys: ['s z'], own: true, icon: 'data' },
  { id: 'sort-type', group: 'View', title: 'Sort by type', keys: ['s t'], own: true, icon: 'file' },
  { id: 'sort-rev', group: 'View', title: 'Reverse the order', keys: ['s r'], own: true, icon: 'rotate' },
  { id: 'group', group: 'View', title: 'Next grouping', keys: ['s g'], own: true, icon: 'stack' },
  { id: 'filter-panel', group: 'View', title: 'Filter panel', keys: ['f'], own: true, button: '#fe-filter-btn', icon: 'pi:search' },
  { id: 'deep', group: 'View', title: 'Include subfolders', keys: ['⇧D'], scope: 'listing', own: true, icon: 'stack' },
  { id: 'hidden', group: 'View', title: 'Hidden files', keys: ['.'], own: true, button: '#fe-hidden-btn', icon: 'eye', setting: '#fe-st-hidden' },
  { id: 'zoom-in', group: 'View', title: 'Less detail, bigger items', keys: ['='], own: true, icon: 'zoomIn', setting: '#fe-st-density', named: '#fe-density-wrap' },
  { id: 'zoom-out', group: 'View', title: 'More detail, smaller items', keys: ['-'], own: true, icon: 'zoomOut', setting: '#fe-st-density', named: '#fe-density-wrap' },
  { id: 'zoom-reset', group: 'View', title: 'Standard detail', keys: ['0'], own: true, icon: 'actualSize', setting: '#fe-st-density' },

  // Tabs
  { id: 'tab-keep', group: 'Tabs', title: 'Keep this place', keys: ['m'], own: true, icon: 'tab' },
  { id: 'tab-close', group: 'Tabs', title: 'Close', keys: ['w'], own: true, icon: 'close', named: '.fe-tab-x' },
  { id: 'tab-pin', group: 'Tabs', title: 'Pin', keys: ['p'], own: true, icon: 'pin' },
  { id: 'tab-step', group: 'Tabs', title: 'Previous or next', keys: ['[', ']'], own: true, over: true, slots: ['Previous', 'Next'], icon: 'next' },
  { id: 'tab-jump', group: 'Tabs', title: 'Jump to tab 1 to 9', keys: ['e 1…9'], own: true, over: true, slots: ['Tab number'] },
  { id: 'tab-reopen', group: 'Tabs', title: 'Reopen closed', keys: ['⇧T'], own: true, icon: 'reset' },
  { id: 'tab-left', group: 'Tabs', title: 'Move tab left', keys: ['⇧['], own: true, icon: 'prev' },
  { id: 'tab-right', group: 'Tabs', title: 'Move tab right', keys: ['⇧]'], own: true, icon: 'next' },
  { id: 'tab-list', group: 'Tabs', title: 'All tabs', keys: ['g a'], own: true, button: '#fe-tab-list', icon: 'list' },
  { id: 'tab-focus-move', group: 'Tabs', title: 'Move between tabs', keys: ['←', '→'], scope: 'tabs', fixed: true },
  { id: 'tab-focus-shift', group: 'Tabs', title: 'Drag the focused tab', keys: ['⇧←', '⇧→'], scope: 'tabs', own: true, slots: ['Left', 'Right'] },
  { id: 'tab-focus-close', group: 'Tabs', title: 'Close the focused tab', keys: ['⌫'], scope: 'tabs', own: true },
  { id: 'tab-focus-menu', group: 'Tabs', title: 'Menu of the focused tab', keys: ['⇧F10'], scope: 'tabs', own: true },

  // Sidebar
  { id: 'side-move', group: 'Sidebar', title: 'Move', keys: ['↑', '↓'], scope: 'sidebar', fixed: true },
  { id: 'side-lens', group: 'Sidebar', title: 'Switch lens (on the bar)', keys: ['←', '→'], scope: 'sidebar', fixed: true },
  { id: 'side-open', group: 'Sidebar', title: 'Open as a tab', keys: ['↩'], scope: 'sidebar', fixed: true },
  { id: 'side-bg', group: 'Sidebar', title: 'Background tab', keys: ['⌥↩'], scope: 'sidebar', own: true },
  { id: 'side-rename', group: 'Sidebar', title: 'Rename', keys: ['F2'], scope: 'sidebar', own: true, named: '.fe-nt-label' },
  { id: 'side-tags', group: 'Sidebar', title: 'Tags', keys: ['#'], scope: 'sidebar', fixed: true },
  { id: 'side-remove', group: 'Sidebar', title: 'Remove', keys: ['⌫'], scope: 'sidebar', own: true },
  { id: 'side-reorder', group: 'Sidebar', title: 'Move a Saved or Notes row', keys: ['⌥↑', '⌥↓'], scope: 'sidebar', own: true, slots: ['Up', 'Down'] },
  { id: 'side-rail', group: 'Sidebar', title: 'To the lens bar', keys: ['←'], scope: 'sidebar', own: true },
  { id: 'side-into', group: 'Sidebar', title: 'Into the open lens (on the bar)', keys: ['⌥↓'], scope: 'sidebar', fixed: true },
  { id: 'side-fold', group: 'Sidebar', title: 'Fold a group', keys: ['Space'], scope: 'sidebar', fixed: true },
  { id: 'lens-filter', group: 'Sidebar', title: 'Filter this list', keys: ['/'], scope: 'sidebar', own: true },
  { id: 'ask-quote', group: 'Sidebar', title: 'Quote the selection or the part of a chat under the pointer into a chat', keys: ['q'], own: true, named: '[data-act="quote"]' },
  { id: 'lens-tags', group: 'Sidebar', title: 'Tag chips', keys: ['g #'], own: true },
  { id: 'side-look', group: 'Sidebar', title: 'Preview a file', keys: ['Space'], scope: 'sidebar', own: true },
  { id: 'side-chrome', group: 'Sidebar', title: 'Open in a Chrome tab', keys: ['⌘↩'], scope: 'sidebar', own: true },
  { id: 'side-props', group: 'Sidebar', title: 'Note colour, pin and tags', keys: ['#'], scope: 'sidebar', own: true },

  // Preview
  { id: 'pv-close', group: 'Preview', title: 'Close', keys: ['Space', 'Esc'], scope: 'preview', own: true, button: '#fe-ql-close' },
  { id: 'pv-step', group: 'Preview', title: 'Previous or next file', keys: ['↑', '↓', '←', '→', 'k', 'j'], scope: 'preview', own: true, slots: ['Previous', 'Next', 'Previous', 'Next', 'Previous', 'Next'] },
  { id: 'pv-open', group: 'Preview', title: 'Open the page', keys: ['↩'], scope: 'preview', own: true, button: '#fe-ql-go', icon: 'external' },
  { id: 'pv-tab', group: 'Preview', title: 'Keep as a tab', keys: ['m'], scope: 'preview', own: true, button: '#fe-ql-tab', icon: 'tab' },
  { id: 'pv-list', group: 'Preview', title: 'Files in this folder', keys: ['l'], scope: 'preview', own: true, icon: 'list', button: '#fe-ql-list' },
  { id: 'pv-find', group: 'Preview', title: 'Find in the file list', keys: ['/'], scope: 'preview', own: true, named: '#fe-qf-q' },
  { id: 'pv-find-keys', group: 'Preview', title: 'In Find: move through the files, clear it', keys: ['↑', '↓', 'Esc'], scope: 'list-find', own: true, field: true, fixed: true },
  { id: 'pv-dock', group: 'Preview', title: 'Dock or float', keys: ['d'], scope: 'preview', own: true, button: '#fe-ql-dock', icon: 'preview' },
  { id: 'pv-copy', group: 'Preview', title: 'Copy contents', keys: ['c'], scope: 'preview', own: true, button: '#fe-ql-copy', icon: 'copy' },
  { id: 'pv-comments', group: 'Preview', title: 'Comments on a web page', keys: ['⇧C'], scope: 'preview', own: true, button: '#fe-ql-cm', icon: 'comment', named: '[data-cm-do="hide"]' },
  { id: 'pv-ask', group: 'Preview', title: 'Ask about it', keys: ['a'], scope: 'preview', own: true, icon: 'ai', button: '#fe-ql-ai-btn' },

  // File page
  { id: 'fp-raw', group: 'File page', title: 'Raw or rendered', keys: ['r'], scope: 'file', own: true, button: '#fe-fp-raw', icon: 'fmtCode' },
  { id: 'fp-line', group: 'File page', title: 'Scroll a little', keys: ['k', 'j'], scope: 'file', own: true, slots: ['Up', 'Down'] },
  { id: 'fp-ends', group: 'File page', title: 'Top or end of the file', keys: ['g g', '⇧G'], scope: 'file', own: true, slots: ['Top', 'End'] },
  { id: 'fp-edit', group: 'File page', title: 'Edit', keys: ['e e'], scope: 'file', own: true, button: '#fe-fp-edit', icon: 'edit' },
  { id: 'fp-find', group: 'File page', title: 'Find in file', keys: ['/'], scope: 'file', own: true, icon: 'pi:search', named: '#fe-ff, #fe-ff-q' },
  { id: 'fp-comment', group: 'File page', title: 'Comment on the selection or paragraph', keys: ['c'], scope: 'file', own: true, icon: 'comment', named: '#fe-cm-add:not([data-picking])' },
  { id: 'fp-cm-reply', group: 'File page', title: 'Reply to the comment', keys: ['⇧R'], scope: 'file', own: true, icon: 'comment' },
  { id: 'fp-toc', group: 'File page', title: 'Contents, or the symbols of a code file', keys: ['⇧O'], scope: 'file', own: true, button: '#fe-fp-toc', icon: 'contents' },
  { id: 'fp-width', group: 'File page', title: 'Reading width', keys: ['⇧W'], scope: 'file', own: true, button: '#fe-fp-column', icon: 'fit', setting: '#fe-st-rd-column' },
  { id: 'fp-comments', group: 'File page', title: 'Comments panel', keys: ['⇧C'], scope: 'file', own: true, button: '#fe-fp-cm', icon: 'comment' },
  { id: 'fp-icon', group: 'File page', title: 'Icon and colour', keys: ['i'], scope: 'file', own: true, button: '#fe-fp-icon' },
  { id: 'fp-wrap', group: 'File page', title: 'Wrap long lines', keys: ['z'], scope: 'file', own: true, button: '#fe-fp-wrap' },
  { id: 'fp-keep', group: 'File page', title: 'Keep this file', keys: ['⇧M'], scope: 'file', own: true, button: '#fe-fp-keep' },
  { id: 'fp-export', group: 'File page', title: 'Export', keys: ['⇧E'], scope: 'file', own: true, button: '#fe-fp-export' },
  { id: 'fp-heads', group: 'File page', title: 'Headings as tabs', keys: ['⇧H'], scope: 'file', own: true, button: '#fe-fp-tabs-level .fe-dd-btn' },
  { id: 'fp-copy', group: 'File page', title: 'Copy the file', keys: ['y'], scope: 'file', own: true, button: '#fe-fp-copy' },
  { id: 'fp-cm-link', group: 'File page', title: 'Copy a link to the comment', keys: ['⇧K'], scope: 'file', own: true, button: '#fe-cm [data-a="link"]' },
  { id: 'fp-cm-brief', group: 'File page', title: 'Copy the open comment, or else the comments shown, as a brief for an agent', keys: ['⇧B'], scope: 'file', own: true, button: '#fe-cm [data-a="brief-all"], #fe-cm [data-a="brief"]' },
  { id: 'fp-cm-send', group: 'File page', title: 'Send the comment to an agent', keys: ['⇧S'], scope: 'file', own: true, button: '#fe-cm [data-a="send-agent"]' },
  { id: 'fp-cm-due', group: 'File page', title: 'Set a due date on the comment', keys: ['⇧U'], scope: 'file', own: true, button: '#fe-cm [data-a="due"]' },
  { id: 'fp-cm-attach', group: 'File page', title: 'Change the words the comment sits on', keys: ['⇧A'], scope: 'file', own: true, button: '#fe-cm [data-a="attach"]' },
  { id: 'fp-tab', group: 'File page', title: 'Previous or next part of a file in tabs', keys: ['⌥←', '⌥→'], scope: 'file', own: true, slots: ['Previous', 'Next'], icon: 'contents' },
  { id: 'fp-cm-step', group: 'File page', title: 'Previous or next comment', keys: ['⌥↑', '⌥↓'], scope: 'file', own: true, slots: ['Previous', 'Next'], icon: 'comment' },
  { id: 'fp-cm-clear', group: 'File page', title: 'Let go of the comment being looked at or written, or close a floating Contents', keys: ['Esc'], scope: 'file', own: true, fixed: true },
  { id: 'fp-cm-post', group: 'File page', title: 'Post or reply; with ⇧, also mark the thread done or reopen it', keys: ['⌘↩', '⌘⇧↩'], scope: 'comment', slots: ['Post', 'Post and close'] },

  // Editor
  { id: 'ed-save', group: 'Editor', title: 'Save', keys: ['⌘S'], scope: 'editor' },
  { id: 'ed-done', group: 'Editor', title: 'Save and close', keys: ['⌘↩'], scope: 'editor' },
  { id: 'ed-bold', group: 'Editor', title: 'Bold, italic, code', keys: ['⌘B', '⌘I', '⌘E'], scope: 'editor', slots: ['Bold', 'Italic', 'Code'] },
  { id: 'ed-move', group: 'Editor', title: 'Move line', keys: ['⌥↑', '⌥↓'], scope: 'editor', slots: ['Up', 'Down'] },
  { id: 'ed-dup', group: 'Editor', title: 'Copy line', keys: ['⌥⇧↑', '⌥⇧↓'], scope: 'editor', slots: ['Up', 'Down'] },
  { id: 'ed-indent', group: 'Editor', title: 'Indent', keys: ['⇥', '⇧⇥'], scope: 'editor', fixed: true },
  { id: 'ed-undo', group: 'Editor', title: 'Undo, redo', keys: ['⌘Z', '⌘⇧Z'], scope: 'editor', fixed: true },
  { id: 'ed-link', group: 'Editor', title: 'Link', keys: ['⌘K'], scope: 'editor' },
  { id: 'ed-more', group: 'Editor', title: 'Strike, heading, quote, numbered list', keys: ['⌘⇧X', '⌘⇧H', '⌘⇧.', '⌘⇧7'], scope: 'editor', slots: ['Strike', 'Heading', 'Quote', 'Numbered list'] },
  { id: 'ed-mode', group: 'Editor', title: 'Raw, split or rich', keys: ['⌘⇧P'], scope: 'editor' },
  { id: 'note-rename', group: 'Editor', title: 'Rename this note', keys: ['F2'], scope: 'editor', own: true, field: true, icon: 'rename' },
  { id: 'note-delete', group: 'Editor', title: 'Move this note to Trash', keys: ['⌘⇧⌫'], scope: 'editor', own: true, field: true, icon: 'trash' },

  // Decision page: a folder an agent asked the owner to answer
  { id: 'dp-next', group: 'Decision page', title: 'Next card', keys: ['j', '↓'], scope: 'decision', own: true, button: '#fe-dp-next' },
  { id: 'dp-prev', group: 'Decision page', title: 'Previous card', keys: ['k', '↑'], scope: 'decision', own: true, button: '#fe-dp-prev' },
  { id: 'dp-one', group: 'Decision page', title: 'One card at a time, or all of them', keys: ['o'], scope: 'decision', own: true, icon: 'image', button: '#fe-dp-one' },
  { id: 'dp-shot', group: 'Decision page', title: 'Previous or next screen of this card', keys: ['←', '→'], scope: 'decision', own: true, slots: ['Previous', 'Next'], icon: 'next' },
  { id: 'dp-size', group: 'Decision page', title: 'Bigger or smaller pictures', keys: ['=', '-'], scope: 'decision', own: true, slots: ['Bigger', 'Smaller'], named: '#fe-dp-look' },
  { id: 'dp-first', group: 'Decision page', title: 'First card', keys: ['g', 'Home'], scope: 'decision', own: true },
  { id: 'dp-last', group: 'Decision page', title: 'Last card', keys: ['⇧G', 'End'], scope: 'decision', own: true },
  { id: 'dp-pick', group: 'Decision page', title: 'Pick an option of this decision', keys: ['1…9'], scope: 'decision', own: true, fixed: true },
  { id: 'dp-agree', group: 'Decision page', title: 'Agree or disagree with this item', keys: ['a'], scope: 'decision', own: true, named: '.fe-dp-agree-sw' },
  { id: 'dp-record', group: 'Decision page', title: 'Record in this box, or stop', keys: ['r'], scope: 'decision', own: true, named: '[data-cap="record"]' },
  { id: 'dp-speak', group: 'Decision page', title: 'Say your answers, and have them filled in', keys: ['v'], scope: 'decision', own: true, button: '#fe-dp-speak', icon: 'mic' },
  { id: 'dp-note', group: 'Decision page', title: 'Note on this card', keys: ['n'], scope: 'decision', own: true, named: '.fe-dp-addnote' },
  { id: 'dp-notes-all', group: 'Decision page', title: 'Note fields on every card', keys: ['m'], scope: 'decision', own: true, button: '#fe-dp-notes' },
  { id: 'dp-end-notes', group: 'Decision page', title: 'Notes for Claude at the end', keys: ['⇧N'], scope: 'decision', own: true },
  { id: 'dp-flagged', group: 'Decision page', title: 'Only the cards you changed', keys: ['f'], scope: 'decision', own: true, button: '#fe-dp-flagged' },
  { id: 'dp-theme', group: 'Decision page', title: 'Dark or light', keys: ['t'], scope: 'decision', own: true },
  { id: 'dp-panel', group: 'Decision page', title: 'Show the answer as it will be sent', keys: ['p'], scope: 'decision', own: true, button: '#fe-dp-panel' },
  { id: 'dp-copy', group: 'Decision page', title: 'Copy the answer', keys: ['c'], scope: 'decision', own: true, button: '#fe-dp-copy' },
  { id: 'dp-submit', group: 'Decision page', title: 'Send the answer, or replace the one sent', keys: ['s', '⌘↩'], scope: 'decision', own: true, button: '#fe-dp-submit' },
  { id: 'dp-esc', group: 'Decision page', title: 'Shrink grown pictures, or leave the note you are typing in', keys: ['Esc'], scope: 'decision', own: true, field: true, fixed: true },
  { id: 'dp-view-step', group: 'Decision page', title: 'Previous or next picture in the large view', keys: ['←', '→'], scope: 'dialog', own: true, slots: ['Previous', 'Next'] },

  // Menus and dialogs
  { id: 'menu-move', group: 'Menus and dialogs', title: 'Move in a menu', keys: ['↑', '↓'], scope: 'menu', own: true, fixed: true },
  { id: 'menu-pick', group: 'Menus and dialogs', title: 'Pick', keys: ['↩'], scope: 'menu', own: true, fixed: true },
  { id: 'dlg-tabs', group: 'Menus and dialogs', title: 'Dialog pages', keys: ['[', ']'], scope: 'dialog', own: true, slots: ['Previous', 'Next'] },
  { id: 'st-speak', group: 'Menus and dialogs', title: 'Say what to change in Settings', keys: ['v'], scope: 'dialog', own: true, button: '#fe-st-speak', icon: 'mic' },
  { id: 'dlg-fields', group: 'Menus and dialogs', title: 'Next control', keys: ['⇥'], scope: 'dialog', fixed: true },
  { id: 'dlg-choice', group: 'Menus and dialogs', title: 'Change a choice', keys: ['←', '→'], scope: 'dialog', fixed: true },

  // Last, so whatever else a page does with these keys comes first.
  { id: 'tab-back', group: 'Tabs', title: 'Back to the tab it was opened from', keys: ['Esc', '⌫'], scope: 'child', own: true },
];

/// The physical keys a written key presses, for lighting them on the map:
/// "⌘K" → ["meta", "k"], "?" → ["shift", "/"], "g h" → ["g", "h"].
const SHIFTED: Record<string, string> = { '?': '/', '{': '[', '}': ']', '#': '3', '~': '`', '_': '-', '+': '=', '<': ',', '>': '.', '"': "'", ':': ';', '|': '\\' };
const NAMED: Record<string, string> = {
  '⌘': 'meta', '⇧': 'shift', '⌥': 'alt', '⌃': 'ctrl', '↑': 'up', '↓': 'down', '←': 'left', '→': 'right',
  '↩': 'enter', '⌫': 'backspace', '⇥': 'tab', esc: 'esc', space: 'space', home: 'left', end: 'right', pgup: 'up', pgdn: 'down',
};
export function capsFor(key: string): string[] {
  if (key.endsWith('1…9')) return [...key.slice(0, -3).split(' ').filter(Boolean), '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const out = new Set<string>();
  for (const part of key.replace(/^hold /, '').split(' ')) {
    if (/^(home|end|pgup|pgdn)$/i.test(part)) { out.add('fn'); out.add(NAMED[part.toLowerCase()]); continue; }
    if (/^F\d+$/.test(part)) { out.add(part.toLowerCase()); continue; }
    if (/^(esc|space)$/i.test(part)) { out.add(part.toLowerCase()); continue; }
    let rest = part;
    while (rest && '⌘⇧⌥⌃'.includes(rest[0]) && rest.length > 1) { out.add(NAMED[rest[0]]); rest = rest.slice(1); }
    const m = /^⇧(F\d+)$/.exec(part);
    if (m) { out.add(m[1].toLowerCase()); continue; }
    if (/^F\d+$/.test(rest)) { out.add(rest.toLowerCase()); continue; }
    if (NAMED[rest]) { out.add(NAMED[rest]); continue; }
    if (SHIFTED[rest]) { out.add('shift'); out.add(SHIFTED[rest]); continue; }
    if (/^[A-Z]$/.test(rest) && !part.startsWith('⌘')) { out.add('shift'); out.add(rest.toLowerCase()); continue; }
    out.add(rest.toLowerCase());
  }
  return [...out];
}
