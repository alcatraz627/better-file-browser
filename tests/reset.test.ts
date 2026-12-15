import { describe, it, expect, beforeEach } from 'vitest';
import { resetPreferences, planImport, importPlan, ICON_RULES_KEY, SETTINGS_KEY, saveSaved, getSaved, takeUndo, undoWrites, markSavedSent, savedUnsent } from '../src/storage';

describe('resetPreferences', () => {
  beforeEach(() => localStorage.clear());

  it('keeps icon rules, Open-With and terminal commands and excluded extensions', () => {
    const rules = JSON.stringify([{ pattern: '*.log', icon: 'x' }]);
    localStorage.setItem(ICON_RULES_KEY, rules);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({
      compactMode: true, openWithCmds: 'Code: code "$p"', terminalApp: 'custom', terminalCmd: 'cd "${p}"',
      excludedFileExtensions: ['pyc'], notesRoot: '/n',
    }));
    resetPreferences();
    expect(localStorage.getItem(ICON_RULES_KEY)).toBe(rules);
    const kept = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}');
    expect(kept).toEqual({ openWithCmds: 'Code: code "$p"', terminalApp: 'custom', terminalCmd: 'cd "${p}"', excludedFileExtensions: ['pyc'], notesRoot: '/n' });
  });

  it('an import keeps the folders chosen here, and takes them from the file only when none are', () => {
    const file = { [SETTINGS_KEY]: { notesRoot: '/other/notes', editableFolders: ['/other'], terminalApp: 'iterm' } };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ notesRoot: '/n', editableFolders: ['/a', '/b'], terminalApp: 'ghostty' }));
    importPlan(planImport(file));
    expect(JSON.parse(localStorage.getItem(SETTINGS_KEY)!)).toEqual({ notesRoot: '/n', editableFolders: ['/a', '/b'], terminalApp: 'iterm' });
    // Only the folders differ: nothing to import.
    expect(planImport({ [SETTINGS_KEY]: { notesRoot: '/x', editableFolders: ['/y'], terminalApp: 'iterm' } }).changed).toEqual([]);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ notesRoot: '', editableFolders: [] }));
    importPlan(planImport(file));
    expect(JSON.parse(localStorage.getItem(SETTINGS_KEY)!)).toMatchObject({ notesRoot: '/other/notes', editableFolders: ['/other'] });
  });

  it('taking an import of Saved back sends the old list to the folder, as the import did', () => {
    saveSaved([{ path: '/mine', label: 'Mine' }]);
    importPlan(planImport({ 'bfb-saved-v1': [{ path: '/theirs', label: 'Theirs' }] }));
    const undo = takeUndo()!;
    markSavedSent();   // the folder has the imported list by now
    undoWrites(undo);
    expect(getSaved().map(p => p.path)).toEqual(['/mine']);
    expect(savedUnsent()).toBe(true);
  });

  it('still resets a plain preference', () => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ compactMode: true }));
    localStorage.setItem('bfb-view', 'tiles');
    resetPreferences();
    expect(localStorage.getItem(SETTINGS_KEY)).toBeNull();
    expect(localStorage.getItem('bfb-view')).toBeNull();
  });

  it('reads an old Compact choice once into the Detail scale', async () => {
    const { takeCompactMode, densityPref } = await import('../src/storage');
    const s: { compactMode?: boolean } = { compactMode: true };
    expect(takeCompactMode(s as never)).toBe(true);
    expect(densityPref.get()).toBe(4);
    expect('compactMode' in s).toBe(false);
    expect(takeCompactMode(s as never)).toBe(false);
    densityPref.set(5);
    expect(takeCompactMode({ compactMode: true } as never)).toBe(true);
    expect(densityPref.get()).toBe(5);
    densityPref.set(2);
    expect(takeCompactMode({ compactMode: false } as never)).toBe(true);
    expect(densityPref.get()).toBe(2);
  });
  it('keeps folders kept with their own view', () => {
    localStorage.setItem('bfb-folder-views-v1', JSON.stringify({ '/a': { view: 'tiles' } }));
    resetPreferences();
    expect(localStorage.getItem('bfb-folder-views-v1')).toBe(JSON.stringify({ '/a': { view: 'tiles' } }));
  });
});
