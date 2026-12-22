import type { Entry, IconRule } from './types';
import { line, LINE_ICON } from './control-icons';
import { slowRegex } from './slow-regex';
import { DOC_KINDS, markOf, type DocMark } from './doc-icons';
import { COLOR_HEX, nameOf, paintOf } from './colours';
import { fileBase, isMarkdownExt } from './utils';

export const EXT_COLORS: Record<string, string> = {
  js:'#f0db4f',mjs:'#f0db4f',cjs:'#f0db4f',
  ts:'#3178c6',tsx:'#61dafb',jsx:'#61dafb',
  html:'#e34c26',htm:'#e34c26',xml:'#e06c75',vue:'#42b883',svelte:'#ff3e00',
  css:'#264de4',scss:'#cc6699',less:'#1d365d',
  json:'#00b894',yaml:'#cc2936',yml:'#cc2936',toml:'#9c4221',
  md:'#a8b4c1',mdx:'#a8b4c1',txt:'#c0c8d0',rst:'#c0c8d0',
  py:'#3776ab',rb:'#cc342d',go:'#00add8',rs:'#dea584',
  java:'#ed8b00',kt:'#7f52ff',swift:'#f05138',dart:'#0175c2',
  sh:'#4eaa25',bash:'#4eaa25',zsh:'#4eaa25',fish:'#4eaa25',
  c:'#a8b9cc',cpp:'#00599c',h:'#a8b9cc',cs:'#239120',php:'#777bb4',r:'#276dc2',
  sql:'#e38d13',db:'#e38d13',sqlite:'#e38d13',
  pdf:'#e44c38',
  png:'#9b59b6',jpg:'#9b59b6',jpeg:'#9b59b6',gif:'#9b59b6',
  svg:'#ff9900',webp:'#9b59b6',ico:'#9b59b6',avif:'#9b59b6',
  mp4:'#e74c3c',mov:'#e74c3c',avi:'#e74c3c',mkv:'#e74c3c',webm:'#e74c3c',
  mp3:'#e67e22',wav:'#e67e22',flac:'#e67e22',ogg:'#e67e22',m4a:'#e67e22',
  zip:'#795548',tar:'#795548',gz:'#795548',rar:'#795548','7z':'#795548',
  env:'#ffd700',dockerfile:'#2496ed',lock:'#8b949e',
};

export const IMG_EXTS = new Set(['png','jpg','jpeg','gif','svg','webp','ico','avif','bmp']);

export const CHEVRON_RIGHT = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m4.5 2.5 3 3.5-3 3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/// The chevron on anything that folds: it points down while open and turns
/// right when folded (one rule in styles.ts reads the fold state).
export const DISCLOSE = '<svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const CHEVRON_DOWN = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const SPECIAL_FOLDERS = new Set([
  'Desktop','Documents','Downloads','Projects','Library',
  'Movies','Music','Pictures','Applications','Code','Public','Sites',
]);

