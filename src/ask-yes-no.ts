// A yes or no question in the app's own style, for the few actions that need one.
// Esc, a click away and the Cancel button all answer no.
import { esc } from './utils';
import { UI_ICON } from './control-icons';
import { openLayer } from './layer';

/** What is asked. The title names the action and the thing ("Replace answer?"), and `yes` repeats them. `note` is the one
 *  fact that matters before saying yes. Where a thing can be brought back, do it at once and offer Undo instead. */
export interface YesNo { title: string; yes: string; icon: string; note?: string; danger?: boolean }

export function askYesNo({ title, yes, icon, note = '', danger = false }: YesNo): Promise<boolean> {
  return new Promise(resolve => {
    const root = document.createElement('div');
    root.className = 'fe-dlg fe-yesno';
    root.innerHTML = `<div class="fe-dlg-bg scrim"></div>
      <div class="panel fe-yesno-box" role="alertdialog" aria-labelledby="fe-yesno-t"${note ? ' aria-describedby="fe-yesno-n"' : ''} tabindex="-1">
        <div class="fe-yesno-head"><span class="fe-dlg-tile" style="--tone:var(${danger ? '--tone-danger' : '--ac'})" aria-hidden="true">${icon}</span>
          <div><b id="fe-yesno-t">${esc(title)}</b>${note ? `<p id="fe-yesno-n">${esc(note)}</p>` : ''}</div></div>
        <div class="fe-yesno-acts">
          <button type="button" class="btn" data-a="no">${UI_ICON.close}Cancel</button>
          <button type="button" class="btn" data-variant="solid"${danger ? ' data-tone="danger"' : ''} data-a="yes">${icon}${esc(yes)}</button>
        </div>
      </div>`;
    (document.getElementById('fe') ?? document.body).append(root);
    let answer = false;
    const layer = openLayer(root, {
      kind: 'dialog', place: 'none', backdrop: root.querySelector<HTMLElement>('.fe-dlg-bg'),
      focus: root.querySelector<HTMLElement>('[data-a="no"]')!,
      onClose: () => { root.remove(); resolve(answer); },
    });
    root.addEventListener('click', e => {
      const a = (e.target as Element).closest<HTMLElement>('[data-a]')?.dataset.a;
      if (!a) return;
      answer = a === 'yes';
      layer.close('pick');
    });
  });
}
