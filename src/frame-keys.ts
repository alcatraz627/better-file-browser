// Runs inside a web page shown in a frame, such as an HTML file in the folder
// preview. Once such a page is clicked it has the keyboard, and the explorer
// around it hears nothing, so Esc would no longer close the preview. This
// passes on the keys the page itself has no use for; preview.ts decides what
// each one does.
export const FRAME_KEY = 'bfb-frame-key';

if (window !== top && parent === top) {
  window.addEventListener('keydown', e => {
    const t = e.target as HTMLElement | null;
    // Typing, and the keys that work a focused control, stay with the page. Esc always passes.
    if (e.key !== 'Escape' && t?.closest?.('a[href], button, input, select, textarea, summary, video, audio, [contenteditable]')) return;
    const { key, code, shiftKey, altKey, metaKey, ctrlKey } = e;
    // The page's own handlers run after this one; a key they use is theirs.
    setTimeout(() => { if (!e.defaultPrevented) parent.postMessage({ type: FRAME_KEY, key, code, shiftKey, altKey, metaKey, ctrlKey }, '*'); });
  });
}
