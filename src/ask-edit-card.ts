// The card a chat answer shows for each file change it offers: the file, what
// would change (as a comparison, the text, or the page it makes), and Save with
// how far the permission reaches. Review opens the same card large. Nothing is
// written before Save, except where a rule the person made covers the file, and
// then the card says so and offers Undo.
import { mountSum } from './ask-edit-sum';
import { addRule, ruleFor, untilText, type EditRule } from './ask-rules';
import { dropsMuch, outcomeOf, pathOf, splitAnswer, type Outcome, type Proposal, type RuleFor } from './ask-edits';
import { closeOpenFence } from './ask-quote';
import { UI_ICON } from './control-icons';
import { ddHtml, segHtml, upgradeControls, type Opt, type ValuedEl } from './controls';
import { errorText } from './errors';
import { formatFor, renderFile } from './formats';
import { icoPath } from './icons';
import { openLayer, type Layer } from './layer';
import { lineDiff, lineDiffHtml } from './line-diff';
import { renderMarkdown } from './markdown';
import { notes, NotesError } from './notes';
import { onPhone } from './phone';
import { renderCode, TABLE_EXTS } from './renderers';
import { esc, fileHref } from './utils';

/** What became of a change, kept with its turn in the chat. */
export interface EditState { s: 'saved' | 'no' | 'undone'; at: number; rule?: string }
export interface EditHost {
  /** The folder the chat is about, which a short path starts from, and the home folder. */
  folder: string; home: string;
  /** Whether the model saw only the start of the document. */
  cut(): boolean;
  state(i: number): EditState | undefined;
  keep(i: number, s: EditState | undefined): void;
  toast(m: string): void;
  /** Open a file as a page. */
  open(path: string): void;
}

type View = 'diff' | 'raw' | 'rich';
interface Edit {
  i: number; p: Proposal; host: EditHost; path: string;
  now: string | null; mtime: number; out: Outcome | null; trouble: string;
  view: View; pick: string; busy: boolean;
  /** What to put back, while this page lives; a save also leaves the old text in the backups for 14 days. */
  undo?: { before: string | null; after: string; mtime: number; at: [root: string, rel: string] };
  /** Every change of the same answer. */
  all: Edit[];
  paints: Set<() => void>;
}

const WHY: Record<Exclude<Outcome, { ok: true }>['why'], string> = {
  missing: 'There is no such file.', 'not-found': 'The words to change are not in the file now.',
  twice: 'The words to change are in the file more than once.', same: 'The file already reads like this.',
  cut: 'The model saw only the start of this file, so this would lose the rest.',
};
const nameOf = (p: string) => p.slice(p.lastIndexOf('/') + 1);
const dirOf = (p: string) => p.slice(0, p.lastIndexOf('/')) || '/';
const extOf = (p: string) => (/\.([^./]+)$/.exec(p)?.[1] ?? '').toLowerCase();
const drawn = (path: string) => formatFor(extOf(path))?.id === 'markdown' || TABLE_EXTS.has(extOf(path));

/** An answer as HTML, with a place for each file change. While it streams, a change shows only its name and length.
 *  Its links start from `base`, the file it is about, whatever page it is read on. */
export function answerHtml(answer: string, done: boolean, offers = true, base = ''): string {
  // An answer that was not asked for changes shows any it holds as the code they are.
  if (!offers) return renderMarkdown(done ? answer : closeOpenFence(answer), base);
  const parts = splitAnswer(answer);
  let n = 0;
  return parts.map((p, i) => {
    if (typeof p === 'string') return renderMarkdown(done || i < parts.length - 1 ? p : closeOpenFence(p), base);
    if (done) return `<div class="fe-aedit card" data-edit="${n++}"></div>`;
    const lines = p.text?.split('\n').length ?? p.changes?.length ?? 0;
    return `<div class="fe-aedit card"><div class="fe-aedit-h">${icoPath(p.path)}<b>${esc(nameOf(p.path))}</b><span class="chip" data-size="sm" data-tone="quiet">${p.closed ? 'Ready' : `Writing · ${lines}`}</span></div></div>`;
  }).join('');
}

const drawnEdits = new WeakMap<HTMLElement, Edit[]>();

