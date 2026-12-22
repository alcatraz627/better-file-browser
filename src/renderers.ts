// The renderers for code, CSV and TSV tables, and JSON. Each takes raw file text
// and returns an HTML string, so each is unit-testable alone. Markdown has its
// own file, markdown.ts.
import { esc, MARKDOWN_EXTS } from './utils';
import { DISCLOSE } from './icons';
import { COL_HANDLE } from './col-resize';
import { detailOf } from './errors';


export const CODE_EXTS = new Set([
  'sh', 'bash', 'zsh', 'fish', 'js', 'mjs', 'cjs', 'ts', 'tsx', 'jsx',
  'py', 'rb', 'go', 'rs', 'java', 'kt', 'swift', 'c', 'cpp', 'h', 'cs', 'php',
  'css', 'scss', 'less', 'html', 'htm', 'xml', 'svg', 'vue', 'svelte',
  'yaml', 'yml', 'toml', 'ini', 'conf', 'env', 'sql',
  ...MARKDOWN_EXTS, 'txt', 'log', 'rst', 'lock', 'gitignore', 'csv',
  'diff', 'patch', 'dockerfile', 'containerfile', 'makefile', 'jsonc', 'graphql', 'gql', 'proto', 'ipynb',
]);
export const TABLE_EXTS = new Set(['tsv', 'csv']);
export const JSONL_EXTS = new Set(['jsonl', 'ndjson']);

export const RENDER_CAPS = {
  codeChars:  2_000_000,
  tableRows:  5_000,
  jsonlLines: 2_000,
  treeNodes:  20_000,
};

/** The one note an empty file or a binary one gets, on the file page and in
 *  the preview alike; '' when the text is fine to render. */
export function unrenderableNote(text: string): string {
  if (!text.trim()) return '<div class="notice fe-ql-note">Empty file.</div>';
  if (sniffBinary(text)) return '<div class="notice fe-ql-note">Binary file, no text to show.</div>';
  return '';
}

/** True when the first chunk of a file looks like binary data, not text. */
export function sniffBinary(text: string): boolean {
  const probe = text.slice(0, 1000);
  if (probe.includes('\u0000')) return true;
  let weird = 0;
  for (const ch of probe) {
    const c = ch.charCodeAt(0);
    if (c < 9 || (c > 13 && c < 32) || c === 0xfffd) weird++;
  }
  return probe.length > 0 && weird / probe.length > 0.1;
}

// ── Syntax highlighting ─────────────────────────────────────────────
// One generic tokenizer driven by a small per-language table: comments,
// strings, variables, numbers, keywords. Deliberately approximate — this is
// a file *preview*, not an editor.

interface LangDef {
  line?:    string[];            // line-comment starters
  block?:   [string, string];    // block-comment delimiters
  strings:  string[];            // quote characters
  tickML?:  boolean;             // backtick strings may span lines (JS templates)
  vars?:    boolean;             // highlight $VAR / ${...} (shell)
  strRules?: string[];           // extra string patterns BEFORE the per-quote ones (triple-quotes, prefixed/raw)
  deco?:    boolean;             // highlight @decorator / @Annotation
  regexLiterals?: boolean;
  namedTypes?: boolean;
  caseless?: boolean;            // keywords match in any case (SQL)
  prose?: boolean;               // running text: leave bare numbers uncoloured
  special?: Rule[];
  kw:       string[];            // generic keywords (→ tok-kw)
  kwCats?: {                     // overlays on kw: words here get a richer class
    ctrl?:    string[];          // control flow → tok-kw-ctrl
    type?:    string[];          // type names/keywords → tok-type
    builtin?: string[];          // builtins → tok-builtin
    lit?:     string[];          // literals → tok-lit
  };
}

const sp = (s: string) => s.split(' ');

// Resolve each keyword to its CSS class: generic kw first, then category
// overlays win. Words absent from this map render as plain identifiers.
function wordClasses(lang: LangDef): Map<string, string> {
  const m = new Map<string, string>();
  for (const w of lang.kw) m.set(w, 'tok-kw');
  const c = lang.kwCats;
  if (c) {
    for (const w of c.ctrl ?? [])    m.set(w, 'tok-kw-ctrl');
    for (const w of c.type ?? [])    m.set(w, 'tok-type');
    for (const w of c.builtin ?? []) m.set(w, 'tok-builtin');
    for (const w of c.lit ?? [])     m.set(w, 'tok-lit');
  }
  return m;
}

