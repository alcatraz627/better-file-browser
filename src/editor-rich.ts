// Rich editing: a click on a rendered block shows that block's Markdown in
// place. Only its own lines change as you type, so a save can never touch any
// other line of the file, and every other block stays rendered.
import { visibleMap } from './comment-anchor';
import { continueList, type Buffer, type TextEdit } from './editor';
import { formatEdit, formatKey } from './note-tools';
import { lineStart, type TextWindow } from './text-window';

export interface RichHost {
  view: HTMLElement; ta: HTMLTextAreaElement; tw: TextWindow; buf: Buffer;
  /** Whether a click on a block edits it now. */
  on(): boolean;
  /** Render the whole view again. */
  redraw(): void;
  save(): void; close(): void;
}

export function richBlocks(o: RichHost) {
  const { view, ta, tw, buf } = o;
  /** The block being edited, and where its lines sit in the text. */
  let block: { el: HTMLElement; ed: HTMLTextAreaElement; start: number; end: number } | null = null;
  const blockAt = (line: number, dir: 1 | -1): HTMLElement | null => {
    const all = [...view.querySelectorAll<HTMLElement>('[data-sl]')];
    const span = (el: HTMLElement) => el.dataset.sl!.split('-').map(Number);
    return dir > 0 ? all.find(el => span(el)[1] >= line) ?? null : [...all].reverse().find(el => span(el)[0] <= line) ?? null;
  };
  /** The source offset of a click inside a rendered block, matched by the words a reader sees. */
  const sourceOffset = (el: HTMLElement, srcText: string, x: number, y: number): number => {
    const pos = document.caretPositionFromPoint?.(x, y);
    if (!pos || !el.contains(pos.offsetNode)) return srcText.length;
    const r = document.createRange();
    r.setStart(el, 0);
    r.setEnd(pos.offsetNode, pos.offset);
    const k = r.toString().replace(/\s+/g, ' ').trimStart().length;
    const map = visibleMap(srcText);
    return k >= map.o.length ? srcText.length : map.o[k];
  };
  function openBlock(el: HTMLElement, caret: number | 'start' | 'end'): void {
    const [a, b] = el.dataset.sl!.split('-').map(Number);
    const t = tw.text();
    const start = lineStart(t, a - 1);
    const lastNl = t.indexOf('\n', lineStart(t, b - 1));
    const end = lastNl === -1 ? t.length : lastNl;
    buf.snap();
    const ed = document.createElement('textarea');
    ed.className = 'fe-fe-block';
    ed.spellcheck = false;
    ed.rows = 1;   // the default two rows would leave a blank line under a one-line block
    ed.setAttribute('aria-label', 'Markdown for this block');
    ed.value = t.slice(start, end);
    el.hidden = true;
    el.after(ed);
    block = { el, ed, start, end };
    const fit = () => { ed.style.height = 'auto'; ed.style.height = ed.scrollHeight + 'px'; };
    fit();
    ed.focus({ preventScroll: true });
    const at = caret === 'start' ? 0 : caret === 'end' ? ed.value.length : Math.min(caret, ed.value.length);
    ed.setSelectionRange(at, at);
    // Typing changes these lines of the whole text, and nothing else.
    const sync = () => {
      if (!block) return;
      const whole = tw.text();
      tw.set(whole.slice(0, block.start) + ed.value + whole.slice(block.end));
      block.end = block.start + ed.value.length;
      fit();
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const put = (r: TextEdit) => { ed.value = r.text; ed.setSelectionRange(r.start, r.end); sync(); };
    ed.addEventListener('input', sync);
    ed.addEventListener('blur', () => { if (block?.ed === ed) closeBlock(); });
    ed.addEventListener('keydown', e => {
      if (e.isComposing) { e.stopPropagation(); return; }
      const mod = e.metaKey || e.ctrlKey;
      const k = e.key.toLowerCase();
      const flat = ed.selectionStart === ed.selectionEnd;
      if (mod && e.shiftKey && k === 'p') return;   // the box cycles the view
      if (mod && !e.shiftKey && k === 'k') return;   // the palette, here as everywhere
      const fmtName = formatKey(e);
      if (fmtName) { e.preventDefault(); const r = formatEdit(fmtName, ed.value, { start: ed.selectionStart, end: ed.selectionEnd }); if (r) put(r); }
      else if (mod && k === 's') { e.preventDefault(); o.save(); }
      else if (mod && !e.shiftKey && e.key === 'Enter') { e.preventDefault(); closeBlock(); o.close(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeBlock(); }
      else if (e.key === 'Enter' && !mod && !e.shiftKey && !e.altKey) {
        const r = continueList(ed.value, { start: ed.selectionStart, end: ed.selectionEnd });
        if (r) { e.preventDefault(); put(r); }
      }
      // At a block's edge the arrows carry on into the block above or below.
      else if (e.key === 'ArrowUp' && flat && !e.shiftKey && !ed.value.slice(0, ed.selectionStart).includes('\n')) {
        const above = a - 1;
        if (above >= 1) { e.preventDefault(); closeBlock(); const prev = blockAt(above, -1); if (prev && prev.dataset.sl !== `${a}-${b}`) openBlock(prev, 'end'); }
      }
      else if (e.key === 'ArrowDown' && flat && !e.shiftKey && !ed.value.slice(ed.selectionEnd).includes('\n')) {
        const below = lineOf(tw.text(), block!.end) + 2;
        e.preventDefault();
        closeBlock();
        const next = blockAt(below, 1);
        if (next) openBlock(next, 'start');
      }
      e.stopPropagation();   // page keys must not fire while typing
    });
  }
  /** Ends block editing: the block renders again with what was typed. */
  function closeBlock(): void {
    if (!block) return;
    const { el, ed } = block;
    block = null;
    ed.remove();
    el.hidden = false;
    o.redraw();
  }
  const lineOf = (t: string, pos: number) => { let n = 0; for (let p = t.indexOf('\n'); p !== -1 && p < pos; p = t.indexOf('\n', p + 1)) n++; return n; };
  view.addEventListener('click', e => {
    if (!o.on() || block?.ed === e.target) return;
    const me = e as MouseEvent;
    const target = me.target as HTMLElement;
    // A link still opens with ⌘ or Ctrl held, and words being selected are left selected.
    if ((me.metaKey || me.ctrlKey) && target.closest('a')) return;
    if (getSelection()?.isCollapsed === false) return;
    const el = target.closest<HTMLElement>('[data-sl]');
    if (!el || !view.contains(el)) return;
    me.preventDefault();
    const [a, b] = el.dataset.sl!.split('-').map(Number);
    const t = tw.text();
    const start = lineStart(t, a - 1);
    const nl = t.indexOf('\n', lineStart(t, b - 1));
    openBlock(el, sourceOffset(el, t.slice(start, nl === -1 ? t.length : nl), me.clientX, me.clientY));
  });
  return {
    open: () => !!block, close: closeBlock,
    /** Use a format button on the open block. False when it is not one for a block, which then closes. */
    format(name: string): boolean {
      if (!block) return false;
      const ed = block.ed, r = formatEdit(name, ed.value, { start: ed.selectionStart, end: ed.selectionEnd });
      if (!r) { closeBlock(); return false; }
      ed.value = r.text; ed.setSelectionRange(r.start, r.end); ed.dispatchEvent(new Event('input')); ed.focus();
      return true;
    },
  };
}
