// What a code file defines, imports and uses, read by name from its text:
// enough to answer "where does this come from" for TypeScript, JavaScript and
// Python without a compiler. Comments and strings are blanked out first with
// the highlighter's own rules, so a name in a comment is never a definition.
// What it can and cannot tell: docs/plan/symbol-lookup.md.
import { codeTokens } from './renderers';

export type SymbolKind = 'function' | 'class' | 'interface' | 'type' | 'enum' | 'const' | 'method' | 'field' | 'param' | 'local';
export interface Def {
  name: string; kind: SymbolKind;
  /** Where the name sits: offset in the text, and its line from 1. */
  at: number; line: number;
  /** The stretch of text this name is good for; the whole file for a top-level one. */
  from: number; to: number;
  /** The class or interface a member belongs to. */
  owner?: string;
  /** Not inside any block. */
  top: boolean;
}
/** `orig` is the name in the other file: `default`, `*` for all of it, or its own name. */
export interface Import { name: string; orig: string; module: string; at: number; line: number }
export interface Scan { defs: Def[]; imports: Import[]; reexports: { name: string; orig: string; module: string }[]; exportedAs: Record<string, string>; words: { name: string; at: number; line: number }[] }

const JS = new Set(['ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs', 'mts', 'cts']);
export const codeLang = (ext: string): 'js' | 'py' | null => (JS.has(ext) ? 'js' : ext === 'py' || ext === 'pyi' ? 'py' : null);

const NAME = '[A-Za-z_$][\\w$]*';
const JS_WORDS = new Set('const let var function return if else for while do switch case break continue new class extends super this typeof instanceof in of import export from default async await yield try catch finally throw delete void null undefined true false interface type enum implements private public protected readonly static namespace declare as is keyof never unknown any string number boolean object symbol get set satisfies infer abstract override'.split(' '));
// What can never name a member, unlike "of", "get" or "type".
const JS_FIRM = new Set('const let var function return if else for while do switch case break continue new class extends super this typeof instanceof in import export default await yield try catch finally throw delete void null undefined true false constructor'.split(' '));
const PY_WORDS = new Set('def class return if elif else for while break continue pass import from as with lambda try except finally raise yield global nonlocal assert del in is not and or None True False async await self cls print'.split(' '));
/** Words of the language itself, which have no definition to look up. */
export const isReserved = (w: string, lang: 'js' | 'py') => (lang === 'js' ? JS_WORDS : PY_WORDS).has(w);

/** The text with comments and strings turned to spaces, the same length, so every offset still holds. */
function blank(src: string, ext: string): { code: string; words: { name: string; at: number }[] } {
  const words: { name: string; at: number }[] = [];
  let code = '', last = 0;
  const gap = (s: string) => s.replace(/[^\n]/g, ' ');
  for (const t of codeTokens(src, ext)) {
    code += src.slice(last, t.at);
    last = t.at + t.text.length;
    if (t.kind === 'cmt' || t.kind === 'str' || t.kind === 'regex') {
      code += gap(t.text);
      // What a template string puts in is code.
      if (t.text[0] === '`') for (const h of holes(t.text)) for (const w of blank(h.code, ext).words) words.push({ name: w.name, at: t.at + h.at + w.at });
    } else {
      code += t.text;
      if (t.kind === 'word') words.push({ name: t.text, at: t.at });
      else if (t.kind === 'deco') words.push({ name: t.text.slice(1).split('.')[0], at: t.at + 1 });
    }
  }
  return { code: code + src.slice(last), words };
}

/** The code inside a template string's `${}`, and where it starts. */
function holes(text: string): { code: string; at: number }[] {
  const out: { code: string; at: number }[] = [];
  for (let i = text.indexOf('${'); i >= 0; i = text.indexOf('${', i)) {
    const at = i + 2;
    let depth = 1, k = at;
    // A nested template's own braces pair up too, so counting them is enough.
    for (; k < text.length && depth; k++) { if (text[k] === '{') depth++; else if (text[k] === '}') depth--; }
    out.push({ code: text.slice(at, k - 1), at });
    i = k;
  }
  return out;
}

