// An Office file to read: a workbook as a table with its sheets to pick from, a
// Word file, a deck or an RTF as its pages. Its parts, the XML and pictures it
// is packed from, stay a click away, and any other archive opens on them.
import { emptyHtml } from './empty-state';
import { errorText } from './errors';
import { UI_ICON } from './control-icons';
import { ddHtml, segHtml, upgradeControls, type ValuedEl } from './controls';
import { mountArchive } from './archive-view';
import { notes, type OfficeFile } from './notes';
import { wireTable } from './data-table';
import { numericCols, renderDSVTable, type DSVTable } from './renderers';
import { OFFICE_EXTS, PACKED_OFFICE_EXTS } from './utils';

// Sheet names longer than this in all go in a list instead of side by side.
const NAMES_WIDE = 70;

/** Draw the file at `path`, which the notes host has to open, into `host`. */
export function mountPacked(host: HTMLElement, path: string): void {
  const ext = /\.([^./]+)$/.exec(path)?.[1].toLowerCase() ?? '';
  if (OFFICE_EXTS.has(ext)) mountOffice(host, path, PACKED_OFFICE_EXTS.has(ext)); else void mountArchive(host, path);
}

function mountOffice(host: HTMLElement, path: string, hasParts: boolean): void {
  const box = document.createElement('div');
  box.className = 'fe-of';
  box.innerHTML = '<div class="fe-of-bar"><div class="fe-of-sheets"></div><span class="fe-of-n"></span><div class="fe-of-how"></div></div><div class="fe-of-main fe-fv"></div>';
  host.replaceChildren(box);
  const part = (cls: string) => box.querySelector<HTMLElement>(cls)!;
  const main = part('.fe-of-main'), bar = part('.fe-of-bar'), sheets = part('.fe-of-sheets'), count = part('.fe-of-n'), how = part('.fe-of-how');
  let asked = 0, table: DSVTable | null = null;
  wireTable(main, () => table);

  const paintTable = (f: OfficeFile) => {
    const [head = [], ...rows] = f.rows ?? [];
    table = { head, rows, num: numericCols(f.rows ?? []) };
    main.innerHTML = head.length || rows.length ? renderDSVTable(head, rows, table.num) : emptyHtml('empty', 'An empty sheet', { icon: UI_ICON.file });
    const n = rows.length.toLocaleString('en');
    count.textContent = f.cut ? `First ${n}${f.total ? ` of ${(f.total - 1).toLocaleString('en')}` : ''} rows` : `${n} row${rows.length === 1 ? '' : 's'}`;
  };
  // The page is drawn on white paper, as it prints. It runs nothing and loads nothing from outside the file.
  const paintPage = (f: OfficeFile) => {
    main.innerHTML = '<iframe class="fe-ql-html" sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox" title="The document"></iframe>';
    // Written in rather than set as srcdoc: Quick Look's sizes have no units, which only a page without a doctype reads.
    const doc = main.querySelector('iframe')!.contentDocument!;
    doc.open(); doc.write(f.html ?? ''); doc.close();
    count.textContent = '';
  };
  const paintSheets = (f: OfficeFile) => {
    const names = f.kind === 'table' && f.names.length > 1 ? f.names : [];
    const opts = names.map((n, i) => ({ value: String(i), label: n || `Sheet ${i + 1}` }));
    sheets.innerHTML = !names.length ? '' : names.join('').length + names.length * 4 > NAMES_WIDE ? ddHtml('', opts, 'Sheet') : segHtml('', opts, 'Sheet');
    if (!names.length) return;
    upgradeControls(sheets);
    const pick = sheets.firstElementChild as ValuedEl;
    pick.value = String(f.at);
    pick.addEventListener('change', () => void read(Number(pick.value)));
  };
  async function read(sheet: number): Promise<void> {
    const mine = ++asked;
    if (!sheet) main.innerHTML = emptyHtml('loading', 'Reading…');
    try {
      const f = await notes.office(path, sheet);
      if (mine !== asked || !box.isConnected) return;
      if (!sheets.firstElementChild) paintSheets(f);
      if (f.kind === 'table') paintTable(f); else paintPage(f);
      main.scrollTop = main.scrollLeft = 0;
    } catch (err) {
      if (mine !== asked || !box.isConnected) return;
      main.innerHTML = emptyHtml('failed', errorText(err, 'Opening it'), { icon: UI_ICON.file });
      count.textContent = '';
    }
    bar.hidden = !hasParts && !sheets.firstElementChild && !count.textContent;
  }

  if (hasParts) {
    how.innerHTML = segHtml('', [{ value: 'read', icon: UI_ICON.eye, hint: 'Show it to read' }, { value: 'parts', icon: UI_ICON.fmtCode, hint: 'Show the files it is packed from' }], 'View');
    upgradeControls(how);
    const seg = how.firstElementChild as ValuedEl;
    seg.value = 'read';
    seg.addEventListener('change', () => {
      const parts = seg.value === 'parts';
      if (!how.querySelector(':focus-visible')) (document.activeElement as HTMLElement | null)?.blur();
      sheets.replaceChildren(); count.textContent = ''; table = null;
      if (parts) { asked++; void mountArchive(main, path); } else void read(0);
    });
  }
  void read(0);
}
