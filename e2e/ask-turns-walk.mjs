// Ask's answers say what they cost and how they ended: the line under each
// names the model, and one above it says how long it took and opens to what it
// read; an answer that fails says why with Retry, and stays in the chat's history; a stopped answer keeps the
// model that gave it; and an answer streams as markdown, so a code block is a
// code block before it ends. Runs over a stand-in lm.
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, SHOTS, THEME } from './harness.mjs';

const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const sfx = THEME === 'light' ? '-light' : '';
const h = await launch({ lmStub: true });
const last = '#fe-ask-thread .fe-ask-turn:last-of-type';
const send = async (p, text) => { await p.type('#fe-ask-q', text); await p.keyboard.down('Meta'); await p.keyboard.press('Enter'); await p.keyboard.up('Meta'); };
try {
  await h.store.set('bfb-theme', THEME);
  await h.store.set('bfb-lens-v1', 'ask');
  const page = await h.browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  await page.goto('file://' + h.fixture + '/readme.md', { waitUntil: 'load' });
  await page.waitForFunction(() => JSON.parse(document.getElementById('fe-ask-model')?.dataset.opts || '[]').length > 1, { timeout: 15000 });

  await send(page, 'What is this file?');
  await page.waitForFunction(s => document.querySelector(s + ' .fe-ask-meta')?.textContent, { timeout: 10000 }, last);
  const meta = await page.$eval(last + ' .fe-ask-meta', m => m.textContent);
  const work = await page.$eval(last + ' .fe-ask-work', w => ({ row: w.querySelector('summary').textContent.trim(), open: w.open, rows: [...w.querySelectorAll('li')].map(l => l.textContent) }));
  check(meta === 'gemma4-e4b-warm' && work.row === 'Worked 1.2 s' && !work.open && work.rows.join() === 'Read readme.md,1,204 tokens in, 388 out', `the line under an answer names the model, and the one above opens to what went into it: ${JSON.stringify({ meta, work })}`);

  // Mid-stream, the open code fence already draws as a code block.
  await send(page, 'Stream code');
  await page.waitForFunction(s => /const a/.test(document.querySelector(s + ' .fe-ask-a')?.textContent ?? ''), { timeout: 10000 }, last);
  const mid = await page.$eval(last + ' .fe-ask-a', a => ({ pre: !!a.querySelector('pre'), ticks: a.textContent.includes('```') }));
  check(mid.pre && !mid.ticks, `while it streams, an open code block draws as code: ${JSON.stringify(mid)}`);
  const doing = await page.$eval(last + ' .fe-ask-work', w => ({ live: w.classList.contains('live'), say: w.querySelector('[data-say]').textContent }));
  check(doing.live && doing.say === 'Writing', `one line says what the model is doing: ${JSON.stringify(doing)}`);
  await page.screenshot({ path: join(SHOTS, `ask-streaming-code${sfx}.png`), clip: { x: 0, y: 40, width: 380, height: 760 } });

  // Stop it before it ends: the real model stays on the answer.
  await page.click('#fe-ask-go'); await sleep(200);
  const stoppedMeta = await page.$eval(last + ' .fe-ask-meta', m => m.textContent);
  check(stoppedMeta === 'gemma4-e4b-warm · stopped', `a stopped answer keeps its model: ${stoppedMeta}`);

  // Continue asks for the rest of it, and only the last answer offers that.
  await page.click(last + ' [data-act="goon"]');
  await page.waitForFunction(s => document.querySelector(s + ' .fe-ask-q')?.textContent === 'Continue' && document.querySelector(s + ' .fe-ask-meta')?.textContent, { timeout: 15000 }, last);
  const contArgs = h.lmCalls().filter(c => c.args[0] === 'q').at(-1).args, cont = contArgs.at(-1);
  // Kept to the document, a small model says the missing half is not in it.
  const contTold = contArgs[contArgs.indexOf('--system') + 1];
  check(/rest of your answer does not have to be in it/.test(contTold) && !/ONLY the provided document/.test(contTold), `and is not kept to the document for it: ${JSON.stringify(contTold.slice(0, 80))}`);
  check(/cut off/.test(cont) && /const a = 1;/.test(cont) && !(await page.$$eval('.fe-ask-goon', b => b.some(x => x.checkVisibility()))), 'Continue gives the model the end of the stopped answer');
  await page.click('#fe-ask-new'); await sleep(200);

  // Ask again takes the last answer's place, with Undo; so does an edited question.
  await send(page, 'First words');
  await page.waitForFunction(s => document.querySelector(s + ' .fe-ask-meta')?.textContent, { timeout: 10000 }, last);
  const turnsAre = () => page.$$eval('#fe-ask-thread .fe-ask-turn .fe-ask-q', q => q.map(x => x.textContent));
  await page.hover(last);
  await page.click(last + ' [data-act="again"]');
  await page.waitForFunction(s => document.querySelectorAll('#fe-ask-thread .fe-ask-turn').length === 1 && document.querySelector(s + ' .fe-ask-meta')?.textContent, { timeout: 10000 }, last);
  check((await turnsAre()).join() === 'First words' && h.lmCalls().filter(c => c.args[0] === 'q' && c.args.at(-1) === 'First words').length === 2, 'Ask again asks the same question, in its place');
  await page.hover(last);
  await page.click(last + ' [data-act="edit"]');
  await page.waitForSelector('.fe-ask-edit textarea');
  await page.screenshot({ path: join(SHOTS, `ask-edit-question${sfx}.png`), clip: { x: 0, y: 40, width: 380, height: 760 } });
  await page.keyboard.press('Escape');
  check(!(await page.$('.fe-ask-edit')) && (await turnsAre()).join() === 'First words', 'Esc leaves the question as it was');
  await page.click(last + ' [data-act="edit"]');
  await page.click('.fe-ask-edit textarea', { count: 3 });
  await page.keyboard.type('Second words');
  await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta');
  await page.waitForFunction(s => document.querySelector(s + ' .fe-ask-q')?.textContent === 'Second words' && document.querySelector(s + ' .fe-ask-meta')?.textContent, { timeout: 10000 }, last);
  check((await turnsAre()).join() === 'Second words' && await page.$eval('#fe-ask-title', t => t.textContent) === 'Second words', `an edited question takes the old one's place and names the chat: ${await turnsAre()}`);
  await page.click('#fe-toast .fe-toast-act'); await sleep(300);
  check((await turnsAre()).join() === 'First words' && !!(await page.$eval(last + ' .fe-ask-a', a => a.textContent.trim())), `Undo brings the question and its answer back: ${await turnsAre()}`);

  // An earlier question goes on in a chat of its own, and the first one stays whole.
  await send(page, 'Then this');
  await page.waitForFunction(s => document.querySelector(s + ' .fe-ask-q')?.textContent === 'Then this' && document.querySelector(s + ' .fe-ask-meta')?.textContent, { timeout: 10000 }, last);
  const chats = async () => Object.values(await h.store.get('bfb-ask-history-v1').then(v => (typeof v === 'string' ? JSON.parse(v) : v))).flat().map(c => c.turns.map(t => t.q).join('|'));
  await page.hover('#fe-ask-thread .fe-ask-turn');
  await page.click('#fe-ask-thread .fe-ask-turn [data-act="edit"]');
  await page.click('.fe-ask-edit textarea', { count: 3 });
  await page.keyboard.type('Another way');
  await page.click('.fe-ask-edit [data-do="ask"]');
  await page.waitForFunction(s => document.querySelector(s + ' .fe-ask-q')?.textContent === 'Another way' && document.querySelector(s + ' .fe-ask-meta')?.textContent, { timeout: 10000 }, last);
  await sleep(300);
  check((await turnsAre()).join() === 'Another way' && (await chats()).includes('First words|Then this'), `an earlier question goes on in a new chat, and the old one is kept: ${JSON.stringify(await chats())}`);

  await send(page, 'Fail please');
  await page.waitForSelector(last + ' .fe-ask-err', { timeout: 10000 });
  const err = await page.$eval(last + ' .fe-ask-err', e => e.textContent.trim());
  check(/took too long/.test(err) && /Retry/.test(err), `a failed answer says why and offers Retry: ${err}`);
  await page.screenshot({ path: join(SHOTS, `ask-error${sfx}.png`), clip: { x: 0, y: 40, width: 380, height: 760 } });
  const before = await page.$$eval('#fe-ask-thread .fe-ask-turn', t => t.length);
  await page.click(last + ' [data-act="retry"]');
  await page.waitForFunction(s => !document.querySelector(s + ' .fe-ask-err'), { timeout: 10000, polling: 20 }, last);
  await page.waitForSelector(last + ' .fe-ask-err', { timeout: 10000 });
  const retried = await page.$eval(last + ' .fe-ask-q', q => q.textContent);
  const after = await page.$$eval('#fe-ask-thread .fe-ask-turn', t => t.length);
  check(retried === 'Fail please' && after === before, `Retry asks the same question again, in its own place: ${retried}, ${after} of ${before}`);

  // Another model answers in place of the one that failed.
  await page.click(last + ' [data-act="instead"]');
  await page.waitForSelector('.fe-ask-qmenu .fe-ctx-item');
  await page.$$eval('.fe-ask-qmenu .fe-ctx-item', rs => rs.find(r => /gemini-3\.8-flash/.test(r.textContent)).click());
  await sleep(1500);
  check(/gemini-3\.8-flash/.test(h.lmCalls().filter(c => c.args[0] === 'gemini').at(-1)?.args.join(' ') ?? ''), 'Another model asks the one picked');

  // Asked again and answered, the question is not left in the box to be sent once more.
  await page.click('#fe-ask-q', { count: 3 }); await page.keyboard.press('Backspace');
  writeFileSync(h.lmDown, '');
  await send(page, 'Which line comes second?');
  await page.waitForFunction(s => /not running/.test(document.querySelector(s + ' .fe-ask-err')?.textContent ?? ''), { timeout: 10000 }, last);
  const light = () => page.$eval('.fe-ask-model > .dot', d => d.className);
  await page.waitForFunction(() => !document.querySelector('.fe-ask-model > .dot').classList.contains('ready'), { timeout: 5000 }).catch(() => null);
  check(!/ready/.test(await light()) && await page.$eval('#fe-ask-q', q => q.value) === 'Which line comes second?', `a model that is not running loses its green light, and the question waits in the box: ${await light()}`);
  // Start wakes this Mac's model and asks again by itself.
  await page.screenshot({ path: join(SHOTS, `ask-model-down${sfx}.png`), clip: { x: 0, y: 40, width: 380, height: 760 } });
  await page.click(last + ' [data-act="start"]');
  await page.waitForFunction(s => document.querySelector(s + ' .fe-ask-meta')?.textContent, { timeout: 10000 }, last);
  check(!existsSync(h.lmDown) && await page.$eval('#fe-ask-q', q => q.value) === '', 'Start wakes the model, asks again, and takes the question out of the box');

  // Reopened from history, the failure and the stop still show as they were.
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe-ask-hist-btn');
  await page.click('#fe-ask-hist-btn');
  await page.click('#fe-ask-hist .fe-ask-h-open'); await sleep(200);
  const back = await page.$$eval('#fe-ask-thread .fe-ask-turn', ts => ts.map(t => t.querySelector('.fe-ask-err') ? 'error' : `${t.querySelector('.fe-ask-work > summary').textContent.trim()} ${t.querySelector('.fe-ask-meta').textContent}`));
  check(back.length === 3 && back[0] === 'Worked 1.2 s gemma4-e4b-warm' && back[1] === 'error' && back[2] === 'Worked 1.2 s gemma4-e4b-warm', `history keeps each turn as it ended: ${JSON.stringify(back)}`);
  const sent = h.lmCalls().filter(c => c.args[0] === 'q').at(-1);
  check(!/Fail please\nA:/.test(sent?.args.at(-1) ?? ''), 'a failed turn is not sent as part of the chat so far');
  // The failed question went back into the box, so it is cleared first.
  await page.click('#fe-ask-new'); await sleep(200);   // the stand-in answers to words of the chat so far too
  await page.click('#fe-ask-q', { count: 3 }); await page.keyboard.press('Backspace');
  await send(page, 'Say nothing');
  await page.waitForFunction(s => document.querySelector(s + ' .fe-ask-q')?.textContent === 'Say nothing' && document.querySelector(s + ' .fe-ask-err'), { timeout: 10000 }, last);
  const none = await page.$eval(last + ' .fe-ask-err', e => e.textContent.trim());
  check(/sent back nothing/.test(none) && /Retry/.test(none), `an empty answer is named as one, with Retry: ${none}`);
} finally {
  for (const r of results) console.log(r);
  await h.close();
}
