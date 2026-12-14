// Trial looks: nothing changes until a part is picked; each part can be taken from any look;
// a layout reloads and keeps every control; picking a palette sends colours back to today's;
// and Today puts the page back exactly as it was. Every look is tried whole, in dark and light.
//
//   node e2e/looks-walk.mjs [folder for screenshots]
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch } from './harness.mjs';

const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const shots = process.argv[2];
const h = await launch();
try {
  const page = await h.browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewport({ width: 1440, height: 900 });
  const dir = 'file://' + h.fixture + '/', doc = 'file://' + h.fixture + '/readme.md';
  const open = async url => { await page.goto('about:blank'); await page.goto(url, { waitUntil: 'load' }); await page.waitForSelector('#fe'); await wait(500); };
  const mix = m => h.store.set('bfb-look-v1', m);
  // Every control a person can press, and whether it can be seen and is the thing under its own middle.
  const controls = () => page.evaluate(() => Object.fromEntries([...document.querySelectorAll('#fe button[id], #fe-rail [role="tab"], #fe input[id]')].filter(b => b.checkVisibility({ visibilityProperty: true, opacityProperty: true })).map(b => {
    const r = b.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return [b.id, r.width > 4 && r.height > 4 && r.left >= -1 && r.right <= innerWidth + 1 && r.top >= -1 && r.bottom <= innerHeight + 1 && !!hit && (b.contains(hit) || hit.contains(b) || hit.closest('label')?.contains(b))];
  })));
  const paint = () => page.evaluate(() => { const s = getComputedStyle(document.getElementById('fe')); return { bg: s.backgroundColor, ac: s.getPropertyValue('--ac').trim(), kids: [...document.getElementById('fe').children].map(c => c.id).join(' '), style: !!document.getElementById('fe-looks')?.textContent.trim() }; });

  await open(dir);
  const today = await paint(), had = await controls();
  check(!today.style, 'with no part picked the page carries no look');
  await open(doc);
  const hadDoc = await controls();

  for (const look of ['cockpit', 'reading-room', 'chart-table', 'studio']) {
    await mix(Object.fromEntries(['colour', 'type', 'shape', 'rows', 'layout', 'motion'].map(p => [p, look])));
    for (const theme of ['dark', 'light']) {
      await h.store.set('bfb-theme', theme);
      for (const [name, url, before] of [['folder', dir, had], ['doc', doc, hadDoc]]) {
        await open(url);
        const now = await controls();
        const lost = Object.keys(before).filter(id => before[id] && !now[id]);
        check(!lost.length, `${look}, ${theme}, ${name}: every control is still there to press: ${lost.join(' ')}`);
        const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        check(wide <= 0, `${look}, ${theme}, ${name}: nothing sticks out of the window (${wide})`);
        if (shots) await page.screenshot({ path: join(shots, `${look}-${name}-${theme}.png`) });
      }
    }
  }
  await h.store.set('bfb-theme', 'dark');

  // The states that crowd a bar: many tabs, a docked preview on an HTML page, and a narrow window.
  const many = join(h.fixture, 'many'); mkdirSync(many);
  for (let i = 1; i <= 14; i++) writeFileSync(join(many, `quarterly-report-${String(i).padStart(2, '0')}.md`), `# Report ${i}\n`);
  writeFileSync(join(many, 'zz-page.html'), '<h1>Page</h1>');
  await mix({});
  await open('file://' + many + '/');
  await page.keyboard.press('Home');
  for (let i = 0; i < 15; i++) { await page.keyboard.down('Alt'); await page.keyboard.press('Enter'); await page.keyboard.up('Alt'); await page.keyboard.press('ArrowDown'); }
  await wait(300);
  for (const look of ['today', 'cockpit', 'reading-room', 'chart-table', 'studio']) {
    await mix(look === 'today' ? {} : Object.fromEntries(['colour', 'type', 'shape', 'rows', 'layout', 'motion'].map(p => [p, look])));
    for (const n of ['01', '13']) {
      await open('file://' + many + `/quarterly-report-${n}.md`);
      const seen = await page.evaluate(() => { const s = document.getElementById('fe-tabs').getBoundingClientRect(), t = document.querySelector('#fe-tabs .fe-tab.on')?.getBoundingClientRect(); return t ? { ok: t.left >= s.left - 1 && t.right <= Math.min(s.right, innerWidth) + 1, w: Math.round(t.width) } : { ok: false }; });
      check(seen.ok, `${look}: with many tabs open, tab ${n} is in view when it is the open one: ${JSON.stringify(seen)}`);
    }
    if (shots) await page.screenshot({ path: join(shots, `${look}-many-tabs-dark.png`) });
    await open('file://' + many + '/');
    await page.evaluate(() => [...document.querySelectorAll('#fe-tbody tr')].find(r => r.textContent.includes('zz-page')).querySelector('a').click()); await wait(500);
    await page.keyboard.press('d'); await wait(400);
    const cut = await page.evaluate(() => { const box = document.getElementById('fe-ql-dialog').getBoundingClientRect(); return [...document.querySelectorAll('#fe-ql-hdr button')].filter(b => b.checkVisibility()).filter(b => { const r = b.getBoundingClientRect(); return r.right > box.right + 1 || r.bottom > box.bottom || r.left < box.left - 1; }).map(b => b.id || b.title); });
    check(!cut.length, `${look}: docked, the preview keeps every button in view: ${cut.join(' ')}`);
    if (shots) await page.screenshot({ path: join(shots, `${look}-docked-dark.png`) });
    await page.keyboard.press('d'); await wait(250); await page.keyboard.press('Escape'); await wait(200);
    await page.setViewport({ width: 420, height: 860 });
    await open(doc);
    const over = await page.evaluate(() => [...document.querySelectorAll('#fe button')].filter(b => b.checkVisibility()).filter(b => { const r = b.getBoundingClientRect(); return r.right > innerWidth + 1 && !b.closest('#fe-tabs'); }).map(b => b.id || b.title));
    check(!over.length, `${look}: 420 wide, no button runs off the edge: ${over.join(' ')}`);
    await page.setViewport({ width: 1440, height: 900 });
  }

  // One part at a time, through Settings.
  await mix({});
  await open(dir);
  await page.keyboard.press(',');
  await page.waitForSelector('#fe-settings-modal', { visible: true });
  const pick = async (part, label) => {
    await page.$eval(`#fe-st-look-${part}`, e => e.scrollIntoView({ block: 'center' }));
    await page.click(`#fe-st-look-${part}`);
    await wait(200);
    await page.evaluate(l => [...document.querySelectorAll('.fe-dd-opt')].find(o => o.checkVisibility() && o.textContent.trim().startsWith(l)).click(), label);
    await wait(250);
  };
  await pick('colour', 'Chart table');
  const coloured = await paint();
  check(coloured.bg !== today.bg && coloured.kids === today.kids, `colours alone change the colours and move nothing: ${today.bg} to ${coloured.bg}`);
  check(/A mix/.test(await page.$eval('#fe-st-look-all', e => e.textContent)), 'Whole look says it is a mix');
  if (shots) await page.screenshot({ path: join(shots, 'settings-trial-looks.png') });
  await page.evaluate(() => { const r = document.querySelector('input[name="bfb-palette"][value="violet"]'); r.click(); });
  await wait(250);
  const violet = await paint();
  check(violet.ac === '#9d7cff' && !violet.style, `a palette of one's own puts today's colours back: ${JSON.stringify(violet)}`);

  const reloaded = page.waitForNavigation({ waitUntil: 'load', timeout: 8000 }).then(() => true, () => false);
  await pick('layout', 'Cockpit');
  check(await reloaded, 'a new layout reloads the page');
  await page.waitForSelector('#fe'); await wait(500);
  check((await paint()).kids !== today.kids, 'and the page wears it');
  await h.store.set('bfb-palette', 'slate');
  await mix({});
  await open(dir);
  check(JSON.stringify(await paint()) === JSON.stringify(today), 'Today puts everything back as it was');
  check(!errors.length, `no page errors: ${errors.join(' | ')}`);
} catch (e) { check(false, 'walk stopped: ' + e.stack); } finally { await h.close(); }
console.log(results.join('\n'));
