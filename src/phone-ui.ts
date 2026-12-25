// bfb's layout on a phone. Only the phone build loads this; it dresses the
// same app the extension runs rather than drawing its own. On a narrow screen
// the lens rail becomes a bar along the bottom, each lens opens as a sheet
// above it, menus (a row's "…", the crumb menu) rise as sheets with a dimmed
// page behind, and buttons that need the Mac itself (terminal, open in an app)
// step aside. Taps stay at least 44px, but padding is kept tight so a screen
// still shows a useful amount of the folder.
import { runCommand } from './commands';
import { closeLayer, sheetsWhile } from './layer';
import { backCloses, mayCover, type Cover } from './back-steps';
import { UI_ICON } from './control-icons';
import { PHONE_CSS } from './css/phone';
import { floatingBar, folderTitle, nameTabs, segment, tabOf, topBar } from './phone-nav';
import { fitScreen, NARROW } from './screen-fit';
import { notes } from './notes';
import { archivedPref } from './dp-lens';
import { forMe } from './docs-lens';
import { openPages } from './home-model';
import { closePreview } from './preview';
import { phoneViewer } from './phone-viewer';

const SHEETS = '#fe-ctx,.fe-ctx,#fe-crumb-menu,.fe-pmenu';


const narrow = () => matchMedia(NARROW).matches;

// The open pages: a count on the top bar that opens the tab strip as a sheet.
function pages(open: boolean): void {
  document.getElementById('fe-tabbar')?.classList.toggle('bfb-pages-open', open);
  document.querySelector('.fe-drawer-scrim')?.classList.toggle('on', open || isOpen());
  mayCover();
}

function addPagesButton(): void {
  const bar = document.getElementById('fe-bar'), tabs = document.getElementById('fe-tabs');
  if (!bar || !tabs) return;
  const btn = document.createElement('button');
  btn.id = 'bfb-pages-btn';
  btn.className = 'btn';
  btn.type = 'button';
  const count = document.createElement('span');
  btn.append(count);
  const update = () => {
    const n = tabs.querySelectorAll('.fe-tab').length;
    count.textContent = String(n);
    btn.title = btn.ariaLabel = `${n} open page${n === 1 ? '' : 's'}`;
  };
  update();
  new MutationObserver(update).observe(tabs, { childList: true });
  btn.addEventListener('click', () => { drawer(false); pages(!document.getElementById('fe-tabbar')!.classList.contains('bfb-pages-open')); });
  (document.getElementById('fe-phone-btn') ?? bar.lastElementChild)?.before(btn);
}
const isOpen = () => !!document.getElementById('fe-side')?.classList.contains('fe-drawer-open');

function drawer(open: boolean): void {
  const side = document.getElementById('fe-side');
  if (!side) return;
  side.classList.toggle('fe-drawer-open', open);
  document.querySelector('.fe-drawer-scrim')?.classList.toggle('on', open);
  mayCover();
  // The bar lights the tab whose sheet is up, and Files while none is: the page behind is a folder.
  const on = document.querySelector<HTMLElement>('#fe-rail .fe-rail-btn.on')?.dataset.lens ?? '', here = open ? tabOf(on) : 'places';
  for (const b of document.querySelectorAll<HTMLElement>('#fe-rail .fe-rail-btn')) b.classList.toggle('fe-lit', b.dataset.lens === here);
}

