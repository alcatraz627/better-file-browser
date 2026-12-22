// A crowded tab strip and the menus around it: tab labels that stay different,
// pinned tabs that stay put, Close others with an undo and a Closed tabs list in
// History, the Tour's real Edit key, the row and tab menus, the hold-⌥ badges,
// and a palette that matches word starts and wraps its chips.
//   node e2e/tabs-menus-walk.mjs [--light]   → e2e/shots/tabs-menus-*.png
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { launch, applyTheme, shot } from './harness.mjs';

let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
// A missing control is a failed check, not a crash, so one gap leaves the rest of the walk running.
const appears = (page, sel) => page.waitForSelector(sel, { timeout: 2500 }).then(() => true, () => false);

const dir = '/tmp/bfb-tabs-menus';
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
for (let i = 1; i <= 25; i++) writeFileSync(`${dir}/quarterly-report-final-${String(i).padStart(3, '0')}.csv`, 'a,b\n1,2\n');
writeFileSync(`${dir}/notes.txt`, 'plain words to copy\n');

const h = await launch();
try {
  const page = await h.open(dir);
  await applyTheme(page);
  const tabs = () => page.$$eval('#fe-tabs .fe-tab', ts => ts.map(t => ({
    id: t.dataset.id, on: t.classList.contains('on'), pinned: t.classList.contains('pinned'),
    w: Math.round(t.getBoundingClientRect().width), left: Math.round(t.getBoundingClientRect().left),
    txt: t.querySelector('.fe-tab-lbl')?.textContent ?? '', cur: t.hasAttribute('aria-current'),
  })));
  const toastText = () => page.$eval('#fe-toast', t => t.classList.contains('show') ? t.textContent : '');

  // Keep every csv as a background tab: Alt+Enter on each row.
  await page.keyboard.press('Home');
  for (let i = 0; i < 26; i++) {
    await page.keyboard.down('Alt'); await page.keyboard.press('Enter'); await page.keyboard.up('Alt');
    await page.keyboard.press('ArrowDown');
  }
  await sleep(300);

  // 5: cut-off labels still tell the tabs apart, and the active tab keeps room.
  let t = await tabs();
  const labels = t.filter(x => /^quar/.test(x.txt)).map(x => x.txt);
  check(labels.length >= 24 && new Set(labels).size === labels.length, `${labels.length} cut-off labels are all different (${new Set(labels).size} distinct): ${labels.slice(0, 3).join(' | ')}`);
  const active = t.find(x => x.on);
  check(active && active.w >= 130, `the active tab keeps room: ${active?.w}px`);
  await shot(page, 'tabs-menus-crowded');

  // 6: a pinned tab shows its icon, stays at the left while the strip scrolls, and is the only active one.
  await page.keyboard.press('p');
  await sleep(300);
  t = await tabs();
  const pin = t[0];
  check(pin.pinned && pin.on && pin.w >= 28, `a pinned tab is wide enough to read: ${pin.w}px`);
  check(await page.$eval('#fe-tabs .fe-tab.pinned .fe-tab-ico svg', s => !!s && s.getBoundingClientRect().width > 8), 'a pinned tab shows its file icon');
  check(t.filter(x => x.cur).length === 1 && t.filter(x => x.on).length === 1 && t[0].cur, 'only the pinned tab is current, not its neighbour');
  await page.$eval('#fe-tabs', s => { s.scrollLeft = s.scrollWidth; });
  await sleep(150);
  const strip = await page.$eval('#fe-tabs', s => s.getBoundingClientRect().left);
  const pinLeft = (await tabs())[0].left;
  check(Math.abs(pinLeft - strip) < 24, `the pinned tab stays at the left after the strip scrolls: ${pinLeft - strip}px from the edge`);
  await page.$eval('#fe-tabs', s => { s.scrollLeft = 60; });
  await sleep(150);
  const under = await page.evaluate(() => { const p = document.querySelector('#fe-tabs .fe-tab.pin-end'), t = document.querySelector('#fe-tabs .fe-tab:not(.pinned)'); return { over: Math.round(p.getBoundingClientRect().right - t.getBoundingClientRect().left), cut: parseFloat(t.style.getPropertyValue('--under')), mask: getComputedStyle(t).maskImage.startsWith('linear-gradient'), patch: getComputedStyle(p).backgroundImage }; });
  check(under.over > 0 && Math.abs(under.cut - under.over) <= 1 && under.mask && under.patch === 'none', `a tab scrolled under the pinned one fades out there, with nothing painted over the sky: ${JSON.stringify(under)}`);
  await shot(page, 'tabs-menus-pinned');
  // Two pinned tabs sit side by side, and stay so when one changes size without the strip redrawing (a font or density change).
  await page.$eval('#fe-tabs', s => { s.scrollLeft = 0; });
  await page.evaluate(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.pinned)')[0].dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 300, clientY: 40 })));
  await sleep(200);
  const pinItem = await page.evaluate(() => { const i = [...document.querySelectorAll('.fe-ctx-item[data-act="pin"]')].find(x => x.offsetParent && /^Pin/.test(x.textContent.trim())); if (i) i.click(); return !!i; });
  await sleep(300);
  const sideBySide = () => page.$$eval('#fe-tabs .fe-tab.pinned', ps => ps.map(p => { const b = p.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.right)]; }));
  await page.evaluate(() => { document.querySelector('#fe-tabs .fe-tab.pinned').style.paddingInline = '20px'; });
  await sleep(200);
  const pins = await sideBySide();
  check(pinItem && pins.length === 2 && pins[1][0] >= pins[0][1] && pins[1][0] - pins[0][1] < 12, `two pinned tabs stay side by side when one grows: ${JSON.stringify(pins)}`);
  await page.evaluate(() => { document.querySelector('#fe-tabs .fe-tab.pinned').style.paddingInline = ''; });
  await page.evaluate(() => document.querySelectorAll('#fe-tabs .fe-tab.pinned')[1].dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 300, clientY: 40 })));
  await sleep(200);
  await page.evaluate(() => [...document.querySelectorAll('.fe-ctx-item[data-act="pin"]')].find(x => x.offsetParent)?.click());
  await sleep(300);

  // 25 (tab menu): Close to the right, with an undo.
  await page.$eval('#fe-tabs', s => { s.scrollLeft = 0; });
  const before = (await tabs()).length;
  await page.click('#fe-tabs .fe-tab:nth-child(6)', { button: 'right' });
  const hasRight = await appears(page, '.fe-tab-menu [data-act="right"]');
  check(hasRight, 'the tab menu offers Close to the right');
  if (hasRight) await page.click('.fe-tab-menu [data-act="right"]');
  await sleep(250);
  const afterRight = (await tabs()).length;
  check(afterRight === 6 && /^Closed \d+ tabs/.test(await toastText()), `Close to the right leaves 6 tabs (had ${before}): ${afterRight}, "${await toastText()}"`);
  if (hasRight) await page.click('#fe-toast .fe-toast-act');
  await sleep(250);
  check((await tabs()).length === before, `undo brings the closed tabs back: ${(await tabs()).length}`);

  // 7: Close others undoes the same way, and History lists what closed.
  await page.click('#fe-tabs .fe-tab:nth-child(4)', { button: 'right' });
  await page.waitForSelector('.fe-tab-menu [data-act="others"]');
  await page.click('.fe-tab-menu [data-act="others"]');
  await sleep(250);
  const noUndo = !(await appears(page, '#fe-toast .fe-toast-act'));
  const kept = (await tabs()).length;
  check(kept === 2 && /^Closed \d+ tabs/.test(await toastText()), `Close others leaves the pinned tab and the one named, with a toast: ${kept}, "${await toastText()}"`);
  if (!noUndo) await page.click('#fe-toast .fe-toast-act');
  await sleep(250);
  check((await tabs()).length === before, `undo after Close others restores every tab: ${(await tabs()).length}`);
  await page.click('#fe-tabs .fe-tab:nth-child(2)', { button: 'right' });
  await page.click('.fe-tab-menu [data-act="others"]');
  await sleep(300);
  await page.keyboard.press('Escape');
  await page.keyboard.press('g'); await page.keyboard.press('4');
  await sleep(500);
  const hist = await page.$$eval('#fe-rc-sets .fe-rc-tab', b => ({ n: b.length, sec: !document.getElementById('fe-rc-tabs-sec').hidden, first: b[0]?.textContent ?? '' }));
  check(hist.sec && hist.n >= 2, `History has a Closed tabs section listing what closed: ${hist.n} rows, "${hist.first}"`);
  await shot(page, 'tabs-menus-history');
  if (hist.n) await page.click('#fe-rc-sets .fe-rc-tab');
  await sleep(900);
  const reopened = await page.$eval('#fe-tabs', s => s.querySelectorAll('.fe-tab').length).catch(() => 0);
  check(reopened === kept + 1, `a Closed tabs row brings its tab back: ${reopened} tabs`);

  // 21: the Tour lists Edit as e then e.
  await page.keyboard.press('?');
  await page.waitForSelector('#fe-help-modal .fe-km');
  await page.click('#fe-help-modal .fe-dlg-tab[data-tab="start"]');
  await sleep(200);
  const tour = await page.evaluate(() => {
    const card = [...document.querySelectorAll('#fe-help-modal .fe-dlg-pane[data-tab="start"] .fe-hc')].find(c => /^Edit/.test(c.textContent.trim()));
    return card ? [...card.querySelectorAll('kbd')].map(k => k.textContent) : null;
  });
  check(JSON.stringify(tour) === '["e","e"]', `the Tour's Edit card shows e then e: ${JSON.stringify(tour)}`);
  await page.keyboard.press('Escape');
  await sleep(200);
} finally { await h.close(); }

