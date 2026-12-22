// @vitest-environment jsdom
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { canPreview, closePreview, discardEditor, initPreview, isPreviewDocked, isPreviewOpen, openNote, setPreviewMode, settleNote } from '../src/preview';
import { getPreviewLayout } from '../src/storage';
import { notes, NotesError } from '../src/notes';
import type { Entry } from '../src/types';

const file = (name: string): Entry =>
  ({ name, href: 'file:///x/' + name, isDir: false, isParent: false, isHidden: false, rawBytes: 1, dateMs: NaN, dateStr: '' });
const dir = (name: string): Entry =>
  ({ name, href: 'file:///x/' + name + '/', isDir: true, isParent: false, isHidden: false, rawBytes: -1, dateMs: NaN, dateStr: '' });

describe('canPreview', () => {
  it('accepts the new binary media types', () => {
    ['doc.pdf', 'clip.mp4', 'clip.webm', 'song.mp3', 'tune.flac', 'face.woff2', 'face.ttf']
      .forEach(n => expect(canPreview(file(n)), n).toBe(true));
  });
  it('still accepts text/table/code/image types', () => {
    ['data.tsv', 'log.jsonl', 'app.json', 'run.sh', 'README.md', 'pic.png']
      .forEach(n => expect(canPreview(file(n)), n).toBe(true));
  });
  it('takes every file, a type bfb does not know too, and no folder', () => {
    expect(canPreview(dir('src'))).toBe(false);
    expect(canPreview({ ...file('..'), isParent: true })).toBe(false);
    expect(canPreview(file('archive.zip'))).toBe(true);
    expect(canPreview(file('tool.zig'))).toBe(true);
  });
});

