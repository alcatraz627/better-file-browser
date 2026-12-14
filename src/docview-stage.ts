// Several pictures shown as one large one with the rest a press away. Agents
// shoot the same screen in light, dark and several widths, so a question's
// seven pictures are often three screens: those share one place here, with
// buttons for light or dark and for the width, and each screen has a name
// read from its file name.
import { esc } from './utils';
import { UI_ICON } from './control-icons';
import { mediaHtml, stripHtml, type Media } from './docview-media';

/** What one picture shows; `of` is the answer it belongs to, where a stage holds several answers' pictures. */
export interface Shot { screen: string; theme: 'light' | 'dark' | ''; size: string; of?: string }
/** An answer and the pictures it came with. */
export interface Choice { code: string; label: string; rec: boolean; media: Media[] }

const THEME = /^(light|dark)$/i;
const SIZE = /^(\d{3,4}|phone|mobile|tablet|desktop|narrow|wide)$/i;
const word = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * What each picture shows, read from the file names: the screen it is of, and
 * whether it is the light or dark one and at what width. Words every name
 * starts with, and a number it starts with, say nothing about one picture and
 * are left out of its name.
 */
export function shotsOf(names: string[]): Shot[] {
  const parts = names.map(n => {
    const words = n.split('/').pop()!.replace(/\.\w+$/, '').split(/[-_ .]+/).filter(Boolean);
    return {
      theme: (words.find(w => THEME.test(w))?.toLowerCase() ?? '') as Shot['theme'],
      size: words.find(w => SIZE.test(w))?.toLowerCase() ?? '',
      rest: words.filter(w => !THEME.test(w) && !SIZE.test(w)),
    };
  });
  // A name made only of such words ("dark.png") keeps its place by being the one screen.
  const distinct = new Set(parts.map(p => p.rest.join(' '))).size;
  let lead = 0;
  while (distinct > 1 && parts.every(p => p.rest.length > lead + 1 && p.rest[lead] === parts[0].rest[lead])) lead++;
  const named = (number: boolean): Shot[] => parts.map(p => {
    const at = number || p.rest.length <= lead + 1 || !/^[a-z]?\d{1,3}$/i.test(p.rest[lead]) ? lead : lead + 1;
    return { theme: p.theme, size: p.size, screen: word(p.rest.slice(at).join(' ') || 'Screen') };
  });
  // A leading number is the order the pictures were taken in. Without it, one
  // screen shot twice at two widths comes together; it stays only where two
  // pictures would then be the same in every way.
  const short = named(false);
  return new Set(short.map(s => JSON.stringify(s))).size === names.length ? short : named(true);
}

/** The picture of a screen nearest to what is wanted: its theme first, then its width, then the first there is. An answer that has no such screen shows its first. */
export function nearest(shots: Shot[], want: Shot): number {
  const mine = shots.map((s, i) => ({ s, i })).filter(x => x.s.of === want.of);
  const same = mine.filter(x => x.s.screen === want.screen), of = same.length || !want.of ? same : mine;
  const score = (s: Shot) => (want.theme && s.theme === want.theme ? 2 : 0) + (want.size && s.size === want.size ? 1 : 0);
  return of.reduce((best, x) => (score(x.s) > score(best.s) ? x : best), of[0])?.i ?? 0;
}

/** Two or more pictures as a stage; one alone, or none, as it was. */
export function stageHtml(ms: Media[]): string {
  if (ms.length < 2) return stripHtml(ms);
  return stage(ms, shotsOf(ms.map(m => m.name)), ms.map(m => mediaHtml(m)).join(''));
}

/**
 * Whether answers are best compared by flipping one large picture: each brings
 * three or more that can be told apart, and at least half their screens match.
 */
export function flips(choices: Choice[]): boolean {
  const sets = choices.filter(c => c.media.length).map(c => shotsOf(c.media.map(m => m.name)));
  const screens = sets.map(s => new Set(s.map(x => x.screen)));
  return sets.length > 1 && sets.every((s, i) => s.length > 2 && new Set(s.map(x => JSON.stringify(x))).size === s.length
    && [...screens[i]].filter(x => screens[0].has(x)).length * 2 >= Math.min(screens[i].size, screens[0].size));
}

