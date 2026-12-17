// The settings a doc is exported with, kept in one place so the preview window,
// the Export menu and `zbfb export` all make the same file. Each option names
// the formats it changes; a new setting is a row here and a line where the page
// is drawn (doc-export.ts).
import { jsonPref } from './storage';

export interface ExportOpts { frontMatter: boolean; contents: boolean; icon: boolean }

export const EXPORT_DEFAULTS: ExportOpts = { frontMatter: true, contents: true, icon: true };

export interface ExportOption { id: keyof ExportOpts; label: string; tip: string; formats: readonly string[] }

export const EXPORT_OPTIONS: readonly ExportOption[] = [
  { id: 'frontMatter', label: 'Front matter', tip: 'The details box above the doc', formats: ['html', 'pdf', 'png'] },
  { id: 'contents', label: 'Contents', tip: 'A list of headings beside the doc', formats: ['html'] },
  { id: 'icon', label: 'Doc icon', tip: "The doc's own icon in the tab", formats: ['html'] },
];

const pref = jsonPref<Partial<ExportOpts>>('bfb-export-opts-v1', {}, v => !!v && typeof v === 'object' && !Array.isArray(v));

/** The settings now, with any that were never changed at their defaults. */
export function readExportOpts(): ExportOpts {
  const saved = pref.get(), out = { ...EXPORT_DEFAULTS };
  for (const k of Object.keys(EXPORT_DEFAULTS) as (keyof ExportOpts)[]) if (typeof saved[k] === 'boolean') out[k] = saved[k]!;
  return out;
}

export function setExportOpt(id: keyof ExportOpts, on: boolean): void {
  pref.set({ ...pref.get(), [id]: on });
}

/** The settings that change a format; none for one they do not touch. */
export const optionsFor = (fmt: string): ExportOption[] => EXPORT_OPTIONS.filter(o => o.formats.includes(fmt));
