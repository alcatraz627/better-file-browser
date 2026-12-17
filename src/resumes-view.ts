// The note of Claude sessions to pick up again, as a list: one row per session
// with its project, its checkpoint and when that was saved, by day or by
// folder. A row copies the command, runs it in a terminal or is edited in
// place. Pasting a line adds one, the same way `zbfb session add` does. The note itself stays plain Markdown, one switch away.
import type { DocView } from './docview';
import { markDocView, onKeys } from './docview';
import { line, LINE_ICON, UI_ICON } from './control-icons';
import { segHtml, upgradeControls, type ValuedEl } from './controls';
import { emptyHtml } from './empty-state';
import { copyWithCheck } from './copy-done';
import { fetchFileText, fileExists } from './file-fetch';
import { notes } from './notes';
import { homeDir, choicePref } from './storage';
import { esc, fileHref } from './utils';
import { bfbKey, pageDoc } from './page-doc';
import { projectName, projectOf, projectTile } from './project-id';
import { readResumes, addResume, dropResume, editResume, parseResume, resumeCommand, catchupLine, type Resume } from './resumes-model';

const layoutPref = choicePref('bfb-resumes-layout-v1', ['list', 'doc'], 'list');
const groupPref = choicePref('bfb-resumes-group-v1', ['day', 'folder'], 'day');
let words = '';
// The one row open for editing, kept across a redraw so a session added meanwhile loses no words.
let editing: { was: string; name: string; path: string; note: string } | null = null;

/** The same folder in the project itself, when this one is in a git worktree of it. native/note_lists.py does the same. */
async function mainFolder(folder: string): Promise<string> {
  for (let top = folder; top; top = top.slice(0, top.lastIndexOf('/'))) {
    const git = fileHref(`${top}/.git`);
    if (!await fileExists(git)) continue;
    const main = /^gitdir: (\/.*)\/\.git\/worktrees\//.exec(await fetchFileText(git).catch(() => ''))?.[1];
    if (!main) return folder;
    const same = main + folder.slice(top.length);
    return same === main || await fileExists(fileHref(same + '/')) ? same : main;
  }
  return folder;
}

const DAY = 86_400_000;
function ageOf(saved: string): string {
  if (!saved) return '';
  const n = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(`${saved}T00:00:00`).getTime()) / DAY);
  return n <= 0 ? 'today' : n === 1 ? 'yesterday' : n < 14 ? `${n} days ago` : n < 60 ? `${Math.round(n / 7)} weeks ago` : `${Math.round(n / 30)} months ago`;
}

const act = (a: string, icon: string, title: string, label = '') =>
  `<button type="button" class="btn" data-size="sm" data-a="${a}"${label ? '' : ` data-icon aria-label="${title}"`} title="${title}">${icon}${label}</button>`;

const stateChip = (state: 'live' | 'gone', label: string, title: string) =>
  `<span class="chip fe-rs-st" data-size="sm" data-st="${state}" title="${title}" hidden><i></i>${label}</span>`;

/** Under its folder's heading a row leaves the project out. */
function rowHtml(r: Resume, i: number, inFolder: boolean): string {
  const file = r.path.split('/').pop()!;
  return `<li class="fe-rs-row" data-i="${i}">
    ${inFolder ? '' : projectTile(r.project)}
    <span class="fe-rs-tx">${inFolder ? '' : `<b>${esc(projectName(r.project))}</b>`}<span class="fe-rs-name">${esc(r.name)}</span>${stateChip('live', 'Running', 'A session of this name is open')}${stateChip('gone', 'Missing', 'The checkpoint is not on disk')}
      <span class="fe-rs-sub">${r.note ? `<i>${esc(r.note)}</i>` : ''}<a href="${esc(fileHref(r.path))}" data-bfb-tab title="Open the checkpoint in a tab">${esc(file)}</a></span></span>
    <span class="fe-rs-age" title="${esc(r.saved)}">${ageOf(r.saved)}</span>
    <span class="fe-rs-acts">${act('run', UI_ICON.terminal, 'Start it in a terminal', 'Run')}${act('copy', UI_ICON.copy, 'Copy the command', 'Copy')}${act('line', UI_ICON.comment, 'Copy only the /catchup line')}${act('edit', UI_ICON.edit, 'Edit')}${act('drop', UI_ICON.trash, 'Take it off the list')}</span>
  </li>`;
}

