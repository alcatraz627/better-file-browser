// The live preview at the top of Settings: four small bfb windows side by side,
// drawn in blocks that change as the Look, Browse and Reading settings change.
// Each tab fills the four slots with the pages it is about (Browse shows
// folders, Reading shows documents, code and a decision page), and the die
// shows other samples of the same kinds. The other tabs fold the preview away;
// the eye button in the header folds it by hand, and that is remembered.
//
// It reads the Settings controls themselves, so it always shows what the page
// shows, and takes the look (mode, palette, sky) from sitting inside #fe.
import { applySort, buildGroups } from './sort-filter';
import { flagPref } from './storage';
import { PHONE } from './screen-fit';
import { DIE, UI_ICON } from './control-icons';
import { icoPath, PI, IMG_EXTS } from './icons';
import { esc, getExt } from './utils';
import { FOLDERS, DOCS, CODES, DPS, toks, type FolderSample } from './settings-preview-samples';
import type { Entry, GroupMode, SortConfig } from './types';

type Focus = 'look' | 'browse' | 'reading';
type Kind = 'folder' | 'peek' | 'doc' | 'code' | 'dp';

/** Which Settings tab shows which pages; the other tabs fold the preview away. */
const FOCUS: Record<string, Focus> = { look: 'look', folders: 'browse', files: 'reading' };
/** The four slots each tab fills, most telling first, since a narrow dialog drops the last ones. */
const SLOTS: Record<Focus, Kind[]> = {
  look: ['folder', 'doc', 'code', 'dp'],
  browse: ['folder', 'peek', 'folder', 'folder'],
  reading: ['doc', 'code', 'dp', 'doc'],
};
const COUNT: Record<Kind, number> = { folder: FOLDERS.length, peek: FOLDERS.length, doc: DOCS.length, code: CODES.length, dp: DPS.length };
/** Open to begin with, except on a phone, where it would take half the settings' room. */
export const shownPref = flagPref('bfb-set-preview-v1', !globalThis.matchMedia?.(PHONE).matches);

/** What the Settings controls say, read as the page shows them. */
interface Read {
  view: string; density: string; sort: SortConfig; group: GroupMode; hidden: boolean; dirsFirst: boolean;
  place: string; go: boolean; col: string; lh: string; toc: string; wrap: string; pic: number; crop: string; text: number;
}

const isPic = (e: Entry) => !e.isDir && IMG_EXTS.has(getExt(e));
// A stable tint per name, so a picture keeps its colour as the order changes.
const tint = (s: string) => [...s].reduce((a, c) => a + c.charCodeAt(0), 0) % 4;
const kindOf = (e: Entry) => e.isDir ? 'dir' : getExt(e) || 'file';
const GRID = new Set(['tiles', 'icons', 'gallery']);

function rowHtml(e: Entry, view: string, depth = 0): string {
  const icon = GRID.has(view) && isPic(e) ? `<i class="pv-thumb" data-tint="${tint(e.name)}"></i>` : e.isDir ? PI.folder : icoPath(e.name);
  const size = e.isDir ? 0 : Math.min(1, Math.log10(e.rawBytes + 1) / 8);
  return `<i class="fe-pv-row" data-kind="${kindOf(e)}" style="--w:${Math.min(1, e.name.length / 11).toFixed(2)};--s:${size.toFixed(2)};--d:${depth}">${view === 'tree' ? `<b class="pv-chev"${e.isDir ? '' : ' data-leaf'}></b>` : ''}${icon}<span></span><u></u><s></s><b class="pv-date"></b></i>`;
}

/** A folder in the view, order and grouping Settings names. */
function folderHtml(f: FolderSample, r: Read): string {
  const shown = applySort(r.hidden ? f.items : f.items.filter(e => !e.isHidden), r.sort, r.dirsFirst);
  const groups = r.group === 'none' ? [{ label: '', items: shown }] : buildGroups(shown, r.group);
  const body = groups.map(g => {
    const head = g.label ? `<i class="pv-gh" style="--w:${Math.min(1, g.label.length / 14).toFixed(2)}"><span></span><b></b></i>` : '';
    return head + g.items.map((e, i) => {
      // Tree opens the first folder in place.
      const kids = r.view === 'tree' && e.isDir && i === g.items.findIndex(x => x.isDir) ? f.kids.map(k => rowHtml(k, r.view, 1)).join('') : '';
      return rowHtml(e, r.view) + kids;
    }).join('');
  }).join('');
  const hero = r.view === 'gallery' ? (() => { const p = shown.find(isPic); return `<i class="pv-hero"${p ? ` data-tint="${tint(p.name)}"` : ''}></i>`; })() : '';
  return `${hero}<div class="fe-pv-list" data-view="${r.view}" data-density="${r.density}">${body}</div>`;
}

const bar = '<div class="pv-bar"><i></i><i></i><i></i><b></b></div>';
const side = `<div class="pv-side"><i class="pv-rail"></i>${'<i class="pv-ln"></i>'.repeat(5)}</div>`;

