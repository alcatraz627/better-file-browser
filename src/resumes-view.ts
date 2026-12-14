// The note of Claude sessions to pick up again, as a list: one row per session
// with its project, its checkpoint and when that was saved. A row copies the
// command or runs it in a terminal. Pasting a line adds one, the same way
// `zbfb cl` does. The note itself stays plain Markdown, one switch away.
import type { DocView } from './docview';
import { markDocView } from './docview';
import { UI_ICON } from './control-icons';
import { segHtml, upgradeControls, type ValuedEl } from './controls';
import { emptyHtml } from './empty-state';
import { copyWithCheck } from './copy-done';
import { fileExists } from './file-fetch';
import { notes } from './notes';
import { homeDir, choicePref } from './storage';
import { esc, fileHref } from './utils';
import { bfbKey, pageDoc } from './page-doc';
import { projectName, projectTile } from './project-id';
import { readResumes, addResume, dropResume, resumeCommand, catchupLine, type Resume } from './resumes-model';

const layoutPref = choicePref('bfb-resumes-layout-v1', ['list', 'doc'], 'list');
let words = '';

const DAY = 86_400_000;
function ageOf(saved: string): string {
  if (!saved) return '';
  const n = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(`${saved}T00:00:00`).getTime()) / DAY);
  return n <= 0 ? 'today' : n === 1 ? 'yesterday' : n < 14 ? `${n} days ago` : n < 60 ? `${Math.round(n / 7)} weeks ago` : `${Math.round(n / 30)} months ago`;
}

const act = (a: string, icon: string, title: string, label = '') =>
  `<button type="button" class="btn" data-size="sm" data-a="${a}"${label ? '' : ` data-icon aria-label="${title}"`} title="${title}">${icon}${label}</button>`;

function rowHtml(r: Resume, i: number): string {
  // The name in the file says which session it was; shown only when the line gives another.
  const file = r.path.split('/').pop()!;
  return `<li class="fe-rs-row" data-i="${i}">
    ${projectTile(r.project)}
    <span class="fe-rs-tx"><b>${esc(projectName(r.project))}</b><span class="fe-rs-name">${esc(r.name)}</span><span class="fe-rs-live" hidden>running</span><span class="fe-rs-gone" hidden>checkpoint is gone</span>
      <span class="fe-rs-sub">${r.note ? `<i>${esc(r.note)}</i>` : ''}<a href="${esc(fileHref(r.path))}" title="Open the checkpoint">${esc(file)}</a></span></span>
    <span class="fe-rs-age" title="${esc(r.saved)}">${ageOf(r.saved)}</span>
    <span class="fe-rs-acts">${act('run', UI_ICON.terminal, 'Start it in a terminal', 'Run')}${act('copy', UI_ICON.copy, 'Copy the command', 'Copy')}${act('line', UI_ICON.comment, 'Copy only the /catchup line')}${act('drop', UI_ICON.trash, 'Take it off the list')}</span>
  </li>`;
}

