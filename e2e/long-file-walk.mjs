// A 9,000-line source file on the file page: the browser lays out and paints
// only the line blocks near the viewport, the gutter keeps one number per
// line, scrolling to the end shows the last line, and a problem row deep in
// the file can still be found and marked. A long Markdown document does the
// same with its blocks, and jumps, find, the way back and print still land.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, SHOTS } from './harness.mjs';

const h = await launch();
const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  const LINES = Number(process.argv[2]) || 9000;   // node e2e/long-file-walk.mjs 50000 for a near-cap file
  const src = Array.from({ length: LINES }, (_, i) => `const value${i} = compute(${i}, "row");`).join('\n');
  const file = join(h.fixture, 'long.ts');
  writeFileSync(file, src);
  const page = await h.open();
  const t0 = Date.now();
  await page.goto('file://' + file, { waitUntil: 'load' });
  await page.waitForSelector('#fe-page .fe-cl', { timeout: 20_000 });
  const openMs = Date.now() - t0;

  const info = await page.evaluate(() => {
    const blocks = [...document.querySelectorAll('#fe-page .fe-cl-blk')];
    return {
      lines: document.querySelectorAll('#fe-page .fe-cl').length,
      last: document.querySelectorAll('#fe-page .fe-cl-n').length,
      blocks: blocks.length,
      skipped: blocks.filter(b => getComputedStyle(b).contentVisibility === 'auto').length,
    };
  });
  check(info.lines === LINES && info.last === LINES, `every line has a row and a number: ${info.lines}`);
  check(info.blocks > 10 && info.skipped === info.blocks, `lines sit in ${info.blocks} blocks the browser skips while off screen`);
  console.log(`open ${openMs}ms`);

  const t1 = Date.now();
  await page.evaluate(() => { const sc =[document.getElementById('fe-page'), document.scrollingElement].find(el => el && el.scrollHeight > el.clientHeight + 10); sc.scrollTop = sc.scrollHeight; });
  await sleep(300);
  const end = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('#fe-page .fe-cl')].slice(-40);
    const vis = rows.filter(r => { const b = r.getBoundingClientRect(); return b.height > 0 && b.bottom > 0 && b.top < innerHeight; });
    return vis.at(-1)?.querySelector('.fe-cl-n')?.textContent;
  });
  console.log(`scroll to end ${Date.now() - t1}ms`);
  check(end === String(LINES), `scrolling to the end shows the last line: ${end}`);
  await page.screenshot({ path: join(SHOTS, 'long-file-end.png') });

  const gutter = await page.evaluate(() => {
    const ns = [...document.querySelectorAll('#fe-page .fe-cl-n')];
    return ns.every((n, i) => n.textContent === String(i + 1));
  });
  check(gutter, `the gutter counts 1 to ${LINES} in order across blocks`);
  await longDocument(page);
} finally {
  console.log(results.join('\n'));
  await h.close();
}