// A type's colour can be too pale for the light theme or too deep for the dark one, so each theme gets
// the nearest shade of it that stands out from its page.
const rgb = (hex: string) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const lum = (c: number[]) => c.map(v => v / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((n, v, i) => n + v * [0.2126, 0.7152, 0.0722][i], 0);
const LIGHT_PAGE = lum(rgb('#fafbfe')), DARK_PAGE = lum(rgb('#1b222c')), MIN_CONTRAST = 3;
export function standOut(hex: string, dark: boolean): string {
  const from = rgb(hex), to = dark ? 255 : 0, page = dark ? DARK_PAGE : LIGHT_PAGE;
  let c = from;
  for (let mix = 0; mix <= 1; mix += 0.05) {
    c = from.map(v => Math.round(v + (to - v) * mix));
    const l = lum(c);
    if ((Math.max(l, page) + 0.05) / (Math.min(l, page) + 0.05) >= MIN_CONTRAST) break;
  }
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
}
const inks = new Map<string, [light: string, dark: string]>();
const inksOf = (c: string) => inks.get(c) ?? inks.set(c, [standOut(c, false), standOut(c, true)]).get(c)!;

export function icoFile(ext: string): string {
  const c = EXT_COLORS[ext.toLowerCase()] ?? '#6e7681', ink = `var(--fi,${c})`, [light, dark] = inksOf(c);
  const lbl = ext.length <= 3 ? ext.toUpperCase() : ext.slice(0, 3).toUpperCase();
  return `<svg data-fi style="--fi-l:${light};--fi-d:${dark}" width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 0.5h8l5.5 5.5V17a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 2 0.5z" fill="${ink}" fill-opacity=".1" stroke="${ink}" stroke-width="1.1"/>
    <path d="M10 0.5v5.5h5.5" fill="none" stroke="${ink}" stroke-width="1.1"/>
    <text x="8" y="14.5" text-anchor="middle" font-family="'SF Mono',Menlo,Consolas,monospace" font-size="4.5" font-weight="700" fill="${ink}">${lbl}</text>
  </svg>`;
}

export function icoFolder(name = ''): string {
  const special = SPECIAL_FOLDERS.has(name);
  const c = special ? '#e8a838' : '#4a9eff';
  const d = special ? '#c4882a' : '#2980d9';
  return `<svg width="18" height="15" viewBox="0 0 18 15" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.5 3.8A.8.8 0 0 1 1.3 3h3.9l1.7 2H17.2a.8.8 0 0 1 .8.8V13.2a.8.8 0 0 1-.8.8H1.3a.8.8 0 0 1-.8-.8z" fill="${c}"/>
    <path d="M0.5 3.8A.8.8 0 0 1 1.3 3h3.9l1.7 2H17.2a.8.8 0 0 1 .8.8V13.2a.8.8 0 0 1-.8.8H1.3a.8.8 0 0 1-.8-.8z" fill="none" stroke="${d}" stroke-width=".6"/>
  </svg>`;
}

export function icoParent(): string {
  return `<svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 3.5L5 8l4 4.5M5 8h9" fill="none" stroke="#6e7681" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

/** A color safe to drop into SVG attributes: hex, one of the note colours' tokens or a bare CSS keyword, else a default. */
export function safeColor(color: string): string {
  if (nameOf(color) === color) return paintOf(color);
  return /^(#[0-9a-fA-F]{3,8}|var\(--nc-[a-z]+\))$/.test(color) || /^[a-zA-Z]{1,20}$/.test(color) ? color : '#6e7681';
}

// Small pictures an icon rule can show in place of its text badge, on the
// same 24-unit outline grid as every other icon.
export const RULE_GLYPHS: Record<string, string> = {
  image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3-3a2 2 0 0 0-3 0L6 21"/>',
  archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  test: '<path d="M9 2v6L4 18a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3L15 8V2M8 2h8M7 14h10"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9"/>',
  db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  terminal: '<path d="m4 17 6-6-6-6M12 19h8"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  bug: '<rect width="8" height="14" x="8" y="6" rx="4"/><path d="M19 7l-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  video: '<rect width="14" height="12" x="2" y="6" rx="2"/><path d="m22 8-6 4 6 4z"/>',
  chart: '<path d="M3 3v18h18M7 16v-4M12 16V8M17 16v-7"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  branch: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="8" r="3"/><path d="M6 9v6M18 11a6 6 0 0 1-6 6H9"/>',
  bot: '<rect width="16" height="12" x="4" y="8" rx="2"/><path d="M12 8V4H8M2 14h2M20 14h2M15 13v2M9 13v2"/>',
  sparkle: '<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
  clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h6"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  palette: '<path d="M12 2a10 10 0 1 0 0 20c1.7 0 2-1.5 1.3-2.5-1-1.5 0-3.5 2-3.500H18a4 4 0 0 0 4-4c0-5.5-4.5-10-10-10z"/><path d="M8 8h.01M14 6.500h.01M17.5 10.500h.01M6.5 13h.01"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  bulb: '<path d="M9 18h6M10 22h4M15 14c.2-1 .7-1.7 1.5-2.500A5 5 0 0 0 18 8 6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  telescope: '<path d="m3 13 12-7 3 6-12 5zM15 6l3-2 3 7-3 1M9 16l-2 6M11 15l4 7M3 13l1.5 4"/>',
  flag: '<path d="M4 22V4c4-3 8 3 16 0v11c-8 3-12-3-16 0"/>',
  handoff: '<path d="M3 8h14M13 4l4 4-4 4M21 16H7M11 12l-4 4 4 4"/>',
  pen: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.500zM15 5l4 4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  list: '<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  home: '<path d="m3 10 9-8 9 8v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/>',
  rocket: '<path d="M12 15 9 12c1-5 4-10 12-10 0 8-5 11-10 13zM9 12H4l3-5h5M12 15v5l5-3v-5M4 17c-1 1-1 4-1 4s3 0 4-1"/>',
  pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  people: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.200a4 4 0 0 1 0 7.600M22 21v-2a4 4 0 0 0-3-3.9"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',
  wrench: '<path d="M14.5 6.500a4 4 0 0 1 5-5l-2.5 2.5 1 2 2 1 2.5-2.500a4 4 0 0 1-5 5L8 19a2.5 2.5 0 0 1-3.5-3.500z"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>',
  money: '<path d="M12 2v20M17 6H9.500a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  cup: '<path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.500a3 3 0 0 1 0 6H17M8 2v2M12 2v2"/>',
  plane: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
};


/** A file icon for an icon rule: a picture when the rule has one, else its badge text. */
export function icoCustom(label: string, color: string, glyph?: string): string {
  const c = safeColor(color);
  const sheet = `<path d="M2 0.5h8l5.5 5.5V17a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 2 0.5z" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="1.1"/>
    <path d="M10 0.5L15.5 6H10z" fill="${c}" fill-opacity="0.75"/>`;
  if (glyph && RULE_GLYPHS[glyph]) {
    return `<svg width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">${sheet}
    <svg x="3" y="7" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${RULE_GLYPHS[glyph]}</svg></svg>`;
  }
  const lbl = String(label || '?').slice(0, 4);
  const safe = lbl.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  return `<svg width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">${sheet}
    <text x="8" y="14.5" text-anchor="middle" font-family="'SF Mono',Menlo,Consolas,monospace" font-size="4.5" font-weight="700" fill="${c}">${safe}</text>
  </svg>`;
}

/** The shape and colour a picked icon comes to: its kind's own, unless the file says another colour. */
const shapeOf = (m: DocMark): [glyph: string, color: string] => {
  const kind = DOC_KINDS[m.icon];
  return [kind?.[0] ?? (RULE_GLYPHS[m.icon] ? m.icon : ''), m.color || (kind?.[1] ?? '')];
};
/** A picked icon is its shape alone, so it reads at the size of a row; a file that picked only a colour keeps the usual sheet in it. */
export function icoMark(m: DocMark): string {
  const [glyph, name] = shapeOf(m), color = name ? `var(--nc-${name})` : 'var(--mt)';
  if (!glyph) return icoCustom('MD', name ? color : EXT_COLORS.md);
  return `<svg data-mark width="16" height="18" viewBox="0 -1.5 24 27" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${RULE_GLYPHS[glyph]}</svg>`;
}

/** A file's icon from its path: the one it picked for itself, else the one for its type. */
export function icoPath(path: string): string {
  const mark = markOf(path), name = path.slice(path.lastIndexOf('/') + 1);
  return mark ? icoMark(mark) : icoFile(name.includes('.') ? name.split('.').pop()!.toLowerCase() : '');
}

// Chrome draws its own tab strip, so these do not follow bfb's theme.
const TAB_FILL: Record<string, string> = COLOR_HEX;
/** A picked icon as a Chrome tab's picture, or '' when the file picked no shape. */
export function markIconUrl(m: DocMark): string {
  const [glyph, color] = shapeOf(m);
  if (!glyph) return '';
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${TAB_FILL[color] ?? '#6e7681'}"/><g transform="translate(5 5) scale(.917)" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${RULE_GLYPHS[glyph]}</g></svg>`);
}

