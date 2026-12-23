// Comments on a web page shown in the folder preview: a panel beside the page,
// a button in the preview's bar with the count of open comments, and the marks
// on the page itself. The page is another document, so everything that happens
// on it arrives by message (page-link.ts).
import type { Entry } from './types';
import { getExt, isMarkdownExt } from './utils';
import { IMG_EXTS } from './icons';
import { UI_ICON } from './control-icons';
import { mountComments, type CommentsPanel } from './comments-ui';
import { lightPick } from './comment-placing';
import { linkPicture } from './picture-link';
import { askToAllow } from './allow-folder';
import { editableFoldersOf, editableRoot } from './file-editor';
import { fetchFileText } from './file-fetch';
import { PANE_EDGE, sidePane } from './side-pane';
import { flagPref, getSettings, homeDir, numberPref } from './storage';
import type { Toast } from './toast';

const PAGES = new Set(['html', 'htm', 'xhtml']);
const shownPref = flagPref('bfb-preview-comments-v1', false);
const MIN = 260;
const width = numberPref('bfb-preview-comments-w-v1', 0, n => n === 0 || n >= MIN);

export const COMMENTS_BTN = `<button id="fe-ql-cm" class="btn" data-icon title="Comments" aria-label="Comments" hidden>${UI_ICON.comment}<span class="fe-cm-btn-n"></span></button>`;
export const COMMENTS_PANE = `<aside id="fe-ql-cm-pane" aria-label="Comments" hidden>
  <header class="bar" data-inset><h3 class="sect" data-level="panel">Comments</h3><span class="fe-cm-grow"></span>
    <button type="button" class="btn" data-icon data-size="sm" data-cm-do="pick" title="Pick a spot to comment on" aria-label="Pick a spot">${UI_ICON.pickText}</button>
    <button type="button" class="btn" data-icon data-size="sm" data-cm-do="hide" title="Hide comments" aria-label="Hide comments">${UI_ICON.close}</button></header>
  <div class="fe-cm-host"></div>${PANE_EDGE}</aside>`;

export interface PreviewComments {
  /** The file now in the preview and its text; null when the preview closed or holds something else. */
  show(e: Entry | null, text?: string): void;
  toggle(): void;
  hide(): void;
  /** Comment on what is selected on the page, or pick a spot. */
  comment(): void;
  /** Stop asking for a spot; false when nothing was asking. */
  stopPicking(): boolean;
}

export function mountPreviewComments(o: {
  body: HTMLElement; toast: () => Toast | undefined; onShow: () => void;
  /** Read the shown file again and draw it anew, after a comment's suggestion rewrote it. */
  reshow: () => void;
}): PreviewComments {
  const btn = document.getElementById('fe-ql-cm')!, n = btn.querySelector<HTMLElement>('.fe-cm-btn-n')!;
  const pane = document.getElementById('fe-ql-cm-pane')!, host = pane.querySelector<HTMLElement>('.fe-cm-host')!;
  sidePane(pane, { width, min: MIN, label: 'Resize the comments', at: 'right' });
  let on: { panel: CommentsPanel; ends: AbortController } | null = null;
  const frame = () => o.body.querySelector<HTMLIFrameElement>('iframe.fe-ql-html');
  const say = (t: string) => o.toast()?.(t, 5000);
  const paintShown = () => { const is = !!on && shownPref.get(); pane.hidden = !is; btn.classList.toggle('on', is); btn.setAttribute('aria-pressed', String(is)); };
  const setShown = (v: boolean) => { if (v) o.onShow(); shownPref.set(v); paintShown(); };

  const pick = pane.querySelector<HTMLElement>('[data-cm-do="pick"]')!;
  const light = (v: boolean) => lightPick(pick, v, 'Pick a spot to comment on');
  const end = () => { on?.ends.abort(); on = null; light(false); host.innerHTML = ''; btn.hidden = true; n.textContent = ''; paintShown(); };
  const show = (e: Entry | null, text = '') => {
    end();
    // A web page sits in its own frame; Markdown is drawn straight into the preview's body.
    // Pictures match page_spots.PICTURES on the host: their comments stand on a point or a box.
    const doc = !!e && isMarkdownExt(getExt(e)), pic = !!e && IMG_EXTS.has(getExt(e));
    if (!e || !(doc || pic || PAGES.has(getExt(e)))) return;
    const href = e.href.split(/[?#]/)[0], path = decodeURIComponent(new URL(href, location.href).pathname), home = homeDir(path);
    const root = () => editableRoot(path, editableFoldersOf(getSettings()), home);
    const ends = new AbortController();
    const showAgain = (fresh: string) => { text = fresh; const f = frame(); if (f) f.src = href; };
    const panel = mountComments({
      page: doc ? o.body : document.createElement('div'), box: host, href, path, signal: ends.signal,
      root, rel: () => path.slice((root() ?? '').length + 1), text: () => text,
      allow: async () => !!(await askToAllow(path, home, btn, { title: 'Allow comments here?', note: 'The page itself is never changed.' })),
      status: say, toast: (m, ms, a) => o.toast()?.(m, ms, a),
      changed: () => { if (on?.ends === ends) { const open = panel.open(); n.textContent = open ? String(open) : ''; } },
      picking: light,
      reveal: () => setShown(true), toggle: () => setShown(!shownPref.get()),
      ...(doc
        ? { edited: () => o.reshow() }
        : pic
        ? { local: h => linkPicture({ sizer: () => o.body.querySelector<HTMLElement>('.fe-ql-imgsizer'), ...h }) }
        : {
          edited: showAgain,
          remote: () => frame()?.contentWindow,
          reread: async () => { const fresh = await fetchFileText(href).catch(() => text); if (fresh !== text) showAgain(fresh); },
        }),
    });
    on = { panel, ends };
    btn.hidden = false;
    paintShown();
  };

  btn.addEventListener('click', () => setShown(!shownPref.get()));
  pane.addEventListener('click', ev => {
    const act = (ev.target as Element).closest<HTMLElement>('[data-cm-do]')?.dataset.cmDo;
    if (act === 'hide') setShown(false);
    else if (act === 'pick') on?.panel.act('comment');
  });
  return { show, toggle: () => { if (on) setShown(!shownPref.get()); }, hide: () => { if (shownPref.get()) setShown(false); }, comment: () => { on?.panel.act('comment'); }, stopPicking: () => on?.panel.stopPicking() ?? false };
}