// Everything that Back closes before it leaves a folder or a file.
const pagesOpen = () => !!document.getElementById('fe-tabbar')?.classList.contains('bfb-pages-open');
const shows = (sel: string) => !!document.querySelector<HTMLElement>(sel)?.checkVisibility();
const press = (sel: string) => document.querySelector<HTMLElement>(sel)?.click();
/** A box with words in it: Back takes them out, as Esc does. */
const typed = (sel: string, over: number): Cover => ({
  over, open: () => !!document.querySelector<HTMLInputElement>(sel)?.value,
  close: () => { const b = document.querySelector<HTMLInputElement>(sel)!; b.value = ''; b.dispatchEvent(new Event('input', { bubbles: true })); b.blur(); },
});
const COVERS: Cover[] = [
  { over: 90, open: () => shows('#fe-qlook:not(.gal)'), close: closePreview },
  { over: 80, open: pagesOpen, close: () => pages(false) },
  { over: 70, open: isOpen, close: () => drawer(false) },
  { over: 60, open: () => shows('#fe-toc-rail.peek'), close: () => press(document.getElementById('fe-toc-rail')!.dataset.tab === 'cm' ? '#fe-fp-cm' : '#fe-fp-toc') },
  { over: 50, open: () => shows('#fe.fe-file-editing #fe-fe'), close: () => press('#fe-fe-bar [data-act="done"]') },
  { over: 40, open: () => shows('#fe.fe-selecting'), close: () => runCommand('select-mode') },
  { over: 30, open: () => document.getElementById('fe-filter-btn')?.classList.contains('on') === true && shows('#fe-filter-bar'), close: () => press('#fe-filter-btn') },
  { over: 30, open: () => document.getElementById('fe-sg-btn')?.getAttribute('aria-expanded') === 'true', close: () => press('#fe-sg-btn') },
  typed('#fe-search', 20), { over: 20, open: () => shows('#bfb-find-done'), close: () => press('#bfb-find-done') },
];

// On a narrow screen the rail (the bottom bar) and the tab strip (a sheet) sit
// directly in the page, because the sidebar and the main pane each pin fixed
// children to themselves. A wide screen puts them back where they came from.
function placeRail(): void {
  const fe = document.getElementById('fe'), side = document.getElementById('fe-side'), main = document.getElementById('fe-main');
  const rail = document.getElementById('fe-rail'), tabbar = document.getElementById('fe-tabbar');
  if (!fe || !side || !main || !rail || !tabbar) return;
  if (narrow()) { if (rail.parentElement !== fe) fe.append(rail, tabbar); return; }
  if (rail.parentElement === fe) { side.prepend(rail); main.prepend(tabbar); drawer(false); pages(false); }
}

// A swipe down that starts near the top of a sheet closes it.
function swipeToClose(sel: string, close: (el: HTMLElement) => void): void {
  let y0 = -1, target: HTMLElement | null = null;
  document.addEventListener('touchstart', e => {
    target = (e.target as HTMLElement).closest<HTMLElement>(sel);
    const t = e.touches[0];
    y0 = target && target.scrollTop <= 0 && t.clientY - target.getBoundingClientRect().top < 56 ? t.clientY : -1;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (target && y0 >= 0 && e.changedTouches[0].clientY - y0 > 56) close(target);
    y0 = -1; target = null;
  }, { passive: true });
}

