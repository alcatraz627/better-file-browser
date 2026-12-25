// The component system's source check (docs/plan/component-system.md, 13.2).
// It counts every kind of one-off the system forbids: raw sizes and colours in
// the stylesheet, key and click-outside listeners, page changes, storage calls
// and native controls outside their owners. Counts may only go down: the run
// fails if any rule counts more than e2e/system-baseline.json allows.
//
//   node e2e/check-system.mjs              check against the baseline
//   node e2e/check-system.mjs --update     lower the baseline to today's counts
//   node e2e/check-system.mjs --self-test  prove each rule fires on a planted violation
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { measureSrc, longFunctions, LIMIT } from './long-functions.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const BASELINE = join(ROOT, 'e2e', 'system-baseline.json');
const FIXTURES = join(ROOT, 'e2e', 'fixtures', 'system-violations');

// CSS declarations only, with custom-property definitions left out: a token
// block may hold raw values, a rule may not.
const decls = css => css.replace(/\/\*[\s\S]*?\*\//g, '').match(/[^{};]+:[^{};]+/g)?.filter(d => !/^\s*--/.test(d)) ?? [];
const count = (text, re) => (text.match(re) ?? []).length;

// Each rule reads the stylesheet text or the code text, skipping files it names.
const RULES = [
  { id: 'css-radius-px', css: d => /^\s*border-radius\s*:.*\d+px/.test(d) },
  { id: 'css-height-px', css: d => /^\s*(min-|max-)?height\s*:\s*\d+(\.\d+)?px/.test(d) },
  { id: 'css-space-px', css: d => /^\s*(padding|gap|row-gap|column-gap|margin)[\w-]*\s*:.*\d+px/.test(d) },
  // Page layers come from the --z tokens (or the top layer); a single digit,
  // or -1, orders a part's own children inside its stacking context and is fine.
  { id: 'css-zindex', css: d => /^\s*z-index\s*:\s*(-?\d{2,}|-[2-9])/.test(d) },
  { id: 'css-font-px', css: d => /^\s*font(-size)?\s*:.*\d+px/.test(d) },
  { id: 'css-duration', css: d => /^\s*(transition|animation)[\w-]*\s*:.*\b\d+(\.\d+)?m?s\b/.test(d) },
  { id: 'css-raw-colour', css: d => /#[0-9a-fA-F]{3,8}\b|rgba?\(\s*\d/.test(d) },
  { id: 'css-important', css: d => /!important/.test(d) },
  // Layout collapses by named container at the spec's widths (480, 720, 1100;
  // section 5.9). A window @media, or a container at any other width, counts;
  // the reduced-motion query is not a layout query and does not.
  { id: 'css-media', text: css => (css.match(/@(media|container)[^{]*/g) ?? []).filter(q =>
      !/^@media \(prefers-reduced-motion:reduce\)\s*$/.test(q) && !/^@container [\w-]+ \((max|min)-width:(480|720|1100)px\)\s*$/.test(q)).length, on: 'css' },
  { id: 'css-dup-selector', text: css => dupSelectors(css), on: 'css' },
  { id: 'css-dead-decl', text: css => deadDecls(css), on: 'css' },
  { id: 'css-part-paint', text: css => partPaint(css), on: 'css' },
  { id: 'css-row-paint', text: css => rowPaint(css), on: 'css' },
  // A :has() on the page itself, or one that styles every child with *, makes
  // Chrome re-check the whole page on any small change (45 ms each on a long
  // document). Put an attribute on the element instead, as theme.ts dressPage does.
  { id: 'css-wide-has', text: css => count(css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@media print\{[\s\S]*/, ''), /(^|[\s,}])(html|body|:root):has\(|:has\((?:[^()]|\([^()]*\))*\)\s*>?\s*\*/g), on: 'css' },
  { id: 'js-keydown', code: /addEventListener\(\s*['"]keydown['"]/g, skip: ['layer.ts', 'resize.ts'] },
  // A press caught at the document is how a part closes itself on an outside
  // click; the layer service owns that (openLayer, or dismissOutside for a part
  // that stays in the page). Presses on an element are drags and selection
  // guards, so they are not counted. Left today: the column drag, the Alt-hint
  // hider, the copy-button delegate and the download-link rewrite.
  { id: 'js-outside-click', code: /document\.addEventListener\(\s*['"](mousedown|pointerdown|click)['"]/g, skip: ['layer.ts'] },
  { id: 'js-navigation', code: /location\.(href\s*=|hash\s*=(?!=)|assign|replace|reload)|history\.(push|replace)State|window\.open\(/g, skip: ['nav.ts'] },
  { id: 'js-storage', code: /\bkv(Get|Set)\(|\b(local|session)Storage\./g, skip: ['kv.ts', 'storage.ts'] },
  { id: 'js-native-control', code: /<select\b|type="checkbox"/g, skip: ['markdown.ts', 'controls.ts'] },
  // The design-system page draws each token by setting it inline; that is its job.
  // Handing a per-element value to CSS as a custom property (style="--depth:2")
  // is how markup passes data to the stylesheet; a real property inline is not.
  { id: 'js-inline-style', code: /\sstyle="(?!--)/g, skip: ['design-parts.ts'] },
  { id: 'js-inline-svg', code: /<svg\b/g, skip: ['icons.ts', 'control-icons.ts'] },
  // errors.ts owns the words, and keeps an unknown failure's own message behind a lead.
  { id: 'js-message-shown', code: /toast\([^\n]*\.message\b|\$\{(?!d\.message|esc\(d\.message)[^}\n]*\.message\b/g, skip: ['errors.ts'] },
  { id: 'js-home-literal', code: /\/Users\/alcatraz627|\\\/Users\\\/alcatraz627/g },
];

// The selectors of a rule. A comma inside :is() or :has() does not split one.
function selectors(head) {
  const out = []; let depth = 0, cur = '';
  for (const c of head) { if (c === '(') depth++; if (c === ')') depth--; if (c === ',' && !depth) { out.push(cur); cur = ''; } else cur += c; }
  return [...out, cur].map(x => x.trim().replace(/\s+/g, ' ')).filter(Boolean);
}

// The same selector written twice at the top level (outside any @media), where
// the later rule silently overrides the earlier.
function dupSelectors(css) {
  const flat = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
  const seen = new Map();
  for (const m of flat.matchAll(/([^{}]+)\{[^{}]*\}/g)) {
    for (const sel of selectors(m[1])) seen.set(sel, (seen.get(sel) ?? 0) + 1);
  }
  let dups = 0;
  for (const n of seen.values()) if (n > 1) dups += n - 1;
  return dups;
}

// A declaration that can never apply: a later top-level rule sets the same
// property for every selector in its group, so the earlier value is dead
// weight that reads as if it mattered.
function deadDecls(css) {
  const flat = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
  const rules = [...flat.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(m => ({
    sels: selectors(m[1]),
    props: m[2].split(';').filter(d => d.includes(':') && !/!important/.test(d)).map(d => d.slice(0, d.indexOf(':')).trim()),
  }));
  let n = 0;
  rules.forEach((r, i) => {
    for (const p of r.props) if (r.sels.every(s => rules.some((l, j) => j > i && l.sels.includes(s) && l.props.includes(p)))) n++;
  });
  return n;
}

// The icon-button classes that moved onto the button part keep only where
// they sit and when they show; size, colour, borders, display and transitions
// come from .btn. So does any rule that reaches a .btn through its context
// (`#bar .btn{height:…}`). Two exceptions: a tab's buttons over its label
// keep their backing, and a glyph drawn inside a button (::before) is content.
const OLD_BUTTONS = /\.(fe-ibtn|fe-lens-ib|fe-ask-ib|fe-act-btn|fe-cm-ib|fe-cm-x|fe-tab-x|fe-tab-more|fe-dlg-close|fe-rm-btn|fe-tag-btn|fe-ask-send|fe-nt-props|fe-nt-tab|fe-md-copy|fe-ask-h-del|fe-st-rule-del|fe-in-chip|fe-lens-depth)(?![\w-])/;
// Fields, chips and badges that moved onto their parts; their place may still set a width.
const OLD_FIELDS = /\.(fe-st-input|fe-tl-input|fe-km-q|fe-dd-search|fe-st-rule-pattern|fe-rp-label|fe-rp-hex|fe-cm-date|fe-lens-tag|fe-cm-chip|fe-row-cm|fe-find-badge|fe-doc-n|fe-ask-n|fe-rt-n)(?![\w-])/;
const CONTEXT_BTN = /\S\s+[^\s>+~]*\.(btn|tb|chip|badge)(?![\w-])[^\s]*$|\S\s*>\s*[^\s]*\.(btn|tb|chip|badge)(?![\w-])[^\s]*$/;
const TAB_BACKING = /^\.fe-tab:not\(\.on\) \.fe-tab-(x|more)(:hover)?$/;
const PAINT = /^\s*(?:(?:width|height|min-width|min-height|padding[\w-]*|border(?:-[\w-]+)?|background(?:-[\w-]+)?|color|font(?:-[\w-]+)?|line-height|cursor|transition|place-items)\s*:|display\s*:\s*(?:inline-)?(?:grid|flex|block)\b)/;
const WIDTH = /^\s*(?:min-|max-)?width\s*:/;
function partPaint(css) {
  let n = 0;
  for (const m of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const sels = selectors(m[1]);
    // A .btn inside :has() only says what the element holds; the rule styles the holder.
    const fair = sels.filter(s => !s.includes('::') && !TAB_BACKING.test(s));
    const btn = fair.some(s => OLD_BUTTONS.test(s) || /\.btn(?![\w-])/.test(s.replace(/:has\([^)]*\)/g, '')) && CONTEXT_BTN.test(s.replace(/:has\([^)]*\)/g, '')));
    const field = fair.some(s => OLD_FIELDS.test(s) || CONTEXT_BTN.test(s.replace(/:has\([^)]*\)/g, '')));
    if (btn) n += m[2].split(';').filter(d => PAINT.test(d)).length;
    else if (field) n += m[2].split(';').filter(d => PAINT.test(d) && !WIDTH.test(d)).length;
  }
  return n;
}

// List rows take their hover, keyboard-cursor and selected looks from .row
// (docs/system/list-row.md): a row kind's own rule for one of those states may
// not set a background or a colour.
const ROW_STATE = /(?:\.(?:fe-si|fe-si-link|fe-bm-item|fe-dd-item|fe-ctx-item|fe-dd-opt|fe-km-i|fe-doc-row|fe-ask-h|fe-pal-i|fe-hist-row|fe-tree-row)|#fe-toc a)(?![\w-])[^\s,]*(?::hover|\.kb|\.on|\.active|\.selected|\[aria-(?:selected|current))/;
const ROW_PAINT = /^\s*(?:background(?:-color)?|color)\s*:/;
function rowPaint(css) {
  let n = 0;
  for (const m of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (selectors(m[1]).some(s => ROW_STATE.test(s))) n += m[2].split(';').filter(d => ROW_PAINT.test(d)).length;
  }
  return n;
}

function measure(files) {
  const css = files.filter(f => f.css).map(f => f.text).join('\n');
  // Rules that compare rules with each other run per stylesheet: a page's own
  // block never shares a document with bfb's styles, so it is checked alone.
  const sheets = [files.filter(f => f.css && !f.name.includes('#css')).map(f => f.text).join('\n'), ...files.filter(f => f.name.includes('#css')).map(f => f.text)];
  const out = {};
  for (const r of RULES) {
    if (r.css) out[r.id] = decls(css).filter(r.css).length;
    else if (r.text) out[r.id] = sheets.reduce((n, s) => n + r.text(s), 0);
    else out[r.id] = files.filter(f => !f.css && !(r.skip ?? []).includes(f.name)).reduce((n, f) => n + count(f.text, r.code), 0);
  }
  return out;
}

// CSS lives in the styles* modules, and also in stylesheet strings other modules
// carry for a page of their own (const PAGE_CSS = `...`); those count as CSS too.
const CSS_BLOCK = /const [A-Z_]*CSS\s*=\s*`([\s\S]*?)`/g;
// The sheets come in the order the page loads them, since a later rule wins.
const SHEETS = ['styles.ts', 'styles-ui.ts', 'styles-shell.ts'];
// styles.ts joins its parts from src/css/; they are read as the one sheet they make, in the order
// its `CSS = A + B + ...` line joins them, so every count stays whole. A part it cannot find is an error.
const READ = new Set();   // the parts of src/css/ already counted as part of a sheet
function mainSheet() {
  const text = readFileSync(join(SRC, 'styles.ts'), 'utf8');
  const from = Object.fromEntries([...text.matchAll(/import \{ (\w+) \} from ['"]\.\/css\/([\w-]+)['"]/g)].map(m => [m[1], m[2]]));
  const order = (text.match(/export const CSS = ([\w\s+]+);/)?.[1] ?? '').split('+').map(s => s.trim()).filter(Boolean);
  const lost = order.filter(n => !from[n]);
  if (!order.length || lost.length || order.length !== Object.keys(from).length)
    throw new Error(`styles.ts: cannot read its parts in order (${lost.join(', ') || 'the CSS = A + B line and the imports disagree'})`);
  order.forEach(n => READ.add(from[n]));
  return order.map(n => {
    const blocks = [...readFileSync(join(SRC, 'css', from[n] + '.ts'), 'utf8').matchAll(CSS_BLOCK)];
    if (!blocks.length) throw new Error(`src/css/${from[n]}.ts holds no stylesheet`);
    return blocks.map(b => b[1]).join('');
  }).join('');
}
// styles-ui.ts has parts of its own set into it, as ${CONTROLS_CSS}; they count where they stand.
const withParts = (text, name) => !name.startsWith('styles') ? text : text.replace(/\$\{(\w+_CSS)\}/g, (all, part) => {
  const file = text.match(new RegExp(`import \\{ ${part} \\} from ['"]\\./css/([\\w-]+)['"]`))?.[1];
  if (!file) throw new Error(`${name}: cannot find the part ${part}`);
  READ.add(file);
  return [...readFileSync(join(SRC, 'css', file + '.ts'), 'utf8').matchAll(CSS_BLOCK)].map(b => b[1]).join('');
}).replace(/^import .*$/gm, '');   // an import's braces would read as a rule
const pageFiles = () => [...SHEETS, ...readdirSync(SRC).filter(n => n.endsWith('.ts') && !SHEETS.includes(n))].flatMap(name => {
  const text = name === 'styles.ts' ? mainSheet() : withParts(readFileSync(join(SRC, name), 'utf8'), name);
  if (name.startsWith('styles')) return [{ name, text, css: true }];
  const blocks = [...text.matchAll(CSS_BLOCK)].map((m, i) => ({ name: `${name}#css${i}`, text: m[1], css: true }));
  return [{ name, text, css: false }, ...blocks];
});
// A part no main sheet joins (the phone's, a decision page's) is a sheet of its own, so a new one is counted without being named here.
const srcFiles = () => {
  const files = pageFiles();
  const own = readdirSync(join(SRC, 'css')).filter(n => n.endsWith('.ts') && !READ.has(n.slice(0, -3)))
    .map(n => ({ name: `css/${n}#css`, text: [...readFileSync(join(SRC, 'css', n), 'utf8').matchAll(CSS_BLOCK)].map(b => b[1]).join(''), css: true }));
  const empty = own.filter(f => !f.text).map(f => f.name);
  if (empty.length) throw new Error(`no stylesheet found in ${empty.join(', ')}`);
  return [...files, ...own];
};

const args = process.argv.slice(2);
if (args.includes('--self-test')) {
  // Every rule must count at least one violation in the planted fixtures,
  // or the rule cannot fail and proves nothing.
  const files = readdirSync(FIXTURES).map(name => ({ name, text: readFileSync(join(FIXTURES, name), 'utf8'), css: name.endsWith('.css') }));
  const got = measure(files);
  const dead = RULES.filter(r => !got[r.id]).map(r => r.id);
  const planted = longFunctions([{ name: 'planted.ts', text: 'function big() {\n' + 'call();\n'.repeat(LIMIT) + '}\n' }], {});
  if (!planted.length) dead.push('js-long-function');
  if (dead.length) { console.log(`FAIL rules that did not fire on a planted violation: ${dead.join(', ')}`); process.exit(1); }
  console.log(`ok   self-test: all ${RULES.length + 1} rules fire on planted violations`);
  process.exit(0);
}

const now = measure(srcFiles());
// Each function past the length limit is its own count, by name (e2e/long-functions.mjs); --long lists them.
for (const f of measureSrc(ROOT)) {
  now[`js-long-function ${f.key}`] = f.excess;
  if (args.includes('--long')) console.log(`long ${f.key} (line ${f.start}): ${f.lines} lines, ${f.reason}`);
}
const base = existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, 'utf8')) : null;
if (args.includes('--update')) {
  // Lowering is always allowed; raising needs the reason in the commit and --force.
  const rose = base ? Object.keys(now).filter(k => now[k] > (base[k] ?? 0)) : [];
  if (rose.length && !args.includes('--force')) { console.log(`FAIL refusing to raise the baseline for: ${rose.join(', ')} (add --force and say why in the commit)`); process.exit(1); }
  writeFileSync(BASELINE, JSON.stringify(now, null, 2) + '\n');
  console.log(`ok   baseline written: ${Object.values(now).reduce((a, b) => a + b, 0)} violations across ${RULES.length} rules`);
  process.exit(0);
}
if (!base) { console.log('FAIL no baseline: run with --update once'); process.exit(1); }
let failed = 0;
for (const id of Object.keys(now)) {
  const allowed = base[id] ?? 0, n = now[id];
  if (n > allowed) { failed++; console.log(`FAIL ${id}: ${n} (baseline ${allowed})`); }
  else if (n < allowed) console.log(`down ${id}: ${n} (baseline ${allowed}); run --update to lock it in`);
}
console.log(failed ? `${failed} rule(s) rose above the baseline` : `ok   no rule above the baseline (${Object.values(now).reduce((a, b) => a + b, 0)} violations left)`);
process.exit(failed ? 1 : 0);
