// The right-click menu on a file or folder: which rows it has, in which
// sections, in what order. Settings, Tools, File menu changes all three; what
// a row does stays with the listing.
import { UI_ICON } from './control-icons';
import { PI } from './icons';
import type { Settings } from './types';

/** A row of the file menu; `cmd` is the key-map action it does too, whose key it shows. */
export interface MenuRow { id: string; label: string; icon: string; cmd?: string }
export const MENU_ROWS: MenuRow[] = [
  { id: 'finder', label: 'Open in Finder', icon: UI_ICON.external },
  { id: 'pv', label: 'Preview', icon: UI_ICON.eye, cmd: 'look' },
  { id: 'save', label: 'Save', icon: PI.bm },
  { id: 'rename', label: 'Rename', icon: UI_ICON.rename, cmd: 'list-rename' },
  { id: 'ask', label: 'Ask', icon: UI_ICON.ai },
  { id: 'cp-path', label: 'Copy path', icon: UI_ICON.copyPath, cmd: 'copy-path' },
  { id: 'cp-name', label: 'Copy name', icon: UI_ICON.copyName, cmd: 'copy-name' },
  { id: 'cp-phone', label: 'Copy link', icon: UI_ICON.phone },
  { id: 'cp-text', label: 'Copy contents', icon: UI_ICON.copy },
  { id: 'keep', label: 'Keep as tab', icon: UI_ICON.tab, cmd: 'open-bg' },
  { id: 'term', label: 'Open in terminal', icon: UI_ICON.terminal },
  { id: 'zed', label: 'Open in Zed', icon: UI_ICON.external },
  { id: 'vscode', label: 'Open in VS Code', icon: UI_ICON.external },
  { id: 'own', label: 'Your commands', icon: UI_ICON.terminal },
  { id: 'trash', label: 'Move to Trash', icon: UI_ICON.trash, cmd: 'list-trash' },
];
export const DEFAULT_SECTIONS = [['finder', 'pv', 'save'], ['rename', 'ask'], ['cp-path', 'cp-name', 'cp-phone', 'cp-text'], ['keep', 'term', 'zed', 'vscode', 'own'], ['trash']];
// On a phone the rows that open something on the Mac stand together, after what the phone itself can do.
const PHONE_SECTIONS = [['pv', 'save'], ['rename', 'ask'], ['cp-path', 'cp-name', 'cp-phone', 'cp-text'], ['keep', 'finder', 'term', 'zed', 'vscode', 'own'], ['trash']];
const KNOWN = new Set(MENU_ROWS.map(r => r.id));

/** The menu's sections. A row added to bfb after the owner arranged theirs joins the section its usual neighbours are in. */
export function menuSections(s: Pick<Settings, 'fileMenu'>, phone = !!globalThis.document?.documentElement.classList.contains('bfb-web')): string[][] {
  const saved = s.fileMenu?.sections;
  if (!Array.isArray(saved)) return (phone ? PHONE_SECTIONS : DEFAULT_SECTIONS).map(g => [...g]);
  const seen = new Set<string>();
  const out = saved.map(g => (Array.isArray(g) ? g : []).filter(id => KNOWN.has(id) && !seen.has(id) && !!seen.add(id)));
  for (const { id } of MENU_ROWS) {
    if (seen.has(id)) continue;
    const near = DEFAULT_SECTIONS.find(g => g.includes(id))!;
    (out.find(g => g.some(x => near.includes(x))) ?? out[out.length - 1] ?? (out.push([]), out[0])).push(id);
  }
  return out.filter(g => g.length);
}

export const menuHidden = (s: Pick<Settings, 'fileMenu'>): Set<string> =>
  new Set(Array.isArray(s.fileMenu?.hidden) ? s.fileMenu.hidden.filter(id => KNOWN.has(id)) : []);

/** The menu's markup: `row` draws one, or '' where it does not apply. A section with nothing to show leaves no line behind. */
export function fileMenuHtml(s: Pick<Settings, 'fileMenu'>, row: (id: string) => string): string {
  const off = menuHidden(s);
  return menuSections(s).map(g => g.filter(id => !off.has(id)).map(row).join('')).filter(Boolean).join('<div class="fe-ctx-sep"></div>');
}