// Reorder mode for Saved and Notes: dragging a row fights the list's scroll on
// glass, so a Reorder button gives each row an up and a down arrow instead.
// They run the same move the keyboard's ⌥↑ and ⌥↓ make on the focused row.
const MOVABLE = '.fe-pl-item, .fe-nt-item[draggable="true"]';
function reorderMode(): void {
  const side = document.getElementById('fe-side');
  if (!side) return;
  const arrows = '<span class="bfb-mv"><button type="button" class="btn" data-icon data-size="sm" data-mv="-1" aria-label="Move up">↑</button><button type="button" class="btn" data-icon data-size="sm" data-mv="1" aria-label="Move down">↓</button></span>';
  const dress = () => { if (side.classList.contains('bfb-reorder')) side.querySelectorAll<HTMLElement>(MOVABLE).forEach(r => { if (!r.querySelector(':scope > .bfb-mv')) r.insertAdjacentHTML('beforeend', arrows); }); };
  for (const tools of side.querySelectorAll<HTMLElement>('#fe-lens-saved .fe-lens-tools, #fe-lens-notes .fe-lens-tools')) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn bfb-reorder-btn';
    b.textContent = 'Reorder';
    b.title = 'Move rows up and down';
    tools.prepend(b);
  }
  side.addEventListener('click', e => {
    const t = e.target as HTMLElement;
    if (t.closest('.bfb-reorder-btn')) {
      const on = side.classList.toggle('bfb-reorder');
      side.querySelectorAll('.bfb-reorder-btn').forEach(x => { x.classList.toggle('on', on); x.textContent = on ? 'Done' : 'Reorder'; });
      if (on) dress(); else side.querySelectorAll('.bfb-mv').forEach(x => x.remove());
      return;
    }
    const mv = t.closest<HTMLElement>('[data-mv]');
    if (!mv) return;
    e.preventDefault(); e.stopPropagation();
    const row = mv.closest<HTMLElement>(MOVABLE);
    row?.querySelector<HTMLElement>('.fe-si-link')?.focus({ preventScroll: true });
    runCommand('side-reorder', mv.dataset.mv === '-1' ? '⌥↑' : '⌥↓');
  }, true);
  // A move redraws the list, so the arrows go back on whatever rows it drew.
  new MutationObserver(dress).observe(side, { childList: true, subtree: true });
}

// The Waiting tab's badge counts what waits on you: decision pages to answer,
// and documents with open comments that mention you.
function waitingCount(): void {
  const dec = document.getElementById('fe-rail-decisions');
  if (!dec) return;
  const badge = document.createElement('span');
  badge.id = 'bfb-inbox-n';
  badge.className = 'badge';
  badge.dataset.tone = 'solid';
  badge.dataset.size = 'sm';
  badge.hidden = true;
  dec.append(badge);
  // A list that cannot be read leaves the last count standing, rather than none.
  const count = () => Promise.all([notes.dpPages(), notes.docsIndex().catch(() => [])]).then(([pages, docs]) => {
    const n = openPages(pages, new Set(archivedPref.get())).filter(r => r.state === 'waiting').length + docs.filter(d => d.open > 0 && forMe(d)).length;
    badge.textContent = String(n);
    badge.hidden = !n;
    badge.title = `${n} waiting on you`;
  }, () => {});
  void count();
  setInterval(() => { if (!document.hidden && narrow()) void count(); }, 60_000);
}

// Select mode: a button in the folder's controls turns it on, and a bar over
// the bottom bar shows how many rows are picked, with All, Copy paths and Done.
// The listing owns the selection; this only drives its named commands.
function selectMode(): void {
  const tools = document.getElementById('fe-tb-right'), fe = document.getElementById('fe');
  if (!tools || !fe) return;
  const btn = document.createElement('button');
  btn.id = 'bfb-select-btn';
  btn.type = 'button';
  btn.className = 'btn';
  btn.textContent = 'Select';
  btn.title = 'Pick several files with taps';
  btn.addEventListener('click', () => runCommand('select-mode'));
  tools.querySelector('.fe-tb-box')?.after(btn);
  const bar = document.createElement('div');
  bar.id = 'bfb-select-bar';
  bar.setAttribute('role', 'toolbar');
  bar.setAttribute('aria-label', 'Selection');
  bar.innerHTML = '<span id="bfb-select-n"></span><button type="button" class="btn" data-sel="select-shown">' + `${UI_ICON.list}All</button>`
    + '<button type="button" class="btn" data-sel="copy-paths">' + `${UI_ICON.copy}Copy paths</button>`
    + '<button type="button" class="btn" data-variant="solid" data-sel="select-mode">' + `${UI_ICON.check}Done</button>`;
  bar.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-sel]');
    if (b) runCommand(b.dataset.sel!);
  });
  fe.append(bar);
  document.addEventListener('bfb-selection', e => {
    const n = (e as CustomEvent<number>).detail, on = fe.classList.contains('fe-selecting');
    bar.classList.toggle('on', on);
    btn.classList.toggle('on', on);
    bar.querySelector('#bfb-select-n')!.textContent = n ? `${n} picked` : 'Tap files to pick them';
    bar.querySelector<HTMLButtonElement>('[data-sel="copy-paths"]')!.disabled = !n;
  });
}

