// The names Saved is stored under in this browser, and what each one is. Storage, the sync with the notes folder,
// the export and the phone's first copy all read this list, so a new key is sorted once. Nothing is imported here.

/** The saves and the colours of their tags, as the person left them here. */
export const SAVED_KEY = 'bfb-saved-v1', TAGS_KEY = 'bfb-tags-v1', TAG_COLOURS_KEY = 'bfb-tag-colours-v1';
/** Set while a change here has not reached the notes folder, and the tags whose colour went back to the default. */
export const SAVED_DIRTY_KEY = 'bfb-saved-dirty-v1', TAG_FORGOT_KEY = 'bfb-tag-forgotten-v1';
/** The notes folder Saved was moved into, and the files and colours last seen there. */
export const SAVED_MOVED_KEY = 'bfb-saved-moved-v1', SAVED_KNOWN_KEY = 'bfb-saved-known-v1', SAVED_COLOURS_KEY = 'bfb-saved-colours-v1';
/** The move itself: the files it made, its Undo, and the rows from before it. */
export const SAVED_CREATED_KEY = 'bfb-saved-created-v1', SAVED_OFF_KEY = 'bfb-saved-folder-off-v1',
  SAVED_BACKUP_KEY = 'bfb-saved-premigration-v1', TAGS_BACKUP_KEY = 'bfb-tags-premigration-v1';

// Never taken from another browser: they say what happened in this one.
const OWN = new Set([SAVED_DIRTY_KEY, TAG_FORGOT_KEY, SAVED_CREATED_KEY, SAVED_OFF_KEY, SAVED_BACKUP_KEY, TAGS_BACKUP_KEY]);
// One unsent change is all of these together. What was last seen in the folder goes with the list: a newer record
// from the Mac would make the next push remove saves the phone never knew about.
const UNSENT = new Set([SAVED_KEY, TAGS_KEY, TAG_COLOURS_KEY, SAVED_MOVED_KEY, SAVED_KNOWN_KEY, SAVED_COLOURS_KEY]);

/** Whether the phone keeps its own value for a key when the Mac's copy arrives; `unsent` is whether it has changes to Saved still to send. */
export const seedKeepsOwn = (key: string, unsent: boolean): boolean => OWN.has(key) || (unsent && UNSENT.has(key));
