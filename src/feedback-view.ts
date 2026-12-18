// The feedback doc as the list it is: one card a day, each item with a box the
// owner ticks, whose turn it is, when it was filed, the latest answer under it
// and older ones folded, and done items shut to one line. An item's words are
// edited where they stand, and sub-tasks added under them. A pinned bar counts
// the states, filters, and files something new.
import type { DocView } from './docview';
import { markDocView, onKeys } from './docview';
import { chipBarHtml } from './docview-status';
import { wireMedia } from './docview-media';
import { GLYPH, UI_ICON } from './control-icons';
import { bfbKey, pageDoc } from './page-doc';
import { readFeedback, setDone, setSubDone, addSub, editSpan, spanText, wordsSpan, dayName, type FeedbackItem, type Span } from './feedback-model';
import { feedbackForm, isFeedbackFile, onInlineForm, takeCarried } from './feedback-file';

type State = FeedbackItem['state'];
// The shared state colours: what waits on the owner, what waits on an agent, what is finished.
const TONE: Record<State, string> = { check: 'needs', open: 'waiting', done: 'done' };
const LABEL: Record<State, string> = { check: 'to check', open: 'open', done: 'done' };
const ORDER: State[] = ['check', 'open', 'done'];

// Kept while the page stays open, since every save draws the doc again.
const shown = new Set<State>();
let words = '';
const opened = new Set<string>();
// The form under the bar: whether it is open, and where the caret was, so a redraw leaves it as it was.
const form = { open: false, focused: false, caret: 0 };
let showForm = () => {};

/** The rendered list item for each item, found through the source lines every block carries. */
function elementsOf(root: HTMLElement, items: FeedbackItem[]): Map<FeedbackItem, HTMLLIElement> {
  const out = new Map<FeedbackItem, HTMLLIElement>();
  for (const ul of root.querySelectorAll<HTMLElement>(':scope > ul[data-sl]')) {
    const [a, b] = ul.dataset.sl!.split('-').map(n => Number(n) - 1);
    const mine = items.filter(i => i.from >= a && i.from <= b);
    const lis = [...ul.children].filter((li): li is HTMLLIElement => li instanceof HTMLLIElement && !/^(\[ ?\])?$/.test(li.textContent!.trim()));
    if (mine.length === lis.length) mine.forEach((it, i) => out.set(it, lis[i]));
  }
  return out;
}

const iconButton = (cls: string, icon: string, title: string) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = `btn ${cls}`; b.dataset.icon = ''; b.dataset.size = 'sm';
  b.title = title; b.setAttribute('aria-label', title); b.innerHTML = icon;
  return b;
};

// The one box open for typing, kept across a redraw so an answer landing meanwhile loses no words.
interface Typing { key: string; kind: 'edit' | 'sub'; off: number; value: string }
let typing: Typing | null = null;
const keyOf = (i: FeedbackItem) => `${i.day}\n${i.text}`;

/** A filing time as it reads under its day: the hour, with the date only when that differs. */
function whenOf(at: string, day = ''): string {
  if (!at) return '';
  const d = new Date(at.replace(' ', 'T')), name = dayName(d);
  return name === day ? at.slice(11) : `${name}, ${at.slice(11)}`;
}
const metaOf = (cls: string, text: string, title: string) => {
  const m = document.createElement('span');
  m.className = cls; m.textContent = text; m.title = title;
  return m;
};

