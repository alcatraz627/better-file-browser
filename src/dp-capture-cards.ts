// The boxes of a decision page that ask for something of the person's own: a
// recording, a file, a few words. Markup only; dp-captures.ts makes them work.
import type { DpCapture, DpConfig } from './dp-form';
import { esc, fmtSize } from './utils';
import { UI_ICON } from './control-icons';
import { gripHtml } from './grow-box';
import { ddHtml } from './controls';

/** One recording or attachment as the page's folder holds it. */
export interface Kept { id: string; n: number; file: string; kind: 'audio' | 'image' | 'file'; mime: string; bytes: number; at: string; seconds?: number; line?: number; prompt?: string; mic?: string; name?: string; /** What was said, once it has been read; empty when nobody spoke. */ words?: string }
export interface CaptureList { takes: Kept[]; texts: Record<string, string> }

export const captureGroup = (c: DpCapture): string => c.group || 'Your input';
/** What a box takes; one that does not say takes everything. */
export const takesKind = (c: DpCapture, kind: string): boolean => !c.accept?.length || c.accept.includes(kind as never);
export const clock = (s: number): string => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** Whether a take is of one of the box's lines, as they are now. */
const isLine = (c: DpCapture, t: Kept): boolean => t.kind === 'audio' && t.line !== undefined && t.line < (c.prompts?.length ?? 0);

const act = (what: string, n: number, icon: string, title: string, tone = '') =>
  `<button type="button" class="btn" data-icon data-size="sm"${tone ? ` data-tone="${tone}"` : ''} data-cap="${what}" data-n="${n}" title="${esc(title)}" aria-label="${esc(title)}">${icon}</button>`;
const takeActs = (t: Kept, name: string, playing: boolean) => `<span class="fe-dp-cap-acts">
    <button type="button" class="btn" data-size="sm" data-cap="play" data-n="${t.n}" aria-pressed="${playing}" title="${esc(`${playing ? 'Stop' : 'Play'} ${name}${t.mic ? `. ${t.mic}` : ''}`)}">${playing ? UI_ICON.stop : UI_ICON.play}<span>${t.seconds === undefined ? 'Play' : clock(Math.max(1, Math.round(t.seconds)))}</span></button>
    ${act('redo', t.n, UI_ICON.reset, `Record ${name} again`)}${act('drop', t.n, UI_ICON.trash, `Delete ${name}`, 'danger')}</span>`;

/** What was said in a take, under it. `reading` is the takes being read now. */
const heardHtml = (t: Kept, reading: Set<string>): string =>
  t.words ? `<q class="fe-dp-cap-heard">${esc(t.words)}</q>`
  : reading.has(takeKey(t)) ? '<span class="fe-dp-cap-heard" data-state="loading">Reading</span>'
  : t.words === '' ? '<span class="fe-dp-cap-heard">No words</span>' : '';
export const takeKey = (t: Pick<Kept, 'id' | 'n'>): string => `${t.id}/${t.n}`;

/** The lines to read, each with its take once it has one. `at` is the line the next take is for. */
export function linesHtml(c: DpCapture, takes: Kept[], at: number | null, playing: number | null, reading = new Set<string>()): string {
  return (c.prompts ?? []).map((p, i) => {
    const t = takes.find(x => x.line === i && x.kind === 'audio');
    return `<li class="fe-dp-cap-line" data-line="${i}"${i === at ? ' aria-current="step"' : ''}${t ? ' data-got' : ''}>
      <kbd class="fe-dp-num">${i + 1}</kbd><span class="fe-dp-cap-words">${esc(p)}</span>${t ? takeActs(t, `line ${i + 1}`, playing === t.n) + heardHtml(t, reading) : ''}</li>`;
  }).join('');
}

