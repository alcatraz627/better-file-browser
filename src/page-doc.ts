// The Markdown file open on its own page, for the views that draw over it: its
// words as they are on disk, and a way to change a few of them. A view gives
// the change as a function of the text, so it always lands on the newest copy.
export interface PageDoc {
  path: string;
  text(): string;
  /** Apply a change to the file and show the result. False when it was refused; the page has said why. */
  save(change: (text: string) => string | null): Promise<boolean>;
}

let current: PageDoc | null = null;
export const setPageDoc = (d: PageDoc | null): void => { current = d; };
export const pageDoc = (): PageDoc | null => current;

/** One of bfb's own frontmatter keys (`bfb-view`, `bfb-tabs`), or ''. */
export function bfbKey(text: string, key: string): string {
  if (!/^---\r?\n/.test(text)) return '';
  const end = text.search(/\r?\n---[ \t]*(\r?\n|$)/);
  if (end < 0) return '';
  const m = new RegExp(`^${key}:[ \\t]*(.*)$`, 'm').exec(text.slice(0, end));
  return m ? m[1].trim().replace(/^(["'])(.*)\1$/, '$2') : '';
}
