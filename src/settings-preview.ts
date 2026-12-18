// The live preview at the top of Settings: a small bfb window drawn in
// blocks, shared by the Look, Browse and Reading pages, that changes as their
// settings change. Each page brings its part of the window forward and dims
// the rest; the other pages fold it away. The eye button in the header folds
// it by hand, and that is remembered.
//
// It reads the Settings controls themselves, so it always shows what the
// page shows, and the look (mode, palette, sky) by sitting inside #fe.
import { applySort } from './sort-filter';
import { flagPref } from './storage';
import { DIE, UI_ICON } from './control-icons';
import type { Entry, SortConfig } from './types';

/** Which Settings tab shows which part of the window; the rest fold it away. */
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

// Things worth reading, each with a heading, a list or table, a quote and one long line of code.
const SAMPLES = [
  `<h3>The first computer bug</h3><p>On 9 September 1947 the Harvard Mark II stopped. The operators found a moth caught in relay 70 and taped it into the logbook under the line <em>first actual case of bug being found</em>.</p>
   <blockquote>The word was old; the moth made it famous.</blockquote>
   <pre><code>log.append({ time: "15:45", relay: 70, panel: "F", found: "moth", action: "removed and taped into this book" })</code></pre>`,
  `<h3>Octopuses taste with their arms</h3><p>Most of an octopus's neurons sit in its arms, not its head, and the suckers carry chemical receptors, so an arm can taste what it touches.</p>
   <table><tr><th>Part</th><th>Neurons</th></tr><tr><td>Arms</td><td>about two thirds</td></tr><tr><td>Brain</td><td>about one third</td></tr></table>
   <pre><code>const arm = { suckers: 280, tastes: true, decidesAlone: "often, before the brain hears about it" }</code></pre>`,
  `<h3>A field guide to clouds</h3><ul><li><b>Cirrus</b>: thin hair at the top of the sky, made of ice</li><li><b>Cumulus</b>: the cotton heaps of a fair day</li><li><b>Cumulonimbus</b>: a whole storm, flat at the top</li></ul>
   <blockquote>If it looks like an anvil, go inside.</blockquote>
   <pre><code>forecast = "rain" if cloud.base_km &lt; 2 and cloud.top_km &gt; 10 and cloud.shape == "anvil" else "fair"</code></pre>`,
  `<h3>Why the sky is blue</h3><p>Air scatters short wavelengths far more than long ones, about five times more for blue than for red, so blue light reaches you from every part of the sky.</p>
   <ol><li>Sunlight holds every colour</li><li>Molecules scatter the blue end most</li><li>At sunset the light crosses more air, and the blue is spent</li></ol>
   <pre><code>scatter = lambda wavelength_nm: (1 / wavelength_nm) ** 4   # Rayleigh: blue at 450 beats red at 700 by about 5.9 times</code></pre>`,
];

const rowHtml = (e: Entry) =>
  `<i class="fe-pv-row" data-kind="${kindOf(e)}" style="--w:${Math.min(1, e.name.length / 10).toFixed(2)};--s:${e.isDir ? 0 : Math.min(1, Math.log10(e.rawBytes + 1) / 7).toFixed(2)}"><b></b><span></span><s></s></i>`;

export function previewHtml(): string {
  // Short class names of their own: bfb's .row and .tab would restyle these blocks.
  const strip = '<i class="pv-a"></i><i class="pv-t"></i><i class="pv-t on"></i><i class="pv-t"></i>';
  return `<div id="fe-set-pv" data-focus="look"${shownPref.get() ? '' : ' data-folded'}>
    <div class="fe-pv-win" aria-hidden="true">
      <div class="fe-pv-sky fe-set-thumb fe-sky"><i></i><i></i><i></i></div>
      <div class="fe-pv-strip" data-part="chrome">${strip}</div>
      <div class="fe-pv-body">
        <div class="fe-pv-side" data-part="chrome"><i class="pv-rl"></i>${'<i class="pv-ln"></i>'.repeat(5)}</div>
        <div class="fe-pv-main">
          <div class="fe-pv-bar" data-part="browse"><i></i><i></i><i></i></div>
          <div class="fe-pv-stage">
            <div class="fe-pv-list" data-part="browse"></div>
            <div class="fe-pv-peek" data-part="browse"><i></i><i></i><i></i></div>
            <div class="fe-pv-page" data-part="reading"><div class="fe-pv-doc fe-md"></div><div class="fe-pv-toc"><i></i><i></i><i></i><i></i></div></div>
          </div>
        </div>
      </div>
    </div>
    <button type="button" class="btn fe-pv-next" data-icon data-size="sm" title="Another sample" aria-label="Another sample">${DIE}</button>
  </div>`;
}

