// Feedback and resumes: the bug button files Markdown and pictures into the
// feedback doc under today's heading, also while that doc is being edited; the
// doc shows whose turn each item is and the owner ticks it; the resumes note
// shows one row per session, takes a pasted line without repeating it, and
// gives a row back with Undo. The `updated` time moves with every write.
//
//   node e2e/feedback-walk.mjs [folder for screenshots]   (BFB_THEME=light for the light theme)
import { join } from 'node:path';
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, rmSync, unlinkSync, utimesSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { deflateSync } from 'node:zlib';
import { launch, THEME } from './harness.mjs';

const h = await launch();
const shots = process.argv[2];
let failed = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}${ok || got === undefined ? '' : `  got: ${JSON.stringify(got)}`}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms = 5000) => { const end = Date.now() + ms; for (;;) { const v = await fn(); if (v || Date.now() > end) return v; await sleep(80); } };
let page;
const shot = async name => { if (shots) { await sleep(300); await page.screenshot({ path: join(shots, `${name}-${THEME}.png`) }); } };
const FB = join(h.notesDir, 'feedback.md'), RS = join(h.notesDir, '20261010-205846.md');
const raw = f => readFileSync(f, 'utf8');
// Filing times are checked once, then left out of the way.
const read = f => raw(f).replace(/ <!-- \d{4}-\d\d-\d\d \d\d:\d\d -->/g, '');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const now = new Date(), today = `### ${MONTHS[now.getMonth()]} ${String(now.getDate()).padStart(2, '0')}`;
const OLD = '2026-10-23T22:06:43.616Z';

// A home folder of the walk's own, with screenshots in it. Each picture is a different colour, so the large view shows which is which.
const CRC = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = b => { let c = 0xffffffff; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => { const body = Buffer.concat([Buffer.from(type), data]), n = Buffer.alloc(4), c = Buffer.alloc(4); n.writeUInt32BE(data.length); c.writeUInt32BE(crc32(body)); return Buffer.concat([n, body, c]); };
const screenshot = hue => {
  const W = 320, H = 200, rows = [];
  for (let y = 0; y < H; y++) {
    const row = [0];
    for (let x = 0; x < W; x++) {
      const bar = y < 22, win = x > 40 && x < 280 && y > 40 && y < 170;
      row.push(...(bar ? [60, 64, 72] : win ? [235, 238, 244] : [hue[0] + (x >> 4), hue[1] + (y >> 4), hue[2]]));
    }
    rows.push(Buffer.from(row));
  }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(Buffer.concat(rows))), chunk('IEND', Buffer.alloc(0))]);
};
const HOME = join(tmpdir(), `bfb-home-${process.pid}`);
rmSync(HOME, { recursive: true, force: true });
mkdirSync(join(HOME, 'Pictures', 'Screenshots'), { recursive: true });
mkdirSync(join(HOME, 'Desktop'), { recursive: true });
const HUES = [[30, 90, 160], [160, 60, 60], [50, 140, 70], [150, 110, 30], [110, 50, 150], [30, 130, 140]];
for (let i = 1; i <= 6; i++) {
  const f = join(HOME, 'Pictures', 'Screenshots', `Screenshot 2026-12-0${i} at 10.00.00.png`);
  writeFileSync(f, screenshot(HUES[i - 1]));
  utimesSync(f, new Date(2026, 11, i), new Date(2026, 11, i));
}
writeFileSync(join(HOME, 'Pictures', 'Screenshots', 'Screenshot notes.txt'), 'not a picture');
writeFileSync(join(HOME, 'Pictures', 'Screenshots', 'Holiday.png'), screenshot(HUES[0]));
writeFileSync(join(HOME, 'Desktop', 'Screenshot desk.png'), screenshot(HUES[5]));
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mNk+M9Qz0AEYBxVSF+FABJADveWkH6oAAAAAElFTkSuQmCC';

writeFileSync(FB, `---
pinned: true
color: orange
updated: ${OLD}
---
## BFB Feedback

### Jan 02
- Rich rendering for diff files, check how others do it
  - Side by side
    - bfb 2026-01-02: done.
  - Words too
- Comments
  - Bigger drag handle
  - Re-select the words
  - bfb 2026-01-01: first try.
  - bfb 2026-01-02: the handle is bigger now. Reload the extension.

### A heading of mine
![shot](attachments/none.png)
- Under my heading

### Jan 01
- [x] Done thing with a long line that goes on and on so that it has to be cut short somewhere when it is shut, because nobody needs to read it twice
  - bfb 2026-01-01: fixed.
- Still broken

---

- [ ]
`);
const proj = join(h.notesDir, '..', `bfb-proj-${process.pid}`);
mkdirSync(join(proj, '.claude'), { recursive: true });
writeFileSync(join(proj, '.claude', '_20260101-alpha.claude.md'), '# a');
writeFileSync(join(proj, '_20260102-beta.claude.md'), '# b');
writeFileSync(RS, `---
title: "Claude Resumes"
bfb-view: resumes
updated: ${OLD}
---
### Claude Resumes

### Jan 02

- \`clo -n alpha "/catchup at ${proj}/.claude/_20260101-alpha.claude.md"\` # (first one)
- local-models
- \`/catchup at ${proj}/_20260101-gone.claude.md\`
`);

