// Getting about bfb on a phone: five named tabs along the bottom, a top bar
// with one way up and one "…", and the folder's name large above its files.
// Every button here presses one the page already has, so each keeps its behaviour.
import { closeLayer, openLayer } from './layer';
import { segHtml, upgradeControls, type Opt, type ValuedEl } from './controls';
import { PI } from './icons';
import { GLYPH, UI_ICON } from './control-icons';
import { mountFan, type FanItem } from './phone-fan';
import { esc } from './utils';

const byId = (id: string) => document.getElementById(id);
const press = (id: string) => byId(id)?.click();

/** A segmented control, ready to put on the page. */
export function segment(id: string, opts: Opt[], title: string): ValuedEl {
  const box = document.createElement('div');
  box.innerHTML = segHtml(id, opts, title);
  upgradeControls(box);
  return box.firstElementChild as ValuedEl;
}

function iconButton(id: string, icon: string, title: string): HTMLButtonElement {
  const b = document.createElement('button');
  Object.assign(b, { id, type: 'button', className: 'btn', title, innerHTML: icon });
  b.dataset.icon = '';
  b.setAttribute('aria-label', title);
  return b;
}

interface SheetRow { label: string; from: HTMLElement; icon?: string }
/** Open a sheet of the page's own buttons, each as a named row. */
function buttonSheet(anchor: HTMLElement, rows: SheetRow[]): void {
  const menu = document.createElement('div');
  menu.className = 'fe-ctx';
  menu.innerHTML = rows.map((r, i) => `<div class="row fe-ctx-item${r.from.matches('.on,[aria-pressed="true"],[aria-checked="true"]') ? ' on' : ''}" role="menuitem" data-at="${i}">${r.icon ?? r.from.querySelector('svg')?.outerHTML ?? ''}<span>${esc(r.label)}</span></div>`).join('');
  openLayer(menu, { kind: 'popover', anchor, role: 'menu', group: 'menu', place: 'above' });
  menu.addEventListener('click', e => {
    const at = (e.target as HTMLElement).closest<HTMLElement>('[data-at]')?.dataset.at;
    if (!at) return;
    closeLayer(menu, 'pick');
    rows[Number(at)].from.click();
  });
}
const rowsOf = (l: [string, string][]): SheetRow[] => l.flatMap(([id, label]) => { const from = byId(id); return from && !from.hidden ? [{ label, from }] : []; });

// The lenses behind each of the five tabs. A tab with several has a switch on top of its sheet.
const TABS: { tab: string; name: string; also: [string, string][] }[] = [
  { tab: 'home', name: 'Home', also: [] },
  { tab: 'places', name: 'Files', also: [['places', 'Places'], ['saved', 'Saved'], ['history', 'Recent'], ['search', 'Search']] },
  { tab: 'notes', name: 'Notes', also: [] },
  { tab: 'ask', name: 'Ask', also: [] },
  { tab: 'decisions', name: 'Waiting', also: [['decisions', 'Decisions'], ['comments', 'Comments']] },
];
/** The tab a lens lives under. */
export const tabOf = (lens: string): string => TABS.find(t => t.tab === lens || t.also.some(([id]) => id === lens))?.tab ?? lens;

/** Name the five tabs, and give the two that hold several lists a switch between them. */
export function nameTabs(): void {
  const lenses = byId('fe-lenses');
  if (!lenses) return;
  for (const t of TABS) {
    const b = byId(`fe-rail-${t.tab}`);
    if (!b) continue;
    b.dataset.tab = t.name;
    if (!t.also.length) continue;
    const sw = segment(`bfb-sw-${t.tab}`, t.also.map(([value, label]) => ({ value, label })), t.name);
    sw.classList.add('bfb-sw');
    sw.hidden = true;
    sw.addEventListener('change', () => press(`fe-rail-${sw.value}`));
    lenses.before(sw);
    document.addEventListener('bfb-lens', e => {
      const lens = (e as CustomEvent<string>).detail;
      sw.hidden = !t.also.some(([id]) => id === lens);
      if (!sw.hidden) sw.value = lens;
    });
  }
}

/** One way up at the left, and everything the top bar held behind one "…". */
export function topBar(noTabs: boolean): void {
  const bar = byId('fe-bar'), bc = byId('fe-bc');
  if (!bar || !bc) return;
  const up = [...bc.querySelectorAll<HTMLAnchorElement>('.fe-cg > a')].filter(a => !a.classList.contains('cur')).pop();
  const back = document.createElement('a');
  Object.assign(back, { id: 'bfb-up', className: 'btn', innerHTML: UI_ICON.prev });
  back.dataset.icon = '';
  back.setAttribute('aria-label', 'Up a folder');
  if (up) { back.href = up.href; bar.prepend(back); }
  const more = iconButton('bfb-more', UI_ICON.more, 'More');
  more.setAttribute('aria-haspopup', 'menu');
  more.addEventListener('click', () => buttonSheet(more, rowsOf([
    ['fe-bm-btn', byId('fe-bm-btn')?.classList.contains('on') ? 'Remove from Saved' : 'Save'], ['fe-open-with', 'Open on the Mac'],
    ...(noTabs ? [['fe-fp-icon', 'Icon'], ['fe-fp-keep', 'Keep in a window'], ['fe-fp-wrap', 'Wrap lines'], ['fe-fp-raw', 'Raw text'], ['fe-fp-copy', 'Copy the file'], ['fe-rail-notes', 'Notes'], ['fe-rail-decisions', 'Waiting']] as [string, string][] : []),
    ['fe-talk-btn', 'Talk'], ['fe-bug-btn', 'Feedback'], ['fe-theme-btn', 'Dark or light'], ['fe-help-btn', 'Help'], ['fe-settings-btn', 'Settings'],
  ])));
  bar.append(more);
}

