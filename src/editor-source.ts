// The text being edited: a textarea over a coloured, numbered copy of itself,
// one row a line, so a wrapped line keeps one number and the caret sits over its
// own text. The gutter of the copy marks problems and comments.
//
// A large file edits in large mode: lines do not wrap, so every row has one
// height and only the rows near the viewport are painted, coloured a block of
// lines at a time. Otherwise every line is a painted row, which costs about
// 12 µs a line on each key (24 ms at 2,000 lines).
import { carrier } from './comment-anchor';
import type { Diagnostic } from './formats';
import { highlightCode, splitHighlighted } from './renderers';
import { lineStart, type TextWindow } from './text-window';

const BLOCK = 200;          // lines coloured together in large mode
const WIN_PAD = 60;         // rows painted beyond each edge of the viewport

export interface SourceHost {
  ext: string; signal: AbortSignal;
  mode(): string;
  problems(): Diagnostic[];
  /** The text as last saved, which comment offsets are in. */
  saved(): string;
  marks(): { id: string; offset: number }[];
  openComment(id: string): void;
}

export type Source = ReturnType<typeof sourceSheet>;

export function sourceSheet(box: HTMLElement, ta: HTMLTextAreaElement, tw: TextWindow, big: boolean, o: SourceHost) {
  const part = (id: string) => box.querySelector<HTMLElement>(id)!;
  const paintEl = part('#fe-fe-paint'), src = part('#fe-fe-src'), scroller = part('#fe-fe-scroll'), diagBtn = part('#fe-fe-diag');
  const view = box.querySelector<HTMLElement>('#fe-fe-view');
  const lhPx = parseFloat(ta.style.lineHeight);
  let curRow = -1;
  const markLine = () => {
    // Read the value once: each read of ta.value copies all of it.
    const v = ta.value, end = ta.selectionStart;
    let i = tw.first();
    for (let p = v.indexOf('\n'); p !== -1 && p < end; p = v.indexOf('\n', p + 1)) i++;
    if (i === curRow) return;
    rowEl(curRow)?.classList.remove('cur');
    rowEl(i)?.classList.add('cur');
    curRow = i;
  };
  // A keystroke usually changes one row, so only the rows between the first
  // and last difference are rebuilt; a large file would otherwise rebuild and
  // lay out every row per key. The textarea is absolutely placed, so its
  // height follows the painted copy without being reset first.
  let painted: string[] = [];
  const rowHtml = (r: string, i: number) => `<div class="fe-fe-row"><span class="fe-fe-ln">${i + 1}</span><span class="fe-fe-code">${r || ' '}</span></div>`;
  // Large mode: the painted copy is a window of rows inside a box as tall as
  // the whole text. Colours come a block of lines at a time, cached by the
  // block's text, so a key re-colours only the block it touched. A comment or
  // string that spans a block edge may be coloured as plain text there.
  const win = box.querySelector<HTMLElement>('#fe-fe-win');
  let lines: string[] = [];
  let lh = 0, winFirst = 0, winLast = -1;
  const blockCache = new Map<string, string[]>();
  const blockRows = (b: number) => {
    const text = lines.slice(b * BLOCK, (b + 1) * BLOCK).join('\n');
    let rows = blockCache.get(text);
    if (!rows) {
      rows = splitHighlighted(highlightCode(text, o.ext));
      if (blockCache.size > 64) blockCache.delete(blockCache.keys().next().value!);
      blockCache.set(text, rows);
    }
    return rows;
  };
  const rowEl = (i: number): HTMLElement | undefined =>
    (big ? (i >= winFirst && i <= winLast ? win!.children[i - winFirst] : undefined) : paintEl.children[i]) as HTMLElement | undefined;
  const lineAtY = (clientY: number) => Math.floor((clientY - paintEl.getBoundingClientRect().top) / lh);
  // In Split the text side scrolls on its own; otherwise the whole column does.
  const viewport = () => o.mode() === 'split' ? src : scroller;
  const paintWindow = (force = false) => {
    const vp = viewport();
    const top = vp.getBoundingClientRect().top - paintEl.getBoundingClientRect().top;
    const first = Math.max(0, Math.floor(top / lh) - WIN_PAD);
    const last = Math.min(lines.length - 1, Math.ceil((top + vp.clientHeight) / lh) + WIN_PAD);
    // Scrolling within the padding keeps the painted rows.
    if (!force && first >= winFirst && last <= winLast && (winFirst === 0 || first - winFirst < WIN_PAD) && (winLast === lines.length - 1 || winLast - last < WIN_PAD)) return;
    let html = '';
    for (let b = Math.floor(first / BLOCK); b <= Math.floor(last / BLOCK); b++) {
      const rows = blockRows(b);
      const from = Math.max(first, b * BLOCK), to = Math.min(last, b * BLOCK + rows.length - 1);
      for (let i = from; i <= to; i++) html += rowHtml(rows[i - b * BLOCK], i);
    }
    win!.style.transform = `translateY(${first * lh}px)`;
    win!.innerHTML = html;
    winFirst = first; winLast = last;
    rowEl(curRow)?.classList.add('cur');
    markProblems();
    markComments();
  };
  let widest = 0, charW = 0;
  // The textarea sits over the lines it holds.
  const placeTa = () => { ta.style.top = tw.first() * lh + 'px'; ta.style.height = tw.size() * lh + 'px'; };
  // Keep the view where it is while the window moves under it.
  const moveWindow = (line: number) => {
    const vp = viewport(), top = vp.scrollTop, from = tw.first();
    tw.center(line);
    if (tw.first() !== from) { placeTa(); vp.scrollTop = top; curRow = -1; markLine(); }
  };
  const paintBig = () => {
    lines = tw.text().split('\n');
    lh = parseFloat(getComputedStyle(ta).lineHeight);
    if (!charW) {
      const probe = win!.appendChild(document.createElement('span'));
      probe.textContent = '0'.repeat(100);
      charW = probe.getBoundingClientRect().width / 100;
      probe.remove();
    }
    // Without wrapping the text is as wide as its longest line.
    let w = 0;
    for (const l of lines) if (l.length > w) w = l.length;
    if (w > widest || w < widest - 40) { widest = w; const px = 52 + (w + 4) * charW; src.style.minWidth = `${px}px`; paintEl.style.width = `max(100%, ${px}px)`; }
    paintEl.style.height = lines.length * lh + 'px';
    placeTa();
    paintWindow(true);
  };
  if (big) for (const el of [scroller, src]) el.addEventListener('scroll', () => {
    paintWindow();
    const vp = viewport();
    moveWindow(Math.floor((vp.getBoundingClientRect().top - paintEl.getBoundingClientRect().top + vp.clientHeight / 2) / lh));
  }, { passive: true });

  // The painted copy re-wraps on its own when the column changes width (window
  // resize, sidebar, Split, a font arriving late); the textarea must follow, or
  // it ends up shorter than its text, scrolls inside itself, and the caret
  // drifts off the words. It never scrolls itself: the page scrolls instead.
  // Without wrapping it is as wide as the longest line, past the edge of its pane.
  const fitTa = () => { if (!big) ta.style.height = paintEl.offsetHeight + 'px'; ta.style.width = paintEl.offsetWidth + 'px'; };
  const sizeTa = new ResizeObserver(fitTa);
  sizeTa.observe(paintEl);
  ta.addEventListener('scroll', () => { if (big) return; if (ta.scrollTop) ta.scrollTop = 0; if (ta.scrollLeft) ta.scrollLeft = 0; });

  const paintSource = () => {
    if (big) { paintBig(); curRow = -1; markLine(); return; }
    const rows = splitHighlighted(highlightCode(tw.text(), o.ext));
    let a = 0;
    while (a < rows.length && a < painted.length && rows[a] === painted[a]) a++;
    let b = painted.length, c = rows.length;
    while (b > a && c > a && rows[c - 1] === painted[b - 1]) { b--; c--; }
    for (let i = b - 1; i >= a; i--) paintEl.children[i].remove();
    const html = rows.slice(a, c).map((r, k) => rowHtml(r, a + k)).join('');
    const next = paintEl.children[a];
    if (next) next.insertAdjacentHTML('beforebegin', html); else paintEl.insertAdjacentHTML('beforeend', html);
    if (rows.length !== painted.length) for (let i = c; i < rows.length; i++) paintEl.children[i].firstChild!.textContent = String(i + 1);
    painted = rows;
    ta.style.height = paintEl.offsetHeight + 'px';
    paintEl.querySelector('.cur')?.classList.remove('cur');   // kept rows keep their old mark
    curRow = -1; markLine();
    markProblems();
    markComments();
  };
  // Problem rows: the gutter number turns red or amber and the message shows
  // on hover; the bar counts them and a click goes to the first.
  const markProblems = () => {
    const diags = o.problems();
    for (const r of paintEl.querySelectorAll('.fe-fe-row.err, .fe-fe-row.warn')) { r.classList.remove('err', 'warn'); r.removeAttribute('title'); delete (r as HTMLElement).dataset.tip; }
    for (const d of diags) {
      const row = rowEl(d.line - 1);
      if (!row) continue;
      row.classList.add(d.severity === 'error' || row.classList.contains('err') ? 'err' : 'warn');
      if (row.classList.contains('err')) row.classList.remove('warn');
      row.title = row.title ? `${row.title}\n${d.message}` : `Line ${d.line}: ${d.message}`;
      row.dataset.tip = 'problem';
      row.dataset.line = String(d.line);
    }
    const errors = diags.filter(d => d.severity === 'error').length;
    diagBtn.hidden = !diags.length;
    diagBtn.className = `btn fe-fe-diag ${errors ? 'error' : 'warn'}`;
    const warns = diags.length - errors;
    diagBtn.textContent = [errors && `${errors} error${errors > 1 ? 's' : ''}`, warns && `${warns} warning${warns > 1 ? 's' : ''}`].filter(Boolean).join(', ');
    diagBtn.title = diags.slice(0, 12).map(d => `Line ${d.line}: ${d.message}`).join('\n') + (diags.length > 12 ? `\nand ${diags.length - 12} more` : '');
  };
  // Rows holding the start of an open comment get a marker in the gutter;
  // while typing they follow the edit without anything being saved.
  let cmRows = new Map<number, string>();
  const markComments = () => {
    for (const r of paintEl.querySelectorAll('.fe-fe-row.cm')) { r.classList.remove('cm'); r.removeAttribute('data-cm'); }
    cmRows = new Map();
    const ms = o.marks();
    if (!ms.length) return;
    const t = tw.text();
    const at = carrier(o.saved(), t);
    let line = 0, p = -1;
    for (const m of ms.map(m => ({ id: m.id, o: at(m.offset) })).sort((a, b) => a.o - b.o)) {
      for (let nl = t.indexOf('\n', p + 1); nl !== -1 && nl < m.o; nl = t.indexOf('\n', p + 1)) { p = nl; line++; }
      cmRows.set(line, cmRows.has(line) ? cmRows.get(line)! : m.id);
    }
    for (const l of cmRows.keys()) rowEl(l)?.classList.add('cm');
  };
  const select = (pos: number, end: number) => {
    const t = tw.text();
    let line = 0;
    for (let p = t.indexOf('\n'); p !== -1 && p < pos; p = t.indexOf('\n', p + 1)) line++;
    ta.focus({ preventScroll: true });
    tw.select(pos, end);
    if (big) { placeTa(); const vp = viewport(); vp.scrollTop += line * lh - (vp.getBoundingClientRect().top - paintEl.getBoundingClientRect().top) - vp.clientHeight / 2; paintWindow(true); }
    else rowEl(line)?.scrollIntoView({ block: 'center' });
    markLine();
  };
  // The textarea covers the gutter too, so a click on a comment marker lands on it.
  ta.addEventListener('mousedown', e => {
    if (!cmRows.size || e.button !== 0 || e.offsetX > parseFloat(getComputedStyle(ta).paddingLeft)) return;
    const line = big ? lineAtY(e.clientY) : [...paintEl.children].findIndex(r => r.getBoundingClientRect().bottom > e.clientY);
    const id = cmRows.get(line);
    if (!id) return;
    e.preventDefault();
    o.openComment(id);
  });
  // Typing at the very bottom keeps a little room under the caret's line.
  const keepCaretClear = () => {
    const row = rowEl(curRow), vp = viewport();
    if (!row) return;
    const gap = vp.getBoundingClientRect().bottom - row.getBoundingClientRect().bottom;
    if (gap < lhPx) vp.scrollTop += lhPx - gap;
  };
  const onSelection = () => { if (document.activeElement === ta) markLine(); };
  document.addEventListener('selectionchange', onSelection, { signal: o.signal });
  for (const ev of ['selectionchange', 'mouseup', 'keyup', 'focus']) ta.addEventListener(ev, markLine);
  // The textarea only covers the text itself, so a click on the blank space
  // below a short file or beside the column would otherwise do nothing. Put
  // the caret at the end of the line level with the click, or at the end.
  scroller.addEventListener('mousedown', e => {
    const me = e as MouseEvent;
    if (me.button !== 0 || o.mode() === 'rich' || me.target === ta || view?.contains(me.target as Node)) return;
    me.preventDefault();
    const t = tw.text();
    const line = big ? lineAtY(me.clientY) : [...paintEl.children].findIndex(r => r.getBoundingClientRect().bottom > me.clientY);
    let pos = t.length;
    if (line >= 0) { const nl = t.indexOf('\n', lineStart(t, line)); if (nl !== -1) pos = nl; }
    ta.focus({ preventScroll: true });
    const top = viewport().scrollTop;
    tw.select(pos, pos);
    if (big) { placeTa(); viewport().scrollTop = top; }
    markLine();
  });
  // Large mode: keys that move the caret far bring the window along first.
  if (big) ta.addEventListener('keydown', e => {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'Home' || e.key === 'End')) {
      e.preventDefault();
      const toEnd = e.key === 'ArrowDown' || e.key === 'End';
      const at = toEnd ? tw.text().length : 0;
      const keep = e.shiftKey ? tw.selection() : null;
      tw.select(keep ? (toEnd ? keep.start : at) : at, keep ? (toEnd ? at : keep.end) : at);
      placeTa();
      const vp = viewport(); vp.scrollTop = toEnd ? vp.scrollHeight : 0;
      paintWindow(true); curRow = -1; markLine();
    } else if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown'].includes(e.key)) {
      markLine();
      moveWindow(curRow);
    }
  });
  return {
    /** Paint the text again, after any change to it. */
    paint: paintSource, markLine, markProblems, markComments, keepCaretClear, viewport,
    /** Size the textarea to its copy; hidden, it measured nothing. */
    shown(): void { fitTa(); if (big) paintWindow(true); },
    /** Select a span and bring its line to the middle, with the focus. */
    select,
    /** Bring the caret's line into view. */
    reveal(block: ScrollLogicalPosition): void { markLine(); rowEl(curRow)?.scrollIntoView({ block }); },
    /** A page up or down. The column scrolls, not the textarea, so the caret has to be brought along. */
    page(dir: 1 | -1, keepStart: boolean): void {
      const vp = viewport();
      const y = rowEl(curRow)?.getBoundingClientRect().top ?? vp.getBoundingClientRect().top;
      vp.scrollTop += dir * vp.clientHeight * 0.9;
      const rows = [...paintEl.children];
      let line = rows.findIndex(r => r.getBoundingClientRect().bottom > y);
      if (line < 0) line = rows.length - 1;
      const at = lineStart(ta.value, line);
      ta.setSelectionRange(keepStart ? ta.selectionStart : at, at);
      markLine();
    },
    stop: () => sizeTa.disconnect(),
  };
}
