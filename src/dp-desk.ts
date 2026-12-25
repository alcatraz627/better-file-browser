// A decision page on a phone, both ways of reading it. It opens as one list of
// questions with large answers and Submit in reach. A picture, a note or a
// question's words open that question by itself, with its pictures, options and
// notes all in reach at once; there, looking at an option is not choosing it.
// Everything here presses the page's own controls and follows them, so what is
// saved, counted and sent is what the page already does.
import { UI_ICON } from './control-icons';
import { deskStageHtml, wireDeskStage } from './dp-desk-stage';
import { mountList } from './dp-desk-list';
import { nameOf, notesHtml, wireNotes, type NoteHome } from './dp-desk-notes';
import { askYesNo } from './ask-yes-no';
import { draftedState, type DpConfig, type DpState } from './dp-form';
import { choiceParts } from './docview-card';
import { backCloses, mayCover } from './back-steps';
import { stepOut } from './nav';
import { PHONE } from './screen-fit';
import { esc } from './utils';

export interface DeskParts {
  state(): DpState;
  flag(id: string): 'changed' | 'noted' | null;
  /** Say what was done, with a way to take it back. */
  undo(said: string, run: () => void): void;
  /** Make a card the page's current one. */
  go(id: string): void;
  /** Keep pictures for a note, and give back a link to each. */
  keep(id: string | null, files: File[]): Promise<string[]>;
}
export interface Desk { follow(id: string): void; sync(): void; set(on: boolean): void; /** Ask, then send; false when this is not a phone. */ send(): boolean }

const btn = (act: string, icon: string, title: string) => `<button type="button" class="btn" data-icon data-desk="${act}" title="${title}" aria-label="${title}">${icon}</button>`;
const topHtml = (ids: string[]) => `<nav class="fe-desk-top fe-desk-row" aria-label="Questions">${btn('home', UI_ICON.list, 'Every question')}<span class="fe-desk-tabs">${ids.map(id => `<button type="button" class="btn" data-go="${esc(id)}">${esc(id)}</button>`).join('')}</span></nav>`;
const footHtml = (notes: boolean) => `<footer class="fe-desk-foot">
    <div class="fe-desk-opts" role="group" aria-label="Options"></div>
    <p class="fe-desk-say"></p>
    ${notes ? notesHtml() : ''}
    <div class="fe-desk-bar fe-desk-row">${notes ? `<button type="button" class="btn fe-desk-note" data-variant="shade" data-desk="note">${UI_ICON.comment}<span></span></button>` : '<span class="fe-desk-note"></span>'}
      <button type="button" class="btn fe-desk-choose" data-variant="outline" data-desk="choose" hidden></button><button type="button" class="btn" data-variant="solid" data-desk="next"></button></div>
  </footer>`;