/** Every answer's pictures on one stage, which shows one answer at a time. */
export function choiceStageHtml(choices: Choice[]): string {
  const with_ = choices.filter(c => c.media.length);
  return stage(with_.flatMap(c => c.media), with_.flatMap(c => shotsOf(c.media.map(m => m.name)).map(s => ({ ...s, of: c.code }))),
    with_.map(c => `<div class="fe-dv-stage-of" data-media-label="${esc(`${c.code} · ${c.label}`)}" data-media-choice="${esc(c.code)}" data-media-name="${esc(c.label)}"${c.rec ? ' data-media-rec' : ''}>${c.media.map(m => mediaHtml(m, true)).join('')}</div>`).join(''));
}

function stage(ms: Media[], shots: Shot[], figures: string): string {
  const screens = [...new Set(shots.map(s => s.screen))];
  return `<div class="fe-dv-stage" data-media-set data-shots="${esc(JSON.stringify(shots))}">
    <div class="fe-dv-stage-view">${figures}</div>
    <div class="fe-dv-stage-cap">
      ${shots[0].of ? '<span class="fe-dv-stage-choice"></span>' : ''}
      <b class="fe-dv-stage-name"></b><span class="fe-dv-stage-at"></span>
      <span class="fe-dv-stage-vars" data-var="theme" role="group" aria-label="Light or dark"></span>
      <span class="fe-dv-stage-vars" data-var="size" role="group" aria-label="Width"></span>
      ${screens.length > 1 ? `<button type="button" class="btn" data-icon data-size="sm" data-stage="-1" title="Previous screen (←)" aria-label="Previous screen">${UI_ICON.prev}</button><button type="button" class="btn" data-icon data-size="sm" data-stage="1" title="Next screen (→)" aria-label="Next screen">${UI_ICON.next}</button>` : ''}
    </div>
    ${screens.length > 1 ? `<div class="fe-dv-stage-rail">${screens.map(s => {
      const m = ms[shots.findIndex(x => x.screen === s)];
      return `<button type="button" class="fe-dv-stage-pick" data-screen="${esc(s)}" title="${esc(s)}">${m.kind === 'img' ? `<img src="${esc(m.src)}" alt="" loading="lazy" draggable="false">` : `<span class="fe-dv-thumb-mock">${UI_ICON.file}</span>`}<span>${esc(s)}</span></button>`;
    }).join('')}</div>` : ''}
  </div>`;
}

