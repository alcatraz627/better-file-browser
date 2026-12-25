// Home in the sidebar, over a scratch registry, scratch repos and seeded chats (the
// live ones are never touched): the one page to answer next on a card, what was
// written lately in the project on screen, the rest of what waits grouped by project,
// and where they left off. Archived and answered pages and worktree copies stay out.
// Each row opens its thing, and Later holds a page back until tomorrow.
//
//   node e2e/home-walk.mjs      (BFB_THEME=light for the light theme)
import { mkdirSync, writeFileSync, utimesSync, readFileSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { launch, shot, applyTheme } from './harness.mjs';

const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FIX = new URL('../tests/fixtures/directions/', import.meta.url).pathname;
const h = await launch();
try {
  // Repos: two with asks, one quiet, and a linked worktree that repeats one.
  const repo = (rel, fixture, worktree = false) => {
    const d = join(h.reposDir, rel);
    mkdirSync(join(d, 'docs', 'plan'), { recursive: true });
    if (worktree) writeFileSync(join(d, '.git'), 'gitdir: elsewhere\n'); else mkdirSync(join(d, '.git'), { recursive: true });
    const text = fixture ? readFileSync(join(FIX, fixture), 'utf8') : '# Directions\n\nLast updated: 2026-10-26\n\nNothing open.\n';
    writeFileSync(join(d, 'docs', 'plan', 'DIRECTIONS.md'), text);
    return join(d, 'docs', 'plan', 'DIRECTIONS.md');
  };
  const stdDoc = repo('Org/standard-repo', 'standard.md');
  repo('Org/standard-repo-wt', 'standard.md', true);
  repo('buckets-repo', 'buckets.md');
  repo('quiet-repo', null);

  // Decision pages: waiting unseen, waiting seen, waiting but archived by hand, never answered, answered.
  const reg = h.dpRegistry;
  const page = (slug, ageDays, cfg, ...dots) => {
    const d = join(reg, slug);
    mkdirSync(d, { recursive: true });
    writeFileSync(join(d, 'config.json'), JSON.stringify({ title: slug, decisions: [{ id: 'D1', question: 'Q?', options: [{ code: 'a', label: 'A', rec: true }] }], ...cfg }));
    const t = Date.now() / 1000 - ageDays * 86400;
    utimesSync(join(d, 'config.json'), t, t);
    for (const dot of dots) writeFileSync(join(d, dot), '{}');
    return d;
  };
  const freshPath = page('fresh-ask', 0.01, { title: 'Fresh ask', origin: { project: '~/Code/bfb' } });
  page('seen-ask', 0.2, { title: 'Seen ask', origin: { project: '~/Code/other' } }, '.seen.json');
  page('put-away', 0.1, { title: 'Put away by hand' });
  page('old-quiet', 40, { title: 'Old and quiet' });
  page('answered-one', 1, { title: 'Answered one' }, '.answer.json');
  await h.store.set('bfb-dp-archived-v1', ['put-away']);

  // Seven chats, the newest about the fixture's readme.
  const now = Date.now();
  const chat = (id, minsAgo, title, a) => ({ id, at: now - minsAgo * 60000, title, turns: [{ q: title, a, model: 'm', ms: 1, at: now - minsAgo * 60000 }] });
  const history = { [h.fixture + '/readme.md']: [chat('c-new', 2, 'Newest chat', '**Bold** start of the last answer')] };
  for (let i = 1; i <= 6; i++) history[`/tmp/subject-${i}.md`] = [chat(`c${i}`, i * 60, `Older chat ${i}`, `Answer ${i}`)];
  await h.store.set('bfb-ask-history-v1', history);
  await h.store.set('bfb-lens-v1', 'home');

  // A project on screen, with a report an agent left in an ignored folder.
  const proj = join(h.reposDir, 'buckets-repo'), report = join(proj, '.claude', 'output', 'r1', 'report.html');
  mkdirSync(join(report, '..'), { recursive: true });
  writeFileSync(report, '<h1>Report</h1>');
  const tab = await h.open(proj);
  await tab.setViewport({ width: 1400, height: 900 });
  await applyTheme(tab);
  await tab.waitForSelector('.fe-home-row', { timeout: 15000 });
  await sleep(400);

  const rail = await tab.$$eval('#fe-rail .fe-rail-btn', bs => bs.map(b => b.dataset.lens));
  check(rail[0] === 'home' && await tab.$eval('#fe-rail-home', b => b.classList.contains('on')), `Home is first in the rail and open: ${rail.join(',')}`);

  const view = () => tab.evaluate(() => {
    const rows = sel => [...document.querySelectorAll(sel)].map(r => ({
      title: r.querySelector('.fe-home-t').textContent, sub: r.querySelector('.fe-home-s')?.textContent ?? '', unseen: r.classList.contains('unseen'),
    }));
    const side = '#fe-home ';
    return {
      next: document.querySelector(side + '.fe-hs-next-t')?.textContent ?? '', nextP: document.querySelector(side + '.fe-hs-next-p')?.textContent ?? '',
      here: rows(side + '[data-grp="here"] .fe-home-row'), wait: rows(side + '[data-grp="waiting"] .fe-home-row'),
      pick: rows(side + '[data-grp="pick"] .fe-home-row'), older: document.querySelector(side + '[data-hp-lens="decisions"]')?.textContent ?? '', more: !!document.querySelector(side + '[data-more]'),
    };
  });
  let v = await view();
  check(v.next === 'Fresh ask' && v.nextP === 'bfb', `the newest page to answer is on the card, with its project: ${JSON.stringify([v.next, v.nextP])}`);
  check(v.here.some(r => r.title === 'report.html' && r.sub === '.claude/output/r1') && v.here.some(r => r.title === 'Directions' && r.sub.startsWith('1 on you')),
    `the project on screen lists its latest report and its directions: ${JSON.stringify(v.here)}`);
  check(v.wait.map(r => r.title).sort().join('|') === 'Directions|Seen ask' && /^standard-repo · 3 on you$/.test(v.wait.find(r => r.title === 'Directions')?.sub ?? ''),
    `the rest of what waits names its project: ${JSON.stringify(v.wait)}`);
  check(!JSON.stringify(v).includes('Put away by hand') && !JSON.stringify(v).includes('Answered one') && v.older === '1 older', `archived and answered pages stay out, and an old one is only counted: ${v.older}`);
  check(v.pick.filter(r => /chat/i.test(r.title)).length === 3 && v.pick.some(r => r.title === 'Newest chat') && v.more, `three recent chats are offered: ${JSON.stringify(v.pick.map(r => r.title))}`);
  await shot(tab, 'home');

  await tab.click('#fe-home [data-more]');
  v = await view();
  check(v.pick.filter(r => /chat/i.test(r.title)).length === 7 && !v.more, 'All chats lists every chat');

  // Later holds the page back, and it still shows under Waiting.
  await tab.click('#fe-home [data-later]');
  v = await view();
  check(v.next === 'Seen ask' && v.wait.some(r => r.title === 'Fresh ask' && /tomorrow/.test(r.sub)), `Later moves on to the next page and says when the first is back: ${JSON.stringify([v.next, v.wait])}`);
  await tab.evaluate(() => [...document.querySelectorAll('.fe-toast-act')].find(b => b.textContent === 'Undo')?.click());
  check((await view()).next === 'Fresh ask', 'Undo brings it back');

  // Each row opens its thing.
  const opens = async (selector, expectUrl) => {
    await tab.click(selector);
    await tab.waitForFunction(u => location.href.startsWith(u), { timeout: 10000 }, expectUrl).catch(() => null);
    const href = await tab.evaluate(() => location.href);
    await tab.goBack({ waitUntil: 'load' }).catch(() => null);
    await tab.waitForSelector('#fe-home .fe-home-row', { timeout: 15000 }).catch(() => null);
    return href;
  };
  const docHref = await opens('#fe-home [data-grp="waiting"] [data-doc*="standard-repo/"]', 'file://' + stdDoc);
  check(docHref.startsWith('file://' + stdDoc), `a directions row opens its doc: ${docHref}`);
  const pageHref = await opens('#fe-home .fe-hs-next [data-page$="fresh-ask"]', 'file://' + freshPath);
  check(pageHref.startsWith('file://' + freshPath + '/'), `Answer opens the decision page: ${pageHref}`);
  const repHref = await opens('#fe-home [data-doc$="report.html"]', 'file://' + report);
  check(repHref.startsWith('file://' + report), `a file row opens the file: ${repHref}`);
  await tab.click('#fe-home [data-chat="c-new"]');
  await tab.waitForFunction(() => /readme\.md#ask=c-new$/.test(location.href), { timeout: 10000 }).catch(() => null);
  await tab.waitForFunction(() => document.querySelector('#fe-rail-ask')?.classList.contains('on') && document.querySelectorAll('#fe-ask-thread .fe-ask-turn').length === 1, { timeout: 15000 }).catch(() => null);
  const asked = await tab.evaluate(() => ({ href: location.href, ask: document.querySelector('#fe-rail-ask')?.classList.contains('on'), q: document.querySelector('#fe-ask-thread .fe-ask-turn .fe-ask-q')?.textContent ?? '' }));
  check(/readme\.md#ask=c-new$/.test(asked.href) && asked.ask && /Newest chat/.test(asked.q), `a chat row opens its file with that chat in Ask: ${JSON.stringify(asked)}`);

  // With nothing waiting, the card says so instead of vanishing.
  writeFileSync(join(reg, 'fresh-ask', '.answer.json'), '{}');
  writeFileSync(join(reg, 'seen-ask', '.answer.json'), '{}');
  writeFileSync(stdDoc, '# Directions\n\nNothing open.\n');
  writeFileSync(join(h.reposDir, 'buckets-repo', 'docs', 'plan', 'DIRECTIONS.md'), '# Directions\n\nNothing open.\n');
  const calm = await h.open(h.fixture);
  await calm.setViewport({ width: 1400, height: 900 });
  await calm.waitForSelector('#fe-home .fe-hs-next', { timeout: 15000 });
  await sleep(400);
  const c = await calm.evaluate(() => ({ tone: document.querySelector('.fe-hs-next').dataset.tone, text: document.querySelector('.fe-hs-next').textContent.trim() }));
  check(c.tone === 'calm' && c.text === 'Nothing waits on you', `with nothing waiting the card says so: ${JSON.stringify(c)}`);
  await shot(calm, 'home-calm');

  // A list of pages that cannot be read says so and offers another try; it never says nothing waits.
  renameSync(reg, reg + '-away');
  await calm.reload({ waitUntil: 'load' });
  const failed = await calm.waitForFunction(() => { const h = document.getElementById('fe-home'); return h.querySelector('.empty[data-state="failed"] [data-a="retry"]') && h.textContent; }, { timeout: 15000 }).then(t => t.jsonValue(), () => '');
  check(/could not be listed/.test(failed) && !/Nothing waits/.test(failed), `a failed list of pages is said as one: ${failed.trim().slice(0, 120)}`);
  await shot(calm, 'home-failed');
  renameSync(reg + '-away', reg);
  await calm.click('#fe-home [data-a="retry"]');
  check(await calm.waitForFunction(() => /Nothing waits on you/.test(document.getElementById('fe-home').textContent), { timeout: 15000 }).then(() => true, () => false), 'Try again lists them once they can be read');
} catch (e) {
  check(false, `walk stopped: ${String(e.message).split('\n')[0]}`);
} finally {
  await h.close();
  console.log(results.join('\n'));
}
