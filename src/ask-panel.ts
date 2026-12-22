// Ask: a chat about this file or folder with a model (local, or one on the
// web when picked). The same chat shows in the sidebar and in a window; every
// chat is kept, and can be found and renamed from the list.
import { askYesNo } from './ask-yes-no';
import { editTitle, mountChatList, type ChatListParts } from './ask-list';
import { chatWindow } from './ask-window';
import { carriedTo, carryChat, chatDock, dropCarried } from './ask-dock';
import { latestButton } from './ask-latest';
import { redo } from './ask-redo';
import type { App } from './app';
import type { Entry } from './types';
import { el } from './el';
import { esc, fileHref, getExt, whenText, copyToClipboard, spotOf } from './utils';
import { IMG_EXTS, PI } from './icons';
import { allChats, chatsFor, chatsUnder, deleteChat, renameChat, chatMarkdown, starChat, type AskChat, type AskTurn } from './ask-history';
import { createFree } from './notes';
import { emptyHtml } from './empty-state';
import { errorText } from './errors';
import { addPaletteSource, bind, runCommand } from './commands';
import { isImageName, resolveMention, takeQuote } from './ask-quote';
import { openLayer, type Layer } from './layer';
import { openPeek } from './peek-window';
import { placeOf } from './file-links';
import { notesFolder } from './storage';
import { GLYPH, UI_ICON, line } from './control-icons';
import { ddHtml, upgradeControls } from './controls';
import { nameOf, chatThread, type ChatNow } from './ask-turns';
import { askModel } from './ask-model';
import { askFiles } from './ask-files';
import { freshPref, markFresh, asker, type TurnOpts } from './ask-send';
import { askRuns } from './ask-run';
import { menuOf, answerActions } from './ask-actions';

// A remote model's mark: what is asked leaves this Mac.
const CLOUD = line('<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/>', 12);
const when = (at: number) => whenText(at);

/** The chat's own markup: its header, the messages, and the box to type in. */
const panelHtml = (app: App, now: ChatNow, quick: string[][]): string => `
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
    <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-dock-btn">${GLYPH.dock}</button>
    <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-large" title="Open the chat large" aria-pressed="false">${UI_ICON.expand}</button>
    <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-shut" title="Close the chat (Esc)" aria-label="Close the chat">${UI_ICON.close}</button>
    <div class="fe-ask-hist" id="fe-ask-hist" hidden></div>
  </div>
  <div class="fe-ask-status" id="fe-ask-status" hidden><span class="dot"></span><span id="fe-ask-state">Not checked yet</span><button type="button" class="btn" data-icon data-size="xs" id="fe-ask-recheck" title="Check again" aria-label="Check the model again">${UI_ICON.reset}</button></div>
  <div id="fe-ask-thread"></div>
  <div class="fe-ask-empty" id="fe-ask-empty"><span class="fe-ask-mark">${UI_ICON.ai}</span><p>Ask anything about ${now.what}.</p><div class="fe-ask-quick">${quick.map(([k, l]) => `<button type="button" class="btn fe-ask-chip" data-size="sm" data-variant="outline" data-shape="pill" data-intent="${k}">${l}</button>`).join('')}</div></div>
  <div class="fe-ask-form">
    <div class="fe-ask-box">
      <div class="fe-ask-files" id="fe-ask-files" hidden></div>
      <textarea id="fe-ask-q" rows="1" placeholder="Ask about ${now.what}" spellcheck="false" title="⌘↩ asks · @gemini asks that model"></textarea>
      <div class="fe-ask-foot"><span class="fe-ask-ctx" title="${esc(now.key)}">${app.fileMode ? UI_ICON.file : PI.folder}<span>${esc(now.subject)}</span></span>
        <button type="button" class="btn fe-ask-ib" data-icon id="fe-ask-attach" title="Attach a file, or paste or drop one" aria-label="Attach files">${UI_ICON.attach}</button>
        <span class="fe-ask-keys" aria-hidden="true">⌘↩</span>
        <button type="button" class="btn fe-ask-send" data-icon id="fe-ask-go" title="Ask (⌘↩)" aria-label="Ask">${UI_ICON.send ?? '↑'}</button></div>
    </div>
  </div>`;

