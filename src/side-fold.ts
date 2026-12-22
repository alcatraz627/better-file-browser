// The sidebar's sections fold under their headings, and stay as they were left
// on every page.
import { els } from './el';
import { DISCLOSE } from './icons';
import { foldTo } from './motion';
import { setPref } from './storage';

export function foldSections(tooltips: boolean): void {
  const collapsedPref = setPref('bfb-sidebar-collapsed-v1');
  const sections = els<HTMLElement>('#fe-side .fe-sec[data-collapse]');
  const collapsed = (): Set<string> => collapsedPref.get();
  const applyCollapsed = (keys: Set<string>): void => {
    for (const section of sections) {
      const key = section.dataset.collapse!;
      const isCollapsed = keys.has(key);
      section.classList.toggle('fe-collapsed', isCollapsed);
      const toggle = section.querySelector<HTMLButtonElement>('.fe-sh-collapse')!;
      const label = toggle.dataset.label!;
      toggle.setAttribute('aria-expanded', String(!isCollapsed));
      toggle.setAttribute('aria-label', `${isCollapsed ? 'Expand' : 'Collapse'} ${label}`);
      if (tooltips) toggle.title = `${isCollapsed ? 'Expand' : 'Collapse'} ${label}`;
      else toggle.removeAttribute('title');
    }
  };
  for (const section of sections) {
    const header = section.querySelector<HTMLElement>(':scope > .fe-sh')!;
    const labelNode = header.querySelector<HTMLElement>('.fe-sh-label')!;
    const label = labelNode.textContent!.trim();
    const key = section.dataset.collapse!;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'fe-sh-collapse';
    toggle.id = `fe-sec-toggle-${key}`;
    toggle.dataset.label = label;
    toggle.innerHTML = DISCLOSE;
    toggle.append(labelNode);
    toggle.addEventListener('click', () => {
      const keys = collapsed(), open = keys.delete(key);
      if (!open) keys.add(key);
      // The choice is saved at once; only the look waits for the fold to finish.
      collapsedPref.set(keys);
      toggle.setAttribute('aria-expanded', String(open));   // the chevron turns as the fold starts
      foldTo(section, open, o => { section.classList.toggle('fe-collapsed', !o); }, () => applyCollapsed(collapsed()));
    });
    header.prepend(toggle);
  }
  applyCollapsed(collapsed());
  collapsedPref.onChange(() => applyCollapsed(collapsed()));
}
