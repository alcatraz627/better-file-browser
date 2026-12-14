// Diffs: a .diff file opens as one card per changed file with counts, marked
// words and drawn line numbers; one column or two, remembered; files fold,
// jump, copy their path and open; the same view shows in the preview and in
// the editor's Rich view; Raw still shows the text.
//
//   node e2e/diff-walk.mjs [folder for screenshots]   (BFB_THEME=light for the light theme)
import { join } from 'node:path';
import { writeFileSync, mkdirSync } from 'node:fs';
import { launch, THEME } from './harness.mjs';

const h = await launch();
const shots = process.argv[2];
let failed = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}${ok || got === undefined ? '' : `  got: ${JSON.stringify(got)}`}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let page;
const shot = async name => { if (shots) { await sleep(300); await page.screenshot({ path: join(shots, `${name}-${THEME}.png`) }); } };
const dir = join(h.notesDir, 'diffs');
mkdirSync(join(dir, 'src'), { recursive: true });
writeFileSync(join(dir, 'src', 'size.ts'), 'export const width = 20;\n');
const long = Array.from({ length: 900 }, (_, i) => `+line ${i}`).join('\n');
writeFileSync(join(dir, 'change.diff'), `diff --git a/src/size.ts b/src/size.ts
index f44d121..ed98990 100644
--- a/src/size.ts
+++ b/src/size.ts
@@ -1,5 +1,6 @@ export function box() {
 /* a comment
    over two lines */
-export const size = 10; // the old name, kept for a while because other files read it and nobody had checked which ones
+export const width = 20; // the new name, kept for a while because other files read it and nobody had checked which ones
+export const height = 12;
 const a = '<b>';
 done();
diff --git a/docs/old.md b/docs/new.md
similarity index 96%
rename from docs/old.md
rename to docs/new.md
index 1..2 100644
--- a/docs/old.md
+++ b/docs/new.md
@@ -1 +1 @@
-Apps get complete auth out of the box, and can customise anything from their roles to where their data is stored.
+Apps can set their own roles and choose where their data lives.
diff --git a/data.txt b/data.txt
new file mode 100644
--- /dev/null
+++ b/data.txt
@@ -0,0 +1,900 @@
${long}
diff --git a/gone.py b/gone.py
deleted file mode 100644
--- a/gone.py
+++ /dev/null
@@ -1,2 +0,0 @@
-def f():
-    return 1
`);

