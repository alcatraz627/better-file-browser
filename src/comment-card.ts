// How a comment thread is drawn in the panel: the words it sits on, what each
// person said, a suggested edit as a small diff, and the open thread's tools.
// Nothing here changes a thread; comments-ui.ts hands over what to show and
// answers the presses, which the buttons name in `data-a`.
import type { DocThread, CommentAuthor, ThreadPlace } from './notes';
import type { SourceSpan } from './comment-anchor';
import type { PageSpot } from './page-anchor';
import { UI_ICON } from './control-icons';
import { gripHtml } from './grow-box';
import { mdInline } from './markdown';
import { asWritten, withPictureAddresses } from './comment-pictures';
import { esc, whenText } from './utils';

/** What a comment is put on: a span of the file, a spot on a web page drawn from it, or both. No span is a start of -1. */
export type Place = SourceSpan & { spot?: PageSpot; whole?: boolean };
export type Draft = Place & { quote: string };

/** What the panel is showing now, which decides how each card is drawn. */
export interface CardView {
  /** The open thread, the comment being edited, and the thread whose date is being set. */
  active: string; editing: string; dueOpen: string;
  /** What is waiting for new words: 'new' for the draft, else a thread's id. */
  picking: string;
  draft: Draft | null;
  /** Why a suggested edit could not be applied, by its comment. */
  refused: { id: string; text: string } | null;
  /** Unsent words and the room given to each box, by the box's id. */
  typed: Map<string, string>; roomy: Map<string, string>;
  text(): string;
  /** A stretch of the file as the reader sees it on the page. */
  said(src: string): string;
  placeOf(t: DocThread): ThreadPlace;
  /** Whether a thread's spot shows on a web page drawn from the file; 'unknown' when there is no such page. */
  onPage(id: string): 'shown' | 'hidden' | 'gone' | 'unknown';
}

