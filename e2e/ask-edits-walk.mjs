// File changes offered in the chat: nothing is written before Save, the change
// can be looked at as a comparison, as text and as a page, Save can allow
// more, a rule saves the next one with Undo beside it, a hidden file and a
// file that moved on still ask, and Settings lists the rules.
//
//   node e2e/ask-edits-walk.mjs   (BFB_THEME=light for the light theme)
import { existsSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, applyTheme, shot } from './harness.mjs';

let failed = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}${ok || got === undefined ? '' : `  got: ${JSON.stringify(got)}`}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms = 6000) => { const end = Date.now() + ms; for (;;) { const v = await fn(); if (v || Date.now() > end) return v; await sleep(80); } };
const F = '````';

const h = await launch({ lmStub: true });
try {
  const doc = join(h.fixture, 'trip.md'), plan = join(h.fixture, 'plans', 'packing.md'), env = join(h.fixture, 'plans', '.env');
  writeFileSync(doc, '# Trip\n\nLeave on Friday.\n\nBring a map.\n');
  const page = await h.open();
  await applyTheme(page);
  await page.goto('file://' + doc, { waitUntil: 'load' }); await page.waitForSelector('#fe-page .fe-md');
  await page.evaluate(() => document.querySelector('#fe-rail-ask')?.click());
  await until(() => page.$eval('#fe-ask-q', q => !q.readOnly));
  const send = async q => { await page.focus('#fe-ask-q'); await page.keyboard.type(q); await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta'); };
  const ask = async (says, q = 'Change it') => {
    writeFileSync(h.lmSays, says);
    const n = await page.$$eval('.fe-ask-turn', t => t.length);
    await send(q);
    await until(() => page.evaluate(n => { const t = document.querySelectorAll('.fe-ask-turn'); return t.length > n && !!t[n].querySelector('.fe-aedit-f') && !t[n].querySelector('.fe-aedit-wait'); }, n));
    await sleep(250);
  };
  const card = () => page.evaluate(() => { const c = [...document.querySelectorAll('.fe-ask-turn')].at(-1).querySelector('.fe-aedit'); return { name: c.querySelector('b').textContent, chip: c.querySelector('.chip')?.textContent, tip: c.querySelector('.chip')?.title, view: c.querySelector('.fe-aedit-pv')?.dataset.view, pv: c.querySelector('.fe-aedit-pv')?.innerText ?? '', note: c.querySelector('.notice')?.textContent, acts: [...c.querySelectorAll('.fe-aedit-f [data-e]')].map(b => b.dataset.e), asks: c.querySelector('.fe-aedit-asked')?.textContent }; });
  // A press is over when its card has been drawn again; Review opens a window instead.
  const face = () => page.evaluate(() => [...document.querySelectorAll('.fe-ask-turn')].at(-1).querySelector('.fe-aedit').innerHTML + !!document.querySelector('.fe-aedit-box'));
  const press = async a => { const was = await face(); await page.evaluate(a => [...document.querySelectorAll('.fe-ask-turn')].at(-1).querySelector(`.fe-aedit [data-e="${a}"]`).click(), a); await until(async () => await face() !== was); await sleep(400); };
  const last = '.fe-ask-turn:last-child .fe-aedit';
  const choose = async (dd, value) => { await page.click(`${dd} .fe-dd-btn`); await sleep(200); await page.click(`.fe-dd-opt[data-v="${value}"]`); await sleep(200); };

  // A change to the open file: shown first, written only on Save.
  await ask(`I moved it a day.\n\n${F}bfb-edit path="trip.md" ask=folder for=1h\n<<<<<<< find\nLeave on Friday.\n=======\nLeave on **Saturday**.\n>>>>>>>\n${F}\n`);
  const sent = h.lmCalls().filter(c => c.args[0] === 'q').at(-1);
  check(sent.args.includes('--system') && /They see a preview[\s\S]*bfb-file path="trip.md"/.test(sent.args.join(' ')), 'the model is told how to offer a change');
  let c = await card();
  check(c.name === 'trip.md' && c.chip === '+1 −1' && c.view === 'diff' && /Leave on Friday\./.test(c.pv) && /\*\*Saturday\*\*/.test(c.pv), 'the card shows what would change', c);
  check(readFileSync(doc, 'utf8').includes('Friday'), 'nothing is written before Save');
  check(/this folder, 1 hour/i.test(c.asks ?? ''), 'the permission the model asks for is named', c.asks);
  await shot(page, 'ask-edit-card');
  await page.click(`${last} [data-v="rich"]`); await sleep(200);
  check(await page.$eval(`${last} .fe-aedit-pv strong`, s => s.textContent) === 'Saturday', 'the change can be seen as a page');
  await press('review');
  const big = await page.$eval('.fe-aedit-box', b => { const r = b.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), pv: Math.round(b.querySelector('.fe-aedit-pv').getBoundingClientRect().height) }; });
  check(big.w > 900 && big.pv > 300, 'Review shows the same change large', big);
  await page.click('.fe-aedit-box [data-v="diff"]'); await sleep(200);
  await shot(page, 'ask-edit-review');
  await page.click('.fe-aedit-box [data-e="save"]');
  check(await until(() => readFileSync(doc, 'utf8').includes('**Saturday**')), 'Save writes it');
  await sleep(300);
  check(!await page.$('.fe-aedit-box') && (await card()).chip === 'Saved', 'the window closes and the card reads Saved', await card());
  check(await until(() => page.$eval('#fe-page .fe-md strong', s => s.textContent === 'Saturday').catch(() => false)), 'the page on screen has the change');
  await press('undo');
  check(await until(async () => readFileSync(doc, 'utf8').includes('Leave on Friday.') && (await card()).chip === 'Undone'), 'Undo restores the old words', await card());

  // A new file in a folder that is not there yet, allowing the folder for this session.
  await ask(`${F}bfb-file path=plans/packing.md\n# Packing\n\n- map\n${F}\n`, 'Write a packing list');
  c = await card();
  check(c.name === 'plans/packing.md' && c.chip === 'New file' && c.view === 'rich' && /Packing/.test(c.pv), 'a new Markdown file is previewed as a page', c);
  check(!existsSync(plan), 'the new file is not on disk yet');
  await choose(`${last} .fe-aedit-f .fe-dd`, 'folder:session');
  await press('save');
  check(await until(() => existsSync(plan)) && readFileSync(plan, 'utf8') === '# Packing\n\n- map\n', 'Create writes it');

  // The rule covers the next change there, and nothing hidden.
  await ask(`${F}bfb-edit path=plans/packing.md\n<<<<<<< find\n- map\n=======\n- map\n- torch\n>>>>>>>\n${F}\n`, 'Add a torch');
  check(await until(() => readFileSync(plan, 'utf8').includes('torch')), 'an allowed change is saved without asking');
  await sleep(300);
  c = await card();
  check(c.chip === 'Saved' && /plans\/, this session/.test(c.tip) && c.acts.includes('undo'), 'its card names the rule and has Undo', c);
  await ask(`${F}bfb-file path=plans/.env\nTOKEN=1\n${F}\n`, 'Write an env file');
  check((await card()).chip === 'New file' && !existsSync(env), 'a hidden file in that folder still asks', await card());
  await press('no');
  check(await until(async () => (await card()).chip === 'Not saved') && !existsSync(env), 'No leaves it unwritten');
  // A link inside the allowed folder that leads out of it is not followed.
  const out = join(h.fixture, 'outside.md'); writeFileSync(out, 'one\n'); symlinkSync(out, join(h.fixture, 'plans', 'link.md'));
  await ask(`${F}bfb-file path=plans/link.md\ntwo\n${F}\n`, 'Write through the link'); await sleep(300);
  check(readFileSync(out, 'utf8') === 'one\n', 'a link out of the allowed folder is not written through');
  c = await card();
  check(!!c.note && !c.acts.includes('save'), 'its card has a reason and no Save', c);

  // A file that moved on since it was shown is not written over.
  await ask(`${F}bfb-edit path=trip.md\n<<<<<<< find\nBring a map.\n=======\nBring two maps.\n>>>>>>>\n${F}\n`);
  writeFileSync(doc, '# Trip\n\nBring a map.\n\nAdded elsewhere.\n');
  await press('save'); await sleep(300);
  c = await card();
  const told = await page.$eval('#fe-toast', t => t.textContent);
  check(!readFileSync(doc, 'utf8').includes('two maps') && c.acts.includes('save') && /Look again/.test(told), 'a file changed meanwhile is not written over', { c, told });
  await press('save');
  check(await until(() => /two maps[\s\S]*Added elsewhere/.test(readFileSync(doc, 'utf8'))), 'a second Save keeps both changes');
  await ask(`${F}bfb-edit path=trip.md\n<<<<<<< find\nno such words\n=======\nx\n>>>>>>>\n${F}\n`);
  c = await card();
  check(/not in the file now/.test(c.note ?? '') && !c.acts.includes('save'), 'a change that cannot be placed has a reason and no Save', c);

  // A long file: the model reads only its start, so a rewrite of the whole file is refused, allowed folder or not, and it is asked for the changed lines.
  const long = join(h.fixture, 'plans', 'long.md'), body = '# Long\n\n' + 'A line of the long file.\n'.repeat(900);
  writeFileSync(long, body);
  await page.goto('file://' + long, { waitUntil: 'load' }); await page.waitForSelector('#fe-page .fe-md');
  await until(() => page.$eval('#fe-ask-q', q => !q.readOnly));
  await ask(`${F}bfb-file path=long.md\n# Long\n\nA line of the long file.\n${F}\n`, 'Fix the title');
  await sleep(300);
  c = await card();
  check(readFileSync(long, 'utf8') === body && /only the start/.test(c.note ?? '') && !c.acts.includes('save'), 'a rewrite made from the start of a long file cannot be saved', c);
  check(/bfb-edit path=/.test(h.lmCalls().filter(x => x.args[0] === 'q').at(-1).args.join(' ')), 'for a long file the model is asked for the lines to change');
  await page.goto('file://' + doc, { waitUntil: 'load' }); await page.waitForSelector('#fe-page .fe-md');

  // Two files and a second change to one of them, saved from one answer: one card for all, one Undo.
  const kit = join(h.fixture, 'kit.md'), trip0 = readFileSync(doc, 'utf8');
  await ask(`${F}bfb-file path=kit.md\n# Kit\n${F}\n\n${F}bfb-edit path=trip.md\n<<<<<<< find\n# Trip\n=======\n# Trip north\n>>>>>>>\n${F}\n\n${F}bfb-edit path=trip.md\n<<<<<<< find\nAdded elsewhere.\n=======\nAdded here.\n>>>>>>>\n${F}\n`, 'Two files');
  const sum = () => page.evaluate(() => { const c = [...document.querySelectorAll('.fe-ask-turn')].at(-1).querySelector('.fe-dp-said'); return { hidden: c.hidden, head: c.querySelector('[role="status"]')?.textContent, rows: [...c.querySelectorAll('.row')].map(r => r.textContent) }; });
  const saveNth = async i => { const go = () => page.evaluate(i => { const c = [...document.querySelectorAll('.fe-ask-turn')].at(-1).querySelectorAll('.fe-aedit')[i]; if (c.querySelector('.chip')?.textContent === 'Saved') return true; const b = c.querySelector('[data-e="save"]:not([disabled])'); b?.click(); return false; }, i); await until(async () => { const ok = await go(); await sleep(400); return ok; }); };
  await saveNth(0);
  check((await sum()).hidden, 'one saved file needs no card of its own');
  await saveNth(1); await saveNth(2);
  const listed = await sum();
  check(listed.head === '3 saved' && listed.rows.join('|') === 'kit.mdNew file|trip.md+1 −1|trip.md+1 −1', 'one card lists what the answer changed', listed);
  check(!/Look again/.test(await page.$eval('#fe-toast', t => t.checkVisibility() ? t.textContent : '')), 'the second change to one file saves on the first press');
  await page.evaluate(() => [...document.querySelectorAll('.fe-ask-turn')].at(-1).querySelector('.fe-dp-said').scrollIntoView({ block: 'center' })); await sleep(300);
  await shot(page, 'ask-edit-sum');
  await page.evaluate(() => [...document.querySelectorAll('.fe-ask-turn')].at(-1).querySelector('.fe-dp-said [data-said="undo"]').click());
  check(await until(async () => !existsSync(kit) && readFileSync(doc, 'utf8') === trip0 && (await sum()).head === 'Undone'), 'its Undo takes all of them back', { sum: await sum(), doc: readFileSync(doc, 'utf8') });

  // The chat remembers what became of each, and Settings lists what is allowed.
  await page.reload({ waitUntil: 'load' }); await page.waitForSelector('#fe-page .fe-md'); await sleep(900);
  const chips = await page.$$eval('.fe-aedit', l => l.map(x => x.querySelector('.chip')?.textContent ?? ''));
  check(chips.join('|') === 'Undone|Saved|Saved|Not saved||Saved||Undone|Undone|Undone', 'after a reload each card keeps its outcome', chips);
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press(','); await sleep(500);
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="ai"]'); await sleep(700);
  const rules = () => page.$$eval('#fe-st-ai-rules .fe-arule', l => l.map(r => [r.querySelector('b').textContent, r.querySelector('.fe-dd-cur').textContent.trim()]));
  check(JSON.stringify(await rules()) === '[["plans","This session"]]', 'Settings, AI lists the folder and its time', await rules());
  await page.$eval('#fe-st-ai-rules', r => r.closest('.fe-set-group').scrollIntoView({ block: 'center' })); await sleep(200);
  await shot(page, 'ask-edit-settings');
  await choose('#fe-st-ai-rules .fe-dd', '1h');
  check((await page.$eval('#fe-st-ai-rules .fe-dd', d => d.textContent)).includes('60 min left'), 'its time can be changed there');
  await page.click('#fe-st-ai-rules [data-drop]'); await sleep(150);
  check((await rules()).length === 0, 'the rule can be removed there');
  await page.click('#fe-st-ai-edits'); await sleep(200); await page.keyboard.press('Escape'); await sleep(300);
  writeFileSync(h.lmSays, 'Just words.');
  await send('Hello'); await sleep(1500);
  check(!/They see a preview/.test(h.lmCalls().filter(x => x.args[0] === 'q').at(-1).args.join(' ')), 'switched off, the model is not told to offer changes');
  writeFileSync(h.lmSays, `${F}bfb-file path=plans/packing.md\ngone\n${F}\n`);
  await send('And now'); await sleep(1500);
  check(readFileSync(plan, 'utf8').includes('torch') && !(await page.evaluate(() => [...document.querySelectorAll('.fe-ask-turn')].at(-1).querySelector('.fe-aedit'))), 'switched off, an answer that holds one all the same is shown as text and writes nothing');
} catch (err) { console.error(err); failed++; }
finally { await h.close(); }
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
