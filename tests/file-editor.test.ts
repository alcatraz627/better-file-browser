// @vitest-environment jsdom
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { editableRoot, openFileEditor, splitHighlighted, type FileEditor, type FileEditorHost } from '../src/file-editor';
import { notes, NotesError } from '../src/notes';

describe('editableRoot', () => {
  const home = '/Users/me';
  it('finds the allowed folder holding a file, with ~ and trailing slashes', () => {
    expect(editableRoot('/Users/me/Code/app/a.md', ['~/Code/'], home)).toBe('/Users/me/Code');
    expect(editableRoot('/srv/x/y.yaml', [' /srv/x '], home)).toBe('/srv/x');
  });
  it('refuses a file outside every allowed folder, or a sibling sharing a prefix', () => {
    expect(editableRoot('/Users/me/Codex/a.md', ['~/Code'], home)).toBeNull();
    expect(editableRoot('/Users/me/a.md', [], home)).toBeNull();
    expect(editableRoot('/Users/me/a.md', undefined, home)).toBeNull();
  });
});

describe('allowing one file', () => {
  it('a listed file allows only itself, with its folder as the root', () => {
    expect(editableRoot('/Users/me/notes/a.md', ['/Users/me/notes/a.md'])).toBe('/Users/me/notes');
    expect(editableRoot('/Users/me/notes/b.md', ['/Users/me/notes/a.md'])).toBeNull();
  });
});

describe('splitHighlighted', () => {
  it('closes and reopens a token span that crosses a line end', () => {
    const rows = splitHighlighted('a<span class="tok-com">/* one\ntwo */</span>b\nc');
    expect(rows).toEqual(['a<span class="tok-com">/* one</span>', '<span class="tok-com">two */</span>b', 'c']);
  });
  it('keeps empty lines as rows', () => {
    expect(splitHighlighted('x\n\ny')).toEqual(['x', '', 'y']);
  });
});

