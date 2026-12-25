// Comments on a web page: in the folder preview and on the page opened alone.
// Words, a picture, words inside a closed section and words a script drew each
// take a comment, keep their place when the file changes, and reach an agent
// with what it needs, a picture included.
//
//   node e2e/page-comments-walk.mjs      (BFB_THEME=light for the light theme)
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { launch, shot, applyTheme, findChrome } from './harness.mjs';

const CLI = resolve(new URL('..', import.meta.url).pathname, 'native', 'bfb_docs.py');
const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (f, ms = 8000) => { const end = Date.now() + ms; for (;;) { const v = await f().catch(() => null); if (v || Date.now() > end) return v; await sleep(120); } };
const PAGE = lead => `<!doctype html><html><head><title>Tides</title><style>body{font:16px/1.6 system-ui;margin:40px;max-width:640px}.gap{height:900px}</style></head><body>
<h1>Tides &amp; berths</h1>${lead}
<p>The north gate opens at <b>six</b>&nbsp;in the morning.</p>
<p>The south gate opens at noon, after the crane.</p>
<svg id="map" role="img" aria-label="Berth map" width="300" height="160"><rect width="300" height="160" fill="#8fb7d8"/><circle cx="220" cy="80" r="24" fill="#23527c"/></svg>
<details><summary>Fees</summary><p id="fee">Long stays cost less than short ones.</p></details>
<p id="drawn"></p><div class="gap"></div><p>The end of the page.</p>
<script>document.getElementById('drawn').textContent = 'Drawn ' + 'by the script today.';</script></body></html>`;

