// Taking a doc out of bfb: the browser's print gives the document alone, the
// Export menu saves files a real reader opens (a web page, Word, a PDF, one tall
// picture, a zip with the doc's pictures), and a
// table or code block saves as an SVG or PNG. Runs on a doc holding every
// kind of block.
//
// The PDF is printed by the Chrome in Applications, with a throwaway profile.
//
//   node e2e/export-walk.mjs      (BFB_THEME=light for the light theme)
import { writeFileSync, readFileSync, readdirSync, existsSync, mkdirSync, copyFileSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { launch, shot, applyTheme, THEME, SHOTS } from './harness.mjs';

const results = [];
const check = (ok, msg) => { results.push(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) process.exitCode = 1; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DOC = `---
title: Export sample
owner: bfb
status: draft
bfb-icon: plan
---

# Export sample

A paragraph with **bold**, *italic*, \`inline code\`, a [link](https://example.com) and a [neighbour](nested/inner.txt).

> [!WARNING]
> Mind the gap.

![A dot](dot.png)

## A table

| Name | State | Notes |
|---|---|---|
| Alpha | ready | The first row, with enough words to wrap across the column on a printed page. |
| Beta | waiting | Second row |

## Some code

\`\`\`ts
export function add(a: number, b: number): number {
  // A long comment line that runs past the edge of a printed page so wrapping can be checked properly here.
  return a + b;
}
\`\`\`

## A diagram

\`\`\`mermaid
flowchart LR
  A[Write] --> B[Render]
  B --> C[Print]
\`\`\`

## A list

- One
- Two
  - Two point one
1. First
2. Second

> A quote.

The last paragraph, far down the page.
`;

// Wait for a new file in the downloads folder whose name ends with `ext`.
async function download(h, ext, before) {
  for (let i = 0; i < 50; i++) {
    const got = readdirSync(h.downloads).filter(f => f.endsWith(ext) && !before.includes(f));
    if (got.length) return join(h.downloads, got[0]);
    await sleep(100);
  }
  return null;
}

const h = await launch();
try {
  const doc = join(h.fixture, 'export-sample.md');
  writeFileSync(doc, DOC);
  writeFileSync(join(h.fixture, 'dot.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==', 'base64'));
  await h.store.set('bfb-theme', THEME);
  const page = await h.browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  await page.goto('file://' + doc, { waitUntil: 'load' });
  await applyTheme(page);
  await page.waitForSelector('#fe.fe-file-page .fe-md', { timeout: 10_000 });
  await page.waitForSelector('.fe-md-mermaid .dl-world > svg', { timeout: 10_000 });
  await sleep(400);

  // Print: only the document, its whole length, dark on white.
  await page.emulateMediaType('print');
  const printed = await page.evaluate(() => {
    const vis = sel => { const e = document.querySelector(sel); return !!e && getComputedStyle(e).display !== 'none'; };
    const md = document.querySelector('#fe-page .fe-md');
    return {
      side: vis('#fe-side'), bar: vis('#fe-fp-bar'), tabs: vis('#fe-tabbar'), page: vis('#fe-page'),
      tall: document.querySelector('#fe-page').getBoundingClientRect().height >= md.scrollHeight - 2,
      ink: getComputedStyle(md).color, paper: getComputedStyle(document.body).backgroundColor,
      tools: vis('.fe-md-mermaid .dl-top'),
    };
  });
  check(!printed.side && !printed.bar && !printed.tabs && printed.page, `print shows the page alone: ${JSON.stringify(printed)}`);
  check(printed.tall, 'print lays the whole doc out, not the screenful in view');
  check(printed.ink === 'rgb(17, 17, 17)' && printed.paper === 'rgb(255, 255, 255)', `print is dark ink on white: ${printed.ink} on ${printed.paper}`);
  check(!printed.tools, 'a diagram prints without its toolbar');
  const pdf = join(h.downloads, 'printed.pdf');
  await page.pdf({ path: pdf, format: 'A4' });
  const pdfText = existsSync('/opt/homebrew/bin/pdftotext') ? execFileSync('/opt/homebrew/bin/pdftotext', [pdf, '-']).toString() : '';
  if (pdfText) check(/The last paragraph, far down the page/.test(pdfText) && !/Choose a folder/.test(pdfText), 'the printed PDF holds the end of the doc and none of the sidebar');
  await page.emulateMediaType(null);

  // The Export menu.
  await page.click('#fe-fp-export');
  await sleep(200);
  const items = await page.$$eval('.fe-export-menu [data-fmt]', els => els.map(e => e.textContent.trim()));
  check(items.join() === 'Copy formatted,Google Doc,Word document,PDF,Web page,Long picture,Zip with pictures', `Export offers its seven formats: ${items.join(', ')}`);
  await shot(page, 'export-menu');

  // Web page: the document as bfb shows it.
  const LOOKS = { h1: ['fontSize', 'fontWeight', 'color'], h2: ['fontSize', 'color'], '.fe-md-alert': ['backgroundColor', 'borderRadius'], '.fe-md-table th': ['backgroundColor', 'padding'], '.fe-md-l': ['fontFamily', 'fontSize'], '.tok-kw': ['color'], '.fe-md > p': ['fontSize', 'lineHeight', 'color'], '.fe-md-fm': ['backgroundColor'] };
  const looks = p => p.evaluate(want => Object.fromEntries(Object.entries(want).map(([sel, props]) => { const e = document.querySelector(`#fe-page ${sel}`); return [sel, e ? props.map(k => getComputedStyle(e)[k]).join(' | ') : 'missing']; })), LOOKS);
  const inBfb = await looks(page);
  let before = readdirSync(h.downloads);
  await page.click('.fe-export-menu [data-fmt="html"]');
  const html = await download(h, '.html', before);
  check(!!html, `the web page downloads: ${html}`);
  if (html) {
    await sleep(300);
    const s = readFileSync(html, 'utf8');
    check(/<title>Export sample<\/title>/.test(s) && /<meta name="description" content="A paragraph with bold/.test(s) && /<meta property="og:title" content="Export sample">/.test(s) && /name="viewport"/.test(s),
      'the web page carries a title, a description, an Open Graph title and a viewport tag');
    check(/<link rel="icon" href="data:image\/svg\+xml,/.test(s), 'the web page shows the doc\'s own icon in its tab');
    check(!/<button|<script|data-sl=/.test(s) && !/file:\/\/\//.test(s) && !s.includes(h.fixture), 'it carries no controls, no scripts and no path into this Mac');
    check(/<img[^>]+src="data:image\/png;base64,/.test(s) && /<a[^>]+href="nested\/inner\.txt"/.test(s), 'its picture is inside the file, and a link to a neighbour reads from beside it');
    const p2 = await h.browser.newPage();
    await p2.setViewport({ width: 1400, height: 900 });
    await p2.goto('file://' + html, { waitUntil: 'load' });
    const outside = await looks(p2);
    const differ = Object.keys(inBfb).filter(k => inBfb[k] !== outside[k] || inBfb[k] === 'missing').map(k => ({ k, bfb: inBfb[k], page: outside[k] }));
    check(!differ.length, `headings, text, code, the table, the callout and the front matter look as they do in bfb: ${JSON.stringify(differ)}`);
    const parts = await p2.evaluate(() => ({ toc: [...document.querySelectorAll('.bfb-toc a')].map(a => a.getAttribute('href')), fig: document.querySelectorAll('.bfb-fig svg').length, keys: [...document.querySelectorAll('.fe-md-fm dt')].map(d => d.textContent.trim()).join() }));
    check(parts.toc.length >= 4 && parts.toc.every(a => /^#[\w-]+$/.test(a)) && parts.fig === 1 && parts.keys === 'title,owner,status', `it has contents, the diagram and the front matter without bfb's own keys: ${JSON.stringify(parts)}`);
    await shot(p2, 'export-html');
    // A phone: nothing wider than the screen except inside a table or code box.
    await p2.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    await p2.reload({ waitUntil: 'load' });
    const phone = await p2.evaluate(() => ({ page: document.documentElement.scrollWidth, screen: innerWidth, table: getComputedStyle(document.querySelector('.fe-md-tablewrap')).overflowX }));
    check(phone.page <= phone.screen && phone.table === 'auto', `on a phone the page fits the screen and a table scrolls in its own box: ${JSON.stringify(phone)}`);
    await shot(p2, 'export-html-phone');
    await p2.close();
  }

  // PDF: a file, light on any theme, with page numbers and none of the browser's own lines.
  await page.bringToFront();
  await page.click('#fe-fp-export'); await sleep(200);
  before = readdirSync(h.downloads);
  await page.click('.fe-export-menu [data-fmt="pdf"]');
  let made = null;
  for (let i = 0; i < 6 && !made; i++) made = await download(h, '.pdf', before);
  check(!!made, `the PDF downloads: ${made} ${await page.$eval('#fe-toast', t => t.textContent)}`);
  if (made && pdfText) {
    await sleep(400);
    const words = execFileSync('/opt/homebrew/bin/pdftotext', ['-layout', made, '-']).toString();
    check(/Export sample\s+1\s*\/\s*\d/.test(words) && !/file:\/\/|Better File Browser/.test(words), 'the PDF has its title and page number in the footer, and no address or date from the browser');
    check(/wrapping can be[\s\S]{0,80}checked properly here/.test(words.replace(/\s+/g, ' ')), 'a long line of code wraps in the PDF and is not cut');
    copyFileSync(made, join(SHOTS, 'export-sample.pdf'));
  }

  // One tall picture, in the theme on screen, from the first heading to the last line.
  await page.click('#fe-fp-export'); await sleep(200);
  before = readdirSync(h.downloads);
  await page.click('.fe-export-menu [data-fmt="png"]');
  let tall = null;
  for (let i = 0; i < 6 && !tall; i++) tall = await download(h, '.png', before);
  check(!!tall, `the long picture downloads: ${tall} ${await page.$eval('#fe-toast', t => t.textContent)}`);
  if (tall) {
    await sleep(400);
    const b = readFileSync(tall);
    check(b.readUInt32BE(16) === 1800 && b.readUInt32BE(20) > 2400, `it holds the whole doc at twice its size: ${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`);
    copyFileSync(tall, join(SHOTS, `export-long-picture${THEME === 'light' ? '-light' : ''}.png`));
  }

  // The doc and its pictures.
  await page.click('#fe-fp-export'); await sleep(200);
  before = readdirSync(h.downloads);
  await page.click('.fe-export-menu [data-fmt="zip"]');
  const zipped = await download(h, '.zip', before);
  check(!!zipped, `the zip downloads: ${zipped}`);
  if (zipped) {
    execFileSync('unzip', ['-tq', zipped]);
    const names = execFileSync('unzip', ['-Z1', zipped]).toString().trim().split('\n');
    const same = execFileSync('unzip', ['-p', zipped, 'dot.png']).equals(readFileSync(join(h.fixture, 'dot.png')));
    check(names.join() === 'export-sample.md,dot.png' && same && execFileSync('unzip', ['-p', zipped, 'export-sample.md']).toString() === DOC, `it holds the doc as written and its picture, byte for byte: ${names}`);
  }

  // Word.
  await page.click('#fe-fp-export'); await sleep(200);
  before = readdirSync(h.downloads);
  await page.click('.fe-export-menu [data-fmt="docx"]');
  const docx = await download(h, '.docx', before);
  check(!!docx, `the Word file downloads: ${docx}`);
  if (docx) {
    const parts = execFileSync('unzip', ['-Z1', docx]).toString().split('\n');
    check(['word/document.xml', 'word/styles.xml', 'word/numbering.xml', 'word/media/image1.png'].every(p => parts.includes(p)), `the .docx holds its parts and the diagram picture: ${parts.filter(Boolean).join(', ')}`);
    const xml = execFileSync('unzip', ['-p', docx, 'word/document.xml']).toString();
    check(/<w:pgMar w:top="864" w:right="864" w:bottom="864" w:left="864"/.test(xml), 'the Word page has 0.6 inch margins');
    check(/w:val="Heading1"/.test(xml) && /<w:tbl>/.test(xml) && /<w:numPr>/.test(xml) && /w:val="Code"/.test(xml) && /<w:hyperlink/.test(xml), 'the Word file has real headings, a table, lists, code and a link');
    copyFileSync(docx, join(SHOTS, 'export-sample.docx'));
    // macOS reads .docx natively; a file it cannot open fails here.
    const out = join(h.downloads, 'docx-text');
    mkdirSync(out, { recursive: true });
    execFileSync('textutil', ['-convert', 'txt', '-output', join(out, 'doc.txt'), docx]);
    const txt = readFileSync(join(out, 'doc.txt'), 'utf8');
    check(/Export sample/.test(txt) && /Alpha/.test(txt) && /export function add/.test(txt) && /Two point one/.test(txt), 'a real reader opens the Word file and finds the text');
  }

  // Google Doc: the doc goes on the clipboard as rich text and a new Google Doc opens.
  try { await h.browser.defaultBrowserContext().overridePermissions('file://', ['clipboard-read', 'clipboard-write', 'clipboard-sanitized-write']); } catch (e) { console.log('[note] clipboard permission:', e.message); }
  await page.bringToFront();
  await page.click('#fe-fp-export'); await sleep(200);
  const opened = new Promise(r => { h.browser.once('targetcreated', t => r(t.url())); setTimeout(() => r(null), 4000); });
  await page.click('.fe-export-menu [data-fmt="gdoc"]');
  const newTab = await opened;
  check(/docs\.new|docs\.google\.com/.test(newTab ?? ''), `a new Google Doc opens: ${newTab}`);
  await sleep(300);
  await page.bringToFront();
  const clip = await page.evaluate(async () => {
    try {
      const [item] = await navigator.clipboard.read();
      const html = item.types.includes('text/html') ? await (await item.getType('text/html')).text() : '';
      return { types: item.types, h1: /<h1[^>]*>Export sample<\/h1>/.test(html), table: /<table[\s>]/.test(html), img: /<img[^>]+src="data:image\/png/.test(html), padded: /<article|max-width|padding:\s*48/.test(html) };
    } catch (e) { return { error: String(e) }; }
  });
  check(clip.types?.includes('text/html') && clip.h1 && clip.table && clip.img && !clip.padded, `the clipboard holds the doc as rich text with the diagram as a picture: ${JSON.stringify(clip)}`);
  const toastText = await page.$eval('#fe-toast', t => t.textContent);
  check(/Paste it into the new Google Doc/.test(toastText), `the toast says what to do next: "${toastText}"`);
  for (const p of await h.browser.pages()) if (/docs\.new|google/.test(p.url())) await p.close();

  // Copy formatted: the same rich text, and nothing opens.
  await page.evaluate(() => navigator.clipboard.writeText('before'));
  const tabs = (await h.browser.pages()).length;
  await page.click('#fe-fp-export'); await sleep(200);
  await page.click('.fe-export-menu [data-fmt="copy"]');
  await sleep(900);
  const copied = await page.evaluate(async () => { const [i] = await navigator.clipboard.read(); return i.types.includes('text/html') ? /<h1[^>]*>Export sample<\/h1>/.test(await (await i.getType('text/html')).text()) : false; });
  check(copied && (await h.browser.pages()).length === tabs, 'Copy formatted puts the doc on the clipboard as rich text and opens nothing');

  // Preview: the export as it will be saved, with its settings beside it.
  // What the preview shows now, or null while it is still drawing.
  const look = () => page.evaluate(() => { const d = document.querySelector('.fe-xp-frame')?.contentDocument; return d?.querySelector('.fe-md') ? { toc: !!d.querySelector('nav.bfb-toc'), fm: !!d.querySelector('.fe-md-fm'), icon: !!d.querySelector('link[rel="icon"]') } : null; });
  const drawn = async want => { for (let i = 0; i < 60; i++) { const v = await look(); if (v && JSON.stringify(v) === JSON.stringify(want)) return v; await sleep(100); } return look(); };
  await page.click('#fe-fp-export'); await sleep(200);
  const first = await page.$eval('.fe-export-menu .fe-ctx-item', e => e.textContent.trim());
  check(first === 'Preview', `the Export menu starts with Preview: ${first}`);
  await page.click('.fe-export-menu [data-preview]');
  await page.waitForSelector('.fe-xp-box');
  const all = await drawn({ toc: true, fm: true, icon: true });
  const opts = await page.$$eval('.fe-xp-opt span', els => els.map(e => e.textContent.trim()));
  check(JSON.stringify(all) === '{"toc":true,"fm":true,"icon":true}' && opts.join() === 'Front matter,Contents,Doc icon',
    `the preview draws the web page with contents, front matter and the doc's icon, and offers those three: ${JSON.stringify({ all, opts })}`);
  await sleep(400); // past the window's opening motion
  await shot(page, 'export-preview');
  await page.click('[data-opt="contents"]');
  await page.click('[data-opt="frontMatter"]');
  const off = await drawn({ toc: false, fm: false, icon: true });
  check(!off.toc && !off.fm && off.icon, `switching Contents and Front matter off redraws the preview without them: ${JSON.stringify(off)}`);
  await sleep(200);
  await shot(page, 'export-preview-off');
  await page.click('#fe-xp-fmt .fe-dd-btn'); await sleep(150);
  await page.click('.fe-dd-list .fe-dd-opt[data-v="pdf"]'); await sleep(150);
  const pdfSide = await page.$$eval('.fe-xp-opt span', els => els.map(e => e.textContent.trim()));
  check(pdfSide.join() === 'Front matter', `PDF offers only the settings that change it: ${pdfSide.join()}`);
  await page.click('#fe-xp-fmt .fe-dd-btn'); await sleep(150);
  await page.click('.fe-dd-list .fe-dd-opt[data-v="html"]'); await sleep(150);
  // The walk's Chrome writes over a file of the same name, so the earlier web page is moved aside first.
  for (const f of readdirSync(h.downloads)) if (f.endsWith('.html')) renameSync(join(h.downloads, f), join(h.downloads, 'earlier-' + f));
  before = readdirSync(h.downloads);
  await page.click('.fe-xp [data-go]');
  const fromPreview = await download(h, '.html', before);
  await sleep(300);
  const saved = fromPreview ? readFileSync(fromPreview, 'utf8') : '';
  check(!!fromPreview && !/<nav class="bfb-toc"/.test(saved) && !/class="fe-md-fm/.test(saved) && /Export sample/.test(saved) && !(await page.$('.fe-xp')),
    `Save makes the file the preview showed and closes the window: ${JSON.stringify({ file: fromPreview, got: readdirSync(h.downloads).filter(f => !before.includes(f)), fmt: await h.store.get('bfb-export-fmt-v1'), toc: /<nav class="bfb-toc"/.test(saved), fm: /class="fe-md-fm/.test(saved), open: !!(await page.$('.fe-xp')) })}`);
  const kept = await h.store.json('bfb-export-opts-v1', {});
  check(kept.contents === false && kept.frontMatter === false, `the settings are kept for the next export: ${JSON.stringify(kept)}`);
  await page.click('#fe-fp-export'); await sleep(200);
  await page.click('.fe-export-menu [data-preview]');
  await page.waitForSelector('.fe-xp-box'); await sleep(200);
  await page.keyboard.press('Escape'); await sleep(300);
  check(!(await page.$('.fe-xp')), 'Esc closes the preview');
  await h.store.remove('bfb-export-opts-v1');

  // A table and a code block as pictures.
  await page.hover('.fe-md-tablewrap');
  await sleep(200);
  const shown = await page.$eval('.fe-md-tablewrap > .fe-blk-x', b => getComputedStyle(b).opacity);
  check(shown === '1', `hovering a table shows its picture button: opacity ${shown}`);
  for (const [sel, fmt] of [['.fe-md-tablewrap > .fe-blk-x', 'png'], ['.fe-md-tablewrap > .fe-blk-x', 'svg'], ['.fe-md-code .fe-blk-x', 'png']]) {
    await page.hover(sel.split(' ')[0]);
    await page.click(sel); await sleep(200);
    before = readdirSync(h.downloads);
    await page.click(`.fe-export-menu [data-fmt="${fmt}"]`);
    const f = await download(h, '.' + fmt, before);
    check(!!f, `${sel.includes('table') ? 'the table' : 'the code block'} saves as ${fmt.toUpperCase()}: ${f}`);
    if (f && fmt === 'png') {
      const b = readFileSync(f);
      const w = b.readUInt32BE(16), hh = b.readUInt32BE(20);
      check(b.slice(1, 4).toString() === 'PNG' && w > 200 && hh > 50, `the PNG is a real picture: ${w}x${hh}`);
      const p3 = await h.browser.newPage();
      await p3.goto('file://' + f);
      await shot(p3, `export-${sel.includes('table') ? 'table' : 'code'}-png`);
      await p3.close();
    }
    if (f && fmt === 'svg') check(!/<foreignObject/.test(readFileSync(f, 'utf8')) && /Alpha/.test(readFileSync(f, 'utf8')), 'the SVG holds the table as plain text');
  }
  await shot(page, 'export-page');
} finally {
  console.log(results.join('\n'));
  await h.close();
}