/** The folder's name over its files. It folds away as the list scrolls, and the top bar says it instead. */
export function folderTitle(): void {
  const listing = byId('fe-listing'), cur = document.querySelector<HTMLElement>('#fe-bc .fe-crumb.cur'), scroll = byId('fe-scroll'), fe = byId('fe');
  if (!listing || !cur || !scroll || !fe) return;
  const head = document.createElement('header');
  head.id = 'bfb-title';
  head.innerHTML = `<h1>${esc(cur.textContent!.trim())}</h1><p></p>`;
  listing.prepend(head);
  (byId('fe-search') as HTMLInputElement).placeholder = 'Search this folder';
  const count = byId('fe-count')!, say = () => { head.querySelector('p')!.textContent = count.textContent!.trim(); };
  say();
  new MutationObserver(say).observe(count, { childList: true, characterData: true, subtree: true });
  // Folding makes the list taller, so a list that barely scrolls keeps its title rather than flicker.
  scroll.addEventListener('scroll', () => {
    if (scroll.scrollTop < 8) delete fe.dataset.scrolled;
    else if (scroll.scrollTop > 40 && scroll.scrollHeight - scroll.clientHeight > 240) fe.dataset.scrolled = '';
  }, { passive: true });
}

const VIEWS: [string, string][] = [['details', 'Details'], ['list', 'List'], ['tree', 'Tree'], ['tiles', 'Tiles'], ['icons', 'Icons'], ['gallery', 'Gallery']];
const item = (id: string, label: string, icon: string, run = () => press(id)): FanItem => ({ label, icon, run, can: () => { const b = byId(id); return !!b && !b.hidden; } });

/** The floating bar of a folder, or of a file. */
export function floatingBar(fileMode: boolean, drawer: (open: boolean) => void): void {
  const fe = byId('fe')!, lens = (id: string) => () => { press(id); requestAnimationFrame(() => drawer(true)); };
  const search = item('fe-search', 'Search', PI.search, () => byId('fe-search')?.focus());
  if (!fileMode) {
    const views = item('fe-view-group', 'View', UI_ICON.table, () => buttonSheet(byId('bfb-fan')!, VIEWS.flatMap(([v, label]) => { const from = document.querySelector<HTMLElement>(`#fe-view-group [data-v="${v}"]`); return from ? [{ label, from }] : []; })));
    mountFan(fe, 'folder', [search, item('fe-sg-btn', 'Sort', UI_ICON.list), item('fe-filter-btn', 'Filter', GLYPH.filter), views, item('bfb-select-btn', 'Select', UI_ICON.check)],
      [item('fe-deep-btn', 'Subfolders', PI.folder), item('fe-hidden-btn', 'Hidden files', UI_ICON.eye), item('fe-keep-view', 'Keep this view', UI_ICON.pin), item('fe-bm-btn', 'Save', PI.bm)], false);
    return;
  }
  const find = () => { fe.dataset.finding = ''; byId('fe-ff-q')?.focus(); };
  mountFan(fe, 'file', [item('fe-fp-toc', 'Contents', UI_ICON.contents), item('fe-ff', 'Find', PI.search, find), item('fe-fp-cm', 'Comment', UI_ICON.comment), item('fe-rail-ask', 'Ask', PI.ask, lens('fe-rail-ask')), item('fe-fp-edit', 'Edit', UI_ICON.edit)],
    [item('fe-page', 'Top', PI.down, () => byId('fe-page')?.scrollTo({ top: 0, behavior: 'smooth' })), item('fe-bm-btn', 'Save', PI.bm), item('fe-fp-raw', 'Raw text', UI_ICON.fmtCode), item('fe-fp-copy', 'Copy', UI_ICON.copy)], true);
  const done = iconButton('bfb-find-done', UI_ICON.close, 'Done finding');
  done.addEventListener('click', () => {
    const q = byId('fe-ff-q') as HTMLInputElement;
    q.value = '';
    q.dispatchEvent(new Event('input', { bubbles: true }));
    q.blur();
    delete fe.dataset.finding;
  });
  byId('fe-fp-bar')?.append(done);
}
