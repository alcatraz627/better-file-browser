// The page panel: Lights' mode for this site and the list of this page's marks,
// opened from the toolbar button, the right-click menu or Alt+Shift+K. Its find
// box is a page of the extension in a frame (panel-search.ts), so the site never
// sees what is searched or found.

import { siteKeys, type SiteKey } from './site-keys';
import { LIGHTS_MODES, lightsState, onLightsChange, setLightsMode, toggleLights, type LightsMode } from './site-lights';
import { MODE_LABEL, MODE_TIP } from './site-lights-settings';
import { allPages, deleteMark, isFound, marksMarkdown, onMarksChange, pageMarks, reveal, startPinDrop, commentOnSelection } from './site-marks';
import { ICON, esc, hint, isDark, onEsc, overlay, syncTheme, when } from './site-tools-overlay';
import { formSize, speakToForm } from './site-say';

let panel: HTMLElement | null = null;
let showAll = false;
let keys: SiteKey[] = [];
/** Read the keys again: they may have been changed in another tab while this panel was open. */
const readKeys = () => { void siteKeys().then(k => { if (JSON.stringify(k) !== JSON.stringify(keys)) { keys = k; void render(); } }); };
let unsub: (() => void)[] = [];


export function togglePanel() {
  if (panel) closePanel(); else openPanel();
}

/** The find box's frame grows with its results, up to a share of the window. */
export function sizeFind(h: number): void {
  const f = panel?.querySelector<HTMLIFrameElement>('.find iframe');
  if (f && Number.isFinite(h)) f.style.height = `${Math.max(40, Math.min(h, 340, innerHeight * 0.45))}px`;
}

export function closePanel() {
  panel?.remove();
  panel = null;
  for (const u of unsub) u();
  unsub = [];
}

function leave(e: KeyboardEvent) {
  if (!panel) return;
  if (panel.ownerDocument && overlay().querySelector('.card, .veil')) return;
  e.stopPropagation();
  closePanel();
}

function openPanel() {
  panel = document.createElement('aside');
  panel.className = 'panel';
  panel.setAttribute('aria-label', 'bfb page tools');
  overlay().append(panel);
  // The header and the find box are drawn once, so typing in the find box never loses its place when the rest redraws.
  panel.innerHTML = `
    <header><h2 title="${esc(location.hostname)}">${esc(location.hostname)}</h2>
      <button class="icon-btn" data-act="home" title="Open bfb Home" aria-label="Home">${ICON.home}</button>
      <button class="icon-btn" data-act="settings" title="All dark mode and marks settings" aria-label="Settings">${ICON.gear}</button>
      <button class="icon-btn" data-act="close" title="Close (Esc)" aria-label="Close">${ICON.close}</button></header>
    <section class="find"><iframe title="Find a doc" height="48" src="${chrome.runtime.getURL('panel-search.html')}?dark=${isDark() ? 1 : 0}"></iframe></section>
    <div class="rest"></div>`;
  const frame = panel.querySelector('iframe')!;
  unsub.push(onLightsChange(() => { syncTheme(); frame.contentWindow?.postMessage({ bfbDark: isDark() }, '*'); render(); }), onMarksChange(render));
  readKeys();
  addEventListener('focus', readKeys);
  unsub.push(() => removeEventListener('focus', readKeys));
  unsub.push(onEsc(leave));
  panel.addEventListener('keydown', e => {
    e.stopPropagation();
    const row = (e.target as Element).closest<HTMLElement>('.list .open');
    if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); row.click(); }
  });
  panel.addEventListener('click', onClick);
  void render();
}

