// The feedback doc as the list it is: each item with a box the owner ticks, a
// colour for whose turn it is (to check, open, done), the latest answer under
// it and older ones folded, and done items shut to one line. A pinned bar counts
// the states, filters, and files something new. The Markdown stays as written;
// a tick is the only thing the view writes.
import type { DocView } from './docview';
import { markDocView } from './docview';
import { chipBarHtml } from './docview-status';
import { wireMedia } from './docview-media';
import { UI_ICON } from './control-icons';
import { bfbKey, pageDoc } from './page-doc';
import { readFeedback, setDone, type FeedbackItem } from './feedback-model';
import { openFeedback, isFeedbackFile } from './feedback-file';

type State = FeedbackItem['state'];
// The shared state colours: what waits on the owner, what waits on an agent, what is finished.
const TONE: Record<State, string> = { check: 'needs', open: 'waiting', done: 'done' };
const LABEL: Record<State, string> = { check: 'to check', open: 'open', done: 'done' };
const ORDER: State[] = ['check', 'open', 'done'];

// Kept while the page stays open, since every save draws the doc again.
const shown = new Set<State>();
let words = '';
const opened = new Set<string>();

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

function dress(li: HTMLLIElement, item: FeedbackItem): void {
  li.classList.add('fe-fb');
  li.classList.remove('fe-task');
  li.querySelector(':scope > input[type="checkbox"]')?.remove();
  li.dataset.state = TONE[item.state];
  li.dataset.turn = item.state;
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

  // Answers: the newest stays, the rest fold behind one button.
  const replies = [...li.querySelectorAll<HTMLLIElement>(':scope > ul > li')].filter(x => /^[a-z][\w-]* \d{4}-\d{2}-\d{2}:/.test(x.textContent!.trim()));
  replies.forEach((r, i) => {
    r.classList.add('fe-fb-reply');
    const walker = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
    const first = walker.nextNode() as Text | null;
    const sig = first && /^\s*[a-z][\w-]* \d{4}-\d{2}-\d{2}:/.exec(first.data);
    if (first && sig) {
      const rest = first.splitText(sig[0].length);
      const s = document.createElement('span');
      s.className = 'fe-fb-sig';
      s.textContent = first.data;
      first.replaceWith(s);
      rest.before('');
    }
    if (i < replies.length - 1) r.classList.add('old');
  });
  if (replies.length > 1) {
    const n = replies.length - 1;
    const more = iconButton('fe-fb-more', UI_ICON.chevronDown, `${n} earlier answer${n > 1 ? 's' : ''}`);
    more.dataset.n = `${n} earlier`;
    more.setAttribute('aria-expanded', 'false');
    more.addEventListener('click', e => { e.stopPropagation(); more.setAttribute('aria-expanded', String(li.toggleAttribute('data-all'))); });
    replies[0].before(more);
  }
  if (item.done) {
    const key = `${item.day}\n${item.text}`;
    const fold = iconButton('fe-fb-fold', UI_ICON.chevronDown, 'Show all of it');
    const paint = () => { const on = opened.has(key); li.toggleAttribute('data-open', on); fold.setAttribute('aria-expanded', String(on)); fold.title = on ? 'Fold it' : 'Show all of it'; };
    fold.addEventListener('click', () => { if (opened.has(key)) opened.delete(key); else opened.add(key); paint(); });
    li.append(fold);
    paint();
  }
}

export function dressFeedback(root: HTMLElement, text: string): boolean {
  const items = readFeedback(text);
  const els = elementsOf(root, items);
  if (items.length && !els.size) return false;
  for (const [it, li] of els) dress(li, it);

  const count = (s: State) => items.filter(i => i.state === s).length;
  const bar = document.createElement('div');
  bar.className = 'fe-dir-sum fe-fb-bar';
  bar.innerHTML = `<div class="fe-dir-chips">${chipBarHtml(ORDER.map(s => ({ state: TONE[s], n: count(s), label: LABEL[s] })))}</div>`
    + `<label class="fe-dir-q" title="Only items holding these words"><input type="search" placeholder="Filter" spellcheck="false" autocomplete="off" aria-label="Filter feedback"></label>`
    + `<span class="fe-dir-status" aria-live="polite"></span>`
    + `<button type="button" class="btn fe-fb-new" data-size="sm" data-variant="solid" title="File feedback (⇧F)">${UI_ICON.add}New</button>`;
  const title = root.querySelector(':scope > h1, :scope > h2');
  if (title && !root.querySelector('h3')?.compareDocumentPosition(title)) title.after(bar);
  else if (title) title.after(bar); else root.prepend(bar);
  const q = bar.querySelector('input')!, status = bar.querySelector<HTMLElement>('.fe-dir-status')!;
  q.value = words;

  const paint = () => {
    const w = words.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    for (const [it, li] of els) {
      const hit = (!shown.size || shown.has(it.state)) && w.every(x => li.textContent!.toLowerCase().includes(x));
      li.hidden = !hit;
      if (hit) n++;
    }
    // A day with nothing left to show steps aside with its heading.
    for (const h of root.querySelectorAll<HTMLElement>(':scope > h3')) {
      const lists: HTMLElement[] = [];
      for (let x = h.nextElementSibling; x && !/^H[1-3]$/.test(x.tagName); x = x.nextElementSibling) if (x instanceof HTMLUListElement) lists.push(x);
      const own = lists.flatMap(l => [...l.children] as HTMLElement[]).filter(l => l.classList.contains('fe-fb'));
      h.hidden = own.length > 0 && own.every(l => l.hidden);
    }
    bar.querySelectorAll<HTMLElement>('.fe-dv-chip').forEach(c => c.setAttribute('aria-pressed', String([...shown].some(s => TONE[s] === c.dataset.state))));
    status.textContent = shown.size || w.length ? `${n} of ${items.length}` : `${count('done')} of ${items.length} done`;
  };
  bar.addEventListener('click', e => {
    const c = (e.target as Element).closest<HTMLElement>('.fe-dv-chip');
    if (c) { const s = ORDER.find(x => TONE[x] === c.dataset.state)!; if (shown.has(s)) shown.delete(s); else shown.add(s); paint(); }
    else if ((e.target as Element).closest('.fe-fb-new')) openFeedback((e.target as Element).closest<HTMLElement>('.fe-fb-new')!);
  });
  q.addEventListener('input', () => { words = q.value; paint(); });
  q.addEventListener('keydown', e => { if (e.key === 'Escape' && q.value) { e.stopPropagation(); q.value = words = ''; paint(); } });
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
