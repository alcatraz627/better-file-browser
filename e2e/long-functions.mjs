// How far each of bfb's functions runs past LIMIT lines, for e2e/check-system.mjs.
// Each long function is its own count, so growing one fails even when another
// shrank, and a new one fails at once. A function that must be long steps out
// with a `long-on-purpose:` comment of 12+ words right above it AND an entry in
// e2e/long-functions.json with the same reason and a cap. docs/code-shape.md says when.
import ts from 'typescript';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

export const LIMIT = 300;
const MIN_WORDS = 12;
const MARK = 'long-on-purpose:';
const norm = s => (s || '').replace(/\s+/g, ' ').trim();
const words = s => norm(s).split(' ').filter(Boolean).length;

const isFn = n => ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n) || ts.isArrowFunction(n) || ts.isMethodDeclaration(n)
  || ts.isConstructorDeclaration(n) || ts.isGetAccessorDeclaration(n) || ts.isSetAccessorDeclaration(n);

/** The name a function is found by: its class or object, then its own name. */
function nameOf(n, sf, line) {
  const p = n.parent;
  const owner = c => c && (ts.isClassDeclaration(c) || ts.isClassExpression(c)) && c.name ? c.name.text + '.' : '';
  if (ts.isConstructorDeclaration(n)) return owner(p) + 'constructor';
  if (n.name) return (ts.isClassElement(n) ? owner(p) : '') + n.name.getText(sf);
  if (ts.isVariableDeclaration(p)) return p.name.getText(sf);
  if (ts.isPropertyAssignment(p)) {
    const holder = p.parent?.parent;
    return (holder && ts.isVariableDeclaration(holder) ? holder.name.getText(sf) + '.' : '') + p.name.getText(sf);
  }
  if (ts.isBinaryExpression(p) && p.right === n) return p.left.getText(sf);
  if (ts.isExportAssignment(p)) return 'default';
  return `L${line}`;
}

/** The statement or member whose comment speaks for the function. */
function holderOf(n) {
  const p = n.parent;
  if (ts.isVariableDeclaration(p)) return p.parent?.parent ?? n;
  if (ts.isPropertyAssignment(p) || ts.isExportAssignment(p)) return p;
  if (ts.isBinaryExpression(p) && ts.isExpressionStatement(p.parent)) return p.parent;
  return n;
}

/** The reason in the comment block directly above `holder`, when that block starts with the marker. */
function reasonAbove(text, holder) {
  const ranges = ts.getLeadingCommentRanges(text, holder.getFullStart()) ?? [];
  // Only the comments touching the function count: walk back while nothing but one line break separates them.
  const block = [];
  let end = holder.getStart();
  for (let i = ranges.length - 1; i >= 0; i--) {
    if (!/^[ \t]*\r?\n?[ \t]*$/.test(text.slice(ranges[i].end, end))) break;
    block.unshift(text.slice(ranges[i].pos, ranges[i].end));
    end = ranges[i].pos;
  }
  const t = norm(block.map(c => c.replace(/^\/\/\s?|^\/\*+|\*+\/$/g, '').replace(/^\s*\*\s?/gm, '')).join(' '));
  return t.startsWith(MARK) ? norm(t.slice(MARK.length)) : '';
}

/** Every outermost function in one source text: its key, first line, length and stated reason. */
export function topFunctions(name, text) {
  const sf = ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true);
  const line = p => sf.getLineAndCharacterOfPosition(p).line + 1;
  const out = [];
  const visit = n => {
    if (isFn(n) && n.body) {
      const start = line(n.getStart(sf));
      out.push({ key: `${name}:${nameOf(n, sf, start)}`, start, lines: line(n.end) - start + 1, why: reasonAbove(text, holderOf(n)) });
      return;   // what is inside counts toward this one
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return out;
}

/** Why a ledger entry is unusable, or '' when it is fine. */
function badEntry(entry) {
  if (!entry || typeof entry !== 'object') return 'no entry in e2e/long-functions.json';
  if (!Number.isInteger(entry.cap) || entry.cap <= LIMIT) return `its cap must be a whole number above ${LIMIT}`;
  if (words(entry.why) < MIN_WORDS) return `its ledger reason needs ${MIN_WORDS}+ words`;
  return '';
}

/** Each long function that has not stepped out, with how far past LIMIT it runs and why it counts. */
export function longFunctions(files, ledger) {
  const counted = [];
  for (const { name, text } of files) for (const f of topFunctions(name, text)) {
    if (f.lines <= LIMIT) continue;
    const entry = ledger[f.key];
    const reason = badEntry(entry)
      || (words(f.why) < MIN_WORDS ? `no ${MARK} comment of ${MIN_WORDS}+ words right above it` : '')
      || (norm(f.why) !== norm(entry.why) ? 'the comment and the ledger give different reasons' : '')
      || (f.lines > entry.cap ? `past its cap of ${entry.cap}` : '');
    if (reason) counted.push({ ...f, excess: f.lines - LIMIT, reason });
  }
  return counted;
}

const SKIP = new Set(['node_modules', 'vendor']);
/** Every authored .ts and .js file under `dir`, by its path from `root`. */
function sources(dir, root) {
  return readdirSync(dir).flatMap(n => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) return SKIP.has(n) ? [] : sources(p, root);
    return /\.(ts|js|mjs)$/.test(n) && !n.endsWith('.d.ts') ? [{ name: relative(root, p), text: readFileSync(p, 'utf8') }] : [];
  });
}

/** The same, over src/ and the ledger on disk. */
export function measureSrc(root) {
  const src = join(root, 'src');
  const path = join(root, 'e2e', 'long-functions.json');
  return longFunctions(sources(src, src), existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : {});
}
