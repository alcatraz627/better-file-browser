// Finding things from a folder: the filter bar's name, type and text inside
// files, looking in every folder below, and a view saved with all of that.
// What it finds goes into the listing's state, and the rows are drawn from it.
import type { App } from './app';
import type { DropdownEl, Opt } from './controls';
import { crawl } from './deep-search';
import { el } from './el';
import { errorText } from './errors';
import { describeFind, findFromHash, findToHash, isTextCandidate, searchContents, textPatternError, type FindQuery } from './find';
import type { ListingState } from './listing';
import { treeReachPref } from './listing-tree';
import type { NameMatches } from './name-match';
import { parseListing } from './parse';
import { upsertPlace } from './places';
import { SearchFileReader, SearchSession } from './search-session';
import { applyFilter } from './sort-filter';
import { getSaved, saveSaved } from './storage';
import type { Entry } from './types';

export function listingSearch(app: App, ls: ListingState, o: { nonPar: Entry[]; rootUrl: string; names: NameMatches; applyAll(): void }) {
  const { fe, toast, rawPath } = app, { nonPar, rootUrl, names, applyAll } = o;
  let findSession: SearchSession | null = null;
  let deepReader: SearchFileReader | null = null;
  el<HTMLInputElement>('fe-filter-q').addEventListener('input', function () { stopFind(); ls.filter.q = this.value; if (!reachForFilter()) names.refresh(); });
  el('fe-regex-btn').addEventListener('click', function () {
    stopFind();
    ls.filter.regex = !ls.filter.regex;
    (this as HTMLElement).classList.toggle('active', ls.filter.regex);
    (this as HTMLElement).setAttribute('aria-pressed', String(ls.filter.regex));
    (this as HTMLElement).title = ls.filter.regex ? 'Regex mode on' : 'Toggle regex mode';
    names.refresh();
  });
  el<HTMLSelectElement>('fe-type-filter').addEventListener('change', function () { stopFind(); ls.filter.type = this.value; applyAll(); });

  const findText   = el<HTMLInputElement>('fe-find-text');
  const findCase   = el<HTMLInputElement>('fe-find-case');
  const findRegex  = el<HTMLInputElement>('fe-find-text-regex');
  const findDepth  = el<HTMLSelectElement>('fe-find-depth');
  const findStatus = el('fe-find-status');
  const findError  = el('fe-find-error');
  const findCancel = el('fe-find-cancel');
  function stopFind(): void {
    ls.findSeq++;
    findSession?.close();
    findSession = null;
    ls.pendingFindText = null;
    ls.contentHits = null;
    findCancel.hidden = true;
    findStatus.textContent = '';
  }
  function currentFind(): FindQuery {
    const type = ls.filter.type;
    return {
      scope: ls.deepOn ? 'deep' : 'here',
      name: ls.filter.q, regex: ls.filter.regex,
      exts: ['all', 'folders', 'files'].includes(type) ? [] : [type],
      kind: type === 'folders' || type === 'files' ? type : undefined,
      text: findText.value.trim(), caseSensitive: findCase.checked,
      textRegex: findRegex.checked, maxDepth: Number(findDepth.value) || 8,
    };
  }
  async function runFind(text: string): Promise<void> {
    findSession?.close();
    const seq = ++ls.findSeq;
    findSession = null;
    ls.contentText = text;
    findError.textContent = '';
    ls.contentHits = null;
    applyAll();
    if (!text) { findStatus.textContent = ''; findCancel.hidden = true; return; }
    const query = { ...currentFind(), text };
    const patternError = textPatternError(query);
    if (patternError) { findError.textContent = patternError; findStatus.textContent = ''; findCancel.hidden = true; return; }
    if (ls.deepOn && ls.deepScanning) {
      ls.pendingFindText = text;
      findStatus.textContent = 'waiting for the folder scan…';
      findCancel.hidden = false;
      findCancel.onclick = () => {
        ls.pendingFindText = null;
        ls.deepSeq++;
        deepReader?.close(); deepReader = null;
        ls.deepScanning = false; ls.deepOn = false;
        deepBtn.classList.remove('on');
        el('fe-find-depth-wrap').hidden = true;
        findCancel.hidden = true;
        findStatus.textContent = 'stopped before scanning';
        applyAll();
      };
      return;
    }
    if (ls.filter.regex && ls.filter.q) {
      await names.ready();
      if (seq !== ls.findSeq) return;
      if (names.failure()) { findError.textContent = names.failure(); findCancel.hidden = true; return; }
    }
    const source = ls.deepOn && ls.deepEntries ? ls.deepEntries : nonPar;
    const candidates = applyFilter(source, ls.filter, names.set()).filter(isTextCandidate);
    findStatus.textContent = `scanning 0/${candidates.length}`;
    findCancel.hidden = false;
    let session: SearchSession;
    let cancelled = false;
    findCancel.onclick = () => { cancelled = true; session?.close(); findStatus.textContent = 'stopping…'; };
    try { session = await SearchSession.open(); }
    catch (error) {
      if (seq !== ls.findSeq) return;
      findCancel.hidden = true;
      findError.textContent = errorText(error, 'Starting the search');
      return;
    }
    if (seq !== ls.findSeq) { session.close(); return; }
    if (cancelled) session.close();
    findSession = session;
    const r = await searchContents(candidates, session.read, query,
      (d, t) => { if (seq === ls.findSeq) findStatus.textContent = `scanning ${d}/${t}`; },
      () => cancelled || session.dead || seq !== ls.findSeq, 4, session.match);
    const failure = session.failure, failureError = session.failureError;
    session.close();
    if (findSession === session) findSession = null;
    if (seq !== ls.findSeq) return;
    findCancel.hidden = true;
    ls.contentHits = r.hits;
    findStatus.textContent = `${r.hits.size} matching file${r.hits.size === 1 ? '' : 's'} of ${r.scanned} scanned${r.failed ? `, ${r.failed} unreadable or timed out` : ''}${r.cancelled ? ' (partial, stopped)' : ''}`;
    if (failure && failure !== 'search stopped') findError.textContent = errorText(failureError ?? failure, 'Matching text');
    applyAll();
  }
  el('fe-find-run').addEventListener('click', () => void runFind(findText.value.trim()));
  findText.addEventListener('input', () => { stopFind(); findError.textContent = ''; applyAll(); });
  findRegex.addEventListener('change', () => { stopFind(); findError.textContent = ''; applyAll(); });
  findCase.addEventListener('change', () => { stopFind(); applyAll(); });
  findText.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); void runFind(findText.value.trim()); }
    else if (e.key === 'Escape') { e.stopPropagation(); findText.value = ''; void runFind(''); }
  });
  el('fe-find-save').addEventListener('click', () => {
    const q = currentFind();
    const hash = findToHash(q);
    if (!hash) { toast('Set a name, type, text or deep scope first'); return; }
    saveSaved(upsertPlace(getSaved(), { path: rawPath + hash, label: describeFind(q) }));
    app.refreshSaved();
    toast('View saved');
  });
  // A saved view arrives as a hash on the folder URL.
  function fromHash(): void {
    const q = findFromHash(location.hash);
    if (!q) { if (location.hash.startsWith('#find=')) toast('This saved view link is damaged, so the folder shows unfiltered'); return; }
    ls.filter.q = q.name; ls.filter.regex = q.regex;
    ls.filter.type = q.kind ?? (q.exts.length === 1 ? q.exts[0] : 'all');
    el<HTMLInputElement>('fe-filter-q').value = q.name;
    el<HTMLInputElement>('fe-search').value = q.name;
    el('fe-regex-btn').classList.toggle('active', q.regex);
    el('fe-regex-btn').setAttribute('aria-pressed', String(q.regex));
    // A view saved elsewhere can name an extension this folder lacks; list it so it reads ".rs".
    const typeDd = el<DropdownEl>('fe-type-filter');
    const typeOpts: Opt[] = JSON.parse(typeDd.dataset.opts || '[]');
    if (!typeOpts.some(o => o.value === ls.filter.type)) typeDd.setOptions([...typeOpts, { value: ls.filter.type, label: '.' + ls.filter.type }]);
    typeDd.value = ls.filter.type;
    findText.value = q.text; findCase.checked = q.caseSensitive;
    findRegex.checked = q.textRegex;
    findDepth.value = String(q.maxDepth);
    // The box in the toolbar already shows a plain name, so the filter bar opens only for more than that.
    if (q.kind || q.exts.length || q.text) { el('fe-filter-bar').hidden = false; el('fe-filter-btn').classList.add('on'); }
    if ((q.scope === 'deep') !== ls.deepOn) deepBtn.click();
    reached = ls.deepOn && reaches();
    ls.contentHits = null;
    names.refresh();
    if (q.text) { if (ls.deepOn && (ls.deepScanning || !ls.deepEntries)) ls.pendingFindText = q.text; else void runFind(q.text); }
  }
  // Deep search: the listing source becomes the crawled subtree.
  const deepBtn = el('fe-deep-btn');
  const searchEl = el<HTMLInputElement>('fe-search');
  function startDeepCrawl(): void {
    deepReader?.close();
    const seq = ++ls.deepSeq;
    ls.deepScanning = true;
    let reader: SearchFileReader;
    try { reader = new SearchFileReader(); }
    catch (error) { ls.deepScanning = false; findError.textContent = errorText(error, 'Starting the folder scan'); return; }
    deepReader = reader;
    let scanFailures = 0;
    crawl(
      rootUrl,
      url => reader.read(url).then(html => parseListing(html, url)).catch(error => {
        scanFailures++;
        if (seq === ls.deepSeq) findError.textContent = errorText(error, `Reading ${scanFailures} folder${scanFailures === 1 ? '' : 's'}`);
        throw error;
      }),
      {
        maxDepth: Number(findDepth.value) || 8,
        includeHidden: fe.classList.contains('show-hidden'),
        onProgress: f => { if (seq === ls.deepSeq) { ls.deepFolders = f; applyAll(); } },
      },
      () => seq !== ls.deepSeq,
    ).then(r => {
      reader.close();
      if (deepReader === reader) deepReader = null;
      if (seq !== ls.deepSeq) return;
      // Name the limit that stopped it, so "0 found" is not read as "not there".
      ls.deepCap = [r.entryCapped ? 'stopped at 5,000 items' : '', r.depthCapped ? `not deeper than ${findDepth.value} level${findDepth.value === '1' ? '' : 's'}` : ''].filter(Boolean).join(', ');
      ls.deepEntries = r.entries; ls.deepFolders = r.folders; ls.deepTruncated = r.truncated;
      ls.deepScanning = false;
      names.refresh();
      if (r.truncated) toast(`Deep search ${ls.deepCap}`);
      if (ls.pendingFindText !== null) { const t = ls.pendingFindText; ls.pendingFindText = null; void runFind(t); }
    });
  }
  // In the Tree view a typed filter turns the search of the folders below on by itself, and off again once it is cleared.
  let reached = false;
  const reaches = () => fe.dataset.view === 'tree' && treeReachPref.get();
  /** True when that drew the rows again. */
  function reachForFilter(): boolean {
    const want = reaches() && !!ls.filter.q;
    if (want ? ls.deepOn : !reached) return false;
    setDeep(want);
    reached = want;
    return true;
  }
  deepBtn.addEventListener('click', () => { reached = false; setDeep(!ls.deepOn); if (ls.deepOn) searchEl.focus(); });
  function setDeep(on: boolean): void {
    stopFind();
    ls.deepOn = on;
    deepBtn.classList.toggle('on', ls.deepOn);
    el('fe-find-depth-wrap').hidden = !ls.deepOn;
    searchEl.placeholder = ls.deepOn ? 'Search subfolders' : 'Filter';
    if (ls.deepOn && !ls.deepEntries) startDeepCrawl();
    if (!ls.deepOn) { ls.deepSeq++; deepReader?.close(); deepReader = null; ls.deepScanning = false; }
    names.refresh();
  }
  findDepth.addEventListener('change', () => {
    stopFind();
    ls.deepEntries = null;
    if (ls.deepOn) startDeepCrawl();
    else applyAll();
  });

  // The empty listing's Clear drops every filter: name, type and text search.
  el('fe-empty').addEventListener('click', e => {
    if ((e.target as Element).closest<HTMLElement>('[data-a]')?.dataset.a !== 'clear') return;
    stopFind();
    findText.value = '';
    searchEl.value = ls.filter.q = '';
    el<HTMLInputElement>('fe-filter-q').value = '';
    ls.filter.type = 'all';
    el<DropdownEl>('fe-type-filter').value = 'all';
    if (!reachForFilter()) names.refresh();
    searchEl.focus();
  });
  return {
    fromHash,
    /** Follow a typed filter into the folders below, or back out. True when that drew the rows again. */
    reach: reachForFilter,
    /** Filter by the words in the toolbar's box, which the filter bar's name field repeats. */
    ask(words: string): void {
      stopFind();
      ls.filter.q = el<HTMLInputElement>('fe-filter-q').value = words;
      if (!reachForFilter()) names.refresh();
    },
    query: (): FindQuery => ({ ...currentFind(), text: ls.contentHits || findSession ? ls.contentText : ls.pendingFindText ?? '' }),
    stop(): void { findSession?.close(); deepReader?.close(); },
  };
}
