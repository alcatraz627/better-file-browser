// Comments on a markdown file page: threads written from the terminal show in
// the rail's Comments tab, grouped as open, moved, detached and done; the
// commented words are highlighted and their block shows a count; clicking a
// thread marks its words; a reply from the terminal arrives within a few
// seconds, with the editor closed and open.
import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { launch, SHOTS, THEME } from './harness.mjs';

const CLI = resolve(new URL('..', import.meta.url).pathname, 'native', 'bfb_docs.py');
const h = await launch();
const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const env = { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('CLAUDE_') && !k.startsWith('BFB_'))), BFB_DOCS_HOME: h.docsHome };
const cli = (...args) => {
  const r = spawnSync('python3', [CLI, '--json', ...args], { env, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`bfb-docs ${args.join(' ')}: ${r.stderr}`);
  return JSON.parse(r.stdout);
};
try {
  const doc = join(h.fixture, 'review.md');
  const text = `# Release review

## Timing

We agreed to ship on **Friday** after the [smoke run](notes.txt), unless the suite is red.

The lens rail landed yesterday and looks good.

## Risks

Parsing large files could still be slow on old machines.

This sentence will be removed before the page opens.
`;
  writeFileSync(doc, text);
  await h.store.edit('bfb-settings-v1', s => ({ ...s, editableFolders: [h.fixture] }));
  await h.store.set(THEME === 'light' ? 'bfb-theme' : 'bfb-theme', THEME);
  const a = cli('--as', 'bfb', 'comments', 'new', doc, '--quote', 'ship on **Friday** after the [smoke run](notes.txt)', 'Is Friday still realistic? @user #schedule').results[0].thread;
  const b = cli('comments', 'new', doc, '--quote', 'The lens rail landed yesterday', 'Nice work.').results[0].thread;
  cli('comments', 'done', doc, b);
  const c = cli('comments', 'new', doc, '--quote', 'Parsing large files could still be slow', 'How slow? @due 2026-10-30').results[0].thread;
  cli('comments', 'new', doc, '--quote', 'This sentence will be removed', 'Remove this?');
  writeFileSync(doc, text.replace('Parsing large files could still be slow', 'Parsing very large files could be slow').replace('This sentence will be removed before the page opens.\n', ''));

  const page = await h.open();
  await page.setViewport({ width: 1400, height: 900 });
  await page.goto('file://' + doc, { waitUntil: 'load' });
  await page.waitForSelector('#fe-fp-cm');
  await page.click('#fe-fp-cm');
  await page.waitForSelector('#fe-cm .fe-cm-th', { timeout: 8000 }).catch(() => null);
  const panel = await page.evaluate(() => ({
    shown: !document.getElementById('fe-toc-rail').hidden && document.getElementById('fe-toc-rail').dataset.tab === 'cm',
    open: document.querySelectorAll('#fe-cm .fe-cm-list > .fe-cm-th').length,
    groups: [...document.querySelectorAll('#fe-cm .fe-cm-group')].map(g => g.textContent.replace(/\s+/g, ' ').trim()),
    badge: document.getElementById('fe-fp-cm-n').textContent,
    authors: [...document.querySelectorAll('#fe-cm .fe-cm-who b')].map(b => b.textContent.trim()),
    chips: [...document.querySelectorAll('#fe-cm .fe-cm-chip')].map(x => x.textContent.trim()),
  }));
  check(panel.shown && panel.open === 3 && panel.badge === '3', `the Comments tab lists open threads and the button counts them: ${JSON.stringify(panel)}`);
  check(panel.groups.join('|') === 'Moved 1|Words gone 1|Done 1', `moved, detached and done threads have their own groups: ${panel.groups.join(' | ')}`);
  check(panel.authors.includes('bfb') && panel.authors.includes('You') && panel.chips.includes('#schedule') && panel.chips.some(x => /Oct 30/.test(x)),
    `authors, tags and the due date show: ${panel.authors.join(',')} ${panel.chips.join(',')}`);

  const marks = await page.evaluate(() => ({
    hl: CSS.highlights.get('bfb-cm')?.size ?? 0,
    counts: [...document.querySelectorAll('#fe-page [data-cm]')].map(b => b.dataset.cm),
  }));
  check(marks.hl === 2 && marks.counts.length === 2, `the open and the moved thread are highlighted, each block counted: ${JSON.stringify(marks)}`);
  await page.click(`#fe-cm .fe-cm-th[data-id="${a}"]`);
  const on = await page.evaluate(() => { const r = [...(CSS.highlights.get('bfb-cm-on') ?? [])][0]; return r ? r.toString() : null; });
  check(on === 'ship on Friday after the smoke run', `clicking a thread marks exactly its words on the page: ${JSON.stringify(on)}`);
  await page.screenshot({ path: join(SHOTS, `comments-panel${THEME === 'light' ? '-light' : ''}.png`) });

  // A click on the commented words opens the thread.
  await page.click(`#fe-cm .fe-cm-filters [data-f="all"]`);
  const cRange = await page.evaluate(id => {
    const r = [...CSS.highlights.get('bfb-cm')].find(x => x.toString().includes('large files'));
    const b = r.getBoundingClientRect();
    return { x: b.left + 10, y: b.top + b.height / 2 };
  }, c);
  await page.mouse.click(cRange.x, cRange.y);
  const opened = await page.$eval('#fe-cm .fe-cm-th.on', el => el.dataset.id).catch(() => null);
  check(opened === c, `clicking highlighted words opens their thread: ${opened === c}`);

  // A reply from the terminal shows without a reload.
  cli('--as', 'bfb', 'comments', 'reply', doc, a, 'Thursday is safer.');
  await page.waitForFunction(() => document.getElementById('fe-cm').textContent.includes('Thursday is safer'), { timeout: 6000 }).catch(() => null);
  const live = await page.evaluate(() => ({ shown: document.getElementById('fe-cm').textContent.includes('Thursday is safer'), status: document.getElementById('fe-status-text')?.textContent }));
  check(live.shown && /New reply from bfb/.test(live.status || ''), `a terminal reply appears within seconds and the status says who: ${JSON.stringify(live)}`);

  // While editing, the panel stays and still updates.
  await page.click('#fe-fp-edit');
  await page.waitForSelector('#fe-fe-ta', { timeout: 6000 });
  cli('--as', 'bfb', 'comments', 'reply', doc, c, 'Measured: 2 s for 100k lines.');
  await page.waitForFunction(() => document.getElementById('fe-cm').textContent.includes('Measured: 2 s'), { timeout: 6000 }).catch(() => null);
  const editing = await page.evaluate(() => ({ rail: !document.getElementById('fe-toc-rail').hidden, got: document.getElementById('fe-cm').textContent.includes('Measured: 2 s') }));
  check(editing.rail && editing.got, `with the editor open the panel stays and a reply still arrives: ${JSON.stringify(editing)}`);
  await page.screenshot({ path: join(SHOTS, `comments-editing${THEME === 'light' ? '-light' : ''}.png`) });
  await page.click('#fe-fe-bar [data-act="done"]');
  await sleep(500);

  // Marking a thread done sends it to the Done group, which stays folded: no expanded thread, no stray tooltip.
  await page.click('#fe-cm .fe-cm-filters [data-f="open"]');
  for (let n = 2; n <= 4; n++) {
    const id = await page.$eval('#fe-cm .fe-cm-list > .fe-cm-th', el => el.dataset.id);
    await page.click(`#fe-cm .fe-cm-th[data-id="${id}"]`);
    await page.click(`#fe-cm .fe-cm-th[data-id="${id}"] [data-a="done"]`);
    await page.waitForFunction(k => document.querySelector('#fe-cm .fe-cm-done summary span')?.textContent === String(k), { timeout: 6000 }, n).catch(() => null);
  }
  await page.waitForFunction(() => document.querySelector('#fe-cm .fe-cm-done'), { timeout: 6000 }).catch(() => null);
  await page.mouse.move(700, 600);
  await sleep(700);
  const done = await page.evaluate(() => ({
    folded: document.querySelector('#fe-cm .fe-cm-done')?.open === false,
    count: document.querySelector('#fe-cm .fe-cm-done summary span')?.textContent,
    expanded: document.querySelectorAll('#fe-cm .fe-cm-th.on').length,
    tip: document.getElementById('fe-hint')?.classList.contains('on') ?? false,
  }));
  check(done.folded && done.count === '4' && done.expanded === 0 && !done.tip, `marking open threads done, down to the last, folds the Done group and leaves nothing expanded or hovered: ${JSON.stringify(done)}`);
  await page.screenshot({ path: join(SHOTS, `comments-done-folded${THEME === 'light' ? '-light' : ''}.png`) });

  // A comment about the whole document, with no words picked.
  await page.click('#fe-cm [data-a="whole"]');
  await page.waitForSelector('#fe-cm textarea[data-for="new"]', { timeout: 6000 });
  await page.type('#fe-cm textarea[data-for="new"]', 'Shorter overall');
  await page.click('#fe-cm .fe-cm-new [data-a="post"]');
  await page.waitForFunction(() => !document.querySelector('#fe-cm .fe-cm-new'), { timeout: 8000 }).catch(() => null);
  const whole = cli('comments', 'list', doc).find(t => t.comments[0].text === 'Shorter overall');
  const card = await page.evaluate(() => { const c = [...document.querySelectorAll('#fe-cm .fe-cm-th')].find(x => x.textContent.includes('Shorter overall')); return c && { label: c.querySelector('.fe-cm-q[data-whole]')?.textContent, quote: !!c.querySelector('.fe-cm-q:not([data-whole])'), line: /line \d/.test(c.textContent) }; });
  check(whole?.place.state === 'doc' && card?.label === 'Whole document' && !card.quote && !card.line, `a thread can be about the whole document, with no quote and no line: ${JSON.stringify({ place: whole?.place, card })}`);
  await page.screenshot({ path: join(SHOTS, `comments-whole-doc${THEME === 'light' ? '-light' : ''}.png`) });

  // Raw shows the comments too, each on its line, and takes new ones.
  await page.click('#fe-fp-raw');
  await page.waitForSelector('#fe-fp-page .fe-cl, .fe-cl', { timeout: 6000 });
  await page.mouse.click(700, 500);
  await page.evaluate(() => {
    const row = [...document.querySelectorAll('.fe-cl-t')].find(r => r.textContent.includes('lens rail'));
    const walk = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) { const i = walk.currentNode.data.indexOf('lens rail'); if (i >= 0) { const r = document.createRange(); r.setStart(walk.currentNode, i); r.setEnd(walk.currentNode, i + 9); getSelection().removeAllRanges(); getSelection().addRange(r); return; } }
  });
  await page.keyboard.press('c');
  await page.waitForSelector('#fe-cm textarea[data-for="new"]', { timeout: 6000 });
  await page.type('#fe-cm textarea[data-for="new"]', 'Which rail?');
  await page.click('#fe-cm .fe-cm-new [data-a="post"]');
  await page.waitForFunction(() => !document.querySelector('#fe-cm .fe-cm-new'), { timeout: 8000 }).catch(() => null);
  const onRaw = cli('comments', 'list', doc).find(t => t.comments[0].text === 'Which rail?');
  await sleep(300);
  const rawMarks = await page.evaluate(() => ({
    rows: [...document.querySelectorAll('.fe-cl[data-cm]')].map(r => r.querySelector('.fe-cl-n').textContent),
    lit: [...(CSS.highlights.get('bfb-cm-on') ?? [])].map(r => r.toString()),
  }));
  check(onRaw?.anchor.exact === 'lens rail' && rawMarks.rows.includes(String(onRaw.place.line)) && rawMarks.lit.includes('lens rail'),
    `in Raw a comment takes the words selected, and its line is marked: ${JSON.stringify({ exact: onRaw?.anchor.exact, line: onRaw?.place.line, ...rawMarks })}`);
  await page.screenshot({ path: join(SHOTS, `comments-raw${THEME === 'light' ? '-light' : ''}.png`) });
  await page.click('#fe-fp-raw');
  await sleep(300);
  const drawn = await page.evaluate(() => ({ lit: [...(CSS.highlights.get('bfb-cm-on') ?? []), ...(CSS.highlights.get('bfb-cm') ?? [])].map(r => r.toString()), raw: !!document.querySelector('.fe-cl') }));
  check(drawn.lit.includes('lens rail') && !drawn.raw, `back on the drawn page, the comment made in Raw marks the same words: ${JSON.stringify(drawn)}`);

  // Contents is still one tab away and works.
  const toc = await page.evaluate(() => { document.getElementById('fe-fp-toc').click(); return { links: document.querySelectorAll('#fe-toc a').length, cmHidden: document.getElementById('fe-cm').hidden }; });
  check(toc.links === 3 && toc.cmHidden, `Contents is the other tab and still lists the headings: ${JSON.stringify(toc)}`);

  // A code file takes comments on its lines. A click on commented words opens the comment, and on any other name what it means.
  const src = join(h.fixture, 'tide.py');
  writeFileSync(src, 'def level(hour):\n    rise = hour * 2\n    return rise\n\n\ndef other(hour):\n    return level(hour)\n');
  await page.goto('file://' + src, { waitUntil: 'load' });
  await page.waitForSelector('.fe-cl');
  await sleep(400);
  const opensOn = await page.evaluate(() => ({ button: !document.getElementById('fe-fp-cm').hidden, card: !document.getElementById('fe-toc-rail').hidden }));
  check(opensOn.button && !opensOn.card, `a code file has the Comments button and opens with nothing over it: ${JSON.stringify(opensOn)}`);
  const wordAt = async (line, word) => page.evaluate((line, word) => {
    const row = document.querySelectorAll('.fe-cl-t')[line - 1], walk = document.createTreeWalker(row, NodeFilter.SHOW_TEXT), r = document.createRange();
    while (walk.nextNode()) { const i = walk.currentNode.data.indexOf(word); if (i >= 0) { r.setStart(walk.currentNode, i); r.setEnd(walk.currentNode, i + word.length); break; } }
    const b = r.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  }, line, word);
  const rise = await wordAt(2, 'rise');
  await page.mouse.click(rise.x, rise.y, { count: 2 });
  await page.keyboard.press('c');
  await page.waitForSelector('#fe-cm textarea[data-for="new"]', { timeout: 6000 });
  await page.type('#fe-cm textarea[data-for="new"]', 'Name it tide');
  await page.click('#fe-cm .fe-cm-new [data-a="post"]');
  await page.waitForFunction(() => !document.querySelector('#fe-cm .fe-cm-new'), { timeout: 8000 }).catch(() => null);
  const onCode = cli('comments', 'list', src)[0];
  check(onCode?.anchor.exact === 'rise' && onCode.place.line === 2, `a comment goes on the words picked in code: ${JSON.stringify({ exact: onCode?.anchor.exact, line: onCode?.place.line })}`);
  await page.screenshot({ path: join(SHOTS, `comments-code${THEME === 'light' ? '-light' : ''}.png`) });
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => (CSS.highlights.get('bfb-cm')?.size ?? 0) === 1, { timeout: 8000 }).catch(() => null);
  const again = await wordAt(2, 'rise');
  await page.mouse.click(again.x, again.y); await sleep(400);
  const read = await page.evaluate(() => ({ thread: !!document.querySelector('#fe-cm .fe-cm-th.on')?.checkVisibility(), meaning: !!document.querySelector('.fe-sym-card') }));
  const name = await wordAt(7, 'level');
  await page.mouse.click(name.x, name.y); await sleep(400);
  const other = await page.$('.fe-sym-card');
  check(read.thread && !read.meaning && !!other, `commented words open their comment, other names still say what they are: ${JSON.stringify({ ...read, other: !!other })}`);
} finally {
  console.log(results.join('\n'));
  await h.close();
}
assert.ok(results.every(r => !r.startsWith('FAIL')), 'comments walk passes');
