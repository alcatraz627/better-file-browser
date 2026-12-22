// Settings, Data: an export is a dated file, and an import says what it would
// change before it does. A reset and an import both leave an Undo that survives
// the reload that follows.
import type { App } from './app';
import { el } from './el';
import { EXPORT_PARTS, keepKey, partOn, WEB_UNDO_KEY, webKey, webValueOk } from './export-parts';
import { kvFlush, kvGet } from './kv';
import { reload } from './nav';
import { exportAll, importPlan, planImport, resetPreferences, saveSettings, takeUndo, undoWrites, type ImportPlan } from './storage';

// Reload once the writes have reached storage, and not before the toast has been seen.
const reloadWhenSaved = (say: (msg: string) => void): void => {
  void Promise.all([kvFlush(), new Promise(r => setTimeout(r, 600))]).then(([stored]) => {
    if (stored) reload(); else say('Chrome did not store every change. Nothing was reloaded, and this page still has them.');
  });
};

// What a stored key is called on screen, for the import preview.
const KEY_NAMES: Record<string, string> = {
  'bfb-settings-v1': 'Settings', 'bfb-saved-v1': 'Saved', 'bfb-recents-v1': 'History', 'bfb-ask-history-v1': 'Ask chats', 'bfb-tags-v1': 'Tags', 'bfb-tag-colours-v1': 'Tag colours',
  'bfb-icon-rules-v1': 'Icon rules', 'bfb-palette': 'Palette', 'bfb-sky': 'Gradient shape', 'bfb-glow': 'Gradient colours', 'bfb-motion': 'Gradient movement', 'bfb-sky-last': 'Last gradient shape', 'bfb-glow-last': 'Last gradient colours', 'bfb-motion-last': 'Last gradient movement', 'bfb-theme': 'Mode', 'bfb-view': 'View', 'bfb-sort-v1': 'Sort', 'bfb-group-v1': 'Group', 'bfb-density': 'Detail',
  'bfb-font-text': 'Text font', 'bfb-font-head': 'Heading font', 'bfb-font-code': 'Code font', 'bfb-app-icon': 'App icon', 'bfb-col-widths-v1': 'Column widths', 'bfb-keys-v1': 'Keys', 'bfb-key-own-v1': 'Your keys', 'bfb-preview-layout-v1': 'Preview',
};
const keyName = (k: string) => KEY_NAMES[k] ?? k.replace(/^bfb-/, '').replace(/-v\d+$/, '').replace(/-/g, ' ').replace(/^./, c => c.toUpperCase());
const listSize = (text: string | null | undefined): number | null => { try { const v = JSON.parse(text ?? 'null') as unknown; return Array.isArray(v) ? v.length : null; } catch { return null; } };

