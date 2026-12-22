// Search's filters as a small form beside its button: kinds of file, how lately
// changed, words the path must or must not hold. Every change searches again.
import { checkHtml } from './controls';
import { openLayer, type Layer } from './layer';
import { CHANGED, KINDS, type SearchQuery } from './search-query';
import { esc } from './utils';

export function searchFilters(query: () => SearchQuery, set: (change: Partial<SearchQuery>) => void): { toggle(anchor: HTMLElement): void; isOpen(): boolean } {
  const sheet = document.createElement('div');
  sheet.className = 'panel fe-sq-sheet';
  let sheetLayer: Layer | null = null;
  const toggles = (id: string, opts: [string, string][], on: (v: string) => boolean) =>
    `<div class="fe-sq-opts" role="group">${opts.map(([v, label]) => `<button type="button" class="chip${on(v) ? ' on' : ''}" aria-pressed="${on(v)}" data-size="sm" data-${id}="${v}">${esc(label)}</button>`).join('')}</div>`;
  function paintSheet(): void {
    sheet.innerHTML = `<div class="fe-sq-f"><span>Kind</span>${toggles('kind', Object.entries(KINDS).map(([k, v]) => [k, v.label]), v => query().kinds.includes(v))}</div>
      <div class="fe-sq-f"><span>Changed in</span>${toggles('changed', CHANGED, v => query().changed === v)}</div>
      <label class="fe-sq-f"><span>Path has</span><input class="tb" data-size="md" data-path="paths" value="${esc(query().paths.join(', '))}" placeholder="src, docs" spellcheck="false" title="Words the path must hold"></label>
      <label class="fe-sq-f"><span>Path skips</span><input class="tb" data-size="md" data-path="notPaths" value="${esc(query().notPaths.join(', '))}" placeholder="test, old" spellcheck="false" title="Words that leave a path out"></label>
      ${checkHtml('fe-srch-ignored', 'Ignored files too', 'Files git ignores, and packages', query().ignored)}`;
  }
  sheet.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('[data-kind],[data-changed]');
    if (!b) return;
    if (b.dataset.kind) set({ kinds: query().kinds.includes(b.dataset.kind) ? query().kinds.filter(k => k !== b.dataset.kind) : [...query().kinds, b.dataset.kind] });
    else set({ changed: query().changed === b.dataset.changed ? '' : b.dataset.changed! });
    const again = b.dataset.kind ? `[data-kind="${b.dataset.kind}"]` : `[data-changed="${b.dataset.changed}"]`;
    paintSheet();
    sheet.querySelector<HTMLElement>(again)?.focus();
  });
  sheet.addEventListener('change', e => {
    const t = e.target as HTMLInputElement;
    if (t.dataset.path) set({ [t.dataset.path]: t.value.split(',').map(s => s.trim()).filter(Boolean) });
    else if (t.id === 'fe-srch-ignored') set({ ignored: t.checked });
  });
  return {
    toggle(anchor) {
      if (sheetLayer?.open) { sheetLayer.close('api'); return; }
      paintSheet();
      (document.getElementById('fe') ?? document.body).append(sheet);
      sheetLayer = openLayer(sheet, { kind: 'popover', anchor, align: 'end', role: 'dialog', label: 'Filters', group: 'menu', onClose: () => sheet.remove() });
    },
    isOpen: () => !!sheetLayer?.open,
  };
}
