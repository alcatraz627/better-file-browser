// What a click does in a table of data, the same in the preview, on a file's
// own page and in a workbook: a header sorts by its column, and a cell cut
// short shows all it holds until it is clicked again.
import { renderDSVTable, sortDSVRows, type DSVTable } from './renderers';

type Sort = { col: number; dir: 'asc' | 'desc' };

/** Make the table drawn in `host` answer clicks. `data` is what it was drawn from, or null while `host` shows something else. */
export function wireTable(host: HTMLElement, data: () => DSVTable | null): void {
  const sorts = new WeakMap<DSVTable, Sort>();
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

// A click that ends a text selection is not one on the cell.
function unfold(td: HTMLElement): void {
  if (getSelection()?.toString()) return;
  if (td.hasAttribute('data-whole')) td.removeAttribute('data-whole');
  else if (td.hasAttribute('data-lines') || td.scrollWidth > td.clientWidth + 1) td.setAttribute('data-whole', '');
}
