// The body of a decision page: one card per decision or item to review,
// banded into foldable groups, and the "Notes for Claude" card at the end.
// Each card leads with its question; long context folds to a few lines, and
// the note field opens from a button in the card's head. Markup only;
// dp-page.ts wires it to the answers.
import { pictureButton, picturesRow } from './dp-note-pictures';
import { noneCode, type DpConfig, type DpDecision, type DpSection, type DpOption } from './dp-form';
import { esc } from './utils';
import { renderMarkdown, linkText, homeInFull } from './markdown';
import { switchHtml } from './controls';
import { DISCLOSE } from './icons';
import { UI_ICON } from './control-icons';
import { gripHtml } from './grow-box';
import { mediaOf, mediaHtml, type Media, type ImageEntry } from './docview-media';
import { stageHtml, choiceStageHtml, flips, shotsOf, tonesOf, toneHtml } from './docview-stage';
import { clampHtml } from './docview-clamp';
import { emptyHtml, CLEAR } from './empty-state';
import { choiceParts } from './docview-card';
import { captureBands, captureHtml } from './dp-capture-cards';

// Agent-written context keeps its line breaks, as the old page's pre-wrap did.
const md = (text: string, base: string) =>
  `<div class="fe-dp-md">${renderMarkdown(homeInFull(text).replace(/([^\n])\n(?!\n)/g, '$1  \n'), base)}</div>`;

/**
 * Whether preformatted text is laid out by its characters, a terminal render
 * or a boxed table, and must stay verbatim. Anything else (a PR body, a Slack
 * message) reads better rendered. Measured on the live pages: box lines or
 * column-aligned runs of spaces mark every terminal render and no message.
 */
export const isLaidOut = (text: string): boolean => /[─│┌┐└┘├┤═║╭╮╰╯]/.test(text) || /\S {3,}\S/.test(text);

// A `pre` block shows rendered or verbatim, as its text suits, with Raw to switch.
const preHtml = (text: string, base: string) => {
  const raw = isLaidOut(text);
  return `<div class="fe-dp-preview" data-view="${raw ? 'raw' : 'md'}">
    <button type="button" class="btn fe-dp-rawbtn" data-size="sm" aria-pressed="${raw}" title="Show the text exactly as written, or rendered">${UI_ICON.fmtCode}Raw</button>
    ${md(text, base)}
    <pre class="fe-dp-pre">${esc(text)}</pre>
  </div>`;
};

const mediaList = (images: ImageEntry[] | undefined, base: string): Media[] =>
  (images ?? []).map(p => mediaOf(base, p)).filter((m): m is Media => !!m);

// The note sits under the options, where the eye lands after choosing: a box that grows
// with what is typed, and a button at the bottom right that opens and folds it.
const noteHtml = (id: string, notes: boolean) => notes ? `
  <div class="fe-dp-note" hidden>
    <textarea class="tb" data-note="${esc(id)}" rows="2" placeholder="A note for Claude about ${esc(id)}" aria-label="Note on ${esc(id)}"></textarea>${gripHtml}
    ${picturesRow}
  </div>
  <div class="fe-dp-notefoot">
    ${pictureButton(id)}
    <button type="button" class="btn fe-dp-addnote" data-size="sm" data-note-for="${esc(id)}" aria-expanded="false" title="Add a note" aria-label="Note on ${esc(id)}">${UI_ICON.comment}<span>Note</span>${UI_ICON.chevronDown}</button>
  </div>` : '';

// An option's name in bold, then the rest of its label as it was written.
const labelHtml = (label: string): string => {
  const { key, rest } = choiceParts(label);
  return rest ? `<b>${esc(key)}</b>${linkText(label.slice(key.length))}` : linkText(label);
};

/** The place of a picture's light or dark twin in its set. */
const twinOf = (imgs: Media[], i: number): number => {
  const shots = shotsOf(imgs.map(m => m.name)), s = shots[i];
  return shots.findIndex(o => o.theme && o.theme !== s.theme && o.screen === s.screen && o.size === s.size);
};
/** Whether any of these sets holds a picture in both light and dark, so the card needs the switch. */
const twins = (...sets: Media[][]): boolean => sets.some(ms => tonesOf(ms.map(m => m.name)).some(Boolean));