const KW_SH = 'if then elif else fi for while until do done case esac in function select local export readonly declare unset return exit break continue shift eval exec source alias trap set echo printf read cd test true false';
const KW_JS = 'const let var function return if else for while do switch case break continue new class extends super this typeof instanceof in of import export from default async await yield try catch finally throw delete void null undefined true false interface type enum implements private public protected readonly static namespace declare as is keyof never unknown any string number boolean object symbol';
const KW_PY = 'def class return if elif else for while break continue pass import from as with lambda try except finally raise yield global nonlocal assert del in is not and or None True False async await match self';
const KW_SQL = 'select from where insert into update delete join left right inner outer full cross on using group by order having limit offset create table drop alter add column index view as and or not null primary key foreign references distinct union all values set default check constraint unique case when then else end exists between like ilike in is with returning interval asc desc cascade if replace begin commit rollback grant';
const KW_GO = 'func package import return if else for range switch case break continue defer go chan select map struct interface type var const nil true false make new len cap append';
const KW_RS = 'fn let mut pub use mod struct enum impl trait return if else for while loop match break continue ref self Self crate super move async await dyn where unsafe true false Some None Ok Err';
const KW_GQL = 'query mutation subscription fragment on type interface union enum input scalar directive schema implements extend true false null';
const KW_PROTO = 'syntax package import message enum service rpc returns option repeated optional required oneof map reserved public weak true false';

const CATS_JS = {
  ctrl: sp('return if else for while do switch case break continue new throw try catch finally yield await delete in of'),
  type: sp('interface type enum implements string number boolean object symbol any unknown never void keyof readonly as is namespace'),
  builtin: sp('this super console'),
  lit: sp('true false null undefined'),
};
const CATS_PY = {
  ctrl: sp('return if elif else for while break continue pass raise yield try except finally with assert del in is not and or match async await'),
  builtin: sp('self print len range'),
  lit: sp('None True False'),
};
const CATS_GO = {
  ctrl: sp('return if else for range switch case break continue defer go select'),
  type: sp('chan map struct interface type'),
  builtin: sp('make new len cap append'),
  lit: sp('nil true false'),
};
const CATS_RS = {
  ctrl: sp('return if else for while loop match break continue move async await unsafe where'),
  type: sp('struct enum impl trait mod dyn'),
  lit: sp('true false Some None Ok Err self Self'),
};
const CATS_SQL = {
  ctrl: sp('select from where insert into update delete join on group by order having limit union with returning case when then else end'),
  type: sp('table view index text varchar char int integer bigint smallint serial bigserial boolean bool numeric decimal real float double precision date time timestamp timestamptz interval json jsonb uuid bytea'),
  builtin: sp('count sum avg min max coalesce now array_agg jsonb_build_object'),
  lit: sp('null true false'),
};

