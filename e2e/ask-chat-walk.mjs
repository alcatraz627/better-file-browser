// A chat exists from the moment its question is sent, has a title that can be
// changed, and shows its model in a small line. It can be copied whole as
// markdown, saved to Notes whole or one answer at a time, and opened in a
// window beside every other chat and the file it is about. An answer still
// coming when another chat is opened finishes in its own.
// BFB_THEME=light runs it on the light theme.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, applyTheme, shot } from './harness.mjs';

const h = await launch({ lmStub: true });
const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

try {
  await h.browser.defaultBrowserContext().overridePermissions('file://', ['clipboard-read', 'clipboard-write', 'clipboard-sanitized-write']).catch(() => null);
  await h.store.edit('bfb-settings-v1', s => ({ ...s, notesRoot: h.notesDir, tooltips: true }));
  await h.store.set('bfb-lens-v1', 'ask');
  const page = await h.browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  await page.goto('file://' + h.fixture + '/readme.md', { waitUntil: 'load' });
  await applyTheme(page);
  await page.waitForSelector('#fe-ask-q', { timeout: 15000 });
  await sleep(600);
  const menu = async text => { await page.click('#fe-ask-more'); await sleep(200); await page.evaluate(t => [...document.querySelectorAll('.fe-ask-qmenu .fe-ctx-item')].find(r => r.textContent.trim() === t).click(), text); };
  const title = () => page.$eval('#fe-ask-title', t => t.textContent);
  const rows = scope => page.$$eval(`${scope} .fe-ask-h`, r => r.map(x => ({ t: x.querySelector('.fe-ask-h-t').textContent.trim(), m: x.querySelector('.fe-ask-h-m').textContent, on: x.classList.contains('on') })));
  check(await page.$eval('#fe-ask-more', b => b.disabled) && await title() === 'New chat', 'with no chat yet, it is called New chat and has nothing to copy');
  const top = await page.evaluate(() => {
    const m = document.querySelector('.fe-ask-model').getBoundingClientRect(), t = document.getElementById('fe-ask-title').getBoundingClientRect();
    const first = document.getElementById('fe-ask-hist-btn').getBoundingClientRect(), row = document.querySelector('.fe-ask-top').getBoundingClientRect();
    return { under: m.top >= t.bottom - 1, apart: t.right <= first.left + 1 && m.top >= first.bottom - 6 && m.right <= document.getElementById('fe-ask-dock-btn').getBoundingClientRect().left + 1, high: Math.round(row.height), size: getComputedStyle(document.querySelector('.fe-ask-model')).fontSize };
  });
  check(top.under && top.apart && top.high <= 60, `the model is one small line under the title: ${JSON.stringify(top)}`);

  await page.type('#fe-ask-q', 'What is this file?');
  await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta');
  await page.waitForFunction(() => document.getElementById('fe-ask-title').textContent !== 'New chat', { timeout: 3000 }).catch(() => null);
  const early = await h.store.get('bfb-ask-history-v1').then(v => (typeof v === 'string' ? JSON.parse(v) : v) ?? {}).catch(() => ({}));
  const first = Object.values(early).flat()[0];
  check(await title() === 'What is this file?' && first?.turns?.length === 1, `the chat is there as soon as the question is sent: ${JSON.stringify({ title: await title(), stored: first && { t: first.title, pending: first.turns[0].pending ?? false } })}`);
  await page.waitForFunction(() => { const a = document.querySelector('.fe-ask-turn .fe-ask-a'); return a && !document.querySelector('.fe-ask-work.live') && a.textContent.trim().length > 3; }, { timeout: 20000 });
  await page.waitForFunction(() => !!document.querySelector('.fe-ask-turn .fe-ask-meta')?.textContent.trim(), { timeout: 20000 }).catch(() => null);
  await sleep(300);
  const answer = await page.$eval('.fe-ask-turn .fe-ask-a', a => a.textContent.trim().slice(0, 40));

  // Copy the whole chat.
  await menu('Copy chat');
  await sleep(300);
  const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => '');
  check(/^# What is this file\?/.test(clip) && /## What is this file\?/.test(clip) && /readme\.md/.test(clip), `Copy chat puts the chat on the clipboard as markdown: ${JSON.stringify(clip.slice(0, 120))}`);

  // Save one answer, then the whole chat, to Notes.
  const before = readdirSync(h.notesDir).filter(f => f.startsWith('chat-'));
  await page.hover('.fe-ask-turn');
  await page.click('.fe-ask-turn [data-act="note"]');
  await page.waitForFunction(() => /Saved to Notes as chat-/.test(document.getElementById('fe-toast')?.textContent ?? ''), { timeout: 5000 }).catch(() => null);
  const toast = await page.$eval('#fe-toast', t => t.textContent).catch(() => '');
  const saved = readdirSync(h.notesDir).filter(f => f.startsWith('chat-') && !before.includes(f));
  const text = saved[0] ? readFileSync(join(h.notesDir, saved[0]), 'utf8') : '';
  check(saved.length === 1 && /## What is this file\?/.test(text) && text.includes(answer.slice(0, 15)), `an answer saves to Notes as its own note: ${JSON.stringify({ toast, saved, head: text.slice(0, 80) })}`);
  await sleep(1200);
  await menu('Save to Notes');
  await sleep(800);
  check(readdirSync(h.notesDir).filter(f => f.startsWith('chat-')).length === before.length + 2, 'the whole chat saves to Notes too');

  // A title of its own, in the header and in the list.
  await page.click('#fe-ask-title');
  await page.keyboard.type('The fixture');
  await page.keyboard.press('Enter');
  await sleep(200);
  check(await title() === 'The fixture', 'clicking the title renames the chat');
  await page.click('#fe-ask-title');
  await page.keyboard.type('Never mind');
  await page.keyboard.press('Escape');
  await sleep(200);
  check(await title() === 'The fixture', 'Esc leaves the title as it was');
  await page.click('#fe-ask-hist-btn');
  await sleep(300);
  const listed = await rows('#fe-ask-hist');
  check(listed.length === 1 && listed[0].t === 'The fixture' && /^\d\d:\d\d · gemma4-e4b-warm$/.test(listed[0].m), `the list has its title, its time and its model under it: ${JSON.stringify(listed)}`);
  await shot(page, 'ask-chat-list');
  await page.hover('#fe-ask-hist .fe-ask-h');
  await page.click('#fe-ask-hist .fe-ask-h-name');
  await page.keyboard.type('What it holds');
  await page.keyboard.press('Enter');
  await sleep(200);
  check((await rows('#fe-ask-hist'))[0]?.t === 'What it holds' && await title() === 'What it holds', 'a row renames its chat too');
  await page.keyboard.press('Escape');
  await sleep(200);

  // Leaving an answer while it comes.
  await page.click('#fe-ask-new');
  await page.type('#fe-ask-q', 'Stream code slowly');
  await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta');
  await page.waitForFunction(() => document.getElementById('fe-ask-title').textContent === 'Stream code slowly', { timeout: 3000 }).catch(() => null);
  await page.click('#fe-ask-new');
  await sleep(200);
  const away = await title();
  let slow;
  for (let i = 0; i < 40; i++) {
    const all = await h.store.get('bfb-ask-history-v1').then(v => (typeof v === 'string' ? JSON.parse(v) : v) ?? {});
    slow = Object.values(all).flat().find(c => c.title === 'Stream code slowly');
    if (slow?.turns[0].a) break;
    await sleep(500);
  }
  check(away === 'New chat' && !!slow?.turns[0].a && !slow.turns[0].stopped && !slow.turns[0].pending, `an answer left behind finishes in its own chat: ${JSON.stringify(slow?.turns[0])}`);

  // Two questions sent before the file has even been read, then New chat: both stay in the chat they were asked in.
  await page.evaluate(() => {
    const q = document.getElementById('fe-ask-q');
    for (const t of ['Race one', 'Race two']) { q.value = t; q.dispatchEvent(new Event('input')); q.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', metaKey: true, bubbles: true, cancelable: true })); }
    document.getElementById('fe-ask-new').click();
  });
  let race = [];
  for (let i = 0; i < 30; i++) {
    const all = await h.store.get('bfb-ask-history-v1').then(v => (typeof v === 'string' ? JSON.parse(v) : v) ?? {});
    race = Object.values(all).flat().filter(c => c.turns.some(t => /^Race/.test(t.q)));
    if (race[0]?.turns.length === 2 && race[0].turns.every(t => !t.pending)) break;
    await sleep(300);
  }
  check(race.length === 1 && !!race[0].id && race[0].turns.map(t => t.q).join() === 'Race one,Race two' && !!race[0].turns[0].stopped && !!race[0].turns[1].a, `two questions sent at once stay in their own chat, the first stopped: ${JSON.stringify(race.map(c => ({ id: !!c.id, turns: c.turns.map(t => [t.q, !!t.stopped, !!t.pending, t.a.slice(0, 20)]) })))}`);
  check(await title() === 'New chat', 'and the new chat is empty');
  // Deleted the way a page deletes one: a history that only lacks it reads as an older copy, and the tab puts it back.
  await h.store.set('bfb-ask-deleted-v1', { [race[0].id]: Date.now() });
  await h.store.edit('bfb-ask-history-v1', all => { for (const k of Object.keys(all)) all[k] = all[k].filter(c => !c.turns.some(t => /^Race/.test(t.q))); });
  await sleep(200);

  // The window: the chat, every other chat, and the file.
  await page.click('#fe-ask-hist-btn');
  await sleep(200);
  await page.evaluate(() => [...document.querySelectorAll('#fe-ask-hist .fe-ask-h')].find(r => /What it holds/.test(r.textContent)).querySelector('.fe-ask-h-open').click());
  await sleep(300);
  await page.click('#fe-ask-large');
  await sleep(500);
  const big = await page.evaluate(() => {
    const boxEl = document.querySelector('.fe-ask-large-box').getBoundingClientRect(), side = document.querySelector('.fe-ask-side').getBoundingClientRect();
    const a = document.querySelector('.fe-ask-large-box .fe-ask-turn').getBoundingClientRect(), t = document.querySelector('.fe-ask-large-box .fe-ask-top').getBoundingClientRect();
    return { w: Math.round(boxEl.width), turns: document.querySelectorAll('.fe-ask-large-box .fe-ask-turn').length, side: Math.round(side.width), column: Math.round(a.width), topInside: t.top >= boxEl.top, beside: side.right <= t.left + 1 && Math.abs(side.height - boxEl.height) < 4, pressed: document.getElementById('fe-ask-large').getAttribute('aria-pressed') };
  });
  check(big.w >= 900 && big.turns === 1 && big.side >= 220 && big.column <= 762 && big.topInside && big.beside && big.pressed === null, `Open large puts the same chat in a window, in a readable column, with a side: ${JSON.stringify(big)}`);
  check((await rows('.fe-ask-side')).length === 2, `the side lists this file's chats: ${JSON.stringify(await rows('.fe-ask-side'))}`);
  await page.mouse.move(700, 600);
  await sleep(400);
  await shot(page, 'ask-chat-large');

  // Another file's chat, filed beforehand, opens in place.
  const other = h.fixture + '/rows.tsv';
  await h.store.edit('bfb-ask-history-v1', v => { const all = (typeof v === 'string' ? JSON.parse(v) : v) ?? {}; all[other] = [{ id: 'oth1', at: Date.now() - 864e5, title: 'Rows of what', turns: [{ q: 'Rows of what', a: 'Of **names**.', model: 'gemini-3.8-flash', ms: 900, at: Date.now() - 864e5 }, { q: 'And how many?', a: 'Two.', model: 'gemini-3.8-flash', ms: 700, at: Date.now() - 1000 }] }]; return typeof v === 'string' ? JSON.stringify(all) : all; });
  await sleep(400);
  await page.evaluate(() => document.querySelector('.fe-ask-side .fe-seg [data-v="all"]').click());
  await sleep(300);
  const all = await rows('.fe-ask-side');
  check(all.length === 3 && all.some(r => /^rows\.tsv · .+ · gemini-3\.8-flash$/.test(r.m)), `Everywhere lists every chat, with its file: ${JSON.stringify(all)}`);
  const days = await page.$$eval('.fe-ask-side .fe-ask-rows > .sect', d => d.map(x => x.textContent));
  check(days[0] === 'Today' && new Set(days).size === days.length, `under the day each was held: ${days}`);
  await page.type('.fe-ask-side .fe-ask-find', 'rows');
  await sleep(150);
  check((await rows('.fe-ask-side')).length === 1, 'Find narrows the list by title or file');
  const url = page.url();
  await page.click('.fe-ask-side .fe-ask-h-open');
  await sleep(400);
  const swapped = await page.evaluate(() => ({ title: document.getElementById('fe-ask-title').textContent, about: document.querySelector('.fe-ask-ctx').textContent.trim(), days: [...document.querySelectorAll('.fe-ask-day')].map(d => d.textContent), turns: document.querySelectorAll('.fe-ask-turn').length }));
  check(swapped.title === 'Rows of what' && swapped.about === 'rows.tsv' && swapped.turns === 2 && swapped.days.length === 2 && page.url() === url, `a chat about another file opens in the window, day by day: ${JSON.stringify(swapped)}`);
  await page.click('#fe-ask-side-tab [data-v="file"]');
  await page.waitForSelector('.fe-ask-file-body .fe-ql-table', { timeout: 4000 }).catch(() => null);
  const file = await page.evaluate(() => ({ name: document.querySelector('.fe-ask-file-name').textContent, table: !!document.querySelector('.fe-ask-file-body .fe-ql-table'), facts: document.querySelector('.fe-ask-file-facts').textContent }));
  check(file.name === 'rows.tsv' && file.table && /rows|lines/.test(file.facts), `File shows what the chat is about, as the preview does: ${JSON.stringify(file)}`);
  await page.mouse.move(700, 600);
  await sleep(400);
  await shot(page, 'ask-chat-file');
  await page.click('.fe-ask-side [data-fold]');
  await sleep(200);
  check(!(await page.$eval('.fe-ask-side', e => e.checkVisibility())) && await page.$eval('#fe-ask-side-btn', e => e.checkVisibility()), 'the side folds away, with a button to bring it back');
  await shot(page, 'ask-chat-folded');
  await page.click('#fe-ask-side-btn');
  await sleep(200);
  check(await page.$eval('.fe-ask-side', e => e.checkVisibility() && e.dataset.tab === 'file'), 'and comes back on the tab it had');
  await page.click('.fe-ask-ctx [data-ask-page]');
  await page.waitForSelector('.fe-ask-file-body .fe-md', { timeout: 4000 }).catch(() => null);
  check(await page.$eval('.fe-ask-file-name', e => e.textContent) === 'readme.md', 'going back to the page brings its file');

  // An answer with a table and a link to a file: it holds still while it comes, and the file opens beside it.
  writeFileSync(join(h.fixture, 'budget.csv'), 'item,cost\nfleece,12\n');
  writeFileSync(h.lmSays, '| Bed | Crop | Sow | Transplant | Water |\n|---|---|---|---|---|\n| North | Tomato, Brandywine and San Marzano | 3 March | 28 April | 07:00 daily |\n\nSee [the budget](budget.csv).');
  await page.click('#fe-ask-new');   // the stand-in answers to words of the chat so far too
  await page.type('#fe-ask-q', 'What is planted?');
  await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta');
  await page.waitForSelector('.fe-ask-turn:last-child .fe-ask-a a[href$="budget.csv"]', { timeout: 15000 });
  await sleep(400);
  const at = page.url();
  await page.click('.fe-ask-turn:last-child .fe-ask-a a[href$="budget.csv"]');
  await page.waitForSelector('.fe-ask-file-body .fe-ql-table', { timeout: 4000 }).catch(() => null);
  const linked = await page.evaluate(() => ({ file: document.querySelector('.fe-ask-file-name').textContent, back: !!document.querySelector('.fe-ask-side [data-up]')?.checkVisibility(), open: !!document.querySelector('.fe-ask-large'), turns: document.querySelectorAll('.fe-ask-large .fe-ask-turn').length }));
  check(linked.file === 'budget.csv' && linked.back && linked.open && linked.turns === 1 && page.url() === at, `a file an answer links to opens beside it, and the chat stays: ${JSON.stringify(linked)}`);
  await shot(page, 'ask-chat-link');
  await page.click('.fe-ask-side [data-up]');
  await sleep(200);
  check(await page.$eval('.fe-ask-file-name', e => e.textContent) === 'readme.md', 'and its arrow goes back');
  const ground = await page.evaluate(() => { const bg = s => getComputedStyle(document.querySelector(s)); return { box: /gradient/.test(bg('.fe-ask-large-box').backgroundImage), glass: bg('.fe-ask-large-box > #fe-ask').backgroundColor !== 'rgba(0, 0, 0, 0)' }; });
  check(ground.box && ground.glass, `the window has the sky and one sheet of glass, as Settings has: ${JSON.stringify(ground)}`);

  // A star keeps a chat on top, under its own heading.
  await page.click('#fe-ask-side-tab [data-v="chats"]');
  await page.$eval('.fe-ask-side .fe-ask-find', f => { f.value = ''; f.dispatchEvent(new Event('input')); });
  await page.hover('.fe-ask-side .fe-ask-h[data-chat="oth1"]');
  await page.click('.fe-ask-side .fe-ask-h[data-chat="oth1"] .fe-ask-h-star');
  await sleep(200);
  const top1 = await page.evaluate(() => ({ head: document.querySelector('.fe-ask-side .sect').textContent, first: document.querySelector('.fe-ask-side .fe-ask-h').dataset.chat, stars: document.querySelectorAll('.fe-ask-side .fe-ask-h[data-star]').length }));
  check(top1.head === 'Starred' && top1.first === 'oth1' && top1.stars === 1, `a starred chat goes to the top of the list: ${JSON.stringify(top1)}`);
  await page.mouse.move(700, 600);
  await sleep(200);
  await shot(page, 'ask-chat-starred');

  await page.setViewport({ width: 600, height: 800 });
  await sleep(300);
  const small = await page.evaluate(() => document.querySelector('.fe-ask-side').checkVisibility());
  await page.click('#fe-ask-side-btn');
  await sleep(200);
  const pulled = await page.evaluate(() => document.querySelector('.fe-ask-side').checkVisibility());
  check(!small && pulled, 'on a narrow screen the side starts away and comes over the chat when asked');
  await shot(page, 'ask-chat-narrow');
  await page.setViewport({ width: 1400, height: 900 });
  await sleep(300);

  await page.keyboard.press('Escape');
  await sleep(400);
  const back = await page.evaluate(() => ({ gone: !document.querySelector('.fe-ask-large'), inSide: !!document.getElementById('fe-ask-thread')?.closest('#fe-side'), turns: document.querySelectorAll('#fe-ask-thread .fe-ask-turn').length }));
  check(back.gone && back.inSide && back.turns === linked.turns, `Esc puts the chat back in the sidebar with nothing lost: ${JSON.stringify(back)}`);
  await shot(page, 'ask-chat-side');
} catch (e) {
  check(false, `walk stopped: ${String(e.message).split('\n')[0]}`);
} finally {
  await h.close();
  console.log(results.join('\n'));
}