describe('a note left while its work is still under way', () => {
  let disk: Record<string, { text: string; mtime: number }>;
  const doc = (rel: string) => ({ rel, ...disk[rel] });
  const ta = () => document.getElementById('fe-ed-src') as HTMLTextAreaElement;
  const tick = (ms = 0) => new Promise(r => setTimeout(r, ms));
  const type = (t: string) => { ta().value = t; ta().dispatchEvent(new Event('input', { bubbles: true })); };
  beforeEach(() => {
    document.body.innerHTML = '<div id="fe"></div>';
    vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
    vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {} }));
    disk = { 'a.md': { text: 'A words', mtime: 1 }, 'b.md': { text: 'B words', mtime: 1 } };
    vi.spyOn(notes, 'read').mockImplementation(async (root, rel) => doc(rel));
    vi.spyOn(notes, 'write').mockImplementation(async (root, rel, text, at) => { expect(at).toBe(disk[rel].mtime); disk[rel] = { text, mtime: at! + 1 }; return { rel, mtime: at! + 1 }; });
    initPreview({ fe: document.getElementById('fe')!, toast: () => {} } as unknown as Parameters<typeof initPreview>[0]);
  });
  afterEach(() => { discardEditor(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it('a picture that lands after the next note opened goes to the note it was pasted in', async () => {
    let stored = () => {};
    vi.spyOn(notes, 'writeBinary').mockImplementation((root, rel) => new Promise(r => { stored = () => r({ rel, mtime: 1 }); }));
    openNote('/n', doc('a.md'));
    const paste = new Event('paste', { bubbles: true, cancelable: true });
    Object.assign(paste, { clipboardData: { files: [new File(['x'], 'pic.png', { type: 'image/png' })] } });
    ta().dispatchEvent(paste);
    await vi.waitFor(() => expect(notes.writeBinary).toHaveBeenCalled());
    openNote('/n', doc('b.md'));
    stored();
    await vi.waitFor(() => expect(disk['a.md'].text).toMatch(/^A words\n\n!\[pic\]\(attachments\//));
    expect([ta().value, disk['b.md'].text]).toEqual(['B words', 'B words']);
  });
  it('words typed during a slow save are on disk before the note is called settled', async () => {
    let go = () => {};
    vi.mocked(notes.write).mockImplementationOnce((root, rel, text) => new Promise(r => { go = () => { disk[rel] = { text, mtime: 2 }; r({ rel, mtime: 2 }); }; }));
    openNote('/n', doc('a.md'));
    type('first'); const settled = settleNote(); await tick();
    type('first and more'); go();
    expect((await settled)?.ok).toBe(true);
    expect(disk['a.md'].text).toBe('first and more');
  });
  it('words typed while Keep mine is written are saved after it, and what it wrote is the new ground', async () => {
    let go = () => {};
    vi.spyOn(notes, 'fileWrite').mockImplementation((root, rel, text) => new Promise(r => { go = () => { disk[rel] = { text, mtime: 8 }; r({ mtime: 8 }); }; }));
    openNote('/n', doc('a.md'));
    vi.mocked(notes.write).mockRejectedValueOnce(new NotesError('notes_conflict', 'x'));
    type('mine'); await settleNote();
    disk['a.md'] = { text: 'theirs', mtime: 7 };
    document.getElementById('fe-ed-force')!.click();
    await vi.waitFor(() => expect(notes.fileWrite).toHaveBeenCalled());
    type('mine and more'); go();
    await vi.waitFor(() => expect(disk['a.md']).toEqual({ text: 'mine and more', mtime: 9 }));
    expect(document.getElementById('fe-ed-conflict')).toBeNull();
  });
  it('Reload drops the words here without saving them, and leaves a note opened meanwhile alone', async () => {
    openNote('/n', doc('a.md'));
    const clash = async () => { vi.mocked(notes.write).mockRejectedValueOnce(new NotesError('notes_conflict', 'x')); type('mine'); await settleNote(); disk['a.md'] = { text: 'theirs', mtime: 7 }; };
    await clash();
    document.getElementById('fe-ed-reload')!.click();
    await vi.waitFor(() => expect(ta().value).toBe('theirs'));
    expect(disk['a.md'].text).toBe('theirs');
    await clash();
    let give = () => {};
    vi.mocked(notes.read).mockImplementationOnce(() => new Promise(r => { give = () => r(doc('a.md')); }));
    document.getElementById('fe-ed-reload')!.click();
    vi.mocked(notes.write).mockResolvedValue({ rel: 'a.md', mtime: 9 });
    openNote('/n', doc('b.md')); give(); await tick(10);
    expect(ta().value).toBe('B words');
  });
  it('closing saves what was typed, and a note in conflict stays open instead', async () => {
    openNote('/n', doc('a.md'));
    type('typed and closed');
    closePreview();
    await vi.waitFor(() => expect(disk['a.md'].text).toBe('typed and closed'));
    openNote('/n', doc('a.md'));
    vi.mocked(notes.write).mockRejectedValueOnce(new NotesError('notes_conflict', 'x'));
    type('mine'); await settleNote();
    closePreview();
    expect([isPreviewOpen(), ta().value, !!document.getElementById('fe-ed-conflict')]).toEqual([true, 'mine', true]);
  });
  it('words that cannot be saved once the note is closed go to a new note beside it', async () => {
    const made = vi.spyOn(notes, 'create').mockImplementation(async (root, rel) => ({ rel, mtime: 1 }));
    openNote('/n', doc('a.md'));
    vi.mocked(notes.write).mockRejectedValueOnce(new NotesError('notes_conflict', 'x'));
    type('nowhere else'); closePreview();
    await vi.waitFor(() => expect(made).toHaveBeenCalled());
    expect(made.mock.calls[0][1]).toMatch(/^a-rescued-\d+/);
    expect(made.mock.calls[0][2]).toContain('nowhere else');
  });
  it('a new note takes its title as its name, and one nothing was written in leaves no file', async () => {
    disk['untitled-1.md'] = { text: '', mtime: 1 };
    const renamed = vi.spyOn(notes, 'rename').mockImplementation(async (root, from, to) => { disk[to] = disk[from]; return { rel: to } as never; });
    openNote('/n', doc('untitled-1.md'));
    type('# Seed order\n'); await settleNote();
    expect(renamed.mock.calls[0].slice(1)).toEqual(['untitled-1.md', 'seed-order.md']);
    const gone = vi.spyOn(notes, 'delete').mockResolvedValue({ trashed: 't' } as never);
    vi.spyOn(notes, 'purge').mockResolvedValue({} as never);
    disk['untitled-2.md'] = { text: '', mtime: 1 };
    openNote('/n', doc('untitled-2.md'));
    closePreview();
    expect(gone.mock.calls.map(c => c[1])).toEqual(['untitled-2.md']);
  });
  it('a --- block typed at the top is kept as text, never read as properties', async () => {
    openNote('/n', doc('a.md'));
    type('---\ntitle: x\n---\nwords'); await settleNote();
    expect(disk['a.md'].text).toMatch(/^\n---\ntitle: x/);
  });
  it('a note deleted elsewhere keeps its words here and offers a way out', async () => {
    openNote('/n', doc('a.md'));
    vi.mocked(notes.write).mockRejectedValueOnce(new NotesError('notes_missing', 'x'));
    type('only here'); await settleNote();
    expect([ta().value, !!document.getElementById('fe-ed-resave'), !!document.getElementById('fe-ed-drop')]).toEqual(['only here', true, true]);
  });
});

describe('how the preview opens', () => {
  it('changes at once from Settings, and a later drag does not bring the old way back', () => {
    document.body.innerHTML = '<div id="fe"><div id="fe-body"></div></div>';
    vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
    vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {} }));
    localStorage.clear();
    initPreview({ fe: document.getElementById('fe')! } as unknown as Parameters<typeof initPreview>[0]);
    setPreviewMode('side');
    expect(isPreviewDocked()).toBe(true);
    document.getElementById('fe-ql-dock')!.click();
    expect([isPreviewDocked(), getPreviewLayout().mode]).toEqual([false, 'modal']);
    vi.unstubAllGlobals();
  });
});
