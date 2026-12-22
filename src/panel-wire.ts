// What a web page's side of the page panel and the panel's own frame say to
// each other, over a port only the extension can open. The panel is drawn in
// the frame, so the site cannot read it, press its buttons, or see what is
// looked for; the page's side does what has to be done on the page itself.
import type { LightsMode } from './site-lights-settings';
import type { SiteKey } from './site-keys';

export const PANEL_PORT = 'bfb-panel:';

/** One mark as the panel lists it. `found` is false when its words are not on the page now. */
export interface PanelMark { id: string; kind: 'comment' | 'pin'; note: string; quote: string; found: boolean }

/** Everything the panel shows about the page it is over. */
export interface PanelState {
  host: string;
  dark: boolean;
  mode: LightsMode;
  applied: LightsMode;
  fromDefault: boolean;
  /** One line on why, such as "The page is already dark". */
  note: string;
  /** How many fields the page has to speak into. */
  fields: number;
  marks: PanelMark[];
}

/** From the page's side. `copy` carries the text, since only the frame holds the focus a copy needs; `pressed` says a website key was used, so its row lights. */
export type ToPanel = { k: 'state'; state: PanelState } | { k: 'copy'; text: string } | { k: 'pressed'; id: SiteKey['id'] };

/** From the panel: what was pressed. `mark` makes a comment of the words selected, or drops a pin. */
export type FromPanel =
  | { k: 'mode'; mode: LightsMode }
  | { k: 'default' | 'lights' | 'pin' | 'comment' | 'mark' | 'copy' | 'speak' | 'close' }
  | { k: 'show' | 'delete'; id: string }
  | { k: 'size'; h: number };
