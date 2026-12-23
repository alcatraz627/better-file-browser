// Comments drawn on a web page opened from disk: the tinted words, the pins on
// pictures and buttons, and the Comment button beside a selection. It runs
// inside the page, in bfb's preview or opened on its own, and takes its orders
// from the comments panel (page-link.ts). Highlights are painted by the browser
// over the text, so the page's own elements are never wrapped or moved.
import { findQuote, makeQuote } from './site-marks-anchor';
import { squeezeText, type PageSpot } from './page-anchor';
import { cssPath } from './css-path';
import type { FromPage, PageMark, ToPage } from './page-wire';
import { UI_ICON } from './control-icons';
import { goSpot } from './nav';

const SKIP = 'script,style,template,noscript,title,textarea,bfb-page-marks';
const TEXT_MAX = 300;

const STYLE = `
:host{all:initial}
*{box-sizing:border-box}
.root{--bg:#fff;--tx:#1b2430;--mt:#586474;--bd:rgb(20 30 50 / .14);--ac:#274c9e;font:13px/1.4 -apple-system,system-ui,sans-serif;color:var(--tx)}
.root.dark{--bg:#262d37;--tx:#eef1f6;--mt:#a5b0bf;--bd:rgb(255 255 255 / .14);--ac:#a9c1f5}
.root>*{position:fixed;z-index:2147483646}
[hidden]{display:none!important}
button{font:inherit;color:inherit;cursor:pointer}
.add{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 11px;border:1px solid var(--bd);border-radius:999px;background:var(--bg);font-weight:500;box-shadow:0 4px 14px rgb(0 0 0 / .22)}
.add:hover{color:var(--ac)}
.add svg{width:13px;height:13px}
.pin{width:22px;height:22px;margin:-22px 0 0 -2px;padding:0;display:grid;place-items:center;border:1.5px solid var(--bg);border-radius:11px 11px 11px 3px;background:var(--ac);color:var(--bg);box-shadow:0 2px 6px rgb(0 0 0 / .35)}
.pin svg{width:11px;height:11px;stroke-width:2.6}
.pin.done{opacity:.5}
.pin.on{width:28px;height:28px;margin:-28px 0 0 -2px;border-radius:14px 14px 14px 3px;outline:3px solid color-mix(in srgb,var(--ac) 35%,transparent)}
.box{pointer-events:none;border:2px solid var(--ac);border-radius:4px;background:color-mix(in srgb,var(--ac) 12%,transparent)}
.tip{pointer-events:none;max-width:280px;height:22px;padding:0 8px;border-radius:6px;background:var(--ac);color:var(--bg);font-size:12px;line-height:22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ask{left:50%;top:12px;transform:translateX(-50%);display:inline-flex;align-items:center;gap:10px;height:32px;padding:0 5px 0 14px;border:1px solid var(--bd);border-radius:999px;background:var(--bg);box-shadow:0 4px 14px rgb(0 0 0 / .22);white-space:nowrap}
.ask button{height:22px;padding:0 9px;border:0;border-radius:999px;background:color-mix(in srgb,var(--tx) 9%,transparent)}
.root>*:focus-visible,.ask button:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
@media print{.root{display:none}}`;
const LIGHTS = `
::highlight(bfb-pm){background-color:rgb(82 130 235 / .24)}
::highlight(bfb-pm-done){text-decoration:underline dashed 1px rgb(120 140 170 / .8);text-underline-offset:3px}
::highlight(bfb-pm-on){background-color:rgb(82 130 235 / .48)}
html[data-bfb-picking],html[data-bfb-picking] *{cursor:crosshair!important}`;

/** The page's words with every space taken out, and the text nodes they came from. */
interface PageText { s: string; nodes: Text[]; from: number[] }

export interface PageMarks {
  hear(m: ToPage): void;
  /** Open what hides a comment's spot and bring it into view. */
  reveal(id: string): Promise<void>;
  /** Where a comment's spot is in the window now. */
  boxOf(id: string): DOMRect | null;
  stop(): void;
}

