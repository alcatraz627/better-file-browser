// A save made while Saved is being written to the notes folder must not be
// undone when the sync then reads the folder back.
import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { Place } from '../src/types';

const host = vi.hoisted(() => ({
  duringWrite: null as null | (() => void),
  folder: [] as { key: string; text: string; mtime: number }[],
}));
// The test page has an http address, which is how bfb knows the phone build.
vi.mock('../src/phone', () => ({ onPhone: () => false }));
vi.mock('../src/notes', async importOriginal => ({
  ...await importOriginal<typeof import('../src/notes')>(),
  notes: {
    savedList: async () => ({ exists: true, items: host.folder.map(i => ({ ...i, stamp: i.text })), tags: {} }),
    // As the host does it: a batch planned from a version that has moved on is refused whole.
    savedSync: async (_root: string, b: { writes?: { key: string; text: string }[]; removes?: string[]; expect?: Record<string, string>; createOnly?: boolean }) => {
      host.duringWrite?.();
      const now = (k: string) => host.folder.find(i => i.key === k)?.text ?? '';
      const changed = Object.entries(b.expect ?? {}).filter(([k, v]) => now(k) !== v).map(([k]) => k);
      if (changed.length && b.writes?.length) return { written: [], skipped: [], removed: [], changed };
      const todo = (b.writes ?? []).filter(w => !b.createOnly || !now(w.key));
      for (const w of todo) host.folder = [...host.folder.filter(i => i.key !== w.key), { ...w, mtime: 1 }];
      const gone = (b.removes ?? []).filter(k => !changed.includes(k) && now(k));
      host.folder = host.folder.filter(i => !gone.includes(i.key));
      return { written: todo.map(w => w.key), skipped: [], removed: gone, changed, stamps: Object.fromEntries(todo.map(w => [w.key, w.text])) };
    },
  },
}));

describe('Saved sync', () => {
  beforeEach(() => { localStorage.clear(); vi.resetModules(); host.duringWrite = null; host.folder = []; });

  it('keeps a place saved while the folder write was running', async () => {
    const storage = await import('../src/storage');
    const sync = await import('../src/saved-sync');
    const s = storage.getSettings(); s.notesRoot = '/notes'; storage.saveSettings(s);
    localStorage.setItem('bfb-saved-moved-v1', JSON.stringify({ root: '/notes', at: 1 }));
    const first = { path: '/first', label: 'First' } as Place, late = { path: '/late', label: 'Late' } as Place;
    storage.saveSaved([first]);
    // The person saves another place while the first push is at the notes host.
    host.duringWrite = () => { host.duringWrite = null; storage.saveSaved([first, late]); };
    await sync.pullSaved();
    expect(storage.getSaved().map(p => p.path)).toEqual(['/first', '/late']);
    expect(storage.savedUnsent()).toBe(true);
  });

  it('still takes the folder\'s list when nothing is waiting to be sent', async () => {
    const storage = await import('../src/storage');
    const sync = await import('../src/saved-sync');
    const files = await import('../src/saved-files');
    const s = storage.getSettings(); s.notesRoot = '/notes'; storage.saveSettings(s);
    localStorage.setItem('bfb-saved-moved-v1', JSON.stringify({ root: '/notes', at: 1 }));
    const key = await files.placeKey('/from-folder');
    host.folder = [{ key, text: files.placeText({ path: '/from-folder', label: 'From folder' } as Place, 'a0', null), mtime: 1 }];
    expect(await sync.pullSaved()).toBe('pulled');
    expect(storage.getSaved().map(p => p.path)).toEqual(['/from-folder']);
  });
  it('a file that changes between the plan and the write is planned again, not written over', async () => {
    const storage = await import('../src/storage');
    const sync = await import('../src/saved-sync');
    const s = storage.getSettings(); s.notesRoot = '/notes'; storage.saveSettings(s);
    localStorage.setItem('bfb-saved-moved-v1', JSON.stringify({ root: '/notes', at: 1 }));
    storage.saveSaved([{ path: '/a', label: 'A' }]);
    await sync.pullSaved();
    const file = host.folder[0];
    storage.saveSaved([{ ...storage.getSaved()[0], tags: ['mine'] }]);
    host.duringWrite = () => { host.duringWrite = null; host.folder = [{ ...file, text: file.text.replace('"A"', '"Renamed there"') }]; };
    await sync.pullSaved();
    expect(storage.getSaved()).toMatchObject([{ label: 'Renamed there', tags: ['mine'] }]);
    expect(host.folder[0].text).toContain('Renamed there');
  });

  it('taking the move back leaves a save that was in the folder before it', async () => {
    const storage = await import('../src/storage');
    const sync = await import('../src/saved-sync');
    const files = await import('../src/saved-files');
    const s = storage.getSettings(); s.notesRoot = '/notes'; storage.saveSettings(s);
    const there = { key: await files.placeKey('/both'), text: files.placeText({ path: '/both', label: 'There first' } as Place, 'a0', null), mtime: 1 };
    host.folder = [there];
    storage.saveSaved([{ path: '/both', label: 'Both' }, { path: '/new', label: 'New' }]);
    expect(await sync.pullSaved()).toBe('migrated');
    expect(host.folder).toHaveLength(2);
    await sync.undoMigration();
    expect(host.folder).toEqual([there]);
    expect(storage.getSaved().map(p => p.label)).toEqual(['Both', 'New']);
  });
});
