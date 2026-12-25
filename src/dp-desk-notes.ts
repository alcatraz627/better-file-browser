// The notes of a decision page on a phone, kept beside the pictures. A note is
// a list of points: each is about the question or one of its options, and can
// be changed, dragged into order or taken away. A point is one line of the
// note the card already holds ("Scroll: easier to compare"), so the answer
// sent and the page on a big screen read it as they always have.
import { UI_ICON } from './control-icons';
import { onKeys } from './docview';
import { choiceParts } from './docview-card';
import { mdInline } from './markdown';
import { esc } from './utils';

export interface Point { about: string; text: string }

/** A note's lines as points; `names` are the options a line may start with. */
export function pointsOf(note: string, names: string[]): Point[] {
  return note.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const about = names.find(n => l.startsWith(`${n}: `)) ?? '';
    return { about, text: about ? l.slice(about.length + 2).trim() : l };
  });
}
export const noteOf = (points: Point[]): string => points.filter(p => p.text.trim()).map(p => (p.about ? `${p.about}: ` : '') + p.text.trim().replace(/\s*\n\s*/g, ' ')).join('\n');

/** Where a note is kept: the text box of a card, or the one that ends the page. */
export interface NoteHome { id: string | null; box: HTMLTextAreaElement; names: string[]; /** What the asker wrote there before the person came. */ draft: string }
export interface NotesParts {
  root: HTMLElement; base: string;
  /** The notes to show for the question on screen and for the whole page. */
  question(): NoteHome | null; page(): NoteHome | null;
  /** An option was picked as what the note is about, so its pictures should show. */
  lookAt(name: string): void;
  keep(id: string | null, files: File[]): Promise<string[]>;
  changed(): void;
  undo(said: string, run: () => void): void;
}
type Scope = 'question' | 'option' | 'page';

export const notesHtml = (): string => `<section class="fe-desk-notes" hidden aria-label="Notes">
    <header class="fe-desk-row"><span class="fe-desk-scopes" role="group" aria-label="About"></span><button type="button" class="btn" data-tone="accent" data-desk="note">${UI_ICON.check}Done</button></header>
    <ul class="fe-desk-points"></ul>
    <div class="fe-desk-write"><textarea class="tb" rows="1" enterkeyhint="done" aria-label="Write a note" placeholder="Write a note"></textarea>
      <button type="button" class="btn" data-icon data-desk="pic" title="Add a picture" aria-label="Add a picture">${UI_ICON.image}</button>
      <button type="button" class="btn" data-icon data-variant="solid" data-desk="add" title="Add this note" aria-label="Add this note">${UI_ICON.add}</button></div>
  </section>`;