/** Draw comments on this page and answer the panel. `say` sends to whoever holds the panel. */
export function startPageMarks(say: (m: FromPage) => void): PageMarks {
  const ends = new AbortController(), signal = ends.signal;
  const host = document.createElement('bfb-page-marks');
  const shadow = host.attachShadow({ mode: 'open' });
  shadow.innerHTML = `<style>${STYLE}</style><div class="root"></div>`;
  const root = shadow.querySelector<HTMLElement>('.root')!;
  const lights = document.createElement('style');
  lights.textContent = LIGHTS;
  document.documentElement.append(host, lights);
  // The controls follow the page's own background, not the Mac's appearance.
  const dress = () => {
    const rgb = [document.body, document.documentElement].map(e => getComputedStyle(e).backgroundColor.match(/[\d.]+/g)?.map(Number)).find(c => c && (c[3] ?? 1) > .5 && c.length >= 3);
    root.classList.toggle('dark', rgb ? rgb[0] * .3 + rgb[1] * .59 + rgb[2] * .11 < 128 : matchMedia('(prefers-color-scheme: dark)').matches && getComputedStyle(document.documentElement).colorScheme.includes('dark'));
  };

  // The page's words.
  let cached: PageText | null = null;
  const words = (): PageText => {
    if (cached) return cached;
    const out: PageText = { s: '', nodes: [], from: [] };
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement?.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const parts: string[] = [];
    let at = 0;
    while (walk.nextNode()) {
      const t = walk.currentNode as Text, s = squeezeText(t.data).s;
      if (!s) continue;
      out.nodes.push(t); out.from.push(at); parts.push(s); at += s.length;
    }
    out.s = parts.join('');
    return cached = out;
  };
  const pointAt = (t: PageText, i: number): [Text, number] => {
    let lo = 0, hi = t.from.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (t.from[mid] <= i) lo = mid; else hi = mid - 1; }
    return [t.nodes[lo], squeezeText(t.nodes[lo].data).o[i - t.from[lo]]];
  };
  const rangeOf = (start: number, end: number): Range => {
    const t = words(), r = document.createRange();
    const [a, ao] = pointAt(t, start), [b, bo] = pointAt(t, end - 1);
    r.setStart(a, ao); r.setEnd(b, bo + 1);
    return r;
  };
  /** The selection as indexes into the page's words, or null when it holds none. */
  const selected = (): { range: Range; start: number; end: number } | null => {
    const sel = getSelection();
    if (!sel?.rangeCount || sel.isCollapsed) return null;
    const range = sel.getRangeAt(0), t = words();
    let start = -1, end = -1;
    t.nodes.forEach((n, i) => {
      if (!range.intersectsNode(n)) return;
      const { o } = squeezeText(n.data);
      const lo = n === range.startContainer ? o.filter(v => v < range.startOffset).length : 0;
      const hi = n === range.endContainer ? o.filter(v => v < range.endOffset).length : o.length;
      if (hi <= lo) return;
      if (start < 0) start = t.from[i] + lo;
      end = t.from[i] + hi;
    });
    return start >= 0 && end > start ? { range, start, end } : null;
  };

  // Elements.
  const labelOf = (el: Element): string => {
    const own = ['alt', 'aria-label', 'title', 'placeholder'].map(a => el.getAttribute(a)?.trim()).find(Boolean);
    const src = el.getAttribute('src')?.split(/[?#]/)[0].split('/').pop();
    const text = (el instanceof HTMLElement ? el.innerText : el.textContent ?? '').replace(/\s+/g, ' ').trim();
    return (own || (src && !src.startsWith('data:') ? src : '') || text).slice(0, 80);
  };
  /** The whole picture for a press on a line inside a drawing, and the page itself for a press on nothing. */
  const wholeOf = (el: Element): Element => el.closest('svg') ?? (el === document.documentElement ? document.body : el);
  const spotOn = (el: Element, x: number, y: number): PageSpot => {
    const tag = el.tagName.toLowerCase(), all = [...document.getElementsByTagName(el.tagName)], r = el.getBoundingClientRect();
    return {
      kind: 'el', text: labelOf(el) || tag, tag, nth: all.indexOf(el), of: all.length, path: cssPath(el),
      fx: r.width ? +((x - r.left) / r.width).toFixed(4) : 0, fy: r.height ? +((y - r.top) / r.height).toFixed(4) : 0, ...around(el),
    };
  };
  const elementOf = (m: NonNullable<PageMark['el']>): Element | null => {
    const all = m.tag ? document.getElementsByTagName(m.tag) : null;
    if (all && m.nth !== undefined && all.length === m.of && all[m.nth]) return all[m.nth];
    try { const el = m.path ? document.querySelector(m.path) : null; return el && (!m.tag || el.tagName.toLowerCase() === m.tag) ? el : null; } catch { return null; }
  };

  // What has to be open to see something.
  /** The control that shows a panel: a tab, a menu button, or a link to it. */
  const openerOf = (panel: Element): HTMLElement | null => {
    const by = panel.getAttribute('aria-labelledby');
    const named = by ? document.getElementById(by) : null;
    if (named?.matches('[role=tab],button,a,summary')) return named;
    if (!panel.id) return null;
    const id = CSS.escape(panel.id);
    return document.querySelector<HTMLElement>(`[aria-controls~="${id}"],[data-tab="${id}"],[data-target="${id}"],[data-target="#${id}"],[href="#${id}"]`);
  };
  const holders = (el: Element): Element[] => { const out: Element[] = []; for (let p: Element | null = el; p; p = p.parentElement) if (p.matches('details') || openerOf(p)) out.unshift(p); return out; };
  const around = (el: Element): Pick<PageSpot, 'hash' | 'panels' | 'view'> => {
    const panels = holders(el).map(h => h.matches('details') ? (h.querySelector('summary')?.textContent ?? '').trim().slice(0, 60) : (openerOf(h)?.textContent ?? '').trim().slice(0, 60) || '#' + h.id).filter(Boolean);
    return {
      ...(location.hash && !/^#c=/.test(location.hash) ? { hash: location.hash } : {}), ...(panels.length ? { panels } : {}),
      view: { w: innerWidth, h: innerHeight, dark: matchMedia('(prefers-color-scheme: dark)').matches },
    };
  };
  const holderOf = (n: Node): Element => n.nodeType === 1 ? n as Element : n.parentElement!;
  const shows = (el: Element) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: false });
  /** Open whatever hides an element, outermost first; true once it shows. */
  const uncover = async (el: Element, hash?: string): Promise<boolean> => {
    const settle = () => new Promise(r => setTimeout(r, 260));
    if (shows(el)) return true;
    if (hash && location.hash !== hash) { goSpot(hash); await settle(); }
    for (const h of holders(el)) {
      if (h instanceof HTMLDetailsElement) h.open = true;
      else if (!shows(h)) { openerOf(h)?.click(); await settle(); }
    }
    return shows(el);
  };

  // Drawing.
  let marks: PageMark[] = [];
  const ranges = new Map<string, Range>(), spots = new Map<string, Element>(), pins = new Map<string, HTMLButtonElement>();
  let told = '';
  const draw = () => {
    ranges.clear(); spots.clear();
    const t = marks.some(m => m.quote) ? words() : null;
    for (const m of marks) {
      const hit = m.quote && findQuote(t!.s, m.quote);
      if (hit) ranges.set(m.id, rangeOf(hit.start, hit.end));
      const el = !m.quote && m.el ? elementOf(m.el) : null;
      if (el) spots.set(m.id, el);
    }
    const of = (look: PageMark['look']) => marks.filter(m => m.look === look).map(m => ranges.get(m.id)).filter(Boolean) as Range[];
    CSS.highlights.set('bfb-pm', new Highlight(...of('open')));
    CSS.highlights.set('bfb-pm-done', new Highlight(...of('done')));
    CSS.highlights.set('bfb-pm-on', new Highlight(...of('on')));
    for (const [id, b] of pins) if (!spots.has(id)) { b.remove(); pins.delete(id); }
    place();
    const found = [...ranges.keys(), ...spots.keys()];
    const hidden = found.filter(id => !shows(spots.get(id) ?? holderOf(ranges.get(id)!.startContainer)));
    const now = JSON.stringify([found, hidden]);
    if (now !== told) { told = now; say({ k: 'seen', found, hidden }); }
  };
  const place = () => {
    for (const [id, el] of spots) {
      const m = marks.find(x => x.id === id)!, r = el.getBoundingClientRect();
      let b = pins.get(id);
      if (!b) {
        b = document.createElement('button');
        b.innerHTML = UI_ICON.comment; b.title = 'Open this comment'; b.setAttribute('aria-label', 'Open this comment');
        b.addEventListener('click', () => say({ k: 'open', id }));
        pins.set(id, b); root.append(b);
      }
      b.className = `pin ${m.look}`;
      b.hidden = !shows(el) || (!r.width && !r.height);
      b.style.left = `${r.left + (m.el!.fx ?? 0) * r.width}px`;
      b.style.top = `${r.top + (m.el!.fy ?? 0) * r.height}px`;
    }
  };
  let frame = 0;
  const soon = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; place(); }); };
  // A page that rewrites itself loses its marks with the old text; look again once it settles.
  let settle = 0;
  const watcher = new MutationObserver(() => { cached = null; clearTimeout(settle); settle = window.setTimeout(() => { dress(); if (marks.length) draw(); }, 300); });
  watcher.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open', 'aria-hidden', 'src'] });

  const reveal = async (id: string) => {
    const m = marks.find(x => x.id === id), r = ranges.get(id), el = spots.get(id) ?? (r && holderOf(r.startContainer));
    if (!m || !el) return;
    const ok = await uncover(el, m.hash);
    if (ok) {
      const box = (r ?? el).getBoundingClientRect();
      if (box.top < 60 || box.bottom > innerHeight - 60 || box.left < 0 || box.right > innerWidth) holderOf(el).scrollIntoView({ block: 'center', inline: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    draw();
  };

  // Starting a comment.
  const add = document.createElement('button');
  add.className = 'add'; add.hidden = true; add.title = 'Comment on these words';
  add.innerHTML = `${UI_ICON.comment}Comment`;
  add.addEventListener('pointerdown', e => e.preventDefault());   // keep the selection
  const box = document.createElement('div'), tip = document.createElement('div'), ask = document.createElement('div');
  box.className = 'box'; tip.className = 'tip'; ask.className = 'ask';
  ask.innerHTML = '<span>Select words, or press a spot</span><button type="button" title="Stop picking (Esc)">Cancel</button>';
  box.hidden = tip.hidden = ask.hidden = true;
  root.append(box, tip, ask, add);

  const onWords = (): boolean => {
    const s = selected();
    if (!s) return false;
    const text = s.range.toString().replace(/\s+/g, ' ').trim().slice(0, TEXT_MAX);
    const spot: PageSpot = { kind: 'words', text, quote: makeQuote(words().s, s.start, s.end), ...around(holderOf(s.range.startContainer)) };
    getSelection()?.removeAllRanges(); add.hidden = true; pick(false);
    say({ k: 'comment', spot });
    return true;
  };
  add.addEventListener('click', onWords);
  let wait = 0;
  document.addEventListener('selectionchange', () => {
    clearTimeout(wait);
    wait = window.setTimeout(() => {
      const s = selected(), all = s?.range.getClientRects(), r = all?.[all.length - 1];
      add.hidden = !r;
      if (!r) return;
      add.style.top = `${Math.max(6, r.top - add.offsetHeight - 6)}px`;
      add.style.left = `${Math.min(innerWidth - add.offsetWidth - 8, Math.max(8, r.right - add.offsetWidth / 2))}px`;
    }, 120);
  }, { signal });

  let picking = false;
  function pick(on: boolean): void {
    if (on === picking) return;
    picking = on;
    document.documentElement.toggleAttribute('data-bfb-picking', on);
    ask.hidden = !on; box.hidden = tip.hidden = true;
    say({ k: 'picking', on });
  }
  ask.querySelector('button')!.addEventListener('click', () => pick(false));
  // The comments panel over the page is bfb's too, and its header can be pressed while a spot is being picked.
  const ours = (e: Event) => e.composedPath().some(n => n === host || (n as Element).localName === 'bfb-page-bar');
  addEventListener('pointermove', e => {
    if (!picking || ours(e) || !(e.target instanceof Element)) return;
    const el = wholeOf(e.target), r = el.getBoundingClientRect();
    box.hidden = tip.hidden = false;
    Object.assign(box.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    tip.textContent = [el.tagName.toLowerCase(), labelOf(el).slice(0, 40)].filter(Boolean).join(' · ');
    tip.style.left = `${Math.max(4, r.left)}px`;
    tip.style.top = `${r.top > 28 ? r.top - 26 : r.top + 4}px`;
  }, { capture: true, signal });
  addEventListener('click', e => {
    if (ours(e)) return;
    if (picking && e.target instanceof Element) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (onWords()) return;
      const spot = spotOn(wholeOf(e.target), e.clientX, e.clientY);
      pick(false);
      say({ k: 'comment', spot });
      return;
    }
    // A click on commented words opens that thread, unless it is the page's own link or control.
    if (!ranges.size || !getSelection()?.isCollapsed || (e.target as Element).closest?.('a,button,input,select,textarea,summary,label')) return;
    const at = document.caretRangeFromPoint(e.clientX, e.clientY);
    const hit = at && [...ranges].find(([, r]) => r.isPointInRange(at.startContainer, at.startOffset));
    if (hit) say({ k: 'open', id: hit[0] });
  }, { capture: true, signal });
  addEventListener('keydown', e => {
    if (picking && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); pick(false); }
    else if (picking && e.key === 'Enter' && selected()) { e.preventDefault(); e.stopImmediatePropagation(); onWords(); }
  }, { capture: true, signal });
  let top = 0;
  addEventListener('scroll', () => {
    add.hidden = true; soon();
    clearTimeout(top); top = window.setTimeout(() => say({ k: 'scrolled', x: scrollX, y: scrollY }), 150);
  }, { capture: true, passive: true, signal });
  addEventListener('resize', soon, { signal });

  const hear = (m: ToPage) => {
    if (m.k === 'draw') { marks = m.marks; draw(); }
    else if (m.k === 'reveal') void reveal(m.id);
    else if (m.k === 'take') { if (!onWords()) pick(true); }
    else if (m.k === 'pick') { if (!onWords()) pick(true); }
    else if (m.k === 'stop') pick(false);
    else if (m.k === 'scroll') scrollTo({ left: m.x, top: m.y, behavior: 'instant' });
  };
  dress();
  return {
    hear, reveal,
    boxOf: id => (ranges.get(id) ?? spots.get(id))?.getBoundingClientRect() ?? null,
    stop: () => {
      ends.abort(); watcher.disconnect(); pick(false); clearTimeout(settle); clearTimeout(wait); clearTimeout(top);
      ['bfb-pm', 'bfb-pm-done', 'bfb-pm-on'].forEach(n => CSS.highlights.delete(n));
      host.remove(); lights.remove();
    },
  };
}