function draw(root: HTMLElement, toast: (m: string, ms?: number, a?: { label: string; run: () => void }) => void): void {
  const doc = pageDoc()!;
  const home = homeDir(doc.path);
  const all = readResumes(doc.text(), home);
  const box = document.createElement('section');
  box.className = 'fe-rs';
  box.innerHTML = `<div class="fe-dir-sum fe-rs-bar">
      ${segHtml('fe-rs-layout', [{ value: 'list', label: 'List' }, { value: 'doc', label: 'Doc' }], 'Show as a list or as written')}
      <label class="fe-dir-q" title="Only sessions holding these words"><input type="search" placeholder="Filter" spellcheck="false" autocomplete="off" aria-label="Filter sessions"></label>
      <span class="fe-dir-status" aria-live="polite"></span>
      <form class="fe-rs-add"><input type="text" class="tb" placeholder="Paste a /catchup line to add it" spellcheck="false" autocomplete="off" aria-label="Add a session" title="A /catchup line, a clo command or a checkpoint path"><button type="submit" class="btn" data-size="sm" data-variant="outline" title="Add it under today">${UI_ICON.add}Add</button></form>
    </div><div class="fe-rs-list"></div>`;
  const list = box.querySelector<HTMLElement>('.fe-rs-list')!;
  const days: { day: string; rows: number[] }[] = [];
  all.forEach((r, i) => { const last = days[days.length - 1]; if (last?.day === r.day) last.rows.push(i); else days.push({ day: r.day, rows: [i] }); });
  list.innerHTML = days.map(d => `<div class="fe-rs-day"><div class="sect" data-level="group" role="heading" aria-level="3">${esc(d.day || 'Undated')}</div><ul class="card">${d.rows.map(i => rowHtml(all[i], i)).join('')}</ul></div>`).join('')
    || emptyHtml('empty', 'No sessions listed', { hint: 'Paste a /catchup line above, or run zbfb cl in a terminal' });
  const title = root.querySelector(':scope > h1, :scope > h2, :scope > h3');
  if (title) title.after(box); else root.prepend(box);
  upgradeControls(box);

  const seg = box.querySelector<ValuedEl>('#fe-rs-layout')!;
  const layout = (l: string) => { root.dataset.rsLayout = l; list.hidden = l === 'doc'; seg.value = l; };
  layout(layoutPref.get());
  seg.addEventListener('change', () => { layoutPref.set(seg.value as 'list' | 'doc'); layout(seg.value); });

  const rows = [...list.querySelectorAll<HTMLElement>('.fe-rs-row')];
  const status = box.querySelector<HTMLElement>('.fe-dir-status')!, q = box.querySelector<HTMLInputElement>('.fe-dir-q input')!;
  q.value = words;
  const paint = () => {
    const w = words.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    rows.forEach(r => { r.hidden = !w.every(x => `${r.textContent} ${all[Number(r.dataset.i)].project}`.toLowerCase().includes(x)); if (!r.hidden) n++; });
    list.querySelectorAll<HTMLElement>('.fe-rs-day').forEach(d => { d.hidden = !d.querySelector('.fe-rs-row:not([hidden])'); });
    status.textContent = w.length ? `${n} of ${all.length}` : `${all.length} session${all.length === 1 ? '' : 's'}`;
  };
  paint();
  q.addEventListener('input', () => { words = q.value; paint(); });
  q.addEventListener('keydown', e => { if (e.key === 'Escape' && q.value) { e.stopPropagation(); q.value = words = ''; paint(); } });

  // A checkpoint that was moved or deleted cannot be resumed, and one already running should not be started twice.
  rows.forEach(r => void fileExists(fileHref(all[Number(r.dataset.i)].path)).then(ok => {
    if (ok) return;
    r.classList.add('gone');
    r.querySelector<HTMLElement>('.fe-rs-gone')!.hidden = false;
    r.querySelector<HTMLButtonElement>('[data-a="run"]')!.disabled = true;
  }));
  void notes.people().then(peers => {
    const live = new Set(peers.map(p => p.alias));
    rows.forEach(r => { const e = all[Number(r.dataset.i)]; if (live.has(e.name)) r.querySelector<HTMLElement>('.fe-rs-live')!.hidden = false; });
  }).catch(() => { /* no claude-ipc: nothing to say */ });

  const add = box.querySelector<HTMLFormElement>('.fe-rs-add')!, input = add.querySelector('input')!;
  add.addEventListener('submit', e => {
    e.preventDefault();
    const typed = input.value.trim();
    if (!typed) return;
    const tried = addResume(doc.text(), typed, new Date(), home);
    if (!tried) { toast('No checkpoint in that. It needs a path ending in .claude.md'); return; }
    if (tried.did === 'already there') { toast(`${tried.entry.name} is already on the list`); return; }
    void doc.save(t => addResume(t, typed, new Date(), home)?.text ?? null).then(ok => { if (ok) toast(tried.did === 'updated' ? `${tried.entry.name} now points at its newer checkpoint` : `${tried.entry.name} added`); });
  });
  list.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('[data-a]');
    const r = b && all[Number(b.closest<HTMLElement>('.fe-rs-row')!.dataset.i)];
    if (!b || !r) return;
    if (b.dataset.a === 'copy') void copyWithCheck(b, resumeCommand(r));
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
