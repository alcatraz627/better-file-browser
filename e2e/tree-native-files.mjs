import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, shot } from './harness.mjs';

const h = await launch();
try {
  const htmlPath = join(h.fixture, 'live page.html');
  writeFileSync(htmlPath, '<!doctype html><title>Native example</title><h1>Rendered heading</h1><script>document.body.dataset.executed = "yes"</script>');
  const native = await h.browser.newPage();
  await native.goto('file://' + htmlPath, { waitUntil: 'load' });
  console.log('native HTML opened');
  assert.equal(await native.$eval('body', body => body.dataset.executed), 'yes');
  assert.equal(await native.$('#fe'), null);

  const page = await h.open();
  await page.click('#fe-settings-btn');
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="files"]');
  const original = await page.$eval('#fe-st-excluded-exts', host => host.dataset.value);
  assert.match(original, /\.html/);
  assert.match(original, /\.pdf/);
  await shot(page, 'settings-exclusions-dark');
  await page.evaluate(() => document.getElementById('fe-theme-btn').click());
  await shot(page, 'settings-exclusions-light');
  await page.evaluate(() => document.getElementById('fe-theme-btn').click());
  // Leave only .pdf: remove every other chip with its × button.
  for (let i = 0; i < 6; i++) {
    const other = await page.$$eval('#fe-st-excluded-exts .chip', chips => chips.findIndex(c => !c.textContent.startsWith('.pdf')));
    if (other < 0) break;
    await page.$$eval('#fe-st-excluded-exts .chip button', (bs, j) => bs[j].click(), other);
  }
  assert.equal(await page.$eval('#fe-st-excluded-exts', host => host.dataset.value), '.pdf');
  const source = await h.browser.newPage();
  await source.goto('file://' + htmlPath, { waitUntil: 'load' });
  await source.waitForSelector('#fe-page .fe-code');
  console.log('HTML source opened');
  const sourceText = await source.$eval('#fe-page', el => el.textContent);
  console.log('HTML source read', sourceText.length);
  assert.match(sourceText, /<h1>Rendered heading<\/h1>/);
  await source.close();
  await page.$eval('#fe-st-excluded-reset', button => button.click());
  console.log('reset clicked');
  assert.match(await page.$eval('#fe-st-excluded-exts', host => host.dataset.value), /\.html/);
  await page.$eval('#fe-settings-modal .fe-dlg-close', button => button.click());
  console.log('settings reset');

  await page.$eval('#fe-view-group [data-v="tree"]', button => button.click());
  console.log('tree selected');
  assert.ok(await page.$('#fe-tree [data-idx] .fe-nm'));
  assert.equal(await page.$('#fe-tree .fe-nm[data-name="inner.txt"]'), null);
  writeFileSync(join(h.fixture, 'nested', 'added after open.txt'), 'one');
  await page.$eval('#fe-tree .fe-tree-row', () => {});
  const toggle = name => page.evaluate(name => {
    const row = [...document.querySelectorAll('#fe-tree .fe-tree-row')]
      .find(row => row.querySelector('.fe-nm')?.textContent === name);
    assertRow(row, name);
    row.querySelector('.fe-tree-toggle').click();
    function assertRow(row, label) { if (!row) throw new Error('missing tree row: ' + label); }
  }, name);
  await toggle('nested');
  console.log('nested toggled');
  await page.waitForFunction(() => [...document.querySelectorAll('#fe-tree .fe-nm')]
    .some(el => el.textContent === 'added after open.txt'), { timeout: 5000 }).catch(async error => {
    console.log('tree after expansion:', await page.$eval('#fe-tree', el => el.textContent));
    throw error;
  });
  await toggle('deeper');
  await page.waitForFunction(() => [...document.querySelectorAll('#fe-tree .fe-nm')]
    .some(el => el.textContent === 'deepest.md'));
  const paths = await page.$$eval('#fe-tree .fe-tree-row', rows => rows.map(row => ({
    name: row.querySelector('.fe-nm').textContent,
    href: row.querySelector('a').href,
    indent: parseInt(getComputedStyle(row).paddingLeft),
  })));
  assert.ok(paths.find(row => row.name === 'nested').indent < paths.find(row => row.name === 'deeper').indent);
  assert.ok(paths.find(row => row.name === 'deeper').indent < paths.find(row => row.name === 'deepest.md').indent);
  assert.equal(paths.find(row => row.name === 'deepest.md').href, 'file://' + h.fixture + '/nested/deeper/deepest.md');
  await shot(page, 'tree-expanded-dark');
  await toggle('nested');
  assert.equal(await page.$$eval('#fe-tree .fe-nm', nodes => nodes.some(el => el.textContent === 'deepest.md')), false);
  writeFileSync(join(h.fixture, 'nested', 'added after cache.txt'), 'two');
  await toggle('nested');
  assert.equal(await page.$$eval('#fe-tree .fe-nm', nodes => nodes.some(el => el.textContent === 'added after cache.txt')), false);
  await page.reload({ waitUntil: 'load' });
  // Folds are kept: both folders come back open, read afresh.
  await page.waitForFunction(() => ['deepest.md', 'added after cache.txt'].every(n => [...document.querySelectorAll('#fe-tree .fe-nm')].some(el => el.textContent === n)), { timeout: 5000 });
  await toggle('nested');
  await page.evaluate(() => {
    const clickNested = () => [...document.querySelectorAll('#fe-tree .fe-tree-row')]
      .find(el => el.querySelector('.fe-nm')?.textContent === 'nested')
      .querySelector('.fe-tree-toggle').click();
    clickNested();
    clickNested();
  });
  await page.waitForFunction(() => {
    const row = [...document.querySelectorAll('#fe-tree .fe-tree-row')]
      .find(el => el.querySelector('.fe-nm')?.textContent === 'nested');
    return row.querySelector('.fe-tree-toggle')?.getAttribute('aria-expanded') === 'false' && !/Could not read folder|Loading/.test(row.nextElementSibling?.textContent ?? '');
  });
  await toggle('nested');
  await page.waitForFunction(() => [...document.querySelectorAll('#fe-tree .fe-nm')]
    .some(el => el.textContent === 'added after cache.txt'));

  const names = () => page.$$eval('#fe-tree .fe-tree-row', rows => rows.filter(r => r.checkVisibility()).map(r => r.querySelector('.fe-nm').textContent).filter(n => n !== 'Parent Directory'));
  const until = async (fn, what) => { for (let i = 0; i < 60; i++) { if (await fn()) return; await new Promise(r => setTimeout(r, 100)); } assert.fail(`${what}: ${await names()}`); };
  const row = name => page.evaluateHandle(n => [...document.querySelectorAll('#fe-tree .fe-tree-row')].find(r => r.querySelector('.fe-nm').textContent === n), name).then(x => x.asElement());
  const has = (...n) => async () => { const now = await names(); return n.every(x => x[0] === '!' ? !now.includes(x.slice(1)) : now.includes(x)); };

  // A click on a folder's name folds it, and stays here with the folder selected.
  const here = page.url();
  await (await (await row('nested')).$('.fe-nm')).click();
  await until(has('!deeper'), 'a click shuts an open folder');
  await (await (await row('nested')).$('.fe-nm')).click({ delay: 10 });
  await until(has('deeper', 'deepest.md'), 'and opens it again, with the folders in it as they were');
  assert.equal(page.url(), here);
  assert.equal(await page.$eval('#fe-tree .selected .fe-nm', n => n.textContent), 'nested');

  // Collapse all, expand all and a level, from the toolbar and from keys.
  await page.click('.fe-view-tools [data-tree="close"]');
  await until(has('!deeper', '!deepest.md', 'nested'), 'collapse all');
  await page.click('.fe-view-tools [data-tree="open"]');
  await until(has('deeper', 'deepest.md'), 'expand all');
  await page.click('.fe-view-tools [data-tree="levels"]');
  await page.click('.fe-ctx [data-n="1"]');
  await until(has('deeper', '!deepest.md'), 'one level');
  await page.keyboard.press('v'); await page.keyboard.press('2');
  await until(has('deepest.md'), 'v 2 opens two');
  await page.keyboard.down('Shift'); await page.keyboard.press('ArrowLeft'); await page.keyboard.up('Shift');
  await until(has('!deeper'), 'shift left shuts all');

  // A filter opens the folders that hold a match and leaves the rest out; clearing it brings back the folds.
  await page.click('#fe-search');
  await page.keyboard.type('deepest');
  await until(async () => (await names()).join() === 'nested,deeper,deepest.md', 'the filter reaches two folders down');
  await shot(page, 'tree-filter-dark');
  await page.keyboard.press('Escape');
  await until(has('!deeper', 'notes.txt'), 'and clearing it puts the folds back');
  assert.equal(await page.$eval('#fe-deep-btn', b => b.classList.contains('on')), false);
  await page.click('.fe-view-tools [data-tree="reach"]');
  await page.click('#fe-search');
  await page.keyboard.type('deepest');
  await until(async () => (await names()).length === 0, 'switched off, the filter stays in this folder');
  await page.keyboard.press('Escape');
  await page.click('.fe-view-tools [data-tree="reach"]');

  // Right click: the tree's buttons along the top act inside that folder.
  await (await row('nested')).click({ button: 'right' });
  await page.waitForSelector('#fe-ctx .fe-ctx-bar [data-tree="open"]');
  await shot(page, 'tree-menu-dark');
  await page.click('#fe-ctx [data-tree="open"]');
  await until(has('deepest.md'), 'expand everything in it');

  // On the empty part, the menu is about the folder and changes its view.
  const box = await page.$eval('#fe-scroll', s => { const r = s.getBoundingClientRect(); return { x: r.right - 60, y: r.bottom - 30 }; });
  await page.mouse.click(box.x, box.y, { button: 'right' });
  await page.waitForSelector('#fe-ctx [data-view-to]');
  await shot(page, 'folder-menu-dark');
  assert.equal(await page.$eval('#fe-ctx .fe-ctx-h', h => h.textContent), h.fixture.split('/').pop());
  // A second right click, on the menu itself, is Chrome's: ours goes, and nothing stops the event.
  await page.evaluate(() => { window.__menu = []; window.addEventListener('contextmenu', e => window.__menu.push([e.defaultPrevented, e.target.closest('#fe-ctx') ? 'menu' : e.target.closest('#fe') ? 'page' : 'else']), true); });
  const at = await page.$eval('#fe-ctx .fe-ctx-item', i => { const r = i.getBoundingClientRect(); return { x: r.left + 20, y: r.top + 8 }; });
  await page.mouse.click(at.x, at.y, { button: 'right' });
  await new Promise(r => setTimeout(r, 300));
  assert.deepEqual(await page.evaluate(() => [window.__menu, document.querySelector('#fe-ctx')?.checkVisibility() ?? false]), [[[false, 'page']], false]);

  // A link elsewhere has the same menu, about the file it names.
  await page.evaluate(() => document.querySelector('#fe-view-group [data-v="details"]').click());
  const crumb = await page.evaluateHandle(() => [...document.querySelectorAll('#fe-bc a[href]')].filter(a => a.checkVisibility()).at(-1));
  await crumb.asElement().click({ button: 'right' });
  await page.waitForSelector('#fe-ctx [data-act="cp-path"]');
  assert.equal(await page.$('#fe-ctx [data-act="rename"]'), null);
  await page.keyboard.press('Escape');
  await page.evaluate(() => document.querySelector('#fe-view-group [data-v="tree"]').click());

  // A double click goes to the folder and leaves its fold as it was.
  await page.click('.fe-view-tools [data-tree="close"]');
  await until(has('!deeper', 'nested'), 'shut again');
  const gone = page.waitForNavigation({ waitUntil: 'load' });
  await (await (await row('nested')).$('.fe-nm')).click({ count: 2 });
  await gone;
  assert.ok(page.url().endsWith('/nested/'), page.url());
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe-tree .fe-tree-row');
  await new Promise(r => setTimeout(r, 500));
  assert.ok(!(await names()).includes('deeper'), 'the double click left it shut');
  await toggle('nested');
  await until(has('deeper'), 'open for the last picture');

  await page.evaluate(() => document.getElementById('fe-theme-btn').click());
  await shot(page, 'tree-expanded-light');
  console.log('Native HTML default, source opt-in, reset, lazy tree expansion, nested paths, collapse, cache, kept folds, levels, filter, menus and double click passed');
} finally {
  await h.close();
}
