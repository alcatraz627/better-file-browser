// Settings: every tab renders its controls, the controls save and apply, and
// keys drive them. Screenshots of each tab land in e2e/shots/.
//
//   node e2e/settings-walk.mjs      (BFB_THEME=light for the light theme)
import { launch, shot, applyTheme } from './harness.mjs';

const fails = [];
const check = (ok, msg) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg); if (!ok) fails.push(msg); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const read = async key => { await sleep(150); const v = await h.store.get(key); try { return JSON.parse(v); } catch { return v; } };
const h = await launch({ lmStub: true });
try {
  const page = await h.open();
  await applyTheme(page);
  await page.keyboard.press(',');
  await page.waitForSelector('#fe-settings-modal .fe-dlg-box');
  const tabs = ['look', 'folders', 'files', 'sidebar', 'tools', 'notes', 'ai', 'data'];
  for (const t of tabs) {
    await page.click(`#fe-settings-modal .fe-dlg-tab[data-tab="${t}"]`);
    await sleep(t === 'ai' ? 900 : 200);
    await shot(page, `settings-${t}`);
  }
  const selects = await page.$$eval('#fe-settings-modal select', s => s.length);
  check(selects === 0, `no plain selects left in Settings: ${selects}`);

  // Look: palette, System mode, app icon, sliders.
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="look"]');
  await page.click('input[name="bfb-palette"][value="ocean"] + .fe-set-thumb'); await sleep(450);
  check(await page.$eval('#fe', e => e.dataset.palette) === 'ocean', 'Ocean palette applies');
  // The gradient: its shape and its colours are picked like the palette, show at once, and are kept.
  const sky = () => page.evaluate(() => { const fe = document.getElementById('fe'), cs = getComputedStyle(fe); return { sky: fe.dataset.sky, glow: fe.dataset.glow, at: cs.getPropertyValue('--at1').trim(), paint: cs.backgroundImage + document.querySelector('#fe-live canvas')?.toDataURL() }; });
  const before = await sky();
  check(before.sky === 'aurora' && before.glow === 'palette', `the gradient starts as Aurora in the palette's colours: ${before.sky}, ${before.glow}`);
  await page.click('input[name="bfb-sky"][value="horizon"] + .fe-set-thumb'); await sleep(450);
  const moved = await sky();
  check(moved.sky === 'horizon' && moved.at !== before.at && moved.paint !== before.paint, `another gradient moves the glows: ${before.at} to ${moved.at}`);
  await page.click('input[name="bfb-glow"][value="sunset"] + .fe-set-thumb'); await sleep(450);
  const warm = await sky();
  check(warm.glow === 'sunset' && warm.paint !== moved.paint, 'another colour set repaints the glows');
  const swatches = await page.evaluate(() => ['sky', 'glow'].map(k => { const all = [...document.querySelectorAll(`.fe-set-thumb[data-${k}]`)].map(t => getComputedStyle(t).backgroundImage); return [all.length, new Set(all).size]; }));
  check(swatches.every(([n, different]) => n === different && n >= 7), `each swatch shows its own gradient: ${JSON.stringify(swatches)}`);
  check(await h.store.get('bfb-sky') === 'horizon' && await h.store.get('bfb-glow') === 'sunset', 'the gradient and its colours are saved');
  // Every swatch wears the other choices: with another colour set on, the modes and palettes are painted anew too.
  const worn = () => page.$$eval('.fe-set-thumb[data-p="rose"], .fe-set-thumb[data-mode="dark"]', t => t.map(x => getComputedStyle(x).backgroundImage));
  const wornWarm = await worn();
  await page.click('input[name="bfb-glow"][value="mint"] + .fe-set-thumb'); await sleep(450);
  const wornMint = await worn();
  check(wornWarm.length === 2 && wornWarm.every((w, n) => w !== wornMint[n]), 'mode and palette swatches are drawn on the gradient that is on');
  const colours = () => page.$eval('.fe-set[data-for="glow"]', r => r.checkVisibility());
  const part = k => page.evaluate(k => ({ is: document.getElementById('fe').dataset[k], on: document.getElementById(`fe-st-${k}-on`).checked, picked: document.querySelector(`input[name="bfb-${k}"]:checked`)?.value ?? '' }), k);
  const flip = async k => { await page.click(`#fe-st-${k}-on`); await sleep(450); return JSON.stringify(await part(k)); };
  check(await flip('sky') === '{"is":"plain","on":false,"picked":""}' && !(await colours()), 'Shape switched off leaves a plain window, with no colours to pick');
  check(await flip('sky') === '{"is":"horizon","on":true,"picked":"horizon"}', 'switched on again, Shape goes back to the one it had');
  const dots = await page.$$eval('.fe-set-dots', d => d.map(x => [...x.children].map(i => getComputedStyle(i).backgroundColor)));
  check(dots.length >= 15 && dots.every(([a, b]) => a !== b) && new Set(dots.map(String)).size === dots.length, `every colour set shows its own two colours by its name: ${dots.length}`);
  check(await flip('glow') === '{"is":"palette","on":false,"picked":""}', "Colours switched off takes the palette's colours");
  await shot(page, 'settings-colours-off');
  await page.click('input[name="bfb-glow"][value="reef"] + .fe-set-thumb'); await sleep(450);
  check(JSON.stringify(await part('glow')) === '{"is":"reef","on":true,"picked":"reef"}', 'picking a colour set switches Colours on');
  await page.click('input[name="bfb-glow"][value="sunset"] + .fe-set-thumb'); await sleep(450);
  const other = await h.open();
  check(await other.$eval('#fe', e => `${e.dataset.sky} ${e.dataset.glow}`) === 'horizon sunset', 'a new tab opens with the same gradient');
  await other.close(); await page.bringToFront();
  // How it moves, and Random: a die that comes first in each picker and takes its pick from the day.
  const moving = () => page.evaluate(() => { const fe = document.getElementById('fe'); return { motion: fe.dataset.motion, live: 'live' in fe.dataset }; });
  check(JSON.stringify(await moving()) === '{"motion":"drift","live":true}', `the gradient drifts unless told otherwise: ${JSON.stringify(await moving())}`);
  const firsts = await page.$$eval('#fe-settings-modal .grid8', g => g.map(x => x.querySelector('input').value + (x.querySelector('.fe-set-sw:first-child .fe-die') ? ' die' : '')));
  check(firsts.length === 4 && firsts.every(f => f === 'random die'), `Random is first in all four pickers: ${firsts}`);
  await page.$eval('input[name="bfb-motion"]', e => e.scrollIntoView({ block: 'center' })); await sleep(300);
  await shot(page, 'settings-movement');
  for (const k of ['palette', 'sky', 'glow', 'motion']) { await page.click(`input[name="bfb-${k}"][value="random"] + .fe-set-thumb`); await sleep(120); }
  const luck = await page.$eval('#fe', e => [e.dataset.palette, e.dataset.sky, e.dataset.glow, e.dataset.motion]);
  const again = await h.open();
  const same = await again.$eval('#fe', e => [e.dataset.palette, e.dataset.sky, e.dataset.glow, e.dataset.motion]);
  await again.close(); await page.bringToFront();
  check(luck.join() === same.join() && !luck.includes('random') && luck[1] !== 'plain' && luck[3] !== 'still' && await h.store.get('bfb-palette') === 'random', `Random wears a real look, the same one in every tab: ${luck}`);
  // Sway, Orbit and Glimmer each move the sky that is drawn.
  const drawn = () => page.evaluate(() => document.querySelector('#fe-live canvas')?.toDataURL() ?? '');
  const goes = [];
  for (const m of ['sway', 'orbit', 'glimmer']) {
    await page.click(`input[name="bfb-motion"][value="${m}"] + .fe-set-thumb`); await sleep(4000);
    const a = await drawn(); await sleep(2500);
    goes.push(`${m}:${await page.$eval('#fe', e => e.dataset.motion) === m && a !== '' && a !== await drawn()}`);
  }
  check(goes.every(g => g.endsWith('true')), `Sway, Orbit and Glimmer each move the sky: ${goes}`);
  await shot(page, 'settings-movement-new');
  await page.click('#fe-st-motion-on');
  const stopped = await page.waitForFunction(() => !('live' in document.getElementById('fe').dataset), { timeout: 6000 }).then(() => true, () => false);
  check(stopped && await page.$eval('#fe', e => getComputedStyle(e).backgroundImage.includes('radial-gradient')), 'Movement switched off glides to a stop and leaves the plain drawn sky');
  await page.click('input[name="bfb-motion"][value="drift"] + .fe-set-thumb');
  for (const [k, v] of [['palette', 'ocean'], ['sky', 'horizon'], ['glow', 'sunset']]) await page.click(`input[name="bfb-${k}"][value="${v}"] + .fe-set-thumb`);
  await page.click('input[name="bfb-theme"][value="system"] + .fe-set-thumb'); await sleep(450);
  const mode = await page.$eval('#fe', e => [e.dataset.mode, e.dataset.theme]);
  check(mode[0] === 'system' && ['dark', 'light'].includes(mode[1]), `System mode resolves: ${mode}`);
  await page.click('input[name="bfb-appicon"][value="sprout"] + img');
  const fav = await page.$eval('link[rel="icon"]', l => l.href);
  check(/12-sprout\.svg$/.test(fav), `app icon changes the tab icon: ${fav}`);
  const action = await h.sw.evaluate(async () => { const out = []; for (const id of ['sprout', 'mono-b', 'classic']) out.push(await setActionIcon(id).then(() => 'ok', e => String(e))); return out.join(','); });
  check(action === 'ok,ok,ok', `the toolbar icon takes the app icon: ${action}`);
  const imgsOk = await page.$$eval('.fe-appicon img', a => a.every(i => i.complete && i.naturalWidth > 0));
  check(imgsOk, 'every app icon loads');
  // Slider by keys: focus, arrow right, the value and the text scale move.
  await page.focus('#fe-st-rd-size input');
  await page.keyboard.press('ArrowRight');
  await sleep(100);
  const txt = await page.evaluate(() => [document.querySelector('#fe-st-rd-size output').textContent, getComputedStyle(document.documentElement).getPropertyValue('--ui-text-scale')]);
  check(txt[0] === '16 px' && Math.abs(parseFloat(txt[1]) - 16 / 15) < 0.01, `text slider moves by key and applies: ${txt}`);
  // Detail by keys: one scale with the toolbar's slider.
  await page.focus('#fe-st-density input');
  await page.keyboard.press('ArrowRight');
  await sleep(150);
  const det = await page.evaluate(() => [document.getElementById('fe').dataset.density, document.querySelector('#fe-density output')?.textContent]);
  check(det[0] === '4' && det[1] === 'Detailed', `Detail moves by arrow key and the toolbar slider follows: ${det}`);
  await page.keyboard.press('ArrowLeft');

  // Folders: dropdown by keys.
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="folders"]');
  await page.focus('#fe-st-group .fe-dd-btn');
  await page.keyboard.press('ArrowDown');
  await page.waitForSelector('.fe-dd-list');
  await sleep(200);
  await shot(page, 'settings-dropdown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  const grp = await read('bfb-group-v1');
  check(grp === 'folders-first', `group dropdown picks by keys: ${grp}`);
  const listGone = await page.$('.fe-dd-list');
  check(!listGone, 'the list closes after a pick');
  const dlgOpen = await page.$eval('#fe-settings-modal', e => !e.hidden);
  check(dlgOpen, 'Settings stays open after Enter in the list');
  // Esc closes only the topmost layer: the open list, not the dialog under it.
  await page.keyboard.press('ArrowDown');
  await page.waitForSelector('.fe-dd-list');
  await page.keyboard.press('Escape');
  await sleep(100);
  const escList = !!(await page.$('.fe-dd-list'));
  const escDlg = await page.$eval('#fe-settings-modal', e => !e.hidden);
  const escFocus = await page.evaluate(() => document.activeElement?.closest('#fe-st-group') != null);
  check(!escList && escDlg && escFocus, `Esc on an open list closes the list and leaves Settings open, focus on the button: ${JSON.stringify({ escList, escDlg, escFocus })}`);

  // Files: chips and icon rules.
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="files"]');
  await page.click('#fe-st-excluded-exts .fe-chipin-in');
  await page.keyboard.type('.svg');
  await page.keyboard.press('Enter');
  const ex = await read('bfb-settings-v1');
  check((ex.excludedFileExtensions ?? []).includes('svg'), `chip adds .svg: ${JSON.stringify(ex.excludedFileExtensions)}`);
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="tools"]');

  await page.click('.fe-rule-add[data-name="Images"]');
  const rules = await read('bfb-icon-rules-v1');
  check(Array.isArray(rules) && rules.some(r => r.glyph === 'image'), 'suggestion adds an Images rule with a picture');
  await page.click('.fe-rule:last-child .fe-rule-ico');
  await page.waitForSelector('.fe-rule-pop');
  await sleep(250);
  await shot(page, 'settings-rule-pop');
  await page.click('.fe-rule-pop .fe-rp-c[data-c="green"]');
  const rules2 = await read('bfb-icon-rules-v1');
  check(rules2.at(-1).color === 'green', 'swatch sets the rule colour');
  await page.keyboard.press('Escape');
  check(!(await page.$('.fe-rule-pop')), 'Esc closes the icon designer');
  await page.click('.fe-rule:last-child .fe-st-rule-pattern', { clickCount: 3 });
  await page.keyboard.type('(');
  check(await page.$eval('.fe-rule:last-child .fe-st-rule-pattern', e => e.getAttribute('aria-invalid') === 'true'), 'a broken pattern is marked');

  // The live preview: a window in blocks above Look, Browse and Reading that follows their settings.
  const pv = () => page.evaluate(() => {
    const p = document.getElementById('fe-set-pv'), r = p?.getBoundingClientRect();
    // Docked, the box moves into the side pane, so the open page is found through the box.
    const boxEl = p?.closest('.fe-dlg-box'), box = boxEl?.getBoundingClientRect(), pane = boxEl?.querySelector('.fe-dlg-pane.on')?.getBoundingClientRect();
    return {
      shown: !!p && p.checkVisibility() && !p.hasAttribute('data-folded'), h: Math.round(r?.height ?? 0), focus: p?.dataset.focus,
      rows: [...(p?.querySelectorAll('.fe-pv-box:first-child .fe-pv-row') ?? [])].map(x => x.dataset.kind).join(' '),
      kinds: [...(p?.querySelectorAll('.fe-pv-box') ?? [])].map(b => b.dataset.kind).join(' '),
      view: p?.querySelector('.fe-pv-list')?.dataset.view, shot: (() => { const s = p?.querySelector('.dp-shot')?.getBoundingClientRect(); return s ? +(s.width / s.height).toFixed(2) : 0; })(),
      tabs: [...(p?.querySelectorAll('.pv-tab.on em') ?? [])].map(e => e.textContent).join(' '),
      place: p?.querySelector('.fe-pv-peek')?.dataset.place, col: p?.querySelector('.fe-pv-page')?.dataset.col, doc: p?.querySelector('[data-kind="doc"] .pv-tab em')?.textContent,
      boxes: [...(p?.querySelectorAll('.fe-pv-box') ?? [])].filter(b => b.checkVisibility()).map(b => { const q = b.getBoundingClientRect(); return +(q.width / q.height).toFixed(2); }),
      stops: p?.querySelectorAll('.fe-pv-set [tabindex], .fe-pv-set button, .fe-pv-set a').length, ariaHidden: p?.querySelector('.fe-pv-set')?.getAttribute('aria-hidden'),
      inBox: !!r && !!box && r.top >= box.top && r.bottom <= box.bottom, clear: !!r && !!pane && (!p.checkVisibility() || pane.top >= r.bottom - 1),
      paneTop: Math.round(pane?.top ?? 0),
    };
  });
  // Controls are driven by clicks: their values live in the extension's world, not the page's.
  const setCtl = async (id, value) => {
    if (await page.$(`#${id}.fe-dd`)) { await page.click(`#${id} .fe-dd-btn`); await page.waitForSelector('.fe-dd-list'); await page.click(`.fe-dd-list [data-v="${value}"]`); }
    else await page.click(`#${id} [data-v="${value}"]`);
    await sleep(150);
  };
  const tab = async t => { await page.click(`#fe-settings-modal .fe-dlg-tab[data-tab="${t}"]`); await sleep(400); };
  // Earlier steps leave the mode on System; the frames below are of the theme this run is for.
  await tab('look');
  await page.click(`input[name="bfb-theme"][value="${process.env.BFB_THEME === 'light' ? 'light' : 'dark'}"] + .fe-set-thumb`); await sleep(300);
  await tab('tools');
  check(!(await pv()).shown, 'the preview folds away on a page it is not about: Tools');
  await tab('look');
  const look = await pv();
  check(look.shown && look.focus === 'look' && look.h > 100 && look.h <= 184 && look.inBox && look.clear, `on Look the preview shows, at most 184 tall, above the page and clear of it: ${JSON.stringify({ h: look.h, inBox: look.inBox, clear: look.clear })}`);
  check(look.stops === 0 && look.ariaHidden === 'true', 'the windows it draws are hidden from screen readers and take no Tab stop');
  // Each window is about 1500 by 1300, give or take a fifth on its width; a floating dialog has room for four.
  check(look.boxes.length === 4 && look.boxes.every(r => r >= 0.92 && r <= 1.39), `four windows of about 15:13: ${look.boxes.join(', ')}`);
  check(look.kinds === 'folder doc code dp', `Look shows a folder, a document, code and a decision page: ${look.kinds}`);
  await page.click('input[name="bfb-motion"][value="drift"] + .fe-set-thumb'); await sleep(400);
  check(await page.$eval('#fe-set-pv .fe-pv-sky', e => e.dataset.motion) === 'drift', 'its sky moves the way Movement says');
  await shot(page, 'settings-preview-look');
  await tab('folders');
  const b1 = await pv();
  check(b1.focus === 'browse' && b1.kinds === 'folder folder folder folder' && new Set(b1.tabs.split(' ')).size === 4, `on Browse every window is a different folder: ${b1.kinds}, ${b1.tabs}`);
  await setCtl('fe-st-defview', 'icons');
  check((await pv()).view === 'icons', 'View draws the folders as it says');
  await shot(page, 'settings-preview-browse-icons');
  for (const v of ['list', 'tree', 'tiles', 'gallery']) {
    await setCtl('fe-st-defview', v);
    check((await pv()).view === v, `View ${v} draws the folders that way`);
    await shot(page, `settings-preview-browse-${v}`);
  }
  await setCtl('fe-st-defview', 'details');
  await setCtl('fe-st-sort', 'size'); await setCtl('fe-st-sort-dir', 'desc'); await sleep(200);
  const b2 = await pv();
  // Group is folders-first from an earlier step, so the biggest file leads the files.
  check(b2.rows !== b1.rows && b2.rows.split(' ').filter(k => k !== 'dir').join(' ') === 'zip png md md', `Sort reorders its rows, biggest file first: ${b1.rows} to ${b2.rows}`);
  const hiddenWas = (await pv()).rows.split(' ').length;
  await page.click('#fe-st-hidden'); await sleep(200);
  check((await pv()).rows.split(' ').length !== hiddenWas, 'Hidden files adds or drops the dotfile row');
  await page.click('#fe-st-hidden'); await sleep(200);
  await setCtl('fe-st-panel', 'side'); await sleep(200);
  check((await pv()).place === 'side', 'Preview: Dock moves its preview to the side');
  await shot(page, 'settings-preview-browse');
  await setCtl('fe-st-panel', 'modal'); await setCtl('fe-st-sort', 'name'); await setCtl('fe-st-sort-dir', 'asc');
  await tab('files');
  await setCtl('fe-st-rd-column', 'md'); await sleep(200);
  const r1 = await pv();
  check(r1.focus === 'reading' && r1.col === 'md' && !!r1.doc && r1.kinds === 'doc code dp doc', `on Reading the pages show, as wide as Width says: ${r1.kinds}, ${r1.col}, "${r1.doc}"`);
  await setCtl('fe-st-dp-crop', '1');
  check(Math.abs((await pv()).shot - 1) < 0.05, `Crop cuts the decision page's pictures to its shape: ${(await pv()).shot}`);
  await setCtl('fe-st-dp-crop', '');
  await page.click('#fe-set-pv .fe-pv-next'); await sleep(200);
  check((await pv()).doc !== r1.doc, 'the die shows other pages');
  await shot(page, 'settings-preview-reading');
  await setCtl('fe-st-rd-column', 'unset');
  await page.click('#fe-settings-modal .fe-pv-eye'); await sleep(450);
  const folded = await pv();
  const kept = await read('bfb-set-preview-v1');
  const open = r1;
  check(!folded.shown && folded.paneTop < open.paneTop - 100 && String(kept) === '0', `the eye folds it, the page moves back up, and the fold is kept: ${JSON.stringify({ shown: folded.shown, from: open.paneTop, to: folded.paneTop, kept })}`);
  await page.click('#fe-settings-modal .fe-pv-eye'); await sleep(450);
  check((await pv()).shown, 'and the eye brings it back');
  // Docked, it is a row of its own, smaller.
  await page.click('#fe-settings-modal .fe-dlg-place'); await sleep(600);
  const docked = await pv();
  check(docked.shown && docked.h <= 148 && docked.clear && docked.boxes.length >= 2, `docked, it is at most 148 tall, clear of the page, with two or three windows: ${JSON.stringify({ shown: docked.shown, h: docked.h, clear: docked.clear, boxes: docked.boxes })}`);
  await shot(page, 'settings-preview-docked');
  await page.click('#fe-settings-modal .fe-dlg-place, #fe-side-pane .fe-dlg-place'); await sleep(600);
} finally {
  await h.close();
  process.exitCode = fails.length ? 1 : 0;
}