function optionHtml(d: DpDecision, o: DpOption, n: number, base: string, none = false, words = false): string {
  const imgs = words ? [] : mediaList(o.images, base), tones = tonesOf(imgs.map(m => m.name));
  // A picture and its light or dark twin take one place between them; the first one leads, and so does its twin.
  const spots = imgs.length - tones.filter(t => t).length / 2;
  const twin = tones[0] ? twinOf(imgs, 0) : -1;
  return `<label class="fe-dp-opt${imgs.length ? ' tile' : ''}${none ? ' none' : ''}" data-code="${esc(o.code)}" data-media-label="${esc(`${o.code} · ${o.label}`)}" data-media-choice="${esc(o.code)}" data-media-name="${esc(o.label)}" data-media-num="${n}"${o.rec ? ' data-media-rec' : ''} title="Answer code ${esc(o.code)}">
      <input type="radio" name="dp-${esc(d.id)}" value="${esc(o.code)}">
      ${imgs.length ? `<span class="fe-dp-tile-img" style="--rest:${Math.min(3, Math.max(1, spots - 1))}">${imgs.map((m, i) => mediaHtml(m, { compare: true, tone: tones[i], lead: i === 0 || i === twin })).join('')}</span>` : ''}
      <span class="fe-dp-opt-row">
        <kbd class="fe-dp-num">${n}</kbd>
        <span class="fe-dp-opt-tx"><span class="fe-dp-opt-lbl">${labelHtml(o.label)}</span>${o.why ? `<span class="fe-dp-why">${linkText(o.why)}</span>` : ''}</span>
        ${o.rec ? '<span class="badge fe-dp-rec" data-size="sm" data-tone="quiet">Recommended</span>' : ''}
      </span>
    </label>`;
}

/** How many picture options share a row: all of them up to three, four as two rows of two so each stays large, then three. */
export const tileCols = (n: number): number => (n <= 3 ? n : n === 4 ? 2 : 3);

/** A decision's group as a small label; decisions stay under one heading, so the group only names where it belongs. */
function decisionGroupHtml(d: DpDecision, cfg: DpConfig): string {
  if (!d.group) return '';
  const color = cfg.groups?.[d.group]?.color;
  return `<span class="badge fe-dp-dgrp" data-size="sm" data-tone="quiet"${color ? ` style="--grp:${esc(color)}"` : ''}>${esc(d.group)}</span>`;
}

function decisionHtml(d: DpDecision, cfg: DpConfig, base: string, notes: boolean): string {
  const pics = mediaList(d.images, base);
  const choices = d.options.map(o => ({ code: o.code, label: o.label, rec: !!o.rec, media: mediaList(o.images, base) }));
  // Answers shown on the same screens flip one large picture; others keep their pictures beside their words.
  const flip = !pics.length && flips(choices);
  const tiles = flip ? 0 : d.options.filter(o => o.images?.length).length;
  const none: DpOption | null = d.none ? { code: noneCode(d), label: d.noneLabel || 'None of these' } : null;
  return `<article class="card fe-dp-card" data-id="${esc(d.id)}" data-kind="decision" tabindex="-1">
    <header class="fe-dp-card-head"><span class="badge fe-dp-id" data-tone="quiet">${esc(d.id)}</span><h3 class="fe-dp-q">${esc(d.question)}</h3>${decisionGroupHtml(d, cfg)}${twins(pics, ...choices.map(c => c.media)) ? toneHtml() : ''}</header>
    ${d.context ? clampHtml(md(d.context, base), pics.length > 1 || flip ? 6 : 3) : ''}
    ${flip ? choiceStageHtml(choices) : stageHtml(pics)}
    <div class="fe-dp-opts${tiles ? ' gallery' : ''}"${tiles ? ` style="--cols:${tileCols(tiles)}"` : ''} role="radiogroup" aria-label="${esc(d.question)}" data-media-set>
      ${d.options.map((o, i) => optionHtml(d, o, i + 1, base, false, flip)).join('')}
      ${none ? optionHtml(d, none, d.options.length + 1, base, true) : ''}
    </div>
    ${noteHtml(d.id, notes)}
  </article>`;
}