export const who = (a: CommentAuthor) => a.kind === 'human' ? 'You' : (a.alias || 'agent') + (a.role ? ` · ${a.role}` : '');
export function ago(iso: string): string {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return '';
  const s = Math.max(0, (Date.now() - t) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  if (s < 86400) return `${Math.floor(s / 3600)}h`;
  if (s < 86400 * 7) return `${Math.floor(s / 86400)}d`;
  return new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
function dueLabel(d: string): string {
  const t = new Date(d + 'T00:00:00');
  return isNaN(t.getTime()) ? d : t.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

/** A comment's text as the reader sees it: its own line breaks kept, and
 *  lines starting with "- " or "* " drawn as a list. A tag someone typed shows
 *  as they typed it, so a comment cannot draw anything of its own. */
export function commentHtml(text: string): string {
  const out: string[] = [];
  let list: string[] = [];
  const flush = () => { if (list.length) { out.push(`<ul>${list.map(l => `<li>${l}</li>`).join('')}</ul>`); list = []; } };
  let para: string[] = [];
  const end = () => { if (para.length) { out.push(`<p>${para.join('<br>')}</p>`); para = []; } };
  for (const line of withPictureAddresses(text).split('\n')) {
    const item = /^\s*[-*]\s+(.*)$/.exec(line);
    if (item) { end(); list.push(mdInline(item[1], '', { html: false })); continue; }
    flush();
    if (!line.trim()) { end(); continue; }
    para.push(mdInline(line, '', { html: false }));
  }
  flush(); end();
  return out.join('');
}

const box = (v: CardView, id: string, label: string, place: string, start = '') => `
  <div class="fe-cm-box">
    <textarea class="tb" data-for="${esc(id)}" rows="2" aria-label="${esc(label)}" placeholder="${esc(place)}"${v.roomy.has(id) ? ` style="min-height:${v.roomy.get(id)}"` : ''}>${esc(v.typed.get(id) ?? start)}</textarea>${gripHtml}
  </div>`;
const notice = (text: string, why = '', tools = '') => `<div class="fe-cm-state"${why ? ` title="${esc(why)}"` : ''}>${UI_ICON.info}<span>${esc(text)}</span>${tools}</div>`;
/** A small icon button; `a` names what a press does. */
export const iconBtn = (a: string, icon: string, title: string, of = '') => `<button type="button" class="btn fe-cm-ib" data-icon data-size="sm" data-a="${a}"${of ? ` data-v="${esc(of)}"` : ''} title="${esc(title)}" aria-label="${esc(title)}">${icon}</button>`;

// A suggested edit reads as a small diff: the words now, struck through, and
// what would replace them. A pending one can be accepted or rejected here.
const pictureBtn = (id: string) => iconBtn('picture', UI_ICON.image, 'Add a picture', id);
const sugHtml = (v: CardView, t: DocThread, c: DocThread['comments'][number], on: boolean): string => {
  const s = c.suggestion!;
  const placed = t.place.offset !== null;
  // Once accepted, the thread sits on the new words; the old ones were kept with the decision.
  const now = s.state === 'accepted' ? s.was ?? '' : placed ? v.text().slice(t.place.offset!, t.place.offset! + t.place.length) : t.anchor.exact;
  const cut = (x: string) => x.length > 200 ? x.slice(0, 199) + '…' : x;
  const diff = `<div class="fe-cm-diff">${now ? `<del>${esc(cut(now))}</del>` : ''}${s.replace ? `<ins>${esc(cut(s.replace))}</ins>` : `<i>${s.state === 'accepted' ? 'removed' : 'remove these words'}</i>`}</div>`;
  if (s.state !== 'pending') return `<div class="fe-cm-sug ${esc(s.state)}">${diff}<span class="fe-cm-sug-state">${s.state === 'accepted' ? UI_ICON.check + 'Accepted' : UI_ICON.close + 'Rejected'}</span></div>`;
  const can = placed && t.place.state !== 'ambiguous';
  const tools = on ? `<div data-inset class="bar fe-cm-tools">
      <button type="button" class="btn" data-size="sm" data-a="reject" data-v="${esc(c.id)}" title="Keep the text as it is">${UI_ICON.close}Reject</button>
      <button type="button" class="btn" data-size="sm" data-variant="solid" data-a="accept" data-v="${esc(c.id)}"${can ? '' : ' disabled'} title="${can ? 'Replace the words in the file (a backup is kept)' : 'The words are no longer in the file, so this cannot be applied'}">${UI_ICON.check}Accept</button></div>` : '';
  const said = on && v.refused?.id === c.id ? `<p class="fe-cm-sug-msg" role="status">${UI_ICON.info}<span>${esc(v.refused.text)}</span></p>` : '';
  return `<div class="fe-cm-sug pending">${diff}${tools}${said}</div>`;
};

const quoteHtml = (q: string) => `<blockquote class="fe-cm-q">${esc(q.length > 140 ? q.slice(0, 139) + '…' : q)}</blockquote>`;
// The words a comment sits on, with the way to change them beside them.
const repick = (q: string) => `<div class="fe-cm-on">${quoteHtml(q)}${iconBtn('attach', UI_ICON.pickText, 'Change these words')}</div>`;
// A thread about the whole document has no words to show; it says so in their place.
const wholeHtml = '<blockquote class="fe-cm-q" data-whole>Whole document</blockquote>';

/** One thread: folded to its words and comments, or open with its reply box and tools. */
export function threadHtml(t: DocThread, v: CardView): string {
  const on = t.id === v.active;
  const spotted = t.anchor.spot, moved = t.place.state === 'moved' && t.place.offset !== null;
  const quote = spotted && (!moved || spotted.kind === 'el') ? spotted.text : v.said(moved ? v.text().slice(t.place.offset!, t.place.offset! + t.place.length) : t.anchor.exact);
  const x = (a: string, of: string, label: string) => on ? `<button type="button" class="btn fe-cm-x" data-icon data-size="xs" data-a="${a}" data-v="${esc(of)}" aria-label="${esc(label)}" title="${esc(label)}">${UI_ICON.close}</button>` : '';
  // Handed over, and no agent has written since.
  const waiting = t.sent && t.status !== 'done' && !t.comments.some(c => c.author.kind === 'agent' && Date.parse(c.created) > Date.parse(t.sent!.at));
  const chips = [
    ...(t.tags ?? []).map(g => `<span class="chip fe-cm-chip" data-fill data-tone="quiet">#${esc(g)}${x('untag', g, `Remove tag ${g}`)}</span>`),
    waiting ? `<span class="chip fe-cm-chip" data-fill data-tone="quiet" title="To ${esc(t.sent!.to)}, ${esc(ago(t.sent!.at))}">${UI_ICON.plane}Sent</span>` : '',
    t.due ? `<span class="chip fe-cm-chip" data-fill data-tone="due">${UI_ICON.clock}${esc(dueLabel(t.due))}${x('undue', '', 'Clear the due date')}</span>` : '',
  ].join('');
  const cs = t.comments.map(c => {
    const mine = on && c.author.kind === 'human' && !c.deleted;
    const body = v.editing === c.id
      ? `${box(v, 'edit:' + c.id, 'Edit comment', '', asWritten(c.text || ''))}<div data-inset class="bar fe-cm-tools">${pictureBtn('edit:' + c.id)}<span class="fe-cm-grow"></span>
          <button type="button" class="btn" data-size="sm" data-a="edit-cancel" title="Cancel (Esc)">${UI_ICON.close}Cancel</button>
          <button type="button" class="btn" data-size="sm" data-variant="solid" data-a="edit-save" data-v="${esc(c.id)}" title="Save (⌘↵)">${UI_ICON.check}Save</button></div>`
      : `<div class="fe-cm-tx">${c.deleted ? '<i>Deleted</i>' : commentHtml(c.text || '')}</div>`;
    return `
    <div class="fe-cm-c${c.deleted ? ' gone' : ''}" data-c="${esc(c.id)}">
      <div class="fe-cm-who"><b class="${c.author.kind}">${c.author.kind === 'agent' ? UI_ICON.ai : ''}${esc(who(c.author))}</b><time title="${esc(whenText(c.created))}">${esc(ago(c.created))}${c.edited ? ' · edited' : ''}</time>
        ${mine && v.editing !== c.id ? `<span class="fe-cm-own">${iconBtn('edit', UI_ICON.edit, 'Edit this comment', c.id)}${iconBtn('del', UI_ICON.trash, 'Delete this comment', c.id)}</span>` : ''}</div>
      ${body}
      ${c.suggestion ? sugHtml(v, t, c, on) : ''}
    </div>`;
  }).join('');
  // A thread closed by accepting its own suggestion did what it asked; the
  // words it quoted being gone is the point, not a lost comment.
  const applied = t.status === 'done' && t.comments.some(c => c.suggestion?.state === 'accepted');
  const many = t.place.places?.length ?? 0, at = many ? v.placeOf(t).offset! : 0;
  const where = applied ? '' : t.place.state === 'moved' ? notice('Words edited', 'This is how they read now')
    : t.place.state === 'ambiguous' ? (on && many ? notice(`Place ${t.place.places!.indexOf(at) + 1} of ${many}`, '', `<span class="fe-cm-spots">${iconBtn('spot', UI_ICON.prev, 'Previous place', '-1')}${iconBtn('spot', UI_ICON.next, 'Next place', '1')}<button type="button" class="btn" data-size="sm" data-variant="outline" data-a="spot-keep" title="The comment belongs here">${UI_ICON.check}This one</button></span>`) : notice(many ? `In ${many} places` : 'In several places'))
    : t.place.state === 'detached' ? notice('Words gone')
    : v.onPage(t.id) === 'gone' ? notice('Not on the page now') : v.onPage(t.id) === 'hidden' ? notice('Hidden on the page', 'In a closed tab, menu or section') : '';
  const done = t.status === 'done';
  // Open or done, as an icon in its colour: in the corner of a folded card, left of the toggle in an open one.
  const status = `<span class="fe-cm-status" data-state="${done ? 'done' : 'open'}" role="img" aria-label="${done ? 'Done' : 'Open'}" title="${done ? 'Done' : 'Open'}">${done ? UI_ICON.circleCheck : UI_ICON.circleDashed}</span>`;
  // One row of icons; each tooltip names the action and its key. The two
  // agent actions sit together as one group, apart from the thread's own.
  const tools = on ? `
    ${box(v, t.id, 'Reply', done ? 'Reply to reopen…' : 'Reply… @ to mention, # to tag')}
    <div data-inset class="bar fe-cm-tools">
      ${status}${done ? iconBtn('reopen', UI_ICON.reset, 'Reopen this thread (⌘⇧↵)') : iconBtn('done', UI_ICON.check, 'Mark done (⌘⇧↵)')}
      ${v.dueOpen === t.id ? `<input type="date" class="tb fe-cm-date" data-size="sm" data-a="due-in" aria-label="Due date" value="${esc(t.due ?? '')}">`
        : iconBtn('due', UI_ICON.clock, 'Set a due date')}
      ${iconBtn('link', UI_ICON.link, 'Copy a link to this thread')}
      ${pictureBtn(t.id)}
      <span class="fe-cm-grow"></span>
      <span class="fe-cm-grp" role="group" aria-label="For an agent">
        ${iconBtn('brief', UI_ICON.bot, 'Copy as a brief for an agent')}
        ${iconBtn('send-agent', UI_ICON.plane, 'Send to an agent · It wakes and answers in this thread')}
      </span>
      <button type="button" class="btn" data-icon data-size="sm" data-variant="solid" data-a="reply" title="Reply (⌘↵)" aria-label="Reply">${UI_ICON.send}</button>
    </div>` : '';
  const whole = !!t.anchor.whole;
  return `<article class="fe-cm-th card${on ? ' on' : ''}${v.picking === t.id ? ' picking' : ''}" data-id="${esc(t.id)}" tabindex="0" aria-label="${whole ? 'Comment on the whole document' : `Comment on: ${esc(quote.slice(0, 80))}`}">
    ${whole ? (on ? '' : status) + wholeHtml : on ? (applied ? quoteHtml(quote) : repick(quote)) : status + quoteHtml(quote)}${where}${cs}
    ${chips ? `<div class="fe-cm-chips">${chips}</div>` : ''}${tools}</article>`;
}

/** The box a new comment is written in, or nothing when none is. */
export const draftHtml = (v: CardView): string => v.draft ? `<form class="fe-cm-th card fe-cm-new on${v.picking === 'new' ? ' picking' : ''}" data-new aria-label="New comment">
    ${v.draft.whole ? wholeHtml : repick(v.draft.quote)}
    ${v.draft.block ? notice('On the whole block', 'These words could not be placed exactly, so the comment covers the whole block.') : ''}
    ${box(v, 'new', 'New comment', 'Comment… @ to mention, # to tag')}
    <div data-inset class="bar fe-cm-tools">${pictureBtn('new')}<span class="fe-cm-grow"></span>
      <button type="button" class="btn" data-size="sm" data-a="cancel" title="Cancel (Esc)">${UI_ICON.close}Cancel</button>
      <button type="submit" class="btn" data-size="sm" data-variant="solid" data-a="post" title="Comment (⌘↵)">${UI_ICON.comment}Comment</button></div>
  </form>` : '';