const LANGS: Record<string, LangDef> = {
  shell:  { line: ['#'],  strings: [`"`, `'`], vars: true,  kw: KW_SH.split(' '),
            kwCats: { ctrl: sp('if then elif else fi for while until do done case esac return exit break continue'), builtin: sp('echo printf read cd test eval exec source'), lit: sp('true false') } },
  js:     { line: ['//'], block: ['/*', '*/'], strings: [`"`, `'`, '`'], tickML: true, deco: true, regexLiterals: true, namedTypes: true, kw: KW_JS.split(' '), kwCats: CATS_JS },
  py:     { line: ['#'],  strings: [], deco: true, kw: KW_PY.split(' '), kwCats: CATS_PY,
            strRules: [
              '[rbfuRBFU]{0,2}"""[\\s\\S]*?"""',
              "[rbfuRBFU]{0,2}'''[\\s\\S]*?'''",
              '[rbfuRBFU]{0,2}"(?:\\\\.|[^"\\\\\\n])*"',
              "[rbfuRBFU]{0,2}'(?:\\\\.|[^'\\\\\\n])*'",
            ] },
  go:     { line: ['//'], block: ['/*', '*/'], strings: [`"`, '`'], tickML: true, namedTypes: true, kw: KW_GO.split(' '), kwCats: CATS_GO },
  rs:     { line: ['//'], block: ['/*', '*/'], strings: [], namedTypes: true, kw: KW_RS.split(' '), kwCats: CATS_RS,
            strRules: ['r#+"[\\s\\S]*?"#+', 'r"[^"\\n]*"', 'b?"(?:\\\\.|[^"\\\\\\n])*"'] },
  sql:    { line: ['--'], block: ['/*', '*/'], strings: [`'`, `"`], caseless: true, kw: KW_SQL.split(' '), kwCats: CATS_SQL,
            special: [{ kind: 'var', pattern: '(?<!:):[A-Za-z_]\\w*|\\$\\d+' }] },
  json:   { strings: [`"`], kw: [], kwCats: { lit: sp('true false null') },
            special: [{ kind: 'key', pattern: '"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)' }] },
  http:   { line: ['#'], strings: [`"`], kw: sp('GET POST PUT PATCH DELETE HEAD OPTIONS HTTP'), kwCats: { lit: sp('true false null') },
            special: [{ kind: 'key', pattern: '^[A-Za-z][\\w-]*(?=:[ \\t])' }, { kind: 'key', pattern: '"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)' }] },
  md:     { strings: [], kw: [], prose: true, special: [
              { kind: 'cmt', pattern: '<!--[\\s\\S]*?(?:-->|$)' },
              { kind: 'meta', pattern: '^[ \\t]*(?:```|~~~)[^\\n]*' },
              { kind: 'section', pattern: '^#{1,6}[ \\t][^\\n]*' },
              { kind: 'cmt', pattern: '^>[^\\n]*' },
              { kind: 'tag', pattern: '^[ \\t]*(?:[-*+]|\\d+[.)])(?=[ \\t])' },
              { kind: 'str', pattern: '`[^`\\n]+`' },
              { kind: 'key', pattern: '!?\\[[^\\]\\n]*\\]\\([^)\\n]*\\)' },
              { kind: 'deco', pattern: '\\*\\*[^*\\n]+\\*\\*|__[^_\\n]+__' },
              { kind: 'meta', pattern: '^[ \\t]*\\|?(?:[ \\t]*:?-{3,}:?[ \\t]*\\|)+[^\\n]*' },
            ] },
  cfg:    { line: ['#', ';'], strings: [`"`, `'`], vars: true, kw: [] },
  cstyle: { line: ['//'], block: ['/*', '*/'], strings: [`"`, `'`], deco: true, namedTypes: true, kw: KW_JS.split(' '), kwCats: CATS_JS },
  css:    { block: ['/*', '*/'], strings: [`"`, `'`], deco: true, kw: [], kwCats: { lit: sp('none auto inherit initial unset transparent important') },
            special: [
              // A selector runs from the start of a line up to its opening brace; a property sits before its colon.
              { kind: 'tag', pattern: '(?<=^[ \\t]*)(?![@/*])[^\\s{};:][^{};\\n]*(?=[ \\t]*\\{)|(?<=^[ \\t]*):[^{};\\n]*(?=[ \\t]*\\{)' },
              { kind: 'key', pattern: '(?<=^[ \\t]*|[{;][ \\t]*)-{0,2}[A-Za-z][\\w-]*(?=[ \\t]*:)' },
              { kind: 'num', pattern: '#[0-9a-fA-F]{3,8}\\b|-?(?:\\d*\\.)?\\d+(?:px|em|rem|vh|vw|vmin|vmax|ch|ex|fr|deg|ms|s|%)?(?![\\w-])' },
            ] },
  jsonc:  { line: ['//'], block: ['/*', '*/'], strings: [`"`], kw: [], kwCats: { lit: sp('true false null') } },
  graphql:{ line: ['#'], strings: [`"`], kw: sp(KW_GQL), kwCats: { ctrl: sp('query mutation subscription fragment on'), type: sp('type interface union enum input scalar'), lit: sp('true false null') } },
  proto:  { line: ['//'], block: ['/*', '*/'], strings: [`"`], kw: sp(KW_PROTO), namedTypes: true,
            kwCats: { ctrl: sp('import rpc returns'), type: sp('message enum service oneof map'), lit: sp('true false') } },
  html:   { block: ['<!--', '-->'], strings: [], kw: [], special: [{ kind: 'tag', pattern: '<\\/?[A-Za-z][^>]*>' }] },
  // Keys, anchors and plain values each get a colour; indentation and the list
  // dash stay outside the key, and an unquoted value like it's is one value.
  yaml:   { line: ['#'], strings: [`"`, `'`], kw: [], kwCats: { lit: sp('true false null yes no True False Null') },
            special: [
              { kind: 'meta', pattern: '^(?:---|\\.\\.\\.)[ \\t]*$' },
              { kind: 'key', pattern: '(?<=^[ \\t]*(?:-[ \\t]+)?)[A-Za-z_][\\w.-]*(?=[ \\t]*:(?:[ \\t]|$))' },
              { kind: 'deco', pattern: '(?<=[:\\s-][ \\t]*)[&*][A-Za-z_][\\w-]*' },
              { kind: 'str', pattern: '(?<=:[ \\t]+|^[ \\t]*-[ \\t]+)(?![\'"#&*|>\\[{]|(?:true|false|null|yes|no|True|False|Null|~|[-+]?\\d[\\d_.]*)[ \\t]*(?:#|$))[^\\n#]*[^\\s#]' },
            ] },
  toml:   { line: ['#'], strings: [`"`, `'`], kw: [], kwCats: { lit: sp('true false') },
            special: [{ kind: 'section', pattern: '^\\[[^\\]\\n]+\\]' }, { kind: 'key', pattern: '^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*=)' }] },
  diff:   { strings: [], kw: [], special: [
              { kind: 'meta', pattern: '^(?:@@|diff |index |\\+\\+\\+ |--- )[^\\n]*' },
              { kind: 'add', pattern: '^\\+[^\\n]*' }, { kind: 'del', pattern: '^-[^\\n]*' },
            ] },
  dockerfile: { line: ['#'], strings: [`"`, `'`], vars: true,
            kw: sp('FROM RUN CMD COPY ADD WORKDIR ENV ARG EXPOSE USER ENTRYPOINT VOLUME LABEL HEALTHCHECK SHELL STOPSIGNAL ONBUILD') },
  makefile: { line: ['#'], strings: [`"`, `'`], vars: true, kw: sp('include define endef ifeq ifneq ifdef ifndef else endif export override private'),
            special: [{ kind: 'key', pattern: '^[A-Za-z0-9_./%-]+(?=[ \\t]*:)' }] },
  plain:  { strings: [], kw: [] },
};

