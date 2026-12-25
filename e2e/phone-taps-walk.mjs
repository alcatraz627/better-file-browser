// Every control on a phone screen answers a finger over 44 by 44 px, on every screen of folders and files. The
// reach is measured by asking the page what lies around the middle of each one, so a control may be drawn smaller
// than it answers, and one covered by its neighbour counts as small.
//
//   BFB_THEME=light node e2e/phone-taps-walk.mjs    the pictures are phone-taps-<screen>-<theme>.png
import { spawn } from 'node:child_process';
import { chmodSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import puppeteer from 'puppeteer-core';
import { findChrome, makeFixture, makeNotesDir, phoneHome, ROOT, SHOTS, THEME } from './harness.mjs';

const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const fx = makeFixture(), notesDir = makeNotesDir(), tmp = mkdtempSync(join(tmpdir(), 'bfb-taps-'));
const doc = `${fx}/readme.md`, seed = join(tmp, 'seed.json'), lm = join(tmp, 'lm'), scale = join(tmp, 'tailscale');
writeFileSync(join(fx, 'long.md'), '# Long\n\n' + Array.from({ length: 12 }, (v, i) => `## Part ${i + 1}\n\nWords to read here.\n`).join('\n'));
writeFileSync(join(fx, 'pic.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64'));
const chat = (id, title, star) => ({ id, at: 1000, title, star, turns: [{ q: title, a: 'An answer.\n\n```js\nconst a = 1;\n```\n', model: 'gemma4-e4b-warm', ms: 10, at: 1000 }] });
writeFileSync(seed, JSON.stringify({ kv: {
  ...(THEME === 'light' ? { 'bfb-theme': 'light' } : {}),
  'bfb-settings-v1': JSON.stringify({ editableFolders: [fx], notesRoot: notesDir }),
  'bfb-saved-v1': JSON.stringify([{ path: fx + '/nested/', label: 'Saved on the Mac' }]),
  'bfb-ask-history-v1': JSON.stringify({ [doc]: [chat('c1', 'Asked on the Mac'), chat('c2', 'Asked before', true)] }),
} }));
writeFileSync(lm, `#!/bin/sh\ncase "$1" in\nstatus) echo '{"api_version":1,"server":"up","default_model":"gemma4-e4b-warm","warm":true}';;\nmodels) echo '{"default":"gemma4-e4b-warm","resident":[],"available":[],"tiers":[{"alias":"small","model":"gemma4-e4b-warm"},{"alias":"big","model":"gemma4:26b"}],"gemini":[]}';;\nesac\n`);
writeFileSync(scale, `#!/bin/sh\nif [ "$1" = status ]; then echo '{"Self":{"UserID":1}}'; else echo '{"UserProfile":{"ID":1}}'; fi\n`);
for (const f of [lm, scale]) chmodSync(f, 0o755);

const server = spawn('python3', [join(ROOT, 'native/web_server.py'), '--port', '0'], { env: { ...process.env, BFB_PHONE_SEED: seed, BFB_LM_BIN: lm, BFB_TAILSCALE_BIN: scale, ...phoneHome(tmp) } });
const port = await new Promise((res, rej) => {
  server.stdout.on('data', d => { const m = /127\.0\.0\.1:(\d+)/.exec(String(d)); if (m) res(m[1]); });
  server.on('exit', c => rej(new Error(`server exited ${c}`)));
  setTimeout(() => rej(new Error('server did not start')), 8000);
});
const BASE = `http://127.0.0.1:${port}`;

/** Each control in sight whose reach is under 44 px either way: its name, its reach, and the size it is drawn.
 *  A box's own border, a pixel on each side, is let off. */
const small = () => {
  const NEED = 44, H = NEED / 2, LINE = 3, W = innerWidth, T = innerHeight, out = new Map();
  const CAN = 'a[href],button,input,select,textarea,summary,[role=button],[role=tab],[role=radio],[role=switch],[role=option],[role=menuitem],.fe-dd-opt,label:has(input)';
  const over = hit => hit.closest('#bfb-fan,.fe-bug');
  for (const el of document.querySelectorAll(CAN)) {
    // A link inside a text is as long and as tall as its words.
    if (el.matches('.fe-md a,.fe-md input,.fe-ask-a a,:disabled,[type=file],label input') || el.closest('[inert],[aria-hidden=true]') || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    // A file's name opens it, and so does the rest of its row. What floats over a list hides no more than a scroll brings back.
    const box = el.matches('.fe-lnk,.fe-tree-link,.fe-tree-toggle') ? el.closest('[data-idx],li') ?? el : el;
    const r = box.getBoundingClientRect(), y = r.y + r.height / 2;
    let x = r.x + r.width / 2;
    if (r.width < 1 || r.height < 1) continue;
    const mine = (dx, dy) => { const hit = document.elementFromPoint(x + dx, y + dy); return !!hit && (el.contains(hit) || ((dx || dy) && !!over(hit) && !over(hit).contains(el)) || (box !== el && box.contains(hit) && !hit.closest('button')) || (el.matches('input') && !!hit.closest('label')?.contains(el))); };
    // Out of sight, or under something else.
    if (x < 0 || y < 0 || x > W || y > T || !mine(0, 0)) continue;
    // Cut by the edge of a list that scrolls, or of the screen.
    const cut = b => r.left < b.left - 1 || r.right > b.right + 1 || r.top < b.top - 1 || r.bottom > b.bottom + 1;
    let off = cut({ left: 0, top: 0, right: W, bottom: T });
    for (let p = el.parentElement; p && !off; p = p.parentElement) {
      const flow = getComputedStyle(p).overflow, b = p.getBoundingClientRect();
      // Near the edge of what scrolls, a scroll gives it back its reach.
      off = (/auto|scroll|hidden|clip/.test(flow) && cut(b)) || (/auto|scroll/.test(flow) && p.scrollHeight > p.clientHeight + 1 && (y - H < b.top || y + H > b.bottom));
    }
    if (off) continue;
    const reach = (dx, dy) => { let n = 0; while (n < H && mine(dx * (n + 1), dy * (n + 1))) n++; return n; };
    const size = () => [reach(-1, 0) + reach(1, 0), reach(0, -1) + reach(0, 1)];
    let [w, h] = size();
    // Something may lie on one side of it: the rest is still one good target.
    if (Math.min(w, h) < NEED - LINE && r.width > 2 * NEED) { x = r.x + r.width / 4; if (mine(0, 0)) [w, h] = size(); }
    if (w >= NEED - LINE && h >= NEED - LINE) continue;
    const name = (el.id ? '#' + el.id : '.' + el.className.toString().trim().split(/\s+/).join('.')) + (el.dataset.a ? `[${el.dataset.a}]` : '') + ' ' + JSON.stringify((el.textContent.trim() || el.title || el.ariaLabel || '').slice(0, 18));
    const k = `${name} ${w}x${h}, drawn ${Math.round(r.width)}x${Math.round(r.height)}`;
    out.set(k, (out.get(k) ?? 0) + 1);
  }
  return [...out].map(([k, n]) => n > 1 ? `${k} (${n} of them)` : k);
};

/** One group of screens, in a browser of its own so that the groups run at once. */
async function phone(run) {
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--no-first-run', '--disable-gpu'] });
  const page = await browser.newPage(), errors = [];
  page.setDefaultTimeout(8000);
  page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
  await page.setExtraHTTPHeaders({ 'X-Forwarded-For': '100.64.0.1' });
  await page.emulate({ viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    userAgent: 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36' });
  const named = (sel, name) => page.evaluate((s, n) => [...document.querySelectorAll(s)].find(r => r.textContent.trim() === n).click(), sel, name);
  let at = 'start';
  const p = {
    page,
    go: async (path, sel) => { await page.goto(`${BASE}${path}`, { waitUntil: 'load' }); await page.waitForSelector(sel); await page.waitForSelector('.bfb-fan-row button'); await sleep(600); },
    press: async sel => { await page.$eval(sel, b => b.click()); await sleep(500); },
    row: async name => { await named('.fe-ctx .fe-ctx-item', name); await sleep(500); },
    fan: async name => { await named('.bfb-fan-row button', name); await sleep(600); },
    look: async name => {
      const bad = await page.evaluate(small);
      const wide = await page.evaluate(() => [...document.querySelectorAll('#fe-lenses,#fe-page,.fe-dlg-pane,#fe-cm')].filter(b => b.checkVisibility() && b.scrollWidth > b.clientWidth + 1).map(b => `${b.id || b.className} ${b.scrollWidth} in ${b.clientWidth}`));
      if (wide.length) check(false, `${name}: slides sideways, ${wide.join(', ')}`);
      await page.screenshot({ path: join(SHOTS, `phone-taps-${name}-${THEME}.png`) });
      check(!bad.length, `${at = name}: every control 44 px or more${bad.length ? `, except\n       ${bad.join('\n       ')}` : ''}`);
    },
  };
  await run(p).catch(e => check(false, `stopped after ${at}: ${e.message.slice(0, 200)}`));
  check(!errors.length, `no page errors: ${errors.join(' | ') || 'none'}`);
  await browser.close();
}

const folder = async p => {
  await p.go(`${fx}/`, '#fe-tbody tr[data-idx]');
  await p.look('folder');
  for (const [name, by] of [['sort', 'Sort'], ['filter', 'Filter']]) { await p.fan(by); await p.look(name); await p.fan(by); }
  await p.press('#bfb-select-btn'); await p.look('select'); await p.press('[data-sel="select-mode"]');
  await p.press('#fe-tbody tr[data-idx]:has(a[href$="readme.md"]) .fe-act-more'); await p.look('row-menu'); await p.page.keyboard.press('Escape'); await sleep(300);
  await p.press('#bfb-more'); await p.look('more'); await p.row('Settings');
  await p.look('settings');
  const tabs = await p.page.$$eval('#fe-settings-modal .fe-dlg-tab', l => l.length);
  for (let i = 1; i < tabs; i++) { await p.page.evaluate(n => document.querySelectorAll('#fe-settings-modal .fe-dlg-tab')[n].click(), i); await sleep(400); await p.look(`settings-${i + 1}`); }
  await p.press('#fe-settings-modal .fe-dlg-close');
  await p.press('#bfb-more'); await p.row('Help'); await p.look('help'); await p.press('#fe-help-modal .fe-dlg-close');
  await p.press('#bfb-more'); await p.row('Feedback'); await p.look('feedback'); await p.page.keyboard.press('Escape'); await sleep(300);
  await p.press('#fe-tbody a[href$="pic.png"]'); await p.look('picture');
};
const lists = async p => {
  await p.go(`${fx}/`, '#fe-tbody tr[data-idx]');
  await p.press('#bfb-pages-btn'); await p.look('open-pages'); await p.press('#bfb-pages-btn');
  for (const lens of ['places', 'saved', 'history', 'search', 'home', 'notes', 'ask', 'decisions', 'comments']) { await p.press(`#fe-rail-${lens}`); await sleep(300); await p.look(lens);
    if (lens !== 'ask') continue;
    // What a real phone leaves above its keyboard.
    const tall = p.page.viewport();
    await p.page.focus('#fe-ask-q'); await p.page.setViewport({ ...tall, height: 475 }); await sleep(500);
    const send = await p.page.evaluate(() => { const b = document.getElementById('fe-ask-go').getBoundingClientRect(), s = document.getElementById('fe-side').getBoundingClientRect(); return { foot: Math.round(b.bottom), sheet: Math.round(s.bottom), top: Math.round(s.top) }; });
    await p.page.screenshot({ path: join(SHOTS, `phone-taps-ask-typing-${THEME}.png`) });
    check(send.foot <= send.sheet && send.sheet <= 475 && send.top >= 0, `with the keyboard up, Ask keeps its box and Send in sight: ${JSON.stringify(send)}`);
    await p.page.setViewport(tall); await sleep(400);
  }
  await p.press('#fe-rail-notes');
  await p.press('#fe-lens-notes .bfb-reorder-btn'); await p.look('notes-reorder'); await p.press('#fe-lens-notes .bfb-reorder-btn');
  for (const v of ['list', 'tree', 'tiles', 'gallery']) { await p.go(`${fx}/`, '#fe-view-group'); await p.press(`#fe-view-group [data-v="${v}"]`); await p.look(v); }
  await p.press('#fe-view-group [data-v="details"]');
  await p.press('#fe-rail-notes');
  await p.press('#fe-lens-notes .fe-nt-item .fe-si-link'); await sleep(900); await p.look('note');
};
const file = async p => {
  await p.go(`${fx}/long.md`, '#fe-page .fe-md h2');
  await p.look('file');
  await p.fan('Contents'); await p.look('contents');
  await p.fan('Find'); await p.page.type('#fe-ff-q', 'words'); await sleep(400); await p.look('find');
  await p.go(doc, '#fe-page .fe-md h1');
  await p.page.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('#fe-page .fe-md p strong')); getSelection().removeAllRanges(); getSelection().addRange(r); });
  await p.page.waitForFunction(() => !document.getElementById('fe-cm-add')?.hidden); await p.look('select-words');
  await p.page.tap('#fe-cm-add'); await p.page.waitForSelector('#fe-cm .fe-cm-new textarea');
  await p.page.type('#fe-cm .fe-cm-new textarea', 'Read on the phone #plan @due 2026-11-03'); await p.look('comment-new');
  await p.press('#fe-cm .fe-cm-new [data-a="post"]'); await p.page.waitForSelector('#fe-cm .fe-cm-th.on'); await sleep(700); await p.look('comment');
  await p.press('#fe-cm .fe-cm-th.on [data-a="send-agent"]'); await p.look('comment-send');
  await p.go(doc, '#fe-page .fe-md h1');
  await p.fan('Ask'); await sleep(600); await p.look('ask-chat');
  await p.go(doc, '#fe-page .fe-md h1');
  await p.fan('Edit'); await p.page.waitForSelector('#fe-fe-bar .fe-ed-tools'); await sleep(500); await p.look('edit');
  await p.press('#fe-fe-modes [data-v="rich"]'); await p.look('edit-preview');
};
try {
  await Promise.all([folder, lists, file].map(phone));
} finally {
  console.log(results.join('\n'));
  server.kill();
}
