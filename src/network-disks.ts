// A shared folder on another device, kept in Places: one row that stays while
// the device is off, joins the folder when it is clicked, and opens it. The
// card behind the + finds the devices that share files, so an address never
// has to be looked up. Signing in is macOS's own window, which keeps the
// password in the Keychain (native/net_disks.py).
import { notes } from './notes';
import { esc, fileHref } from './utils';
import { PI } from './icons';
import { UI_ICON } from './control-icons';
import { openLayer } from './layer';
import { checkHtml } from './controls';
import { errorText } from './errors';
import { go } from './nav';

export interface NetDisk { device: string; address: string; share: string; name: string; state: 'on' | 'ready' | 'off'; path: string }

/** One added folder: a link while it is joined, otherwise a button that joins it. */
export function diskRow(d: NetDisk, here = false): string {
  const id = `data-address="${esc(d.address)}" data-share="${esc(d.share)}"`;
  const inner = `${PI.root}<span class="fe-sl">${esc(d.name)}</span><span class="fe-nd-on">${d.state === 'off' ? 'off' : esc(d.device)}</span>`;
  const rm = `<button type="button" class="btn fe-nd-rm" data-icon data-size="xs" ${id} title="Take off this list" aria-label="Take ${esc(d.name)} off this list">${UI_ICON.close}</button>`;
  return `<div class="fe-nd" data-state="${d.state}">${d.state === 'on'
    ? `<a href="${esc(fileHref(d.path + '/'))}" class="row fe-si${here ? ' active' : ''}"${here ? ' aria-current="page"' : ''} title="${esc(`${d.share} on ${d.device}`)}">${inner}</a>`
    : `<button type="button" class="row fe-si fe-nd-join" ${id} title="${esc(d.state === 'off' ? `${d.device} does not answer` : `Join ${d.share} on ${d.device}`)}">${inner}</button>`}${rm}</div>`;
}

/** Wire the rows and the + of a Places list. `changed` hears the list after every change, so it can be drawn again. */
export function wireDisks(list: HTMLElement, toast: (m: string) => void, changed: (disks: NetDisk[]) => void): void {
  list.addEventListener('click', async e => {
    const t = e.target as Element;
    const plus = t.closest<HTMLElement>('.fe-nd-add');
    if (plus) { addCard(plus, toast, changed); return; }
    const btn = t.closest<HTMLElement>('.fe-nd-rm, .fe-nd-join');
    if (!btn || btn.dataset.busy) return;
    const at = { address: btn.dataset.address!, share: btn.dataset.share! };
    if (btn.matches('.fe-nd-rm')) {
      try { changed((await notes.netDisk({ action: 'remove', ...at })).disks); } catch (err) { toast(errorText(err, 'Taking the disk off the list')); }
      return;
    }
    btn.dataset.busy = '';
    btn.querySelector('.fe-nd-on')!.textContent = 'joining';
    try { go(fileHref((await notes.netDisk({ action: 'connect', ...at })).path! + '/')); }
    catch (err) {
      toast(errorText(err, `Joining ${at.share}`));
      notes.netDisk({ action: 'list' }).then(r => changed(r.disks), () => {});
    }
  });
}

function addCard(anchor: HTMLElement, toast: (m: string) => void, changed: (disks: NetDisk[]) => void): void {
  const box = document.createElement('form');
  box.id = 'fe-nd-card';
  box.className = 'fe-ctx';
  box.innerHTML = '<div class="fe-allow-title">' + UI_ICON.add + 'Add a network disk</div><div class="fe-nd-body"><p class="fe-nd-say">Looking for devices</p></div>';
  const layer = openLayer(box, { kind: 'popover', anchor, align: 'end', offset: 8, role: 'dialog', label: 'Add a network disk', focus: box });
  if (!layer.open) return;
  const body = box.querySelector<HTMLElement>('.fe-nd-body')!;
  let picked: { device: string; address: string } | null = null;
  const typed = '<label class="fe-keep-f"><span class="fe-keep-l">Another address</span><span class="fe-keep-row"><input class="tb" name="address" placeholder="nas.local" spellcheck="false" autocomplete="off" aria-label="Address">'
    + `<button type="submit" class="btn" data-variant="outline" title="See what it shares">${UI_ICON.next}Next</button></span></label>`;
  const showDevices = (found: { device: string; address: string }[]) => {
    body.innerHTML = (found.length
      ? found.map(d => `<button type="button" class="row fe-si fe-nd-dev" data-address="${esc(d.address)}" data-device="${esc(d.device)}" title="${esc(d.address)}">${PI.root}<span class="fe-sl">${esc(d.device)}</span></button>`).join('')
      : '<p class="fe-nd-say">No device found</p>') + typed;
  };
  const openDevice = async (d: { device: string; address: string }) => {
    picked = d;
    body.innerHTML = `<p class="fe-nd-say">Asking ${esc(d.device)}</p>`;
    let shares: { share: string; about: string }[] = [], failed = '';
    try { shares = (await notes.netDisk({ action: 'shares', address: d.address })).shares ?? []; } catch (err) { failed = errorText(err, `Asking ${d.device}`); }
    if (!box.isConnected) return;
    body.innerHTML = (failed ? `<p class="fe-nd-say">${esc(failed)}</p>` : '')
      + shares.map((s, i) => checkHtml(`fe-nd-s${i}`, s.share, s.about || `${s.share} on ${d.device}`, i === 0)).join('')
      + (shares.length ? '' : '<label class="fe-keep-f"><span class="fe-keep-l">Folder it shares</span><input class="tb" name="share" spellcheck="false" autocomplete="off" aria-label="Folder it shares"></label>')
      + `<div class="fe-allow-acts"><button type="submit" class="btn" data-variant="solid" title="Keep these in Places">${UI_ICON.add}Add</button></div>`;
    body.dataset.shares = JSON.stringify(shares.map(s => s.share));
    body.querySelector<HTMLElement>('input')?.focus();
  };
  notes.netDisk({ action: 'devices' }).then(r => { if (box.isConnected && !picked) showDevices(r.devices ?? []); },
    err => { if (box.isConnected) { showDevices([]); toast(errorText(err, 'Looking for devices')); } });
  box.addEventListener('click', e => {
    const d = (e.target as Element).closest<HTMLElement>('.fe-nd-dev');
    if (d) void openDevice({ device: d.dataset.device!, address: d.dataset.address! });
  });
  box.addEventListener('submit', async e => {
    e.preventDefault();
    if (!picked) {
      const a = new FormData(box).get('address')?.toString().trim().replace(/^smb:\/\//i, '').replace(/\/.*$/, '') ?? '';
      if (a) void openDevice({ device: a, address: a });
      return;
    }
    const names = JSON.parse(body.dataset.shares ?? '[]') as string[];
    const own = new FormData(box).get('share')?.toString().trim();
    const shares = own ? [own] : names.filter((_n, i) => box.querySelector<HTMLInputElement>(`#fe-nd-s${i}`)?.checked);
    if (!shares.length) { toast('Pick a folder to add'); return; }
    try { changed((await notes.netDisk({ action: 'add', ...picked, shares })).disks); layer.close('pick'); }
    catch (err) { toast(errorText(err, 'Adding the disk')); }
  });
}
