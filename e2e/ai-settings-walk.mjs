// Settings, AI: models by family with switches, the default, and prompts for a
// family, a model and a folder. What is set there has to reach the question, and
// what `zbfb ai` changes has to show up here, since both use one file.
// BFB_THEME=light runs it on the light theme.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { launch, applyTheme, shot } from './harness.mjs';

const h = await launch({ lmStub: true });
const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const saved = () => { try { return JSON.parse(readFileSync(h.aiConfig, 'utf8')); } catch { return null; } };
// Waits for the file to hold what a control just asked for.
const until = async (ok, ms = 6000) => { for (let t = 0; t < ms; t += 100) { const s = saved(); if (s && ok(s)) return s; await sleep(100); } return saved(); };
let page;

async function openAi() {
  await page.click('#fe-settings-btn');
  await page.waitForSelector('#fe-settings-modal .fe-dlg-box');
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="ai"]');
  await page.waitForFunction(() => document.querySelectorAll('#fe-st-ai-models .fe-ai-m').length >= 3, { timeout: 15000 });
  await sleep(300);
}
const press = sel => page.$eval(sel, e => { e.scrollIntoView({ block: 'center' }); e.click(); });
async function write(sel, text) {
  await page.$eval(sel, e => e.scrollIntoView({ block: 'center' }));
  await page.click(sel);
  await page.type(sel, text);
  await page.$eval(sel, e => e.blur());
}
const pickerValues = () => page.$eval('#fe-ask-model', d => JSON.parse(d.dataset.opts).map(o => o.value));

