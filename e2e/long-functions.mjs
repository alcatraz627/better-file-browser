// How far bfb's top-level functions run past LIMIT lines, summed, for
// e2e/check-system.mjs. Growing any long closure raises the number, and its
// baseline may only go down. A function that must be long steps out with a
// `long-on-purpose:` comment of 12+ words above it AND a capped entry in
// e2e/long-functions.json. docs/code-shape.md says when that is right.
import ts from 'typescript';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const LIMIT = 300;
const MIN_WORDS = 12;
const words = s => (s || '').trim().split(/\s+/).filter(Boolean).length;

/** Every top-level function in one source text: its name, first line and length. */
export function topFunctions(name, text) {
  const sf = ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true);
  const line = p => sf.getLineAndCharacterOfPosition(p).line + 1;
  const out = [];
  const isFn = n => ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n) || ts.isArrowFunction(n) || ts.isMethodDeclaration(n);
  const visit = n => {
    if (isFn(n) && n.body) {
      const p = n.parent;
      const fn = n.name?.getText(sf) ?? (p && ts.isVariableDeclaration(p) ? p.name.getText(sf) : `L${line(n.getStart(sf))}`);
      // The comment that stands above the function, or above its const.
      const holder = p && ts.isVariableDeclaration(p) ? p.parent.parent : n;
      const lead = (ts.getLeadingCommentRanges(text, holder.getFullStart()) ?? []).map(r => text.slice(r.pos, r.end)).join('\n');
      const why = lead.match(/long-on-purpose:\s*([\s\S]*)/)?.[1].replace(/\n\s*\/\/\s*/g, ' ').replace(/\*\/\s*$/, '') ?? '';
      out.push({ key: `${name}:${fn}`, start: line(n.getStart(sf)), lines: line(n.end) - line(n.getStart(sf)) + 1, why });
      return;   // what is inside counts toward this one
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return out;
}

/** The lines past LIMIT over every function that has not stepped out, and why each long one counts. */
export function longFunctionExcess(files, ledger) {
  let excess = 0;
  const counted = [];
  for (const { name, text } of files) for (const f of topFunctions(name, text)) {
    if (f.lines <= LIMIT) continue;
    const entry = ledger[f.key];
    const out = words(f.why) >= MIN_WORDS && entry && words(entry.why) >= MIN_WORDS && f.lines <= entry.cap;
    if (out) continue;
    excess += f.lines - LIMIT;
    counted.push({ ...f, reason: !entry ? 'no entry in e2e/long-functions.json' : f.lines > entry.cap ? `past its cap of ${entry.cap}` : `no long-on-purpose reason of ${MIN_WORDS}+ words above it` });
  }
  return { excess, counted };
}

/** The same, over src/ and the ledger on disk. */
export function measureSrc(root) {
  const src = join(root, 'src');
  const files = readdirSync(src).filter(n => n.endsWith('.ts')).map(name => ({ name, text: readFileSync(join(src, name), 'utf8') }));
  const path = join(root, 'e2e', 'long-functions.json');
  return longFunctionExcess(files, existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : {});
}