try {
  if (THEME === 'light') await h.store.set('bfb-theme', 'light');
  await h.store.edit('bfb-settings-v1', s => { s.notesRoot = h.notesDir; });
  page = await h.open();
  page.on('pageerror', e => check(false, `no page error (${e.message})`));
  await page.setViewport({ width: 1300, height: 900 });
  await page.goto(`file://${dir}/change.diff`, { waitUntil: 'load' });
  await page.waitForSelector('.fe-df');
  await sleep(200);
  const v = await page.evaluate(() => ({
    names: [...document.querySelectorAll('.fe-df-f .fe-df-name b')].map(b => b.textContent),
    badges: [...document.querySelectorAll('.fe-df-f .badge')].map(b => b.textContent),
    open: [...document.querySelectorAll('.fe-df-f')].map(d => d.open),
    words: [...document.querySelectorAll('.fe-df-f[data-i="0"] .fe-df-w')].map(w => w.textContent),
    total: document.querySelector('.fe-df-bar .fe-df-n').textContent,
    comment: [...document.querySelectorAll('.fe-df-l')].find(l => l.textContent.includes('over two lines')).querySelectorAll('.tok-cmt').length,
    side: document.querySelector('#fe-page').scrollWidth - document.querySelector('#fe-page').clientWidth,
  }));
  check(v.names.join() === 'size.ts,new.md,data.txt,gone.py', 'one card per changed file', v.names);
  check(v.badges.join() === 'Renamed,New,Deleted', 'a new, moved or deleted file says so', v.badges);
  check(v.open.join() === 'true,true,false,true', 'a very long file starts folded', v.open);
  check(v.words.join('|') === 'size = |10|old|width = |20|new', 'only the words that changed are marked', v.words);
  check(v.total === '+903−4', 'the bar adds up every file', v.total);
  check(v.comment === 1, 'a comment over two lines is coloured on both', v.comment);
  check(v.side <= 0, 'long lines wrap instead of scrolling sideways', v.side);
  await shot('diff-one');

  const copied = await page.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('.fe-df-b')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); const t = s.toString(); s.removeAllRanges(); return t; });
  check(copied.includes('export const height = 12;') && !/^\s*[+−]/m.test(copied), 'a copy holds the code without numbers or signs', copied.slice(0, 200));

  await page.click('#fe-fp-wrap');
  check(await page.evaluate(() => { const b = document.querySelector('.fe-df-b'); return b.scrollWidth > b.clientWidth && document.querySelector('#fe-page').scrollWidth <= document.querySelector('#fe-page').clientWidth; }), 'with Wrap off a long line scrolls inside its own file');
  await page.click('#fe-fp-wrap');

  await page.click('.fe-df .fe-seg [data-v="two"]');
  await sleep(150);
  const two = await page.evaluate(() => {
    const row = [...document.querySelectorAll('.fe-df-2')].find(r => r.querySelector('[data-k="gone"]'));
    const [a, b] = [...row.children].map(c => c.getBoundingClientRect());
    return { beside: a.right <= b.left + 1 && Math.abs(a.top - b.top) < 1, old: row.children[0].textContent.includes('size'), now: row.children[1].textContent.includes('width') };
  });
  check(two.beside && two.old && two.now, 'Split puts the old line beside the new one', two);
  await shot('diff-two');
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('.fe-df-2');
  check(true, 'the layout is remembered');

  await page.click('.fe-df-list [data-go="2"]');
  await page.waitForFunction(() => document.querySelectorAll('.fe-df-f')[2].open && document.querySelectorAll('.fe-df-f')[2].querySelectorAll('.fe-df-2').length === 900);
  await sleep(700);
  check(await page.evaluate(() => { const p = document.querySelector('#fe-page').getBoundingClientRect(), f = document.querySelectorAll('.fe-df-f')[2].getBoundingClientRect(); return Math.abs(f.top - p.top) < 20; }), 'a click in the list opens that file and goes to it');
  await page.evaluate(() => { document.querySelector('#fe-page').scrollTop += 2000; });
  await sleep(150);
  check(await page.evaluate(() => { const p = document.querySelector('#fe-page').getBoundingClientRect(), s = document.querySelectorAll('.fe-df-f')[2].querySelector('summary').getBoundingClientRect(); return Math.abs(s.top - p.top) < 4; }), 'its name stays in view while its lines scroll');
  await page.evaluate(() => { document.querySelector('#fe-page').scrollTop = 0; });
  await page.click('.fe-df [data-a="fold"]');
  await sleep(100);
  check(await page.$$eval('.fe-df-f', l => l.every(d => !d.open)) && await page.$eval('.fe-df [data-a="fold"]', b => b.textContent.trim()) === 'Open all', 'Fold all shuts every file');
  await shot('diff-folded');
  await page.click('.fe-df [data-a="fold"]');

  await page.keyboard.press('r');
  await page.waitForSelector('#fe-page .fe-cl');
  check(!await page.$('#fe-page .fe-df'), 'Raw shows the text as written');
  await page.keyboard.press('r');
  await page.waitForSelector('#fe-page .fe-df');

  // A narrow window stacks the two sides.
  await page.setViewport({ width: 520, height: 900 });
  await sleep(300);
  check(await page.evaluate(() => { const row = [...document.querySelectorAll('.fe-df-2')].find(r => r.querySelector('[data-k="gone"]')); const [a, b] = [...row.children].map(c => c.getBoundingClientRect()); return b.top >= a.bottom - 1; }), 'a narrow page stacks old above new');
  await shot('diff-narrow');
  await page.setViewport({ width: 1300, height: 900 });

  await page.keyboard.press('e'); await page.keyboard.press('e');
  await page.waitForSelector('#fe-fe-ta');
  await page.evaluate(() => [...document.querySelectorAll('#fe-fe button')].find(b => b.textContent.trim() === 'Rich').click());
  check(!!await page.waitForSelector('#fe-fe .fe-df', { timeout: 4000 }).catch(() => null), 'the editor draws it in Rich');
  await sleep(500);
  check(await page.evaluate(() => { const t = document.querySelector('#fe-hint.on'); if (!t) return true; const r = t.getBoundingClientRect(); return r.left > 10 || r.top > 20; }), 'no label is left in the corner when the control under the pointer goes');
  await shot('diff-editor');

  await page.goto(`file://${dir}/change.diff`, { waitUntil: 'load' });
  await page.waitForSelector('.fe-df [data-a="open"]');
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('.fe-df-f [data-a="open"]')]);
  check(page.url().endsWith('/src/size.ts'), 'Open the file finds it from the diff\'s folder', page.url());

  // The folder preview draws the same view.
  await page.goto(`file://${dir}/`, { waitUntil: 'load' });
  await page.waitForSelector('.fe-row');
  await page.evaluate(() => [...document.querySelectorAll('.fe-row')].find(r => r.textContent.includes('change.diff')).click());
  await page.keyboard.press('Space');
  const peek = await page.waitForSelector('#fe-ql-body .fe-df', { timeout: 4000 }).catch(() => null);
  check(!!peek, 'the folder preview shows the same view');
  await shot('diff-preview');
} catch (err) {
  console.error(err);
  failed++;
} finally {
  await h.close();
}
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
