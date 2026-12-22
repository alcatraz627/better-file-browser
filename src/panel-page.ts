// The page panel: dark mode for the site it is over, that page's marks, the
// keys, and Find a doc. It opens from the toolbar button, the right-click menu
// or its key, and is a page of the extension in a frame (site-frame.ts), built
// from the same parts as the rest of bfb. What has to happen on the web page
// itself is asked of the page's side over the port (site-tools-panel.ts).
import { LINE_ICON, UI_ICON, line } from './control-icons';
import { DISCLOSE } from './icons';
import { segHtml, upgradeControls, type ValuedEl } from './controls';
import { findDocHtml, mountFindDoc } from './find-doc';
import { LIGHTS_MODES, MODE_LABEL, MODE_TIP, type LightsMode } from './site-lights-settings';
import { siteKeys, type SiteKey } from './site-keys';
import { allPages, type MarkedPage } from './site-marks-store';
import { setTooltipKeys } from './tooltip';
import { esc } from './utils';
import type { FromPanel, PanelMark, PanelState, ToPanel } from './panel-wire';

type Act = Exclude<FromPanel['k'], 'mode' | 'show' | 'delete' | 'size'> | 'home' | 'settings' | 'keys' | 'pages';

const HTML = `<header class="bar fe-pp-top"><h3 class="sect" data-level="panel"><span class="fe-pp-host"></span></h3>
    <button type="button" class="btn" data-icon data-act="home" title="Home" aria-label="Home">${line(LINE_ICON.home)}</button>
    <button type="button" class="btn" data-icon data-act="settings" title="Settings · Web pages" aria-label="Settings">${line(LINE_ICON.gear)}</button>
    <button type="button" class="btn" data-icon data-act="close" title="Close" aria-label="Close">${UI_ICON.close}</button></header>
  <div class="fe-pp-body"><div class="fe-pp-in">
    ${findDocHtml()}
    <section class="card fe-pp-lights">
      <h4 class="sect" data-level="group">${UI_ICON.moon}Dark mode<span class="sect-acts"><button type="button" class="btn" data-size="sm" data-act="default"></button></span></h4>
      ${segHtml('fe-pp-mode', LIGHTS_MODES.map(m => ({ value: m, label: MODE_LABEL[m], hint: MODE_TIP[m] })), 'Dark mode for this site')}
      <p class="fe-pp-note" role="status"></p>
    </section>
    <section class="card fe-pp-form" hidden>
      <h4 class="sect" data-level="group">${UI_ICON.edit}Form on this page<span class="sect-acts"><button type="button" class="btn" data-size="sm" data-act="speak" data-key-of-site="speak">${UI_ICON.mic}Speak</button></span></h4>
    </section>
    <section class="card fe-pp-marks">
      <h4 class="sect" data-level="group">${UI_ICON.comment}Marks<span class="badge fe-pp-n"></span><span class="sect-acts">
        <button type="button" class="btn" data-size="sm" data-act="comment" title="Comment · on the selected words" data-key-of-site="mark">${UI_ICON.comment}Comment</button>
        <button type="button" class="btn" data-size="sm" data-act="pin" title="Pin · then click where it goes" data-key-of-site="mark">${UI_ICON.pin}Pin</button>
        <button type="button" class="btn" data-size="sm" data-icon data-act="copy" title="Copy as Markdown" aria-label="Copy as Markdown">${UI_ICON.copy}</button></span></h4>
      <div class="fe-pp-list" role="list"></div>
    </section>
    <section class="card fe-pp-keys" hidden>
      <h4 class="sect" data-level="group">${UI_ICON.keyboard}Keys<span class="sect-acts"><button type="button" class="btn" data-size="sm" data-icon data-act="keys" title="Change keys · in Chrome" aria-label="Change keys in Chrome">${UI_ICON.edit}</button></span></h4>
      <div class="fe-pp-list"></div>
    </section>
    <section class="card fe-pp-pages">
      <button type="button" class="sect" data-level="group" data-act="pages" aria-expanded="false">${DISCLOSE}Marked pages<span class="badge"></span></button>
      <div class="fe-pp-list" hidden></div>
    </section>
  </div></div>`;

