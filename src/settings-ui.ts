// The Settings and Help dialogs: filling the controls from the live
// settings, saving every change as it happens, the icon-rule editor, and the
// AI status.
import { mountPreview } from './settings-preview';
import { designTab } from './design-parts';
import { wireLookControls } from './dp-look';
import type { App } from './app';
import type { Listing } from './listing';
import type { SortConfig, GroupMode } from './types';
import { el, els } from './el';
import { fileHref } from './utils';
import { viewPref, TERMINAL_CMDS, DEFAULT_SETTINGS, getView, saveSettings, getPreviewLayout, getSortConfig, getGroupMode, saveSortConfig, saveGroupMode, homeDir, densityPref, hiddenPref, dirsFirstPref, saveColWidths, notesFolder } from './storage';
import { initOpenWithSettings } from './settings-open-with';
import { initLensSettings } from './settings-lenses';
import { initFileMenuSettings } from './settings-file-menu';
import { initFolderViewSettings } from './settings-folder-views';
import { initSettingsSearch, resetSettingsSearch } from './settings-search';
import { notes } from './notes';
import { copyWithCheck } from './copy-done';
import { aiChanged } from './llm';
import { initAiSettings } from './settings-ai';
import { initAiFileSettings } from './settings-ai-files';
import { initSidebarSettings } from './settings-sidebar';
import { mountDialog } from './dialog';
import { wireKeyboardMap, drawHelp } from './help';
import { initKeySettings } from './settings-keys';
import { onKeysChange, shownKey } from './key-overrides';
import { paintSettingKeys } from './setting-actions';
import { setColumn, parseExcludedExtensions, savedColumnMode } from './file-page';
import { tocPref } from './file-rail';
import { modePref } from './file-editor';
import { askSidebar, chooseSidebar } from './side-shown';
import { setPreviewMode, resetPreviewSizes } from './preview';
import { upgradeControls, type ValuedEl } from './controls';

import { initPhoneSettings, onPhone } from './phone';
import { mountTagColours } from './tag-colours';
import { setTooltips, setTooltipKeyNames } from './tooltip';
import { savedWhere, onSavedWhere, enableSavedFolder } from './saved-sync';
import { initWebSettings } from './settings-web';
import { EXPORT_PARTS, partOn } from './export-parts';
import { initIconRules } from './settings-rules';
import { initDataSettings } from './settings-data';
import { initEditFolders } from './settings-edit-folders';
import { initLookSettings } from './settings-look';
import { initSettingsSpeak } from './settings-speak';

/// Home's address (~/#home), the same one the toolbar button and a new tab open; empty until bfb has seen the home folder.
function homeAddress(): string {
  const home = homeDir(decodeURIComponent(location.pathname));
  return home ? fileHref(home + '/') + '#home' : '';
}

let paintDpLook = () => {};

