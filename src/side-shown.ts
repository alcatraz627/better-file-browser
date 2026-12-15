// Whether the sidebar shows. The person's setting decides, a window too narrow for it folds it away, and parts of the
// page ask for it to come or go while they need that: a docked preview and the editor want the room, a dialog that
// opens in the sidebar wants it out. The last one to ask wins, and when one is done the sidebar goes back to what
// the one before wanted. motion.ts does the sliding; the peek and the phone's sheet are other ways to see it.
import { slideSidebar } from './motion';

type Asker = 'hand' | 'dock' | 'editor' | 'pane';

// Windows this wide fold the sidebar away to give the page room; narrower
// ones keep the lens rail, which opens the sidebar over the page.
const FOLD_QUERY = '(max-width: 960px) and (min-width: 521px)';
let folds: MediaQueryList | null = null;
let setting = true;
let asks: { who: Asker; show: boolean }[] = [];

/** Whether the sidebar is showing, or on its way to showing. */
export const sidebarShown = (): boolean => asks[asks.length - 1]?.show ?? (setting && !folds?.matches);

/** Whether this window is too narrow for the sidebar, so opening it is for now only. */
export const windowFolds = (): boolean => !!folds?.matches;

/** Start from the saved setting, with nothing sliding. */
export function initSidebarShown(show: boolean): void {
  setting = show;
  asks = [];
  folds = matchMedia(FOLD_QUERY);
  if (!sidebarShown()) slideSidebar(false, true);
  // What was chosen by hand was for the window as it was.
  folds.addEventListener('change', () => { asks = asks.filter(a => a.who !== 'hand'); slideSidebar(sidebarShown()); });
}

/** Ask for the sidebar to show or go while something needs it; null when it no longer does. */
export function askSidebar(who: Exclude<Asker, 'hand'>, show: boolean | null): void {
  if (asks.find(a => a.who === who)?.show === (show ?? undefined)) return;   // asked already: what came after it stands
  put(who, show);
}

/** The person showed or hid it. It becomes the setting, unless `forNow`. */
export function chooseSidebar(show: boolean, forNow = false): void {
  if (!forNow) setting = show;
  put('hand', show);
}

function put(who: Asker, show: boolean | null): void {
  asks = asks.filter(a => a.who !== who);
  if (show !== null) asks.push({ who, show });
  slideSidebar(sidebarShown());
}
