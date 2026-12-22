// The preview's bars: icons with tooltips, dividers between groups, Open in app as a
// split button listing the other ways to open it, and an HTML page's Page and Source
// switch in the header, where it stays while the source scrolls. Then the folder's
// files beside the preview, and Esc and the arrows after a click in an HTML page or PDF.
//
//   node e2e/preview-bar-walk.mjs [folder for screenshots]
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, THEME } from './harness.mjs';

const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const shots = process.argv[2];
const h = await launch();
try {
  await h.store.set('bfb-theme', THEME);
  const png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
  writeFileSync(join(h.fixture, 'pic.png'), Buffer.from(png, 'base64'));
  writeFileSync(join(h.fixture, 'page.html'), `<!doctype html>\n<html>\n<head>\n<style>\n.card { color: #fff; margin: 12px; }\n</style>\n</head>\n<body>\n${'<p>line</p>\n'.repeat(200)}</body>\n</html>\n`);
  const page = await h.browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const snap = async name => { if (shots) { await wait(300); await page.screenshot({ path: join(shots, `${name}-${THEME}.png`) }); } };
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe-tbody tr');
  await wait(300);
  const peek = async name => {
    await page.evaluate(n => [...document.querySelectorAll('#fe-tbody tr')].find(r => r.textContent.includes(n)).querySelector('a')?.click(), name);
    await wait(500);
  };
  const iconOnly = sel => page.$$eval(`${sel} .btn`, bs => bs.filter(b => b.checkVisibility()).map(b => ({ t: b.textContent.trim(), tip: !!(b.title || b.getAttribute('aria-label')), svg: !!b.querySelector('svg') })).filter(b => b.t || !b.tip || !b.svg));
  const seps = sel => page.$$eval(`${sel} .bar-sep`, s => s.filter(x => x.checkVisibility()).length);

  await peek('readme.md');
  check((await iconOnly('#fe-ql-hdr')).length === 0, 'every header button is an icon with a tooltip');
  check(await seps('#fe-ql-hdr') >= 2, 'dividers sit between the header groups');
  check(await page.$eval('#fe-ql-app', b => b.checkVisibility()) && await page.$eval('#fe-ql-app-more', b => b.checkVisibility()), 'a text file has Open in app as a split button in the header');
  check(await page.$eval('#fe-ql-modes', m => m.hidden), 'a file with no modes shows no switch');
  await page.click('#fe-ql-app-more');
  await page.waitForSelector('.fe-export-menu [data-act="ow:zed"]');
  const rows = await page.$$eval('.fe-export-menu .fe-ctx-item', r => r.map(x => x.textContent));
  check(rows.some(t => /Finder/.test(t)) && rows.some(t => /VS Code/.test(t)) && rows.some(t => /bash/i.test(t)), `its arrow lists the other ways to open it: ${rows.join(', ')}`);
  await snap('preview-text');
  await page.keyboard.press('Escape');
  await wait(100);

  await peek('pic.png');
  const imgBad = await iconOnly('#fe-ql-pic');
  check(imgBad.length === 0, `the picture bar is icons with tooltips: ${JSON.stringify(imgBad)}`);
  check(await seps('#fe-ql-pic') === 2, 'dividers set apart zoom, transform and copy');
  const row = await page.evaluate(() => { const at = s => document.querySelector(s).getBoundingClientRect(); return { h: at('#fe-ql-hdr').height, in: at('#fe-ql-pic').top >= at('#fe-ql-hdr').top && at('#fe-ql-pic').bottom <= at('#fe-ql-hdr').bottom, bars: [...document.querySelectorAll('#fe-ql-body .bar')].length }; });
  check(row.in && row.h <= 44 && row.bars === 0, `a picture's tools share the header's one row: ${JSON.stringify(row)}`);
  check(await page.$$eval('#fe-qlook :is(#fe-ql-app,[data-img="open"])', b => b.filter(x => x.checkVisibility()).length) === 1, 'a picture has one Open button');
  await page.click('#fe-ql-app-more');
  await page.waitForSelector('.fe-export-menu [data-act="ow:finder"]');
  check(true, 'its arrow lists the other ways to open it');
  await snap('preview-image');
  await page.keyboard.press('Escape');
  await wait(100);

  await peek('page.html');
  check(await page.$eval('#fe-ql-modes', m => !m.hidden && m.querySelectorAll('button svg').length === 2), 'an HTML page has Page and Source as icons in the header');
  await page.click('#fe-ql-modes [data-v="src"]');
  await wait(300);
  await page.$eval('#fe-ql-body', b => { b.scrollTop = 2000; });
  await wait(100);
  const stay = await page.evaluate(() => {
    const m = document.getElementById('fe-ql-modes').getBoundingClientRect(), h = document.getElementById('fe-ql-hdr').getBoundingClientRect();
    return { inside: m.top >= h.top && m.bottom <= h.bottom, scrolled: document.getElementById('fe-ql-body').scrollTop > 0 || [...document.querySelectorAll('#fe-ql-body *')].some(e => e.scrollTop > 0) };
  });
  check(stay.inside, `the switch stays in the header while the source scrolls: ${JSON.stringify(stay)}`);
  const colours = await page.$eval('#fe-ql-body', b => ({ key: [...b.querySelectorAll('.tok-key')].some(k => k.textContent === 'color'), num: [...b.querySelectorAll('.tok-num')].some(k => k.textContent === '#fff') }));
  check(colours.key && colours.num, `CSS inside the page's source is coloured as CSS: ${JSON.stringify(colours)}`);
  await page.$eval('#fe-ql-body', b => { b.scrollTop = 0; });
  await snap('preview-html');
  await page.click('#fe-ql-modes [data-v="page"]');
  await wait(300);
  check(!!(await page.$('#fe-ql-body iframe.fe-ql-html')), 'Page shows the page again');
  await peek('readme.md');
  check(await page.$eval('#fe-ql-modes', m => m.hidden), 'the switch leaves with the HTML file');

  // The files around it, and the keys that reach them wherever the keyboard is.
  const dir = join(h.fixture, 'around'); mkdirSync(dir);
  for (let i = 1; i <= 30; i++) writeFileSync(join(dir, `n${String(i).padStart(2, '0')}-a-file-with-quite-a-long-name.md`), `# File ${i}\n\nText ${i}\n`);
  writeFileSync(join(dir, 'a-page.html'), '<h1>Page</h1><p>Some words to click.</p><input id="box">');
  writeFileSync(join(dir, 'b-doc.pdf'), '%PDF-1.1\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj 2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj 3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 300]>>endobj\ntrailer<</Root 1 0 R>>\n');
  mkdirSync(join(dir, 'sub', 'lower'), { recursive: true });
  writeFileSync(join(dir, 'sub', 'inside.md'), '# Inside\n'); writeFileSync(join(dir, 'sub', 'lower', 'deep-one.txt'), 'x'.repeat(5000));
  await page.goto('file://' + dir + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe-tbody tr');
  await wait(300);
  const name = () => page.$eval('#fe-ql-name', n => n.textContent);
  const isOpen = () => page.$eval('#fe-qlook', q => q.style.display !== 'none');
  const at = () => page.$eval('#fe-ql-at', n => n.textContent);
  const middle = async () => { const b = await page.$eval('#fe-ql-body', e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await page.mouse.click(...b); await wait(250); };
  await peek('n05');
  check(await page.$$eval('#fe-ql-files [data-file]', r => r.length) === 32 && await at() === '7 of 32', `the folder's 32 files are listed beside the preview, at ${await at()}`);
  check(await page.$eval('#fe-ql-files [data-file].active', r => r.title.startsWith('n05') && getComputedStyle(r).backgroundColor !== getComputedStyle(r.nextElementSibling).backgroundColor), 'the open file is marked in the list, and it shows');
  await snap('preview-files');
  await page.click('#fe-ql-next'); await wait(250);
  check((await name()).startsWith('n06') && await at() === '8 of 32', 'Next shows the next file');
  await page.click('#fe-ql-prev'); await wait(250);
  check((await name()).startsWith('n05'), 'Previous goes back');
  await page.evaluate(() => [...document.querySelectorAll('#fe-ql-files [data-file]')].find(r => r.title.startsWith('n30')).click()); await wait(250);
  check((await name()).startsWith('n30') && await page.$eval('#fe-ql-next', b => b.disabled), 'a row in the list opens its file, and Next stops at the last');
  await page.keyboard.press('ArrowUp'); await wait(250);
  check((await name()).startsWith('n29'), 'the arrows carry on from there');
  const chromeTabs = (await h.browser.pages()).length;
  const n28 = await page.evaluateHandle(() => [...document.querySelectorAll('#fe-ql-files [data-file]')].find(r => r.title.startsWith('n28')));
  await n28.click({ button: 'middle' }); await wait(900);
  const kept = await page.$$eval('#fe-tabs .fe-tab:not(.temp)', ts => ts.map(t => t.title.split('\n')[0].split('/').pop()));
  check(kept.some(t => t.startsWith('n28')) && (await h.browser.pages()).length === chromeTabs && (await name()).startsWith('n29') && await isOpen(), `a middle click on a row keeps its file as a bfb tab and leaves the preview as it was: ${kept}`);
  await page.keyboard.press('l'); await wait(150);
  check(!(await page.$eval('#fe-ql-files', f => f.checkVisibility())) && await page.$eval('#fe-ql-step', f => f.checkVisibility()), 'l hides the list and keeps Previous and Next');
  await page.keyboard.press('l'); await wait(150);

  // The list finds, sorts, keeps to a kind, and opens folders in place.
  const listed = () => page.$$eval('#fe-qf-rows > .row', rs => rs.map(r => ('dir' in r.dataset ? '/' : '') + r.querySelector('span').textContent));
  await page.click('#fe-qf-rows [data-dir]'); await page.waitForFunction(() => [...document.querySelectorAll('#fe-qf-rows [data-file]')].some(r => r.textContent.includes('inside.md')), { timeout: 4000 });
  check((await listed()).some(t => t === '/lower'), 'a subfolder opens in place, with its own folders in it');
  await page.evaluate(() => [...document.querySelectorAll('#fe-qf-rows [data-file]')].find(r => r.textContent.includes('inside.md')).click()); await wait(300);
  check(await name() === 'inside.md' && await page.$eval('#fe-qf-rows .active', r => r.textContent.includes('inside.md')) && await at() === '33 of 33' || /of 33$/.test(await at()), `a file in it opens, and Previous and Next count it: ${await at()}`);
  check(/look=sub%2Finside\.md/.test(page.url()), `the address names it: ${page.url().split('#')[1]}`);
  await page.keyboard.press('/'); await wait(100);
  check(await page.evaluate(() => document.activeElement?.id) === 'fe-qf-q', '/ goes to Find in the list');
  await page.keyboard.type('deep one'); await page.waitForFunction(() => document.querySelectorAll('#fe-qf-rows [data-file]').length === 1, { timeout: 5000 }).catch(() => null);
  const hit = await page.$$eval('#fe-qf-rows [data-file]', rs => rs.map(r => ({ n: r.querySelector('span').textContent, in: r.querySelector('i')?.textContent, m: r.querySelector('mark')?.textContent })));
  check(JSON.stringify(hit) === JSON.stringify([{ n: 'deep-one.txt', in: 'sub/lower', m: 'deep' }]), `Find reaches two folders down and says where: ${JSON.stringify(hit)}`);
  await snap('preview-files-find');
  await page.keyboard.press('Enter'); await wait(300);
  check(await name() === 'deep-one.txt', 'Enter shows the first match');
  await page.keyboard.press('/'); await page.keyboard.type('n05'); await wait(500);
  check((await page.$$eval('#fe-qf-rows [data-file]', rs => rs.map(r => r.querySelector('i')?.textContent ?? ''))).join('|') === '', 'a file in the folder itself is found once, with no path beside it');
  await page.keyboard.press('Escape'); await wait(150);
  check(await page.$eval('#fe-qf-q', q => q.value) === '' && await isOpen(), 'Esc clears Find and leaves the preview open');
  const pickFrom = async (btn, label) => { await page.click(btn); await wait(150); await page.$$eval('.fe-ctx-item[data-id]', (rs, l) => rs.find(r => r.textContent.startsWith(l)).click(), label); await wait(200); };
  await pickFrom('#fe-qf-sort', 'Largest');
  const sizes = await page.$$eval('#fe-qf-rows > [data-file]', rs => rs.map(r => r.querySelector('em')?.textContent));
  check(sizes.every(Boolean) && (await listed())[0] === '/sub', `sorted by size, each row says its size and folders stay on top: ${sizes.slice(0, 3)}`);
  await pickFrom('#fe-qf-type', 'PDF');
  check((await listed()).filter(t => !t.startsWith('/')).join() === 'b-doc.pdf', `one kind of file leaves only that kind: ${await listed()}`);
  await snap('preview-files-kind');
  await pickFrom('#fe-qf-type', 'Every kind'); await pickFrom('#fe-qf-sort', 'As in the folder');
  await page.click('#fe-qf-rows [data-dir]'); await wait(150);
  await page.keyboard.press('Escape'); await wait(200);

  for (const [file, what] of [['a-page', 'an HTML page'], ['b-doc', 'a PDF']]) {
    await peek(file); await wait(500); await middle();
    await page.keyboard.press('ArrowDown'); await wait(350);
    check(!(await name()).startsWith(file), `after a click in ${what}, Down shows the next file`);
    await page.keyboard.press('ArrowUp'); await wait(700); await middle();
    if (file === 'b-doc') await snap('preview-pdf');
    await page.keyboard.press('Escape'); await wait(250);
    check(!(await isOpen()), `after a click in ${what}, Esc closes the preview`);
  }
  await peek('a-page'); await wait(500);
  const frame = page.frames().find(f => f !== page.mainFrame() && f.url().endsWith('a-page.html'));
  await frame.click('#box'); await page.keyboard.type('jl '); await wait(200);
  check(await frame.$eval('#box', b => b.value) === 'jl ' && (await name()) === 'a-page.html', 'typing in the page stays in the page');
  await page.keyboard.press('Escape'); await wait(250);
  check(!(await isOpen()), 'Esc still closes it from a box in the page');

  await peek('n05');
  await page.keyboard.press('d'); await wait(400);
  check(!(await page.$eval('#fe-ql-files', f => f.checkVisibility())) && !(await page.$eval('#fe-ql-step', f => f.checkVisibility())), 'docked, the folder itself is in view, so the list goes');
  // Every header button must stay in view however narrow the docked pane is, on the file with the most of them.
  const outside = () => page.evaluate(() => {
    const box = document.getElementById('fe-ql-dialog').getBoundingClientRect();
    return [...document.querySelectorAll('#fe-ql-hdr :is(.btn,button)')].filter(b => b.checkVisibility()).filter(b => { const r = b.getBoundingClientRect(); return r.right > box.right + 1 || r.left < box.left - 1; }).map(b => b.id || b.title);
  });
  await peek('a-page'); await wait(300);
  for (const wide of [420, 320]) {
    await page.$eval('#fe-qlook', (q, w) => { q.style.width = w + 'px'; }, wide); await wait(150);
    const cut = await outside();
    check(cut.length === 0, `docked at ${wide} wide, every button is in view${cut.length ? `: cut off ${cut.join(', ')}` : ''}`);
    await snap(`preview-docked-${wide}`);
  }
  await page.$eval('#fe-qlook', q => { q.style.width = ''; });
  const side = async w => { await page.click('#fe-ql-dock'); await wait(200); await page.setViewport({ width: w, height: 900 }); await wait(200); await page.click('#fe-ql-dock'); await wait(400); return page.evaluate(() => ({ side: document.querySelector('#fe-rail-ask').checkVisibility() && document.querySelector('#fe-sidebar, #fe-side').getBoundingClientRect().width > 100, dock: Math.round(document.querySelector('#fe-qlook').getBoundingClientRect().width) })); };
  const big = await side(3440), small = await side(1400);
  check(big.side && big.dock > 900 && !small.side, `docked on an ultrawide screen the sidebar stays and the preview has room; in a small window the sidebar folds: ${JSON.stringify({ big, small })}`);
  await page.click('#fe-ql-dock'); await wait(300);
  check(await page.$eval('#fe-ql-files', f => f.checkVisibility()), 'floating again, the list is back');
  const listAt = async w => { await page.setViewport({ width: w, height: 900 }); await wait(250); return page.$eval('#fe-ql-files', f => f.checkVisibility()); };
  const fits = [await listAt(740), await listAt(1400)];
  check(fits.join() === 'false,true', `the list goes while the window is too narrow for it, and comes back: ${fits}`);
} finally {
  for (const r of results) console.log(r);
  console.log(`${results.filter(r => r.startsWith('PASS')).length} pass, ${results.filter(r => r.startsWith('FAIL')).length} fail`);
  await h.close();
}
