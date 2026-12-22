// Settings, Look: the mode, the palette and the background behind the glass,
// fonts, the app icon and the size of text.
import type { App } from './app';
import { setUiScale } from './chrome';
import type { ValuedEl } from './controls';
import { el, els } from './el';
import { softly } from './motion';
import { LOOK_OFF } from './sky';
import { glowPref, lastLook, motionPref, palettePref, saveSettings, skyPref } from './storage';
import { appIconPref, appIconUrl, applyFonts, fontPrefs, setAppIcon, setThemeMode, wearLook, type ThemeMode } from './theme';

// The four pickers that make the look, by the name their choices share.
const LOOKS = [['bfb-palette', palettePref], ['bfb-sky', skyPref], ['bfb-glow', glowPref], ['bfb-motion', motionPref]] as const;
// The three of them that can be switched off.
const PARTS = [['sky', skyPref], ['glow', glowPref], ['motion', motionPref]] as const;

export function initLookSettings(app: App): { /** Show what is set now. */ paint(): void } {
  const { fe, settings } = app;
  const v = (id: string) => el<ValuedEl>(id);
  const paintLooks = () => {
    for (const [name, pref] of LOOKS) els<HTMLInputElement>(`input[name="${name}"]`).forEach(r => { r.checked = r.value === pref.get(); });
    for (const [kind, pref] of PARTS) (el(`fe-st-${kind}-on`) as HTMLInputElement).checked = pref.get() !== LOOK_OFF[kind];
  };
  els<HTMLInputElement>('input[name="bfb-theme"]').forEach(r => r.addEventListener('change', () => softly(fe, () => setThemeMode(fe, r.value as ThemeMode))));
  for (const [name, pref] of LOOKS) els<HTMLInputElement>(`input[name="${name}"]`).forEach(r => r.addEventListener('change', () => softly(fe, () => { pref.set(r.value); wearLook(fe); paintLooks(); })));
  // Off remembers what was on, so switching back returns to it.
  for (const [kind, pref] of PARTS) el(`fe-st-${kind}-on`).addEventListener('change', e => softly(fe, () => {
    if ((e.target as HTMLInputElement).checked) pref.set(lastLook[kind].get());
    else { lastLook[kind].set(pref.get()); pref.set(LOOK_OFF[kind]); }
    wearLook(fe); paintLooks();
  }));
  for (const k of ['head', 'text', 'code'] as const) v(`fe-st-font-${k}`).addEventListener('change', () => { fontPrefs[k].set(v(`fe-st-font-${k}`).value); applyFonts(fe); });
  els<HTMLInputElement>('input[name="bfb-appicon"]').forEach(r => r.addEventListener('change', () => setAppIcon(r.value)));
  v('fe-st-uiscale').addEventListener('change', () => {
    settings.uiScale = Number(v('fe-st-uiscale').value); saveSettings(settings);
    setUiScale(settings.uiScale);
  });
  const textScale = () => document.documentElement.style.setProperty('--ui-text-scale', String(Number(v('fe-st-rd-size').value) / 15));
  v('fe-st-rd-size').addEventListener('input', textScale);
  v('fe-st-rd-size').addEventListener('change', () => { textScale(); settings.readerSize = Number(v('fe-st-rd-size').value); saveSettings(settings); });
  const paint = () => {
    els<HTMLInputElement>('input[name="bfb-theme"]').forEach(r => { r.checked = r.value === (fe.dataset.mode || 'dark'); });
    paintLooks();
    const icon = appIconPref.get();
    els<HTMLInputElement>('input[name="bfb-appicon"]').forEach(r => {
      r.checked = r.value === icon;
      const img = r.nextElementSibling as HTMLImageElement;
      if (!img.getAttribute('src')) img.src = appIconUrl(r.value);
    });
    v('fe-st-font-head').value = fontPrefs.head.get();
    v('fe-st-font-text').value = fontPrefs.text.get();
    v('fe-st-font-code').value = fontPrefs.code.get();
    v('fe-st-uiscale').value = String(settings.uiScale || 100);
    v('fe-st-rd-size').value = String(settings.readerSize || 15);
  };
  return { paint };
}
