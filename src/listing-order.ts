// The order the listing is in: what the panel's controls, the Sort button and
// the header arrows show, and what pressing them asks for.
import type { ValuedEl } from './controls';
import { el, els } from './el';
import type { ListingState } from './listing';
import { dirsFirstPref } from './storage';
import type { GroupMode, SortConfig } from './types';

export function orderControls(ls: ListingState, setOrder: (sort: SortConfig, group: GroupMode) => void, applyAll: () => void) {
  const sortCols = el<ValuedEl>('fe-sort-cols'), sortDir = el<ValuedEl>('fe-sort-dir'), groupSeg = el<ValuedEl>('fe-group-btns');
  const SORT_NAMES: Record<string, string> = { name: 'Name', size: 'Size', date: 'Modified', type: 'Type', ext: 'Extension' };
  function showOrder(): void {
    const { col, dir } = ls.sort;
    sortCols.value = col ?? '';
    sortDir.value = dir;
    el('fe-sg-cur').textContent = col ? `${SORT_NAMES[col]} ${dir === 'asc' ? '↑' : '↓'}` : 'Sort';
    els('th[data-sort]').forEach(h => {
      const on = h.dataset.sort === col;
      h.classList.toggle('sorted', on);
      h.querySelector('.si')!.textContent = on ? (dir === 'asc' ? '↑' : '↓') : '↕';
    });
    groupSeg.value = ls.group;
  }
  const sortBy = (col: SortConfig['col']) => setOrder({ col, dir: ls.sort.col === col && ls.sort.dir === 'asc' ? 'desc' : 'asc' }, ls.group);
  els('th[data-sort]').forEach(th => th.addEventListener('click', () => sortBy(th.dataset.sort as SortConfig['col'])));

  sortCols.addEventListener('change', () => setOrder({ ...ls.sort, col: (sortCols.value || null) as SortConfig['col'] }, ls.group));
  // A direction implies a column.
  sortDir.addEventListener('change', () => setOrder({ col: ls.sort.col ?? 'name', dir: sortDir.value as SortConfig['dir'] }, ls.group));
  const dirsFirstBox = el<HTMLInputElement>('fe-sort-dirs');
  dirsFirstBox.checked = dirsFirstPref.get();
  const setDirsFirst = (on: boolean) => { dirsFirstBox.checked = on; dirsFirstPref.set(on); applyAll(); };
  dirsFirstBox.addEventListener('change', () => setDirsFirst(dirsFirstBox.checked));
  groupSeg.addEventListener('change', () => setOrder(ls.sort, groupSeg.value as GroupMode));
  showOrder();
  return { show: showOrder, sortBy, setDirsFirst };
}
