// A markdown doc and the pictures it shows, as one zip that reads the same on
// any machine. A picture beside the doc or below it keeps its place. One kept
// elsewhere goes into a pictures folder, and the copy of the doc points there.
// Pictures from the web stay links.
import { resolveMdUrl } from './renderers';
import type { ZipEntry } from './zip';

// The two ways a doc names a picture: ![alt](where) and <img src="where">.
const NAMED = /(!\[[^\]]*\]\()([^)\s]+)(?=\))|(<img\b[^>]*?\ssrc=["'])([^"']+)/gi;

const baseOf = (path: string) => path.split('/').pop()!;

/** The zip's files. `shown` holds the addresses of the pictures the doc draws, so a link inside a code sample is left
 *  alone; `bytes` reads one, giving null when it is not there, and those are counted in `missing`. */
export async function docAndPictures(text: string, href: string, shown: Set<string>, bytes: (url: string) => Promise<Uint8Array | null>): Promise<{ files: ZipEntry[]; missing: number }> {
  const folder = href.slice(0, href.lastIndexOf('/') + 1);
  const held = new Map<string, { data: Uint8Array; path: string } | null>();
  const taken = new Set<string>();
  for (const m of text.matchAll(NAMED)) {
    const url = resolveMdUrl(href, m[2] ?? m[4]);
    if (held.has(url) || !shown.has(url) || new URL(url).origin !== new URL(href).origin || /^data:/.test(url)) continue;
    const data = await bytes(url);
    if (!data) { held.set(url, null); continue; }
    const clean = url.replace(/[?#].*$/, '');
    let path = clean.startsWith(folder) ? decodeURIComponent(clean.slice(folder.length)) : `pictures/${decodeURIComponent(baseOf(clean))}`;
    for (let n = 2; taken.has(path); n++) path = path.replace(/( \d+)?(\.[^./]+)?$/, ` ${n}$2`);
    taken.add(path);
    held.set(url, { data, path });
  }
  const doc = text.replace(NAMED, (all, md: string | undefined, a: string | undefined, tag: string | undefined, b: string | undefined) => {
    const got = held.get(resolveMdUrl(href, (a ?? b)!));
    return got ? (md ?? tag) + got.path.split('/').map(encodeURIComponent).join('/') : all;
  });
  const pictures = [...held.values()];
  return {
    files: [{ name: decodeURIComponent(baseOf(href)), data: doc }, ...pictures.flatMap(p => p ? [{ name: p.path, data: p.data }] : [])],
    missing: pictures.filter(p => !p).length,
  };
}
