// Changing keys: Settings, Keyboard records a new key for an action and the
// action answers it at once, here, in another tab, in tooltips and on the map.
// A key in use asks before it moves, the editor's own keys move too, and Undo
// and Reset put things back.
//
//   node e2e/keys-edit-walk.mjs [folder for screenshots]   (BFB_THEME=light for the light theme)
import { join } from 'node:path';
import { launch, THEME } from './harness.mjs';
import { KEYMAP } from '../src/keymap.ts';

const h = await launch();
const shots = process.argv[2];
let failed = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}${ok || got === undefined ? '' : `  got: ${JSON.stringify(got)}`}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let page;
const shot = async name => { if (shots) { await sleep(250); await page.screenshot({ path: join(shots, `${name}-${THEME}.png`) }); } };
const openKeys = async p => {
  await p.click('#fe-settings-btn');
  await p.waitForFunction(() => !document.getElementById('fe-settings-modal').hidden);
  await p.click('#fe-settings-modal .fe-dlg-tab[data-tab="keys"]');
};
const closeSettings = async p => { await p.click('#fe-settings-modal .fe-dlg-close'); await sleep(150); };
const row = id => `.fe-key[data-id="${id}"]`;
const keysOf = (p, id) => p.$$eval(`${row(id)} .fe-key-k`, b => b.map(x => [...x.querySelectorAll('kbd')].map(k => k.textContent).join(' ')));
const sideShown = p => p.evaluate(() => document.getElementById('fe-side').getBoundingClientRect().right > 20);

