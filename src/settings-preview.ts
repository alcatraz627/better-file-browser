// The live preview at the top of Settings: two or three small bfb windows, side
// by side, each showing a different kind of page (a folder, a Markdown doc, a
// code file), drawn in blocks that change as the Look, Browse and Reading
// settings change. The page a settings tab is about comes forward and the rest
// dims; the other tabs fold the preview away. The eye button in the header
// folds it by hand, and that is remembered.
//
// It reads the Settings controls themselves, so it always shows what the page
// shows, and takes the look (mode, palette, sky) from sitting inside #fe.
import { applySort } from './sort-filter';
import { flagPref } from './storage';
import { DIE, UI_ICON } from './control-icons';
import { icoPath, PI } from './icons';
import { esc } from './utils';
import type { Entry, SortConfig } from './types';

/** Which Settings tab brings which window forward; the other tabs fold the preview away. */
const FOCUS: Record<string, 'look' | 'browse' | 'reading'> = { look: 'look', folders: 'browse', files: 'reading' };
export const shownPref = flagPref('bfb-set-preview-v1', true);

const DAY = 86_400_000;
const at = (days: number) => Date.now() - days * DAY;
const entry = (name: string, isDir: boolean, rawBytes: number, dateMs: number): Entry =>
  ({ name, href: name, isDir, isParent: false, isHidden: name.startsWith('.'), rawBytes, dateMs, dateStr: '' });
// Seven made-up entries, varied enough that every sort puts them in a different order.
const FILES: Entry[] = [
  entry('docs', true, 0, at(3)), entry('src', true, 0, at(1)), entry('readme.md', false, 2_400, at(5)),
  entry('notes.md', false, 9_800, at(0.5)), entry('photo.png', false, 820_000, at(9)),
  entry('build.zip', false, 4_200_000, at(2)), entry('.env', false, 180, at(20)),
];
const kindOf = (e: Entry) => e.isDir ? 'dir' : e.name.split('.').pop() ?? '';

// Block shorthands: a line of a given share of its row, a run of code tokens.
const ln = (w: number, cls = 'd-p') => `<i class="${cls}" style="--w:${w}"></i>`;
const toks = (list: [string, number][]) => list.map(([k, w]) => `<b class="t-${k}" style="--w:${w}"></b>`).join('');
const code = (rows: [string, number][][]) => `<i class="d-code">${rows.map(r => `<i class="c-r">${toks(r)}</i>`).join('')}</i>`;
const li = (w: number) => `<i class="d-li"><b></b>${ln(w)}</i>`;
const table = (rows: number) => `<i class="d-table">${'<b></b>'.repeat(rows * 3)}</i>`;

/** Three documents, each its own mix of parts, under the name its tab shows. */
const DOCS: { name: string; body: string }[] = [
  { name: 'plan.md', body: ln(.62, 'd-h1') + '<i class="d-tags"><b></b><b></b><b></b></i>' + ln(1) + ln(.94) + ln(.7) + ln(.4, 'd-h2') + li(.8) + li(.66) + li(.74) + ln(.4, 'd-h2') + table(3) + ln(.88) },
  { name: 'trip-notes.md', body: ln(.5, 'd-h1') + '<i class="d-img"></i>' + ln(1) + ln(.82) + `<i class="d-quote">${ln(.9)}${ln(.6)}</i>` + ln(.36, 'd-h2') + li(.7) + li(.5) + ln(.96) + ln(.74) },
  { name: 'report.md', body: ln(.7, 'd-h1') + ln(1) + ln(.9) + '<i class="d-call"></i>' + ln(.42, 'd-h2') + code([[['k', 12], ['f', 22], ['p', 8], ['s', 30]], [['k', 10], ['v', 18], ['p', 6], ['n', 8]]]) + ln(.42, 'd-h2') + table(2) + ln(.8) },
];
/** Three code files, the long line of each showing Wrap lines. */
const CODES: { name: string; rows: [string, number][][] }[] = [
  { name: 'app.ts', rows: [[['c', 46]], [['k', 12], ['v', 14], ['p', 4], ['f', 20], ['p', 6]], [['p', 4], ['k', 10], ['f', 16], ['p', 4], ['s', 34], ['p', 4]], [['p', 8], ['v', 12], ['p', 4], ['s', 58], ['p', 6], ['v', 30], ['p', 4], ['n', 10], ['p', 4]], [['p', 4], ['k', 12], ['v', 10]], [['p', 4]], [], [['k', 14], ['f', 18], ['p', 8]], [['p', 6], ['f', 14], ['p', 4], ['s', 24], ['p', 4]], [['p', 4]]] },
  { name: 'build.py', rows: [[['k', 12], ['v', 18]], [['k', 12], ['v', 10], ['k', 12], ['v', 14]], [], [['k', 8], ['f', 20], ['p', 10]], [['p', 6], ['c', 40]], [['p', 6], ['v', 14], ['p', 4], ['f', 18], ['p', 4], ['s', 56], ['p', 4], ['v', 22], ['p', 4], ['n', 6], ['p', 4]], [['p', 6], ['k', 12], ['v', 16]], [], [['k', 4], ['v', 10], ['p', 4], ['s', 18]]] },
  { name: 'theme.css', rows: [[['f', 18], ['p', 4]], [['p', 6], ['v', 20], ['p', 4], ['n', 12]], [['p', 6], ['v', 26], ['p', 4], ['f', 14], ['p', 4], ['n', 10], ['p', 4], ['s', 48], ['p', 4], ['n', 14], ['p', 6]], [['p', 6], ['v', 14], ['p', 4], ['s', 18]], [['p', 4]], [], [['f', 24], ['p', 4]], [['p', 6], ['v', 16], ['p', 4], ['n', 10]], [['p', 4]]] },
];

