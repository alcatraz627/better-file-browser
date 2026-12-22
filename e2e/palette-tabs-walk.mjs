// The command palette's tabs: every entry has an icon, Tab and Shift+Tab walk
// the tabs that have entries, and each tab lists only its own kind.
//   node e2e/palette-tabs-walk.mjs   → e2e/shots/palette-tabs-{dark,light}.png
import { launch } from './harness.mjs';

let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const h = await launch();
try {
  const page = await h.open();
  await page.keyboard.press('m');          // keep this folder as a tab
  await page.keyboard.press('b');          // and save it
  await sleep(200);
  const open = async () => { await page.keyboard.down('Meta'); await page.keyboard.press('k'); await page.keyboard.up('Meta'); await page.waitForSelector('.fe-pal input'); await sleep(150); };
  await open();
  const tabs = await page.$$eval('.fe-pal-tab', ts => ts.map(t => ({ id: t.dataset.tab, empty: t.classList.contains('is-empty'), on: t.classList.contains('on') })));
  check(tabs.length === 11 && tabs[0].id === 'all' && tabs[0].on, `eleven tabs, All first and on: ${tabs.map(t => t.id + (t.empty ? '(empty)' : '')).join(' ')}`);
  const noIcon = await page.$$eval('.fe-pal-i', rows => rows.filter(r => !r.querySelector('svg')).map(r => r.textContent));
  check(noIcon.length === 0, `every entry has an icon (${noIcon.length} without: ${noIcon.slice(0, 3).join(' | ')})`);
  for (const theme of ['dark', 'light']) {
    await page.evaluate(t => { document.getElementById('fe').dataset.theme = t; }, theme);
    await sleep(100);
    await page.screenshot({ path: new URL(`./shots/palette-tabs-${theme}.png`, import.meta.url).pathname });
  }
  await page.keyboard.press('Tab');
  const second = await page.$eval('.fe-pal-tab.on', t => t.dataset.tab);
  check(second === 'actions', `Tab moves to the next tab: ${second}`);
  // Walk forward to Saved, skipping empty tabs.
  let at = second;
  for (let i = 0; i < 11 && at !== 'saved'; i++) { await page.keyboard.press('Tab'); at = await page.$eval('.fe-pal-tab.on', t => t.dataset.tab); }
  const savedRows = await page.$$eval('.fe-pal-i', rows => rows.map(r => r.dataset.tab));
  check(at === 'saved' && savedRows.length > 0 && savedRows.every(t => t === 'saved'), `the Saved tab lists only saved places: ${savedRows.length}`);
  await page.keyboard.down('Shift'); await page.keyboard.press('Tab'); await page.keyboard.up('Shift');
  const back = await page.$eval('.fe-pal-tab.on', t => t.dataset.tab);
  check(back === 'tabs', `Shift+Tab goes back one tab: ${back}`);
  await page.click('.fe-pal-tab[data-tab="all"]');
  await page.keyboard.type('saved');
  const typedAll = await page.$$eval('.fe-pal-i', rows => [...new Set(rows.map(r => r.dataset.tab))]);
  check(typedAll.length > 1, `typing in All matches across kinds: ${typedAll.join(',')}`);
  // A file asked for by name is listed once however many lists hold it, ahead of the pages about bfb, with the match marked.
  await page.$eval('.fe-pal input', i => { i.value = ''; });
  await page.keyboard.type('read');
  const read = await page.$$eval('.fe-pal-i', rows => rows.map(r => ({ t: r.querySelector('.fe-pal-t').textContent, tab: r.dataset.tab, mark: r.querySelector('.fe-pal-t mark')?.textContent })));
  check(read.filter(r => r.t === 'readme.md').length === 1 && read[0].t === 'readme.md' && read[0].mark === 'read', `"read" puts readme.md first, once, marked: ${JSON.stringify(read.slice(0, 4))}`);
  // Keys the listing answers itself are in the palette too.
  const find = async want => {
    await page.$eval('.fe-pal input', i => { i.value = ''; });
    await page.keyboard.type(want.toLowerCase());
    return page.$eval('.fe-pal-i[data-tab="actions"] .fe-pal-t', t => t.textContent).catch(() => '');
  };
  for (const want of ['Parent folder', 'Select all']) { const top = await find(want); check(top === want, `typing "${want.toLowerCase()}" finds ${want}: ${top}`); }
  const noLead = await find('Preview');
  check(noLead !== 'Preview', `Preview is not offered with nothing selected: ${noLead || 'none'}`);
  await page.keyboard.press('Escape');
  check(await page.$eval('.fe-pal input', i => i.value) === '', 'the first Esc clears what was typed');
  await page.keyboard.press('Escape');
  check(!(await page.$('.fe-pal')), 'and the second closes the palette');
  // With a file selected, Preview is offered and runs.
  await page.keyboard.press('End');
  await open();
  const withLead = await find('Preview');
  check(withLead === 'Preview', `with a file selected, typing "preview" finds Preview: ${withLead}`);
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.getElementById('fe-qlook')?.style.display === 'flex', { timeout: 3000 }).catch(() => null);
  check(await page.$eval('#fe-qlook', q => q.style.display === 'flex'), 'running Preview from the palette opens the preview');
  await page.keyboard.press('Escape');

  await open();
  // A word that names a Settings page does not bring every row of that page with it, and a row's name has no key in it.
  await page.$eval('.fe-pal input', i => { i.value = 'reading'; i.dispatchEvent(new Event('input')); }); await new Promise(r => setTimeout(r, 150));
  const flood = await page.$$eval('.fe-pal-i[data-tab="settings"]', rs => rs.map(r => r.querySelector('.fe-pal-t').textContent));
  check(flood.every(t => /reading/i.test(t)), `All lists only Settings rows with the word in their name: ${JSON.stringify(flood)}`);
  await page.click('.fe-pal-tab[data-tab="settings"]'); await new Promise(r => setTimeout(r, 150));
  const under = await page.$$eval('.fe-pal-i', rs => rs.map(r => [r.querySelector('.fe-pal-t').textContent, r.querySelector('.fe-pal-s')?.textContent]));
  check(under.some(([t, s]) => t === 'Width' && s === 'Reading'), `and the Settings tab lists the rest, by plain names: ${JSON.stringify(under.slice(0, 4))}`);
  // Every Settings row and every Help card is found by its name and opens where it lives.
  await page.$eval('.fe-pal input', i => { i.value = ''; i.focus(); });
  await page.keyboard.type('glows from');
  const row = await page.$eval('.fe-pal-i', r => ({ t: r.querySelector('.fe-pal-t').textContent, s: r.querySelector('.fe-pal-s')?.textContent }));
  check(row.t === 'Glows from' && /Sidebar and Home · Edge peek/.test(row.s), `the Settings tab finds a row by its name, under its tab and card: ${JSON.stringify(row)}`);
  await page.keyboard.press('Enter');
  await sleep(500);
  const opened = await page.evaluate(() => ({ tab: document.querySelector('#fe-settings-modal .fe-dlg-tab[aria-selected="true"], #fe-settings-modal .fe-dlg-tab.on')?.dataset.tab, flash: !!document.querySelector('#fe-settings-modal .fe-sr-flash .fe-set-l, #fe-settings-modal .fe-set.fe-sr-flash') }));
  check(opened.tab === 'sidebar' && opened.flash, `it opens Settings at that row and marks it: ${JSON.stringify(opened)}`);
  await page.keyboard.press('Escape'); await sleep(300);
  await open();
  await page.click('.fe-pal-tab[data-tab="help"]');
  await page.keyboard.type('middle-click');
  const card = await page.$eval('.fe-pal-i .fe-pal-t', t => t.textContent);
  check(card === 'Middle-click', `the Help tab finds a card by its title: ${card}`);
  await page.keyboard.press('Enter');
  await sleep(500);
  check(await page.$eval('#fe-help-modal', d => d.checkVisibility()), 'and opens Help on it');
  await page.keyboard.press('Escape'); await sleep(300);

  // Typing stays quick with every source in: one key's repaint, measured in the page.
  await open();
  const ms = await page.evaluate(async () => {
    const i = document.querySelector('.fe-pal input'), t0 = performance.now();
    for (const ch of 'settings') { i.value += ch; i.dispatchEvent(new Event('input')); }
    return (performance.now() - t0) / 8;
  });
  check(ms < 16, `a key's repaint takes under a frame: ${ms.toFixed(1)} ms`);
  await page.keyboard.press('Escape');
} finally { await h.close(); }
console.log(failed ? `${failed} check(s) failed` : 'all checks passed');
process.exitCode = failed ? 1 : 0;
