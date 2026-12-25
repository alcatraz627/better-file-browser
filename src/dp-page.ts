// A decision page: a folder whose config.json lists decisions or sections
// shows as the page an agent asked the owner to answer, in bfb's own shell,
// instead of as a file listing. It is one of the doc views (docview.ts):
// pictures, folding prose, the meter and the rail of items come from the
// shared kit. gcc owns the answer itself; this module only draws the page
// (docs: ~/.claude/features/decision-pages.md).
import { askYesNo } from './ask-yes-no';
import { esc, whenText } from './utils';
import { copyWithCheck } from './copy-done';
import { UI_ICON, GLYPH } from './control-icons';
import { renderMarkdown, homeInFull } from './markdown';
import { jsonPref, flagPref, textPref } from './storage';
import { dpIo } from './dp-io';
import { bind, runCommand } from './commands';
import { bodyHtml, sectionGroup } from './dp-cards';
import { restoreState, draftedState, flagOf, pick, progress, stateKey, parseDpConfig, type DpState, type DpConfig, type DpOrigin } from './dp-form';
import { ago } from './dp-lens';
import type { DocView, DocViewCtx } from './docview';
import { wireMedia, unzoomAll, showMarks } from './docview-media';
import { wireStages } from './docview-stage';
import { clampHtml, wireClamps } from './docview-clamp';
import { meterHtml } from './docview-status';
import { outlineHtml, updateOutline, followOutline, type OutlineItem } from './docview-outline';
import { wireLook } from './dp-look';
import { mountDesk } from './dp-desk';
import type { Toast } from './toast';
import { PHONE } from './screen-fit';
import { captureGroup } from './dp-capture-cards';
import { wireNotePictures } from './dp-note-pictures';
import { wireCaptures } from './dp-captures';
import { saidHtml, speakBtnHtml, wireSpeak } from './dp-speak';
import { answerBarHtml, answerPanelHtml, askToSend, sentHtml, wireAnswer } from './dp-answer';

const itemsWord = (n: number) => `${n} ${n === 1 ? 'item' : 'items'}`;

/**
 * Where a page came from, as the short facts of one line under its title:
 * project, session, goal, milestone, card, then how long ago it was asked.
 * The topic and a board are drawn apart, as a badge and a link; a card on a
 * board rides in that link, so it is only a fact here when there is no board.
 */
