// Settings reached by name from the command palette (⌘K). "Palette: Ocean"
// changes the setting at once; "Settings: Palette" opens Settings at its row.
// A key that changes a setting names that setting's control on its key-map row
// (`setting`), and the row in Settings shows the key beside its name.
import { KEYMAP } from './keymap';
import { keyCap } from './key-overrides';
import type { PaletteItem } from './commands';
import { palettePref, skyPref, glowPref, motionPref, PALETTES, type Pref } from './storage';
import { SKIES, GLOWS, MOTIONS } from './sky';
import { setThemeMode, themeMode, wearLook, type ThemeMode } from './theme';
import { softly } from './motion';
import { revealSetting } from './settings-search';
import { UI_ICON } from './control-icons';
import { PI } from './icons';

interface Pick { title: string; tab: string; control: string; values: [value: string, name: string][]; get(): string; set(fe: HTMLElement, v: string): void }

const word = (s: string) => s[0].toUpperCase() + s.slice(1);
const look = (title: string, name: string, pref: Pref<string>, values: [string, string][]): Pick =>
  ({ title, tab: 'look', control: `input[name="${name}"]`, values, get: () => pref.get(), set: (fe, v) => { pref.set(v); wearLook(fe); } });

export const PICKS: Pick[] = [
  { title: 'Mode', tab: 'look', control: 'input[name="bfb-theme"]', values: [['dark', 'Dark'], ['light', 'Light'], ['system', 'System']],
    get: () => themeMode(), set: (fe, v) => setThemeMode(fe, v as ThemeMode) },
  look('Palette', 'bfb-palette', palettePref, PALETTES.map(p => [p, word(p)])),
  look('Shape', 'bfb-sky', skyPref, SKIES.map(([id, name]) => [id, name])),
  look('Colours', 'bfb-glow', glowPref, GLOWS.map(([id, name]) => [id, name])),
  look('Movement', 'bfb-motion', motionPref, MOTIONS.map(([id, name]) => [id, name])),
];

/** Open Settings at a control's row and flash it. */
export function openSettingAt(open: (tab: string) => void, tab: string, control: string): void {
  open(tab);
  requestAnimationFrame(() => { const row = document.querySelector(control)?.closest('.fe-set'); if (row) revealSetting(row); });
}

/** The palette's rows for the looks: one per value each could change to, applied at once. */
export function settingItems(fe: HTMLElement): PaletteItem[] {
  return PICKS.flatMap(p => p.values.filter(([v]) => v !== p.get()).map(([v, name]) => ({
    title: `${p.title}: ${name}`, group: 'Change a look', tab: 'settings' as const, icon: UI_ICON.appearance, run: () => softly(fe, () => p.set(fe, v)),
  })));
}

const text = (e: Element | null | undefined): string => {
  // A name can carry the key that changes it, which is no part of the name.
  const own = e?.cloneNode(true) as Element | undefined;
  own?.querySelectorAll('[data-key-of]').forEach(k => k.remove());
  return own?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
};

/** Every row of a dialog's tabs as a palette row that opens the dialog there and flashes it.
 *  Read from the dialog itself, so a row added to Settings or Help is found with no list to keep. */
function dialogRows(id: string, unit: string, group: string, tab: 'settings' | 'help', icon: string, open: (tab: string) => void): PaletteItem[] {
  const root = document.getElementById(id);
  if (!root) return [];
  return [...root.querySelectorAll<HTMLElement>('.fe-dlg-pane[data-tab]')].flatMap(pane => {
    const where = text(root.querySelector(`.fe-dlg-tab[data-tab="${pane.dataset.tab}"] b`));
    return [...pane.querySelectorAll<HTMLElement>(unit)].flatMap(row => {
      const title = text(row.querySelector('.fe-set-l, .fe-hc-tx > b, .fe-hj-h > b'));
      const card = text(row.closest('section')?.querySelector('h3 > span, h3'));
      if (!title) return [];
      return [{ title, sub: [where, card && card !== title && card !== where ? card : ''].filter(Boolean).join(' · '), group, tab, icon,
        run: () => { open(pane.dataset.tab!); requestAnimationFrame(() => revealSetting(row)); } }];
    });
  });
}

/** Every Settings row, by its name, under its tab and card. */
export const settingRows = (open: (tab: string) => void): PaletteItem[] => dialogRows('fe-settings-modal', '.fe-set', 'Settings', 'settings', PI.gear, open);
/** Every Help card, by its title, under its tab. */
export const helpRows = (open: (tab: string) => void): PaletteItem[] => dialogRows('fe-help-modal', '.fe-hc, .fe-hj', 'Help', 'help', PI.help, open);

/** Show, beside each Settings row's name, the keys of the actions that change it. */
export function paintSettingKeys(root: ParentNode): void {
  for (const d of KEYMAP) {
    if (!d.setting) continue;
    const name = root.querySelector(d.setting)?.closest('.fe-set')?.querySelector('.fe-set-l');
    if (name && !name.querySelector(`[data-key-of="${d.id}"]`)) name.insertAdjacentHTML('beforeend', keyCap(d.id, 'fe-set-key'));
  }
}