// A language with no entry here is read from the file itself: which marks start its comments, whether a
// quote pairs up, and whether its lines are settings. Its words are the ones most languages share.
const SHARED = {
  ctrl: sp('if then else elif elsif elseif fi end endif for foreach while until do done loop repeat break continue return yield try catch except finally raise throw rescue ensure case switch when match with async await begin goto in is not and or where'),
  type: sp('function func fn fun def define defun defn defmodule defmacro proc sub procedure method lambda let var val const local global mut static public private protected internal export import include require use using module package namespace from as class struct enum interface trait impl type typedef record union object extends implements new inline extern pub'),
  lit: sp('true false nil null none undefined True False None NULL TRUE FALSE self this super'),
};
const MARKS: [string, RegExp][] = [['//', /^\s*\/\//], ['#', /^\s*#(?:\s|#|!|$)/], ['--', /^\s*--(?:\s|$)/], [';', /^\s*;/], ['%', /^\s*%/], ['!', /^\s*!\s/], ["'", /^\s*'\s/], ['"', /^\s*"\s[^"]*$/]];
export function guessLang(src: string): LangDef {
  const text = src.slice(0, 60_000), lines = text.split('\n').filter(l => l.trim());
  if (/^\s*<[?!A-Za-z]/.test(text) && /<\/[A-Za-z]/.test(text)) return LANGS.html;
  const marks = MARKS.map(([mark, re]) => ({ mark, n: lines.filter(l => re.test(l)).length })).filter(m => m.n).sort((a, b) => b.n - a.n);
  const line = marks.length ? [marks[0].mark] : [], block = ([['/*', '*/'], ['{-', '-}'], ['(*', '*)'], ['<!--', '-->']] as [string, string][]).find(([a, b]) => text.includes(a) && text.includes(b));
  // An apostrophe is a quote only where it mostly comes in twos.
  const ticks = lines.filter(l => l.includes("'")), paired = ticks.filter(l => l.split("'").length % 2 === 1).length;
  const strings = ['"', ...(ticks.length && paired / ticks.length > 0.8 ? ["'"] : [])].filter(q => !line.includes(q));
  const keyed = lines.filter(l => /^\s*[\w.-]+\s*[:=](?![:=])/.test(l)).length > lines.length * 0.4;
  return { line, block, strings, vars: /\$\{?\w/.test(text), deco: true, namedTypes: true, kw: [], kwCats: SHARED,
    special: [...(line.includes('#') ? [] : [{ kind: 'meta' as const, pattern: '^[ \\t]*#[A-Za-z]\\w*' }]), ...(keyed ? [{ kind: 'key' as const, pattern: '^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*[:=](?![:=]))' }] : []), { kind: 'section', pattern: '^\\[[^\\]\\n]+\\][ \\t]*$' }] };
}

const EXT_LANG: Record<string, string> = {
  sh: 'shell', bash: 'shell', zsh: 'shell', fish: 'shell',
  js: 'js', mjs: 'js', cjs: 'js', ts: 'js', tsx: 'js', jsx: 'js', mts: 'js', cts: 'js',
  vue: 'js', svelte: 'js',
  py: 'py', pyi: 'py', rb: 'py',
  go: 'go', rs: 'rs',
  java: 'cstyle', kt: 'cstyle', swift: 'cstyle', c: 'cstyle', cpp: 'cstyle',
  h: 'cstyle', cs: 'cstyle', php: 'cstyle',
  css: 'css', scss: 'css', less: 'css',
  ini: 'cfg', conf: 'cfg', env: 'cfg',
  gitignore: 'cfg',
  sql: 'sql',
  diff: 'diff', patch: 'diff',
  dockerfile: 'dockerfile', containerfile: 'dockerfile', makefile: 'makefile',
  jsonc: 'jsonc', graphql: 'graphql', gql: 'graphql', proto: 'proto',
  html: 'html', htm: 'html', xml: 'html',
  yaml: 'yaml', yml: 'yaml', toml: 'toml',
  json: 'json', json5: 'json', geojson: 'json', http: 'http', md: 'md', mdx: 'md', markdown: 'md',
};

// Code-fence labels people actually write, mapped to the extension the
// table above knows. Unlisted labels fall through to the label itself.
const FENCE_ALIAS: Record<string, string> = {
  javascript: 'js', typescript: 'ts', node: 'js', python: 'py', python3: 'py', py3: 'py', ruby: 'rb',
  shell: 'sh', shellscript: 'sh', console: 'sh', terminal: 'sh', ps: 'sh', golang: 'go', rust: 'rs',
  kotlin: 'kt', csharp: 'cs', 'c++': 'cpp', 'c#': 'cs', objc: 'c', postgres: 'sql', postgresql: 'sql',
  psql: 'sql', mysql: 'sql', sqlite: 'sql', plpgsql: 'sql', https: 'http', rest: 'http', svg: 'xml',
  docker: 'dockerfile', make: 'makefile', dotenv: 'env', properties: 'ini', cfg: 'ini', patch: 'diff',
};

function reEsc(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// `word` is resolved to keyword-or-plain at match time.
type TokKind = 'cmt' | 'str' | 'var' | 'num' | 'word' | 'deco' | 'regex' | 'tag' | 'key' | 'section' | 'add' | 'del' | 'meta';
interface Rule { kind: TokKind; pattern: string; }   // pattern: a regex fragment, no capture groups

// Ordered rules per language. Order IS the greedy guarantee: comments and
// strings come before `word`/`num`, so a `//` inside a string stays a string —
// the property Prism's `greedy` flag buys, free from single-regex alternation.
// A template string may hold code in ${}, and that code another template
// string; two deep is as far as real code goes.
const TICK_HOLE = (inner: string) => `\\$\\{(?:[^{}\`]|${inner}|\\{(?:[^{}\`]|${inner})*\\})*\\}`;
const TICK_IN = '`(?:\\\\[\\s\\S]|[^`\\\\])*`';
const TICK_BODY = `(?:\\\\[\\s\\S]|${TICK_HOLE('`(?:\\\\[\\s\\S]|' + TICK_HOLE(TICK_IN) + '|[^`\\\\])*`')}|[^\`\\\\])*(?:\`|$)`;

function buildRules(lang: LangDef): Rule[] {
  const rules: Rule[] = [];
  // An unclosed comment runs to the end of the text; `$` would stop it at the end of its line.
  if (lang.block) rules.push({ kind: 'cmt', pattern: `${reEsc(lang.block[0])}[\\s\\S]*?(?:${reEsc(lang.block[1])}|(?![\\s\\S]))` });
  if (lang.line?.length) {
    const starters = lang.line.map(reEsc).join('|');
    rules.push({ kind: 'cmt', pattern: `(?:${starters})[^\\n]*` });
  }
  if (lang.regexLiterals) rules.push({ kind: 'regex', pattern: String.raw`(?:(?<=^)|(?<=[=(,:;!&|?{}\n][ \t]{0,16})|(?<==>[ \t]{0,16})|(?<=\breturn[ \t]{1,16}))/(?![/*])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n\[])+/[dgimsuvy]*` });
  rules.push(...(lang.special ?? []));
  for (const p of lang.strRules ?? []) rules.push({ kind: 'str', pattern: p });
  for (const q of lang.strings ?? []) {
    const body = q === '`' && lang.tickML
      ? TICK_BODY
      : `(?:\\\\.|[^${reEsc(q)}\\\\\\n])*(?:${reEsc(q)}|\\n|$)`;
    rules.push({ kind: 'str', pattern: `${reEsc(q)}${body}` });
  }
  if (lang.vars) rules.push({ kind: 'var', pattern: '\\$\\{[^}\\n]*\\}?|\\$[\\w@#?!*-]+' });
  if (lang.deco) rules.push({ kind: 'deco', pattern: '@[A-Za-z_][\\w.]*' });
  if (!lang.prose) rules.push({ kind: 'num',  pattern: '\\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\\d[\\d_]*(?:\\.\\d[\\d_]*)?(?:[eE][+-]?\\d+)?)\\b' });
  rules.push({ kind: 'word', pattern: '[A-Za-z_$][\\w$]*' });
  return rules;
}

function compile(rules: Rule[]): { re: RegExp; kinds: TokKind[] } {
  const kinds: TokKind[] = [];
  const parts = rules.map((r, i) => { kinds[i] = r.kind; return `(?<g${i}>${r.pattern})`; });
  return { re: new RegExp(parts.join('|'), 'gm'), kinds };
}

const KIND_CLASS: Partial<Record<TokKind, string>> = {
  cmt: 'tok-cmt', str: 'tok-str', var: 'tok-var', num: 'tok-num', deco: 'tok-deco',
  regex: 'tok-regex', tag: 'tok-type', key: 'tok-key', section: 'tok-section',
  add: 'tok-add', del: 'tok-del', meta: 'tok-cmt',
};

/**
 * Highlight source text into HTML spans (tok-cmt / tok-str / tok-kw /
 * tok-num / tok-var). Unknown extensions come back as escaped plain text.
 */
export function highlightCode(src: string, ext: string): string {
  const key = ext.toLowerCase();
  const langKey = EXT_LANG[FENCE_ALIAS[key] ?? key] ?? 'plain';
  const lang = LANGS[langKey];
  if (langKey === 'plain') return esc(src);
  // A page's style and script blocks are their own languages.
  if (langKey === 'html') {
    const embedded = /(<(style|script)\b[^>]*>)([\s\S]*?)(<\/\2\s*>)/gi;
    if (embedded.test(src)) {
      embedded.lastIndex = 0;
      let html = '', from = 0;
      for (const m of src.matchAll(embedded)) {
        html += highlightMarkup(src.slice(from, m.index) + m[1], lang);
        html += highlightCode(m[3], m[2].toLowerCase() === 'style' ? 'css' : 'js');
        html += highlightMarkup(m[4], lang);
        from = m.index + m[0].length;
      }
      return html + highlightMarkup(src.slice(from), lang);
    }
  }
  return highlightMarkup(src, lang);
}

function highlightMarkup(src: string, lang: LangDef): string {
  const wmap = wordClasses(lang);
  const { re, kinds } = compile(buildRules(lang));
  let out = '';
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src)) !== null) {
    out += esc(src.slice(last, m.index));
    last = m.index + m[0].length;
    const g = m.groups ?? {};
    let kind: TokKind | undefined;
    for (let i = 0; i < kinds.length; i++) if (g[`g${i}`] !== undefined) { kind = kinds[i]; break; }
    const text = esc(m[0]);
    if (kind === 'word') {
      const before = src.slice(Math.max(0, m.index - 32), m.index);
      const declaration = /\b(?:function|def|func|fn)\s+$/.test(before);
      const call = /^\s*\(/.test(src.slice(last, last + 12));
      const type = lang.namedTypes && /^[A-Z]/.test(m[0]) && /(?:\bnew|\bextends|\bimplements|[:<,])\s*$/.test(before);
      const cls = wmap.get(lang.caseless ? m[0].toLowerCase() : m[0]) ?? (declaration || call ? 'tok-fn' : type ? 'tok-type' : undefined);
      out += cls ? `<span class="${cls}">${text}</span>` : text;
    }
    else if (kind)         out += `<span class="${KIND_CLASS[kind]}">${text}</span>`;
    else                   out += text;
    if (m[0].length === 0) re.lastIndex++;   // safety: never stall on a zero-width match
  }
  out += esc(src.slice(last));
  return out;
}

/** One coloured piece of a source file, by kind, where it starts and what it says; plain text between pieces is left out. */
export interface CodeToken { kind: TokKind; at: number; text: string }
/** A source file's pieces as the highlighter reads them, so other readers agree with it on what is a comment or a string. */
export function* codeTokens(src: string, ext: string): Generator<CodeToken> {
  const { re, kinds } = compile(buildRules(LANGS[EXT_LANG[ext.toLowerCase()] ?? 'plain']));
  for (let m = re.exec(src); m; m = re.exec(src)) {
    const g = m.groups ?? {};
    for (let i = 0; i < kinds.length; i++) if (g[`g${i}`] !== undefined) { yield { kind: kinds[i], at: m.index, text: m[0] }; break; }
    if (!m[0].length) re.lastIndex++;
  }
}

const CODE_BLOCK = 200;

/** Full code-view HTML: line-number gutter + highlighted <pre>. */
export function renderCode(src: string, ext: string): string {
  let truncNote = '';
  if (src.length > RENDER_CAPS.codeChars) {
    src = src.slice(0, RENDER_CAPS.codeChars);
    truncNote = `<div class="notice fe-ql-note">Showing first ${RENDER_CAPS.codeChars.toLocaleString()} characters. Open the raw file for the rest.</div>`;
  }
  // One row per line, number beside text, so a wrapped line keeps one number
  // (wrapping is a setting: #fe[data-wrap="on"]).
  // Lines come in blocks the browser skips laying out while they are off
  // screen, so a long file scrolls as lightly as a short one.
  const own = !ext || CODE_EXTS.has(ext) || ext in EXT_LANG;
  const rows = splitHighlighted(own ? highlightCode(src, ext) : highlightMarkup(src, guessLang(src)));
  const gut = String(rows.length).length + 1;
  const blocks: string[] = [];
  for (let s = 0; s < rows.length; s += CODE_BLOCK) {
    const part = rows.slice(s, s + CODE_BLOCK).map((r, i) =>
      `<div class="fe-cl"><span class="fe-cl-n">${s + i + 1}</span><span class="fe-cl-t">${r || ' '}</span></div>`).join('');
    blocks.push(`<div class="fe-cl-blk" style="--n:${Math.min(CODE_BLOCK, rows.length - s)}">${part}</div>`);
  }
  return `${truncNote}<div class="fe-code-wrap" style="--gut:${gut}ch"><div class="fe-code">${blocks.join('')}</div></div>`;
}

// Split highlighted HTML into one string per source line, closing the open
// token spans at each line end and reopening them on the next line.
export function splitHighlighted(html: string): string[] {
  const out: string[] = [];
  const open: string[] = [];
  let line = '';
  const re = /<span[^>]*>|<\/span>|\n|[^<\n]+|</g;
  for (const m of html.match(re) ?? []) {
    if (m === '\n') { out.push(line + '</span>'.repeat(open.length)); line = open.join(''); }
    else if (m.startsWith('<span')) { open.push(m); line += m; }
    else if (m === '</span>') { open.pop(); line += m; }
    else line += m;
  }
  out.push(line);
  return out;
}

// ── Delimiter-separated values (.tsv / .csv) ────────────────────────

/** Parse TSV/CSV into rows of cells. Quote-aware ("" escapes, embedded newlines). */
export function parseDSV(text: string, delim: '\t' | ','): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQ) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; }
        else inQ = false;
      } else cell += ch;
    } else if (ch === '"' && cell === '') {
      inQ = true;
    } else if (ch === delim) {
      row.push(cell); cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      rows.push(row); row = [];
    } else cell += ch;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  // Drop a trailing fully-empty row (file ends with newline)
  if (rows.length && rows[rows.length - 1].every(c => c === '')) rows.pop();
  return rows;
}