/** Make every stage in a view work. Light or dark holds for all of them, starting as the page is. */
export function wireStages(box: HTMLElement, dark: () => boolean): { step(within: Element, by: 1 | -1): boolean; choose(within: Element, of: string): void } {
  const stages = [...box.querySelectorAll<HTMLElement>('.fe-dv-stage')];
  const shotsIn = new Map(stages.map(s => [s, JSON.parse(s.dataset.shots!) as Shot[]]));
  const now = new Map<HTMLElement, number>();
  const asked = new Map<HTMLElement, string>();   // the screen last asked for, kept while an answer without it is shown
  let theme: Shot['theme'] = dark() ? 'dark' : 'light';

  function show(stage: HTMLElement, at: number): void {
    const shots = shotsIn.get(stage)!, on = shots[at];
    now.set(stage, at);
    const figs = [...stage.querySelectorAll<HTMLElement>('.fe-dv-stage-view .fe-dv-media')];
    figs.forEach((f, i) => f.classList.toggle('on', i === at));
    const mine = shots.filter(s => s.of === on.of), screens = [...new Set(mine.map(s => s.screen))];
    const choice = stage.querySelector<HTMLElement>('.fe-dv-stage-choice');
    if (choice) choice.textContent = choice.title = figs[at].closest<HTMLElement>('[data-media-name]')!.dataset.mediaName!;
    // The other answers' pictures of this screen load now, so flipping between them does not blink.
    for (const of of new Set(shots.map(s => s.of))) if (of !== on.of) { const img = figs[nearest(shots, { ...on, of })]?.querySelector('img'); if (img) img.loading = 'eager'; }
    stage.querySelector('.fe-dv-stage-name')!.textContent = on.screen;
    stage.querySelector('.fe-dv-stage-at')!.textContent = screens.length > 1 ? `${screens.indexOf(on.screen) + 1} of ${screens.length}` : '';
    for (const part of ['theme', 'size'] as const) {
      const host = stage.querySelector<HTMLElement>(`[data-var="${part}"]`)!;
      const other = part === 'theme' ? 'size' : 'theme';
      const values = [...new Set(mine.filter(s => s.screen === on.screen).map(s => s[part]).filter(Boolean))];
      host.hidden = values.length < 2;
      host.innerHTML = values.length < 2 ? '' : values.map(v => {
        const there = mine.some(s => s.screen === on.screen && s[part] === v && s[other] === on[other]);
        return `<button type="button" class="btn" data-size="sm" data-value="${esc(v)}" aria-pressed="${v === on[part]}" title="${there ? word(v) : `${word(v)}, in another ${other === 'size' ? 'width' : 'theme'}`}">${word(v)}</button>`;
      }).join('');
    }
    stage.querySelectorAll<HTMLElement>('.fe-dv-stage-pick').forEach(b => {
      const is = b.dataset.screen === on.screen;
      b.hidden = !screens.includes(b.dataset.screen!);
      // The small pictures follow the light or dark asked for.
      const img = b.querySelector('img'), src = figs[nearest(shots, { screen: b.dataset.screen!, theme: theme || on.theme, size: '', of: on.of })]?.dataset.src;
      if (img && src && img.getAttribute('src') !== src) img.src = src;
      if (is) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      // Only the row of small pictures moves, never the page.
      const rail = b.parentElement!;
      if (is && (b.offsetLeft < rail.scrollLeft || b.offsetLeft + b.offsetWidth > rail.scrollLeft + rail.clientWidth)) rail.scrollLeft = b.offsetLeft - rail.clientWidth / 2 + b.offsetWidth / 2;
    });
  }
  const go = (stage: HTMLElement, screen: string) => {
    const shots = shotsIn.get(stage)!, on = shots[now.get(stage)!];
    asked.set(stage, screen);
    show(stage, nearest(shots, { screen, theme: theme || on.theme, size: on.size, of: on.of }));
  };
  function step(stage: HTMLElement, by: 1 | -1): void {
    const shots = shotsIn.get(stage)!, on = shots[now.get(stage)!], screens = [...new Set(shots.filter(s => s.of === on.of).map(s => s.screen))];
    const i = screens.indexOf(on.screen);
    go(stage, screens[(i + by + screens.length) % screens.length]);
  }
  for (const s of stages) {
    const shots = shotsIn.get(s)!;
    show(s, nearest(shots, { ...shots[0], theme }));
  }
  box.addEventListener('click', e => {
    const t = e.target as Element, stage = t.closest<HTMLElement>('.fe-dv-stage');
    if (!stage) return;
    const by = t.closest<HTMLElement>('[data-stage]'), pick = t.closest<HTMLElement>('.fe-dv-stage-pick'), v = t.closest<HTMLElement>('.fe-dv-stage-vars [data-value]');
    if (by) step(stage, Number(by.dataset.stage) as 1 | -1);
    else if (pick) go(stage, pick.dataset.screen!);
    else if (v) {
      const shots = shotsIn.get(stage)!, on = shots[now.get(stage)!];
      // The buttons are drawn again below, so what was pressed is read first.
      const part = v.parentElement!.dataset.var!, value = v.dataset.value!;
      if (part === 'theme') {
        theme = value as Shot['theme'];
        show(stage, nearest(shots, { ...on, theme }));
        for (const other of stages) if (other !== stage) go(other, shotsIn.get(other)![now.get(other)!].screen);
      } else {
        // The width asked for wins here, even when it was only shot in the other theme.
        const same = shots.findIndex(x => x.of === on.of && x.screen === on.screen && x.size === value && x.theme === on.theme);
        show(stage, same >= 0 ? same : shots.findIndex(x => x.of === on.of && x.screen === on.screen && x.size === value));
      }
      stage.querySelector<HTMLElement>(`[data-var="${part}"] [data-value="${CSS.escape(value)}"]`)?.focus();
    }
  });
  return {
    step(within, by) {
      const s = within.querySelector<HTMLElement>('.fe-dv-stage');
      if (!s || !s.querySelector('.fe-dv-stage-rail')) return false;
      step(s, by);
      return true;
    },
    choose(within, of) {
      const s = within.querySelector<HTMLElement>('.fe-dv-stage'), shots = s && shotsIn.get(s);
      if (!s || !shots?.some(x => x.of === of)) return;
      const on = shots[now.get(s)!];
      if (on.of !== of) show(s, nearest(shots, { screen: asked.get(s) ?? on.screen, theme: theme || on.theme, size: on.size, of }));
    },
  };
}
