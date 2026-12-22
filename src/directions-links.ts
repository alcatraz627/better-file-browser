// What a directions row points at, and how that shows: pull requests, decision
// pages, reports and files are drawn as chips in the table, in the list and at
// the top of the page. A decision page not yet answered, or a pull request
// that wants the owner, makes its task wait on the owner whatever the row says.
import { esc } from './utils';
import { UI_ICON } from './control-icons';
import { notes } from './notes';

/** One link a row points at, named the way a reader would say it. */
export interface RowLink { kind: 'pr' | 'issue' | 'commit' | 'linear' | 'doc' | 'web' | 'file' | 'decision'; label: string; title: string; href: string;
  /** It hangs on the end of its cell, rather than being part of a sentence. */
  attached?: boolean }

const GOOGLE: Record<string, string> = { document: 'Google Doc', spreadsheets: 'Google Sheet', presentation: 'Google Slides' };

/** What a link in a row is: a PR, an issue, a commit, a Linear ticket, a
 *  Google doc, any other page, or a file. `raw` is the link as written in the
 *  doc; `href` is where it resolves. A link within the page is not one. */
export function linkOf(raw: string, href = raw): RowLink | null {
  if (!raw || raw.startsWith('#') || /^(mailto|javascript):/i.test(raw)) return null;
  const gh = /^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/(pull|issues|commit)\/([0-9a-f]+)/i.exec(raw);
  if (gh) {
    const [, org, repo, what, n] = gh;
    if (what === 'commit') return { kind: 'commit', label: n.slice(0, 7), title: `Commit ${n.slice(0, 7)} in ${org}/${repo}`, href };
    return what === 'pull'
      ? { kind: 'pr', label: `PR #${n}`, title: `Pull request #${n} in ${org}/${repo}`, href }
      : { kind: 'issue', label: `#${n}`, title: `Issue #${n} in ${org}/${repo}`, href };
  }
  const lin = /^https?:\/\/linear\.app\/[^/]+\/issue\/([a-z]+-\d+)/i.exec(raw);
  if (lin) return { kind: 'linear', label: lin[1].toUpperCase(), title: `Linear ${lin[1].toUpperCase()}`, href };
  const gd = /^https?:\/\/docs\.google\.com\/(document|spreadsheets|presentation)\//i.exec(raw);
  if (gd) return { kind: 'doc', label: GOOGLE[gd[1].toLowerCase()], title: raw, href };
  if (/^https?:\/\//i.test(raw)) {
    try { return { kind: 'web', label: new URL(raw).hostname.replace(/^www\./, ''), title: raw, href }; } catch { return null; }
  }
  const path = decodeURIComponent(raw.replace(/^file:\/\//, '').split(/[?#]/)[0]).replace(/\/+$/, '');
  const page = /\/decision-pages\/([^/]+)$/.exec(path) ?? /^https?:.*\/dp\/([^/]+)/.exec(path);
  if (page) return { kind: 'decision', label: 'Decision', title: `Decision page: ${page[1]}`, href };
  const name = path.split('/').pop();
  return name ? { kind: 'file', label: name, title: path, href } : null;
}

/** A link the doc's writer made. A path that bfb linked for reading is still part of the sentence. */
const ROW_LINK = 'a[href]:not(.fe-ref)';
/** The links in a row, in order and each once. */
export function rowLinks(el: HTMLTableRowElement): RowLink[] {
  const seen = new Set<string>();
  const out: RowLink[] = [];
  [...el.cells].forEach(c => c.querySelectorAll(ROW_LINK).forEach(a => {
    const l = linkOf(a.getAttribute('href') ?? '', (a as HTMLAnchorElement).href);
    if (!l || seen.has(l.href)) return;
    seen.add(l.href);
    // A link hung on the end of a cell was named by whoever attached it; one inside a sentence is named by what it is.
    const attached = isAttached(a), said = (a.textContent ?? '').replace(/\s+/g, ' ').trim();
    out.push({ ...l, attached, ...(attached && said && said.length <= 28 && ['web', 'file', 'decision'].includes(l.kind) ? { label: said } : {}) });
  }));
  return out;
}

// "…are in [CONTRIBUTING.md]", "as in the [notes]": without the link these stop mid-sentence.
const UNFINISHED = /(^|\s)(a|an|the|in|on|of|to|at|as|by|for|from|with|and|or|is|are|see|via|per|under|into|its|this|that|your|our|than|like)$|[:(]$/i;
/** Whether a link is attached to its cell rather than part of a sentence: nothing follows it but other links, and the words before it are whole without it. */
export function isAttached(a: Element): boolean {
  if (!a.previousSibling || !(a.parentElement instanceof HTMLTableCellElement)) return false;
  for (let n = a.nextSibling; n; n = n.nextSibling) if (!(n instanceof HTMLAnchorElement) && (n.textContent ?? '').trim()) return false;
  let before = '';
  for (let n: ChildNode | null = a.previousSibling; n; n = n.previousSibling) before = (n.textContent ?? '') + before;
  return !UNFINISHED.test(before.trim());
}

/** A cell's words without the links attached to it. */
export function wordsOf(td: HTMLTableCellElement): string {
  const copy = td.cloneNode(true) as HTMLTableCellElement;
  [...copy.querySelectorAll(ROW_LINK)].filter(isAttached).forEach(a => a.remove());
  return (copy.textContent ?? '').replace(/\s+/g, ' ').trim();
}

/** What the things a doc links to say now, by link: whether each waits on the owner, and the word for where it stands. */
export type LinkStates = Map<string, { waits: boolean; say: string }>;

/** Ask for the decision pages and pull requests in a list of links. What cannot be reached is left out, so a chip then says nothing of it. */
export async function linkStates(links: RowLink[]): Promise<LinkStates> {
  const out: LinkStates = new Map();
  const pages = links.filter(l => l.kind === 'decision'), prs = [...new Set(links.filter(l => l.kind === 'pr').map(l => l.href))];
  await Promise.all([
    pages.length ? notes.dpPages().then(rows => {
      for (const l of pages) {
        const p = rows.find(r => l.title.endsWith(`: ${r.slug}`));
        if (p) out.set(l.href, p.state === 'waiting' ? { waits: true, say: 'waiting for your answer' } : { waits: false, say: p.state === 'answered' ? 'answered' : 'not waiting' });
      }
    }).catch(() => {}) : null,
    prs.length ? notes.prStates(prs).then(got => { for (const [url, p] of Object.entries(got)) out.set(url, { waits: p.waits, say: p.waits ? 'waiting for your review' : p.state }); }).catch(() => {}) : null,
  ]);
  return out;
}

const LINK_ICON: Record<RowLink['kind'], string> = {
  pr: UI_ICON.versions, issue: UI_ICON.circleDashed, commit: UI_ICON.fmtCode, linear: UI_ICON.circleDashed, doc: UI_ICON.contents, web: UI_ICON.external, file: UI_ICON.file, decision: UI_ICON.task,
};
/** Links as chips. One that waits on the owner has a dot, and its tooltip says where it stands. */
export const chipsHtml = (ls: RowLink[], states?: LinkStates): string => ls.map(l => {
  const st = states?.get(l.href);
  return `<a class="chip fe-dl-link" data-size="sm" data-kind="${l.kind}"${st?.waits ? ' data-waits' : ''} href="${esc(l.href)}" target="_blank" rel="noopener" title="${esc(l.title + (st ? `, ${st.say}` : ''))}">${LINK_ICON[l.kind]}<span>${esc(l.label)}</span>${st?.waits ? '<i></i>' : ''}</a>`;
}).join('');