function formHtml(v: NonNullable<typeof editing>): string {
  const field = (name: 'name' | 'path' | 'note', label: string, mono = true) =>
    `<label class="fe-rs-f" data-f="${name}"><span>${label}</span><input class="tb" data-size="sm"${mono ? ' data-mono' : ''} name="${name}" value="${esc(v[name])}" spellcheck="false" autocomplete="off"></label>`;
  return `<form class="fe-rs-edit">${field('name', 'Session')}${field('note', 'Note', false)}${field('path', 'Checkpoint')}
    <span class="fe-rs-acts"><button type="submit" class="btn" data-size="sm" data-variant="solid" title="Save it (↵)">${UI_ICON.check}Save</button>${act('shut', UI_ICON.close, 'Close (Esc)')}</span></form>`;
}

function draw(root: HTMLElement, toast: (m: string, ms?: number, a?: { label: string; run: () => void }) => void): void {
  const doc = pageDoc()!;
  const home = homeDir(doc.path);
  const all = readResumes(doc.text(), home);
  const box = document.createElement('section');
  box.className = 'fe-rs';
  box.innerHTML = `<div class="fe-dir-sum fe-rs-bar">
      ${segHtml('fe-rs-layout', [{ value: 'list', icon: UI_ICON.list, hint: 'List' }, { value: 'doc', icon: UI_ICON.file, hint: 'Doc: the note as written' }], 'List or doc', 'round')}
      ${segHtml('fe-rs-group', [{ value: 'day', icon: UI_ICON.clock, hint: 'By day' }, { value: 'folder', icon: line(LINE_ICON.folder), hint: 'By folder' }], 'Group by', 'round')}
      <label class="fe-dir-q" title="Only sessions holding these words"><input type="search" class="tb" data-size="sm" data-lead="search" placeholder="Filter sessions" spellcheck="false" autocomplete="off" aria-label="Filter sessions"></label>
      <span class="fe-dir-status" aria-live="polite"></span>
      <form class="fe-rs-add"><input type="text" class="tb" data-size="sm" placeholder="Paste a /catchup line" spellcheck="false" autocomplete="off" aria-label="Add a session" title="A command or a checkpoint path"><button type="submit" class="btn" data-size="sm" data-variant="outline" title="Add it under today">${UI_ICON.add}Add</button></form>
    </div><div class="fe-rs-list"></div>`;
  const list = box.querySelector<HTMLElement>('.fe-rs-list')!;
  const title = root.querySelector(':scope > h1, :scope > h2, :scope > h3');
  if (title) title.after(box); else root.prepend(box);
  upgradeControls(box);

  const seg = box.querySelector<ValuedEl>('#fe-rs-layout')!;
  const by = box.querySelector<ValuedEl>('#fe-rs-group')!;
  const layout = (l: string) => { root.dataset.rsLayout = l; list.hidden = by.hidden = l === 'doc'; seg.value = l; };
  layout(layoutPref.get());
  by.value = groupPref.get();
  seg.addEventListener('change', () => { layoutPref.set(seg.value as 'list' | 'doc'); layout(seg.value); });

  let rows: HTMLElement[] = [];
  const gone = new Set<string>(), live = new Set<string>();
  const status = box.querySelector<HTMLElement>('.fe-dir-status')!, q = box.querySelector<HTMLInputElement>('.fe-dir-q input')!;
  q.value = words;
  const paint = () => {
    const w = words.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    rows.forEach(r => { r.hidden = !w.every(x => `${r.textContent} ${all[Number(r.dataset.i)].project}`.toLowerCase().includes(x)); if (!r.hidden) n++; });
    list.querySelectorAll<HTMLElement>('.fe-rs-day').forEach(d => { d.hidden = !d.querySelector('.fe-rs-row:not([hidden])'); });
    status.textContent = w.length ? `${n} of ${all.length}` : `${all.length} session${all.length === 1 ? '' : 's'}`;
  };
  // A checkpoint that was moved or deleted cannot be resumed, and one already running should not be started twice.
  const mark = () => rows.forEach(r => {
    const e = all[Number(r.dataset.i)], missing = gone.has(e.path);
    r.classList.toggle('gone', missing);
    r.querySelector<HTMLElement>('[data-st="gone"]')!.hidden = !missing;
    r.querySelector<HTMLElement>('[data-st="live"]')!.hidden = !live.has(e.name);
    r.querySelector<HTMLButtonElement>('[data-a="run"]')!.disabled = missing;
  });
  const openEdit = (row: HTMLElement, v: NonNullable<typeof editing>, focus: boolean) => {
    list.querySelector('.fe-rs-edit')?.remove();
    rows.forEach(r => r.classList.toggle('editing', r === row));
    editing = v;
    row.insertAdjacentHTML('beforeend', formHtml(v));
    if (focus) row.querySelector<HTMLInputElement>('.fe-rs-edit input')!.select();
  };
  const shutEdit = () => {
    const row = list.querySelector<HTMLElement>('.fe-rs-row.editing');
    editing = null;
    row?.classList.remove('editing');
    row?.querySelector('.fe-rs-edit')?.remove();
    row?.querySelector<HTMLElement>('[data-a="edit"]')?.focus();
  };
  const fill = () => {
    const folders = groupPref.get() === 'folder';
    const groups = new Map<string, number[]>();
    all.forEach((r, i) => { const k = folders ? r.project : r.day; groups.set(k, [...(groups.get(k) ?? []), i]); });
    list.innerHTML = [...groups].map(([k, own]) => `<div class="fe-rs-day"><div class="sect" data-level="group" role="heading" aria-level="3"${folders ? ` title="${esc(k)}"` : ''}>${folders ? `${projectTile(k)}${esc(projectName(k))}` : esc(k || 'Undated')}</div><ul class="card">${own.map(i => rowHtml(all[i], i, folders)).join('')}</ul></div>`).join('')
      || emptyHtml('empty', 'No sessions listed', { hint: 'Paste a /catchup line above, or run zbfb session add in a terminal' });
    rows = [...list.querySelectorAll<HTMLElement>('.fe-rs-row')];
    mark();
    paint();
    const open = editing && rows.find(r => all[Number(r.dataset.i)].path === editing!.was);
    if (open) openEdit(open, editing!, false);
  };
  fill();
  by.addEventListener('change', () => { groupPref.set(by.value as 'day' | 'folder'); fill(); });
  q.addEventListener('input', () => { words = q.value; paint(); });
  onKeys(q, e => { if (e.key === 'Escape' && q.value) { e.stopPropagation(); q.value = words = ''; paint(); } });

  void Promise.all(all.map(async r => { if (!await fileExists(fileHref(r.path))) gone.add(r.path); })).then(mark);
  void notes.people().then(peers => {
    peers.forEach(p => live.add(p.alias));
    mark();
  }).catch(() => { /* no claude-ipc: nothing to say */ });

  const add = box.querySelector<HTMLFormElement>('.fe-rs-add')!, input = add.querySelector('input')!;
  add.addEventListener('submit', async e => {
    e.preventDefault();
    const pasted = input.value.trim();
    if (!pasted) return;
    const read = parseResume(pasted, home), typed = read ? { ...read, project: await mainFolder(read.project) } : pasted;
    const tried = addResume(doc.text(), typed, new Date(), home);
    if (!tried) { toast('No checkpoint in that. It needs a path ending in .claude.md'); return; }
    if (tried.did === 'already there') { toast(`${tried.entry.name} is already on the list`); return; }
    void doc.save(t => addResume(t, typed, new Date(), home)?.text ?? null).then(ok => { if (ok) toast(tried.did === 'updated' ? `${tried.entry.name} now points at its newer checkpoint` : `${tried.entry.name} added`); });
  });
  list.addEventListener('input', e => {
    const f = e.target as HTMLInputElement;
    if (!editing || !f.closest('.fe-rs-edit')) return;
    editing[f.name as 'name' | 'path' | 'note'] = f.value;
    f.removeAttribute('aria-invalid');
  });
  onKeys(list, e => {
    if (!(e.target as Element).closest('.fe-rs-edit')) return;
    e.stopPropagation();
    if (e.key === 'Escape') { e.preventDefault(); shutEdit(); }
  });
  list.addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target as HTMLFormElement, v = editing, r = v && all.find(x => x.path === v.was);
    if (!v || !r) return;
    const wrong = (name: string, why: string) => { const f = form.querySelector<HTMLInputElement>(`[name="${name}"]`)!; f.setAttribute('aria-invalid', 'true'); f.focus(); toast(why); };
    const name = v.name.trim(), to = parseResume(v.path, home);
    if (!/^\w[\w.-]*$/.test(name)) { wrong('name', 'A session name is letters, digits, dots and dashes'); return; }
    if (!to) { wrong('path', 'The checkpoint is a path ending in .claude.md'); return; }
    if (to.path !== r.path && all.some(x => x.path === to.path)) { wrong('path', 'That checkpoint is already on the list'); return; }
    const project = to.path === r.path ? r.project : await mainFolder(projectOf(to.path));
    // Closed first, since the save draws the list again.
    editing = null;
    const ok = await doc.save(t => editResume(t, r.path, { name, path: to.path, project, note: v.note.replace(/[`\s]+/g, ' ').trim() }, home));
    if (!ok) { editing = v; if (form.isConnected) form.querySelector('input')!.focus(); }
    else if (form.isConnected) shutEdit();
  });
  list.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('[data-a]');
    const r = b && all[Number(b.closest<HTMLElement>('.fe-rs-row')!.dataset.i)];
    if (!b || !r) return;
    if (b.dataset.a === 'copy') void copyWithCheck(b, resumeCommand(r));
    else if (b.dataset.a === 'edit') openEdit(b.closest<HTMLElement>('.fe-rs-row')!, { was: r.path, name: r.name, path: r.path, note: r.note }, true);
    else if (b.dataset.a === 'shut') shutEdit();
    else if (b.dataset.a === 'line') void copyWithCheck(b, catchupLine(r));
    else if (b.dataset.a === 'run') {
      chrome.runtime.sendMessage({ type: 'bfb-native-oneshot', host: 'com.better_file_browser.ghostty', payload: { action: 'resume', cwd: r.project, run: r.run, name: r.name, checkpoint: r.path } }, res => {
        if (chrome.runtime.lastError || !res?.ok) toast('Could not start it. Is the launcher installed (native/install.sh)?');
        else if (res.response?.success === false) toast(`Could not start it: ${res.response.error}`);
        else toast(`${r.name} is starting in Ghostty`);
      });
    } else if (b.dataset.a === 'drop') {
      const before = doc.text();
      void doc.save(t => dropResume(t, r.path, home)).then(ok => {
        const after = pageDoc()?.text();
        // Undo puts the old text back only while nobody has changed the note since.
        if (ok) toast(`${r.name} taken off the list`, 8000, { label: 'Undo', run: () => { void pageDoc()?.save(t => (t === after ? before : null)); } });
      });
    }
  });
}

export const resumesView: DocView = {
  id: 'resumes',
  on: 'file',
  claims: (_path, _names, text = '') => bfbKey(text, 'bfb-view') === 'resumes',
  mount({ root, toast }) {
    if (root.dataset.docview || !pageDoc()) return true;
    markDocView(root, 'resumes');
    draw(root, toast);
    return true;
  },
};