const lineFinder = (src: string) => {
  const starts = [0];
  for (let i = src.indexOf('\n'); i >= 0; i = src.indexOf('\n', i + 1)) starts.push(i + 1);
  return (at: number) => {
    let lo = 0, hi = starts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= at) lo = mid; else hi = mid - 1; }
    return lo + 1;
  };
};

/** Names a binding pattern makes: `a`, `...rest`, `{ a, b: c = 1, ...d }`, `[x, y]`, each with a type after it or not. */
function bound(code: string, from: number, to: number): { name: string; at: number }[] {
  const out: { name: string; at: number }[] = [];
  let depth = 0, start = from;
  const part = (s: number, e: number) => {
    const text = code.slice(s, e);
    const open = /^\s*(?:(?:public|private|protected|readonly|override)\s+)*(\.\.\.)?\s*([{[])/.exec(text);
    if (open) {
      const at = s + open[0].length;
      let d = 1, i = at;
      for (; i < e && d; i++) { if ('{[('.includes(code[i])) d++; else if ('}])'.includes(code[i])) d--; }
      for (const b of bound(code, at, i - 1)) out.push(b);
      return;
    }
    // In an object pattern "a: b" binds b; in a parameter list it is a type, and the caller passes those one by one.
    const renamed = pattern ? /^\s*[\w$]+\s*:\s*([\s\S]*)$/.exec(text) : null;
    if (renamed) { part(e - renamed[1].length, e); return; }
    const m = new RegExp(`^\\s*(?:(?:public|private|protected|readonly|override)\\s+)*(?:\\.\\.\\.|\\*{1,2})?\\s*(${NAME})`).exec(text);
    if (m) out.push({ name: m[1], at: s + m[0].length - m[1].length });
  };
  const pattern = from > 0 && /[{[]/.test(code[from - 1]);
  for (let i = from; i < to; i++) {
    const c = code[i];
    if ('([{<'.includes(c)) depth++;
    else if (')]}'.includes(c) || (c === '>' && code[i - 1] !== '=')) depth = Math.max(0, depth - 1);
    else if (c === ',' && !depth) { part(start, i); start = i + 1; }
  }
  if (code.slice(start, to).trim()) part(start, to);
  return out;
}

function scanJs(src: string, ext: string): Scan {
  const { code, words } = blank(src, ext);
  const lineAt = lineFinder(src);
  // Every pair of brackets, so a name can be held to the block it is in.
  const pairs: { open: number; close: number; ch: string }[] = [];
  const closeOf = new Map<number, number>();
  const stack: number[] = [];
  for (let i = 0; i < code.length; i++) {
    const c = code[i];
    if (c === '{' || c === '(' || c === '[') stack.push(i);
    else if ((c === '}' || c === ')' || c === ']') && stack.length) { const o = stack.pop()!; pairs.push({ open: o, close: i, ch: code[o] }); closeOf.set(o, i); }
  }
  for (const o of stack) { pairs.push({ open: o, close: code.length, ch: code[o] }); closeOf.set(o, code.length); }
  const blocks = pairs.filter(p => p.ch === '{').sort((a, b) => a.open - b.open);
  const blockOf = (at: number) => { let best: { open: number; close: number } | null = null; for (const b of blocks) { if (b.open >= at) break; if (b.close > at) best = b; } return best; };

  const defs: Def[] = [];
  const seen = new Set<string>();
  const add = (name: string, kind: SymbolKind, at: number, o: Partial<Def> = {}) => {
    if (!name || (o.owner ? JS_FIRM : JS_WORDS).has(name) || seen.has(`${at}`)) return;
    seen.add(`${at}`);
    const b = o.from === undefined ? blockOf(at) : null;
    defs.push({ name, kind, at, line: lineAt(at), from: b?.open ?? 0, to: b?.close ?? src.length, top: !b, ...o });
  };
  const each = (re: string, fn: (m: RegExpMatchArray, at: number) => void) => { for (const m of code.matchAll(new RegExp(re, 'g'))) fn(m, m.index); };
  const tail = (m: RegExpMatchArray, at: number, g: string) => at + m[0].lastIndexOf(g);

  each(`\\bfunction\\s*\\*?\\s*(${NAME})`, (m, at) => add(m[1], 'function', tail(m, at, m[1])));
  const bodies: { name: string; open: number; close: number; type: boolean }[] = [];
  each(`(?<![.\\w$])(class|interface|enum|namespace)\\s+(${NAME})(?=[\\s<{])`, (m, at) => {
    const name = tail(m, at, m[2]);
    add(m[2], m[1] === 'namespace' ? 'class' : m[1] as SymbolKind, name);
    const open = code.indexOf('{', name);
    if (open >= 0 && m[1] !== 'namespace') bodies.push({ name: m[2], open, close: closeOf.get(open) ?? code.length, type: m[1] !== 'class' });
  });
  each(`(?<![.\\w$])type\\s+(${NAME})\\s*(?:<[^=;]*>)?\\s*=`, (m, at) => {
    add(m[1], 'type', at + m[0].indexOf(m[1], 4));
    const open = /^\s*\{/.exec(code.slice(at + m[0].length));
    if (open) { const o = at + m[0].length + open[0].length - 1; bodies.push({ name: m[1], open: o, close: closeOf.get(o) ?? code.length, type: true }); }
  });
  each(`(?<![.\\w$])(?:const|let|var)\\s+(?!enum\\b)(?:(${NAME})|([{[]))`, (m, at) => {
    if (m[2]) {
      const open = at + m[0].length - 1;
      for (const b of bound(code, open + 1, closeOf.get(open) ?? open)) add(b.name, blockOf(b.at)?.open === open ? 'const' : 'local', b.at, scopeAround(open));
      return;
    }
    const name = tail(m, at, m[1]), rest = code.slice(name + m[1].length, name + m[1].length + 400);
    const fn = /^\s*(?::[^=]*(?:=>[^=]*)?)?=\s*(?:async\s*)?(?:function\b|[\w$]+\s*=>|(?:<[^>]*>\s*)?\()/.test(rest);
    const arrow = fn && isArrow(name + m[1].length);
    add(m[1], arrow ? 'function' : blockOf(at) ? 'local' : 'const', name);
    // More names after a comma, as in "let a = 1, b = 2".
    for (let i = name + m[1].length; i < code.length && code[i] !== ';' && code[i] !== '\n'; i++) {
      if (closeOf.has(i)) { i = closeOf.get(i)!; continue; }
      const more = code[i] === ',' ? new RegExp(`^,\\s*(${NAME})\\s*(?=[=,:;\\n]|$)`).exec(code.slice(i, i + 120)) : null;
      if (more) add(more[1], blockOf(at) ? 'local' : 'const', i + more[0].indexOf(more[1]));
    }
  });
  function scopeAround(at: number): Partial<Def> { const b = blockOf(at); return { from: b?.open ?? 0, to: b?.close ?? src.length, top: !b }; }
  // "= (a, b) =>" is a function; "= (a + b) * 2" is not.
  function isArrow(at: number): boolean {
    const eq = code.indexOf('=', at), open = code.indexOf('(', eq);
    const text = code.slice(eq, eq + 120);
    if (/^=\s*(?:async\s*)?(?:function\b|[\w$]+\s*=>)/.test(text)) return true;
    const close = closeOf.get(open);
    return close !== undefined && /^\)\s*(?::[^=;]+)?=>/.test(code.slice(close, close + 200));
  }

  // Members of classes, interfaces and object types sit one level inside.
  for (const b of bodies) {
    const inside = code.slice(b.open + 1, b.close);
    for (const m of inside.matchAll(new RegExp(`(?<=^|[;,{}\\n])[ \\t]*(?:(?:public|private|protected|readonly|static|async|override|abstract|declare|get|set)\\s+|\\*\\s*)*(#?${NAME})\\s*[?!]?\\s*(<[^(){}]*>)?\\s*([(:=,;]|$|(?=\\n|\\}))`, 'g'))) {
      const at = b.open + 1 + m.index + m[0].indexOf(m[1], m[0].length - m[0].trimStart().length);
      const own = blockOf(at);
      if (own?.open !== b.open || pairs.some(p => p.ch === '(' && p.open < at && p.close > at && p.open > b.open)) continue;
      add(m[1], m[3] === '(' ? 'method' : 'field', at, { from: 0, to: src.length, top: false, owner: b.name });
    }
  }
  // Where the body starts after a parameter list, past any return type; -1 when there is none.
  function bodyAfter(i: number): number {
    const skip = () => { while (/\s/.test(code[i] ?? '')) i++; };
    skip();
    if (code[i] === ':') {
      // A brace right after one of these opens an object type; any other opens the body.
      let last = ':';
      for (i++; i < code.length; i++) {
        const c = code[i];
        if (/\s/.test(c)) continue;
        if (c === ';' || c === ')' || c === ']' || c === '}') return -1;
        if (c === '=' && code[i + 1] === '>') break;
        if (c === '=') return -1;
        if (c === '{' && !/[:|&<,([]/.test(last)) break;
        if ((c === '{' || c === '(' || c === '[') && closeOf.has(i)) { i = closeOf.get(i)!; last = 'x'; continue; }
        last = c;
      }
    }
    return code[i] === '{' ? i + 1 : code[i] === '=' && code[i + 1] === '>' ? i + 2 : -1;
  }
  // Type parameters hold for what they belong to.
  each(`(?<![.\\w$])(?:function\\s*\\*?|class|interface|type)\\s+${NAME}\\s*<`, (m, at) => {
    const open = at + m[0].length;
    let d = 1, i = open;
    for (; i < code.length && d; i++) { if (code[i] === '<') d++; else if (code[i] === '>' && code[i - 1] !== '=') d--; }
    const brace = code.indexOf('{', i), semi = code.indexOf(';', i);
    const to = brace >= 0 && (semi < 0 || brace < semi) ? closeOf.get(brace) ?? src.length : semi >= 0 ? semi : src.length;
    for (const b of bound(code, open, i - 1)) add(b.name, 'type', b.at, { from: at, to, top: false });
  });
  // Parameters: the brackets of anything followed by a body or an arrow.
  for (const p of pairs) {
    if (p.ch !== '(') continue;
    const before = code.slice(Math.max(0, p.open - 24), p.open);
    if (/\b(?:if|for|while|switch|with)\s*$/.test(before)) continue;
    const at = bodyAfter(p.close + 1);
    if (at < 0) continue;
    let end: number;
    if (code[at - 1] === '{') end = closeOf.get(at - 1) ?? src.length;
    else { const o = /^\s*\{/.exec(code.slice(at)); end = o ? closeOf.get(at + o[0].length - 1) ?? src.length : pairs.filter(x => x.open < p.open && x.close > p.close).sort((x, y) => y.open - x.open)[0]?.close ?? src.length; }
    const params = bound(code, p.open + 1, p.close);
    for (const b of params) add(b.name, 'param', b.at, { from: p.open, to: end, top: false });
  }
  each(`(?<![.\\w$])(${NAME})\\s*=>`, (m, at) => { const nl = blockOf(at)?.close ?? src.length; add(m[1], 'param', at, { from: at, to: nl, top: false }); });

  const imports: Import[] = [], reexports: Scan['reexports'] = [], exportedAs: Record<string, string> = {};
  const quoted = (at: number) => /^\s*(["'`])(.*?)\1/.exec(src.slice(at, at + 300))?.[2];
  const list = (text: string, at: number, fn: (orig: string, name: string, at: number) => void) => {
    for (const m of text.matchAll(new RegExp(`(?:\\btype\\s+)?(${NAME})(?:\\s*(?:as|:)\\s*(${NAME}))?`, 'g'))) { const name = m[2] ?? m[1]; fn(m[1], name, at + m.index + m[0].lastIndexOf(name)); }
  };
  each(`(?<![.\\w$])import\\s+(?:type\\s+)?(?:(${NAME})\\s*,?\\s*)?(?:\\{([^}]*)\\}|\\*\\s*as\\s+(${NAME}))?\\s*from(?=\\s)`, (m, at) => {
    const module = quoted(at + m[0].length);
    if (!module) return;
    const put = (orig: string, name: string, pos: number) => imports.push({ name, orig, module, at: pos, line: lineAt(pos) });
    if (m[1]) put('default', m[1], at + m[0].indexOf(m[1], 7));
    if (m[2] !== undefined) list(m[2], at + m[0].indexOf('{') + 1, put);
    if (m[3]) put('*', m[3], at + m[0].lastIndexOf(m[3], m[0].lastIndexOf('from') - 1));
  });
  each(`(?:const|let|var)\\s+(?:(${NAME})|\\{([^}]*)\\})\\s*=\\s*(?:await\\s+)?(?:require|import)\\s*\\(`, (m, at) => {
    const module = quoted(at + m[0].length);
    if (!module) return;
    const put = (orig: string, name: string, pos: number) => imports.push({ name, orig, module, at: pos, line: lineAt(pos) });
    if (m[1]) put('*', m[1], at + m[0].indexOf(m[1], 4)); else list(m[2], at + m[0].indexOf('{') + 1, put);
  });
  each(`(?<![.\\w$])export\\s+(?:type\\s+)?(?:\\{([^}]*)\\}|\\*(?:\\s*as\\s+(${NAME}))?)(\\s*from(?=\\s))?`, (m, at) => {
    const module = m[3] ? quoted(at + m[0].length) : undefined;
    if (m[1] === undefined) { if (module) reexports.push({ name: m[2] ?? '*', orig: '*', module }); return; }
    list(m[1], 0, (orig, name) => { if (module) reexports.push({ name, orig, module }); else exportedAs[name] = orig; });
  });
  each(`(?<![.\\w$])export\\s+default\\s+(?:(?:async\\s+)?function\\s*\\*?\\s*|(?:abstract\\s+)?class\\s+)?(${NAME})`, m => { if (!JS_WORDS.has(m[1])) exportedAs.default = m[1]; });
  each(`(?<![.\\w$])export\\s*=\\s*(${NAME})`, m => { exportedAs.default = m[1]; });
  const importAt = new Set(imports.map(i => i.at));
  return { defs: defs.filter(d => !importAt.has(d.at)).sort((a, b) => a.at - b.at), imports, reexports, exportedAs, words: words.sort((a, b) => a.at - b.at).map(w => ({ ...w, line: lineAt(w.at) })) };
}

function scanPy(src: string, ext: string): Scan {
  const { code, words } = blank(src, ext);
  const lineAt = lineFinder(src);
  const defs: Def[] = [];
  const lines = code.split('\n');
  const starts: number[] = [];
  let pos = 0;
  for (const l of lines) { starts.push(pos); pos += l.length + 1; }
  const indent = (l: string) => /^[ \t]*/.exec(l)![0].replace(/\t/g, '    ').length;
  // Blocks by indentation: the owner of a line is the nearest def or class above it and to its left.
  const open: { indent: number; at: number; kind: 'def' | 'class'; name: string; i: number }[] = [];
  const endOf = (i: number, ind: number) => { for (let k = i + 1; k < lines.length; k++) if (lines[k].trim() && indent(lines[k]) <= ind && !/^\s*[)\]}]/.test(lines[k])) return starts[k]; return src.length; };
  const known = new Map<string, Set<string>>();
  const add = (name: string, kind: SymbolKind, at: number, o: Partial<Def> = {}) => {
    if (PY_WORDS.has(name)) return;
    const b = open[open.length - 1];
    defs.push({ name, kind, at, line: lineAt(at), from: b && b.kind === 'def' ? b.at : 0, to: b && b.kind === 'def' ? endOf(b.i, b.indent) : src.length, top: !b, ...(b?.kind === 'class' ? { owner: b.name } : {}), ...o });
  };
  let depth = 0;
  lines.forEach((l, i) => {
    const cont = depth > 0;
    for (const c of l) { if ('([{'.includes(c)) depth++; else if (')]}'.includes(c)) depth = Math.max(0, depth - 1); }
    if (cont || !l.trim()) return;
    const ind = indent(l);
    while (open.length && open[open.length - 1].indent >= ind) open.pop();
    const b = open[open.length - 1];
    const d = /^(\s*(?:async\s+)?(def|class)\s+)([A-Za-z_]\w*)/.exec(l);
    if (d) {
      const at = starts[i] + d[1].length;
      add(d[3], d[2] === 'class' ? 'class' : b?.kind === 'class' ? 'method' : 'function', at);
      open.push({ indent: ind, at, kind: d[2] as 'def' | 'class', name: d[3], i });
      if (d[2] === 'def') {
        const p = code.indexOf('(', at);
        let e = p, n = 0;
        for (; e < code.length; e++) { if ('([{'.includes(code[e])) n++; else if (')]}'.includes(code[e]) && !--n) break; }
        for (const x of bound(code, p + 1, e)) add(x.name, 'param', x.at, { owner: undefined });
      }
      return;
    }
    const scope = b?.kind === 'def' ? `${b.at}` : b?.name ?? '';
    const once = (name: string, at: number, kind: SymbolKind) => {
      const had = known.get(scope) ?? new Set();
      if (had.has(name)) return;
      had.add(name); known.set(scope, had);
      add(name, kind, at);
    };
    const kind: SymbolKind = b?.kind === 'class' ? 'field' : b ? 'local' : 'const';
    const as = /^(\s*)([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)\s*(?::[^=]+)?=(?!=)/.exec(l) ?? /^(\s*)([A-Za-z_]\w*)\s*:\s*[^=]+$/.exec(b?.kind === 'class' ? l : '');
    if (as) for (const m of as[2].matchAll(/[A-Za-z_]\w*/g)) once(m[0], starts[i] + as[1].length + m.index, kind);
    const loop = /^(\s*(?:async\s+)?for\s+)([\w\s,()]+?)\s+in\b/.exec(l);
    if (loop) for (const m of loop[2].matchAll(/[A-Za-z_]\w*/g)) once(m[0], starts[i] + loop[1].length + m.index, 'local');
    for (const m of l.matchAll(/\bas\s+([A-Za-z_]\w*)/g)) if (!/^\s*(?:from|import)\b/.test(l)) once(m[1], starts[i] + m.index + m[0].length - m[1].length, 'local');
    const own = /^\s*self\.([A-Za-z_]\w*)\s*(?::[^=]+)?=(?!=)/.exec(l);
    const cls = own && [...open].reverse().find(o => o.kind === 'class');
    if (own && cls && !defs.some(x => x.owner === cls.name && x.name === own[1])) defs.push({ name: own[1], kind: 'field', at: starts[i] + l.indexOf(own[1], l.indexOf('self.') + 5), line: i + 1, from: 0, to: src.length, owner: cls.name, top: false });
  });
  // Names a lambda or a comprehension makes hold inside it: the brackets around it, or the rest of its line.
  const brackets: [number, number][] = [], up: number[] = [];
  for (let i = 0; i < code.length; i++) { if ('([{'.includes(code[i])) up.push(i); else if (')]}'.includes(code[i]) && up.length) brackets.push([up.pop()!, i]); }
  const around = (at: number) => brackets.filter(([o, c]) => o < at && c > at).sort((a, b) => b[0] - a[0])[0];
  const inner = (name: string, at: number, kind: SymbolKind, from: number) => {
    if (PY_WORDS.has(name)) return;
    const b = around(from), nl = code.indexOf('\n', at);
    defs.push({ name, kind, at, line: lineAt(at), from: b ? b[0] : from, to: b ? b[1] : nl < 0 ? src.length : nl, top: false });
  };
  for (const m of code.matchAll(/\blambda\b([^:\n]*):/g)) for (const b of bound(code, m.index + 6, m.index + 6 + m[1].length)) inner(b.name, b.at, 'param', m.index);
  for (const m of code.matchAll(/\bfor\s+([\w\s,()*]+?)\s+in\b/g)) if (around(m.index)) for (const x of m[1].matchAll(/[A-Za-z_]\w*/g)) inner(x[0], m.index + m[0].indexOf(m[1], 3) + x.index, 'local', m.index);

  const imports: Import[] = [];
  for (const m of code.matchAll(/^[ \t]*from[ \t]+([.\w]+)[ \t]+import[ \t]+(?:\(([^)]*)\)|([^\n]*))/gm)) {
    const text = m[2] ?? m[3] ?? '', at = m.index + m[0].length - text.length - (m[2] !== undefined ? 1 : 0);
    for (const x of text.matchAll(/([A-Za-z_]\w*|\*)(?:\s+as\s+([A-Za-z_]\w*))?/g)) { const name = x[2] ?? x[1], p = at + x.index + x[0].lastIndexOf(name); imports.push({ name, orig: x[1], module: m[1], at: p, line: lineAt(p) }); }
  }
  for (const m of code.matchAll(/^[ \t]*import[ \t]+([^\n]+)/gm)) {
    const at = m.index + m[0].length - m[1].length;
    for (const x of m[1].matchAll(/([A-Za-z_][\w.]*)(?:\s+as\s+([A-Za-z_]\w*))?/g)) { const name = x[2] ?? x[1].split('.')[0], p = at + x.index + (x[2] ? x[0].lastIndexOf(x[2]) : 0); imports.push({ name, orig: '*', module: x[2] ? x[1] : x[1].split('.')[0], at: p, line: lineAt(p) }); }
  }
  // Anything imported at the top of a Python file can be imported from it.
  const reexports = imports.filter(i => i.orig !== '*' || i.name === '*').map(i => ({ name: i.name, orig: i.orig, module: i.module }));
  return { defs: defs.sort((a, b) => a.at - b.at), imports, reexports, exportedAs: {}, words: words.map(w => ({ ...w, line: lineAt(w.at) })) };
}

/** Read a file's symbols; null for a language this does not know. */
export function scan(src: string, ext: string): Scan | null {
  const lang = codeLang(ext);
  return lang === 'js' ? scanJs(src, ext) : lang === 'py' ? scanPy(src, ext) : null;
}

/** The definitions a name at `at` could mean: after a dot, the members so called; otherwise the innermost block's own. */
export function defsFor(s: Scan, name: string, at: number, member: boolean): Def[] {
  const all = s.defs.filter(d => d.name === name);
  const here = all.find(d => d.at === at);
  if (here) return [here];
  const members = all.filter(d => d.owner);
  if (member) return members;
  const inScope = all.filter(d => !d.owner && d.from <= at && at <= d.to);
  if (!inScope.length) return [];
  const tight = Math.min(...inScope.map(d => d.to - d.from));
  return inScope.filter(d => d.to - d.from === tight).slice(0, 4);
}

/** The comment that explains a definition: the block or lines right above it, or a Python docstring below. Its first few lines, as plain words. */
export function docFor(src: string, d: Def, ext: string): string {
  const lines = src.split('\n');
  const tidy = (t: string) => t.replace(/^\s*(?:\/\*\*?|\*\/|\*|\/\/+|#+|"""|''')\s?/gm, '').replace(/\*\/\s*$|"""\s*$|'''\s*$/g, '').trim().split('\n').slice(0, 4).join('\n');
  if (codeLang(ext) === 'py') {
    for (let i = d.line; i < Math.min(lines.length, d.line + 12); i++) {
      const m = /^\s*[rbfuRBFU]*("""|''')/.exec(lines[i]);
      if (m) { const from = lines.slice(i).join('\n'); const q = m[1], end = from.indexOf(q, from.indexOf(q) + 3); return tidy(from.slice(0, end < 0 ? 400 : end)); }
      if (lines[i].trim() && /:\s*(#.*)?$/.test(lines[i - 1] ?? '')) break;
    }
  }
  let i = d.line - 2;
  while (i >= 0 && /^\s*@/.test(lines[i])) i--;
  const end = i;
  if (i < 0) return '';
  if (/\*\/\s*$/.test(lines[i])) { while (i > 0 && !/\/\*/.test(lines[i])) i--; return tidy(lines.slice(i, end + 1).join('\n')); }
  while (i >= 0 && /^\s*(?:\/\/|#(?!!))/.test(lines[i])) i--;
  return end > i ? tidy(lines.slice(i + 1, end + 1).join('\n')) : '';
}