/** Blocks of very different heights, so a guessed height is always wrong. */
async function longDocument(page) {
  const part = i => `## Part ${i}\n\n${`Words of part ${i}, some **bold**. `.repeat(1 + (i * 7) % 40)}\n\n\`\`\`js\n${`const a${i} = 1;\n`.repeat(1 + (i * 5) % 23)}\`\`\`\n\n- one\n- two needle${i}x\n`;
  const doc = join(h.fixture, 'long-doc.md');
  writeFileSync(doc, Array.from({ length: 400 }, (none, i) => part(i)).join('\n'));
  await page.goto('file://' + doc, { waitUntil: 'load' });
  await page.waitForSelector('#fe-page .fe-md[data-long]');
  const undrawn = () => page.evaluate(() => [...document.querySelector('#fe-page .fe-md').children].filter(e => e.firstElementChild && !e.firstElementChild.checkVisibility({ contentVisibilityAuto: true })).length);
  const drawn = () => page.waitForSelector('#fe-page .fe-md[data-long="drawn"]', { timeout: 10_000 });
  // A reading of the page, once it has stopped moving.
  const settled = async read => { let was = NaN, now = await page.evaluate(read); for (let i = 0; i < 40 && was !== now; i++) { await sleep(150); was = now; now = await page.evaluate(read); } return now; };
  const top = id => settled(`Math.round(document.getElementById(${JSON.stringify(id)}).getBoundingClientRect().top - document.getElementById('fe-page').getBoundingClientRect().top)`);

  await drawn();
  check(await undrawn() === 0 && !(await page.$('#fe-page .fe-md > [style]')), 'left alone, the rest of a long document gets drawn');
  await page.evaluateOnNewDocument(() => { window.requestIdleCallback = () => 0; });   // from here on it stays part drawn until something asks
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe-page .fe-md[data-long]');
  const off = await undrawn();
  check(off > 600, `it opens with the blocks off screen undrawn: ${off} of 1,600`);
  if (await page.$eval('#fe-toc-rail', e => e.hidden)) await page.click('#fe-fp-toc');
  await page.$eval('#fe-toc a[data-id="part-300"]', a => a.click());
  const at = await top('part-300');
  check(Math.abs(at) < 40, `a heading picked in the contents lands at the top: ${at}px off`);
  await page.mouse.move(500, 500);
  await page.mouse.wheel({ deltaY: 40 });
  await sleep(300);
  const marked = await page.$eval('#fe-toc a.on', a => a.dataset.id);
  check(marked === 'part-300', `and the contents mark it: ${marked}`);
  await page.screenshot({ path: join(SHOTS, 'long-doc-jump.png') });

  const before = await top('part-300');
  await sleep(400);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe-page .fe-md[data-long]');
  await sleep(300);
  const far = await undrawn();
  check(far > 200, `coming back part way down still leaves what is far off undrawn: ${far}`);
  const after = await top('part-300');
  check(Math.abs(after - before) < 6, `a reload keeps the same words at the top: ${before}px, then ${after}px`);

  await page.focus('#fe-ff-q');
  await page.$eval('#fe-ff-q', e => { e.value = 'needle77x'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  const hit = await settled(() => { const m = document.querySelector('mark.fe-ff-hit.on'), p = document.getElementById('fe-page').getBoundingClientRect(), r = m?.getBoundingClientRect(); return r && r.height > 0 ? Math.round((r.top - p.top) / p.height * 100) : -1; });
  check(hit > 20 && hit < 80, `find shows a match that was off screen, mid view: ${hit}% down`);
  await page.keyboard.press('Escape');
  await page.evaluate(() => document.activeElement?.blur());

  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe-page .fe-md[data-long]');
  await page.keyboard.press('G');
  const left = await settled(() => { const p = document.getElementById('fe-page'); return Math.round(p.scrollHeight - p.clientHeight - p.scrollTop); });
  check(left < 3, `the end key reaches the end: ${left}px left`);

  // A document just long enough to open in parts, then cut to one that is not, still opens where it was left.
  const near = join(h.fixture, 'near-long.md'), paras = n => Array.from({ length: n }, (none, i) => `Paragraph ${i}.`).join('\n\n');
  writeFileSync(near, paras(300));
  await page.goto('file://' + near, { waitUntil: 'load' });
  await page.waitForSelector('#fe-page .fe-md[data-long]');
  await page.evaluate(() => { document.getElementById('fe-page').scrollTop = 3000; });
  const first = () => settled(() => { const p = document.getElementById('fe-page').getBoundingClientRect().top; return [...document.querySelectorAll('#fe-page .fe-md > p')].findIndex(e => e.getBoundingClientRect().bottom > p); });
  const was = await first();
  await sleep(500);
  writeFileSync(near, paras(299));
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe-page .fe-md:not([data-long])');
  const now = await first();
  check(was > 20 && Math.abs(now - was) < 2, `a document that got a little shorter opens at the same words: paragraph ${was}, then ${now}`);

  await page.goto('file://' + doc, { waitUntil: 'load' });
  await page.waitForSelector('#fe-page .fe-md[data-long]');
  await page.pdf({ path: join(SHOTS, 'long-doc.pdf') });
  const out = await undrawn();
  check(out === 0, `print draws every block: ${out} left out`);
}
