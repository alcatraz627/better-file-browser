import { it, expect, beforeEach } from 'vitest';
import { EXPORT_DEFAULTS, optionsFor, readExportOpts, setExportOpt } from '../src/export-options';

beforeEach(() => localStorage.clear());

it('a setting never changed reads as its default, and one change leaves the rest', () => {
  expect(readExportOpts()).toEqual(EXPORT_DEFAULTS);
  setExportOpt('contents', false);
  expect(readExportOpts()).toEqual({ ...EXPORT_DEFAULTS, contents: false });
});

it('a damaged saved value reads as the defaults', () => {
  localStorage.setItem('bfb-export-opts-v1', '[1,2]');
  expect(readExportOpts()).toEqual(EXPORT_DEFAULTS);
  localStorage.setItem('bfb-export-opts-v1', '{"icon":"no"}');
  expect(readExportOpts().icon).toBe(true);
});

it('a format shows only the settings that change it', () => {
  expect(optionsFor('html').map(o => o.id)).toEqual(['frontMatter', 'contents', 'icon']);
  expect(optionsFor('pdf').map(o => o.id)).toEqual(['frontMatter']);
  expect(optionsFor('zip')).toEqual([]);
});
