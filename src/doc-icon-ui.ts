// Picking a Markdown file's icon and colour from its toolbar. The button shows
// the icon the file has now; a pick is written to the file's front matter, and
// the bfb tab and the Chrome tab follow at once.
import { UI_ICON } from './control-icons';
import { DOC_KINDS, markOf, readMark, type DocMark } from './doc-icons';
import { icoMark, icoPath, markIconUrl, RULE_GLYPHS } from './icons';
import { openLayer, type Layer } from './layer';
import { COLORS } from './notefmt';
import { setField } from './notes';
import { pageDoc } from './page-doc';
import { appIconUrl } from './theme';
import { esc } from './utils';

/** Put a pick in a file's text. An empty icon or colour takes its line out. */
export const withMark = (text: string, m: DocMark): string =>
  setField(setField(text, 'bfb-icon', m.icon || null), 'bfb-color', m.color || null);

// The shapes no kind uses already.
const SHAPES = Object.keys(RULE_GLYPHS).filter(g => !DOC_KINDS[g] && !Object.values(DOC_KINDS).some(([used]) => used === g));
const word = (s: string) => s[0].toUpperCase() + s.slice(1);

/** Show a file's icon on its toolbar button and in the Chrome tab. */
export function showMark(btn: HTMLElement, path: string): void {
  btn.innerHTML = icoPath(path);
  const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]'), mark = markOf(path);
  if (link) link.href = (mark && markIconUrl(mark)) || appIconUrl();
}

export function wireMarkPicker(btn: HTMLElement): void {
  let pop: Layer | null = null;
  btn.addEventListener('click', () => {
    if (pop?.open) { pop.close(); return; }
    const box = document.createElement('div');
    box.className = 'fe-rule-pop fe-mark-pop';
    const now = (): DocMark => readMark(pageDoc()?.text() ?? '') ?? { icon: '', color: '' };
    const paint = () => {
      const m = now();
      const cell = (name: string, tip: string) => `<button type="button" class="fe-rp-g${m.icon === name ? ' on' : ''}" data-g="${name}" title="${esc(tip)}" aria-label="${esc(word(name))}">${icoMark({ icon: name, color: m.color })}</button>`;
      box.innerHTML = `
        <div class="fe-rp-sec"><span class="fe-rp-l">Kind</span><div class="fe-rp-glyphs">${Object.entries(DOC_KINDS).map(([k, [, , use]]) => cell(k, `${word(k)}: ${use}`)).join('')}</div></div>
        <div class="fe-rp-sec"><span class="fe-rp-l">Shape</span><div class="fe-rp-glyphs">${SHAPES.map(g => cell(g, word(g))).join('')}</div></div>
        <div class="fe-rp-sec"><span class="fe-rp-l">Colour</span><div class="fe-rp-sw">${COLORS.map(c => `<button type="button" class="fe-rp-c${m.color === c ? ' on' : ''}" data-c="${c}" style="--c:var(--nc-${c})" title="${word(c)}" aria-label="${word(c)}"></button>`).join('')}</div></div>
        <button type="button" class="btn" data-size="sm" data-none title="Back to the usual icon">${UI_ICON.reset}Clear</button>`;
    };
    box.addEventListener('click', e => {
      const t = (e.target as Element).closest<HTMLElement>('[data-g], [data-c], [data-none]'), m = now();
      if (!t) return;
      const next = 'none' in t.dataset ? { icon: '', color: '' } : t.dataset.g ? { ...m, icon: t.dataset.g } : { ...m, color: t.dataset.c === m.color ? '' : t.dataset.c! };
      void pageDoc()?.save(text => withMark(text, next)).then(() => { if (box.isConnected) paint(); });
    });
    paint();
    pop = openLayer(box, { kind: 'popover', anchor: btn, place: 'below', align: 'start', role: 'dialog', label: 'Icon and colour', onClose: () => box.remove() });
  });
}
