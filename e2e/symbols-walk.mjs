// Looking a name up in a code file: the underline under the pointer, the card with its
// definition and uses, going to another file's line, a package's types, the symbol
// list, the palette, and an address for every line. TypeScript and Python.
//
//   node e2e/symbols-walk.mjs [folder for screenshots]
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { launch, THEME } from './harness.mjs';

const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const shots = process.argv[2];
const h = await launch();
try {
  await h.store.set('bfb-theme', THEME);
  const put = (p, t) => { const f = join(h.fixture, 'code', p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, t); return f; };
  put('.git/HEAD', 'ref: refs/heads/main\n');   // a project's top, past which nothing is looked for
  put('tsconfig.json', '{ "compilerOptions": { "paths": { "~/*": ["./app/*"] } } }');
  const pad = Array.from({ length: 90 }, (_, i) => `export const step${i + 1} = ${i + 1};`).join('\n');
  put('app/lib/rates.ts', `${pad}\n/**\n * The price with tax added.\n * Rounds to whole cents.\n */\nexport function withTax(price: number, rate = 0.2) {\n  return Math.round(price * (1 + rate));\n}\n${pad.replaceAll('step', 'late')}\n`);
  const cart = put('app/cart.ts', `import { withTax } from '~/lib/rates';
import { nanoid } from 'nanoid';

/** One thing in the cart. */
export interface Item { id: string; price: number; count: number }

// Adds every item up, before tax.
export function subtotal(items: Item[]): number {
  let total = 0;
  for (const item of items) total += item.price * item.count;
  return total;
}

export class Cart {
  private items: Item[] = [];
  add(price: number, count = 1) {
    const item = { id: nanoid(), price, count };
    this.items.push(item);
    return item;
  }
  total() { return withTax(subtotal(this.items)); }
}
${'\n// more below\n'.repeat(60)}
export const LAST = new Cart();
`);
  put('node_modules/nanoid/package.json', '{"types":"index.d.ts"}');
  put('node_modules/nanoid/index.d.ts', '/** A short random id. */\nexport declare function nanoid(size?: number): string;\n');
  const py = put('py/main.py', 'from .shapes import Square\nimport json\n\n\ndef area(size):\n    """How much room it takes."""\n    return Square(size).area()\n\n\nprint(json.dumps(area(2)))\n');
  put('py/shapes.py', 'class Square:\n    """Four equal sides."""\n\n    def __init__(self, side):\n        self.side = side\n\n    def area(self):\n        return self.side ** 2\n');

  const page = await h.browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.setViewport({ width: 1400, height: 900 });
  const snap = async name => { if (shots) { await wait(250); await page.screenshot({ path: join(shots, `${name}-${THEME}.png`) }); } };
  const open = async (file, hash = '') => { await page.goto('about:blank'); await page.goto('file://' + file + hash, { waitUntil: 'load' }); await page.waitForSelector('.fe-cl'); await wait(300); };
  // The middle of the nth place a word is written on a line.
  const spot = (line, word, n = 0) => page.evaluate((line, word, n) => {
    const row = [...document.querySelectorAll('#fe-page .fe-cl')][line - 1].querySelector('.fe-cl-t');
    const walk = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    let i = -1; for (let k = 0; k <= n; k++) i = row.textContent.indexOf(word, i + 1);
    let seen = 0; const mid = i + Math.floor(word.length / 2);
    for (let t = walk.nextNode(); t; t = walk.nextNode()) {
      if (mid < seen + t.length) { const r = document.createRange(); r.setStart(t, mid - seen); r.setEnd(t, mid - seen + 1); const b = r.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }
      seen += t.length;
    }
  }, line, word, n);
  const look = async (line, word, n) => { const s = await spot(line, word, n); await page.mouse.move(s.x, s.y); await wait(80); const lit = await page.evaluate(() => CSS.highlights.has('bfb-sym-hover')); await page.mouse.click(s.x, s.y); await wait(350); return lit; };
  const card = () => page.evaluate(() => { const c = document.querySelector('.fe-sym-card'); return c && { head: c.querySelector('.fe-sym-head').textContent.trim(), defs: [...c.querySelectorAll('.fe-sym-defs .fe-ctx-item')].map(r => ({ path: r.dataset.path, line: r.dataset.line, text: r.textContent })), text: c.querySelector('.fe-sym-defs').textContent.trim(), uses: [...c.querySelectorAll('.fe-sym-uses .fe-ctx-item')].map(r => Number(r.dataset.line)), inside: (b => b.left >= 0 && b.right <= innerWidth && b.bottom <= innerHeight && b.top >= 0)(c.getBoundingClientRect()) }; });
  const esc = async () => { await page.keyboard.press('Escape'); await wait(150); };

  await open(cart);
  const quiet = await spot(9, 'let');
  await page.mouse.move(quiet.x, quiet.y); await wait(80);
  check(!(await page.evaluate(() => CSS.highlights.has('bfb-sym-hover'))), 'a keyword is not underlined');
  await page.mouse.click(quiet.x, quiet.y); await wait(150);
  check(!(await card()), 'and a click on it opens nothing');

  check(await look(21, 'subtotal'), 'a known name is underlined under the pointer');
  let c = await card();
  check(c?.defs[0]?.line === '8' && /Adds every item up/.test(c.text), `a use shows where it is defined and the comment above it: ${JSON.stringify(c)}`);
  check(JSON.stringify(c?.uses) === '[8,21]' && c.inside, 'with every place in the file, inside the window');
  check(await page.evaluate(() => CSS.highlights.get('bfb-sym-uses')?.size === 2), 'and the places are marked in the code');
  await snap('sym-here');
  await page.keyboard.press('Enter'); await wait(250);
  check(await page.$eval('.fe-cl.at .fe-cl-n', n => n.textContent) === '8' && !(await card()), 'Enter goes to the definition and closes the card');
  check(/^#L8$/.test(await page.evaluate(() => location.hash)), `the address names the line: ${await page.evaluate(() => location.hash)}`);

  await look(10, 'item', 2);
  c = await card();
  check(JSON.stringify(c?.uses) === '[10,10,10]', `a loop's own name is kept apart from the same name elsewhere: ${JSON.stringify(c?.uses)}`);
  await esc();
  check(!(await card()) && !(await page.evaluate(() => CSS.highlights.has('bfb-sym-uses'))), 'Esc closes the card and clears the marks');

  await look(17, 'nanoid');
  c = await card();
  check(/node_modules\/nanoid\/index\.d\.ts$/.test(c?.defs[0]?.path ?? '') && /short random id/.test(c.text), `a package's name shows its types: ${JSON.stringify(c?.defs)}`);
  await snap('sym-package');
  await esc();

  await look(21, 'withTax');
  c = await card();
  check(/lib\/rates\.ts$/.test(c?.defs[0]?.path ?? '') && c.defs[0].line === '95' && /Rounds to whole cents/.test(c.text), `an imported name is found through the tsconfig alias: ${JSON.stringify(c?.defs)}`);
  await snap('sym-import');

  // A drag still selects, and a selection opens no card.
  await esc();
  const a = await spot(8, 'subtotal'), b = await spot(8, 'number');
  await page.mouse.move(a.x, a.y); await page.mouse.down(); await page.mouse.move(b.x, b.y, { steps: 5 }); await page.mouse.up(); await wait(150);
  check(!(await card()) && (await page.evaluate(() => getSelection().toString())).length > 5, 'dragging over names selects them and opens nothing');
  await page.evaluate(() => getSelection().removeAllRanges());

  await page.keyboard.press('O'); await wait(250);
  const list = await page.$$eval('#fe-toc a', as => as.filter(x => x.checkVisibility()).map(x => x.textContent.trim().replace(/\s+/g, ' ')));
  check(list.some(t => /Item$/.test(t)) && list.some(t => /subtotal$/.test(t)) && list.some(t => /total$/.test(t)) && list.some(t => /LAST$/.test(t)), `⇧O lists the file's symbols: ${JSON.stringify(list)}`);
  await snap('sym-list');
  await page.evaluate(() => [...document.querySelectorAll('#fe-toc a')].find(x => /LAST$/.test(x.textContent)).click()); await wait(300);
  const at = await page.evaluate(() => { const r = document.querySelector('.fe-cl.at').getBoundingClientRect(); return { text: document.querySelector('.fe-cl.at').textContent, seen: r.top > 0 && r.bottom < innerHeight }; });
  check(/LAST/.test(at.text) && at.seen, 'a press on one brings its line into view, marked');

  await page.keyboard.down('Meta'); await page.keyboard.press('k'); await page.keyboard.up('Meta'); await wait(300);
  await page.keyboard.type('subtotal'); await wait(300);
  check(await page.evaluate(() => /subtotal.*line 8/.test(document.querySelector('.fe-pal-list').textContent)), 'the palette finds a symbol by name');
  await snap('sym-palette');
  await page.keyboard.press('Enter'); await wait(300);
  check(await page.$eval('.fe-cl.at .fe-cl-n', n => n.textContent) === '8', 'and goes to it');

  // To the other file, at its line.
  await look(21, 'withTax');
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }).catch(() => null), page.keyboard.press('Enter')]);
  await page.waitForSelector('.fe-cl.at'); await wait(300);
  const there = await page.evaluate(() => { const l = document.querySelector('.fe-cl.at'), r = l.getBoundingClientRect(); return { n: l.querySelector('.fe-cl-n').textContent, seen: r.top > 60 && r.bottom < innerHeight, hash: location.hash }; });
  check(there.n === '95' && there.seen, `Enter opens the other file on the definition: ${JSON.stringify(there)}`);
  await snap('sym-there');

  await open(cart, '#L14-21');
  const range = await page.$$eval('.fe-cl.at .fe-cl-n', r => r.map(x => x.textContent).join(' '));
  check(range === '14 15 16 17 18 19 20 21', `an address with a range marks every line of it: ${range}`);
  await page.evaluate(() => document.querySelectorAll('.fe-cl-n')[4].click()); await wait(100);
  check(/^#L5$/.test(await page.evaluate(() => location.hash)), 'a press on a line number puts it in the address');

  await open(py);
  await look(7, 'Square');
  c = await card();
  check(/shapes\.py$/.test(c?.defs[0]?.path ?? '') && c.defs[0].line === '1' && /Four equal sides/.test(c.text), `Python follows "from .shapes": ${JSON.stringify(c?.defs)}`);
  await snap('sym-python');
  await esc();
  await look(10, 'json');
  await page.waitForFunction(() => !document.querySelector('.fe-sym-wait'), { timeout: 30_000 }).catch(() => null);
  c = await card();
  check(/Not found/.test(c?.text ?? ''), `the standard library says it is not in this project: ${JSON.stringify(c)}`);
  await esc();

  await page.setViewport({ width: 420, height: 800 });
  await open(cart);
  await look(8, 'subtotal');
  c = await card();
  check(c?.inside, 'on a narrow window the card stays inside it');
  await snap('sym-narrow');
  check(!errors.length, `no page errors: ${errors.join(' | ')}`);
} catch (e) { check(false, 'walk stopped: ' + e.stack); } finally { await h.close(); }
console.log(results.join('\n'));
