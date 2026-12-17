// One pixel of canvas turns any colour the browser can compute (oklch, color-mix)
// into plain numbers, for files other programs read and for drawing.
let ctx: CanvasRenderingContext2D | null = null;

/** Red, green and blue from 0 to 255, and how solid it is from 0 to 1; null for nothing at all. */
export function rgbaOf(c: string): [r: number, g: number, b: number, a: number] | null {
  if (!c || c === 'transparent') return null;
  ctx ??= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = c;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return a ? [r, g, b, Math.round(a / 255 * 100) / 100] : null;
}

export function plainColour(c: string): { hex: string; alpha: number } | null {
  const p = rgbaOf(c);
  return p && { hex: `#${p.slice(0, 3).map(n => n.toString(16).padStart(2, '0')).join('')}`, alpha: p[3] };
}
