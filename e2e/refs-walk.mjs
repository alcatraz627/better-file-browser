// The references between the files of ~/.claude, and the kept preview they open into: a hover card
// whose Keep open button turns it into a window that can be dragged, sized, stacked beside others,
// closed with Esc and opened as a tab; paths written in any other document, linked the same way; and Show contents in the Open with menu, which opens that
// window and not a terminal.
//
// References only link on a page under /Users/<name>/.claude, which a throwaway profile cannot
// have, so the pages sit in /Users/Shared/.claude (writable by every account and never anyone's
// notes). The walk refuses to run if that folder already exists, and removes it when it ends.
//
//   node e2e/refs-walk.mjs   (BFB_THEME=light for the light theme)
import { mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { launch, applyTheme, shot } from './harness.mjs';

const ROOT = '/Users/Shared/.claude';
if (existsSync(ROOT)) { console.error(`FAIL ${ROOT} is already there; the walk will not touch it`); process.exit(1); }

let failed = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}${ok || got === undefined ? '' : `  got: ${JSON.stringify(got)}`}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms = 5000) => { const end = Date.now() + ms; for (;;) { const v = await fn(); if (v || Date.now() > end) return v; await sleep(80); } };

const doc = (name, about, body) => `---\nname: ${name}\ndescription: ${about}\ntriggers:\n  - topic:${name}\n---\n# ${name}\n\n${body}\n`;
const filler = Array.from({ length: 40 }, (_, i) => `Line ${i + 1} of a long page that scrolls inside its window.`).join('\n\n');
mkdirSync(`${ROOT}/rules`, { recursive: true });
mkdirSync(`${ROOT}/features`, { recursive: true });
mkdirSync(`${ROOT}/skills`, { recursive: true });
writeFileSync(`${ROOT}/rules/shell.md`, doc('Shell', 'One command per call, nothing chained. Ask a tool for less with `rg -m 5` (or `sed -n`). Never dump the **whole** environment. Read one value by name.', `Ask a tool for less output.\n\n| Do | Run |\n|---|---|\n| list | \`ls\` |\n\n${filler}\n\n## Deleting files\n\nUse the trash.\n\n${filler}`));
writeFileSync(`${ROOT}/rules/testing.md`, doc('Testing', 'Run the change before calling it done.', 'Collect is not run.'));
writeFileSync(`${ROOT}/features/guide.md`, doc('Guide', 'How the rules fit.', 'See `rules/shell.md` and `rules/testing.md`.\n\nA path that is not there: `rules/missing.md`.'));

