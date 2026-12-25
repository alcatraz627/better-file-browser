// The image preview's toolbar: zoom, actual size, rotate, flip, copy, open in the default app.
import { openSplitHtml } from './open-with';
import { UI_ICON } from './control-icons';
import { esc } from './utils';
import { errorText } from './errors';
import { flashCopied } from './copy-done';

export interface View { fit: boolean; zoom: number; rot: number; flip: boolean }
export const START_VIEW: View = { fit: true, zoom: 1, rot: 0, flip: false };

/// The picture's size on screen at zoom 1: width and height swap on a quarter turn.
export function turnedSize(w: number, h: number, rot: number): { w: number; h: number } {
  return rot % 180 === 0 ? { w, h } : { w: h, h: w };
}

/// The zoom that fits the picture inside the stage, never enlarging past actual size.
export function fitZoom(w: number, h: number, rot: number, stageW: number, stageH: number): number {
  const t = turnedSize(w, h, rot);
  if (!t.w || !t.h) return 1;
  return Math.min(1, Math.max(stageW - 32, 1) / t.w, Math.max(stageH - 32, 1) / t.h);
}

export const STEP = 1.25;
export const clampZoom = (z: number) => Math.min(16, Math.max(0.05, z));

/**
 * How much one wheel event zooms. A trackpad pinch sends dozens of tiny events
 * a second and a mouse wheel sends a few large ones, so the zoom follows the
 * size of the movement; a fixed step per event races to the limit on a pinch.
 */
export function pinchFactor(deltaY: number, lineMode = false): number {
  const px = lineMode ? deltaY * 16 : deltaY;
  return Math.exp(-Math.max(-30, Math.min(30, px)) * 0.01);
}

/** Where a picture was left: its view and how far it was scrolled. */
export interface ViewState { view: View; left: number; top: number }

/// The CSS transform for a view: the flip mirrors the screen, after the turn.
export function viewTransform(v: View): string {
  return `translate(-50%,-50%) scaleX(${v.flip ? -1 : 1}) rotate(${v.rot}deg)`;
}

const BTN = (act: string, icon: string, title: string) =>
  `<button class="btn" data-icon data-img="${act}" title="${esc(title)}" aria-label="${esc(title)}">${icon}</button>`;
const SEP = '<span class="bar-sep" aria-hidden="true"></span>';

