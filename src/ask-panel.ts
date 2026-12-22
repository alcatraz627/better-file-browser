// Ask: a chat about this file or folder with a model (local, or one on the
// web when picked). The same chat shows in the sidebar and in a window; every
// chat is kept, and can be found and renamed from the list.
import { askYesNo } from './ask-yes-no';
import { editTitle, mountChatList, type ChatListParts } from './ask-list';
import { chatWindow } from './ask-window';
import type { App } from './app';
import type { Entry } from './types';
import { el } from './el';
import { esc, fileHref, getExt, whenText, isFileUrl, copyToClipboard, viewOf, spotOf } from './utils';
import { copyWithCheck } from './copy-done';
import { fetchFileText } from './file-fetch';
import { parseListing } from './parse';
import { IMG_EXTS, PI } from './icons';
import { kvFlush } from './kv';
import { answersBy, onAiChange, llmAvailability, llmModels, otherLocal, llmQuery, llmAttach, llmRunning, llmOrphans, llmFiled, ASK_FILES_MAX, isRemote, bareModel, LLM_ERROR_TEXT, type Answer, type AskJob, type ModelList, type FinishedAnswer, type LlmCallbacks, type LlmQueryOpts } from './llm';
import { addTurn, dropTurn, keepEdits, endedTurn, allChats, chatsFor, chatsUnder, deleteChat, renameChat, turnMeta, withHistory, chatMarkdown, type AskChat, type AskTurn, splitThinking } from './ask-history';
import { createFree, notes } from './notes';
import { onPhone } from './phone';
import { emptyHtml } from './empty-state';
import { errorText } from './errors';
import { addPaletteSource, bind, runCommand } from './commands';
import { answerHtml, mountEdits, saveAllowed, type EditHost } from './ask-edit-card';
import { bareLabel, isImageName, quoteMarkdown, quoteTargets, resolveMention, secondOpinion, sendQuote, takeQuote, type ModelOpt } from './ask-quote';
import { openLayer, type Layer } from './layer';
import { riseIn } from './motion';
import { homeDir, jsonPref, textPref, notesFolder } from './storage';
import { UI_ICON, line } from './control-icons';
import { ddHtml, upgradeControls, type DropdownEl, type Opt } from './controls';
import { renderMarkdown } from './markdown';

const listDir = async (url: string): Promise<Entry[]> => parseListing(await fetchFileText(url), url);

// A remote model's mark: what is asked leaves this Mac.
const CLOUD = line('<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/>', 12);
const NOTHING_SAID = 'Stopped before an answer came.';

export const askModelPref = textPref('bfb-ask-model-v1');
// Pages where "New chat" was pressed and nothing asked since: coming back to one
// starts empty instead of reopening the chat that was put away. Lasts the tab.
const freshPref = jsonPref<string[]>('bfb-ask-fresh-v1', [], Array.isArray, 'tab');
const markFresh = (key: string, on: boolean) => { const l = freshPref.get().filter(k => k !== key); freshPref.set(on ? [...l, key].slice(-50) : l); };
const when = (at: number) => whenText(at);

/** The day a part of a chat was held, said once above it. */
function dayName(at: number): string {
  const d = new Date(at), today = new Date();
  if (d.toDateString() === today.toDateString()) return 'Today';
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', ...(d.getFullYear() === today.getFullYear() ? {} : { year: 'numeric' }) });
}

/** Ask's model choices: lm's own default first, then this Mac's models, then the online ones by where they send the page. */
function pickerOpts(models: ModelList, def: string, chosen: string): Opt[] {
  return [
    { value: '', label: def ? `${def} (default)` : 'Default model', ...(isRemote(chosen) ? { hint: 'remote' } : {}) },
    ...models.tiers.map(t => ({ value: t.alias, label: t.alias, hint: t.model, group: 'On this machine' })),
    ...otherLocal(models).map(m => ({ value: m, label: m, group: 'Also on this machine' })),
    ...models.gemini.map(g => ({ value: `gemini:${g.name}`, label: g.name + (g.default ? ' (Gemini default)' : ''), hint: 'remote', group: "Remote: Gemini, on Google's servers" })),
    ...models.gpt.map(g => ({ value: `gpt:${g.name}`, label: g.label + (g.default ? ' (Codex default)' : ''), hint: 'remote', group: 'Remote: GPT, through your Codex sign-in' })),
  ];
}

/** The images read for an answer, folded away once there are several. */
function readHtml(steps: string[]): string {
  const read = steps.map(s => esc(s.replace(/^Reading/, 'Read')));
  return read.length === 1 ? `<div class="fe-ask-step fe-ask-work">${UI_ICON.image}<span>${read[0]}</span></div>`
    : read.length ? `<details class="fe-ask-think fe-ask-work"><summary>${UI_ICON.image}<span>Read ${read.length} images</span></summary><div class="fe-md">${read.map(s => `<p>${s}</p>`).join('')}</div></details>` : '';
}

/** What the cards of one answer need: their folder, and their fate kept with the turn in the chat it was asked in. */
function editsOf(app: App, turn: () => AskTurn | undefined, subject: string, chat: string, folder: boolean): EditHost {
  return {
    folder: folder ? subject : subject.slice(0, subject.lastIndexOf('/')) || '/', home: homeDir(subject),
    cut: () => turn()?.cut === true,
    state: i => turn()?.edits?.[i],
    keep: (i, st) => {
      const t = turn();
      if (!t) return;
      const { [i]: _was, ...rest } = t.edits ?? {};
      t.edits = st ? { ...rest, [i]: st } : rest;
      keepEdits(subject, chat, t.at, t.edits);
    },
    toast: m => app.toast(m), open: path => app.strip.go(path),
  };
}

