// A decision page studied and answered on a phone, by touch alone: from the
// list into a question's pictures, looking at options without choosing, notes
// about the question, an option and the page, and Submit. The phone here is one
// whose browser lays the page out taller than what shows, as Chrome on Android
// does behind its bottom bar, since that is where the foot of a page goes missing.
//
//   node e2e/dp-web-phone-walk.mjs      (BFB_THEME=light for the light theme)
import http from 'node:http';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import puppeteer from 'puppeteer-core';
import { findChrome, BUN, COMPOSER, SHOTS, THEME } from './harness.mjs';

const ROOT = resolve(new URL('..', import.meta.url).pathname), HIDDEN = 96, TALL = 820;
const results = [], sleep = ms => new Promise(r => setTimeout(r, ms));
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const page = mkdtempSync(join(tmpdir(), 'bfb-dpphone-'));
const shots = o => ['home', 'chat'].flatMap(s => ['light', 'dark'].map(t => `${o}-${s}-${t}.svg`));
writeFileSync(join(page, 'config.json'), JSON.stringify({
  title: 'Phone page', copyHeader: 'phone rulings', intro: 'Pick a look.',
  decisions: [
    { id: 'D1', question: 'Which way of reading?', options: [{ code: 'a', label: 'Deck: one at a time', rec: true, images: shots('deck') }, { code: 'b', label: 'Scroll: one long list', images: shots('scroll') }] },
    { id: 'D2', question: 'Ship when?', options: [{ code: 'a', label: 'Today', rec: true }, { code: 'b', label: 'Friday' }] },
  ],
}));
for (const f of [...shots('deck'), ...shots('scroll')]) writeFileSync(join(page, f), `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="${f.includes('light') ? '#eee' : '#234'}"/><text x="60" y="160" font-size="90" fill="#888">${f}</text></svg>`);

const server = http.createServer((req, res) => {
  let body = '';
  req.on('data', c => { body += c; });
  req.on('end', () => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname), name = p.replace('/dp/phone/', '');
    const say = (status, out, type = 'application/json') => { res.writeHead(status, { 'content-type': type }); res.end(typeof out === 'string' || Buffer.isBuffer(out) ? out : JSON.stringify(out)); };
    if (p === '/dp-assets/dp-web.js') return say(200, readFileSync(join(ROOT, 'assets/dp-web/dp-web.js')), 'text/javascript');
    if (p === '/dp/phone/') return say(200, readFileSync(join(ROOT, 'assets/dp-web/index.html')), 'text/html; charset=utf-8');
    if (p.startsWith('/dp/phone/') && existsSync(join(page, name))) return say(200, readFileSync(join(page, name)), name.endsWith('.svg') ? 'image/svg+xml' : 'application/json');
    if (p === '/api/dp-compose/phone') { const r = spawnSync(BUN, [COMPOSER, 'compose', join(page, 'config.json')], { input: JSON.stringify(JSON.parse(body).state ?? null), encoding: 'utf8' }); return say(r.status === 0 ? 200 : 500, { answer: r.stdout.trimEnd() }); }
    if (p === '/api/dp-submit/phone') { writeFileSync(join(page, '.answer.json'), JSON.stringify({ answer: JSON.parse(body).answer, submitted_at: 1 })); return say(200, { ok: true, slug: 'phone', routed: null }); }
    if (p === '/api/dp-seen/phone') return say(200, { ok: true });
    say(404, { error: 'not served' });
  });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));