/** The eye button for the dialog header. */
export const previewToggleHtml = () =>
  `<button type="button" class="btn fe-pv-eye" data-icon title="Show the preview" aria-label="Show the preview" aria-expanded="${shownPref.get()}">${UI_ICON.eye}</button>`;

export interface Preview { tab(key: string): void; paint(): void }

/** Bring the preview to life inside the Settings dialog `root`. */
export function mountPreview(root: HTMLElement): Preview {
  const pv = root.querySelector<HTMLElement>('#fe-set-pv')!;
  const box = pv.closest<HTMLElement>('.fe-dlg-box')!;
  const fe = (root.closest('#fe') ?? document.getElementById('fe')) as HTMLElement;
  const eye = root.querySelector<HTMLButtonElement>('.fe-pv-eye')!;
  const sky = pv.querySelector<HTMLElement>('.fe-pv-sky')!;
  const list = pv.querySelector<HTMLElement>('.fe-pv-list')!;
  const peek = pv.querySelector<HTMLElement>('.fe-pv-peek')!;
  const page = pv.querySelector<HTMLElement>('.fe-pv-page')!;
  const doc = pv.querySelector<HTMLElement>('.fe-pv-doc')!;
  let sample = Math.floor(Math.random() * SAMPLES.length);
  let focus: string | null = null;

  // A control's value as the page shows it: a switch's state, or a picker's value.
  const val = (id: string): string => {
    const c = root.querySelector<HTMLInputElement & { value: string }>(`#${id}`);
    return !c ? '' : c.type === 'checkbox' ? String(c.checked) : String(c.value ?? '');
  };

  function paint(): void {
    // The look comes from #fe; only the movement is copied, since the sky here is a swatch.
    sky.dataset.motion = fe.dataset.motion || 'still';
    list.dataset.density = fe.dataset.density || '3';
    const col = (val('fe-st-sort') || 'name') as SortConfig['col'];
    const sorted = applySort(val('fe-st-hidden') === 'true' ? FILES : FILES.filter(f => !f.isHidden),
      { col, dir: val('fe-st-sort-dir') === 'desc' ? 'desc' : 'asc' }, val('fe-st-dirs-first') === 'true');
    list.innerHTML = sorted.map(rowHtml).join('');
    peek.dataset.place = val('fe-st-panel') || 'modal';
    peek.hidden = val('fe-st-click') === 'go';
    page.dataset.col = val('fe-st-rd-column') || 'unset';
    page.style.setProperty('--pv-lh', val('fe-st-rd-lh') || '1.65');
    page.dataset.wrap = val('fe-st-wrap') || 'true';
    page.dataset.toc = val('fe-st-toc') || 'true';
    if (!doc.innerHTML) doc.innerHTML = SAMPLES[sample];
  }

  const show = () => {
    const on = shownPref.get();
    pv.toggleAttribute('data-folded', !on);
    pv.hidden = !focus;
    box.toggleAttribute('data-pv', !!focus && on);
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
  eye.addEventListener('click', () => { shownPref.set(!shownPref.get()); show(); });
  pv.querySelector('.fe-pv-next')!.addEventListener('click', () => {
    sample = (sample + 1 + Math.floor(Math.random() * (SAMPLES.length - 1))) % SAMPLES.length;
    doc.innerHTML = SAMPLES[sample];
  });

  return {
    tab(key: string) {
      focus = FOCUS[key] ?? null;
      if (focus) pv.dataset.focus = focus;
      show();
      if (focus) paint();
    },
    paint,
  };
}