// The note editor draws its text box beside its rendered view; on a phone a
// Write | Preview switch above them shows one at a time. Each editor opening
// builds a fresh pair, so the switch is added whenever one appears.
function noteEditorSwitch(): void {
  const add = () => {
    const ed = document.querySelector<HTMLElement>('.fe-ed');
    if (!ed || document.getElementById('bfb-ed-switch')) return;
    const sw = segment('bfb-ed-switch', [{ value: 'write', label: 'Write' }, { value: 'preview', label: 'Preview' }], 'View');
    sw.value = 'write';
    sw.addEventListener('change', () => {
      const preview = sw.value === 'preview';
      ed.classList.toggle('bfb-ed-preview', preview);
      if (!preview) ed.querySelector<HTMLTextAreaElement>('#fe-ed-src')?.focus({ preventScroll: true });
    });
    ed.before(sw);
  };
  new MutationObserver(() => { if (narrow()) add(); }).observe(document.getElementById('fe')!, { childList: true, subtree: true });
}

// The app builds its page after the Mac's settings load; dress it once it is there.
function whenBuilt(then: () => void): void {
  if (document.getElementById('fe') && document.head.querySelector('style')) { then(); return; }
  requestAnimationFrame(() => whenBuilt(then));
}

whenBuilt(() => {
  const style = document.createElement('style');
  style.id = 'bfb-phone-css';
  style.textContent = PHONE_CSS;
  document.head.append(style);
  // The dimmed page sits right before the sidebar, in the same stacking
  // context, so the lens sheet stays above it and takes its own taps.
  const scrim = document.createElement('div');
  scrim.className = 'fe-drawer-scrim';
  document.getElementById('fe-side')!.before(scrim);
  scrim.addEventListener('click', () => { drawer(false); pages(false); });
  placeRail();
  addPagesButton();
  noteEditorSwitch();
  selectMode();
  phoneViewer();
  nameTabs();
  waitingCount();
  const fileMode = document.getElementById('fe')!.classList.contains('fe-file-page');
  topBar(fileMode || !document.getElementById('fe-dp')?.hidden);
  if (!fileMode) folderTitle();
  floatingBar(fileMode, drawer);
  drawer(false);
  fitScreen(document.getElementById('fe')!);
  reorderMode();
  matchMedia(NARROW).addEventListener('change', placeRail);
  document.addEventListener('click', e => {
    if (!narrow()) return;
    const t = e.target as HTMLElement;
    // A lens button opens its lens as a sheet; the lit one closes it again.
    // The sidebar's own handler still switches the lens.
    const b = t.closest<HTMLElement>('#fe-rail .fe-rail-btn');
    if (b) {
      const on = document.querySelector<HTMLElement>('#fe-rail .fe-rail-btn.on')?.dataset.lens ?? '', close = isOpen() && b.dataset.lens === tabOf(on);
      // The open tab again: the sheet goes down and its list stays as it was.
      if (close) { e.preventDefault(); e.stopPropagation(); }
      pages(false);
      requestAnimationFrame(() => drawer(!close));
      return;
    }
    // Following a link from a sheet closes it.
    if (t.closest('#fe-side a[href]')) drawer(false);
    if (t.closest('#fe-tabbar a[href], #fe-tabbar #fe-tabs-end .btn')) pages(false);
  }, true);
  swipeToClose('#fe-side', () => drawer(false));
  swipeToClose('#fe-tabbar', () => pages(false));
  sheetsWhile(matchMedia(NARROW), SHEETS);
  backCloses(COVERS, narrow);
  swipeToClose('[data-sheet]', el => closeLayer(el, 'outside'));
});

export {};
