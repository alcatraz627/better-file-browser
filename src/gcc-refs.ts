// References between the files of ~/.claude (a skill, a rule, a feature, a
// convention, a persona) become links, and hovering one shows a card saying
// what it is, read from that file's own front matter. Only pages under
// ~/.claude look for them, and a name that matches nothing stays plain text.
import { fetchFileText, fileExists } from './file-fetch';
import { parseListing } from './parse';
import { frontMatterRows, mdInline } from './markdown';
import { closeLayer, hoverCard } from './layer';
import { UI_ICON } from './control-icons';
import { openInlinePeek, openPeek } from './peek-window';
import { esc, isIsoStamp, whenText, fileBase } from './utils';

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

/** What a card says about a file, from its front matter, or from its first
 *  heading and paragraph when it has none. */
export interface CardFacts { name?: string; about?: string; triggers: string[]; sections: string[]; hint?: string; updated?: string }
export function cardFacts(text: string): CardFacts {
  const fm = /^---\n([\s\S]*?)\n---/.exec(text);
  const rows = fm ? frontMatterRows(fm[1].split('\n')) : [];
  const get = (k: string) => rows.find(r => r.key === k);
  const body = fm ? text.slice(fm[0].length) : text;
  const heading = /^#\s+(.+)$/m.exec(body)?.[1];
  const para = body.split(/\n\s*\n/).map(p => p.trim()).find(p => p && !p.startsWith('#') && !p.startsWith('>') && !p.startsWith('|'));
  return {
    name: get('name')?.value || heading,
    about: get('description')?.value || get('brief')?.value || para?.replace(/\s+/g, ' ').slice(0, 280),
    triggers: get('triggers')?.items ?? [],
    sections: [...body.replace(/^(```|~~~)[\s\S]*?^\1/gm, '').matchAll(/^##\s+(.+?)\s*#*$/gm)].map(m => m[1].replace(/[`*_]/g, '')),
    hint: get('argument-hint')?.value,
    updated: get('updated')?.value,
  };
}

/** What a card says about a script: the comment block at its top, after the
 *  shebang, or a Python docstring. */