/** What one slot holds, and the name and icon its tab shows. */
function slotHtml(kind: Kind, n: number, r: Read): { tab: string; icon: string; inside: string } {
  if (kind === 'folder' || kind === 'peek') {
    const f = FOLDERS[n];
    const peek = kind === 'peek' && !r.go ? `<div class="fe-pv-peek" data-place="${r.place}"><i></i><i></i><i></i><i></i></div>` : '';
    return { tab: f.name, icon: PI.folder, inside: `${side}<div class="pv-main">${bar}<div class="pv-stage"><div class="pv-fold">${folderHtml(f, r)}</div>${peek}</div></div>` };
  }
  if (kind === 'doc') {
    const d = DOCS[n];
    return { tab: d.name, icon: icoPath(d.name), inside: `<div class="pv-main">${bar}<div class="fe-pv-page" data-col="${r.col}" data-toc="${r.toc}" style="--pv-lh:${r.lh}"><div class="fe-pv-doc">${d.body}</div><div class="fe-pv-toc"><i></i><i></i><i></i><i></i></div></div></div>` };
  }
  if (kind === 'code') {
    const c = CODES[n];
    return { tab: c.name, icon: icoPath(c.name), inside: `<div class="pv-main">${bar}<div class="fe-pv-code" data-wrap="${r.wrap}">${c.rows.map(row => `<i class="c-r"><u></u>${toks(row)}</i>`).join('')}</div></div>` };
  }
  const d = DPS[n];
  return { tab: d.name, icon: icoPath(d.name), inside: `<div class="pv-main">${bar}<div class="fe-pv-dp"${r.crop ? ' data-crop' : ''} style="--pic:${r.pic / 100};--crop:${r.crop || 'auto'};--dtx:${r.text / 100}"><i class="dp-head"><b></b><s></s><s></s><s></s></i>${d.body}</div></div>` };
}

// One small window: its sky, its tab strip with this page's name, and what it holds.
const boxHtml = (kind: Kind) =>
  `<div class="fe-pv-box" data-kind="${kind === 'peek' ? 'folder' : kind}" data-slot="${kind}">
    <span class="fe-pv-sky fe-set-thumb fe-sky"><i></i><i></i><i></i></span>
    <div class="fe-pv-tabs"><i class="pv-app"></i><span class="pv-tab on"><em></em></span><span class="pv-tab"></span></div>
    <div class="fe-pv-in"></div>
  </div>`;

export function previewHtml(): string {
  return `<div id="fe-set-pv" data-focus="look"${shownPref.get() ? '' : ' data-folded'}>
    <div class="fe-pv-set" aria-hidden="true">${SLOTS.look.map(boxHtml).join('')}</div>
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
  const set = pv.querySelector<HTMLElement>('.fe-pv-set')!;
  const dlgBox = pv.closest<HTMLElement>('.fe-dlg-box')!;
  const fe = (root.closest('#fe') ?? document.getElementById('fe')) as HTMLElement;
  const eye = root.querySelector<HTMLButtonElement>('.fe-pv-eye')!;
  let sample = 0;
  let focus: Focus | null = null;
  let built: Focus = 'look';

  // A control's value as the page shows it: a switch's state, or a picker's value.
  const val = (id: string): string => {
    const c = root.querySelector<HTMLInputElement & { value: string }>(`#${id}`);
    return !c ? '' : c.type === 'checkbox' ? String(c.checked) : String(c.value ?? '');
  };
  const read = (): Read => ({
    view: val('fe-st-defview') || 'details', density: fe.dataset.density || '3',
    sort: { col: (val('fe-st-sort') || 'name') as SortConfig['col'], dir: val('fe-st-sort-dir') === 'desc' ? 'desc' : 'asc' },
    group: (val('fe-st-group') || 'none') as GroupMode, hidden: val('fe-st-hidden') === 'true', dirsFirst: val('fe-st-dirs-first') === 'true',
    place: val('fe-st-panel') || 'modal', go: val('fe-st-click') === 'go',
    col: val('fe-st-rd-column') || 'unset', lh: val('fe-st-rd-lh') || '1.65', toc: val('fe-st-toc') || 'true', wrap: val('fe-st-wrap') || 'true',
    pic: Number(val('fe-st-dp-pic')) || 100, crop: val('fe-st-dp-crop'), text: Number(val('fe-st-dp-text')) || 100,
  });

  function paint(): void {
    const at = focus ?? built;
    if (at !== built) { set.innerHTML = SLOTS[at].map(boxHtml).join(''); built = at; }
    const r = read();
    const seen: Partial<Record<Kind, number>> = {};
    set.querySelectorAll<HTMLElement>('.fe-pv-box').forEach(b => {
      const kind = b.dataset.slot as Kind;
      // Two slots of one kind show different samples; a folder with its preview open is a folder.
      const base = kind === 'peek' ? 'folder' : kind;
      const nth = seen[base] = (seen[base] ?? -1) + 1;
      const s = slotHtml(kind, (sample + nth) % COUNT[kind], r);
      b.querySelector('.pv-tab.on')!.innerHTML = `${s.icon}<em>${esc(s.tab)}</em>`;
      b.querySelector('.fe-pv-in')!.innerHTML = s.inside;
      // The look comes from #fe; only the movement is copied, since each sky here is a swatch.
      b.querySelector<HTMLElement>('.fe-pv-sky')!.dataset.motion = fe.dataset.motion || 'still';
    });
    pv.dataset.sample = String(sample);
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
  pv.querySelector('.fe-pv-next')!.addEventListener('click', () => { sample++; paint(); });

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
