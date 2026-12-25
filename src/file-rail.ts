// The card beside a file: its contents (or a code file's symbols) and its
// comments, one at a time. It docks where it fits right of the text, folds to its
// buttons where it does not, and opens over the text when asked.
import type { CodeNav } from './code-nav';
import { UI_ICON } from './control-icons';
import { spy } from './file-reading';
import type { FileState } from './file-page';
import { wireRailBox } from './rail-box';
import { choicePref, flagPref, textPref } from './storage';

export const tocPref = flagPref('bfb-page-toc-v1', true);
// Which tab the rail shows, Contents or Comments; a per-reader choice.
const railTabPref = choicePref('bfb-page-rail-tab-v1', ['toc', 'cm'], 'toc');
/// The page whose side card was opened on request, so a reload of it opens the card again.
const askedPref = textPref('bfb-page-asked-v1', '', 'tab');

/// Below this pane width the card never docks beside the text.
const TOC_ROOMY = 1000;
/// The room the docked card needs right of the text: its width, its 16px inset and a gap.
const RAIL_ROOM = { toc: 240 + 16 + 16, cm: 320 + 16 + 16 } as const;

export interface RailHost {
  path: string; page: HTMLElement; toc: HTMLElement; card: HTMLElement;
  isMd: boolean; code: CodeNav | null; state: FileState;
  /** Draw the bar and this card again. */
  paint(): void;
}
export type FileRail = ReturnType<typeof fileRail>;

export function fileRail(o: RailHost) {
  const { page, toc, card: rail, isMd, code, state, paint } = o;
  const tocBtn = document.getElementById('fe-fp-toc')!;
  let tocOpen = tocPref.get();
  // A pane too narrow for a full text column beside the card folds the card
  // to its button; opening it then lays it over the text for a moment
  // instead of squeezing the column.
  let tight = false, peek = askedPref.get() === o.path;
  const cmBox = document.getElementById('fe-cm')!;
  const cmN = document.getElementById('fe-cm-n')!;
  const cmBtn = document.getElementById('fe-fp-cm')!;
  const cmBtnN = document.getElementById('fe-fp-cm-n')!;
  // Code opens on its symbols every time; the tab that is remembered is a document's.
  let railTab = code ? 'toc' : railTabPref.get();
  // Whether the reader opened the card themselves, rather than it opening as remembered.
  let asked = peek;
  const setAsked = (v: boolean) => { asked = v; askedPref.set(v ? o.path : ''); };
  // Show the card on one pane; the remembered open state follows.
  const showPane = (t: 'toc' | 'cm') => {
    railTab = t; if (!code) railTabPref.set(t);
    setAsked(true);
    tight = measureTight();
    if (tight) peek = true; else if (!tocOpen) { tocOpen = true; tocPref.set(true); }
    paint();
    if (t === 'toc') spy(page, toc);
  };
  // The bar's button for a pane hides the rail when that pane is showing.
  const togglePane = (t: 'toc' | 'cm') => {
    if (rail.hidden || rail.dataset.tab !== t) { showPane(t); return; }
    setAsked(false);
    if (tight) peek = false; else { tocOpen = false; tocPref.set(false); }
    paint();
  };
  const fp = document.getElementById('fe-fp');
  // The card docks only where it fits right of the text column; anywhere else it
  // stays folded to its button and opens over the text when asked, so it never
  // covers text the reader did not ask it to, and never makes the text wrap early.
  const measureTight = (): boolean => {
    if (!fp || fp.clientWidth < TOC_ROOMY) return true;
    const md = page.querySelector<HTMLElement>('.fe-md');
    if (!md) return true;
    const textRight = md.getBoundingClientRect().right - parseFloat(getComputedStyle(md).paddingRight);
    // A card the reader placed or sized by hand stays where they left it.
    if (railBox.placed(railTab)) return false;
    return fp.getBoundingClientRect().right - textRight < RAIL_ROOM[railTab];
  };
  // When the layout changes whether the card fits (a window resize, the sidebar
  // coming back after editing), a pane the reader opened stays open, over the
  // text if it must; only the remembered default folds away.
  const refit = () => {
    const was = tight;
    tight = measureTight();
    if (tight !== was) { peek = tight && asked; paint(); } else if (!rail.hidden) railBox.apply();
  };
  // The card moves and resizes by hand; once it has, it no longer folds to fit.
  const railBox = wireRailBox(rail, () => rail.dataset.tab === 'cm' ? cmBtn : tocBtn, () => refit());
  // Measured before the first paint, so a #comments link opening the card at
  // load is not undone when the observer first reports the width.
  if (fp) tight = fp.clientWidth < TOC_ROOMY;
  toc.addEventListener('click', e => { if (tight && (e.target as Element).closest('a')) { peek = false; setAsked(false); paint(); } });
  cmBtn.addEventListener('click', () => togglePane('cm'));
  tocBtn.addEventListener('click', () => togglePane('toc'));
  const paintRail = () => {
    // The rail holds Contents (a markdown page with at least two headings) and
    // Comments (markdown, and files shown line by line); the two buttons right of find show it on
    // one or the other, or hide it. While editing only Comments stays.
    const cmOpen = state.comments?.open() ?? 0;
    const hasToc = state.headings >= 2 && !state.editor;
    const tab = railTab === 'toc' && !hasToc ? 'cm' : railTab;
    const open = tight ? peek : tocOpen;
    rail.hidden = !(state.comments || isMd || code) || !open ||(tab === 'cm' ? railTab !== 'cm' && !cmOpen : !hasToc);
    rail.dataset.tab = tab;
    toc.hidden = tab !== 'toc';
    cmBox.hidden = tab !== 'cm';
    rail.querySelector('.fe-rail-ico')!.innerHTML = tab === 'cm' ? UI_ICON.comment : UI_ICON.contents;
    rail.querySelector('.fe-rail-name')!.textContent = tab === 'cm' ? 'Comments' : code ? 'Symbols' : 'On this page';
    cmN.textContent = tab === 'cm' && cmOpen ? String(cmOpen) : '';
    cmBtn.hidden = !state.comments;
    tocBtn.hidden = !hasToc;
    (tocBtn as HTMLButtonElement).disabled = state.raw && isMd;
    for (const [b, t] of [[tocBtn, 'toc'], [cmBtn, 'cm']] as const) {
      const on = !rail.hidden && tab === t;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    }
    cmBtnN.textContent = cmOpen ? String(cmOpen) : '';
    rail.classList.toggle('peek', tight && peek);
    if (!rail.hidden) railBox.apply();
  };
  return {
    paint: paintRail, refit, show: showPane, toggle: togglePane,
    /** Follow the layout, once the page has been drawn. */
    start(): void { refit(); if (fp) new ResizeObserver(refit).observe(fp); },
    /** Open over the text for a moment, rather than docked beside it. */
    peeking: () => tight && peek && !rail.hidden,
    closePeek(): void { peek = false; setAsked(false); paint(); },
  };
}