const SHIPPED = { name: 'Show contents', cmd: 'cat', terminal: true, filesOnly: true };
const h = await launch();
try {
  // Settings as an older profile kept them: the shipped line is still among the rows.
  await h.store.edit('bfb-settings-v1', s => { s.openWith = [SHIPPED, { name: 'Run with bash', cmd: 'bash', terminal: true, filesOnly: true }]; });
  const page = await h.open(`${ROOT}/features`);
  page.on('pageerror', e => check(false, `no page error (${e.message})`));
  await applyTheme(page);
  await page.setViewport({ width: 1300, height: 900 });
  await page.goto(`file://${ROOT}/features/guide.md`, { waitUntil: 'load' });
  await page.waitForSelector('.fe-md');

  // The references are links, and a path that names nothing stays plain.
  check(await until(async () => (await page.$$('.fe-ref')).length === 2), 'two references on the page are links');
  check(await page.$$eval('.fe-md code', c => c.filter(x => !x.closest('.fe-ref')).map(x => x.textContent).join()) === 'rules/missing.md', 'a path to a file that is not there stays text');

  const peeks = () => page.$$eval('.fe-peek', l => l.map(w => ({ path: w.dataset.path, z: Number(getComputedStyle(w).zIndex), r: { left: w.offsetLeft, top: w.offsetTop, width: w.offsetWidth, height: w.offsetHeight } })));
  const keepFrom = async nth => {
    const link = (await page.$$('.fe-ref'))[nth];
    await link.hover();
    await page.waitForSelector('.fe-ref-card [data-keep]', { visible: true });
    await until(() => page.$eval('.fe-ref-card .fe-ref-name', n => n.textContent !== '').catch(() => false));
    await sleep(500);   // the card has finished rising
    const at = await page.$eval('.fe-ref-card', c => { const r = c.getBoundingClientRect(); return { left: r.left, top: r.top }; });
    return at;
  };

  // The card is cut to be scanned: a lead, a point a line with its code drawn, the sections, and the triggers by kind.
  await keepFrom(0);
  const said = await page.$eval('.fe-ref-card', c => ({ lead: c.querySelector('.fe-ref-lead').textContent, points: [...c.querySelectorAll('.fe-ref-points li')].map(l => l.textContent), code: c.querySelectorAll('.fe-ref-points code').length, bold: c.querySelector('.fe-ref-points strong')?.textContent, secs: [...c.querySelectorAll('.fe-ref-sec')].map(s => s.textContent), rows: [...c.querySelectorAll('dt')].map(d => d.textContent) }));
  check(said.lead === 'One command per call, nothing chained.' && said.points.length === 3 && said.code === 2 && said.bold === 'whole', 'the card leads with one line, then a point a line, drawn as Markdown', said);
  check(said.secs.join() === 'Deleting files' && said.rows.join() === 'Inside,Topic', 'and lists the parts of the file and what brings it up', said);

  // Open here reads the file inside the page, under the line that names it, and a part's name goes to that part.
  await page.click('.fe-ref-card [data-here]');
  await page.waitForSelector('.fe-peek.inline .fe-md table');
  const inl = () => page.evaluate(() => {
    const el = document.querySelector('.fe-peek.inline'), b = el?.querySelector('.fe-peek-body');
    return el && { after: el.previousElementSibling?.textContent.slice(0, 17), next: el.nextElementSibling?.textContent.slice(0, 6), ids: el.querySelectorAll('[id]').length, h: el.offsetHeight, top: b.scrollTop, held: el.contains(document.activeElement), all: document.querySelectorAll('.fe-peek').length };
  });
  await until(async () => (await inl()).ids === 0);
  let i = await inl();
  check(i.after === 'See rules/shell.m' && i.next === 'A path' && i.ids === 0 && i.held && i.all === 1, 'the file opens in the page, between the line that names it and the next', i);
  await sleep(300);
  await shot(page, 'refs-inline');
  const foot = await (await page.$('.fe-peek.inline .fe-peek-rz')).boundingBox();
  await page.mouse.move(foot.x + 200, foot.y + 4); await page.mouse.down(); await page.mouse.move(foot.x + 200, foot.y + 84, { steps: 5 }); await page.mouse.up();
  check(Math.abs((await inl()).h - i.h - 80) <= 3, 'its foot sizes it', [(await inl()).h, i.h]);
  await page.evaluate(() => document.querySelector('.fe-peek.inline').focus());
  await page.keyboard.press('Escape'); await sleep(150);
  check(!await inl() && page.url().endsWith('guide.md'), 'Esc folds it away and stays on the page');
  await page.mouse.move(5, 890); await sleep(300);
  await keepFrom(0);
  await page.click('.fe-ref-card .fe-ref-sec');
  await until(async () => (await inl())?.top > 200);
  i = await inl();
  check(i?.top > 200 && await page.evaluate(() => { const b = document.querySelector('.fe-peek.inline .fe-peek-body').getBoundingClientRect(), t = [...document.querySelectorAll('.fe-peek.inline h2')].find(x => x.textContent.includes('Deleting')).getBoundingClientRect(); return Math.round(t.top - b.top); }).then(d => (i.off = d) >= 0 && d < 40), 'a part named on the card opens the file at that part', i);
  await page.click('.fe-peek.inline [data-act="close"]');
  await page.mouse.move(5, 890); await sleep(300);

  // The card has the button, and the button turns it into a window at its own spot.
  const at = await keepFrom(0);
  await shot(page, 'refs-card');
  check(await page.$eval('.fe-ref-card [data-keep]', b => b.title === 'Keep open' && b.querySelector('svg') !== null), 'the card has a Keep open button, an icon with its tooltip');
  await page.click('.fe-ref-card [data-keep]');
  await page.waitForSelector('.fe-peek');
  check(!await page.$('.fe-ref-card'), 'the card is gone');
  let w = await peeks();
  check(w.length === 1 && w[0].path === `${ROOT}/rules/shell.md`, 'the file opens in a window', w);
  check(Math.abs(w[0].r.left - at.left) <= 2 && Math.abs(w[0].r.top - at.top) <= 2, 'at the card\'s own spot', [w[0].r, at]);
  check(await until(() => page.$eval('.fe-peek .fe-md', m => m.textContent.includes('Ask a tool for less output') && !!m.querySelector('table')).catch(() => false)), 'drawn as Markdown, with its table');
  await sleep(600);
  await shot(page, 'refs-peek');

  // It does not block the page, and drags by its title bar.
  await page.mouse.click(40, 700);
  check((await peeks()).length === 1, 'a press on the page leaves it open');
  const head = await (await page.$('.fe-peek-head')).boundingBox();
  await page.mouse.move(head.x + head.width / 2, head.y + 12);
  await page.mouse.down();
  await page.mouse.move(head.x + head.width / 2 - 120, head.y + 12 + 90, { steps: 8 });
  await page.mouse.up();
  const moved = (await peeks())[0].r;
  check(Math.abs(moved.left - (w[0].r.left - 120)) <= 3 && Math.abs(moved.top - (w[0].r.top + 90)) <= 3, 'the title bar drags it', [moved, w[0].r]);
  check(!!await page.$('.fe-peek') && page.url().endsWith('guide.md'), 'letting go leaves the page and the window as they are');

  // Sized from the corner, and the size is kept for the next one.
  const rz = await (await page.$('.fe-peek-rz')).boundingBox();
  await page.mouse.move(rz.x + 8, rz.y + 8);
  await page.mouse.down();
  await page.mouse.move(rz.x + 8 + 90, rz.y + 8 + 60, { steps: 8 });
  await page.mouse.up();
  const grown = (await peeks())[0].r;
  check(Math.abs(grown.width - (moved.width + 90)) <= 3 && Math.abs(grown.height - (moved.height + 60)) <= 3, 'the corner sizes it', [grown, moved]);

  // Several at once; a press brings one up; Esc closes the one the keyboard is in.
  await page.mouse.click(40, 700);
  await keepFrom(1);
  await page.click('.fe-ref-card [data-keep]');
  await until(async () => (await peeks()).length === 2);
  w = await peeks();
  const [one, two] = ['shell', 'testing'].map(n => w.find(x => x.path.endsWith(`${n}.md`)));
  check(w.length === 2 && two.z > one.z, 'a second file opens beside the first, in front of it', w);
  check(Math.abs(two.r.width - grown.width) <= 3 && Math.abs(two.r.height - grown.height) <= 3, 'at the size the last one was left at', [two.r, grown]);
  await sleep(600);
  await shot(page, 'refs-two');
  await page.mouse.click(one.r.left + 60, one.r.top + one.r.height / 2);
  w = await peeks();
  check(w.find(x => x.path.endsWith('shell.md')).z > w.find(x => x.path.endsWith('testing.md')).z, 'a press on the first brings it to the front', w);
  await page.keyboard.press('Escape');
  await sleep(150);
  w = await peeks();
  check(w.length === 1 && w[0].path.endsWith('testing.md') && page.url().endsWith('guide.md'), 'Esc closes the window the keyboard is in, and nothing else', w);

  // Open as a tab: the file becomes a tab here and the page goes to it.
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('.fe-peek [data-act="tab"]')]);
  await page.waitForSelector('#fe-tabs .fe-tab.on');
  check(page.url().endsWith('/rules/testing.md') && await page.$$eval('#fe-tabs .fe-tab', t => t.length) === 2, 'its own button opens the file as a tab and goes there');

  // Show contents opens the window and not a terminal; the old default line shows once, as the built-in row.
  await page.click('#fe-open-with');
  await page.waitForSelector('.fe-ctx-item[data-act="ow:peek"]');
  const items = await page.$$eval('.fe-ctx-item', r => r.map(x => x.textContent.trim()));
  check(items.filter(t => t === 'Show contents').length === 1 && items.includes('Run with bash'), 'Open with lists Show contents once and keeps the other commands', items);
  await page.click('.fe-ctx-item[data-act="ow:peek"]');
  await page.waitForSelector('.fe-peek');
  await sleep(300);
  check(await page.$eval('#fe-toast', t => !t.classList.contains('show')), 'and no launcher is asked for');
  check((await peeks()).length === 1 && (await peeks())[0].path.endsWith('/rules/testing.md'), 'the file opens in a window of its own');
  await sleep(600);
  await shot(page, 'refs-show-contents');

  // The window draws every kind of file the preview does.
  writeFileSync(`${h.fixture}/wide.svg`, '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"><rect width="1200" height="600" fill="#3a7"/></svg>');
  writeFileSync(`${h.fixture}/sheet.csv`, 'name,size\n' + Array.from({ length: 60 }, (_, i) => `row ${i},${i}`).join('\n') + '\n');
  writeFileSync(`${h.fixture}/doc.pdf`, '%PDF-1.1\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj 2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj 3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 300]>>endobj\ntrailer<</Root 1 0 R>>\n');
  await page.goto(`file://${h.fixture}/`, { waitUntil: 'load' }); await page.waitForSelector('#fe-tbody tr');
  const inWindow = async (file, sel) => {
    await page.evaluate(n => document.querySelector(`#fe-tbody tr a[href$="${n}"]`).click(), file); await sleep(400);
    await page.click('#fe-ql-app-more'); await page.waitForSelector('.fe-ctx-item[data-act="ow:peek"]'); await page.click('.fe-ctx-item[data-act="ow:peek"]');
    await page.waitForSelector(`.fe-peek ${sel}`, { timeout: 5000 }).catch(() => null); await sleep(500);
    const got = await page.evaluate(s => { const w = document.querySelector('.fe-peek'), b = w?.querySelector('.fe-peek-body').getBoundingClientRect(), x = w?.querySelector(s), r = x?.getBoundingClientRect(); return r && { front: w.contains(document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)), inside: r.left >= b.left - 1 && r.right <= b.right + 1, w: Math.round(r.width), h: Math.round(r.height), room: [Math.round(b.width), Math.round(b.height)] }; }, sel);
    await shot(page, `refs-window-${file.split('.')[1]}`);
    return got;
  };
  const shut = async () => { await page.click('.fe-peek [data-act="close"]'); await sleep(200); };
  const pic = await inWindow('wide.svg', 'img');
  check(pic?.front && pic.inside && pic.w > 200 && await page.$eval('.fe-peek .fe-ql-imgbar', b => b.checkVisibility()), 'from the preview, the window comes to the front; a picture fits it, with its tools over it', pic);
  await shut();
  const pdf = await inWindow('doc.pdf', 'embed.fe-ql-pdf');
  check(pdf?.inside && pdf.h >= pdf.room[1] - 2, 'a PDF fills the window', pdf);
  await shut();
  const sheet = await inWindow('sheet.csv', '.fe-ql-table');
  check(sheet?.inside && sheet.h > sheet.room[1] && await page.$eval('.fe-peek-body', b => { b.scrollTop = 200; return b.scrollTop === 200; }), 'a table scrolls inside the window', sheet);
  await shut();

  // Paths written in any document are links to what they name, wherever it says them from; the file is not changed.
  const tea = `${h.fixture}/tea`, dash = `${tea}/docs/dashboard.md`;
  for (const d of ['.git', 'docs', 'runs', 'reports', 'scripts', 'pics']) mkdirSync(`${tea}/${d}`, { recursive: true });
  writeFileSync(`${tea}/runs/20260101-green-batch1.jsonl`, '{"leaf":"green","grams":3}\n{"leaf":"green","grams":4}\n');
  writeFileSync(`${tea}/runs/20260101-green-batch2.jsonl`, '{"leaf":"green","grams":5}\n');
  for (const n of ['a', 'b', 'c']) writeFileSync(`${tea}/reports/mix-${n}-full.csv`, 'leaf,water,minutes\ngreen,200,2\nblack,250,4\n');
  writeFileSync(`${tea}/scripts/brew.py`, '#!/usr/bin/env python3\n# Time one pot of tea. Rings when it is done.\nimport time\n\nprint("tea")\n');
  writeFileSync(`${tea}/pics/pot.svg`, '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="160"><rect width="300" height="160" fill="#3a7"/></svg>');
  writeFileSync(`${tea}/PLAN.md`, '# The plan\n\nWarm the pot first.\n\n## Steps\n\nPour.\n');
  const text = '# Tea\n\n| File | What it is |\n|---|---|\n| `reports/mix-*-full.csv` | Every mix |\n| `runs/20260101-green-batch1.jsonl`, `-batch2.jsonl` | Two runs |\n| `runs/` | All runs |\n| `pics/pot.svg` | The pot |\n\nRun `brew.py` as `PLAN.md:7` says. Not `missing.md`, nor `python3 brew.py <root>`.\n\n```\nscripts/brew.py\n```\n';
  writeFileSync(dash, text);
  await page.goto(`file://${dash}`, { waitUntil: 'load' }); await page.waitForSelector('.fe-md');
  await until(async () => (await page.$$('.fe-ref')).length >= 7);
  await sleep(300);
  const linked = await page.$$eval('.fe-ref', (l, root) => l.map(a => [a.textContent, decodeURIComponent(a.getAttribute('href')).replace(`file://${root}/`, '')].join(' > ')), tea);
  check(linked.join('\n') === ['reports/mix-*-full.csv > reports/', 'runs/20260101-green-batch1.jsonl > runs/20260101-green-batch1.jsonl', '-batch2.jsonl > runs/20260101-green-batch2.jsonl', 'runs/ > runs/', 'pics/pot.svg > pics/pot.svg', 'brew.py > scripts/brew.py', 'PLAN.md:7 > PLAN.md#L7'].join('\n'), 'each path is a link to what it names; what names nothing, a command and a code block stay text', linked);
  const cardOf = async (words, name) => {
    await page.mouse.move(5, 890); await sleep(350);
    const link = await page.evaluateHandle(w => [...document.querySelectorAll('.fe-ref')].find(a => a.textContent === w), words);
    await link.hover();
    await until(() => page.$eval('.fe-ref-card', c => !/Reading/.test(c.textContent)).catch(() => false));
    await sleep(450);
    await shot(page, `paths-${name}`);
    return page.$eval('.fe-ref-card', c => ({ badge: c.querySelector('.fe-ref-kind:has(svg) small')?.textContent, text: c.innerText.replace(/\s+/g, ' '), links: [...c.querySelectorAll('.fe-ref-list a')].map(a => a.querySelector('span').textContent), pic: !!c.querySelector('img')?.naturalWidth }));
  };
  let k = await cardOf('reports/mix-*-full.csv', 'pattern');
  check(k.badge === '3 files' && k.links.join() === 'mix-a-full.csv,mix-b-full.csv,mix-c-full.csv', 'a pattern lists the files it matches', k);
  k = await cardOf('-batch2.jsonl', 'data');
  check(k.badge === 'jsonl' && /Rows 1/.test(k.text) && /Holds leaf, grams/.test(k.text), 'data says how much there is and what it holds', k);
  k = await cardOf('runs/', 'folder');
  check(k.badge === 'folder' && k.links.length === 2, 'a folder lists what is in it', k);
  k = await cardOf('pics/pot.svg', 'picture');
  check(k.pic, 'a picture shows', k);
  k = await cardOf('brew.py', 'script');
  check(/Time one pot of tea\./.test(k.text), 'a script says what its first comment says', k);
  await page.click('.fe-ref-card [data-here]');
  check(await until(() => page.$eval('.fe-peek.inline', e => e.textContent.includes('import time')).catch(() => false)), 'and opens right there in the page');
  await page.keyboard.press('Escape');
  check(readFileSync(dash, 'utf8') === text, 'the document on disk is as it was');
  await page.mouse.move(5, 890); await sleep(300);
  await page.evaluate(() => [...document.querySelectorAll('.fe-ref')].find(a => a.textContent === 'brew.py').addEventListener('click', e => { window.went = e.currentTarget.href; e.preventDefault(); }));
  await page.evaluate(() => [...document.querySelectorAll('.fe-ref')].find(a => a.textContent === 'brew.py').click());
  check((await page.evaluate(() => window.went)).endsWith('/tea/scripts/brew.py'), 'a click goes to the file');
} catch (err) {
  console.error(err);
  failed++;
} finally {
  await h.close();
  rmSync(ROOT, { recursive: true, force: true });
}
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