try {
  await h.store.set('bfb-lens-v1', 'ask');
  page = await h.browser.newPage();
  await page.setViewport({ width: 1400, height: 1000 });
  await page.goto('file://' + h.fixture + '/readme.md', { waitUntil: 'load' });
  await applyTheme(page);
  await page.waitForFunction(() => JSON.parse(document.getElementById('fe-ask-model')?.dataset.opts || '[]').length > 1, { timeout: 15000 });
  await openAi();

  const fams = await page.$$eval('.fe-ai-fam', fs => fs.map(f => ({ id: f.dataset.fam, n: f.querySelector('.fe-grp-n').textContent, to: f.querySelector('.chip').textContent, rows: f.querySelectorAll('.fe-ai-m').length, held: f.querySelector('.fe-switch').disabled })));
  check(fams.map(f => f.id).join() === 'mac,gemini,gpt' && fams.map(f => f.to).join() === 'Local,Google,OpenAI' && fams.map(f => f.rows).join() === '3,2,2' && fams[0].held && !fams[1].held,
    `models sit in their families, and the family with the default cannot be turned off: ${JSON.stringify(fams)}`);

  // Turning things off takes them out of Ask at once.
  await press('.fe-ai-m[data-id="code"] .fe-switch');
  await until(s => s.off.includes('code'));
  await press('[data-fam="gpt"] .fe-ai-fam-h .fe-switch');
  const off = await until(s => s.off.includes('gpt'));
  await page.waitForFunction(() => !JSON.parse(document.getElementById('fe-ask-model').dataset.opts).some(o => o.value.startsWith('gpt:')), { timeout: 8000 }).catch(() => null);
  const left = await pickerValues();
  check(off.off.join() === 'code,gpt' && !left.includes('code') && !left.some(v => v.startsWith('gpt:')) && left.includes('big') && left.includes('gemini:gemini-3.5-flash'),
    `the Ask picker lists only models that are on, with no reload: ${JSON.stringify(left)}`);
  const shut = await page.evaluate(() => ({ gpt: document.querySelectorAll('[data-fam="gpt"] .fe-ai-m').length, word: document.querySelector('[data-fam="gpt"] .fe-grp-n').textContent, mac: document.querySelector('[data-fam="mac"] .fe-grp-n').textContent }));
  check(shut.gpt === 0 && shut.word === 'Off' && shut.mac === '2 of 3', `an off family is folded, and each count is of models on: ${JSON.stringify(shut)}`);

  // Prompts for a family and a model, written in place.
  await press('[data-prompt="mac"]');
  await page.waitForSelector('textarea[data-for="mac"]');
  await write('textarea[data-for="mac"]', 'Answer in short bullets.');
  await until(s => s.prompts.mac);
  await press('[data-prompt="small"]');
  await page.waitForSelector('textarea[data-for="small"]');
  await write('textarea[data-for="small"]', 'Say which line you read.');
  await until(s => s.prompts.small);
  await press('[data-prompt="mac"]');
  await sleep(200);
  const said = await page.$eval('[data-said="mac"]', e => ({ t: e.textContent, seen: e.checkVisibility() }));
  check(said.seen && said.t === 'Answer in short bullets.', `a closed prompt shows its words beside the name: ${JSON.stringify(said)}`);

  // Folder prompts: one inside the other, the outer one only reaching its own files.
  for (const [dir, words] of [[h.fixture, 'Outer words.'], [join(h.fixture, 'nested'), 'Inner words.']]) {
    await page.$eval('#fe-st-ai-add', (e, d) => { e.scrollIntoView({ block: 'center' }); e.value = d; }, dir);
    await press('#fe-st-ai-addbtn');
    await page.waitForFunction(() => document.activeElement?.closest('.fe-ai-dir'), { timeout: 4000 });
    await page.keyboard.type(words);
    await page.evaluate(() => document.activeElement.blur());
    await until(s => s.folders.some(f => f.prompt === words));
  }
  await press('.fe-ai-dir .fe-dd-btn');
  await page.waitForSelector('.fe-dd-list');
  await page.$$eval('.fe-dd-list [role="option"]', o => o.find(x => /This folder/.test(x.textContent)).click());
  const both = await until(s => s.folders.some(f => f.depth === 0));
  const indent = await page.$$eval('.fe-ai-dir', ds => ds.map(d => d.style.getPropertyValue('--in')));
  check(both.folders.map(f => `${f.prompt}${f.depth}`).join() === 'Outer words.0,Inner words.null' && indent.join() === '0,1', `two folders are kept with how deep each reaches, the inner one set in: ${JSON.stringify({ both: both.folders.map(f => [f.prompt, f.depth]), indent })}`);
  await page.$eval('#fe-st-ai-card', e => e.scrollIntoView({ block: 'start' }));
  await sleep(300);
  await shot(page, 'ai-settings');
  await page.$eval('#fe-st-ai-folders', e => e.scrollIntoView({ block: 'center' }));
  await sleep(300);
  await shot(page, 'ai-settings-folders');

  // What was set reaches the question, widest first, and a deeper file only gets the inner one.
  await page.keyboard.press('Escape');
  const asked = () => h.lmCalls().filter(c => c.args[0] === 'q' && c.args.includes('--stream-json'));
  const ask = async text => {
    const n = asked().length;
    await page.click('#fe-ask-q');
    await page.type('#fe-ask-q', text);
    await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta');
    for (let t = 0; t < 100; t++) { if (asked().length > n) return asked().at(-1).args; await sleep(100); }
    throw new Error('no question reached lm');
  };
  const order = args => { const s = args[args.indexOf('--system') + 1]; return ['short bullets', 'which line', 'Outer', 'Inner'].filter(w => s.includes(w)).sort((x, y) => s.indexOf(x) - s.indexOf(y)).join(); };
  const here = await ask('What is this?');
  check(order(here) === 'short bullets,which line,Outer' && here.includes('--no-web'), `a question carries the family, the model and the folder prompt, in that order, and searches nothing: ${order(here)}`);
  await page.goto('file://' + h.fixture + '/nested/inner.txt', { waitUntil: 'load' });
  await page.waitForFunction(() => JSON.parse(document.getElementById('fe-ask-model')?.dataset.opts || '[]').length > 1, { timeout: 15000 });
  const deep = await ask('And this?');
  check(order(deep) === 'short bullets,which line,Inner', `one level down the outer prompt no longer reaches, and the inner one does: ${order(deep)}`);

  // An agent in a terminal changes the same settings, and Settings shows it.
  const cli = (...args) => execFileSync('python3', [join(process.cwd(), 'native/ai_config.py'), ...args], { env: { ...process.env, BFB_AI_CONFIG: h.aiConfig }, encoding: 'utf8' });
  cli('on', 'gpt');
  cli('prompt', 'set', 'gemini', 'From a terminal.');
  await openAi();
  const told = await page.evaluate(() => ({ gpt: document.querySelectorAll('[data-fam="gpt"] .fe-ai-m').length, said: document.querySelector('[data-said="gemini"]').textContent }));
  check(told.gpt === 2 && told.said === 'From a terminal.', `a change made in a terminal shows in Settings: ${JSON.stringify(told)}`);

  // Every model installed on this Mac can be the default, read from disk even while lm's server sleeps.
  writeFileSync(h.lmDown, '');
  await page.click('#fe-st-ai-refresh'); await sleep(800);
  await page.click('#fe-st-ai-model .fe-dd-btn');
  await page.waitForSelector('.fe-dd-list');
  const offered = await page.$$eval('.fe-dd-list [role="option"]', o => o.map(x => x.textContent.trim()));
  check(offered.some(t => t.startsWith('qwen4:35b-a3b')) && offered.some(t => t.startsWith('minicpm-v4.6')) && !offered.some(t => t.startsWith('gemma4-e4b-warm')),
    `installed models are offered beside the named ones, with lm asleep, and a named one is not offered twice: ${JSON.stringify(offered)}`);
  await shot(page, 'ai-settings-installed');
  await page.$$eval('.fe-dd-list [role="option"]', o => o.find(x => x.textContent.trim().startsWith('qwen4:35b-a3b')).click());
  check((await until(s => s.default === 'qwen4:35b-a3b'))?.default === 'qwen4:35b-a3b', 'picking one makes it the default');
  rmSync(h.lmDown, { force: true });
  await page.click('#fe-st-ai-refresh'); await sleep(800);

  // Choosing an online default says where questions go, and moves which model is held on.
  await page.click('#fe-st-ai-model .fe-dd-btn');
  await page.waitForSelector('.fe-dd-list');
  await page.$$eval('.fe-dd-list [role="option"]', o => o.find(x => /3\.5-flash/.test(x.textContent)).click());
  await until(s => s.default === 'gemini:gemini-3.5-flash');
  await sleep(400);
  const def = await page.evaluate(() => ({ sub: document.getElementById('fe-st-ai-sub').textContent, row: document.querySelector('.fe-ai-def')?.closest('.fe-ai-m').dataset.id, mac: document.querySelector('[data-fam="mac"] .fe-ai-fam-h .fe-switch').disabled }));
  check(/sent to Google/.test(def.sub) && def.row === 'gemini:gemini-3.5-flash' && !def.mac, `an online default says so: ${JSON.stringify(def)}`);

  // Only on this Mac outranks all of it.
  await press('#fe-st-local-only');
  await page.waitForFunction(() => document.querySelector('[data-fam="gemini"] .fe-grp-n')?.textContent === 'Off', { timeout: 10000 });
  await sleep(300);
  const local = await page.evaluate(() => ({ sub: document.getElementById('fe-st-ai-sub').textContent, gemini: document.querySelector('[data-fam="gemini"] .fe-switch').disabled, row: document.querySelector('.fe-ai-def')?.closest('.fe-ai-m').dataset.id }));
  check(local.gemini && local.row === 'small' && !/sent to/.test(local.sub), `Only on this Mac puts the local model back in front: ${JSON.stringify(local)}`);
  await shot(page, 'ai-settings-local-only');

  // At a phone's width nothing runs off the side.
  await page.setViewport({ width: 400, height: 860 });
  await sleep(500);
  const wide = await page.evaluate(() => [...document.querySelectorAll('#fe-st-ai-models *, #fe-st-ai-folders *, .fe-ai-add *')].filter(e => e.checkVisibility() && !e.closest('svg') && (e.getBoundingClientRect().right > innerWidth + 1 || e.getBoundingClientRect().left < -1)).map(e => e.className || e.tagName).slice(0, 5));
  check(!wide.length, `at 400 wide every control is on screen: ${JSON.stringify(wide)}`);
  await page.$eval('#fe-st-ai-models', e => e.scrollIntoView({ block: 'start' }));
  await sleep(300);
  await shot(page, 'ai-settings-narrow');
  await page.$eval('.fe-ai-add', e => e.scrollIntoView({ block: 'end' }));
  await sleep(300);
  await shot(page, 'ai-settings-narrow-folders');
} catch (e) {
  check(false, `walk stopped: ${String(e.message).split('\n')[0]}`);
  if (page) await shot(page, 'ai-settings-stopped').catch(() => null);
} finally {
  await h.close();
  console.log(results.join('\n'));
}
