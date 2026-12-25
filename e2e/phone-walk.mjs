// bfb on a phone: the phone server (native/web_server.py) on a free port,
// opened in a phone-sized, touch Chrome with no extension. Folders, files and
// diagrams draw; the sidebar is a drawer; a comment made by touch is written
// beside the doc; Send hands the thread to an agent (a stub claude-ipc here).
import { spawn } from 'node:child_process';
import { request as httpRequest } from 'node:http';
import { chmodSync, existsSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import puppeteer from 'puppeteer-core';
import { findChrome, makeFixture, makeNotesDir, phoneHome, SHOTS } from './harness.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const HIDDEN = 96;   // what a phone browser's own bar covers at the foot of the page
const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const fixture = makeFixture(), notesDir = makeNotesDir();
const tmp = mkdtempSync(join(tmpdir(), 'bfb-phone-'));
writeFileSync(join(fixture, 'pic.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64'));
const seed = join(tmp, 'seed.json'), launched = join(tmp, 'launched.jsonl'), launcher = join(tmp, 'launcher.py'), scale = join(tmp, 'tailscale'), sent = join(tmp, 'sent.txt'), bin = join(tmp, 'bin'), ipc = join(tmp, 'claude-ipc');
writeFileSync(seed, JSON.stringify({ kv: { 'bfb-launch-v1': [{ cmd: 'bash', terminal: true }, { cmd: 'code --add', terminal: false }], 'bfb-settings-v1': JSON.stringify({ editableFolders: [fixture], notesRoot: notesDir }), 'bfb-saved-v1': JSON.stringify([{ path: fixture + '/nested/', label: 'Saved on the Mac' }]) } }));
// A claude-ipc that lists one live agent and writes down what it is asked to send.
writeFileSync(ipc, `#!/bin/sh\nif [ "$1" = peers ]; then echo '{"peers":[{"alias":"bfb","status":"live","cwd":"/tmp"}]}'; exit 0; fi\nprintf '%s\\n' "$@" > '${sent}'\n`);
chmodSync(ipc, 0o755);
// The launcher writes down what it is asked and opens nothing. Tailscale says every address is the owner's own.
writeFileSync(launcher, `import json, struct, sys\nn = struct.unpack('<I', sys.stdin.buffer.read(4))[0]\nopen(${JSON.stringify(launched)}, 'ab').write(sys.stdin.buffer.read(n) + b'\\n')\nout = json.dumps({'success': True}).encode()\nsys.stdout.buffer.write(struct.pack('<I', len(out)) + out)\n`);
writeFileSync(scale, `#!/bin/sh\nif [ "$1" = status ]; then echo '{"Self":{"UserID":1}}'; else echo '{"UserProfile":{"ID":1}}'; fi\n`);
chmodSync(scale, 0o755);

const server = spawn('python3', [join(ROOT, 'native/web_server.py'), '--port', '0'], { env: { ...process.env, ...phoneHome(tmp), BFB_PHONE_SEED: seed, BFB_CLAUDE_IPC: ipc, BFB_LAUNCHER: launcher, BFB_TRASH_DIR: bin, BFB_CHAT_FILES: join(fixture, '.chat-files'), BFB_TAILSCALE_BIN: scale } });
const port = await new Promise((res, rej) => {
  server.stdout.on('data', d => { const m = /127\.0\.0\.1:(\d+)/.exec(String(d)); if (m) res(m[1]); });
  server.on('exit', c => rej(new Error(`server exited ${c}`)));
  setTimeout(() => rej(new Error('server did not start')), 8000);
});
const BASE = `http://127.0.0.1:${port}`;
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--no-first-run', '--disable-gpu'] });   // without it a mobile-emulated screenshot can hang in headless Chrome
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(10_000);
  await page.emulate({ viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
  await page.setExtraHTTPHeaders({ 'X-Forwarded-For': '100.64.0.1' });   // as csync's relay names the phone
  const errors = [];
  page.on('pageerror', e => errors.push(String(e).slice(0, 200)));

  // The owner's phone opens this over plain http at a tailnet address, where a browser gives a page no clipboard.
  await page.evaluateOnNewDocument(hidden => {
    Object.defineProperty(window.visualViewport, 'height', { get: () => window.innerHeight - hidden });
    Object.defineProperty(Navigator.prototype, 'clipboard', { get: () => undefined, configurable: true });
    document.addEventListener('copy', () => { window.copied = document.activeElement?.value ?? String(getSelection()); }, true);
  }, HIDDEN);

  // The top bar's buttons sit behind its "…", each as a named row.
  const more = async name => {
    await page.tap('#bfb-more'); await sleep(400);
    const row = await page.evaluateHandle(n => [...document.querySelectorAll('.fe-ctx .fe-ctx-item')].find(r => r.textContent.trim() === n && r.checkVisibility()), name);
    await row.asElement().tap(); await sleep(400);
  };
  const fan = async name => {
    const b = await page.evaluateHandle(n => [...document.querySelectorAll('.bfb-fan-row button')].find(r => r.textContent.trim() === n && r.checkVisibility()), name);
    await b.asElement().tap(); await sleep(400);
  };
  // A folder: the listing fills the phone, nothing scrolls sideways.
  await page.goto(`${BASE}${fixture}/`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('#fe-tbody tr');
  const folder = await page.evaluate(() => ({ rows: document.querySelectorAll('#fe-tbody tr[data-idx]').length, wide: document.documentElement.scrollWidth, phone: !!document.getElementById('bfb-phone-css') }));
  check(folder.rows >= 7 && folder.wide <= 391 && folder.phone, `a folder lists its files at phone width: ${JSON.stringify(folder)}`);
  await page.screenshot({ path: join(SHOTS, 'phone-folder.png') });

  // The sidebar is a drawer from the bottom: closed at first, raised by a lens button on the bottom bar, lowered by the scrim.
  const sideTop = () => page.$eval('#fe-side', s => Math.round(s.getBoundingClientRect().top));
  const sideShut = () => page.$eval('#fe-side', s => getComputedStyle(s).visibility === 'hidden');
  check(await sideShut(), 'the sidebar starts as a closed drawer, out of sight');
  await page.tap('#fe-rail-places');
  await sleep(400);
  await page.tap('#bfb-sw-places [data-v="saved"]');
  await sleep(400);
  const open = await sideTop();
  const drawerBox = await page.$eval('#fe-side', s => { const r = s.getBoundingClientRect(), l = document.getElementById('fe-lenses').getBoundingClientRect(); return { w: Math.round(r.width), lensW: Math.round(l.width), lensH: Math.round(l.height) }; });
  check(open > 100 && open < 844 && drawerBox.w > 360 && drawerBox.lensW > 300 && drawerBox.lensH > 200, `a lens button raises a full-width drawer with its panel: top ${open}, ${JSON.stringify(drawerBox)}`);
  await page.screenshot({ path: join(SHOTS, 'phone-drawer.png') });
  check(await page.evaluate(() => document.getElementById('fe-side').textContent.includes('Saved on the Mac')), 'the Mac\'s Saved list is in the phone drawer');
  await page.touchscreen.tap(195, 40);   // the scrim is the part of the page the drawer leaves uncovered
  await sleep(400);
  check(await sideShut(), 'a tap on the scrim lowers it');

  // A row's menu rises from the bottom as a sheet, stands by its row when the phone is turned, and goes with a swipe down.
  const screen = (width, height) => page.setViewport({ width, height, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const menu = () => page.evaluate(() => { const m = document.getElementById('fe-ctx'); if (!m?.checkVisibility()) return null; const r = m.getBoundingClientRect(); return { left: Math.round(r.left), right: Math.round(r.right), bottom: Math.round(r.bottom), top: Math.round(r.top) }; });
  await page.tap('#fe-tbody tr[data-idx]:has(a[href$="readme.md"]) .fe-act-more'); await sleep(500);
  const sheet = await menu();
  check(sheet && sheet.left === 4 && sheet.right === 386 && sheet.bottom === 840 - HIDDEN, `a row's menu is a sheet along the bottom: ${JSON.stringify(sheet)}`);
  await page.screenshot({ path: join(SHOTS, 'phone-menu.png') });
  await screen(844, 390); await sleep(400);
  const turned = await menu();
  check(!turned || (turned.top >= 0 && turned.bottom <= 390 - HIDDEN), `turned on its side, the menu stays on the screen: ${JSON.stringify(turned)}`);
  await screen(390, 844); await sleep(400);
  if (!(await menu())) { await page.tap('#fe-tbody tr[data-idx]:has(a[href$="readme.md"]) .fe-act-more'); await sleep(500); }
  const at = await menu();
  await page.touchscreen.touchStart(195, at.top + 12); await page.touchscreen.touchMove(195, at.top + 60); await page.touchscreen.touchMove(195, at.top + 130); await page.touchscreen.touchEnd(); await sleep(400);
  check(at.bottom === 840 - HIDDEN && !(await menu()), 'upright again it is a sheet, and a swipe down closes it');
  await page.tap('#fe-tbody tr[data-idx]:has(a[href$="readme.md"]) .fe-act-more'); await sleep(500);
  const copyRow = await page.evaluateHandle(() => [...document.querySelectorAll('#fe-ctx .fe-ctx-item, #fe-ctx [role=menuitem]')].find(r => /copy path/i.test(r.textContent)));
  await copyRow.asElement()?.tap(); await sleep(300);
  const copied = await page.evaluate(() => window.copied);
  check(copied === `${fixture}/readme.md`, `Copy path copies with no clipboard given to the page: ${copied}`);
  // The name of the folder is large over its files, and the top bar says it once they are scrolled.
  const title = await page.$eval('#bfb-title', t => ({ name: t.querySelector('h1').textContent, says: t.querySelector('p').textContent }));
  check(fixture.endsWith(title.name) && /files/.test(title.says), `the folder's name stands over its files, with how many: ${JSON.stringify(title)}`);
  const row = await page.$eval('#fe-tbody tr[data-idx]:has(a[href$="readme.md"])', r => ({ high: r.offsetHeight, date: r.querySelector('.c-dt').getBoundingClientRect().top > r.querySelector('.fe-nm').getBoundingClientRect().top + 10, size: r.querySelector('.c-sz').checkVisibility() }));
  check(row.high >= 56 && row.high <= 72 && row.date && row.size, `a file is two lines, its date and size under its name: ${JSON.stringify(row)}`);

  // Five named tabs, equally wide, that end above the browser's own bar; every other list is behind one of them.
  const tabs = await page.$$eval('#fe-rail .fe-rail-btn', l => l.filter(b => b.checkVisibility()).map(b => ({ name: b.dataset.tab, w: Math.round(b.getBoundingClientRect().width), foot: Math.round(b.getBoundingClientRect().bottom) })));
  check(tabs.map(t => t.name).sort().join() === 'Ask,Files,Home,Notes,Waiting' && Math.max(...tabs.map(t => t.w)) - Math.min(...tabs.map(t => t.w)) <= 1 && tabs.every(t => t.foot <= 844 - HIDDEN), `five named tabs of one width, above the browser's bar: ${JSON.stringify(tabs)}`);

  // The floating bar: a tap opens it, a slide up picks from the list, and a held press carries it off.
  const knob = () => page.$eval('.bfb-fan-knob', k => { const r = k.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  const pull = async (dx, dy, hold = 0, let_go = true) => {
    const k = await knob();
    await page.touchscreen.touchStart(k.x, k.y); await sleep(hold);
    for (let i = 1; i <= 8; i++) await page.touchscreen.touchMove(k.x + dx * i / 8, k.y + dy * i / 8);
    if (let_go) { await page.touchscreen.touchEnd(); await sleep(400); }
  };
  await page.tap('.bfb-fan-knob'); await sleep(300);
  const bar = await page.$$eval('.bfb-fan-row button', l => l.filter(b => b.checkVisibility()).map(b => b.textContent.trim()));
  check(bar.join() === 'Search,Sort,Filter,View,Select', `a tap on the round button opens the folder's tools: ${bar.join()}`);
  await fan('Sort');
  check(await page.$eval('#fe-sg-panel', x => !x.hidden), 'Sort on the floating bar opens the sort choices');
  await fan('Sort');
  await pull(0, -110, 0, false);
  const under = await page.$$eval('.bfb-fan-list > span', l => ({ all: l.length, on: l.filter(s => s.classList.contains('on')).map(s => s.textContent.trim()) }));
  await page.screenshot({ path: join(SHOTS, 'phone-fan.png') });
  await page.touchscreen.touchEnd(); await sleep(400);
  check(under.all >= 8 && under.on.length === 1, `sliding up lists every action and marks the one under the finger: ${JSON.stringify(under)}`);
  if (under.on[0] === 'Sort' || under.on[0] === 'Filter') await fan(under.on[0]);
  const was = await knob();
  await pull(-300, -160, 450);
  const now = await knob();
  check(now.x < 100 && was.y - now.y > 100, `held first, the bar moves with the finger to the other side: ${JSON.stringify([was, now])}`);
  await pull(300, 160, 450);
  await page.tap('.bfb-fan-knob'); await sleep(300);
  // The Mac's own actions work from here: this page's path, and a row in an app, a terminal or one of the person's commands.
  const opened = () => existsSync(launched) ? readFileSync(launched, 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  const toast = () => page.$eval('#fe-toast', t => t.textContent);
  const until = async fn => { for (let i = 0; i < 40 && !(await fn()); i++) await sleep(100); };
  await more('Open on the Mac');
  await page.screenshot({ path: join(SHOTS, 'phone-open-with.png') });
  await page.tap('.fe-ctx [data-act="cp"]'); await sleep(200);
  check(await page.evaluate(() => window.copied) === `${fixture}/`, `the top bar copies this folder's path on the Mac: ${await page.evaluate(() => window.copied)}`);
  for (const [name, want] of [['Open in Zed', { action: 'open_with', target: 'zed' }], ['Open in Finder', { action: 'open_with', target: 'finder' }], ['Open in terminal', { action: 'open_terminal' }], ['Run with bash', { action: 'run_with', cmd: 'bash' }], ['Add to VS Code', { action: 'run_with', cmd: 'code --add' }]]) {
    const before = opened().length;
    await page.$eval('#fe-tbody tr[data-idx]:has(a[href$="readme.md"])', r => r.scrollIntoView({ block: 'center' }));   // clear of the tabs, which a tap would land on
    await page.tap('#fe-tbody tr[data-idx]:has(a[href$="readme.md"]) .fe-act-more'); await sleep(400);
    const row = await page.evaluateHandle(n => [...document.querySelectorAll('#fe-ctx .fe-ctx-item')].find(r => r.textContent.trim() === n && r.checkVisibility()), name);
    await row.asElement()?.tap();
    await until(() => opened().length > before);
    const got = opened()[before];
    await until(async () => /Opened on the Mac/.test(await toast()));
    check(!!got && Object.entries(want).every(([k, v]) => got[k] === v) && got.path.startsWith(fixture) && /Opened on the Mac/.test(await toast()), `${name} reaches the Mac and says so: ${JSON.stringify(got)}`);
  }

  // Feedback is filed from here, into the Mac's own doc.
  const doc = join(notesDir, 'feedback.md');
  await more('Feedback');
  await page.waitForSelector('.fe-bug textarea');
  await page.type('.fe-bug textarea', 'Filed from the phone');
  await sleep(300);
  await page.screenshot({ path: join(SHOTS, 'phone-feedback.png') });
  await page.tap('.fe-bug [data-a="file"]');
  await until(() => existsSync(doc) && readFileSync(doc, 'utf8').includes('Filed from the phone'));
  check(existsSync(doc) && readFileSync(doc, 'utf8').includes('- Filed from the phone'), 'the bug button files into the feedback doc on the Mac');

  // A tap on a file goes to the file, with no window over the list and no hover card.
  await page.tap('#fe-tbody tr[data-idx]:has(a[href$="notes.txt"]) .fe-name, #fe-tbody tr[data-idx]:has(a[href$="notes.txt"]) a');
  await until(() => page.url().endsWith('/notes.txt')); await sleep(600);
  check(page.url().endsWith('/notes.txt') && !await page.evaluate(() => document.getElementById('fe-qlook')?.checkVisibility() || document.querySelector('#fe-tip.show')), `a tap opens the file itself: ${page.url().split('/').pop()}`);
  await page.goBack({ waitUntil: 'load' }); await page.waitForSelector('#fe-tbody tr'); await sleep(400);

  // A picture keeps bfb's own viewer, with its name and tools, and Back returns to the list.
  await page.evaluate(() => document.querySelector('#fe-tbody a[href$="pic.png"]').closest('tr').scrollIntoView({ block: 'center' }));
  await page.tap('#fe-tbody tr[data-idx]:has(a[href$="pic.png"]) .fe-name, #fe-tbody tr[data-idx]:has(a[href$="pic.png"]) a'); await sleep(700);
  const viewer = () => page.evaluate(() => !!document.getElementById('fe-qlook')?.checkVisibility() && !!document.querySelector('.fe-ql-imgstage'));
  const near = await page.$eval('#fe-ql-step', s => s.checkVisibility() && document.getElementById('fe-ql-at').textContent);
  await page.tap('#fe-ql-more'); await sleep(400);
  const rest = await page.$$eval('.fe-ctx-item', l => l.map(x => x.textContent.trim()));
  await page.screenshot({ path: join(SHOTS, 'phone-picture-menu.png') });
  await page.keyboard.press('Escape'); await sleep(300);
  check(/^\d+ of \d+$/.test(near) && ['Zoom in', 'Rename', 'Raw file'].every(w => rest.includes(w)) && rest.every(w => w.split(' ').length <= 4), `the viewer steps to the files around it, and its tools are named rows behind one button: ${near}, ${rest.join(', ')}`);
  const inFolder = () => new URL(page.url()).pathname.endsWith('/'), pic = await viewer() && inFolder();
  await page.evaluate(() => history.back()); await sleep(600);
  check(pic && inFolder() && !await viewer(), `a tapped picture opens in bfb's viewer and Back closes it: ${JSON.stringify({ pic, at: page.url() })}`);

  // Back closes what is open first, and one closed by hand leaves nothing behind for Back to stop at.
  const here = page.url(), step = async () => { await page.evaluate(() => history.back()); await sleep(500); };
  await page.tap('#fe-tbody tr[data-idx]:has(a[href$="readme.md"]) .fe-act-more'); await sleep(400);
  await step();
  const menuGone = !await page.evaluate(() => !!document.querySelector('[data-sheet]'));
  await page.tap('#fe-rail-places'); await sleep(400);
  await step();
  check(menuGone && page.url() === here && !await page.$eval('#fe-side', s => s.classList.contains('fe-drawer-open')), 'Back closes a menu, then a tab\'s sheet, and stays on the folder');

  await page.tap('#bfb-pages-btn'); await sleep(500);
  const risen = await page.$eval('#fe-tabbar', t => ({ shows: t.offsetHeight, holds: t.scrollHeight }));
  await step();
  check(risen.shows >= risen.holds - 2, `the open pages rise as tall as their list: ${JSON.stringify(risen)}`);
  // The same for what a folder can have open: Select, Sort and words in the search.
  const top = async () => page.evaluate(() => ({ picking: document.getElementById('fe').classList.contains('fe-selecting'), sort: document.getElementById('fe-sg-btn').getAttribute('aria-expanded') === 'true', words: document.getElementById('fe-search').value }));
  const kept = [];
  for (const [name, open, isOpen] of [
    ['Select', () => page.evaluate(() => document.getElementById('bfb-select-btn').click()), t => t.picking],
    ['Sort', () => page.evaluate(() => document.getElementById('fe-sg-btn').click()), t => t.sort],
    ['a search', () => page.type('#fe-search', 'read'), t => !!t.words],
  ]) {
    await open(); await sleep(600);
    const was = isOpen(await top());
    await step();
    if (!was || isOpen(await top()) || new URL(page.url()).pathname !== new URL(here).pathname) kept.push(name);
  }
  check(!kept.length, `Back closes Select, the Sort strip and a search, and stays in the folder: ${JSON.stringify(kept)}`);

  // Filter opens with the list in sight, not under a keyboard; once a keyboard closes, the bar is back though the box keeps its cursor.
  await page.evaluate(() => document.getElementById('fe-filter-btn').click()); await sleep(500);
  const asks = await page.evaluate(() => /INPUT|TEXTAREA/.test(document.activeElement.tagName));
  await page.tap('#fe-find-text');
  await screen(390, 475 + HIDDEN); await sleep(300);
  const typing = await page.$eval('#bfb-fan', f => f.checkVisibility());
  await screen(390, 844); await sleep(300);
  const after = await page.evaluate(() => ({ fan: document.getElementById('bfb-fan').checkVisibility(), focused: document.activeElement.id }));
  check(!asks && !typing && after.fan && after.focused === 'fe-find-text', `Filter leaves the keyboard down, and the floating bar is back as soon as it closes: ${JSON.stringify({ asks, typing, ...after })}`);
  await step();
  // Gallery: a picture whole on its stage, the strip under it, all clear of the floating bar.
  const view = async v => { await page.evaluate(v => document.querySelector(`#fe-view-group [data-v="${v}"]`).click(), v); await sleep(900); };
  await view('gallery');
  const gal = await page.evaluate(() => { const b = s => document.querySelector(s).getBoundingClientRect(), g = b('#fe-gal'), l = b('#fe-ql-body'), s = b('#fe-scroll'), f = b('#bfb-fan'); return { inside: l.left >= g.left - 1 && l.right <= g.right + 1 && l.bottom <= g.bottom + 1, tall: Math.round(g.height), strip: Math.round(s.bottom), fan: Math.round(f.top), picked: !!document.querySelector('.fe-tile.selected') }; });
  await page.screenshot({ path: join(SHOTS, 'phone-gallery.png') });
  check(gal.inside && gal.tall > 200 && gal.strip <= gal.fan && gal.picked, `Gallery keeps the file on its stage and the strip above the floating bar: ${JSON.stringify(gal)}`);
  await page.reload({ waitUntil: 'load' }); await sleep(900);
  check(await page.evaluate(() => !!document.querySelector('.fe-tile.selected') && !document.querySelector('.fe-gal-none')?.checkVisibility()), 'a folder opened in Gallery shows its first file');
  await view('details');

  // The preview and Settings take the screen, each with its Close in reach.
  const box = sel => page.$eval(sel, b => { const r = b.getBoundingClientRect(); return { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top) }; });
  await page.tap('#fe-tbody tr[data-idx]:has(a[href$="readme.md"]) .fe-act-more'); await sleep(400);
  await page.tap('#fe-ctx [data-act="pv"]'); await sleep(600);
  const shut = await box('#fe-ql-close'), look = await box('#fe-ql-dialog');
  check(shut.right <= 388 && shut.top < 60 && look.left <= 6 && look.right >= 384, `the preview fills the phone with Close at its top right: ${JSON.stringify({ shut, look })}`);
  await page.screenshot({ path: join(SHOTS, 'phone-preview.png') });
  await page.tap('#fe-ql-close'); await sleep(400);
  await more('Settings'); await sleep(200);
  const set = await box('#fe-settings-modal .fe-dlg-box');
  const own = await page.$eval('#fe-st-phone', s => s.checkVisibility());
  check(set.left <= 6 && set.right >= 384 && !own, `Settings fills the phone, without the switch for phone access: ${JSON.stringify({ set, own })}`);
  await page.tap('#fe-settings-modal .fe-dlg-close'); await sleep(400);
  await more('Help'); await sleep(200);
  const keyRow = await page.$eval('#fe-help-modal .fe-km-ud', e => Math.round(e.getBoundingClientRect().height));
  check(keyRow > 0 && keyRow <= 40, `the keyboard picture in Help keeps its rows one key tall: ${keyRow}px`);
  await page.tap('#fe-help-modal .fe-dlg-close'); await sleep(400);

  // A file goes to the Trash from its menu, and Undo brings it back.
  const bye = join(fixture, 'bye.txt');
  writeFileSync(bye, 'x');
  await page.goto(`${BASE}${fixture}/`, { waitUntil: 'networkidle0' });
  await page.tap('#fe-tbody tr[data-idx]:has(a[href$="bye.txt"]) .fe-act-more'); await sleep(400);
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }), page.tap('#fe-ctx [data-act="trash"]')]);
  const went = !existsSync(bye) && existsSync(join(bin, 'bye.txt'));
  await page.screenshot({ path: join(SHOTS, 'phone-trash.png') });
  const undo = await page.evaluateHandle(() => [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Undo' && b.checkVisibility()));
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }), undo.asElement().tap()]);
  check(went && existsSync(bye), `Move to Trash works from the phone, and Undo brings the file back: went ${went}, back ${existsSync(bye)}`);

  // The inbox switch moves between its two lists.
  await page.tap('#fe-rail-decisions'); await sleep(400);
  await page.tap('#bfb-sw-decisions [data-v="comments"]'); await sleep(400);
  check(await page.evaluate(() => !document.getElementById('fe-lens-comments')?.hidden && document.querySelector('#bfb-sw-decisions [data-v="comments"]').getAttribute('aria-checked') === 'true'), 'the inbox switch shows the comments list');
  await page.screenshot({ path: join(SHOTS, 'phone-inbox.png') });
  await page.touchscreen.tap(195, 40); await sleep(400);

  // Saved is real through the Mac: a save made on the phone is a file in the notes folder, and a save the Mac adds shows on the phone.
  const savedDir = join(notesDir, '.saved');
  await more('Save');
  for (let i = 0; i < 40 && !(existsSync(savedDir) && readdirSync(savedDir).length >= 2); i++) await sleep(150);
  const files = existsSync(savedDir) ? readdirSync(savedDir).filter(f => f.endsWith('.md')) : [];
  const texts = files.map(f => readFileSync(join(savedDir, f), 'utf8'));
  check(files.length === 2 && texts.some(t => t.includes('title: "Saved on the Mac"')) && texts.some(t => t.includes(`url: "file://${fixture}/"`)), `saving a folder on the phone writes it to .saved/ in the notes folder, beside the Mac's row: ${files.length} files`);
  writeFileSync(join(savedDir, 'cccccccccccc.md'), `---\ntitle: "Added on the Mac"\nurl: "file://${fixture}/nested/deeper/"\ndevice: "mac"\n---\n`);
  await page.reload({ waitUntil: 'networkidle0' });
  await page.tap('#fe-rail-places'); await sleep(400); await page.tap('#bfb-sw-places [data-v="saved"]'); await sleep(700);
  const shown = await page.evaluate(() => document.getElementById('fe-sv-list').textContent);
  check(shown.includes('Added on the Mac') && shown.includes('Saved on the Mac'), 'a save the Mac added to the folder shows on the phone after a reload');
  await page.touchscreen.tap(195, 40); await sleep(300);
  // Reachable only as localhost or on the tailnet, over plain HTTP: any other Host name is refused.
  const status = (path, host) => new Promise(res => { const q = httpRequest({ host: '127.0.0.1', port, path, headers: { Host: host } }, r => { r.resume(); res(r.statusCode); }); q.on('error', () => res(0)); q.end(); });
  const refused = await status('/', 'example.com'), tail = await status('/_bfb/seed.json', 'bfb-mac.tail1234.ts.net');
  check(refused === 421 && tail === 200, `the server answers a tailnet name and refuses any other host: other ${refused}, tailnet ${tail}`);

  // One address: a file:// link in a doc opens, on the phone, through this server, never as a file:// address.
  writeFileSync(join(fixture, 'jump.md'), `# Jump\n\n[to the notes](file://${fixture}/notes.txt)\n`);
  await page.goto(`${BASE}${fixture}/jump.md`, { waitUntil: 'load' });
  await page.waitForSelector('#fe-page .fe-md a[href^="file://"]');
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.tap('#fe-page .fe-md a[href^="file://"]')]);
  check(page.url() === `${BASE}${fixture}/notes.txt`, `a file:// link opens through the phone server: ${page.url().replace(fixture, '<fixture>')}`);

  // A markdown file: rendered, its diagram drawn by the viewer.
  await page.goto(`${BASE}${fixture}/readme.md`, { waitUntil: 'load' });
  await page.waitForSelector('#fe-page .fe-md h1');
  await page.waitForSelector('#fe-page .fe-md-mermaid .dl-world svg', { timeout: 15_000 }).catch(() => null);
  const file = await page.evaluate(() => ({ h1: document.querySelector('#fe-page .fe-md h1')?.textContent, diagram: !!document.querySelector('#fe-page .dl-world svg'), wide: document.documentElement.scrollWidth }));
  check(file.h1 === 'Fixture' && file.diagram && file.wide <= 391, `a markdown file renders with its diagram at phone width: ${JSON.stringify(file)}`);
  await page.screenshot({ path: join(SHOTS, 'phone-file.png') });

  // A finger on the diagram scrolls the page, so the drawing may only be panned sideways, and it starts clear of its zoom buttons.
  const lab = await page.evaluate(() => { const s = document.querySelector('.dl-compact .dl-stage'), z = s.querySelector('.dl-zoom').getBoundingClientRect(), n = [...s.querySelectorAll('g.node')].map(x => x.getBoundingClientRect()).filter(r => r.height).map(r => r.top); return { touch: getComputedStyle(s).touchAction, clear: Math.min(...n) >= z.bottom - 1, first: Math.round(Math.min(...n)), zoom: Math.round(z.bottom) }; });
  check(lab.touch === 'pan-y' && lab.clear, `a scroll that starts on a diagram moves the page, and its first box is clear of the zoom buttons: ${JSON.stringify(lab)}`);

  // A file's tools float over it by name, and Find brings its own box, which goes again.
  const tools = await page.$$eval('.bfb-fan-row button', l => l.filter(b => b.checkVisibility()).map(b => ({ name: b.textContent.trim(), foot: b.getBoundingClientRect().bottom })));
  check(tools.map(t => t.name).join() === 'Contents,Find,Comment,Ask,Edit' && tools.every(t => t.foot < 844 - HIDDEN), `a file's tools float at the foot, by name: ${JSON.stringify(tools)}`);
  await fan('Contents');
  const heads = await page.$eval('#fe-toc-rail', t => { const r = t.getBoundingClientRect(), f = document.getElementById('bfb-fan').getBoundingClientRect(); return { shows: t.checkVisibility(), over: r.bottom <= f.top + 1 }; });
  check(heads.shows && heads.over, `Contents rises above the floating bar: ${JSON.stringify(heads)}`);
  const backInFile = async () => { await page.evaluate(() => history.back()); await sleep(600); return page.url().endsWith('/readme.md'); };
  const tocGone = await backInFile() && !await page.$eval('#fe-toc-rail', t => t.checkVisibility());
  check(tocGone, 'Back closes Contents and stays in the file');
  await fan('Find');
  await page.keyboard.type('the');
  await page.screenshot({ path: join(SHOTS, 'phone-file-find.png') });
  check(await page.$eval('#fe-ff-next', b => b.checkVisibility()), 'Find opens its box, with the arrows to step');
  const findGone = await backInFile() && !(await page.$eval('#fe-fp-bar', b => b.checkVisibility()));
  check(findGone, 'Back puts Find\'s box away and stays in the file');

  // The comments give way to whatever the bar opens next.
  const panel = () => page.$eval('#fe-toc-rail', t => t.checkVisibility()), covered = [];
  for (const next of ['Find', 'Ask', 'Edit']) {
    await fan('Comment');
    const was = await panel();
    await fan(next); await sleep(400);
    await page.screenshot({ path: join(SHOTS, `phone-comments-then-${next.toLowerCase()}.png`) });
    if (!was || await panel()) covered.push(`${next}: ${was ? 'still covered' : 'never opened'}`);
    await page.evaluate(() => history.back()); await sleep(700);
  }
  check(!covered.length && page.url().endsWith('/readme.md'), `Find, Ask and Edit each put the open comments away: ${covered.join('; ') || 'clear'}`);

  // A comment by touch: select words, tap Comment, type, post. It lands beside the doc.
  await page.evaluate(() => {
    const p = [...document.querySelectorAll('#fe-page .fe-md p')].find(x => x.textContent.includes('markdown'));
    const r = document.createRange(); r.selectNodeContents(p.querySelector('strong'));
    getSelection().removeAllRanges(); getSelection().addRange(r);
  });
  await page.waitForFunction(() => !document.getElementById('fe-cm-add')?.hidden, { timeout: 4000 }).catch(() => null);
  const addShown = await page.$eval('#fe-cm-add', b => !b.hidden).catch(() => false);
  check(addShown, 'selecting words on the phone offers Comment');
  const clear = await page.evaluate(() => document.getElementById('fe-cm-add').getBoundingClientRect().top - getSelection().getRangeAt(0).getBoundingClientRect().bottom);
  check(clear >= 24, `Comment stands below the words, clear of the handles and the phone's own Copy bar: ${Math.round(clear)}px`);
  await page.screenshot({ path: join(SHOTS, 'phone-select.png') });
  await page.tap('#fe-cm-add');
  await page.waitForSelector('#fe-cm .fe-cm-new textarea');
  await page.type('#fe-cm .fe-cm-new textarea', 'Read on the phone. @bfb');
  await screen(390, 475 + HIDDEN); await sleep(400);   // what a real phone shows above its keyboard
  const writeBox = await page.evaluate(() => { const r = document.getElementById('fe-toc-rail').getBoundingClientRect(), p = document.querySelector('#fe-cm .fe-cm-new [data-a="post"]').getBoundingClientRect(); return { top: Math.round(r.top), foot: Math.round(p.bottom) }; });
  check(writeBox.top >= 60 && writeBox.foot <= 475, `with the keyboard up, the whole comment box shows between the text and the keys: ${JSON.stringify(writeBox)}`);
  check(!(await page.$eval('#bfb-fan', f => f.checkVisibility())), 'the floating bar steps aside while a comment is typed');
  await page.tap('#fe-cm .fe-cm-new [data-a="post"]');
  const companion = join(fixture, 'readme.md.bfb.json');
  for (let i = 0; i < 40 && !existsSync(companion); i++) await sleep(150);
  await screen(390, 844);
  const stored = existsSync(companion) ? JSON.parse(readFileSync(companion, 'utf8')).comments.threads : [];
  const th = stored.find(t => t.comments?.[0]?.text?.includes('Read on the phone'));
  check(!!th && th.anchor.exact.includes('markdown') && th.comments[0].author.kind === 'human', `the comment is written beside the doc as the owner's: ${JSON.stringify(th && { q: th.anchor.exact, a: th.comments[0].author })}`);
  await page.waitForSelector('#fe-cm .fe-cm-th.on');
  await sleep(1500);
  check(!existsSync(sent), 'naming an agent in a comment sends it nothing');
  await page.screenshot({ path: join(SHOTS, 'phone-comment.png') });
  // A picture from the phone goes into a reply, is kept on the Mac, and shows in the thread.
  const photo = join(fixture, 'photo.png');
  writeFileSync(photo, await page.screenshot());
  const [chooser] = await Promise.all([page.waitForFileChooser(), page.tap('#fe-cm .fe-cm-th.on > .fe-cm-tools [data-a="picture"]')]);
  await chooser.accept([photo]);
  const named = await page.waitForFunction(() => document.querySelector('#fe-cm .fe-cm-th.on > .fe-cm-box textarea').value === '[picture 1]', { timeout: 8000 }).then(() => true, () => false);
  await page.tap('#fe-cm .fe-cm-th.on > .fe-cm-tools [data-a="reply"]');
  const shows = await page.waitForFunction(() => [...document.querySelectorAll('#fe-cm .fe-cm-tx img')].some(i => i.naturalWidth > 100), { timeout: 8000 }).then(() => true, () => false);
  check(named && shows, `a reply on the phone takes a picture and shows it: ${JSON.stringify({ named, shows })}`);
  await sleep(500);
  await page.screenshot({ path: join(SHOTS, 'phone-comment-picture.png') });

  // Send: pick the agent, and the thread reaches it with how to answer.
  await page.tap('#fe-cm .fe-cm-th.on [data-a="send-agent"]');
  await page.waitForSelector('.fe-cm-send [data-to="bfb"]');
  await page.screenshot({ path: join(SHOTS, 'phone-send.png') });
  await page.tap('.fe-cm-send [data-to="bfb"]');
  for (let i = 0; i < 40 && !existsSync(sent); i++) await sleep(150);
  const msg = existsSync(sent) ? readFileSync(sent, 'utf8') : '';
  check(/^send\n--source\nbfb\n--to\nbfb\n/.test(msg) && msg.includes('readme.md') && msg.includes('Read on the phone') && msg.includes('bfb-docs comments reply'),
    `Send hands the thread to the agent with how to reply: ${JSON.stringify(msg.slice(0, 160))}`);
  // The editor's format buttons have a row of their own, most of them in sight at once.
  await page.goto(`${BASE}${fixture}/jump.md`, { waitUntil: 'load' });
  await page.waitForSelector('.bfb-fan-row button');
  await fan('Edit');
  await page.waitForSelector('#fe-fe-bar .fe-ed-tools', { timeout: 8000 });
  const inSight = await page.$$eval('#fe-fe-bar .fe-ed-tools .btn', l => l.filter(b => { const r = b.getBoundingClientRect(); return r.width && r.left >= 0 && r.right <= 390; }).length);
  const doneShows = await page.$eval('#fe-fe-bar [data-act="done"]', b => b.getBoundingClientRect().right <= 390);
  check(inSight >= 8 && doneShows, `the editor shows its buttons in a row under Done: ${inSight} in sight`);
  check(!errors.length, `no page errors: ${errors.join(' | ') || 'none'}`);
} finally {
  console.log(results.join('\n'));
  await browser.close();
  server.kill();
}
