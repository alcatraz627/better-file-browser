// The Export button on a markdown file page, and the window that shows what an
// export will look like before it is saved. The window holds the export
// settings (export-options.ts); a change there redraws the preview at once and
// is kept for every later export, from the menu or from `zbfb export`.
import { esc } from './utils';
import { openLayer, type Layer } from './layer';
import { UI_ICON } from './control-icons';
import { ddHtml, switchHtml, upgradeControls, type ValuedEl } from './controls';
import { SIZE_BTN, wireSize } from './panel-size';
import { choicePref } from './storage';
import type { Toast } from './toast';
import { docPage, exportDoc, fileName, FORMATS, type Format } from './doc-export';
import { optionsFor, readExportOpts, setExportOpt, type ExportOpts } from './export-options';
import type { PageUse } from './doc-page';

const lastFormat = choicePref<Format>('bfb-export-fmt-v1', FORMATS.map(f => f.id), 'html');

// The page a format is drawn from; Word and pasted text come out closest to the paper one.
const useOf = (fmt: Format): PageUse => fmt === 'html' ? 'web' : fmt === 'png' ? 'picture' : 'paper';
const copies = (fmt: Format) => fmt === 'copy' || fmt === 'gdoc';

interface Doc { text: string; href: string }

/** Run one export and say how it went. */
function run(fmt: Format, d: Doc, page: HTMLElement, toast: Toast): Promise<void> {
  // An unseen Chrome makes these two, which takes a few seconds.
  if (fmt === 'pdf' || fmt === 'png') toast(`Making ${fileName(d.href, fmt)}`, 60_000);
  return exportDoc(fmt, d.text, d.href, page)
    .then(msg => { if (msg) toast(msg, 4000); })
    .catch(err => toast(`Export failed: ${err instanceof Error ? err.message : String(err)}`, 5000));
}

/** Open the preview window for a doc. */
export function openExportWindow(d: Doc, page: HTMLElement, toast: Toast): void {
  const root = document.createElement('div');
  root.className = 'fe-dlg fe-xp';
  root.innerHTML = `<div class="fe-dlg-bg scrim"></div>
    <div class="panel fe-xp-box" role="dialog" aria-label="Export">
      <div class="bar fe-xp-head">
        <span class="fe-xp-title">Export</span>
        ${ddHtml('fe-xp-fmt', FORMATS.map(f => ({ value: f.id, label: f.label, icon: f.icon, hint: f.hint })), 'Format', 'lg')}
        <span class="fe-xp-sp"></span>
        <span class="fe-xp-state" role="status"></span>
        <button type="button" class="btn" data-size="lg" data-variant="solid" data-go></button>
        ${SIZE_BTN('fe-xp-size')}
        <button type="button" class="btn" data-icon data-close title="Close (Esc)" aria-label="Close">${UI_ICON.close}</button>
      </div>
      <div class="fe-xp-body">
        <aside class="fe-xp-side" aria-label="Settings"><span class="fe-xp-l">Settings</span><div class="fe-xp-opts"></div></aside>
        <iframe class="fe-xp-frame" sandbox="allow-same-origin" aria-label="Preview"></iframe>
      </div>
    </div>`;
  (document.getElementById('fe') ?? document.body).append(root);
  upgradeControls(root);
  const q = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const box = q('.fe-xp-box'), pick = q('#fe-xp-fmt') as HTMLElement & ValuedEl, go = q<HTMLButtonElement>('[data-go]');
  const opts = q('.fe-xp-opts'), state = q('.fe-xp-state'), frame = q<HTMLIFrameElement>('.fe-xp-frame');
  wireSize(q('#fe-xp-size'), box, 'export');
  let fmt = lastFormat.get(), seq = 0;

  const paintSide = () => {
    const now = readExportOpts(), here = optionsFor(fmt);
    opts.innerHTML = here.length
      ? here.map(o => `<label class="fe-xp-opt" title="${esc(o.tip)}"><span>${esc(o.label)}</span>${switchHtml({ title: o.tip, label: o.label, checked: now[o.id], small: true, attrs: `data-opt="${o.id}"` })}</label>`).join('')
      : '<span class="fe-xp-none">None</span>';
    go.innerHTML = copies(fmt) ? `${UI_ICON.copy}Copy` : `${UI_ICON.export}Save`;
    go.title = copies(fmt) ? 'Copy it' : `Save ${fileName(d.href, fmt)}`;
  };

  // A redraw keeps the place being read; a slower one that a newer one overtook is dropped.
  const paint = async () => {
    const n = ++seq;
    state.textContent = 'Drawing';
    try {
      const html = await docPage(d.text, d.href, page, useOf(fmt));
      if (n !== seq) return;
      const y = frame.contentWindow?.scrollY ?? 0;
      frame.onload = () => { frame.contentWindow?.scrollTo(0, y); };
      frame.srcdoc = html.replace('<head>', `<head><base href="${esc(d.href)}">`);
      state.textContent = '';
    } catch (err) {
      if (n === seq) state.textContent = err instanceof Error ? err.message : 'Not drawn';
    }
  };

  pick.value = fmt;
  pick.addEventListener('change', () => { fmt = pick.value as Format; lastFormat.set(fmt); paintSide(); void paint(); });
  opts.addEventListener('change', e => {
    const sw = (e.target as Element).closest<HTMLInputElement>('[data-opt]');
    if (!sw) return;
    setExportOpt(sw.dataset.opt as keyof ExportOpts, sw.checked);
    void paint();
  });
  const layer: Layer = openLayer(root, {
    kind: 'dialog', place: 'none', focus: go, backdrop: q('.fe-dlg-bg'),
    keepOnEsc: () => !!document.activeElement?.closest('[data-own-esc]'),
    onClose: () => { seq++; root.remove(); },
  });
  q('[data-close]').addEventListener('click', () => layer.close('api'));
  go.addEventListener('click', () => { layer.close('pick'); void run(fmt, d, page, toast); });
  paintSide();
  void paint();
}

/** Wire the Export button on a markdown file page: a menu of formats, led by the preview window. */
export function wireDocExport(btn: HTMLElement, doc: () => Doc, page: HTMLElement, toast: Toast): void {
  const menu = document.createElement('div');
  menu.className = 'fe-ctx fe-export-menu';
  menu.innerHTML = `<div class="row fe-ctx-item" data-preview title="See it and set it up first">${UI_ICON.eye}<span>Preview</span></div><div class="fe-ctx-sep"></div>`
    + FORMATS.map(f => `<div class="row fe-ctx-item" data-fmt="${f.id}" title="${esc(f.hint)}">${f.icon}<span>${esc(f.label)}</span></div>`).join('');
  let layer: Layer | null = null;
  btn.addEventListener('click', () => { layer = openLayer(menu, { kind: 'popover', anchor: btn, role: 'menu', group: 'menu', label: 'Export' }); });
  menu.addEventListener('click', e => {
    const item = (e.target as Element).closest<HTMLElement>('[data-fmt], [data-preview]');
    if (!item) return;
    layer?.close('pick');
    if ('preview' in item.dataset) { openExportWindow(doc(), page, toast); return; }
    void run(item.dataset.fmt as Format, doc(), page, toast);
  });
}
