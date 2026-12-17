// Motion: the sidebar slides, a tag group eases open and shut, a lens slides
// in, menus and dialogs rise in and fade out, a group's thumb slides to what was
// picked, sorted rows glide; with reduced motion asked for, all of it snaps.
import { launch } from './harness.mjs';
import { rmSync, mkdirSync, writeFileSync } from 'node:fs';

const store = '/private/tmp/claude-501/bfb-motion-notes';
rmSync(store, { recursive: true, force: true });
mkdirSync(store, { recursive: true });
for (const [rel, pin] of [['a.md', true], ['b.md', true], ['c.md', false]])
  writeFileSync(`${store}/${rel}`, `---\ntitle: "${rel}"\n${pin ? 'pinned: true\n' : ''}---\nbody\n`);

const h = await launch();
const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  await h.store.set('bfb-saved-v1', [
    { path: h.fixture + '/', label: 'One', tags: ['work'] },
    { path: h.fixture + '/nested/', label: 'Two', tags: ['work'] },
    { path: h.fixture + '/readme.md', label: 'Three', tags: ['work'] },
  ]);
  const page = await h.open();
  await page.click('#fe-rail-saved');
  await sleep(20);
  const lensAnim = await page.$eval('#fe-lens-saved', e => e.getAnimations().map(a => a.animationName));
  check(lensAnim.includes('fe-lens-in'), `the picked lens slides in: ${lensAnim}`);
  await sleep(300);

  const grp = '#fe-sv-list details.fe-grp[data-tag="work"]';
  const full = await page.$eval(grp, d => d.getBoundingClientRect().height);
  await page.click(`${grp} > summary`);
  await sleep(40);
  const mid = await page.$eval(grp, d => d.getBoundingClientRect().height);
  await sleep(300);
  const shut = await page.$eval(grp, d => d.getBoundingClientRect().height);
  check(mid < full - 4 && mid > shut + 4, `a group eases shut: ${Math.round(full)} → ${Math.round(mid)} → ${Math.round(shut)}px`);
  await page.click(`${grp} > summary`);
  await sleep(70);
  const opening = await page.$eval(grp, d => d.getBoundingClientRect().height);
  await sleep(300);
  const reopened = await page.$eval(grp, d => d.getBoundingClientRect().height);
  check(opening > shut + 4 && opening < reopened - 4 && Math.abs(reopened - full) < 2,
    `a group eases open: ${Math.round(shut)} → ${Math.round(opening)} → ${Math.round(reopened)}px`);

  // A second press while it still moves turns it back, and what is remembered is what is shown.
  const pressTwice = () => page.$eval(`${grp} > summary`, async s => { s.click(); await new Promise(r => setTimeout(r, 60)); s.click(); });
  await pressTwice(); await sleep(400);
  const twice = await page.$eval(grp, d => ({ open: d.open, h: d.getBoundingClientRect().height }));
  check(twice.open && Math.abs(twice.h - full) < 2, `a group pressed twice quickly ends open, as it began: ${JSON.stringify(twice)}`);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector(grp, { timeout: 10_000 });
  check(await page.$eval(grp, d => d.open), 'and it is open after a reload too');

  // Pinned in Notes folds the same way, and so does All notes.
  await h.store.set('bfb-settings-v1', { showSidebar: true, tooltips: true, notesRoot: store });
  await page.reload({ waitUntil: 'load' });
  await page.click('#fe-rail-notes');
  await page.waitForSelector('#fe-nt-list .fe-nt-grp[data-grp="pinned"]', { timeout: 10_000 });
  const body = '#fe-nt-list .fe-nt-grp[data-grp="pinned"] + .fe-nt-gbody';
  const pFull = await page.$eval(body, e => e.getBoundingClientRect().height);
  await page.click('#fe-nt-list .fe-nt-grp[data-grp="pinned"]');
  await sleep(70);
  const pMid = await page.$eval(body, e => e.getBoundingClientRect().height);
  await sleep(300);
  const pShut = await page.$eval(body, e => e.hidden);
  check(pMid < pFull - 4 && pMid > 4 && pShut, `Pinned eases shut: ${Math.round(pFull)} → ${Math.round(pMid)} → hidden=${pShut}`);
  await page.click('#fe-nt-list .fe-nt-grp[data-grp="pinned"]');
  await sleep(70);
  const pOpen = await page.$eval(body, e => e.getBoundingClientRect().height);
  await sleep(300);
  const pBack = await page.$eval(body, e => e.getBoundingClientRect().height);
  check(pOpen > 4 && pOpen < pBack - 4 && Math.abs(pBack - pFull) < 2, `Pinned eases open: ${Math.round(pOpen)} → ${Math.round(pBack)}px`);
  await page.click('#fe-rail-saved');
  await sleep(300);

  await page.click('.fe-crumb-dd');
  await page.waitForSelector('#fe-crumb-menu .fe-dd-item');
  const menuAnim = await page.$eval('#fe-crumb-menu', e => getComputedStyle(e).animationName);
  check(menuAnim === 'fe-drop', `the path menu eases in: ${menuAnim}`);
  await sleep(300);
  // What closes is gone at once for the page; a still copy that nothing can find or press fades in its place.
  const leaving = await page.evaluate(async () => {
    const menu = document.getElementById('fe-crumb-menu'), r = menu.getBoundingClientRect();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    const host = document.querySelector('.fe-leaving'), under = document.elementFromPoint(r.left + 20, r.top + 20);
    const now = { copies: document.querySelectorAll('.fe-leaving').length, menuGone: !menu.checkVisibility(), inert: !!host?.inert, under: !!under && !under.closest('.fe-leaving'), same: document.querySelectorAll('#fe-crumb-menu').length < 2 };
    await new Promise(d => setTimeout(d, 60));
    const copy = host?.shadowRoot.querySelector('#fe-crumb-menu');
    const o = copy ? +getComputedStyle(copy).opacity : null;
    await new Promise(d => setTimeout(d, 250));
    return { ...now, fading: o !== null && o > 0 && o < 1, left: document.querySelectorAll('.fe-leaving').length };
  });
  check(leaving.copies === 1 && leaving.menuGone && leaving.inert && leaving.under && leaving.same && leaving.fading && leaving.left === 0, `a menu that closes fades without staying in the way: ${JSON.stringify(leaving)}`);

  // The thumb of a group travels to the button picked.
  const thumb = () => page.$eval('#fe-view-group', g => parseFloat(getComputedStyle(g, '::before').left));
  const t0 = await thumb();
  await page.click('#fe-view-group .fe-seg-b:nth-child(4)');
  await sleep(50);
  const t1 = await thumb();
  await sleep(350);
  const t2 = await thumb();
  check(t1 > t0 && t1 < t2 && t2 - t0 > 50, `the thumb slides to the view picked: ${Math.round(t0)} → ${Math.round(t1)} → ${Math.round(t2)}px`);
  await page.click('#fe-view-group .fe-seg-b:nth-child(1)');
  await sleep(400);

  // Sorting moves the rows there, rather than redrawing them in place.
  const sorted = await page.evaluate(async () => {
    const top = () => [...document.querySelectorAll('#fe-tbody .fe-row')].find(r => /nested/.test(r.textContent)).getBoundingClientRect().top;
    const a = top(); document.querySelector('thead th[data-sort="name"]').click(); const b = top();
    await new Promise(d => setTimeout(d, 400)); return [a, b, top()].map(Math.round);
  });
  check(Math.abs(sorted[0] - sorted[1]) < 8 && Math.abs(sorted[2] - sorted[0]) > 30, `a sorted row glides from where it was: ${sorted.join(' → ')}px`);

  await page.keyboard.press(',');
  await page.waitForSelector('#fe-settings-modal .fe-dlg-box');
  const dlgAnim = await page.$eval('#fe-settings-modal .fe-dlg-box', e => getComputedStyle(e).animationName);
  check(dlgAnim === 'fe-up', `Settings rises in: ${dlgAnim}`);
  await sleep(300);
  await page.keyboard.press('Escape');
  const dlgOut = await page.evaluate(() => ({ copy: !!document.querySelector('.fe-leaving'), open: document.getElementById('fe-settings-modal').checkVisibility() }));
  check(dlgOut.copy && !dlgOut.open, `Settings fades out, already closed: ${JSON.stringify(dlgOut)}`);

  // The sidebar is uncovered, never squeezed: what is in it keeps its width on the way.
  const wide = () => page.$eval('#fe-lenses', e => Math.round(e.getBoundingClientRect().width));
  const w0 = await wide();
  await page.click('#fe-side-toggle'); await sleep(60);
  const w1 = await wide(), side = await page.$eval('#fe-side', e => Math.round(e.getBoundingClientRect().width));
  await sleep(300); await page.click('#fe-side-toggle'); await sleep(350);
  check(Math.abs(w1 - w0) <= 1 && side < w0, `the sidebar closes without squeezing its rows: ${w0} → ${w1}px in a sidebar ${side}px wide`);
  await sleep(200);

  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.click('#fe-side-toggle');
  const calm = await page.evaluate(() => { document.querySelector('.fe-crumb-dd').click(); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return document.querySelectorAll('.fe-leaving').length; });
  check(calm === 0, 'with reduced motion nothing fades out');
  const goneNow = await page.$eval('#fe-side', e => getComputedStyle(e).display === 'none');
  check(goneNow, 'with reduced motion the sidebar hides at once');
  await page.click('#fe-side-toggle');
  await sleep(50);
  await page.click(`${grp} > summary`);
  await sleep(20);
  const snapped = await page.$eval(grp, d => d.getBoundingClientRect().height);
  check(Math.abs(snapped - shut) < 2, `with reduced motion a group folds at once: ${Math.round(snapped)}px`);

  // The sky behind the window moves by itself, and stands still behind another window or when the system asks for less motion.
  {
    const p = await h.open();
    await p.waitForFunction(() => document.querySelector('#fe-live canvas'), { timeout: 8000 });
    await new Promise(r => setTimeout(r, 5000));
    const sky = () => p.evaluate(() => document.querySelector('#fe-live canvas').toDataURL());
    const moved = async ms => { const was = await sky(); await new Promise(r => setTimeout(r, ms)); return await sky() !== was; };
    check(await moved(2500), 'the sky moves while the window is in front');
    // A headless window always counts as the one in front, so bfb's own script is told that this one is not.
    const cdp = await p.createCDPSession(), worlds = [];
    cdp.on('Runtime.executionContextCreated', e => worlds.push(e.context));
    await cdp.send('Runtime.enable');
    const own = worlds.find(w => w.origin.startsWith('chrome-extension://'));
    const front = on => cdp.send('Runtime.evaluate', { contextId: own.id, expression: `document.hasFocus = () => ${on}; window.dispatchEvent(new Event('${on ? 'focus' : 'blur'}'))` });
    await front(false); await new Promise(r => setTimeout(r, 400));
    check(!await moved(2500), 'it stands still behind another window');
    await front(true); await new Promise(r => setTimeout(r, 400));
    check(await moved(2500), 'and moves again in front');
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await new Promise(r => setTimeout(r, 400));
    check(await p.evaluate(() => !document.getElementById('fe-live') && getComputedStyle(document.getElementById('fe')).backgroundImage.includes('radial-gradient')), 'with Reduce Motion on, it is the still sky');
    await p.close();
  }
} finally {
  console.log(results.join('\n'));
  await h.close();
}