/** Open a bullet for typing, in its own place. */
function typeIn(li: HTMLElement, item: FeedbackItem, kind: Typing['kind'], span: Span | null, kept?: Typing): void {
  const doc = pageDoc();
  if (!doc) return;
  document.querySelector('.fe-fb-type')?.remove();
  document.querySelectorAll('.fe-fb-typing').forEach(x => x.classList.remove('fe-fb-typing'));
  const old = span ? spanText(doc.text(), span) : '';
  const now: Typing = typing = kept ?? { key: keyOf(item), kind, off: span ? span.from - item.from : -1, value: old };
  const box = document.createElement('div');
  box.className = 'fe-fb-type';
  const label = kind === 'sub' ? 'Sub-task' : 'Edit';
  box.innerHTML = `<textarea class="tb" rows="1" aria-label="${label}"${kind === 'sub' ? ' placeholder="Add a sub-task"' : ''} spellcheck="true"></textarea>`
    + `<button type="button" class="btn" data-size="sm" data-variant="solid" data-a="ok" title="${kind === 'sub' ? 'Add it (↵)' : 'Save it (⌘↵)'}">${UI_ICON.check}${kind === 'sub' ? 'Add' : 'Save'}</button>`
    + `<button type="button" class="btn" data-icon data-size="sm" data-a="no" title="Close (Esc)" aria-label="Close">${UI_ICON.close}</button>`;
  const ta = box.querySelector('textarea')!, ok = box.querySelector<HTMLButtonElement>('[data-a="ok"]')!;
  const fit = () => { ta.style.height = 'auto'; ta.style.height = `${ta.scrollHeight + 2}px`; ok.disabled = !ta.value.trim(); };
  const shut = () => { typing = null; box.remove(); li.classList.remove('fe-fb-typing'); };
  const save = async () => {
    const words = ta.value;
    if (!words.trim() || ok.disabled) return;
    if (kind === 'edit' && words.trim() === old.trim()) { shut(); return; }
    ok.disabled = true;
    const done = await doc.save(t => {
      const next = kind === 'sub' ? addSub(t, item, words) : editSpan(t, item, span!, old, words);
      // A sub-task leaves an empty box behind for the next one.
      if (next !== null) typing = kind === 'sub' ? { ...now, value: '' } : null;
      return next;
    });
    if (!done && box.isConnected) { typing = now; fit(); }
  };
  ta.value = now.value;
  ta.addEventListener('input', () => { now.value = ta.value; fit(); });
  onKeys(ta, e => {
    e.stopPropagation();
    if (e.key === 'Escape') { e.preventDefault(); shut(); }
    else if (e.key === 'Enter' && (kind === 'sub' ? !e.shiftKey : e.metaKey || e.ctrlKey)) { e.preventDefault(); void save(); }
  });
  ok.addEventListener('click', () => void save());
  box.querySelector('[data-a="no"]')!.addEventListener('click', shut);
  if (kind === 'sub') li.append(box);
  else { li.prepend(box); li.classList.add('fe-fb-typing'); }
  fit();
  ta.focus({ preventScroll: !!kept });
  ta.setSelectionRange(ta.value.length, ta.value.length);
}