function sectionHtml(x: DpSection, base: string, notes: boolean): string {
  const slots = Object.entries(x.slots ?? {}), pics = mediaList(x.images, base);
  return `<article class="card fe-dp-card" data-id="${esc(x.id)}" data-kind="section" tabindex="-1">
    <header class="fe-dp-card-head">
      <span class="badge fe-dp-id" data-tone="quiet">${esc(x.id)}</span>
      <h3 class="fe-dp-q">${esc(x.title || x.id)}</h3>
      ${x.prio ? `<span class="badge fe-dp-prio" data-prio="${esc(x.prio.toLowerCase())}">${esc(x.prio)}</span>` : ''}
      ${twins(pics) ? toneHtml() : ''}
      <label class="fe-dp-agree"><span class="fe-dp-agree-lbl">Agree</span>${switchHtml({ title: 'Agree with this as drafted', label: `Agree with ${x.id}`, checked: true, small: true, cls: 'fe-dp-agree-sw' })}</label>
    </header>
    ${x.read ? clampHtml(md(x.read, base), 4) : ''}
    ${x.pre ? preHtml(x.pre, base) : ''}
    ${slots.length ? `<dl class="fe-dp-slots">${slots.map(([k, v]) => `<div class="fe-dp-slot" data-slot="${esc(k.toLowerCase())}"><dt>${esc(k)}</dt><dd>${linkText(String(v))}</dd></div>`).join('')}</dl>` : ''}
    ${stageHtml(pics)}
    ${noteHtml(x.id, notes)}
  </article>`;
}

function groupHtml(key: string, title: string, cards: string[], cfg: DpConfig, base: string): string {
  const g = cfg.groups?.[title];
  return `<details class="fe-grp fe-dp-grp" data-grp="${esc(key)}" open${g?.color ? ` style="--grp:${esc(g.color)}"` : ''}>
    <summary class="sect" data-level="group">${DISCLOSE}${esc(title)}<span class="fe-grp-n">${cards.length}</span></summary>
    ${g?.context ? `<div class="fe-dp-grp-ctx">${clampHtml(md(g.context, base), 2)}</div>` : ''}
    <div class="fe-grp-body">${cards.join('')}</div>
  </details>`;
}

/** The group a section is banded under. */
export const sectionGroup = (x: DpSection): string => x.group || 'To review';

/** The whole body: what the page asks to be given, then decisions under one heading, then items in their groups in first-seen order, then the end notes. */
export function bodyHtml(cfg: DpConfig, base: string): string {
  const notes = cfg.notes !== false;
  const out: string[] = [];
  for (const [name, caps] of captureBands(cfg)) out.push(groupHtml('c:' + name, name, caps.map(c => captureHtml(c, (c.context ? clampHtml(md(c.context, base), 4) : '') + stageHtml(mediaList(c.images, base)))), cfg, base));
  const ds = cfg.decisions ?? [];
  if (ds.length) out.push(groupHtml('Decisions', 'Decisions', ds.map(d => decisionHtml(d, cfg, base, notes)), cfg, base));
  const bands = new Map<string, string[]>();
  for (const x of cfg.sections ?? []) {
    const name = sectionGroup(x);
    if (!bands.has(name)) bands.set(name, []);
    bands.get(name)!.push(sectionHtml(x, base, notes));
  }
  for (const [name, cards] of bands) out.push(groupHtml('s:' + name, name, cards, cfg, base));
  out.push(`<div id="fe-dp-none" hidden>${emptyHtml('filtered', 'Nothing changed yet', { actions: [CLEAR] })}</div>`);
  if (notes) out.push(`<section class="card fe-dp-end" id="fe-dp-end">
    <h3 class="fe-dp-q">Notes for Claude</h3>
    <textarea class="tb" id="fe-dp-endnotes" rows="3" placeholder="Anything else Claude should know" aria-label="Notes for Claude"></textarea>${gripHtml}
    ${picturesRow}
    <div class="fe-dp-notefoot">${pictureButton(null)}</div>
  </section>`);
  return out.join('');
}
