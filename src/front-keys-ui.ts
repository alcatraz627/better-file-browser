// The box at the top of a Markdown file that lists its front matter: a key bfb
// acts on carries a small mark for what it takes and says on hover what it
// does, and one that looks like a slip gets a dashed line. Where bfb can tell
// what was meant, a click puts it right in the file.
import { frontKey, slipIn, fixSlip, isNote, type KeyKind } from './front-keys';
import { UI_ICON } from './control-icons';
import { getSettings, homeDir } from './storage';
import { pageDoc } from './page-doc';
import type { Toast } from './toast';

const MARK: Record<KeyKind, string> = {
  yesno: UI_ICON.circleCheck, choice: UI_ICON.list, time: UI_ICON.clock, list: UI_ICON.tag, text: UI_ICON.fmtHeading, auto: UI_ICON.refresh,
};

/** Whether a file sits in the notes folder, where the notes keys mean something. */
export function inNotesFolder(path: string): boolean {
  const root = (getSettings().notesRoot ?? '').replace(/^~(?=\/|$)/, homeDir(path).replace(/\/$/, ''));
  return !!root && path.startsWith(root.replace(/\/$/, '') + '/');
}

/** Mark up every front matter box not marked yet. */
export function dressFrontMatter(toast: Toast): void {
  document.querySelectorAll<HTMLElement>('.fe-md-fm:not([data-dressed])').forEach(box => {
    box.dataset.dressed = '';
    let path = '';
    try { path = decodeURIComponent(new URL(box.dataset.fmBase || location.href, location.href).pathname); } catch { /* an odd address: treat it as any file */ }
    const dts = [...box.querySelectorAll<HTMLElement>('dt')];
    const inNotes = isNote(inNotesFolder(path), dts.map(d => d.textContent!.trim()));
    const onPage = !!box.closest('#fe-page');
    dts.forEach(dt => {
      const key = dt.textContent!.trim(), dd = dt.nextElementSibling as HTMLElement | null;
      const raw = dd?.querySelector('time')?.getAttribute('datetime') ?? dd?.textContent ?? '';
      const known = frontKey(key, inNotes);
      if (known) {
        dt.classList.add('known');
        dt.title = known.does;
        dt.insertAdjacentHTML('afterbegin', `<span class="fe-fm-ico" aria-hidden="true">${MARK[known.kind]}</span>`);
        if (key === 'color' && known.choices!.includes(raw.trim())) dd?.insertAdjacentHTML('afterbegin', `<span class="fe-fm-dot" style="background:var(--nc-${raw.trim()})"></span>`);
      }
      const slip = slipIn(key, raw, inNotes);
      if (!slip) return;
      const el = slip.part === 'key' ? dt : dd!;
      el.classList.add('odd');
      const fixable = onPage && !!slip.fix && !!pageDoc();
      el.title = fixable ? `${slip.say} · Click to change it to ${slip.fix}` : slip.say;
      if (!fixable) return;
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      const fix = () => void pageDoc()?.save(t => fixSlip(t, slip)).then(ok => { if (ok) toast(`Changed to ${slip.fix}`); });
      el.addEventListener('click', fix);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fix(); } });
    });
  });
}
