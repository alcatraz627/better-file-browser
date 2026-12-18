// Settings, Sidebar: how the hidden sidebar's edge behaves (how wide it is, how
// soon it opens, how far off it starts to glow, how soon it closes), and the
// network places kept in its Places list, added and taken off here as there.
import { el } from './el';
import { notes } from './notes';
import { saveSettings } from './storage';
import { diskRow, wireDisks, type NetDisk } from './network-disks';
import { networkChanged } from './finder-places';
import type { ValuedEl } from './controls';
import type { Settings } from './types';

/** Wire the Sidebar pane; the function it returns shows the saved values and the places again. */
export function initSidebarSettings(settings: Settings, toast: (m: string) => void): () => void {
  const v = (id: string) => el(id) as unknown as ValuedEl;
  const list = el('fe-st-disks');
  const draw = (disks: NetDisk[]) => {
    list.innerHTML = disks.length ? disks.map(d => diskRow(d)).join('') : '<p class="fe-set-note">None yet</p>';
  };
  // The card's + and its rows work as they do in the sidebar's Places.
  wireDisks(list.closest<HTMLElement>('.fe-set-group')!, toast, disks => { draw(disks); networkChanged(disks); });

  // Each control saves one setting; the edge reads them the next time it is used.
  const NUM: [string, 'peekCloseMs' | 'peekOpenMs' | 'peekNearPx'][] = [['fe-st-peek-close', 'peekCloseMs'], ['fe-st-peek-open', 'peekOpenMs'], ['fe-st-peek-near', 'peekNearPx']];
  for (const [id, key] of NUM) v(id).addEventListener('change', () => { settings[key] = Number(v(id).value); saveSettings(settings); });
  v('fe-st-peek-edge').addEventListener('change', () => { settings.peekEdge = v('fe-st-peek-edge').value as Settings['peekEdge']; saveSettings(settings); document.getElementById('fe-edge')?.setAttribute('data-size', settings.peekEdge ?? 'normal'); });

  return () => {
    v('fe-st-peek-close').value = String(settings.peekCloseMs ?? 1);
    v('fe-st-peek-open').value = String(settings.peekOpenMs ?? 0);
    v('fe-st-peek-near').value = String(settings.peekNearPx ?? 48);
    v('fe-st-peek-edge').value = settings.peekEdge ?? 'normal';
    notes.netDisk({ action: 'list' }).then(r => draw(r.disks), () => { list.innerHTML = '<p class="fe-set-note">Needs the notes helper</p>'; });
  };
}
