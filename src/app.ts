import type { Entry } from './types';
// What every module of the page shares: the page's identity, the live
// settings, and the hooks modules hand each other once they are mounted.
// main.ts creates it; the hooks start as no-ops and are replaced by the
// module that owns them.
import type { Settings, IconRule } from './types';
import type { Toast } from './toast';
import type { AskBeside } from './preview-ask';
import type { Strip } from './strip';
import type { CommentAction } from './comments-ui';

/** The file on a file page, as the rest of the page works it. */
export interface FileContent {
  toggleRaw(): void; setText(text: string): void; edit(): void;
  /** A comments action by name; false when the page has no comments or nothing to act on. */
  comment(a: CommentAction): boolean;
  /** Whether comments can be made here now (Markdown, or a file shown line by line, and not editing). */
  commentable(): boolean;
  /** Whether a comment is being looked at or written, which Esc lets go of. */
  commentHeld(): boolean;
  /** True while the side rail floats over a narrow page, opened on request. */
  peeking(): boolean; closePeek(): void;
  /** Whether the file is open in the editor. */
  editing(): boolean;
  /** Whether the editor holds changes not saved yet. */
  unsaved(): boolean;
}

export interface App {
  fileMode: boolean;
  rawPath: string;      // this page's decoded path; a folder's ends with /
  folderPath: string;   // the folder this page belongs to, the path itself for a listing
  fileName: string;
  fe: HTMLElement;
  settings: Settings;   // one live object, mutated in place and saved
  iconRules: IconRule[];
  entryNames: string[];   // names in this folder's listing, for rule match counts
  toast: Toast;
  strip: Strip;
  filePage: FileContent | null;
  refreshSaved(): void;
  refreshNotes(): void;
  newNote(): void;
  newNoteFromClipboard(): void;
  newNoteCopyPath(): void;
  paintSync(): void;
  pickNotesFolder(): void;
  openInTerminal(path: string): void;
  openHelp(tab?: string): void;
  openSettings(tab?: string): void;
  // Switch the sidebar to a lens (null keeps the current one); hideHistory
  // removes or restores the History lens's rail button.
  showLens?(lens: string | null, hideHistory?: boolean): void;
  /** Open Search as a large window, with these words when given. */
  openSearch?(words?: string): void;
  arrangeLenses?(s: Settings): void;
  /** Open the sidebar's Ask on a file from this folder, without leaving the page. */
  askAbout?(e: Entry): void;
  /** Put the keyboard in the chat if it is docked at the right; false when it is not, and the sidebar has it. */
  toDockedChat?(): boolean;
  /** Move the chat into `host`, about this file; `left` runs when the chat goes back to the sidebar by itself. */
  askBeside?(e: Entry, host: HTMLElement, left: () => void): AskBeside;
  /** Open a note's colour, pin and tags menu beside `anchor`; `rel` is its path inside the notes folder. */
  editNoteProps?(rel: string, anchor: HTMLElement): void;
  /** Whether a Saved or Notes row can be moved one place with the keyboard (not while a filter hides part of its list). */
  canMoveRow?(row: HTMLElement): boolean;
  /** Move a Saved or Notes row one place up (-1) or down (1) and keep the keyboard on it. */
  moveRow?(row: HTMLElement, dir: 1 | -1): void;
  /** Close the sidebar shown over the page in a narrow window; true when it was open. */
  closeSideOverlay?(): boolean;
  goUp(): void;
}