// A second, calmer run for the row menu, the badges and the palette.
const h2 = await launch();
try {
  const page = await h2.open(dir);
  await applyTheme(page);
  const toastText = () => page.$eval('#fe-toast', t => t.classList.contains('show') ? t.textContent : '');

  // 25 (row menu): Keep as tab, Ask and Copy contents.
  await page.click('tr[data-idx="2"]', { button: 'right' });
  await page.waitForSelector('#fe-ctx .fe-ctx-item');
  const items = await page.$$eval('#fe-ctx .fe-ctx-item', r => r.map(x => x.textContent.trim()));
  check(['Keep as tab', 'Ask', 'Copy contents'].every(w => items.some(i => i.startsWith(w))), `the row menu has Keep as tab, Ask and Copy contents: ${items.join(' | ')}`);
  await shot(page, 'tabs-menus-row-menu');
  const tabsBefore = await page.$$eval('#fe-tabs .fe-tab', t => t.length);
  if (await appears(page, '#fe-ctx [data-act="keep"]')) await page.click('#fe-ctx [data-act="keep"]');
  await sleep(250);
  const tabsAfter = await page.$$eval('#fe-tabs .fe-tab', t => t.length);
  check(tabsAfter === tabsBefore + 1, `Keep as tab keeps the row as a tab: ${tabsBefore} to ${tabsAfter}`);
  await page.keyboard.press('Escape');
  await page.click('tr[data-idx="2"]', { button: 'right' });
  if (await appears(page, '#fe-ctx [data-act="cp-text"]')) await page.click('#fe-ctx [data-act="cp-text"]');
  await page.waitForFunction(() => /Cop(ied|y failed)/.test(document.getElementById('fe-toast').textContent), { timeout: 3000 }).catch(() => null);
  check(/^Copied the contents of /.test(await toastText()), `Copy contents reports what it copied: "${await toastText()}"`);
  await page.click('tr[data-idx="2"]', { button: 'right' });
  if (await appears(page, '#fe-ctx [data-act="ask"]')) await page.click('#fe-ctx [data-act="ask"]');
  await page.waitForSelector('#fe-ask-q', { visible: true, timeout: 3000 }).catch(() => null);
  check(await page.$eval('#fe-ask-q', q => q.checkVisibility()).catch(() => false), 'Ask opens the sidebar chat on that file');
  await page.keyboard.press('Escape'); await sleep(200);

  await page.keyboard.press('Escape');
  await sleep(200);

  // 26: hold ⌥ and no two badges cover each other; Sort has one.
  await page.keyboard.down('Alt');
  await sleep(800);
  const badges = await page.$$eval('.fe-hints > kbd', ks => ks.map(k => { const r = k.getBoundingClientRect(); return { t: k.textContent, l: r.left, r: r.right, tp: r.top, b: r.bottom }; }));
  const clash = [];
  badges.forEach((a, i) => badges.slice(i + 1).forEach(b => { if (a.l < b.r && b.l < a.r && a.tp < b.b && b.tp < a.b) clash.push(`${a.t}/${b.t}`); }));
  check(badges.length > 8 && clash.length === 0, `${badges.length} key badges, none covering another${clash.length ? ': ' + clash.join(' ') : ''}`);
  const sortAt = await page.evaluate(() => { const s = document.getElementById('fe-sg-btn').getBoundingClientRect(); return [...document.querySelectorAll('.fe-hints > kbd')].some(k => { const r = k.getBoundingClientRect(); return k.textContent === 's' && r.left < s.right && r.right > s.left; }); });
  check(sortAt, 'Sort has a badge');
  await shot(page, 'tabs-menus-badges');
  await page.keyboard.up('Alt');
  await sleep(200);

  // 31: the palette ranks word starts and keeps its chips in view.
  const open = async () => { await page.keyboard.down('Meta'); await page.keyboard.press('k'); await page.keyboard.up('Meta'); await page.waitForSelector('.fe-pal input'); await sleep(150); };
  await open();
  await page.keyboard.type('sett');
  await sleep(150);
  const titles = await page.$$eval('.fe-pal-i .fe-pal-t', r => r.map(x => x.textContent));
  check(titles[0] === 'Settings' && !titles.includes('Copy selected paths'), `"sett" finds Settings and not scattered letters: ${titles.join(' | ')}`);
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
  for (const w of [1400, 520]) {
    await page.setViewport({ width: w, height: 900 });
    await open();
    await page.keyboard.type('e');
    await sleep(150);
    const chips = await page.$eval('.fe-pal-tabs', el => { const box = el.getBoundingClientRect(); return { clipped: el.scrollWidth > el.clientWidth, out: [...el.children].filter(c => { const r = c.getBoundingClientRect(); return r.right > box.right + 1 || r.left < box.left - 1; }).map(c => c.textContent) }; });
    check(!chips.clipped && chips.out.length === 0, `at ${w}px every palette chip is in view${chips.out.length ? ': out ' + chips.out.join(',') : ''}`);
    if (w === 520) await shot(page, 'tabs-menus-palette-narrow');
    await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
    await sleep(150);
  }
} finally { await h2.close(); }