const h = await launch();
const env = { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('CLAUDE_') && !k.startsWith('BFB_'))), BFB_DOCS_HOME: h.docsHome, BFB_CHROME: findChrome() };
const cli = (...a) => spawnSync('python3', [CLI, ...a], { env, encoding: 'utf8' });
try {
  const file = join(h.fixture, 'tides.html');
  writeFileSync(file, PAGE(''));
  const md = join(h.fixture, 'berths.md');
  writeFileSync(md, '# Berths\n\nThe east berth takes the long boats.\n');
  // A real picture to comment on, drawn by the browser itself.
  const quay = join(h.fixture, 'quay.png');
  const painter = await h.browser.newPage();
  await painter.setViewport({ width: 600, height: 400 });
  await painter.setContent('<body style="margin:0"><div style="width:600px;height:400px;background:linear-gradient(135deg,#2b6f9e,#d9a441)"></div></body>');
  await painter.screenshot({ path: quay });
  await painter.close();
  await h.store.edit('bfb-settings-v1', s => ({ ...s, editableFolders: [h.fixture] }));
  const saved = () => JSON.parse(readFileSync(file + '.bfb.json', 'utf8')).comments.threads;
  const page = await h.open();
  await applyTheme(page);
  await page.evaluate(() => [...document.querySelectorAll('#fe-tbody a')].find(a => a.textContent.includes('tides.html')).click());
  const frameOf = async () => (await (await page.waitForSelector('iframe.fe-ql-html', { timeout: 8000 })).contentFrame());
  let frame = await frameOf();
  await frame.waitForSelector('#map');
  check(!!await until(() => frame.$('bfb-page-marks')), 'a web page in the preview can take comments');

  // What the page side shows, read through its open shadow root.
  const marks = f => f.evaluate(() => { const r = document.querySelector('bfb-page-marks')?.shadowRoot; return { add: !!r && !r.querySelector('.add').hidden, pins: r ? [...r.querySelectorAll('.pin')].filter(p => !p.hidden).length : 0, picking: document.documentElement.hasAttribute('data-bfb-picking'), lit: ['bfb-pm', 'bfb-pm-on'].reduce((n, k) => n + (CSS.highlights.get(k)?.size ?? 0), 0) }; });
  const select = (f, sel, words) => f.evaluate((sel, words) => {
    const walk = document.createTreeWalker(document.querySelector(sel), NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) { const i = walk.currentNode.data.indexOf(words); if (i >= 0) { const r = document.createRange(); r.setStart(walk.currentNode, i); r.setEnd(walk.currentNode, i + words.length); getSelection().removeAllRanges(); getSelection().addRange(r); return true; } }
    return false;
  }, sel, words);
  const pressAdd = async f => { await until(async () => (await marks(f)).add); await f.evaluate(() => document.querySelector('bfb-page-marks').shadowRoot.querySelector('.add').click()); };
  const write = async (p, text) => {
    await p.waitForSelector('textarea[data-for="new"]', { timeout: 6000 });
    const quote = await p.$eval('.fe-cm-new .fe-cm-q', q => q.textContent);
    await p.focus('textarea[data-for="new"]'); await p.keyboard.type(text);
    await p.click('.fe-cm-new [data-a="post"]');
    await p.waitForFunction(() => !document.querySelector('.fe-cm-new'), { timeout: 8000 });
    return quote;
  };

  // Words. The same words stand in two places; the one selected is the one kept.
  await select(frame, 'p:nth-of-type(2)', 'gate opens at');
  await pressAdd(frame);
  check(await write(page, 'Is noon still right?') === 'gate opens at', 'the comment quotes the words selected');
  let t = saved()[0];
  check(t.anchor.exact === 'gate opens at' && t.anchor.line === readFileSync(file, 'utf8').split('\n').findIndex(l => l.includes('south gate')) + 1, `it holds on to the right line of the file: ${t.anchor.line}`);
  check(!!await until(async () => (await marks(frame)).lit === 1), 'the words are tinted on the page');
  check(await page.$eval('#fe-ql-cm .fe-cm-btn-n', n => n.textContent) === '1', 'the button in the bar counts it');

  // Esc or the same button ends picking, and the preview stays open.
  // Lit means drawn in the accent, with the pointer still on it: the hover colour once hid it while the attribute was right.
  const inAccent = b => { const t = document.createElement('i'); t.style.color = 'var(--ac)'; b.append(t); const ac = getComputedStyle(t).color; t.remove(); return b.getAttribute('aria-pressed') === 'true' && getComputedStyle(b.querySelector('svg')).color === ac; };
  const lit = () => page.$eval('[data-cm-do="pick"]', inAccent);
  await page.click('[data-cm-do="pick"]');
  check(!!await until(async () => (await marks(frame)).picking && lit()), 'Pick asks for a spot, and its button is lit');
  await page.keyboard.press('Escape');
  check(!!await until(async () => !(await marks(frame)).picking && !(await lit())) && await page.$eval('#fe-qlook', o => o.style.display !== 'none'), 'Esc ends picking and leaves the preview open');
  await page.click('[data-cm-do="pick"]'); await until(lit);
  await page.click('[data-cm-do="pick"]');
  check(!!await until(async () => !(await marks(frame)).picking && !(await lit())), 'and so does pressing Pick again');

  // A picture: pick, press, and a pin stands there.
  await page.click('[data-cm-do="pick"]');
  await until(async () => (await marks(frame)).picking);
  const spot = await (await frame.$('#map')).boundingBox();
  await page.mouse.move(spot.x + 200, spot.y + 70); await page.mouse.move(spot.x + 220, spot.y + 80);
  await shot(page, 'page-comments-pick');
  await page.mouse.click(spot.x + 220, spot.y + 80);
  check(await write(page, 'Move this buoy') === 'Berth map', 'a picture is named by its label');
  t = saved().find(x => x.anchor.spot?.kind === 'el');
  check(t?.anchor.exact.startsWith('<svg') && Math.abs(t.anchor.spot.fx - 220 / 300) < .02, `its place in the file and on the picture are kept: ${JSON.stringify(t?.anchor.spot)}`);
  check(!!await until(async () => (await marks(frame)).pins === 1), 'a pin marks it');

  // Inside a closed section, and words only a script draws.
  await frame.evaluate(() => { document.querySelector('details').open = true; });
  await select(frame, '#fee', 'Long stays'); await pressAdd(frame); await write(page, 'How long is long?');
  await select(frame, '#drawn', 'by the script'); await pressAdd(frame); await write(page, 'Say which day');
  const drawn = saved().find(x => x.anchor.spot?.text === 'by the script');
  check(drawn && !drawn.anchor.exact && !!drawn.anchor.spot.quote, 'words a script drew are kept by what the page says');
  await frame.evaluate(() => { document.querySelector('details').open = false; });
  check(!!await until(() => page.evaluate(() => [...document.querySelectorAll('.fe-cm-th')].some(c => c.textContent.includes('Long stays') && c.textContent.includes('Hidden on the page')))), 'a comment in a closed section says it is hidden');
  await page.evaluate(() => [...document.querySelectorAll('.fe-cm-th')].find(c => c.textContent.includes('Long stays')).click());
  check(!!await until(() => frame.evaluate(() => document.querySelector('details').open)), 'opening that comment opens the section');
  await sleep(500);
  await shot(page, 'page-comments-preview');

  // The file changes on disk: the page shows it, the marks follow, the reader stays put.
  await frame.evaluate(() => scrollTo(0, 420)); await sleep(500);
  writeFileSync(file, PAGE('\n<p>A new line at the top.</p>'));
  await until(async () => { frame = await frameOf(); return frame.evaluate(() => document.body.textContent.includes('A new line at the top')); }, 12000);
  check(!!await until(async () => { const m = await marks(frame); return m.lit >= 2 && m.pins === 1; }), `after an edit the page reloads and every mark is back: ${JSON.stringify(await marks(frame))}`);
  check(!!await until(() => frame.evaluate(() => scrollY > 300)), 'and it is still scrolled where it was');

  // The agent's side.
  const el = saved().find(x => x.anchor.spot?.kind === 'el').id;
  const told = cli('comments', 'show', file, el).stdout;
  check(/Element: <svg>/.test(told) && /Berth map/.test(told), `an agent is told which element: ${JSON.stringify(told.split('\n').slice(0, 4))}`);
  const pic = cli('--json', 'comments', 'picture', file, el);
  const made = pic.status === 0 ? JSON.parse(pic.stdout) : null;
  check(made?.found && existsSync(made.picture) && statSync(made.picture).size > 2000, `and can have a picture of the spot: ${pic.stdout.trim()}${pic.stderr.trim().slice(-200)}`);

  // Markdown opened from a row takes comments in the preview too, on the drawn words.


  await page.evaluate(() => [...document.querySelectorAll('#fe-tbody a')].find(a => a.textContent.includes('berths.md')).click());
  await page.waitForFunction(() => document.querySelector('#fe-ql-body .fe-md')?.textContent.includes('east berth'), { timeout: 8000 });
  check(await until(() => page.$eval('#fe-ql-cm', b => !b.hidden)), 'a Markdown file in the preview has the Comments button');
  await page.evaluate(() => {
    const walk = document.createTreeWalker(document.querySelector('#fe-ql-body .fe-md'), NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) { const i = walk.currentNode.data.indexOf('long boats'); if (i >= 0) { const r = document.createRange(); r.setStart(walk.currentNode, i); r.setEnd(walk.currentNode, i + 10); getSelection().removeAllRanges(); getSelection().addRange(r); return; } }
  });
  await page.click('[data-cm-do="pick"]');
  check(await write(page, 'Which boats?') === 'long boats', 'it quotes the words selected in the preview');
  const mdThreads = () => JSON.parse(readFileSync(md + '.bfb.json', 'utf8')).comments.threads;
  check(mdThreads()[0]?.anchor.exact === 'long boats', 'and keeps them in the file beside it');
  check(!!await until(() => page.evaluate(() => (CSS.highlights.get('bfb-cm')?.size ?? 0) + (CSS.highlights.get('bfb-cm-on')?.size ?? 0) >= 1)), 'the words are tinted in the preview');
  await shot(page, 'page-comments-md-preview');

  // A picture: drag a box on it to comment there, and a point an agent adds shows beside it.
  await page.evaluate(() => [...document.querySelectorAll('#fe-tbody a')].find(a => a.textContent.includes('quay.png')).click());
  await page.waitForFunction(() => document.querySelector('#fe-ql-body .fe-ql-imgsizer img')?.naturalWidth > 0, { timeout: 8000 });
  check(await until(() => page.$eval('#fe-ql-cm', b => !b.hidden)), 'a picture in the preview has the Comments button');
  await page.click('[data-cm-do="pick"]');
  const area = await (await page.$('#fe-ql-body .fe-ql-imgsizer')).boundingBox();
  await page.mouse.move(area.x + area.width * .25, area.y + area.height * .25);
  await page.mouse.down();
  await page.mouse.move(area.x + area.width * .45, area.y + area.height * .4, { steps: 4 });
  await page.mouse.move(area.x + area.width * .6, area.y + area.height * .55, { steps: 4 });
  await page.mouse.up();
  check(await write(page, 'Crop this corner') === 'Box on the picture', 'dragging on a picture makes a box to comment on');
  const picThreads = () => JSON.parse(readFileSync(quay + '.bfb.json', 'utf8')).comments.threads;
  const boxSpot = picThreads()[0]?.anchor.spot ?? {};
  check(Math.abs(boxSpot.fx - .25) < .03 && Math.abs(boxSpot.fy - .25) < .03 && Math.abs(boxSpot.fw - .35) < .03 && Math.abs(boxSpot.fh - .3) < .03,
    `the box is kept as fractions of the picture: ${JSON.stringify(boxSpot)}`);
  cli('comments', 'new', quay, '--at', '80,20', 'The light is off here');
  const drawnMarks = () => page.$$eval('#fe-ql-body .fe-cm-pic [data-id]', ms => ms.map(m => ({ pin: m.classList.contains('pin'), look: m.dataset.look })));
  const both = await until(async () => { const m = await drawnMarks(); return m.length === 2 && m; }, 12000);
  check(both && both.some(m => !m.pin) && both.some(m => m.pin), `the box and an agent's point are drawn on the picture: ${JSON.stringify(both || await drawnMarks())}`);
  await shot(page, 'page-comments-picture');

  // The page opened on its own.
  const alone = await h.browser.newPage();
  alone.on('pageerror', e => check(false, `page error: ${e.message}`));
  await alone.setViewport({ width: 1200, height: 800 });
  await alone.goto('file://' + file, { waitUntil: 'load' });
  const corner = () => alone.evaluate(() => { const b = document.querySelector('bfb-page-bar')?.shadowRoot.querySelector('button'); return b && { n: b.textContent.trim(), shown: b.style.display !== 'none' }; });
  check((await until(async () => (await corner())?.n === '4' && corner()))?.shown, `opened alone, the page has a button with its count: ${JSON.stringify(await corner())}`);
  await shot(alone, 'page-comments-corner');
  await alone.evaluate(() => document.querySelector('bfb-page-bar').shadowRoot.querySelector('button').click());
  const panel = await until(async () => alone.frames().find(f => f.url().includes('page-comments.html')));
  check(!!panel && !!await until(() => panel.$('.fe-cm-th')), 'the button opens the comments over the page');
  check(panel && await panel.$$eval('.fe-cm-th', c => c.length) === 4 && !!await until(async () => (await marks(alone)).pins === 1), 'with every thread, and the marks on the page');
  await select(alone, 'h1', 'Tides'); await pressAdd(alone);
  await panel.waitForSelector('textarea[data-for="new"]', { timeout: 6000 });
  await panel.type('textarea[data-for="new"]', 'Good title');
  await panel.click('.fe-cm-new [data-a="post"]');
  check(!!await until(async () => saved().length === 5), 'a comment can be made there too');
  await sleep(600);
  await shot(alone, 'page-comments-alone');
  // A picture in a reply shows here too, though this panel is a page of the extension, where a bare path means nothing.
  await panel.evaluate(b64 => {
    const dt = new DataTransfer();
    dt.items.add(new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], 'quay.png', { type: 'image/png' }));
    document.querySelector('.fe-cm-th.on > .fe-cm-box textarea').dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  }, readFileSync(quay).toString('base64'));
  await until(() => panel.$eval('.fe-cm-th.on > .fe-cm-box textarea', a => a.value === '[picture 1]'));
  await panel.click('.fe-cm-th.on > .fe-cm-tools [data-a="reply"]');
  check(!!await until(() => panel.evaluate(() => [...document.querySelectorAll('.fe-cm-tx img')].some(i => i.naturalWidth === 600))), 'a reply there takes a picture and shows it');
  await shot(alone, 'page-comments-reply-picture');
  // Picking ends with Esc or its own button, and the panel stays.
  const open = () => alone.frames().includes(panel);
  const armed = () => panel.$eval('#fe-cmp-add', inAccent);
  await panel.click('#fe-cmp-add');
  check(!!await until(async () => (await marks(alone)).picking && armed()), 'the panel asks for a spot, and its button is lit');
  await alone.mouse.move(300, 300); await sleep(200);
  await alone.mouse.move(600, 700); await sleep(200);   // over the page itself, whose outline runs under the panel
  await shot(alone, 'page-comments-armed');
  const layer = sel => alone.evaluate(sel => { const [host, part] = sel; return Number(getComputedStyle(document.querySelector(host).shadowRoot.querySelector(part)).zIndex); }, sel);
  check(await layer(['bfb-page-bar', 'aside']) > await layer(['bfb-page-marks', '.box']), 'the outline never covers the panel');
  await alone.keyboard.press('Escape'); await sleep(300);
  check(open() && !(await marks(alone)).picking && !(await armed()), 'Esc in the panel ends picking and leaves the panel open');
  await panel.click('#fe-cmp-add'); await until(armed);
  await panel.click('#fe-cmp-add'); await sleep(300);
  check(open() && !(await marks(alone)).picking && !(await armed()), 'pressing the button again ends it too');

  await panel.click('.fe-cm-th'); await panel.click('.fe-cm-th.on textarea[data-for]');
  await panel.click('#fe-cmp-add'); await until(armed); await panel.focus('.fe-cm-th.on textarea[data-for]');
  await alone.keyboard.press('Escape'); await sleep(300);
  check(open() && !(await armed()) && await panel.$('.fe-cm-th.on') !== null, 'with the caret in a reply, Esc still ends picking first and keeps the thread open');
  // The panel is carried by its header, sized from its corner, and remembered.
  const at = () => alone.evaluate(() => { const r = document.querySelector('bfb-page-bar').shadowRoot.querySelector('aside').getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; });
  const drag = async (x, y, dx, dy) => { await alone.mouse.move(x, y); await alone.mouse.down(); await alone.mouse.move(x + dx / 2, y + dy / 2, { steps: 5 }); await alone.mouse.move(x + dx, y + dy, { steps: 5 }); await alone.mouse.up(); await sleep(250); };
  const was = await at();
  await drag(was.x + 60, was.y + 20, -400, 120);
  const put = await at();
  check(Math.abs(put.x - was.x + 400) < 3 && Math.abs(put.y - was.y - 120) < 3 && put.h < was.h, `the header carries the panel: ${JSON.stringify([was, put])}`);
  await drag(put.x + 7, put.y + put.h - 7, -80, 90);
  const big = await at();
  check(Math.abs(big.w - put.w - 80) < 3 && Math.abs(big.h - put.h - 90) < 3 && Math.abs(big.x + big.w - put.x - put.w) < 3, `its corner sizes it, from the right edge: ${JSON.stringify(big)}`);
  await shot(alone, 'page-comments-moved');
  await panel.click('#fe-cmp-add'); await until(armed);
  await alone.mouse.click(big.x + 60, big.y + 20); await sleep(300);
  check(await panel.$('.fe-cm-new') === null && (await marks(alone)).picking, 'a press on its header while picking is not taken for a spot');
  await panel.click('#fe-cmp-add');
  await alone.reload({ waitUntil: 'load' });
  await until(async () => (await corner())?.shown);
  await alone.evaluate(() => document.querySelector('bfb-page-bar').shadowRoot.querySelector('button').click());
  const again = await until(async () => alone.frames().find(f => f.url().includes('page-comments.html')));
  await again.waitForSelector('#fe-cmp-dock:not([hidden])', { timeout: 6000 });
  check(JSON.stringify(await at()) === JSON.stringify(big), `opened again, it is where it was left: ${JSON.stringify(await at())}`);
  await again.click('#fe-cmp-dock'); await sleep(300);
  check(JSON.stringify(await at()) === JSON.stringify(was) && await again.$eval('#fe-cmp-dock', b => b.hidden), `and one button puts it back: ${JSON.stringify(await at())}`);
  await again.click('#fe-cmp-close');
  check(!!await until(async () => (await corner())?.shown && (await corner()).n === '5'), 'closing it brings the button back, counted again');
  await h.store.edit('bfb-settings-v1', s => ({ ...s, pageComments: false }));
  await alone.reload({ waitUntil: 'load' }); await sleep(700);
  check(await alone.$('bfb-page-bar') === null, 'Settings can turn the button off');
} catch (e) {
  check(false, `walk stopped: ${String(e.stack).split('\n').slice(0, 3).join(' | ')}`);
} finally {
  await h.close();
  console.log(results.join('\n'));
}
