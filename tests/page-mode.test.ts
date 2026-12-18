import { describe, it, expect } from 'vitest';
import { readPage, filePageExt } from '../src/page-mode';
import { DEFAULT_SETTINGS } from '../src/storage';
import type { Settings } from '../src/types';

const at = (pathname: string, hash = '', contentType = 'text/html') => ({ pathname, hash, href: 'file://' + pathname + hash, contentType });
const settings = (o: Partial<Settings> = {}): Settings => ({ ...DEFAULT_SETTINGS, ...o });

describe('readPage', () => {
  it('a folder is a listing of itself', () => {
    const p = readPage(at('/Users/me/Code/'), settings());
    expect([p.fileMode, p.homeMode, p.folderPath, p.fileName]).toEqual([false, false, '/Users/me/Code/', '']);
  });
  it('a code file is a file page in its folder', () => {
    const p = readPage(at('/Users/me/Code/app.ts', '', 'text/plain'), settings());
    expect([p.fileMode, p.fileExt, p.fileName, p.folderPath, p.fetchSource]).toEqual([true, 'ts', 'app.ts', '/Users/me/Code/', false]);
  });
  it('#view shows a file Chrome would download, fetched, from its folder page', () => {
    const p = readPage(at('/Users/me/data/', '#view=rows.csv'), settings());
    expect([p.fileMode, p.fileExt, p.fileName, p.fetchSource, p.viewHref]).toEqual([true, 'csv', 'rows.csv', true, 'file:///Users/me/data/rows.csv']);
  });
  it('#home and #decisions are Home, and only on a folder', () => {
    expect(readPage(at('/Users/me/', '#home'), settings()).homeMode).toBe(true);
    const d = readPage(at('/Users/me/', '#decisions'), settings());
    expect([d.toDecisions, d.homeMode]).toEqual([true, true]);
    expect(readPage(at('/Users/me/a.ts', '#home', 'text/plain'), settings()).homeMode).toBe(false);
  });
  it('file pages switched off leave the file to Chrome', () => {
    expect(readPage(at('/Users/me/a.ts', '', 'text/plain'), settings({ renderFilePages: 'off' })).fileMode).toBe(false);
  });
});

describe('filePageExt', () => {
  it('knows names without a dot and leaves unknown binary alone', () => {
    expect([filePageExt('/x/Makefile'), filePageExt('/x/pic.qqq'), filePageExt('/x/notes', true)]).toEqual(['makefile', null, 'txt']);
  });
});
