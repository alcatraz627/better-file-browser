// Moving around with keys alone, starting from a page as it arrives: vim keys, where
// focus lands after a dialog, whether a lens picked by key sticks, one current row at
// a time, and Contents neither covering the text nor ignoring Esc.
//
//   node e2e/keys-walk.mjs      (BFB_THEME=light for the light theme)
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, applyTheme, THEME, SHOTS, shot } from './harness.mjs';

const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const h = await launch();
try {
  await h.store.edit('bfb-settings-v1', s => ({ ...s, showSidebar: true }));
  const page = await h.browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const home = 'file://' + h.fixture + '/';
  const arrive = async url => { await page.goto(url, { waitUntil: 'load' }); await page.waitForSelector('#fe'); await wait(500); };
  const selected = () => page.$$eval('#fe-scroll [data-idx].selected', r => r.map(x => x.dataset.idx).join());
  const press = async (...keys) => { for (const k of keys) { await page.keyboard.press(k); await wait(80); } };
  const shiftKey = async k => { await page.keyboard.down('Shift'); await page.keyboard.press(k); await page.keyboard.up('Shift'); await wait(80); };

  // j k G gg move in the listing, and h goes up.
  await arrive(home);
  await press('j');
  const a = await selected();
  await press('j');
  const b = await selected();
  await press('k');
  const c = await selected();
  check(a !== b && c === a, `j and k move the selection: ${JSON.stringify([a, b, c])}`);
  await shiftKey('G');
  const last = await page.$$eval('#fe-scroll [data-idx]', r => r.filter(x => x.checkVisibility()).at(-1)?.dataset.idx);
  check(await selected() === last, `G goes to the last row: ${last}`);
  await press('g', 'g');
  const first = Number(await selected());
  check(first < Number(last) && first <= 1, `g g goes to the first row: ${first}`);

  // Dialogs opened by key give the keys back to the page.
  for (const [name, keys] of [['All tabs', ['g', 'a']], ['the path dialog', ['l']]]) {
    await arrive(home);
    await press('j');
    const before = await selected();
    await press(...keys);
    await wait(200);
    await press('Escape');
    await wait(200);
    const focus = await page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName);
    await press('j');
    check(await selected() !== before, `after Esc from ${name} the arrows work at once: focus ${focus}`);
  }

  // A lens picked by key is still there on the next page.
  await arrive(home);
  await press('g', '2');
  await wait(200);
  await arrive(home + 'nested/');
  check(await page.$eval('#fe-rail .fe-rail-btn.on', b => b.id) === 'fe-rail-saved', 'a lens picked with g 2 is remembered on the next page');
  await page.evaluate(() => document.getElementById('fe-rail-notes')?.click());

  // After a click-to-preview there is one current row.
  await arrive(home);
  await page.evaluate(() => [...document.querySelectorAll('#fe-tbody .fe-lnk')].find(l => /notes\.txt/.test(l.textContent))?.focus());
  await page.evaluate(() => [...document.querySelectorAll('#fe-tbody .fe-lnk')].find(l => /notes\.txt/.test(l.textContent))?.click());
  await page.waitForSelector('#fe-qlook', { visible: true });
  await wait(300);
  await press('Escape');
  await wait(200);
  await page.evaluate(() => [...document.querySelectorAll('#fe-tbody .fe-lnk')].find(l => /notes\.txt/.test(l.textContent))?.focus());
  await press('ArrowDown');
  const inRow = await page.evaluate(() => !!document.activeElement?.closest('#fe-scroll'));
  check(!inRow, 'moving with the keys leaves no second row in focus');

  // ⇧T lands on the reopened tab.
  await arrive(home + 'nested/');
  await press('m');
  await arrive(home);
  await press('m');
  await wait(200);
  await page.evaluate(() => document.querySelector('#fe-tabs .fe-tab[title*="nested"], #fe-tabs .fe-tab')?.blur());
  await press('w');
  await page.waitForFunction(() => true);
  await wait(800);
  const afterClose = page.url();
  await Promise.all([page.waitForNavigation({ waitUntil: 'load', timeout: 5000 }).catch(() => null), shiftKey('T')]);
  await wait(300);
  check(page.url() !== afterClose, `⇧T goes to the reopened tab: ${afterClose} to ${page.url()}`);

  // The All tabs menu can be scrolled to its last row in a short window.
  await page.setViewport({ width: 1400, height: 230 });
  await arrive(home);
  for (const f of ['readme.md', 'code.py', 'notes.txt', 'data.json', 'nested/', 'nested/deeper/']) {
    await arrive(home + f);
    await press('m');
    await wait(120);
  }
  await page.waitForSelector('#fe-tab-list:not([hidden])', { timeout: 3000 }).catch(() => null);
  await page.click('#fe-tab-list');
  await wait(200);
  const menu = await page.$eval('.fe-tab-menu', m => { const r = m.getBoundingClientRect(); m.scrollTop = m.scrollHeight; const end = m.querySelector('.fe-ctx-item:last-child').getBoundingClientRect(); return { bottom: Math.round(r.bottom), vp: innerHeight, scrolls: m.scrollHeight > m.clientHeight, endSeen: end.bottom <= innerHeight + 1 }; });
  check(menu.bottom <= menu.vp && menu.scrolls && menu.endSeen, `All tabs stays in the window and scrolls to its last row: ${JSON.stringify(menu)}`);
  await press('Escape');

  // Contents on a tight page lies over the text without rewrapping it, and Esc closes it.
  await page.setViewport({ width: 1100, height: 900 });
  const doc = join(h.fixture, 'toc.md');
  writeFileSync(doc, Array.from({ length: 12 }, (_, i) => `## Heading ${i}\n\n${'Some words that run the whole width of the reading column. '.repeat(6)}\n`).join('\n'));
  await arrive('file://' + doc);
  const wide = await page.$eval('#fe-page .fe-md p', p => Math.round(p.getBoundingClientRect().right));
  await shiftKey('O');
  await wait(300);
  const toc = await page.evaluate(() => {
    const rail = document.getElementById('fe-toc-rail'), para = document.querySelector('#fe-page .fe-md p');
    return { open: rail.checkVisibility(), peek: rail.classList.contains('peek'), railLeft: Math.round(rail.getBoundingClientRect().left), textRight: Math.round(para.getBoundingClientRect().right) };
  });
  check(toc.open && toc.textRight === wide, `Contents opens without rewrapping the text: ${JSON.stringify(toc)}`);
  await press('Escape');
  await wait(200);
  const closed = await page.$eval('#fe-toc-rail', r => !r.checkVisibility());
  check(!toc.peek || closed, `Esc closes Contents when it floats: ${JSON.stringify({ peek: toc.peek, closed })}`);

  // The sidebar's list keeps its place across a page change.
  const many = Array.from({ length: 80 }, (_, i) => ({ path: `${h.fixture}/nested/place-${i}/`, label: `Place ${i}` }));
  await h.store.set('bfb-saved-v1', [{ path: `${h.fixture}/nested/`, label: 'Nested place' }, ...many]);
  await h.store.set('bfb-lens-v1', 'saved');
  await arrive(home);
  await page.waitForSelector('#fe-lens-saved .fe-pl-item');
  await page.evaluate(() => { document.getElementById('fe-lenses').scrollTop = 600; });
  const sideTop = await page.$eval('#fe-lenses', b => b.scrollTop);
  await arrive(home + 'nested/');
  await wait(1000);
  const sideAfter = await page.$eval('#fe-lenses', b => b.scrollTop);
  check(sideTop > 300 && Math.abs(sideAfter - sideTop) < 3, `the sidebar list keeps its place across a page change: ${sideTop} then ${sideAfter}`);

  // F2 and a tag edit hand focus back to the row, so the next key acts on it.
  await page.evaluate(() => { document.getElementById('fe-lenses').scrollTop = 0; document.querySelector('#fe-lens-saved .fe-pl-item .fe-si-link')?.focus(); });
  const rowKey = () => page.evaluate(() => { const a = document.activeElement; return { row: !!a?.closest('#fe-lens-saved .fe-pl-item'), id: a?.tagName }; });
  await press('F2');
  await wait(150);
  await press('Escape');
  await wait(200);
  const afterEsc = await rowKey();
  check(afterEsc.row, `Esc from F2 leaves the row in focus: ${JSON.stringify(afterEsc)}`);
  await press('F2');
  await wait(150);
  await page.keyboard.type('New name');
  await press('Enter');
  await wait(300);
  const afterEnter = await rowKey();
  check(afterEnter.row, `Enter from F2 leaves the row in focus: ${JSON.stringify(afterEnter)}`);
  await h.store.set('bfb-lens-v1', 'notes');

  // The Search lens has its best match selected, and ↓ moves on with the cursor still in the box.
  writeFileSync(join(h.fixture, 'findme.txt'), 'needle in here\n');
  await arrive(home);
  await press('g', '5');
  await page.waitForSelector('#fe-srch-q', { visible: true });
  await wait(200);
  await page.focus('#fe-srch-q');
  await page.keyboard.type('needle');
  await press('Enter');
  await page.waitForSelector('#fe-srch-list .fe-srch-hit', { timeout: 8000 }).catch(() => null);
  await page.focus('#fe-srch-q');
  await press('ArrowDown');
  check(await page.evaluate(() => document.activeElement?.id === 'fe-srch-q' && document.querySelectorAll('#fe-srch-list .fe-srch-hit.on').length === 1 && !document.querySelector('#fe-srch-list .fe-srch-hit').classList.contains('on')), '↓ in the Search box selects the next result and stays in the box');
  await page.evaluate(() => document.getElementById('fe-rail-notes')?.click());

  // j k G gg scroll a file page, and h goes up from it.
  await page.setViewport({ width: 1400, height: 900 });
  await arrive('file://' + doc);
  await press('j', 'j');
  const down = await page.$eval('#fe-page', p => p.scrollTop);
  await press('k');
  const up = await page.$eval('#fe-page', p => p.scrollTop);
  await shiftKey('G');
  const end = await page.$eval('#fe-page', p => p.scrollTop);
  await press('g', 'g');
  const top = await page.$eval('#fe-page', p => p.scrollTop);
  check(down > 0 && up < down && end > down && top === 0, `j k G gg scroll a file page: ${JSON.stringify({ down, up, end, top })}`);
  await Promise.all([page.waitForNavigation({ waitUntil: 'load', timeout: 5000 }).catch(() => null), press('h')]);
  check(page.url() === home, `h goes to the parent folder: ${page.url()}`);

  // Every button on a file page's bar has a key, and the key map is the one place that says so:
  // the tooltip names the key, the key presses the button, a key changed in Settings shows at once,
  // and holding ⌥ shows the keys on the bar.
  {
    const sleep = wait;
  const BAR_DOC = '---\ntitle: Keys\n---\n\n# Keys\n\nA first paragraph.\n\n## One\n\nWords.\n\n```js\nconst line = "a long line of code that runs on well past the edge of the page so that wrapping it means something";\n```\n\n## Two\n\nMore words.\n\n## Three\n\nThe end.\n';
    const doc = join(h.fixture, 'bar-keys.md');
    writeFileSync(doc, BAR_DOC);
    await h.store.set('bfb-theme', THEME);
    await h.store.edit('bfb-settings-v1', s => ({ ...s, tooltips: true }));
    const open = async () => {
      await page.goto('file://' + doc, { waitUntil: 'load' });
      await applyTheme(page);
      await page.waitForSelector('#fe-page .fe-md');
      await page.waitForSelector('#fe-fp-tabs:not([hidden])', { timeout: 5000 }).catch(() => null);
      await sleep(400);
    };
    await open();
    const tip = async sel => {
      await page.mouse.move(0, 0); await sleep(100);
      await page.hover(sel);
      await page.waitForSelector('#fe-hint.on', { timeout: 2000 }).catch(() => null);
      const t = await page.$eval('#fe-hint', e => e.innerText.replace(/\s+/g, ' ').trim()).catch(() => '');
      await page.mouse.move(0, 0); await sleep(150);
      return t;
    };
    const press = async key => { await page.focus('#fe-page').catch(() => {}); await page.mouse.click(700, 600); await sleep(100); await page.keyboard.press(key); await sleep(350); };
    const shift = async key => { await page.focus('#fe-page').catch(() => {}); await page.mouse.click(700, 600); await sleep(100); await page.keyboard.down('Shift'); await page.keyboard.press(key); await page.keyboard.up('Shift'); await sleep(350); };
    const shown = sel => page.$eval(sel, e => e.checkVisibility()).catch(() => false);
    const esc = async () => { await page.keyboard.press('Escape'); await sleep(250); };

    // Tooltips name the key from the map, including the buttons that had none.
    const tips = {};
    for (const [sel, key] of [['#fe-fp-wrap', 'z'], ['#fe-fp-export', '⇧E'], ['#fe-fp-keep', '⇧M'], ['#fe-fp-icon', 'i'], ['#fe-fp-edit', 'e e'], ['#fe-fp-cm', '⇧C']]) {
      if (!(await shown(sel))) { tips[sel] = 'hidden'; continue; }
      tips[sel] = await tip(sel);
      check(tips[sel].includes(key) && !/\(\w\)/.test(tips[sel]), `${sel} names its key ${key}, once: "${tips[sel]}"`);
    }

    // Each key presses its button.
    const wrapOn = () => page.$eval('#fe-fp-wrap', b => b.classList.contains('on') || b.getAttribute('aria-pressed') === 'true');
    const before = await wrapOn();
    await press('z');
    check((await wrapOn()) !== before, `z switches Wrap: ${before} to ${!before}`);
    await press('z');
    await shift('E');
    check(await shown('.fe-export-menu'), '⇧E opens the Export menu');
    await esc();
    await shift('M');
    check(await shown('#fe-keep'), '⇧M opens Keep');
    await esc();
    await shift('H');
    check(await shown('.fe-dd-list'), '⇧H opens the heading tabs list');
    await esc();
    if (await shown('#fe-fp-icon')) {
      await press('i');
      check(await shown('.fe-mark-pop'), 'i opens the icon and colour picker');
      await esc();
    }

    // Holding ⌥ shows the bar's keys, the new ones with them.
    await page.mouse.click(700, 600);
    await page.keyboard.down('Alt'); await sleep(700);
    const badges = await page.$$eval('.fe-hints > kbd', ks => ks.map(k => k.textContent.trim()));
    await page.screenshot({ path: join(SHOTS, `keys-bar-badges${THEME === 'light' ? '-light' : ''}.png`), clip: { x: 0, y: 0, width: 1400, height: 160 } });
    await page.keyboard.up('Alt'); await sleep(200);
    check(['z', '⇧E', '⇧M', 'y', 'r'].every(k => badges.includes(k)), `held ⌥ shows the bar's keys: ${badges.join(' ')}`);

    // A key changed in Settings is the one the tooltip names and the one that works.
    await h.store.set('bfb-keys-v1', JSON.stringify({ 'fp-wrap': ['⇧Z'] }));
    await open();
    const moved = await tip('#fe-fp-wrap');
    check(moved.includes('⇧Z') && !/\bz\b/.test(moved), `after the key moves, the tooltip names the new one: "${moved}"`);
    const b2 = await wrapOn();
    await press('z');
    const afterOld = await wrapOn();
    await shift('Z');
    check(afterOld === b2 && (await wrapOn()) !== b2, 'the old key does nothing and the new one presses Wrap');
    await h.store.remove('bfb-keys-v1');
  }

  // The rest of the key map's reach: a menu row shows its action's key, a Settings row shows the key that
  // changes it, the palette picks a setting's value or opens it in Settings, and a control clicked often
  // shows up in Settings, Keyboard with its key.
  {
    const sleep = wait;
    const ctxKey = async () => {
      await page.goto(home, { waitUntil: 'load' }); await page.waitForSelector('#fe-tbody tr'); await sleep(400);
      const row = await page.evaluateHandle(() => [...document.querySelectorAll('#fe-tbody tr')].find(r => r.textContent.includes('readme.md')));
      const b = await row.asElement().boundingBox();
      await page.mouse.click(b.x + 60, b.y + b.height / 2, { button: 'right' }); await sleep(300);
      const k = await page.$eval('#fe-ctx .fe-ctx-item[data-act="cp-path"] [data-key-of]', e => e.textContent).catch(() => '');
      await page.keyboard.press('Escape'); await sleep(200);
      return k;
    };
    check(await ctxKey() === 'y', 'a menu row shows its action\'s key: Copy path y');
    await h.store.set('bfb-keys-v1', JSON.stringify({ 'copy-path': ['⇧J'] }));
    const moved = await ctxKey();
    await h.store.remove('bfb-keys-v1');
    check(moved === '⇧J', `and the key it shows moves with the action: ${moved}`);

    // A tab's tooltip follows a key moved while the page is open.
    await page.goto(home, { waitUntil: 'load' }); await page.waitForSelector('#fe-tabs .fe-tab');
    const tabTips = () => page.$$eval('#fe-tabs .fe-tab', l => l.map(t => t.title.split('\n')[1] ?? '').filter(t => /jumps here/.test(t)));
    const tipsWas = await tabTips();
    await h.store.set('bfb-keys-v1', JSON.stringify({ 'tab-jump': ['z 1…9'] })); await sleep(500);
    const tipsNow = await tabTips();
    await h.store.remove('bfb-keys-v1'); await sleep(300);
    check(tipsWas.length > 0 && tipsWas.every(t => t.startsWith('e ')) && tipsNow.length === tipsWas.length && tipsNow.every(t => t.startsWith('z ')), `a tab's tooltip names the key that jumps to it now: ${tipsWas[0]} → ${tipsNow[0]}`);

    // Back in the sidebar after using its filter, the keyboard is on a row, not in the box.
    await page.click('#fe-rail-notes'); await sleep(400);
    await page.click('#fe-lens-filter'); await page.keyboard.type('e'); await sleep(200);
    await page.keyboard.press('Escape');
    const keeps = await page.evaluate(() => document.activeElement?.id === 'fe-lens-filter' && !document.activeElement.value);
    await page.keyboard.press('Escape');
    await page.keyboard.press('g'); await page.keyboard.press('s'); await sleep(200);
    const landed = await page.evaluate(() => ({ tag: document.activeElement?.tagName, side: !!document.activeElement?.closest('#fe-side') }));
    check(keeps && landed.side && landed.tag !== 'INPUT', `Esc clears the sidebar's filter, then leaves it, and g s lands on a row: ${JSON.stringify([keeps, landed])}`);
    await page.evaluate(() => document.activeElement?.blur());

    await page.keyboard.press(','); await page.waitForSelector('#fe-settings-modal:not([hidden])'); await sleep(400);
    await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="look"]'); await sleep(250);
    const modeKey = await page.$eval('.fe-set:has(input[name="bfb-theme"]) .fe-set-key', e => e.textContent).catch(() => '');
    await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="folders"]'); await sleep(250);
    const hiddenKey = await page.$eval('.fe-set:has(#fe-st-hidden) .fe-set-key', e => e.textContent).catch(() => '');
    check(modeKey === 't' && hiddenKey === '.', `a Settings row shows the key that changes it: Mode ${modeKey}, Hidden files ${hiddenKey}`);
    await page.keyboard.press('Escape'); await sleep(300);

    const palette = async title => {
      await page.keyboard.down('Meta'); await page.keyboard.press('k'); await page.keyboard.up('Meta');
      await page.waitForSelector('.fe-pal-q input'); await page.type('.fe-pal-q input', title); await sleep(300);
      const ok = await page.evaluate(t => { const it = [...document.querySelectorAll('.fe-pal-i')].find(i => i.querySelector('.fe-pal-t')?.textContent === t); it?.click(); return !!it; }, title);
      await sleep(500);
      return ok;
    };
    const was = await page.$eval('#fe', e => e.dataset.palette);
    const pick = was === 'ocean' ? 'Palette: Ink' : 'Palette: Ocean';
    const found = await palette(pick);
    const now = await page.$eval('#fe', e => e.dataset.palette);
    check(found && now === pick.slice(9).toLowerCase(), `the palette picks a setting's value by name: ${pick} gives ${now}`);
    await palette('Movement');
    const flashed = await page.$eval('.fe-set:has(input[name="bfb-motion"])', e => e.classList.contains('fe-sr-flash') && e.checkVisibility()).catch(() => false);
    check(flashed, 'and opens Settings at a setting\'s row');
    await page.keyboard.press('Escape'); await sleep(300);

    await page.goto('file://' + join(h.fixture, 'bar-keys.md'), { waitUntil: 'load' }); await page.waitForSelector('#fe-fp-wrap'); await sleep(400);
    for (let i = 0; i < 6; i++) { await page.click('#fe-fp-wrap'); await sleep(120); }
    await page.keyboard.press(','); await page.waitForSelector('#fe-settings-modal:not([hidden])'); await sleep(300);
    await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="keys"]'); await sleep(400);
    const often = await page.$$eval('#fe-settings-modal .fe-set-group', gs => { const g = gs.find(x => x.querySelector('.fe-set-h')?.textContent.trim() === 'Clicked often'); return g ? g.textContent : ''; });
    check(/Wrap long lines/.test(often) && /z/.test(often), `Settings, Keyboard lists a control clicked often, with its key: ${often.replace(/\s+/g, ' ').slice(0, 80)}`);

    // The groups scrolled past stack under the pane's heading: the last three, older ones behind "+N more".
    const stackNow = () => page.evaluate(() => {
      const pane = document.querySelector('#fe-settings-modal .fe-dlg-pane.on'), s = pane.querySelector('.fe-hstack');
      const heads = [...pane.querySelectorAll('#fe-st-keys-list > section > h3')];
      return { plates: [...s.querySelectorAll('.fe-hstack-p')].map(p => p.textContent.trim()), more: s.querySelector('.fe-hstack-more')?.textContent ?? '',
        icons: [...s.querySelectorAll('.fe-hstack-p')].every(p => p.querySelector('svg')), headIcons: heads.every(h => h.querySelector('svg')), heads: heads.map(h => h.textContent.trim()), top: pane.scrollTop };
    });
    check((await stackNow()).headIcons, 'every key group heading has its icon');
    await page.$eval('#fe-settings-modal .fe-dlg-pane.on', p => { p.scrollTop = p.scrollHeight * 0.7; }); await sleep(400);
    const deep = await stackNow();
    check(deep.plates.length === 3 && /^\+\d+ more$/.test(deep.more) && deep.icons, `scrolled far, three groups stack with their icons and the rest fold into +N more: ${JSON.stringify({ plates: deep.plates, more: deep.more })}`);
    await shot(page, 'keys-stack');
    await page.click('#fe-settings-modal .fe-hstack-more'); await sleep(350);
    const opened = await stackNow();
    check(opened.plates.length === 3 + Number(deep.more.match(/\d+/)[0]) && !opened.more, `+N more opens every group above: ${opened.plates.length}`);
    await shot(page, 'keys-stack-open');
    const target = opened.plates[0];
    const before = (await stackNow()).top;
    await page.click('#fe-settings-modal .fe-hstack-p'); await sleep(1600);
    const back = await page.evaluate(t => {
      const pane = document.querySelector('#fe-settings-modal .fe-dlg-pane.on'), h = [...pane.querySelectorAll('#fe-st-keys-list > section > h3')].find(x => x.textContent.trim() === t);
      const s = pane.querySelector('.fe-hstack-in').getBoundingClientRect(), r = h.getBoundingClientRect(), p = pane.getBoundingClientRect();
      return { shown: r.top >= (s.height ? s.bottom : p.top) - 1 && r.bottom <= p.bottom, stacked: [...pane.querySelectorAll('.fe-hstack-p')].some(x => x.textContent.trim() === t), top: pane.scrollTop, head: Math.round(r.top - p.top) };
    }, target);
    check(back.shown && !back.stacked, `a click on a stacked group eases back to it, in view below the stack: ${target} from ${before} ${JSON.stringify(back)}`);
    await page.screenshot({ path: join(SHOTS, `keys-clicked-often${THEME === 'light' ? '-light' : ''}.png`) });
    await page.keyboard.press('Escape'); await sleep(300);

    // The tab menu reads its keys from the map too. m keeps this page as a tab first.
    await page.mouse.click(700, 600); await sleep(100); await page.keyboard.press('m'); await sleep(400);
    const tab = await page.$('#fe-tabs .fe-tab[data-id]:not([data-id=""]) .fe-tab-more');
    if (tab) {
      await page.$eval('#fe-tabs .fe-tab[data-id]:not([data-id=""]) .fe-tab-more', b => b.click()); await sleep(300);
      const tabKeys = await page.$$eval('.fe-tab-menu [data-key-of]', ks => ks.map(k => k.textContent));
      check(tabKeys.join() === 'p,w', `the tab menu shows Pin p and Close w from the map: ${tabKeys.join()}`);
      await page.keyboard.press('Escape'); await sleep(200);
    } else check(false, 'a strip tab to right-click');

    // The keys every app of the owner's shares.
    await page.focus('#fe-ff-q'); await page.keyboard.type('half a thought');
    await page.keyboard.down('Meta'); await page.keyboard.press('/'); await page.keyboard.up('Meta'); await sleep(400);
    check(await page.$eval('#fe-help-modal', e => e.checkVisibility()), '⌘/ shows the keys while typing');
    await page.keyboard.press('Escape'); await sleep(300);
    await page.keyboard.down('Meta'); await page.keyboard.press('k'); await page.keyboard.up('Meta'); await sleep(300);
    await page.keyboard.type('settings'); await sleep(200);
    await page.keyboard.press('Escape'); await sleep(200); await page.keyboard.press('Escape'); await sleep(300);
    const half = await page.$eval('#fe-ff-q', e => e.value);
    check(half === 'half a thought' && !(await page.$('.fe-pal')), `⌘K, a search and two Escs leave the words typed before: ${half}`);
    await page.$eval('#fe-ff-q', e => { e.value = ''; e.dispatchEvent(new Event('input')); e.blur(); });
    await page.mouse.move(0, 0); await page.focus('#fe-fp-raw'); await page.keyboard.press('Tab'); await sleep(600);
    const spoken = await page.evaluate(() => { const t = document.getElementById('fe-hint'), a = document.activeElement; return { on: t.classList.contains('on'), text: t.textContent, at: a.id }; });
    check(spoken.on && spoken.text.length > 2, `reaching a button with Tab shows its tooltip: ${JSON.stringify(spoken)}`);
    await page.mouse.click(700, 600);

    // A control with no key, clicked often, is offered a free key, and the key then clicks it.
    await page.evaluate(() => { window.__phone = 0; document.querySelector('#fe-tab-recent').addEventListener('click', () => window.__phone++); });
    for (let i = 0; i < 6; i++) { await page.click('#fe-tab-recent'); await sleep(120); }
    await page.keyboard.press(','); await page.waitForSelector('#fe-settings-modal:not([hidden])'); await sleep(300);
    await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="keys"]'); await sleep(400);
    const give = await page.$eval('#fe-settings-modal [data-give][data-sel="#fe-tab-recent"]', b => b.dataset.give).catch(() => '');
    check(!!give, `Settings, Keyboard offers Recent pages a free key: ${give}`);
    await page.screenshot({ path: join(SHOTS, `keys-free-key${THEME === 'light' ? '-light' : ''}.png`) });
    if (give) {
      await page.click('#fe-settings-modal [data-give][data-sel="#fe-tab-recent"]'); await sleep(400);
      await page.keyboard.press('Escape'); await sleep(300);
      const before = await page.evaluate(() => window.__phone);
      await page.mouse.click(700, 600); await sleep(100);
      if (give.startsWith('⇧')) { await page.keyboard.down('Shift'); await page.keyboard.press(give.slice(1)); await page.keyboard.up('Shift'); } else await page.keyboard.press(give);
      await sleep(350);
      check(await page.evaluate(() => window.__phone) === before + 1, `the given key ${give} clicks Recent pages`);
    }
    await page.keyboard.press('Escape'); await sleep(200);
  }
} finally {
  console.log(results.join('\n'));
  await h.close();
}
