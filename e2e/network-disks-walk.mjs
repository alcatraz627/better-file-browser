// Network disks in Places: the card behind the + finds the device and the
// folders it shares, an added folder joins and opens on a click, and it stays
// listed, marked off, while its device does not answer. The device, the joining
// and the sign-in window are the harness's stand-ins.
import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { unlinkSync, writeFileSync } from 'node:fs';
import { launch, applyTheme, shot } from './harness.mjs';

const h = await launch();
const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const box = createServer(s => s.end());
await new Promise(r => box.listen(0, '127.0.0.1', r));
writeFileSync(h.smbPort, String(box.address().port));
try {
  const page = await h.open();
  await applyTheme(page);
  await page.setViewport({ width: 1200, height: 800 });
  await page.click('#fe-rail-places');
  const rows = () => page.$$eval('#fe-lens-places .fe-nd', els => els.map(e => ({ name: e.querySelector('.fe-sl').textContent, says: e.querySelector('.fe-nd-on').textContent, state: e.dataset.state })));
  const until = fn => page.waitForFunction(fn, { timeout: 8000 }).then(() => true, () => false);

  await until(() => /Backup/.test(document.querySelector('#fe-lens-places').textContent));
  await page.click('.fe-nd-add');
  check(await until(() => document.querySelector('.fe-nd-dev')?.textContent.trim() === 'box'), 'the card lists the device');
  check(await page.$eval('#fe-nd-card', el => { const s = getComputedStyle(el); return s.backgroundImage !== 'none' || !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(s.backgroundColor); }), 'the card has a surface of its own');
  await shot(page, 'network-disks-devices');
  await page.click('.fe-nd-dev');
  await until(() => document.querySelectorAll('#fe-nd-card input[type=checkbox]').length === 2);
  const offered = await page.$$eval('#fe-nd-card input[type=checkbox]', els => els.map(e => [e.closest('label')?.textContent.trim(), e.checked]));
  check(offered.length === 2 && /media/.test(offered[0][0]) && offered[0][1] && /papers/.test(offered[1][0]) && !offered[1][1], `and the folders it shares: ${JSON.stringify(offered)}`);
  await page.evaluate(() => document.querySelector('#fe-nd-s1').click());
  await shot(page, 'network-disks-folders');
  await page.click('#fe-nd-card button[type=submit]');
  await until(() => document.querySelectorAll('#fe-lens-places .fe-nd').length === 2);
  check(JSON.stringify(await rows()) === JSON.stringify([{ name: 'media', says: 'box', state: 'ready' }, { name: 'papers', says: 'box', state: 'ready' }]) && !await page.$('#fe-nd-card'), `both are listed and the card closes: ${JSON.stringify(await rows())}`);

  // The stand-in closes the sign-in window for papers.
  await page.click('.fe-nd-join[data-share="papers"]');
  const closed = await until(() => /Sign-in was closed/.test(document.body.innerText));
  await until(() => ![...document.querySelectorAll('.fe-nd-on')].some(e => e.textContent === 'joining'));
  check(closed && (await rows())[1].state === 'ready' && (await rows())[1].says === 'box', `closing the sign-in window is reported and the row is ready again: ${JSON.stringify(await rows())}`);

  await page.click('.fe-nd-join[data-share="media"]');
  await page.waitForFunction(() => /\/joined\/media\/$/.test(location.pathname), { timeout: 8000 }).catch(() => null);
  await page.waitForSelector('#fe');
  check(decodeURI(page.url()).split('#')[0] === `file://${h.joined}/media/`, `a click joins the folder and opens it: ${page.url()}`);
  check(await until(() => document.querySelector('#fe-lens-places .fe-nd[data-state="on"] a.active')), 'its row is now a plain link, marked as the one open');
  await page.mouse.move(800, 600);
  await shot(page, 'network-disks-joined');

  // The device goes away: both rows stay, marked off, and clicking one gives the reason.
  await new Promise(r => box.close(r));
  unlinkSync(h.smbPort);
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  await until(() => document.querySelectorAll('#fe-lens-places .fe-nd[data-state="off"]').length === 2);
  check((await rows()).map(r => r.says).join() === 'off,off', `with the device off both stay listed: ${JSON.stringify(await rows())}`);
  await shot(page, 'network-disks-off');
  await page.click('.fe-nd-join[data-share="media"]');
  check(await until(() => /box does not answer/.test(document.body.innerText)), 'and clicking one reports that the device does not answer');

  await page.hover('.fe-nd:has([data-share="papers"])');
  await page.click('.fe-nd-rm[data-share="papers"]');
  await until(() => document.querySelectorAll('#fe-lens-places .fe-nd').length === 1);
  check((await rows()).map(r => r.name).join() === 'media', 'the cross takes one off the list');

  // A device the search does not find can be typed.
  await until(() => /Backup/.test(document.querySelector('#fe-lens-places').textContent));
  await page.click('.fe-nd-add');
  await page.waitForSelector('#fe-nd-card input[name=address]');
  await page.type('#fe-nd-card input[name=address]', 'smb://nas.local/stuff');
  await page.keyboard.press('Enter');
  check(await until(() => document.querySelectorAll('#fe-nd-card input[type=checkbox]').length === 2), 'a typed address, pasted whole, leads to its folders too');
  await page.keyboard.press('Escape');

  // Settings, Sidebar lists the same places, and taking one off there takes it out of Places at once.
  await page.click('#fe-settings-btn');
  await page.waitForSelector('#fe-settings-modal .fe-dlg-box');
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="sidebar"]');
  check(await until(() => document.querySelector('#fe-st-disks .fe-nd .fe-sl')?.textContent === 'media'), 'Settings lists the network place');
  await page.$eval('#fe-st-disks', e => e.scrollIntoView({ block: 'center' }));
  await new Promise(r => setTimeout(r, 600));
  await shot(page, 'network-disks-settings');
  await page.$eval('#fe-st-disks .fe-nd-rm', b => b.click());
  check(await until(() => !document.querySelector('#fe-st-disks .fe-nd') && !document.querySelector('#fe-lens-places .fe-nd')), 'taking it off in Settings empties both lists');
  check(!!await page.$('#fe-settings-modal .fe-set-group .fe-nd-add'), 'the card has its own + to add one');
} finally {
  console.log(results.join('\n'));
  box.close();
  await h.close();
}
assert.ok(results.length && results.every(r => !r.startsWith('FAIL')), 'network disks walk passes');