function dress(li: HTMLLIElement, item: FeedbackItem): void {
  li.classList.add('fe-fb');
  li.classList.remove('fe-task');
  li.querySelector(':scope > input[type="checkbox"]')?.remove();
  li.dataset.state = TONE[item.state];
  li.dataset.turn = item.state;

  // Sub-tasks tick on their own. Their boxes come in the order the lines do.
  const boxes = [...li.querySelectorAll<HTMLInputElement>('li.fe-task > input')];
  if (boxes.length === item.subs.length) boxes.forEach((b, i) => {
    const sub = item.subs[i];
    b.disabled = false;
    b.setAttribute('aria-label', sub.text);
    b.addEventListener('change', () => void pageDoc()?.save(t => setSubDone(t, item, sub, b.checked)));
    if (sub.at) b.parentElement!.insertBefore(metaOf('fe-fb-meta', whenOf(sub.at, item.day), `Added ${sub.at}`), b.parentElement!.querySelector(':scope > ul, :scope > ol'));
  });

  // Answers, at any depth, and what the owner wrote under one: each bullet there
  // can be edited too, as long as the page and the file count the same ones.
  const signed = (x: Element) => /^[a-z][\w-]* \d{4}-\d{2}-\d{2}:/.test(x.textContent!.trim());
  const level = (x: Element) => { let n = 0; for (let p = x.parentElement; p && p !== li; p = p.parentElement) if (p.tagName === 'LI') n++; return n; };
  const answers: HTMLLIElement[] = [], asks: HTMLLIElement[] = [];
  for (const x of li.querySelectorAll('li')) {
    if (signed(x)) answers.push(x);
    else if (answers.length && level(x) <= level(answers[answers.length - 1])) asks.push(x);
  }
  const replies = answers.filter(x => level(x) === 0);
  if (asks.length === item.asks.length) asks.forEach((x, i) => {
    const b = iconButton('fe-fb-edit', GLYPH.edit, 'Edit');
    x.classList.add('fe-fb-ask');
    b.addEventListener('click', () => typeIn(x, item, 'edit', item.asks[i]));
    x.insertBefore(b, x.querySelector(':scope > ul, :scope > ol'));
  });
  answers.forEach(r => {
    r.classList.add('fe-fb-reply');
    const first = document.createTreeWalker(r, NodeFilter.SHOW_TEXT).nextNode() as Text | null;
    const sig = first && /^\s*([a-z][\w-]*) (\d{4}-\d{2}-\d{2}):\s*/.exec(first.data);
    if (first && sig) {
      const rest = first.splitText(sig[0].length), by = metaOf('fe-fb-sig', '', sig[2]);
      const who = document.createElement('b');
      who.textContent = sig[1];
      by.append(who, dayName(new Date(`${sig[2]}T00:00`)));
      first.replaceWith(by);
      rest.before('');
    }
  });
  // The newest stays, the rest fold behind one button.
  if (replies.length > 1) {
    replies.slice(0, -1).forEach(r => r.classList.add('old'));
    const n = replies.length - 1;
    const more = iconButton('fe-fb-more', UI_ICON.chevronDown, `${n} earlier answer${n > 1 ? 's' : ''}`);
    more.dataset.n = `${n} earlier`;
    more.setAttribute('aria-expanded', 'false');
    more.addEventListener('click', e => { e.stopPropagation(); more.setAttribute('aria-expanded', String(li.toggleAttribute('data-all'))); });
    replies[0].before(more);
  }

  const meta = metaOf('fe-fb-meta', [item.done ? '' : LABEL[item.state], whenOf(item.at, item.day)].filter(Boolean).join(' · '), item.at ? `Filed ${item.at}` : '');
  if (meta.textContent) li.insertBefore(meta, li.querySelector(':scope > ul, :scope > ol'));

  const tick = document.createElement('button');
  tick.type = 'button'; tick.className = 'fe-fb-tick';
  tick.setAttribute('role', 'checkbox');
  tick.setAttribute('aria-checked', String(item.done));
  tick.title = item.done ? 'Open it again' : 'Mark done';
  tick.setAttribute('aria-label', tick.title);
  tick.innerHTML = UI_ICON.check;
  tick.addEventListener('click', e => {
    e.stopPropagation();
    void pageDoc()?.save(t => setDone(t, item, !item.done));
  });
  li.prepend(tick);

  const acts = document.createElement('span');
  acts.className = 'fe-fb-acts';
  const edit = iconButton('', GLYPH.edit, 'Edit'), sub = iconButton('', UI_ICON.add, 'Add a sub-task');
  edit.addEventListener('click', () => { if (item.done) unfold(true); typeIn(li, item, 'edit', wordsSpan(item)); });
  sub.addEventListener('click', () => { if (item.done) unfold(true); typeIn(li, item, 'sub', null); });
  acts.append(edit, sub);
  li.append(acts);
  let unfold = (_on: boolean) => {};
  if (item.done) {
    const key = keyOf(item);
    const fold = iconButton('fe-fb-fold', UI_ICON.chevronDown, 'Show all of it');
    unfold = on => { if (on) opened.add(key); else opened.delete(key); li.toggleAttribute('data-open', on); fold.setAttribute('aria-expanded', String(on)); fold.title = on ? 'Fold it' : 'Show all of it'; };
    fold.addEventListener('click', () => unfold(!opened.has(key)));
    acts.append(fold);
    unfold(opened.has(key));
  }

  if (typing?.key === keyOf(item)) {
    const t = typing, i = item.asks.findIndex(a => a.from - item.from === t.off);
    if (t.kind === 'sub') typeIn(li, item, 'sub', null, t);
    else if (t.off === 0) typeIn(li, item, 'edit', wordsSpan(item), t);
    else if (i >= 0 && asks[i]) typeIn(asks[i], item, 'edit', item.asks[i], t);
  }
}

/** A heading of the owner's own, with what is under it, becomes one card inside its day. */
function boxTopics(root: HTMLElement, items: FeedbackItem[]): void {
  const topics = new Set(items.map(i => i.topic).filter(Boolean));
  for (const h of root.querySelectorAll<HTMLElement>(':scope > :is(h3,h4,h5,h6)')) {
    if (!topics.has(h.textContent!.trim())) continue;
    const card = document.createElement('section');
    card.className = 'card fe-fb-topic';
    h.before(card);
    card.append(h);
    while (card.nextElementSibling && !/^(H[1-6]|HR|SECTION)$/.test(card.nextElementSibling.tagName)) card.append(card.nextElementSibling);
  }
}