/** Bring the cards of a finished answer to life inside `out`. */
export function mountEdits(out: HTMLElement, answer: string, host: EditHost): void {
  const list = splitAnswer(answer).filter((p): p is Proposal => typeof p !== 'string');
  if (!list.length) return;
  const edits = list.map((p, i): Edit => ({ i, p, host, path: pathOf(p.path, host.folder, host.home), now: null, mtime: 0, out: null, trouble: '', view: 'diff', pick: 'once', busy: false, paints: new Set(), all: [] }));
  drawnEdits.set(out, edits);
  const sum = edits.length > 1 && mountSum(out, {
    saved: () => edits.filter(e => e.undo && host.state(e.i)?.s === 'saved').map(e => ({ id: String(e.i), name: nameOf(e.path), size: sizeOf(e.undo!) })),
    undo: async id => { const e = edits[Number(id)]; await undo(e); return !e.undo; },
    open: id => host.open(edits[Number(id)].path),
  });
  for (const e of edits) {
    e.all = edits;
    if (sum) e.paints.add(sum);
    const box = out.querySelector<HTMLElement>(`[data-edit="${e.i}"]`);
    if (box) wire(box, e, false);
    void load(e);
  }
}

/** Save the changes a rule already covers, once their answer has just arrived; the rest wait for the person. */
export async function saveAllowed(out: HTMLElement): Promise<void> {
  if (onPhone()) return;
  // One after another: two changes to one file each start from what the last one left.
  for (const e of drawnEdits.get(out) ?? []) {
    const rule = e.path && !e.host.state(e.i) ? ruleFor(e.path) : undefined;
    if (rule) { await load(e); if (!dropsMuch(e.p, e.now)) await save(e, 'once', rule); }
  }
}

/** How much a saved change changed. */
function sizeOf(u: NonNullable<Edit['undo']>): string {
  if (u.before === null) return 'New file';
  const rows = lineDiff(u.before, u.after), n = (k: string) => rows.filter(r => r.kind === k).length;
  return `+${n('new')} −${n('gone')}`;
}

const repaint = (e: Edit) => e.paints.forEach(f => f());

/** Read the file as it is now and work out what the change would leave. */
async function load(e: Edit): Promise<void> {
  e.trouble = '';
  if (!e.path) { e.trouble = 'This names no file.'; repaint(e); return; }
  if (!e.p.closed) { e.trouble = 'The answer stopped before this was finished.'; repaint(e); return; }
  if (e.p.unclear) { e.trouble = 'Where this file ends is unclear in the answer, so it is not saved.'; repaint(e); return; }
  try { const f = await notes.fileRead(dirOf(e.path), nameOf(e.path)); e.now = f.text; e.mtime = f.mtime; }
  catch (err) {
    e.now = null;
    // A folder that is not there yet reads as no file too; anything else is a real failure.
    if (!['notes_missing', 'notes_bad_root'].includes((err as NotesError).code)) { e.trouble = errorText(err, 'Reading the file'); repaint(e); return; }
  }
  e.out = outcomeOf(e.p, e.now, e.host.cut());
  if (e.now === null) e.view = drawn(e.path) ? 'rich' : 'raw';
  if (!e.out.ok && !e.host.state(e.i)) e.trouble = WHY[e.out.why];
  repaint(e);
}

