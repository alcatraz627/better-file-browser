// The large search window: the results beside a preview of the one picked, its
// line lit where it stands in the file.
import type { App } from './app';
import { UI_ICON } from './control-icons';
import { mountFileView } from './file-view';
import { marked } from './marked';
import { notes, type FoundFile } from './notes';
import { isWebPath } from './places';
import { fileHref } from './utils';

export const base = (p: string) => p.split('/').filter(Boolean).pop() ?? '/';
export const dirOf = (p: string) => p.replace(/\/$/, '').replace(/\/[^/]*$/, '');

export interface SearchWindowHost {
  /** Where the results are listed. */
  list: HTMLElement;
  /** A path as it reads on screen, "~" for home. */
  short(path: string): string;
  close(how: 'esc'): void;
  /** Names a row for as long as this search stands, so the same one is not read twice. */
  key(row: HTMLElement): string;
  file(path: string): FoundFile | undefined;
}

export function searchWindow(app: App, o: SearchWindowHost) {
  const win = document.createElement('div');
  win.className = 'fe-dlg fe-srch-win';
  win.innerHTML = `<div class="fe-dlg-bg scrim"></div><div class="panel fe-srch-box" role="dialog" aria-label="Search"><div class="fe-srch-left"></div>
    <div class="fe-srch-pv"><div class="bar fe-srch-pv-h" hidden><a class="fe-srch-pv-n"></a><span class="fe-srch-dir"></span><span data-modes hidden></span><button type="button" class="btn" data-variant="solid" data-open title="Open this file">${UI_ICON.external}Open</button></div><div class="fe-srch-pv-b"></div></div></div>`;
  const pv = <T extends HTMLElement = HTMLElement>(s: string) => win.querySelector<T>(s)!;
  const view = mountFileView({ body: pv('.fe-srch-pv-b'), modes: pv('.fe-srch-pv-h [data-modes]'), notify: app.toast, onText: () => {}, onKey: t => { if (t === 'Esc') o.close('esc'); } });
  let pvAt = '', pvSeq = 0;
  async function preview(row: HTMLElement): Promise<void> {
    if (!row.dataset.path) return;
    o.list.querySelectorAll('.on').forEach(r => r.classList.remove('on'));
    row.classList.add('on');
    const at = o.key(row);
    if (!win.isConnected || at === pvAt) return;
    pvAt = at;
    const mine = ++pvSeq, path = row.dataset.path, body = pv('.fe-srch-pv-b');
    pv('.fe-srch-pv-h').hidden = false;
    pv('.fe-srch-pv-n').textContent = base(path);
    pv('.fe-srch-pv-h .fe-srch-dir').textContent = o.short(dirOf(path));
    const f = o.file(path), n = Number(row.dataset.line ?? f?.lines[0]?.n ?? 0);
    view.clear();
    if (path.endsWith('/') || isWebPath(path)) { body.innerHTML = ''; return; }
    if (!n) { view.show({ name: base(path), href: fileHref(path), isDir: false, isParent: false, isHidden: false, rawBytes: -1, dateMs: NaN, dateStr: '' }); return; }
    const r = await notes.around(path, n).catch(() => null);
    if (mine !== pvSeq) return;
    if (!r) { body.innerHTML = '<p class="fe-home-none">This file could not be read</p>'; return; }
    const hits = new Map(f?.lines.map(l => [l.n, l]) ?? []);
    const spans = (text: string, l?: FoundFile['lines'][number]): [number, number][] => {
      // The result's line may be shortened; its marked words are found again in the full one.
      const out: [number, number][] = [];
      for (const [a, b] of l?.at ?? []) { const w = l!.text.slice(a, b), i = text.indexOf(w, out.length ? out[out.length - 1][1] : 0); if (w && i >= 0) out.push([i, i + w.length]); }
      return out;
    };
    body.innerHTML = `<pre class="fe-srch-ctx">${r.lines.map((t, i) => { const no = r.from + i; return `<span class="fe-srch-cl${no === n ? ' at' : ''}"><i>${no}</i><span>${marked(t, spans(t, hits.get(no))) || ' '}</span></span>`; }).join('')}</pre>`;
    body.querySelector('.at')?.scrollIntoView({ block: 'center' });
  }
  return {
    win, part: pv, preview,
    clear(): void { pvAt = ''; view.clear(); pv('.fe-srch-pv-h').hidden = true; },
  };
}
