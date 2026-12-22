// Looking inside saved folders by name.
import { fetchFileText } from './file-fetch';
import { isViewPath } from './find';
import { parseListing } from './parse';
import { isWebPath } from './places';
import { getSaved } from './storage';
import { fileHref } from './utils';

// Each folder's names, one level deep, kept for a minute.
const listings = new Map<string, { at: number; names: Promise<string[]> }>();
const namesIn = (path: string): Promise<string[]> => {
  const hit = listings.get(path);
  if (hit && Date.now() - hit.at < 60_000) return hit.names;
  const href = fileHref(path);
  const names = fetchFileText(href).then(t => parseListing(t, href).map(e => e.name)).catch(() => [] as string[]);
  listings.set(path, { at: Date.now(), names });
  return names;
};
/** Saved folders holding a name with every typed word, each with that name. */
export const insideSaved = async (q: string): Promise<Map<string, string>> => {
  const words = q.toLowerCase().split(/\s+/), found = new Map<string, string>();
  await Promise.all(getSaved().filter(p => p.path.endsWith('/') && !isViewPath(p.path) && !isWebPath(p.path)).map(async p => {
    const name = (await namesIn(p.path)).find(n => words.every(w => n.toLowerCase().includes(w)));
    if (name) found.set(p.path, name);
  }));
  return found;
};