export const PANEL_CSS = `#fe.fe-pp{display:flex;flex-direction:column;overflow:hidden}
#fe.fe-pp>.fe-pp-top{flex:none;padding:var(--sp-3) var(--sp-3) var(--sp-3) var(--sp-6)}
.fe-pp-top .sect{flex:1;min-width:0}
.fe-pp-host{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-pp-body{flex:1;min-height:0;overflow-y:auto}
.fe-pp-in{display:flex;flex-direction:column;gap:var(--sp-4);padding:var(--sp-2) var(--sp-4) var(--sp-4)}
.fe-pp-in>.card{flex:none;padding:var(--sp-4) var(--sp-5)}
.fe-pp-in>[hidden]{display:none}
.fe-pp-body .sect{display:flex;align-items:center;gap:var(--sp-3);min-height:var(--ctl-sm);margin:0}
.fe-pp-body .sect-acts{display:flex;gap:var(--sp-1);margin-left:auto}
.fe-pp-body .sect-acts .btn{letter-spacing:0;text-transform:none}
.fe-pp-body .fe-seg{display:flex;margin-top:var(--sp-3)}
.fe-pp-body .fe-seg-b{flex:1}
.fe-pp-note{margin:var(--sp-3) 0 0;font-size:var(--fs-sm);color:var(--dm)}
.fe-pp-note:empty{display:none}
.fe-pp-pages>.sect{width:100%;padding:0;border:0;background:none;text-align:left;cursor:pointer}
.fe-pp-list{display:flex;flex-direction:column;margin:var(--sp-2) calc(var(--sp-3) * -1) 0}
.fe-pp-list:empty,.fe-pp-list[hidden]{display:none}
.fe-pp-list .row{width:100%;padding:var(--sp-2) var(--sp-3);border:0;font:inherit;font-size:var(--row-fs);text-align:left;cursor:pointer}
.fe-pp-list .row:not(:hover,:focus-visible){background:none}
.fe-pp-list .row>svg{flex:none;color:var(--ac)}
.fe-pp-tx{flex:1;min-width:0;display:flex;flex-direction:column}
.fe-pp-tx>*{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-pp-tx b{font-weight:500;color:var(--tx)}
.fe-pp-tx span{font-size:var(--fs-sm);color:var(--dm)}
.fe-pp-tx .gone{color:var(--tone-warn)}
.fe-pp-mark{display:flex;align-items:center}
.fe-pp-mark .btn{opacity:0}
.fe-pp-mark:is(:hover,:focus-within) .btn{opacity:1}
.fe-pp-k{color:var(--dm);font-size:var(--fs-sm)}
.fe-pp-keys .row[data-lit]{background:var(--on)}`;

const markRow = (m: PanelMark): string => {
  const kind = m.kind === 'pin' ? 'Pin' : 'Comment';
  return `<div class="fe-pp-mark" role="listitem"><button type="button" class="row" data-show="${esc(m.id)}" title="${esc(m.note || m.quote || kind)}">${m.kind === 'pin' ? UI_ICON.pin : UI_ICON.comment}<span class="fe-pp-tx"><b>${esc(m.note || kind)}</b>${m.found ? m.quote ? `<span>${esc(m.quote)}</span>` : '' : '<span class="gone">Words gone</span>'}</span></button>
    <button type="button" class="btn" data-icon data-size="sm" data-tone="danger" data-delete="${esc(m.id)}" title="Delete" aria-label="Delete">${UI_ICON.trash}</button></div>`;
};
const pageRow = (p: MarkedPage): string =>
  `<a class="row" href="${esc(p.key)}" target="_blank" rel="noopener" title="${esc(p.key)}"><span class="fe-pp-tx"><b>${esc(p.title)}</b><span>${esc(new URL(p.key).hostname)}</span></span><span class="badge">${p.count}</span></a>`;
const KEY_ICON: Record<SiteKey['id'], string> = { 'lights-toggle': UI_ICON.moon, mark: UI_ICON.comment, speak: UI_ICON.mic, panel: UI_ICON.keyboard };
/** What a key's control stands at now, as a word beside it. */
const keyNow = (id: SiteKey['id'], s: PanelState): string =>
  id === 'lights-toggle' ? MODE_LABEL[s.applied] : id === 'speak' ? s.fields ? `${s.fields} field${s.fields === 1 ? '' : 's'}` : 'No form' : '';
const keyRow = (k: SiteKey): string =>
  `<button type="button" class="row" data-do="${k.id}">${KEY_ICON[k.id]}<span class="fe-pp-tx"><b>${esc(k.label)}</b></span><span class="fe-pp-k" data-now></span>${k.keys ? `<span class="fe-hc-how">${[...k.keys].map(c => `<kbd>${esc(c)}</kbd>`).join('')}</span>` : '<span class="fe-pp-k">Not set</span>'}</button>`;

