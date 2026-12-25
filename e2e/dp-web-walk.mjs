// The web build of a decision page (B8), in a plain browser with no extension,
// against a stand-in for gcc's page server over a scratch folder (the live
// registry is never touched). It serves the routes gcc's server serves: the
// shell at /dp/<slug>/, the page's files, the bundle at /dp-assets/, and the
// compose, parse, submit and seen posts, composing with gcc's real composer.
// The page must load with no 404, ask only its own origin, draw with bfb's
// parts (the same classes as bfb's own render, none of decision.html's),
// answer by key, submit end to end, and switch dark and light.
//
//   node e2e/dp-web-walk.mjs      (BFB_THEME=light for the light theme)
import http from 'node:http';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir, homedir } from 'node:os';
import puppeteer from 'puppeteer-core';
import { launch, findChrome, BUN, COMPOSER, SHOTS, THEME } from './harness.mjs';

const ROOT = resolve(new URL('..', import.meta.url).pathname);
const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const scratch = mkdtempSync(join(tmpdir(), 'bfb-dpweb-'));
const SLUG = 'web-walk';
const CFG = {
  title: 'Web walk page', copyHeader: 'web rulings', origin: { project: 'bfb', session: 'walker', topic: 'layout', board: 'bfb', card: 'c7' },
  intro: 'Answer from **any** device on the tailnet.',
  decisions: [
    { id: 'D1', question: 'Which layout?', none: true, options: [{ code: 'a', label: 'Grid', rec: true, images: ['grid.svg'] }, { code: 'b', label: 'List', images: ['list.svg'] }] },
    { id: 'D2', question: 'Ship when?', none: true, options: [{ code: 'a', label: 'Today', rec: true }, { code: 'b', label: 'Friday' }] },
  ],
  sections: [{ id: 's1', title: 'Spacing', read: 'Rows are 8px apart. Plan: /Users/walker/notes/plan.md and ~/notes/b.md' }],
};
const page = join(scratch, SLUG);
mkdirSync(page);
writeFileSync(join(page, 'config.json'), JSON.stringify(CFG));
// Two pages with boxes to fill in: one whose server keeps them, and one whose server is from before there were any.
for (const slug of ['boxes', 'before']) {
  mkdirSync(join(scratch, slug));
  writeFileSync(join(scratch, slug, 'config.json'), JSON.stringify({ title: 'Boxes', storageKey: slug, captures: [{ id: 'read', title: 'Read these', accept: ['audio', 'text'], prompts: ['One boat.', 'Two boats.'] }], decisions: CFG.decisions.slice(1) }));
}
const svg = c => `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><rect width="320" height="200" fill="${c}"/></svg>`;
writeFileSync(join(page, 'grid.svg'), svg('#2a9d8f'));
writeFileSync(join(page, 'list.svg'), svg('#e9c46a'));
// Speech for the served page: the real native/hear.py over a stand-in lm that hears one line and fills one card.
const fakeLm = join(scratch, 'lm');
writeFileSync(fakeLm, `#!/usr/bin/env python3
import json, sys
a = sys.argv[1:]
if '--warm' in a: print(json.dumps({'ok': True}))
elif a[:2] == ['hear', 'form']:
    ask = json.loads(sys.stdin.read())
    print(json.dumps({'ok': True, 'fills': [{'id': 'D2', 'value': 'b'}] if ask['text'] == 'Ship on Friday.' else [], 'left': ''}))
else: print(json.dumps({'ok': True, 'text': 'Ship on Friday.'}))
`, { mode: 0o755 });
let hears = false, told = true;

