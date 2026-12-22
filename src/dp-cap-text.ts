// Words typed into a decision page's boxes, on their way to disk. What was
// typed is held here until it is saved, so a failed save, a redraw or a second
// tab never takes it away: words typed in two places are both kept.
import type { CaptureList } from './dp-capture-cards';
import type { CaptureStore } from './dp-io';

const TYPING_MS = 500;
const TRIES = 3;

/** The words of one box. `shown` is the saved text the typing started from, `mine` what is typed and not saved yet. */
interface Held { shown: string; mine: string | null; timer?: ReturnType<typeof setTimeout>; run?: Promise<void> }

/** Two versions of one text that started the same: the other one, then what was added here. */
export function bothTexts(from: string, theirs: string, mine: string): string {
  if (mine.startsWith(theirs)) return mine;
  if (theirs.startsWith(mine) && mine.length > from.length) return theirs;
  const added = from && mine.startsWith(from) && theirs.startsWith(from) ? mine.slice(from.length).replace(/^\s+/, '') : mine;
  return `${theirs.replace(/\s+$/, '')}\n\n${added}`;
}

export interface BoxTextHost {
  /** Run one change in turn with the page's other changes. */
  change(work: (s: CaptureStore) => Promise<CaptureList>): Promise<void>;
  /** The text on disk, as last heard. */
  saved(id: string): string;
  /** A save ended: well (undefined), with the other place's words added, or not at all. */
  told(id: string, how: 'saved' | 'joined' | { failed: unknown }): void;
}

export class BoxTexts {
  private readonly all = new Map<string, Held>();
  constructor(private readonly host: BoxTextHost) {}
  private of(id: string): Held { let h = this.all.get(id); if (!h) this.all.set(id, h = { shown: this.host.saved(id), mine: null }); return h; }

  /** The words to show and to send: what is typed, else what is saved. */
  text(id: string): string { return this.all.get(id)?.mine ?? this.host.saved(id); }
  /** The field was drawn with the saved text. */
  drew(id: string): void { const h = this.of(id); if (h.mine === null) h.shown = this.host.saved(id); }
  unsaved(): boolean { return [...this.all.values()].some(h => h.mine !== null); }

  typed(id: string, text: string, wait: boolean): void {
    const h = this.of(id);
    clearTimeout(h.timer);
    h.mine = text === h.shown && !h.run ? null : text;
    if (h.mine === null) return;
    if (wait) h.timer = setTimeout(() => void this.save(id), TYPING_MS); else void this.save(id);
  }

  /** Save everything typed so far. Words that cannot be saved stay typed. */
  async flush(): Promise<void> { await Promise.all([...this.all.keys()].map(id => this.save(id))); }

  /** One save at a time for a box; a second ask joins the one that is running, which also saves what was typed since. */
  private save(id: string): Promise<void> {
    const h = this.of(id);
    clearTimeout(h.timer);
    return h.run ??= this.write(id, h).finally(() => { h.run = undefined; });
  }

  private async write(id: string, h: Held): Promise<void> {
    let joined = false, tries = 0;
    while (h.mine !== null) {
      const sent = h.mine, from = h.shown;
      try {
        await this.host.change(s => s.text(id, sent, from));
        h.shown = this.host.saved(id);
        if (h.mine === sent) h.mine = null;
        this.host.told(id, joined ? 'joined' : 'saved');
      } catch (e) {
        if ((e as { code?: string }).code !== 'notes_conflict' || ++tries > TRIES) { this.host.told(id, { failed: e }); return; }
        try { await this.host.change(s => s.list()); } catch (e2) { this.host.told(id, { failed: e2 }); return; }
        const theirs = this.host.saved(id);
        h.mine = bothTexts(from, theirs, h.mine ?? sent);
        h.shown = theirs;
        joined = true;
      }
    }
  }
}
