// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { canPreview, initPreview, isPreviewDocked, setPreviewMode } from '../src/preview';
import { getPreviewLayout } from '../src/storage';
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