/** Which icon rule gives a file its icon: the first rule switched on that matches, or -1. */
export function ruleFor(name: string, isDir: boolean, rules: IconRule[]): number {
  for (let i = 0; i < rules.length; i++) {
    const rule = rules[i];
    if (!rule || !rule.enabled || typeof rule.pattern !== 'string' || !rule.pattern) continue;
    // A rule like "claude" means files named that; a folder of the same name stays a folder.
    // A folder rule ends in /, and the folder is tried with its slash, so `^node_modules/$` matches it.
    if (isDir && !/\/\$?$/.test(rule.pattern)) continue;
    // Every row runs every rule, so one pattern that hangs would hang every folder.
    if (slowRegex(rule.pattern)) continue;
    try { if (new RegExp(rule.pattern, 'i').test(isDir ? name.replace(/\/*$/, '/') : name)) return i; } catch { /* a pattern still being typed */ }
  }
  return -1;
}

export function getIcon(e: Entry, iconRules: IconRule[] | null): string {
  if (e.isParent) return icoParent();
  // What a file says about itself comes before a rule about its name.
  if (!e.isDir && e.name.includes('.') && isMarkdownExt(e.name.split('.').pop()!)) {
    let path = e.href;
    try { path = decodeURIComponent(path.startsWith(fileBase()) ? path.slice(fileBase().length) : path); } catch { /* an odd address */ }
    const mark = markOf(path);
    if (mark) return icoMark(mark);
  }
  const won = iconRules ? ruleFor(e.name, !!e.isDir, iconRules) : -1;
  if (won >= 0) { const r = iconRules![won]; return icoCustom(r.label, r.color, r.glyph); }
  if (e.isDir) return icoFolder(e.name);
  const ext = e.name.includes('.') ? e.name.split('.').pop()! : '';
  return icoFile(ext || '—');
}

/** Place icons used in the sidebar, from the shared outline family. */
export const PI: Record<string, string> = {
  ...Object.fromEntries(Object.entries(LINE_ICON).map(([k, body]) => [k, line(body)])),
  drag:   `<svg width="10" height="14" viewBox="0 0 10 14"><circle cx="3" cy="3" r="1.2" fill="currentColor"/><circle cx="3" cy="7" r="1.2" fill="currentColor"/><circle cx="3" cy="11" r="1.2" fill="currentColor"/><circle cx="7" cy="3" r="1.2" fill="currentColor"/><circle cx="7" cy="7" r="1.2" fill="currentColor"/><circle cx="7" cy="11" r="1.2" fill="currentColor"/></svg>`,
};
