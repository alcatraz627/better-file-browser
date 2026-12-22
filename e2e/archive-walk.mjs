// Looking inside archives, and at files bfb has no reader for: the list of what
// is in a Word file, a pressed tar and a nested zip, one file picked out of it,
// the same in a page of its own, an unknown language coloured by guess, an
// unknown binary shown as its words and bytes, and the note kept of each type.
//
//   node e2e/archive-walk.mjs        BFB_THEME=light for the other theme
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, shot } from './harness.mjs';

const THEME = process.env.BFB_THEME === 'light' ? 'light' : 'dark';
let failed = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}${ok || got === undefined ? '' : `  got: ${JSON.stringify(got)}`}`); if (!ok) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms = 6000) => { const end = Date.now() + ms; for (;;) { const v = await fn().catch(() => null); if (v || Date.now() > end) return v; await sleep(80); } };
const h = await launch();
try {
  const dir = join(h.fixture, 'packs'), src = join(h.fixture, 'src-of-packs');
  mkdirSync(join(src, 'word', 'media'), { recursive: true });
  mkdirSync(join(src, 'app', 'lib', 'deep'), { recursive: true });
  mkdirSync(dir);
  writeFileSync(join(src, '[Content_Types].xml'), '<?xml version="1.0"?><Types><Default Extension="xml"/></Types>');
  writeFileSync(join(src, 'word', 'document.xml'), '<?xml version="1.0"?><w:document><w:body><w:p><w:t>Hello from Word</w:t></w:p></w:body></w:document>');
  writeFileSync(join(src, 'word', 'media', 'dot.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64'));
  for (let i = 0; i < 60; i++) writeFileSync(join(src, 'app', 'lib', 'deep', `mod${i}.lua`), `-- module ${i}\nreturn ${i}\n`);
  writeFileSync(join(src, 'app', 'README.md'), '# Packed app\n');
  execFileSync('zip', ['-qr', join(dir, 'letter.docx'), '[Content_Types].xml', 'word'], { cwd: src });
  execFileSync('tar', ['-czf', join(dir, 'app.tar.gz'), 'app'], { cwd: src });
  writeFileSync(join(dir, 'tool.zig'), '// add two\nconst std = @import("std");\npub fn add(a: i32) i32 {\n    return a + 2;\n}\n');
  writeFileSync(join(dir, 'blob.qqz'), Buffer.concat([Buffer.from([0, 1, 2, 0, 255, 3]), Buffer.from('hidden words here'), Buffer.alloc(200, 7)]));
  writeFileSync(join(dir, 'broken.zip'), 'not a zip at all');

  if (THEME === 'light') await h.store.set('bfb-theme', 'light');
  const page = await h.open(dir);
  page.on('pageerror', e => check(false, `no page error (${e.message})`));
  await page.setViewport({ width: 1300, height: 860 });
  const look = async name => { await page.keyboard.press('Escape'); await sleep(150); await page.evaluate(n => [...document.querySelectorAll('#fe-tbody tr[data-idx]')].find(r => r.querySelector('.fe-nm').textContent === n).click(), name); };
  const names = () => page.$$eval('.fe-ar-row > span:not(.fe-ar-chev)', r => r.map(x => x.textContent));
  const main = () => page.$eval('.fe-ar-main', m => m.innerText);

  await look('letter.docx');
  check(await until(async () => (await main()).includes('Hello from Word')), 'a Word file opens on its text');
  check(JSON.stringify(await names()) === JSON.stringify(['word', 'media', 'dot.png', 'document.xml', '[Content_Types].xml']), 'beside everything in it, folders first', await names());
  check(/<w:p>\s*\n[\s\d]*<w:t>Hello from Word<\/w:t>/.test(await main()), 'its XML laid out a line an element', (await main()).slice(0, 300));
  await shot(page, 'archive-docx');
  await page.click('.fe-ar-row[data-file$="dot.png"]');
  check(await until(() => page.$eval('.fe-ar-pic img', i => i.naturalWidth === 1)), 'a picture inside shows as one');

  await look('app.tar.gz');
  check(await until(async () => (await main()).includes('Packed app')), 'a pressed tar opens on its readme');
  check(!(await names()).includes('mod1.lua') && (await names()).includes('lib'), 'with its long folders folded', await names());
  await page.click('.fe-ar-row[data-dir="app/lib"]');
  await page.click('.fe-ar-row[data-dir="app/lib/deep"]');
  check((await names()).includes('mod1.lua'), 'a click opens a folder');
  await page.click('.fe-ar input');
  await page.keyboard.type('mod42');
  check(JSON.stringify(await names()) === '["app/lib/deep/mod42.lua"]', 'the filter finds a file by its path', await names());
  await page.click('.fe-ar-row');
  check(await until(() => page.$$eval('.fe-ar-main .tok-cmt', t => t.some(x => x.textContent === '-- module 42'))), 'and it reads, coloured');
  await shot(page, 'archive-tar');

  await look('broken.zip');
  check(await until(() => page.$eval('#fe-ql-body', b => /damaged, or not what its name says/.test(b.textContent))), 'a file that is not one says so', await page.$eval('#fe-ql-body', b => b.textContent));

  // Types with no reader.
  await look('tool.zig');
  check(await until(() => page.$$eval('#fe-ql-body .tok-cmt', t => t.some(x => x.textContent === '// add two'))), 'an unknown language is coloured from what it looks like');
  check(await page.$$eval('#fe-ql-body .fe-cl span[class^="tok-"]', t => ['return', '"std"', '2'].every(w => t.some(x => x.textContent === w))), 'words, strings and numbers too');
  await look('blob.qqz');
  check(await until(() => page.$eval('#fe-ql-body .fe-hex-s', s => s.textContent.includes('hidden words here'))), 'an unknown binary shows the words in it');
  check(await page.$eval('#fe-ql-body .fe-hex-b', s => s.textContent.startsWith('000000  00 01 02 00 ff 03 68')), 'and its first bytes');
  await shot(page, 'archive-bytes');
  const kept = () => { try { return JSON.parse(readFileSync(join(h.downloads, '..', 'unmapped.json'), 'utf8')); } catch { return {}; } };
  check(await until(async () => Object.keys(kept()).sort().join() === 'qqz,zig'), 'both types are noted for the next feedback round, and no known one', kept());

  // Pages of their own.
  await page.goto(`file://${dir}/#view=letter.docx`, { waitUntil: 'load' });
  await page.reload({ waitUntil: 'load' });
  check(await until(async () => (await main()).includes('Hello from Word')), 'an archive has a page of its own');
  check(await page.evaluate(() => !document.querySelector('#fe-fp-bar')?.checkVisibility()), 'without the buttons for text');
  await shot(page, 'archive-page');
  await page.setViewport({ width: 480, height: 800 });
  await sleep(400);
  const fit = await page.evaluate(() => { const l = document.querySelector('.fe-ar-row').getBoundingClientRect(), m = document.querySelector('.fe-ar-main').getBoundingClientRect(); return { under: m.top >= l.bottom, wide: m.width, page: document.documentElement.scrollWidth <= innerWidth }; });
  check(fit.under && fit.wide > 250 && fit.page, 'in a narrow window the file sits under the list', fit);
  await shot(page, 'archive-narrow');
  await page.setViewport({ width: 1300, height: 860 });
  await page.goto(`file://${dir}/tool.zig`, { waitUntil: 'load' });
  check(await until(() => page.$$eval('#fe-page .tok-cmt', t => t.some(x => x.textContent === '// add two'))), 'an unknown text file opens in bfb, coloured');
} catch (err) { console.error(err); failed++; }
finally { await h.close(); }
console.log(failed ? `${failed} failed` : 'all passed');
process.exitCode = failed ? 1 : 0;
