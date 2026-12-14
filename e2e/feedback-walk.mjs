// Feedback and resumes: the bug button files Markdown and pictures into the
// feedback doc under today's heading, also while that doc is being edited; the
// doc shows whose turn each item is and the owner ticks it; the resumes note
// shows one row per session, takes a pasted line without repeating it, and
// gives a row back with Undo. The `updated` time moves with every write.
//
//   node e2e/feedback-walk.mjs [folder for screenshots]   (BFB_THEME=light for the light theme)
import { join } from 'node:path';
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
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
const read = f => readFileSync(f, 'utf8');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const now = new Date(), today = `### ${MONTHS[now.getMonth()]} ${String(now.getDate()).padStart(2, '0')}`;
const OLD = '2026-10-23T22:06:43.616Z';
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mNk+M9Qz0AEYBxVSF+FABJADveWkH6oAAAAAElFTkSuQmCC';

writeFileSync(FB, `---
pinned: true
color: orange
updated: ${OLD}
---
## BFB Feedback

### Jan 02
- Rich rendering for diff files, check how others do it
- Comments
  - Bigger drag handle
  - Re-select the words
  - bfb 2026-01-01: first try.
  - bfb 2026-01-02: the handle is bigger now. Reload the extension.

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
  const kept = read(FB);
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

  // The doc itself.
  await page.goto(`file://${FB}`, { waitUntil: 'load' });
  await page.waitForSelector('[data-docview="feedback"] .fe-fb');
  const view = await page.evaluate(() => ({
    turns: [...document.querySelectorAll('.fe-fb')].map(l => l.dataset.turn),
    chips: [...document.querySelectorAll('.fe-fb-bar .fe-dv-chip')].map(c => c.textContent),
    old: document.querySelector('.fe-fb-reply.old')?.checkVisibility(), more: document.querySelector('.fe-fb-more')?.dataset.n,
    shut: document.querySelector('.fe-fb[data-turn="done"]').getBoundingClientRect().height,
  }));
  check(view.turns.join() === 'open,open,open,open,check,done,open', 'each item says whose turn it is', view.turns);
  check(view.chips.join() === 'to check1,open5,done1', 'the bar counts each state', view.chips);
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
  check(await until(() => page.$$eval('.fe-fb', l => l.length === 7 && !l.some(x => x.checkVisibility()))), 'and the page follows, still filtered');
  await page.click('.fe-fb-bar .fe-dv-chip[data-state="done"]').catch(() => {});
  await page.evaluate(() => document.querySelectorAll('.fe-fb-bar .fe-dv-chip[aria-pressed="true"]').forEach(c => c.click()));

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
  await page.click('#fe-rs-layout [data-v="doc"]');
  await sleep(100);
  check(await page.evaluate(() => [...document.querySelectorAll('.fe-md > ul')].some(u => u.checkVisibility()) && !document.querySelector('.fe-rs-list').checkVisibility()), 'Doc shows the note as written');
  check(existsSync(FB), 'the feedback doc is still there');
} catch (err) {
  console.error(err);
  failed++;
} finally {
  await h.close();
}
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
