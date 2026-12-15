import { describe, it, expect, beforeEach } from 'vitest';
import {
  getColWidths, saveColWidths, getSettings, saveSettings,
  getSortConfig, saveSortConfig, getGroupMode, saveGroupMode,
  getPreviewLayout, savePreviewLayout,
  getSaved, saveSaved, getTags, saveTags, getRecents, pushRecent, HTML_GUARD_KEY,
  removeSavedWithUndo, setTagColour, forgottenColours, coloursForgotten,
} from '../src/storage';

describe('html script guard copy', () => {
  beforeEach(() => localStorage.clear());

  it('is empty while HTML opens in Chrome, and lists html and htm once the explorer takes them over', () => {
    saveSettings(getSettings());
    expect(localStorage.getItem(HTML_GUARD_KEY)).toBe('');
    saveSettings({ ...getSettings(), excludedFileExtensions: ['pdf', 'htm'] });
    expect(localStorage.getItem(HTML_GUARD_KEY)).toBe('html');
    saveSettings({ ...getSettings(), excludedFileExtensions: ['pdf'] });
    expect(localStorage.getItem(HTML_GUARD_KEY)).toBe('html htm');
    saveSettings({ ...getSettings(), renderFilePages: 'off' });
    expect(localStorage.getItem(HTML_GUARD_KEY)).toBe('');
  });
});

describe('history storage', () => {
  beforeEach(() => localStorage.clear());

  it('keeps the 40 most recent visits, newest first, without repeats', () => {
    for (let i = 0; i < 50; i++) pushRecent(`/d${i}/`);
    pushRecent('/d45/');
    const list = getRecents().map(r => r.path);
    expect(list.length).toBe(40);
    expect(list[0]).toBe('/d45/');
    expect(list.filter(p => p === '/d45/').length).toBe(1);
  });
});

describe('saved folders storage', () => {
  beforeEach(() => localStorage.clear());

  it('migrates the old bookmarks and places keys once, leaving them in place', () => {
    localStorage.setItem('bfb-bookmarks-v2', JSON.stringify([{ path: '/a', label: 'a' }, { path: '/c', label: 'c' }]));
    localStorage.setItem('bfb-places-v1', JSON.stringify([{ path: '/a', label: 'Alpha' }, { path: '/b', label: 'Bee' }]));
    expect(getSaved().map(p => p.label)).toEqual(['Alpha', 'Bee', 'c']);
    expect(localStorage.getItem('bfb-saved-v1')).not.toBeNull();
    expect(localStorage.getItem('bfb-bookmarks-v2')).not.toBeNull();
    localStorage.setItem('bfb-bookmarks-v2', '[]');
    expect(getSaved().length).toBe(3);   // migration does not re-run
  });

  it('starts empty with no legacy keys and round-trips a save', () => {
    expect(getSaved()).toEqual([]);
    saveSaved([{ path: '/x', label: 'X', tags: ['work'] }]);
    expect(getSaved()[0].tags).toEqual(['work']);
  });

  it('keeps the tag registry in step with the tags in use', () => {
    saveSaved([{ path: '/x', label: 'X', tags: ['work'] }]);
    expect(getTags().map(t => t.name)).toEqual(['work']);
    saveTags([{ name: 'work', color: '#abcdef' }]);
    expect(getTags()[0].color).toBe('#abcdef');
    saveSaved([{ path: '/x', label: 'X' }]);
    expect(getTags()).toEqual([]);
  });

  it('undoing a removal puts back that row alone, beside its neighbour, in the list as it is by then', () => {
    saveSaved([{ path: '/1', label: '1' }, { path: '/a', label: 'A', tags: ['t'] }, { path: '/2', label: '2' }]);
    let undo = () => {};
    removeSavedWithUndo('/a', (_m, _ms, act) => { undo = act!.run; }, () => {});
    expect(getSaved().map(p => p.path)).toEqual(['/1', '/2']);
    saveSaved([...getSaved().map(p => p.path === '/1' ? { ...p, label: 'One' } : p), { path: '/b', label: 'B' }]);
    undo();
    expect(getSaved().map(p => p.label)).toEqual(['One', 'A', '2', 'B']);
    expect(getSaved()[1].tags).toEqual(['t']);
  });

  it('Default takes a chosen colour off a tag on a save and on a note, and lists the note tag for the folder', () => {
    saveSaved([{ path: '/x', label: 'X', tags: ['work'] }]);
    const own = getTags()[0].color;
    setTagColour('work', '#123456'); setTagColour('idea', '#654321');
    expect(getTags().map(t => t.color)).toEqual(['#123456', '#654321']);
    setTagColour('work', null); setTagColour('idea', null);
    expect(getTags()).toEqual([{ name: 'work', color: own }]);
    expect(forgottenColours()).toEqual(['idea']);
    coloursForgotten(['idea']);
    expect(forgottenColours()).toEqual([]);
  });

  it('tolerates corrupt JSON in any key', () => {
    localStorage.setItem('bfb-saved-v1', '{nope');
    expect(getSaved()).toEqual([]);
  });
});

