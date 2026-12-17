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
const raw = f => readFileSync(f, 'utf8');
// Filing times are checked once, then left out of the way.
const read = f => raw(f).replace(/ <!-- \d{4}-\d\d-\d\d \d\d:\d\d -->/g, '');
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
}
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