export function scriptFacts(text: string, rel: string): CardFacts {
  const lines = text.replace(/^#!.*\n/, '').split('\n');
  const doc = /^\s*(?:"""|''')([\s\S]*?)(?:"""|''')/.exec(lines.join('\n'))?.[1];
  const head: string[] = [];
  for (const l of lines) {
    const c = /^\s*(?:#|\/\/)\s?(.*)$/.exec(l);
    if (!c) break;
    if (/^(?:shellcheck|eslint|-\*-)/.test(c[1])) continue;
    head.push(c[1].trim());
  }
  const about = (head.join(' ').trim() || doc?.trim() || '').replace(/\s+/g, ' ').slice(0, 280);
  return { name: rel.split('/').pop(), about: about || undefined, triggers: [], sections: [] };
}

/** A description cut where it can be scanned: what the thing is, then one point a line. Sentences are the cuts, and a
 *  long single sentence is cut at its semicolons. A stop inside code, brackets or an abbreviation is not an end. */
export function aboutParts(about: string): { lead: string; points: string[] } {
  const cut = (text: string, ends: RegExp) => {
    const out: string[] = [];
    let from = 0, depth = 0, code = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === '`') code = !code;
      else if (!code && c === '(') depth++;
      else if (!code && c === ')') depth = Math.max(0, depth - 1);
      else if (!code && !depth && ends.test(c) && /\s/.test(text[i + 1] ?? '') && !/\b(?:e\.g|i\.e|vs|etc|no)$/i.test(text.slice(from, i))) {
        out.push(text.slice(from, c === ';' ? i : i + 1).trim());
        from = i + 1;
      }
    }
    return [...out, text.slice(from).trim()].filter(Boolean);
  };
  let parts = cut(about, /[.!?]/);
  if (parts.length === 1 && about.length > 120) parts = cut(about, /;/);
  const cap = (t: string) => t.replace(/^[a-z]/, c => c.toUpperCase());
  return { lead: parts[0] ?? '', points: parts.slice(1).map(cap) };
}

/** Triggers by their kind, in the order they first appear: topic, phrase, tool. */
export function triggerRows(triggers: string[]): [string, string[]][] {
  const by = new Map<string, string[]>();
  for (const t of triggers) {
    const m = /^([a-z]+):(.+)$/.exec(t);
    const kind = m ? m[1] : 'also', value = (m ? m[2] : t).trim();
    by.set(kind, [...(by.get(kind) ?? []), value]);
  }
  return [...by];
}

const claudeRoot =() => /^(\/(?:Users|home)\/[^/]+\/\.claude)\//.exec(decodeURIComponent(location.pathname))?.[1] ?? null;
let skillNames: Promise<Set<string>> | null = null;
const looked = new WeakSet<HTMLElement>();
const facts = new Map<string, Promise<CardFacts | null>>();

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

const cardBtn = (act: string, icon: string, title: string) =>
  `<button type="button" class="btn" data-icon data-size="xs" data-${act} title="${title}" aria-label="${title}">${icon}</button>`;
/** How many points and sections a card shows; the file has the rest. */
const POINTS = 4, SECTIONS = 5;

/** The card's words: what the file is, then its points, its sections and what brings it up, each a line of its own. */
function cardBody(f: CardFacts): string {
  const { lead, points } = aboutParts(f.about ?? '');
  const md = (t: string) => mdInline(t, '', { html: false });
  const line = (label: string, body: string) => `<dt>${esc(label)}</dt><dd>${body}</dd>`;
  const lines = [
    f.hint ? line('Takes', `<code>${esc(f.hint)}</code>`) : '',
    f.sections.length ? line('Inside', f.sections.slice(0, SECTIONS).map(t => `<button type="button" class="fe-ref-sec" data-sec="${esc(t)}" title="Read this part">${esc(t)}</button>`).join('')) : '',
    ...triggerRows(f.triggers).map(([kind, values]) => line(kind[0].toUpperCase() + kind.slice(1), `<span title="${esc(values.join(', '))}">${values.map(esc).join(', ')}</span>`)),
  ].join('');
  return (lead ? `<p class="fe-ref-lead">${md(lead)}</p>` : '')
    + (points.length ? `<ul class="fe-ref-points">${points.slice(0, POINTS).map(t => `<li>${md(t)}</li>`).join('')}</ul>` : '')
    + (lines ? `<dl class="fe-ref-lines">${lines}</dl>` : '');
}

/** The card for a reference. It draws at once and fills in when the file has been read. With the link it hangs from,
 *  it can also open the file inside the page, under that link's line. */
export function refCard(ref: GccRef, url: string, link?: HTMLElement): HTMLElement {
  const el = document.createElement('div');
  el.className = 'fe-ctx fe-ref-card';
  const path = `${claudeRoot()}/${ref.rel}`;
  const inPage = !!link?.closest('.fe-md') && !link.closest('.fe-peek');
  const head = (name: string) => `<div class="fe-ref-head"><span class="badge" data-size="sm">${ref.kind}</span><span class="fe-ref-name">${esc(name)}</span>`
    + `<span class="fe-ref-do">${inPage ? cardBtn('here', UI_ICON.expand, 'Open here') : ''}${cardBtn('keep', UI_ICON.pin, 'Keep open')}</span></div>`;
  el.innerHTML = `${head(ref.rel)}<p class="fe-ref-lead">Reading…</p>`;
  el.addEventListener('click', e => {
    const t = e.target as Element, sec = t.closest<HTMLElement>('[data-sec]');
    if (inPage && (sec || t.closest('[data-here]'))) { closeLayer(el); openInlinePeek(link!, path, sec?.dataset.sec); return; }
    if (!sec && !t.closest('[data-keep]')) return;
    // The card becomes a window of its own at the same spot, and the page keeps working beside it.
    const at = el.getBoundingClientRect();
    closeLayer(el);
    openPeek(path, { x: at.left, y: at.top });
  });
  const read = ref.kind === 'script' ? (t: string) => scriptFacts(t, ref.rel) : cardFacts;
  if (!facts.has(url)) facts.set(url, fetchFileText(url).then(read).catch(() => null));
  void facts.get(url)!.then(f => {
    if (!f) { el.querySelector('.fe-ref-lead')!.textContent = 'Could not read this file.'; return; }
    el.innerHTML = head(f.name ?? ref.rel) + cardBody(f)
      + `<div class="fe-ref-foot">${esc(ref.rel)}${f.updated ? ` · updated ${esc(isIsoStamp(f.updated) ? whenText(f.updated) : f.updated)}` : ''}</div>`;
  });
  return el;
}