export function mountDesk(cfg: DpConfig, box: HTMLElement, p: DeskParts): Desk {
  const layout = box.querySelector<HTMLElement>('.fe-dp-layout')!, cards = [...box.querySelectorAll<HTMLElement>('.fe-dp-card')];
  const ids = cards.map(c => c.dataset.id!), notesOn = cfg.notes !== false;
  layout.insertAdjacentHTML('beforebegin', topHtml(ids));
  layout.insertAdjacentHTML('afterend', deskStageHtml() + footHtml(notesOn));
  const q = <T extends HTMLElement>(s: string) => box.querySelector<T>(s)!;
  const submit = q<HTMLButtonElement>('#fe-dp-submit');
  let at = '', look = '', on = false, optionPics = false, listTop = 0, tabs: { code: string; label: string; rec: boolean }[] = [];

  const drafts = draftedState(cfg).notes;
  let shown = 0;   // when the view last changed; Submit comes up where Next was, and a tap meant for Next must not send

  const card = () => cards.find(c => c.dataset.id === at);
  const decision = () => cfg.decisions?.find(d => d.id === at);
  const section = () => cfg.sections?.find(s => s.id === at);
  const stage = wireDeskStage(box, () => box.closest<HTMLElement>('[data-theme]')?.dataset.theme === 'light' ? 'light' : 'dark', () => { if (!notes?.open()) full(); }, by => past(by), t => list?.tone(t));
  let list: ReturnType<typeof mountList> | null = null;   // built the first time this is a phone
  const homeOf = (id: string | null, ta: HTMLTextAreaElement | null | undefined): NoteHome | null => ta ? { id, box: ta, draft: (id && drafts[id]) || '', names: id === null ? [] : decision()?.options.map(o => nameOf(o.label)) ?? [] } : null;
  const notes = notesOn ? wireNotes({
    root: box, base: new URL('.', cards[0]?.querySelector('img')?.src ?? location.href).href,
    question: () => at ? homeOf(at, card()?.querySelector<HTMLTextAreaElement>('textarea[data-note]')) : null,
    page: () => homeOf(null, box.querySelector<HTMLTextAreaElement>('#fe-dp-endnotes')),
    lookAt: name => { const t = tabs.find(x => x.code && nameOf(x.label) === name); if (t) { look = t.code; stage.look(look); paint(); } },
    keep: p.keep, undo: p.undo, changed: () => paint(),
  }) : null;

  const paintOptions = () => {
    const picked = p.state().picks[at], opts = q('.fe-desk-opts'), say = q('.fe-desk-say'), choose = q<HTMLButtonElement>('.fe-desk-choose'), x = section();
    opts.hidden = !(tabs.length || x);
    say.hidden = !tabs.length;
    choose.hidden = !tabs.length || !look;
    if (x) opts.innerHTML = [true, false].map(v => `<button type="button" class="btn" data-variant="outline" data-agree="${v}" aria-pressed="${(p.state().agree[at] !== false) === v}">${v ? UI_ICON.check : UI_ICON.close}<span>${v ? 'Agree' : 'Disagree'}</span></button>`).join('');
    if (!tabs.length) return;
    opts.innerHTML = tabs.map((t, i) => `<button type="button" class="btn" data-variant="outline" data-look="${esc(t.code)}" aria-pressed="${t.code === look}">${t.code && t.code === picked ? UI_ICON.circleCheck : t.code ? `<kbd class="fe-dp-num">${i + (tabs[0].code ? 1 : 0)}</kbd>` : ''}<span>${esc(nameOf(t.label))}</span></button>`).join('');
    const open = opts.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (open) opts.scrollLeft = open.offsetLeft - (opts.clientWidth - open.offsetWidth) / 2;
    const t = tabs.find(y => y.code === look)!, parts = choiceParts(t.label), why = decision()?.options.find(o => o.code === look)?.why ?? '';
    say.innerHTML = `${esc([parts.rest || parts.key, why].filter(Boolean).join('. '))}${t.rec ? ' <span class="badge" data-size="sm" data-tone="quiet">Recommended</span>' : ''}`;
    choose.innerHTML = look === picked ? `${UI_ICON.check}<span>Chosen</span>` : `<span>Choose ${esc(nameOf(t.label))}</span>`;
    choose.setAttribute('aria-pressed', String(look === picked));
  };
  function paint(): void {
    if (!on) return;
    list?.paint(p.state().picks);
    box.querySelectorAll<HTMLElement>('.fe-desk-tabs [data-go]').forEach(b => {
      const flag = p.flag(b.dataset.go!), here = b.dataset.go === at;
      b.setAttribute('aria-current', String(here)); b.classList.toggle('on', here);
      if (flag) b.dataset.flag = flag; else delete b.dataset.flag;
    });
    if (at) paintOptions(); else q('.fe-desk-opts').hidden = q('.fe-desk-say').hidden = q('.fe-desk-choose').hidden = true;
    const n = notes?.count() ?? 0, pill = box.querySelector('.fe-desk-note > span'), next = q<HTMLButtonElement>('[data-desk="next"]');
    if (pill) pill.textContent = n ? `${n} note${n === 1 ? '' : 's'}` : at ? 'Note' : 'Page note';
    const last = at === ids[ids.length - 1];
    next.innerHTML = at ? `${last ? 'All' : 'Next'}${UI_ICON.next}` : UI_ICON.send + esc(submit.textContent!.trim());
    next.disabled = !at && submit.disabled;
  }
  const show = (id: string) => {
    if (notes?.open() && id !== at) notes.settle();
    const fresh = id !== at || box.dataset.desk !== (id ? 'card' : 'home');
    if (!at && on) listTop = layout.scrollTop;
    at = id;
    box.dataset.desk = id ? 'card' : 'home';
    if (fresh) {
      shown = Date.now();
      delete box.dataset.full;
      const d = decision(), with_ = stage.load(id ? card()! : null);
      box.toggleAttribute('data-pics', with_.length > 0);
      optionPics = with_.some(Boolean);
      tabs = d && with_.length ? [...card()!.querySelectorAll<HTMLElement>('.fe-dp-opt')].map(o => ({ code: o.dataset.code!, label: o.dataset.mediaName!, rec: 'mediaRec' in o.dataset })) : [];
      if (tabs.length && with_.includes('') && with_.length > 1) tabs.unshift({ code: '', label: 'Now', rec: false });
      look = tabs.length ? p.state().picks[id] ?? tabs[0].code : '';
      stage.look(look);
      layout.scrollTop = id ? 0 : listTop;
    }
    paint(); notes?.sync();
    box.querySelector('.fe-desk-tabs [aria-current="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  };
  const open = (id: string) => { show(id); p.go(id); mayCover(); };
  // Writing keeps the picture at its full width above the box, since the keyboard leaves too little height for all of it.
  const fill = () => stage.fill(box.hasAttribute('data-noting') || (box.dataset.full !== undefined && innerHeight > innerWidth));
  const note = (open: boolean) => { notes?.show(open); box.toggleAttribute('data-noting', open); delete box.dataset.full; fill(); paint(); };
  const full = () => { if (box.dataset.full === undefined) { if (notes?.open()) note(false); box.dataset.full = ''; } else delete box.dataset.full; fill(); };

  /** A swipe past the last picture goes on to the next option, and after the last option to the next question. */
  const past = (by: 1 | -1) => {
    // Pictures of the question itself say nothing about its options, so a swipe leaves those alone.
    const t = optionPics ? tabs[tabs.findIndex(x => x.code === look) + by] : undefined, q = ids[ids.indexOf(at) + by];
    if (t) { look = t.code; stage.look(look, by > 0 ? 'first' : 'last'); paint(); notes?.sync(); } else if (q && !notes?.open()) open(q);
  };
  // Back is heard a moment later, so a second tap before then must not step out of the page.
  let leaving = false;
  const home = () => { if (leaving) return; leaving = true; if (notes?.open()) note(false); delete box.dataset.full; stage.whole(); stepOut(); };
  // Back comes out of what is on top first: the notes, a picture looked at closely, one that fills the page, the question.
  backCloses([
    { over: 18, open: () => on && !!at && stage.close(), close: () => stage.whole() },
    { over: 17, open: () => on && box.dataset.full !== undefined, close: () => full() },
    { over: 19, open: () => on && !!at && !!notes?.open(), close: () => note(false) },
    { over: 16, open: () => on && !!at, close: () => { leaving = false; show(''); } },
  ], () => matchMedia(PHONE).matches);

  const send = async () => {
    if (Date.now() - shown < 700) return;
    // Sending again asks on its own.
    if (!submit.hasAttribute('data-again')) {
      const s = p.state(), n = Object.entries(s.notes).filter(([id, t]) => t.trim() && t !== drafts[id]).length + (s.endNotes.trim() ? 1 : 0);
      const picks = (cfg.decisions ?? []).map(d => `${d.id} ${nameOf(d.options.find(o => o.code === s.picks[d.id])?.label ?? 'None')}`);
      const said = [...picks, n ? `${n} note${n === 1 ? '' : 's'}` : ''].filter(Boolean).join(', ');
      if (!(await askYesNo({ title: 'Submit?', note: said, yes: 'Submit', icon: UI_ICON.send }))) return;
    }
    layout.scrollTop = 0;   // what was sent, and to whom, is said there
    submit.click();
  };

  // In the list, a picture, the note button and the question itself open that question; its answers still answer.
  box.addEventListener('click', e => {
    const t = e.target as HTMLElement, c = t.closest<HTMLElement>('.fe-dp-card');
    if (!on || at || !c) return;
    // A tile that is mostly off the edge comes into view first; nobody can mean to open or choose what they cannot read.
    const tile = t.closest<HTMLElement>('.fe-desk-tile'), r = tile?.getBoundingClientRect();
    if (tile && r && Math.min(r.right, innerWidth) - Math.max(r.left, 0) < r.width * .6) { e.preventDefault(); e.stopPropagation(); tile.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' }); return; }
    const noted = t.closest('.fe-dp-addnote'), picture = t.closest<HTMLElement>('.fe-dv-media,[data-thumb],[data-thumb-of]');
    if (!noted && !picture && !t.closest('.fe-dp-q')) return;
    e.preventDefault(); e.stopPropagation();
    open(c.dataset.id!);
    const of = picture?.dataset.thumb ?? picture?.dataset.thumbOf ?? picture?.closest<HTMLElement>('[data-media-choice]')?.dataset.mediaChoice;
    if (of !== undefined) { if (tabs.length) look = of; stage.look(of, picture?.dataset.screen); paint(); }
    if (noted) note(true);
  }, true);
  box.addEventListener('click', e => {
    if (!on) return;
    const t = e.target as HTMLElement, to = t.closest<HTMLElement>('[data-go]')?.dataset.go, eye = t.closest<HTMLElement>('[data-look]'), ok = t.closest<HTMLElement>('[data-agree]');
    const act = t.closest<HTMLElement>('[data-desk]:not(#fe-dp)')?.dataset.desk;
    if (to) open(to);
    else if (eye) { look = eye.dataset.look!; stage.look(look); paint(); notes?.sync(); }
    else if (ok) { const sw = card()?.querySelector<HTMLInputElement>('.fe-dp-agree-sw'); if (sw && String(sw.checked) !== ok.dataset.agree) sw.click(); }
    else if (act === 'full') full();
    else if (act === 'home') home();
    else if (act === 'note') note(!notes?.open());
    else if (act === 'choose') card()?.querySelector<HTMLInputElement>(`.fe-dp-opt[data-code="${CSS.escape(look)}"] input`)?.click();
    else if (act === 'next') {
      if (notes?.open()) note(false);
      if (!at) void send(); else if (at === ids[ids.length - 1]) home(); else open(ids[ids.indexOf(at) + 1]);
    }
  });
  // A phone on its side has the width for the question beside its pictures.
  const wide = matchMedia('(max-height:500px) and (orientation:landscape)'), turn = () => box.toggleAttribute('data-aside', wide.matches);
  wide.addEventListener('change', () => { turn(); fill(); });
  turn();
  new MutationObserver(paint).observe(submit, { childList: true, attributes: true, attributeFilter: ['disabled'] });
  return {
    // In the list, touching a card only marks it.
    follow: id => { if (on && at && id !== at) show(id); },
    sync: () => { if (on) { paint(); notes?.sync(); } },
    send: () => { if (on) void send(); return on; },
    set(v) {
      if (v === on) return;
      on = v;
      if (v) list ??= mountList(box, cfg);
      if (v) show(''); else { if (notes?.open()) note(false); at = ''; box.removeAttribute('data-pics'); delete box.dataset.desk; delete box.dataset.full; }
    },
  };
}