// The folder a write goes through, which the host never lets it leave, by a link or otherwise: the allowed folder for a
// change a rule covers, else the chat's own when the file is inside it, so a new subfolder can be made.
function placeOf(e: Edit, by?: EditRule): [root: string, rel: string] {
  const top = by?.folder ? by.path : e.host.folder, inside = e.path.startsWith(top.replace(/\/*$/, '/')) && !(by && !by.folder);
  const root = inside ? top.replace(/(.)\/+$/, '$1') : dirOf(e.path);
  return [root, e.path.slice(root.replace(/\/*$/, '/').length)];
}

/** The other changes to the same file still waiting start from what it holds now. */
function reread(e: Edit): void { for (const o of e.all) if (o !== e && o.path === e.path && !o.busy && !e.host.state(o.i)) void load(o); }

async function save(e: Edit, pick: string, by?: EditRule): Promise<void> {
  if (e.busy || !e.out?.ok) return;
  e.busy = true; repaint(e);
  try {
    const before = e.now, text = e.out.text, at = placeOf(e, by);
    const r = before === null ? await notes.fileCreate(...at, text) : await notes.fileWrite(...at, text, e.mtime);
    e.undo = { before, after: text, mtime: r.mtime, at };
    reread(e);
    const [reach, time] = pick.split(':') as ['once' | 'file' | 'folder', RuleFor];
    if (reach !== 'once') addRule(reach === 'folder' ? dirOf(e.path) : e.path, reach === 'folder', time);
    e.host.keep(e.i, { s: 'saved', at: Date.now(), ...(by ? { rule: `Allowed: ${by.folder ? nameOf(by.path) + '/' : 'this file'}, ${untilText(by)}` } : {}) });
  } catch (err) {
    // The file moved on after it was shown: show it as it is now and let the person look again.
    if (['notes_conflict', 'notes_exists', 'notes_missing'].includes((err as NotesError).code)) { await load(e); e.host.toast('The file changed on disk. Look again.'); }
    else e.host.toast(errorText(err, 'Saving the file'));
  } finally { e.busy = false; repaint(e); }
}

async function undo(e: Edit): Promise<void> {
  if (e.busy || !e.undo) return;
  e.busy = true; repaint(e);
  try {
    const { before, mtime, at: [root, rel] } = e.undo;
    if (before !== null) {
      const now = (await notes.fileWrite(root, rel, before, mtime)).mtime;
      // An earlier change of this answer to the same file is what the disk holds again, so it can be undone too.
      for (const o of e.all) if (o !== e && o.path === e.path && o.undo?.after === before) o.undo.mtime = now;
    }
    else {
      if ((await notes.fileStat(root, rel)).mtime !== mtime) throw new NotesError('notes_conflict', 'changed since');
      await notes.deleteFile(root, rel).then(r => notes.purge(root, r.trashed));
    }
    e.undo = undefined;
    e.host.keep(e.i, { s: 'undone', at: Date.now() });
    reread(e);
    await load(e);
  } catch (err) {
    e.host.toast((err as NotesError).code === 'notes_conflict' ? 'The file changed since, so it was left alone.' : errorText(err, 'Undoing'));
  } finally { e.busy = false; repaint(e); }
}

const TIMES: [RuleFor, string][] = [['session', 'this session'], ['1h', '1 hour'], ['1d', '1 day'], ['always', 'always']];
function reachOpts(e: Edit): Opt[] {
  const folder = nameOf(dirOf(e.path)) || '/', asked = e.p.ask ? `${e.p.ask.folder ? 'folder' : 'file'}:${e.p.ask.for}` : '';
  const row = (reach: 'file' | 'folder', what: string, group: string) => TIMES.map(([t, say]): Opt => ({ value: `${reach}:${t}`, label: `${what}, ${say}`, group, ...(`${reach}:${t}` === asked ? { hint: 'asked for' } : {}) }));
  return [{ value: 'once', label: 'Just this once' }, ...row('file', 'This file', 'Later changes to this file too'), ...row('folder', 'This folder', `Later changes in ${folder} too`)];
}

function wire(box: HTMLElement, e: Edit, big: boolean): void {
  const id = `fe-aedit-${Math.random().toString(36).slice(2, 8)}`;
  const paint = () => { if (!box.isConnected && e.paints.size > 1) { e.paints.delete(paint); return; } draw(box, e, big, id); };
  e.paints.add(paint);
  box.addEventListener('click', ev => {
    const a = (ev.target as Element).closest<HTMLElement>('[data-e]')?.dataset.e;
    if (a === 'save') void save(e, e.pick);
    else if (a === 'no') { e.host.keep(e.i, { s: 'no', at: Date.now() }); repaint(e); }
    else if (a === 'again') { e.host.keep(e.i, undefined); void load(e); }
    else if (a === 'undo') void undo(e);
    else if (a === 'review') review(e);
    else if (a === 'open') e.host.open(e.path);
    else if (a === 'asked' && e.p.ask) { e.pick = `${e.p.ask.folder ? 'folder' : 'file'}:${e.p.ask.for}`; repaint(e); }
  });
  box.addEventListener('change', ev => {
    const t = ev.target as unknown as ValuedEl & HTMLElement;
    if (t.id === `${id}-v`) { e.view = t.value as View; repaint(e); }
    else if (t.id === `${id}-r`) e.pick = t.value;
  });
  paint();
}

function draw(box: HTMLElement, e: Edit, big: boolean, id: string): void {
  const st = e.host.state(e.i), ready = !!e.out?.ok && !e.trouble, text = e.out?.ok ? e.out.text : e.p.text ?? '';
  const rows = ready && e.now !== null ? lineDiff(e.now, text) : [];
  const n = (k: string) => rows.filter(r => r.kind === k).length;
  const what = st?.s === 'saved' ? ['Saved', 'done'] : st?.s === 'no' ? ['Not saved', 'quiet'] : st?.s === 'undone' ? ['Undone', 'quiet'] : e.trouble || !e.out ? ['', ''] : e.now === null ? ['New file', 'done'] : [`+${n('new')} −${n('gone')}`, 'quiet'];
  const views = [...(e.now !== null ? [{ value: 'diff', icon: UI_ICON.versions, hint: 'What changes' }] : []), { value: 'raw', icon: UI_ICON.fmtCode, hint: 'The text' }, ...(drawn(e.path) ? [{ value: 'rich', icon: UI_ICON.eye, hint: 'As a page' }] : [])];
  const btn = (a: string, icon: string, title: string) => `<button type="button" class="btn" data-icon data-size="sm" data-e="${a}" title="${title}" aria-label="${title}">${icon}</button>`;
  const shows = ready && !st;
  const view = views.some(v => v.value === e.view) ? e.view : views[0].value as View;
  // Where the reader was in the preview, so a redraw that leaves it alone does not jump to its top.
  const top = box.querySelector('.fe-aedit-pv')?.scrollTop ?? 0;
  const short = e.path.startsWith(e.host.folder.replace(/\/*$/, '/')) ? e.path.slice(e.host.folder.replace(/\/*$/, '/').length) : e.host.home && e.path.startsWith(e.host.home + '/') ? '~' + e.path.slice(e.host.home.length) : e.path;
  // In the narrow card the views get a row of their own, so the file's name keeps its room.
  const seg = shows && views.length > 1 ? segHtml(`${id}-v`, views, 'How to look at it') : '';
  const asked = shows && e.p.ask && e.pick === 'once' ? `<button type="button" class="btn fe-aedit-asked" data-size="sm" data-e="asked" title="Pick this in the list">${UI_ICON.info}Asks for ${e.p.ask.folder ? 'this folder' : 'this file'}, ${TIMES.find(([t]) => t === e.p.ask!.for)![1]}</button>` : '';
  box.innerHTML = `<div class="fe-aedit-h">${icoPath(e.path || e.p.path)}<b title="${esc(e.path || e.p.path)}">${esc(short || e.p.path)}</b>${what[0] ? `<span class="chip" data-size="sm" data-fill data-tone="${what[1]}"${st?.rule ? ` title="${esc(st.rule)}"` : ''}>${what[0]}</span>` : ''}
      <span class="fe-aedit-gap"></span>${big ? seg : ''}${shows && !big ? btn('review', UI_ICON.expand, 'Look at it large') : ''}</div>${!big && seg ? `<div class="fe-aedit-h">${seg}</div>` : ''}
    ${e.trouble && !st ? `<div class="notice" data-tone="warn">${esc(e.trouble)}</div>` : ''}
    ${shows ? `<div class="fe-aedit-pv" data-view="${view}">${view === 'diff' ? lineDiffHtml(e.now!, text, ['now', 'after']) : view === 'rich' ? renderFile(text, extOf(e.path), fileHref(e.path), 'preview') : renderCode(text, extOf(e.path))}</div>` : ''}
    ${asked}<div class="fe-aedit-f">${st?.s === 'saved' ? `${e.undo ? `<button type="button" class="btn" data-size="sm" data-e="undo"${e.busy ? ' disabled' : ''}>${UI_ICON.reset}Undo</button>` : ''}<button type="button" class="btn" data-size="sm" data-e="open">${UI_ICON.external}Open</button>`
      : st ? `<button type="button" class="btn" data-size="sm" data-e="again">${UI_ICON.refresh}Look again</button>`
      : e.trouble ? (e.p.closed ? `<button type="button" class="btn" data-size="sm" data-e="again">${UI_ICON.refresh}Check again</button>` : '')
      : !ready ? '<span class="fe-aedit-wait">Reading the file…</span>'
      : onPhone() ? '<span class="chip" data-size="sm" data-tone="quiet">Save it on the Mac</span>'
      : `<button type="button" class="btn" data-size="sm" data-e="no">${UI_ICON.close}No</button>${ddHtml(`${id}-r`, reachOpts(e), 'What you allow')}<button type="button" class="btn" data-size="sm" data-variant="solid" data-e="save"${e.busy ? ' disabled aria-busy="true"' : ''}>${UI_ICON.check}${e.now === null ? 'Create' : 'Save'}</button>`}</div>`;
  upgradeControls(box);
  const set = (part: string, v: string) => { const c = box.querySelector<HTMLElement>(`#${id}-${part}`) as unknown as ValuedEl | null; if (c) c.value = v; };
  set('v', view); set('r', e.pick);
  const pv = box.querySelector('.fe-aedit-pv');
  if (pv) pv.scrollTop = top;
}

/** The same card in a window over the page, where a long change can be read. It closes once the change is settled. */
function review(e: Edit): void {
  const root = document.createElement('div');
  root.className = 'fe-dlg fe-aedit-win';
  root.innerHTML = `<div class="fe-dlg-bg scrim"></div><div class="panel fe-aedit-box" role="dialog" aria-label="A change to ${esc(nameOf(e.path))}" tabindex="-1"><div class="fe-aedit"></div></div>`;
  (document.getElementById('fe') ?? document.body).append(root);
  let layer: Layer | null = null;
  const settled = () => { if (e.host.state(e.i)) layer?.close('pick'); };
  layer = openLayer(root, { kind: 'dialog', place: 'none', backdrop: root.querySelector<HTMLElement>('.fe-dlg-bg'), focus: root.querySelector<HTMLElement>('.fe-aedit-box')!, onClose: () => { e.paints.delete(settled); root.remove(); } });
  wire(root.querySelector<HTMLElement>('.fe-aedit')!, e, true);
  e.paints.add(settled);
}
