// What a click does in a table of data, the same in the preview, on a file's
// own page and in a workbook: a header sorts by its column, and a cell cut
// short shows all it holds until it is clicked again.
import { renderDSVTable, sortDSVRows, type DSVTable } from './renderers';

type Sort = { col: number; dir: 'asc' | 'desc' };

/** Mark a cell a click would open, or fold again, as the pointer comes to it. */
function cue(td: HTMLElement): void {
  const whole = td.hasAttribute('data-whole'), on = whole || isCut(td);
  td.toggleAttribute('data-cut', on);
  if (on) td.title = whole ? 'Click to fold' : 'Click to see all of it'; else td.removeAttribute('title');
}

/** Make the table drawn in `host` answer clicks. `data` is what it was drawn from, or null while `host` shows something else. */
export function wireTable(host: HTMLElement, data: () => DSVTable | null): void {
  const sorts = new WeakMap<DSVTable, Sort>();
  host.addEventListener('pointerover', e => {
    const td = (e.target as Element).closest<HTMLElement>('.fe-ql-table td');
    if (td && data()) cue(td);
  });
  host.addEventListener('click', e => {
    const cell = (e.target as Element).closest<HTMLElement>('.fe-ql-table :is(th, td)'), table = cell && data();
    if (!cell || !table) return;
    if (cell.matches('td')) { unfold(cell); return; }
    const col = Number(cell.dataset.col), was = sorts.get(table);
    const sort: Sort = { col, dir: was?.col === col && was.dir === 'asc' ? 'desc' : 'asc' };
    sorts.set(table, sort);
    const old = cell.closest('table')!, note = old.previousElementSibling;
    if (note?.matches('.fe-ql-note')) note.remove();
    old.outerHTML = renderDSVTable(table.head, sortDSVRows(table.rows, col, sort.dir, table.num.has(col)), table.num, sort);
  });
}

const isCut = (td: HTMLElement) => td.hasAttribute('data-lines') || td.scrollWidth > td.clientWidth + 1;

// A click that ends a text selection is not one on the cell.
function unfold(td: HTMLElement): void {
  if (getSelection()?.toString()) return;
  if (td.hasAttribute('data-whole')) td.removeAttribute('data-whole');
  else if (isCut(td)) td.setAttribute('data-whole', '');
  cue(td);
}