export function initSettingsUi(app: App, listing: Listing): void {
  const { fe, settings, toast } = app;
  const v = <T extends HTMLElement = ValuedEl>(id: string) => el(id) as unknown as T;
  upgradeControls(el('fe-settings-modal'));
  const refreshWeb = initWebSettings(toast);
  const refreshOpenWith = initOpenWithSettings(settings, toast);
  const refreshLenses = initLensSettings(app, settings, toast);
  const refreshFileMenu = initFileMenuSettings(settings, toast);
  const refreshFolderViews = initFolderViewSettings(app, listing, toast);
  const resetKeys = initKeySettings(toast);

  const look = initLookSettings(app);
  const rules = initIconRules(app, listing, toast);
  const refreshAi = initAiSettings(settings, toast), refreshRules = initAiFileSettings(settings, toast);
  const paintSidebar = initSidebarSettings(settings, toast);

  // Open.
  function updateTermHint(): void {
    const term = settings.terminalApp || 'ghostty';
    const cmd = term === 'custom' ? (settings.terminalCmd || '') : (TERMINAL_CMDS[term] || '');
    el('fe-st-term-hint').textContent = cmd ? cmd.replace(/\$\{p\}/g, app.folderPath) : '';
  }
  const refreshPhone = initPhoneSettings(toast);
  const refreshTagColours = mountTagColours(el('fe-st-tags'), { root: () => notesFolder(settings), toast, refresh: () => { app.refreshSaved(); app.refreshNotes(); } });
  // Mounted before the dialog, which names the first tab as it mounts.
  const preview = mountPreview(el('fe-settings-modal')), design = designTab(el('fe-settings-modal'));
  const settingsDlg = mountDialog('fe-settings-modal', { onOpen: () => resetKeys(), onTab: tab => { preview.tab(tab); if (tab === 'design') design(); }, onClose: () => { hushed(); rules.close(); resetKeys(); resetSettingsSearch(el('fe-settings-modal')); } });
  const hushed = initSettingsSpeak(el('fe-settings-modal'), () => settingsDlg);
  initSettingsSearch(el('fe-settings-modal'));
  paintSettingKeys(el('fe-settings-modal'));
  // Where Saved and tag colours live right now, in the words the Saved lens uses.
  function paintSavedRow(): void {
    const { where, why } = savedWhere();
    const inFolder = where === 'folder';
    el('fe-st-saved-where').textContent = inFolder ? 'In your notes folder' : where === 'unreachable' ? 'Last copy: folder not answering' : 'Only in this browser';
    el('fe-st-saved-move').hidden = !why.includes('moved back');
    el('fe-st-tags-note').textContent = (inFolder ? 'A tag’s colour is kept in the notes folder, so it looks the same on every device.' : 'Tag colours stay in this browser until Saved moves to a notes folder.') + ' Renaming a tag changes it on every note and save.';
  }
  onSavedWhere(paintSavedRow);
  el('fe-st-saved-move').addEventListener('click', () => void enableSavedFolder());
  // The samples in the dialog follow the settings they show.
  const paintSamples = () => {
    el('fe-st-readsample').dataset.col = v('fe-st-rd-column').value;
  };
  function openSettings(tab?: string): void {
    refreshPhone();
    refreshTagColours();
    paintSavedRow();
    look.paint();
    v('fe-st-density').value = String(densityPref.get());
    el<HTMLInputElement>('fe-st-tooltips').checked = settings.tooltips !== false;
    el<HTMLInputElement>('fe-st-page-comments').checked = settings.pageComments !== false;
    v('fe-st-defview').value = getView();
    refreshFolderViews();
    const order = getSortConfig();
    v('fe-st-sort').value = order.col ?? '';
    v('fe-st-sort-dir').value = order.dir;
    v('fe-st-group').value = getGroupMode();
    el<HTMLInputElement>('fe-st-hidden').checked = fe.classList.contains('show-hidden') || hiddenPref.get();
    el<HTMLInputElement>('fe-st-dirs-first').checked = dirsFirstPref.get();
    el<HTMLInputElement>('fe-st-toc').checked = tocPref.get();
    paintDpLook();
    v('fe-st-edit-mode').value = modePref.get() || 'raw';
    v('fe-st-datefmt').value = settings.dateFormat || 'short';
    v('fe-st-click').value = settings.clickOpens || 'look';
    v('fe-st-panel').value = getPreviewLayout().mode;
    el<HTMLInputElement>('fe-st-sidebar').checked = settings.showSidebar !== false;
    el<HTMLInputElement>('fe-st-dock-fold').checked = settings.dockFoldsSidebar !== false;
    paintSidebar();
    v('fe-st-pan').value = settings.panKey ?? 'Shift';
    refreshOpenWith();
    refreshLenses();
    refreshFileMenu();
    el<HTMLInputElement>('fe-st-newtab-home').checked = settings.newTabHome === true;
    el<HTMLInputElement>('fe-st-home-url').value = homeAddress();
    v('fe-st-terminal').value = settings.terminalApp || 'ghostty';
    el('fe-st-term-custom-row').hidden = settings.terminalApp !== 'custom';
    el<HTMLInputElement>('fe-st-term-custom').value = settings.terminalCmd || '';
    v('fe-st-rd-column').value = savedColumnMode(settings.readerColumn);
    v('fe-st-rd-lh').value = String(settings.readerLineHeight || 1.65);
    v('fe-st-rd-code').value = String(settings.readerCodeSize || 13);
    el<HTMLInputElement>('fe-st-wrap').checked = settings.wrapLines !== false;
    el<HTMLInputElement>('fe-st-follow').checked = settings.followDisk !== false;
    for (const sw of els<HTMLInputElement>('#fe-st-export-parts [data-part]')) sw.checked = partOn(settings.exportParts, EXPORT_PARTS.find(p => p.id === sw.dataset.part)!);
    el<HTMLButtonElement>('fe-st-export').disabled = !EXPORT_PARTS.some(p => partOn(settings.exportParts, p));
    el<HTMLInputElement>('fe-st-local-only').checked = settings.localOnly === true;
    v('fe-st-filepages').value = settings.renderFilePages || 'all';
    const excluded = Array.isArray(settings.excludedFileExtensions) ? settings.excludedFileExtensions : DEFAULT_SETTINGS.excludedFileExtensions ?? [];
    v('fe-st-excluded-exts').value = excluded.map(x => '.' + x).join(', ');
    el<HTMLInputElement>('fe-st-notes-root').value = settings.notesRoot || '';
    el<HTMLInputElement>('fe-st-feedback').value = settings.feedbackFile || '';
    renderEditList();
    updateTermHint();
    rules.render();
    refreshAi(); refreshRules();
    paintSamples();
    void refreshWeb();
    settingsDlg.open(tab);
  }

  // The gear in a web page's panel, and Chrome's Options item, open Settings on a tab here.
  chrome.runtime?.onMessage?.addListener((msg, _sender, reply) => {
    if (msg?.type !== 'bfb-open-settings') return;
    openSettings(typeof msg.tab === 'string' ? msg.tab : undefined);
    reply({ ok: true });
  });

  el('fe-settings-btn').addEventListener('click', () => openSettings());
  const helpDlg = mountDialog('fe-help-modal');
  wireKeyboardMap(el('fe-help-modal'));
  // Help shows the keys in force, so it is drawn again when one changes.
  onKeysChange(() => drawHelp(el('fe-help-modal')));
  // ⌘↩ is one key in the editor and another in a comment box, and each can be moved alone.
  setTooltipKeyNames((key, at) => shownKey(key, at.closest('#fe-ed-bar, #fe-fe-bar') ? ['editor'] : at.closest('.fe-cm-th') ? ['comment'] : ['file', 'tree']));
  el('fe-help-modal').addEventListener('click', e => { if ((e.target as Element).closest('.fe-km-edit')) { helpDlg.close(); openSettings('keys'); } });
  el('fe-help-btn').addEventListener('click', () => helpDlg.open());
  el('fe-st-keys').addEventListener('click', () => { settingsDlg.close(); helpDlg.open('keys'); });
  app.openHelp = tab => helpDlg.open(tab);
  app.openSettings = openSettings;

  // The same scale as the toolbar's Detail slider: moving this one moves that one.
  v('fe-st-density').addEventListener('change', () => {
    listing.setDensity(Number(v('fe-st-density').value));
  });
  el<HTMLInputElement>('fe-st-page-comments').addEventListener('change', function () { settings.pageComments = this.checked; saveSettings(settings); });
  el<HTMLInputElement>('fe-st-tooltips').addEventListener('change', function () {
    settings.tooltips = this.checked; saveSettings(settings);
    setTooltips(this.checked);
  });

  // A path outside the notes folder, or one that is not Markdown, is put right rather than kept.
  el<HTMLInputElement>('fe-st-feedback').addEventListener('change', function () {
    const typed = this.value.trim().replace(/^\/+/, '');
    const bad = typed.split('/').includes('..');
    const name = !typed || bad ? '' : /\.md$/i.test(typed) ? typed : `${typed}.md`;
    if (bad) toast('That is outside the notes folder');
    this.value = name;
    settings.feedbackFile = name || undefined; saveSettings(settings);
  });

  // Folders.
  // These are the defaults. A folder that keeps its own view is left as it is.
  v('fe-st-defview').addEventListener('change', () => { viewPref.set(v('fe-st-defview').value); if (!listing.keptHere()) listing.setView(v('fe-st-defview').value); });
  const applyOrder = () => {
    const sort = { col: (v('fe-st-sort').value || null) as SortConfig['col'], dir: v('fe-st-sort-dir').value as SortConfig['dir'] };
    const group = v('fe-st-group').value as GroupMode;
    if (listing.keptHere()) { saveSortConfig(sort); saveGroupMode(group); } else listing.setOrder(sort, group);
  };
  // A direction means nothing on the folder's own order, so choosing one sorts by name, as the toolbar does.
  el('fe-st-sort-dir').addEventListener('change', () => { if (!v('fe-st-sort').value) v('fe-st-sort').value = 'name'; });
  ['fe-st-sort', 'fe-st-sort-dir', 'fe-st-group'].forEach(id => el(id).addEventListener('change', applyOrder));
  el<HTMLInputElement>('fe-st-hidden').addEventListener('change', function () { listing.setHidden(this.checked); });
  el<HTMLInputElement>('fe-st-dirs-first').addEventListener('change', function () { listing.setDirsFirst(this.checked); });
  paintDpLook = wireLookControls('fe-st-dp');
  el<HTMLInputElement>('fe-st-toc').addEventListener('change', function () { tocPref.set(this.checked); });
  v('fe-st-edit-mode').addEventListener('change', () => modePref.set(v('fe-st-edit-mode').value));
  v('fe-st-datefmt').addEventListener('change', () => { settings.dateFormat = v('fe-st-datefmt').value as 'short' | 'full'; saveSettings(settings); listing.applyAll(); });
  v('fe-st-click').addEventListener('change', () => { settings.clickOpens = v('fe-st-click').value as 'look' | 'go'; saveSettings(settings); });
  v('fe-st-panel').addEventListener('change', () => {
    setPreviewMode(v('fe-st-panel').value as 'modal' | 'side');
    toast('The next preview opens there');
  });
  el('fe-st-panel-reset').addEventListener('click', () => {
    resetPreviewSizes();
    settings.sidebarWidth = undefined; saveSettings(settings);
    el('fe-side').style.width = '';
    saveColWidths({});
    toast('Dragged sizes reset; columns from the next folder on');
  });
  el<HTMLInputElement>('fe-st-sidebar').addEventListener('change', function () {
    settings.showSidebar = this.checked; saveSettings(settings);
    chooseSidebar(this.checked);
  });
  el<HTMLInputElement>('fe-st-dock-fold').addEventListener('change', function () {
    settings.dockFoldsSidebar = this.checked; saveSettings(settings);
    // A docked preview already open makes or gives back its room now.
    if (document.querySelector<HTMLElement>('#fe-qlook.side')?.checkVisibility()) askSidebar('dock', this.checked ? false : null);
  });
  el<HTMLInputElement>('fe-st-newtab-home').addEventListener('change', function () {
    settings.newTabHome = this.checked; saveSettings(settings);
    toast(this.checked ? 'New tabs open Home' : 'New tabs open Chrome’s page');
  });
  el('fe-st-home-copy').addEventListener('click', function () {
    void copyWithCheck(this, homeAddress()).then(ok => { if (!ok) toast('Copy failed'); });
  });
  el<HTMLInputElement>('fe-st-home-url').addEventListener('focus', function () { this.select(); });
  v('fe-st-pan').addEventListener('change', () => { settings.panKey = v('fe-st-pan').value as typeof settings.panKey; saveSettings(settings); });
  v('fe-st-terminal').addEventListener('change', () => {
    settings.terminalApp = v('fe-st-terminal').value; saveSettings(settings);
    el('fe-st-term-custom-row').hidden = settings.terminalApp !== 'custom';
    updateTermHint();
  });
  el<HTMLInputElement>('fe-st-term-custom').addEventListener('input', function () {
    settings.terminalCmd = this.value; saveSettings(settings); updateTermHint();
  });

  // Files.
  v('fe-st-rd-column').addEventListener('change', () => {
    settings.readerColumn = v('fe-st-rd-column').value as 'unset' | 'xl' | 'lg' | 'md'; saveSettings(settings);
    setColumn(settings.readerColumn);
    paintSamples();
  });
  const readerVar = (id: string, key: 'readerLineHeight' | 'readerCodeSize', cssVar: string, unit: string) => {
    const live = () => fe.style.setProperty(cssVar, v(id).value + unit);
    v(id).addEventListener('input', live);
    v(id).addEventListener('change', () => { live(); settings[key] = Number(v(id).value); saveSettings(settings); });
  };
  readerVar('fe-st-rd-lh', 'readerLineHeight', '--rd-lh', '');
  readerVar('fe-st-rd-code', 'readerCodeSize', '--rd-code', 'px');
  el<HTMLInputElement>('fe-st-wrap').addEventListener('change', function () {
    settings.wrapLines = this.checked; saveSettings(settings);
    fe.dataset.wrap = this.checked ? 'on' : 'off';
  });
  el<HTMLInputElement>('fe-st-follow').addEventListener('change', function () { settings.followDisk = this.checked; saveSettings(settings); });
  el<HTMLInputElement>('fe-st-local-only').addEventListener('change', function () {
    settings.localOnly = this.checked; saveSettings(settings);
    if (!onPhone()) notes.terminalAsks({ localOnly: this.checked }).catch(() => { /* no helper, so no zbfb ask either */ });
    toast(this.checked ? 'Ask stays on this Mac' : 'Online models can be picked again');
    refreshAi(); aiChanged();
  });
  v('fe-st-filepages').addEventListener('change', () => { settings.renderFilePages = v('fe-st-filepages').value as 'all' | 'not-md' | 'off'; saveSettings(settings); });
  v('fe-st-excluded-exts').addEventListener('change', () => {
    settings.excludedFileExtensions = parseExcludedExtensions(v('fe-st-excluded-exts').value);
    v('fe-st-excluded-exts').value = settings.excludedFileExtensions.map(x => '.' + x).join(', ');
    saveSettings(settings);
  });
  el('fe-st-excluded-reset').addEventListener('click', () => {
    const before = settings.excludedFileExtensions;
    toast('Back to .pdf .html .htm', 8000, { label: 'Undo', run: () => {
      settings.excludedFileExtensions = before;
      v('fe-st-excluded-exts').value = (before ?? []).map(x => '.' + x).join(', ');
      saveSettings(settings);
    } });
    settings.excludedFileExtensions = [...(DEFAULT_SETTINGS.excludedFileExtensions ?? [])];
    v('fe-st-excluded-exts').value = settings.excludedFileExtensions.map(x => '.' + x).join(', ');
    saveSettings(settings);
  });

  // Notes.
  el('fe-st-notes-pick').addEventListener('click', () => app.pickNotesFolder());
  el<HTMLInputElement>('fe-st-notes-root').addEventListener('change', function () {
    settings.notesRoot = this.value.trim() || undefined; saveSettings(settings);
    app.refreshNotes();
  });
  const renderEditList = initEditFolders(settings, toast);

  initDataSettings(settings, toast);
}
