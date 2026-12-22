// Every control on every surface comes from one scale: four heights, 4px between
// neighbours in a bar, 16px icons, one centre line, and the same edges from one
// bar to the next. No part of the window paints a patch of sky of its own.
//   node e2e/controls-walk.mjs   → e2e/shots/controls-*.png
import { launch, shot, applyTheme } from './harness.mjs';

const sleep = ms => new Promise(r => setTimeout(r, ms));
const HEIGHTS = [18, 22, 28, 32];
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed++; };
const h = await launch({ lmStub: true });
try {
  await h.store.set('bfb-ask-model-v1', 'gpt:gpt-6-astra');
  await h.store.edit('bfb-settings-v1', s => ({ ...s, showSidebar: true, notesRoot: h.notesDir }));
  const page = await h.open();
  await page.setViewport({ width: 1400, height: 900 });
  await applyTheme(page);

  const look = () => page.evaluate(HEIGHTS => {
    const box = e => e.getBoundingClientRect();
    const shown = e => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && box(e).width > 2;
    const name = e => e.id || String(e.className);
    const off = [...document.querySelectorAll('#fe .btn, #fe .fe-seg, #fe .fe-dd-btn, #fe input.tb, #fe .fe-rail-btn, #fe .fe-tab')]
      .filter(e => shown(e) && !e.closest('.fe-md, #fe-st-defview, .fe-tb-box') && e.id !== 'fe-st-defview' && !HEIGHTS.includes(Math.round(box(e).height)))
      .map(e => `${name(e)} ${Math.round(box(e).height)}`);
    // A bar's neighbours: its own visible controls from left to right. `line` takes one line of a bar that has two.
    const row = (sel, line) => {
      const b = document.querySelector(sel);
      if (!b || !shown(b)) return null;
      const mid = e => Math.round((box(e).top + box(e).bottom) / 2), every = [...b.querySelectorAll(':scope > .btn')].filter(shown);
      const lines = [...new Set(every.map(mid))].sort((x, y) => x - y);
      const c = every.filter(e => line === undefined || mid(e) === lines[line]).sort((x, y) => box(x).left - box(y).left);
      if (!c.length) return null;
      // A line between two groups makes its own gap, so those two are not neighbours.
      const split = e => e.previousElementSibling?.classList.contains('bar-sep');
      return { gaps: [...new Set(c.slice(1).map((e, i) => split(e) ? 4 : Math.round(box(e).left - box(c[i]).right)))], mid: [...new Set(c.map(e => Math.round((box(e).top + box(e).bottom) / 2)))],
        left: Math.round(Math.min(...c.map(e => box(e).left))), right: Math.round(Math.max(...c.map(e => box(e).right))),
        icons: [...new Set(c.flatMap(e => [...e.querySelectorAll(':scope > svg')].filter(shown).map(s => Math.round(box(s).width))))] };
    };
    const lens = [...document.querySelectorAll('#fe-lenses > *')].find(shown);
    const first = lens && [...lens.querySelectorAll('.btn, input.tb, .fe-dd-btn')].filter(shown).sort((a, b) => box(a).top - box(b).top)[0];
    const patches = [...document.querySelectorAll('#fe-side *, #fe-tabbar *, #fe-home-page *')].filter(e => shown(e) && [null, '::before', '::after'].some(p => getComputedStyle(e, p).backgroundImage.includes('radial-gradient'))).map(name);
    const right = s => { const e = document.querySelector(s); return e && shown(e) ? Math.round(box(e).right) : null; };
    return { off, patches, lensMid: first ? Math.round((box(first).top + box(first).bottom) / 2) : null, lensSides: first ? [Math.round(box(first).left)] : null,
      bar: row('#fe-bar'), strip: row('#fe-tabs-end'), ask: row('.fe-ask-top', 0), ask2: row('.fe-ask-top', 1), home: row('.fe-hp-acts'), go: row('.fe-hp-go'),
      search: right('#fe-search'), panes: right('.fe-fp-panes'), rail: right('#fe-rail .fe-rail-btn:last-child') };
  }, HEIGHTS);
  const at = async (url, lens) => { await h.store.set('bfb-lens-v1', lens); await page.goto('about:blank'); await page.goto(url, { waitUntil: 'load' }); await sleep(900); };
  const folder = 'file://' + h.fixture + '/';
  const seen = {};
  for (const lens of ['home', 'places', 'saved', 'notes', 'history', 'search', 'ask']) { await at(folder, lens); seen[lens] = await look(); }
  await at(folder + '#home', 'ask'); seen.homePage = await look(); await page.screenshot({ path: await shot(page, 'controls-home') });

  await at(folder + 'readme.md', 'ask');
  await page.type('#fe-ask-q', 'What is this file?'); await page.keyboard.down('Meta'); await page.keyboard.press('Enter'); await page.keyboard.up('Meta');
  await page.waitForFunction(() => document.getElementById('fe-ask-hist-n').textContent === '1', { timeout: 15_000 }).catch(() => null);
  await sleep(400);
  seen.file = await look(); await page.screenshot({ path: await shot(page, 'controls-ask') });
  const head = await page.evaluate(() => {
    const r = s => document.querySelector(s).getBoundingClientRect();
    const ic = r('#fe-ask-hist-btn svg'), n = r('#fe-ask-hist-n'), btn = r('#fe-ask-hist-btn'), dd = r('.fe-ask-model .fe-dd-btn'), dot = r('.fe-ask-model .dot'), title = r('#fe-ask-title');
    return { apart: n.left >= ic.right, inside: n.right <= btn.right && n.top >= btn.top, dotIn: dot.left >= dd.left && dot.right <= dd.right, edge: Math.round(dd.left - title.left), form: getComputedStyle(document.querySelector('.fe-ask-form')).backgroundImage };
  });
  check(head.apart && head.inside, `the number of chats stands beside its icon, inside the button: ${JSON.stringify(head)}`);
  check(head.dotIn && head.edge === 0, 'the model, its light and the title start on one edge, and the light is part of the picker');
  check(head.form === 'none', `nothing is painted behind the box you type in: ${head.form}`);

  const all = Object.entries(seen);
  const off = [...new Set(all.flatMap(([, s]) => s.off))];
  check(!off.length, `every control is one of ${HEIGHTS.join(', ')}px high: ${JSON.stringify(off)}`);
  const patches = [...new Set(all.flatMap(([, s]) => s.patches))];
  check(!patches.length, `no part of the sidebar, the tabs or Home paints its own piece of sky: ${JSON.stringify(patches)}`);
  const rows = all.flatMap(([on, s]) => ['bar', 'strip', 'ask', 'ask2', 'home', 'go'].filter(b => s[b]).map(b => ({ on, b, ...s[b] })));
  // The bar's first button is across the window from the rest, so its gap is the one that is not 4.
  const gaps = rows.filter(r => r.gaps.filter(g => !(r.b === 'bar' && g > 100)).some(g => g !== 4));
  check(new Set(rows.map(r => r.b)).size === 6 && !gaps.length, `neighbours in a bar are 4px apart: ${JSON.stringify(gaps)}`);
  const askEdges = all.filter(([, s]) => s.ask2).map(([, s]) => [s.ask.right, s.ask2.right]);
  check(askEdges.length && askEdges.every(([x, y]) => x === y), `the chat's two lines of controls end on one edge: ${JSON.stringify(askEdges)}`);
  check(rows.every(r => r.mid.length === 1), `a bar's controls share one centre line: ${JSON.stringify(rows.filter(r => r.mid.length !== 1))}`);
  check(rows.every(r => r.icons.every(i => i === 16)), `icons in a bar are 16px: ${JSON.stringify(rows.filter(r => r.icons.some(i => i !== 16)))}`);
  const rights = { bar: seen.home.bar.right, search: seen.home.search, home: seen.homePage.home.right, go: seen.homePage.go.right, panes: seen.file.panes };
  check(new Set(Object.values(rights)).size === 1, `the bars over the page end on one edge: ${JSON.stringify(rights)}`);
  const lens = all.filter(([n, s]) => ['saved', 'notes', 'search', 'ask', 'file'].includes(n) && s.lensMid);
  check(lens.length >= 4 && lens.every(([, s]) => s.lensMid === 66), `a section's first row is level with the bar beside it: ${JSON.stringify(lens.map(([n, s]) => [n, s.lensMid]))}`);
  check(seen.file.ask.right === seen.file.rail, `the sidebar's rows end where its icons do: ${JSON.stringify([seen.file.ask.right, seen.file.rail])}`);
} finally { await h.close(); }
console.log(failed ? `${failed} check(s) failed` : 'all checks passed');
process.exitCode = failed ? 1 : 0;
