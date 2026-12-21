export interface Entry {
  name:     string;
  href:     string;
  isDir:    boolean;
  isParent: boolean;
  isHidden: boolean;
  rawBytes: number;
  dateMs:   number;   // epoch ms from the listing's data-value; NaN if unknown
  dateStr:  string;   // raw listing text, display fallback only
}

export interface Bookmark {
  path:  string;
  label: string;
}

export interface RecentDir {
  path: string;
  ts:   number;
}

// One saved folder in the sidebar. Bookmarks and My Places both became this.
export interface Place {
  path:  string;
  label: string;
  tags?: string[];
  /** Place in the shared order, and when it was saved: both come from the save's file in the notes folder. */
  pos?: string;
  created?: string;
  /** The name of the save's file in .saved/ (without .md). */
  key?: string;
  /** Set while the save's file holds two versions of itself (a merge clash): the row stays, marked, until it is settled. */
  clash?: string;
}

export interface Tag {
  name:  string;
  color: string;
}

export interface Settings {
  compactMode?: boolean;       // older Row spacing; a Compact choice is read once into the Detail scale and dropped
  showSidebar:  boolean;
  openWithCmds?: string;        // the older form of the commands, one per line as `Name: command` (& = background); read until openWith is saved
  openWith?: { name: string; cmd: string; terminal: boolean; filesOnly?: boolean; color?: string }[];   // the person's own "Open with" commands, as Settings rows
  fileMenu?: { sections: string[][]; hidden: string[] };   // the right-click menu's rows, section by section, and the ones switched off (file-menu.ts)
  panKey?: 'Shift' | 'Alt' | 'Meta' | 'off';   // held over a reading surface, a drag scrolls it (default Shift)
  peekCloseMs?: number;         // a peeked sidebar closes this long after the pointer leaves; 0 waits for Esc or a click away (default 1, at once)
  peekOpenMs?: number;          // how long the pointer rests on the left edge before the hidden sidebar opens (default 0)
  peekNearPx?: number;          // how near the left edge the pointer comes before the edge glows; 0 never (default 48)
  peekEdge?: 'thin' | 'normal' | 'wide';  // how wide the edge that opens it is (default normal)
  dockFoldsSidebar?: boolean;   // a docked preview folds the sidebar away while it is open (default on)
  newTabHome?: boolean;         // a new Chrome tab opens Home instead of Chrome's own page (default off; background.js reads it)
  dateFormat:   'short' | 'full';
  terminalApp:  string;
  terminalCmd:  string;
  aiModel?:     string;   // overrides the lm default model for AI queries (-m)
  feedbackFile?: string;   // the note the bug button files into, inside the notes folder; feedback.md when absent
  notesRoot?:   string;   // absolute folder the Notes section reads and writes
  editableFolders?: string[];   // folders whose text files can be edited in place
  renderFilePages?: 'all' | 'not-md' | 'off';   // take over file:// text pages
  excludedFileExtensions?: string[];
  hideRecent?: boolean;              // the History lens off
  lensOrder?: string[];              // the sidebar's lenses in the person's order (lens-list.ts)
  lensOff?: string[];                // lenses switched off, other than History
  hideFavorites?: boolean; hideSystem?: boolean;   // no longer read: Places replaced both sections
  sidebarRail?: boolean;             // sidebarWidth already includes the lens rail
  wrapLines?: boolean;               // fold long lines in raw, code and previews (default on)
  clickOpens?: 'look' | 'go';        // a plain click on a file: the panel, or its page
  readerColumn?: boolean | 'unset' | 'xl' | 'lg' | 'md';
  readerSize?: number;               // file page body size in px
  readerLineHeight?: number;
  readerCodeSize?: number;
  pageComments?: boolean;            // the comment button on web pages opened from disk (default on)
  tooltips?: boolean;                // native title tooltips (default on)
  uiScale?: number;                  // whole-interface zoom in percent (default 100)
  sidebarWidth?: number;             // sidebar width in px (default 220), set by dragging its edge
  followDisk?: boolean;              // pages and the editor take changes made on disk at once (default on); off offers a Reload
  localOnly?: boolean;               // Ask never sends text to an online model (default off)
  askEdits?: 'off';                  // the chat offers no changes to files (default: it offers, and each one asks)
  exportParts?: Record<string, boolean>;   // what Export puts in, by part; a part not listed is in, except Ask chats
}

// Where the Quick Look preview lives and how big the owner dragged it.
export interface PreviewLayout {
  mode:    'modal' | 'side';
  modalW?: number;
  modalH?: number;
  sideW?:  number;
}

export interface IconRule {
  id:      string;
  name?:   string;   // what the owner calls the rule, shown in Settings
  pattern: string;
  label:   string;
  color:   string;
  enabled: boolean;
  glyph?:  string;   // a picture from RULE_GLYPHS instead of the label text
}

export interface SortConfig {
  col: 'name' | 'size' | 'date' | 'type' | 'ext' | null;
  dir: 'asc' | 'desc';
}

export type GroupMode = 'none' | 'folders-first' | 'files-first' | 'ext' | 'type';

export interface FilterConfig {
  q:     string;
  regex: boolean;
  type:  string;
}

export interface Group {
  label: string;
  items: Entry[];
}

export interface TipData {
  icon:  string;
  name:  string;
  lines: string[];
  warn?: string;
}
