// Changing the words a comment sits on. With words already selected they are
// used at once; with none, the page waits for a selection, and the button over it
// (or Enter) puts the comment there. Esc leaves it where it was.
import type { Place } from './comment-card';
import type { CommentsState } from './comment-list';
import type { commentStore } from './comment-store';
import type { selectionTools } from './comment-words';
import { placeOp, type commentWriting } from './comment-writing';
import type { CommentsHost } from './comments-ui';
import type { DocThread } from './notes';

/** Dress the button that asks for a spot: lit while the page waits for one, when pressing it again stops. */
export function lightPick(btn: HTMLElement, on: boolean, idle: string): void {
  btn.setAttribute('aria-pressed', String(on));
  btn.title = on ? 'Stop picking (Esc)' : idle;
}

export interface PlacingParts {
  store: ReturnType<typeof commentStore>; words: ReturnType<typeof selectionTools>; writing: ReturnType<typeof commentWriting>;
  /** Which of several matching places a thread is being shown at. */
  spot: Map<string, number>;
  placeOf(t: DocThread): DocThread['place'];
  showPlace(t?: DocThread): void;
  paint(): void; redraw(): void; focusThread(id: string): void;
}

export function commentPlacing(o: CommentsHost, ui: CommentsState, d: PlacingParts) {
  const { store, words, writing, spot, placeOf, showPlace, paint, redraw, focusThread } = d, { write } = store;
  const arm = (on: boolean) => { ui.armed = on; o.picking?.(on); };
  /** Stop asking for a place; false when nothing was asking. */
  const stopPick = (): boolean => {
    if (!ui.picking && !ui.armed) return false;
    ui.picking = ''; arm(false); ui.link?.stop(); words.stop();
    return true;
  };
  /** Start a comment on the page's selection or ask it for a spot; asked again while it waits, stop. */
  const takeSpot = () => { if (stopPick()) paint(); else ui.link?.take(); };
  /** The page started or stopped asking. It says it stopped just before it says where, so only a stop with nothing after it is a change of mind. */
  const heardPick = (on: boolean) => {
    arm(on);
    const was = ui.picking;
    if (!on && was) setTimeout(() => { if (ui.picking === was) { ui.picking = ''; paint(); } }, 80);
  };
  const startPick = (what: string) => {
    ui.picking = what; ui.held = null;
    if (!ui.link) words.ask();
    paint();
    if (ui.link) ui.link.take(); else o.page.focus({ preventScroll: true });
  };
  const putOn = async (what: string, span: Place) => {
    ui.held = null;
    window.getSelection()?.removeAllRanges();
    stopPick();
    if (what === 'new') {
      if (!ui.draft) return;
      ui.draft = { ...span, quote: writing.quoteOf(span) };
      paint(); redraw();
      writing.focusDraft();
      return;
    }
    const had = store.threads.find(x => x.id === what), was = had?.place, spotWas = had?.anchor.spot;
    spot.delete(what);
    if (!(await write([{ op: 'attach', thread: what, ...placeOp(span) }], 'place'))) return;
    focusThread(what);
    const back = was && was.offset !== null && was.state !== 'ambiguous' ? placeOp({ start: was.offset, end: was.offset + was.length, spot: spotWas }) : spotWas ? placeOp({ start: -1, end: -1, spot: spotWas }) : null;
    const before = o.text();
    o.toast?.('Comment moved', 6000, back ? { label: 'Undo', run: () => {
      if (o.text() !== before) { o.status('The file changed since, so the old place is gone'); return; }
      void write([{ op: 'attach', thread: what, ...back }], 'place').then(() => focusThread(what));
    } } : undefined);
  };
  const changeWords = () => {
    const what = ui.draft ? 'new' : ui.active;
    if (!what) return;
    if (ui.picking) { stopPick(); paint(); return; }
    const span = ui.held ?? words.selected()?.span;
    if (span) void putOn(what, span); else startPick(what);
  };
  // Step through the places the same words stand in, or settle on the one shown.
  const stepSpot = (t: DocThread, by: number) => {
    const all = t.place.places ?? [];
    if (!all.length) return;
    spot.set(t.id, (all.indexOf(placeOf(t).offset!) + by + all.length) % all.length);
    paint(); redraw(); showPlace(t);
  };
  return { stopPick, takeSpot, heardPick, putOn, changeWords, stepSpot };
}
