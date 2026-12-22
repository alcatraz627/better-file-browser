// Search in the sidebar and in its large window: results come as you type, grouped
// by file with the matches marked; typed filters become chips; patterns, case and
// whole words work and a broken pattern says why; the list stays while results are
// opened; the scope reaches the project and everywhere; the window previews a match.
//
//   node e2e/search-lens-walk.mjs      (BFB_THEME=light for the light theme)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { launch, shot, applyTheme } from './harness.mjs';

const h = await launch();
const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  const root = join(h.reposDir, 'harbour');
  const put = (p, t) => { mkdirSync(dirname(join(root, p)), { recursive: true }); writeFileSync(join(root, p), t); };
  mkdirSync(join(root, '.git'), { recursive: true });
  put('.gitignore', 'out/\n');
  put('docs/plan.md', '# Plan\n\n' + 'Filler line.\n\n'.repeat(60) + 'The pump room opens in winter, at the far end.\n');
  put('docs/winter.md', 'Nothing.\n');
  put('src/fees.ts', 'export const PER_METRE = 42;\nexport function feeFor(n: number) { return n * PER_METRE; } // pump\n');
  put('out/report.md', 'pump room\n');
  const page = await h.open(join(root, 'docs'));
  await applyTheme(page);
  page.on('pageerror', e => check(false, `page error: ${e.message}`));
  await page.click('#fe-rail-search');
  const settled = () => page.waitForFunction(() => !document.querySelector('#fe-srch').classList.contains('fe-sq-busy'), { timeout: 20000 });
  const ask = async text => {
    await page.focus('#fe-srch-q');
    await page.evaluate(() => document.getElementById('fe-srch-q').select());
    await page.keyboard.type(text);
    await sleep(350);
    await settled();
    await sleep(60);
  };
  const view = () => page.evaluate(() => ({
    q: document.getElementById('fe-srch-q').value, status: document.getElementById('fe-srch-status').textContent,
    files: [...document.querySelectorAll('#fe-srch-list .fe-srch-file .fe-sl')].map(e => e.textContent),
    lines: [...document.querySelectorAll('#fe-srch-list .fe-srch-line')].map(e => e.dataset.line + ':' + [...e.querySelectorAll('mark')].map(m => m.textContent).join(',')),
    chips: [...document.querySelectorAll('.fe-sq-chips .chip')].map(e => e.textContent), fault: document.querySelector('.fe-sq-fault').textContent, wider: [...document.querySelectorAll('[data-wider]')].map(e => e.textContent),
  }));

  await ask('pump room');
  let v = await view();
  check(v.files.join() === 'plan.md' && v.lines.join() === '123:pump,room', `typing alone finds the file holding both words and marks them: ${JSON.stringify(v)}`);
  await shot(page, 'search-lens');
  await ask('winter');
  v = await view();
  check(v.files.join() === 'winter.md,plan.md' && /1 in 1 file · 1 name/.test(v.status), `a word in a name counts too: ${JSON.stringify(v)}`);

  // The last search's results stay on screen until the next ones come, and none of them can be opened as an answer to it.
  const at = page.url();
  await page.evaluate(() => {
    const q = document.getElementById('fe-srch-q'), press = key => q.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    q.focus(); q.value = 'pump';
    for (const k of ['Enter', 'ArrowDown', 'Enter']) press(k);
  });
  await sleep(400); await settled(); await sleep(60);
  v = await view();
  check(page.url() === at && v.files.join() === 'plan.md', `↩ before the new results come opens none of the old ones: ${page.url()} ${v.files}`);

  // The project reaches files beside this folder, and leaves out what git ignores until asked.
  await page.waitForFunction(() => JSON.parse(document.getElementById('fe-srch-scope').dataset.opts).some(o => o.value === 'project'), { timeout: 8000 });
  await page.click('#fe-srch-scope .fe-dd-btn');
  await sleep(200);
  await page.evaluate(() => document.querySelector('.fe-dd-list .fe-dd-opt[data-v="project"]').click());
  await ask('pump');
  v = await view();
  check(v.files.sort().join() === 'fees.ts,plan.md', `the project scope reaches the code beside this folder, not ignored files: ${JSON.stringify(v.files)}`);
  await ask('pump kind:code ');
  v = await view();
  check(v.q.trim() === 'pump' && v.chips.join() === 'Code' && v.files.join() === 'fees.ts', `a typed filter leaves the box and becomes a chip: ${JSON.stringify(v)}`);
  await page.click('[data-drop]');
  await settled(); await sleep(60);
  check((await view()).files.length === 2, 'removing the chip widens the search again');

  await page.click('[data-mode="regex"]');
  await ask('fee[A-Z]\\w+\\(');
  v = await view();
  check(v.lines.join() === '2:feeFor(', `a pattern finds what it describes: ${JSON.stringify(v.lines)}`);
  await ask('(fee');
  v = await view();
  check(/group/i.test(v.fault) && v.files.length === 0, `a broken pattern says what is wrong: ${v.fault}`);
  await page.click('[data-mode="regex"]');
  await ask('per_metre');
  await page.click('[data-mode="matchCase"]');
  await settled(); await sleep(60);
  v = await view();
  check(v.files.length === 0 && v.wider.length >= 2, `match case is exact, and nothing found offers wider searches: ${JSON.stringify(v.wider)}`);
  await page.click('[data-mode="matchCase"]');

  // Filters by hand.
  await ask('pump');
  await page.click('[data-filter]');
  await page.waitForSelector('.fe-sq-sheet [data-kind="docs"]');
  await shot(page, 'search-lens-filters');
  await page.click('.fe-sq-sheet [data-kind="docs"]');
  await settled(); await sleep(60);
  check((await view()).files.join() === 'plan.md', 'a kind picked in the filters applies at once');
  await page.keyboard.press('Escape');

  // The large window: the same search, with the text about the match beside it.
  await page.click('[data-large]');
  await page.waitForSelector('.fe-srch-cl.at');
  const big = await page.evaluate(() => { const at = document.querySelector('.fe-srch-cl.at'), b = document.querySelector('.fe-srch-pv-b').getBoundingClientRect(), r = at.getBoundingClientRect(); return { text: at.textContent, mark: at.querySelector('mark')?.textContent, seen: r.top >= b.top && r.bottom <= b.bottom, focus: document.activeElement?.id }; });
  check(/^123The pump room/.test(big.text) && big.mark === 'pump' && big.seen && big.focus === 'fe-srch-q', `the window shows the match in its text: ${JSON.stringify(big)}`);
  await shot(page, 'search-lens-large');
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('.fe-srch-win'), { timeout: 3000 }).catch(() => null);
  check(await page.evaluate(() => !!document.querySelector('#fe-lens-search #fe-srch')), 'closing it puts the search back in the sidebar');

  // Opening a result lands on the line and keeps the list.
  await ask('pump room');
  const picked = () => page.evaluate(() => ({ focus: document.activeElement?.id, at: [...document.querySelectorAll('#fe-srch-list a.row')].findIndex(r => r.classList.contains('on')) }));
  const best = await picked();
  await page.keyboard.press('ArrowDown');
  const next = await picked();
  check(best.at === 0 && next.at === 1 && next.focus === 'fe-srch-q', `the best match is selected, and the arrows move on from it with the cursor in the box: ${JSON.stringify([best, next])}`);
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => /plan\.md#L123$/.test(location.href), { timeout: 10000 }).catch(() => null);
  await page.waitForSelector('#fe-page .fe-md p', { timeout: 10000 }).catch(() => null);
  await sleep(700);
  const there = await page.evaluate(() => { const p = [...document.querySelectorAll('#fe-page p')].find(e => /pump room/.test(e.textContent)), r = p?.getBoundingClientRect(); return { href: location.href.split('/').pop(), seen: !!r && r.top > 0 && r.bottom < innerHeight }; });
  v = await view();
  check(there.href === 'plan.md#L123' && there.seen, `Enter on a line opens the file there: ${JSON.stringify(there)}`);
  check(v.q === 'pump room' && v.files.includes('plan.md') && await page.evaluate(() => !!document.querySelector('.fe-srch-line.on')), `the list is still there, with the opened line marked: ${JSON.stringify(v.files)}`);

  // Kept and recent searches.
  await page.click('[data-star]');
  await page.focus('#fe-srch-q');
  await page.keyboard.press('Escape');
  await sleep(300);
  const idle = await page.evaluate(() => [...document.querySelectorAll('[data-again]')].map(b => b.dataset.again));
  check(idle.length >= 2 && idle[0].startsWith('pump room'), `an empty box offers the kept and recent searches: ${JSON.stringify(idle)}`);
  await page.click('[data-again]');
  await settled(); await sleep(100);
  check((await view()).files.includes('plan.md'), 'one click runs a kept search again');
} catch (e) {
  check(false, `walk stopped: ${String(e.message).split('\n')[0]}`);
} finally {
  console.log(results.join('\n'));
  await h.close();
}
