// Settings, Icon rules: the list, ready-made ones to add, a name to try them on,
// and the designer that gives a rule its picture or text and its colour.
import type { App } from './app';
import { swatchesHtml } from './colours';
import { UI_ICON } from './control-icons';
import { switchHtml } from './controls';
import { el, els } from './el';
import { emptyHtml } from './empty-state';
import { getIcon, icoCustom, ruleFor, RULE_GLYPHS } from './icons';
import { openLayer, type Layer } from './layer';
import type { Listing } from './listing';
import { SLOW_REGEX_WHY, slowRegex } from './slow-regex';
import { DEFAULT_ICON_RULES, saveIconRules } from './storage';
import type { Entry, IconRule } from './types';
import { esc } from './utils';

// Ready-made rules offered above the list; each appears until it is added.
export const RULE_SUGGESTIONS: (Omit<IconRule, 'id' | 'enabled'> & { name: string })[] = [
  { name: 'Images', pattern: '\\.(png|jpe?g|gif|webp|svg|avif|heic)$', label: 'IMG', glyph: 'image', color: 'purple' },
  { name: 'Archives', pattern: '\\.(zip|tar|gz|tgz|rar|7z|xz)$', label: 'ZIP', glyph: 'archive', color: 'orange' },
  { name: 'Env files', pattern: '^\\.env', label: 'ENV', glyph: 'key', color: 'yellow' },
  { name: 'Lockfiles', pattern: '(\\.lock|-lock\\.json|lockfile)$', label: 'LCK', glyph: 'lock', color: '' },
  { name: 'Tests', pattern: '(\\.test|\\.spec|_test)\\.', label: 'TST', glyph: 'test', color: 'green' },
  { name: 'Docker', pattern: '^(dockerfile|docker-compose|compose\\.ya?ml)', label: 'DKR', glyph: 'box', color: 'blue' },
  { name: 'Config', pattern: '(\\.config\\.[a-z]+|rc|\\.toml|\\.ini)$', label: 'CFG', glyph: 'gear', color: '' },
  { name: 'Data', pattern: '\\.(db|sqlite3?|sql|parquet)$', label: 'DB', glyph: 'db', color: 'orange' },
  { name: 'Media', pattern: '\\.(mp4|mov|mkv|webm|mp3|wav|flac)$', label: 'MED', glyph: 'video', color: 'red' },
  { name: 'Git', pattern: '^\\.git(ignore|attributes|modules)?$', label: 'GIT', glyph: 'branch', color: 'red' },
  { name: 'Readme', pattern: '^readme', label: 'RDM', glyph: 'book', color: 'blue' },
  { name: 'Claude', pattern: '(^claude\\.md$|\\.claude$)', label: 'Cld', glyph: 'sparkle', color: 'orange' },
];

