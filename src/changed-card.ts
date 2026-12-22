// What just changed, as one card: how many, each thing with what it was and
// what it is now, and an Undo that leaves alone whatever was edited since.
// Speak, a renamed tag and the files a chat answer saved all show it.
import { errorText } from './errors';
import { copySaid, saidHead, saidList, saidWords, type SaidAct, type SaidRow } from './said-card';

export interface Changed {
  words: string;
  rows: SaidRow[];
  /** Put it back. Answers with the rows left as they are, because they were edited since. */
  undo?(): Promise<SaidRow[]>;
  /** Go to the thing a row names. */
  go?(id: string): void;
  /** More buttons beside Undo, and what they do. */
  acts?: SaidAct[];
  act?(a: SaidAct): void;
  /** Words that were said and changed nothing. */
  spare?: string;
  /** What was heard, when all of it was used: it shows under the list, so a part that was missed is seen. */
  heard?: string;
  closed?(): void;
}

const NO_FIELD = '<p class="fe-said-spare">Not used</p>';

export function hideChanged(card: HTMLElement): void { card.hidden = true; card.innerHTML = ''; card.onclick = null; }

export function showChanged(card: HTMLElement, c: Changed): void {
  const more = c.acts ?? [], spare = c.spare ?? '';
  const draw = (words: string, acts: SaidAct[], rows: SaidRow[], quote = '') => {
    card.innerHTML = saidHead(words, acts) + saidList(rows) + (rows.length && quote && quote === spare ? NO_FIELD : '') + saidWords(quote);
  };
  let busy = false;
  const undo = async () => {
    if (busy) return;
    busy = true;
    try {
      const kept = await c.undo!();
      draw(kept.length ? `Undone, ${kept.length} edited since` : 'Undone', more.filter(a => a !== 'copy'), kept);
    } catch (e) { draw(errorText(e, 'Undoing'), more, c.rows); }
    busy = false;
  };
  card.hidden = false;
  card.onclick = e => {
    const b = (e.target as Element).closest<HTMLElement>('button');
    const act = b?.dataset.said as SaidAct | undefined;
    if (act === 'undo') void undo();
    else if (act === 'close') { hideChanged(card); c.closed?.(); }
    else if (act === 'copy') copySaid(b!, spare);
    else if (act) c.act?.(act);
    else if (b && 'go' in b.dataset) c.go?.(b.dataset.go!);
  };
  draw(c.words, [...(c.undo && c.rows.length ? ['undo' as const] : []), ...(spare ? ['copy' as const] : []), ...more], c.rows, spare || c.heard);
}
