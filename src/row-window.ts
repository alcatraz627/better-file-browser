// The rows of a big folder's table. Only the ones near the view are in the page;
// a spacer row above and one below stand in for the rest, so the scrollbar keeps
// its full length. A row is made into HTML only when it is about to be drawn.

/** One line of the table. `idx` is its place among the visible entries, or -1 for a group heading. */
export interface TableRow { idx: number; hidden: boolean; draw(): string }

export const WINDOW_MIN = 300;
const OVERSCAN = 40;
const spacer = (h: number) => h > 0 ? `<tr class="fe-spacer" aria-hidden="true"><td colspan="6" style="--h:${h}px"></td></tr>` : '';

/** `drawn` runs after new rows are put in the page, to paint the selection on them. */
export function rowWindow(scroller: HTMLElement, tbody: HTMLElement, drawn: () => void) {
  let rows: TableRow[] | null = null, tops: number[] = [], total = 0, from = 0, to = 0, frame = 0;
  // Heights as last seen on real rows. Compact mode and zoom change them, so each draw checks.
  let rowH = 36, headH = 36;

  const firstAtOrAfter = (y: number) => {
    let lo = 0, hi = tops.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (tops[mid] < y) lo = mid + 1; else hi = mid; }
    return lo;
  };
  const offset = () => tbody.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
  const layOut = () => {
    total = 0;
    tops = rows!.map(r => { const at = total; total += r.idx < 0 ? headH : rowH; return at; });
  };
  function paint(force = false): void {
    if (!rows) return;
    const top = scroller.scrollTop - offset(), n = rows.length;
    const a = Math.max(0, firstAtOrAfter(top) - OVERSCAN);
    const b = Math.min(n, firstAtOrAfter(top + scroller.clientHeight) + OVERSCAN);
    if (!force && a >= from && b <= to) return;
    from = Math.max(0, a - OVERSCAN); to = Math.min(n, b + OVERSCAN);
    tbody.innerHTML = spacer(tops[from] ?? 0) + rows.slice(from, to).map(r => r.draw()).join('') + spacer(total - (to < n ? tops[to] : total));
    drawn();
  }
  scroller.addEventListener('scroll', () => {
    if (!rows || frame) return;
    frame = requestAnimationFrame(() => { frame = 0; paint(); });
  }, { passive: true });

  return {
    on: () => !!rows,
    off(): void { rows = null; },
    show(next: TableRow[]): void {
      rows = next;
      layOut();
      paint(true);
      const row = tbody.querySelector<HTMLElement>('tr[data-idx]')?.offsetHeight || rowH;
      const head = tbody.querySelector<HTMLElement>('.fe-group-hdr')?.offsetHeight || headH;
      if (row === rowH && head === headH) return;
      rowH = row; headH = head;
      layOut();
      paint(true);
    },
    /** Scroll to a row that is outside the drawn part, and draw it. */
    reach(idx: number): void {
      if (!rows || tbody.querySelector(`[data-idx="${idx}"]`)) return;
      const at = rows.findIndex(r => r.idx === idx);
      if (at < 0) return;
      scroller.scrollTop = Math.max(0, offset() + tops[at] - scroller.clientHeight / 2);
      paint(true);
    },
  };
}
