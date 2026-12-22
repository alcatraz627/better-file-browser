// Putting the notes in order by hand. Dragging a note places it in its group,
// and dropping it in the other group (or on the pin zone that shows while
// nothing is pinned) pins or unpins it. The list moves at once; the order keys
// reach the files after.
import { UI_ICON } from './control-icons';
import { els } from './el';
import { errorText } from './errors';
import { arrangeWrites, frontmatterDrift, notes, setPinned, setPos, sharedOrder } from './notes';
import type { NotesShared } from './note-rows';

export function noteDrag(o: NotesShared) {
  let ntDrag: string | null = null;
  // The folder the note was picked up from. Another tab may change the notes folder while it is in the air.
  let from = '';
  const clearDropMarks = () => els('.drop-before, .drop-after, .drop-in', o.list).forEach(x => x.classList.remove('drop-before', 'drop-after', 'drop-in'));
  function drop(root: string, rel: string, toPinned: boolean, beforeRel: string | null, after: boolean): void {
    const src = o.all().find(n => n.rel === rel);
    if (!src) return;
    const group = o.all().filter(n => !!n.pinned === toPinned && n.rel !== rel);
    const t = beforeRel ? group.findIndex(n => n.rel === beforeRel) : -1;
    const order = [...group];
    order.splice(t < 0 ? 0 : t + (after ? 1 : 0), 0, src);
    const writes = arrangeWrites(order, rel);
    const pinChange = !!src.pinned !== toPinned;
    if (!pinChange && order.every((n, i) => n === o.all().filter(m => !!m.pinned === toPinned)[i])) return;
    o.set(sharedOrder(o.all().map(n => {
      const pos = writes.get(n.rel);
      return pos || (n.rel === rel && pinChange) ? { ...n, ...(pos ? { pos } : {}), ...(n.rel === rel ? { pinned: toPinned } : {}) } : n;
    })));
    o.render(root);
    if (pinChange) o.toast(toPinned ? 'Pinned' : 'Unpinned');
    const rels = [...new Set([...writes.keys(), ...(pinChange ? [rel] : [])])];
    arranging++;
    // Moves write one after another, so a second quick move reads what the first wrote.
    arrangeChain = arrangeChain.then(async () => {
      for (const r of rels) {
        const cur = await notes.read(root, r);
        let next = cur.text;
        if (writes.has(r)) next = setPos(next, writes.get(r)!);
        if (r === rel && pinChange) next = setPinned(next, toPinned);
        if (frontmatterDrift(cur.text, next, ['pos', 'pinned']).length) throw new Error('that would change other properties');
        await notes.write(root, r, next, cur.mtime);
      }
    }).catch(err => { o.toast(errorText(err, 'Saving the new order')); })
      .finally(() => { if (--arranging === 0) o.refresh(); });
  }
  let arrangeChain: Promise<void> = Promise.resolve();
  // While a drop's files are being written, a listing would see half the new
  // order and jump a note back; refreshes wait until the last write lands.
  let arranging = 0;
  o.list.addEventListener('dragstart', e => {
    const item = (e.target as Element).closest<HTMLElement>('.fe-nt-item[draggable="true"]');
    if (!item) return;
    ntDrag = item.dataset.rel!; from = o.root();
    e.dataTransfer!.effectAllowed = 'move';
    e.dataTransfer!.setData('text/plain', ntDrag);
    setTimeout(() => item.classList.add('dragging'), 0);
    if (!o.list.querySelector('.fe-nt-grp[data-grp="pinned"]')) {
      o.list.insertAdjacentHTML('afterbegin', `<div class="fe-nt-pinzone"><span class="fe-nt-grp-pin">${UI_ICON.pin}</span><span>Drop here to pin</span></div>`);
    }
  });
  o.list.addEventListener('dragend', () => {
    ntDrag = null;
    clearDropMarks();
    els('.dragging', o.list).forEach(x => x.classList.remove('dragging'));
    o.list.querySelector('.fe-nt-pinzone')?.remove();
  });
  // Where a drop would land: the upper half of a row puts the note above it, the
  // lower half below it; a group header or the pin zone puts it at the top.
  const dropAt = (e: DragEvent) => {
    const t = e.target as Element;
    const row = t.closest<HTMLElement>('.fe-nt-item');
    if (row) { const r = row.getBoundingClientRect(); return { el: row, rel: row.dataset.rel!, pinned: row.classList.contains('pinned'), after: e.clientY > r.top + r.height / 2 }; }
    const head = t.closest<HTMLElement>('.fe-nt-grp, .fe-nt-pinzone');
    if (head) return { el: head, rel: null, pinned: head.classList.contains('fe-nt-pinzone') || head.dataset.grp === 'pinned', after: false };
    return null;
  };
  o.list.addEventListener('dragover', e => {
    if (!ntDrag) return;
    const at = dropAt(e);
    clearDropMarks();
    if (!at || at.rel === ntDrag) return;
    e.preventDefault();
    e.dataTransfer!.dropEffect = 'move';
    at.el.classList.add(at.rel ? (at.after ? 'drop-after' : 'drop-before') : 'drop-in');
  });
  o.list.addEventListener('drop', e => {
    if (!ntDrag) return;
    e.preventDefault();
    const at = dropAt(e), rel = ntDrag;
    ntDrag = null;
    clearDropMarks();
    o.list.querySelector('.fe-nt-pinzone')?.remove();
    if (at && at.rel !== rel && o.root() === from) drop(o.root(), rel, at.pinned, at.rel, at.after);
  });
  return {
    /** Move a note to stand before or after another, or to the top of a group. */
    drop,
    /** A note is in the air, so the list must not be redrawn under it. */
    dragging: () => !!ntDrag,
    /** A new order is still being written, so a listing would see half of it. */
    writing: () => arranging > 0,
  };
}
