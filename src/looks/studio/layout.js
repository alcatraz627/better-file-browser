// The folder's count stands in the bar and in the foot. While both say the same thing the bar's copy
// steps aside; once the foot names a selection, the count comes back in the bar.
export function layout() {
  const count = document.getElementById('fe-count'), foot = document.getElementById('fe-status-text');
  if (count && foot) {
    const once = () => count.toggleAttribute('data-twice', count.textContent.trim() === foot.textContent.trim());
    const watch = new MutationObserver(once);
    for (const n of [count, foot]) watch.observe(n, { childList: true, characterData: true, subtree: true });
    once();
  }
}
