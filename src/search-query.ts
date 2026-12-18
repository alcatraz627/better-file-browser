// What a search asks for, apart from any screen. The words box holds terms;
// everything else (where to look, kinds, dates, paths) is a filter beside it.
// A filter can also be typed, `kind:md changed:7d -path:test`, and `lift`
// takes typed filters out of the words and into place. `toText` writes a
// whole search back as one line, for recent and saved searches.

export type Scope = 'here' | 'project' | 'notes' | 'home' | 'folder';
export type Where = 'all' | 'text' | 'names';
export interface SearchQuery {
  words: string;
  matchCase: boolean; wholeWord: boolean; regex: boolean;
  scope: Scope;
  /** The folder, when `scope` is 'folder'. */
  folder: string;
  where: Where;
  kinds: string[]; notKinds: string[];
  /** `today`, `7d`, `2w`, `3m`, `1y` or a date. */
  changed: string;
  paths: string[]; notPaths: string[];
  ignored: boolean;
}
export const EMPTY_QUERY: SearchQuery = { words: '', matchCase: false, wholeWord: false, regex: false, scope: 'here', folder: '', where: 'all', kinds: [], notKinds: [], changed: '', paths: [], notPaths: [], ignored: false };

export interface Term { text: string; regex?: boolean; word?: boolean; not?: boolean }

/** Named kinds, each a set of endings. Any other kind is an ending by itself. */
export const KINDS: Record<string, { label: string; ext: string[] }> = {
  docs: { label: 'Documents', ext: ['md', 'mdx', 'markdown', 'txt', 'html', 'htm', 'pdf', 'docx', 'doc', 'rtf', 'pages'] },
  code: { label: 'Code', ext: ['ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs', 'py', 'sh', 'zsh', 'bash', 'css', 'scss', 'go', 'rs', 'swift', 'kt', 'java', 'rb', 'c', 'h', 'cpp', 'sql', 'vue', 'svelte', 'lua', 'php'] },
  data: { label: 'Data', ext: ['json', 'jsonl', 'yaml', 'yml', 'toml', 'csv', 'tsv', 'xml', 'xlsx', 'numbers', 'env', 'ini', 'plist'] },
  images: { label: 'Images', ext: ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'heic', 'avif', 'ico', 'bmp'] },
};
export const kindLabel = (k: string) => KINDS[k]?.label ?? '.' + k;
export const CHANGED: [string, string][] = [['today', 'Today'], ['7d', '7 days'], ['30d', '30 days'], ['1y', 'A year']];
export const SCOPES: Record<Scope, string> = { here: 'This folder', project: 'Project', notes: 'Notes', home: 'Everywhere', folder: 'Folder' };

const FILTER = /(^|\s)(-?)(kind|type|changed|path|in|case|ignored):("[^"]*"|\S+)(?=\s|$)/g;
const DATE = /^(?:today|\d+[dwmy]|\d{4}-\d{2}-\d{2})$/;
const add = (list: string[], more: string[]) => [...new Set([...list, ...more.filter(Boolean)])];

/** The search with any finished typed filters moved out of its words. Something that only looks like a filter stays a word. */
export function lift(q: SearchQuery): SearchQuery {
  let out = { ...q };
  const words = q.words.replace(FILTER, (all, lead: string, not: string, key: string, raw: string) => {
    const v = raw.replace(/^"|"$/g, '');
    if (key === 'kind' || key === 'type') {
      const ks = v.toLowerCase().split(',').map(k => k.replace(/^\./, ''));
      out = not ? { ...out, notKinds: add(out.notKinds, ks) } : { ...out, kinds: add(out.kinds, ks) };
    } else if (key === 'path') out = not ? { ...out, notPaths: add(out.notPaths, [v]) } : { ...out, paths: add(out.paths, [v]) };
    else if (key === 'changed' && !not && DATE.test(v)) out = { ...out, changed: v };
    else if (key === 'in' && !not) {
      const named = (Object.keys(SCOPES) as Scope[]).find(s => s !== 'folder' && s === (v === 'everywhere' ? 'home' : v));
      if (named) out = { ...out, scope: named, folder: '' };
      else if (/^[~/]/.test(v)) out = { ...out, scope: 'folder', folder: v.replace(/(.)\/+$/, '$1') };
      else return all;
    } else if (key === 'case' && v === 'yes') out = { ...out, matchCase: !not };
    else if (key === 'ignored' && v === 'yes') out = { ...out, ignored: !not };
    else return all;
    return lead;
  });
  return { ...out, words: out === q || words === q.words ? q.words : words.replace(/\s+/g, ' ').trim() };
}

