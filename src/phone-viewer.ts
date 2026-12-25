// A picture or a document opened over the list on a phone: its name, the ones
// before and after it, one "…" for everything else, and Close. A swipe goes to
// the next one too, unless the picture is larger than the screen.
import { buttonSheet, type SheetRow } from './button-sheet';
import { UI_ICON } from './control-icons';

const FAR = 56;   // how far a finger goes sideways before it is a swipe
const KEPT = '#fe-ql-close,#fe-ql-prev,#fe-ql-next,#fe-ql-more,#fe-ql-dock,#fe-ql-size,#fe-ql-list,#fe-ql-modes *';

// Short names for the rows; a button with none here goes by its tooltip, without the key that names.
const NAMES: Record<string, string> = {
  'fe-ql-copy': 'Copy file', 'fe-ql-rename': 'Rename', 'fe-ql-open': 'Raw file', 'fe-ql-go': 'Open here', 'fe-ql-tab': 'Keep as a tab',
  'fe-ql-app': 'Open on the Mac', 'fe-ql-app-more': 'Open with', 'fe-ql-term': 'Terminal', 'fe-ql-ai-btn': 'Ask',
  fit: 'Fit', actual: 'Full size', rotate: 'Turn', flip: 'Mirror', copy: 'Copy picture', open: 'Open on the Mac', 'open-more': 'Open with',
};
const words = (b: HTMLElement) => NAMES[b.id || b.dataset.img || ''] ?? (b.title || b.ariaLabel || '').replace(/\s*\(.*\)$/, '');

export function phoneViewer(): void {
  const hdr = document.getElementById('fe-ql-hdr'), body = document.getElementById('fe-ql-body'), shut = document.getElementById('fe-ql-close');
  if (!hdr || !body || !shut) return;
  const more = document.createElement('button');
  Object.assign(more, { id: 'fe-ql-more', type: 'button', className: 'btn', title: 'More', innerHTML: UI_ICON.more });
  more.dataset.icon = '';
  more.setAttribute('aria-label', 'More');
  shut.before(more);
  more.addEventListener('click', () => {
    const rows: SheetRow[] = [...hdr.querySelectorAll<HTMLButtonElement>('.btn')]
      .filter(b => !b.matches(KEPT) && !b.disabled && !b.closest('[hidden]') && b.style.display !== 'none' && words(b))
      .map(b => ({ label: words(b), from: b }));
    buttonSheet(more, rows, 'below');
  });
  let from: { x: number; y: number } | null = null;
  body.addEventListener('touchstart', e => {
    const stage = (e.target as Element).closest('.fe-ql-imgstage');
    from = stage && e.touches.length === 1 && !stage.classList.contains('can-pan') ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  }, { passive: true });
  body.addEventListener('touchend', e => {
    if (!from || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - from.x, dy = e.changedTouches[0].clientY - from.y;
    from = null;
    if (Math.abs(dx) > FAR && Math.abs(dx) > 1.5 * Math.abs(dy)) document.getElementById(dx < 0 ? 'fe-ql-next' : 'fe-ql-prev')?.click();
  });
}
