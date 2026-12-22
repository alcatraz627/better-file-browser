// Right-click menu on a note row: the same actions the keys and the hover
// buttons carry, and the ways to copy or send it.
import { UI_ICON } from './control-icons';
import { els } from './el';
import { errorText } from './errors';
import { keyCap } from './key-overrides';
import { openLayer, type Layer } from './layer';
import type { NoteActs } from './note-acts';
import { noteName, notePath, type NotesShared } from './note-rows';
import { notes, noteTitle, splitNote, type NotesError } from './notes';
import { runOpenWith } from './open-with';
import { copyLink, onPhone } from './phone';
import { copyToClipboard } from './utils';

/** Returns what opens the menu for a row, at a point. */
export function noteMenu(o: NotesShared, acts: NoteActs, go: (path: string) => void): (root: string, item: HTMLElement, x: number, y: number) => void {
  const ntMenu = document.createElement('div');
  ntMenu.id = 'fe-nt-ctx';
  ntMenu.className = 'fe-ctx';
  let ntLayer: Layer | null = null;
  const closeNtMenu = () => ntLayer?.close('pick');
  function openNtMenu(root: string, item: HTMLElement, x: number, y: number): void {
    const rel = item.dataset.rel!;
    ntMenu.innerHTML = [
      `<div class="row fe-ctx-item" data-act="open">${UI_ICON.files}<span>Open</span>${keyCap('side-open', 'fe-ctx-key', 'span')}</div>`,
      `<div class="row fe-ctx-item" data-act="tab">${UI_ICON.tab}<span>Open in a page tab</span></div>`,
      `<div class="row fe-ctx-item" data-act="rename">${UI_ICON.rename}<span>Rename</span>${keyCap('side-rename', 'fe-ctx-key', 'span')}</div>`,
      `<div class="row fe-ctx-item" data-act="props">${UI_ICON.palette}<span>Colour, pin and tags</span>${keyCap('side-props', 'fe-ctx-key', 'span')}</div>`,
      `<div class="row fe-ctx-item" data-act="duplicate">${UI_ICON.copy}<span>Duplicate</span></div>`,
      `<div class="fe-ctx-sep"></div>`,
      `<div class="row fe-ctx-item" data-act="send">${UI_ICON.external}<span>Send…</span></div>`,
      `<div class="row fe-ctx-item" data-act="pi">${UI_ICON.tab}<span>Show on the Pi screen</span></div>`,
      `<div class="fe-ctx-sep"></div>`,
      `<div class="row fe-ctx-item" data-act="cp-path">${UI_ICON.copy}<span>Copy path</span></div>`,
      `<div class="row fe-ctx-item" data-act="cp-title">${UI_ICON.copy}<span>Copy title</span></div>`,
      `<div class="row fe-ctx-item" data-act="cp-text">${UI_ICON.copy}<span>Copy text</span></div>`,
      `<div class="row fe-ctx-item" data-act="cp-all">${UI_ICON.copy}<span>Copy title and text</span></div>`,
      `<div class="row fe-ctx-item" data-act="cp-link">${UI_ICON.phone}<span>Copy link</span></div>`,
      ...(onPhone() ? [] : [`<div class="row fe-ctx-item" data-act="ow:finder">${UI_ICON.external}<span>Open in Finder</span></div>`]),
      `<div class="fe-ctx-sep"></div>`,
      `<div class="row fe-ctx-item" data-act="delete">${UI_ICON.trash}<span>Move to .trash</span>${keyCap('side-remove', 'fe-ctx-key', 'span')}</div>`,
    ].join('');
    ntMenu.dataset.rel = rel;
    ntMenu.dataset.root = root;
    ntLayer = openLayer(ntMenu, { kind: 'popover', place: 'point', point: { x, y }, origin: item, role: 'menu', group: 'menu' });
  }
  ntMenu.addEventListener('click', e => {
    const item = (e.target as HTMLElement).closest<HTMLElement>('.fe-ctx-item');
    if (!item) return;
    const { rel, root } = ntMenu.dataset as { rel: string; root: string };
    closeNtMenu();
    const row = els<HTMLElement>('.fe-nt-item', o.list).find(i => i.dataset.rel === rel);
    const meta = o.all().find(n => n.rel === rel);
    switch (item.dataset.act) {
      case 'open': acts.open(root, rel); break;
      case 'tab': go(notePath(root, rel)); break;
      case 'rename': acts.rename(root, rel, false); break;
      case 'props': if (row) acts.props(root, rel, row.querySelector<HTMLElement>('.fe-nt-props')!); break;
      case 'cp-path': void copyToClipboard(notePath(root, rel)).then(ok => o.toast(ok ? 'Copied path' : 'Copy failed')); break;
      case 'cp-title': void copyToClipboard(meta ? noteName(meta) : noteTitle(rel)).then(ok => o.toast(ok ? 'Copied title' : 'Copy failed')); break;
      case 'cp-link': void copyLink(notePath(root, rel), o.toast); break;
      case 'cp-text': case 'cp-all': {
        const all = item.dataset.act === 'cp-all';
        void notes.read(root, rel).then(doc => {
          const body = splitNote(doc.text).body.replace(/^\n+/, '').replace(/\s+$/, '');
          const title = meta ? noteName(meta) : noteTitle(rel, doc.text);
          return copyToClipboard(all ? [title, body].filter(Boolean).join('\n\n') : body);
        }).then(ok => o.toast(ok ? (all ? 'Copied title and text' : 'Copied text') : 'Copy failed'))
          .catch((err: NotesError) => o.toast(errorText(err, 'Reading the note')));
        break;
      }
      case 'duplicate': void acts.duplicate(root, rel); break;
      case 'ow:finder': runOpenWith('ow:finder', notePath(root, rel), [], o.toast); break;
      case 'pi':
        o.toast('Sending to the Pi…');
        notes.piShow(root, rel).then(r => o.toast(r.message)).catch((err: NotesError) => o.toast(errorText(err, 'Showing on the Pi')));
        break;
      case 'send':
        // One explicit click puts the note's words in the system share menu; nothing here wakes an agent.
        void notes.read(root, rel).then(async doc => {
          const body = splitNote(doc.text).body.replace(/^\n+/, '').replace(/\s+$/, '');
          const title = meta ? noteName(meta) : noteTitle(rel, doc.text);
          const text = [title, body].filter(Boolean).join('\n\n');
          if (typeof navigator.share === 'function') {
            try { await navigator.share({ title, text }); } catch (e) { if ((e as Error).name !== 'AbortError') o.toast('Sharing failed'); }
          } else o.toast(await copyToClipboard(text) ? 'This browser has no share menu, so the note’s text was copied' : 'This browser has no share menu');
        }).catch((err: NotesError) => o.toast(errorText(err, 'Reading the note')));
        break;
      case 'delete': void acts.remove(root, rel); break;
    }
  });
  return openNtMenu;
}