// The stand-in server: gcc's routes, logging every request.
const seen = [];
const send = (res, status, body, type = 'application/json') => { res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' }); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };
const server = http.createServer((req, res) => {
  let body = '';
  req.on('data', c => { body += c; });
  req.on('end', () => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    seen.push({ method: req.method, p, origin: req.headers.origin ?? null });
    if (req.method === 'GET' && (p === '/favicon.svg' || p === '/favicon.ico')) return send(res, 200, svg('#5b9dff'), 'image/svg+xml');
    if (req.method === 'GET' && p === '/dp-assets/dp-web.js') return send(res, 200, readFileSync(join(ROOT, 'assets/dp-web/dp-web.js')), 'text/javascript');
    if (req.method === 'GET' && p === `/dp/${SLUG}/`) return send(res, 200, readFileSync(join(ROOT, 'assets/dp-web/index.html')), 'text/html; charset=utf-8');
    if (req.method === 'GET' && p.startsWith(`/dp/${SLUG}/`)) {
      const f = join(page, p.slice(`/dp/${SLUG}/`.length));
      if (!existsSync(f) || !statSync(f).isFile()) return send(res, 404, { error: 'no such file' });
      return send(res, 200, readFileSync(f), f.endsWith('.svg') ? 'image/svg+xml' : f.endsWith('.json') ? 'application/json' : 'application/octet-stream');
    }
    const extra = /^\/dp\/(boxes|before)\/(.*)$/.exec(p);
    if (req.method === 'GET' && extra) {
      const f = extra[2] ? join(scratch, extra[1], extra[2]) : join(ROOT, 'assets/dp-web/index.html');
      return existsSync(f) ? send(res, 200, readFileSync(f), f.endsWith('.html') ? 'text/html; charset=utf-8' : f.endsWith('.webm') ? 'audio/webm' : 'application/json') : send(res, 404, { error: 'no such file' });
    }
    if (req.method === 'POST' && p === '/api/dp-captures/boxes') {
      const r = spawnSync('python3', [join(ROOT, 'native/dp_captures.py')], { input: JSON.stringify({ ...JSON.parse(body), root: join(scratch, 'boxes') }), encoding: 'utf8', env: { ...process.env, BFB_TRASH_DIR: join(scratch, 'trash') } });
      return send(res, r.status === 0 ? 200 : 400, r.stdout);
    }
    if (req.method === 'POST' && p === `/api/dp-hear/${SLUG}` && hears) {
      const r = spawnSync('python3', [join(ROOT, 'native/hear.py')], { input: body, encoding: 'utf8', env: { ...process.env, BFB_LM_BIN: fakeLm } });
      return send(res, r.status === 0 ? 200 : 400, r.stdout);
    }
    const route = /^\/api\/dp-(compose|parse|submit|seen)\/([^/]+)$/.exec(p);
    if (req.method === 'POST' && route && route[2] === SLUG) {
      const verb = route[1];
      if (verb === 'compose' || verb === 'parse') {
        const asked = JSON.parse(body);
        const r = spawnSync(BUN, [COMPOSER, verb, join(page, 'config.json')], { input: verb === 'compose' ? JSON.stringify(asked.state ?? null) : asked.answer, encoding: 'utf8', timeout: 20000 });
        return r.status === 0 ? send(res, 200, verb === 'compose' ? { answer: r.stdout.trimEnd() } : { state: JSON.parse(r.stdout) }) : send(res, 500, { error: r.stderr });
      }
      if (verb === 'seen') { if (!existsSync(join(page, '.seen.json'))) writeFileSync(join(page, '.seen.json'), JSON.stringify({ seen_at: Date.now() / 1000 })); return send(res, 200, { ok: true }); }
      const b = JSON.parse(body || '{}');
      if (existsSync(join(page, '.answer.json')) && b.replace !== true) return send(res, 409, { error: 'this page is already answered; send replace:true to overwrite it', answered: true });
      writeFileSync(join(page, '.answer.json'), JSON.stringify({ answer: b.answer, submitted_at: Math.floor(Date.now() / 1000), via: b.via }));
      setTimeout(() => writeFileSync(join(page, '.notify.json'), JSON.stringify({ state: told ? 'requested' : 'undelivered', via: ['alias:walker'], reason: '', at: new Date().toISOString() })), 300);
      return send(res, 200, { ok: true, slug: SLUG, routed: null });
    }
    send(res, 404, { error: 'not served' });
  });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;

const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--no-first-run', '--disable-gpu', '--window-size=1400,900', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--host-resolver-rules=MAP tailnet.test 127.0.0.1'], defaultViewport: { width: 1400, height: 900 } });
try {
  const tab = await browser.newPage();
  const errors = [], bad = [];
  tab.on('pageerror', e => errors.push(e.message));
  // An unanswered page has no .answer.json, and Chrome logs that 404; it is the one expected miss.
  tab.on('console', m => { if (m.type() === 'error' && !/\/\.(answer|notify)\.json$/.test(m.location()?.url ?? '')) errors.push(`${m.text()} ${m.location()?.url ?? ''}`); });
  tab.on('requestfinished', r => { const s = r.response()?.status(); const u = new URL(r.url()); if (u.origin !== ORIGIN && !u.protocol.startsWith('data')) bad.push(`other origin: ${r.url()}`); if (s >= 400 && !/\.(answer|notify)\.json$/.test(u.pathname)) bad.push(`${s} ${u.pathname}`); });
  tab.on('requestfailed', r => bad.push(`failed ${r.url()}`));
  await tab.evaluateOnNewDocument(t => localStorage.setItem('kanban-theme', t), THEME);   // never the Mac's own, which changes with the hour
  tab.on('pageerror', e => console.error('[pageerror]', e.message));
  await tab.goto(`${ORIGIN}/dp/${SLUG}/`, { waitUntil: 'load' });
  await tab.waitForSelector('.fe-dp-title', { timeout: 8000 }).catch(async () => console.error('[no title]', await tab.evaluate(() => document.body.innerHTML.slice(0, 400)), JSON.stringify(seen.slice(-8))));
  await tab.waitForFunction(() => document.getElementById('fe-dp-answer-text')?.textContent.length > 0, { timeout: 8000 });
  const first = await tab.evaluate(() => ({
    title: document.title, h1: document.querySelector('.fe-dp-title')?.textContent, cards: document.querySelectorAll('.fe-dp-card').length,
    tiles: document.querySelectorAll('.fe-dp-card[data-id="D1"] img').length, intro: document.querySelector('.fe-dp-intro strong')?.textContent,
    files: getComputedStyle(document.getElementById('fe-dp-files')).display, theme: document.getElementById('fe').dataset.theme,
    tileW: [...document.querySelectorAll('.fe-dp-card[data-id="D1"] .fe-dp-opt.tile')].map(t => Math.round(t.getBoundingClientRect().width)),
    bg: getComputedStyle(document.body).backgroundColor,
  }));
  check(first.h1 === 'Web walk page' && first.title === 'Web walk page' && first.cards === 3 && first.tiles === 2 && first.tileW.every(w => w >= 380) && first.intro === 'any' && first.files === 'none',
    `the http page draws the decision page with bfb's cards, pictures and markdown, and no Files button: ${JSON.stringify(first)}`);
  check(existsSync(join(page, '.seen.json')), 'opening it tells the server it was seen');
  // A phone's own bars cover the foot of the window, so the last card can always be scrolled clear of it.
  const room = await tab.evaluate(() => {
    const b = document.getElementById('fe-dp'), was = b.scrollTop;
    b.scrollTop = b.scrollHeight;
    const left = b.getBoundingClientRect().bottom - Math.max(...[...b.querySelectorAll('.fe-dp-col > *')].map(e => e.getBoundingClientRect().bottom));
    b.scrollTop = was;
    return +(left / innerHeight).toFixed(2);
  });
  check(room >= .24, `a quarter of the window stays free under the last card: ${room}`);
  check(!bad.length, `it loads with no 404 and asks only its own origin: ${JSON.stringify(bad)}`);
  check(!errors.length, `no errors in the console: ${JSON.stringify(errors)}`);
  await tab.screenshot({ path: join(SHOTS, `dp-web${THEME === 'light' ? '-light' : ''}.png`) });
  const paths = await tab.evaluate(() => [...document.querySelectorAll('.fe-dp-card[data-id="s1"] a')].map(a => a.getAttribute('href')));
  check(paths.join() === 'file:///Users/walker/notes/plan.md,file:///Users/walker/notes/b.md', `paths under home in a card are links, ~/ ones too: ${JSON.stringify(paths)}`);
  const classes = p => p.evaluate(() => [...new Set([...document.querySelectorAll('#fe-dp *')].flatMap(e => [...e.classList]))].sort());
  const web = await classes(tab);

  // Tooltips name the keys here as they do in bfb, and leave out one this page does not answer.
  const tipOf = async sel => {
    await tab.mouse.move(700, 500); await new Promise(r => setTimeout(r, 120));
    await tab.hover(sel);
    await tab.waitForSelector('#fe-hint.on', { timeout: 2000 }).catch(() => null);
    return tab.$$eval('#fe-hint kbd', l => l.map(k => k.textContent).join(' ')).catch(() => '');
  };
  const tips = {};
  for (const sel of ['#fe-dp-speak', '#fe-dp-one', '#fe-dp-flagged', '#fe-dp-submit', '#fe-theme-btn', '#fe-help-btn', '.fe-dp-addnote', '#fe-bug-btn']) tips[sel] = await tipOf(sel);
  await tab.hover('#fe-dp-speak'); await tab.waitForSelector('#fe-hint.on').catch(() => null); await new Promise(r => setTimeout(r, 200));
  await tab.screenshot({ path: join(SHOTS, `dp-web-tip${THEME === 'light' ? '-light' : ''}.png`) });
  await tab.mouse.move(5, 5);
  check(Object.values(tips).join() === 'v,o,f,s ⌘↩,t,?,n,', `tooltips on the served page name its keys: ${JSON.stringify(tips)}`);
  // Speak by its key: first with a server from before it could listen, then with one that can.
  const said = () => tab.$eval('#fe-dp-said', c => c.innerText.replace(/\s+/g, ' ').trim());
  const speak = async () => {
    await tab.keyboard.press('v');
    await tab.waitForFunction(() => document.getElementById('fe-dp-speak').dataset.state === 'listening', { timeout: 5000 });
    await new Promise(r => setTimeout(r, 500));
    await tab.keyboard.press('v');
    await tab.waitForFunction(() => document.getElementById('fe-dp-speak').dataset.state === 'off' && !/^(Listening ?\d|Listening$|Writing|Filling)/.test(document.getElementById('fe-dp-said').innerText.trim()), { timeout: 8000 });
  };
  await speak();
  check(/cannot listen yet/.test(await said()), `a server that cannot listen says so: ${await said()}`);
  hears = true;
  await speak();
  const ship = await tab.$eval('.fe-dp-card[data-id="D2"] input:checked', i => i.value);
  check(ship === 'b' && /^1 filled in/.test(await said()), `v fills in the served page from what was said: ${ship} ${await said()}`);
  await tab.screenshot({ path: join(SHOTS, `dp-web-speak${THEME === 'light' ? '-light' : ''}.png`) });
  await tab.click('#fe-dp-said [data-said="undo"]');
  bad.length = errors.length = 0;

  // Keys, the panel and a submit, end to end over http.
  await tab.click('.fe-dp-card[data-id="D2"]');
  await tab.keyboard.press('2');
  await tab.keyboard.press('p');
  await tab.waitForFunction(t => document.getElementById('fe-dp-answer-text').textContent === t, { timeout: 5000 }, 'web rulings:\nD1a D2b').catch(() => null);
  const panel = await tab.$eval('#fe-dp-answer-text', e => e.textContent);
  check(panel === 'web rulings:\nD1a D2b' && !(await tab.$eval('#fe-dp-answer', e => e.hidden)), `2 picks by key and p shows gcc's composed answer: ${JSON.stringify(panel)}`);
  await tab.keyboard.press('s');
  await tab.waitForSelector('.fe-yesno [data-a="yes"]', { timeout: 4000 });
  await tab.click('.fe-yesno [data-a="yes"]');
  await tab.waitForFunction(() => !document.getElementById('fe-dp-sent').hidden, { timeout: 15000 }).catch(() => null);
  const sent = existsSync(join(page, '.answer.json')) ? JSON.parse(readFileSync(join(page, '.answer.json'), 'utf8')) : null;
  const after = await tab.evaluate(() => ({ toast: document.getElementById('fe-toast').textContent, head: document.querySelector('.fe-dp-sent-head')?.textContent.replace(/\s+/g, ' ').trim(), btn: document.getElementById('fe-dp-submit').textContent }));
  check(sent?.answer === panel && sent.via === 'page' && /woken/.test(after.toast) && /agent was woken/.test(after.head ?? '') && after.btn === 'Replace answer',
    `s submits over http; the server stores the answer and the page shows it was woken: ${JSON.stringify({ sent, ...after })}`);
  const posts = seen.filter(r => r.method === 'POST');
  check(posts.length > 0 && posts.every(r => r.origin === ORIGIN), `every post carries this page's own origin, as G8 requires: ${JSON.stringify([...new Set(posts.map(r => r.origin))])}`);

  // Dark and light from the page's own switch.
  const t0 = await tab.$eval('#fe', e => e.dataset.theme);
  await tab.click('#fe-theme-btn');
  const t1 = await tab.evaluate(() => ({ theme: document.getElementById('fe').dataset.theme, label: document.getElementById('fe-theme-btn').getAttribute('aria-label') }));
  check(t0 !== t1.theme && /Dark or light/.test(t1.label), `the switch by the title flips dark and light: ${JSON.stringify([t0, t1])}`);
  const kept = await tab.evaluate(() => localStorage.getItem('kanban-theme'));
  check(kept === t1.theme, `the switch keeps the choice where gcc's pages read it: ${JSON.stringify([kept, t1.theme])}`);
  await tab.click('#fe-theme-btn');

  // A theme picked on gcc's own pages carries over, both ways.
  for (const want of ['light', 'dark']) {
    const p = await browser.newPage();
    await p.evaluateOnNewDocument(t => localStorage.setItem('kanban-theme', t), want);
    await p.goto(`${ORIGIN}/dp/${SLUG}/`, { waitUntil: 'load' });
    await p.waitForSelector('.fe-dp-title', { timeout: 8000 });
    const got = await p.$eval('#fe', e => e.dataset.theme);
    check(got === want, `with ${want} chosen on gcc's pages the bfb page opens ${want}: ${got}`);
    await p.close();
  }

  // Over the tailnet gcc serves no boards, so the page offers no board link there.
  const far = await browser.newPage();
  await far.goto(`http://tailnet.test:${server.address().port}/dp/${SLUG}/`, { waitUntil: 'load' });
  await far.waitForSelector('.fe-dp-title', { timeout: 8000 });
  const farLink = await far.evaluate(() => ({ link: document.querySelector('.fe-dp-olink')?.getAttribute('href') ?? null, topic: document.querySelector('.fe-dp-topic')?.textContent }));
  check(farLink.link === null && farLink.topic === 'layout', `opened by another name than loopback, the topic stays and the board link is gone: ${JSON.stringify(farLink)}`);
  await far.close();

  // Boxes over http: the browser's own microphone on this Mac, the phone's recorder at a plain address, words where the server keeps none.
  const boxes = async (host, slug) => { const p = await browser.newPage(); await p.goto(`http://${host}:${server.address().port}/dp/${slug}/`, { waitUntil: 'load' }); await p.waitForSelector('[data-cap="record"]', { timeout: 8000 }); await new Promise(r => setTimeout(r, 400)); return p; };
  const heldBy = async n => { for (let i = 0; i < 60; i++) { try { const t = JSON.parse(readFileSync(join(scratch, 'boxes/captures/index.json'), 'utf8')).takes; if (t.length === n) return t; } catch { /* not yet */ } await new Promise(r => setTimeout(r, 100)); } return []; };
  const near = await boxes('127.0.0.1', 'boxes');
  await near.click('[data-cap="record"]');
  await near.waitForSelector('[data-cap="record"][data-live]', { timeout: 8000 }).catch(() => null);
  await new Promise(r => setTimeout(r, 700));
  await near.click('[data-cap="record"]');
  const [mac] = await heldBy(1);
  check(mac?.line === 0 && mac.bytes > 500 && existsSync(join(scratch, 'boxes', mac.file)), `a take recorded over http lands in the page's folder: ${JSON.stringify(mac)}`);
  await near.close();
  const phoneBox = await boxes('tailnet.test', 'boxes');
  writeFileSync(join(scratch, 'memo.m4a'), 'a voice memo');
  const [chooser] = await Promise.all([phoneBox.waitForFileChooser({ timeout: 8000 }), phoneBox.click('[data-cap="record"]')]);
  await chooser.accept([join(scratch, 'memo.m4a')]);
  const [, memo] = await heldBy(2);
  check(memo?.line === 1 && memo.file === 'captures/read/2.m4a' && memo.prompt === 'Two boats.', `at a plain address Record opens the phone's own recorder, and its file fills the line: ${JSON.stringify(memo)}`);
  await phoneBox.close();
  const before = await boxes('127.0.0.1', 'before');
  const aged = await before.evaluate(() => ({ words: document.querySelector('.fe-dp-card .notice').textContent, off: document.querySelector('[data-cap="record"]').disabled, pick: !document.querySelector('.fe-dp-card[data-kind="decision"] input').disabled }));
  check(aged.words === 'Open this page in bfb to add to it.' && aged.off && aged.pick, `a server with no boxes says where to go, and the decisions still work: ${JSON.stringify(aged)}`);
  await before.close();

  // G1 a way back to every page, and B12 ? shows the page's keys.
  const nav = await tab.evaluate(() => ({ href: document.getElementById('fe-dp-web-all')?.getAttribute('href'), text: document.getElementById('fe-dp-web-all')?.textContent }));
  check(nav.href === '/dp/' && /All decisions/.test(nav.text ?? ''), `G1 an All decisions link goes back to /dp/, which answers on both listeners: ${JSON.stringify(nav)}`);
  const orig = await tab.evaluate(() => ({ topic: document.querySelector('.fe-dp-topic')?.textContent, link: document.querySelector('.fe-dp-olink')?.getAttribute('href') }));
  check(orig.topic === 'layout' && orig.link === '/b/bfb?card=c7', `A7 the topic badge shows and the card link stays on this server: ${JSON.stringify(orig)}`);
  await tab.evaluate(() => document.activeElement?.blur());
  await tab.keyboard.press('?');
  const keysCard = await tab.evaluate(() => {
    const c = document.querySelector('.fe-dp-web-keys');
    return c ? { rows: c.querySelectorAll('.fe-dp-web-key').length, has: ['Copy the answer', 'Next card', 'Send the answer'].map(t => c.textContent.includes(t)), bg: getComputedStyle(c).backgroundColor } : null;
  });
  await tab.keyboard.press('Escape');
  const keysGone = await tab.evaluate(() => !document.querySelector('.fe-dp-web-keys'));
  check(!!keysCard && keysCard.rows >= 14 && keysCard.has.every(Boolean) && keysGone, `B12 ? opens a card of the page's keys from the key map, and Esc closes it: ${JSON.stringify({ keysCard, keysGone })}`);
  await tab.click('#fe-help-btn');
  const byButton = await tab.evaluate(() => !!document.querySelector('.fe-dp-web-keys'));
  await tab.keyboard.press('Escape');
  check(byButton, 'B12 the ? button by the title opens the same card');

  // A second press on the button that opened a panel closes it, and a third opens it again.
  errors.length = 0;
  for (const id of ['#fe-settings-btn', '#fe-dp-look']) {
    const shown = [];
    for (let i = 0; i < 3; i++) { await tab.click(id); await new Promise(r => setTimeout(r, 250)); shown.push(await tab.$$eval('.fe-dp-look.fe-ctx', l => l.length)); }
    await tab.keyboard.press('Escape');
    check(shown.join() === '1,0,1' && !errors.length, `${id} opens, closes and opens again with no error: ${JSON.stringify([shown, errors])}`);
  }

  // The bug button's box is laid out as bfb's own: a title over the day, and words that fill its width.
  await tab.click('#fe-bug-btn');
  await tab.waitForSelector('.fe-bug textarea');
  await new Promise(r => setTimeout(r, 300));
  const bug = await tab.evaluate(() => { const b = document.querySelector('.fe-bug'), w = e => e.getBoundingClientRect().width; return { head: b.querySelector('.fe-bug-tt')?.innerText, fills: w(b.querySelector('textarea')) / w(b) }; });
  check(/^Feedback\n\S+ \d\d$/.test(bug.head ?? '') && bug.fills > 0.9, `the feedback box has its title over the day, and the words fill it: ${JSON.stringify(bug)}`);
  await tab.screenshot({ path: join(SHOTS, `dp-web-feedback${THEME === 'light' ? '-light' : ''}.png`) });
  await tab.keyboard.press('Escape');

  // At phone width every bar button stays on screen.
  await tab.setViewport({ width: 390, height: 844 });
  await new Promise(r => setTimeout(r, 300));
  const phone = await tab.evaluate(() => ['fe-dp-panel', 'fe-dp-copy', 'fe-dp-submit', 'fe-dp-reset'].map(id => { const r = document.getElementById(id).getBoundingClientRect(); return { id, left: Math.round(r.left), right: Math.round(r.right) }; }));
  check(phone.every(b => b.left >= 0 && b.right <= 390), `at 390px Answer, Copy, Submit and Reset are all on screen: ${JSON.stringify(phone)}`);
  await tab.screenshot({ path: join(SHOTS, `dp-web-phone${THEME === 'light' ? '-light' : ''}.png`) });
  // The longest thing it says after sending stays on the phone's screen, whole.
  told = false;
  await tab.click('#fe-dp-submit');
  await tab.waitForSelector('.fe-yesno [data-a="yes"]');
  await tab.click('.fe-yesno [data-a="yes"]');
  const saidAt = await tab.waitForFunction(() => { const t = document.querySelector('#fe-toast.show'); if (!t || !/not told/.test(t.textContent)) return null; const r = t.getBoundingClientRect(); return { left: Math.round(r.left), right: Math.round(r.right), cut: t.scrollWidth > t.clientWidth + 1 }; }, { timeout: 20000 }).then(j => j.jsonValue()).catch(() => null);
  await new Promise(r => setTimeout(r, 300));
  await tab.screenshot({ path: join(SHOTS, `dp-web-phone-sent${THEME === 'light' ? '-light' : ''}.png`) });
  check(!!saidAt && saidAt.left >= 8 && saidAt.right <= 382 && !saidAt.cut, `at 390px what it says after sending wraps inside the screen: ${JSON.stringify(saidAt)}`);
  await tab.setViewport({ width: 1400, height: 900 });

  // The same parts as bfb's own render, and none of decision.html's, both as first drawn.
  const old = [...readFileSync(join(homedir(), '.claude/scripts/kanban/decision.html'), 'utf8').matchAll(/class="([a-z][\w -]*)/g)].flatMap(m => m[1].split(/\s+/)).filter(Boolean);
  // card and badge are names bfb's own kit uses too; everything else is decision.html's alone.
  const oldOnly = [...new Set(old)].filter(c => !['card', 'badge'].includes(c));
  const leaked = web.filter(c => oldOnly.includes(c));
  check(!leaked.length, `no decision.html class name appears in the http page: ${JSON.stringify(leaked)}`);
  const h = await launch();
  try {
    const regPage = join(h.dpRegistry, SLUG);
    mkdirSync(regPage, { recursive: true });
    for (const f of ['config.json', 'grid.svg', 'list.svg']) writeFileSync(join(regPage, f), readFileSync(join(page, f)));
    const ext = await h.open(regPage);
    await ext.waitForSelector('#fe-dp:not([hidden]) .fe-dp-title', { timeout: 8000 });
    await ext.waitForFunction(() => document.getElementById('fe-dp-answer-text')?.textContent.length > 0, { timeout: 8000 });
    // The moving sky is drawn only in the extension (it stands still on the phone and the web), and is a backdrop, not a part.
    const mine = (await classes(ext)).filter(c => c !== 'fe-live');
    const onlyExt = mine.filter(c => !web.includes(c)), onlyWeb = web.filter(c => !mine.includes(c));
    check(!onlyExt.length && !onlyWeb.length,`the http page and bfb's page are drawn from the same parts: ${JSON.stringify({ onlyExt, onlyWeb, shared: mine.length })}`);
  } finally { await h.close(); }
} finally {
  console.log(results.join('\n'));
  await browser.close();
  server.close();
  rmSync(scratch, { recursive: true, force: true });
}