export function wireNotes(p: NotesParts): { show(on: boolean): void; open(): boolean; sync(): void; settle(): void; count(): number } {
  const el = p.root.querySelector<HTMLElement>('.fe-desk-notes')!, list = el.querySelector('ul')!, ta = el.querySelector('textarea')!;
  const pick = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*', multiple: true, hidden: true });
  el.append(pick);
  let scope: Scope = 'question', points: Point[] = [], home: NoteHome | null = null, wrote = '', option = '';
  const homeNow = () => scope === 'page' ? p.page() : p.question();
  const about = () => scope === 'option' ? option : '';

  const drafted = (x: Point) => !!home?.draft && pointsOf(home.draft, home.names).some(d => d.text === x.text && d.about === x.about);
  // With an option named, only what is said about it shows; the rest keeps its place.
  const pointHtml = (x: Point, i: number) => `<li data-at="${i}"${scope === 'option' && x.about !== option ? ' hidden' : ''}><button type="button" class="btn fe-desk-grab" data-icon title="Drag to reorder" aria-label="Move this note">${UI_ICON.list}</button>
      <span class="fe-desk-point" role="button" tabindex="0">${drafted(x) ? '<span class="badge" data-size="sm" data-tone="quiet">Draft</span> ' : ''}${x.about ? `<b>${esc(x.about)}</b> ` : ''}${mdInline(x.text, p.base, { html: false })}</span>
      <button type="button" class="btn" data-icon data-desk="drop" title="Remove this note" aria-label="Remove this note">${UI_ICON.close}</button></li>`;
  const paint = () => {
    const ask = p.question(), scopes: [Scope, string][] = [...(ask ? [['question', 'Question'], ...ask.names.map(n => ['option', n])] : []), ...(p.page() ? [['page', 'Page']] : [])] as [Scope, string][];
    const row = el.querySelector<HTMLElement>('.fe-desk-scopes')!;
    row.innerHTML = scopes.map(([s, label]) => `<button type="button" class="btn" data-scope="${s}" data-about="${esc(label)}" aria-pressed="${s === scope && (s !== 'option' || label === option)}"><span>${esc(label)}</span></button>`).join('');
    const on = row.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (on) row.scrollLeft = on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
    list.innerHTML = points.map(pointHtml).join('');
  };
  // What is being typed is part of the note already, so leaving the page loses nothing.
  const save = () => {
    if (!home) return;
    wrote = noteOf([...points, { about: about(), text: ta.value }]);
    if (home.box.value === wrote) return;
    home.box.value = wrote;
    home.box.dispatchEvent(new Event('input', { bubbles: true }));
    p.changed();
  };
  /** Turn what is typed into a point of its own. */
  const add = (more = '') => {
    const text = [ta.value.trim(), more].filter(Boolean).join(' ');
    if (!text) return;
    points.push({ about: about(), text });
    ta.value = '';
    save(); paint();
    list.scrollTop = list.scrollHeight;
  };
  const read = () => {
    if (scope !== 'page' && !p.question()) scope = 'page';
    if (scope === 'option' && !p.question()!.names.includes(option)) scope = 'question';
    home = homeNow();
    wrote = home?.box.value ?? '';
    points = home ? pointsOf(wrote, home.names) : [];
    ta.value = '';
    paint();
  };
  const edit = (li: HTMLElement) => {
    const i = Number(li.dataset.at), x = points[i], box = document.createElement('textarea');
    box.className = 'tb'; box.rows = 1; box.value = x.text; box.setAttribute('aria-label', 'Change this note');
    box.enterKeyHint = 'done';
    li.querySelector('.fe-desk-point')!.replaceWith(box);
    box.focus(); box.setSelectionRange(box.value.length, box.value.length);
    box.addEventListener('input', () => { x.text = box.value; save(); });
    box.addEventListener('blur', () => {
      save();
      // The tap that ended the change may be on another button here, which has to be there still to take it.
      setTimeout(() => { if (points.includes(x) && !x.text.trim()) points.splice(points.indexOf(x), 1); if (!list.querySelector('textarea:focus')) paint(); });
    }, { once: true });
  };

  el.addEventListener('click', e => {
    const t = e.target as HTMLElement, li = t.closest<HTMLElement>('li'), chip = t.closest<HTMLElement>('[data-scope]')?.dataset, to = chip?.scope as Scope | undefined;
    const act = t.closest<HTMLElement>('[data-desk]')?.dataset.desk;
    if (to) {
      // Words already typed move with the choice of what they are about, except to the page's own note.
      const moved = (to === 'page') !== (scope === 'page');
      if (moved) add();
      scope = to; option = to === 'option' ? chip!.about! : '';
      if (moved) read(); else { save(); paint(); }
      if (option) p.lookAt(option);
      ta.focus();
    } else if (act === 'add') { add(); ta.focus(); }
    else if (act === 'pic') pick.click();
    else if (act === 'drop' && li) {
      const i = Number(li.dataset.at), [gone] = points.splice(i, 1), of = home?.box;
      save(); paint();
      p.undo('Note removed', () => { if (home?.box !== of || el.hidden) return; points.splice(i, 0, gone); save(); paint(); });
    }
    else if (t.closest('.fe-desk-point') && li && !t.closest('a')) edit(li);
  });
  pick.addEventListener('change', () => { const files = [...pick.files ?? []]; pick.value = ''; void p.keep(home?.id ?? null, files).then(links => { if (links.length) add(links.join(' ')); }); });
  ta.addEventListener('input', () => { save(); });
  // Enter ends a note and starts the next, in the box below and in one being changed.
  onKeys(el, e => {
    const at = e.target as HTMLElement;
    if (e.key !== 'Enter') return;
    if (at === ta) { e.preventDefault(); add(); } else if (at.matches('li textarea')) { e.preventDefault(); at.blur(); } else if (at.matches('.fe-desk-point')) { e.preventDefault(); edit(at.closest('li')!); }
  });
  list.addEventListener('pointerdown', e => {
    const grab = (e.target as Element).closest<HTMLElement>('.fe-desk-grab'), li = grab?.closest('li');
    if (!grab || !li) return;
    e.preventDefault();
    // The list holds the finger, since a row that moves in the page would lose it.
    list.setPointerCapture(e.pointerId);
    li.classList.add('moving');
    const move = (m: PointerEvent) => {
      const over = [...list.children].find(c => c !== li && m.clientY < c.getBoundingClientRect().top + c.clientHeight / 2);
      if (over !== li.nextElementSibling) list.insertBefore(li, over ?? null);
    };
    const end = () => {
      list.removeEventListener('pointermove', move);
      points = [...list.children].map(c => points[Number((c as HTMLElement).dataset.at)]);
      save(); paint();
    };
    list.addEventListener('pointermove', move);
    list.addEventListener('lostpointercapture', end, { once: true });
  });
  return {
    show(on) { if (on) { el.hidden = false; read(); ta.focus(); } else { add(); el.hidden = true; } },
    open: () => !el.hidden,
    // The answers were changed from elsewhere, or another option is being looked at.
    sync() { if (el.hidden) return; if (homeNow()?.box !== home?.box || home?.box.value !== wrote) read(); else if (!el.contains(document.activeElement) || document.activeElement === ta) paint(); },
    settle: () => add(),
    count: () => { const h = p.question() ?? p.page(); return !h ? 0 : h.box.value === h.draft ? 0 : pointsOf(h.box.value, h.names).length; },
  };
}

/** An option's short name, as its tab and its notes call it. */
export const nameOf = (label: string): string => choiceParts(label).key;
