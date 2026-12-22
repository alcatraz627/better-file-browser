// Smoke run: the explorer renders the fixture, a preview opens and closes,
// and screenshots land in e2e/shots/. Run with `npm run e2e`.
import { launch, shot, applyTheme } from './harness.mjs';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const failures = [];
function check(cond, msg) {
  console.log(`${cond ? 'ok  ' : 'FAIL'} ${msg}`);
  if (!cond) failures.push(msg);
}

const h = await launch({ headless: process.env.BFB_HEADED ? false : true });
try {
  const page = await h.open();
  await applyTheme(page);

  const rows = await page.$$eval('#fe-tbody tr[data-idx]', els => els.length);
  // 7 visible files + nested dir + parent row; .hidden is off by default
  check(rows === 9, `renders ${rows} rows (expected 9)`);

  const count = await page.$eval('#fe-count', el => el.textContent);
  check(/1 folder, 6 files · 1 hidden/.test(count), `status count reads "${count}"`);
  await shot(page, 'listing');

  // A plain click on a file row opens the panel.
  const row = await page.$('#fe-tbody tr[data-idx]:has(a[href$="readme.md"]) td.c-nm');
  check(!!row, 'readme.md row present');
  await row.click();
  await page.waitForSelector('#fe-ql-body h1', { timeout: 5_000 }).catch(() => null);
  const h1 = await page.$eval('#fe-ql-body h1', el => el.textContent).catch(() => null);
  check(h1 === 'Fixture', `markdown preview rendered h1 "${h1}"`);
  await page.waitForSelector('#fe-ql-body .fe-md-mermaid-view .dl-world > svg', { timeout: 10_000 }).catch(() => null);
  const previewDiagram = await page.$eval('#fe-ql-body .fe-md-mermaid', el => ({
    svg: !!el.querySelector('.fe-md-mermaid-view .dl-world > svg'), sourceHidden: el.querySelector('.fe-md-mermaid-source')?.hidden,
    start: !!el.querySelector('.fe-md-mermaid-view .dl-world > svg')?.textContent?.includes('Start'),
    finish: !!el.querySelector('.fe-md-mermaid-view .dl-world > svg')?.textContent?.includes('Finish'),
  }));
  check(previewDiagram.svg && previewDiagram.sourceHidden && previewDiagram.start && previewDiagram.finish,
    `Mermaid preview renders a diagram: ${JSON.stringify(previewDiagram)}`);
  await shot(page, 'preview-md');

  const hdr = await page.evaluate(() => {
    const n = document.getElementById('fe-ql-name');
    const o = document.getElementById('fe-ql-open');
    const links = [...document.querySelectorAll('#fe-ql-body a[href]:not(.fe-md-anchor)')];
    return {
      nameHref: n.getAttribute('href'), nameTarget: n.target,
      openTarget: o.target,
      bodyLinks: links.length, bodyBlank: links.every(a => a.target === '_blank'),
    };
  });
  check(/readme\.md$/.test(hdr.nameHref) && hdr.nameTarget === '_blank', `header name links to file in new tab: ${hdr.nameHref}`);
  check(hdr.openTarget === '_blank', 'open raw targets a new tab');
  check(hdr.bodyLinks === 1 && hdr.bodyBlank, `markdown links (${hdr.bodyLinks}) target a new tab`);
  // Arrows step between previewable files while the panel is open.
  await page.keyboard.press('ArrowDown');
  await page.waitForFunction(() => document.getElementById('fe-ql-name').textContent === 'rows.tsv', { timeout: 3_000 }).catch(() => null);
  const stepped = await page.$eval('#fe-ql-name', el => el.textContent);
  await page.keyboard.press('ArrowUp');
  await page.waitForFunction(() => document.getElementById('fe-ql-name').textContent === 'readme.md', { timeout: 3_000 }).catch(() => null);
  check(stepped === 'rows.tsv' && await page.$eval('#fe-ql-name', el => el.textContent) === 'readme.md', `↓ and ↑ step the preview between files: ${stepped}`);

  // Resize the floating window by its corner grip.
  const dragBy = async (sel, dx, dy) => {
    const b = await (await page.$(sel)).boundingBox();
    const x = b.x + b.width / 2, y = b.y + b.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx, y + dy, { steps: 6 });
    await page.mouse.up();
  };
  const dlgBox = () => page.$eval('#fe-ql-dialog', el => ({ w: el.offsetWidth, h: el.offsetHeight }));
  const dlgBefore = await dlgBox();
  await dragBy('#fe-ql-rz', -300, -200);
  const afterDrag = await dlgBox();
  check(afterDrag.w < dlgBefore.w - 250 && afterDrag.h < dlgBefore.h - 150, `corner drag shrank modal ${dlgBefore.w}x${dlgBefore.h} → ${afterDrag.w}x${afterDrag.h}`);
  await shot(page, 'preview-modal-resized');

  // Dock to the side: the overlay becomes a flex sibling of the listing.
  await page.click('#fe-ql-dock');
  const docked = await page.evaluate(() => ({
    side: document.getElementById('fe-qlook').classList.contains('side'),
    parent: document.getElementById('fe-qlook').parentElement.id,
    // The sidebar slides shut to make room, so the listing grows again; what holds throughout is that the two never overlap.
    beside: document.getElementById('fe-main').getBoundingClientRect().right <= document.getElementById('fe-qlook').getBoundingClientRect().left + 1,
    w: document.getElementById('fe-qlook').offsetWidth,
  }));
  check(docked.side && docked.parent === 'fe-body' && docked.beside && docked.w > 300, `docked: ${JSON.stringify(docked)}`);

  // In side mode a row click previews that file.
  await (await page.$('#fe-tbody tr[data-idx]:has(a[href$="notes.txt"]) td.c-nm')).click();
  await page.waitForFunction(() => document.getElementById('fe-ql-name').textContent === 'notes.txt', { timeout: 3_000 }).catch(() => null);
  const followed = await page.$eval('#fe-ql-name', el => el.textContent);
  check(followed === 'notes.txt', `docked preview follows row click: ${followed}`);

  const sideBefore = await page.$eval('#fe-qlook', el => el.offsetWidth);
  await dragBy('#fe-ql-rz-side', -150, 0);
  const sideAfter = await page.$eval('#fe-qlook', el => el.offsetWidth);
  check(sideAfter > sideBefore + 100, `edge drag widened panel ${sideBefore} → ${sideAfter}`);
  await shot(page, 'preview-docked');

  // Mode and sizes survive a reload.
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');
  await (await page.$('#fe-tbody tr[data-idx]:has(a[href$="readme.md"]) td.c-nm')).click();
  await page.waitForSelector('#fe-ql-body h1', { timeout: 5_000 }).catch(() => null);
  const persisted = await page.evaluate(() => ({
    side: document.getElementById('fe-qlook').classList.contains('side'),
    w: document.getElementById('fe-qlook').offsetWidth,
  }));
  check(persisted.side && Math.abs(persisted.w - sideAfter) <= 2, `docked layout persisted: ${JSON.stringify(persisted)}`);

  await page.click('#fe-ql-dock');
  const floated = await page.evaluate(() => ({
    side: document.getElementById('fe-qlook').classList.contains('side'),
    parent: document.getElementById('fe-qlook').parentElement.id,
    w: document.getElementById('fe-ql-dialog').offsetWidth,
    h: document.getElementById('fe-ql-dialog').offsetHeight,
  }));
  check(!floated.side && floated.parent === 'fe' && Math.abs(floated.w - afterDrag.w) <= 2 && Math.abs(floated.h - afterDrag.h) <= 2,
    `floated again with remembered size: ${JSON.stringify(floated)}`);

  await page.keyboard.press('Escape');
  const stillOpen = await page.$eval('#fe-qlook', el => el.style.display !== 'none');
  check(!stillOpen, 'Escape closes preview');
  // With the panel open: m keeps the previewed file as a background tab, Enter goes to its page.
  await (await page.$('#fe-tbody tr[data-idx]:has(a[href$="readme.md"]) td.c-nm')).click();
  await page.waitForSelector('#fe-ql-body h1', { timeout: 5_000 }).catch(() => null);
  await page.keyboard.press('m');
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 1, { timeout: 3_000 }).catch(() => null);
  const keptFromPanel = await page.evaluate(() => ({ tab: document.querySelector('#fe-tabs .fe-tab:not(.temp) .fe-tab-lbl')?.textContent, open: document.getElementById('fe-qlook').style.display !== 'none', go: !!document.getElementById('fe-ql-go'), plus: !!document.getElementById('fe-ql-tab') }));
  check(keptFromPanel.tab === 'readme.md' && keptFromPanel.open && keptFromPanel.go && keptFromPanel.plus, `m with the panel open keeps the file as a background tab, panel stays, header has open and + tab: ${JSON.stringify(keptFromPanel)}`);
  await page.keyboard.press('Enter');
  await page.waitForSelector('#fe.fe-file-page', { timeout: 5_000 }).catch(() => null);
  check(page.url().endsWith('/readme.md'), `Enter with the panel open goes to the file page: ${page.url()}`);
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  await page.click('#fe-tabs .fe-tab[data-id]:not(.temp) .fe-tab-x');
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 0, { timeout: 3_000 }).catch(() => null);

  // Middle-click keeps a background strip tab, on the name and the row alike.
  const before = (await h.browser.pages()).length;
  const keptTabs = () => page.$$eval('#fe-tabs .fe-tab:not(.temp) .fe-tab-lbl', els => els.map(e => e.textContent));
  await (await page.$('#fe-tbody a[href$="notes.txt"]')).click({ button: 'middle' });
  await (await page.$('#fe-tbody tr[data-idx]:has(a[href$="data.json"]) td.c-nm')).click({ button: 'middle' });
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 2, { timeout: 3_000 }).catch(() => null);
  await new Promise(r => setTimeout(r, 500));
  check((await keptTabs()).join() === 'notes.txt,data.json' && (await h.browser.pages()).length === before && page.url().endsWith('/'), `middle-click on a name and on row whitespace keeps bfb tabs, opens no Chrome tab and stays: ${JSON.stringify(await keptTabs())}`);
  for (let n = 2; n > 0; n--) {
    await page.click('#fe-tabs .fe-tab[data-id]:not(.temp)', { button: 'middle' });
    await page.waitForFunction(m => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length < m, { timeout: 3_000 }, n).catch(() => null);
  }

  // Click model: a plain click on a file looks and leaves the URL alone,
  // ⇧ toggles rows, ⌥ keeps a background strip tab, a double-click goes.
  const urlHere = page.url();
  // A label cut short to fit the strip is read whole, from the full text the strip keeps for it.
  const stripLabels = () => page.$$eval('#fe-tabs .fe-tab', els => els.map(e => (e.classList.contains('temp') ? '~' : '') + (e => { const h = e.querySelector('.fe-tab-head'), t = e.querySelector('.fe-tab-tail'); return (h?.dataset.full ?? h?.textContent ?? '') + (t?.textContent ?? ''); })(e.querySelector('.fe-tab-lbl'))));
  await (await page.$('#fe-tbody a[href$="readme.md"]')).click();
  await page.waitForFunction(() => document.getElementById('fe-qlook').style.display !== 'none' && document.getElementById('fe-ql-name').textContent === 'readme.md', { timeout: 3_000 }).catch(() => null);
  const looked = { name: await page.$eval('#fe-ql-name', el => el.textContent), url: page.url() };
  check(looked.name === 'readme.md' && looked.url === urlHere + '#look=readme.md', `plain click on a file name looks in the panel, and the address says so: ${JSON.stringify(looked)}`);
  await page.keyboard.press('Escape');
  await page.keyboard.down('Shift');
  await (await page.$('#fe-tbody tr[data-idx]:has(a[href$="notes.txt"]) td.c-nm')).click();
  await (await page.$('#fe-tbody tr[data-idx]:has(a[href$="data.json"]) td.c-nm')).click();
  await page.keyboard.up('Shift');
  const toggled = await page.$$eval('#fe-tbody tr.selected .fe-nm', els => els.map(e => e.textContent).sort());
  check(toggled.join() === 'data.json,notes.txt,readme.md' && page.url() === urlHere, `⇧ click toggles rows into the selection: ${JSON.stringify(toggled)}`);
  await page.keyboard.down('Shift'); await page.keyboard.down('Meta');
  await (await page.$('#fe-tbody tr[data-idx]:has(a[href$="script.sh"]) td.c-nm')).click();
  await page.keyboard.up('Meta'); await page.keyboard.up('Shift');
  const ranged = await page.$$eval('#fe-tbody tr.selected .fe-nm', els => els.map(e => e.textContent));
  check(ranged.join() === 'data.json,notes.txt,readme.md,rows.tsv,script.sh' && page.url() === urlHere, `⇧⌘ click selects the range from the anchor: ${JSON.stringify(ranged)}`);
  await page.keyboard.down('Alt');
  await (await page.$('#fe-tbody a[href$="/nested/"]')).click();
  await page.keyboard.up('Alt');
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 1, { timeout: 3_000 }).catch(() => null);
  const bgTab = { tabs: await stripLabels(), url: page.url() };
  check(bgTab.tabs.join('|') === 'nested|~' + h.fixture.split('/').pop() && bgTab.url === urlHere, `⌥ click keeps a background strip tab, URL unchanged: ${JSON.stringify(bgTab)}`);
  await page.click('#fe-tabs .fe-tab[data-id]:not(.temp) .fe-tab-x');
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 0, { timeout: 3_000 }).catch(() => null);
  // A double-click needs explicit press counts; ElementHandle.click({clickCount: 2}) arrives as detail 1.
  const dbl = await (await page.$('#fe-tbody a[href$="readme.md"]')).boundingBox();
  await page.mouse.move(dbl.x + 5, dbl.y + dbl.height / 2);
  await page.mouse.down({ clickCount: 1 }); await page.mouse.up({ clickCount: 1 });
  await page.mouse.down({ clickCount: 2 }); await page.mouse.up({ clickCount: 2 });
  await page.waitForSelector('#fe.fe-file-page', { timeout: 5_000 }).catch(() => null);
  check(page.url().endsWith('/readme.md'), `double-click goes to the file page: ${page.url()}`);
  await page.goto(urlHere, { waitUntil: 'load' });
  await page.waitForSelector('#fe');

  // Saved folders: legacy keys merge once; star, name, tag, colour, persist.
  await h.store.remove('bfb-saved-v1'); await h.store.remove('bfb-tags-v1');
  await h.store.set('bfb-bookmarks-v2', [{ path: h.fixture + '/nested/', label: 'nested' }, { path: '/tmp/', label: 'tmp' }]);
  await h.store.set('bfb-places-v1', [{ path: h.fixture + '/nested/', label: 'Nested (named)' }]);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');
  const savedLabels = () => page.$$eval('#fe-sv-list .fe-pl-label', els => els.map(e => e.textContent));
  let labels = await savedLabels();
  check(labels.length === 2 && labels[0] === 'Nested (named)' && labels[1] === 'tmp', `legacy merged into Saved: ${JSON.stringify(labels)}`);
  // Saved and Notes carry no heading of their own: the lens bar names them.
  const sections = await page.$$eval('#fe-side .fe-sh', els => els.map(e => e.textContent.trim().split('\n')[0].trim()));
  check(!sections.some(s => /Bookmarks|My Places|Saved|Notes/.test(s)) && !!(await page.$('#fe-lens-saved .fe-lens-tools #fe-sv-add')), `sidebar sections: ${JSON.stringify(sections)}`);

  await page.click('#fe-bm-btn');
  labels = await savedLabels();
  const starOn = await page.$eval('#fe-bm-btn', el => el.classList.contains('on'));
  check(labels.length === 3 && starOn, `star saved the current folder: ${JSON.stringify(labels)}`);
  // Drag reorders: the tmp row dropped on the first row moves to the front.
  const dragTo = (srcSel, dstSel) => page.evaluate((s, d) => {
    const src = document.querySelector(s), dst = document.querySelector(d);
    const dt = new DataTransfer();
    src.dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer: dt }));
    dst.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
    dst.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt }));
    src.dispatchEvent(new DragEvent('dragend', { bubbles: true, dataTransfer: dt }));
  }, srcSel, dstSel);
  await dragTo('#fe-sv-list .fe-pl-item[data-path="/tmp/"]', '#fe-sv-list .fe-pl-item:first-child');
  labels = await savedLabels();
  check(labels[0] === 'tmp' && labels.length === 3, `drag reorders the Saved list: ${JSON.stringify(labels)}`);

  await page.click('#fe-rail-saved');
  // Hover the row and click the button where it shows, as a person would; a
  // scripted click would pass even while the button stays hidden.
  await page.hover('#fe-sv-list .fe-pl-item[data-path$="/nested/"] .fe-pl-label');
  const tagBox = await page.$eval('#fe-sv-list .fe-pl-item[data-path$="/nested/"] .fe-tag-btn', b => { const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width }; });
  check(tagBox.w > 0, `the tag button shows on a hovered Saved row (width ${tagBox.w})`);
  await page.mouse.click(tagBox.x, tagBox.y);
  await page.keyboard.type('work, code');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  const tagState = await page.evaluate(() => ({
    heads: [...document.querySelectorAll('#fe-sv-list .fe-grp')].map(g => g.dataset.tag),
    dotColor: (d => d && getComputedStyle(d).backgroundColor)(document.querySelector('#fe-sv-list .fe-sv-dot')),
    minis: Number(document.querySelector('#fe-sv-list .fe-pl-item[data-path$="/nested/"] .fe-pl-meta')?.textContent),
  }));
  tagState.stored = (await h.store.json('bfb-saved-v1', [])).find(p => p.path.endsWith('/nested/'))?.tags;
  check(tagState.heads.join() === 'work' && tagState.minis === 2 && JSON.stringify(tagState.stored) === '["work","code"]',
    `tags applied and grouped: ${JSON.stringify(tagState)}`);
  const c1 = tagState.dotColor;
  await new Promise(r => setTimeout(r, 300));   // the rows glide to their new groups first
  await page.click('#fe-sv-list .fe-sv-dot');
  const c2 = await page.$eval('#fe-sv-list .fe-sv-dot', el => getComputedStyle(el).backgroundColor);
  check(c1 && c2 && c1 !== c2, `tag colour cycles ${c1} → ${c2}`);

  // A chip in the lens tag row filters to that tag by writing #work into the
  // search box, which always shows beside the lens's buttons.
  check(await page.$eval('#fe-lens-filter', el => !el.hidden && !!el.closest('#fe-lens-saved .fe-lens-tools')), 'the search box sits in the Saved tools row');
  await page.click('#fe-lens-tags .fe-lens-tag[data-tag="work"]');
  const narrowed = await page.evaluate(() => ({
    labels: [...document.querySelectorAll('#fe-sv-list .fe-pl-label')].map(e => e.textContent),
    heads: [...document.querySelectorAll('#fe-sv-list .fe-grp')].map(g => g.dataset.tag),
  }));
  check(narrowed.labels.join() === 'Nested (named)' && narrowed.heads.join() === 'work', `typing a tag name shows only that group: ${JSON.stringify(narrowed)}`);
  await shot(page, 'saved-filtered');
  await page.click('#fe-lens-tags .fe-lens-tag[data-tag="work"]');
  const widened = await savedLabels();
  check(widened.length === 3 && await page.$eval('#fe-lens-filter', el => el.value) === '', `clicking the chip again clears it and the full list returns: ${JSON.stringify(widened)}`);
  await shot(page, 'saved-sidebar');

  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');
  const savedAfter = await page.evaluate(() => ({
    labels: [...document.querySelectorAll('#fe-sv-list .fe-pl-label')].map(e => e.textContent),
    heads: [...document.querySelectorAll('#fe-sv-list .fe-grp')].map(g => g.dataset.tag),
    dot: (d => d && getComputedStyle(d).backgroundColor)(document.querySelector('#fe-sv-list .fe-sv-dot')),
  }));
  check(savedAfter.labels.length === 3 && savedAfter.heads.join() === 'work' && savedAfter.dot === c2, `saved state persists: ${JSON.stringify(savedAfter)}`);

  // Sidebar rows are bookmarks: a click switches to the strip tab that holds
  // the place, or keeps a new one, and goes there; alt keeps a background tab.
  await h.store.edit('bfb-saved-v1', l => { l.push({ path: h.fixture + '/readme.md', label: 'Readme file' }); }, []);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');
  const urlSide = page.url();
  await page.keyboard.down('Alt');
  await page.click('#fe-sv-list .fe-pl-item[data-path$="/nested/"] .fe-si-link');
  await page.keyboard.up('Alt');
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 1, { timeout: 3_000 }).catch(() => null);
  await page.keyboard.down('Alt');
  await page.click('#fe-bc .fe-crumb');
  await page.keyboard.up('Alt');
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 2, { timeout: 3_000 }).catch(() => null);
  let sideTabs = await stripLabels();
  check(sideTabs.join('|') === 'nested|/|~' + h.fixture.split('/').pop() && page.url() === urlSide, `alt-click on a saved row and on a crumb keep background tabs, URL unchanged: ${JSON.stringify(sideTabs)}`);
  const dds = await page.$$('#fe-bc .fe-crumb-dd');
  await dds[dds.length - 1].click();
  await page.waitForSelector('#fe-crumb-menu .fe-dd-item', { timeout: 5_000 }).catch(() => null);
  await page.keyboard.down('Alt');
  await page.click('#fe-crumb-menu .fe-dd-item[href$="code.py"]');
  await page.keyboard.up('Alt');
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 3, { timeout: 3_000 }).catch(() => null);
  await page.keyboard.press('Escape');
  sideTabs = await stripLabels();
  check(sideTabs.join('|') === 'nested|/|code.py|~' + h.fixture.split('/').pop() && page.url() === urlSide, `alt-click on a crumb-dropdown item keeps a background tab, URL unchanged: ${JSON.stringify(sideTabs)}`);
  await page.click('#fe-sv-list .fe-pl-item[data-path$="/nested/"] .fe-si-link');
  await page.waitForFunction(() => location.pathname.endsWith('/nested/'), { timeout: 5_000 }).catch(() => null);
  await page.waitForSelector('#fe');
  sideTabs = await stripLabels();
  const onLabel = () => page.$eval('#fe-tabs .fe-tab.on .fe-tab-lbl', el => el.textContent);
  check(page.url().endsWith('/nested/') && sideTabs.join('|') === 'nested|/|code.py|' + h.fixture.split('/').pop() && await onLabel() === 'nested', `click on a saved folder switches to its open tab and keeps the current folder: ${JSON.stringify(sideTabs)}`);
  await page.click('#fe-sv-list .fe-pl-item[data-path$="/readme.md"] .fe-si-link');
  await page.waitForSelector('#fe.fe-file-page', { timeout: 5_000 }).catch(() => null);
  sideTabs = await stripLabels();
  check(page.url().endsWith('/readme.md') && sideTabs.join('|') === 'nested|readme.md|/|code.py|' + h.fixture.split('/').pop() && await onLabel() === 'readme.md', `click on a saved file opens it as a new kept tab and goes there: ${JSON.stringify(sideTabs)}`);
  await h.store.edit('bfb-saved-v1', l => l.filter(p => !p.path.endsWith('/readme.md')), []);
  await page.goto(urlSide, { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  // Close every kept tab so the notes flow starts on a clean strip, however many
  // a sidebar click left kept (the folder-preserve behaviour leaves one more).
  for (let n = (await page.$$('#fe-tabs .fe-tab[data-id]:not(.temp)')).length; n > 0; n--) {
    await page.click('#fe-tabs .fe-tab[data-id]:not(.temp) .fe-tab-x');
    await page.waitForFunction(k => document.querySelectorAll('#fe-tabs .fe-tab[data-id]:not(.temp)').length === k, { timeout: 3_000 }, n - 1).catch(() => null);
  }
  // Closing the last tab lands on Home; the notes flow starts back on the folder.
  if (page.url() !== urlSide) { await page.goto(urlSide, { waitUntil: 'load' }); await page.waitForSelector('#fe'); }

  // Notes are visible before setup. The sidebar action opens the Notes setting.
  await h.store.edit('bfb-settings-v1', s => { delete s.notesRoot; });
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');
  await page.click('#fe-rail-notes');
  const notesSetupVisible = await page.evaluate(() => {
    const section = document.getElementById('fe-notes-sec');
    return getComputedStyle(section).display !== 'none' && !!section.querySelector('#fe-nt-setup');
  });
  check(notesSetupVisible, 'Notes section offers setup before a folder is configured');
  await shot(page, 'notes-unconfigured');
  await page.click('#fe-nt-setup');
  const notesSettingsOpen = await page.evaluate(() =>
    document.querySelector('#fe-settings-modal .fe-dlg-tab[data-tab="notes"]').classList.contains('on') &&
    document.activeElement?.id === 'fe-st-notes-root');
  check(notesSettingsOpen, 'sidebar setup opens Settings on the Notes folder field');
  await page.keyboard.type(h.notesDir);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');
  await page.waitForSelector('#fe-nt-list .fe-nt-item', { timeout: 8_000 }).catch(() => null);
  const noteRows = await page.$$eval('#fe-nt-list .fe-nt-label', els => els.map(e => e.textContent));
  check(noteRows.length === 1 && noteRows[0] === 'Existing note', `Notes section lists the folder: ${JSON.stringify(noteRows)}`);
  const notesFolderHref = await page.$eval('#fe-notes-root', el => el.getAttribute('href'));
  check(notesFolderHref === `file://${h.notesDir}/`, 'Notes folder icon links to the configured folder');

  await page.keyboard.press('n');
  await page.waitForSelector('#fe-ed-src', { timeout: 8_000 }).catch(() => null);
  const editorUp = await page.$('#fe-ed-src');
  const newNoteEmpty = editorUp ? await page.$eval('#fe-ed-src', el => el.value === '') : false;
  check(!!editorUp && newNoteEmpty, 'n opens a new, empty note in the editor');
  await page.evaluate(() => {
    const ta = document.getElementById('fe-ed-src');
    ta.value = '# Grocery list\n\n- eggs\n- milk\n';
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.waitForFunction(() => document.querySelectorAll('#fe-ed-view li').length === 2, { timeout: 3_000 }).catch(() => null);
  const previewLi = await page.$$eval('#fe-ed-view li', els => els.map(e => e.textContent));
  check(previewLi.join() === 'eggs,milk', `live render beside the textarea: ${JSON.stringify(previewLi)}`);
  await page.keyboard.down('Meta'); await page.keyboard.press('s'); await page.keyboard.up('Meta');
  await page.waitForFunction(() => /saved \d/.test(document.getElementById('fe-ql-meta').textContent), { timeout: 8_000 }).catch(() => null);
  const savedMeta = await page.$eval('#fe-ql-meta', el => el.textContent);
  const onDisk = existsSync(join(h.notesDir, 'grocery-list.md')) ? readFileSync(join(h.notesDir, 'grocery-list.md'), 'utf8') : null;
  check(/grocery-list\.md · saved/.test(savedMeta) && onDisk && onDisk.includes('- milk') && !/untitled/.test(onDisk.split('\n')[1] || ''),
    `Cmd+S wrote grocery-list.md from the title: meta "${savedMeta}", disk ${onDisk ? onDisk.length + ' bytes' : 'missing'}`);
  await page.evaluate(() => {
    const ta = document.getElementById('fe-ed-src');
    ta.value += '- autosaved\n';
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.waitForFunction(() => /saved \d/.test(document.getElementById('fe-ql-meta').textContent), { timeout: 8_000 }).catch(() => null);
  const autoText = readFileSync(join(h.notesDir, 'grocery-list.md'), 'utf8');
  check(autoText.includes('- autosaved'), 'a pause autosaves the latest note text to disk');
  await shot(page, 'notes-editor');

  // Editor ergonomics: line move, list continuation, table insert, image paste.
  const setCaret = (line, col = 0) => page.evaluate((l, c) => {
    const ta = document.getElementById('fe-ed-src');
    const lines = ta.value.split('\n');
    const pos = lines.slice(0, l).reduce((n, s) => n + s.length + 1, 0) + c;
    ta.setSelectionRange(pos, pos); ta.focus();
  }, line, col);
  await setCaret(2);   // "- eggs"
  await page.keyboard.down('Alt'); await page.keyboard.press('ArrowDown'); await page.keyboard.up('Alt');
  let src = await page.$eval('#fe-ed-src', el => el.value);
  check(src.split('\n').slice(2, 4).join('|') === '- milk|- eggs', `Alt+Down moved the line: ${JSON.stringify(src.split('\n').slice(2, 4))}`);
  await setCaret(3, 6);   // end of "- eggs"
  await page.keyboard.press('Enter');
  await page.keyboard.type('bread');
  src = await page.$eval('#fe-ed-src', el => el.value);
  check(src.includes('- eggs\n- bread'), `Enter continued the bullet list: ${JSON.stringify(src.split('\n').slice(2, 5))}`);
  await page.keyboard.press('Enter'); await page.keyboard.press('Enter');
  await page.evaluate(() => document.querySelector('#fe-ed-bar [data-act="table"]').click());
  await page.waitForFunction(() => document.querySelectorAll('#fe-ed-view table').length === 1, { timeout: 3_000 }).catch(() => null);
  const tableCells = await page.$$eval('#fe-ed-view table th', els => els.map(e => e.textContent));
  check(tableCells.join() === 'Column 1,Column 2', `table inserted and rendered: ${JSON.stringify(tableCells)}`);
  await page.evaluate(() => {
    const bytes = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=='), c => c.charCodeAt(0));
    const file = new File([bytes], 'dot.png', { type: 'image/png' });
    const dt = new DataTransfer(); dt.items.add(file);
    document.getElementById('fe-ed-src').dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  });
  await page.waitForFunction(() => /!\[dot\]\(attachments\//.test(document.getElementById('fe-ed-src').value), { timeout: 8_000 }).catch(() => null);
  src = await page.$eval('#fe-ed-src', el => el.value);
  const attDir = join(h.notesDir, 'attachments');
  const attFiles = existsSync(attDir) ? readdirSync(attDir) : [];
  await page.waitForFunction(() => !!document.querySelector('#fe-ed-view img'), { timeout: 3_000 }).catch(() => null);
  const imgShown = await page.$eval('#fe-ed-view img', el => el.getAttribute('src')).catch(() => null);
  check(/!\[dot\]\(attachments\/grocery-list-[a-z0-9]+\.png\)/.test(src) && attFiles.length === 1 && attFiles[0].endsWith('.png') && !!imgShown,
    `pasted image saved to attachments and rendered: ${JSON.stringify(attFiles)} src=${imgShown}`);
  await shot(page, 'notes-editor-rich');
  // Editor keys: ⌘B wraps the selection, ⌘Z undoes it, Tab and ⇧Tab indent a line.
  await page.evaluate(() => {
    const ta = document.getElementById('fe-ed-src');
    const i = ta.value.indexOf('milk');
    ta.setSelectionRange(i, i + 4); ta.focus();
  });
  await page.keyboard.down('Meta'); await page.keyboard.press('b'); await page.keyboard.up('Meta');
  const bolded = await page.$eval('#fe-ed-src', el => el.value.includes('**milk**'));
  await page.keyboard.down('Meta'); await page.keyboard.press('z'); await page.keyboard.up('Meta');
  const unbolded = await page.$eval('#fe-ed-src', el => !el.value.includes('**milk**') && el.value.includes('milk'));
  check(bolded && unbolded, `⌘B wraps the selection in ** and ⌘Z undoes it: bold=${bolded} undo=${unbolded}`);
  await setCaret(2, 0);
  await page.keyboard.press('Tab');
  const indented = await page.$eval('#fe-ed-src', el => el.value.split('\n')[2]);
  await page.keyboard.down('Shift'); await page.keyboard.press('Tab'); await page.keyboard.up('Shift');
  const outdented = await page.$eval('#fe-ed-src', el => el.value.split('\n')[2]);
  check(indented === '  - milk' && outdented === '- milk', `Tab indents the line and ⇧Tab outdents: ${JSON.stringify([indented, outdented])}`);
  await page.keyboard.down('Meta'); await page.keyboard.press('s'); await page.keyboard.up('Meta');
  await page.waitForFunction(() => /saved \d/.test(document.getElementById('fe-ql-meta').textContent), { timeout: 8_000 }).catch(() => null);

  // Another program changes the file on disk: the next save shows the conflict
  // banner instead of overwriting, and Reload from disk takes the disk text.
  await new Promise(r => setTimeout(r, 60));
  writeFileSync(join(h.notesDir, 'grocery-list.md'), `---\ncreated: ${new Date().toISOString()}\n---\n# Grocery list\n\n- changed elsewhere\n`);
  await page.evaluate(() => {
    const ta = document.getElementById('fe-ed-src');
    ta.value += '\n- butter\n';
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.keyboard.down('Meta'); await page.keyboard.press('s'); await page.keyboard.up('Meta');
  await page.waitForSelector('#fe-ed-conflict', { timeout: 8_000 }).catch(() => null);
  const bannerUp = !!(await page.$('#fe-ed-conflict'));
  const stillOnDisk = readFileSync(join(h.notesDir, 'grocery-list.md'), 'utf8');
  check(bannerUp && stillOnDisk.includes('changed elsewhere') && !stillOnDisk.includes('butter'), `a note changed on disk shows the conflict banner and is not overwritten: banner=${bannerUp}`);
  await page.click('#fe-ed-reload');
  await page.waitForFunction(() => !document.getElementById('fe-ed-conflict') && document.getElementById('fe-ed-src').value.includes('changed elsewhere'), { timeout: 8_000 }).catch(() => null);
  const afterReload = await page.$eval('#fe-ed-src', el => el.value);
  check(afterReload.includes('changed elsewhere') && !afterReload.includes('butter') && !(await page.$('#fe-ed-conflict')), `Reload from disk replaces the editor text and clears the banner`);

  await page.keyboard.press('Escape');
  const edClosed = await page.$eval('#fe-qlook', el => el.style.display === 'none');
  check(edClosed, 'Esc closes the editor');
  await page.waitForFunction(() => document.querySelectorAll('#fe-nt-list .fe-nt-item').length === 2, { timeout: 8_000 }).catch(() => null);
  const listAfter = await page.$$eval('#fe-nt-list .fe-nt-label', els => els.map(e => e.textContent));
  check(listAfter[0] === 'Grocery list' && listAfter.length === 2, `sidebar lists the new note first: ${JSON.stringify(listAfter)}`);
  const notePage = await h.open();
  await notePage.waitForSelector('#fe-nt-list .fe-nt-tab', { timeout: 8_000 }).catch(() => null);
  await new Promise(r => setTimeout(r, 500));   // the list draws again once the folder is read
  await notePage.click('#fe-nt-list .fe-nt-item[data-rel="grocery-list.md"] .fe-nt-tab');
  await notePage.waitForSelector('#fe-page .fe-md h1', { timeout: 8_000 }).catch(() => null);
  await notePage.waitForSelector('#fe-nt-list .fe-nt-item[data-rel="grocery-list.md"]', { timeout: 8_000 }).catch(() => null);
  const openedNoteTab = await notePage.evaluate(() => ({
    path: location.pathname,
    heading: document.querySelector('#fe-page .fe-md h1')?.textContent,
    tab: [...document.querySelectorAll('#fe-tabs .fe-tab-lbl')].map(e => e.textContent),
    noteVisible: !!document.querySelector('#fe-nt-list .fe-nt-item[data-rel="grocery-list.md"]'),
  }));
  check(openedNoteTab.path.endsWith('/grocery-list.md') && openedNoteTab.heading === 'Grocery list' && openedNoteTab.tab.includes('grocery-list.md') && openedNoteTab.noteVisible,
    `note row opens a rendered in-page tab: ${JSON.stringify(openedNoteTab)}`);
  await shot(notePage, 'notes-page-tab');
  await notePage.close();
  await page.bringToFront();
  await page.keyboard.down('Alt');
  await page.click('#fe-nt-list .fe-nt-item[data-rel="grocery-list.md"] .fe-si-link');
  await page.keyboard.up('Alt');
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 1, { timeout: 3_000 }).catch(() => null);
  const noteTab = await stripLabels();
  check(noteTab[0] === 'grocery-list.md' && await page.$eval('#fe-qlook', el => el.style.display === 'none'), `alt-click on a note keeps a background tab without opening the editor: ${JSON.stringify(noteTab)}`);
  await page.click('#fe-tabs .fe-tab[data-id]:not(.temp) .fe-tab-x');
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 0, { timeout: 3_000 }).catch(() => null);

  // The note editor's "+ tab" keeps the note as a strip tab (regression: it used
  // to be a dead no-op because notes null the preview's currentEntry).
  await page.click('#fe-nt-list .fe-nt-item[data-rel="grocery-list.md"] .fe-si-link');
  await page.waitForSelector('#fe-ql-body.fe-editing', { timeout: 5_000 }).catch(() => null);
  await page.click('#fe-ql-tab');
  await page.waitForFunction(() => [...document.querySelectorAll('#fe-tabs .fe-tab')].some(t => t.querySelector('.fe-tab-lbl')?.textContent === 'grocery-list.md'), { timeout: 3_000 }).catch(() => null);
  const noteEdKept = (await stripLabels()).includes('grocery-list.md');
  await page.keyboard.press('Escape');
  const noteTabX = await page.$('#fe-tabs .fe-tab[data-id]:not(.temp) .fe-tab-x');
  if (noteTabX) await noteTabX.click();
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 0, { timeout: 3_000 }).catch(() => null);
  check(noteEdKept, `note editor + tab keeps the note as a strip tab: ${noteEdKept}`);

  await (await page.$('#fe-nt-list .fe-nt-item[data-rel="grocery-list.md"] .fe-rm-btn')).evaluate(el => el.click());
  await page.waitForFunction(() => document.querySelectorAll('#fe-nt-list .fe-nt-item').length === 1, { timeout: 8_000 }).catch(() => null);
  const trashed = existsSync(join(h.notesDir, '.trash')) ? readdirSync(join(h.notesDir, '.trash')) : [];
  check(trashed.length === 1 && trashed[0].endsWith('grocery-list.md') && !existsSync(join(h.notesDir, 'grocery-list.md')), `delete moved the note to .trash: ${JSON.stringify(trashed)}`);
  await h.store.edit('bfb-settings-v1', s => { delete s.notesRoot; });

  // File pages: a file opened directly renders with our shell, ToC, raw
  // toggle, and re-renders when the file changes on disk.
  const fpage = await h.browser.newPage();
  fpage.on('pageerror', e => console.error('[pageerror]', e.message));
  await fpage.goto('file://' + h.fixture + '/readme.md', { waitUntil: 'load' });
  await fpage.waitForSelector('#fe.fe-file-page', { timeout: 8_000 }).catch(() => null);
  const fp = await fpage.evaluate(() => ({
    shell: !!document.querySelector('#fe.fe-file-page'),
    h1: document.querySelector('#fe-page .fe-md h1')?.textContent,
    h1id: document.querySelector('#fe-page .fe-md h1')?.id,
    toc: getComputedStyle(document.getElementById('fe-toc')).display,
    crumb: document.querySelector('#fe-bc .fe-crumb-file')?.textContent,
    title: document.title,
  }));
  check(fp.shell && fp.h1 === 'Fixture' && fp.h1id === 'fixture' && fp.crumb === 'readme.md', `file page renders markdown: ${JSON.stringify(fp)}`);
  // One shell: the bar, the sidebar and the strip sit exactly where the listing puts them.
  const shellOf = p => p.evaluate(() => {
    const r = id => { const b = document.getElementById(id).getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; };
    return { bar: r('fe-bar'), side: r('fe-side'), tabs: r('fe-tabbar'), status: r('fe-statusbar') };
  });
  const shellListing = await shellOf(page);
  const shellFile = await shellOf(fpage);
  check(JSON.stringify(shellListing) === JSON.stringify(shellFile), `file page keeps the listing's shell in place: listing ${JSON.stringify(shellListing)} file ${JSON.stringify(shellFile)}`);
  const width = await fpage.evaluate(() => {
    const md = document.querySelector('#fe-page .fe-md').getBoundingClientRect();
    const pane = document.getElementById('fe-page').getBoundingClientRect();
    return { md: Math.round(md.right), pane: Math.round(pane.right), strip: !!document.querySelector('#fe-tabs .fe-tab.temp') };
  });
  check(width.md >= width.pane - 1 && width.strip, `file page fills the pane width and shows the strip: ${JSON.stringify(width)}`);
  // Markdown viewer: front matter block, task boxes, code chip with copy,
  // table in a scroll wrap, heading anchors, the reading column toggle.
  const mdBits = await fpage.evaluate(() => ({
    fm: [...document.querySelectorAll('#fe-page .fe-md-fm dt')].map(d => d.textContent),
    tasks: [...document.querySelectorAll('#fe-page li.fe-task input')].map(i => i.checked),
    chip: document.querySelector('#fe-page .fe-md-lang')?.textContent,
    copy: !!document.querySelector('#fe-page .fe-md-copy'),
    wrap: !!document.querySelector('#fe-page .fe-md-tablewrap table'),
    anchor: document.querySelector('#fe-page h1 .fe-md-anchor')?.getAttribute('href'),
    size: getComputedStyle(document.querySelector('#fe-page .fe-md')).fontSize,
  }));
  check(mdBits.fm.join() === 'title,tags' && mdBits.tasks.join() === 'true,false' && mdBits.chip === 'js' && mdBits.copy && mdBits.wrap && mdBits.anchor === '#fixture' && mdBits.size === '15.5px',
    `markdown viewer renders front matter, tasks, code chip, table wrap, anchors at 15.5px: ${JSON.stringify(mdBits)}`);
  await fpage.waitForSelector('#fe-page .fe-md-mermaid-view .dl-world > svg', { timeout: 10_000 }).catch(() => null);
  check(!!await fpage.$('#fe-page .fe-md-mermaid-view .dl-world > svg'), 'Mermaid diagram renders on the file page');
  await fpage.setViewport({ width: 1900, height: 900 });
  await fpage.click('#fe-fp-column');
  const widths = () => fpage.evaluate(() => ({
    md: Math.round(document.querySelector('#fe-page .fe-md').getBoundingClientRect().width),
    page: Math.round(document.getElementById('fe-page').getBoundingClientRect().width),
    on: document.getElementById('fe-fp-column').classList.contains('on'),
  }));
  const colOn = await widths();
  await fpage.reload({ waitUntil: 'load' });
  await fpage.waitForSelector('#fe.fe-file-page', { timeout: 8_000 }).catch(() => null);
  const colKept = await widths();
  await fpage.click('#fe-fp-column');
  const colLg = await widths();
  await fpage.click('#fe-fp-column');
  const colMd = await widths();
  await fpage.click('#fe-fp-column');
  const colOff = await widths();
  check(colOn.md < colOn.page - 100 && colKept.on && colKept.md === colOn.md && colLg.md < colOn.md && colMd.md < colLg.md && !colOff.on && colOff.md === colOff.page,
    `reading width cycles through XL, LG, MD, full and survives reload: ${JSON.stringify({ colOn, colKept, colLg, colMd, colOff })}`);
  await fpage.setViewport({ width: 1400, height: 900 });
  const longMd = ['---', 'title: Long', '---', ...Array.from({ length: 30 }, (_, i) => `## Section ${i + 1}\n\n${'lorem ipsum '.repeat(40)}\n`)].join('\n');
  const longPath = join(tmpdir(), `bfb-long-${process.pid}.md`);   // outside the fixture, so listing counts hold
  writeFileSync(longPath, longMd);
  await fpage.goto('file://' + longPath, { waitUntil: 'load' });
  await fpage.waitForSelector('#fe.fe-file-page', { timeout: 8_000 }).catch(() => null);
  const spied = await fpage.evaluate(() => {
    const page = document.getElementById('fe-page');
    const h = document.getElementById('section-12');
    page.scrollTop = h.offsetTop - page.offsetTop + 10;
    page.dispatchEvent(new Event('scroll'));
    return { on: document.querySelector('#fe-toc a.on')?.dataset.id, rows: document.querySelectorAll('#fe-toc a').length, tocShown: getComputedStyle(document.getElementById('fe-toc')).display !== 'none' };
  });
  check(spied.on === 'section-12' && spied.rows === 30 && spied.tocShown, `ToC follows the scroll: ${JSON.stringify(spied)}`);
  // At full width the card starts folded (it does not fit beside the text); docked, it starts open.
  const railState = () => fpage.evaluate(() => ({ shown: !document.getElementById('fe-toc-rail').hidden, pressed: document.getElementById('fe-fp-toc').getAttribute('aria-pressed') }));
  const tocStart = await railState();
  await fpage.click('#fe-fp-toc');
  const tocFlipped = await railState();
  await fpage.click('#fe-fp-toc');
  const tocBack = await railState();
  check(tocFlipped.shown !== tocStart.shown && tocFlipped.pressed === String(tocFlipped.shown) && tocBack.shown === tocStart.shown, `the contents button right of find shows and hides the rail: ${JSON.stringify([tocStart, tocFlipped, tocBack])}`);
  await shot(fpage, 'file-page-long');
  await fpage.goto('file://' + h.fixture + '/readme.md', { waitUntil: 'load' });
  await fpage.waitForSelector('#fe.fe-file-page', { timeout: 8_000 }).catch(() => null);
  await fpage.setViewport({ width: 1800, height: 900 });
  const wide = await fpage.evaluate(() => {
    const r = document.getElementById('fe').getBoundingClientRect();
    return { html: getComputedStyle(document.documentElement).backgroundColor, body: getComputedStyle(document.body).backgroundColor,
      fe: getComputedStyle(document.getElementById('fe')).backgroundColor, covers: r.width === innerWidth && r.height === innerHeight };
  });
  check(wide.covers && wide.html === wide.fe && [wide.fe, 'rgba(0, 0, 0, 0)'].includes(wide.body), `at 1800 wide the page background is the theme's and #fe covers the viewport: ${JSON.stringify(wide)}`);
  await shot(fpage, 'file-page-wide');
  await fpage.setViewport({ width: 1400, height: 900 });
  await fpage.click('#fe-fp-raw');
  const rawOn = await fpage.evaluate(() => !!document.querySelector('#fe-page .fe-code') && document.querySelector('#fe-page .fe-code').textContent.includes('# Fixture'));
  check(rawOn, 'raw toggle shows the source');
  await fpage.keyboard.press('r');
  writeFileSync(join(h.fixture, 'readme.md'), '# Fixture\n\n## Added later\n\nnew paragraph\n');
  await fpage.waitForFunction(() => !!document.querySelector('#fe-page .fe-md h2'), { timeout: 6_000 }).catch(() => null);
  const reloaded = await fpage.evaluate(() => ({
    h2: document.querySelector('#fe-page .fe-md h2')?.textContent,
    tocLinks: [...document.querySelectorAll('#fe-toc a')].map(a => a.textContent),
    tocShown: getComputedStyle(document.getElementById('fe-toc')).display !== 'none',
    status: document.getElementById('fe-fp-reload').textContent,
  }));
  check(reloaded.h2 === 'Added later' && reloaded.tocShown && reloaded.tocLinks.join() === 'Fixture,Added later' && /Updated from disk/.test(reloaded.status),
    `autoreload re-rendered with a ToC: ${JSON.stringify(reloaded)}`);
  await shot(fpage, 'file-page-md');
  await fpage.goto('file://' + h.fixture + '/code.py', { waitUntil: 'load' });
  await fpage.waitForSelector('#fe.fe-file-page', { timeout: 8_000 }).catch(() => null);
  const codePage = await fpage.evaluate(() => ({
    gutter: document.querySelectorAll('#fe-page .fe-cl-n').length,
    kw: !!document.querySelector('#fe-page .fe-code span'),
  }));
  check(codePage.gutter === 3 && codePage.kw, `code page has a gutter and highlighting: ${JSON.stringify(codePage)}`);
  await shot(fpage, 'file-page-code');
  await fpage.close();
  await page.bringToFront();

  // Dialogs: Help and Settings share one chrome. A title row with a mark and
  // a subtitle, a tab strip, one pane shown at a time; the chrome holds still
  // while a pane scrolls; Esc closes.
  for (const [btn, id, count, shotName] of [['#fe-help-btn', 'fe-help-modal', 6, 'help-dialog'], ['#fe-settings-btn', 'fe-settings-modal', 11, 'settings-dialog']]) {
    await page.click(btn);
    await page.waitForFunction(i => !document.getElementById(i).hidden, { timeout: 3_000 }, id).catch(() => null);
    const d = await page.evaluate(i => {
      const root = document.getElementById(i);
      return {
        open: !root.hidden, title: root.querySelector('.fe-dlg-title .sect-tx b')?.textContent,
        subtitle: !!root.querySelector('.fe-dlg-title .sect-tx i')?.textContent, mark: !!root.querySelector('.fe-dlg-mark svg'),
        tabs: [...root.querySelectorAll('.fe-dlg-tab b')].map(b => b.textContent),
        shown: [...root.querySelectorAll('.fe-dlg-pane')].filter(p => getComputedStyle(p).display !== 'none').length,
      };
    }, id);
    check(d.open && d.mark && d.subtitle && d.tabs.length === count && d.shown === 1, `${d.title} dialog opens with a mark, a subtitle, ${count} tabs and one pane: ${JSON.stringify(d.tabs)}`);
    await page.click(`#${id} .fe-dlg-tab:nth-child(2)`);
    const sw = await page.evaluate(i => {
      const root = document.getElementById(i);
      const on = [...root.querySelectorAll('.fe-dlg-pane.on')];
      return { tab: root.querySelector('.fe-dlg-tab.on')?.dataset.tab, index: [...root.querySelectorAll('.fe-dlg-tab')].findIndex(t => t.classList.contains('on')), pane: on[0]?.dataset.tab, count: on.length };
    }, id);
    check(sw.index === 1 && sw.pane === sw.tab && sw.count === 1, `${d.title}: the second tab shows its pane alone: ${JSON.stringify(sw)}`);
    if (id === 'fe-settings-modal') await page.setViewport({ width: 1400, height: 520 });   // short enough that a Settings pane overflows
    const scrolled = await page.evaluate(i => {
      const root = document.getElementById(i);
      const tabs = [...root.querySelectorAll('.fe-dlg-tab')];
      for (const t of tabs) {
        t.click();
        const pane = root.querySelector('.fe-dlg-pane.on');
        if (pane.scrollHeight > pane.clientHeight + 4) {
          const title = root.querySelector('.fe-dlg-title').getBoundingClientRect().top;
          const strip = root.querySelector('.fe-dlg-tabs').getBoundingClientRect().top;
          pane.scrollTop = 300;
          const after = { title: root.querySelector('.fe-dlg-title').getBoundingClientRect().top, strip: root.querySelector('.fe-dlg-tabs').getBoundingClientRect().top };
          return { tab: t.dataset.tab, scrollTop: pane.scrollTop, held: title === after.title && strip === after.strip };
        }
      }
      return null;
    }, id);
    check(scrolled && scrolled.scrollTop > 0 && scrolled.held, `${d.title}: the chrome holds still while the ${scrolled?.tab} pane scrolls: ${JSON.stringify(scrolled)}`);
    await page.setViewport({ width: 1400, height: 900 });
    await page.click(`#${id} .fe-dlg-tab:nth-child(2)`);
    await new Promise(r => setTimeout(r, 250));   // let the tab transition settle before the shot
    await shot(page, shotName);
    await page.keyboard.press('Escape');
    const closed = await page.evaluate(i => document.getElementById(i).hidden, id);
    check(closed, `${d.title}: Esc closes`);
  }

  // Keyboard opens the modals: ? opens Help, , opens Settings, Esc closes each.
  await page.keyboard.press('?');
  await page.waitForFunction(() => !document.getElementById('fe-help-modal').hidden, { timeout: 3_000 }).catch(() => null);
  const helpByKey = await page.evaluate(() => !document.getElementById('fe-help-modal').hidden);
  await page.keyboard.press('Escape');
  await page.keyboard.press(',');
  await page.waitForFunction(() => !document.getElementById('fe-settings-modal').hidden, { timeout: 3_000 }).catch(() => null);
  const setByKey = await page.evaluate(() => !document.getElementById('fe-settings-modal').hidden);
  await page.keyboard.press('Escape');
  check(helpByKey && setByKey, `? opens Help and , opens Settings: help=${helpByKey} settings=${setByKey}`);

  // Settings: sidebar sections off, click goes, reader size, export and
  // import, tooltips off, the Keyboard link.
  await page.click('#fe-settings-btn');
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="sidebar"]');
  const recentOff = () => page.evaluate(() => document.getElementById('fe-rail-history').hidden);
  for (let i = 0; i < 5 && !await recentOff(); i++) { await page.click('#fe-st-sec-recent'); await new Promise(r => setTimeout(r, 250)); }
  const recentHidden = await page.evaluate(() => document.getElementById('fe-rail-history').hidden);
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="folders"]');
  // Settings controls are button rows and sliders, driven the way a person would.
  // A control half under the pane's sticky heading counts as on screen to the
  // script, which would click the heading; centre it first, as a person would see it.
  const seg = async (id, v) => {
    const sel = `#${id} .fe-seg-b[data-v="${v}"]`;
    await page.$eval(sel, b => b.scrollIntoView({ block: 'center' }));
    // The pane may still be moving on a busy Mac, and a click then lands beside the button.
    for (let i = 0; i < 5 && await page.$eval(sel, b => b.getAttribute('aria-checked')) !== 'true'; i++) { await page.click(sel); await new Promise(r => setTimeout(r, 150)); }
  };
  const slide = (id, v) => page.$eval(`#${id}`, (host, val) => {
    const r = host.querySelector('input');
    r.value = String(host.dataset.values.split(',').map(Number).indexOf(Number(val)));
    r.dispatchEvent(new Event('input', { bubbles: true }));
    r.dispatchEvent(new Event('change', { bubbles: true }));
  }, v);
  await seg('fe-st-click', 'go');
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="look"]');
  await slide('fe-st-rd-size', '17');
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="files"]');
  await seg('fe-st-rd-column', 'lg');
  const colKeyOn = await h.store.get('bfb-page-column-v2');
  await seg('fe-st-rd-column', 'unset');
  const colKeyOff = await h.store.get('bfb-page-column-v2');
  check(colKeyOn === 'lg' && colKeyOff === 'unset', `Settings reading width writes the file-page mode: on=${colKeyOn} off=${colKeyOff}`);
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="data"]');
  await page.$eval('#fe-st-export', b => b.click());   // the pane may still be moving
  let exported = '';
  for (let i = 0; i < 140 && !exported; i++) {
    const done = readdirSync(h.downloads).find(f => /^bfb-settings-\d{8}\.json$/.test(f));
    if (done) exported = readFileSync(join(h.downloads, done), 'utf8');
    else await new Promise(r => setTimeout(r, 150));
  }
  let parsedExport = null;
  try { parsedExport = JSON.parse(exported); } catch { parsedExport = null; }
  check(recentHidden && parsedExport && parsedExport['bfb-settings-v1'] && parsedExport['bfb-settings-v1'].clickOpens === 'go' && parsedExport['bfb-settings-v1'].readerSize === 17 && 'bfb-saved-v1' in parsedExport,
    `settings toggles apply and the export carries settings and Saved: recentHidden=${recentHidden} keys=${parsedExport ? Object.keys(parsedExport).length : 'none'} clickOpens=${parsedExport?.['bfb-settings-v1']?.clickOpens} readerSize=${parsedExport?.['bfb-settings-v1']?.readerSize} saved=${!!parsedExport && 'bfb-saved-v1' in parsedExport}`);
  await page.keyboard.press('Escape');
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');

  const afterSettings = await page.evaluate(() => ({
    recent: document.getElementById('fe-rail-history').hidden ? 'none' : 'block',
    size: getComputedStyle(document.documentElement).getPropertyValue('--ui-text-scale').trim(),
  }));
  await (await page.$('#fe-tbody a[href$="readme.md"]')).click();
  await page.waitForSelector('#fe.fe-file-page', { timeout: 5_000 }).catch(() => null);
  const goSize = await page.evaluate(() => getComputedStyle(document.querySelector('#fe-page .fe-md')).fontSize);
  check(afterSettings.recent === 'none' && afterSettings.size === String(17 / 15) && page.url().endsWith('/readme.md') && parseFloat(goSize) > 17 && parseFloat(goSize) < 18,
    `after a reload Recent stays hidden, a plain click goes, and the file page reads larger: ${JSON.stringify({ ...afterSettings, goSize })}`);
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  const importPath = join(tmpdir(), `bfb-import-${process.pid}.json`);
  writeFileSync(importPath, JSON.stringify({ 'bfb-settings-v1': { clickOpens: 'look', hideRecent: false, readerSize: 15, tooltips: false, showSidebar: true }, 'bfb-saved-v1': [{ path: '/tmp/', label: 'tmp' }, { path: '/', label: 'Imported root' }] }));
  await page.click('#fe-settings-btn');
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="data"]');
  await new Promise(r => setTimeout(r, 500));   // Settings has come to rest
  const [chooser] = await Promise.all([page.waitForFileChooser({ timeout: 5_000 }), page.click('#fe-st-import')]);
  await chooser.accept([importPath]);
  await page.waitForSelector('#fe-st-import-plan:not([hidden])', { timeout: 5_000 });
  await page.click('#fe-st-import-apply');
  await page.waitForFunction(() => [...document.querySelectorAll('#fe-sv-list .fe-pl-label')].some(e => e.textContent === 'Imported root'), { timeout: 8_000 }).catch(() => null);
  const imported = await page.evaluate(() => ({
    labels: [...document.querySelectorAll('#fe-sv-list .fe-pl-label')].map(e => e.textContent),
    recent: document.getElementById('fe-rail-history').hidden ? 'none' : 'block',
  }));
  await page.hover('#fe-bar [title]');
  await new Promise(r => setTimeout(r, 800));
  imported.tip = await page.evaluate(() => !!document.querySelector('#fe-hint.on'));
  check(imported.labels.join() === 'tmp,Imported root' && imported.recent !== 'none' && !imported.tip, `import restores Saved and settings, and with tooltips off a hover shows none: ${JSON.stringify(imported)}`);
  await page.click('#fe-settings-btn');
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="look"]');
  await page.click('#fe-st-tooltips');
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="keys"]');
  await page.click('#fe-st-keys');
  const keysOpen = await page.evaluate(() => ({ help: !document.getElementById('fe-help-modal').hidden, tab: document.querySelector('#fe-help-modal .fe-dlg-tab.on')?.dataset.tab, settings: document.getElementById('fe-settings-modal').hidden }));
  check(keysOpen.help && keysOpen.tab === 'keys' && keysOpen.settings, `the Keyboard link opens Help on its Keyboard tab: ${JSON.stringify(keysOpen)}`);
  await page.keyboard.press('Escape');
  await h.store.set('bfb-settings-v1', { showSidebar: true, tooltips: true });
  await h.store.set('bfb-saved-v1', [{ path: '/tmp/', label: 'tmp' }, { path: h.fixture + '/', label: h.fixture.split('/').pop() }, { path: h.fixture + '/nested/', label: 'Nested (named)', tags: ['work', 'code'] }]);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');

  // Every list in a lens collapses and restores its state on reload. A list
  // is clickable only while its lens shows.
  const sectionKeys = ['recent'];
  const lensOf = key => key === 'recent' ? 'history' : key;
  const toggleAll = async () => {
    for (const key of sectionKeys) { await page.click(`#fe-rail-${lensOf(key)}`); await page.click(`#fe-sec-toggle-${key} .fe-sh-label`); }
    await page.click('#fe-rail-notes');
  };
  const availableSections = await page.$$eval('#fe-side .fe-sec[data-collapse]', els => els.map(e => e.dataset.collapse));
  check(sectionKeys.every(k => availableSections.includes(k)), `all sidebar sections have collapse controls: ${JSON.stringify(availableSections)}`);
  await toggleAll();
  await new Promise(r => setTimeout(r, 300));   // the fold eases shut
  const allCollapsed = await page.evaluate(keys => keys.every(key => {
    const section = document.querySelector(`#fe-side .fe-sec[data-collapse="${key}"]`);
    return section.classList.contains('fe-collapsed') && section.querySelector('.fe-sh-collapse').getAttribute('aria-expanded') === 'false'
      && getComputedStyle(section.children[1]).display === 'none';
  }), sectionKeys);
  check(allCollapsed, 'every sidebar list collapses while its heading remains');
  const notesFolderAction = await page.$eval('#fe-notes-root', el => ({ label: el.getAttribute('aria-label'), hasTitle: !!el.textContent?.trim(), tools: !!el.closest('.fe-lens-tools') }));
  check(notesFolderAction.label === 'Open the notes folder' && !notesFolderAction.hasTitle && notesFolderAction.tools,
    'the Notes folder action is an icon button in the Notes tools row');
  await shot(page, 'sidebar-collapsed');
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');
  const collapseKept = await page.evaluate(keys => keys.every(key =>
    document.querySelector(`#fe-side .fe-sec[data-collapse="${key}"]`)?.classList.contains('fe-collapsed')), sectionKeys);
  check(collapseKept, 'sidebar collapse choices persist after reload');
  await toggleAll();

  // Terminal shift-click copies the command instead of opening the app. The
  // e2e has no native host, so we assert the shift path reaches the copy toast.
  await page.keyboard.down('Shift');
  await page.click('#fe-term-btn');
  await page.keyboard.up('Shift');
  await page.waitForFunction(() => /^Copied:/.test(document.getElementById('fe-toast')?.textContent || ''), { timeout: 3_000 }).catch(() => null);
  const termToast = await page.$eval('#fe-toast', el => el.textContent);
  check(/^Copied: open -a Ghostty/.test(termToast), `terminal shift-click copies the command: "${termToast}"`);

  // Sidebar: the hamburger toggles it, the handle resizes it (persisted), and
  // Interface size scales the whole UI; labels ellipsize instead of clipping.
  const sideShown = () => page.evaluate(() => getComputedStyle(document.getElementById('fe-side')).display !== 'none');
  // The sidebar slides for about 220ms before it is gone.
  await page.click('#fe-side-toggle');
  const midWidth = await page.evaluate(() => new Promise(r => setTimeout(() => r(document.getElementById('fe-side').getBoundingClientRect().width), 90)));
  await new Promise(r => setTimeout(r, 300));
  const sideHidden = !(await sideShown());
  check(midWidth > 0 && midWidth < 260, `the sidebar slides shut rather than popping: ${Math.round(midWidth)}px wide mid-way`);
  await page.click('#fe-side-toggle');
  await new Promise(r => setTimeout(r, 300));
  const sideBack = await sideShown() && await page.evaluate(() => document.getElementById('fe-side').getBoundingClientRect().width > 200);
  check(sideHidden && sideBack, `hamburger toggles the sidebar: hidden=${sideHidden} back=${sideBack}`);

  const rzBox = await (await page.$('#fe-side-rz')).boundingBox();
  await page.mouse.move(rzBox.x + 2, rzBox.y + rzBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(rzBox.x + 62, rzBox.y + rzBox.height / 2, { steps: 6 });
  await page.mouse.up();
  const wDragged = await page.evaluate(() => Math.round(document.getElementById('fe-side').getBoundingClientRect().width));
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');
  const wKept = await page.evaluate(() => Math.round(document.getElementById('fe-side').getBoundingClientRect().width));
  check(wDragged > 240 && Math.abs(wKept - wDragged) <= 2, `sidebar resize persists across reload: dragged=${wDragged} kept=${wKept}`);

  await page.click('#fe-settings-btn');
  await page.click('#fe-settings-modal .fe-dlg-tab[data-tab="look"]');
  const slideUi = v => page.$eval('#fe-st-uiscale', (host, val) => {
    const r = host.querySelector('input');
    r.value = String(host.dataset.values.split(',').map(Number).indexOf(Number(val)));
    r.dispatchEvent(new Event('change', { bubbles: true }));
  }, v);
  await slideUi('125');
  await new Promise(r => setTimeout(r, 400));
  const zoomed = await page.evaluate(() => devicePixelRatio);
  await slideUi('100');
  await new Promise(r => setTimeout(r, 400));
  const unzoomed = await page.evaluate(() => devicePixelRatio);
  await page.keyboard.press('Escape');
  check(Math.abs(zoomed - 1.25) < 0.01 && Math.abs(unzoomed - 1) < 0.01, `Interface size zooms the tab: 125→${zoomed}, 100→${unzoomed}`);

  const labelCss = await page.evaluate(() => {
    const lbl = document.querySelector('#fe-side .fe-sl');
    const cs = getComputedStyle(lbl);
    return { overflow: cs.textOverflow, minW: cs.minWidth };
  });
  check(labelCss.overflow === 'ellipsis' && labelCss.minW === '0px', `sidebar labels ellipsize within the pane (min-width:0): ${JSON.stringify(labelCss)}`);

  // Tooltips: every control on every surface carries a title. Rows and tiles
  // use the custom hover tip instead, menu items are their own label.
  const SWEEP = 'button, a[href], input:not([type="hidden"]), select, [role="tab"], th[data-sort], .fe-crumb-dd, .fe-sv-dot';
  const sweep = surface => page.evaluate((sel, surface) => {
    const out = [];
    const seen = new Set();
    for (const el of document.querySelectorAll(sel)) {
      if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue;
      if (el.matches('.fe-lnk, .fe-tile, .fe-ctx-item') || el.closest('.fe-md, [data-tip]')) continue;
      if (el.title || el.getAttribute('aria-label')) continue;
      const key = el.id ? '#' + el.id : el.tagName.toLowerCase() + '.' + [...el.classList].join('.');
      if (!seen.has(key)) { seen.add(key); out.push(`${surface}: ${key}`); }
    }
    return out;
  }, SWEEP, surface);
  const missing = [];
  missing.push(...await sweep('listing'));
  for (const v of ['list', 'tiles', 'icons']) { await page.evaluate(v => document.querySelector(`#fe-view-group [data-v="${v}"]`).click(), v); missing.push(...await sweep(`view ${v}`)); }
  await page.evaluate(() => document.querySelector('#fe-view-group [data-v="details"]').click());
  await page.click('#fe-sg-btn'); missing.push(...await sweep('sort panel')); await page.click('#fe-sg-btn');
  await page.click('#fe-filter-btn'); missing.push(...await sweep('filter panel')); await page.click('#fe-filter-btn');
  await page.click('#fe-tbody a[href$="readme.md"]');
  await page.waitForSelector('#fe-ql-body h1', { timeout: 5_000 }).catch(() => null);
  missing.push(...await sweep('preview'));
  await page.keyboard.press('Escape');
  await page.click('#fe-bc .fe-crumb-dd'); await new Promise(r => setTimeout(r, 400)); missing.push(...await sweep('crumb dropdown')); await page.keyboard.press('Escape');
  await page.click('#fe-help-btn'); missing.push(...await sweep('help')); await page.keyboard.press('Escape');
  await page.click('#fe-settings-btn');
  for (let i = 1; i <= await page.$$eval("#fe-settings-modal .fe-dlg-tab", t => t.length); i++) { await page.click(`#fe-settings-modal .fe-dlg-tab:nth-child(${i})`); missing.push(...await sweep(`settings ${i}`)); }
  await page.keyboard.press('Escape');
  const fpage2 = await h.browser.newPage();
  await fpage2.goto('file://' + h.fixture + '/readme.md', { waitUntil: 'load' });
  await fpage2.waitForSelector('#fe.fe-file-page', { timeout: 8_000 }).catch(() => null);
  missing.push(...await fpage2.evaluate((sel) => {
    const out = [];
    for (const el of document.querySelectorAll(sel)) if (el.offsetParent && !el.closest('.fe-md') && !el.title && !el.getAttribute('aria-label')) out.push('file page: ' + (el.id ? '#' + el.id : el.className));
    return out;
  }, SWEEP));
  await fpage2.close();
  await page.bringToFront();
  check(missing.length === 0, `every control carries a title (${missing.length} missing)${missing.length ? ': ' + missing.join(', ') : ''}`);

  // Tabs: state lives with this Chrome tab and survives a refresh, a file is
  // a tab too, p pins, the hover menu closes others, and the address bar is
  // the active tab's URL after every action. A closed Chrome tab's strip
  // comes back in a fresh one with an undo.
  const tabLabels = p => p.$$eval('#fe-tabs .fe-tab', els => els.map(e =>
    (e.classList.contains('temp') ? '~' : '') + (e.classList.contains('pinned') ? '*' : '') + (e => { const h = e.querySelector('.fe-tab-head'), t = e.querySelector('.fe-tab-tail'); return (h?.dataset.full ?? h?.textContent ?? '') + (t?.textContent ?? ''); })(e.querySelector('.fe-tab-lbl'))));
  const keptCount = n => `document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === ${n}`;
  const barIsActiveTab = p => p.evaluate(() => {
    const on = document.querySelector('#fe-tabs .fe-tab.on');
    return !!on && decodeURIComponent(new URL(on.href).pathname) === decodeURIComponent(location.pathname);
  });
  await page.bringToFront();
  await page.keyboard.press('Escape');
  let tabsA = await tabLabels(page);
  check(tabsA.length === 1 && tabsA[0].startsWith('~'), `fresh strip shows a temporary tab: ${JSON.stringify(tabsA)}`);
  await page.keyboard.press('m');
  await page.waitForFunction(keptCount(1), { timeout: 3_000 }).catch(() => null);
  tabsA = await tabLabels(page);
  check(tabsA.length === 1 && !tabsA[0].startsWith('~'), `m keeps the folder: ${JSON.stringify(tabsA)}`);

  await page.goto('file://' + h.fixture + '/nested/', { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  await page.keyboard.press('m');
  await page.waitForFunction(keptCount(2), { timeout: 3_000 }).catch(() => null);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');
  tabsA = await tabLabels(page);
  check(tabsA.length === 2 && tabsA[1] === 'nested' && await barIsActiveTab(page), `two tabs survive a refresh of this Chrome tab: ${JSON.stringify(tabsA)}`);
  // Drag reorders the strip; ⌘-click on a tab is Chrome's own new tab.
  const dragTab = async (from, to) => {
    const a = await (await page.$(from)).boundingBox(), b = await (await page.$(to)).boundingBox();
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
    await page.mouse.down();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
    await page.mouse.up();
    await new Promise(r => setTimeout(r, 300));
  };
  await dragTab('#fe-tabs .fe-tab:nth-child(2)', '#fe-tabs .fe-tab:nth-child(1)');
  tabsA = await tabLabels(page);
  check(tabsA.join('|') === 'nested|' + h.fixture.split('/').pop(), `drag reorders the strip: ${JSON.stringify(tabsA)}`);
  const pagesPreCmd = (await h.browser.pages()).length;
  await page.keyboard.down('Meta');
  await page.click('#fe-tabs .fe-tab:nth-child(2)');
  await page.keyboard.up('Meta');
  await new Promise(r => setTimeout(r, 800));
  const pagesPostCmd = (await h.browser.pages()).length;
  check(pagesPostCmd === pagesPreCmd + 1 && page.url().endsWith('/nested/'), `⌘-click on a tab opens a Chrome tab and leaves this one (${pagesPreCmd} → ${pagesPostCmd})`);
  await page.bringToFront();
  await dragTab('#fe-tabs .fe-tab:nth-child(2)', '#fe-tabs .fe-tab:nth-child(1)');   // back to the original order for the steps below

  await page.goto('file://' + h.fixture + '/readme.md', { waitUntil: 'load' });
  await page.waitForSelector('#fe.fe-file-page');
  tabsA = await tabLabels(page);
  check(tabsA.length === 3 && tabsA[2] === '~readme.md', `the file page carries the strip with a temporary file tab: ${JSON.stringify(tabsA)}`);
  await page.keyboard.press('m');
  await page.waitForFunction(keptCount(3), { timeout: 3_000 }).catch(() => null);
  const fileTab = await page.evaluate(() => {
    const t = document.querySelector('#fe-tabs .fe-tab.on');
    return { icon: !!t.querySelector('.fe-tab-ico svg'), label: t.querySelector('.fe-tab-lbl').textContent, bar: true };
  });
  check(fileTab.icon && fileTab.label === 'readme.md' && await barIsActiveTab(page), `m keeps the file as a tab with the file icon: ${JSON.stringify(fileTab)}`);

  await page.keyboard.press('p');
  await page.waitForSelector('#fe-tabs .fe-tab.pinned', { timeout: 3_000 }).catch(() => null);
  const pinned = await page.evaluate(() => {
    const t = document.querySelector('#fe-tabs .fe-tab.pinned');
    return t && { first: document.querySelector('#fe-tabs .fe-tab') === t, closeBtn: !!t.querySelector('.fe-tab-x'), label: t.querySelector('.fe-tab-lbl').textContent, w: Math.round(t.getBoundingClientRect().width) };
  });
  check(pinned && pinned.first && !pinned.closeBtn && pinned.label === 'readme.md' && pinned.w <= 40, `p pins the tab: first in the strip, no close button, icon only: ${JSON.stringify(pinned)}`);
  await shot(page, 'tabs');

  await page.keyboard.press('[');
  await page.waitForFunction(() => location.pathname.endsWith('/nested/'), { timeout: 5_000 }).catch(() => null);
  await page.waitForSelector('#fe');
  check(page.url().endsWith('/nested/') && await barIsActiveTab(page), `[ wraps to the last tab by real navigation: ${page.url()}`);

  await page.click('#fe-tabs .fe-tab.pinned', { button: 'right' });
  await page.waitForSelector('.fe-tab-menu', { timeout: 3_000 }).catch(() => null);
  const pinnedMenu = await page.$$eval('.fe-tab-menu .fe-ctx-item', els => els.map(e => e.querySelector('span')?.textContent ?? e.textContent));
  check(pinnedMenu.includes('Unpin') && pinnedMenu.includes('Copy path'), `right-click on a pinned tab opens its menu, with Unpin: ${JSON.stringify(pinnedMenu)}`);
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('.fe-tab-menu[style*="block"]'), { timeout: 3_000 }).catch(() => null);

  await page.hover('#fe-tabs .fe-tab:nth-child(2)');
  await page.click('#fe-tabs .fe-tab:nth-child(2) .fe-tab-more');
  await page.waitForSelector('.fe-tab-menu', { timeout: 3_000 }).catch(() => null);
  const menuItems = await page.$$eval('.fe-tab-menu .fe-ctx-item', els => els.map(e => e.querySelector('span')?.textContent ?? e.textContent));
  const rootSaved = (await h.store.json('bfb-saved-v1', [])).some(p => p.path === h.fixture + '/');
  check(menuItems.join('|') === `Copy path|Copy link|${rootSaved ? 'Unsave' : 'Save'}|Open in terminal|Pin|Close|Close others|Close to the right`, `hover menu lists the tab actions and agrees with the star: ${JSON.stringify(menuItems)}`);
  await page.click('.fe-tab-menu [data-act="others"]');
  await page.waitForFunction(keptCount(2), { timeout: 3_000 }).catch(() => null);
  tabsA = await tabLabels(page);
  check(tabsA.length === 3 && tabsA[0] === '*readme.md' && tabsA[2] === '~nested' && page.url().endsWith('/nested/'),
    `close others keeps the pinned tab and the one picked; this folder is temporary again, URL unchanged: ${JSON.stringify(tabsA)}`);

  // Middle click closes a kept tab but never a pinned one; a double-click on
  // the current tab is not two switches.
  await page.keyboard.press('m');
  await page.waitForFunction(keptCount(3), { timeout: 3_000 }).catch(() => null);
  const pagesBefore = (await h.browser.pages()).length;
  await (await page.$('#fe-tabs .fe-tab:nth-child(1)')).click({ button: 'middle' });
  await new Promise(r => setTimeout(r, 300));
  tabsA = await tabLabels(page);
  check(tabsA.length === 3 && tabsA[0] === '*readme.md' && (await h.browser.pages()).length === pagesBefore, `middle click leaves a pinned tab alone and opens no Chrome tab: ${JSON.stringify(tabsA)}`);
  const onTab = await (await page.$('#fe-tabs .fe-tab.on')).boundingBox();
  await page.mouse.move(onTab.x + 20, onTab.y + onTab.height / 2);
  await page.mouse.down({ clickCount: 1 }); await page.mouse.up({ clickCount: 1 });
  await page.mouse.down({ clickCount: 2 }); await page.mouse.up({ clickCount: 2 });
  await new Promise(r => setTimeout(r, 300));
  tabsA = await tabLabels(page);
  check(page.url().endsWith('/nested/') && tabsA.length === 3 && (await h.browser.pages()).length === pagesBefore, `double-click on the current tab changes nothing: ${JSON.stringify(tabsA)} ${page.url()}`);
  await (await page.$('#fe-tabs .fe-tab:nth-child(2)')).click({ button: 'middle' });
  await page.waitForFunction(keptCount(2), { timeout: 3_000 }).catch(() => null);
  tabsA = await tabLabels(page);
  check(tabsA.join('|') === '*readme.md|nested' && page.url().endsWith('/nested/') && (await h.browser.pages()).length === pagesBefore, `middle click closes a kept tab, URL unchanged, no Chrome tab: ${JSON.stringify(tabsA)}`);

  await page.keyboard.press('w');
  await page.waitForFunction(() => !location.pathname.endsWith('/nested/'), { timeout: 5_000 }).catch(() => null);
  await page.waitForSelector('#fe');
  tabsA = await tabLabels(page);
  check(page.url().endsWith('/readme.md') && tabsA.length === 1 && await barIsActiveTab(page), `w closes the tab and navigates to its neighbour: ${JSON.stringify(tabsA)} ${page.url()}`);
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.keyboard.press('T')]);
  await page.waitForSelector('#fe');
  await page.waitForFunction(keptCount(2), { timeout: 3_000 }).catch(() => null);
  tabsA = await tabLabels(page);
  check(tabsA.join('|') === '*readme.md|nested' && page.url().endsWith('/nested/'), `shift-T reopens the last closed tab at its place and goes there, as Chrome does: ${JSON.stringify(tabsA)} ${page.url()}`);
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe');

  const pageB = await h.open(h.fixture + '/nested');
  await pageB.keyboard.press('m');
  await pageB.goto('file://' + h.fixture + '/nested/deeper/', { waitUntil: 'load' });
  await pageB.waitForSelector('#fe');
  await pageB.keyboard.press('m');
  await pageB.waitForFunction(keptCount(2), { timeout: 3_000 }).catch(() => null);
  await pageB.close();
  // A fresh Chrome tab never takes another tab's strip on its own.
  const pageC = await h.open(h.fixture + '/nested/deeper');
  await new Promise(r => setTimeout(r, 1500));
  const fresh = await tabLabels(pageC);
  check(fresh.length === 1 && fresh[0] === '~deeper', `a fresh Chrome tab starts with only its own page: ${JSON.stringify(fresh)}`);
  // The closed tab's set is offered under Recent, and a click brings it in.
  const setRow = (await pageC.waitForFunction(() => [...document.querySelectorAll('#fe-rc-sets .fe-rc-set')].find(b => /nested, deeper/.test(b.textContent)), { timeout: 8_000 }).catch(() => null))?.asElement() ?? null;
  const rowText = setRow ? await setRow.evaluate(e => e.textContent) : '';
  check(!!setRow && /2 tabs: nested, deeper/.test(rowText), `Recent offers the closed tab's set: ${JSON.stringify(rowText)}`);
  if (setRow) { await pageC.click('#fe-rail-history'); await shot(pageC, 'recent-closed-set'); await setRow.click(); }
  await pageC.waitForFunction(keptCount(2), { timeout: 5_000 }).catch(() => null);
  const restored = { tabs: await tabLabels(pageC), toast: await pageC.$eval('#fe-toast', el => el.textContent), bar: await barIsActiveTab(pageC), rowGone: !(await pageC.evaluate(() => [...document.querySelectorAll('#fe-rc-sets .fe-rc-set')].some(b => /nested, deeper/.test(b.textContent)))) };
  check(restored.tabs.join('|') === 'nested|deeper' && /Restored 2 tabs/.test(restored.toast) && restored.bar && restored.rowGone, `clicking it adds the set's tabs: ${JSON.stringify(restored)}`);
  await shot(pageC, 'tabs-restored');
  await pageC.click('#fe-toast .fe-toast-act');
  await pageC.waitForFunction(keptCount(0), { timeout: 3_000 }).catch(() => null);
  const undone = await tabLabels(pageC);
  check(undone.length === 1 && undone[0] === '~deeper', `undo drops the restored strip: ${JSON.stringify(undone)}`);
  await pageC.close();
  await page.bringToFront();

  // Find: text inside files, held until re-run, saved as a view, reopened by hash.
  const rowNames = () => page.$$eval('#fe-tbody tr[data-idx]:not(.par) .fe-nm', els => els.map(e => e.textContent));
  await page.click('#fe-filter-btn');
  await page.click('#fe-find-text');
  await page.type('#fe-find-text', 'second');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => /^\d+ matching files? of \d+ scanned/.test(document.getElementById('fe-find-status').textContent), { timeout: 10_000 }).catch(() => null);
  let found = { status: await page.$eval('#fe-find-status', el => el.textContent), rows: await rowNames(), count: await page.$eval('#fe-count', el => el.textContent) };
  check(found.rows.join() === 'notes.txt' && /^1 matching file of \d+ scanned$/.test(found.status) && /1 file containing "second"/.test(found.count), `text search narrows to the file containing it: ${JSON.stringify(found)}`);
  await page.click('#fe-find-save');
  const viewRow = await page.$eval('#fe-sv-list .fe-pl-item.fe-view .fe-pl-label', el => el.textContent).catch(() => null);
  check(viewRow === '"second"', `saved view row appears in Saved: ${viewRow}`);
  await page.click('#fe-rail-saved');   // the lens is shared, and another tab left History open
  await shot(page, 'find-saved-view');
  await page.click('#fe-find-text');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.querySelectorAll('#fe-tbody tr[data-idx]').length === 9, { timeout: 3_000 }).catch(() => null);
  check((await rowNames()).length === 8, 'Escape in the text field clears the held results');
  await page.click('#fe-sv-list .fe-pl-item.fe-view .fe-si-link');
  await page.waitForFunction(() => /^\d+ matching files? of \d+ scanned/.test(document.getElementById('fe-find-status').textContent) && document.querySelectorAll('#fe-tbody tr[data-idx]').length === 2, { timeout: 10_000 }).catch(() => null);
  found = { hash: await page.evaluate(() => location.hash.slice(0, 6)), rows: await rowNames() };
  check(found.hash === '#find=' && found.rows.join() === 'notes.txt', `saved view reopens through the hash: ${JSON.stringify(found)}`);
  await page.evaluate(() => { history.replaceState(null, '', location.pathname); });
  await page.click('#fe-find-text');
  await page.keyboard.press('Escape');
  await page.click('#fe-deep-btn');
  await page.waitForFunction(() => /items in \d+ folders/.test(document.getElementById('fe-count').textContent), { timeout: 10_000 }).catch(() => null);
  await page.click('#fe-find-text');
  await page.type('#fe-find-text', 'deep');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => /^\d+ matching files? of \d+ scanned/.test(document.getElementById('fe-find-status').textContent), { timeout: 10_000 }).catch(() => null);
  found = { rows: await rowNames(), status: await page.$eval('#fe-find-status', el => el.textContent) };
  check(found.rows.join() === 'nested/deeper/deepest.md', `deep text search reaches subfolders: ${JSON.stringify(found)}`);
  await page.click('#fe-find-text');
  await page.keyboard.press('Escape');
  await page.click('#fe-deep-btn');
  await page.click('#fe-filter-btn');

  // Deep search: the crawl adds subfolder entries with relative names.
  await page.click('#fe-deep-btn');
  await page.waitForFunction(() => /items in \d+ folders/.test(document.getElementById('fe-count').textContent), { timeout: 10_000 }).catch(() => null);
  const deepCount = await page.$eval('#fe-count', el => el.textContent);
  check(/^11 of 11 items in 3 folders$/.test(deepCount), `deep crawl status "${deepCount}"`);
  await page.type('#fe-search', 'deep');
  const deepRows = await page.$$eval('#fe-tbody tr[data-idx]:not(.par) .fe-nm', els => els.map(e => e.textContent));
  check(deepRows.length === 2 && deepRows.includes('nested/deeper/deepest.md') && deepRows.includes('nested/deeper'),
    `deep filter rows: ${JSON.stringify(deepRows)}`);
  await shot(page, 'deep-search');
  await (await page.$('#fe-tbody tr[data-idx]:has(a[href$="deepest.md"]) td.c-nm')).click();
  await page.keyboard.press('Space');
  await page.waitForSelector('#fe-ql-body h1', { timeout: 5_000 }).catch(() => null);
  const deepH1 = await page.$eval('#fe-ql-body h1', el => el.textContent).catch(() => null);
  check(deepH1 === 'deep', `deep result previews: h1 "${deepH1}"`);
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.getElementById('fe-qlook')?.style.display !== 'flex', { timeout: 3_000 }).catch(() => null);
  await page.click('#fe-deep-btn');
  await page.$eval('#fe-search', el => { el.value = ''; el.dispatchEvent(new Event('input')); });
  await page.waitForFunction(() => document.querySelectorAll('#fe-tbody tr[data-idx]').length === 9, { timeout: 5_000 }).catch(() => null);
  const shallowRows = await page.$$eval('#fe-tbody tr[data-idx]', els => els.length);
  check(shallowRows === 9, `deep off restores ${shallowRows} rows`);

  // Tile views: no stretch under icons; the page background follows the theme.
  await page.keyboard.press('Escape');
  await page.evaluate(() => document.querySelector('#fe-view-group [data-v="icons"]').click());
  const tileRows = await page.$$eval('#fe-tiles .fe-tile', all => {
    const els = all.filter(e => e.offsetHeight > 0);   // hidden dotfile tiles are display:none
    const tops = [...new Set(els.map(e => e.offsetTop))];
    const hs = els.map(e => e.offsetHeight);
    return { rows: tops.length, maxH: Math.max(...hs), minH: Math.min(...hs) };
  });
  check(tileRows.maxH - tileRows.minH <= 40, `icon tiles keep their own height (rows=${tileRows.rows}, heights ${tileRows.minH}-${tileRows.maxH})`);
  await shot(page, 'view-icons');
  await page.evaluate(() => document.querySelector('#fe-view-group [data-v="tiles"]').click());
  await shot(page, 'view-tiles');

  // Many long names: rows stay one tile tall with a tight gap, names clamp
  // to two lines, in both tile views at 1400 and 1735 wide.
  const many = join(h.fixture, 'many');
  mkdirSync(many, { recursive: true });
  for (let i = 0; i < 25; i++) writeFileSync(join(many, `a-rather-long-file-name-number-${i}-${'x'.repeat(i % 5 * 6)}.txt`), 'x');
  await page.goto('file://' + many + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  for (const view of ['tiles', 'icons']) {
    for (const width of [1400, 1735]) {
      await page.setViewport({ width, height: 900 });
      await page.evaluate(v => document.querySelector(`#fe-view-group [data-v="${v}"]`).click(), view);
      const m = await page.$$eval('#fe-tiles .fe-tile', all => {
        const els = all.filter(e => e.offsetHeight > 0);
        const tops = [...new Set(els.map(e => e.offsetTop))].sort((a, b) => a - b);
        const nm = els.map(e => e.querySelector('.fe-tile-nm').offsetHeight);
        return { rows: tops.length, pitch: tops[1] - tops[0], tileH: Math.max(...els.map(e => e.offsetHeight)), nameH: Math.max(...nm), lineH: parseFloat(getComputedStyle(els[0].querySelector('.fe-tile-nm')).lineHeight) };
      });
      check(m.pitch - m.tileH <= 6 && m.nameH <= m.lineH * 2 + 1, `${view} at ${width}: ${m.rows} rows, pitch ${m.pitch} for tiles ${m.tileH} tall, names ≤ 2 lines (${m.nameH})`);
      await shot(page, `view-${view}-${width}`);
    }
  }
  await page.setViewport({ width: 1400, height: 900 });
  // Per-tab listing scroll memory, then strip overflow with twenty background tabs.
  await page.evaluate(() => document.querySelector('#fe-view-group [data-v="details"]').click());
  await page.evaluate(() => { document.getElementById('fe-scroll').scrollTop = 60; });
  await new Promise(r => setTimeout(r, 100));
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  await page.goto('file://' + many + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  const scrollBack = await page.evaluate(() => document.getElementById('fe-scroll').scrollTop);
  check(scrollBack === 60, `a folder tab remembers its listing scroll: ${scrollBack}`);
  await page.keyboard.down('Alt');
  for (let i = 2; i <= 21; i++) await page.click(`#fe-tbody tr[data-idx]:nth-child(${i}) td.c-nm`);
  await page.keyboard.up('Alt');
  await page.waitForFunction(() => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length === 20, { timeout: 5_000 }).catch(() => null);
  const overflow = await page.evaluate(() => {
    const strip = document.getElementById('fe-tabs').getBoundingClientRect();
    const on = document.querySelector('#fe-tabs .fe-tab.on').getBoundingClientRect();
    return { kept: document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length, shown: document.querySelectorAll('#fe-tabs .fe-tab').length, activeVisible: on.left >= strip.left && on.right <= strip.right, scrolls: document.getElementById('fe-tabs').scrollWidth > document.getElementById('fe-tabs').clientWidth, list: !document.getElementById('fe-tab-list').hidden };
  });
  await page.click('#fe-tab-list');
  const listed = await page.$$eval('.fe-tab-menu .fe-ctx-item[data-go]', els => els.length);
  await page.keyboard.press('Escape');
  check(overflow.kept >= 20 && overflow.activeVisible && overflow.scrolls && overflow.list && listed === overflow.shown, `twenty tabs overflow: strip scrolls, active tab visible, list menu names every tab in the strip: ${JSON.stringify({ ...overflow, listed })}`);
  for (let i = 0; i < 30; i++) {
    const t = await page.$('#fe-tabs .fe-tab[data-id]:not(.on):not(.pinned)');
    if (!t) break;
    const n = await page.$$eval('#fe-tabs .fe-tab:not(.temp)', els => els.length);
    await t.click({ button: 'middle' });
    await page.waitForFunction(m => document.querySelectorAll('#fe-tabs .fe-tab:not(.temp)').length < m, { timeout: 3_000 }, n).catch(() => null);
  }
  await page.goto('file://' + h.fixture + '/', { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  await page.evaluate(() => document.querySelector('#fe-view-group [data-v="tiles"]').click());
  const htmlBg = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
  const feBg = await page.$eval('#fe', el => getComputedStyle(el).backgroundColor);
  check(htmlBg === feBg, `html background matches the theme (${htmlBg} vs ${feBg})`);
  await page.evaluate(() => document.querySelector('#fe-view-group [data-v="details"]').click());

  // Sort + view persist across a folder change and a reload.
  await page.click('th[data-sort="size"]');
  await page.click('th[data-sort="size"]');
  await page.click('#fe-view-group [data-v="tiles"]');
  const readState = () => page.evaluate(() => ({
    view: document.getElementById('fe').dataset.view,
    sorted: document.querySelector('th.sorted')?.dataset.sort,
    arrow: document.querySelector('th.sorted .si')?.textContent,
    first: document.querySelector('#fe-tbody tr[data-idx]:not(:first-child) a')?.textContent.trim(),
  }));
  let st = await readState();
  check(st.sorted === 'size' && st.arrow === '↓' && st.view === 'tiles', `set size desc + tiles: ${JSON.stringify(st)}`);

  await page.goto('file://' + h.fixture + '/nested/', { waitUntil: 'load' });
  await page.waitForSelector('#fe');
  st = await readState();
  check(st.sorted === 'size' && st.arrow === '↓' && st.view === 'tiles', `after dir change: ${JSON.stringify(st)}`);

  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');
  st = await readState();
  check(st.sorted === 'size' && st.arrow === '↓' && st.view === 'tiles', `after reload: ${JSON.stringify(st)}`);
  await shot(page, 'persisted-sort-view');

  // Reloading the extension orphans this page's content script. The preview
  // must say so and offer a refresh instead of a bare "Could not read file".
  await page.click('#fe-view-group [data-v="details"]');
  // The MV3 worker sleeps after 30 s idle; a runtime message wakes it.
  await page.click('#fe-term-btn');
  await new Promise(r => setTimeout(r, 500));
  const sw = await h.browser.waitForTarget(t => t.type() === 'service_worker', { timeout: 15_000 });
  const worker = await sw.worker();
  await worker.evaluate(() => chrome.runtime.reload());
  await new Promise(r => setTimeout(r, 1000));
  const innerRow = await page.$('#fe-tbody tr[data-idx]:has(a[href$="inner.txt"]) td.c-nm');
  await innerRow.click();
  await page.keyboard.press('Space');
  await page.waitForSelector('.fe-ql-retry', { timeout: 5_000 }).catch(() => null);
  const staleMsg = await page.$eval('#fe-ql-body .fe-ql-note', el => el.textContent).catch(() => null);
  const staleBtn = await page.$eval('.fe-ql-retry', el => el.textContent).catch(() => null);
  check(/reloaded/.test(staleMsg || '') && staleBtn === 'Refresh page', `stale context explained: "${staleMsg}" [${staleBtn}]`);
  await shot(page, 'preview-stale-context');


} finally {
  await h.close();
}

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed`);
  process.exit(1);
}
console.log('\nall checks passed');
