// Moving between pages draws the next page whole: the cover shown before it
// paints is the theme's own background (a light theme never flashes dark), the
// Notes list is there from the first frame, and a diagram seen before draws at
// once instead of after "Rendering diagram".
//
//   node e2e/nav-walk.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch } from './harness.mjs';

const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const h = await launch();
try {
  const store = join(h.fixture, 'nav-notes');
  mkdirSync(store, { recursive: true });
  writeFileSync(join(store, 'one.md'), '---\ntitle: "First note"\n---\nbody\n');
  writeFileSync(join(store, 'two.md'), '---\ntitle: "Second note"\n---\nbody\n');
  await h.store.set('bfb-theme', 'light');
  await h.store.set('bfb-settings-v1', { showSidebar: true, notesRoot: store });
  await h.store.set('bfb-lens-v1', 'notes');
  const page = await h.browser.newPage();
  await page.setViewport({ width: 1200, height: 800 });
  // Each page records what its cover looked like and whether the notes list
  // changed after the shell first appeared.
  await page.evaluateOnNewDocument(() => {
    const seen = { cover: '', notesLate: 0, diagramWait: false, shell: false };
    window.__nav = seen;
    new MutationObserver(list => {
      const pre = document.getElementById('bfb-preload');
      if (pre && !seen.cover) { seen.cover = pre.textContent.match(/((?:rgba?|oklch|oklab|color)\([^)]*\)|#[0-9a-f]+)\s*!important/i)?.[1] ?? ''; seen.cards = (pre.textContent.match(/linear-gradient/g) ?? []).length; }
      if (!seen.shell && document.getElementById('fe-nt-list')) { seen.shell = true; seen.first = document.querySelectorAll('#fe-nt-list .fe-nt-item').length; return; }
      if (!seen.shell) return;
      for (const m of list) {
        if ((m.target.id === 'fe-nt-list' || m.target.closest?.('#fe-nt-list')) && m.type === 'childList') seen.notesLate++;
        if (m.target.classList?.contains('fe-md-mermaid-view') && /Rendering diagram/.test(m.target.textContent)) seen.diagramWait = true;
      }
      if (document.querySelector('.fe-md-mermaid-view')?.textContent.includes('Rendering diagram')) seen.diagramWait = true;
    }).observe(document, { subtree: true, childList: true, characterData: true });
  });

  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe-nt-list .fe-nt-item', { timeout: 8000 });
  const bg = await page.$eval('#fe', e => getComputedStyle(e).backgroundColor);
  await sleep(300);

  await page.goto('file://' + h.fixture + '/nested/', { waitUntil: 'load' });
  await sleep(800);
  const second = await page.evaluate(() => window.__nav);
  check(second.cover === bg && second.cards >= 1, `the cover before the next page paints is the page's own background with the app's cards drawn in: ${second.cover} vs ${bg}, ${second.cards} card(s)`);
  check(second.first === 2 && second.notesLate === 0, `the notes list is there from the first frame and does not redraw: ${JSON.stringify({ first: second.first, late: second.notesLate })}`);

  // A diagram met a second time draws straight away.
  await page.goto('file://' + h.fixture + '/readme.md', { waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelector('.fe-md-mermaid-view .dl-world svg'), { timeout: 10000 });
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.goto('file://' + h.fixture + '/readme.md', { waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelector('.fe-md-mermaid-view .dl-world svg'), { timeout: 10000 });
  const again = await page.evaluate(() => window.__nav);
  check(!again.diagramWait, `a diagram seen before draws without "Rendering diagram": ${JSON.stringify({ wait: again.diagramWait })}`);

  // A folder's filter and open preview live in its address: each change replaces it, Back from a
  // file comes to the folder as it was left, and one more Back leaves the folder.
  await page.goto('file://' + h.fixture + '/nested/', { waitUntil: 'load' });
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe-tbody tr[data-idx]');
  const steps = await page.evaluate(() => history.length);
  await page.click('#fe-search');
  await page.keyboard.type('notes');
  await page.keyboard.press('Escape');
  await page.click('#fe-search', { clickCount: 3 });
  await page.keyboard.type('no');
  await sleep(300);
  const folder = () => page.evaluate(() => ({ hash: decodeURIComponent(location.hash), q: document.getElementById('fe-search').value, rows: [...document.querySelectorAll('#fe-tbody tr[data-idx] .fe-nm')].map(n => n.textContent).filter(n => n !== 'Parent Directory'), look: document.getElementById('fe-qlook').checkVisibility() ? document.getElementById('fe-ql-name').textContent : '', bar: !document.getElementById('fe-filter-bar').hidden }));
  const typed = await folder();
  check(typed.hash === '#find={"name":"no"}' && await page.evaluate(() => history.length) === steps, `the filter is in the address, with no step added to Back: ${JSON.stringify(typed)}`);
  await page.evaluate(() => { document.getElementById('fe-search').blur(); [...document.querySelectorAll('#fe-tbody tr[data-idx]')].find(r => r.querySelector('.fe-nm')?.textContent === 'notes.txt').click(); });
  await page.waitForFunction(() => location.hash.includes('look='), { timeout: 4000 }).catch(() => {});
  check((await folder()).hash === '#find={"name":"no"}&look=notes.txt', `so is the file in the preview: ${(await folder()).hash}`);
  await page.goto('file://' + h.fixture + '/notes.txt', { waitUntil: 'load' });
  await page.goBack({ waitUntil: 'load' });
  await page.waitForSelector('#fe-tbody tr[data-idx]');
  await sleep(500);
  const back = await folder();
  check(back.q === 'no' && back.rows.join() === typed.rows.join() && back.look === 'notes.txt' && !back.bar, `Back from a file brings back the filter and the preview: ${JSON.stringify(back)}`);
  await page.keyboard.press('Escape');
  await sleep(200);
  check((await folder()).hash === '#find={"name":"no"}', `closing the preview leaves the filter: ${(await folder()).hash}`);
  await page.click('#fe-search');
  await page.keyboard.press('Escape');
  await sleep(300);
  check(!(await folder()).hash && !page.url().includes('#'), `and clearing the filter leaves a plain address: ${page.url().split('/').pop() || '/'}`);
  await page.goBack({ waitUntil: 'load' });
  check(page.url().endsWith('/nested/'), 'one Back then leaves the folder');
  await page.goto('file://' + h.fixture + '/#look=no-such-file.md', { waitUntil: 'load' });
  await page.waitForSelector('#fe-tbody tr[data-idx]');
  await sleep(300);
  check(!(await folder()).look, 'an address naming a file that is gone just shows the folder');

  // The sidebar and the path bar: a middle click keeps a bfb tab behind, never a Chrome one.
  const p1 = await h.browser.newPage();
  await p1.setViewport({ width: 1300, height: 800 });
  await p1.goto('file://' + h.fixture + '/nested/', { waitUntil: 'load' });
  await p1.waitForSelector('#fe-nt-list .fe-nt-item a[href]');
  const had = (await h.browser.pages()).length, keptNow = () => p1.$$eval('#fe-tabs .fe-tab:not(.temp)', t => t.length);
  await p1.click('#fe-nt-list .fe-nt-item a[href]', { button: 'middle' });
  await sleep(500);
  const one = await keptNow();
  await p1.evaluate(() => { const c = [...document.querySelectorAll('#fe-bc a[href]')].filter(a => a.checkVisibility() && a.href !== location.href).at(-1); c.dataset.walk = '1'; });
  const crumb = await p1.$eval('#fe-bc [data-walk]', a => decodeURIComponent(a.href));
  await p1.click('#fe-bc [data-walk]', { button: 'middle' });
  await sleep(500);
  check(one === 1 && await keptNow() === 2 && (await h.browser.pages()).length === had && p1.url().endsWith('/nested/'), `a middle click on a note and on a crumb keeps each as a bfb tab and stays: ${one}, ${await keptNow()}, ${crumb}`);
  await p1.close();

  // Links in a file: ⌥ click goes there in a new tab, a middle click keeps the tab behind, a link
  // whose file is open goes to its tab, and Esc or ⌫ climbs back to the page each came from.
  const web = join(h.fixture, 'web');
  mkdirSync(join(web, 'sub'), { recursive: true });
  const filler = Array.from({ length: 60 }, (_, i) => `Line ${i}.\n`).join('\n');
  writeFileSync(join(web, 'top.md'), `# Top\n\n${filler}\n[left](left.md) and [right](right.md#far) and [folder](sub) and [table](t.csv) and [gone](gone.md)\n`);
  writeFileSync(join(web, 'left.md'), '# Left\n\n[leaf](leaf.md)\n');
  writeFileSync(join(web, 'right.md'), `# Right\n\n${filler}\n## Far\n\nend\n\n${filler}`);
  writeFileSync(join(web, 'leaf.md'), '# Leaf\n\n[up](top.md) [left](left.md)\n');
  writeFileSync(join(web, 't.csv'), 'a,b\n1,2\n');
  const p2 = await h.browser.newPage();
  await p2.setViewport({ width: 1300, height: 800 });
  await p2.goto('file://' + join(web, 'top.md'), { waitUntil: 'load' });
  await p2.waitForSelector('#fe-page .fe-md a');
  const at = () => decodeURIComponent(p2.url()).split('/web/')[1];
  const strip = () => p2.$$eval('#fe-tabs .fe-tab', ts => ts.map(t => (t.classList.contains('on') ? '*' : '') + t.querySelector('.fe-tab-lbl').textContent).join(' '));
  const chromeTabs = async () => (await h.browser.pages()).length;
  const follow = async (text, o = {}) => {
    const a = (await p2.evaluateHandle(t => [...document.querySelectorAll('#fe-page .fe-md a')].find(x => x.textContent === t), text)).asElement();
    if (o.alt) await p2.keyboard.down('Alt');
    const gone = o.stays ? sleep(700) : p2.waitForNavigation({ waitUntil: 'load', timeout: 6000 }).catch(() => {});
    await a.click({ button: o.middle ? 'middle' : 'left' });
    if (o.alt) await p2.keyboard.up('Alt');
    await gone;
    await p2.waitForSelector('#fe-tabs .fe-tab'); await sleep(250);
  };
  const press = async k => { const gone = p2.waitForNavigation({ waitUntil: 'load', timeout: 4000 }).catch(() => {}); await p2.keyboard.press(k); await gone; await p2.waitForSelector('#fe-tabs .fe-tab'); await sleep(250); };
  const before = await chromeTabs();
  await follow('left', { middle: true, stays: true });
  await follow('right', { middle: true, stays: true });
  check(at() === 'top.md' && await strip() === '*top.md left.md right.md' && await chromeTabs() === before, `a middle click keeps each link as a tab, in order, and stays: ${await strip()}`);
  const was = await p2.$eval('#fe-page', x => x.scrollTop);
  await follow('left', { alt: false });
  check(at() === 'left.md' && await chromeTabs() === before, `a plain click on a link that is already a tab goes to it: ${at()}`);
  await follow('leaf', { alt: true });
  check(at() === 'leaf.md' && await strip() === 'top.md left.md *leaf.md right.md', `⌥ click opens the link beside its page and goes there: ${await strip()}`);
  await press('Escape');
  check(at() === 'left.md', `Esc goes back to the page it came from: ${at()}`);
  await press('Backspace');
  check(at() === 'top.md' && Math.abs(await p2.$eval('#fe-page', x => x.scrollTop) - was) < 40, `⌫ goes back once more, to the same place in the page: ${at()}`);
  await p2.keyboard.press('Escape'); await sleep(500);
  check(at() === 'top.md', `at the first page Esc stays: ${at()}`);
  await follow('right');
  check(at().startsWith('right.md') && await p2.evaluate(() => { const r = document.querySelector('#fe-page h2').getBoundingClientRect(); return r.top > 0 && r.top < innerHeight; }), `a kept link still opens at the heading it named: ${at()}`);
  await press('Escape');
  await follow('folder', { alt: true });
  check(at() === 'sub/', `a folder link opens the folder: ${at()}`);
  await p2.click('#fe-search'); await p2.keyboard.type('zz'); await p2.keyboard.press('Escape'); await sleep(400);
  check(at().startsWith('sub/'), 'Esc in its filter only clears the filter');
  await p2.keyboard.press('Escape'); await sleep(200);
  check(at().startsWith('sub/') && await p2.evaluate(() => document.activeElement?.id !== 'fe-search'), 'the next one leaves the box');
  await press('Escape');
  check(at() === 'top.md', `and the one after goes back: ${at()}`);
  await follow('table', { alt: true });
  check(/view=t\.csv/.test(p2.url()), `a table opens in its viewer: ${p2.url().split('/').pop()}`);
  await press('Backspace');
  check(at() === 'top.md', `and goes back too: ${at()}`);
  await follow('gone', { alt: true, stays: true });
  check(at() === 'top.md' && (await p2.$eval('#fe-toast', t => t.textContent)).includes('gone.md is not there'), 'a link to a missing file says so and stays');
  // Closing the page in the middle hands its tabs to the page above; a link back up makes no circle.
  await follow('left'); await follow('leaf');
  await follow('up');
  await p2.keyboard.press('Escape'); await sleep(500);
  check(at() === 'top.md', `a link back to the top does not turn the tree round: ${at()}`);
  await follow('left');
  await press('w');
  check(at() === 'top.md' && !(await strip()).includes('left.md'), `closing a tab lands on the page it came from: ${await strip()}`);
  await p2.evaluate(() => [...document.querySelectorAll('#fe-tabs .fe-tab')].find(t => t.textContent.includes('leaf')).click());
  await p2.waitForNavigation({ waitUntil: 'load' }).catch(() => {}); await p2.waitForSelector('#fe-tabs .fe-tab'); await sleep(250);
  await press('Escape');
  check(at() === 'top.md', `and its own links go back there as well: ${at()}`);
  await p2.keyboard.press('ArrowDown');
  await p2.keyboard.down('Meta'); await p2.keyboard.press('ArrowUp'); await p2.keyboard.up('Meta'); await sleep(900);
  check(p2.url().endsWith('/web/'), `⌘↑ still goes to the parent folder: ${p2.url().split('/').slice(-2).join('/')}`);
} finally {
  console.log(results.join('\n'));
  await h.close();
}