describe('preview layout persistence', () => {
  beforeEach(() => localStorage.clear());

  it('defaults to a modal with no remembered sizes', () => {
    expect(getPreviewLayout()).toEqual({ mode: 'modal' });
  });

  it('round-trips mode and sizes, rounding to whole pixels', () => {
    savePreviewLayout({ mode: 'side', sideW: 411.6, modalW: 900, modalH: 640 });
    expect(getPreviewLayout()).toEqual({ mode: 'side', sideW: 412, modalW: 900, modalH: 640 });
  });

  it('drops an unknown mode or a nonsense size', () => {
    localStorage.setItem('bfb-preview-layout-v1', JSON.stringify({ mode: 'popup', sideW: 300 }));
    expect(getPreviewLayout()).toEqual({ mode: 'modal' });
    localStorage.setItem('bfb-preview-layout-v1', JSON.stringify({ mode: 'side', sideW: -5, modalW: 'wide' }));
    expect(getPreviewLayout()).toEqual({ mode: 'side' });
  });
});

describe('sort + group persistence', () => {
  beforeEach(() => localStorage.clear());

  it('defaults to unsorted, ungrouped', () => {
    expect(getSortConfig()).toEqual({ col: null, dir: 'asc' });
    expect(getGroupMode()).toBe('none');
  });

  it('round-trips a sort and a group', () => {
    saveSortConfig({ col: 'size', dir: 'desc' });
    saveGroupMode('folders-first');
    expect(getSortConfig()).toEqual({ col: 'size', dir: 'desc' });
    expect(getGroupMode()).toBe('folders-first');
  });

  it('rejects unknown columns, directions, modes and corrupt JSON', () => {
    localStorage.setItem('bfb-sort-v1', JSON.stringify({ col: 'owner', dir: 'asc' }));
    expect(getSortConfig()).toEqual({ col: null, dir: 'asc' });
    localStorage.setItem('bfb-sort-v1', JSON.stringify({ col: 'name', dir: 'sideways' }));
    expect(getSortConfig()).toEqual({ col: null, dir: 'asc' });
    localStorage.setItem('bfb-sort-v1', '{oops');
    expect(getSortConfig()).toEqual({ col: null, dir: 'asc' });
    localStorage.setItem('bfb-group-v1', 'by-mood');
    expect(getGroupMode()).toBe('none');
  });
});

describe('column widths storage', () => {
  beforeEach(() => localStorage.clear());

  it('returns an empty object when nothing is stored', () => {
    expect(getColWidths()).toEqual({});
  });

  it('round-trips saved widths', () => {
    saveColWidths({ nm: 300, sz: 90 });
    expect(getColWidths()).toEqual({ nm: 300, sz: 90 });
  });

  it('tolerates corrupt JSON', () => {
    localStorage.setItem('bfb-col-widths-v1', '{not json');
    expect(getColWidths()).toEqual({});
  });
});

describe('settings storage (aiModel)', () => {
  beforeEach(() => localStorage.clear());
  it('defaults aiModel to undefined and round-trips a chosen model', () => {
    expect(getSettings().aiModel).toBeUndefined();
    saveSettings({ ...getSettings(), aiModel: 'qwen2.5-coder:3b' });
    expect(getSettings().aiModel).toBe('qwen2.5-coder:3b');
  });
});

describe('settings saved from an older copy', () => {
  beforeEach(() => localStorage.clear());

  // Each page (and each Chrome tab) reads the settings once and saves its copy
  // later; a save must not undo what another copy saved in between.
  it('keeps a change made through another copy', () => {
    const page = getSettings();
    const other = getSettings();
    other.editableFolders = ['/Users/me/Notes'];
    saveSettings(other);
    page.tooltips = false;
    saveSettings(page);
    const now = getSettings();
    expect(now.editableFolders).toEqual(['/Users/me/Notes']);
    expect(now.tooltips).toBe(false);
  });

  // The reader allows a folder through its own copy; Settings then edits the
  // list through the page's copy, which must already hold that folder.
  it('a list saved through one copy is in the page\'s other copy before it edits the list', () => {
    const page = getSettings();
    const reader = getSettings();
    reader.editableFolders = ['/Users/me/Notes'];
    saveSettings(reader);
    expect(page.editableFolders).toEqual(['/Users/me/Notes']);
    page.editableFolders = [...(page.editableFolders ?? []), '/Users/me/Code'];
    saveSettings(page);
    expect(getSettings().editableFolders).toEqual(['/Users/me/Notes', '/Users/me/Code']);
  });

  it('a copy keeps its own unsaved change when another copy saves', () => {
    const page = getSettings();
    const other = getSettings();
    page.readerSize = 19;
    other.tooltips = false;
    saveSettings(other);
    expect(page.readerSize).toBe(19);
    expect(page.tooltips).toBe(false);
    saveSettings(page);
    expect(getSettings().readerSize).toBe(19);
  });

  it('still clears a key the copy cleared', () => {
    const s = getSettings();
    s.aiModel = 'm'; saveSettings(s);
    s.aiModel = undefined; saveSettings(s);
    expect(getSettings().aiModel).toBeUndefined();
  });
});
