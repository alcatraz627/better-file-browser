// The chat docked at the right: the page stays live beside it, the place is
// remembered, a file an answer links to opens as the page while the chat stays,
// and a window too narrow for it has the chat back in the sidebar.
// BFB_THEME=light runs it on the light theme.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, applyTheme, shot } from './harness.mjs';

const h = await launch({ lmStub: true });
const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const last = '#fe-ask-thread .fe-ask-turn:last-of-type';
try {
  await h.store.set('bfb-lens-v1', 'ask');
  writeFileSync(join(h.fixture, 'budget.csv'), 'item,cost\nfleece,12\n');
  const long = Array.from({ length: 40 }, (_, i) => `Line ${i + 1} of the plan.`).join('\n\n');
  writeFileSync(h.lmSays, `${long}\n\nSee [the budget](budget.csv).`);
  const page = await h.browser.newPage();
  await page.setViewport({ width: 1512, height: 860 });
  const ready = () => page.waitForFunction(() => JSON.parse(document.getElementById('fe-ask-model')?.dataset.opts || '[]').length > 1, { timeout: 15000 });
  await page.goto('file://' + h.fixture + '/readme.md', { waitUntil: 'load' });
  await applyTheme(page);
  await ready();
  const where = () => page.evaluate(() => {
    const r = s => document.querySelector(s)?.getBoundingClientRect(), chat = r('#fe-ask'), main = r('#fe-main');
    return { docked: !!document.querySelector('#fe-ask-dock > #fe-ask')?.checkVisibility(), side: !!document.querySelector('#fe-lens-ask > #fe-ask'), beside: chat.left >= main.right - 1, w: Math.round(chat.width), main: Math.round(main.width), top: Math.round(main.top), focus: document.activeElement?.id ?? '' };
  });
  await page.type('#fe-ask-q', 'What is the plan?');
  await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta');
  await page.waitForFunction(s => document.querySelector(s + ' .fe-ask-meta')?.textContent, { timeout: 10000 }, last);
  await page.click('#fe-ask-dock-btn');
  await sleep(500);
  const on = await where();
  check(on.docked && on.beside && on.w >= 340 && on.main >= 500 && on.top < 60 && on.focus === 'fe-ask-q', `docked, the chat stands right of the page, and the page keeps its place: ${JSON.stringify(on)}`);
  check(await page.evaluate(() => !document.getElementById('fe-lens-places').hidden && document.querySelectorAll('#fe-ask-thread .fe-ask-turn').length === 1), 'the sidebar goes back to places, and the chat lost nothing');
  await shot(page, 'ask-dock');

  // Scrolled up, Latest shows and goes back to the end.
  await page.$eval('#fe-ask-thread', t => { t.scrollTop = 0; });
  await page.waitForFunction(() => document.querySelector('.fe-ask-latest')?.checkVisibility(), { timeout: 3000 }).catch(() => null);
  const away = await page.$eval('.fe-ask-latest', l => l.checkVisibility());
  await page.click('.fe-ask-latest button');
  await page.waitForFunction(() => { const t = document.getElementById('fe-ask-thread'); return t.scrollHeight - t.scrollTop - t.clientHeight < 40 && !document.querySelector('.fe-ask-latest').checkVisibility(); }, { timeout: 3000 }).catch(() => null);
  const ended = await page.$eval('#fe-ask-thread', t => t.scrollHeight - t.scrollTop - t.clientHeight);
  check(away && ended < 40, `Latest shows while the end is out of sight, and goes there: ${ended}`);

  // A file the answer links to opens as the page, and the chat stays on what it was about, through a reload too.
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('#fe-ask-thread .fe-ask-a a[href$="budget.csv"]')]);
  await ready();
  const about = () => page.evaluate(() => ({ at: decodeURIComponent(location.href).includes('budget.csv'), chat: document.getElementById('fe-ask-title').textContent, on: document.querySelector('.fe-ask-ctx').textContent.trim(), turns: document.querySelectorAll('#fe-ask-thread .fe-ask-turn').length }));
  const came = await about(), there = await where();
  check(came.at && came.chat === 'What is the plan?' && came.on === 'readme.md' && came.turns === 1 && there.docked && there.focus !== 'fe-ask-q', `a followed link opens the file and the chat comes along, without taking the keyboard: ${JSON.stringify({ came, there })}`);
  await shot(page, 'ask-dock-followed');
  await page.reload({ waitUntil: 'load' });
  await ready();
  check((await about()).on === 'readme.md', 'and stays through a reload');
  await page.click('.fe-ask-ctx [data-ask-page]');
  await sleep(200);
  check((await about()).on === 'budget.csv', 'its × goes to the chat about this page');

  // Too narrow for both: the sidebar has it, and the dock comes back with the room.
  await page.setViewport({ width: 1000, height: 860 });
  await sleep(400);
  const small = await where();
  await page.setViewport({ width: 1512, height: 860 });
  await sleep(400);
  check(small.side && !small.docked && (await where()).docked, `a narrow window has the chat in the sidebar until there is room again: ${JSON.stringify(small)}`);

  // By key.
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press('g'); await page.keyboard.press('d');
  await sleep(400);
  const back = await where();
  check(back.side && !back.docked, 'g d puts the chat back in the sidebar');
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press('g'); await page.keyboard.press('d');
  await sleep(400);
  check((await where()).docked, 'and docks it again');

  // Settings docked at the right takes its place while open.
  await h.store.set('bfb-dialog-place:fe-settings-modal', 'side');
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await ready();
  const seen = () => page.evaluate(() => ({ settings: !!document.querySelector('#fe-side-pane:not([hidden])'), chat: document.getElementById('fe-ask-dock').checkVisibility({ visibilityProperty: true }), main: Math.round(document.getElementById('fe-main').getBoundingClientRect().width) }));
  await page.click('#fe-settings-btn');
  await sleep(400);
  const during = await seen();
  await page.click('#fe-side-pane .fe-dlg-close');
  await sleep(300);
  const after = await seen();
  check(during.settings && !during.chat && during.main >= 500 && after.chat && !after.settings, `docked Settings takes the chat's place while open: ${JSON.stringify({ during, after })}`);
  await page.$$eval('.fe-nm', ns => ns.find(n => n.textContent.trim() === 'notes.txt')?.click());
  await page.waitForSelector('#fe-ql-ai-btn', { visible: true, timeout: 5000 });
  await page.click('#fe-ql-ai-btn');
  await sleep(300);
  const lent = await page.evaluate(() => ({ pane: !!document.querySelector('#fe-ql-ask-pane #fe-ask'), dock: !!document.getElementById('fe-ask-dock').checkVisibility() }));
  await page.click('#fe-ql-ai-btn');
  await sleep(300);
  check(lent.pane && !lent.dock && (await where()).docked, `the preview borrows the chat and the dock has it back after: ${JSON.stringify(lent)}`);
} catch (e) {
  check(false, `walk stopped: ${String(e.message).split('\n')[0]}`);
} finally {
  await h.close();
  console.log(results.join('\n'));
}