/// Builds the toolbar and the zoomable stage inside `wrap`. `open` hands the file to its default app.
/// `start` opens the picture where another was left, and the result reports where this one is.
export function mountImageTools(wrap: HTMLElement, o: {
  href: string; name: string; path: string;
  notify: (m: string) => void;
  /** The window's own bar, for one that has room and its own Open button: the tools stand there, and no second bar is drawn. */
  bar?: HTMLElement;
  /** The picture's size in pixels, once it is known, for a window that says it in its bar. */
  onSize?: (words: string) => void;
  openNative: (path: string) => Promise<boolean>;
  /** The other ways to open the file, listed under the arrow beside Open. */
  openMore?: (anchor: HTMLElement) => void;
  start?: ViewState;
}): { state: () => ViewState } {
  const tools = `
      ${BTN('in', UI_ICON.zoomIn, 'Zoom in')}
      ${BTN('out', UI_ICON.zoomOut, 'Zoom out')}
      ${BTN('fit', UI_ICON.fit, 'Fit the picture in the panel')}
      ${BTN('actual', UI_ICON.actualSize, 'Show at 100%')}
      ${o.bar ? '<span class="fe-ql-dim" title="Zoom"></span>' : ''}
      ${SEP}
      ${BTN('rotate', UI_ICON.rotate, 'Turn a quarter clockwise')}
      ${BTN('flip', UI_ICON.flip, 'Mirror left to right')}
      ${SEP}
      ${BTN('copy', UI_ICON.copyImage, 'Copy the picture as shown')}`;
  const open = o.openMore ? openSplitHtml('data-img="open"', 'data-img="open-more"') : BTN('open', UI_ICON.external, 'Open in the default app');
  wrap.innerHTML = `${o.bar ? '' : `<div class="bar fe-ql-imgbar" role="toolbar" aria-label="Image tools">${tools}${SEP}${open}</div>`}
    <div class="fe-ql-imgstage"><div class="fe-ql-imgsizer"><img class="fe-ql-img" src="${esc(o.href)}" alt="${esc(o.name)}" draggable="false"></div></div>
    ${o.bar ? '' : '<div class="fe-ql-dim"></div>'}`;
  // A window keeps its bar from picture to picture, so each one brings a fresh box whose clicks are its own.
  const box = document.createElement('span');
  box.className = 'fe-ql-imgbar';
  box.setAttribute('role', 'toolbar');
  box.setAttribute('aria-label', 'Image tools');
  box.innerHTML = tools;
  o.bar?.replaceChildren(box);
  const bar = o.bar ? box : wrap.querySelector<HTMLElement>('.fe-ql-imgbar')!;
  const stage = wrap.querySelector<HTMLElement>('.fe-ql-imgstage')!;
  const sizer = wrap.querySelector<HTMLElement>('.fe-ql-imgsizer')!;
  const img = wrap.querySelector<HTMLImageElement>('img.fe-ql-img')!;
  const dim = (o.bar ? box : wrap).querySelector<HTMLElement>('.fe-ql-dim')!;
  let v: View = { ...(o.start?.view ?? START_VIEW) };

  const natural = () => ({ w: img.naturalWidth, h: img.naturalHeight });
  const zoomNow = () => v.fit ? fitZoom(natural().w, natural().h, v.rot, stage.clientWidth, stage.clientHeight) : v.zoom;
  const draw = () => {
    const n = natural();
    if (!n.w) return;
    const z = zoomNow();
    const t = turnedSize(n.w * z, n.h * z, v.rot);
    sizer.style.width = `${t.w}px`; sizer.style.height = `${t.h}px`;
    img.style.width = `${n.w * z}px`; img.style.height = `${n.h * z}px`;
    img.style.transform = viewTransform(v);
    dim.textContent = `${o.bar ? '' : `${n.w} × ${n.h} · `}${Math.round(z * 100)}%`;
    wrap.dataset.zoom = String(Math.round(z * 100));
    wrap.dataset.rot = String(v.rot);
    wrap.dataset.flip = v.flip ? '1' : '0';
    stage.classList.toggle('can-pan', stage.scrollWidth > stage.clientWidth || stage.scrollHeight > stage.clientHeight);
  };
  const first = () => {
    draw();
    if (natural().w) o.onSize?.(`${natural().w} × ${natural().h}`);
    if (o.start) { stage.scrollLeft = o.start.left; stage.scrollTop = o.start.top; }
  };
  if (img.complete) first(); else img.addEventListener('load', first, { once: true });
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { if (v.fit) draw(); }).observe(stage);

  /** Change the view while the picture stays put under a point on screen, so zooming goes where you are looking. */
  const zoomAround = (next: View, x: number, y: number) => {
    const a = sizer.getBoundingClientRect();
    const fx = a.width ? (x - a.left) / a.width : 0.5, fy = a.height ? (y - a.top) / a.height : 0.5;
    v = next;
    draw();
    const b = sizer.getBoundingClientRect();
    stage.scrollLeft += b.left + fx * b.width - x;
    stage.scrollTop += b.top + fy * b.height - y;
  };
  const middle = (): [number, number] => {
    const r = stage.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };

  const copy = async () => {
    try {
      const reply = await new Promise<{ ok: boolean; base64?: string; type?: string; error?: string }>(res =>
        chrome.runtime.sendMessage({ type: 'bfb-fetch-image', url: new URL(o.href, location.href).href }, r => res(r ?? { ok: false, error: 'no reply' })));
      if (!reply.ok || !reply.base64) throw new Error(reply.error || 'could not read the image');
      const bytes = Uint8Array.from(atob(reply.base64), c => c.charCodeAt(0));
      const src = URL.createObjectURL(new Blob([bytes], { type: reply.type || 'image/png' }));
      const pic = new Image();
      await new Promise((ok, bad) => { pic.onload = ok; pic.onerror = () => bad(new Error('cannot decode the image')); pic.src = src; });
      const n = { w: pic.naturalWidth, h: pic.naturalHeight };
      const t = turnedSize(n.w, n.h, v.rot);
      const cv = document.createElement('canvas');
      cv.width = t.w; cv.height = t.h;
      const ctx = cv.getContext('2d')!;
      ctx.translate(t.w / 2, t.h / 2);
      ctx.scale(v.flip ? -1 : 1, 1);
      ctx.rotate(v.rot * Math.PI / 180);
      ctx.drawImage(pic, -n.w / 2, -n.h / 2);
      URL.revokeObjectURL(src);
      const png = await new Promise<Blob | null>(res => cv.toBlob(res, 'image/png'));
      if (!png) throw new Error('could not encode the image');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
      flashCopied(bar.querySelector<HTMLElement>('[data-img="copy"]'));
    } catch (e) { o.notify(errorText(e, 'Copying the image')); }
  };

  const act = (a: string) => {
    if (a === 'in' || a === 'out') { zoomAround({ ...v, zoom: clampZoom(zoomNow() * (a === 'in' ? STEP : 1 / STEP)), fit: false }, ...middle()); return; }
    else if (a === 'fit') v = { ...v, fit: true };
    else if (a === 'actual') { zoomAround({ ...v, zoom: 1, fit: false }, ...middle()); return; }
    else if (a === 'rotate') v = { ...v, rot: (v.rot + 90) % 360 };
    else if (a === 'flip') v = { ...v, flip: !v.flip };
    else if (a === 'copy') { void copy(); return; }
    else if (a === 'open') { void o.openNative(o.path).then(ok => { if (!ok) o.notify('Could not open it'); }); return; }
    draw();
  };
  bar.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-img]');
    if (b?.dataset.img === 'open-more') o.openMore?.(b);
    else if (b) act(b.dataset.img!);
  });
  // A pinch, or a wheel with ⌘ or ⌃, zooms at the pointer.
  stage.addEventListener('wheel', e => {
    if (!(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    zoomAround({ ...v, zoom: clampZoom(zoomNow() * pinchFactor(e.deltaY, e.deltaMode === 1)), fit: false }, e.clientX, e.clientY);
  }, { passive: false });
  // Two fingers zoom where they are, and carry the picture with them.
  let pinch: { d: number; x: number; y: number } | null = null;
  const fingers = (e: TouchEvent) => { const [a, b] = [e.touches[0], e.touches[1]]; return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; };
  stage.addEventListener('touchstart', e => { if (e.touches.length === 2) { e.preventDefault(); pinch = fingers(e); } }, { passive: false });
  stage.addEventListener('touchmove', e => {
    if (!pinch || e.touches.length !== 2) return;
    e.preventDefault();
    const f = fingers(e);
    zoomAround({ ...v, zoom: clampZoom(zoomNow() * f.d / pinch.d), fit: false }, f.x, f.y);
    stage.scrollLeft -= f.x - pinch.x; stage.scrollTop -= f.y - pinch.y;
    pinch = f;
  }, { passive: false });
  stage.addEventListener('touchend', e => { if (e.touches.length < 2) pinch = null; });
  // A picture bigger than the stage can be dragged around. A finger scrolls it by itself.
  stage.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' || e.button !== 0 || !stage.classList.contains('can-pan')) return;
    let x = e.clientX, y = e.clientY;
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('panning');
    const move = (m: PointerEvent) => {
      stage.scrollLeft -= m.clientX - x;
      stage.scrollTop -= m.clientY - y;
      x = m.clientX; y = m.clientY;
    };
    const end = () => {
      stage.classList.remove('panning');
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerup', end);
      stage.removeEventListener('pointercancel', end);
    };
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
  });
  // A double click goes to actual size at that spot, and back to fit.
  stage.addEventListener('dblclick', e => {
    if (!v.fit) { v = { ...v, fit: true }; draw(); return; }
    zoomAround({ ...v, fit: false, zoom: zoomNow() < 1 ? 1 : 2 }, e.clientX, e.clientY);
  });
  return { state: () => ({ view: { ...v }, left: stage.scrollLeft, top: stage.scrollTop }) };
}