export function initIconRules(app: App, listing: Listing, toast: App['toast']): { render(): void; close(): void } {
  const badRegex = (p: string) => { try { new RegExp(p, 'i'); return slowRegex(p) ? SLOW_REGEX_WHY : ''; } catch (e) { return String((e as Error).message); } };
  const hits = (p: string) => { try { const r = new RegExp(p, 'i'); return app.entryNames.filter(n => r.test(n)).length; } catch { return 0; } };
  function renderRulesList(): void {
    const list = el('fe-st-rules-list');
    list.innerHTML = app.iconRules.length ? app.iconRules.map((rule, i) => {
      const bad = badRegex(rule.pattern);
      return `<div class="fe-rule${rule.enabled ? '' : ' off'}" data-idx="${i}">
        ${switchHtml({ title: rule.enabled ? 'On' : 'Off', label: 'Use this rule', checked: rule.enabled, small: true, cls: 'fe-st-rule-en' })}
        <button type="button" class="btn fe-rule-ico" data-icon data-size="lg" data-variant="outline" title="Icon and colour">${icoCustom(rule.label, rule.color, rule.glyph)}</button>
        <input type="text" class="tb fe-st-rule-name" data-size="lg" value="${esc(rule.name || '')}" placeholder="Name" spellcheck="false" title="What you call this rule">
        <input type="text" class="tb fe-st-rule-pattern" data-size="lg" data-mono${bad ? ' aria-invalid="true"' : ''} value="${esc(rule.pattern)}" placeholder="name pattern, e.g. \\.md$" spellcheck="false" title="${bad ? esc(bad) : 'Matches file names, any case'}">
        <span class="fe-rule-n" title="Matches in this folder">${bad ? '!' : hits(rule.pattern)}</span>
        <button type="button" class="btn fe-ibtn fe-st-rule-del" data-icon data-size="sm" data-tone="danger" title="Delete rule" aria-label="Delete rule">${UI_ICON.trash}</button>
      </div>`;
    }).join('') : emptyHtml('empty', 'No rules yet', { inline: true, hint: 'Add one, or pick a suggestion' });
    const have = new Set(app.iconRules.map(r => r.pattern));
    const left = RULE_SUGGESTIONS.filter(s => !have.has(s.pattern));
    el('fe-st-rule-sugg').innerHTML = left.length ? `<span class="fe-rule-sugg-l">Add</span>` + left.map(s =>
      `<button type="button" class="chip fe-rule-add" data-add data-name="${esc(s.name)}" title="${esc(s.pattern)}">${icoCustom(s.label, s.color, s.glyph)}${esc(s.name)}</button>`).join('') : '';
    tryName();
  }
  // Try a name: the same matcher the listing uses says which rule gives that name its icon.
  // A name ending in / is tried as a folder.
  function tryName(): void {
    const input = el<HTMLInputElement>('fe-st-rule-try'), out = el('fe-st-rule-try-out');
    const raw = input.value;
    els('.fe-rule.win', el('fe-st-rules-list')).forEach(r => r.classList.remove('win'));
    if (!raw.trim()) { out.innerHTML = ''; return; }
    const isDir = raw.endsWith('/'), name = isDir ? raw.replace(/\/+$/, '') : raw;
    const won = ruleFor(name, isDir, app.iconRules);
    if (won < 0) { out.innerHTML = `${getIcon({ name, isDir } as Entry, null)}<span>No rule matches, so the usual icon</span>`; return; }
    const r = app.iconRules[won];
    el('fe-st-rules-list').querySelector(`.fe-rule[data-idx="${won}"]`)?.classList.add('win');
    out.innerHTML = `${icoCustom(r.label, r.color, r.glyph)}<span><b>${esc(r.name || r.pattern)}</b> wins</span>`;
  }
  el('fe-st-rule-try').addEventListener('input', tryName);
  const saveRules = () => { saveIconRules(app.iconRules); listing.applyAll(); };
  // Taken before a change that cannot be typed back, so its toast can put the list back.
  const rulesUndo = () => {
    const before = app.iconRules.map(r => ({ ...r }));
    return { label: 'Undo', run: () => { app.iconRules = before; saveRules(); renderRulesList(); } };
  };
  const rulesList = el('fe-st-rules-list');
  const ruleAt = (e: Event): [HTMLElement, number] | null => {
    const row = (e.target as HTMLElement).closest<HTMLElement>('.fe-rule');
    if (!row) return null;
    const idx = parseInt(row.dataset.idx!);
    return isNaN(idx) || idx >= app.iconRules.length ? null : [row, idx];
  };
  rulesList.addEventListener('change', e => {
    const hit = ruleAt(e); if (!hit) return;
    const t = e.target as HTMLInputElement;
    if (t.classList.contains('fe-st-rule-en')) { app.iconRules[hit[1]].enabled = t.checked; hit[0].classList.toggle('off', !t.checked); saveRules(); tryName(); }
  });
  rulesList.addEventListener('input', e => {
    const hit = ruleAt(e); if (!hit) return;
    const t = e.target as HTMLInputElement;
    if (t.classList.contains('fe-st-rule-name')) { app.iconRules[hit[1]].name = t.value.trim() || undefined; saveIconRules(app.iconRules); tryName(); return; }
    if (!t.classList.contains('fe-st-rule-pattern')) return;
    app.iconRules[hit[1]].pattern = t.value;
    const bad = badRegex(t.value);
    if (bad) t.setAttribute('aria-invalid', 'true'); else t.removeAttribute('aria-invalid');
    t.title = bad || 'Matches file names, any case';
    hit[0].querySelector('.fe-rule-n')!.textContent = bad ? '!' : String(hits(t.value));
    if (!bad) saveRules();
    tryName();
  });
  rulesList.addEventListener('click', e => {
    const hit = ruleAt(e); if (!hit) return;
    const t = e.target as HTMLElement;
    if (t.closest('.fe-st-rule-del')) { const undo = rulesUndo(); app.iconRules.splice(hit[1], 1); saveRules(); renderRulesList(); toast('Rule deleted', 8000, undo); }
    else if (t.closest('.fe-rule-ico')) openRulePop(hit[1], t.closest<HTMLElement>('.fe-rule-ico')!);
  });
  el('fe-st-rule-sugg').addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('.fe-rule-add');
    const s = b && RULE_SUGGESTIONS.find(x => x.name === b.dataset.name);
    if (!s) return;
    app.iconRules.push({ id: 'r' + Date.now(), name: s.name, pattern: s.pattern, label: s.label, color: s.color, glyph: s.glyph, enabled: true });
    saveRules(); renderRulesList();
  });
  el('fe-st-add-rule').addEventListener('click', () => {
    app.iconRules.push({ id: 'r' + Date.now(), pattern: '', label: 'NEW', color: 'blue', enabled: true });
    saveIconRules(app.iconRules);
    renderRulesList();
    els<HTMLInputElement>('.fe-st-rule-pattern', rulesList).pop()?.focus();
  });
  el('fe-st-reset-rules').addEventListener('click', () => {
    const undo = rulesUndo();
    app.iconRules = DEFAULT_ICON_RULES.map(r => ({ ...r }));
    saveRules(); renderRulesList();
    toast('Icon rules reset', 8000, undo);
  });

  // The icon designer: a short text badge or a picture, and a colour.
  let pop: Layer | null = null;
  const closePop = () => pop?.close('api');
  function openRulePop(idx: number, anchor: HTMLElement): void {
    const rule = app.iconRules[idx];
    const box = document.createElement('div');
    box.className = 'fe-rule-pop';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Icon and colour');
    const paint = () => {
      box.innerHTML = `
        <div class="fe-rp-sec"><span class="fe-rp-l">Picture</span>
          <div class="fe-rp-glyphs">
            <button type="button" class="fe-rp-g${rule.glyph ? '' : ' on'}" data-g="" title="Text badge">${icoCustom(rule.label, rule.color)}</button>
            ${Object.keys(RULE_GLYPHS).map(g => `<button type="button" class="fe-rp-g${rule.glyph === g ? ' on' : ''}" data-g="${g}" title="${g}">${icoCustom('', rule.color, g)}</button>`).join('')}
          </div></div>
        <div class="fe-rp-sec"><span class="fe-rp-l">Text</span><input class="tb fe-st-input fe-rp-label" data-mono maxlength="4" value="${esc(rule.label)}" spellcheck="false" title="Up to 4 characters, when no picture"></div>
        <div class="fe-rp-sec"><span class="fe-rp-l">Colour</span>
          <div class="fe-rp-sw">${swatchesHtml(rule.color)}
          <input class="tb fe-st-input fe-rp-hex" data-mono value="${esc(rule.color.startsWith('#') ? rule.color : '')}" placeholder="#hex" maxlength="7" spellcheck="false" title="Any hex colour"></div></div>`;
    };
    paint();
    const apply = () => {
      saveRules();
      const ico = rulesList.querySelector(`.fe-rule[data-idx="${idx}"] .fe-rule-ico`);
      if (ico) ico.innerHTML = icoCustom(rule.label, rule.color, rule.glyph);
    };
    box.addEventListener('click', e => {
      const t = e.target as HTMLElement;
      const g = t.closest<HTMLElement>('.fe-rp-g'), c = t.closest<HTMLElement>('.fe-rp-c');
      if (g) rule.glyph = g.dataset.g || undefined;
      else if (c) rule.color = c.dataset.c!;
      else return;
      apply(); paint();
      box.querySelector<HTMLElement>(g ? `.fe-rp-g[data-g="${g.dataset.g}"]` : `.fe-rp-c[data-c="${c!.dataset.c}"]`)?.focus();
    });
    box.addEventListener('input', e => {
      const t = e.target as HTMLInputElement;
      if (t.classList.contains('fe-rp-label')) { rule.label = t.value; apply(); }
      if (t.classList.contains('fe-rp-hex') && /^#[0-9a-f]{6}$/i.test(t.value)) { rule.color = t.value; apply(); }
    });
    pop = openLayer(box, { kind: 'popover', anchor, offset: 6, group: 'menu', focus: box.querySelector<HTMLElement>('.fe-rp-g.on') ?? 'first' });
  }
  return { render: renderRulesList, close: closePop };
}
