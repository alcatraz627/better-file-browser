// The last few screenshots, offered above the feedback box: a row of thumbnails, where a click
// picks one for the feedback (a ring and a tick) and a second click lets it go. A small eye at a
// thumbnail's lower right opens the picture large, with the others to step through, while the form
// stays open. Screenshots come from ~/Pictures/Screenshots, or the Desktop when that has none.
import type { Entry } from './types';
import { fetchFileText } from './file-fetch';
import { parseListing } from './parse';
import { openFocus, type Media } from './docview-media';
import { UI_ICON } from './control-icons';
import type { Pref } from './storage';
import { esc, fileHref } from './utils';

export const SHOT_COUNT = 5;
const FOLDERS = ['Pictures/Screenshots', 'Desktop'];
const NAMED = /^Screenshot.*\.png$/i;

export interface Shot { path: string; name: string }

/** The newest few screenshots among a folder's files, newest first. Where a file has no date its name decides. */
export function newestShots(files: Pick<Entry, 'name' | 'isDir' | 'dateMs'>[], dir: string, n = SHOT_COUNT): Shot[] {
  const when = (f: Pick<Entry, 'dateMs'>) => Number.isFinite(f.dateMs) ? f.dateMs : 0;
  return files.filter(f => !f.isDir && NAMED.test(f.name))
    .sort((a, b) => when(b) - when(a) || b.name.localeCompare(a.name))
    .slice(0, n).map(f => ({ path: `${dir}/${f.name}`, name: f.name }));
}

/** The newest screenshots of a home folder: those of the Screenshots folder, or else of the Desktop. */
export async function loadShots(home: string): Promise<Shot[]> {
  if (!home) return [];
  for (const sub of FOLDERS) {
    const dir = `${home}/${sub}`, url = fileHref(`${dir}/`);
    const found = await fetchFileText(url).then(t => newestShots(parseListing(t, url), dir)).catch(() => [] as Shot[]);
    if (found.length) return found;
  }
  return [];
}

/** A picked screenshot as a file to add to the notes, or null when it cannot be read. */
export const shotFile = (s: Shot): Promise<File | null> => new Promise(res => {
  try {
    chrome.runtime.sendMessage({ type: 'bfb-fetch-image', url: fileHref(s.path) }, (r?: { ok: boolean; base64?: string; type?: string }) => {
      if (chrome.runtime.lastError || !r?.ok || !r.base64) { res(null); return; }
      const bytes = Uint8Array.from(atob(r.base64), c => c.charCodeAt(0));
      res(new File([bytes], s.name, { type: r.type || 'image/png' }));
    });
  } catch { res(null); }
});

export interface ShotsView {
  /** Settles once the screenshots are found, or there are none; until then nothing counts as picked. */
  ready: Promise<void>;
  /** The screenshots picked now. */
  picked(): Shot[];
  /** Let every pick go. */
  clear(): void;
}

/** Fill `host` with the row, once the screenshots are found; it stays hidden while there are none. */
export function mountShots(host: HTMLElement, o: { home: string; picks: Pref<string[]>; notify(message: string): void; changed(): void }): ShotsView {
  let shots: Shot[] = [];
  const paint = () => {
    const on = new Set(o.picks.get());
    host.querySelectorAll<HTMLElement>('.fe-shot').forEach(el => {
      const pressed = on.has(el.dataset.path!);
      el.classList.toggle('on', pressed);
      el.querySelector('.fe-shot-pick')!.setAttribute('aria-pressed', String(pressed));
    });
  };
  const set = (path: string) => {
    const now = o.picks.get();
    o.picks.set(now.includes(path) ? now.filter(p => p !== path) : [...now, path]);
    paint();
    o.changed();
  };
  const ready = loadShots(o.home).then(found => {
    shots = found;
    host.hidden = !found.length;
    if (!found.length) return;
    // A pick that is no longer among the newest is let go, so it is never filed unseen.
    o.picks.set(o.picks.get().filter(p => found.some(s => s.path === p)));
    host.innerHTML = found.map((s, i) => `<div class="fe-shot" data-path="${esc(s.path)}">`
      + `<button type="button" class="fe-shot-pick" aria-pressed="false" title="${esc(s.name)}" aria-label="${esc(s.name)}"><img src="${esc(fileHref(s.path))}" alt="" draggable="false"><span class="fe-shot-tick">${UI_ICON.check}</span></button>`
      + `<button type="button" class="btn fe-shot-eye" data-icon data-size="xs" data-variant="surface" data-at="${i}" title="View larger" aria-label="View larger">${UI_ICON.eye}</button></div>`).join('');
    paint();
    o.changed();
  });
  host.addEventListener('click', e => {
    const t = e.target as Element, shot = t.closest<HTMLElement>('.fe-shot');
    if (!shot) return;
    const eye = t.closest<HTMLElement>('.fe-shot-eye');
    if (eye) {
      const media: Media[] = shots.map(s => ({ src: fileHref(s.path), name: s.name, kind: 'img' }));
      openFocus(media, Number(eye.dataset.at), o.notify);
    } else set(shot.dataset.path!);
  });
  return {
    ready,
    picked: () => o.picks.get().map(p => shots.find(s => s.path === p)).filter((s): s is Shot => !!s),
    clear: () => { o.picks.set([]); paint(); },
  };
}
