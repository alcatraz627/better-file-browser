// How big a decision page draws its pictures and its words, and how pictures
// are cut. One choice holds for every page and shows in two places: the Size
// button on a page and Settings, Reading. A question whose pictures need a
// size of their own gets it by dragging a picture's edge.
import { ddHtml, sliderHtml, upgradeControls, type Opt, type ValuedEl } from './controls';
import { UI_ICON } from './control-icons';
import { bind } from './commands';
import { openLayer, type Layer } from './layer';
import { resizable } from './resize';
import { jsonPref } from './storage';

/** Sizes are percent of how the page draws them by itself; `crop` is width over height, '' for the whole picture. */
export interface DpLook { pic: number; crop: string; text: number }
const PLAIN: DpLook = { pic: 100, crop: '', text: 100 };
const PICS = [40, 50, 75, 100, 125, 150, 200], PIC_NAMES = ['Small', '50%', '75%', '100%', '125%', '150%', 'Large'];
const TEXTS = [90, 100, 110, 125, 150];
const CROPS: Opt[] = [['', 'Whole picture'], ['2.3333', '21:9'], ['1.7778', '16:9'], ['1.5', '3:2'], ['1.3333', '4:3'], ['1', 'Square'], ['0.75', '3:4'], ['0.5625', '9:16']]
  .map(([value, label]) => ({ value, label, hint: value ? 'from the top' : '' }));

const pref = jsonPref<DpLook>('bfb-decision-look-v1', PLAIN, v => !!v && typeof v === 'object');
export const getLook = (): DpLook => ({ ...PLAIN, ...pref.get() });
// The page on screen follows a change made in Settings over it.
let follow = () => {};
/** Rows a caller adds above the sizes. */
interface LookLead { html: string; wire(card: HTMLElement): void }
/** Open the sizes of the page on screen under a control. */
export const lookCard: { open(anchor: HTMLElement, lead?: LookLead): void } = { open: () => {} };
export function setLook(change: Partial<DpLook>): void { pref.set({ ...getLook(), ...change }); follow(); }

/** The three controls, the same ones on a page and in Settings. */
export const lookControls = (id: string, size: 'md' | 'lg' = 'md') => ({
  pic: sliderHtml(`${id}-pic`, PICS, '', 'Picture size', PIC_NAMES),
  crop: ddHtml(`${id}-crop`, CROPS, 'Cut every picture to one shape', size),
  text: sliderHtml(`${id}-text`, TEXTS, '%', 'Text size'),
});
const nearest = (list: number[], n: number) => list.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));
/** Make them work, starting at what is chosen. Returns a way to show a later change. */
export function wireLookControls(id: string): () => void {
  const at = (k: string) => document.getElementById(`${id}-${k}`) as unknown as ValuedEl;
  const paint = () => { const l = getLook(); at('pic').value = String(nearest(PICS, l.pic)); at('crop').value = l.crop; at('text').value = String(nearest(TEXTS, l.text)); };
  at('pic').addEventListener('change', () => setLook({ pic: Number(at('pic').value) }));
  at('crop').addEventListener('change', () => setLook({ crop: at('crop').value }));
  at('text').addEventListener('change', () => setLook({ text: Number(at('text').value) }));
  paint();
  return paint;
}

const clamp = (n: number) => Math.round(Math.min(250, Math.max(25, n)));

/** Size one page, its Size button and the edges of its pictures. `key` names the page, so a question keeps its own size. */
export function wireLook(box: HTMLElement, key: string): void {
  const own = jsonPref<Record<string, number>>(`bfb-dp-pics:${key}`, {}, v => !!v && typeof v === 'object');
  let mine = { ...own.get() };
  const apply = () => {
    const look = getLook();
    box.style.setProperty('--dp-text', String(look.text / 100));
    box.style.setProperty('--crop', look.crop || 'auto');
    box.toggleAttribute('data-crop', !!look.crop);
    for (const c of box.querySelectorAll<HTMLElement>('.fe-dp-card')) {
      const pic = mine[c.dataset.id!] ?? look.pic;
      c.style.setProperty('--pic', String(pic / 100));
      if (pic === 100) delete c.dataset.sized; else c.dataset.sized = pic < 100 ? 'small' : 'big';
    }
  };
  follow = () => { if (box.isConnected) apply(); };
  pref.onChange(follow);

  // The picture being dragged, as it was when the drag started: its width, its right edge, its size, and its width at 100%.
  let from = 0, right = 0, was = 100, full = 0;
  for (const c of box.querySelectorAll<HTMLElement>('.fe-dp-card')) {
    const id = c.dataset.id!;
    c.querySelectorAll<HTMLElement>('.fe-dv-media').forEach((m, i) => {
      // A button, so a press on it never picks the option its picture sits in.
      const edge = document.createElement('button');
      edge.type = 'button'; edge.className = 'fe-dp-edge';
      edge.title = 'Drag to size this question’s pictures';
      m.append(edge);
      resizable(edge, {
        axis: 'x', label: 'Size of this question’s pictures',
        size: () => { const r = m.getBoundingClientRect(); from = r.width; right = r.right; was = mine[id] ?? getLook().pic; full = from / was; return { w: from, h: 0 }; },
        apply: w => {
          if (full <= 0) return;
          const set = (n: number) => { mine[id] = clamp(n); apply(); return m.getBoundingClientRect().right - right; };
          const by = w - from, first = clamp(w / full), moved = set(first);
          // Pictures before it in the row may grow with it and push its edge along, so the edge is measured and set again to stay under the pointer.
          if (Math.abs(moved - by) > 2 && moved * by > 0 && Math.abs(set(was + (first - was) * by / moved) - by) > Math.abs(moved - by)) set(first);
        },
        commit: () => own.set(mine),
        reset: () => { delete mine[id]; apply(); },
      });
      if (i) edge.tabIndex = -1;
    });
  }

  const btn = box.querySelector<HTMLElement>('#fe-dp-look')!;
  let card: Layer | null = null;
  lookCard.open = (anchor, lead) => {
    if (card?.open) { card.close(); return; }
    const el = document.createElement('div'), ctl = lookControls('fe-dp-lk');
    el.className = 'fe-ctx fe-dp-look';
    el.innerHTML = `${lead?.html ?? ''}<span>Pictures</span>${ctl.pic}<span>Crop</span>${ctl.crop}<span>Text</span>${ctl.text}
      <button type="button" class="btn" data-size="sm" title="Everything back to 100%, dragged sizes too">${UI_ICON.reset}Reset</button>`;
    card = openLayer(el, { kind: 'popover', anchor, place: 'below', align: 'end', label: 'Picture and text size', onClose: () => el.remove() });
    // The press that closed it on its own button ends here, and must not build it again.
    if (!card.open) return;
    upgradeControls(el);
    lead?.wire(el);
    const paint = wireLookControls('fe-dp-lk');
    el.querySelector('.btn:last-child')!.addEventListener('click', () => { mine = {}; own.set(mine); setLook(PLAIN); paint(); });
  };
  btn.addEventListener('click', () => lookCard.open(btn));
  bind('dp-size', k => {
    const at = PICS.indexOf(nearest(PICS, getLook().pic)) + (k === '=' ? 1 : -1);
    if (PICS[at]) setLook({ pic: PICS[at] });
  }, () => !box.hidden && !!box.querySelector('.fe-dv-media'));
  apply();
}
