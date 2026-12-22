// References between the files of ~/.claude (a skill, a rule, a feature, a
// convention, a persona) become links, and hovering one shows a card saying
// what it is, read from that file's own front matter. Only pages under
// ~/.claude look for them, and a name that matches nothing stays plain text.
import { fetchFileText, fileExists } from './file-fetch';
import { parseListing } from './parse';
import { hoverCard } from './layer';
import { cardFacts, fileCard, scriptFacts } from './file-card';
import { fileBase } from './utils';

export type RefKind = 'skill' | 'rule' | 'feature' | 'convention' | 'persona' | 'script';
export interface GccRef { kind: RefKind; rel: string }
const DIRS: Record<string, RefKind> = { skills: 'skill', rules: 'rule', features: 'feature', conventions: 'convention', personas: 'persona' };
const SCRIPT = /^scripts\/[\w.-]+(?:\/[\w.-]+)*\.(?:sh|bash|zsh|py|ts|mjs|js)$/;

/** What an inline-code token names inside ~/.claude, before the disk is asked.
 *  `rules/shell.md`, `rules/shell` and `~/.claude/rules/shell.md` name a rule;
 *  `skills/probe` names a skill's SKILL.md; `/probe` names a skill only when a
 *  skill by that name exists, so a stray path such as `/tmp` is left alone.
 *  `scripts/wal/wal.sh` names a script when it has a script's extension. */
export function refOf(token: string, skills: Set<string>): GccRef | null {
  const t = token.trim().replace(/^(?:~|\/(?:Users|home)\/[^/]+)\/\.claude\//, '');
  const slash = /^\/([a-z][\w-]*)$/.exec(t);
  if (slash) return skills.has(slash[1]) ? { kind: 'skill', rel: `skills/${slash[1]}/SKILL.md` } : null;
  if (SCRIPT.test(t)) return { kind: 'script', rel: t };
  const m = /^(skills|rules|features|conventions|personas)\/([\w.-]+(?:\/[\w.-]+)*)\/?$/.exec(t);
  if (!m) return null;
  if (m[1] === 'skills' && !m[2].endsWith('.md')) return { kind: 'skill', rel: `skills/${m[2].split('/')[0]}/SKILL.md` };
  return { kind: DIRS[m[1]], rel: `${m[1]}/${m[2]}${/\.\w+$/.test(m[2]) ? '' : '.md'}` };
}

/** Where references sit inside a longer piece of text, such as a hook command
 *  in settings.json ("~/.claude/scripts/emit-event.sh Notification"). Each hit
 *  gives the span to link and what it names. */
export interface RefHit { start: number; end: number; ref: GccRef }
export function refsIn(text: string, skills: Set<string>): RefHit[] {
  const hits: RefHit[] = [];
  const re = /(^|[\s"'=(:])((?:~\/\.claude\/|\/(?:Users|home)\/[^/\s"']+\/\.claude\/)?(?:skills|rules|features|conventions|personas|scripts)\/[\w.\/-]+)/g;
  for (let m; (m = re.exec(text));) {
    const token = m[2].replace(/[.,/]+$/, '');
    const ref = refOf(token, skills);
    const start = m.index + m[1].length;
    if (ref) hits.push({ start, end: start + token.length, ref });
  }
  return hits;
}

/** The ~/.claude folder this page sits in, if it does. */
export const claudeRoot = () => /^(\/(?:Users|home)\/[^/]+\/\.claude)\//.exec(decodeURIComponent(location.pathname))?.[1] ?? null;
let skillNames: Promise<Set<string>> | null = null;
const looked = new WeakSet<HTMLElement>();

const exists = new Map<string, Promise<boolean>>();
const existsOnce = (url: string) => { if (!exists.has(url)) exists.set(url, fileExists(url)); return exists.get(url)!; };

function refLink(ref: GccRef, url: string): HTMLAnchorElement {
  const a = document.createElement('a');
  a.className = 'fe-ref';
  a.href = url;
  a.dataset.kind = ref.kind;
  hoverCard(a, () => refCard(ref, url, a), { place: 'below', align: 'start' });
  return a;
}

/** Turn the references on the page into links with cards: inline code in
 *  rendered markdown, and paths inside the string values of a JSON tree. */
export function linkGccRefs(): void {
  const root = claudeRoot();
  if (!root) return;
  const codes = [...document.querySelectorAll<HTMLElement>('.fe-md code')].filter(c => !looked.has(c) && !c.closest('pre, a'));
  const strs = [...document.querySelectorAll<HTMLElement>('.fe-jt-root .tok-str, .fe-jl-root .tok-str')].filter(s => !looked.has(s));
  if (!codes.length && !strs.length) return;
  [...codes, ...strs].forEach(c => looked.add(c));
  skillNames ??= fetchFileText(`${fileBase()}${root}/skills/`)
    .then(html => new Set(parseListing(html, `${fileBase()}${root}/skills/`).filter(e => e.isDir && !e.isParent).map(e => e.name.replace(/\/$/, ''))))
    .catch(() => new Set<string>());
  void skillNames.then(skills => {
    for (const code of codes) {
      const ref = refOf(code.textContent ?? '', skills);
      if (!ref) continue;
      const url = `${fileBase()}${root}/${ref.rel}`;
      void existsOnce(url).then(ok => {
        if (!ok || !code.isConnected) return;
        const a = refLink(ref, url);
        code.replaceWith(a);
        a.appendChild(code);
      });
    }
    for (const s of strs) void linkInString(s, root, skills);
  });
}

// A JSON string keeps its text; only the spans that name a file that is there become links.
async function linkInString(s: HTMLElement, root: string, skills: Set<string>): Promise<void> {
  const text = s.textContent ?? '';
  const hits = refsIn(text, skills);
  if (!hits.length) return;
  const urls = hits.map(h => `${fileBase()}${root}/${h.ref.rel}`);
  const ok = await Promise.all(urls.map(existsOnce));
  if (!ok.some(Boolean) || !s.isConnected || s.textContent !== text) return;
  const frag = document.createDocumentFragment();
  let at = 0;
  hits.forEach((h, i) => {
    if (!ok[i]) return;
    frag.append(text.slice(at, h.start));
    const a = refLink(h.ref, urls[i]);
    a.textContent = text.slice(h.start, h.end);
    frag.append(a);
    at = h.end;
  });
  frag.append(text.slice(at));
  s.replaceChildren(frag);
}

/** The card for a reference, read from that file's front matter, or from the top of a script. */
export const refCard = (ref: GccRef, url: string, link?: HTMLElement): HTMLElement =>
  fileCard({ badge: ref.kind, name: ref.rel, path: `${claudeRoot()}/${ref.rel}`, url, read: ref.kind === 'script' ? t => scriptFacts(t, ref.rel) : cardFacts }, link);