try {
  if (THEME === 'light') await h.store.set('bfb-theme', 'light');
  await h.store.edit('bfb-settings-v1', s => { s.notesRoot = h.notesDir; });
  await h.store.set('bfb-home-v1', HOME);
  page = await h.open();
  page.on('pageerror', e => check(false, `no page error (${e.message})`));
  await page.setViewport({ width: 1300, height: 900 });

  // One line, filed by key.
  await page.click('#fe-bug-btn');
  await page.waitForSelector('.fe-bug textarea');
  check(await page.evaluate(() => document.activeElement?.matches('.fe-bug textarea')), 'the bug button opens the box with the caret in it');
  await page.keyboard.type('The sidebar jumps');
  await page.keyboard.press('Escape');
  await sleep(150);
  check(!await page.$('.fe-bug'), 'Esc closes it');
  await page.keyboard.down('Shift'); await page.keyboard.press('F'); await page.keyboard.up('Shift');
  await page.waitForSelector('.fe-bug textarea');
  check(await page.$eval('.fe-bug textarea', t => t.value) === 'The sidebar jumps', '⇧F opens it again with the words kept');
  await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta');
  await until(() => read(FB).includes('The sidebar jumps'));
  check(read(FB).includes(`## BFB Feedback\n\n${today}\n- The sidebar jumps\n\n### Jan 02`), 'one line is filed as a bullet under a new heading for today', read(FB).slice(0, 220));
  check(/- The sidebar jumps <!-- \d{4}-\d\d-\d\d \d\d:\d\d -->\n/.test(raw(FB)), 'with the time it was filed', raw(FB).slice(0, 260));
  check(!read(FB).includes(OLD) && /^updated: \d{4}-\d\d-\d\dT/m.test(read(FB)), 'the updated time moved');
  check(await until(() => page.$eval('#fe-toast', t => t.textContent.includes('Filed under'))), 'a toast says where it went');

  // A list and a dropped picture, under the same heading.
  await page.click('#fe-bug-btn');
  await page.waitForSelector('.fe-bug textarea');
  check(await page.$eval('.fe-bug textarea', t => t.value) === '', 'the box is empty after filing');
  await page.$eval('.fe-bug textarea', t => { t.value = '- one\n  - nested\n- two '; t.setSelectionRange(t.value.length, t.value.length); t.dispatchEvent(new Event('input')); });
  await page.evaluate(b64 => {
    const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const dt = new DataTransfer();
    dt.items.add(new File([bytes], 'shot.png', { type: 'image/png' }));
    document.querySelector('.fe-bug-h').dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt }));
  }, PNG);
  check(await until(() => page.$('.fe-bug-pics img')), 'a picture dropped anywhere on the box goes in, with a thumbnail');
  await shot('feedback-box');
  await page.click('.fe-bug [data-a="file"]');
  await until(() => read(FB).includes('- two'));
  check(new RegExp(`${today}\\n- The sidebar jumps\\n- one\\n  - nested\\n- two !\\[shot\\]\\(attachments/feedback-\\w+\\.png\\)\\n\\n### Jan 02`).test(read(FB)), 'a list is filed as it was typed, with the picture, under the same heading', read(FB).slice(0, 320));
  check(readdirSync(join(h.notesDir, 'attachments')).some(f => /^feedback-/.test(f)), 'the picture is in the notes folder');

  // Words typed while the last ones are still being filed stay in the box.
  await sleep(300);
  if (await page.$('.fe-bug')) { await page.keyboard.press('Escape'); await sleep(150); }
  const kept = raw(FB);
  await page.click('#fe-bug-btn');
  await page.waitForSelector('.fe-bug textarea');
  await page.evaluate(() => {
    const t = document.querySelector('.fe-bug textarea');
    t.value = 'first part'; t.dispatchEvent(new Event('input'));
    document.querySelector('.fe-bug [data-a="file"]').click();
    t.value += ' and a late thought'; t.dispatchEvent(new Event('input'));
  });
  await until(() => read(FB).includes('- first part'));
  await sleep(300);
  check(read(FB).includes('- first part\n') && await page.$eval('.fe-bug textarea', t => t.value).catch(() => null) === 'and a late thought', 'words typed while filing stay in the box', await page.$eval('.fe-bug textarea', t => t.value).catch(() => 'closed'));
  await page.$eval('.fe-bug textarea', t => { t.value = ''; t.dispatchEvent(new Event('input')); }).catch(() => null);
  await page.keyboard.press('Escape');
  await sleep(150);
  writeFileSync(FB, kept);

  // The screenshots, the head, and carrying the box to the feedback page. A Chrome tab of its own keeps its tab strip out of the later checks.
  const doc0 = raw(FB), main = page;
  page = await h.open();
  page.on('pageerror', e => check(false, `no page error (${e.message})`));
  await page.setViewport({ width: 1300, height: 900 });
  const listing = `file://${h.fixture}/`;
  const bugOpen = async () => { await page.click('#fe-bug-btn'); await page.waitForSelector('.fe-bug textarea'); };
  const shotNames = () => page.$$eval('.fe-bug .fe-shot-pick', b => b.map(x => x.title));
  const picked = () => page.$$eval('.fe-shot.on .fe-shot-pick', b => b.map(x => x.title));
  const NEWEST = [6, 5, 4, 3, 2].map(i => `Screenshot 2026-12-0${i} at 10.00.00.png`);
  await bugOpen();
  check(await until(async () => (await shotNames()).length === 5), 'five screenshots are offered above the words');
  check(JSON.stringify(await shotNames()) === JSON.stringify(NEWEST), 'the newest five Screenshot pictures, newest first, and nothing else from that folder', await shotNames());
  const head = await page.$eval('.fe-bug-h', hd => ({
    ico: !!hd.querySelector('.fe-bug-ico svg'), title: hd.querySelector('.fe-bug-tt b')?.textContent, sub: hd.querySelector('.fe-bug-tt span')?.textContent,
    btns: [...hd.querySelectorAll('button')].map(b => [b.title, b.textContent.trim(), !!b.querySelector('svg')]),
    order: [...hd.children].map(c => c.className.split(' ')[0] || c.tagName.toLowerCase()),
  }));
  check(head.ico && head.title === 'Feedback' && /\d/.test(head.sub) && JSON.stringify(head.btns) === JSON.stringify([['Edit in page', '', true], ['Open feedback', '', true]]), 'the head is the bug, Feedback over the day, then Edit in page and Open feedback as icons with tooltips', head);
  await shot('feedback-shots');
  const thumb = n => `.fe-bug .fe-shot:nth-child(${n}) .fe-shot-pick`;
  await page.click(thumb(1));
  const ring = () => page.$eval('.fe-shot.on', s => ({ tick: getComputedStyle(s.querySelector('.fe-shot-tick')).display !== 'none', ring: getComputedStyle(s.querySelector('.fe-shot-pick')).boxShadow !== 'none', pressed: s.querySelector('.fe-shot-pick').getAttribute('aria-pressed') })).catch(() => null);
  check(JSON.stringify(await ring()) === JSON.stringify({ tick: true, ring: true, pressed: 'true' }) && (await picked()).length === 1, 'a click picks one, with a ring and a tick', await ring());
  await shot('feedback-shots-picked');
  await page.click(thumb(1));
  check((await picked()).length === 0, 'a second click lets it go');
  await page.click(thumb(1)); await page.click(thumb(3));
  check(JSON.stringify(await picked()) === JSON.stringify([NEWEST[0], NEWEST[2]]), 'several can be picked');
  // The eye opens the picture large with the five to step through, while the box stays open.
  await page.click('.fe-bug .fe-shot:nth-child(2) .fe-shot-eye');
  await page.waitForSelector('.fe-dv-view');
  await sleep(500);
  check(await page.$eval('.fe-dv-view-at', t => t.textContent) === '2 of 5' && !!await page.$('.fe-bug') && await page.$eval('.fe-bug', b => b.checkVisibility()), 'the eye opens it large, two of five, with the box still open under it');
  await shot('feedback-shots-large');
  await page.keyboard.press('ArrowRight');
  await sleep(250);
  check(await page.$eval('.fe-dv-view-at', t => t.textContent) === '3 of 5', 'and the arrows step through the five');
  await page.keyboard.press('Escape');
  await sleep(300);
  check(!await page.$('.fe-dv-view') && !!await page.$('.fe-bug') && JSON.stringify(await picked()) === JSON.stringify([NEWEST[0], NEWEST[2]]), 'Esc closes the large view and leaves the box, and its picks, as they were');
  // Filing adds the picked pictures to the item, the same way a pasted one goes in.
  await page.type('.fe-bug textarea', 'The screenshots ride along');
  await page.click('.fe-bug [data-a="file"]');
  await until(() => read(FB).includes('The screenshots ride along'));
  const filed = read(FB).split('\n').find(l => l.includes('The screenshots ride along')) ?? '';
  const links = [...filed.matchAll(/!\[(Screenshot [^\]]+)\]\((attachments\/feedback-\w+\.png)\)/g)];
  check(links.length === 2 && links[0][1] === NEWEST[0].replace('.png', '') && links[1][1] === NEWEST[2].replace('.png', ''), 'the two picked screenshots are filed as pictures after the words', filed);
  check(links.every(m => existsSync(join(h.notesDir, m[2]))) && links[0] && readFileSync(join(h.notesDir, links[0][2])).equals(readFileSync(join(HOME, 'Pictures', 'Screenshots', NEWEST[0]))), 'and are copied into the notes folder as they were');
  await sleep(300);
  await bugOpen();
  check((await picked()).length === 0, 'once filed, the picks are let go');
  // A picked screenshot needs no words, and one that is gone by then is named, with the pick and the words kept.
  const fileOff = () => page.$eval('.fe-bug [data-a="file"]', b => b.disabled);
  check(await fileOff(), 'with no words and no pick there is nothing to file');
  const gone = join(HOME, 'Pictures', 'Screenshots', NEWEST[4]), bytes = readFileSync(gone);
  await page.click(thumb(5));
  check(!await fileOff(), 'a pick alone can be filed');
  unlinkSync(gone);
  const unfiled = read(FB);
  await page.click('.fe-bug [data-a="file"]');
  check(await until(() => page.$eval('.fe-bug-say', s => s.textContent.includes('could not be read'))), 'a screenshot that is gone is named', await page.$eval('.fe-bug-say', s => s.textContent));
  check(read(FB) === unfiled && (await picked()).length === 1, 'and nothing is filed without it');
  writeFileSync(gone, bytes);
  utimesSync(gone, new Date(2026, 11, 2, 10), new Date(2026, 11, 2, 10));
  await page.click('.fe-bug [data-a="file"]');
  check(await until(() => /- !\[Screenshot 2026-12-02 at 10\.00\.00\]\(attachments/.test(read(FB))), 'once it is back, it is filed on its own', read(FB).slice(0, 400));
  await sleep(300);
  await bugOpen();
  await page.keyboard.press('Escape');
  await sleep(200);

  // Open feedback keeps the doc as a bfb tab and goes there.
  await bugOpen();
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('.fe-bug [data-a="open"]')]);
  await page.waitForSelector('#fe-tabs .fe-tab.on');
  check(page.url().endsWith('/feedback.md') && await page.$eval('#fe-tabs .fe-tab.on', t => decodeURIComponent(t.getAttribute('href')).endsWith('/feedback.md')), 'Open feedback opens the doc as a tab and goes to it');

  // Edit in page: the words, the picture added and the pick are all there on the feedback page, with the caret in the words.
  await page.goto(listing, { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  await bugOpen();
  await page.type('.fe-bug textarea', 'Carry these words');
  await page.evaluate(b64 => {
    const dt = new DataTransfer();
    dt.items.add(new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], 'carried.png', { type: 'image/png' }));
    document.querySelector('.fe-bug-h').dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt }));
  }, PNG);
  await until(() => page.$('.fe-bug-pics img'));
  await page.click(thumb(2));
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('.fe-bug [data-a="edit"]')]);
  await page.waitForSelector('.fe-fb-form textarea');
  await until(async () => (await page.$$('.fe-fb-form .fe-shot')).length === 5);
  const carried = await page.evaluate(() => {
    const ta = document.querySelector('.fe-fb-form textarea');
    return { value: ta.value, focus: document.activeElement === ta, caret: ta.selectionStart === ta.value.length, pics: document.querySelectorAll('.fe-fb-form .fe-bug-pics img').length, picked: [...document.querySelectorAll('.fe-fb-form .fe-shot.on .fe-shot-pick')].map(b => b.title), popover: !!document.querySelector('.fe-bug') };
  });
  check(carried.value.startsWith('Carry these words') && /!\[carried\]\(attachments\/feedback-\w+\.png\)/.test(carried.value), 'Edit in page opens the feedback page with the words and the picture in the form', carried.value);
  check(carried.focus && carried.caret && carried.pics === 1 && JSON.stringify(carried.picked) === JSON.stringify([NEWEST[1]]) && !carried.popover, 'with the caret in the words, the picture shown, the pick kept, and the box gone', carried);
  await shot('feedback-inline');
  await page.click('.fe-fb-form [data-a="file"]');
  await until(() => read(FB).includes('Carry these words'));
  check(/Carry these words ?!\[carried\]\(attachments\/feedback-\w+\.png\) !\[Screenshot 2026-12-05 at 10\.00\.00\]\(attachments\/feedback-\w+\.png\)/.test(read(FB)), 'filing from there takes the words, the picture and the pick', read(FB).slice(0, 400));
  check(await until(() => page.evaluate(() => !document.querySelector('.fe-fb-form'))), 'and the form closes');

  // The New button opens the form under the bar, not the box; Esc in the words closes it.
  await page.click('.fe-fb-new');
  await page.waitForSelector('.fe-fb-form textarea');
  check(!await page.$('.fe-bug') && await page.$eval('.fe-fb-form', f => f.previousElementSibling.classList.contains('fe-fb-bar')), 'New opens the form under the bar');
  await page.type('.fe-fb-form textarea', 'half a thought');
  await page.keyboard.press('Escape');
  check(await until(() => page.evaluate(() => !document.querySelector('.fe-fb-form'))), 'Esc closes it');
  await page.click('.fe-fb-new');
  await page.waitForSelector('.fe-fb-form textarea');
  check(await page.$eval('.fe-fb-form textarea', t => t.value) === 'half a thought', 'and the words are kept for the next time');
  await page.$eval('.fe-fb-form textarea', t => { t.value = ''; t.dispatchEvent(new Event('input')); });
  await page.click('.fe-fb-new');

  // With no Screenshots folder the Desktop is read, and with neither there is no row at all.
  rmSync(join(HOME, 'Pictures'), { recursive: true, force: true });
  await page.goto(listing, { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  await bugOpen();
  check(await until(async () => JSON.stringify(await shotNames()) === JSON.stringify(['Screenshot desk.png'])), 'with no Screenshots folder the Desktop supplies them', await shotNames());
  await page.keyboard.press('Escape');
  rmSync(join(HOME, 'Desktop'), { recursive: true, force: true });
  await page.goto(listing, { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  await bugOpen();
  await sleep(500);
  check(await page.$eval('.fe-bug-shots', r => r.hidden || !r.checkVisibility()), 'with none at all the row is not drawn');
  await page.keyboard.press('Escape');
  writeFileSync(FB, doc0);
  await page.close();
  page = main;
  await page.bringToFront();

  // The doc itself.
  await page.goto(`file://${FB}`, { waitUntil: 'load' });
  await page.waitForSelector('[data-docview="feedback"] .fe-fb');
  const view = await page.evaluate(() => ({
    turns: [...document.querySelectorAll('.fe-fb')].map(l => l.dataset.turn),
    chips: [...document.querySelectorAll('.fe-fb-bar .fe-dv-chip')].map(c => c.textContent),
    old: document.querySelector('.fe-fb-reply.old')?.checkVisibility(), more: document.querySelector('.fe-fb-more')?.dataset.n,
    shut: document.querySelector('.fe-fb[data-turn="done"]').getBoundingClientRect().height,
  }));
  check(view.turns.join() === 'open,open,open,open,check,open,done,open', 'each item says whose turn it is', view.turns);
  check(view.chips.join() === 'to check1,open6,done1', 'the bar counts each state', view.chips);
  check(view.old === false && view.more === '1 earlier', 'only the newest answer shows', view);
  check(view.shut < 50, 'a done item is shut to one line', view.shut);
  await shot('feedback-doc');
  await page.click('.fe-fb-more');
  check(await page.$eval('.fe-fb-reply.old', r => r.checkVisibility()), 'earlier answers open');
  await page.click('.fe-fb[data-turn="done"] .fe-fb-fold');
  check(await page.$eval('.fe-fb[data-turn="done"] .fe-fb-reply', r => r.checkVisibility()), 'a done item opens');
  await page.click('.fe-fb-bar .fe-dv-chip[data-state="needs"]');
  await sleep(100);
  check(await page.$$eval('.fe-fb', l => l.filter(x => x.checkVisibility()).length) === 1 && await page.$$eval('.fe-md > h3', l => l.filter(x => x.checkVisibility()).length) === 1, 'a chip narrows to its items and drops empty days');
  await page.click('.fe-fb[data-turn="check"] .fe-fb-tick');
  await until(() => read(FB).includes('- [x] Comments'));
  check(read(FB).includes('- [x] Comments\n  - Bigger drag handle'), 'a tick is written into the doc');
  check(await until(() => page.$$eval('.fe-fb', l => l.length === 8 && !l.some(x => x.checkVisibility()))), 'and the page follows, still filtered');
  await page.click('.fe-fb-bar .fe-dv-chip[data-state="needs"]').catch(() => {});
  check(await page.$$eval('.fe-fb', l => l.every(x => x.checkVisibility())), 'the chip stays when its last item is ticked, so the filter can be put out');

  // One heading for a day, a card under it, and the owner's own heading inside its day.
  const laid = await page.evaluate(() => {
    const fb = document.querySelector('.fe-fb'), topic = document.querySelector('.fe-fb-topic');
    const corner = [...document.querySelectorAll('.fe-fb')].map(l => getComputedStyle(l)).filter(c => c.borderLeftWidth !== '0px' || c.borderTopLeftRadius !== '0px').length;
    return { corner, meta: fb.querySelector('.fe-fb-meta').textContent, comment: document.querySelector('.fe-md').textContent.includes('<!--'),
      topic: [topic?.querySelector('h3').textContent.trim(), !!topic?.querySelector('p'), topic?.querySelectorAll('.fe-fb').length, topic?.previousElementSibling.classList.contains('fe-fb-list')] };
  });
  check(laid.corner === 0, 'no item draws an edge of its own round a corner', laid.corner);
  check(/^open · \d\d:\d\d$/.test(laid.meta) && !laid.comment, 'the filing time shows as one grey line, and the note that holds it does not', laid);
  check(JSON.stringify(laid.topic) === '["A heading of mine",true,1,true]', 'a heading of the owner\'s own is a card in its day, with its picture and items', laid.topic);

  // Words change where they stand, and an answer that lands meanwhile loses none.
  const item = t => page.evaluateHandle(x => [...document.querySelectorAll('.fe-fb')].find(l => l.textContent.includes(x)), t);
  const press = async (t, title) => { await sleep(250); const li = (await item(t)).asElement(); await li.scrollIntoView(); await li.hover(); await (await li.$(`[title="${title}"]`)).click(); };
  await press('Comments', 'Edit');
  check(await page.$eval('.fe-fb-type textarea', t => t.value) === 'Comments\n- Bigger drag handle\n- Re-select the words', 'Edit opens the owner\'s words, without the answers', await page.$eval('.fe-fb-type textarea', t => t.value));
  check(await page.evaluate(() => { const t = document.querySelector('.fe-fb-typing'); return ![...t.querySelectorAll(':scope > ul > li:not(.fe-fb-reply)')].some(x => x.checkVisibility()) && t.querySelector('.fe-fb-reply:not(.old)').checkVisibility(); }), 'what is being edited shows once, with the answer still there to read');
  check(await page.$$eval('.fe-fb-reply .fe-fb-sig', l => l.length) === 4 && await page.$$eval('.fe-fb-ask', l => l.map(x => x.firstChild.textContent.trim()).join()) === 'Words too', 'an answer under a bullet reads like any other, and the bullet after it can be edited');
  await shot('feedback-edit');
  await page.keyboard.type(', twice');
  writeFileSync(FB, raw(FB).replace('- Still broken', '- Still broken\n  - bfb 2026-01-03: looking.'));
  check(await until(() => page.$$eval('.fe-fb-reply', l => l.some(x => x.textContent.includes('looking'))), 9000), 'an answer from elsewhere shows up');
  check((await page.$eval('.fe-fb-type textarea', t => t.value).catch(() => 'closed')).endsWith(', twice'), 'and the words being typed stay');
  await page.focus('.fe-fb-type textarea');
  await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta');
  await until(() => read(FB).includes(', twice'));
  check(read(FB).includes('- [x] Comments\n  - Bigger drag handle\n  - Re-select the words, twice\n  - bfb 2026-01-01: first try.'), '⌘↵ saves them, box and answers untouched', read(FB));
  check(await until(() => page.evaluate(() => !document.querySelector('.fe-fb-type'))), 'and the box closes');

  // Sub-tasks: one after another, ticked on their own.
  await press('Still broken', 'Add a sub-task');
  await page.keyboard.type('first step'); await page.keyboard.press('Enter');
  await until(() => read(FB).includes('first step'));
  await until(() => page.$eval('.fe-fb-type textarea', t => !t.value && document.activeElement === t).catch(() => false));
  await page.keyboard.type('second step'); await page.keyboard.press('Enter');
  await until(() => read(FB).includes('second step'));
  check(read(FB).includes('  - bfb 2026-01-03: looking.\n  - [ ] first step\n  - [ ] second step\n'), 'two sub-tasks go in without opening the box again', read(FB).slice(-260));
  await sleep(200);
  await page.keyboard.press('Escape');
  check(!await page.$('.fe-fb-type'), 'Esc closes it');
  await (await item('Still broken')).evaluate(l => l.scrollIntoView({ block: 'center' }));
  await shot('feedback-sub');
  check(await (await item('Still broken')).evaluate(l => l.dataset.turn) === 'open', 'the item waits on bfb again');
  await page.click('.fe-fb .fe-task input');
  check(await until(() => read(FB).includes('- [x] first step')), 'a sub-task ticks on its own');
  await shot('feedback-sub-ticked');
  await page.$$eval('.fe-fb .fe-task input', l => l[1].click());
  check(await until(() => read(FB).includes('- [x] second step')) && await until(async () => await (await item('Still broken')).evaluate(l => l.dataset.turn) === 'check'), 'and with all of them ticked it is the owner\'s turn');
  await page.$$eval('.fe-fb .fe-task input', l => l[1].click());
  await until(() => read(FB).includes('- [ ] second step'));
  await sleep(300);

  // Filing while the doc is open in the editor, with words just typed.
  await page.keyboard.press('e'); await page.keyboard.press('e');
  await page.waitForSelector('#fe-fe-ta');
  await page.$eval('#fe-fe-ta', t => { const i = t.value.indexOf('- Still broken') + 14; t.focus(); t.setSelectionRange(i, i); });
  await page.keyboard.type(' and worse');
  await page.click('#fe-bug-btn');
  await page.waitForSelector('.fe-bug textarea');
  await page.keyboard.type('Filed while editing');
  check(!(await page.$eval('#fe-fe-ta', t => t.value)).includes('Filed while'), 'typing in the box stays out of the editor');
  await page.click('.fe-bug [data-a="file"]');
  await until(() => read(FB).includes('Filed while editing'));
  check(read(FB).includes('Still broken and worse') && read(FB).includes('- Filed while editing'), 'both the edit and the feedback are saved');
  check(await until(() => page.$eval('#fe-fe-ta', t => t.value.includes('Filed while editing')), 8000), 'the open editor takes the new item in');
  check(await page.$eval('#fe-fe-banner', b => b.hidden), 'with no question to answer');
  const stampBefore = /^updated: (.*)$/m.exec(read(FB))[1];
  await page.focus('#fe-fe-ta');
  await page.keyboard.type('!');
  await until(() => /^updated: (.*)$/m.exec(read(FB))[1] !== stampBefore, 4000);
  check(/^updated: (.*)$/m.exec(read(FB))[1] !== stampBefore, 'a raw edit moves the updated time too');

  // Resumes.
  await page.goto(`file://${RS}`, { waitUntil: 'load' });
  await page.waitForSelector('.fe-rs-row');
  await sleep(300);
  const rs = () => page.$$eval('.fe-rs-row', r => r.map(x => [x.querySelector('b').textContent, x.querySelector('.fe-rs-name').textContent, x.classList.contains('gone'), x.querySelector('[data-a="run"]').disabled]));
  const base = proj.split('/').pop();
  check(JSON.stringify(await rs()) === JSON.stringify([[base, 'alpha', false, false], [base, 'gone', true, true]]), 'one row per session, and a missing checkpoint says so', await rs());
  await shot('resumes');
  await page.click('.fe-rs-add input');
  await page.keyboard.type(`clo -n beta "/catchup at ${proj}/_20260102-beta.claude.md"`);
  await page.keyboard.press('Enter');
  await until(() => read(RS).includes('beta'));
  check(read(RS).includes(`${today}\n\n- \`clo -n beta "/catchup at ${proj}/_20260102-beta.claude.md"\`\n\n### Jan 02`), 'a pasted line goes under today', read(RS));
  check(await until(() => page.$$eval('.fe-rs-row', r => r.length === 3)), 'and shows as a row');
  await page.click('.fe-rs-add input');
  await page.keyboard.type(`/catchup at ${proj}/_20260102-beta.claude.md`);
  await page.keyboard.press('Enter');
  check(await until(() => page.$eval('#fe-toast', t => t.textContent.includes('already on the list'))) && read(RS).match(/beta\.claude/g).length === 1, 'the same checkpoint is not added twice');
  const before = read(RS).replace(/^updated.*$/m, '');
  await page.click('.fe-rs-row [data-a="drop"]');
  await until(() => !read(RS).includes('beta'));
  check(!read(RS).includes('beta'), 'a row can be taken off');
  await page.evaluate(() => [...document.querySelectorAll('#fe-toast button')].find(b => b.textContent.includes('Undo'))?.click());
  await until(() => read(RS).includes('beta'));
  check(read(RS).replace(/^updated.*$/m, '') === before, 'and Undo puts it back as it was');
  await page.waitForSelector('.fe-rs-row');

  // A checkpoint in a git worktree is listed under the project it belongs to.
  const tree = join(proj, '..', `bfb-tree-${process.pid}`);
  mkdirSync(join(proj, '.git', 'worktrees', 't'), { recursive: true });
  mkdirSync(tree, { recursive: true });
  writeFileSync(join(tree, '.git'), `gitdir: ${proj}/.git/worktrees/t\n`);
  writeFileSync(join(tree, '_20260103-tree.claude.md'), '# t');
  await page.click('.fe-rs-add input');
  await page.keyboard.type(`/catchup at ${tree}/_20260103-tree.claude.md`);
  await page.keyboard.press('Enter');
  await until(() => read(RS).includes('tree.claude'));
  check(read(RS).includes(`- \`cd ${proj} && clo -n tree "/catchup at ${tree}/_20260103-tree.claude.md"\``), 'a checkpoint in a worktree starts in its project', read(RS));
  await until(() => page.$$eval('.fe-rs-row', r => r.length === 4));

  // States are chips with a dot.
  const chips = () => page.$$eval('.fe-rs-st', c => c.filter(x => x.checkVisibility()).map(x => [x.textContent, x.classList.contains('chip'), getComputedStyle(x.querySelector('i')).backgroundColor !== 'rgba(0, 0, 0, 0)', x.querySelector('i').getBoundingClientRect().width]));
  check(await until(async () => JSON.stringify(await chips()) === '[["Missing",true,true,6]]'), 'a missing checkpoint is a chip with a dot', await chips());

  // By folder: one card for the project, with the project named once.
  await page.click('#fe-rs-group [data-v="folder"]');
  const groups = () => page.$$eval('.fe-rs-day', d => d.map(x => [x.querySelector('.sect').lastChild.textContent, x.querySelectorAll('.fe-rs-row').length, x.querySelectorAll('.fe-rs-row b').length]));
  check(JSON.stringify(await groups()) === JSON.stringify([[base, 4, 0]]), 'grouped by folder, the project heads its sessions', await groups());
  await shot('resumes-folders');

  // Editing in place.
  const rowOf = name => page.evaluateHandle(n => [...document.querySelectorAll('.fe-rs-row')].find(r => r.querySelector('.fe-rs-name').textContent === n), name).then(x => x.asElement());
  await (await (await rowOf('alpha')).$('[data-a="edit"]')).click();
  await page.keyboard.type('two words');
  await page.keyboard.press('Enter');
  check(await page.$eval('.fe-rs-edit [name="name"]', f => f.getAttribute('aria-invalid')) === 'true' && !read(RS).includes('two words'), 'a name with a space is refused and the form stays');
  await shot('resumes-edit');
  await page.click('.fe-rs-edit [name="name"]', { count: 3 });
  await page.keyboard.type('alpha-2');
  await page.click('.fe-rs-edit [name="note"]', { count: 3 });
  await page.keyboard.type('after lunch');
  await page.keyboard.press('Enter');
  await until(() => read(RS).includes('alpha-2'));
  check(read(RS).includes(`### Jan 02\n\n- \`clo -n alpha-2 "/catchup at ${proj}/.claude/_20260101-alpha.claude.md"\` # after lunch\n- local-models`), 'a row is edited in its own place', read(RS));
  check(await until(() => page.evaluate(() => !document.querySelector('.fe-rs-edit') && [...document.querySelectorAll('.fe-rs-name')].some(n => n.textContent === 'alpha-2'))), 'and shows the change with the form closed');
  await (await (await rowOf('alpha-2')).$('[data-a="edit"]')).click();
  await page.keyboard.press('Escape');
  check(!await page.$('.fe-rs-edit'), 'Esc closes the form');

  // A checkpoint opens in a bfb tab and is shown; Esc comes back.
  const chromeTabs = (await h.browser.pages()).length;
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), (await (await rowOf('alpha-2')).$('.fe-rs-sub a')).click()]);
  await page.waitForSelector('#fe-tabs .fe-tab.on:not(.temp)');
  const tabs = await page.$$eval('#fe-tabs .fe-tab', t => t.length);
  check(page.url().endsWith('_20260101-alpha.claude.md') && tabs === 2 && (await h.browser.pages()).length === chromeTabs, 'a click on a checkpoint opens it as a bfb tab and goes there', [page.url(), tabs]);
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.keyboard.press('Escape')]);
  await page.waitForSelector('.fe-rs-row');
  check(await page.$eval('#fe-rs-group [data-v="folder"]', b => b.getAttribute('aria-checked')) === 'true', 'Esc comes back, still grouped by folder');
  await page.click('#fe-rs-group [data-v="day"]');
  await shot('resumes-days');

  await page.click('#fe-rs-layout [data-v="doc"]');
  await sleep(100);
  check(await page.evaluate(() => [...document.querySelectorAll('.fe-md > ul')].some(u => u.checkVisibility()) && !document.querySelector('.fe-rs-list').checkVisibility()), 'Doc shows the note as written');
  check(existsSync(FB), 'the feedback doc is still there');
} catch (err) {
  console.error(err);
  failed++;
} finally {
  await h.close();
  rmSync(HOME, { recursive: true, force: true });
}
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