try {
  if (THEME === 'light') await h.store.set('bfb-theme', 'light');
  page = await h.open();
  await page.setViewport({ width: 1300, height: 900 });
  page.on('pageerror', e => check(false, `no page error (${e.message})`));
  await openKeys(page);
  await shot('keys-pane');
  const keyRows = await page.$$eval('.fe-key', r => r.map(x => [x.dataset.id, x.querySelectorAll('.fe-key-k').length]));
  const shown = keyRows.map(r => r[0]), absent = KEYMAP.filter(d => !shown.includes(d.id)).map(d => d.id);
  check(!absent.length && shown.length === new Set(shown).size && shown.length === KEYMAP.length, 'every action has one row, and no row is extra', { missing: absent, twice: shown.filter((x, i) => shown.indexOf(x) !== i) });
  const slotless = KEYMAP.filter(d => !d.fixed && keyRows.find(r => r[0] === d.id)?.[1] < d.keys.length).map(d => d.id);
  check(!slotless.length, 'every key of an action has its own place', slotless);

  // A plain key moves, after the pause that a pair would need.
  await page.click(`${row('sidebar')} .fe-key-k`);
  await sleep(80);
  await shot('keys-recording');
  await page.keyboard.press(';');
  await sleep(1200);
  check((await keysOf(page, 'sidebar')).join() === ';', 'a pressed key becomes the action\'s key', await keysOf(page, 'sidebar'));
  await closeSettings(page);
  const was = await sideShown(page);
  await page.keyboard.press('\\');
  await sleep(400);
  check(await sideShown(page) === was, 'the old key no longer runs it');
  await page.keyboard.press(';');
  await sleep(500);
  check(await sideShown(page) !== was, 'the new key runs it');
  await page.keyboard.press(';');
  await sleep(400);

  // Another tab follows without a reload.
  const two = await h.open(h.fixture + '/nested');
  await two.setViewport({ width: 1300, height: 900 });
  await page.bringToFront();
  await openKeys(page);
  await page.click(`${row('theme')} .fe-key-k`);
  await page.keyboard.press('u');
  await page.keyboard.press('u');
  await sleep(300);
  check((await keysOf(page, 'theme')).join() === 'u u', 'two keys in a row make a pair', await keysOf(page, 'theme'));
  await two.bringToFront();
  await sleep(200);
  const t0 = await two.$eval('#fe', f => f.dataset.theme);
  await two.keyboard.press('u');
  await two.keyboard.press('u');
  await sleep(300);
  check(await two.$eval('#fe', f => f.dataset.theme) !== t0, 'another open tab answers the new pair');
  await two.keyboard.press('u');
  await two.keyboard.press('u');
  await sleep(200);
  await two.close();
  await page.bringToFront();

  // A key in use asks, and Replace takes it.
  await page.click(`${row('terminal')} .fe-key-k`);
  await page.keyboard.press('b');
  await sleep(1200);
  const ask = await page.$eval(`${row('terminal')} .fe-key-ask`, n => n.textContent.replace(/\s+/g, ' '));
  check(/b is used by Save or unsave folder/.test(ask), 'a key in use says who has it', ask);
  await shot('keys-clash');
  await page.click(`${row('terminal')} [data-ask="no"]`);
  check((await keysOf(page, 'terminal')).join() === '`' && (await keysOf(page, 'save')).join() === 'b', 'Cancel leaves both as they were');
  await page.click(`${row('terminal')} .fe-key-k`);
  await page.keyboard.press('b');
  await sleep(1200);
  await page.click(`${row('terminal')} [data-ask="take"]`);
  await sleep(150);
  check((await keysOf(page, 'terminal')).join() === 'b' && (await keysOf(page, 'save')).length === 0, 'Replace moves it', [await keysOf(page, 'terminal'), await keysOf(page, 'save')]);
  await page.evaluate(() => [...document.querySelectorAll('#fe-toast button')].find(b => b.textContent.includes('Undo'))?.click());
  await sleep(200);
  check((await keysOf(page, 'save')).join() === 'b' && (await keysOf(page, 'terminal')).join() === '`', 'Undo gives both back');

  // Refused: keys Chrome takes, and bare letters where the person types.
  await page.click(`${row('ed-save')} .fe-key-k`);
  await page.keyboard.press('q');
  await sleep(200);
  check(/since you type here/.test(await page.$eval(`${row('ed-save')} .fe-key-ask`, n => n.textContent)), 'a bare letter is refused in the editor');

  // The editor's own key moves.
  await page.click(`${row('ed-bold')} .fe-key-k[data-slot="0"]`);
  await page.keyboard.down('Meta'); await page.keyboard.down('Shift'); await page.keyboard.press('b'); await page.keyboard.up('Shift'); await page.keyboard.up('Meta');
  await sleep(200);
  check((await keysOf(page, 'ed-bold')).join() === '⌘⇧B,⌘I,⌘E', 'one place of a several-key action changes alone', await keysOf(page, 'ed-bold'));

  // The map in Help shows the keys in force, and comes back here.
  await page.click('#fe-st-keys');
  await sleep(200);
  const onMap = await page.$$eval('#fe-help-modal .fe-km-i', r => r.find(x => x.textContent.includes('Sidebar on or off'))?.querySelector('.fe-km-k').textContent);
  check(onMap === ';', 'the keyboard map shows the new key', onMap);
  await page.click('.fe-km-edit');
  await sleep(200);
  check(await page.$eval('#fe-settings-modal .fe-dlg-pane[data-tab="keys"]', p => p.checkVisibility()), 'Change keys on the map opens this page');

  // Only changed, then Reset all.
  await page.click('#fe-st-keys-changed');
  await sleep(150);
  const ids = await page.$$eval('.fe-key', r => r.map(x => x.dataset.id));
  check(ids.sort().join() === 'ed-bold,sidebar,theme', 'Changed shows only what was changed', ids);
  await shot('keys-changed');
  await page.click('#fe-st-keys-changed');
  // Typing finds an action by its key as well as its name.
  await page.type('#fe-st-keys-q', 'sidebar on');
  await sleep(100);
  check(await page.$$eval('.fe-key', r => r.length) === 1, 'the box filters by name');
  await page.$eval('#fe-st-keys-q', i => { i.value = ''; i.dispatchEvent(new Event('input')); });
  await closeSettings(page);

  // In the editor: the moved key bolds, the old one does nothing.
  await h.store.edit('bfb-settings-v1', s => { s.editableFolders = [h.fixture]; });
  await page.goto(`file://${h.fixture}/readme.md`, { waitUntil: 'load' });
  await page.waitForSelector('#fe-fp-edit');
  await page.click('#fe-fp-edit');
  await page.waitForSelector('#fe-fe-src, #fe-ed-src, .fe-fe textarea', { timeout: 5000 });
  const ta = await page.evaluateHandle(() => [...document.querySelectorAll('textarea')].find(t => t.checkVisibility() && t.value.includes('# Fixture')));
  const pickWord = () => ta.evaluate(t => { const i = t.value.indexOf('link'); t.focus(); t.setSelectionRange(i, i + 4); });
  await pickWord();
  await page.keyboard.down('Meta'); await page.keyboard.press('b'); await page.keyboard.up('Meta');
  await sleep(100);
  check(!(await ta.evaluate(t => t.value)).includes('**link**'), 'the editor\'s old Bold key does nothing');
  await page.keyboard.down('Meta'); await page.keyboard.down('Shift'); await page.keyboard.press('b'); await page.keyboard.up('Shift'); await page.keyboard.up('Meta');
  await sleep(150);
  check((await ta.evaluate(t => t.value)).includes('**link**'), 'the new one makes the words bold');
  await page.keyboard.down('Meta'); await page.keyboard.press('z'); await page.keyboard.up('Meta');
  await sleep(200);
  check(!(await ta.evaluate(t => t.value)).includes('**link**'), 'and undo, which stays fixed, takes it back');
  await sleep(1000);

  // Reset all, from a fresh page.
  page = await h.open();
  await page.setViewport({ width: 1300, height: 900 });
  await openKeys(page);
  await page.click('#fe-st-keys-reset');
  await sleep(200);
  check((await keysOf(page, 'sidebar')).join() === '\\' && await h.store.json('bfb-keys-v1', null).then(v => v && !Object.keys(v).length), 'Reset all puts every key back');
} catch (err) {
  console.error(err);
  failed++;
} finally {
  await h.close();
}
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