async function render() {
  if (!panel) return;
  const s = lightsState();
  const marks = pageMarks();
  const seg = LIGHTS_MODES.map(m => `<button data-mode="${m}" aria-pressed="${s.mode === m}" title="${MODE_TIP[m]}">${MODE_LABEL[m]}</button>`).join('');
  const applied = s.mode === 'auto' && s.applied !== 'off' ? ` Using ${MODE_LABEL[s.applied]}.` : '';
  const rows = marks.map(m => `<li data-id="${m.id}">${m.kind === 'pin' ? ICON.pin : ICON.comment}
      <div class="text open" role="button" tabindex="0" title="Show on the page">${m.quote ? `<div class="q">“${esc(m.quote.exact.slice(0, 120))}”</div>` : ''}
      <div class="n">${m.note ? esc(m.note) : `<i>${m.kind === 'pin' ? 'Pin' : 'Comment'} with no note</i>`}</div>
      ${isFound(m) ? '' : '<div class="lost">Those words are not on the page now</div>'}</div>
      <button class="icon-btn danger" data-del="${m.id}" title="Delete" aria-label="Delete">${ICON.trash}</button></li>`).join('');
  let pages = '';
  if (showAll) {
    const list = await allPages();
    pages = list.length
      ? `<ul class="list">${list.map(p => `<li><a href="${esc(p.key)}" target="_blank" rel="noopener" class="text"><div class="n">${esc(p.title)}</div><div class="q">${p.count} mark${p.count === 1 ? '' : 's'} · ${when(p.updated)} · ${esc(new URL(p.key).hostname)}</div></a></li>`).join('')}</ul>`
      : '<p class="empty">No marks on any page yet.</p>';
  }
  const markKeys = keys.find(k => k.id === 'mark')?.keys;
  const press = markKeys ? ` (${markKeys})` : '';
  const sayKeys = keys.find(k => k.id === 'speak')?.keys, fields = formSize();
  const rest = panel?.querySelector('.rest');
  if (!rest) return;
  rest.innerHTML = `
    <section>
      <h3>${ICON.moon}Dark mode</h3>
      <div class="seg" role="group" aria-label="Dark mode for this site">${seg}</div>
      <p class="note">${esc(s.note || (s.mode === 'off' ? 'This site shows as it is.' : ''))}${applied}</p>
      <div class="actions" style="margin-top:8px">
        <button class="btn" data-act="default" title="Sites you have not set yourself will use ${MODE_LABEL[s.mode]}" ${s.fromDefault ? 'disabled' : ''}>${ICON.globe}Use on every site</button>
      </div>
      ${s.fromDefault ? `<p class="note">${s.mode === 'off' ? 'Off' : MODE_LABEL[s.mode]} is the default for sites you have not set.</p>` : ''}
    </section>
    <div class="scroll">
      ${fields ? `<section>
        <h3>${ICON.edit}Form on this page</h3>
        <div class="actions"><button class="btn" data-act="speak" title="Say what goes in its ${fields} field${fields === 1 ? '' : 's'}${sayKeys ? ` (${sayKeys})` : ''}">${ICON.mic}Speak</button></div>
      </section>` : ''}
      <section>
        <h3>${ICON.comment}Marks on this page</h3>
        <div class="actions">
          <button class="btn" data-act="pin" title="Drop a pin, then write a note${press}">${ICON.pin}Pin</button>
          <button class="btn" data-act="comment" title="Comment on the selected words${press}">${ICON.comment}Comment</button>
          <button class="btn" data-act="copy" title="Copy this page's marks as Markdown" ${marks.length ? '' : 'disabled'}>${ICON.copy}Copy</button>
        </div>
        ${marks.length ? `<ul class="list">${rows}</ul>` : '<p class="empty">Select words and press Comment, or drop a Pin anywhere.</p>'}
      </section>
      ${keys.length ? `<section class="keys">
        <h3>${ICON.keys}Keys<button class="icon-btn" data-act="keys" title="Change keys in Chrome" aria-label="Change keys in Chrome">${ICON.edit}</button></h3>
        <ul class="list">${keys.map(k => `<li><button class="key-row" data-key="${k.id}" title="${k.id === 'panel' ? 'Close' : 'Do it now'}"><span>${esc(k.label)}</span>${k.keys ? `<kbd>${esc(k.keys)}</kbd>` : '<span class="q">Not set</span>'}</button></li>`).join('')}</ul>
      </section>` : ''}
      <section>
        <h3>${ICON.globe}All pages</h3>
        <button class="btn" data-act="all" aria-expanded="${showAll}">${showAll ? 'Hide' : 'Show'} pages with marks</button>
        ${pages}
      </section>
    </div>`;
}

// The selection is read on pointerdown, before the click moves focus and clears it.
let heldSelection: Range | null = null;
addEventListener('pointerdown', () => {
  const sel = getSelection();
  heldSelection = sel && !sel.isCollapsed && sel.rangeCount ? sel.getRangeAt(0).cloneRange() : null;
}, true);

const giveSelectionBack = () => { if (heldSelection) { const sel = getSelection()!; sel.removeAllRanges(); sel.addRange(heldSelection); } };
// What the mark key does: words selected make a comment, otherwise a pin is dropped.
const commentOrPin = () => { giveSelectionBack(); if (heldSelection) commentOnSelection(); else startPinDrop(); };

// The page can reach these buttons and click them itself, and only a person may start the microphone.
const speak = (e: Event) => { if (!e.isTrusted) return; closePanel(); speakToForm(); };

async function onClick(e: Event) {
  const t = e.target as HTMLElement;
  const btn = t.closest<HTMLElement>('button, input, li');
  if (!btn) return;
  if (btn.dataset.mode) { await setLightsMode(btn.dataset.mode as LightsMode, 'site'); return; }
  if (btn.dataset.del) {
    e.stopPropagation();
    const m = pageMarks().find(x => x.id === btn.dataset.del);
    if (m) deleteMark(m);
    return;
  }
  if (btn.dataset.key) {
    if (btn.dataset.key === 'lights-toggle') void toggleLights();
    else if (btn.dataset.key === 'panel') closePanel();
    else if (btn.dataset.key === 'speak') speak(e);
    else commentOrPin();
    return;
  }
  switch (btn.dataset.act) {
    case 'close': closePanel(); return;
    case 'home': void chrome.runtime.sendMessage({ type: 'bfb-open-home' }); return;
    case 'settings': void chrome.runtime.sendMessage({ type: 'bfb-open-settings', tab: 'web' }); return;
    case 'default': await setLightsMode(lightsState().mode, 'default'); return;
    case 'speak': speak(e); return;
    case 'pin': startPinDrop(); return;
    case 'comment': giveSelectionBack(); commentOnSelection(); return;
    case 'keys': void chrome.runtime.sendMessage({ type: 'bfb-open-shortcuts' }); return;
    case 'copy':
      await navigator.clipboard.writeText(marksMarkdown()).then(() => hint('Copied as Markdown'), () => hint('Could not copy'));
      return;
    case 'all': showAll = !showAll; void render(); return;
  }
  if (btn.tagName === 'LI' && btn.dataset.id) {
    const m = pageMarks().find(x => x.id === btn.dataset.id);
    if (m) reveal(m);
  }
}