export function dressFeedback(root: HTMLElement, text: string): boolean {
  const items = readFeedback(text);
  const els = elementsOf(root, items);
  if (items.length && !els.size) return false;
  boxTopics(root, items);
  for (const [it, li] of els) { li.parentElement!.classList.add('fe-fb-list'); if (!it.topic) li.parentElement!.classList.add('card'); dress(li, it); }

  const count = (s: State) => items.filter(i => i.state === s).length;
  const bar = document.createElement('div');
  bar.className = 'fe-dir-sum fe-fb-bar';
  bar.innerHTML = `<div class="fe-dir-chips">${chipBarHtml(ORDER.map(s => ({ state: TONE[s], n: count(s), label: LABEL[s] })), '', [...shown].map(s => TONE[s]))}</div>`
    + `<label class="fe-dir-q" title="Only items holding these words"><input type="search" class="tb" data-size="sm" data-lead="search" placeholder="Filter feedback" spellcheck="false" autocomplete="off" aria-label="Filter feedback"></label>`
    + `<span class="fe-dir-status" aria-live="polite"></span>`
    + `<button type="button" class="btn fe-fb-new" data-size="sm" data-variant="solid" title="File feedback (⇧F)">${UI_ICON.add}New</button>`;
  const title = root.querySelector(':scope > h1, :scope > h2');
  if (title && !root.querySelector('h3')?.compareDocumentPosition(title)) title.after(bar);
  else if (title) title.after(bar); else root.prepend(bar);
  const q = bar.querySelector('input')!, status = bar.querySelector<HTMLElement>('.fe-dir-status')!;
  q.value = words;
  // The same form as the bug button's box, under the bar; the words, pictures and picks are shared with it.
  const mountForm = () => {
    root.querySelector('.fe-fb-form')?.remove();
    if (!form.open) return;
    const f = feedbackForm({ escCloses: true, close: () => { form.open = false; mountForm(); } });
    if (!f) { form.open = false; return; }
    f.el.classList.add('fe-fb-form', 'card');
    bar.after(f.el);
    const ta = f.el.querySelector('textarea')!;
    const track = () => { form.caret = ta.selectionStart; };
    for (const ev of ['input', 'keyup', 'click', 'select']) ta.addEventListener(ev, track);
    ta.addEventListener('focus', () => { form.focused = true; });
    // A box drawn again is taken off the page, which blurs it; only a blur that leaves it on the page is the owner's.
    ta.addEventListener('blur', () => setTimeout(() => { if (ta.isConnected) form.focused = false; }));
    if (form.focused) { f.focus(); ta.setSelectionRange(form.caret || ta.value.length, form.caret || ta.value.length); }
  };
  showForm = mountForm;
  onInlineForm(() => { form.open = form.focused = true; mountForm(); });
  if (takeCarried()) { form.open = form.focused = true; form.caret = 0; }
  mountForm();

  const paint = () => {
    const w = words.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    for (const [it, li] of els) {
      const hit = (!shown.size || shown.has(it.state)) && w.every(x => `${it.topic} ${li.textContent}`.toLowerCase().includes(x));
      li.hidden = !hit;
      if (hit) n++;
    }
    // A list, a topic or a day with nothing left to show steps aside.
    const empty = (x: Element) => { const own = x.querySelectorAll<HTMLElement>('.fe-fb'); return own.length > 0 && [...own].every(l => l.hidden); };
    root.querySelectorAll<HTMLElement>('.fe-fb-list, .fe-fb-topic').forEach(x => { x.hidden = empty(x); });
    for (const h of root.querySelectorAll<HTMLElement>(':scope > h3')) {
      const held: HTMLElement[] = [];
      for (let x = h.nextElementSibling; x && !/^H[1-3]$/.test(x.tagName); x = x.nextElementSibling) if (x.querySelector('.fe-fb')) held.push(x as HTMLElement);
      h.hidden = held.length > 0 && held.every(x => x.hidden);
    }
    bar.querySelectorAll<HTMLElement>('.fe-dv-chip').forEach(c => c.setAttribute('aria-pressed', String([...shown].some(s => TONE[s] === c.dataset.state))));
    status.textContent = shown.size || w.length ? `${n} of ${items.length}` : `${count('done')} of ${items.length} done`;
  };
  bar.addEventListener('click', e => {
    const c = (e.target as Element).closest<HTMLElement>('.fe-dv-chip');
    if (c) { const s = ORDER.find(x => TONE[x] === c.dataset.state)!; if (shown.has(s)) shown.delete(s); else shown.add(s); paint(); }
    else if ((e.target as Element).closest('.fe-fb-new')) { form.open = !form.open; form.focused = form.open; showForm(); }
  });
  q.addEventListener('input', () => { words = q.value; paint(); });
  onKeys(q, e => { if (e.key === 'Escape' && q.value) { e.stopPropagation(); q.value = words = ''; paint(); } });
  paint();
  return true;
}

export const feedbackView: DocView = {
  id: 'feedback',
  on: 'file',
  claims: (path, _names, text = '') => bfbKey(text, 'bfb-view') === 'feedback' || isFeedbackFile(path),
  mount({ root, toast }) {
    const doc = pageDoc();
    if (root.dataset.docview || !doc) return true;
    if (!dressFeedback(root, doc.text())) return false;
    markDocView(root, 'feedback');
    wireMedia(root, toast);
    return true;
  },
};
