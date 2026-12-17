// Settings, AI: the models Ask may use, the one that answers by default, and the
// standing prompts that go with a question. All of it is one file on disk that
// `zbfb ai` and the phone change too (native/ai_config.py), so this pane reads
// it each time Settings opens and writes one change at a time.
import { UI_ICON } from './control-icons';
import { ddHtml, switchHtml, upgradeControls, type DropdownEl, type Opt, type ValuedEl } from './controls';
import { el } from './el';
import { errorText } from './errors';
import { DISCLOSE } from './icons';
import { aiChange, answersBy, bareModel, defaultTier, familyOf, isOff, llmAvailability, llmModels, llmWarm, type AiChange, type AiFamily, type AiFolder, type LlmAvailability, type ModelList } from './llm';
import { notes } from './notes';
import { homeDir, saveSettings } from './storage';
import type { Settings } from './types';
import { esc } from './utils';
import { askModelPref } from './ask-panel';

const FAMILIES: { id: AiFamily; name: string; icon: string; to: string }[] = [
  { id: 'mac', name: 'This Mac', icon: UI_ICON.bot, to: '' },
  { id: 'gemini', name: 'Gemini', icon: UI_ICON.ai, to: 'Google' },
  { id: 'gpt', name: 'GPT', icon: UI_ICON.ai, to: 'OpenAI' },
];
interface Row { id: string; name: string; note: string; at: string }

const bare = (m: string) => m.replace(/:latest$/, '');
const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();