/** Column indexes whose non-empty values are overwhelmingly numeric. */
export function numericCols(rows: string[][]): Set<number> {
  const out = new Set<number>();
  if (rows.length < 2) return out;
  const width = rows[0].length;
  for (let c = 0; c < width; c++) {
    let seen = 0, num = 0;
    for (let r = 1; r < Math.min(rows.length, 200); r++) {
      const v = (rows[r][c] ?? '').trim();
      if (!v) continue;
      seen++;
      if (/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(v.replace(/,/g, ''))) num++;
    }
    if (seen > 0 && num / seen > 0.8) out.add(c);
  }
  return out;
}

export interface DSVTable { head: string[]; rows: string[][]; num: Set<number> }
/** A .tsv or .csv ready to draw and sort: its header, its rows and which columns hold numbers. Null when it has no row. */
export function readTable(text: string, ext: string): DSVTable | null {
  const all = parseDSV(text, ext === 'tsv' ? '\t' : ',');
  return all.length ? { head: all[0], rows: all.slice(1), num: numericCols(all) } : null;
}

/** Sort data rows (header excluded by caller) on one column. */
export function sortDSVRows(rows: string[][], col: number, dir: 'asc' | 'desc', numeric: boolean): string[][] {
  const sorted = [...rows].sort((a, b) => {
    const va = (a[col] ?? '').trim(), vb = (b[col] ?? '').trim();
    const cmp = numeric
      ? (parseFloat(va.replace(/,/g, '')) || 0) - (parseFloat(vb.replace(/,/g, '')) || 0)
      : va.localeCompare(vb);
    return dir === 'asc' ? cmp : -cmp;
  });
  return sorted;
}

