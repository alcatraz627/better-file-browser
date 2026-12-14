// One look for a project wherever it appears: two letters on a colour, worked
// out from its folder path. Frontdesk draws the same tile from the same path
// (hueOf and tile in its web/app.js), so a project is recognised in both.
import { esc } from './utils';

// Blues through magentas only: green, amber and red mean fine, careful and broken.
const HUES = [220, 245, 270, 295, 320];

export function projectHue(path: string): number {
  let n = 0;
  for (const ch of path) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
  return HUES[n % HUES.length];
}

export const projectName = (path: string): string => path.replace(/\/+$/, '').split('/').pop() || path;

export function projectLetters(path: string): string {
  const base = projectName(path), name = base.replace(/^[^A-Za-z0-9]+/, '') || base;
  const parts = name.split(/[-_. ]+/).filter(Boolean);
  return (parts.length > 1 ? parts[0][0] + parts[1][0] : name.slice(0, 2)).toLowerCase();
}

/**
 * The project a file belongs to, as the folder a session starts in: the file's
 * folder, or the one above it when the file sits in the project's `.claude`.
 * The home folder's own `.claude` is a project by itself.
 */
export function projectOf(file: string): string {
  const dir = file.slice(0, file.lastIndexOf('/')) || '/';
  const m = /^(.*)\/\.claude(\/.*)?$/.exec(dir);
  if (!m) return dir;
  return /^\/(Users|home)\/[^/]+$/.test(m[1]) || m[1] === '~' ? `${m[1]}/.claude` : m[1];
}

export const projectTile = (path: string): string =>
  `<span class="fe-ptile" style="--h:${projectHue(path)}" aria-hidden="true">${esc(projectLetters(path))}</span>`;