const rowHtml = (e: Entry) =>
  `<i class="fe-pv-row" data-kind="${kindOf(e)}" style="--w:${Math.min(1, e.name.length / 10).toFixed(2)};--s:${e.isDir ? 0 : Math.min(1, Math.log10(e.rawBytes + 1) / 7).toFixed(2)}">${e.isDir ? PI.folder : icoPath(e.name)}<span></span><u></u><s></s></i>`;

// One small window: its sky, its tab strip with this page's name, and what it holds.
const box = (part: string, kind: string, tab: string, icon: string, inside: string) =>
  `<div class="fe-pv-box" data-part="${part}" data-kind="${kind}">
    <span class="fe-pv-sky fe-set-thumb fe-sky"><i></i><i></i><i></i></span>
    <div class="fe-pv-tabs"><i class="pv-app"></i><span class="pv-tab on">${icon}<em>${esc(tab)}</em></span><span class="pv-tab"></span></div>
    <div class="fe-pv-in">${inside}</div>
  </div>`;
const bar = '<div class="pv-bar"><i></i><i></i><i></i><b></b></div>';

export function previewHtml(): string {
  const list = `<div class="pv-side"><i class="pv-rail"></i>${'<i class="pv-ln"></i>'.repeat(5)}</div>
    <div class="pv-main">${bar}<div class="pv-stage"><div class="fe-pv-list"></div><div class="fe-pv-peek"><i></i><i></i><i></i><i></i></div></div></div>`;
  const doc = `<div class="pv-main">${bar}<div class="fe-pv-page"><div class="fe-pv-doc"></div><div class="fe-pv-toc"><i></i><i></i><i></i><i></i></div></div></div>`;
  const src = `<div class="pv-main">${bar}<div class="fe-pv-code"></div></div>`;
  return `<div id="fe-set-pv" data-focus="look"${shownPref.get() ? '' : ' data-folded'}>
    <div class="fe-pv-set" aria-hidden="true">
      ${box('browse', 'list', 'project', PI.folder, list)}
      ${box('reading', 'doc', DOCS[0].name, icoPath('a.md'), doc)}
      ${box('reading', 'code', CODES[0].name, icoPath('a.ts'), src)}
    </div>
    <button type="button" class="btn fe-pv-next" data-icon data-size="sm" title="Other pages" aria-label="Other pages">${DIE}</button>
  </div>`;
}

/** The eye button for the dialog header. */
export const previewToggleHtml = () =>
  `<button type="button" class="btn fe-pv-eye" data-icon title="Show the preview" aria-label="Show the preview" aria-expanded="${shownPref.get()}">${UI_ICON.eye}</button>`;

export interface Preview { tab(key: string): void; paint(): void }