export function initAsk(app: App): void {
  const box = document.getElementById('fe-ask');
  if (!box) return;
  const pageSubject = app.fileMode ? app.fileName : (app.folderPath.split('/').filter(Boolean).pop() || '/');
  let subject = pageSubject;
  // Chats are kept per file or folder, by its full path. A file shown as a
  // folder's #view= page has the folder as its URL path, so rawPath is used.
  const pageKey = app.fileMode ? app.rawPath : app.folderPath;
  let key = pageKey;
  // A file from the listing or its preview, asked about without leaving the page; null means this page itself.
  let about: { path: string; name: string; href: string; image: boolean; folder: boolean } | null = null;
  const quick = app.fileMode
    ? [['summarize', 'Summarize'], ['explain', 'Explain']]
    : [['folder', 'What is in here?']];
  const pageWhat = app.fileMode ? 'this file' : 'this folder';
  let what = pageWhat;
  box.innerHTML = `
    <div class="fe-ask-top">
      <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-side-btn" title="Show chats and the file" aria-label="Show chats and the file">${UI_ICON.split}</button>
      <div class="fe-ask-id">
        <button type="button" class="fe-ask-title" id="fe-ask-title" disabled>New chat</button>
        <span class="fe-ask-model"><span class="dot"></span>${ddHtml('fe-ask-model', [{ value: '', label: 'Default model' }], 'Which model answers')}<span class="chip fe-ask-cloud" data-size="sm" id="fe-ask-cloud" hidden>${CLOUD}<span class="fe-ask-cloud-to">Google</span></span></span>
      </div>
      <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-hist-btn" title="Chats" aria-label="Chats" aria-expanded="false">${UI_ICON.clock}<span class="badge" data-size="sm" id="fe-ask-hist-n"></span></button>
      <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-new" title="New chat" aria-label="New chat">${UI_ICON.add}</button>
      <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-more" title="Copy, save or delete" aria-label="More" disabled>${UI_ICON.more}</button>
      <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-size" title="Size">${UI_ICON.size}</button>
      <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-large" title="Open the chat large" aria-pressed="false">${UI_ICON.expand}</button>
      <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-shut" title="Close the chat (Esc)" aria-label="Close the chat">${UI_ICON.close}</button>
      <div class="fe-ask-hist" id="fe-ask-hist" hidden></div>
    </div>
    <div class="fe-ask-status" id="fe-ask-status" hidden><span class="dot"></span><span id="fe-ask-state">Not checked yet</span><button type="button" class="btn" data-icon data-size="xs" id="fe-ask-recheck" title="Check again" aria-label="Check the model again">${UI_ICON.reset}</button></div>
    <div id="fe-ask-thread"></div>
    <div class="fe-ask-empty" id="fe-ask-empty"><span class="fe-ask-mark">${UI_ICON.ai}</span><p>Ask anything about ${what}.</p><div class="fe-ask-quick">${quick.map(([k, l]) => `<button type="button" class="btn fe-ask-chip" data-size="sm" data-variant="outline" data-shape="pill" data-intent="${k}">${l}</button>`).join('')}</div></div>
    <div class="fe-ask-form">
      <div class="fe-ask-box">
        <div class="fe-ask-files" id="fe-ask-files" hidden></div>
        <textarea id="fe-ask-q" rows="1" placeholder="Ask about ${what}" spellcheck="false" title="⌘↩ asks · @gemini asks that model"></textarea>
        <div class="fe-ask-foot"><span class="fe-ask-ctx" title="${esc(key)}">${app.fileMode ? UI_ICON.file : PI.folder}<span>${esc(subject)}</span></span>
          <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-attach" title="Attach from this folder, or drop a file" aria-label="Attach files">${UI_ICON.attach}</button>
          <button type="button" class="btn fe-ask-send" data-icon data-variant="solid" id="fe-ask-go" title="Ask (Enter)" aria-label="Ask">${UI_ICON.send ?? '↑'}</button></div>
      </div>
    </div>`;
  const thread = el('fe-ask-thread');
  const q = el<HTMLTextAreaElement>('fe-ask-q');
  const go = el<HTMLButtonElement>('fe-ask-go');
  const statusRow = el('fe-ask-status');
  const state = el('fe-ask-state');
  upgradeControls(box);
  const pick = el<DropdownEl>('fe-ask-model');
  pick.dataset.quiet = '';
  pick.dataset.size = 'sm';
  const cloud = el('fe-ask-cloud');
  const cloudTo = cloud.querySelector<HTMLElement>('.fe-ask-cloud-to')!;
  const hist = el('fe-ask-hist');
  const histBtn = el('fe-ask-hist-btn');
  const histN = el('fe-ask-hist-n');
  const emptyBox = el('fe-ask-empty');
  const chipDot = box.querySelector<HTMLElement>('.fe-ask-model .dot')!;
  const recheck = el<HTMLButtonElement>('fe-ask-recheck');
  recheck.addEventListener('click', () => void checkModel());
  const titleBtn = el<HTMLButtonElement>('fe-ask-title'), moreBtn = el<HTMLButtonElement>('fe-ask-more'), largeBtn = el<HTMLButtonElement>('fe-ask-large');
  const syncEmpty = () => {
    const any = !!thread.querySelector('.fe-ask-turn');
    emptyBox.hidden = any;
    moreBtn.disabled = titleBtn.disabled = !any;
    const c = chatId ? chatsFor(key).find(x => x.id === chatId) : undefined;
    titleBtn.textContent = c?.title ?? 'New chat';
    titleBtn.title = c ? `${c.title} · click to rename` : 'New chat';
  };
  // The box grows with what is typed, up to a few lines, then scrolls.
  const grow = () => { q.style.height = 'auto'; q.style.height = Math.min(q.scrollHeight, 140) + 'px'; };
  q.addEventListener('input', grow);
  // The answer streaming here: end it, or go elsewhere and let it finish in the background.
  let cancel: (() => void) | null = null;
  let leave: (() => void) | null = null;
  let checked = false;
  let localReady = false;
  let chatId = '';
  // Set once the box is wired, below; a failed send hands its question back through it.
  let giveBack: (t: Pick<AskTurn, 'q' | 'intent'>) => void = () => {};
  let turns: AskTurn[] = [];
  // Files sent with every question until removed, as full paths.
  let attached: string[] = [];

  // The default chosen in Settings; '' leaves it to lm.
  let chosen = app.settings.aiModel ?? '';
  const model = () => pick.value || chosen;
  const isCloud = () => isRemote(model());
  // The name an answer is filed under before the host reports its own.
  let defaultName = '';
  const modelName = () => bareModel(model()) || defaultName || 'default';
  // A cloud model answers even when the local server is down.
  // Why Ask is off, said on the controls themselves, since a disabled button gives no hint of its own.
  let reason = '';
  const syncUsable = () => {
    const usable = localReady || isCloud();
    // Read-only, not disabled: a disabled box lets typed keys through to the page's shortcuts.
    q.readOnly = !usable;
    go.disabled = !usable && !cancel;   // Stop keeps working whatever the picker says
    const why = usable ? '' : reason;
    go.title = why || (cancel ? 'Stop' : 'Ask (Enter)');
    q.placeholder = why ? 'Ask is off until the model runs' : `Ask about ${what}`;
    box!.querySelectorAll<HTMLButtonElement>('.fe-ask-chip').forEach(b => { b.disabled = !usable; b.title = why; });
    chipDot.className = isCloud() ? 'dot ready' : chipDot.dataset.local ?? 'dot';
    cloud.hidden = !isCloud();
    cloudTo.textContent = model().startsWith('gpt:') ? 'OpenAI' : 'Google';
    cloud.title = `Sends ${isFolder() ? 'the listing' : about?.image ? 'the image' : 'the text'}${attached.length ? ' and attached files' : ''} to ${cloudTo.textContent}`;
    statusRow.hidden = !checked || localReady || isCloud();
  };

  async function checkModel(): Promise<void> {
    checked = true;
    state.textContent = 'Checking the local model…';
    recheck.hidden = true;
    const [a, models] = await Promise.all([llmAvailability(), llmModels()]);
    // lm starts the server on demand and stops it when idle, so "down" only means the first answer takes a moment.
    const runnable = a.kind === 'ready' || a.kind === 'down';
    const kind = a.kind === 'ready' ? (a.cold ? 'cold' : 'ready') : a.kind === 'down' ? 'cold' : a.kind;
    statusRow.className = `fe-ask-status ${kind}`;
    recheck.hidden = runnable;
    // One terse line; the how-to sits in its tooltip. It only concerns the local
    // model, so a remote pick (Gemini) never shows it.
    state.textContent = runnable ? '' : 'lm is not installed';
    statusRow.title = runnable ? '' : LLM_ERROR_TEXT.unavailable;
    reason = runnable ? '' : 'lm is not installed';
    chipDot.className = chipDot.dataset.local = `dot ${kind}`;
    chipDot.title = a.kind === 'ready' && !a.cold ? 'Ready' : runnable ? 'Starts on the first question' : state.textContent;
    localReady = runnable;
    const saved = askModelPref.get();
    // The first row names the model lm answers with, so no other row has to
    // claim "default": Gemini's own pick is tagged as Gemini's.
    chosen = answersBy(models.config, '');
    const def = bareModel(chosen) || (a.kind === 'unavailable' ? '' : (a.status.default_model ?? '').replace(/:latest$/, ''));
    const opts = pickerOpts(models, def, chosen);
    pick.setOptions(opts);
    defaultName = a.kind === 'ready' ? def : '';
    pick.value = opts.some(o => o.value === saved) ? saved : '';
    syncUsable();
  }
  pick.addEventListener('change', () => { askModelPref.set(pick.value); syncUsable(); });
  onAiChange(() => { if (checked) void checkModel(); });

  // What the model reads: the file's text, or the folder's listing.
  async function context(): Promise<{ ctx: string; name: string }> {
    if (about?.folder) return folderList(about.path, about.name);
    if (about) return { ctx: about.image ? '' : await fetchFileText(about.href), name: about.name };
    // A data file opens as a view of its folder, so the address alone names the folder's page.
    const viewed = decodeURIComponent(viewOf(location.hash));
    if (viewed) return { ctx: await fetchFileText(fileHref(app.folderPath.replace(/\/?$/, '/') + viewed)), name: viewed };
    if (app.fileMode) return { ctx: await fetchFileText(location.href.split('#')[0]), name: app.fileName };
    return folderList(app.folderPath, subject);
  }
  async function folderList(path: string, name: string): Promise<{ ctx: string; name: string }> {
    const rows = (await listDir(fileHref(path.replace(/\/?$/, '/')))).filter(e => !e.isParent).map(e => `${e.name}${e.isDir ? '/' : ''}\t${e.isDir ? '' : e.rawBytes + ' bytes'}`);
    return { ctx: `Folder ${path}\n${rows.join('\n')}`, name };
  }

  // What each turn's answer said, for its Copy and Quote buttons.
  const answers = new WeakMap<HTMLElement, string>();
  // The stored turn behind each one on screen; a turn stopped before any text has none.
  const turnData = new WeakMap<HTMLElement, AskTurn>();
  const nameOf = (p: string) => p.split('/').filter(Boolean).pop() ?? p;
  const fileChip = (p: string, remove = false) => `<span class="chip fe-ask-file" data-size="sm" title="${esc(p)}">${isImageName(p) ? UI_ICON.image : UI_ICON.file}<span>${esc(nameOf(p))}</span>${remove ? `<button type="button" class="btn" data-icon data-size="xs" data-unattach="${esc(p)}" title="Remove" aria-label="Remove ${esc(nameOf(p))}">${UI_ICON.close}</button>` : ''}</span>`;
  const turnEl = (question: string, files: string[] = [], via = '') => {
    const turn = document.createElement('div');
    turn.className = 'fe-ask-turn';
    turn.innerHTML = `${via ? `<div class="fe-ask-via">${UI_ICON.opinion}<span>${esc(via)}</span></div>` : `<div class="fe-ask-q">${esc(question)}</div>`}${files.length ? `<div class="fe-ask-qfiles">${files.map(f => fileChip(f)).join('')}</div>` : ''}<div class="fe-ask-a fe-md"><span class="fe-ask-wait"><i class="fe-ask-live"></i>Thinking…</span></div>
      <div class="fe-ask-foot2"><span class="fe-ask-meta"></span><span class="fe-ask-acts">
        <button type="button" class="btn" data-icon data-size="xs" data-act="copy" title="Copy this answer">${UI_ICON.copy}</button>
        <button type="button" class="btn" data-icon data-size="xs" data-act="note" title="Save this answer to Notes">${UI_ICON.notes}</button>
        <button type="button" class="btn" data-icon data-size="xs" data-act="quote" title="Quote this answer into a chat">${UI_ICON.quote}</button>
        <button type="button" class="btn" data-icon data-size="xs" data-act="other" title="Ask another model to check this answer">${UI_ICON.opinion}</button></span></div>`;
    thread.appendChild(turn);
    syncEmpty();
    return turn;
  };
  // An answer as it reads: a model's thinking folds into one row above what
  // it said. While it streams, the answer is drawn as markdown with any open
  // code fence closed, and the thinking as plain text.
  const paint = (turn: HTMLElement, text: string, done: boolean) => {
    const out = turn.querySelector<HTMLElement>('.fe-ask-a')!;
    const { thinking, answer, open } = splitThinking(text);
    answers.set(turn, answer);
    const words = thinking ? thinking.split(/\s+/).filter(Boolean).length : 0;
    const think = thinking ? `<details class="fe-ask-think"><summary>${UI_ICON.ai}<span>${open ? 'Thinking' : 'Thought it through'}</span><span class="fe-ask-think-n">${words} word${words === 1 ? '' : 's'}</span></summary><div class="fe-md">${done ? renderMarkdown(thinking) : esc(thinking)}</div></details>` : '';
    const was = out.querySelector<HTMLDetailsElement>('.fe-ask-think')?.open;
    // Follow the answer only for a reader already at the bottom, so scrolling up to read stays put.
    const sc = scroller();
    const atEnd = sc.scrollHeight - sc.scrollTop - sc.clientHeight < 80;
    const offers = turnData.get(turn)?.offers !== false;
    out.innerHTML = think + answerHtml(answer, done, offers);
    if (done && offers) mountEdits(out, answer, editHost(turn));
    if (was) out.querySelector<HTMLDetailsElement>('.fe-ask-think')!.open = true;
    if (atEnd && !done) sc.scrollTop = sc.scrollHeight;
  };
  // The file changes in an answer: where their paths start, and what became of each, kept with the turn in its own chat.
  const editHost = (turn: HTMLElement): EditHost => editsOf(app, () => turnData.get(turn), key, chatId, isFolder());
  // What scrolls the messages: the chat's own column in the window, the sidebar's pane otherwise.
  const scroller = (): HTMLElement => {
    let sc: HTMLElement = thread;
    while (sc.parentElement && !/(auto|scroll)/.test(getComputedStyle(sc).overflowY)) sc = sc.parentElement;
    return sc;
  };
  const toEnd = () => { const sc = scroller(); sc.scrollTop = sc.scrollHeight; };
  // A turn that failed says why in plain words and offers to ask again.
  const asks = new WeakMap<HTMLElement, { intent: string; question?: string; model?: string; shown?: string; via?: string }>();
  const paintError = (turn: HTMLElement, code: string, message: string, keep = false) => {
    const canned = LLM_ERROR_TEXT[code];
    const why = canned && message && message !== canned ? `${canned} (${message})` : canned ?? (message || 'The model did not answer.');
    const card = `<div class="fe-ask-err">${UI_ICON.info}<span>${esc(why)}</span><button type="button" class="btn" data-size="sm" data-variant="outline" data-act="retry" title="Ask this again">${UI_ICON.refresh}Retry</button></div>`;
    const out = turn.querySelector('.fe-ask-a')!;
    if (keep) out.insertAdjacentHTML('beforeend', card); else out.innerHTML = card;
    turn.querySelector('.fe-ask-meta')!.textContent = '';
  };
  // On a folder, chats about what is inside it, four levels down, are listed too.
  const isFolder = () => about ? about.folder : !app.fileMode;
  const listed = () => !isFolder() ? chatsFor(key).map(chat => ({ subject: key, chat })) : chatsUnder(key);
  const syncHistN = () => { const n = listed().length; histN.textContent = n ? String(n) : ''; };
  const clearThread = () => thread.querySelectorAll('.fe-ask-turn, .fe-ask-day').forEach(t => t.remove());
  const listParts: ChatListParts = {
    here: listed,
    hereName: () => isFolder() ? 'This folder' : about?.image ? 'This image' : 'This file',
    place: s => s === key ? '' : isFolder() && s.startsWith(key) ? s.slice(key.length).replace(/^\//, '') : nameOf(s),
    current: () => chatId,
    open: (s, id) => openAny(s, id),
    changed: (_s, id, how) => { if (how === 'deleted' && id === chatId) { cancel?.(); newChat(); } else chatChanged(); },
  };
  const histList = mountChatList(hist, listParts);
  // Set while the chat stands beside a file in the preview; `leave` puts it back.
  let beside: { leave(): void } | null = null;
  const win = chatWindow({
    box, sideBtn: el('fe-ask-side-btn'), sizeBtn: el('fe-ask-size'), focus: q, list: listParts,
    linked: () => ({ path: key, name: subject, folder: isFolder() }),
    goTo: path => app.strip.go(path),
    notify: m => app.toast(m),
    onClose: () => { largeBtn.setAttribute('aria-pressed', 'false'); largeBtn.title = 'Open the chat large'; largeBtn.innerHTML = UI_ICON.expand; },
  });
  // What changed shows in the header and in whichever list is open.
  const chatChanged = () => { syncEmpty(); syncHistN(); if (histLayer) histList.paint(); win.refresh(); };
  const newChat = () => { leave?.(); chatId = ''; turns = []; clearThread(); clearAttached(); markFresh(key, true); chatChanged(); q.focus(); };
  const openChat = (c: AskChat) => {
    leave?.();
    chatId = c.id; turns = c.turns.slice();
    clearThread();
    let day = '';
    for (const t of turns) {
      if (dayName(t.at) !== day) { day = dayName(t.at); thread.insertAdjacentHTML('beforeend', `<div class="fe-ask-day">${esc(day)}</div>`); }
      const el = turnEl(t.q, t.files, t.via);
      asks.set(el, { intent: t.intent ?? 'qa', question: t.intent && t.intent !== 'qa' ? undefined : t.q });
      turnData.set(el, t);
      if (t.pending) continue;
      if (t.error && !t.a) { paintError(el, t.error, ''); continue; }
      if (t.stopped && !t.a) { el.querySelector('.fe-ask-a')!.textContent = NOTHING_SAID; continue; }
      paint(el, t.a, true);
      if (t.error) { paintError(el, t.error, '', true); continue; }
      el.querySelector('.fe-ask-meta')!.textContent = turnMeta(t);
    }
    showHist(false);
    chatChanged();
    toEnd();
    if (turns.some(t => t.pending)) void pickUp();
  };
  // A chat about this page opens here, and in the window so does any other; from the sidebar that one opens on its own page.
  function openAny(s: string, id: string): void {
    if (s === key) { const c = chatsFor(key).find(x => x.id === id); if (c) openChat(c); return; }
    showHist(false);
    if (win.isOpen() || beside || s === pageKey) { setSubject(s === pageKey ? null : aboutOf(s), id); return; }
    app.strip.go(s, '#ask=' + encodeURIComponent(id));
  }
  let histLayer: Layer | null = null;
  function showHist(on: boolean): void {
    if (!on) { histLayer?.close('api'); return; }
    hist.hidden = false;
    histList.paint();
    histLayer = openLayer(hist, { kind: 'popover', anchor: histBtn, align: 'end', keepOnEsc: () => !!document.activeElement?.closest('[data-own-esc]'), onClose: () => { hist.hidden = true; histBtn.classList.remove('on'); histLayer = null; } });
    if (histLayer.open) histBtn.classList.add('on'); else hist.hidden = true;
  }

  // One turn's own choices: a model other than the picker's (from @name or a
  // second opinion), the text shown in place of the question, and a label
  // saying which answer a second opinion checks.
  interface TurnOpts { model?: string; shown?: string; via?: string }
  async function ask(intent: string, question?: string, o: TurnOpts = {}): Promise<void> {
    if (go.disabled && !o.model) return;
    cancel?.();
    const shown = o.shown ?? question ?? (intent === 'folder' ? 'What is in here?' : intent === 'summarize' ? 'Summarize' : 'Explain');
    // An image being asked about goes with every question, since it has no text to carry along.
    const files = about?.image && !attached.includes(key) ? [key, ...attached] : attached.slice();
    const useModel = o.model ?? model();
    const turn = turnEl(shown, attached, o.via);
    asks.set(turn, { intent, question, ...o });
    turn.scrollIntoView({ block: 'end' });
    const started = Date.now();
    // The chat gets its id now, so an answer that finishes after this page has
    // gone still knows which chat to land in.
    if (!chatId) chatId = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const base: Omit<AskTurn, 'a' | 'ms'> = { q: shown, model: bareModel(useModel) || modelName(), at: started,
      ...(intent === 'qa' ? {} : { intent }), ...(attached.length ? { files: attached.slice() } : {}), ...(o.via ? { via: o.via } : {}),
      offers: intent === 'qa' && !o.via && !onPhone() && app.settings.askEdits !== 'off' };
    // The chat exists from here on, waiting for its answer.
    const subjectNow = key, chatNow = chatId;
    const earlier = turns.filter(t => !t.error && !t.via && !t.pending && t.a);
    const waits: AskTurn = { ...base, a: '', ms: 0, pending: true };
    turnData.set(turn, waits);
    turns.push(waits);
    addTurn(key, chatId, waits);
    markFresh(key, false);
    chatChanged();
    // Stop and New chat count from now, not from when the file has been read: until then they only settle what happens next.
    const early: { how: 'stopped' | 'left' | '' } = { how: '' };
    const mine = { cancel: () => {
      early.how = 'stopped'; free();
      const t: AskTurn = { ...base, a: '', ms: Date.now() - started, stopped: true };
      turnData.set(turn, t); turns = turns.map(x => x === waits ? t : x); addTurn(subjectNow, chatNow, t);
      turn.querySelector('.fe-ask-a')!.textContent = NOTHING_SAID;
      chatChanged();
    }, leave: () => { early.how = 'left'; free(); } };
    const free = () => { if (cancel === mine.cancel) { cancel = leave = null; showStop(false); } };
    cancel = mine.cancel; leave = mine.leave;
    showStop(true);
    let c: { ctx: string; name: string };
    try { c = await context(); }
    catch {
      free();
      if (early.how === 'stopped') return;
      const bad: AskTurn = { ...base, a: '', ms: 0, error: 'unreadable' };
      giveBack(base);
      addTurn(subjectNow, chatNow, bad);
      if (turn.isConnected) { turnData.set(turn, bad); turns = turns.map(t => t === waits ? bad : t); paintError(turn, 'unreadable', ''); }
      return;
    }
    free();
    if (early.how === 'stopped') return;
    const asked = intent === 'folder' ? 'What is in this folder? Group the files by purpose in a few short lines.' : question;
    const job: AskJob = { id: started.toString(36) + Math.random().toString(36).slice(2, 8), subject: subjectNow, chatId: chatNow, turn: base };
    const request: LlmQueryOpts = {
      ctx: c.ctx, ctxName: c.name,
      // The host knows summarize, explain-code and qa; a folder question is a qa.
      intent: intent === 'explain' ? 'explain-code' : intent === 'summarize' ? 'summarize' : 'qa',
      question: asked && intent === 'qa' ? withHistory(earlier, asked) : asked,
      model: useModel || undefined,
      // lm gemini's own default, which also covers Codex; a local model keeps the shorter one.
      timeout: isRemote(useModel) ? 300 : undefined,
      files: files.length ? files : undefined,
      path: subjectNow, edits: base.offers,
    };
    // Another chat was opened while the file was being read: the answer still comes, to its own chat.
    if (early.how === 'left' || !turn.isConnected) { llmQuery(request, { onChunk() {}, onDone() {}, onError() {} }, job).leave(); watchAway(); return; }
    run(turn, base, { subject: subjectNow, id: chatNow }, job.id, cb => llmQuery(request, cb, job));
  }
  const showStop = (on: boolean) => {
    go.classList.toggle('stop', on);
    syncUsable();
    go.setAttribute('aria-label', on ? 'Stop' : 'Ask');
  };

  // One answer as it streams into its turn, whether it was just asked or is a
  // background answer this page picked up again (`resume` replays what it had).
  function run(turn: HTMLElement, base: Omit<AskTurn, 'a' | 'ms'>, chat: { subject: string; id: string }, jobId: string, begin: (cb: LlmCallbacks, resume: { replay: (text: string, steps: string[]) => void; gone: () => void }) => Answer): void {
    const out = turn.querySelector<HTMLElement>('.fe-ask-a')!;
    const meta = turn.querySelector<HTMLElement>('.fe-ask-meta')!;
    const started = base.at;
    const save = (t: AskTurn) => {
      turnData.set(turn, t);
      // The chat on screen may be another one by now; the answer goes to the one it was asked in.
      if (chat.subject === key && chat.id === chatId) {
        const at = turns.findIndex(x => x.at === t.at && x.q === t.q);
        if (at < 0) turns.push(t); else turns[at] = t;
      }
      addTurn(chat.subject, chat.id, t);
      filed([jobId]);
      chatChanged();
    };
    const steps: string[] = [];
    const showSteps = () => { if (!full) out.innerHTML = steps.map((x, i) => `<div class="fe-ask-step">${UI_ICON.image}<span>${esc(x)}…</span>${i === steps.length - 1 ? '<i class="fe-ask-live"></i>' : ''}</div>`).join(''); };
    let full = '';
    let frame = 0;
    // Some models send nothing until they finish, so the wait shows it is alive.
    const waiting = window.setInterval(() => { if (!full) meta.textContent = `Thinking… ${Math.round((Date.now() - started) / 1000)}s`; }, 1000);
    const own: { cancel: () => void; leave: () => void } = { cancel: () => {}, leave: () => {} };
    const done = () => { clearInterval(waiting); if (!full) meta.textContent = ''; cancelAnimationFrame(frame); if (cancel === own.cancel) { cancel = leave = null; showStop(false); } };
    // Stopping ends the answer: the button returns to Ask and what arrived is
    // kept, marked as stopped. Opening another chat only leaves it, and the
    // background worker finishes it.
    let over = false;
    const stopped = () => {
      if (over) return;
      over = true; done();
      if (!full.trim()) { out.textContent = NOTHING_SAID; save({ ...base, a: '', ms: Date.now() - started, stopped: true }); return; }
      paint(turn, full, true);
      const t: AskTurn = { ...base, a: full, ms: Date.now() - started, stopped: true };
      meta.textContent = turnMeta(t);
      save(t);
    };
    const answer = begin(
      {
        // Reading an image takes a while; each one shows as a step until the answer starts.
        onStep: s => { steps.push(s); showSteps(); },
        // At most one paint per frame, however fast the text arrives.
        onChunk: t => {
          if (!full) meta.textContent = '';
          full += t;
          // A selection inside the answer would vanish on repaint, so the text waits until it is let go.
          const s = getSelection();
          if (s && !s.isCollapsed && out.contains(s.anchorNode)) return;
          frame ||= requestAnimationFrame(() => { frame = 0; paint(turn, full, false); });
        },
        onDone: info => {
          over = true; done();
          if (!full.trim()) { paintError(turn, 'empty', ''); save({ ...base, a: '', ms: info.ms, model: info.model || base.model, error: 'empty' }); return; }
          const t: AskTurn = { ...base, a: full, model: info.model || base.model, ms: info.ms, tokensIn: info.tokensIn, tokensOut: info.tokensOut, ...(info.truncated ? { cut: true } : {}) };
          turnData.set(turn, t); paint(turn, full, true);
          out.insertAdjacentHTML('afterbegin', readHtml(steps));
          meta.textContent = turnMeta(t, info.truncated); riseIn(meta);
          save(t);
          if (base.offers && app.settings.askEdits !== 'off') void saveAllowed(out);
        },
        onError: (code, message) => {
          if (code === 'cancelled') { stopped(); return; }
          over = true; done();
          // What had arrived stays on screen and in the chat, with the failure under it.
          const kept = !!full.trim();
          // A question that got no answer at all goes back in the box, so it is not typed again.
          if (!kept) giveBack(base);
          if (kept) paint(turn, full, true);
          paintError(turn, code, message, kept);
          save({ ...base, a: full, ms: Date.now() - started, error: code });
        },
      },
      {
        replay: (text, had) => { steps.push(...had); full = text; if (full) paint(turn, full, false); else showSteps(); },
        // It ended between the check and the pick-up; it is parked, so file it and show the chat.
        gone: () => { over = true; done(); void settleOrphans().then(() => { const c = chatsFor(key).find(x => x.id === chatId); if (c) openChat(c); }); },
      });
    // A question refused at once is already over.
    if (over) return;
    own.cancel = cancel = () => { answer.stop(); stopped(); };
    own.leave = leave = () => { if (over) return; over = true; done(); answer.leave(); watchAway(); };
    showStop(true);
  }

  // Answers that finished after their page had gone are filed into their chats.
  async function settleOrphans(): Promise<void> {
    const done = fileAnswers(await llmOrphans());
    if (done.length) { filed(done); chatChanged(); }
  }
  // So are answers asked for with `zbfb ask`. The helper that holds them takes a moment to start, so nothing waits for
  // this. The newest is shown unless the person has opened a chat or the list meanwhile.
  let reopened = '';
  async function settleTyped(): Promise<void> {
    if (onPhone()) return;
    const list = await notes.terminalAsks({ localOnly: app.settings.localOnly === true }).catch(() => []);
    const done = fileAnswers(list);
    if (!done.length) return;
    chatChanged();
    if (await kvFlush()) notes.terminalAsks({ filed: done }).catch(() => { /* filed again next time, which adds nothing */ });
    const last = chatsFor(key)[0];
    if ((!chatId || chatId === reopened) && !cancel && !askHash && hist.hidden && last && list.some(o => o.job.chatId === last.id)) openChat(last);
  }
  function fileAnswers(list: FinishedAnswer[]): string[] {
    const done: string[] = [];
    // One answer that cannot be filed must not cost the rest.
    for (const o of list) {
      try { addTurn(o.job.subject, o.job.chatId, endedTurn(o.job.turn as Omit<AskTurn, 'a' | 'ms'>, o.text, o.frame)); done.push(o.job.id); }
      catch (e) { console.warn('[BFB] a finished answer could not be filed', e); }
    }
    return done;
  }
  // The worker keeps a finished answer until the chat history that holds it is in storage.
  function filed(ids: string[]): void { void kvFlush().then(ok => { if (ok) llmFiled(ids); }); }
  // While answers finish in the background, look in now and then so their chats fill in.
  let awayTimer = 0;
  function watchAway(): void {
    if (awayTimer) return;
    awayTimer = window.setInterval(() => void (async () => {
      const left = (await llmRunning()).length;
      await settleOrphans();
      if (!left) { clearInterval(awayTimer); awayTimer = 0; }
    })(), 2000);
  }
  // A question on screen still waiting: join its answer if it is running, show
  // it if it ended meanwhile, or say that none came.
  async function pickUp(): Promise<void> {
    const waiting = (l: AskTurn[]) => l.filter(t => t.pending);
    const forChat = chatId;
    const job = (await llmRunning()).find(r => r.job.subject === key && (!chatId || r.job.chatId === chatId));
    if (cancel || chatId !== forChat) return;
    if (!job) {
      await settleOrphans();
      const c = chatsFor(key).find(x => x.id === chatId);
      if (!c || cancel || chatId !== forChat) return;
      if (waiting(c.turns).length < waiting(turns).length) { openChat(c); return; }
      // Another tab may be a moment away from sending it.
      const lost = waiting(turns).filter(t => Date.now() - t.at > 4000);
      if (lost.length < waiting(turns).length) setTimeout(() => { if (chatId === forChat) void pickUp(); }, 4000);
      thread.querySelectorAll<HTMLElement>('.fe-ask-turn').forEach(t => { if (lost.includes(turnData.get(t)!)) paintError(t, 'lost', 'No answer came.'); });
      return;
    }
    if (job.job.chatId !== chatId) {
      const c = chatsFor(key).find(x => x.id === job.job.chatId);
      if (c) { openChat(c); return; }
      chatId = job.job.chatId; turns = []; clearThread();
    }
    const base = job.job.turn as Omit<AskTurn, 'a' | 'ms'>;
    const there = [...thread.querySelectorAll<HTMLElement>('.fe-ask-turn')].find(t => turnData.get(t)?.at === base.at);
    const turn = there ?? turnEl(base.q, base.files ?? [], base.via);
    asks.set(turn, { intent: base.intent ?? 'qa', question: base.intent && base.intent !== 'qa' ? undefined : base.q });
    run(turn, base, { subject: key, id: chatId }, job.id, (cb, resume) => llmAttach(job.id, { ...cb, onReplay: resume.replay, onGone: resume.gone }));
  }

  // Copy and Quote act on a selection in the chat first, then on the part
  // under the pointer (a paragraph, list or code block), then on a whole answer.
  const blkBar = document.createElement('div');
  blkBar.className = 'fe-ask-blk';
  blkBar.hidden = true;
  blkBar.innerHTML = `<button type="button" class="btn" data-icon data-size="xs" data-act="copy" title="Copy this part">${UI_ICON.copy}</button><button type="button" class="btn" data-icon data-size="xs" data-act="quote" title="Quote this part into a chat">${UI_ICON.quote}</button>`;
  thread.prepend(blkBar);
  let hoverBlock: HTMLElement | null = null;
  let hoverTurn: HTMLElement | null = null;
  const blockText = (b: HTMLElement) => (b.querySelector('pre')?.textContent ?? b.innerText).trim();
  const selected = () => {
    const s = getSelection();
    const text = s?.toString().trim() ?? '';
    return text && s!.anchorNode && thread.contains(s!.anchorNode) ? text : '';
  };
  thread.addEventListener('mouseover', e => {
    const t = e.target as Element;
    if (blkBar.contains(t)) return;
    hoverTurn = t.closest<HTMLElement>('.fe-ask-turn');
    const b = t.closest<HTMLElement>('.fe-ask-a > .fe-md > *');
    hoverBlock = b;
    blkBar.hidden = !b;
    // The block sits in its turn, and the turn in the thread; both are positioned.
    if (b) blkBar.style.top = `${b.offsetTop + hoverTurn!.offsetTop}px`;
  });
  thread.addEventListener('mouseleave', () => { hoverBlock = hoverTurn = null; blkBar.hidden = true; });
  const fromName = () => (app.fileMode ? app.fileName : subject);
  const copyText = (text: string, btn: HTMLElement) => { void copyWithCheck(btn, text).then(ok => { if (!ok) app.toast('Copy failed'); }); };
  // The quote menu: this chat first, then the chats of open tabs, then recent ones.
  let quoteLayer: Layer | null = null;
  const quote = (text: string, anchor: HTMLElement | null) => {
    if (!text) return;
    const md = quoteMarkdown(text, fromName());
    const targets = quoteTargets({ subject: key, chatId, title: turns[0]?.q ?? 'New chat' },
      app.strip.shown().map(t => t.path), allChats().slice(0, 30), chatsFor);
    const menu = document.createElement('div');
    menu.className = 'fe-ctx fe-ask-qmenu';
    menu.innerHTML = `<div class="fe-ask-qmenu-h">Quote into</div>` + targets.map((t, i) => `<div class="row fe-ctx-item" data-i="${i}" title="${esc(t.subject)}">${t.here ? UI_ICON.ai : UI_ICON.file}<span class="fe-ask-qmenu-t"><span>${esc(t.label)}</span><span class="fe-ask-qmenu-s">${esc(t.title)}</span></span></div>`).join('');
    menu.addEventListener('click', e => {
      const row = (e.target as Element).closest<HTMLElement>('.fe-ctx-item');
      if (!row) return;
      const t = targets[Number(row.dataset.i)];
      quoteLayer?.close('pick');
      if (t.here) { q.value = md + q.value; grow(); q.focus(); q.setSelectionRange(q.value.length, q.value.length); return; }
      sendQuote({ subject: t.subject, chatId: t.chatId, text: md, at: Date.now() });
      app.strip.go(t.subject, '#ask=' + encodeURIComponent(t.chatId));
    });
    const r = (anchor ?? hoverBlock ?? thread).getBoundingClientRect();
    quoteLayer = openLayer(menu, anchor ? { kind: 'popover', anchor, align: 'end', role: 'menu', label: 'Quote into' }
      : { kind: 'popover', place: 'point', point: { x: r.left + 12, y: r.top + 12 }, origin: thread, role: 'menu', label: 'Quote into' });
    menu.querySelector('.fe-ctx-item')?.classList.add('kb');
  };
  thread.addEventListener('click', e => {
    const btn = (e.target as Element).closest<HTMLElement>('[data-act]');
    if (!btn) return;
    const inBar = blkBar.contains(btn);
    const turn = btn.closest<HTMLElement>('.fe-ask-turn');
    if (btn.dataset.act === 'retry') {
      const a = turn && asks.get(turn), t = turn && turnData.get(turn);
      if (!a) return;
      // A question that got nothing back is asked again in its own place.
      if (t && !t.a) { dropTurn(key, chatId, t.at); turns = turns.filter(x => x.at !== t.at); turn!.remove(); }
      void ask(a.intent, a.question, a);
      return;
    }
    if (btn.dataset.act === 'other' && turn) { askOther(turn, btn); return; }
    const text = selected() || (inBar ? (hoverBlock ? blockText(hoverBlock) : '') : turn ? answers.get(turn) ?? '' : '');
    if (btn.dataset.act === 'copy') copyText(text, btn);
    else quote(text, btn);
  });
  // The chat as markdown: the whole of it from the header, one answer from its row.
  const chatSubject = () => key;
  const turnOf = (turn: HTMLElement) => turnData.get(turn);
  const saveToNotes = (md: string, title: string) => {
    const root = notesFolder(app.settings);
    if (!root) { app.toast('Choose a Notes folder in Settings first'); return; }
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'chat';
    const d = new Date(), two = (n: number) => String(n).padStart(2, '0');
    const base = `chat-${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}-${two(d.getHours())}${two(d.getMinutes())}-${slug}`;
    createFree(root, base, md)
      .then(rel => app.toast(`Saved to Notes as ${rel}`, 5000, { label: 'Open', run: () => app.strip.go(`${root}/${rel}`) }))
      .catch((e: unknown) => app.toast(errorText(e, 'Saving to Notes')));
  };
  const title = () => chatsFor(key).find(x => x.id === chatId)?.title;
  const rename = () => editTitle(titleBtn, title() ?? '', t => { if (t !== null && t !== title()) renameChat(key, chatId, t); chatChanged(); });
  titleBtn.addEventListener('click', rename);
  moreBtn.addEventListener('click', () => {
    if (!turns.length) return;
    menuOf(moreBtn, 'This chat', [
      { label: 'Copy chat', icon: UI_ICON.copy }, { label: 'Save to Notes', icon: UI_ICON.notes },
      { label: 'Rename', icon: UI_ICON.rename }, { label: 'Delete', icon: UI_ICON.trash },
    ], i => {
      if (i === 0) void copyToClipboard(chatMarkdown(chatSubject(), turns, title())).then(ok => app.toast(ok ? 'Chat copied' : 'Copy failed'));
      else if (i === 1) saveToNotes(chatMarkdown(chatSubject(), turns, title()), title() ?? turns[0].q);
      else if (i === 2) rename();
      else void askYesNo({ title: 'Delete chat?', yes: 'Delete chat', icon: UI_ICON.trash, danger: true, lasting: true }).then(yes => { if (yes) { cancel?.(); deleteChat(key, chatId); newChat(); } });
    });
  });
  thread.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('[data-act="note"]');
    const turn = b?.closest<HTMLElement>('.fe-ask-turn');
    const t = turn && turnOf(turn);
    if (t) saveToNotes(chatMarkdown(chatSubject(), [t], t.q), t.q);
  });
  // Large: the same chat in a window over the page, with the other chats and the file beside it.
  largeBtn.addEventListener('click', () => {
    if (win.isOpen()) { win.close(); return; }
    showHist(false);
    win.open();
    toEnd();
    largeBtn.setAttribute('aria-pressed', 'true');
    largeBtn.title = 'Back to its place (Esc)';
    largeBtn.innerHTML = UI_ICON.close;
  });
  // The models the picker offers, for @name and for a second opinion.
  const modelOpts = (): ModelOpt[] => { try { return JSON.parse(pick.dataset.opts || '[]'); } catch { return []; } };
  const menuOf = (anchor: HTMLElement, head: string, rows: { label: string; sub?: string; icon: string; group?: string }[], onPick: (i: number) => void, keepOpen = false) => {
    const menu = document.createElement('div');
    menu.className = 'fe-ctx fe-ask-qmenu';
    menu.innerHTML = `<div class="fe-ask-qmenu-h">${esc(head)}</div>` + rows.map((r, i) => `${r.group && r.group !== rows[i - 1]?.group ? `<div class="fe-dd-g">${esc(r.group)}</div>` : ''}<div class="row fe-ctx-item" data-i="${i}">${r.icon}<span class="fe-ask-qmenu-t"><span>${esc(r.label)}</span>${r.sub ? `<span class="fe-ask-qmenu-s">${esc(r.sub)}</span>` : ''}</span></div>`).join('');
    let layer: Layer | null = null;
    menu.addEventListener('click', e => {
      const row = (e.target as Element).closest<HTMLElement>('.fe-ctx-item');
      if (!row) return;
      if (!keepOpen) layer?.close('pick');
      onPick(Number(row.dataset.i));
      if (keepOpen) row.classList.toggle('on');
    });
    layer = openLayer(menu, { kind: 'popover', anchor, align: 'end', role: 'menu', label: head });
    return menu;
  };
  // Another model checks an answer; its reply lands as a new turn.
  const askOther = (turn: HTMLElement, anchor: HTMLElement) => {
    const answer = answers.get(turn) ?? '';
    const asked = asks.get(turn);
    if (!answer || !asked) return;
    const opts = modelOpts().filter(o => o.value);
    menuOf(anchor, 'Ask another model to check this', opts.map(o => ({ label: o.label, group: o.group, sub: !isRemote(o.value) ? undefined : `Sends the answer to ${o.value.startsWith('gpt:') ? 'OpenAI' : 'Google'}`, icon: isRemote(o.value) ? UI_ICON.info : UI_ICON.ai })), i => {
      const o = opts[i];
      const label = bareLabel(o.label);
      const away = isRemote(o.value) ? `, sent to ${o.value.startsWith('gpt:') ? 'OpenAI' : 'Google'}` : '';
      void ask('qa', secondOpinion(asked.question ?? asked.shown ?? '', answer), { model: o.value, shown: `Second opinion from ${label}`, via: `Second opinion from ${label}${away}` });
    });
  };

  // Attachments: chips above the box, from the attach menu or a dropped file link.
  const filesBox = el('fe-ask-files');
  // Attached files stay with the page in this Chrome tab, like the question being typed.
  const filesKey = `bfb-ask-files:${key}`;
  const paintFiles = () => {
    filesBox.hidden = !attached.length;
    filesBox.innerHTML = attached.map(p => fileChip(p, true)).join('');
    syncUsable();
    try { if (attached.length) sessionStorage.setItem(filesKey, JSON.stringify(attached)); else sessionStorage.removeItem(filesKey); } catch { /* storage blocked */ }
  };
  try {
    const was = JSON.parse(sessionStorage.getItem(filesKey) ?? '[]');
    if (Array.isArray(was) && was.length) { attached = was.filter(p => typeof p === 'string').slice(0, ASK_FILES_MAX); paintFiles(); }
  } catch { /* storage blocked or an old value: start empty */ }
  function clearAttached(): void { if (attached.length) { attached = []; paintFiles(); } }
  // An image being asked about is read with the files, so it takes one of their places.
  const room = () => ASK_FILES_MAX - attached.length - (about?.image && !attached.includes(key) ? 1 : 0);
  const attach = (p: string) => {
    if (attached.includes(p)) return;
    if (room() < 1) { app.toast(`Up to ${ASK_FILES_MAX} files with a question`); return; }
    attached.push(p); paintFiles();
  };
  filesBox.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('[data-unattach]');
    if (b) { attached = attached.filter(p => p !== b.dataset.unattach); paintFiles(); q.focus(); }
  });
  el('fe-ask-attach').addEventListener('click', async e => {
    const anchor = e.currentTarget as HTMLElement;
    const dir = app.folderPath.replace(/\/?$/, '/');
    let entries: Entry[] = [];
    try { entries = (await listDir(fileHref(dir))).filter(x => !x.isDir && !x.isParent && !x.name.startsWith('.') && dir + x.name !== app.rawPath); }
    catch { app.toast('Could not list this folder'); return; }
    if (!entries.length) { app.toast('No other files in this folder'); return; }
    const menu = menuOf(anchor, 'Attach from this folder', entries.slice(0, 60).map(x => ({ label: x.name, icon: isImageName(x.name) ? UI_ICON.image : UI_ICON.file })), i => {
      const p = dir + entries[i].name;
      if (attached.includes(p)) { attached = attached.filter(x => x !== p); paintFiles(); } else attach(p);
    }, true);
    menu.querySelectorAll<HTMLElement>('.fe-ctx-item').forEach((r, i) => r.classList.toggle('on', attached.includes(dir + entries[i].name)));
  });
  // A file link dragged from the listing, the sidebar or a tab carries its file:// address.
  const formBox = box.querySelector<HTMLElement>('.fe-ask-box')!;
  formBox.addEventListener('dragover', e => { if (e.dataTransfer?.types.includes('text/uri-list')) { e.preventDefault(); formBox.classList.add('drop'); } });
  formBox.addEventListener('dragleave', () => formBox.classList.remove('drop'));
  formBox.addEventListener('drop', e => {
    formBox.classList.remove('drop');
    const uris = (e.dataTransfer?.getData('text/uri-list') ?? '').split(/\r?\n/).filter(isFileUrl);
    if (!uris.length) return;
    e.preventDefault();
    for (const u of uris) attach(decodeURIComponent(new URL(u).pathname));
  });

  bind('ask-quote', () => quote(selected() || (hoverBlock ? blockText(hoverBlock) : hoverTurn ? answers.get(hoverTurn) ?? '' : ''), null),
    () => !!selected() || !!hoverBlock || !!hoverTurn);

  box.addEventListener('click', e => {
    const t = e.target as Element;
    const chip = t.closest<HTMLElement>('.fe-ask-chip');
    if (chip) { void ask(chip.dataset.q ? 'qa' : chip.dataset.intent!, chip.dataset.q); return; }
    if (t.closest('[data-ask-page]')) { setSubject(null); return; }
  });
  el('fe-ask-new').addEventListener('click', () => { showHist(false); newChat(); });
  histBtn.addEventListener('click', () => showHist(hist.hidden));
  go.addEventListener('click', () => {
    const text = q.value.trim();
    // A question typed while an answer runs replaces it; with nothing typed the button just stops.
    if (cancel) { cancel(); if (!text) return; }
    if (!text) { q.focus(); return; }
    q.value = ''; grow();
    // "@code why…" asks that model this once; the picker stays as it was.
    const at = resolveMention(text, modelOpts());
    if (at) void ask('qa', at.question, { model: at.model, shown: text });
    else void ask('qa', text);
  });
  q.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Escape' && beside && !win.isOpen()) { e.preventDefault(); beside.leave(); return; }
    // Enter is a new line; ⌘↩ (Ctrl+Enter off a Mac) asks, as in the comment boxes.
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && !q.readOnly) { e.preventDefault(); if (q.value.trim()) go.click(); }
  });
  // A question being typed and the files attached survive leaving the page and coming back.
  const draftKey = `bfb-ask-draft:${key}`;
  // A typed question whose send failed, back in the box unless something new is being typed there.
  giveBack = (t: Pick<AskTurn, 'q' | 'intent'>) => {
    if (t.intent || q.value.trim()) return;
    q.value = t.q; grow();
    q.dispatchEvent(new Event('input'));
  };
  q.addEventListener('input', () => { try { sessionStorage.setItem(draftKey, q.value); } catch { /* storage blocked */ } });
  try { const was = sessionStorage.getItem(draftKey); if (was && !q.value) { q.value = was; grow(); } } catch { /* storage blocked */ }
  go.addEventListener('click', () => { try { sessionStorage.removeItem(draftKey); } catch { /* storage blocked */ } });
  // Another tab may have added to this chat: read it again on coming back, when nothing is running here.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || cancel || !chatId) return;
    const c = chatsFor(key).find(x => x.id === chatId);
    if (c && (c.turns.length !== turns.length || c.turns.some((t, i) => !!t.pending !== !!turns[i].pending))) openChat(c);
  });
  syncHistN();
  // Every chat is in the palette's Chats tab. One about this page opens here;
  // one about another file or folder opens there, through #ask=<chat>.
  const reopen = (id: string) => {
    const c = chatsFor(key).find(x => x.id === id);
    if (!c) return;
    app.showLens?.('ask');
    openChat(c);
  };
  // Point the chat at another file or folder, or back at the page, without a page change.
  const aboutOf = (path: string) => {
    const folder = path.endsWith('/'), name = nameOf(path) || '/';
    return { path, name, href: fileHref(path), folder, image: !folder && isImageName(name) };
  };
  const setSubject = (e: typeof about, id?: string) => {
    leave?.();
    about = e;
    key = e ? e.path : pageKey;
    subject = e ? e.name : pageSubject;
    what = e ? `this ${e.folder ? 'folder' : e.image ? 'image' : 'file'}` : pageWhat;
    box.querySelector<HTMLElement>('.fe-ask-ctx')!.title = key;
    box.querySelector<HTMLElement>('.fe-ask-ctx')!.innerHTML = `${isFolder() ? PI.folder : UI_ICON.file}<span>${esc(subject)}</span>${e ? `<button type="button" class="btn" data-icon data-size="xs" data-ask-page title="Back to this page's chat" aria-label="Back to this page's chat">${UI_ICON.close}</button>` : ''}`;
    const chips = about?.image ? [['', 'Describe', 'Describe this image in detail, with any text in it verbatim.']] : e?.folder ? [['folder', 'What is in here?']] : e ? [['summarize', 'Summarize'], ['explain', 'Explain']] : quick;
    box.querySelector<HTMLElement>('.fe-ask-empty p')!.textContent = `Ask anything about ${what}.`;
    box.querySelector<HTMLElement>('.fe-ask-quick')!.innerHTML = chips.map(([k, l, ask]) => `<button type="button" class="btn fe-ask-chip" data-size="sm" data-variant="outline" data-shape="pill" data-intent="${k}"${ask ? ` data-q="${esc(ask)}"` : ''}>${l}</button>`).join('');
    chatId = ''; turns = []; clearThread(); clearAttached();
    const last = id ? chatsFor(key).find(c => c.id === id) : chatsFor(key)[0];
    if (last) openChat(last); else chatChanged();
    syncUsable();
  };
  app.askAbout = e => { setSubject({ path: decodeURIComponent(new URL(e.href, location.href).pathname), name: e.name, href: e.href, folder: false, image: IMG_EXTS.has(getExt(e)) }); runCommand('lens-ask'); };
  app.askBeside = (e, host, left) => {
    const gap = document.createElement('div');
    gap.className = 'fe-ask-away';
    gap.innerHTML = emptyHtml('empty', 'The chat is beside the preview', { icon: UI_ICON.ai, actions: [{ a: 'back', label: 'Bring back', title: 'Show the chat here again', icon: UI_ICON.prev }] });
    gap.querySelector('[data-a="back"]')!.addEventListener('click', () => leave());
    const point = (f: Entry) => setSubject({ path: decodeURIComponent(new URL(f.href, location.href).pathname), name: f.name, href: f.href, folder: false, image: IMG_EXTS.has(getExt(f)) });
    const end = () => {
      if (!beside) return;
      beside = null;
      win.close();
      showHist(false);
      gap.replaceWith(box);
      setSubject(null);
    };
    const leave = () => { left(); end(); };
    win.close();
    box.before(gap);
    host.append(box);
    beside = { leave };
    point(e);
    if (!checked) void checkModel();
    q.focus({ preventScroll: true });
    return { about: point, end };
  };
  el('fe-ask-shut').addEventListener('click', () => beside?.leave());
  addPaletteSource(() => allChats().slice(0, 60).map(({ subject, chat }) => ({
    title: chat.title, sub: `${subject.split('/').filter(Boolean).pop() || '/'} · ${when(chat.at)}`, group: 'Chats', tab: 'chats' as const, icon: UI_ICON.ai,
    run: () => { if (subject === key) reopen(chat.id); else app.strip.go(subject, '#ask=' + encodeURIComponent(chat.id)); },
  })));
  const askHash = /^#ask=(.+)$/.exec(spotOf(location.hash));
  // A quote sent here from another page's chat lands in the box.
  const landed = takeQuote(key);
  if (askHash || landed) setTimeout(() => {
    if (askHash) reopen(decodeURIComponent(askHash[1]));
    if (!landed) return;
    app.showLens?.('ask');
    q.value = landed.text + q.value; grow();
    q.focus(); q.setSelectionRange(q.value.length, q.value.length);
  }, 0);
  // File answers that finished while no page watched, then pick up one still running here.
  // A page left and come back to shows the chat it had, unless it was put away with New chat.
  void settleOrphans().then(pickUp).then(() => {
    if (chatId || askHash || landed || freshPref.get().includes(key)) return;
    const last = chatsFor(key)[0];
    if (last) { openChat(last); reopened = last.id; }
  }).then(settleTyped);
  document.addEventListener('bfb-lens', e => {
    if ((e as CustomEvent).detail === 'ask' && !checked) void checkModel();
  });
  document.addEventListener('bfb-lens-open', e => {
    if ((e as CustomEvent).detail === 'ask') q.focus({ preventScroll: true });
  });
}