// A short strip: the wheel steps through its tabs, a tab drags along it, and Recent pages lists where you have been.
const short = '/tmp/bfb-tabs-wheel';
rmSync(short, { recursive: true, force: true });
mkdirSync(short, { recursive: true });
for (const n of ['one', 'two', 'three', 'four', 'five', 'six', 'seven']) writeFileSync(`${short}/${n}.txt`, `${n}\n`);
const h3 = await launch();
try {
  const page = await h3.open(short);
  await applyTheme(page);
  const tabs = () => page.$$eval('#fe-tabs .fe-tab', t => t.map(x => decodeURIComponent(x.getAttribute('href')).split('/').filter(Boolean).pop()));
  const box = async sel => (await page.$(sel)).boundingBox();
  const tabBox = i => box(`#fe-tabs .fe-tab:nth-child(${i + 1})`);
  const url = () => decodeURIComponent(page.url()).split('#')[0].split('/').filter(Boolean).pop();
  const on = () => page.$$eval('#fe-tabs .fe-tab', t => t.findIndex(x => x.classList.contains('on')));
  const hl = () => page.$$eval('#fe-tabs .fe-tab', t => t.findIndex(x => x.classList.contains('hl')));
  // The page follows a wheel that has rested; wait for it to land, whichever tab it lands on.
  const landed = async () => { await page.waitForNavigation({ waitUntil: 'load', timeout: 2500 }).catch(() => null); await page.waitForSelector('#fe-tabs .fe-tab.on'); await sleep(350); };
  await page.keyboard.press('Home');
  await sleep(300);
  for (let i = 0; i < 6; i++) { await page.keyboard.down('Alt'); await page.keyboard.press('Enter'); await page.keyboard.up('Alt'); await sleep(120); await page.keyboard.press('ArrowDown'); await sleep(120); }
  await sleep(300);
  const start = await tabs(), n = start.length;
  check(n === 6 && start[n - 1] === 'bfb-tabs-wheel', `five kept tabs and this folder: ${start.join(' | ')}`);

  // The wheel moves a highlight one tab per notch, wrapping, and the page follows once it rests.
  const strip = await box('#fe-tabs');
  await page.mouse.move(strip.x + 40, strip.y + strip.height / 2);
  await page.mouse.wheel({ deltaY: 100 });
  await sleep(60);
  check(await hl() === 0 && url() === 'bfb-tabs-wheel', `a notch forward from the last tab wraps to the first, and the page waits: highlight ${await hl()}`);
  await page.mouse.wheel({ deltaY: 100 });
  await sleep(110);
  check(await hl() === 1, `the next notch moves one tab: highlight ${await hl()}`);
  await shot(page, 'tabs-wheel');
  await landed();
  check(await hl() === -1 && url() === start[1] && await on() === 1, `the page goes to the highlighted tab once the wheel rests: ${url()}`);
  await page.mouse.move((await tabBox(2)).x + 20, (await tabBox(2)).y + 12);
  await page.mouse.wheel({ deltaY: -100 });
  await sleep(60);
  check(await hl() === 0, `a notch back moves the other way: highlight ${await hl()}`);
  await page.mouse.wheel({ deltaY: -100 });
  await sleep(110);
  check(await hl() === n - 1, `and wraps to the last: highlight ${await hl()}`);
  await page.mouse.wheel({ deltaY: 100 });
  await sleep(110);
  await landed();
  check(await on() === 0, `back on the first tab: ${await on()}`);
  await page.mouse.wheel({ deltaX: 200, deltaY: 60 });
  await sleep(100);
  check(await hl() === -1, 'a mostly sideways gesture leaves the tabs alone');
  for (let i = 0; i < 4; i++) await page.mouse.wheel({ deltaY: 12 });
  await sleep(60);
  check(await hl() === 1, `small trackpad movements add up to one step: ${await hl()}`);
  await landed();

  // A press that does not move is a click, and a middle click still closes.
  const c = await tabBox(3);
  await page.mouse.move(c.x + c.width / 2, c.y + c.height / 2);
  await page.mouse.down();
  await page.mouse.move(c.x + c.width / 2 + 2, c.y + c.height / 2 + 1);
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.mouse.up()]);
  await page.waitForSelector('#fe-tabs .fe-tab.on');
  check(url() === start[3], `a press that moves 2px is still a click: ${url()}`);
  const m = await tabBox(4);
  await page.mouse.click(m.x + m.width / 2, m.y + m.height / 2, { button: 'middle' });
  await sleep(400);
  check((await tabs()).length === n - 1 && !(await tabs()).includes(start[4]), `and a middle click still closes a tab: ${(await tabs()).join(' | ')}`);

  // Dragging: after a few pixels the tab follows the pointer and the ones it passes slide aside.
  const order0 = await tabs();
  const a = await tabBox(0), b = await tabBox(2);
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  await page.mouse.move(a.x + a.width / 2 + 3, a.y + a.height / 2);
  check(await page.$$eval('#fe-tabs .fe-tab.drag', t => t.length) === 0, 'under four pixels nothing is dragged yet');
  await page.mouse.move(b.x + b.width / 2 + 10, b.y + b.height / 2, { steps: 10 });
  await sleep(300);
  const mid = await page.$$eval('#fe-tabs .fe-tab', t => t.map(x => ({ drag: x.classList.contains('drag'), tx: new DOMMatrix(getComputedStyle(x).transform).m41 })));
  check(mid[0].drag && mid[0].tx > 100 && mid[1].tx < -50 && mid[2].tx < -50 && mid[3].tx === 0, `the tab follows the pointer and the two it passed slide aside: ${JSON.stringify(mid.map(x => Math.round(x.tx)))}`);
  await shot(page, 'tabs-drag');
  await page.keyboard.press('Escape');
  await sleep(350);
  check(await page.$$eval('#fe-tabs .fe-tab', t => t.every(x => !x.classList.contains('drag') && x.style.transform === '')), 'Esc puts it back and the others settle');
  const where = page.url();
  await page.mouse.up();
  await sleep(300);
  check(JSON.stringify(await tabs()) === JSON.stringify(order0) && page.url() === where, 'and letting go after Esc changes nothing, not even a click');

  const a2 = await tabBox(0), b2 = await tabBox(2);
  await page.mouse.move(a2.x + a2.width / 2, a2.y + a2.height / 2);
  await page.mouse.down();
  await page.mouse.move(b2.x + b2.width / 2 + 10, b2.y + b2.height / 2, { steps: 10 });
  await page.mouse.up();
  await sleep(400);
  const order1 = await tabs();
  check(JSON.stringify(order1) === JSON.stringify([order0[1], order0[2], order0[0], ...order0.slice(3)]) && page.url() === where, `letting go drops it in its new place: ${order1.join(' | ')}`);

  // A pinned tab stays among the pinned, and an unpinned one stays out of them.
  const first = await tabBox(0);
  await page.mouse.click(first.x + first.width / 2, first.y + first.height / 2, { button: 'right' });
  await page.click('.fe-tab-menu [data-act="pin"]');
  await sleep(300);
  const p0 = await tabBox(0), u3 = await tabBox(3);
  await page.mouse.move(u3.x + u3.width / 2, u3.y + u3.height / 2);
  await page.mouse.down();
  await page.mouse.move(p0.x + 2, p0.y + p0.height / 2, { steps: 10 });
  await page.mouse.up();
  await sleep(400);
  const order2 = await tabs();
  check(order2[0] === order1[0] && order2[1] === order1[3], `an unpinned tab dragged over a pinned one lands after it: ${order2.join(' | ')}`);
  const pin = await tabBox(0), far = await tabBox(3);
  await page.mouse.move(pin.x + pin.width / 2, pin.y + pin.height / 2);
  await page.mouse.down();
  await page.mouse.move(far.x + far.width / 2, far.y + far.height / 2, { steps: 10 });
  await page.mouse.up();
  await sleep(400);
  check((await tabs())[0] === order1[0], 'and the pinned one cannot be dragged past the unpinned');

  // A strip too long for the window scrolls under a tab held at its end, and the tab lands last; the same back to the start.
  const long = '/tmp/bfb-tabs-long';
  rmSync(long, { recursive: true, force: true }); mkdirSync(long, { recursive: true });
  for (let i = 10; i < 34; i++) writeFileSync(`${long}/file-${i}.txt`, 'x\n');
  const wide = await h3.open(long);
  await applyTheme(wide);
  await wide.keyboard.down('Alt');
  for (let i = 0; i < 24; i++) await wide.click(`#fe-tbody tr[data-idx]:nth-child(${i + 2}) td.c-nm`);
  await wide.keyboard.up('Alt'); await sleep(400);
  const names = () => wide.$$eval('#fe-tabs .fe-tab:not(.temp)', t => t.map(x => decodeURIComponent(x.getAttribute('href')).split('/').filter(Boolean).pop()));
  const room = () => wide.$eval('#fe-tabs', t => { const r = t.getBoundingClientRect(); return { l: r.left, r: r.right, y: r.top + r.height / 2, over: t.scrollWidth - t.clientWidth, at: Math.round(t.scrollLeft) }; });
  await wide.$eval('#fe-tabs', t => { t.scrollLeft = 0; }); await sleep(150);
  const was = await names(), edge = await room();
  const pull = async (name, x) => {
    const at = await wide.$$eval('#fe-tabs .fe-tab', (t, n) => { const r = t.find(e => decodeURIComponent(e.getAttribute('href')).includes(n)).getBoundingClientRect(); return r.left + r.width / 2; }, name);
    await wide.mouse.move(at, edge.y); await wide.mouse.down(); await wide.mouse.move(x, edge.y, { steps: 12 });
    for (let i = 0; i < 60; i++) { const was = (await room()).at; await sleep(120); if ((await room()).at === was) break; }
    await wide.mouse.up(); await sleep(400);
  };
  await pull(was[1], edge.r - 4);
  const ended = await names();
  check(edge.over > 200 && ended.at(-1) === was[1] && ended.length === was.length, `in a strip that scrolls (${edge.over}px over), a tab held at the end lands last: ${ended.slice(-2).join(' | ')}`);
  await pull(was[1], edge.l + 4);
  check((await names())[0] === was[1], `and held at the start lands first: ${(await names()).slice(0, 2).join(' | ')}`);
  await wide.close(); rmSync(long, { recursive: true, force: true });
  await page.bringToFront();

  // Recent pages: the newest twenty, without this page; the tab here, then a Chrome tab that shows it, then a new tab.
  const there = n => `${short}/${n}.txt`;
  await page.goto('file://' + there('seven'), { waitUntil: 'load' });
  await page.waitForSelector('#fe-tabs .fe-tab.on');
  await page.click('#fe-tab-recent');
  await page.waitForSelector('.fe-recent-menu .fe-ctx-item');
  const menu = await page.$$eval('.fe-recent-menu .fe-ctx-item', r => r.map(x => ({ path: x.dataset.path, ico: !!x.querySelector('svg'), name: x.querySelector('.fe-rm-name')?.textContent, dir: x.querySelector('.fe-rm-dir')?.textContent, ago: x.querySelector('.fe-rm-ago')?.textContent })));
  check(menu.length >= 3 && menu.length <= 20 && !menu.some(r => r.path === there('seven')) && menu.every(r => r.ico && r.name && r.dir && r.ago), `Recent pages lists icon, name, folder and age, without this page: ${menu.length} rows`);
  await sleep(500);
  await shot(page, 'tabs-recent');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  check(await page.$$eval('.fe-recent-menu .fe-ctx-item', r => r.findIndex(x => x.classList.contains('kb'))) === 1, 'the arrow keys move through it');
  await page.keyboard.press('Escape');
  await sleep(200);
  const hrefs = await page.$$eval('#fe-tabs .fe-tab', t => t.map(x => decodeURIComponent(x.getAttribute('href')).replace('file://', '')));
  const kept = menu.find(r => hrefs.includes(r.path) && r.path !== there('seven'));
  await page.click('#fe-tab-recent');
  await page.waitForSelector('.fe-recent-menu .fe-ctx-item');
  const pagesBefore = (await h3.browser.pages()).length;
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.evaluate(p => document.querySelector(`.fe-recent-menu [data-path="${CSS.escape(p)}"]`).click(), kept.path)]);
  check(decodeURIComponent(page.url()).split('#')[0].endsWith(kept.path) && (await h3.browser.pages()).length === pagesBefore, 'a place with a tab here goes to that tab');

  // Not in this strip but open in another Chrome tab: that tab comes forward and nothing new opens.
  writeFileSync(`${short}/eight.txt`, 'eight\n');
  const other = await h3.browser.newPage();
  await other.goto('file://' + there('eight'), { waitUntil: 'load' });
  await other.waitForSelector('#fe');
  await sleep(300);
  await page.bringToFront();
  await page.click('#fe-tab-recent');
  await page.waitForSelector(`.fe-recent-menu [data-path="${there('eight')}"]`);
  const count = (await h3.browser.pages()).length;
  await page.click(`.fe-recent-menu [data-path="${there('eight')}"]`);
  await sleep(600);
  const active = await h3.sw.evaluate(() => chrome.tabs.query({ active: true }).then(ts => ts.map(t => t.url)));
  check(active.some(u => decodeURIComponent(u).endsWith('/eight.txt')) && (await h3.browser.pages()).length === count, 'a place already open in another Chrome tab brings that tab forward');
  await other.close();
  await page.bringToFront();

  // Open nowhere: a middle click opens a Chrome tab and leaves this page; a click opens a bfb tab here and goes there.
  await page.click('#fe-tab-recent');
  await page.waitForSelector(`.fe-recent-menu [data-path="${there('eight')}"]`);
  const pages1 = (await h3.browser.pages()).length, here = url();
  await page.click(`.fe-recent-menu [data-path="${there('eight')}"]`, { button: 'middle' });
  await sleep(800);
  check((await h3.browser.pages()).length === pages1 + 1 && url() === here, 'a middle click opens a Chrome tab and leaves this page where it is');
  for (const p of (await h3.browser.pages()).slice(2)) await p.close().catch(() => null);
  await page.bringToFront();
  await sleep(300);
  await page.click('#fe-tab-recent');
  await page.waitForSelector(`.fe-recent-menu [data-path="${there('eight')}"]`);
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click(`.fe-recent-menu [data-path="${there('eight')}"]`)]);
  check(url() === 'eight.txt' && (await tabs()).includes('eight.txt'), 'a place open nowhere opens as a tab here and the page goes to it');
} finally { await h3.close(); rmSync(short, { recursive: true, force: true }); rmSync(dir, { recursive: true, force: true }); }
console.log(failed ? `${failed} check(s) failed` : 'all checks passed');
process.exitCode = failed ? 1 : 0;