export function renderDSVTable(header: string[], dataRows: string[][], numCols: Set<number>, sort?: { col: number; dir: 'asc' | 'desc' }): string {
  let truncNote = '';
  let rows = dataRows;
  if (rows.length > RENDER_CAPS.tableRows) {
    rows = rows.slice(0, RENDER_CAPS.tableRows);
    truncNote = `<div class="notice fe-ql-note">Showing first ${RENDER_CAPS.tableRows.toLocaleString()} of ${dataRows.length.toLocaleString()} rows.</div>`;
  }
  // A row longer than the header still shows every cell, under a numbered
  // column, rather than silently losing the extra ones.
  const width = rows.reduce((w, r) => Math.max(w, r.length), header.length);
  const cols = Array.from({ length: width }, (_, i) => header[i] ?? `(${i + 1})`);
  const ths = cols.map((h, i) => {
    const arrow = sort?.col === i ? (sort.dir === 'asc' ? ' ↑' : ' ↓') : '';
    return `<th data-col="${i}" class="${numCols.has(i) ? 'num' : ''}${sort?.col === i ? ' sorted' : ''}" title="Click to sort">${esc(h)}${arrow}${COL_HANDLE}</th>`;
  }).join('');
  const trs = rows.map(r =>
    `<tr>${cols.map((_, i) => `<td class="${numCols.has(i) ? 'num' : ''}"${/\n./.test(r[i] ?? '') ? ' data-lines' : ''}>${esc(r[i] ?? '')}</td>`).join('')}</tr>`
  ).join('');
  return `${truncNote}<table class="fe-ql-table fe-rz"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
}

// ── JSON / JSONL ────────────────────────────────────────────────────

function jsonLeaf(v: unknown): string {
  if (v === null) return `<span class="tok-lit">null</span>`;
  switch (typeof v) {
    case 'string': {
      const s = v.length > 500 ? v.slice(0, 500) + '…' : v;
      return `<span class="tok-str">"${esc(s)}"</span>`;
    }
    case 'number':  return `<span class="tok-num">${v}</span>`;
    case 'boolean': return `<span class="tok-lit">${v}</span>`;
    default:        return esc(String(v));
  }
}

function jsonNode(key: string | null, v: unknown, depth: number, budget: { n: number }): string {
  if (budget.n-- <= 0) return `<div class="fe-jt-row">…</div>`;
  const keyHtml = key !== null ? `<span class="fe-jt-key">${esc(key)}</span><span class="fe-jt-colon">: </span>` : '';
  if (v !== null && typeof v === 'object') {
    const isArr = Array.isArray(v);
    const entries = isArr ? (v as unknown[]).map((x, i) => [String(i), x] as const)
                          : Object.entries(v as Record<string, unknown>);
    const badge = isArr ? `[${entries.length}]` : `{${entries.length}}`;
    if (!entries.length) return `<div class="fe-jt-row">${keyHtml}<span class="fe-jt-badge">${isArr ? '[]' : '{}'}</span></div>`;
    const open = depth < 2 ? ' open' : '';
    return `<details class="fe-jt"${open}><summary>${DISCLOSE}${keyHtml}<span class="fe-jt-badge">${badge}</span></summary><div class="fe-jt-kids">${
      entries.map(([k, x]) => jsonNode(k, x, depth + 1, budget)).join('')
    }</div></details>`;
  }
  return `<div class="fe-jt-row">${keyHtml}${jsonLeaf(v)}</div>`;
}

export function renderJsonTree(text: string): string {
  let v: unknown;
  try { v = JSON.parse(text); }
  catch (err) {
    // Comments and trailing commas (tsconfig, VS Code settings) still read as JSON text.
    return `<div class="notice fe-ql-note">Not strict JSON, shown as text: ${esc(detailOf(err))}</div>${renderCode(text, 'jsonc')}`;
  }
  return `<div class="fe-jt-root">${jsonNode(null, v, 0, { n: RENDER_CAPS.treeNodes })}</div>`;
}

/** A parsed value (from JSON or YAML) as the same foldable tree. */
export function renderValueTree(v: unknown): string {
  return `<div class="fe-jt-root">${jsonNode(null, v, 0, { n: RENDER_CAPS.treeNodes })}</div>`;
}

/** One collapsible row per JSONL line; malformed lines render raw with a badge. */
export function renderJsonl(text: string): string {
  // Each record keeps its line number in the file, blank lines included,
  // so "line 6" here is line 6 in an editor.
  const lines = text.split('\n').map((l, i) => ({ l, n: i + 1 })).filter(x => x.l.trim() !== '');
  let truncNote = '';
  let shown = lines;
  if (lines.length > RENDER_CAPS.jsonlLines) {
    shown = lines.slice(0, RENDER_CAPS.jsonlLines);
    truncNote = `<div class="notice fe-ql-note">Showing first ${RENDER_CAPS.jsonlLines.toLocaleString()} of ${lines.length.toLocaleString()} lines.</div>`;
  }
  const body = shown.map(({ l: line, n }) => {
    try {
      const v = JSON.parse(line);
      const compact = JSON.stringify(v);
      const preview = compact.length > 140 ? compact.slice(0, 140) + '…' : compact;
      return `<details class="fe-jl-line"><summary>${DISCLOSE}<span class="fe-jl-n">${n}</span><span class="fe-jl-prev">${esc(preview)}</span></summary><div class="fe-jt-kids">${jsonNode(null, v, 1, { n: 2000 })}</div></details>`;
    } catch {
      return `<div class="fe-jl-line bad"><span class="fe-jl-n">${n}</span><span class="fe-jl-err">not JSON</span><span class="fe-jl-prev">${esc(line.slice(0, 200))}</span></div>`;
    }
  }).join('');
  return `${truncNote}<div class="fe-jl-root">${body}</div>`;
}
