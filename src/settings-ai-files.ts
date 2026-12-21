// Settings, AI, File changes: whether the chat may offer changes to files at
// all, and the files and folders it may change without asking again, with how
// long each lasts. The rules themselves live in ask-rules.ts.
import type { RuleFor } from './ask-edits';
import { addRule, dropRule, editRules, onRulesChange, untilText, type EditRule } from './ask-rules';
import { UI_ICON } from './control-icons';
import { ddHtml, upgradeControls, type Opt, type ValuedEl } from './controls';
import { el } from './el';
import { emptyHtml } from './empty-state';
import { errorText } from './errors';
import { notes } from './notes';
import { homeDir, saveSettings } from './storage';
import type { Settings } from './types';
import { esc } from './utils';

const LASTS: Opt[] = [{ value: 'session', label: 'This session' }, { value: '1h', label: '1 hour' }, { value: '1d', label: '1 day' }, { value: 'always', label: 'Always' }];

export function initAiFileSettings(settings: Settings, toast: (msg: string) => void): () => void {
  const list = el('fe-st-ai-rules'), on = el<HTMLInputElement>('fe-st-ai-edits'), add = el<HTMLInputElement>('fe-st-ai-rule-add');
  const home = () => homeDir(decodeURIComponent(location.pathname));
  const short = (p: string) => (home() && p.startsWith(home() + '/') ? '~' + p.slice(home().length) : p);
  let shown: EditRule[] = [];

  function draw(): void {
    on.checked = settings.askEdits !== 'off';
    shown = editRules();
    list.innerHTML = shown.length ? shown.map((r, i) => {
      // A timed rule shows what is left of it beside the time it can be given again.
      const timed = typeof r.until === 'number', now = r.until === null ? 'always' : r.until === 'tab' ? 'session' : 'left';
      return `<div class="fe-arule" data-i="${i}">${r.folder ? UI_ICON.folderOpen : UI_ICON.file}<b>${esc(r.path.split('/').pop() || '/')}</b><span class="fe-ai-path" title="${esc(r.path)}">${esc(short(r.path))}</span>
        ${ddHtml('', timed ? [{ value: now, label: untilText(r) }, ...LASTS] : LASTS, 'How long')}
        <button type="button" class="btn" data-icon data-size="md" data-tone="danger" data-drop title="Ask again from now on" aria-label="Remove ${esc(short(r.path))}">${UI_ICON.trash}</button></div>`;
    }).join('') : emptyHtml('empty', 'Every change asks first', { inline: true });
    upgradeControls(list);
    list.querySelectorAll<ValuedEl>('.fe-dd').forEach((d, i) => { const r = shown[i]; d.value = r.until === null ? 'always' : r.until === 'tab' ? 'session' : 'left'; });
  }

  on.addEventListener('change', () => { settings.askEdits = on.checked ? undefined : 'off'; saveSettings(settings); });
  const ruleAt = (t: EventTarget | null) => shown[Number((t as Element).closest<HTMLElement>('.fe-arule')?.dataset.i)];
  list.addEventListener('change', e => {
    const r = ruleAt(e.target), v = (e.target as unknown as ValuedEl).value;
    if (r && v !== 'left') { addRule(r.path, r.folder, v as RuleFor); draw(); }
  });
  list.addEventListener('click', e => {
    const r = (e.target as Element).closest('[data-drop]') && ruleAt(e.target);
    if (r) { dropRule(r); draw(); }
  });
  const allow = (typed: string) => {
    const path = typed.trim().replace(/(.)\/+$/, '$1').replace(/^~(?=\/|$)/, home());
    if (!path) return;
    if (!path.startsWith('/')) { toast('Type a full path, or one from ~'); return; }
    addRule(path, true, 'session');
    add.value = '';
    draw();
  };
  el('fe-st-ai-rule-form').addEventListener('submit', e => { e.preventDefault(); allow(add.value); });
  el('fe-st-ai-rule-pick').addEventListener('click', () => {
    notes.pick(home() || undefined).then(p => { if (p) allow(p); }).catch((err: Error) => toast(errorText(err, 'Picking the folder')));
  });
  onRulesChange(draw);
  return draw;
}
