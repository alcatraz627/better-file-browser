// Talking to bfb: the microphone in a text box writes at the caret and sends
// nothing, Esc drops it, and the Talk window sorts what was said into a note
// (with its reminder), the chat, search, a place or feedback, on one press. On
// a decision page, spoken answers fill in the form, with Undo.
// Chrome's stand-in microphone beeps and a stand-in `lm` says what a walk
// writes, so no voice and no model is used.
//
//   node e2e/voice-walk.mjs      (BFB_THEME=light for the light theme)
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, applyTheme, shot } from './harness.mjs';

let failed = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}${ok || got === undefined ? '' : `  got: ${JSON.stringify(got)}`}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms = 15000) => { const end = Date.now() + ms; for (;;) { const v = await fn(); if (v || Date.now() > end) return v; await sleep(80); } };

const h = await launch({ lmStub: true, args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
try {
  await h.store.edit('bfb-settings-v1', s => { s.notesRoot = h.notesDir; });
  const page = await h.open();
  await applyTheme(page);
  const key = async (k, mod) => { if (mod) await page.keyboard.down(mod); await page.keyboard.press(k); if (mod) await page.keyboard.up(mod); };
  const talk = () => key('KeyM', 'Alt');
  const state = sel => page.$eval(sel, e => e.dataset.state).catch(() => '');
  const says = words => writeFileSync(h.hears, words);
  /** One turn at the microphone that is `sel`: talk, wait until it hears, stop, wait until it has written. */
  const turn = async (sel, words) => { says(words); await talk(); await until(async () => await state(sel) === 'listening'); await sleep(500); await talk(); return until(async () => await state(sel) === 'off'); };
  const notesNow = () => readdirSync(h.notesDir).filter(f => f.endsWith('.md'));

  // In a text box: the words land at the caret.
  await page.evaluate(() => document.querySelector('#fe-rail-ask')?.click());
  await until(() => page.$eval('#fe-ask-q', q => !q.readOnly));
  await page.focus('#fe-ask-q');
  await page.keyboard.type('Before  after');
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowLeft');
  const micAt = () => page.evaluate(() => { const b = document.querySelector('.fe-voice'), t = document.getElementById('fe-ask-q'), r = b?.getBoundingClientRect(), q = t.getBoundingClientRect(); return b && { in: r.right <= q.right + 1 && r.bottom <= q.bottom + 1 && r.left >= q.left && r.top >= q.top - 1, title: b.title, n: document.querySelectorAll('.fe-voice').length }; });
  await until(async () => (await micAt())?.in);
  const at = await micAt();
  check(at?.in && at.n === 1 && at.title === 'Talk', 'a text box in use has one microphone, inside its corner', at);
  await page.evaluate(() => { const d = document.createElement('div'); d.id = 'walk-push'; d.style.height = '40px'; document.getElementById('fe-ask-q').parentElement.prepend(d); });
  await sleep(200);
  check((await micAt()).in, 'and it follows when something above moves the box', await micAt());
  await page.evaluate(() => document.getElementById('walk-push').remove());
  await shot(page, 'voice-box');
  says('the kettle');
  await talk();
  check(await until(async () => await state('.fe-voice') === 'listening'), 'the talk key starts it listening');
  await sleep(1300);
  const live = await page.$eval('.fe-voice', b => ({ time: b.textContent.trim(), lv: Number(b.style.getPropertyValue('--lv')), on: document.activeElement.id }));
  check(live.time === '0:01' && live.lv > 0 && live.on === 'fe-ask-q', 'the time runs, the ring moves and the caret stays in the box', live);
  await shot(page, 'voice-box-live');
  await talk();
  check(await until(() => page.$eval('#fe-ask-q', q => q.value === 'Before the kettle after')), 'the words go in at the caret with one space each side', await page.$eval('#fe-ask-q', q => q.value));
  check(!h.lmCalls().some(c => c.args[0] === 'q'), 'and nothing is sent');
  await page.keyboard.down('Meta'); await page.keyboard.press('KeyZ', { commands: ['Undo'] }); await page.keyboard.up('Meta');
  check(await page.$eval('#fe-ask-q', q => q.value) === 'Before  after', '⌘Z takes them out again', await page.$eval('#fe-ask-q', q => q.value));
  says('dropped');
  await page.click('.fe-voice');
  await until(async () => await state('.fe-voice') === 'listening');
  await page.keyboard.press('Escape');
  await sleep(700);
  const calls = () => existsSync(h.hearCalls) ? readFileSync(h.hearCalls, 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  check(await page.$eval('#fe-ask-q', q => q.value) === 'Before  after' && await state('.fe-voice') === 'off' && await page.evaluate(() => document.activeElement.id === 'fe-ask-q'), 'Esc drops it and leaves the box as it was');
  const heard = calls().filter(c => c.args[0] === 'hear' && c.args[1] !== 'intent');
  check(heard.length === 1 && heard[0].bytes > 1000 && heard[0].args.includes('--no-save') && !existsSync(heard[0].args[1]), 'one recording was read, asked not to be kept, and is gone', heard);
  writeFileSync(h.hearsError, 'Get the speech model first.');
  await turn('.fe-voice', '');
  check(await until(() => page.$eval('#fe-toast', t => t.textContent.includes('Get the speech model first.'))), 'a Mac that cannot listen says why', await page.$eval('#fe-toast', t => t.textContent));
  writeFileSync(h.hearsError, '');
  await page.$eval('#fe-ask-q', q => { q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); q.blur(); });
  check(!await page.$('.fe-voice'), 'the microphone leaves with the caret');

  // Every way in names the key.
  await h.store.edit('bfb-settings-v1', o => { o.tooltips = true; });
  const tip = async sel => {
    await page.mouse.move(700, 500); await sleep(120);
    await page.hover(sel);
    await page.waitForSelector('#fe-hint.on', { timeout: 2000 }).catch(() => null);
    return page.$eval('#fe-hint', e => ({ says: e.innerText.replace(/\s+/g, ' ').trim(), keys: [...e.querySelectorAll('kbd')].map(k => k.textContent) })).catch(() => null);
  };
  let t = await tip('#fe-talk-btn');
  check(t?.keys.join() === '⌥M' && t.says === 'Talk note, question or search ⌥M', 'the Talk button says what it is and names its key', t);
  await sleep(150);
  await shot(page, 'voice-tip');
  // Talk, from anywhere: a note with its reminder.
  const pick = () => page.evaluate(() => ({ words: document.querySelector('.fe-talk textarea').value, to: document.querySelector('.fe-talk [data-variant="solid"][data-to]')?.dataset.to, on: document.activeElement?.dataset?.to, ring: document.querySelector('.fe-talk-when:not([hidden])')?.textContent.trim() }));
  const before = notesNow().length;
  says('Make a note that the kettle has boiled, and remind me tomorrow at 4 pm.');
  await talk();
  check(await until(async () => await state('.fe-talk') === 'listening'), 'away from a text box the key opens Talk, listening');
  await sleep(600);
  await shot(page, 'voice-talk-live');
  await talk();
  await until(async () => (await pick()).words);
  let p = await pick();
  check(p.words === 'The kettle has boiled' && p.to === 'note' && p.on === 'note' && /Remind me .*16:00/.test(p.ring ?? ''), 'it hears a note and its time, with Note under the keys', p);
  check(notesNow().length === before, 'nothing is saved before a press');
  t = await tip('.fe-talk [data-talk]');
  check(t?.keys.join() === '⌥M', 'and so does the microphone in Talk', t);
  t = await tip('.fe-talk [data-to="note"]');
  check(t?.keys.join() === '⌘↩', 'and the place it picked says what sends it there', t);
  await page.mouse.move(5, 5);
  await page.evaluate(() => document.getElementById('fe-toast').classList.remove('show')); await sleep(300);
  await shot(page, 'voice-talk-note');
  await page.keyboard.press('Enter');
  const made = await until(() => notesNow().map(f => readFileSync(join(h.notesDir, f), 'utf8')).find(t => t.includes('The kettle has boiled')));
  check(!!made && /T\d\d:\d\d:\d\dZ/.test(made) && !await page.$('.fe-talk'), 'Enter saves the note with its reminder and closes Talk', made);

  // The chat gets the words, not a send; another place is one arrow away.
  await turn('.fe-talk', 'What does this folder hold?').catch(() => {});
  p = await pick();
  check(p.to === 'ask' && p.on === 'ask', 'a question is meant for the chat', p);
  await page.keyboard.press('ArrowRight');
  check((await pick()).on === 'search', 'an arrow moves to the next place');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('Enter');
  check(await until(() => page.$eval('#fe-ask-q', q => q.value === 'What does this folder hold?')) && !h.lmCalls().some(c => c.args[0] === 'q'), 'Ask puts it in the chat box and does not send it');

  // A line that names no place is offered as a note at once, then as what the local model makes of it.
  await page.$eval('#fe-ask-q', q => { q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); q.blur(); });
  writeFileSync(h.hearsIntent, JSON.stringify({ kind: 'app_action', text: 'the plans', when: '' }));
  await turn('.fe-talk', 'The plans folder, please.');
  check(await until(async () => (await pick()).to === 'open'), 'with no place named, the local model picks one', await pick());
  await key('Enter', 'Meta');
  check(await until(() => page.$eval('.fe-pal-q input', i => i.value).catch(() => '')) === 'The plans folder, please.', 'Open looks for it by name');
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');   // the first clears the words, the second closes

  await turn('.fe-talk', 'Feedback: the tabs jump when I scroll.');
  await page.keyboard.press('Enter');
  check(await until(() => page.$eval('.fe-bug textarea', t => t.value === 'The tabs jump when I scroll.').catch(() => false)), 'Feedback opens its box with the words, not filed yet');
  await page.keyboard.press('Escape');

  says('');
  await talk(); await until(async () => await state('.fe-talk') === 'listening'); await sleep(400); await talk();
  check(await until(() => page.$eval('.fe-talk-say', s => s.textContent === 'Nothing heard')), 'silence says so');
  await page.keyboard.press('Escape');
  check(await until(async () => !await page.$('.fe-talk')), 'Esc closes Talk');

  // A decision page is filled in by voice: what changed is listed, Undo takes it back, and nothing is sent.
  const dir = join(h.dpRegistry, 'tea');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'config.json'), JSON.stringify({ title: 'Tea shop', storageKey: 'tea', copyHeader: 'tea',
    decisions: [{ id: 'D1', question: 'Which teapot should we order?', options: [{ code: 'a', label: 'Glass, 1 litre', rec: true }, { code: 'b', label: 'Clay, 600 ml' }] }, { id: 'D2', question: 'When do we open on Sundays?', options: [{ code: 'a', label: 'At ten', rec: true }, { code: 'b', label: 'At noon' }] }],
    sections: [{ id: 's1', title: 'Window sign', read: 'Fresh tea daily' }] }));
  await page.goto(`file://${dir}/`, { waitUntil: 'load' });
  await page.waitForSelector('#fe-dp-speak:not([hidden])');
  await until(() => page.$eval('#fe-dp-answer-text', t => t.textContent.length > 0));
  const picks = () => page.evaluate(() => ({ d1: document.querySelector('.fe-dp-card[data-id="D1"] input:checked')?.value, d2: document.querySelector('.fe-dp-card[data-id="D2"] input:checked')?.value, s1: document.querySelector('.fe-dp-card[data-id="s1"] .fe-dp-agree-sw').checked, note: document.querySelector('.fe-dp-card[data-id="D1"] textarea')?.value, end: document.querySelector('#fe-dp-endnotes').value }));
  const speak = async words => {
    says(words);
    await page.keyboard.press('v');
    await until(async () => await state('#fe-dp-speak') === 'listening'); await sleep(500);
  };
  const reads = (fills, left = '') => writeFileSync(h.hearsForm, JSON.stringify({ fills, left }));
  reads({ 'Which teapot should we order?': 'Clay, 600 ml', 'Comment on: Which teapot should we order?': 'it keeps the heat', 'When do we open on Sundays?': 'At ten', 'Agree with: Window sign': false }, 'Water the plant.');
  await speak('The clay one, it keeps the heat. Drop the window sign. Water the plant.');
  check(await page.$eval('#fe-dp-said', c => !c.hidden && /Listening/.test(c.textContent)), 'v listens for answers');
  await shot(page, 'voice-dp-live');
  await page.keyboard.press('v');
  await until(() => page.$('#fe-dp-said .fe-dp-said-list'));
  const done = { ...(await picks()), list: await page.$$eval('#fe-dp-said li', l => l.map(x => x.innerText.replace(/\s+/g, ' ').trim())), head: await page.$eval('#fe-dp-said strong', s => s.textContent), words: await page.$$eval('#fe-dp-said q', l => l.at(-1).textContent) };
  check(done.d1 === 'b' && done.d2 === 'a' && done.s1 === false && done.note === 'it keeps the heat' && done.end === 'Water the plant.', 'the picks, the reason and the rest are filled in', done);
  check(done.head === '4 filled in' && done.list[0] === 'Which teapot should we order? Glass, 1 litre Clay, 600 ml' && done.words.startsWith('The clay one'), 'each change is listed with what was said', done);
  await sleep(400);
  await shot(page, 'voice-dp-filled');
  const asked = JSON.parse(readFileSync(h.hearForm, 'utf8')), ran = calls().at(-1).args;
  check(asked.text.startsWith('The clay one') && asked.fields.length === 6 && ran.includes('--no-save') && !ran.join(' ').includes('clay') && !h.lmCalls().some(c => c.args[0] === 'q'), 'lm on this Mac read the words, which are in no command line and are not kept', ran);
  check(!existsSync(join(dir, '.answer.json')), 'nothing is submitted');
  await page.click('#fe-dp-said [data-go="s1"]');
  check(await until(() => page.evaluate(() => document.querySelector('.fe-dp-card.current')?.dataset.id === 's1')), 'a change leads to its card');
  const card = () => page.$eval('#fe-dp-said', c => c.hidden ? '' : c.innerText.replace(/\s+/g, ' ').trim());
  // Going to a card glides the page; a click made on the way lands beside what it was aimed at.
  const topOf = () => page.$eval('#fe-dp-said', c => c.getBoundingClientRect().top);
  await until(async () => { const was = await topOf(); await sleep(150); return was === await topOf(); });
  await page.click('#fe-dp-said [data-said="undo"]');
  p = await picks();
  check(p.d1 === 'a' && p.s1 === true && !p.note && !p.end, 'Undo takes all of it back', { ...p, card: await card() });
  await speak('Clay, it keeps the heat.'); await page.keyboard.press('v');
  await until(() => page.$('#fe-dp-said .fe-dp-said-list'));
  await page.$eval('.fe-dp-card[data-id="D1"] textarea', t => { t.value += ' well'; t.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.click('#fe-dp-said [data-said="undo"]');
  p = await picks();
  check(p.d1 === 'a' && / well$/.test(p.note) && /1 edited since/.test(await card()), 'Undo leaves a note that was edited since, and says so', { ...p, card: await card() });
  await page.click('#fe-dp-said [data-said="close"]');
  await page.$eval('.fe-dp-card[data-id="D1"] textarea', t => { t.value = ''; t.dispatchEvent(new Event('input', { bubbles: true })); });
  reads({});
  await speak('Saucers are low.'); await page.keyboard.press('v');
  await until(async () => /Nothing to change/.test(await card()));
  const offered = (await picks()).end;
  await page.click('#fe-dp-said [data-said="keep"]');
  check(!offered && (await picks()).end === 'Saucers are low.', 'words that change nothing can be kept in the notes');
  await page.click('#fe-dp-said [data-said="undo"]');
  reads({}, 'Something for later.');
  await speak('Something for later.');
  await page.keyboard.press('v');
  check(await until(async () => (await picks()).end === 'Something for later.'), 'words that fit no card are kept in the notes');
  await speak('never mind');
  await page.keyboard.press('Escape'); await sleep(400);
  check(await page.$eval('#fe-dp-said', c => c.hidden) && (await picks()).end === 'Something for later.', 'Esc drops it');
} catch (e) { failed++; console.error(e); }
finally { await h.close(); }
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
