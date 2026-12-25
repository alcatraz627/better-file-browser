// The boxes of a decision page: record, read lines one after another, play,
// redo, delete, attach, type. Chrome's own stand-in microphone beeps once a
// second and the pages live in a scratch registry, so no voice and no real page
// is touched. Then what the boxes must not change: the picks, the answer of a
// page without boxes, and the count of what is as drafted.
//
//   node e2e/dp-captures-walk.mjs      (BFB_THEME=light for the light theme)
import { mkdirSync, writeFileSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { launch, shot, applyTheme } from './harness.mjs';

const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const wait = ms => new Promise(res => setTimeout(res, ms));
const h = await launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
const decisions = [{ id: 'D1', question: 'Which layout?', options: [{ code: 'a', label: 'Grid', rec: true }, { code: 'b', label: 'List' }] }];
const mk = (slug, extra) => { const d = join(h.dpRegistry, slug); mkdirSync(d, { recursive: true }); writeFileSync(join(d, 'config.json'), JSON.stringify({ title: 'Voice page', storageKey: slug, copyHeader: slug, decisions, ...extra })); return d; };
try {
  const dir = mk('voice', { captures: [
    { id: 'lines', title: 'Three lines', context: 'One take a line, in your normal voice.', accept: ['audio'], prompts: ['Open the garden gate at noon.', 'The kettle has boiled twice today.', 'Seven boats left the harbour.'], optional: true },
    { id: 'talk', title: 'Anything else', accept: ['audio', 'text', 'image', 'file'], optional: true },
    { id: 'names', title: 'Names', accept: ['text'] },
  ] });
  const composed = slug => readFileSync(h.dpCalls, 'utf8').trim().split('\n').map(l => JSON.parse(l)).filter(c => c.verb === 'compose' && c.slug === slug).at(-1);
  const list = () => existsSync(join(dir, 'captures/index.json')) ? JSON.parse(readFileSync(join(dir, 'captures/index.json'), 'utf8')) : { takes: [], texts: {} };
  const page = await h.open(dir);
  await page.setViewport({ width: 1400, height: 1000 });
  await applyTheme(page);
  await page.waitForSelector('.fe-dp-card[data-kind="capture"]', { timeout: 8000 });
  await page.waitForFunction(() => document.getElementById('fe-dp-answer-text')?.textContent.length > 0, { timeout: 8000 });
  const box = id => `.fe-dp-card[data-id="${id}"]`;
  const until = (fn, ...a) => page.waitForFunction(fn, { timeout: 8000 }, ...a).then(() => true, () => false);
  const btn = id => page.$eval(`${box(id)} [data-cap="record"]`, b => ({ text: b.textContent.trim(), off: b.disabled }));
  const takes = async n => { for (let i = 0; i < 60 && list().takes.length !== n; i++) await wait(100); return list().takes; };

  const start = await page.evaluate(() => ({
    order: [...document.querySelectorAll('.fe-dp-card')].map(c => c.dataset.kind[0]).join(''), count: document.querySelector('.fe-dp-count').textContent,
    progress: document.getElementById('fe-dp-progress').textContent, flags: document.querySelectorAll('.fe-dp-card[data-flag]').length,
    tools: [...document.querySelectorAll('.fe-dp-card[data-kind="capture"]')].map(c => [!!c.querySelector('[data-cap="record"]'), !!c.querySelector('[data-cap="attach"]'), !!c.querySelector('textarea')].map(Number).join('')).join(' '),
  }));
  check(start.order === 'cccd' && start.count === '3 to fill in, 1 decision' && start.tools === '110 111 001', `boxes come before the decisions, each with only what it takes: ${JSON.stringify(start)}`);
  check(start.progress === '1 item · all as drafted' && start.flags === 0 && !existsSync(join(dir, 'captures')), 'empty boxes are not counted as answered or drafted, and make no folder');
  await shot(page, 'dp-captures-empty');

  // Three lines by key: r starts, r stops and goes on to the next.
  await page.click(`${box('lines')} .fe-dp-q`);
  check((await btn('lines')).text === 'Record line 1', 'the button names the line to read');
  await page.keyboard.press('r');
  const going = await until(s => document.querySelector(s)?.hasAttribute('data-live'), `${box('lines')} [data-cap="record"]`);
  check(going, 'r starts recording in the box the keys act on');
  await wait(1500);
  const live = await page.$eval(`${box('lines')} .fe-dp-cap-live`, e => ({ shown: !e.hidden, time: e.textContent.trim(), level: Number(e.style.getPropertyValue('--lv')) }));
  check(live.shown && live.time === '0:01' && live.level > 0, `the time runs and the level moves: ${JSON.stringify(live)}`);
  await shot(page, 'dp-captures-recording');
  await page.keyboard.press('r');
  const one = await takes(1);
  check(one.length === 1 && one[0].line === 0 && one[0].prompt === 'Open the garden gate at noon.' && one[0].seconds > 1 && /^audio\/webm/.test(one[0].mime) && one[0].mic && statSync(join(dir, one[0].file)).size === one[0].bytes && one[0].bytes > 1000, `stopping saves the take at once, with its line, length and microphone: ${JSON.stringify(one)}`);
  check(await until((s, t) => document.querySelector(s)?.textContent.trim() === t, `${box('lines')} [data-cap="record"]`, 'Record line 2'), 'and the next line is up');
  for (const n of [2, 3]) { await page.keyboard.press('r'); await until(s => document.querySelector(s)?.hasAttribute('data-live'), `${box('lines')} [data-cap="record"]`); await wait(700); await page.keyboard.press('r'); await takes(n); }
  await until(s => document.querySelector(s)?.disabled, `${box('lines')} [data-cap="record"]`);
  const done = await page.evaluate(b => ({ tally: document.querySelector(`${b} .fe-dp-cap-tally`).textContent, rail: document.querySelector('.fe-dv-outline-row[data-target="lines"] .fe-dv-outline-val').textContent }), box('lines'));
  check(done.tally === '3/3' && done.rail === '3/3' && (await btn('lines')).off, `three lines read, and the card and the rail say so: ${JSON.stringify(done)}`);

  // The recording is a sound file that plays.
  const heard = await page.evaluate(src => new Promise(res => { const a = new Audio(src); a.onplaying = () => res('plays'); a.onerror = () => res(`error ${a.error?.code}`); a.play().catch(e => res(e.name)); setTimeout(() => res('silent'), 4000); }), `file://${join(dir, one[0].file)}`);
  await page.click(`${box('lines')} [data-line="0"] [data-cap="play"]`);
  const on = await page.$eval(`${box('lines')} [data-line="0"] [data-cap="play"]`, b => b.getAttribute('aria-pressed'));
  const over = await until(s => document.querySelector(s)?.getAttribute('aria-pressed') === 'false', `${box('lines')} [data-line="0"] [data-cap="play"]`);
  check(heard === 'plays' && on === 'true' && over, `a take plays, and its button goes back when it ends: ${heard}`);

  // Redo one line: only that take is replaced.
  await page.click(`${box('lines')} [data-line="1"] [data-cap="redo"]`);
  await until(s => document.querySelector(s)?.hasAttribute('data-live'), `${box('lines')} [data-cap="record"]`);
  await wait(600);
  await page.click(`${box('lines')} [data-cap="record"]`);
  for (let i = 0; i < 60 && !list().takes.some(t => t.n === 4); i++) await wait(100);
  check(JSON.stringify(list().takes.map(t => [t.line, t.n])) === '[[0,1],[2,3],[1,4]]' && !existsSync(join(dir, 'captures/lines/2.webm')), `redo replaces that line only: ${JSON.stringify(list().takes.map(t => [t.line, t.n]))}`);

  // Typed, attached, dropped, and refused.
  await page.type(`${box('talk')} textarea`, 'Tea at four.');
  for (let i = 0; i < 40 && !list().texts.talk; i++) await wait(100);
  check(list().texts.talk === 'Tea at four.', 'typed words are saved as they are typed');
  writeFileSync(join(h.fixture, 'plan.txt'), 'plan'); writeFileSync(join(h.fixture, 'pic.svg'), '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="teal"/></svg>');
  await (await page.$(`${box('talk')} [data-cap-files]`)).uploadFile(join(h.fixture, 'plan.txt'), join(h.fixture, 'pic.svg'));
  await takes(5);
  await page.evaluate(s => { const dt = new DataTransfer(); dt.items.add(new File(['dropped'], 'drop.md')); document.querySelector(s).dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true })); }, box('talk'));
  const files = (await takes(6)).filter(t => t.id === 'talk');
  check(JSON.stringify(files.map(t => [t.kind, t.name, t.file])) === '[["file","plan.txt","captures/talk/1.txt"],["image","pic.svg","captures/talk/2.svg"],["file","drop.md","captures/talk/3.md"]]', `picked and dropped files are kept under their names: ${JSON.stringify(files.map(t => [t.kind, t.name, t.file]))}`);
  await page.evaluate(s => { const dt = new DataTransfer(); dt.items.add(new File(['x'], 'sheet.csv', { type: 'text/csv' })); document.querySelector(s).dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true })); }, box('lines'));
  check(await until(s => /does not take/.test(document.querySelector(s)?.textContent), `${box('lines')} .notice`) && list().takes.length === 6, 'a file a box does not take is refused by name');
  await page.evaluate(() => document.activeElement?.blur());
  check(await until(s => document.querySelectorAll(s).length === 3 && [...document.querySelectorAll(s)].every(e => /kettle/.test(e.textContent)), `${box('lines')} .fe-dp-cap-heard`), 'what was said shows under each take');
  await shot(page, 'dp-captures-full');

  // A take the Mac could not keep stays on the page, and Try again saves it.
  const idx = join(dir, 'captures/index.json'), good = readFileSync(idx);
  writeFileSync(idx, '{broken');
  await page.click(`${box('talk')} [data-cap="record"]`);
  await until(s => document.querySelector(s)?.hasAttribute('data-live'), `${box('talk')} [data-cap="record"]`);
  await wait(600);
  await page.click(`${box('talk')} [data-cap="record"]`);
  const held = await until(s => !!document.querySelector(s), `${box('talk')} [data-cap="retry"]`);
  await shot(page, 'dp-captures-unsaved');
  writeFileSync(idx, good);
  await page.click(`${box('talk')} [data-cap="retry"]`);
  const back = await takes(7);
  check(held && back.length === 7 && back[6].kind === 'audio', 'a take that could not be saved waits, and Try again saves it');

  // Typed words that could not be saved stay in the box when the page redraws, and closing the page asks first.
  writeFileSync(idx, '{broken');
  await page.type(`${box('names')} textarea`, 'Ada');
  await until(s => !!document.querySelector(s), `${box('names')} [data-cap="retry"]`);
  await page.evaluate(() => document.activeElement?.blur());
  let asked1 = 0; page.on('dialog', d => { if (d.type() === 'beforeunload') asked1++; void d.dismiss(); });
  await page.reload({ waitUntil: 'load', timeout: 1500 }).catch(() => {});
  const still = await page.$eval(`${box('names')} textarea`, t => t.value);
  writeFileSync(idx, good.toString().replace('"texts": {', '"texts": {\n    "names": "From another tab",'));
  await page.click(`${box('names')} [data-cap="retry"]`);
  const joined = await until(s => /Both are kept/.test(document.querySelector(s)?.textContent), `${box('names')} .notice`);
  check(still === 'Ada' && asked1 === 1 && joined && list().texts.names === 'From another tab\n\nAda', `words that could not be saved stay, and join what another tab typed: ${JSON.stringify({ still, asked1, joined, names: list().texts.names })}`);
  // Words pasted from an office app bring a picture of themselves; the words are what is meant.
  const kept = await page.evaluate(s => { const dt = new DataTransfer(); dt.setData('text/plain', 'words'); dt.items.add(new File(['x'], 'image.png', { type: 'image/png' })); const e = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }); document.querySelector(s).dispatchEvent(e); return !e.defaultPrevented; }, `${box('talk')} textarea`);
  await wait(400);
  check(kept && list().takes.length === 6, 'pasted words are left to the text field, without a stray picture');
  writeFileSync(idx, JSON.stringify({ ...list(), takes: JSON.parse(good).takes, texts: JSON.parse(good).texts, next: JSON.parse(good).next }));
  await page.reload({ waitUntil: 'load' });
  await until(s => document.querySelectorAll(s).length === 3, `${box('talk')} .fe-dp-cap-item`);
  await page.click(`${box('talk')} [data-cap="record"]`);
  await until(s => document.querySelector(s)?.hasAttribute('data-live'), `${box('talk')} [data-cap="record"]`);
  await wait(600);
  await page.click(`${box('talk')} [data-cap="record"]`);
  await takes(7);

  // Everything is on disk, so a reload brings it all back; delete goes to the Trash.
  await page.reload({ waitUntil: 'load' });
  check(await until((a, b) => document.querySelectorAll(a).length === 3 && document.querySelectorAll(b).length === 4, `${box('lines')} [data-got]`, `${box('talk')} .fe-dp-cap-item`), 'a reload shows every take and file again');
  const mic = await page.$eval(`${box('talk')} .fe-dp-cap-mic`, e => ({ shown: !e.hidden, name: e.textContent.trim() }));
  check(mic.shown && mic.name.length > 3, `the microphone in use is named, with a way to change it: ${JSON.stringify(mic)}`);
  await page.click(`${box('talk')} .fe-dp-cap-item [data-cap="drop"]`);
  check((await takes(6)).every(t => t.name !== 'plan.txt') && !existsSync(join(dir, 'captures/talk/1.txt')), 'delete takes one file away and leaves the rest');

  // What gcc is told, and what must stay the same.
  for (let i = 0; i < 60 && JSON.parse(composed('voice').payload).captures?.talk?.files !== 2; i++) await wait(100);
  const payload = JSON.parse(composed('voice').payload);
  check(JSON.stringify(payload.captures) === '{"lines":{"takes":3,"files":0,"text":""},"talk":{"takes":1,"files":2,"text":"Tea at four."}}' && payload.d.D1 === 'a', `gcc is given what each filled box holds and nothing for the empty one: ${JSON.stringify(payload.captures)}`);
  check(await page.$eval('#fe-dp-progress', e => e.textContent) === '1 item · all as drafted', 'the decisions still read as drafted');
  // Submit straight after typing, with a take still running: both are in the answer.
  await page.click(`${box('talk')} [data-cap="record"]`);
  await until(s => document.querySelector(s)?.hasAttribute('data-live'), `${box('talk')} [data-cap="record"]`);
  await wait(500);
  await page.type(`${box('names')} textarea`, 'Grace');
  await page.click('#fe-dp-submit');
  for (let i = 0; i < 60 && !existsSync(join(dir, '.answer.json')); i++) await wait(100);
  const said = JSON.parse(composed('voice').payload);
  check(said.captures.names?.text === 'Grace' && said.captures.talk.takes === 2, `Submit waits for words just typed and a take still running: ${JSON.stringify(said.captures)}`);
  check(/^voice:\nD1a/.test(JSON.parse(readFileSync(join(dir, '.answer.json'), 'utf8')).answer), 'and the page submits');

  const plain = mk('plain', {});
  await page.goto(`file://${plain}/`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.getElementById('fe-dp-answer-text')?.textContent.length > 0, { timeout: 8000 });
  const same = await page.evaluate(() => ({ frame: !!document.querySelector('.fe-recorder'), text: document.getElementById('fe-dp-answer-text').textContent, count: document.querySelector('.fe-dp-count').textContent }));
  const asked = JSON.parse(readFileSync(h.dpCalls, 'utf8').trim().split('\n').map(l => JSON.parse(l)).filter(c => c.verb === 'compose' && c.slug === 'plain').at(-1).payload);
  check(!same.frame && same.text === 'plain:\nD1a\nall items: agree as drafted' && same.count === '1 decision' && !('captures' in asked), `a page without boxes loads no recorder and answers as before: ${JSON.stringify(same)}`);

  // A note takes a picture: from the button, and pasted. It is kept with the page, and the answer names it.
  const png = join(h.fixture, 'shot.png');
  writeFileSync(png, Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64'));
  const [chooser] = await Promise.all([page.waitForFileChooser(), page.click('.fe-dp-card[data-id="D1"] [data-note-pic]')]);
  await chooser.accept([png]);
  const noted = await until(() => /captures\/note-D1\/1\.png/.test(document.querySelector('[data-note="D1"]').value) && document.querySelector('[data-note="D1"]').checkVisibility());
  const seen = await until(() => document.querySelector('.fe-dp-card[data-id="D1"] .fe-dp-pics img')?.naturalWidth === 1);
  await page.evaluate(b64 => {
    const ta = document.getElementById('fe-dp-endnotes'), dt = new DataTransfer();
    dt.items.add(new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], 'p.png', { type: 'image/png' }));
    ta.focus(); ta.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  }, readFileSync(png).toString('base64'));
  const last = await until(() => document.getElementById('fe-dp-endnotes').value.includes('captures/notes-end/1.png'));
  check(noted && seen && last && existsSync(join(plain, 'captures/note-D1/1.png')) && existsSync(join(plain, 'captures/notes-end/1.png')), `a note takes a picture from its button and by pasting: ${JSON.stringify({ noted, seen, last })}`);
  check(await until(() => document.getElementById('fe-dp-answer-text').textContent.includes('captures/note-D1/1.png')), 'and the answer names it');
  await page.evaluate(() => document.querySelector('.fe-dp-card[data-id="D1"]').scrollIntoView({ block: 'center' }));
  await shot(page, 'dp-note-picture');

  // Another file on the disk that frames the recorder gets nothing from it.
  writeFileSync(join(h.fixture, 'spy.html'), '<!doctype html><title>spy</title><body>');
  const id = new URL(h.sw.url()).host;
  await page.goto(`file://${join(h.fixture, 'spy.html')}`, { waitUntil: 'load' });
  const spied = await page.evaluate(src => new Promise(res => {
    const got = []; addEventListener('message', e => got.push(String(e.data)));
    const f = document.createElement('iframe'); f.src = src; f.allow = 'microphone'; document.body.append(f);
    f.onload = () => { f.contentWindow.postMessage({ n: 1, ask: 'start', device: '' }, '*'); setTimeout(() => res({ got, port: typeof chrome === 'undefined' || !chrome.runtime?.connect }), 1200); };
  }), `chrome-extension://${id}/recorder.html#key`);
  const using = await page.frames().find(f => f.url().includes('recorder.html'))?.evaluate(() => navigator.mediaDevices.enumerateDevices().then(d => d.length > 0));
  check(spied.got.length === 0 && spied.port && using, `a page that frames the recorder cannot start it or hear from it: ${JSON.stringify(spied)}`);

  // The same module as a command, for gcc's page server.
  const cli = spawnSync('python3', [new URL('../native/dp_captures.py', import.meta.url).pathname], { input: JSON.stringify({ root: dir, do: 'list' }), encoding: 'utf8' });
  check(cli.status === 0 && JSON.parse(cli.stdout).takes.length === 7, 'native/dp_captures.py answers the same list as a command');
} catch (e) { check(false, `the walk stopped: ${e.stack}`); }
finally { await h.close(); }
console.log(results.join('\n'));
