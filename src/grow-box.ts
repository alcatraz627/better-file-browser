// The grip under a text box people write in. The box grows with its words on
// its own (CSS field-sizing); dragging the grip gives it more room than that,
// and a double click gives the room back.

/** The grip, placed straight after its textarea. */
export const gripHtml = '<span class="fe-grip" title="Drag for more room" aria-hidden="true"></span>';

const boxOf = (t: EventTarget | null) => {
  const grip = (t as Element | null)?.closest?.('.fe-grip');
  const ta = grip?.previousElementSibling;
  return ta instanceof HTMLTextAreaElement ? ta : null;
};

/** Wire every grip under `root`, those drawn later included. */
export function initGrips(root: HTMLElement): void {
  root.addEventListener('pointerdown', e => {
    const ta = boxOf(e.target);
    if (!ta || e.button) return;
    e.preventDefault();   // the caret stays in the box
    const grip = e.target as HTMLElement, from = e.clientY, was = ta.offsetHeight;
    grip.setPointerCapture(e.pointerId);
    const move = (m: PointerEvent) => { ta.style.minHeight = `${Math.max(32, Math.min(was + m.clientY - from, innerHeight * 0.7))}px`; };
    const stop = () => { grip.removeEventListener('pointermove', move); grip.removeEventListener('pointerup', stop); grip.removeEventListener('pointercancel', stop); };
    grip.addEventListener('pointermove', move);
    grip.addEventListener('pointerup', stop);
    grip.addEventListener('pointercancel', stop);
  });
  root.addEventListener('dblclick', e => { const ta = boxOf(e.target); if (ta) ta.style.minHeight = ''; });
}