export function initDataSettings(settings: App['settings'], toast: App['toast']): void {
  const stamp = () => { const d = new Date(), two = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}`; };
  // Export holds the parts switched on under it; dark mode and marks live outside the text store.
  const partsBox = el('fe-st-export-parts');
  partsBox.addEventListener('change', e => {
    const sw = e.target as HTMLInputElement;
    if (!sw.dataset.part) return;
    settings.exportParts = { ...settings.exportParts, [sw.dataset.part]: sw.checked };
    saveSettings(settings);
    el<HTMLButtonElement>('fe-st-export').disabled = !EXPORT_PARTS.some(p => partOn(settings.exportParts, p));
  });
  el('fe-st-export').addEventListener('click', async () => {
    const data: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(exportAll())) if (keepKey(k, settings.exportParts)) data[k] = v;
    const webPart = EXPORT_PARTS.find(p => p.id === 'web')!;
    if (partOn(settings.exportParts, webPart) && typeof chrome !== 'undefined' && chrome.storage?.local) {
      const all = await chrome.storage.local.get(null);
      for (const [k, v] of Object.entries(all)) if (webKey(k)) data[k] = v;
    }
    const blob = new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `bfb-settings-${stamp()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
    toast(`Saved ${a.download}`);
  });
  const planBox = el('fe-st-import-plan');
  let pending: ImportPlan | null = null;
  let pendingWeb: Record<string, unknown> = {};
  const hidePlan = () => { pending = null; pendingWeb = {}; planBox.hidden = true; };
  // A list says how its size changes, so an import that would cut Saved says so.
  const short = (keys: string[], plan: ImportPlan) => keys.map(k => {
    const was = listSize(kvGet(k)), next = listSize(plan.writes[k]);
    return keyName(k) + (was !== null && next !== null && was !== next ? `: ${was} to ${next}` : '');
  }).slice(0, 6).join(', ') + (keys.length > 6 ? `, and ${keys.length - 6} more` : '');
  el('fe-st-import').addEventListener('click', () => el<HTMLInputElement>('fe-st-import-file').click());
  el<HTMLInputElement>('fe-st-import-file').addEventListener('change', function () {
    const f = this.files?.[0];
    this.value = '';
    if (!f) return;
    f.text().then(text => {
      const data = JSON.parse(text) as Record<string, unknown>;
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('not an export');
      // Dark mode and marks go back into chrome.storage as the objects they are.
      pendingWeb = {};
      let badWeb = 0;
      for (const k of Object.keys(data)) {
        if (!webKey(k)) continue;
        // A value of the wrong shape would stop Lights or Marks reading their own data, so it stays out.
        if (webValueOk(k, data[k])) pendingWeb[k] = data[k]; else badWeb++;
        delete data[k];
      }
      const webCount = Object.keys(pendingWeb).length;
      const plan = planImport(data);
      if (!plan.changed.length && !plan.added.length && !webCount) { hidePlan(); toast('Nothing to change: this export matches what you have'); return; }
      pending = plan;
      el('fe-st-import-plan-tx').textContent = `This file changes ${plan.changed.length} ${plan.changed.length !== 1 ? 'items' : 'item'}${plan.changed.length ? ` (${short(plan.changed, plan)})` : ''}`
        + ` and adds ${plan.added.length}${plan.added.length ? ` (${short(plan.added, plan)})` : ''}. ${plan.same} already match.`
        + (webCount ? ` It also replaces dark mode choices and marks with the file's (${webCount} ${webCount === 1 ? 'entry' : 'entries'}).` : '')
        + (badWeb ? ` ${badWeb} damaged ${badWeb === 1 ? 'entry is' : 'entries are'} left out.` : '');
      planBox.hidden = false;
    }).catch(() => { hidePlan(); toast('That file is not a JSON export'); });
  });
  el('fe-st-import-cancel').addEventListener('click', hidePlan);
  el('fe-st-import-apply').addEventListener('click', () => {
    if (!pending) return;
    const n = importPlan(pending);
    const web = pendingWeb;
    const webKeys = Object.keys(web);
    hidePlan();
    toast(`Imported ${n} setting${n !== 1 ? 's' : ''}${webKeys.length ? ' and dark mode and marks' : ''}, reloading`);
    if (!webKeys.length || typeof chrome === 'undefined' || !chrome.storage?.local) { reloadWhenSaved(toast); return; }
    // What the import replaces is kept first, so the Undo after the reload can put it back.
    void chrome.storage.local.get(webKeys).then(async was => {
      const old: Record<string, unknown> = {};
      for (const k of webKeys) old[k] = k in was ? was[k] : null;
      await chrome.storage.local.set({ [WEB_UNDO_KEY]: { at: Date.now(), old }, ...web });
    }).finally(() => reloadWhenSaved(toast));
  });
  el('fe-st-reset').addEventListener('click', () => {
    const n = resetPreferences();
    toast(`Reset ${n} setting${n !== 1 ? 's' : ''}, reloading`);
    reloadWhenSaved(toast);
  });
  // After a reset or an import, the reloaded page offers to take it back, once.
  const undo = takeUndo();
  // An import's dark mode and marks are put back with it, or on their own when nothing else changed.
  const putWebBack = async (): Promise<boolean> => {
    if (typeof chrome === 'undefined' || !chrome.storage?.local) return false;
    const rec = (await chrome.storage.local.get(WEB_UNDO_KEY))[WEB_UNDO_KEY] as { at: number; old: Record<string, unknown> } | undefined;
    if (!rec || Date.now() - rec.at > 120_000) return false;
    const gone = Object.keys(rec.old).filter(k => rec.old[k] === null);
    const kept = Object.fromEntries(Object.entries(rec.old).filter(([, v]) => v !== null));
    if (gone.length) await chrome.storage.local.remove(gone);
    await chrome.storage.local.set(kept);
    await chrome.storage.local.remove(WEB_UNDO_KEY);
    return true;
  };
  if (undo) toast(`${undo.label}: ${undo.count} setting${undo.count !== 1 ? 's' : ''}`, 12_000, { label: 'Undo', run: () => { undoWrites(undo); void putWebBack().finally(() => { toast('Put back, reloading'); reloadWhenSaved(toast); }); } });
  else if (typeof chrome !== 'undefined') void chrome.storage?.local?.get(WEB_UNDO_KEY).then(r => {
    const rec = r[WEB_UNDO_KEY] as { at: number } | undefined;
    if (rec && Date.now() - rec.at < 120_000) toast('Imported dark mode and marks', 12_000, { label: 'Undo', run: () => { void putWebBack().then(() => toast('Put back')); } });
  });
}