const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--no-first-run', '--disable-gpu'] });
try {
  const tab = await browser.newPage(), errors = [];
  tab.on('pageerror', e => errors.push(e.message));
  const phone = height => tab.setViewport({ width: 390, height, isMobile: true, hasTouch: true });
  await phone(TALL);
  await tab.evaluateOnNewDocument((t, hidden) => {
    localStorage.setItem('kanban-theme', t);
    Object.defineProperty(window.visualViewport, 'height', { get: () => window.innerHeight - hidden });
  }, THEME, HIDDEN);
  await tab.goto(`http://127.0.0.1:${server.address().port}/dp/phone/`, { waitUntil: 'load' });
  await tab.waitForSelector('#fe-dp[data-desk="home"]', { timeout: 8000 });
  await sleep(400);
  const shot = n => tab.screenshot({ path: join(SHOTS, `dp-phone-${n}${THEME === 'light' ? '-light' : ''}.png`) });
  const tap = async s => { await tab.tap(s); await sleep(300); };
  const picked = () => tab.$eval('.fe-dp-card[data-id="D1"] .fe-dp-opt input:checked', i => i.value);
  const note = () => tab.$eval('.fe-dp-card[data-id="D1"] textarea[data-note]', t => t.value);
  const showing = () => tab.$eval('.fe-desk-strip', s => s.children[Math.round(s.scrollLeft / s.clientWidth)].dataset.src.split('/').pop());
  // Every control on screen that lies past what shows, or is too small for a thumb.
  const outOfReach = () => tab.evaluate(() => {
    const seen = window.visualViewport.height, bad = [];
    for (const b of document.querySelectorAll('.fe-desk-foot :is(button,textarea), .fe-desk-top button, .fe-desk-cap button')) {
      const r = b.getBoundingClientRect(), name = b.dataset.desk ?? b.textContent.trim();
      if (!r.width) continue;
      if (r.bottom > seen + 1 || r.top < 0) bad.push(`${name} ends at ${Math.round(r.bottom)} of ${seen}`);
      if (r.height < 43 || r.width < 43) bad.push(`${name} is ${Math.round(r.width)}x${Math.round(r.height)}`);
    }
    return bad;
  });
  const reach = async where => { const bad = await outOfReach(); check(!bad.length, `${where}: every control shows above the browser's bar and fits a thumb: ${JSON.stringify(bad)}`); };

  await reach('the list'); await shot('list');
  const first_ = await tab.evaluate(() => { const t = document.querySelector('.fe-desk-tile').getBoundingClientRect(), i = document.querySelector('.fe-desk-thumb').getBoundingClientRect(); return { picture: Math.round(i.top), seen: window.visualViewport.height, tiles: document.querySelectorAll('.fe-desk-tile').length, next: t.right < innerWidth }; });
  check(first_.tiles === 2 && first_.next && first_.picture < first_.seen / 2, `the first question's pictures start in the upper half, and the next option shows at the edge: ${JSON.stringify(first_)}`);
  const edge = await tab.evaluate(() => { const t = document.querySelectorAll('.fe-desk-tile')[1].getBoundingClientRect(); return { x: innerWidth - 8, y: t.bottom - 30 }; });
  await tab.touchscreen.tap(edge.x, edge.y); await sleep(500);
  check(await picked() === 'a' && await tab.$eval('#fe-dp', b => b.dataset.desk) === 'home', 'a tap on the sliver of the next option brings it into view and chooses nothing');
  await tap('[data-choose="b"]');
  check(await picked() === 'b' && await tab.$eval('[data-to-tile="b"]', b => b.hasAttribute('data-chosen')), 'a tile chooses its option, and its number says so');
  await tap('[data-to-tile="a"]'); await sleep(400); await tap('[data-choose="a"]');
  await tap('.fe-desk-more'); await shot('tools');
  check(await tab.$$eval('.fe-ctx-item', l => l.filter(x => x.getBoundingClientRect().height >= 43).length) >= 6, 'the page\'s tools wait behind one button, each a row a thumb can hit');
  await tab.keyboard.press('Escape'); await sleep(200);
  await tap('.fe-dp-card[data-id="D1"] .fe-desk-thumb');
  check(await tab.$eval('#fe-dp', b => b.dataset.desk === 'card' && b.hasAttribute('data-pics')), 'a tap on a picture in the list opens its question');
  await reach('a question'); await shot('question');
  const room = await tab.evaluate(() => document.querySelector('.fe-desk-stage').getBoundingClientRect().height / window.visualViewport.height);
  check(room >= .4, `the pictures get at least two fifths of what shows: ${room.toFixed(2)}`);

  const first = await showing();
  await tap('[data-look="b"]');
  check(await showing() === first.replace('deck', 'scroll') && await picked() === 'a', `looking at another option swaps the same screen and chooses nothing: ${await showing()}, still ${await picked()}`);
  await tap('.fe-desk-screens [data-screen="1"]'); await sleep(500);
  await tap(`[data-tone-pick="${THEME === 'light' ? 'dark' : 'light'}"]`);
  const other = await showing();
  // A swipe past the last picture goes on to the next option.
  // The row at rest: on a busy Mac a swipe takes longer to settle, and the next one must not start before.
  const still = async () => { for (let was = -1, same = 0, i = 0; same < 4 && i < 60; i++) { await sleep(100); const at = await tab.$eval('.fe-desk-strip', s => s.scrollLeft); same = at === was ? same + 1 : 0; was = at; } };
  const flick = async dx => { await tab.touchscreen.touchStart(200, 300); for (let i = 1; i <= 6; i++) { await tab.touchscreen.touchMove(200 + dx * i / 6, 300); await sleep(16); } await tab.touchscreen.touchEnd(); await still(); };
  await flick(260); await flick(260);
  const went = await showing(), chosen = await picked();
  check(went.startsWith('deck') && chosen === 'a', `a swipe before the first picture goes to the option before: ${went}`);
  await tap('[data-look="b"]'); await tap('.fe-desk-screens [data-screen="1"]'); await sleep(400);
  await tap('[data-look="a"]');
  check(/^scroll-chat/.test(other) && await showing() === other.replace('scroll', 'deck'), `the screen and the theme stay while options are flipped: ${other}, ${await showing()}`);
  await tap('[data-look="b"]');
  await tap('[data-desk="choose"]');
  check(await picked() === 'b', 'Choose picks the option in view');
  // A picture is read up close, and the other option is then read at the same spot.
  const close = () => tab.evaluate(() => { const s = document.querySelector('.fe-desk-strip'), at = s.children[Math.round(s.scrollLeft / s.clientWidth)].firstElementChild; return at.style.transform; });
  const mid = await tab.$eval('.fe-desk-strip', s => { const r = s.getBoundingClientRect(); return { x: r.x + r.width * .7, y: r.y + r.height / 2 }; });
  const twice = async () => { await tab.touchscreen.tap(mid.x, mid.y); await sleep(60); await tab.touchscreen.tap(mid.x, mid.y); await sleep(400); };
  await twice();
  const near = await close();
  await tap('[data-look="a"]');
  check(/scale\(([2-9]|1\.[5-9])/.test(near) && await close() === near, `a double tap goes close, and flipping the option keeps the spot: ${near}, ${await close()}`);
  await shot('close');
  await tab.touchscreen.touchStart(mid.x, mid.y); for (let i = 1; i <= 6; i++) await tab.touchscreen.touchMove(mid.x - i * 12, mid.y); await tab.touchscreen.touchEnd(); await sleep(500);
  check(await close() !== near && (await showing()).startsWith('deck-chat'), `a finger moves the close picture and not the row: ${await close()}`);
  await twice();
  check(/scale\(1\)/.test(await close()), `a second double tap shows the whole picture: ${await close()}`);
  await twice();
  await tab.evaluate(() => history.back()); await sleep(400);
  check(/scale\(1\)/.test(await close()) && await tab.$eval('#fe-dp', b => b.dataset.desk) === 'card', `Back shows the whole picture and stays on the question: ${await close()}`);
  await tap('[data-look="b"]');
  const fills = async () => { await tap('.fe-desk-slide'); await sleep(350); };
  await fills();
  await reach('a picture filling the page');
  await tap('[data-desk="full"]');

  // Back comes out of the picture, then out of the question, and never leaves the page.
  await fills();
  const back = async () => { await tab.evaluate(() => history.back()); await sleep(300); return tab.$eval('#fe-dp', b => `${b.dataset.desk}${b.dataset.full === undefined ? '' : ' full'}`); };
  const backs = [await back(), await back()];
  check(backs.join() === 'card,home', `Back leaves the full picture, then the question: ${backs}`);
  await tap('.fe-dp-card[data-id="D1"] .fe-desk-thumb');
  await tap('[data-look="b"]');
  await tab.setViewport({ width: 820, height: 390, isMobile: true, hasTouch: true }); await sleep(400);
  await reach('the phone on its side'); await shot('side');
  const inRow = await tab.evaluate(() => { const row = document.querySelector('.fe-desk-opts'), on = row.querySelector('[aria-pressed="true"]'); return on.offsetParent === row; });
  check(inRow, 'on its side, the option in view is found in its own row, so the row scrolls to it');
  await phone(TALL); await sleep(400);

  await tap('.fe-desk-note');
  await tab.keyboard.type('Keep both'); await tab.keyboard.press('Enter');
  await tap('[data-about="Deck"]');
  const seenDeck = (await showing()).startsWith('deck');
  await tap('[data-about="Scroll"]');
  check(seenDeck && (await showing()).startsWith('scroll') && await picked() === 'b', 'naming what a note is about brings up its picture and chooses nothing');
  await tab.keyboard.type('Easier to compare'); await tab.keyboard.press('Enter');
  check(await note() === 'Keep both\nScroll: Easier to compare', `notes say what they are about: ${JSON.stringify(await note())}`);
  await phone(507); await sleep(400);   // what a real phone shows above its keyboard
  check(await tab.$eval('html', () => !!document.querySelector('[data-typing]')) && !await tab.$eval('.fe-desk-top', t => t.checkVisibility()), 'with the keyboard up, the tabs give their room to the picture');
  await reach('writing with the keyboard up'); await shot('writing');
  const left = await tab.evaluate(() => document.querySelector('.fe-desk-stage').getBoundingClientRect().height / window.visualViewport.height);
  check(left >= .4, `the picture keeps at least two fifths of what shows beside the keyboard: ${left.toFixed(2)}`);
  check(await tab.$$eval('.fe-desk-points li', l => l.filter(x => x.checkVisibility()).length) === 1, 'with an option named, only its own notes show');
  await tap('[data-scope="question"]');
  const grabs = await tab.$$eval('.fe-desk-grab', l => l.map(g => { const r = g.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }));
  await tab.touchscreen.touchStart(grabs[1].x, grabs[1].y);
  for (let i = 1; i <= 6; i++) await tab.touchscreen.touchMove(grabs[1].x, grabs[1].y - i * 12);
  await tab.touchscreen.touchEnd(); await sleep(200);
  check(await note() === 'Scroll: Easier to compare\nKeep both', `a note dragged up goes first: ${JSON.stringify(await note())}`);
  await tap('.fe-desk-points li:last-child .fe-desk-point');
  await tab.keyboard.type(' ways'); await tab.keyboard.press('Enter'); await sleep(200);
  check(await note() === 'Scroll: Easier to compare\nKeep both ways', `a tapped note can be changed: ${JSON.stringify(await note())}`);
  await tap('[data-scope="page"]');
  await tab.keyboard.type('Good page');
  // On its side a phone shows one row above its keyboard, and the box is that row.
  await tab.setViewport({ width: 820, height: 390, isMobile: true, hasTouch: true }); await sleep(300);
  await tab.setViewport({ width: 820, height: 82 + HIDDEN, isMobile: true, hasTouch: true }); await sleep(400);
  const slim = await tab.evaluate(() => { const r = document.querySelector('.fe-desk-write textarea').getBoundingClientRect(), d = document.querySelector('.fe-desk-notes header [data-desk="note"]').getBoundingClientRect(); return { top: Math.round(r.top), foot: Math.round(r.bottom), wide: Math.round(r.width), done: Math.round(d.bottom) }; });
  check(slim.top >= 0 && slim.foot <= 82 && slim.done <= 82 && slim.wide >= 240, `on its side with the keyboard up, the whole box and Done show: ${JSON.stringify(slim)}`);
  await phone(507); await sleep(400);
  await tap('.fe-desk-notes header [data-desk="note"]');
  await phone(TALL); await sleep(400);
  check(await tab.$eval('#fe-dp-endnotes', t => t.value) === 'Good page', 'a note on the whole page is kept, typed but never added');

  await tap('[data-desk="next"]');
  check(await tab.$eval('.fe-dp-card.current', c => c.dataset.id) === 'D2', 'Next goes to the next question');
  await reach('a question with no pictures');
  await tab.evaluate(() => { const b = document.querySelector('[data-desk="next"]'); b.click(); b.click(); });
  await sleep(250);
  await tab.evaluate(() => document.querySelector('[data-desk="next"]').click());
  await sleep(300);
  check(await tab.$eval('#fe-dp', b => b.dataset.desk) === 'home' && !await tab.$('.fe-yesno'), 'a second tap where Next was does not start to send');
  await sleep(700);
  await tab.keyboard.press('s'); await sleep(400);
  const keyed = !!await tab.$('.fe-yesno'), here = tab.url();
  await tab.evaluate(() => history.back()); await sleep(400);
  check(keyed && !await tab.$('.fe-yesno') && tab.url() === here && !existsSync(join(page, '.answer.json')), 'the key for Submit asks first, and Back answers no and stays on the page');
  await tap('[data-desk="next"]');
  const asked = await tab.$eval('#fe-yesno-n', n => n.textContent);
  check(asked === 'D1 Scroll, D2 Today, 2 notes' && !existsSync(join(page, '.answer.json')), `Submit first says what would go: ${asked}`);
  await tap('.fe-yesno [data-a="yes"]');
  for (let i = 0; i < 50 && !existsSync(join(page, '.answer.json')); i++) await sleep(100);
  const sent = existsSync(join(page, '.answer.json')) ? JSON.parse(readFileSync(join(page, '.answer.json'), 'utf8')).answer : '';
  check(/D1b/.test(sent) && /D2a/.test(sent) && ['Scroll: Easier to compare', 'Keep both ways', 'Good page'].every(t => sent.includes(t)), `Submit sends the picks and every note: ${JSON.stringify(sent)}`);
  await phone(TALL); await tab.setViewport({ width: 1200, height: 820 }); await sleep(400);
  check(await tab.$eval('#fe-dp', b => b.dataset.desk === undefined), 'a big screen keeps its own layout');
  check(!errors.length, `no errors on the page: ${JSON.stringify(errors)}`);
} finally {
  console.log(results.join('\n'));
  await browser.close();
  server.close();
  rmSync(page, { recursive: true, force: true });
}
