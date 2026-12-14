// The two lenses that act on what is open: Search (search-lens.ts) and Ask (ask-panel.ts).
import type { App } from './app';
import { initAsk } from './ask-panel';
import { initSearch } from './search-lens';

export function initToolLenses(app: App): void {
  initSearch(app);
  initAsk(app);
}
