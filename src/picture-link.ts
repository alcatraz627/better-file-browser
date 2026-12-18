// Comments on a picture in the preview: a numbered pin or box over the picture
// for each thread, and a way to click a point or drag a box for a new one. The
// comments panel talks to it the way it talks to a web page (page-link.ts), so
// threads, replies and agents work the same, and a box an agent draws with
// `bfb-docs comments new pic.png --box X,Y,W,H` shows here.
import type { PageLink, PagePlace } from './page-link';
import type { PageSpot } from './page-anchor';
import type { PageMark } from './page-wire';

const clamp = (v = 0) => Math.round(Math.min(Math.max(v, 0), 1) * 1e4) / 1e4;
/** Smaller than this, in screen pixels either way, a drag is a click on a point. */
const DRAG_MIN = 6;

/** A spot on a picture: a point, or a box when it has a size. Matches page_spots.picture_spot. */
export const pictureSpot = (x: number, y: number, w?: number, h?: number): PageSpot => w !== undefined && h !== undefined
  ? { kind: 'el', tag: 'img', text: 'Box on the picture', fx: clamp(x), fy: clamp(y), fw: clamp(w), fh: clamp(h) }
  : { kind: 'el', tag: 'img', text: 'Point on the picture', fx: clamp(x), fy: clamp(y) };

export function linkPicture(o: {
  /** The box the picture is drawn in, which grows and shrinks with its zoom. */
  sizer: () => HTMLElement | null;
  comment: (p: PagePlace) => void;
  open: (id: string) => void;
  picking: (on: boolean) => void;
}): PageLink {
  let layer: HTMLElement | null = null;
  let marks: PageMark[] = [];
  let pick: AbortController | null = null;

  const host = () => {
    const s = o.sizer();
    if (!s) return null;
    if (layer?.parentElement !== s) {
      layer?.remove();
      layer = document.createElement('span');
      layer.className = 'fe-dv-marks fe-cm-pic';
      layer.setAttribute('aria-hidden', 'true');
      layer.addEventListener('click', e => {
        const id = (e.target as Element).closest<HTMLElement>('[data-id]')?.dataset.id;
        if (id) { e.stopPropagation(); o.open(id); }
      });
      s.append(layer);
    }
    return layer;
  };
  const markHtml = (m: PageMark, n: string) => {
    const el = m.el ?? {}, box = el.fw !== undefined && el.fh !== undefined;
    return `<span class="fe-dv-mark${box ? '' : ' pin'}" data-look="${m.look}"${m.id ? ` data-id="${m.id}"` : ''} style="--x:${clamp(el.fx)};--y:${clamp(el.fy)};--w:${box ? clamp(el.fw) : 0};--h:${box ? clamp(el.fh) : 0}"><b>${n}</b></span>`;
  };
  const paint = () => {
    const l = host();
    if (l) l.innerHTML = marks.map((m, i) => markHtml(m, m.id ? String(i + 1) : '+')).join('');
  };

  const stop = () => {
    if (!pick) return;
    pick.abort(); pick = null;
    o.sizer()?.classList.remove('fe-cm-picking');
    o.picking(false);
  };
  // Click for a point, drag for a box. The picture's own pan and zoom wait while this runs.
  const take = () => {
    const s = o.sizer();
    if (!s) return;
    stop();
    pick = new AbortController();
    const signal = pick.signal, opts = { capture: true, signal };
    s.classList.add('fe-cm-picking');
    o.picking(true);
    let from: { x: number; y: number } | null = null, ghost: HTMLElement | null = null;
    const at = (e: PointerEvent) => { const r = s.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, r }; };
    s.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      from = at(e);
      s.setPointerCapture(e.pointerId);
      ghost = document.createElement('span');
      ghost.className = 'fe-dv-mark';
      ghost.dataset.look = 'on';
      host()?.append(ghost);
    }, opts);
    s.addEventListener('pointermove', e => {
      if (!from || !ghost) return;
      e.stopPropagation();
      const p = at(e);
      ghost.style.cssText = `--x:${clamp(Math.min(from.x, p.x))};--y:${clamp(Math.min(from.y, p.y))};--w:${clamp(Math.abs(p.x - from.x))};--h:${clamp(Math.abs(p.y - from.y))}`;
    }, opts);
    s.addEventListener('pointerup', e => {
      if (!from) return;
      e.stopPropagation();
      const p = at(e), a = from;
      const box = Math.abs(p.x - a.x) * p.r.width > DRAG_MIN && Math.abs(p.y - a.y) * p.r.height > DRAG_MIN;
      ghost?.remove();
      stop();
      o.comment({ spot: box ? pictureSpot(Math.min(a.x, p.x), Math.min(a.y, p.y), Math.abs(p.x - a.x), Math.abs(p.y - a.y)) : pictureSpot(a.x, a.y), span: null });
    }, opts);
  };

  return {
    draw: (threads, draft) => {
      marks = threads.filter(({ t }) => t.anchor.spot?.fx !== undefined).map(({ t, look }) => ({ id: t.id, look, el: t.anchor.spot }));
      if (draft) marks.push(draft);
      paint();
    },
    reveal: id => layer?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }),
    take,
    stop,
    state: id => marks.some(m => m.id === id) ? 'shown' : 'unknown',
    markFor: p => ({ id: '', look: 'on', el: p.spot }),
    keepPlace: () => {},
    close: () => { stop(); layer?.remove(); layer = null; },
  };
}