/** The words as terms: "exact words" stay together, -word leaves a file out, /…/ is a pattern. With `regex` on, all of it is one pattern. */
export function termsOf(q: SearchQuery): Term[] {
  const word = q.wholeWord || undefined;
  if (q.regex) return q.words.trim() ? [{ text: q.words.trim(), regex: true, word }] : [];
  const out: Term[] = [];
  for (const m of q.words.matchAll(/(-?)(?:"([^"]+)"|\/((?:\\.|[^/\\\s])+)\/(?=\s|$)|(\S+))/g)) {
    const not = m[1] === '-' || undefined;
    // A lone quote or dash is still being typed.
    if (m[2]) out.push({ text: m[2], word, not });
    else if (m[3]) out.push({ text: m[3], regex: true, word, not });
    else if (m[4] && !/^["-]+$/.test(m[4])) out.push({ text: m[4].replace(/^"/, ''), word, not });
  }
  return out;
}

/** Why a pattern cannot be used, or null. JavaScript and ripgrep agree on almost everything, so this answers while typing; ripgrep has the last word. */
export function patternFault(q: SearchQuery): string | null {
  for (const t of termsOf(q)) {
    if (!t.regex) continue;
    try { new RegExp(t.text.replace(/^\(\?[imsx]+\)/, '')); } catch (e) { return (e as Error).message.replace(/^Invalid regular expression: (\/.*\/\w*: )?/, ''); }
  }
  return null;
}

export const hasFilters = (q: SearchQuery) => !!(q.kinds.length || q.notKinds.length || q.changed || q.paths.length || q.notPaths.length);
/** Nothing to look for yet: no word of two letters, and no filter to list files by. */
export const isIdle = (q: SearchQuery) => !termsOf(q).some(t => !t.not && t.text.length > 1) && !hasFilters(q);

/** When `changed` starts, in seconds. */
export function sinceOf(changed: string, now = new Date()): number | null {
  if (changed === 'today') { const d = new Date(now); d.setHours(0, 0, 0, 0); return +d / 1000; }
  const m = /^(\d+)([dwmy])$/.exec(changed);
  if (m) return +now / 1000 - Number(m[1]) * { d: 1, w: 7, m: 30, y: 365 }[m[2] as 'd']! * 86400;
  const t = Date.parse(changed + 'T00:00:00');
  return changed && !Number.isNaN(t) ? t / 1000 : null;
}

const quoted = (s: string) => /\s/.test(s) ? `"${s}"` : s;
/** The whole search as one typed line; `lift` reads it back. */
export function toText(q: SearchQuery): string {
  return [
    q.regex && q.words ? `/${q.words}/` : q.words,
    q.scope === 'folder' ? `in:${quoted(q.folder)}` : q.scope === 'here' ? '' : `in:${q.scope === 'home' ? 'everywhere' : q.scope}`,
    q.kinds.length ? 'kind:' + q.kinds.join(',') : '', q.notKinds.length ? '-kind:' + q.notKinds.join(',') : '',
    q.changed ? 'changed:' + q.changed : '', ...q.paths.map(p => 'path:' + quoted(p)), ...q.notPaths.map(p => '-path:' + quoted(p)),
    q.matchCase ? 'case:yes' : '', q.ignored ? 'ignored:yes' : '',
  ].filter(Boolean).join(' ');
}

const exts = (kinds: string[]) => [...new Set(kinds.flatMap(k => KINDS[k]?.ext ?? [k]))];
/** The message the search helper takes, with the folders already worked out. */
export const toRequest = (q: SearchQuery, roots: string[]) => ({
  terms: termsOf(q), case: q.matchCase, where: q.where, roots, ext: exts(q.kinds), not_ext: exts(q.notKinds),
  since: sinceOf(q.changed), path: q.paths, not_path: q.notPaths, ignored: q.ignored,
});
