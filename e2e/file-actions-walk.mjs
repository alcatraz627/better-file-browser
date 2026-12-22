// Save and Open in terminal wherever file and folder actions are offered:
// the item menu, the tab menu and the preview header.
//   node e2e/file-actions-walk.mjs   → e2e/shots/file-actions-{menu,preview}-{dark,light}.png
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch } from './harness.mjs';

let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shotPath = name => new URL(`./shots/${name}.png`, import.meta.url).pathname;
const h = await launch();
try {
  const page = await h.open();
  const savedLabels = async () => (await h.store.json('bfb-saved-v1', [])).map(p => p.label);
  const menuItems = sel => page.$$eval(`${sel} .fe-ctx-item`, items => items.map(i => i.querySelector('span')?.textContent ?? i.textContent));
  const rightClick = async name => {
    const row = await page.evaluateHandle(n => [...document.querySelectorAll('#fe-tbody tr')].find(r => r.textContent.includes(n)), name);
    const b = await row.asElement().boundingBox();
    await page.mouse.click(b.x + 60, b.y + b.height / 2, { button: 'right' });
    await sleep(200);
  };

  // Item menu on a folder and on a file.
  await rightClick('nested');
  await sleep(700);
  check(!(await page.$eval('#fe-tip', t => t.classList.contains('show'))), 'the row card stays hidden while the item menu is open');
  const folderItems = await menuItems('#fe-ctx');
  check(folderItems.includes('Save') && folderItems.includes('Open in terminal'), `the item menu on a folder offers Save and Open in terminal: ${folderItems.join(', ')}`);
  for (const theme of ['dark', 'light']) {
    await page.evaluate(t => { document.getElementById('fe').dataset.theme = t; }, theme);
    await sleep(400);
    const b = await page.$eval('#fe-ctx', m => { const r = m.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
    await page.screenshot({ path: shotPath(`file-actions-menu-${theme}`), clip: { x: Math.max(0, b.x - 40), y: Math.max(0, b.y - 40), width: b.w + 80, height: b.h + 80 } });
  }
  await page.$$eval('#fe-ctx .fe-ctx-item', items => items.find(i => i.dataset.act === 'save').click());
  await sleep(200);
  check((await savedLabels()).includes('nested'), 'Save in the item menu saves the folder');
  await rightClick('nested');
  check((await menuItems('#fe-ctx')).includes('Unsave'), 'the item menu then offers Unsave');
  await page.keyboard.press('Escape');
  await rightClick('readme.md');
  const fileItems = await menuItems('#fe-ctx');
  check(fileItems.includes('Save') && fileItems.includes('Open in terminal'), `the item menu on a file offers Save and Open in terminal: ${fileItems.join(', ')}`);
  // The rows change order under the open menu; it still acts on the file it was opened for.
  const before = await savedLabels();
  const flip = () => page.$eval('#fe-sort-dir .fe-seg-b:not(.on)', b => b.click());
  await flip(); await sleep(400);
  await page.$eval('#fe-ctx [data-act="save"]', b => b.click()); await sleep(200);
  const added = (await savedLabels()).filter(l => !before.includes(l));
  check(added.join() === 'readme.md', `a menu acts on the file it was opened for after the rows are sorted: ${added}`);
  await flip(); await sleep(400);

  // The file menu's sections, and Settings changing them.
  const sections = async () => { await rightClick('readme.md'); const s = await page.$eval('#fe-ctx', m => [...m.children].map(c => c.classList.contains('fe-ctx-sep') ? '|' : c.dataset.act).join(' ')); await page.keyboard.press('Escape'); await sleep(150); return s; };
  const usual = await sections();
  check(/^ow:finder pv save \| rename ask \| cp-path cp-name cp-phone cp-text \| keep term ow:zed ow:vscode ow:peek ow:#0[^|]*\| trash$/.test(usual) && !usual.includes('cursor'), `the file menu comes in its sections: ${usual}`);
  const inSettings = async act => { await page.keyboard.press(','); await page.waitForSelector('#fe-settings-modal .fe-dlg-tab[data-tab="tools"]', { visible: true }); await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="tools"]'); await sleep(250); await act(); await sleep(200); };
  const move = async (row, key) => { await page.focus(`#fe-st-menu-list [data-row="${row}"] .fe-lens-grip`); await page.keyboard.down('Alt'); await page.keyboard.press(key); await page.keyboard.up('Alt'); };
  await inSettings(async () => {
    await page.$eval('#fe-st-menu-list', l => l.scrollIntoView({ block: 'center' }));
    await page.screenshot({ path: shotPath('file-menu-settings') });
    await move('ask', 'ArrowUp');                                                                                  // first in its section
    await page.$eval('#fe-st-menu-list [data-row="cp-name"] input', b => b.click());                               // hidden
    await page.$eval('#fe-st-menu-list .fe-menu-cut [data-cut]', b => b.click());                                  // two sections made one
  });
  await page.keyboard.press('Escape'); await sleep(250);
  const mine = await sections();
  check(/^ow:finder pv save ask rename \| cp-path cp-phone cp-text \| keep/.test(mine), `Settings reorders, hides and joins them: ${mine}`);
  await page.reload({ waitUntil: 'load' }); await sleep(600);
  check(await sections() === mine, 'and a reload keeps it');
  await inSettings(async () => {
    await page.click('#fe-st-menu-line'); await sleep(150);
    const lines = await page.$$eval('#fe-st-menu-list .fe-menu-cut', c => c.length);
    check(lines === 4, `Line adds a section: ${lines} lines`);
    await page.click('#fe-st-menu-reset');
  });
  await page.keyboard.press('Escape'); await sleep(250);
  check(await sections() === usual, 'Reset puts the usual menu back');

  // Move to Trash: one plain file goes at once with Undo; a folder or several ask first.
  const bin = h.trashDir;
  const names = () => page.$$eval('#fe-tbody tr:not(.par) .fe-nm', ns => ns.map(n => n.textContent.trim()));
  const has = async (n, want) => { for (let i = 0; i < 60; i++) { if (await names().then(l => l.some(x => x.startsWith(n)) === want, () => false)) return true; await sleep(100); } return false; };
  const toast = async re => { for (let i = 0; i < 60; i++) { const t = await page.$eval('#fe-toast', e => e.textContent).catch(() => ''); if (re.test(t)) return t; await sleep(100); } return ''; };
  const pick = async (...want) => {
    await page.evaluate(want => {
      const meta = r => r.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, metaKey: true }));
      document.querySelectorAll('#fe-tbody tr.selected').forEach(meta);
      for (const n of want) meta([...document.querySelectorAll('#fe-tbody tr')].find(r => r.textContent.includes(n)));
    }, want);
    await sleep(200);
    return page.$$eval('#fe-tbody tr.selected .fe-nm', ns => ns.map(n => n.textContent.trim()).join());
  };
  const trashKey = async () => { await page.keyboard.down('Meta'); await page.keyboard.press('Backspace'); await page.keyboard.up('Meta'); };
  for (const n of ['gone-a.txt', 'gone-b.txt', 'gone-dir/in.txt']) { mkdirSync(join(h.fixture, n, '..'), { recursive: true }); writeFileSync(join(h.fixture, n), n); }
  await page.reload({ waitUntil: 'load' }); await has('gone-a.txt', true);
  await pick('gone-a.txt'); await trashKey();
  check(await has('gone-a.txt', false) && existsSync(join(bin, 'gone-a.txt')) && !existsSync(join(h.fixture, 'gone-a.txt')), `the key sends the selected file to the Trash: ${await names()} | ${existsSync(bin) ? readdirSync(bin) : 'no Trash'}`);
  const said = await toast(/gone-a\.txt/);
  check(/Undo/.test(said), `the message names it and offers Undo: ${said}`);
  await page.screenshot({ path: shotPath('trash-message') });
  await page.$$eval('#fe-toast button', bs => bs.find(b => /Undo/.test(b.textContent)).click());
  check(await has('gone-a.txt', true) && existsSync(join(h.fixture, 'gone-a.txt')), 'Undo puts it back');
  await rightClick('gone-dir');
  await page.$eval('#fe-ctx [data-act="trash"]', b => b.click()); await sleep(500);
  const asked = await page.$$eval('.fe-dlg, [role="dialog"], [role="alertdialog"]', ds => ds.filter(d => d.checkVisibility()).map(d => d.textContent).join(' '));
  check(/gone-dir/.test(asked) && existsSync(join(h.fixture, 'gone-dir')), `a folder asks first: ${asked.slice(0, 80)}`);
  await page.screenshot({ path: shotPath('trash-ask') });
  await page.keyboard.press('Escape'); await sleep(400);
  check(existsSync(join(h.fixture, 'gone-dir')), 'Esc keeps it');
  await pick('gone-a.txt', 'gone-b.txt'); await trashKey(); await sleep(500);
  await page.keyboard.press('Tab'); await page.keyboard.press('Enter');
  check(await has('gone-b.txt', false) && ['gone-a.txt', 'gone-b.txt'].every(n => existsSync(join(bin, n))), 'two at once ask, and both go on Move to Trash');

  // Only what is lit and in sight goes, and holding the key sends one file.
  for (const n of ['held-a.txt', 'held-b.txt', '.held-dot']) writeFileSync(join(h.fixture, n), n);
  await page.reload({ waitUntil: 'load' }); await has('held-a.txt', true); await sleep(300);
  await pick('held-a.txt'); const lit = await pick();
  await trashKey(); await sleep(900);
  check(lit === '' && existsSync(join(h.fixture, 'held-a.txt')) && !(await page.$('.fe-yesno')), 'a file picked and let go again is not deleted');
  await page.click('#fe-hidden-btn'); await sleep(300);
  await pick('held-a.txt', '.held-dot');
  await page.click('#fe-hidden-btn'); await sleep(300);
  await page.evaluate(() => document.activeElement?.blur());
  await trashKey();
  check(await has('held-a.txt', false) && existsSync(join(h.fixture, '.held-dot')) && !existsSync(join(h.fixture, 'held-a.txt')), 'a hidden file that is out of sight does not go with the rest');
  await sleep(500); await pick('held-b.txt');
  await page.evaluate(() => { const e = new KeyboardEvent('keydown', { key: 'Backspace', metaKey: true, repeat: true, bubbles: true, cancelable: true }); document.body.dispatchEvent(e); });
  await sleep(900);
  check(existsSync(join(h.fixture, 'held-b.txt')), 'a key held down does not go on to the next file');

  // Picking and moving as on a Mac: a box dragged over rows, Esc, ⌘↓ into a folder, ⌘↑ back out onto it.
  const desk = join(h.fixture, 'desk');
  for (const n of ['a-dir/in.txt', 'b.txt', 'c.txt', 'd.txt', 'e.txt']) { mkdirSync(join(desk, n, '..'), { recursive: true }); writeFileSync(join(desk, n), n); }
  await page.goto(`file://${desk}/`, { waitUntil: 'load' }); await has('e.txt', true); await sleep(400);
  const lit2 = () => page.$$eval('#fe-tbody tr.selected .fe-nm', ns => ns.map(n => n.textContent.trim()).join());
  const at = async n => page.evaluate(n => { const r = [...document.querySelectorAll('#fe-tbody tr')].find(r => r.querySelector('.fe-nm')?.textContent.trim() === n).getBoundingClientRect(); return { x: r.right - 60, y: r.top + r.height / 2 }; }, n);
  const from = await at('b.txt'), to = await at('d.txt');
  await page.mouse.move(from.x, from.y); await page.mouse.down(); await page.mouse.move(to.x - 80, to.y, { steps: 6 });
  await page.screenshot({ path: shotPath('band') });
  check(!!(await page.$('.fe-band')), 'dragging over rows draws a box');
  await page.mouse.up(); await sleep(400);
  check(await lit2() === 'b.txt,c.txt,d.txt', `and picks what it touches: ${await lit2()}`);
  check(await page.evaluate(() => !getSelection().toString() && document.getElementById('fe-qlook')?.style.display !== 'flex' && !document.querySelector('.fe-band')), 'with no text selected and nothing opened');
  await page.keyboard.press('Escape'); await sleep(200);
  check((await lit2()).split(',').length === 1, `Esc lets the rest go: ${await lit2()}`);
  const meta = async key => { await page.keyboard.down('Meta'); await page.keyboard.press(key); await page.keyboard.up('Meta'); };
  await page.keyboard.press('End'); await page.keyboard.press('Home'); await page.keyboard.press('ArrowDown'); await sleep(200);
  check(await lit2() === 'a-dir', `the first row under the parent is the folder: ${await lit2()}`);
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), meta('ArrowDown')]);
  check(page.url().endsWith('/desk/a-dir/'), `⌘↓ opens it: ${page.url().split('/').slice(-3).join('/')}`);
  await sleep(400);
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), meta('ArrowUp')]); await has('e.txt', true); await sleep(400);
  check(page.url().endsWith('/desk/') && await lit2() === 'a-dir', `⌘↑ goes back out with it selected: ${await lit2()}`);
  await page.goto(`file://${h.fixture}/`, { waitUntil: 'load' }); await has('readme.md', true); await sleep(400);

  // Tab menu.
  await page.keyboard.press('m');
  await sleep(200);
  await page.$eval('#fe-tabs .fe-tab[data-id]:not([data-id=""]) .fe-tab-more', b => b.click());
  await sleep(200);
  const tabItems = await menuItems('.fe-tab-menu');
  check(tabItems.includes('Open in terminal') && tabItems.some(t => t === 'Save' || t === 'Unsave'), `the tab menu offers Save and Open in terminal: ${tabItems.join(', ')}`);
  await page.keyboard.press('Escape');

  // Preview header.
  await page.$eval('#fe-tbody tr:not(.dir):not(.dotfile):not(.par) a', a => a.click());
  await page.waitForFunction(() => document.getElementById('fe-qlook')?.style.display === 'flex', { timeout: 4000 });
  const btns = await page.$$eval('#fe-ql-save, #fe-ql-term', bs => bs.map(b => b.id));
  check(btns.length === 2, `the preview header has Save and terminal buttons: ${btns.join(', ')}`);
  await page.$eval('#fe-ql-save', b => b.click());
  await sleep(150);
  const on = await page.$eval('#fe-ql-save', b => b.classList.contains('on'));
  check(on && (await savedLabels()).some(l => /\.(py|json|txt|md|tsv|sh)$/.test(l)), 'the preview Save button saves the file and shows it is saved');
  for (const theme of ['dark', 'light']) {
    await page.evaluate(t => { document.getElementById('fe').dataset.theme = t; }, theme);
    await sleep(400);
    const b = await page.$eval('#fe-ql-hdr', m => { const r = m.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
    await page.screenshot({ path: shotPath(`file-actions-preview-${theme}`), clip: { x: b.x, y: b.y, width: b.w, height: b.h } });
  }
} finally { await h.close(); }
console.log(failed ? `${failed} check(s) failed` : 'all checks passed');
process.exitCode = failed ? 1 : 0;
