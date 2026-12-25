// Keeping the file and the text in step: saving shortly after typing stops,
// trying again after a failure, and never writing over a copy on disk that this
// text was not based on. When the two part ways a banner offers the ways out.
import { UI_ICON } from './control-icons';
import type { Buffer } from './editor';
import { errorText } from './errors';
import type { FileEditorHost } from './file-editor';
import { lineDiffHtml } from './line-diff';
import { notes, stampIfKept, type NotesError } from './notes';
import { getSettings } from './storage';
import type { TextWindow } from './text-window';
import { copyToClipboard } from './utils';

const AUTOSAVE_MS = 800;
const RETRY_MS = 4000;      // a failed save tries again this often while the text differs
const NOT_ALLOWED = 'Not saved: editing here was turned off. Press ⌘S to allow it again.';

export interface SavingHost {
  tw: TextWindow; buf: Buffer; signal: AbortSignal;
  banner: HTMLElement; diffBox: HTMLElement;
  /** Show where saving stands. */
  paint(): void;
  /** Put this text from disk in the editor; the caret keeps its words. */
  take(text: string): void;
  /** Look for problems in the text again. */
  check(): void;
}

export function fileSaving(host: FileEditorHost, doc: { text: string; mtime: number }, o: SavingHost) {
  const { tw, signal, banner, diffBox, paint } = o;
  let base = doc.text;   // the text as last saved
  let saving = false;
  let failed = '';       // why the last save failed, until one succeeds
  let timer = 0;
  const isDirty = () => tw.text() !== base;
  const take = (text: string) => { base = text; o.take(text); };
  let inflight: Promise<void> | null = null;
  let saveAgain = false;   // ⌘S pressed during a save
  let retryTimer = 0;
  let gone = false;        // the file was moved or deleted while open
  const write = (expect: number): Promise<void> => { const p = writeNow(expect); inflight = p; return p; };
  const writeNow = async (expect: number): Promise<void> => {
    if (signal.aborted) return;
    clearTimeout(retryTimer);
    if (host.allowed?.() === false) { failed = NOT_ALLOWED; host.status(failed); paint(); return; }
    saving = true; paint();
    let retryAt = 0;
    try {
      const text = tw.text();
      // The file's `updated` time moves with every save; the text being typed in is left alone.
      const out = stampIfKept(text);
      const r = await notes.fileWrite(host.root, host.rel, out, expect);
      doc = { text: out, mtime: r.mtime }; base = text; failed = '';
      banner.hidden = true; diffBox.hidden = true;
      host.saved(out);
    } catch (err) {
      const e = err as NotesError;
      if (e.code === 'notes_conflict') {
        // Only the time moved (touched, same bytes): save over it once.
        const now = await notes.fileRead(host.root, host.rel).catch(() => null);
        if (now && now.text === doc.text && expect !== now.mtime) { doc = now; retryAt = now.mtime; }
        else showConflict();
      }
      else if (e.code === 'notes_missing') { failed = 'The file is no longer there.'; showGone(); }
      else {
        failed = errorText(e, 'Saving');
        host.status(failed);
        retryTimer = window.setTimeout(() => { if (isDirty()) save(false); }, RETRY_MS);
      }
    } finally { saving = false; paint(); }
    if (retryAt) return write(retryAt);
    // Words typed while that save ran are still waiting for one of their own.
    if (saveAgain) { saveAgain = false; save(); }
    else if (isDirty() && !failed && banner.hidden) later();
  };
  // While the banner is up the file on disk is newer than the text this save
  // was based on, so a save would only be refused again. Say what to do instead.
  const save = (asked = true) => {
    clearTimeout(timer);
    if (saving) { if (asked) saveAgain = true; return; }
    if (!isDirty()) return;
    if (gone) { if (asked) askToChoose(); return; }
    if (!banner.hidden) { if (asked) askToChoose(); return; }
    // Taken off the allowed list since: the words stay here, unsaved, and ⌘S asks for the folder again.
    if (host.allowed?.() === false) {
      failed = NOT_ALLOWED; host.status(failed); paint();
      if (asked) void host.allow?.().then(ok => { if (ok) save(); });
      return;
    }
    void write(doc.mtime);
  };
  const askToChoose = () => {
    const msg = 'Not saved: choose Reload, Compare or Keep mine.';
    (host.notify ?? host.status)(msg);
    banner.classList.add('flash');
    setTimeout(() => banner.classList.remove('flash'), 700);
  };
  const later = () => { clearTimeout(timer); timer = window.setTimeout(() => save(false), AUTOSAVE_MS); };

  // Moved or deleted under the editor: nothing can be saved to it, so offer the text itself.
  function showGone(): void {
    gone = true;
    banner.hidden = false;
    banner.innerHTML = `<span>File moved or deleted. Your text is only here.</span>
      <button class="btn" data-size="sm" data-variant="outline" data-act="copy-all" title="Copy all the text">${UI_ICON.copyImage}<span>Copy</span></button>
      <button class="btn" data-size="sm" data-variant="outline" data-act="recheck" title="Look for the file again">${UI_ICON.rotate}<span>Try again</span></button>`;
  }
  // The file stands there again, whoever put it back.
  function back(): boolean {
    if (!gone) return false;
    gone = false; failed = ''; banner.hidden = true;
    return true;
  }
  function showConflict(): void {
    // Every look at the disk lands here while the two differ; redrawing would take the buttons from under a click.
    if (!banner.hidden && banner.querySelector('[data-act="overwrite"]')) return;
    banner.hidden = false;
    banner.innerHTML = `<span>Changed on disk.</span>
      <button class="btn" data-size="sm" data-variant="outline" data-act="reload" title="Drop your changes, load the file">${UI_ICON.rotate}<span>Reload</span></button>
      <button class="btn" data-size="sm" data-variant="outline" data-act="compare" title="Show what differs from your text">${UI_ICON.versions}<span>Compare</span></button>
      <button class="btn" data-size="sm" data-variant="outline" data-act="overwrite" title="Save yours; the newer file is backed up">${UI_ICON.check}<span>Keep mine</span></button>`;
  }
  // The lines that differ, the copy on disk against this one, under the banner.
  const showDiff = async () => {
    if (!diffBox.hidden) { diffBox.hidden = true; return; }
    let disk: string;
    try { disk = (await notes.fileRead(host.root, host.rel)).text; }
    catch (err) { host.status(errorText(err, 'Reading the file on disk')); return; }
    diffBox.innerHTML = lineDiffHtml(disk, tw.text());
    diffBox.hidden = false;
  };
  // Called by the page's autoreload when the file changed underneath us.
  const external = async (live: () => boolean) => {
    try {
      // A stat first, so an unchanged large file is not read again every poll.
      const same = (await notes.fileStat(host.root, host.rel)).mtime === doc.mtime;
      if (!live() || (same && !gone)) return;
      const now = await notes.fileRead(host.root, host.rel);
      if (!live()) return;
      const returned = back();
      // Touched but unchanged (a sync tool, a formatter that wrote the same
      // bytes): take the new time quietly, there is nothing to choose between.
      if (now.text === doc.text) { doc = now; if (returned) { paint(); save(false); } return; }
      // Follow changes on disk off: the banner offers Reload rather than swapping the text.
      if (!isDirty() && getSettings().followDisk !== false) { doc = now; take(now.text); o.buf.snap(); o.check(); paint(); }
      else showConflict();
    } catch (err) {
      if (live() && (err as NotesError).code === 'notes_missing') { if (!gone) showGone(); }
      /* otherwise the host is gone; the next save reports it */
    }
  };
  // Done saves what is pending first; only a failed or conflicting save asks.
  const settle = async () => {
    clearTimeout(timer);
    clearTimeout(retryTimer);
    if (saving && inflight) await inflight;
    if (isDirty() && banner.hidden) await write(doc.mtime);
    return !isDirty();
  };
  // Try again after the file went: put it back as it is here, or, when a file stands there again, see whose words it holds.
  const lookAgain = async () => {
    if (saving) return;
    if (host.allowed?.() === false && !(await host.allow?.())) return;
    const text = tw.text();
    saving = true; paint();
    try {
      const r = await notes.fileCreate(host.root, host.rel, text);
      doc = { text, mtime: r.mtime }; base = text; host.saved(text);
    } catch (err) {
      const e = err as NotesError;
      const now = e.code === 'notes_exists' ? await notes.fileRead(host.root, host.rel).catch(() => null) : null;
      if (signal.aborted) return;
      if (!now) { host.status(errorText(e, 'Putting the file back')); return; }
      gone = false; failed = '';
      if (now.text !== doc.text) { showConflict(); return; }
      doc = now;
    } finally { saving = false; paint(); }
    gone = false; failed = ''; banner.hidden = true;
    paint();
    save(false);
  };
  // The banner's buttons.
  const act = async (name: string) => {
    if (name === 'compare') void showDiff();
    else if (name === 'reload') {
      let now: { text: string; mtime: number };
      try { now = await notes.fileRead(host.root, host.rel); } catch (err) { host.status(errorText(err, 'Reading the file on disk')); return; }
      if (signal.aborted) return;
      back(); doc = now; take(now.text); banner.hidden = true; diffBox.hidden = true; paint(); host.typed?.(now.text);
    }
    else if (name === 'copy-all') { host.status(await copyToClipboard(tw.text()) ? 'Copied all of the text' : 'Copy failed'); }
    else if (name === 'recheck') void lookAgain();
    else if (name === 'overwrite') {
      try { const now = await notes.fileRead(host.root, host.rel); void write(now.mtime); }
      catch (err) { if ((err as NotesError).code === 'notes_missing') showGone(); else host.status(errorText(err, 'Reading the file on disk')); }
    }
  };
  return {
    isDirty, base: () => base, busy: () => saving, why: () => failed,
    /** Save now. `asked` is false for the timer, which stays quiet when it cannot. */
    save, later,
    /** Save what is pending. False when it could not be. */
    settle,
    /** The file may have changed on disk. */
    external, act,
    stop(): void { clearTimeout(timer); clearTimeout(retryTimer); },
  };
}