/** Bring the preview to life inside the Settings dialog `root`. */
export function mountPreview(root: HTMLElement): Preview {
  const pv = root.querySelector<HTMLElement>('#fe-set-pv')!;
  const dlgBox = pv.closest<HTMLElement>('.fe-dlg-box')!;
  const fe = (root.closest('#fe') ?? document.getElementById('fe')) as HTMLElement;
  const eye = root.querySelector<HTMLButtonElement>('.fe-pv-eye')!;
  const list = pv.querySelector<HTMLElement>('.fe-pv-list')!;
  const peek = pv.querySelector<HTMLElement>('.fe-pv-peek')!;
  const page = pv.querySelector<HTMLElement>('.fe-pv-page')!;
  const doc = pv.querySelector<HTMLElement>('.fe-pv-doc')!;
  const src = pv.querySelector<HTMLElement>('.fe-pv-code')!;
  const docTab = pv.querySelector<HTMLElement>('[data-kind="doc"] .pv-tab em')!;
  const srcTab = pv.querySelector<HTMLElement>('[data-kind="code"] .pv-tab em')!;
  let sample = -1;
  let focus: string | null = null;

  // A control's value as the page shows it: a switch's state, or a picker's value.
  const val = (id: string): string => {
    const c = root.querySelector<HTMLInputElement & { value: string }>(`#${id}`);
    return !c ? '' : c.type === 'checkbox' ? String(c.checked) : String(c.value ?? '');
  };

  function show(n: number): void {
    sample = n;
    pv.dataset.sample = String(n);
    doc.innerHTML = DOCS[n].body;
    docTab.textContent = DOCS[n].name;
    src.innerHTML = CODES[n].rows.map(r => `<i class="c-r"><u></u>${toks(r)}</i>`).join('');
    srcTab.textContent = CODES[n].name;
  }

  function paint(): void {
    // The look comes from #fe; only the movement is copied, since each sky here is a swatch.
    pv.querySelectorAll<HTMLElement>('.fe-pv-sky').forEach(s => { s.dataset.motion = fe.dataset.motion || 'still'; });
    list.dataset.density = fe.dataset.density || '3';
    const col = (val('fe-st-sort') || 'name') as SortConfig['col'];
    const sorted = applySort(val('fe-st-hidden') === 'true' ? FILES : FILES.filter(f => !f.isHidden),
      { col, dir: val('fe-st-sort-dir') === 'desc' ? 'desc' : 'asc' }, val('fe-st-dirs-first') === 'true');
    list.innerHTML = sorted.map(rowHtml).join('');
    peek.dataset.place = val('fe-st-panel') || 'modal';
    peek.hidden = val('fe-st-click') === 'go';
    page.dataset.col = val('fe-st-rd-column') || 'unset';
    page.style.setProperty('--pv-lh', val('fe-st-rd-lh') || '1.65');
    page.dataset.toc = val('fe-st-toc') || 'true';
    src.dataset.wrap = val('fe-st-wrap') || 'true';
    if (sample < 0) show(0);
  }

  const fold = () => {
    const on = shownPref.get();
    pv.toggleAttribute('data-folded', !on);
    pv.hidden = !focus;
    dlgBox.toggleAttribute('data-pv', !!focus && on);
    eye.setAttribute('aria-expanded', String(on));
    eye.title = on ? 'Hide the preview' : 'Show the preview';
    eye.setAttribute('aria-label', eye.title);
    eye.classList.toggle('on', on);
    eye.hidden = !focus;
  };

  let queued = false;
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; paint(); }); } };
  root.addEventListener('change', later);
  root.addEventListener('input', later);
  root.addEventListener('click', later);
  new MutationObserver(later).observe(fe, { attributes: true, attributeFilter: ['data-motion', 'data-density', 'data-sky', 'data-theme'] });
  eye.addEventListener('click', () => { shownPref.set(!shownPref.get()); fold(); });
  pv.querySelector('.fe-pv-next')!.addEventListener('click', () => show((sample + 1) % DOCS.length));

  return {
    tab(key: string) {
      focus = FOCUS[key] ?? null;
      if (focus) pv.dataset.focus = focus;
      fold();
      if (focus) paint();
    },
    paint,
  };
}
