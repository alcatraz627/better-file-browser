// Choosing the words a comment goes on: what is selected on the page as a span
// of the file, the Comment button over a selection, and the strip that asks for
// new words when a comment is moved.
import { rawSpan, sourceSpan, wordsOf, type SourceSpan } from './comment-anchor';
import { UI_ICON } from './control-icons';
import { riseIn } from './motion';

export interface WordsParts {
  page: HTMLElement; text(): string; signal?: AbortSignal;
  /** The rendered side of the editor, when it can take a comment too. */
  view?(): HTMLElement | null;
  raw?(): boolean;
  /** Whether a comment is waiting for new words. */
  picking(): boolean;
  /** The button over the selection was pressed, or Enter while picking. */
  use(): void;
  /** Picking was called off. */
  cancel(): void;
}

export function selectionTools(p: WordsParts) {
  const selected = (): { span: SourceSpan; range: Range } | null => {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || sel.isCollapsed) return null;
    const picked = sel.getRangeAt(0);
    const view = p.view?.();
    // Where it starts decides: a triple click on the last block ends outside the page.
    const root = view?.contains(picked.startContainer) ? view : p.page;
    if (root === p.page && (p.page.style.display === 'none' || !p.page.contains(picked.startContainer))) return null;
    if (root === p.page && p.raw?.()) { const span = rawSpan(p.page, p.text(), picked); return span ? { span, range: picked } : null; }
    const range = wordsOf(root, picked) ?? picked;
    const span = sourceSpan(root, p.text(), range);
    return span ? { span, range } : null;
  };
  const pickBar = document.createElement('div');
  pickBar.className = 'fe-cm-pick';
  pickBar.setAttribute('role', 'status');
  pickBar.hidden = true;
  pickBar.innerHTML = `${UI_ICON.pickText}<span>Select the new words</span><button type="button" class="btn" data-size="sm" title="Leave it where it is (Esc)">${UI_ICON.close}Cancel</button>`;
  (document.getElementById('fe') ?? document.body).appendChild(pickBar);
  pickBar.querySelector('button')!.addEventListener('click', () => p.cancel());

  // The floating Comment button sits just above the end of a selection. On a phone the browser's own Copy bar is there,
  // so it goes below, clear of the handles; and further down where the Copy bar has no room above and drops too.
  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.id = 'fe-cm-add';
  addBtn.className = 'btn';
  addBtn.hidden = true;
  function drawAdd(): void {
    addBtn.toggleAttribute('data-picking', p.picking()); addBtn.title = p.picking() ? 'Put the comment here (↵)' : 'Comment on the selection';
    addBtn.innerHTML = p.picking() ? `${UI_ICON.check}Use these words` : `${UI_ICON.comment}Comment`;
  }
  drawAdd();
  (document.getElementById('fe') ?? document.body).appendChild(addBtn);
  addBtn.addEventListener('pointerdown', e => e.preventDefault());   // keep the selection
  addBtn.addEventListener('click', () => p.use());
  document.addEventListener('keydown', e => {
    if (!p.picking() || e.key !== 'Enter' || e.isComposing || (e.target as Element).closest?.('textarea, input, button') || !selected()) return;
    e.preventDefault(); e.stopPropagation();
    p.use();
  }, { capture: true, signal: p.signal });
  let selTimer = 0;
  const placeAdd = () => {
    clearTimeout(selTimer);
    selTimer = window.setTimeout(() => {
      const s = selected();
      if (!s) { addBtn.hidden = true; return; }
      const rects = s.range.getClientRects();
      const r = rects[rects.length - 1] ?? s.range.getBoundingClientRect();
      const pane = (p.page.contains(s.range.startContainer) ? p.page : p.view!()!).getBoundingClientRect();
      if (r.bottom < pane.top || r.top > pane.bottom) { addBtn.hidden = true; return; }   // scrolled out of sight
      addBtn.hidden = false;
      const first = rects[0]?.top ?? r.top, touch = matchMedia('(pointer:coarse)').matches;
      addBtn.style.top = `${touch ? r.bottom + (first < 72 ? 88 : 30) : Math.max(8, r.top - addBtn.offsetHeight - 6)}px`;
      addBtn.style.left = `${Math.min(innerWidth - addBtn.offsetWidth - 8, Math.max(8, r.right - addBtn.offsetWidth / 2))}px`;
    }, 120);
  };
  document.addEventListener('selectionchange', placeAdd, { signal: p.signal });
  // Out of the way while the page moves, then back over the words.
  p.page.addEventListener('scroll', () => { addBtn.hidden = true; placeAdd(); }, { passive: true, signal: p.signal });

  return {
    selected,
    hide() { addBtn.hidden = true; },
    /** Ask for the new words: a strip over the page, and the button says it takes them. */
    ask() {
      p.page.classList.add('fe-cm-picking');
      pickBar.hidden = false;
      const pg = p.page.getBoundingClientRect();
      pickBar.style.left = `${pg.left + (pg.width - pickBar.offsetWidth) / 2}px`;
      pickBar.style.top = `${pg.top + 12}px`;
      riseIn(pickBar);
      drawAdd();
    },
    stop() {
      pickBar.hidden = true;
      p.page.classList.remove('fe-cm-picking');
      addBtn.hidden = true; drawAdd();
    },
    remove() { pickBar.remove(); addBtn.remove(); },
  };
}
