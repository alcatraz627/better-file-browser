// Speaking to bfb itself: in Settings the words change switches, choices and
// sliders on any page of it, and in a note they set its title, tags, colour and
// reminder. Each change is listed with an Undo that leaves later edits alone,
// Esc drops it, and nothing that holds a path or a command can be said.
// Chrome's stand-in microphone beeps and a stand-in `lm` answers.
//
//   node e2e/speak-walk.mjs      (BFB_THEME=light for the light theme)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, applyTheme, shot, THEME } from './harness.mjs';

let failed = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}${ok || got === undefined ? '' : `  got: ${JSON.stringify(got)}`}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms = 15000) => { const end = Date.now() + ms; for (;;) { const v = await fn(); if (v || Date.now() > end) return v; await sleep(80); } };

const h = await launch({ lmStub: true, args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
try {
  writeFileSync(join(h.notesDir, 'trip.md'), '# Trip\n\nPack a torch.\n');
  await h.store.edit('bfb-settings-v1', s => { s.notesRoot = h.notesDir; s.showSidebar = true; });
  await h.store.set('bfb-lens-v1', 'notes');
  const page = await h.open();
  await applyTheme(page);
  await page.reload({ waitUntil: 'load' }); await page.waitForSelector('#fe-tbody tr'); await sleep(300);
  const state = sel => page.$eval(sel, e => e.dataset.state).catch(() => '');
  const head = card => page.$eval(`${card} [role="status"]`, e => e.textContent).catch(() => '');
  const rows = card => page.$$eval(`${card} .fe-dp-said-list .row`, l => l.map(r => [r.querySelector('.fe-dp-said-item').textContent, r.querySelector('.fe-dp-said-now').textContent]));
  /** Say something to a button, and wait for the card to say how it went. */
  const tell = async (btn, card, words, fills, left = '') => {
    writeFileSync(h.hears, words); writeFileSync(h.hearsForm, JSON.stringify({ fills, left }));
    await page.click(btn);
    check(await until(async () => await state(btn) === 'listening'), `it listens: ${words}`);
    await sleep(500);
    await page.click(btn);
    await until(async () => await state(btn) === 'off' && !/Listening|Writing|Filling/.test(await head(card)));
    await sleep(250);
  };

  // Settings.
  const S = '#fe-st-speak', SC = '#fe-st-said';
  await page.keyboard.press(','); await page.waitForSelector('#fe-settings-modal .fe-dlg-box'); await sleep(400);
  check(await page.$eval(S, b => b.checkVisibility() && !!b.title), 'Settings has a microphone in its header');
  await page.keyboard.press('v');
  check(await until(async () => await state(S) === 'listening'), 'its key starts it');
  await shot(page, 'speak-settings-live');
  await page.keyboard.press('Escape'); await sleep(300);
  check(await page.$eval(SC, c => c.hidden) && await page.$eval('#fe-settings-modal', m => !m.hidden) && await state(S) === 'off', 'Esc drops what was said and leaves Settings open');
  const mode = () => page.$eval('input[name="bfb-theme"]:checked', i => i.value), other = THEME === 'light' ? 'Dark' : 'Light';
  const was = { mode: await mode(), top: await page.$eval('#fe-st-dirs-first', i => i.checked), lh: await page.$eval('#fe-st-rd-lh output', o => o.textContent) };
  await tell(S, SC, 'flip the mode, folders on top, roomier lines, and make tea', { Mode: other, 'Folders on top': was.top ? 'Off' : 'On', 'Line height': '2' }, 'make tea');
  let got = await rows(SC);
  check(await head(SC) === '3 changed' && got.length === 3, 'three settings on three pages change at once', { head: await head(SC), got });
  check(await mode() === other.toLowerCase() && await page.$eval('#fe-st-dirs-first', i => i.checked) === !was.top && await page.$eval('#fe-st-rd-lh output', o => o.textContent) === '2', 'and the controls show it');
  check(JSON.parse(await h.store.get('bfb-settings-v1')).readerLineHeight === 2 || (await h.store.get('bfb-settings-v1')).readerLineHeight === 2, 'and it is saved');
  check(/make tea/.test(await page.$eval(SC, c => c.textContent)), 'words that found no setting are shown');
  const asked = JSON.parse(readFileSync(h.hearForm, 'utf8')).fields;
  const names = asked.map(f => f.label);
  check(asked.length <= 60 && names.includes('Mode') && names.includes('Shape') && !names.some(n => /Command to copy|Folder$|Feedback|Open on my phone|Home address/.test(n)) && asked.every(f => f.type === 'choice'), `${asked.length} settings can be said, and none holds a path or a command`, names);
  const fit = await page.evaluate(sel => { const c = document.querySelector(sel).getBoundingClientRect(), b = document.querySelector('#fe-settings-modal .fe-dlg-box').getBoundingClientRect(); return c.left >= b.left && c.right <= b.right && c.bottom <= b.bottom && c.height < b.height / 2; }, SC);
  check(fit, 'the card stays inside the window');
  await shot(page, 'speak-settings');
  await page.evaluate(sel => [...document.querySelectorAll(`${sel} .row`)].find(r => /Line height/.test(r.textContent)).click(), SC); await sleep(500);
  check(await page.$eval('.fe-dlg-pane.on', p => p.dataset.tab) === 'files' && await page.$eval('#fe-st-rd-lh', e => e.closest('.fe-set').classList.contains('fe-sr-flash')), 'a row in the list goes to its setting');
  // One is changed by hand before Undo.
  await page.$eval('#fe-st-rd-lh input', r => { r.value = '0'; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); });
  await page.click(`${SC} [data-said="undo"]`); await sleep(500);
  got = await rows(SC);
  check(await head(SC) === 'Undone, 1 edited since' && got.length === 1 && got[0][0] === 'Line height', 'Undo names the one edited since', { head: await head(SC), got });
  check(await mode() === was.mode && await page.$eval('#fe-st-dirs-first', i => i.checked) === was.top && await page.$eval('#fe-st-rd-lh output', o => o.textContent) === '1.4', 'and puts the other two back');
  await tell(S, SC, 'nothing useful', {}, 'nothing useful');
  check(await head(SC) === 'Nothing to change', 'words that change nothing say so', await head(SC));
  await page.keyboard.press('Escape'); await sleep(300);
  check(await page.$eval('#fe-settings-modal', m => m.hidden) && await page.$eval(SC, c => c.hidden), 'Esc then closes Settings, and the card with it');

  // A note.
  const N = '[data-m="speak"]', NC = '#fe-ed-meta + .fe-dp-said', read = f => readFileSync(join(h.notesDir, f), 'utf8');
  await page.waitForSelector('#fe-nt-list .fe-nt-item[data-rel="trip.md"]');
  await page.click('#fe-nt-list .fe-nt-item[data-rel="trip.md"] .fe-si-link');
  await page.waitForSelector(N, { timeout: 8000 }); await sleep(400);
  const text0 = read('trip.md');
  await tell(N, NC, 'call it Trip plan, travel and pin tags, pinned, blue, remind me weekly', { Title: 'Trip plan', 'Add tags': '#travel, pin, hills', 'Pinned to the top': true, Colour: 'Blue', 'Remind me at': '2099-01-02T09:00', 'Reminder repeats': 'Weekly' });
  got = await rows(NC);
  check(got.map(r => r[0]).join() === 'Title,Pinned,Colour,Tags,Reminder', 'the note card lists each detail', got);
  check(got.find(r => r[0] === 'Tags')?.[1] === 'travel, hills', 'a tag kept for pins is left out', got);
  check(await until(() => /pinned: true/.test(read('trip.md')) && /tags: "travel, hills"/.test(read('trip.md')) && /remind_repeat: weekly/.test(read('trip.md')) && /# Trip plan/.test(read('trip.md')) && /Pack a torch/.test(read('trip.md'))), 'and the file holds them, with its words untouched', read('trip.md'));
  await shot(page, 'speak-note');
  await page.click(`${NC} [data-said="undo"]`); await sleep(300);
  check(await head(NC) === 'Undone' && await until(() => read('trip.md').replace(/^updated:.*\n/m, '') === text0), 'Undo gives the note back as it was', read('trip.md'));
  check(!/call it/.test(await page.$eval(NC, c => c.textContent)), 'and the words go with the changes');
  await tell(N, NC, 'tag it lakes and pin it', { 'Add tags': 'lakes', 'Pinned to the top': true });
  check(/tag it lakes and pin it/.test(await page.$eval(NC, c => c.textContent)) && !/Not used/.test(await page.$eval(NC, c => c.textContent)), 'the card shows what was heard');
  await page.click('[data-m="pin"]'); await sleep(200);
  await page.click(`${NC} [data-said="undo"]`); await sleep(300);
  check(await head(NC) === 'Undone, 1 edited since' || await until(() => !/lakes/.test(read('trip.md'))), 'after an edit by hand, Undo takes back the rest', { head: await head(NC), t: read('trip.md') });
  check(readdirSync(h.notesDir).filter(f => f.endsWith('.md')).length >= 1, 'no note is lost');
} catch (err) { console.error(err); failed++; }
finally { await h.close(); }
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
