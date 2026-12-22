// Where a comment sits, and changing it: words picked again for a thread and
// for a draft (with what was typed kept), Esc and Undo; the same words in
// several places stepped through and settled; words that are gone say where
// they stood and the page goes there; the writing box grows with its text and
// its grip gives it more room, which a repaint keeps.
//
//   node e2e/comment-place-walk.mjs [folder for screenshots]   (BFB_THEME=light for the light theme)
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { launch, THEME } from './harness.mjs';

const CLI = resolve(new URL('..', import.meta.url).pathname, 'native', 'bfb_docs.py');
const h = await launch();
const shots = process.argv[2];
let failed = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}${ok || got === undefined ? '' : `  got: ${JSON.stringify(got)}`}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms = 6000) => { const end = Date.now() + ms; for (;;) { const v = await fn(); if (v || Date.now() > end) return v; await sleep(80); } };
let page;
const shot = async name => { if (shots) { await sleep(350); await page.screenshot({ path: join(shots, `${name}-${THEME}.png`) }); } };
const env = { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('CLAUDE_') && !k.startsWith('BFB_'))), BFB_DOCS_HOME: h.docsHome };
const cli = (...args) => {
  const r = spawnSync('python3', [CLI, '--json', ...args], { env, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`bfb-docs ${args.join(' ')}: ${r.stderr}`);
  return JSON.parse(r.stdout);
};

try {
  const doc = join(h.fixture, 'place.md');
  const filler = n => Array.from({ length: n }, (_, i) => `Paragraph ${i} says nothing in particular, at some length, to fill the page.`).join('\n\n');
  writeFileSync(doc, `# Plan\n\nThe first words are here, and the second words are there.\n\n${filler(14)}\n\n## Cost\n\nThe cost is twelve dollars a month for the small size.\n\n${filler(14)}\n`);
  await h.store.edit('bfb-settings-v1', s => ({ ...s, editableFolders: [h.fixture] }));
  await h.store.set('bfb-theme', THEME);
  const A = cli('--as', 'bfb', 'comments', 'new', doc, '--quote', 'first words', 'About the first').results[0].thread;
  const B = cli('--as', 'bfb', 'comments', 'new', doc, '--quote', 'twelve dollars a month for the small size', 'Is that right?').results[0].thread;
  const get = id => cli('comments', 'list', doc, '--all').find(t => t.id === id);

  page = await h.open();
  page.on('pageerror', e => check(false, `no page error (${e.message})`));
  await page.setViewport({ width: 1400, height: 900 });
  const openDoc = async (file = doc) => {
    await page.goto('file://' + file, { waitUntil: 'load' });
    await page.waitForSelector('#fe-fp-cm');
    await sleep(300);
    if (!await page.evaluate(() => !!document.querySelector('#fe-cm')?.checkVisibility())) await page.click('#fe-fp-cm');
    await page.waitForSelector('#fe-cm .fe-cm-th', { visible: true, timeout: 8000 });
  };
  await openDoc();
  const select = words => page.evaluate(w => {
    const nodes = [], tw = document.createTreeWalker(document.querySelector('#fe-page .fe-md'), NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) nodes.push(tw.currentNode);
    const at = nodes.map(n => n.data).join('').indexOf(w);
    const place = k => { for (const n of nodes) { if (k <= n.data.length) return [n, k]; k -= n.data.length; } };
    const r = document.createRange();
    r.setStart(...place(at)); r.setEnd(...place(at + w.length));
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }, words);
  const card = id => `#fe-cm .fe-cm-th[data-id="${id}"]`;
  const picking = () => page.$eval('.fe-cm-pick', b => !b.hidden);

  // A triple click ends its selection in the next block, or past the page: the button and the quote keep to the block clicked.
  for (const [nth, which] of [[0, 'the first paragraph'], [-1, 'the last one on the page']]) {
    const box = await page.evaluate(n => {
      const p = [...document.querySelectorAll('#fe-page .fe-md > p')].at(n);
      p.scrollIntoView({ block: 'center', behavior: 'instant' });
      const r = p.getBoundingClientRect();
      return { x: r.left + 20, top: r.top, bottom: r.bottom, text: p.innerText.trim() };
    }, nth);
    await sleep(300);
    await page.mouse.click(box.x, (box.top + box.bottom) / 2, { count: 3 });
    const btn = await until(() => page.evaluate(() => { const b = document.getElementById('fe-cm-add'); return b.hidden ? null : b.getBoundingClientRect().bottom; }), 2000);
    check(btn && btn <= box.bottom && btn >= box.top - 12, `a triple click on ${which} puts the button over it`, { btn, box });
    await page.evaluate(d => document.getElementById('fe-page').scrollBy({ top: d, behavior: 'instant' }), nth ? -40 : 40);
    await sleep(60);   // the scroll is heard a frame later, and hides the button first
    check(await until(() => page.$eval('#fe-cm-add', b => !b.hidden), 2000), 'and a short scroll brings it back');
    await page.click('#fe-cm-add');
    const q = await until(() => page.evaluate(() => document.querySelector('.fe-cm-new .fe-cm-q')?.textContent), 2000);
    check(q === box.text, 'and the comment takes that block alone', q);
    await page.keyboard.press('Escape');
    await sleep(200);
  }

  // A thread that already sits well can still be moved.
  await page.click(`${card(A)} .fe-cm-q`);
  await page.waitForSelector(`${card(A)}.on [data-a="attach"]`);
  await page.click(`${card(A)}.on [data-a="attach"]`);
  check(await picking(), 'with nothing selected, the page waits for new words');
  await page.keyboard.press('Escape');
  check(!await picking() && !!await page.$(`${card(A)}.on`), 'Esc leaves the comment where it was, still open');
  await page.click(`${card(A)}.on [data-a="attach"]`);
  await select('second words');
  await until(() => page.$eval('#fe-cm-add', b => !b.hidden));
  check(await page.$eval('#fe-cm-add', b => b.textContent) === 'Use these words', 'the button over the selection says what it will do');
  await shot('comment-pick');
  await page.click('#fe-cm-add');
  check(await until(() => get(A).anchor.exact === 'second words') && !await picking(), 'the comment moves to the new words', get(A).anchor.exact);
  await until(() => page.$eval(`${card(A)} .fe-cm-q`, q => q.textContent === 'second words').catch(() => false));
  await page.evaluate(() => [...document.querySelectorAll('#fe-toast button')].find(b => b.textContent.includes('Undo'))?.click());
  check(await until(() => get(A).anchor.exact === 'first words'), 'Undo puts it back', get(A).anchor.exact);
  await sleep(300);
  await page.focus('#fe-page');
  await select('second words');
  await page.keyboard.down('Shift'); await page.keyboard.press('A'); await page.keyboard.up('Shift');
  check(await until(() => get(A).anchor.exact === 'second words'), '⇧A uses words already selected at once', get(A).anchor.exact);

  // A draft changes its words and keeps its text.
  await page.keyboard.press('Escape');
  await select('first words');
  await page.keyboard.press('c');
  await page.waitForSelector('#fe-cm textarea[data-for="new"]');
  await page.keyboard.type('Half a thought');
  await page.click('#fe-cm .fe-cm-new [data-a="attach"]');
  await select('some length');
  await page.keyboard.press('Enter');
  const d = await page.evaluate(() => ({ q: document.querySelector('.fe-cm-new .fe-cm-q')?.textContent, t: document.querySelector('textarea[data-for="new"]')?.value }));
  check(d.q === 'some length' && d.t === 'Half a thought', 'a draft moves to new words and keeps what was typed', d);

  // The box grows with its text, then with its grip.
  const tall = () => page.$eval('textarea[data-for="new"]', t => t.offsetHeight);
  const h0 = await tall();
  check(await page.$eval('textarea[data-for="new"]', t => document.activeElement === t && t.selectionStart) === 'Half a thought'.length, 'with the caret after it');
  await page.keyboard.down('Shift');
  for (let i = 0; i < 8; i++) await page.keyboard.press('Enter');
  await page.keyboard.up('Shift');
  const h1 = await tall();
  check(h1 > h0 + 100, 'the box grows as lines are added', [h0, h1]);
  const g = await page.$eval('.fe-cm-new .fe-grip', e => { const r = e.getBoundingClientRect(); return { x: r.left + r.width * 0.2, y: r.top + r.height / 2, w: r.width, h: r.height }; });
  check(g.w > 200 && g.h >= 12, 'its grip is as wide as the box', g);
  await page.mouse.move(g.x, g.y); await page.mouse.down(); await page.mouse.move(g.x, g.y + 90, { steps: 4 }); await page.mouse.up();
  const h2 = await tall();
  check(Math.abs(h2 - h1 - 90) < 3, 'the grip gives it more room from anywhere along it', [h1, h2]);
  await shot('comment-box');
  await page.click('#fe-cm [data-f="all"]');
  check(Math.abs(await tall() - h2) < 2, 'a repaint keeps the room it was given');
  await page.$eval('.fe-cm-new .fe-grip', e => e.dispatchEvent(new MouseEvent('dblclick', { bubbles: true })));
  check(await tall() < h2 - 60, 'a double click on the grip gives it back');
  await page.click('#fe-cm .fe-cm-new [data-a="cancel"]');
  await page.click('#fe-cm [data-f="open"]');

  // Another program rewrites the sentence, then deletes it.
  const was = readFileSync(doc, 'utf8');
  writeFileSync(doc, was.replace('The cost is twelve dollars a month for the small size.', 'It now costs fifteen dollars a month for the small size, taxes included.'));
  check(await until(() => page.$eval('#fe-cm', c => c.textContent.includes('Words edited')), 9000), 'a rewritten sentence keeps its comment');
  check(get(B).place.state === 'moved' && /fifteen dollars/.test(readFileSync(doc, 'utf8').slice(get(B).place.offset, get(B).place.offset + get(B).place.length)), 'on the words that replaced it', get(B).place);
  writeFileSync(doc, was.replace('The cost is twelve dollars a month for the small size.\n\n', ''));
  check(await until(() => page.$eval('#fe-cm', c => c.textContent.includes("Words gone")), 9000), "words that were deleted say so");
  await page.evaluate(() => { document.querySelector('#fe-page').scrollTop = 0; });
  await page.click(`${card(B)} .fe-cm-q`);
  check(await until(() => page.evaluate(() => { const p = document.querySelector('#fe-page').getBoundingClientRect(), c = [...document.querySelectorAll('#fe-page h2')].find(x => x.textContent.startsWith('Cost')).getBoundingClientRect(); return c.top > p.top && c.top < p.bottom; })), 'and opening the comment goes there');
  await shot('comment-gone');

  // The same words in several places, and nothing to say which.
  const twin = join(h.fixture, 'twin.md');
  writeFileSync(twin, 'Alpha\n\nSame line\n');
  const T = cli('--as', 'bfb', 'comments', 'new', twin, '--quote', 'Same line', 'Which one?').results[0].thread;
  writeFileSync(twin, `Wholly\n\nnew\n\n- Same line\n- Same line\n- Same line\n\n${filler(3)}\n`);
  // As on a second Mac, which never saw the text the comment was made on.
  for (const f of readdirSync(join(h.docsHome, 'docs'))) if (f.endsWith('.base')) unlinkSync(join(h.docsHome, 'docs', f));
  await openDoc(twin);
  await page.click(`${card(T)} .fe-cm-q`);
  const said = await until(() => page.$eval(`${card(T)} .fe-cm-state`, s => s.textContent.trim()).catch(() => ''));
  check(/^Place 1 of 3/.test(said), 'the card says how many places match', said);
  await page.click(`${card(T)} [data-a="spot"][data-v="1"]`);
  await page.click(`${card(T)} [data-a="spot"][data-v="1"]`);
  check(await page.$eval(`${card(T)} .fe-cm-state span`, s => s.textContent) === 'Place 3 of 3', 'the arrows step through them');
  check(await page.evaluate(() => { const r = [...CSS.highlights.get('bfb-cm-on')][0]; return [...document.querySelectorAll('#fe-page li')].findIndex(l => l.contains(r.startContainer)); }) === 2, 'and the page lights the one named');
  await shot('comment-places');
  await page.click(`${card(T)} [data-a="spot-keep"]`);
  const at = await until(() => { const t = cli('comments', 'list', twin, '--all')[0]; return t.place.state === 'anchored' && t.place; });
  check(at && at.line === 7, 'This one settles it', at);
} catch (err) {
  console.error(err);
  failed++;
} finally {
  await h.close();
}
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