export function initAiSettings(settings: Settings, toast: (msg: string) => void): () => void {
  const pick = el('fe-st-ai-model') as unknown as DropdownEl;
  const warm = el<HTMLInputElement>('fe-st-ai-warm');
  const models = el('fe-st-ai-models'), folders = el('fe-st-ai-folders');
  let list: ModelList | null = null, av: LlmAvailability | null = null;
  // Prompts being edited, families folded away, and folders added but still without words.
  const editing = new Set<string>(), folded = new Set<string>();
  let drafts: AiFolder[] = [];

  const home = () => homeDir(decodeURIComponent(location.pathname));
  const short = (p: string) => (home() && (p + '/').startsWith(home() + '/') ? '~' + p.slice(home().length) : p);
  const own = () => (av && av.kind !== 'unavailable' ? bare(av.status.default_model ?? '') : '');
  /** The id of the model Ask answers with: a listed alias where one names it. */
  const current = (): string => {
    const id = list ? answersBy(list.config, '') : '';
    const at = list && (!id || familyOf(id) === 'mac') ? defaultTier(list.tiers, id || own()) : -1;
    return at >= 0 ? list!.tiers[at].alias : id || own();
  };

  async function save(change: AiChange): Promise<boolean> {
    const r = await aiChange(change);
    if (!r.ok) { toast(errorText(r, 'Saving')); return false; }
    if (list) list.config = r.config;
    return true;
  }

  const rowsOf = (f: AiFamily): Row[] => !list ? [] : f === 'mac'
    ? list.tiers.map(t => ({ id: t.alias, name: t.alias, note: t.model, at: '' }))
    : f === 'gemini' ? list.gemini.map(g => ({ id: `gemini:${g.name}`, name: g.name.replace(/^gemini-/, 'Gemini '), note: '', at: g.default ? '@gemini' : '' }))
      : list.gpt.map(g => ({ id: `gpt:${g.name}`, name: g.label, note: '', at: g.default ? '@gpt' : '' }));

  // The button that opens a prompt, and the prompt's own line when it has words.
  const promptBtn = (id: string, name: string) => `<button type="button" class="btn" data-icon data-size="sm" data-prompt="${esc(id)}" data-key="p:${esc(id)}" aria-expanded="${editing.has(id)}" title="Prompt" aria-label="Prompt for ${esc(name)}">${UI_ICON.quote}</button>`;
  const promptLine = (id: string) => { const t = list!.config.prompts[id]; return `<span class="fe-ai-said" data-said="${esc(id)}"${t && !editing.has(id) ? '' : ' hidden'}>${esc(oneLine(t ?? ''))}</span>`; };
  const promptBox = (id: string, name: string) => editing.has(id)
    ? `<textarea class="tb fe-ai-words" data-for="${esc(id)}" placeholder="Sent with every question to ${esc(name)}" aria-label="Prompt for ${esc(name)}" spellcheck="true">${esc(list!.config.prompts[id] ?? '')}</textarea>` : '';

  function drawModels(): void {
    if (!list) return;
    const def = current();
    if (list.configError) { models.innerHTML = `<p class="fe-set-note" title="${esc(list.configError)}">The AI settings file cannot be read. Fix it, then check again.</p>`; return; }
    const html = FAMILIES.map(f => {
      const rows = rowsOf(f.id);
      if (!rows.length) return '';
      const barred = !!f.to && settings.localOnly === true;
      const off = barred || list!.config.off.includes(f.id), holds = familyOf(def) === f.id && !off;
      const on = rows.filter(r => !list!.config.off.includes(r.id)).length;
      const shut = off || folded.has(f.id);
      const tip = barred ? 'Only on this Mac is on' : holds ? 'Has the default model' : off ? 'Turn on' : 'Turn off';
      return `<div class="fe-ai-fam${off ? ' off' : ''}" data-fam="${f.id}">
        <div class="fe-ai-fam-h"><button type="button" class="fe-ai-fold" data-fold="${f.id}" data-key="f:${f.id}" aria-expanded="${!shut}"${off ? ' disabled' : ''}>${DISCLOSE}${f.icon}<b>${f.name}</b><span class="fe-grp-n">${off ? 'Off' : on === rows.length ? on : `${on} of ${rows.length}`}</span></button>
          ${promptLine(f.id)}<span class="chip" data-size="sm" data-fill data-tone="${f.to ? 'due' : 'done'}" title="${f.to ? `Sends the page to ${f.to}` : 'Nothing leaves this Mac'}">${f.to || 'Local'}</span>
          ${promptBtn(f.id, `every ${f.name} model`)}${switchHtml({ title: tip, label: f.name, checked: !off, small: true, attrs: `data-id="${f.id}" data-key="s:${f.id}"${barred || holds ? ' disabled' : ''}` })}</div>
        ${promptBox(f.id, `any ${f.name} model`)}${shut ? '' : rows.map(r => {
          const rowOff = list!.config.off.includes(r.id), isDef = r.id === def;
          return `<div class="fe-ai-m${rowOff ? ' off' : ''}" data-id="${esc(r.id)}"><b>${esc(r.name)}</b>${r.note ? `<span class="fe-ai-m-id">${esc(r.note)}</span>` : ''}${isDef ? '<span class="chip fe-ai-def" data-size="sm" data-fill style="--chip:var(--ac)" title="Answers unless you pick another">Default</span>' : ''}${r.at ? `<span class="chip" data-size="sm" data-tone="quiet" title="Answers when you write ${r.at}">${r.at}</span>` : ''}${promptLine(r.id)}<span class="fe-ai-gap"></span>
            ${promptBtn(r.id, r.name)}${switchHtml({ title: isDef ? 'The default stays on' : rowOff ? 'Turn on' : 'Turn off', label: r.name, checked: !rowOff, small: true, attrs: `data-id="${esc(r.id)}" data-key="s:${esc(r.id)}"${isDef ? ' disabled' : ''}` })}</div>${promptBox(r.id, r.name)}`;
        }).join('')}</div>`;
    }).join('');
    redraw(models, html || '<p class="fe-set-note">No model list from lm.</p>');
  }

  // Drawing a list again keeps the focus on the same control.
  function redraw(host: HTMLElement, html: string): void {
    const key = host.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset.key : undefined;
    host.innerHTML = html;
    upgradeControls(host);
    if (key) host.querySelector<HTMLElement>(`[data-key="${CSS.escape(key)}"]`)?.focus();
  }

  function drawPick(): void {
    if (!list) return;
    const cfg = list.config, known = new Set(list.tiers.map(t => bare(t.model)));
    const extra = av?.kind === 'ready' ? (av.status.available_models ?? []).filter(m => !known.has(bare(m)) && !list!.tiers.some(t => t.alias === bare(m))) : [];
    const opts: Opt[] = FAMILIES.flatMap(f => (f.to && settings.localOnly ? [] : rowsOf(f.id)).filter(r => !isOff(cfg, r.id))
      .map(r => ({ value: r.id, label: r.name, hint: r.note, icon: f.icon, group: f.to ? `${f.name}, sent to ${f.to}` : f.name })));
    opts.push(...extra.map(m => ({ value: m, label: bare(m), icon: UI_ICON.bot, group: 'Also installed' })));
    pick.setOptions(opts);
    pick.value = current();
  }

  const DEPTHS: [string, string][] = [['', 'All levels'], ['0', 'This folder'], ['1', '1 level down'], ['2', '2 levels down'], ['3', '3 levels down']];
  function drawFolders(): void {
    if (!list) return;
    const all = [...list.config.folders, ...drafts].sort((a, b) => (a.path < b.path ? -1 : 1));
    const inside = (p: string) => all.filter(f => f.path !== p && p.startsWith(f.path.replace(/\/?$/, '/'))).length;
    redraw(folders, all.map(f => {
      const now = f.depth == null ? '' : String(f.depth);
      const opts = [...DEPTHS, ...(DEPTHS.some(([v]) => v === now) ? [] : [[now, `${now} levels down`] as [string, string]])].map(([value, label]) => ({ value, label }));
      return `<div class="fe-ai-dir" data-path="${esc(f.path)}" style="--in:${Math.min(inside(f.path), 4)}"><div class="fe-ai-dir-h">${UI_ICON.folderOpen}<b>${esc(f.path.split('/').pop() || '/')}</b><span class="fe-ai-path" title="${esc(f.path)}">${esc(short(f.path))}</span>${ddHtml('', opts, 'How deep it reaches')}
        <button type="button" class="btn" data-icon data-size="md" data-tone="danger" data-drop title="Remove" aria-label="Remove the prompt for ${esc(short(f.path))}">${UI_ICON.trash}</button></div>
        <textarea class="tb fe-ai-words" placeholder="Sent with every question about files in here" aria-label="Prompt for ${esc(short(f.path))}" spellcheck="true">${esc(f.prompt)}</textarea></div>`;
    }).join(''));
    folders.querySelectorAll<ValuedEl>('.fe-dd').forEach((d, i) => { d.value = all[i].depth == null ? '' : String(all[i].depth); });
  }

  function drawHead(): void {
    const head = document.querySelector<HTMLElement>('#fe-st-ai-card .fe-st-ai-head')!;
    const state = document.querySelector<HTMLElement>('.fe-st-ai-state')!;
    const sub = el('fe-st-ai-sub'), grid = el('fe-st-ai-grid'), hint = el('fe-st-ai-hint');
    const kv = (k: string, val: string) => `<span class="k">${esc(k)}</span><span class="v">${esc(val)}</span>`;
    head.className = 'fe-st-ai-head';
    hint.innerHTML = grid.innerHTML = '';
    const here = av!.kind !== 'unavailable';
    for (const c of [pick, warm] as HTMLElement[]) c.closest<HTMLElement>('.fe-set')!.hidden = !here;
    if (av!.kind === 'unavailable') {
      head.classList.add('off');
      state.textContent = 'Not set up';
      sub.textContent = 'Ask is off until lm is installed';
      hint.title = av!.reason;
      hint.innerHTML = `From the bfb folder, run <code>native/install.sh ${esc(chrome.runtime?.id ?? '')}</code>, then reload.`;
      return;
    }
    const s = av!.status, def = current(), to = FAMILIES.find(f => f.id === familyOf(def))!.to;
    const runs = bare(list?.tiers.find(t => t.alias === def)?.model ?? def);
    // Warm belongs to whichever model lm has loaded, which may not be the one chosen here.
    const atOnce = !!to || (av!.kind === 'ready' && !av!.cold && (runs === own() || (s.resident_models ?? []).some(m => bare(m) === runs)));
    // lm starts its server on demand and stops it when idle, so a stopped server is the normal resting state.
    const asleep = av!.kind === 'down' && !to;
    head.classList.add(atOnce && !asleep ? 'ready' : 'cold');
    state.textContent = asleep ? 'Asleep' : 'Ready';
    sub.textContent = asleep ? 'Starts on your first question' : `${to ? bareModel(def) : runs} · ${to ? `sent to ${to}` : atOnce ? 'replies at once' : 'first reply loads it'}`;
    grid.innerHTML = (s.host ? kv('Address', s.host) : '') + (s.toolkit_version ? kv('lm version', s.toolkit_version) : '');
    warm.checked = !!s.warm;
    warm.disabled = av!.kind !== 'ready';
    warm.title = warm.disabled ? 'Available once the model has started' : 'Keep the model loaded';
  }

  function refresh(): void {
    document.querySelector<HTMLElement>('.fe-st-ai-state')!.textContent = 'Checking…';
    el('fe-st-ai-sub').textContent = '';
    warm.disabled = true;
    void Promise.all([llmAvailability(), llmModels(true)]).then(([a, l]) => {
      av = a; list = l;
      drawHead(); drawPick(); drawModels(); drawFolders();
    });
  }
  const repaint = () => { drawHead(); drawPick(); drawModels(); };

  el('fe-st-ai-refresh').addEventListener('click', refresh);
  warm.addEventListener('change', () => {
    warm.disabled = true;
    void llmWarm(warm.checked).then(r => { if (!r.ok) toast(errorText(r, 'Warming the model')); refresh(); });
  });
  pick.addEventListener('change', () => {
    // Choosing lm's own default follows lm, so it keeps up when lm's choice changes.
    const at = list ? defaultTier(list.tiers, own()) : -1;
    const id = at >= 0 && list!.tiers[at].alias === pick.value ? '' : pick.value;
    void save({ default: id }).then(ok => {
      if (ok) {
        // The file holds the choice now. A pick left over in Ask does not outvote it either.
        if (settings.aiModel) { settings.aiModel = undefined; saveSettings(settings); }
        askModelPref.set('');
      }
      repaint();
    });
  });

  models.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('[data-prompt], [data-fold]');
    if (!b) return;
    const set = b.dataset.prompt ? editing : folded, id = b.dataset.prompt ?? b.dataset.fold!;
    if (!set.delete(id)) set.add(id);
    drawModels();
    if (b.dataset.prompt && editing.has(id)) models.querySelector<HTMLElement>(`textarea[data-for="${CSS.escape(id)}"]`)?.focus();
  });
  models.addEventListener('change', e => {
    const t = e.target as HTMLInputElement | HTMLTextAreaElement;
    // Words are saved without drawing the list again, which would swallow the click that left the box.
    if (t instanceof HTMLTextAreaElement) {
      const id = t.dataset.for!;
      void save({ prompt: { for: id, text: t.value } }).then(() => {
        const line = models.querySelector<HTMLElement>(`[data-said="${CSS.escape(id)}"]`);
        if (line) { line.textContent = oneLine(list?.config.prompts[id] ?? ''); line.hidden = editing.has(id) || !line.textContent; }
      });
    } else if (t.dataset.id) void save(t.checked ? { on: t.dataset.id } : { off: t.dataset.id }).then(repaint);
  });

  const dirOf = (t: EventTarget | null) => (t as Element | null)?.closest<HTMLElement>('.fe-ai-dir')?.dataset.path;
  folders.addEventListener('change', e => {
    const path = dirOf(e.target);
    if (!path) return;
    const draft = drafts.find(d => d.path === path), t = e.target as HTMLElement & { value: string };
    if (!(t instanceof HTMLTextAreaElement)) {
      const depth = t.value === '' ? null : Number(t.value);
      if (draft) draft.depth = depth; else void save({ folder: { path, depth } });
    } else if (t.value.trim()) {
      void save({ folder: { path, text: t.value, ...(draft ? { depth: draft.depth } : {}) } }).then(ok => { if (ok) drafts = drafts.filter(d => d !== draft); });
    } else if (!draft) {
      // Emptied, not removed: the row stays until Remove, so the folder is not lost by clearing the box.
      const was = list!.config.folders.find(f => f.path === path);
      void save({ folder: { path, text: '' } }).then(ok => { if (ok && was) drafts.push({ ...was, prompt: '' }); });
    }
  });
  folders.addEventListener('click', e => {
    const path = (e.target as Element).closest('[data-drop]') && dirOf(e.target);
    if (!path) return;
    const gone = list!.config.folders.find(f => f.path === path);
    drafts = drafts.filter(d => d.path !== path);
    if (!gone) { drawFolders(); return; }
    void save({ folder: { path, text: '' } }).then(drawFolders);
  });
  const add = el<HTMLInputElement>('fe-st-ai-add');
  const addFolder = (typed: string) => {
    const path = typed.trim().replace(/(.)\/+$/, '$1').replace(/^~(?=\/|$)/, home());
    if (!path || !list) return;
    if (!path.startsWith('/')) { toast('Type a full path, or one from ~'); return; }
    if (![...list.config.folders, ...drafts].some(f => f.path === path)) drafts.push({ path, depth: null, prompt: '' });
    add.value = '';
    drawFolders();
    folders.querySelector<HTMLElement>(`.fe-ai-dir[data-path="${CSS.escape(path)}"] textarea`)?.focus();
  };
  el('fe-st-ai-addform').addEventListener('submit', e => { e.preventDefault(); addFolder(add.value); });
  el('fe-st-ai-pick').addEventListener('click', () => {
    notes.pick(home() || undefined).then(p => { if (p) addFolder(p); }).catch((err: Error) => toast(errorText(err, 'Picking the folder')));
  });
  return refresh;
}
