// How the Notes list is drawn: a row a note, in groups that fold. Pinned come
// first; notes an agent wrote and ones past their date sit in lanes of their own.
import type { App } from './app';
import { UI_ICON } from './control-icons';
import { DISCLOSE, PI } from './icons';
import { whenShort } from './note-meta-ui';
import { colorName, isExpired, noteTitle, reminderState, type NoteMeta } from './notes';
import { getTags } from './storage';
import { esc, fileHref } from './utils';

/** What the parts of the Notes list share: the list on screen, and the notes it stands for. */
export interface NotesShared {
  list: HTMLElement; toast: App['toast'];
  /** The notes folder, or '' when none is chosen. */
  root(): string;
  all(): NoteMeta[]; set(notes: NoteMeta[]): void;
  /** The notes the filter lets through, in the order on screen. */
  shown(): NoteMeta[];
  /** Draw the list again from what is held; or ask the folder first. */
  render(root: string): void; refresh(): void;
}

export const noteName = (n: NoteMeta) => n.title || noteTitle(n.rel);
export const notePath = (root: string, rel: string) => root.replace(/\/$/, '') + '/' + rel;

/** Lanes the owner did not write start folded, the rest open; `folds` holds the groups flipped from their start. */
const LANES_FOLDED = new Set(['agents', 'expired']);
export const laneOpen = (key: string, folds: Set<string>) => LANES_FOLDED.has(key) ? folds.has(key) : !folds.has(key);

function noteRowText(n: NoteMeta): string {
  const colour = new Map(getTags().map(t => [t.name, t.color]));
  // The title owns the row: a coloured tag is a dot, and names show on hover, or beside it where a wide sidebar has room.
  const hued = (n.tags ?? []).filter(t => colour.has(t));
  const tags = (n.tags ?? []).length ? `<span class="fe-nt-tags" title="${esc(n.tags!.map(t => '#' + t).join('  '))}">${hued.map(t => `<span class="fe-nt-tag"><i style="--dot:${esc(colour.get(t)!)}"></i><b>${esc(t)}</b></span>`).join('')}</span>` : '';
  const pin = n.pinned ? `<span class="fe-nt-pin" title="Pinned">${UI_ICON.pin}</span>` : '';
  const rs = reminderState(n);
  const marks = [
    n.agent ? `<span class="fe-nt-mark agent" title="By ${esc(n.agent)}">${UI_ICON.ai}</span>` : '',
    rs !== 'none' ? `<span class="fe-nt-mark rem${rs === 'missed' ? ' missed' : ''}" title="${rs === 'missed' ? 'Missed' : 'Reminder'} ${esc(whenShort(n.remindAt!))}${n.remindOn === 'phone' ? ', on the phone' : ''}">${UI_ICON.clock}</span>` : '',
    n.url ? `<span class="fe-nt-mark url" title="${esc(n.url)}">${UI_ICON.link}</span>` : '',
  ].join('');
  const marked = marks ? `<span class="fe-nt-marks">${marks}</span>` : '';
  return `<span class="fe-nt-main"><span class="fe-nt-label" title="${esc(noteName(n))}&#10;Double-click to rename">${esc(noteName(n))}</span>${tags}${marked}</span>${pin}`;
}

/** The rows for these notes. A filtered list shows only some of a group, so a drop there has no clear place: rows drag only unfiltered. `hits` are lines found inside a note. */
export function noteRows(shown: NoteMeta[], o: { root: string; filtering: boolean; hits: Map<string, string>; folds: Set<string> }): string {
  const row = (n: NoteMeta) => {
    const c = colorName(n.color);
    return `
        <div class="row fe-bm-item fe-nt-item${n.pinned ? ' pinned' : ''}${c ? ' coloured' : ''}${(n.tags ?? []).length || n.agent || n.url || n.remindAt ? ' two' : ''}" data-rel="${esc(n.rel)}"${c ? ` style="--c:var(--nc-${c})"` : ''}${o.filtering ? '' : ' draggable="true"'}>
          ${o.filtering ? '' : `<span class="fe-drag-h" aria-hidden="true">${PI.drag}</span>`}
          <a href="${esc(fileHref(o.root + '/' + n.rel))}" class="fe-si-link" title="${esc(n.rel)}">
            ${PI.docs ?? PI.folder}${noteRowText(n)}${o.hits.has(n.rel) ? `<span class="fe-nt-hit" title="${esc(o.hits.get(n.rel)!)}">${esc(o.hits.get(n.rel)!)}</span>` : ''}
          </a>
          <span class="fe-nt-acts">
            <button class="btn fe-nt-props" data-icon data-size="sm" data-rel="${esc(n.rel)}" title="Colour, pin and tags" aria-label="Colour, pin and tags for ${esc(n.title || noteTitle(n.rel))}">${UI_ICON.palette}</button>
            <button class="btn fe-nt-tab" data-icon data-size="sm" data-rel="${esc(n.rel)}" title="Open in a page tab" aria-label="Open ${esc(n.title || noteTitle(n.rel))} in a page tab">${UI_ICON.tab}</button>
            <button class="btn fe-rm-btn" data-icon data-size="sm" data-tone="danger" data-rel="${esc(n.rel)}" title="Move to .trash" aria-label="Move ${esc(n.title || noteTitle(n.rel))} to .trash">${UI_ICON.trash}</button>
          </span>
        </div>`;
  };
  // With any pinned note in view the list splits into Pinned and All notes,
  // each folding on its header; with none it is one plain list.
  // Agents' notes and expired ones sit in their own lanes, folded until opened (a pinned note stays in Pinned).
  const pinned = shown.filter(n => n.pinned);
  const lane = (n: NoteMeta) => !n.pinned && (n.agent ? 'agents' : isExpired(n) ? 'expired' : '');
  const agents = shown.filter(n => lane(n) === 'agents'), expired = shown.filter(n => lane(n) === 'expired');
  const rest = shown.filter(n => !n.pinned && !lane(n));
  const folded = o.folds;
  const group = (key: string, label: string, list: NoteMeta[]) => {
    // The folds set holds the groups the person flipped from their start: lanes start folded, the rest start open.
    const open = laneOpen(key, folded) || o.filtering;
    return `<button type="button" class="sect fe-nt-grp" data-level="group" data-grp="${key}" data-label="${esc(label.toLowerCase())}" aria-expanded="${open}" title="${open ? 'Fold' : 'Show'} ${esc(label.toLowerCase())}">`
      + `${DISCLOSE}${key === 'pinned' ? `<span class="fe-nt-grp-pin">${UI_ICON.pin}</span>` : ''}${label}<span class="fe-grp-n">${list.length}</span></button>`
      + `<div class="fe-nt-gbody"${open ? '' : ' hidden'}>${list.map(row).join('')}</div>`;
  };
  if (!(pinned.length || agents.length || expired.length)) return shown.map(row).join('');
  return (pinned.length ? group('pinned', 'Pinned', pinned) : '') + (pinned.length || rest.length ? group('all', 'All notes', rest) : '')
    + (agents.length ? group('agents', 'Agents', agents) : '') + (expired.length ? group('expired', 'Expired', expired) : '');
}
