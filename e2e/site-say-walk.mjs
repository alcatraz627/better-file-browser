// Speaking into a form on an ordinary website: the key listens, the fields fill
// in, each change is listed with Undo, and nothing is submitted. One stand-in
// site allows the microphone and one forbids it, as many real ones do. Chrome's
// stand-in microphone beeps and a stand-in `lm` says what the walk writes. The
// key is sent the way Chrome sends it; the press itself is Chrome's.
//
//   node e2e/site-say-walk.mjs      (BFB_THEME=light for the light theme)
import { createServer } from 'node:http';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { launch, shot, THEME } from './harness.mjs';

let failed = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}${ok || got === undefined ? '' : `  got: ${JSON.stringify(got)}`}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms = 10000) => { const end = Date.now() + ms; for (;;) { const v = await fn(); if (v || Date.now() > end) return v; await sleep(60); } };

const FORM = `<!doctype html><title>Book a table</title><style>
  body{margin:0;font:16px/1.5 system-ui;background:#fff;color:#222} header{padding:12px 24px;background:#f3f3f3} form{max-width:520px;margin:24px;display:grid;gap:14px}
  label{display:grid;gap:4px} fieldset{border:1px solid #ccc} fieldset label{display:inline-flex;gap:6px;margin-right:12px} input,select,textarea{font:inherit;padding:6px}
</style><header><input type="search" aria-label="Search the site"></header>
<form action="/sent"><h1>Book a table</h1><label>Name<input name="name"></label><label>Day<input type="date" name="day"></label>
<label>Seating<select name="seat"><option value="">Pick one</option><option value="i">Inside</option><option value="o">Garden</option></select></label>
<fieldset><legend>Meal</legend><label><input type="radio" name="meal" value="l">Lunch</label><label><input type="radio" name="meal" value="d">Dinner</label></fieldset>
<label>Anything else<textarea name="more">Window please.</textarea></label><label>Password<input type="password" name="pw" value="hunter2"></label><button>Book</button></form>
<script>document.forms[0].seat.addEventListener('change', e => e.target.form.requestSubmit())</script>`;
// Sends itself in the two ways that no submit event warns of in time.
const HASTY = `<!doctype html><title>Hasty</title><form action="/sent"><label>Name<input name="name"></label>
<label>Country<select name="c"><option value="">Pick</option><option value="fr">France</option></select></label></form>
<script>document.forms[0].c.onchange = e => { const f = e.target.form; f.submit(); setTimeout(() => f.requestSubmit(), 400); }</script>`;
const sent = [];
const server = createServer((req, res) => {
  if (req.url.startsWith('/sent')) sent.push(req.url);
  res.writeHead(200, { 'content-type': 'text/html', ...(req.url === '/strict' ? { 'permissions-policy': 'microphone=()', 'content-security-policy': "default-src 'self' 'unsafe-inline'" } : {}) });
  res.end(req.url === '/hasty' ? HASTY : req.url === '/plain' ? '<!doctype html><title>Plain</title><p>No form here.</p>' : FORM);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const ORIGIN = `http://localhost:${server.address().port}`;

const h = await launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
try {
  const page = await h.browser.newPage();
  await page.setViewport({ width: 1100, height: 820 });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: THEME }]);
  page.on('pageerror', e => check(false, `no page error (${e.message})`));
  const go = async path => { await page.goto(ORIGIN + path, { waitUntil: 'load' }); await page.waitForFunction(() => document.documentElement.hasAttribute('data-bfb-lights-ready')); };
  const send = action => h.sw.evaluate(async (at, action) => { const t = (await chrome.tabs.query({})).find(t => t.url?.startsWith(at)); return chrome.tabs.sendMessage(t.id, { type: 'bfb-site-tools', action }); }, ORIGIN, action);
  const frame = () => page.frames().filter(f => f.url().includes('site-frame.html')).at(-1);
  const card = async () => (await frame()?.$eval('.fe-dp-said', c => c.innerText.replace(/\s+/g, ' ').trim()).catch(() => '')) ?? '';
  const shown = () => page.evaluate(() => !!document.getElementById('bfb-site-tools')?.shadowRoot?.querySelector('.say'));
  const form = () => page.evaluate(() => { const f = document.forms[0]; return [f.name.value, f.day.value, f.seat.value, f.meal.value, f.more.value, f.pw.value]; });
  const NAME = "document.forms[0].elements.namedItem('name')";
  const now = async () => { const v = await form(); v[0] = await page.evaluate(`${NAME}.value`); return v; };
  const unseen = () => h.sw.evaluate(async () => (await chrome.runtime.getContexts({ contextTypes: ['OFFSCREEN_DOCUMENT'] })).length);
  const hearing = () => until(async () => /^Listening 0:0\d/.test(await card()));
  const answer = (words, fills, left = '') => { writeFileSync(h.hears, words); writeFileSync(h.hearsForm, JSON.stringify({ fills, left })); };

  // The card is dark when the site is, so the dark run turns the site dark.
  if (THEME === 'dark') await h.sw.evaluate(() => chrome.storage.local.set({ 'bfb-lights-v1': { default: 'smart', sites: {} } }));
  await go('/');
  const empty = await now();
  answer('Asha, on Friday, in the garden, dinner. No nuts. Did you see the match?', { Name: 'Asha', Day: '2026-12-25', Seating: 'Garden', Meal: 'Dinner', 'Anything else': 'No nuts' }, 'Did you see the match?');
  await send('speak');
  check(await hearing(), 'the key opens a card that listens', await card());
  check(await unseen() === 0, 'the card itself records, so Chrome can ask for the microphone');
  await sleep(700);
  await shot(page, 'site-say-listening');
  check(await frame().$eval('#fe', f => f.dataset.mode) === THEME, 'the card is dark or light with the site');
  await send('speak');
  check(await until(async () => /^5 filled in/.test(await card())), 'the key again stops it, and five fields fill in', await card());
  check(JSON.stringify(await now()) === JSON.stringify(['Asha', '2026-12-25', 'o', 'd', 'Window please.\nNo nuts', 'hunter2']), 'each value is in its field, and words already there are kept', await now());
  const list = await frame().$$eval('li', l => l.map(x => x.innerText.replace(/\s+/g, ' ').trim()));
  check(list.length === 5 && list.includes('Seating Garden') && list.some(l => /^Day .*Dec/.test(l)) && list.includes('Anything else No nuts') && list.includes('Meal Dinner'), 'the card lists each change in the page\'s own words', list);
  check(/No field for.*Did you see the match\?/.test(await card()) && !/garden, dinner/.test(await card()), 'and only the words that found no field', await card());
  await until(() => page.evaluate(() => { const r = document.getElementById('bfb-site-tools').shadowRoot, f = r.querySelector('.say iframe').getBoundingClientRect(); return f.height > 120; }));
  await sleep(200);
  await shot(page, 'site-say-filled');
  const asked = readFileSync(h.hearForm, 'utf8'), calls = readFileSync(h.hearCalls, 'utf8');
  check(!/hunter2|Password|Search the site/.test(asked), 'the password and the site\'s search are never read', asked);
  check(!/Asha/.test(calls) && /--no-save/.test(calls), 'what was said is in no command line, and is not kept', calls);
  check(await page.evaluate(() => { const r = document.getElementById('bfb-site-tools').shadowRoot; return !/match/.test(r.textContent) && !r.querySelector('.say iframe').contentDocument; }), 'the site cannot read what was said');
  check(sent.length === 0, 'nothing is submitted, though the page submits when a field changes', sent);
  await frame().click('[data-go]');
  check(await until(() => page.evaluate(() => document.activeElement?.name === 'name')), 'a click on a change goes to its field');

  await page.evaluate(`${NAME}.value = 'Asha Rao'`);
  await frame().click('[data-said="undo"]');
  await until(async () => /^Undone/.test(await card()));
  check(/^Undone, 1 edited since/.test(await card()) && JSON.stringify(await now()) === JSON.stringify(['Asha Rao', ...empty.slice(1)]), 'Undo puts the rest back and leaves what was edited since', [await card(), await now()]);

  const headAt = () => page.evaluate(() => Math.round(document.getElementById('bfb-site-tools').shadowRoot.querySelector('.say').getBoundingClientRect().top));
  const top = await headAt();
  answer('Something about the weather.', {}, 'Something about the weather.');
  await frame().click('[data-said="again"]');
  check(await hearing(), 'Speak on the card listens again', await card());
  await sleep(400);
  check(await headAt() === top, 'its buttons stay where they were as it shrinks', [top, await headAt()]);
  await frame().click('[data-said="stop"]');
  check(await until(async () => /^Nothing to fill in.*Copy words.*weather/.test(await card())), 'words that fill nothing are shown, with a way to keep them', await card());
  await shot(page, 'site-say-nothing');
  writeFileSync(h.hearsError, 'Get the speech model first.');
  await send('speak'); await hearing(); await send('speak');
  check(await until(async () => /Get the speech model first/.test(await card())), 'a Mac that cannot listen says why', await card());
  await shot(page, 'site-say-error');
  writeFileSync(h.hearsError, '');
  await send('speak'); await hearing();
  await page.focus('[name=more]'); await page.keyboard.press('Escape');
  check(await until(async () => !(await shown())), 'Esc closes it while it listens');
  await send('speak'); await hearing();
  await frame().focus('[data-said="stop"]'); await page.keyboard.press('Escape');
  check(await until(async () => !(await shown())), 'and from inside the card');
  await sleep(500);
  check(readFileSync(h.hearCalls, 'utf8').split('\n').filter(l => l.includes('bfb-said-')).length === 3, 'and what it heard is dropped', readFileSync(h.hearCalls, 'utf8'));

  // From the panel, which the page has no way into: its frame's buttons are not the page's to click.
  await send('panel');
  await until(() => frame()?.$('[data-act="speak"]').then(b => !!b, () => false));
  await until(() => frame().$eval('.fe-pp-form', f => !f.hidden));
  await shot(page, 'site-say-panel');
  check(await page.evaluate(() => { const r = document.getElementById('bfb-site-tools').shadowRoot; return !r.querySelector('.panel button') && !r.querySelector('.panel iframe').contentDocument; }), 'the page has no Speak button to click itself');
  await frame().click('[data-act="speak"]');
  check(await until(shown) && await hearing(), 'Speak in the page panel starts it');
  await frame().click('[data-said="close"]');
  check(await until(async () => !(await shown())), 'Close closes it');

  // A site that forbids the microphone, and extensions' frames too as far as its rules go.
  await go('/strict');
  answer('Ravi', { Name: 'Ravi' });
  await send('speak');
  check(await hearing(), 'it listens on a site that forbids the microphone', await card());
  check(await unseen() === 1, 'from a page of the extension outside the site');
  await sleep(500);
  await send('speak');
  check(await until(async () => /^1 filled in/.test(await card())) && (await now())[0] === 'Ravi', 'and fills in the form there', await card());
  await frame().click('[data-said="close"]');
  check(await until(async () => await unseen() === 0), 'the recorder is gone once it is closed');

  await go('/hasty');
  answer('Asha from France', { Name: 'Asha', Country: 'France' });
  await send('speak'); await hearing(); await sleep(400); await send('speak');
  check(await until(async () => /^2 filled in/.test(await card())), 'a form that sends itself is filled in', await card());
  await sleep(700);
  check(sent.length === 0 && page.url().endsWith('/hasty'), 'and is held, whichever way it tries', [sent, page.url()]);
  // Typing before the page has settled is the person's own, so Undo leaves it.
  answer('Ravi', { Name: 'Ravi' });
  await page.evaluate(() => { document.forms[0].reset(); });
  await frame().click('[data-said="again"]'); await hearing(); await sleep(400);
  await page.focus('[name=name]');
  await page.evaluate(() => { document.forms[0].elements[0].addEventListener('input', () => { window.__filled = true; }, { once: true }); });
  await send('speak');
  await page.waitForFunction(() => window.__filled, { polling: 5 });
  await page.keyboard.type(' K');
  await until(async () => /^1 filled in/.test(await card()));
  const typed = await page.evaluate(() => document.forms[0].elements[0].value);
  await frame().click('[data-said="undo"]');
  check(typed === 'Ravi K' && await until(async () => /^Undone, 1 edited since/.test(await card())) && await page.evaluate(() => document.forms[0].elements[0].value) === 'Ravi K', 'Undo leaves what was typed straight after', [typed, await card()]);
  await frame().click('[data-said="close"]');

  await go('/plain');
  await send('speak'); await sleep(200);
  check(!(await shown()) && await page.evaluate(() => /No form here/.test(document.getElementById('bfb-site-tools').shadowRoot.querySelector('.hint')?.textContent)), 'a page with no form says so');
  check(sent.length === 0 && existsSync(h.hearForm), 'nothing was submitted by the end', sent);
} catch (e) { check(false, `the walk ran to its end (${e.stack})`); }
finally { await h.close(); server.close(); }
console.log(failed ? `\n${failed} failed` : '\nall passed');
process.exit(failed ? 1 : 0);