/** Draw the panel into its frame, and return what answers the page's side. */
export function mountPanel(fe: HTMLElement, dress: (dark: boolean) => void, tell: (m: FromPanel) => void): (m: ToPanel) => void {
  fe.classList.add('fe-pp');
  fe.innerHTML = HTML;
  upgradeControls(fe);
  const q = <T extends HTMLElement>(s: string) => fe.querySelector<T>(s)!;
  const mode = q<ValuedEl>('#fe-pp-mode');
  let state: PanelState | null = null, keys: SiteKey[] = [];
  // The panel is as tall as what it holds, up to the window.
  new ResizeObserver(() => tell({ k: 'size', h: q('.fe-pp-top').offsetHeight + q('.fe-pp-in').offsetHeight })).observe(q('.fe-pp-in'));
  setTooltipKeys(el => {
    if (el.dataset.act === 'close') return ['Esc'];
    const k = keys.find(x => x.id === el.dataset.keyOfSite)?.keys;
    return k ? [k] : [];
  });

  const paint = (s: PanelState): void => {
    state = s;
    dress(s.dark);
    const host = q('.fe-pp-host');
    host.textContent = host.title = s.host;
    mode.value = s.mode;
    const def = q<HTMLButtonElement>('[data-act="default"]');
    def.innerHTML = s.fromDefault ? `${UI_ICON.check}Every site` : 'Use everywhere';
    def.title = s.fromDefault ? 'The default for sites you have not set' : `${MODE_LABEL[s.mode]} · for sites you have not set`;
    def.disabled = s.fromDefault;
    q('.fe-pp-note').textContent = s.note || (s.mode === 'auto' && s.applied !== 'off' ? MODE_LABEL[s.applied] : '');
    q('.fe-pp-form').hidden = !s.fields;
    q('[data-act="speak"]').title = `Speak · into ${s.fields} field${s.fields === 1 ? '' : 's'}`;
    q('.fe-pp-n').textContent = s.marks.length ? String(s.marks.length) : '';
    q<HTMLButtonElement>('[data-act="copy"]').disabled = !s.marks.length;
    q('.fe-pp-marks .fe-pp-list').innerHTML = s.marks.map(markRow).join('');
    paintNow();
    void paintPages();
  };
  const paintNow = (): void => fe.querySelectorAll<HTMLElement>('.fe-pp-keys [data-do]').forEach(row => {
    if (state) row.querySelector('[data-now]')!.textContent = keyNow(row.dataset.do as SiteKey['id'], state);
  });
  const light = (id: SiteKey['id']): void => {
    const row = fe.querySelector(`.fe-pp-keys [data-do="${id}"]`);
    row?.setAttribute('data-lit', '');
    setTimeout(() => row?.removeAttribute('data-lit'), 700);
  };
  const paintKeys = (): void => {
    void siteKeys().then(k => {
      keys = k;
      q('.fe-pp-keys').hidden = !k.length;
      q('.fe-pp-keys .fe-pp-list').innerHTML = k.map(keyRow).join('');
      paintNow();
    });
  };
  const pagesBtn = q('.fe-pp-pages>.sect'), pagesList = q('.fe-pp-pages>.fe-pp-list');
  const paintPages = async (): Promise<void> => {
    const pages = await allPages();
    q('.fe-pp-pages').hidden = !pages.length;
    pagesBtn.querySelector('.badge')!.textContent = String(pages.length);
    pagesList.innerHTML = pages.map(pageRow).join('');
  };
  // The keys may have been changed in Chrome while this was open, and the marks in another tab.
  paintKeys();
  addEventListener('focus', paintKeys);
  chrome.storage.onChanged.addListener(() => void paintPages());

  const ask = (type: string, extra: object = {}) => void chrome.runtime.sendMessage({ type, ...extra }).catch(() => { /* the extension was reloaded */ });
  const run = (act: Act): void => {
    if (act === 'home') ask('bfb-open-home');
    else if (act === 'settings') ask('bfb-open-settings', { tab: 'web' });
    else if (act === 'keys') ask('bfb-open-shortcuts');
    else if (act === 'pages') { pagesList.hidden = !pagesList.hidden; pagesBtn.setAttribute('aria-expanded', String(!pagesList.hidden)); }
    else tell({ k: act });
  };
  const KEY_DOES: Record<SiteKey['id'], Act> = { 'lights-toggle': 'lights', mark: 'mark', speak: 'speak', panel: 'close' };
  mode.addEventListener('change', () => { if (mode.value !== state?.mode) tell({ k: 'mode', mode: mode.value as LightsMode }); });
  fe.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('[data-act],[data-show],[data-delete],[data-do]');
    if (!b) return;
    const { act, show, delete: del, do: id } = b.dataset;
    if (show) tell({ k: 'show', id: show });
    else if (del) tell({ k: 'delete', id: del });
    else run(id ? KEY_DOES[id as SiteKey['id']] : act as Act);
  });
  // Esc clears the find box first, and closes on the key's release, since closing takes this page away and the press has to end somewhere.
  const find = mountFindDoc(fe);
  addEventListener('keyup', e => { if (e.key === 'Escape' && find.idle()) tell({ k: 'close' }); });

  return m => {
    if (m.k === 'state') paint(m.state);
    else if (m.k === 'pressed') light(m.id);
    else void navigator.clipboard.writeText(m.text).then(() => flash('Copied'), () => flash('Could not copy'));
  };
  function flash(word: string): void {
    const b = q('[data-act="copy"]');
    b.toggleAttribute('data-done', word === 'Copied');
    b.innerHTML = word === 'Copied' ? UI_ICON.check : UI_ICON.copy;
    b.title = word;
    setTimeout(() => { b.removeAttribute('data-done'); b.innerHTML = UI_ICON.copy; b.title = 'Copy as Markdown'; }, 1500);
  }
}
