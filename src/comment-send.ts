// Handing a comment thread to an agent: one that is running, or a new Claude
// session in the file's project. The answer comes back into the same thread.
import { notes, type CommentOp, type DocThread } from './notes';
import type { Peers } from './comment-complete';
import { UI_ICON } from './control-icons';
import { errorText } from './errors';
import { openLayer } from './layer';
import { esc } from './utils';

export interface SendParts {
  /** The file: its path, its folder as the host knows it, and its place in that folder. */
  path: string; root(): string | null; rel(): string;
  peers: Peers;
  status(text: string): void;
  /** Record on the thread that it was handed over. */
  sent(ops: CommentOp[]): void;
}

// Send a thread to an agent: the ones it mentions first, then every agent
// claude-ipc sees. The agent gets the doc, the quote, the thread and how to answer.
export async function openSendMenu(btn: HTMLElement, t: DocThread, o: SendParts): Promise<void> {
  const peers = await o.peers.fresh();
  const named = (t.mentions ?? []).map(m => m.replace(/^claude:/i, '')).filter(m => !['user', 'owner', 'claude'].includes(m.toLowerCase()));
  const all = [...new Set([...named, ...peers.map(p => p.alias)])];
  const menu = document.createElement('div');
  menu.className = 'fe-ctx fe-cm-send';
  menu.innerHTML = (all.length
    ? `<div class="sect fe-ctx-h" data-level="group">Send to</div>` + all.map(a => `<div class="row fe-ctx-item" data-to="${esc(a)}" role="menuitem">${UI_ICON.bot}<span>${esc(a)}</span>${named.includes(a) ? '<span class="fe-ctx-key">mentioned</span>' : ''}</div>`).join('')
    : '<div class="row fe-ctx-item" aria-disabled="true"><span>No agents are running</span></div>')
    + `<div class="row fe-ctx-item" data-fresh role="menuitem" title="Claude, in this file's project">${UI_ICON.terminal}<span>New session</span></div>`;
  (document.getElementById('fe') ?? document.body).append(menu);
  const r = btn.getBoundingClientRect();
  const layer = openLayer(menu, { kind: 'popover', place: 'point', point: { x: r.left, y: r.bottom + 4 }, origin: btn, role: 'menu', group: 'menu', onClose: () => menu.remove() });
  menu.addEventListener('click', e => {
    if ((e.target as HTMLElement).closest('[data-fresh]')) { layer.close('pick'); void newSession(t, o); return; }
    const to = (e.target as HTMLElement).closest<HTMLElement>('[data-to]')?.dataset.to;
    if (!to) return;
    layer.close('pick');
    const root = o.root();
    if (!root) return;
    o.status(`Sending to ${to}…`);
    notes.sendThread(root, o.rel(), t.id, to).then(() => o.status(`Sent to ${to}, which wakes it if idle. Its answer appears in this thread.`), err => o.status(errorText(err, `Sending to ${to}`)));
  });
}

// A new Claude session in the file's project, told which thread to answer.
async function newSession(t: DocThread, o: SendParts): Promise<void> {
  const cwd = await notes.projectOf(o.path).catch(() => null) ?? o.path.slice(0, o.path.lastIndexOf('/'));
  chrome.runtime.sendMessage({ type: 'bfb-native-oneshot', host: 'com.better_file_browser.ghostty', payload: { action: 'answer', cwd, run: 'clo', doc: o.path, thread: t.id } }, res => {
    if (chrome.runtime.lastError || !res?.ok || !res.response?.success) { o.status(`Could not start a session${res?.response?.error ? `: ${res.response.error}` : ''}`); return; }
    o.status(`Session started in ${cwd.split('/').pop()}`);
    o.sent([{ op: 'sent', thread: t.id, to: 'a new session' }]);
  });
}
