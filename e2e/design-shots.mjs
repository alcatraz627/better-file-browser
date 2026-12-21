// The design system, alone on design.html and as a tab in Settings: it draws in
// dark and light, an address opens at its section, the tab jumps between parts
// and follows the theme. Pictures go to e2e/shots/design-*.png.
//   node e2e/design-shots.mjs
import { join } from 'node:path';
import { launch, SHOTS } from './harness.mjs';

const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const h = await launch();
try {
  const id = new URL(h.sw.url()).host;
  const page = await h.browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const theme of ['dark', 'light']) {
    await page.goto(`chrome-extension://${id}/design.html?${theme}`, { waitUntil: 'load' });
    await page.waitForSelector('#fe .ds-sec');
    await page.screenshot({ path: join(SHOTS, `design-${theme}.png`), fullPage: true });
    await page.screenshot({ path: join(SHOTS, `design-top-${theme}.png`) });
    const menu = await page.$$eval('#menus .fe-ctx-item', r => r.filter(e => e.checkVisibility()).length);
    check(menu === 4, `${theme}: the sample menu shows its rows: ${menu}`);
    const blank = await page.$$eval('[data-val]', v => v.filter(e => e.textContent === '?').map(e => e.dataset.val));
    check(!blank.length, `${theme}: every token named has a value: ${blank}`);
  }
  await page.goto(`chrome-extension://${id}/design.html?light#space`, { waitUntil: 'load' });
  await sleep(200);
  check(Math.abs(await page.$eval('#space', s => s.getBoundingClientRect().top)) < 60, 'an address opens the page at its section');

  const bfb = await h.open();
  await bfb.keyboard.press(','); await sleep(400);
  await bfb.click('#fe-settings-modal .fe-dlg-tab[data-tab="design"]'); await sleep(400);
  const pane = '#fe-settings-modal .fe-dlg-pane[data-tab="design"]';
  const parts = await bfb.$$eval(`${pane} .ds-sec > h3`, l => l.map(x => x.textContent));
  check(parts.length > 18, `Settings, Design shows every part: ${parts.join(', ')}`);
  check(await bfb.$eval('#fe-set-pv', p => p.hidden), 'with no live preview over it');
  await bfb.screenshot({ path: join(SHOTS, 'design-settings-dark.png') });
  await bfb.click(`${pane} .ds-jump [data-to="space"]`); await sleep(200);
  const at = await bfb.evaluate(p => { const y = s => document.querySelector(`${p} ${s}`).getBoundingClientRect(); const plates = [...document.querySelectorAll(`${p} .fe-hstack-p`)]; return { under: Math.round(y('[data-sec="space"] h3').top - plates.at(-1).getBoundingClientRect().bottom), head: Math.round(plates[0].getBoundingClientRect().top - y('.fe-dlg-ph').bottom), above: plates.map(b => b.textContent) }; }, pane);
  check(at.under >= 0 && at.under < 60 && at.head >= 0 && at.above.at(-1) === 'Type', `a chip jumps to its part, under the page's title and the names of the parts above: ${JSON.stringify(at)}`);
  await bfb.screenshot({ path: join(SHOTS, 'design-settings-space-dark.png') });
  await h.store.set('bfb-theme', 'light');
  await bfb.reload({ waitUntil: 'load' }); await bfb.waitForSelector('#fe');
  await bfb.keyboard.press(','); await sleep(500);
  check(await bfb.$eval(pane, p => p.classList.contains('on') && !!p.querySelector('.ds-sec')), 'it is there again when Settings opens on it');
  await bfb.screenshot({ path: join(SHOTS, 'design-settings-light.png') });
  check(!errors.length, `no page errors: ${errors.join(' | ')}`);
} finally { await h.close(); }
