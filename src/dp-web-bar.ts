// bfb's title row for a decision page opened over http: where you are at the
// left, then the same controls in the same order as bfb's own, less the ones
// only the extension can do. Settings here are the page's looks; everything
// else about bfb is set in bfb.
import { UI_ICON, withId } from './control-icons';
import { PI } from './icons';
import { segHtml, type ValuedEl } from './controls';
import { lookCard } from './dp-look';
import { copyWithCheck } from './copy-done';
import { runCommand } from './commands';
import { openLayer, type Layer } from './layer';
import { onKeys } from './docview';
import { gripHtml } from './grow-box';
import { dayName } from './feedback-model';
import { esc } from './utils';
import type { ThemeMode } from './theme';

/** Filing feedback goes through gcc's server, which listens for it on this Mac only. */
const here = () => ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname);

export const webBarHtml = (): string => `<div id="fe-bar" class="bar">
    <div id="fe-bc"><a id="fe-dp-web-all" class="btn" data-size="sm" href="/dp/" title="Every decision page, waiting ones first">${UI_ICON.opinion}<span>All decisions</span></a>${UI_ICON.next}<b></b></div>
    <button id="fe-phone-btn" class="btn" data-icon title="Copy this page’s link" aria-label="Copy link">${UI_ICON.link}</button>
    ${here() ? `<button id="fe-bug-btn" class="btn" data-icon title="File feedback about bfb" aria-label="File feedback">${UI_ICON.bug}</button>` : ''}
    <span class="bar-sep" aria-hidden="true"></span>
    <button id="fe-theme-btn" class="btn" data-icon title="Switch between dark and light (t)" aria-label="Dark or light">${withId(UI_ICON.appearance, 'fe-sun')}${withId(UI_ICON.moon, 'fe-moon')}</button>
    <button id="fe-help-btn" class="btn" data-icon title="Keys on this page (?)" aria-label="Keys on this page">${PI.help}</button>
    <button id="fe-settings-btn" class="btn" data-icon title="Settings for this page" aria-label="Settings">${PI.gear}</button>
  </div>`;

const THEMES = [{ value: 'system', label: 'System' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }];

export function wireWebBar(fe: HTMLElement, o: { title: string; toast: (m: string) => void; theme: (mode: ThemeMode) => void }): void {
  const el = (id: string) => document.getElementById(id);
  el('fe-bc')!.querySelector('b')!.textContent = o.title;
  el('fe-phone-btn')!.addEventListener('click', e => void copyWithCheck(e.currentTarget as HTMLElement, location.href.split('#')[0]).then(ok => o.toast(ok ? 'Copied the link' : 'Copy failed')));
  el('fe-theme-btn')!.addEventListener('click', () => runCommand('theme'));
  el('fe-settings-btn')!.addEventListener('click', e => lookCard.open(e.currentTarget as HTMLElement, {
    html: `<span>Theme</span>${segHtml('fe-dp-lk-theme', THEMES, 'Theme')}`,
    wire: () => {
      const seg = el('fe-dp-lk-theme') as unknown as ValuedEl;
      seg.value = fe.dataset.mode ?? 'system';
      seg.addEventListener('change', () => o.theme(seg.value as ThemeMode));
    },
  }));
  const bug = el('fe-bug-btn');
  bug?.addEventListener('click', () => fileFeedback(bug, o));
}

let open: Layer | null = null;
/** A small box whose words go under today in bfb's feedback doc, with this page's address. */
function fileFeedback(anchor: HTMLElement, o: { title: string; toast: (m: string) => void }): void {
  if (open?.open) { open.close('api'); return; }
  const box = document.createElement('div');
  box.className = 'fe-bug';
  box.innerHTML = `<div class="fe-bug-h"><span class="fe-bug-ico">${UI_ICON.bug}</span><span class="fe-bug-tt"><b>Feedback</b><span>${esc(dayName(new Date()))}</span></span></div>
    <div class="fe-bug-body"><textarea class="tb" aria-label="Feedback" placeholder="What is wrong, or what would help" spellcheck="true"></textarea>${gripHtml}
    <div class="fe-bug-f"><span class="fe-bug-say" role="status"></span><button type="button" class="btn" data-size="sm" data-variant="solid" title="File it (⌘↵)">${UI_ICON.check}File</button></div></div>`;
  const ta = box.querySelector('textarea')!, go = box.querySelector('button')!, say = box.querySelector<HTMLElement>('.fe-bug-say')!;
  const send = async () => {
    if (!ta.value.trim() || go.disabled) return;
    go.disabled = true; say.textContent = '';
    const r = await fetch('/api/bfb-feedback', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text: `${ta.value.trim()} (${location.href.split('#')[0]})` }) }).catch(() => null);
    const answer = await r?.json().catch(() => null) as { error?: string } | null;
    go.disabled = false;
    if (!r?.ok) { say.textContent = answer?.error ?? "gcc's page server is not answering"; return; }
    open?.close('pick');
    o.toast('Filed in bfb’s feedback');
  };
  go.addEventListener('click', () => void send());
  onKeys(ta, e => { e.stopPropagation(); if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); void send(); } else if (e.key === 'Escape') open?.close('api'); });
  open = openLayer(box, { kind: 'popover', anchor, align: 'end', offset: 8, role: 'dialog', label: 'File feedback', focus: ta, onClose: () => box.remove() });
}
