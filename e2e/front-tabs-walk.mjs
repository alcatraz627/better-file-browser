// Front matter keys and docs in tabs: a key bfb acts on says what it does, a
// slip gets a dashed line and a click puts it right, other keys are left
// alone; `bfb-tabs: true` shows one part at a time, with the rail, heading
// links, Find, comments, keys and a reload all opening the right part.
//
//   node e2e/front-tabs-walk.mjs [folder for screenshots]   (BFB_THEME=light for the light theme)
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, THEME } from './harness.mjs';

const h = await launch();
const shots = process.argv[2];
let failed = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}${ok || got === undefined ? '' : `  got: ${JSON.stringify(got)}`}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms = 5000) => { const end = Date.now() + ms; for (;;) { const v = await fn(); if (v || Date.now() > end) return v; await sleep(80); } };
let page;
const shot = async name => { if (shots) { await sleep(300); await page.screenshot({ path: join(shots, `${name}-${THEME}.png`) }); } };

try {
  const note = join(h.notesDir, 'plan.md');
  writeFileSync(note, '---\ntitle: "Plan"\npinned: true\ncolor: ornage\ntgas: "work"\nstatus: draft\nexpires: next week\ncreated: 2026-12-01T10:00:00Z\n---\n# Plan\n\nWords.\n');
  const doc = join(h.notesDir, 'guide.md');
  writeFileSync(join(h.notesDir, 'chart.gif'), Buffer.from('R0lGODlhAQABAIAAAP///wAAACwAAAAAAQABAAACAkQBADs=', 'base64'));
  const para = (w, n) => Array.from({ length: n }, (_, i) => `${w} paragraph ${i} says a little more about it.`).join('\n\n');
  writeFileSync(doc, `---\nbfb-tabs: true\n---\n# The guide\n\nRead this first. See [the costs](#costs) or [the fine print](#fine-print).\n\n## Setup\n\n${para('Setup', 30)}\n\n### Deep in setup\n\nmarmalade\n\n## Costs\n\n${para('Costs', 3)}\n\n### Fine print\n\nmarmalade again\n\n| Part | Price |\n|---|---|\n| bolt | 2 |\n\n![Cost chart](chart.gif)\n\n## Last words\n\n${para('Last', 2)}\n`);
  await h.store.edit('bfb-settings-v1', s => { s.notesRoot = h.notesDir; });
  if (THEME === 'light') await h.store.set('bfb-theme', 'light');
  page = await h.open();
  page.on('pageerror', e => check(false, `no page error (${e.message})`));
  await page.setViewport({ width: 1400, height: 900 });

  await page.goto(`file://${note}`, { waitUntil: 'load' });
  await page.waitForSelector('.fe-md-fm[data-dressed]');
  const fm = () => page.$$eval('.fe-md-fm dt', l => Object.fromEntries(l.map(d => [d.textContent.trim(), { known: d.classList.contains('known'), odd: d.classList.contains('odd') || d.nextElementSibling.classList.contains('odd'), tip: d.title || d.getAttribute('aria-label'), fix: !!(d.getAttribute('role') || d.nextElementSibling.getAttribute('role')) }])));
  let k = await fm();
  check(k.pinned.known && k.pinned.tip === 'Keeps the note on top' && !k.pinned.odd, 'a key bfb acts on says what it does', k.pinned);
  check(k.color.odd && k.color.fix && k.tgas.odd && k.tgas.fix && k.expires.odd && !k.expires.fix, 'a misspelt key, a misspelt value and a bad date each get the dashed line', k);
  check(!k.status.known && !k.status.odd && !k.created.odd, 'a key of your own is left alone', k.status);
  await shot('front-keys');
  await page.evaluate(() => [...document.querySelectorAll('.fe-md-fm dt')].find(d => d.textContent.trim() === 'tgas').click());
  check(await until(() => readFileSync(note, 'utf8').includes('\ntags: "work"\n')), 'a click puts the key right in the file', readFileSync(note, 'utf8'));
  await until(async () => (await fm()).tags);
  k = await fm();
  check(k.tags?.known && !k.tags?.odd, 'and the page follows', k.tags);
  await page.keyboard.press('e'); await page.keyboard.press('e');
  await page.waitForSelector('#fe-fe-ta');
  check(await until(() => page.$$eval('#fe-fe-paint .fe-fe-row', r => r.map((x, i) => x.classList.contains('warn') ? i + 1 : 0).filter(Boolean).join() === '4,7')), 'the editor marks the lines still off');

  await page.goto(`file://${doc}`, { waitUntil: 'load' });
  await page.waitForSelector('.fe-tabs-bar');
  const tabs = () => page.evaluate(() => ({ names: [...document.querySelectorAll('.fe-tabs-b')].map(b => b.textContent), on: document.querySelector('.fe-tabs-b[aria-selected="true"]')?.textContent, shown: [...document.querySelectorAll('#fe-page .fe-md > h2, #fe-page .fe-md > h1')].filter(x => x.checkVisibility()).map(x => x.textContent.replace(/#$/, '')), rail: [...document.querySelectorAll('#fe-toc a')].filter(a => a.checkVisibility()).map(a => a.textContent) }));
  await page.click('#fe-fp-toc');
  let t = await tabs();
  check(t.names.join('|') === 'Start|Setup|Costs|Last words' && t.on === 'Start' && t.shown.join() === 'The guide', 'each main heading is a tab, under the title', t);
  await page.click('.fe-tabs-b[data-i="1"]');
  t = await tabs();
  check(t.on === 'Setup' && t.shown.join() === 'The guide,Setup', 'a tab shows its part alone', t);
  check(t.rail.join('|') === 'Setup|Deep in setup', 'the contents list the open tab alone', t.rail);
  await shot('doc-tabs');
  await page.evaluate(() => { document.querySelector('#fe-page').scrollTop = 900; });
  await sleep(150);
  check(await page.evaluate(() => { const b = document.querySelector('.fe-tabs-bar').getBoundingClientRect(), bar = document.querySelector('#fe-fp-bar').getBoundingClientRect(), pg = document.querySelector('#fe-page').getBoundingClientRect(); return b.height > 20 && b.top >= bar.bottom - 1 && b.bottom <= pg.top + 1; }), 'the tabs sit under the toolbar and stay there while the part scrolls');
  await page.evaluate(() => document.querySelector('.fe-tabs-foot [data-go="2"]').click());
  await sleep(100);
  check((await tabs()).on === 'Costs' && await page.evaluate(() => (r => r.top > document.querySelector('.fe-tabs-bar').getBoundingClientRect().bottom && r.bottom < innerHeight / 2)(document.querySelector('#fe-page h2#costs').getBoundingClientRect())), 'the end of a part leads to the top of the next');
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.down('Alt'); await page.keyboard.press('ArrowRight'); await page.keyboard.up('Alt');
  check((await tabs()).on === 'Last words', '⌥→ goes to the next part');
  await page.click('.fe-tabs-b[data-i="0"]');
  await page.evaluate(() => [...document.querySelectorAll('#fe-page .fe-md a')].find(a => a.textContent === 'the fine print').click());
  await sleep(200);
  check((await tabs()).on === 'Costs' && await page.evaluate(() => { const r = document.getElementById('fine-print').getBoundingClientRect(); return r.top > 0 && r.top < innerHeight; }), 'a link to a heading in another part opens it');
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('.fe-tabs-bar');
  check((await tabs()).on === 'Costs', 'a reload comes back to the same part');
  await page.focus('#fe-ff-q');
  await page.keyboard.type('marmalade');
  check(await until(() => page.$eval('#fe-ff-n', n => n.textContent.endsWith('of 2'))), 'Find looks through every part', await page.$eval('#fe-ff-n', n => n.textContent));
  if (await page.$eval('#fe-ff-n', n => n.textContent.startsWith('1'))) await page.keyboard.press('Enter');
  await sleep(400);
  await page.keyboard.press('Escape');
  await sleep(150);
  check((await tabs()).shown.length === 2 && (await tabs()).on === 'Costs', 'and leaves the part with the match showing after', await tabs());

  // The contents name the part's tables and pictures, and the level is picked in the toolbar.
  t = await tabs();
  check(t.rail.join('|') === 'Costs|Fine print|Part, Price|Cost chart', 'tables and pictures stand in the contents under their heading', t.rail);
  await page.evaluate(() => [...document.querySelectorAll('#fe-toc a')].find(a => a.textContent === 'Part, Price').click());
  await sleep(500);
  check(await page.evaluate(() => { const r = document.querySelector('#fe-page table[data-figure]').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }), 'and a click goes to the table');
  const level = async v => { await page.click('#fe-fp-tabs-level .fe-dd-btn'); await page.click(`.fe-dd-list [data-v="${v}"]`); await sleep(150); };
  await level('h3');
  t = await tabs();
  check(t.names.join('|') === 'Start|Setup|Deep in setup|Costs|Fine print|Last words', 'H3 tabs split at every heading down to H3', t.names);
  await shot('doc-tabs-h3');
  await level('off');
  t = await tabs();
  // In a narrow pane the contents card folds after a click on one of its links, so count what it lists, open or not.
  const listed = await page.$$eval('#fe-toc a:not([hidden])', as => as.length);
  check(!t.names.length && t.shown.length === 4 && listed === 8, 'No tabs shows the whole doc and all its contents', { ...t, listed });
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe-fp-tabs:not([hidden])');
  check(!(await tabs()).names.length, 'the choice is remembered over the front matter');
  await level('h2');

  // A comment in another part opens it.
  await page.click('.fe-tabs-b[data-i="1"]');
  await page.evaluate(() => { const p = [...document.querySelectorAll('#fe-page p')].find(x => x.textContent.startsWith('Setup paragraph 3')); const r = document.createRange(); r.selectNodeContents(p); const s = getSelection(); s.removeAllRanges(); s.addRange(r); });
  await page.keyboard.press('c');
  await page.waitForSelector('#fe-cm textarea[data-for="new"]');
  await page.keyboard.type('Here');
  await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta');
  await page.waitForSelector('#fe-cm .fe-cm-th[data-id]');
  await page.click('.fe-tabs-b[data-i="3"]');
  await page.keyboard.press('Escape');
  await page.click('#fe-cm .fe-cm-th[data-id] .fe-cm-q');
  check(await until(async () => (await tabs()).on === 'Setup'), 'opening a comment opens the part it is in', (await tabs()).on);
  await page.emulateMediaType('print');
  check(await page.evaluate(() => [...document.querySelectorAll('#fe-page .fe-md > h2')].every(x => getComputedStyle(x).display !== 'none')), 'a print has every part');
  await page.emulateMediaType('screen');
} catch (err) {
  console.error(err);
  failed++;
} finally {
  await h.close();
}
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