describe('the editor on a page', () => {
  const box = () => document.getElementById('fe-fe')!;
  const ta = () => document.getElementById('fe-fe-ta') as HTMLTextAreaElement;
  const tick = (ms = 0) => new Promise(r => setTimeout(r, ms));
  const type = (t: string) => { ta().value = t; ta().dispatchEvent(new Event('input')); };
  const press = (key: string) => ta().dispatchEvent(new KeyboardEvent('keydown', { key, metaKey: true, bubbles: true, cancelable: true }));
  const act = (a: string) => box().querySelector<HTMLElement>(`[data-act="${a}"]`)!.click();
  let disk: { text: string; mtime: number } | null, said: string[], closed: number;
  const made: (FileEditor | null)[] = [];
  const open = async (o: Partial<FileEditorHost> = {}) => { const e = await openFileEditor(box(), {
    root: '/r', rel: 'a.txt', ext: 'txt', href: 'file:///r/a.txt', doc: { ...disk! }, status: t => said.push(t), saved: () => {}, closed: () => { closed++; }, confirm: async () => true, ...o,
  }); made.push(e); return e; };
  beforeEach(() => {
    document.body.innerHTML = '<div id="fe"><div id="fe-fe"></div></div>';
    disk = { text: 'one', mtime: 1 }; said = []; closed = 0;
    vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
    vi.spyOn(notes, 'fileStat').mockImplementation(async () => { if (!disk) throw new NotesError('notes_missing', 'gone'); return { mtime: disk.mtime, size: 1 }; });
    vi.spyOn(notes, 'fileRead').mockImplementation(async () => { if (!disk) throw new NotesError('notes_missing', 'gone'); return { ...disk }; });
    vi.spyOn(notes, 'fileWrite').mockImplementation(async (root, rel, text, at) => {
      if (!disk) throw new NotesError('notes_missing', 'gone');
      if (disk.mtime !== at) throw new NotesError('notes_conflict', 'changed');
      return disk = { text, mtime: at + 1 };
    });
    vi.spyOn(notes, 'fileCreate').mockImplementation(async (root, rel, text) => { if (disk) throw new NotesError('notes_exists', 'there'); return disk = { text, mtime: 50 }; });
  });
  // Open editors keep the shared disk clock running, so each test hands it back.
  afterEach(async () => { made.splice(0).forEach(e => e?.close()); await tick(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it('leaves nothing listening when it closes, so the next one on the same box acts once', async () => {
    (await open())!.close(); await tick();
    expect(closed).toBe(1);
    await open();
    type('two'); act('done'); await tick();
    expect(vi.mocked(notes.fileWrite)).toHaveBeenCalledTimes(1);
    expect(closed).toBe(2);
  });
  const lose = async () => { await open(); type('mine'); disk = null; press('s'); await tick(); };
  it('puts a missing file back with the words typed', async () => {
    await lose(); act('recheck'); await tick();
    expect(disk?.text).toBe('mine');
    expect(box().querySelector<HTMLElement>('#fe-fe-banner')!.hidden).toBe(true);
  });
  it('asks before replacing another file that took its place, and saves over the same one', async () => {
    await lose(); disk = { text: 'someone else', mtime: 9 }; act('recheck'); await tick();
    expect(disk.text).toBe('someone else');
    expect(box().querySelector('[data-act="overwrite"]')).not.toBeNull();
    disk = null;
    document.body.innerHTML = '<div id="fe"><div id="fe-fe"></div></div>'; disk = { text: 'one', mtime: 1 };
    await lose(); disk = { text: 'one', mtime: 9 }; act('recheck'); await tick();
    expect(disk.text).toBe('mine');
  });
  it('keeps the same buttons while the file on disk stays different', async () => {
    vi.useFakeTimers();
    try {
      await open(); type('mine'); disk = { text: 'theirs', mtime: 5 };
      press('s'); await vi.advanceTimersByTimeAsync(0);
      const button = box().querySelector('[data-act="reload"]');
      expect(button).not.toBeNull();
      const looked = vi.mocked(notes.fileRead).mock.calls.length;
      await vi.advanceTimersByTimeAsync(10_000);
      expect(vi.mocked(notes.fileRead).mock.calls.length).toBeGreaterThan(looked);
      expect(box().querySelector('[data-act="reload"]')).toBe(button);
    } finally { vi.useRealTimers(); }
  });
  it('saves again after a file that went away comes back, as someone else\'s or as it was', async () => {
    vi.useFakeTimers();
    const pass = (ms = 10_000) => vi.advanceTimersByTimeAsync(ms), banner = () => box().querySelector<HTMLElement>('#fe-fe-banner')!;
    try {
      await open(); type('mine'); disk = null; await pass();
      expect(banner().textContent).toMatch(/moved or deleted/);
      disk = { text: 'theirs', mtime: 5 }; await pass();
      act('reload'); await pass(0);
      type('theirs and mine'); press('s'); await pass(0);
      expect(disk.text).toBe('theirs and mine');
      const kept = { ...disk };
      type('more'); disk = null; await pass();
      disk = kept; await pass();
      expect([banner().hidden, disk.text]).toEqual([true, 'more']);
    } finally { vi.useRealTimers(); }
  });
  it('stops writing once the folder leaves the allowed list, keeps the words, and asks again on save', async () => {
    let allowed = true;
    const allow = vi.fn(async () => allowed = true);
    await open({ allowed: () => allowed, allow });
    type('two'); allowed = false; press('s'); await tick();
    expect(allow).toHaveBeenCalled();
    expect(disk!.text).toBe('two');
    allowed = false; allow.mockImplementation(async () => false);
    type('three'); press('s'); await tick();
    expect([disk!.text, ta().value]).toEqual(['two', 'three']);
    expect(said[said.length - 1]).toMatch(/turned off/);
  });
});
