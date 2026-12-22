// The tag colours page in Settings: every tag on a note or a save, with its colour and its name.
// Renaming a tag renames it on every note and save that carries it, and the colour goes along.
import { UI_ICON } from './control-icons';
import { notes, type NoteMeta } from './notes';
import { getSaved, getTags, setTagColour } from './storage';
import { cleanTag, renameTag, undoRename, type TagMove } from './tag-rename';
import { showChanged } from './changed-card';
import { go } from './nav';
import { askYesNo } from './ask-yes-no';
import type { Toast } from './toast';
import { swatchesHtml } from './colours';
import type { Place, Tag } from './types';
import { esc, fileHref } from './utils';
import { errorText } from './errors';
import { openLayer } from './layer';

export interface TagRow { tag: string; count: number; color: string | null }

/** Every tag in use on a note or a save plus any that only has a colour, most used first. */
export function tagRows(noteTags: string[][], saved: Place[], colours: Tag[]): TagRow[] {
  const count = new Map<string, number>();
  for (const tags of noteTags) for (const t of new Set(tags)) count.set(t, (count.get(t) ?? 0) + 1);
  for (const p of saved) for (const t of new Set(p.tags ?? [])) count.set(t, (count.get(t) ?? 0) + 1);
  for (const c of colours) if (!count.has(c.name)) count.set(c.name, 0);
  const colour = new Map(colours.map(c => [c.name, c.color]));
  return [...count].map(([tag, n]) => ({ tag, count: n, color: colour.get(tag) ?? null }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/** Draws the page into `host` and answers with a redraw. */
export function mountTagColours(host: HTMLElement, o: { root: () => string; toast: Toast; refresh: () => void }): () => void {
  const card = document.createElement('section');
  card.className = 'card fe-dp-said'; card.dataset.under = ''; card.hidden = true;
  card.setAttribute('aria-label', 'What changed');
  host.before(card);
  const draw = async () => {
    const root = o.root();
    let list: NoteMeta[] = [];
    if (root) { try { list = await notes.list(root); } catch { /* the notes host is missing: saves still show */ } }
    const rows = tagRows(list.map(n => n.tags ?? []), getSaved(), getTags());
    host.innerHTML = rows.length ? rows.map(r => `
      <div class="fe-tc-row" data-tag="${esc(r.tag)}">
        <button class="fe-tc-sw" data-tc="colour" title="Choose this tag's colour" aria-label="Colour of ${esc(r.tag)}"><i style="--dot:${esc(r.color ?? 'var(--dm)')}"></i></button>
        <input class="tb" data-size="sm" data-tc="name" data-own-esc value="${esc(r.tag)}" maxlength="32" spellcheck="false" aria-label="Name of ${esc(r.tag)}">
        <span class="fe-tc-n">${r.count} ${r.count === 1 ? 'item' : 'items'}</span>
      </div>`).join('') : '<p class="fe-set-note">No tags yet. Tag a note or a save and it shows up here.</p>';
  };
  host.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-tc="colour"]');
    if (!b) return;
    const tag = b.closest<HTMLElement>('.fe-tc-row')!.dataset.tag!;
    const cur = getTags().find(t => t.name === tag)?.color ?? null;
    const box = document.createElement('div');
    box.className = 'fe-tc-pop';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', `Colour of ${tag}`);
    box.innerHTML = swatchesHtml(cur, 'hex')
      + `<button type="button" class="btn" data-size="sm" data-c=""${cur ? '' : ' aria-pressed="true"'} title="Back to the tag's own colour">${UI_ICON.reset}Default</button>`;
    const pop = openLayer(box, { kind: 'popover', anchor: b, offset: 6, group: 'menu', focus: 'first' });
    box.addEventListener('click', ev => {
      const pick = (ev.target as HTMLElement).closest<HTMLElement>('[data-c]');
      if (!pick) return;
      setTagColour(tag, pick.dataset.c || null);
      pop.close('api');
      o.refresh();
      void draw();
    });
  });
  host.addEventListener('change', e => {
    const inp = (e.target as HTMLElement).closest<HTMLInputElement>('[data-tc="name"]');
    if (!inp) return;
    const tag = inp.closest<HTMLElement>('.fe-tc-row')!.dataset.tag!;
    void rename(tag, inp.value);
  });
  // The name box answers its own keys: Esc puts the name back and stays in Settings, Enter applies it.
  host.addEventListener('keydown', e => {
    const inp = (e.target as HTMLElement).closest<HTMLInputElement>('[data-tc="name"]');
    if (!inp) return;
    if (e.key === 'Escape') {
      e.preventDefault(); e.stopPropagation();
      inp.value = inp.closest<HTMLElement>('.fe-tc-row')!.dataset.tag!;
      inp.blur();
    } else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); inp.blur(); }
  }, true);
  /** Rename everywhere. Going onto a name already in use makes two tags one, so it asks. */
  const rename = async (tag: string, typed: string) => {
    const name = cleanTag(typed);
    if (!name || name === tag) { await draw(); return; }
    const taken = await inUse(name);
    if (taken && !(await askYesNo({ title: `Merge "${tag}" into "${name}"?`, note: `"${name}" is already on ${taken} ${taken === 1 ? 'item' : 'items'}.`, yes: 'Merge tags', icon: UI_ICON.tag, danger: true }))) { await draw(); return; }
    const root = o.root(), done = await renameTag(root, tag, name), n = done.moves.length;
    const rows = (list: TagMove[]) => list.map(m => ({ id: `${m.kind}:${m.id}`, item: m.name, was: m.was.join(', '), now: m.now.join(', ') }));
    if (n) showChanged(card, {
      words: `${taken ? 'Merged' : 'Renamed'} on ${n} ${n === 1 ? 'item' : 'items'}`, rows: rows(done.moves),
      undo: async () => { const kept = await undoRename(done); o.refresh(); await draw(); return rows(kept); },
      // In its own tab, so this card and its Undo stay.
      go: id => { const at = id.slice(id.indexOf(':') + 1); go(fileHref(id.startsWith('note:') ? `${root}/${at}` : at), 'chrome-tab'); },
    });
    if (done.failed) o.toast(errorText(done.failed, 'Renaming the tag'));
    o.refresh();
    await draw();
  };
  const inUse = async (name: string) => {
    let list: NoteMeta[] = [];
    if (o.root()) { try { list = await notes.list(o.root()); } catch { /* the notes host is missing: saves still count */ } }
    return tagRows(list.map(n => n.tags ?? []), getSaved(), []).find(r => r.tag === name)?.count ?? 0;
  };
  return () => { void draw(); };
}
