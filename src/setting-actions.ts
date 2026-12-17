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

/** The palette's rows for settings: one to open each in Settings, and one per value it could change to. */
export function settingItems(fe: HTMLElement, open: (tab: string) => void): PaletteItem[] {
  return PICKS.flatMap(p => [
    { title: `Settings: ${p.title}`, group: 'Settings', icon: PI.gear, run: () => openSettingAt(open, p.tab, p.control) },
    ...p.values.filter(([v]) => v !== p.get()).map(([v, name]) => ({
      title: `${p.title}: ${name}`, group: 'Settings', icon: UI_ICON.appearance, run: () => softly(fe, () => p.set(fe, v)),
    })),
  ]);
}

/** Show, beside each Settings row's name, the keys of the actions that change it. */
export function paintSettingKeys(root: ParentNode): void {
  for (const d of KEYMAP) {
    if (!d.setting) continue;
    const name = root.querySelector(d.setting)?.closest('.fe-set')?.querySelector('.fe-set-l');
    if (name && !name.querySelector(`[data-key-of="${d.id}"]`)) name.insertAdjacentHTML('beforeend', keyCap(d.id, 'fe-set-key'));
  }
}
