// @vitest-environment jsdom
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { canPreview, initPreview, isPreviewDocked, openNote, setPreviewMode, settleNote } from '../src/preview';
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
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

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
