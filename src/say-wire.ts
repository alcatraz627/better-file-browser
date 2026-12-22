// What a web page's side of the spoken form and its frame say to each other,
// over a port only the extension can open. The words that were heard stay in
// the frame; the page's side is only ever given values for its fields.
import type { SayField } from './form-fields';
import type { SaidRow } from './said-card';

export const SAY_PORT = 'bfb-say:';

/** From the page's side: start or stop, its fields as they are now, what went in, what an Undo left. */
export type ToFrame =
  | { k: 'toggle' }
  | { k: 'dark'; dark: boolean }
  | { k: 'fields'; n: number; fields: SayField[] }
  | { k: 'filled'; n: number; rows: SaidRow[] }
  | { k: 'undone'; rows: SaidRow[] };

/** From the frame. `n` is the turn, so an answer to one that was dropped is not taken for the next. */
export type FromFrame =
  | { k: 'read'; n: number }
  | { k: 'fill'; n: number; fills: { id: string; value: unknown }[] }
  | { k: 'undo' }
  | { k: 'go'; id: string }
  | { k: 'size'; h: number }
  | { k: 'close' };