export function initAsk(app: App): void {
  const box = document.getElementById('fe-ask');
  if (!box) return;
  const pageSubject = app.fileMode ? app.fileName : (app.folderPath.split('/').filter(Boolean).pop() || '/');
  // Chats are kept per file or folder, by its full path. A file shown as a
  // folder's #view= page has the folder as its URL path, so rawPath is used.
  const pageKey = app.fileMode ? app.rawPath : app.folderPath;
  const quick = app.fileMode
    ? [['summarize', 'Summarize'], ['explain', 'Explain']]
    : [['folder', 'What is in here?']];
  const pageWhat = app.fileMode ? 'this file' : 'this folder';
  const now: ChatNow = {
    key: pageKey, subject: pageSubject, what: pageWhat, about: null, chatId: '', turns: [], attached: [], cancel: null, leave: null,
    isFolder: () => now.about ? now.about.folder : !app.fileMode,
  };
  box.innerHTML = panelHtml(app, now, quick);
  const thread = el('fe-ask-thread');
  const q = el<HTMLTextAreaElement>('fe-ask-q');
  const go = el<HTMLButtonElement>('fe-ask-go');
  upgradeControls(box);
  const hist = el('fe-ask-hist');
  const histBtn = el('fe-ask-hist-btn');
  const histN = el('fe-ask-hist-n');
  const emptyBox = el('fe-ask-empty');
  const titleBtn = el<HTMLButtonElement>('fe-ask-title'), moreBtn = el<HTMLButtonElement>('fe-ask-more'), largeBtn = el<HTMLButtonElement>('fe-ask-large');
  const syncEmpty = () => {
    const any = !!thread.querySelector('.fe-ask-turn');
    emptyBox.hidden = any;
    moreBtn.disabled = titleBtn.disabled = !any;
    const c = now.chatId ? chatsFor(now.key).find(x => x.id === now.chatId) : undefined;
    titleBtn.textContent = c?.title ?? 'New chat';
    titleBtn.title = c ? `${c.title} · click to rename` : 'New chat';
  };
  // The box grows with what is typed, up to a few lines, then scrolls.
  const grow = () => { q.style.height = 'auto'; q.style.height = Math.min(q.scrollHeight, 140) + 'px'; models.paintGo(); };
  q.addEventListener('input', grow);
  // Set once the box is wired, below; a failed send hands its question back through it.
  let giveBack: (t: Pick<AskTurn, 'q' | 'intent' | 'files'>) => void = () => {};
  const view = chatThread(app, now, thread, { added: () => syncEmpty() }), { turnData, toEnd } = view;
  const models = askModel(app, now, box);
  const files = askFiles(app, now, box, () => models.sync());
  // The chat a page was given back on its own, which a newer answer may take the place of.
  let reopened = '';
  const runs = askRuns(app, now, thread, view, {
    models, chatChanged: () => chatChanged(), giveBack: t => giveBack(t), openChat: c => openChat(c),
    idle: () => (!now.chatId || now.chatId === reopened) && !now.cancel && !askHash && hist.hidden,
  });
  const ask = asker(app, now, view, { models, runs, chatChanged: () => chatChanged(), giveBack: t => giveBack(t), sent: () => files.sent() });
  // "@code why…" asks that model this once; the picker stays as it was.
  const send = (text: string, own: TurnOpts = {}) => {
    const at = resolveMention(text, models.options());
    if (at) void ask('qa', at.question, { ...own, model: at.model, shown: text }); else void ask('qa', text, own);
  };
  const quoteHere = (md: string) => { q.value = md + q.value; grow(); q.focus(); q.setSelectionRange(q.value.length, q.value.length); };
  const takeBack = (text: string) => { if (q.value.trim() !== text.trim()) return; q.value = ''; grow(); files.sent(); q.dispatchEvent(new Event('input')); };
  answerActions(app, now, thread, view, { models, ask, quoteHere, takeBack, redo: redo(app, now, view, { usable: models.usable, ask, send, openChat: c => openChat(c), openAny: (s, id) => openAny(s, id) }) });
  latestButton(box.querySelector('.fe-ask-form')!, thread, () => !!now.cancel);
  // On a folder, chats about what is inside it, four levels down, are listed too.
  const listed = () => !now.isFolder() ? chatsFor(now.key).map(chat => ({ subject: now.key, chat })) : chatsUnder(now.key);
  const syncHistN = () => { const n = listed().length; histN.textContent = n ? String(n) : ''; };
  const listParts: ChatListParts = {
    here: listed,
    hereName: () => now.isFolder() ? 'This folder' : now.about?.image ? 'This image' : 'This file',
    place: s => s === now.key ? '' : now.isFolder() && s.startsWith(now.key) ? s.slice(now.key.length).replace(/^\//, '') : nameOf(s),
    current: () => now.chatId,
    open: (s, id) => openAny(s, id),
    changed: (_s, id, how) => { if (how === 'deleted' && id === now.chatId) { now.cancel?.(); newChat(); } else chatChanged(); },
  };
  const histList = mountChatList(hist, listParts);
  // Set while the chat stands beside a file in the preview; `leave` puts it back.
  let beside: { leave(): void } | null = null;
  const win = chatWindow({
    box, sideBtn: el('fe-ask-side-btn'), sizeBtn: el('fe-ask-size'), focus: q, list: listParts,
    linked: () => ({ path: now.key, name: now.subject, folder: now.isFolder() }),
    goTo: path => app.strip.go(path),
    notify: m => app.toast(m),
    onClose: () => { largeBtn.setAttribute('aria-pressed', 'false'); largeBtn.title = 'Open the chat large'; largeBtn.innerHTML = UI_ICON.expand; },
  });
  // What changed shows in the header and in whichever list is open.
  const chatChanged = () => { syncEmpty(); syncHistN(); if (histLayer) histList.paint(); win.refresh(); };
  const newChat = () => { now.leave?.(); now.chatId = ''; now.turns = []; view.clear(); files.clear(); markFresh(now.key, true); chatChanged(); q.focus(); };
  const openChat = (c: AskChat) => {
    now.leave?.();
    now.chatId = c.id; now.turns = c.turns.slice();
    view.draw(now.turns);
    showHist(false);
    chatChanged();
    toEnd();
    if (now.turns.some(t => t.pending)) void runs.pickUp();
  };
  // A chat about this page opens here, and in the window so does any other; from the sidebar that one opens on its own page.
  function openAny(s: string, id: string): void {
    if (s === now.key) { const c = chatsFor(now.key).find(x => x.id === id); if (c) openChat(c); return; }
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

  // Docked at the right, the sidebar goes back to the files; put back, it opens on the chat.
  const dock = chatDock({
    box, btn: el('fe-ask-dock-btn'),
    leaving: () => { win.close(); showHist(false); },
    moved: (on, byHand) => {
      if (on) models.first();
      if (byHand) { document.getElementById(`fe-rail-${on ? 'places' : 'ask'}`)?.click(); q.focus({ preventScroll: true }); }
      toEnd();
    },
  });
  bind('ask-dock', () => dock.toggle(), () => !el('fe-ask-dock-btn').hidden && !beside);
  app.toDockedChat = () => { if (dock.docked()) q.focus({ preventScroll: true }); return dock.docked(); };
  const bring = () => { if (!app.toDockedChat!()) app.showLens?.('ask'); };

  // The chat as markdown: the whole of it from the header, one answer from its row.
  const chatSubject = () => now.key;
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
  const title = () => chatsFor(now.key).find(x => x.id === now.chatId)?.title;
  const starred = () => !!chatsFor(now.key).find(x => x.id === now.chatId)?.star;
  const rename = () => editTitle(titleBtn, title() ?? '', t => { if (t !== null && t !== title()) renameChat(now.key, now.chatId, t); chatChanged(); });
  titleBtn.addEventListener('click', rename);
  moreBtn.addEventListener('click', () => {
    if (!now.turns.length) return;
    menuOf(moreBtn, 'This chat', [
      { label: 'Copy chat', icon: UI_ICON.copy }, { label: 'Save to Notes', icon: UI_ICON.notes },
      { label: 'Rename', icon: UI_ICON.rename }, { label: starred() ? 'Take the star off' : 'Star', icon: UI_ICON.star }, { label: 'Delete', icon: UI_ICON.trash },
    ], i => {
      if (i === 0) void copyToClipboard(chatMarkdown(chatSubject(), now.turns, title())).then(ok => app.toast(ok ? 'Chat copied' : 'Copy failed'));
      else if (i === 1) saveToNotes(chatMarkdown(chatSubject(), now.turns, title()), title() ?? now.turns[0].q);
      else if (i === 2) rename();
      else if (i === 3) { starChat(now.key, now.chatId, !starred()); chatChanged(); }
      else void askYesNo({ title: 'Delete chat?', yes: 'Delete chat', icon: UI_ICON.trash, danger: true, lasting: true }).then(yes => { if (yes) { now.cancel?.(); deleteChat(now.key, now.chatId); newChat(); } });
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
    largeBtn.removeAttribute('aria-pressed');   // it closes the window now, so it is not a switch that is on
    largeBtn.title = 'Back to its place (Esc)';
    largeBtn.innerHTML = UI_ICON.close;
  });
  box.addEventListener('click', e => {
    const t = e.target as Element;
    const chip = t.closest<HTMLElement>('.fe-ask-chip');
    if (chip) { void ask(chip.dataset.q ? 'qa' : chip.dataset.intent!, chip.dataset.q); return; }
    if (t.closest('[data-ask-page]')) { dropCarried(); setSubject(null); return; }
    // A file with a question opens over the page. A link in an answer is followed, and the chat comes along. The large window shows both itself.
    const a = t.closest<HTMLAnchorElement>('.fe-ask-a a[href], .fe-ask-file > a'), to = a && placeOf(a.href);
    if (!to || win.isOpen() || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (a.closest('.fe-ask-file')) { e.preventDefault(); openPeek(to.path); } else if (now.chatId) carryChat(to.path, now.key, now.chatId);
  });
  el('fe-ask-new').addEventListener('click', () => { showHist(false); newChat(); });
  histBtn.addEventListener('click', () => showHist(hist.hidden));
  go.addEventListener('click', () => {
    const text = q.value.trim();
    // A question typed while an answer runs replaces it; with nothing typed the button just stops.
    if (now.cancel) { now.cancel(); if (!text) return; }
    if (!text) { q.focus(); return; }
    q.value = ''; grow();
    send(text);
  });
  q.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Escape' && beside && !win.isOpen()) { e.preventDefault(); beside.leave(); return; }
    // Enter is a new line; ⌘↩ (Ctrl+Enter off a Mac) asks, as in the comment boxes.
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && !q.readOnly) { e.preventDefault(); if (q.value.trim()) go.click(); }
  });
  // A question being typed and the files attached survive leaving the page and coming back.
  const draftKey = `bfb-ask-draft:${now.key}`;
  // A typed question whose send failed, back in the box unless something new is being typed there.
  giveBack = (t: Pick<AskTurn, 'q' | 'intent' | 'files'>) => {
    if (t.intent || q.value.trim()) return;
    q.value = t.q; grow();
    files.giveBack(t.files ?? []);
    q.dispatchEvent(new Event('input'));
  };
  q.addEventListener('input', () => { try { sessionStorage.setItem(draftKey, q.value); } catch { /* storage blocked */ } });
  try { const was = sessionStorage.getItem(draftKey); if (was && !q.value) { q.value = was; grow(); } } catch { /* storage blocked */ }
  go.addEventListener('click', () => { try { sessionStorage.removeItem(draftKey); } catch { /* storage blocked */ } });
  // Another tab may have added to this chat: read it again on coming back, when nothing is running here.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || now.cancel || !now.chatId) return;
    const c = chatsFor(now.key).find(x => x.id === now.chatId);
    if (c && (c.turns.length !== now.turns.length || c.turns.some((t, i) => !!t.pending !== !!now.turns[i].pending))) openChat(c);
  });
  syncHistN();
  // Every chat is in the palette's Chats tab. One about this page opens here;
  // one about another file or folder opens there, through #ask=<chat>.
  const reopen = (id: string) => {
    const c = chatsFor(now.key).find(x => x.id === id);
    if (!c) return;
    bring();
    openChat(c);
  };
  // Point the chat at another file or folder, or back at the page, without a page change.
  const aboutOf = (path: string) => {
    const folder = path.endsWith('/'), name = nameOf(path) || '/';
    return { path, name, href: fileHref(path), folder, image: !folder && isImageName(name) };
  };
  const setSubject = (e: typeof now.about, id?: string) => {
    now.leave?.();
    now.about = e;
    now.key = e ? e.path : pageKey;
    now.subject = e ? e.name : pageSubject;
    now.what = e ? `this ${e.folder ? 'folder' : e.image ? 'image' : 'file'}` : pageWhat;
    box.querySelector<HTMLElement>('.fe-ask-ctx')!.title = now.key;
    box.querySelector<HTMLElement>('.fe-ask-ctx')!.innerHTML = `${now.isFolder() ? PI.folder : UI_ICON.file}<span>${esc(now.subject)}</span>${e ? `<button type="button" class="btn" data-icon data-size="xs" data-ask-page title="Back to this page's chat" aria-label="Back to this page's chat">${UI_ICON.close}</button>` : ''}`;
    const chips = now.about?.image ? [['', 'Describe', 'Describe this image in detail, with any text in it verbatim.']] : e?.folder ? [['folder', 'What is in here?']] : e ? [['summarize', 'Summarize'], ['explain', 'Explain']] : quick;
    box.querySelector<HTMLElement>('.fe-ask-empty p')!.textContent = `Ask anything about ${now.what}.`;
    box.querySelector<HTMLElement>('.fe-ask-quick')!.innerHTML = chips.map(([k, l, ask]) => `<button type="button" class="btn fe-ask-chip" data-size="sm" data-variant="outline" data-shape="pill" data-intent="${k}"${ask ? ` data-q="${esc(ask)}"` : ''}>${l}</button>`).join('');
    now.chatId = ''; now.turns = []; view.clear(); files.clear();
    const last = id ? chatsFor(now.key).find(c => c.id === id) : chatsFor(now.key)[0];
    if (last) openChat(last); else chatChanged();
    models.sync();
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
    models.first();
    q.focus({ preventScroll: true });
    return { about: point, end };
  };
  el('fe-ask-shut').addEventListener('click', () => beside?.leave());
  addPaletteSource(() => allChats().slice(0, 60).map(({ subject, chat }) => ({
    title: chat.title, sub: `${subject.split('/').filter(Boolean).pop() || '/'} · ${when(chat.at)}`, group: 'Chats', tab: 'chats' as const, icon: UI_ICON.ai,
    run: () => { if (subject === now.key) reopen(chat.id); else app.strip.go(subject, '#ask=' + encodeURIComponent(chat.id)); },
  })));
  const askHash = /^#ask=(.+)$/.exec(spotOf(location.hash));
  // A quote sent here from another page's chat lands in the box.
  const landed = takeQuote(now.key);
  if (askHash || landed) setTimeout(() => {
    if (askHash) reopen(decodeURIComponent(askHash[1]));
    if (!landed) return;
    bring();
    quoteHere(landed.text);
  }, 0);
  // A link in a chat led here, so that chat is still the one on show.
  const came = askHash || landed ? null : carriedTo(pageKey);
  if (came && came.subject !== pageKey && chatsFor(came.subject).some(c => c.id === came.id)) setSubject(aboutOf(came.subject), came.id);
  // File answers that finished while no page watched, then pick up one still running here.
  // A page left and come back to shows the chat it had, unless it was put away with New chat.
  void runs.settleOrphans().then(runs.pickUp).then(() => {
    if (now.chatId || askHash || landed || freshPref.get().includes(now.key)) return;
    const last = chatsFor(now.key)[0];
    if (last) { openChat(last); reopened = last.id; }
  }).then(runs.settleTyped);
  document.addEventListener('bfb-lens', e => {
    if ((e as CustomEvent).detail === 'ask') models.first();
  });
  document.addEventListener('bfb-lens-open', e => {
    if ((e as CustomEvent).detail === 'ask') q.focus({ preventScroll: true });
  });
}
