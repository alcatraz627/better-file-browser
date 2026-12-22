// Ask with more than the page: files from the folder attach as chips (from
// the attach menu or dropped as a file link) and go with every question; an
// image is read by the local vision model; an image's own page asks about
// the image; @code sends one question to that model; and another model can
// check an answer as a second opinion. Runs over a stand-in lm and see.
import { join } from 'node:path';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { launch, SHOTS, THEME } from './harness.mjs';

const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const sfx = THEME === 'light' ? '-light' : '';
const h = await launch({ lmStub: true });
const last = '#fe-ask-thread .fe-ask-turn:last-of-type';
const ready = p => p.waitForFunction(() => JSON.parse(document.getElementById('fe-ask-model')?.dataset.opts || '[]').length > 1, { timeout: 15000 });
const answered = (p, n) => p.waitForFunction(k => { const ts = document.querySelectorAll('#fe-ask-thread .fe-ask-turn'); return ts.length >= k && ts[ts.length - 1].querySelector('.fe-ask-meta')?.textContent; }, { timeout: 15000 }, n);
const send = async (p, text) => { await p.type('#fe-ask-q', text); await p.keyboard.down('Meta'); await p.keyboard.press('Enter'); await p.keyboard.up('Meta'); };
const turnsNow = p => p.$$eval('#fe-ask-thread .fe-ask-turn', t => t.length);
try {
  writeFileSync(join(h.fixture, 'shot.png'), Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d4944415478da63f8cfc0f01f0005000201e2f2a6e40000000049454e44ae426082', 'hex'));
  await h.store.set('bfb-theme', THEME);
  await h.store.set('bfb-lens-v1', 'ask');
  const page = await h.browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  await page.goto('file://' + h.fixture + '/readme.md', { waitUntil: 'load' });
  await ready(page);

  // Attach two files from the menu; it stays open so several can be picked.
  await page.click('#fe-ask-attach');
  await page.waitForSelector('.fe-ask-qmenu .fe-ctx-item');
  const offered = await page.$$eval('.fe-ask-qmenu .fe-ctx-item', rs => rs.map(r => r.textContent.trim()));
  check(offered.includes('notes.txt') && offered.includes('shot.png') && !offered.includes('readme.md'), `the attach menu lists this folder's other files: ${JSON.stringify(offered)}`);
  for (const n of ['notes.txt', 'shot.png']) await page.$$eval('.fe-ask-qmenu .fe-ctx-item', (rs, name) => rs.find(r => r.textContent.trim() === name).click(), n);
  await page.screenshot({ path: join(SHOTS, `ask-attach-menu${sfx}.png`), clip: { x: 0, y: 40, width: 420, height: 860 } });
  await page.keyboard.press('Escape'); await sleep(150);
  const chips = await page.$$eval('#fe-ask-files .fe-ask-file', cs => cs.map(c => c.textContent.trim()));
  check(chips.join() === 'notes.txt,shot.png', `picked files show as chips above the box: ${chips}`);

  // A file link dropped on the box attaches too.
  await page.evaluate(url => {
    const dt = new DataTransfer(); dt.setData('text/uri-list', url);
    const box = document.querySelector('.fe-ask-box');
    box.dispatchEvent(new DragEvent('dragover', { dataTransfer: dt, bubbles: true, cancelable: true }));
    box.dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
  }, 'file://' + h.fixture + '/code.py');
  const afterDrop = await page.$$eval('#fe-ask-files .fe-ask-file', cs => cs.map(c => c.textContent.trim()));
  check(afterDrop.join() === 'notes.txt,shot.png,code.py', `a dropped file link attaches: ${afterDrop}`);
  await page.click('#fe-ask-files [data-unattach$="code.py"]');
  check(await page.$$eval('#fe-ask-files .fe-ask-file', cs => cs.length) === 2, 'a chip can be removed');

  // A screenshot pasted, and a file dropped from Finder, which comes without its place.
  const inBox = () => page.$$eval('#fe-ask-files .fe-ask-file', cs => cs.map(c => ({ n: c.textContent.trim(), p: c.querySelector('[data-unattach]').dataset.unattach })));
  const give = (type, name, text) => page.evaluate(([type, name, text]) => {
    const dt = new DataTransfer(); dt.items.add(new File(['picture bytes'], name, { type: 'image/png' })); if (text) dt.setData('text/plain', text);
    const at = document.querySelector(type === 'paste' ? '#fe-ask-q' : '#fe-ask-thread, #fe-ask');
    const e = type === 'paste' ? new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }) : new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true });
    at.dispatchEvent(e); return e.defaultPrevented;
  }, [type, name, text]);
  check(!(await give('paste', 'image.png', 'copied words')) && (await inBox()).length === 2, 'copied words that carry a picture of themselves still paste as words');
  const took = [await give('paste', 'image.png'), await give('drop', 'Screenshot 1.png')];
  await page.waitForFunction(() => document.querySelectorAll('#fe-ask-files .fe-ask-file').length === 4, { timeout: 5000 }).catch(() => null);
  const kept = await inBox();
  check(took.every(Boolean) && kept.length === 4 && kept.slice(2).every(k => existsSync(k.p) && readFileSync(k.p, 'utf8') === 'picture bytes') && kept.map(k => k.n).slice(2).sort().join() === 'Screenshot 1.png,image.png', `a pasted picture and a dropped one attach, each under its name: ${JSON.stringify(kept.map(k => k.n))}`);
  for (const k of kept.slice(2)) await page.click(`#fe-ask-files [data-unattach="${k.p}"]`);

  await send(page, 'Compare these');
  await answered(page, 1);
  const see = h.lmCalls().filter(c => c.args[0] === 'see');
  const q = h.lmCalls().filter(c => c.args[0] === 'q').at(-1);
  check(see.length === 1 && see[0].args[1].endsWith('/shot.png') && see[0].args.includes('Compare these'), `the image is read by the vision model with the question: ${JSON.stringify(see.map(c => c.args))}`);
  check(q.args.includes('readme.md and 2 attached files') && /=== notes\.txt ===\nplain text/.test(q.stdin) && /=== Image shot\.png \(read by minicpm-v4\.6\) ===\nA screenshot with a blue Save button\./.test(q.stdin),
    `the model gets the page, the text file and the image's reading: ${q.args.join(' ')}`);
  const turn = await page.$eval(last, t => ({ files: [...t.querySelectorAll('.fe-ask-qfiles .fe-ask-file')].map(c => c.textContent.trim()), work: [...t.querySelectorAll('.fe-ask-work li')].map(l => l.textContent), pic: t.querySelector('.fe-ask-qfiles img')?.naturalWidth }));
  check(turn.files.join() === 'notes.txt,shot.png' && turn.work.slice(0, 3).join() === 'Read readme.md,Read notes.txt,Read shot.png' && turn.pic === 1, `the question shows its files, the picture as itself, and the answer what was read: ${JSON.stringify(turn)}`);
  await page.screenshot({ path: join(SHOTS, `ask-files${sfx}.png`), clip: { x: 0, y: 40, width: 380, height: 860 } });

  // Sent, the files have left the box; a pinned one stays and goes with the next question too.
  check(!(await page.$('#fe-ask-files .fe-ask-file')), 'files leave the box once sent');
  await page.click('#fe-ask-attach');
  await page.waitForSelector('.fe-ask-qmenu .fe-ctx-item');
  for (const n of ['notes.txt', 'code.py']) await page.$$eval('.fe-ask-qmenu .fe-ctx-item', (rs, name) => rs.find(r => r.textContent.trim() === name).click(), n);
  await page.keyboard.press('Escape'); await sleep(150);
  await page.click('#fe-ask-files [data-pin$="notes.txt"]');
  await send(page, 'With both');
  await answered(page, 2);
  const stays = await inBox();
  check(stays.map(k => k.n).join() === 'notes.txt', `a pinned file stays for the next question: ${JSON.stringify(stays.map(k => k.n))}`);
  await page.click('#fe-ask-files [data-unattach$="notes.txt"]');
  await page.click('#fe-ask-thread .fe-ask-turn .fe-ask-qfiles a[href$="shot.png"]');
  await page.waitForSelector('.fe-peek img', { timeout: 5000 }).catch(() => null);
  check(!!(await page.$('.fe-peek[data-path$="shot.png"]')), 'a picture in a question opens over the page');
  await page.click('.fe-peek [data-act="close"]');

  // @code asks that model once.
  await send(page, '@code why does it loop?');
  await answered(page, 3);
  const mention = h.lmCalls().filter(c => c.args[0] === 'q').at(-1);
  const bubble = await page.$eval(last + ' .fe-ask-q', b => b.textContent);
  check(mention.args.includes('-m') && mention.args[mention.args.indexOf('-m') + 1] === 'code' && /why does it loop\?$/.test(mention.args.at(-1)) && bubble === '@code why does it loop?',
    `@code sends the question to the code model: ${mention.args.slice(-4).join(' ')}`);
  const picker = await page.$eval('#fe-ask-model', d => d.dataset.value);
  check(picker === '', `the picker stays on the default: ${JSON.stringify(picker)}`);

  // A second opinion from Gemini lands as its own turn.
  const n = await turnsNow(page);
  await page.hover(last); await sleep(100);
  await page.click(last + ' [data-act="other"]');
  await page.waitForSelector('.fe-ask-qmenu .fe-ctx-item');
  await page.$$eval('.fe-ask-qmenu .fe-ctx-item', rs => rs.find(r => /gemini-3\.8-flash/.test(r.textContent)).click());
  await answered(page, n + 1);
  const gem = h.lmCalls().filter(c => c.args[0] === 'gemini').at(-1);
  const via = await page.$eval(last, t => ({ via: t.querySelector('.fe-ask-via')?.textContent.trim(), a: t.querySelector('.fe-ask-a').textContent.trim() }));
  check(/Another model answered the question "why does it loop\?"/.test(gem?.args.at(-1) ?? '') && /^Second opinion from gemini-3\.8-flash, sent to Google$/.test(via.via ?? '') && /Gemini says hello/.test(via.a),
    `another model checks the answer as a second opinion: ${JSON.stringify(via)}`);
  await page.screenshot({ path: join(SHOTS, `ask-second-opinion${sfx}.png`), clip: { x: 0, y: 40, width: 380, height: 860 } });

  // Ask in the preview opens the chat beside the file: Describe reads an image with the vision model.
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.waitForSelector('.fe-nm');
  await page.$$eval('.fe-nm', ns => ns.find(n => n.textContent.trim() === 'shot.png')?.click());
  await page.waitForSelector('#fe-ql-ai-btn', { visible: true, timeout: 5000 });
  const around = () => page.evaluate(() => { const r = s => { const b = document.querySelector(s).getBoundingClientRect(); return [Math.round(b.left), Math.round(b.width)]; }; return { side: r('#fe-side'), list: r('#fe-main'), window: r('#fe-ql-dialog'), docked: !!document.querySelector('#fe-qlook.side') }; });
  await sleep(500);   // the window has risen into place
  const before = await around();
  await page.click('#fe-ql-ai-btn');
  await sleep(300);
  const beside = await page.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(); const chat = r('#fe-ask'), file = r('#fe-ql-body'), win = r('#fe-ql-dialog'); return { chat: Math.round(chat.width), file: Math.round(file.width), right: chat.left >= file.right - 1 && chat.right <= win.right + 1, focus: document.activeElement?.id }; });
  check(JSON.stringify(await around()) === JSON.stringify(before) && beside.right && beside.chat >= 280 && beside.file >= 300 && beside.focus === 'fe-ask-q',
    `Ask opens the chat beside the file, and nothing else on the page moves: ${JSON.stringify({ before, beside })}`);
  await page.waitForSelector('.fe-ask-chip[data-q]', { visible: true, timeout: 5000 });
  check(!(await page.$('#fe-ask-files .fe-ask-file, .fe-ask-foot .fe-ask-file')), 'the image being asked about is not listed a second time as an attachment');
  await page.click('.fe-ask-chip[data-q]');
  await page.waitForFunction(() => /Local answer|screenshot/i.test(document.getElementById('fe-ask-thread')?.textContent ?? ''), { timeout: 15000 }).catch(() => null);
  const pvMeta = await page.$$eval('#fe-ask-thread .fe-ask-meta', m => m.at(-1)?.textContent ?? '');
  const seeImg = h.lmCalls().filter(c => c.args[0] === 'see').at(-1);
  const qImg = h.lmCalls().filter(c => c.args[0] === 'q').at(-1);
  check(seeImg.args[1].endsWith('/shot.png') && /Describe this image/.test(seeImg.args[2]) && qImg.args.includes('shot.png') && /blue Save button/.test(qImg.stdin) && /gemma4/.test(pvMeta),
    `Describe sends the image to the vision model and answers from its reading: ${pvMeta}`);
  await page.screenshot({ path: join(SHOTS, `ask-image-preview${sfx}.png`) });
  const seesBefore = h.lmCalls().filter(c => c.args[0] === 'see').length;
  await page.focus('#fe-ask-q');
  await page.keyboard.type('And a follow-up');
  await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta');
  await sleep(1500);
  check(h.lmCalls().filter(c => c.args[0] === 'see').length > seesBefore, 'a follow-up about the image still sends the image');
  // It follows the file, Esc puts it away before the preview, and the sidebar has its chat back.
  await page.click('#fe-ql-prev');
  await sleep(400);
  const now = await page.evaluate(() => ({ file: document.getElementById('fe-ql-name').textContent, about: document.querySelector('.fe-ask-ctx').textContent.trim(), in: !!document.querySelector('#fe-ql-ask-pane #fe-ask') }));
  check(now.in && now.file !== 'shot.png' && now.about === now.file, `the chat follows the file: ${JSON.stringify(now)}`);
  await page.focus('#fe-ask-q'); await page.keyboard.press('Escape'); await sleep(300);
  const back = await page.evaluate(() => ({ home: !!document.querySelector('#fe-lens-ask > #fe-ask'), preview: !!document.getElementById('fe-ql-dialog').checkVisibility(), pane: document.getElementById('fe-ql-ask-pane').hidden, on: document.getElementById('fe-ql-ai-btn').classList.contains('on') }));
  check(back.home && back.preview && back.pane && !back.on, `Esc puts the chat back in the sidebar and leaves the preview open: ${JSON.stringify(back)}`);
  check(h.lmCalls().every(c => c.args[0] !== 'warm'), 'nothing warmed a model');
} finally {
  for (const r of results) console.log(r);
  await h.close();
}