export function originFacts(o: DpOrigin | undefined, now = Date.now()): { label: string; value: string; copy: string; title?: string; copyName?: string }[] {
  if (!o) return [];
  const rows: [string, string | undefined, string][] = [['Project', o.project, ''], ['Session', o.session, ''], ['Goal', o.goal, 'goal '], ['Row', o.goal && o.row ? String(o.row).replace(/^#/, '') : undefined, '#'], ['Milestone', o.milestone, ''], ['Card', o.board ? undefined : o.card, 'card ']];
  const out: { label: string; value: string; copy: string; title?: string; copyName?: string }[] = rows.filter((r): r is [string, string, string] => !!r[1]).map(([label, v, lead]) => ({ label, value: lead + v, copy: v }));
  if (o.created) {
    const at = Date.parse(o.created);
    if (Number.isNaN(at)) out.push({ label: 'Asked', value: `asked ${o.created}`, copy: o.created });
    else {
      const a = ago(at / 1000, now / 1000);
      out.push({ label: 'Asked', value: a === 'just now' ? 'asked just now' : `asked ${a} ago`, copy: o.created, title: `Asked ${whenText(at)}`, copyName: 'the exact time' });
    }
  }
  return out;
}

/** The board, or the card on it, that the page rules on, as a link into gcc's board view. */
function boardLinkHtml(o: DpOrigin | undefined): string {
  const server = dpIo().server;
  if (!o?.board || server === null) return '';
  const href = `${server}/b/${encodeURIComponent(o.board)}${o.card ? `?card=${encodeURIComponent(o.card)}` : ''}`;
  return `<a class="chip fe-dp-olink" data-size="sm" data-fill href="${esc(href)}" target="_blank" rel="noopener" title="${o.card ? 'The card this page rules on' : 'The board this page belongs to'}">${GLYPH.column}<span>${esc(o.card || o.board)}</span></a>`;
}

function headHtml(cfg: DpConfig, base: string): string {
  const d = cfg.decisions?.length ?? 0, s = cfg.sections?.length ?? 0, c = cfg.captures?.length ?? 0;
  const count = [c ? `${c} to fill in` : '', d ? `${d} decision${d === 1 ? '' : 's'}` : '', s ? `${s} to review` : ''].filter(Boolean).join(', ');
  const topic = cfg.origin?.topic;
  return `<header class="fe-dp-head">
      <div class="fe-dp-titlebar">
        <h1 class="fe-dp-title">${esc(cfg.title || 'Decisions')}</h1>
        <button type="button" id="fe-dp-files" class="btn" data-variant="outline" data-size="sm" data-tone="accent" data-docview-files title="Show the files in this folder">${UI_ICON.list}Files</button>
      </div>
      ${topic ? `<p class="fe-dp-topicline"><span class="fe-dp-topic" title="Topic">${esc(topic)}</span></p>` : ''}
      <p class="fe-dp-origin">${boardLinkHtml(cfg.origin)}${originFacts(cfg.origin).map(f => `<button type="button" class="fe-dp-fact" data-fact="${esc(f.label.toLowerCase())}" data-copy="${esc(f.copy)}"${f.copyName ? ` data-copy-name="${esc(f.copyName)}"` : ''} title="${esc(`${f.title ?? f.label}. Click to copy ${f.copyName ?? f.copy}`)}">${esc(f.value)}</button>`).join('')}<span class="fe-dp-count">${esc(count)}</span></p>
      ${cfg.intro ? `<div class="fe-dp-intro">${clampHtml(renderMarkdown(homeInFull(cfg.intro), base), 6)}</div>` : ''}
    </header>
    ${sentHtml()}
    <div class="bar fe-dp-bar" id="fe-dp-bar">
      <span id="fe-dp-meter"></span>
      <span class="fe-dp-progress" id="fe-dp-progress" aria-live="polite"></span>
      <span class="fe-dp-bar-tools"><button type="button" class="btn" data-icon id="fe-dp-one" aria-label="One by one" aria-pressed="false" title="One card at a time">${UI_ICON.docTabs}</button>
      ${cfg.notes !== false ? `<button type="button" class="btn" data-icon id="fe-dp-notes" aria-label="Notes" aria-pressed="false" title="Show a note field on every card">${UI_ICON.notes}</button>` : ''}
      <button type="button" class="btn" data-icon id="fe-dp-look" aria-label="Size" title="Picture and text size">${UI_ICON.size}</button>
      <button type="button" class="btn" data-icon id="fe-dp-marks" aria-label="Marks" aria-pressed="true" title="Show or hide the marks on every picture" hidden>${UI_ICON.tag}</button>
      <button type="button" class="btn" data-icon id="fe-dp-flagged" aria-label="Flagged" aria-pressed="false" title="Only cards you changed or noted">${UI_ICON.pin}</button>
      <button type="button" class="btn" data-icon id="fe-dp-reset" aria-label="Reset" title="Put every answer back as drafted">${UI_ICON.reset}</button></span>
      <span class="fe-dp-bar-gap"></span>${speakBtnHtml()}${answerBarHtml()}
    </div>
    ${saidHtml()}
    ${answerPanelHtml()}`;
}

/** The rail's rows: every decision and item under its group, before any answer is drawn. */
function outlineItems(cfg: DpConfig): OutlineItem[] {
  return [
    ...(cfg.captures ?? []).map(c => ({ id: c.id, label: c.title || c.id, group: captureGroup(c), quietId: true })),
    ...(cfg.decisions ?? []).map(d => ({ id: d.id, label: d.question, group: 'Decisions' })),
    ...(cfg.sections ?? []).map(x => ({ id: x.id, label: x.title || x.id, group: sectionGroup(x) })),
  ];
}

/** slug: the page's name in gcc's registry when the caller knows it; otherwise read from a registry path. */
export interface DpCtx extends DocViewCtx { slug?: string }

/** The decision-page view: claims a folder holding a config.json and mounts when that config lists decisions or sections. */
export const decisionPageView: DocView<DpCtx> = {
  id: 'decision-page',
  on: 'folder',
  claims: (_p, names) => names.includes('config.json'),
  async mount({ root: box, base, path, toast, slug: given }) {
    let cfg: DpConfig | null = null;
    try { cfg = parseDpConfig(await dpIo().text(base + 'config.json')); } catch { cfg = null; }
    if (!cfg) return false;
    // Opening a page that lives in gcc's registry tells gcc it was seen (gcc
    // keeps the first time); a failure leaves the lens's "not opened yet" dot.
    const slug = given ?? path.match(/\/decision-pages\/([^/]+)\/$/)?.[1];
    if (slug) dpIo().dp('seen', slug).catch(() => {});

    box.innerHTML = `<div class="fe-dp-layout">
        <div class="fe-dp-col">${headHtml(cfg, base)}<div id="fe-dp-body">${bodyHtml(cfg, base)}</div></div>
        <aside class="fe-dp-side">
          <button type="button" class="btn fe-dp-step" data-size="sm" id="fe-dp-prev" title="Previous card">${UI_ICON.prev}Back</button>
          ${outlineHtml(outlineItems(cfg), 'On this page')}
          <span class="fe-dp-step" id="fe-dp-at" aria-live="polite"></span>
          <button type="button" class="btn fe-dp-step" data-size="sm" data-variant="outline" id="fe-dp-next" title="Next card"><span>Next</span>${UI_ICON.next}</button>
        </aside>
      </div>`;
    if (cfg.accent) box.style.setProperty('--ac', cfg.accent);
    wireAnswers(cfg, box, slug, base, path, toast);
    wireMedia(box, toast);
    wireLook(box, stateKey(cfg).replace('bfb-dp-answers:', ''));
    wireClamps(box);
    // A fact under the title copies its bare value: the project path, the session, the goal id.
    box.querySelector('.fe-dp-origin')?.addEventListener('click', e => {
      const f = (e.target as HTMLElement).closest<HTMLElement>('.fe-dp-fact');
      if (f) void copyWithCheck(f, f.dataset.copy!).then(ok => toast(ok ? `Copied ${f.dataset.copyName ?? f.dataset.copy}` : 'Copy failed'));
    });
    // Marks on every picture show or hide together, remembered across pages.
    const marksBtn = box.querySelector<HTMLElement>('#fe-dp-marks')!;
    if (box.querySelector('.fe-dv-media[data-marks]')) {
      const off = flagPref('bfb-dp-marks-off', false);
      const set = (on: boolean) => { showMarks(box, on); marksBtn.setAttribute('aria-pressed', String(on)); off.set(!on); };
      marksBtn.hidden = false;
      marksBtn.addEventListener('click', () => set(box.classList.contains('marks-off')));
      set(!off.get());
    }
    return true;
  },
};

/**
 * Make the cards answerable: picks, agrees and notes start as drafted or as
 * last saved, every change is saved at once and marks its card and its rail
 * row, and the page's keys act on the focused card. The answer panel, Copy and
 * Submit hear about every change (dp-answer.ts).
 */
function wireAnswers(cfg: DpConfig, box: HTMLElement, slug: string | undefined, base: string, path: string, toast: Toast): void {
  const key = stateKey(cfg);
  const saved = jsonPref<Partial<DpState> | null>(key, null, v => v === null || typeof v === 'object');
  const editedAt = jsonPref<number>(key.replace('bfb-dp-answers:', 'bfb-dp-edited:'), 0, v => typeof v === 'number');
  const folded = jsonPref<string[]>(key.replace('bfb-dp-answers:', 'bfb-dp-folded:'), [], Array.isArray);
  const notesOn = flagPref('bfb-dp-notes-on', false);
  const notesAllowed = cfg.notes !== false;
  let state = restoreState(cfg, saved.get());
  const draftsLeft = new Set<string>();
  const rail = box.querySelector<HTMLElement>('.fe-dv-outline')!;
  const cards = () => [...box.querySelectorAll<HTMLElement>('.fe-dp-card')];
  // The boxes to fill in keep their own state; nothing in them is ever a draft the page wrote.
  const answered = () => cards().filter(c => c.dataset.kind !== 'capture');
  const card = (id: string) => cards().find(c => c.dataset.id === id);

  const showNote = (c: HTMLElement, on: boolean) => {
    const wrap = c.querySelector<HTMLElement>('.fe-dp-note'), add = c.querySelector<HTMLElement>('.fe-dp-addnote');
    if (!wrap || !add) return;
    wrap.hidden = !on;
    add.setAttribute('aria-expanded', String(on));
  };
  const mark = (c: HTMLElement) => {
    const id = c.dataset.id!;
    const flag = flagOf(cfg, state, id);
    if (flag) c.dataset.flag = flag; else delete c.dataset.flag;
    const ta = c.querySelector<HTMLTextAreaElement>('textarea[data-note]');
    if (ta) c.classList.toggle('has-note', !!ta.value.trim());
    // The card numbers its options, so the rail says that number and not the code the answer uses.
    const pick = cfg.decisions?.find(d => d.id === id)?.options.findIndex(o => o.code === state.picks[id]) ?? -1;
    const value = c.dataset.kind === 'decision' ? (pick < 0 ? '' : String(pick + 1)) : state.agree[id] === false ? 'no' : '';
    updateOutline(rail, id, { state: flag ?? 'drafted', value });
  };
  const showNone = () => { box.querySelector<HTMLElement>('#fe-dp-none')!.hidden = !box.classList.contains('flagged-only') || cards().some(c => c.dataset.flag); };
  const tally = () => {
    const p = progress(cfg, state);
    const ids = answered().map(c => c.dataset.id!);
    const n = (f: string | null) => ids.filter(id => flagOf(cfg, state, id) === f).length;
    showNone();
    box.querySelector('#fe-dp-meter')!.innerHTML = meterHtml([
      { state: 'changed', n: n('changed'), label: 'changed' },
      { state: 'noted', n: n('noted'), label: 'noted' },
      { state: 'drafted', n: n(null), label: 'as drafted' },
    ], '', itemsWord(p.items));
    box.querySelector('#fe-dp-progress')!.textContent = p.asDrafted ? `${itemsWord(p.items)} · all as drafted` : `${itemsWord(p.items)} · ${p.flagged} flagged`;
  };
  // Draw the whole state onto the cards: used on load and after Reset.
  const paint = () => {
    for (const c of answered()) {
      const id = c.dataset.id!;
      if (c.dataset.kind === 'decision') for (const r of c.querySelectorAll<HTMLInputElement>('input[type="radio"]')) r.checked = r.value === state.picks[id];
      if (c.dataset.kind === 'decision') stages.choose(c, state.picks[id]);
      const sw = c.querySelector<HTMLInputElement>('.fe-dp-agree-sw');
      if (sw) { sw.checked = state.agree[id] !== false; c.classList.toggle('disagree', !sw.checked); }
      const ta = c.querySelector<HTMLTextAreaElement>('textarea[data-note]');
      if (ta) { ta.value = state.notes[id] ?? ''; showNote(c, notesOn.get() || !!ta.value.trim()); }
      mark(c);
    }
    const end = box.querySelector<HTMLTextAreaElement>('#fe-dp-endnotes');
    if (end) end.value = state.endNotes;
    pictures.paint();
    desk?.sync();
    box.querySelector('#fe-dp-notes')?.setAttribute('aria-pressed', String(notesOn.get()));
    tally();
    answer?.changed();
  };
  const save = () => { saved.set(state); editedAt.set(Date.now()); tally(); answer?.changed(); desk?.sync(); };
  let answer: ReturnType<typeof wireAnswer> | null = null, desk: ReturnType<typeof mountDesk> | null = null;

  // Folded groups stay folded across visits.
  const shut = new Set(folded.get());
  for (const g of box.querySelectorAll<HTMLDetailsElement>('.fe-dp-grp')) {
    if (shut.has(g.dataset.grp!)) g.open = false;
    g.addEventListener('toggle', () => {
      if (g.open) shut.delete(g.dataset.grp!); else shut.add(g.dataset.grp!);
      folded.set([...shut]);
    });
  }

  box.addEventListener('change', e => {
    const t = e.target as HTMLInputElement;
    const c = t.closest<HTMLElement>('.fe-dp-card');
    if (!c) return;
    if (t.type === 'radio') {
      const id = c.dataset.id!, ta = c.querySelector<HTMLTextAreaElement>('textarea[data-note]');
      pick(cfg, state, id, t.value, draftsLeft); stages.choose(c, t.value);
      if (ta && ta.value !== (state.notes[id] ?? '')) ta.value = state.notes[id] ?? '';
    }
    else if (t.classList.contains('fe-dp-agree-sw')) { state.agree[c.dataset.id!] = t.checked; c.classList.toggle('disagree', !t.checked); }
    else return;
    focusCard(c, false);
    mark(c); save();
  });
  box.addEventListener('input', e => {
    const t = e.target as HTMLTextAreaElement;
    if (t.id === 'fe-dp-endnotes') { state.endNotes = t.value; save(); return; }
    const c = t.closest<HTMLElement>('.fe-dp-card');
    if (!c || !t.dataset.note) return;
    state.notes[t.dataset.note] = t.value;
    mark(c); save();
  });
  box.addEventListener('click', e => {
    const t = e.target as HTMLElement;
    const add = t.closest<HTMLElement>('.fe-dp-addnote');
    const c = t.closest<HTMLElement>('.fe-dp-card');
    if (add && c) { toggleNote(c); return; }
    const raw = t.closest<HTMLElement>('.fe-dp-rawbtn');
    if (raw) {
      const box = raw.closest<HTMLElement>('.fe-dp-preview')!;
      box.dataset.view = box.dataset.view === 'raw' ? 'md' : 'raw';
      raw.setAttribute('aria-pressed', String(box.dataset.view === 'raw'));
    }
    // Clicking a card makes it the one the keys act on; a field keeps its own focus.
    if (c && !t.closest('input, textarea, a, button, label')) focusCard(c, false);
    else if (c) setCurrent(c);
  });

  let current: HTMLElement | null = null;
  let markRail = () => {};
  const setCurrent = (c: HTMLElement) => {
    if (current === c) return;
    current?.classList.remove('current');
    current = c; c.classList.add('current');
    paintStep();
    markRail();
    desk?.follow(c.dataset.id!);
  };
  const focusCard = (c: HTMLElement, scroll = true) => {
    setCurrent(c);
    c.focus({ preventScroll: true });
    // One at a time, the card has the page to itself and starts at its top.
    if (one()) { if (scroll) box.scrollTop = 0; return; }
    // A card taller than the page starts at its question, not its middle.
    if (scroll) c.scrollIntoView({ block: c.offsetHeight > box.clientHeight - 160 ? 'start' : 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const openNote = (c: HTMLElement) => {
    if (!notesAllowed) return;
    showNote(c, true);
    setCurrent(c);
    c.querySelector<HTMLTextAreaElement>('textarea[data-note]')?.focus();
  };
  // The note button opens the note and folds it again; what was typed stays, and the button stays lit.
  const toggleNote = (c: HTMLElement) => {
    const wrap = c.querySelector<HTMLElement>('.fe-dp-note');
    if (wrap && !wrap.hidden) showNote(c, false);
    else openNote(c);
  };
  // A rail row opens the card's group if it was folded, then goes to the card.
  const goTo = (id: string) => {
    const c = card(id);
    if (!c) return;
    const g = c.closest<HTMLDetailsElement>('details');
    if (g && !g.open) g.open = true;
    focusCard(c);
  };
  markRail = followOutline(rail, box, cards(), goTo, () => current, () => box.querySelector<HTMLElement>('.fe-dp-bar')?.offsetHeight ?? 0);
  // The cards the keys move through: the visible ones, skipping folded groups and, in Flagged, unflagged cards.
  const reachable = () => cards().filter(c => one() ? !box.classList.contains('flagged-only') || !!c.dataset.flag : c.offsetParent !== null);
  const step = (by: number) => {
    const list = reachable();
    if (!list.length) return;
    const at = current ? list.indexOf(current) : -1;
    focusCard(list[Math.max(0, Math.min(list.length - 1, at < 0 ? (by > 0 ? 0 : list.length - 1) : at + by))]);
  };
  // One card at a time: its pictures, its words and its options side by side, with nothing to scroll past.
  const one = () => box.classList.contains('one');
  const paintStep = () => {
    const list = reachable(), at = current ? list.indexOf(current) : -1;
    box.querySelector('#fe-dp-at')!.textContent = `${at + 1} of ${list.length}`;
    (box.querySelector('#fe-dp-prev') as HTMLButtonElement).disabled = at <= 0;
    (box.querySelector('#fe-dp-next') as HTMLButtonElement).disabled = at < 0 || at >= list.length - 1;
    // The last card carries the notes for Claude, which otherwise end the page.
    box.classList.toggle('at-end', at === list.length - 1);
  };
  const setOne = (on: boolean) => {
    if (on && !current) { const l = cards().filter(c => c.offsetParent !== null); if (l[0] ?? cards()[0]) setCurrent(l[0] ?? cards()[0]); }
    box.classList.toggle('one', on);
    const btn = box.querySelector<HTMLElement>('#fe-dp-one')!;
    btn.setAttribute('aria-pressed', String(on));
    btn.title = on ? 'Every card in a list' : 'One card at a time';
    const g = current?.closest<HTMLDetailsElement>('details');
    if (on && g && !g.open) g.open = true;
    paintStep();
    if (on) box.scrollTop = 0; else current?.scrollIntoView({ block: 'start' });
  };
  // A phone gets the page its own way (dp-desk.ts).
  const small = matchMedia(PHONE);
  const fitScreen = () => {
    if (small.matches) setOne(false);
    desk?.set(small.matches);
  };
  const onePref = textPref('bfb-dp-one-v1', 'auto');
  const toggleOne = () => {
    setOne(!one()); onePref.set(one() ? 'on' : 'off');
  };
  box.querySelector('#fe-dp-one')!.addEventListener('click', toggleOne);
  box.querySelector('#fe-dp-prev')!.addEventListener('click', () => step(-1));
  box.querySelector('#fe-dp-next')!.addEventListener('click', () => step(1));
  const stages = wireStages(box, box.closest<HTMLElement>('[data-theme]') ?? document.documentElement);
  const flaggedOnly = (on: boolean) => {
    box.classList.toggle('flagged-only', on);
    box.querySelector('#fe-dp-flagged')!.setAttribute('aria-pressed', String(on));
    showNone();
    if (one()) { const l = reachable(); if (l.length && !l.includes(current!)) focusCard(l[0]); }
    paintStep();
  };
  const allNotes = (on: boolean) => {
    if (!notesAllowed) return;
    notesOn.set(on);
    for (const c of cards()) showNote(c, on || !!c.querySelector<HTMLTextAreaElement>('textarea[data-note]')?.value.trim());
    box.querySelector('#fe-dp-notes')?.setAttribute('aria-pressed', String(on));
  };
  box.querySelector('#fe-dp-notes')?.addEventListener('click', () => allNotes(!notesOn.get()));
  box.querySelector('#fe-dp-flagged')!.addEventListener('click', () => flaggedOnly(!box.classList.contains('flagged-only')));
  box.querySelector('#fe-dp-none [data-a="clear"]')!.addEventListener('click', () => flaggedOnly(false));
  box.querySelector('#fe-dp-reset')!.addEventListener('click', async () => {
    if (!(await askYesNo({ title: 'Clear answers?', note: 'Your picks and notes go back to the draft.', yes: 'Clear answers', icon: UI_ICON.reset, danger: true }))) return;
    state = draftedState(cfg);
    saved.set(null);
    editedAt.set(Date.now());
    paint();
  });
  const pictures = wireNotePictures(cfg, box, { path, slug, base }, c => { showNote(c, true); setCurrent(c); }, toast);
  const captures = wireCaptures(cfg, box, { path, slug, base }, () => answer?.changed());
  answer = wireAnswer(cfg, box, slug, base, {
    state: () => state,
    // The sent answer refills the form; it is not an edit, so the edit time stays.
    replace: s => { state = s; saved.set(state); paint(); },
    editedAt: () => editedAt.get(),
    given: () => captures.given(),
    settle: async () => { await pictures.settle(); return captures.settle(); },
  }, toast);

  const endNotes = () => { const end = box.querySelector<HTMLTextAreaElement>('#fe-dp-endnotes'); end?.scrollIntoView({ block: 'center' }); end?.focus(); };
  const speak = wireSpeak(cfg, box, { state: () => state, set: s => { state = s; save(); paint(); }, go: id => { if (id) goTo(id); else endNotes(); }, at: () => current?.dataset.id ?? '', toast });

  const live = () => !box.hidden;
  bind('dp-speak', speak.toggle, live);
  bind('dp-next', () => step(1), live);
  bind('dp-prev', () => step(-1), live);
  bind('dp-one', toggleOne, live);
  bind('dp-shot', k => { const c = current ?? cards().find(x => x.querySelector('.fe-dv-stage')); if (c) stages.step(c, k === '←' ? -1 : 1); }, () => live() && !!box.querySelector('.fe-dv-stage-rail'));
  bind('dp-first', () => { const l = reachable(); if (l[0]) focusCard(l[0]); }, live);
  bind('dp-last', () => { const l = reachable(); if (l.length) focusCard(l[l.length - 1]); }, live);
  bind('dp-pick', k => {
    const n = Number(k?.slice(-1));
    const r = current?.dataset.kind === 'decision' ? current.querySelectorAll<HTMLInputElement>('input[type="radio"]')[n - 1] : undefined;
    if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  }, () => live() && current?.dataset.kind === 'decision');
  bind('dp-agree', () => {
    const sw = current?.querySelector<HTMLInputElement>('.fe-dp-agree-sw');
    if (sw) { sw.checked = !sw.checked; sw.dispatchEvent(new Event('change', { bubbles: true })); }
  }, () => live() && current?.dataset.kind === 'section');
  bind('dp-record', () => captures.record(current!), () => live() && current?.dataset.kind === 'capture');
  bind('dp-note', () => current && openNote(current), () => live() && notesAllowed && !!current && current.dataset.kind !== 'capture');
  bind('dp-notes-all', () => allNotes(!notesOn.get()), () => live() && notesAllowed);
  bind('dp-end-notes', endNotes, () => live() && notesAllowed);
  bind('dp-flagged', () => flaggedOnly(!box.classList.contains('flagged-only')), live);
  bind('dp-theme', () => runCommand('theme'), live);
  bind('dp-panel', () => answer?.togglePanel(), live);
  bind('dp-copy', () => void answer?.copy(), live);
  bind('dp-submit', async k => {
    if (desk?.send()) return;
    // One letter is easy to press by accident, so it asks before a first answer. Sending again asks on its own.
    const button = box.querySelector<HTMLButtonElement>('#fe-dp-submit')!;
    if (k === 's' && !button.disabled && !button.hasAttribute('data-again') && !(await askToSend(cfg, state))) return;
    void answer?.submit();
  }, live);
  // Esc shrinks grown pictures first, then leaves a note for its card.
  const typingNote = () => !!(document.activeElement as HTMLElement | null)?.closest('#fe-dp textarea');
  bind('dp-esc', () => {
    if (unzoomAll(box)) return;
    const c = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>('.fe-dp-card');
    (document.activeElement as HTMLElement | null)?.blur();
    if (c) focusCard(c, false);
  }, () => live() && (typingNote() || !!box.querySelector('.zoomed')));

  paint();
  // A page with many pictures opens one card at a time where there is room, until the person says otherwise.
  // The view is still hidden here, so the room is its pane's.
  desk = mountDesk(cfg, box, { state: () => state, flag: id => flagOf(cfg, state, id), keep: pictures.keep, undo: (said, run) => toast(said, 6000, { label: 'Undo', run }), go: id => { const c = card(id); if (c) setCurrent(c); } });
  small.addEventListener('change', fitScreen);
  const heavy = [...box.querySelectorAll('.fe-dv-stage')].filter(s => s.querySelectorAll('.fe-dv-media').length > 2).length > 1;
  setOne(onePref.get() === 'on' || (onePref.get() === 'auto' && heavy && (box.parentElement?.clientWidth ?? 0) >= 1000));
  fitScreen();
}