/** Everything else in the box: free takes, then what was attached. */
export function keptHtml(c: DpCapture, takes: Kept[], base: string, playing: number | null, reading = new Set<string>()): string {
  let nth = 0;
  return takes.filter(t => !isLine(c, t)).map(t => {
    const name = t.name || (t.kind === 'audio' ? `Take ${++nth}` : t.file.split('/').pop()!), href = esc(base + t.file);
    if (t.kind === 'audio') return `<li class="fe-dp-cap-item">${UI_ICON.mic}<span class="fe-dp-cap-name">${esc(name)}</span>${takeActs(t, name, playing === t.n)}${heardHtml(t, reading)}</li>`;
    const pic = t.kind === 'image' ? `<img src="${href}" alt="" loading="lazy">` : UI_ICON.file;
    return `<li class="fe-dp-cap-item">${pic}<a class="fe-dp-cap-name" href="${href}" target="_blank" rel="noopener">${esc(name)}</a>
      <span class="fe-dp-cap-size">${esc(fmtSize(t.bytes))}</span><span class="fe-dp-cap-acts">${act('drop', t.n, UI_ICON.trash, `Delete ${name}`, 'danger')}</span></li>`;
  }).join('');
}

/** How much a box holds, short: 3/5 of its lines, or a count. Empty when there is nothing. */
export function tallyOf(c: DpCapture, list: CaptureList): string {
  const mine = list.takes.filter(t => t.id === c.id), text = !!list.texts[c.id]?.trim();
  if (mine.length && !text && mine.every(t => isLine(c, t))) return `${new Set(mine.map(t => t.line)).size}/${c.prompts!.length}`;
  const n = mine.length + (text ? 1 : 0);
  return n ? String(n) : '';
}

export function captureHtml(c: DpCapture, context: string): string {
  const voice = takesKind(c, 'audio'), files = voice || takesKind(c, 'image') || takesKind(c, 'file');
  const pick = takesKind(c, 'file') ? '' : [takesKind(c, 'image') ? 'image/*' : '', voice ? 'audio/*' : ''].filter(Boolean).join(',');
  return `<article class="card fe-dp-card" data-id="${esc(c.id)}" data-kind="capture" tabindex="-1">
    <header class="fe-dp-card-head"><h3 class="fe-dp-q">${esc(c.title || c.id)}</h3><span class="badge fe-dp-cap-tally" data-size="sm" data-tone="quiet"${c.optional ? '' : ' hidden'}>${c.optional ? 'Optional' : ''}</span></header>
    ${context}
    ${c.prompts?.length ? `<ol class="fe-dp-cap-lines">${linesHtml(c, [], 0, null)}</ol>` : ''}
    ${files ? `<div class="fe-dp-cap-tools">
      ${voice ? `<button type="button" class="btn" data-variant="solid" data-cap="record" title="Record (r)">${UI_ICON.mic}<span>Record</span></button>
      <span class="fe-dp-cap-live" hidden><i></i><span class="fe-dp-cap-time">0:00</span></span>` : ''}
      <button type="button" class="btn" data-variant="outline" data-cap="attach" title="Pick files, or drop or paste them here">${UI_ICON.attach}<span>Attach</span></button>
      <input type="file" multiple hidden data-cap-files${pick ? ` accept="${pick}"` : ''}>
      ${voice ? `<input type="file" hidden data-cap-voice accept="audio/*" capture="user"><span class="fe-dp-cap-mic" hidden>${ddHtml(`fe-dp-mic-${esc(c.id)}`, [], 'Microphone', 'quiet')}</span>` : ''}
    </div>` : ''}
    <p class="notice" role="status" hidden></p>
    <ul class="fe-dp-cap-kept" hidden></ul>
    ${takesKind(c, 'text') ? `<div class="fe-dp-note"><textarea class="tb" data-cap-text rows="2" placeholder="${voice ? 'Or type it' : 'Type here'}" aria-label="${esc(c.title || c.id)}"></textarea>${gripHtml}</div>` : ''}
  </article>`;
}

/** The boxes in their bands, in the order the groups first appear. */
export function captureBands(cfg: DpConfig): Map<string, DpCapture[]> {
  const bands = new Map<string, DpCapture[]>();
  for (const c of cfg.captures ?? []) bands.set(captureGroup(c), [...(bands.get(captureGroup(c)) ?? []), c]);
  return bands;
}
