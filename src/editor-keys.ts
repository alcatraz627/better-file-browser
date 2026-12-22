// What the keys do in the text: format keys, moving and duplicating lines,
// indenting, and lists that go on by themselves. A Markdown file's lists behave
// as in Notes: Enter continues one, an empty item ends it, and a marker typed
// over the one Enter put there is folded in.
import { absorbTypedMarker, autoMarkerAfter, continueList, duplicateLines, indentLines, moveLines, type AutoMarker, type Buffer, type TextEdit } from './editor';
import type { Source } from './editor-source';
import type { FileEditorHost } from './file-editor';
import { formatEdit, formatKey } from './note-tools';

export interface KeysHost {
  host: FileEditorHost; big: boolean; isMd: boolean; buf: Buffer; sheet: Source; view: HTMLElement | null;
  /** The text changed: paint it, save it later, look for problems. */
  touched(): void;
  save(): void; close(): void; rename(): void; del(): void;
}

export function editorKeys(ta: HTMLTextAreaElement, o: KeysHost): { applyEdit(r: TextEdit): void } {
  const { host, big, isMd, buf, view } = o;
  const listy = /^(md|markdown|mdx)$/i.test(host.ext);
  let autoMarker: AutoMarker | null = null;
  const applyEdit = (r: TextEdit) => {
    buf.snap();
    ta.value = r.text; ta.setSelectionRange(r.start, r.end);
    o.touched();
  };
  if (listy) ta.addEventListener('input', () => {
    if (!autoMarker) return;
    const fix = absorbTypedMarker(ta.value, { start: ta.selectionStart, end: ta.selectionEnd }, autoMarker);
    if (fix) { autoMarker = null; applyEdit(fix); return; }
    const typed = ta.value.slice(autoMarker.lineStart + autoMarker.prefix.length, ta.selectionStart);
    if (!ta.value.startsWith(autoMarker.prefix, autoMarker.lineStart) || ta.selectionStart < autoMarker.lineStart + autoMarker.prefix.length || !/^[-*+\d.)[\] xX]*$/.test(typed)) autoMarker = null;
  });
  ta.addEventListener('keydown', e => {
    if (e.isComposing) { e.stopPropagation(); return; }   // these keys belong to the input method
    const mod = e.metaKey || e.ctrlKey;
    const k = e.key.toLowerCase();
    if (mod && e.shiftKey && k === 'p') return;   // the box cycles the view
    if (mod && !e.shiftKey && k === 'k') return;   // the palette, here as everywhere
    // Words selected on the rendered side leave focus here, so c means comment on them, not a letter in the text.
    if (k === 'c' && !mod && !e.altKey && !e.shiftKey && view?.contains(getSelection()?.anchorNode ?? null) && !getSelection()?.isCollapsed && host.comments?.fromSelection()) { e.preventDefault(); e.stopPropagation(); return; }
    const fmtName = isMd ? formatKey(e) : null;
    if (fmtName) {
      e.preventDefault();
      applyEdit(formatEdit(fmtName, ta.value, { start: ta.selectionStart, end: ta.selectionEnd })!);
    }
    else if (e.key === 'F2' && host.rename) { e.preventDefault(); o.rename(); }
    else if (mod && e.shiftKey && e.key === 'Backspace' && host.del) { e.preventDefault(); o.del(); }
    else if (e.altKey && !mod && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      const s = { start: ta.selectionStart, end: ta.selectionEnd };
      applyEdit(e.shiftKey ? duplicateLines(ta.value, s) : moveLines(ta.value, s, e.key === 'ArrowDown' ? 1 : -1));
    }
    else if (!big && !mod && !e.altKey && (e.key === 'PageDown' || e.key === 'PageUp')) {
      e.preventDefault();
      o.sheet.page(e.key === 'PageDown' ? 1 : -1, e.shiftKey);
    }
    else if (mod && k === 's') { e.preventDefault(); o.save(); }
    else if (mod && !e.shiftKey && e.key === 'Enter') { e.preventDefault(); o.close(); }
    // The undo buffer's own listener takes the step; this only keeps the
    // browser's undo, which knows nothing of the buffer, from running too.
    else if (mod && e.key.toLowerCase() === 'z') e.preventDefault();
    else if (e.key === 'Escape') { e.preventDefault(); o.close(); }
    else if (e.key === 'Tab') {
      e.preventDefault();
      buf.snap();
      const r = indentLines(ta.value, { start: ta.selectionStart, end: ta.selectionEnd }, e.shiftKey);
      ta.value = r.text; ta.setSelectionRange(r.start, r.end);
      o.touched();
    }
    else if (listy && e.key === 'Enter' && !mod && !e.shiftKey && !e.altKey) {
      const r = continueList(ta.value, { start: ta.selectionStart, end: ta.selectionEnd });
      if (r) { e.preventDefault(); applyEdit(r); autoMarker = autoMarkerAfter(r); }
    }
    e.stopPropagation();   // page keys (r, t, w, [ ]) must not fire while typing
  });
  return { applyEdit };
}
