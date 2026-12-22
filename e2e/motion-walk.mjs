// Motion: the sidebar slides, a tag group eases open and shut, a lens slides
// in, menus and dialogs rise in and fade out, a group's thumb slides to what was
// picked, sorted rows glide; with reduced motion asked for, all of it snaps,
// except the marks that say "you are here", which hold still for a moment.
import { launch } from './harness.mjs';
import { rmSync, mkdirSync, writeFileSync, readFileSync, appendFileSync } from 'node:fs';

const store = '/private/tmp/claude-501/bfb-motion-notes';
rmSync(store, { recursive: true, force: true });
mkdirSync(store, { recursive: true });
for (const [rel, pin] of [['a.md', true], ['b.md', true], ['c.md', false]])
  writeFileSync(`${store}/${rel}`, `---\ntitle: "${rel}"\n${pin ? 'pinned: true\n' : ''}---\nbody\n`);

const h = await launch({ lmStub: true });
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
  // Read by the animation's own clock, so a busy Mac does not decide what "midway" is.
  const pMid = await page.evaluate(b => { document.querySelector('#fe-nt-list .fe-nt-grp[data-grp="pinned"]').click(); const e = document.querySelector(b), a = e.getAnimations()[0]; if (!a) return -1; a.pause(); a.currentTime = 60; const h = e.getBoundingClientRect().height; a.play(); return h; }, body);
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
  // What arrives takes the one curve, what leaves takes ease-in; nothing loops or moves that says nothing.
  {
    const p = await h.open();
    await p.waitForSelector('#fe-toast');
    const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
    for (const id of ['fe-toast', 'fe-tip']) {
      const got = await p.evaluate(id => {
        const e = document.getElementById(id), read = () => { const c = getComputedStyle(e); return { props: c.transitionProperty, ease: c.transitionTimingFunction }; };
        const out = read(); e.classList.add('show'); const inn = read(); e.classList.remove('show');
        return { inn, out };
      }, id);
      check(got.inn.ease.startsWith(EASE) && got.out.ease.startsWith('ease-in') && !/ease-in-out|all/.test(got.out.ease + got.out.props), `${id} arrives on the one curve and leaves on ease-in: ${JSON.stringify(got)}`);
    }
    // Style alone, on stand-ins: what each part is told to do.
    const css = await p.evaluate(() => {
      const box = document.createElement('div');
      box.innerHTML = '<button class="btn" aria-busy="true">x</button><div class="fe-st-ai-head cold"><span class="fe-st-ai-blink"></span></div><div class="s"><div class="fe-sq-in"></div></div><div class="fe-ask-work live"><i class="fe-ask-live"></i></div>';
      document.getElementById('fe').append(box);
      const of = (sel, pseudo) => getComputedStyle(box.querySelector(sel), pseudo);
      const bar = () => { const c = of('.fe-sq-in', '::after'); return { ease: c.animationTimingFunction, play: c.animationPlayState, fade: c.transitionProperty }; };
      const rest = { ...bar(), seen: of('.fe-sq-in', '::after').opacity };
      box.querySelector('.s').classList.add('fe-sq-busy');
      const got = { spin: of('.btn', '::after').animationDuration, cold: of('.fe-st-ai-blink', '::after').animationName, rest, busy: bar(), dot: of('.fe-ask-live').display };
      box.remove();
      return got;
    });
    check(css.spin === '0.72s', `a busy button turns once in 720ms: ${css.spin}`);
    check(css.cold === 'none', `a model that is not running does not pulse: ${css.cold}`);
    check(css.rest.seen === '0' && css.rest.play === 'paused' && css.rest.fade === 'opacity' && css.busy.play === 'running' && css.busy.ease === 'linear', `the search bar sweeps steadily and fades when done: ${JSON.stringify(css)}`);
    check(css.dot !== 'none', `a step being waited on has its dot: ${css.dot}`);

    await p.keyboard.press(',');
    await p.click('#fe-settings-modal .fe-dlg-tab[data-tab="look"]');
    await sleep(400);
    const plays = () => p.$$eval('.fe-set-sw .fe-set-thumb[data-motion]', all => all.map(t => [...t.querySelectorAll('i')].some(i => getComputedStyle(i).animationName !== 'none' && getComputedStyle(i).animationPlayState === 'running')));
    const still = await plays();
    const moving = await p.$$('.fe-set-sw .fe-set-thumb[data-motion]:has(i)');
    await moving.at(-1).evaluate(e => e.scrollIntoView({ block: 'center' }));
    await sleep(200);
    await moving.at(-1).hover();
    const hovered = await plays();
    check(still.length > 1 && !still.includes(true) && hovered.filter(Boolean).length === 1, `Movement swatches rest until pointed at: ${still.filter(Boolean).length} then ${hovered.filter(Boolean).length} of ${still.length} moving`);
    await p.keyboard.press('Escape');
    await sleep(400);

    const slid = () => p.evaluate(() => { document.getElementById('fe-side-toggle').click(); const t = document.getElementById('fe-side').getAnimations().find(a => a.constructor.name === 'Animation')?.effect.getTiming(); return t ? `${t.duration} ${t.easing}` : 'none'; });
    const hide = await slid(); await sleep(400);
    const show = await slid(); await sleep(400);
    check(hide === '140 ease-in' && show === '240 cubic-bezier(0.22, 1, 0.36, 1)', `the sidebar leaves quicker than it comes: ${hide} / ${show}`);

    await p.click('#fe-rail-notes');
    await p.waitForSelector('.fe-nt-item[data-rel="c.md"]', { timeout: 10_000 });
    await sleep(300);
    const gone = await p.evaluate(async () => {
      const row = document.querySelector('.fe-nt-item[data-rel="c.md"]');
      row.querySelector('.fe-rm-btn').click();
      for (let n = 0; n < 200; n++) {
        const a = row.getAnimations().find(x => x.constructor.name === 'Animation');
        if (a) return { ms: a.effect.getTiming().duration, ease: a.effect.getTiming().easing, floor: a.effect.getKeyframes().at(-1).minHeight ?? '' };
        await new Promise(d => setTimeout(d, 20));
      }
      return null;
    });
    check(gone?.ms === 140 && gone.ease === 'ease-in' && gone.floor === '0px', `a note sent to .trash shrinks out of the list: ${JSON.stringify(gone)}`);
    await p.waitForFunction(() => document.querySelector('#fe-toast.show') && !document.querySelector('.fe-nt-item[data-rel="c.md"]'), { timeout: 8000 });
    await sleep(400);
    const twice = await p.evaluate(async () => {
      const toast = document.getElementById('fe-toast'), up = toast.classList.contains('show');
      const seen = new Promise(done => {
        new MutationObserver(() => setTimeout(() => done(toast.getAnimations().filter(a => a.constructor.name === 'Animation').length))).observe(toast, { childList: true });
        setTimeout(() => done(-1), 5000);
      });
      document.querySelector('.fe-nt-item[data-rel="b.md"] .fe-rm-btn').click();
      return { up, came: await seen };
    });
    check(twice.up && twice.came === 1, `a message that replaces one still up comes in again: ${JSON.stringify(twice)}`);
    await p.close();
  }

  // Marks that say "you are here" stay with less motion, holding still for their moment.
  {
    const p = await h.open();
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    const marks = await p.evaluate(() => ['fe-area-flash', 'fe-sr-flash', 'fe-cl flash'].map(cls => {
      const e = document.createElement('div'); e.className = cls;
      document.getElementById('fe').append(e);
      const c = getComputedStyle(e), got = `${c.animationName} ${c.animationDuration} ${c.animationTimingFunction}`;
      e.remove();
      return got;
    }));
    check(marks.every(m => /^fe-[\w-]+ 1s steps\(1\)$/.test(m)), `with reduced motion the area, setting and line marks hold for a second: ${marks.join(' | ')}`);

    const doc = `${h.fixture}/DIRECTIONS.md`;
    writeFileSync(doc, readFileSync(new URL('../tests/fixtures/directions/standard.md', import.meta.url), 'utf8'));
    await p.goto('file://' + doc, { waitUntil: 'load' });
    await p.waitForSelector('#fe-dir-layout', { timeout: 10_000 });
    await sleep(500);
    const lit = await p.evaluate(async () => {
      [...document.querySelectorAll('#fe-page button[data-row], #fe-page a[data-row], #fe-page [data-row]')].find(e => e.checkVisibility() && !e.closest('table'))?.click();
      await new Promise(d => setTimeout(d, 50));
      const a = document.querySelector('[data-flash] td')?.getAnimations().find(x => x.constructor.name === 'Animation');
      return a ? { ms: a.effect.getTiming().duration, held: new Set(a.effect.getKeyframes().map(k => k.backgroundColor)).size === 1 } : null;
    });
    check(lit?.ms === 1000 && lit.held, `with reduced motion a row jumped to is still marked: ${JSON.stringify(lit)}`);
    await p.close();
  }

  // A file that changed on disk says so with one ring; with less motion the ring stands still.
  for (const calm of [false, true]) {
    const p = await h.open();
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: calm ? 'reduce' : 'no-preference' }]);
    await p.goto(`file://${h.fixture}/readme.md`, { waitUntil: 'load' });
    await p.waitForSelector('#fe-fp-reload');
    await sleep(2500);
    const ring = p.evaluate(() => new Promise(done => {
      const e = document.getElementById('fe-fp-reload');
      new MutationObserver(() => setTimeout(() => {
        const a = e.getAnimations().find(x => x.constructor.name === 'Animation');
        done(a ? { ms: a.effect.getTiming().duration, from: a.effect.getKeyframes()[0].boxShadow } : null);
      })).observe(e, { childList: true });
      setTimeout(() => done('not reloaded'), 15_000);
    }));
    appendFileSync(`${h.fixture}/readme.md`, `\nchanged ${calm}\n`);
    const got = await ring;
    check(got?.ms === (calm ? 1000 : 600) && got.from.includes('inset') === calm, `a reloaded file is ringed${calm ? ', still, with reduced motion' : ''}: ${JSON.stringify(got)}`);
    await p.close();
  }

  // Ask shows it is working while it waits, and its last line arrives when the answer is done.
  {
    await h.store.set('bfb-lens-v1', 'ask');
    const p = await h.browser.newPage();
    await p.setViewport({ width: 1400, height: 900 });
    await p.goto(`file://${h.fixture}/readme.md`, { waitUntil: 'load' });
    await p.waitForSelector('#fe-ask-q', { timeout: 15_000 });
    await sleep(800);
    await p.evaluate(() => {
      window.seen = { dot: '', meta: 0 };
      new MutationObserver(() => {
        const dot = document.querySelector('.fe-ask-work.live .fe-ask-live');
        if (dot) window.seen.dot = `${getComputedStyle(dot).display} ${getComputedStyle(dot).animationName}`;
        const meta = [...document.querySelectorAll('.fe-ask-meta')].at(-1);
        if (meta && /gemma/i.test(meta.textContent)) window.seen.meta = Math.max(window.seen.meta, meta.getAnimations().length);
      }).observe(document.body, { childList: true, subtree: true });
    });
    await p.type('#fe-ask-q', 'What is this file?');
    await p.keyboard.down('Meta'); await p.keyboard.press('Enter'); await p.keyboard.up('Meta');
    await p.waitForFunction(() => /gemma/i.test([...document.querySelectorAll('.fe-ask-meta')].at(-1)?.textContent ?? ''), { timeout: 30_000 }).catch(() => null);
    await sleep(300);
    const seen = await p.evaluate(() => window.seen);
    check(/block fe-ask-live$/.test(seen.dot), `a question waiting on a model shows a live dot: ${seen.dot || 'none'}`);
    check(seen.meta === 1, `an answer that finishes brings in its last line: ${seen.meta}`);
    await p.close();
  }
} finally {
  console.log(results.join('\n'));
  await h.close();
}
