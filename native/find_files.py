"""Search for bfb: names and text of files, in one folder or the whole home folder.

ripgrep reads the text, fd reads the names, and the Mac's own index answers for
PDF and Office files, which ripgrep cannot read. Results are yielded in batches as
they are found, so a big search shows its first answers at once.

A query is already parsed by the page (src/search-query.ts):
  terms    [{text, regex, word, not}]   every plain term must be in the file, no `not` term may be
  case     match upper and lower case exactly
  roots    folders to search, best first
  where    'all' | 'text' | 'names'
  ext      [md, html]                    only these endings
  not_ext  [...]                         never these
  since    seconds since 1970, or None   changed after this
  path     [text], not_path [text]       words the path must or must not hold
  ignored  also read files git ignores, and linked copies of a repo
"""
import json
import os
import queue
import re
import shutil
import subprocess
import threading
import time

MAX_FILES = 400        # files with a match, per search
LINES_PER_FILE = 20    # matching lines kept for one file; the rest are only counted
LINE_CHARS = 240
MAX_SIZE = '3M'
BATCH_S = 0.12
# Never worth reading, whatever git says: installed packages, build output, app data.
SKIP = ['.git', 'node_modules', '__pycache__', '.venv', 'venv', 'site-packages', '.next', '.cache', 'DerivedData', '*.min.js', '*.map', '*.lock', 'package-lock.json', '*.bfb.json']
# At the top of the home folder, these hold app data or media rather than writing. Dot folders there are tools' own, but for two.
HOME_SKIP = {'Library', 'Applications', 'Pictures', 'Music', 'Movies', 'go', 'Public'}
HOME_DOTS = {'.claude', '.config'}
# Where the person's own writing mostly is, searched before the rest.
HOME_FIRST = ['Code', 'Documents', 'Desktop', 'Downloads', 'Notes', '.claude']
# Agent transcripts and logs: gigabytes holding every word there is.
CLAUDE_SKIP = {'projects', 'file-history', 'shell-snapshots', 'debug', 'statsig', 'telemetry'}
INDEXED = {'pdf', 'docx', 'xlsx', 'pptx', 'pages', 'numbers', 'key', 'rtf', 'doc'}


class SearchError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def tool(name):
    """Where a search program is. Chrome starts helpers with a bare PATH, so Homebrew's folders are named here."""
    for p in (shutil.which(name), f'/opt/homebrew/bin/{name}', f'/usr/local/bin/{name}'):
        if p and os.path.exists(p):
            return p
    return None


def pattern_of(term):
    """One term as a Python pattern, for checking a file's text after ripgrep found the first term."""
    body = term['text'] if term.get('regex') else re.escape(term['text'])
    return rf'\b(?:{body})\b' if term.get('word') else body


def compile_all(q):
    flags = 0 if q.get('case') else re.IGNORECASE
    out = []
    for t in q['terms']:
        try:
            out.append((t, re.compile(pattern_of(t), flags)))
        except re.error as e:
            raise SearchError('bad_pattern', f'{t["text"]}: {e}')
    return out


def expand(root, home):
    """The folders to walk for one root. The home folder is split up, so the likely places answer first and app data is left out."""
    if os.path.realpath(root) != os.path.realpath(home):
        return [root]
    def kids(d, drop):
        try:
            return [e.path for e in os.scandir(d) if e.is_dir(follow_symlinks=False) and e.name not in drop]
        except OSError:
            return []
    tops = [p for p in kids(home, HOME_SKIP) if not os.path.basename(p).startswith('.') or os.path.basename(p) in HOME_DOTS]
    rank = {n: i for i, n in enumerate(HOME_FIRST)}
    tops.sort(key=lambda p: (rank.get(os.path.basename(p), 99), p))
    return [q for p in tops for q in (kids(p, CLAUDE_SKIP) if os.path.basename(p) == '.claude' else [p])]


def globs(q):
    skip = [] if q.get('ignored') else list(SKIP)
    if '.git' not in skip:
        skip.append('.git')
    out = []
    for g in skip:
        out += ['-g', '!' + g]
    for e in q.get('ext') or []:
        out += ['--iglob', f'*.{e}']
    for e in q.get('not_ext') or []:
        out += ['--iglob', f'!*.{e}']
    return out


class Copies:
    """Linked worktrees repeat a whole repo, so a match in one is the same match again."""
    def __init__(self, roots):
        self.roots, self.known, self.dropped = [os.path.realpath(r) for r in roots], {}, 0

    def inside(self, folder):
        if folder in self.known:
            return self.known[folder]
        if folder in self.roots or folder in ('/', ''):
            answer = False   # searched on purpose, even when it is a worktree itself
        elif os.path.isfile(os.path.join(folder, '.git')):
            answer = True
        else:
            answer = self.inside(os.path.dirname(folder))
        self.known[folder] = answer
        return answer


def cut(text, spans):
    """A long line shortened around its first match, with the matches moved to fit. Positions are characters."""
    text = text.rstrip('\r\n')
    lead = len(text) - len(text.lstrip())
    start = 0
    if spans and spans[0][1] > LINE_CHARS - 20:
        start = max(0, spans[0][0] - 60)
    elif lead and (not spans or spans[0][0] >= lead):
        start = lead
    shown = text[start:start + LINE_CHARS]
    keep = [[a - start, min(b - start, len(shown))] for a, b in spans if a >= start and a - start < len(shown)]
    return ('…' if start > lead else '') + shown, [[a + (1 if start > lead else 0), b + (1 if start > lead else 0)] for a, b in keep]


def read_text(path):
    try:
        with open(path, encoding='utf-8', errors='replace') as f:
            return f.read(3_000_000)
    except OSError:
        return None


def check_rest(path, terms):
    """The lines of the other wanted terms, or None when one is missing or a banned one is there."""
    if not terms:
        return []
    text = read_text(path)
    if text is None:
        return None
    for t, rx in terms:
        if bool(rx.search(text)) == bool(t.get('not')):
            return None
    wanted = [rx for t, rx in terms if not t.get('not')]
    if not wanted:
        return []
    out = []
    for n, line in enumerate(text.split('\n'), 1):
        spans = sorted([m.start(), m.end()] for rx in wanted for m in rx.finditer(line) if m.end() > m.start())
        if spans:
            out.append((n, line, spans))
            if len(out) >= LINES_PER_FILE * 4:
                break
    return out


class Search:
    def __init__(self, q, home=None):
        self.q, self.home = q, home or os.path.expanduser('~')
        self.terms = compile_all(q)
        self.roots = [r.rstrip('/') or '/' for r in q.get('roots') or [] if os.path.isdir(r)]
        if not self.roots:
            raise SearchError('no_folder', 'that folder is not there')
        self.copies = Copies(self.roots)
        self.walks = [w for r in self.roots for w in expand(r, self.home)]
        self.lock, self.told = threading.Lock(), set()
        self.procs, self.out, self.stopped = [], queue.Queue(), False
        self.files = 0

    def stop(self):
        self.stopped = True
        for p in self.procs:
            try:
                p.kill()
            except OSError:
                pass

    def wanted(self, path):
        """The limits that are about the file rather than its text."""
        q = self.q
        low = path if q.get('case') else path.lower()
        fold = (lambda s: s) if q.get('case') else str.lower
        if any(fold(w) not in low for w in q.get('path') or []) or any(fold(w) in low for w in q.get('not_path') or []):
            return None
        if not q.get('ignored') and self.copies.inside(os.path.dirname(os.path.realpath(path.rstrip('/')))):
            self.copies.dropped += 1
            return None
        try:
            st = os.stat(path)
        except OSError:
            return None
        if q.get('since') and st.st_mtime < q['since']:
            return None
        return st

    def spawn(self, args):
        p = subprocess.Popen(args, stdout=subprocess.PIPE, stderr=subprocess.PIPE, stdin=subprocess.DEVNULL)
        self.procs.append(p)
        if self.stopped:
            p.kill()
        return p

    def text(self):
        """Files whose text holds every term, from ripgrep."""
        rg = tool('rg')
        if not rg:
            raise SearchError('no_rg', 'ripgrep is not installed')
        plain = [x for x in self.terms if not x[0].get('not')]
        if not plain:
            return
        # ripgrep looks for the longest term, usually the rarest; the others are checked in the files it finds.
        first = max(plain, key=lambda x: len(x[0]['text']))
        rest = [x for x in self.terms if x is not first]
        args = [rg, '--json', '--hidden', '--no-messages', '--max-filesize', MAX_SIZE, '--max-columns', '20000',
                '-s' if self.q.get('case') else '-i']
        if first[0].get('word'):
            args.append('-w')
        if self.q.get('ignored'):
            args.append('--no-ignore')
        args.append('-P' if first[0].get('regex') and re.search(r'\(\?[=!<]|\\\d', first[0]['text']) else '--engine=default')
        if not first[0].get('regex'):
            args.append('-F')
        for root in self.walks:
            if self.stopped or self.files >= MAX_FILES:
                return
            p = self.spawn(args + globs(self.q) + ['-e', first[0]['text'], '--', root])
            lines, count = [], 0
            for raw in p.stdout:
                if self.stopped:
                    return
                m = json.loads(raw)
                if m['type'] == 'begin':
                    lines, count = [], 0
                elif m['type'] == 'match':
                    d = m['data']
                    count += len(d['submatches'])
                    if len(lines) < LINES_PER_FILE and 'text' in d['lines']:
                        b = d['lines']['text'].encode('utf-8')
                        spans = [[len(b[:s['start']].decode('utf-8', 'replace')), len(b[:s['end']].decode('utf-8', 'replace'))] for s in d['submatches'] if s['end'] > s['start']]
                        lines.append((d['line_number'], d['lines']['text'], spans))
                elif m['type'] == 'end' and lines and 'text' in m['data']['path']:
                    self.file_hit(m['data']['path']['text'], lines, count, rest)
                    if self.files >= MAX_FILES:
                        p.kill()
                        break
            err = p.stderr.read().decode('utf-8', 'replace').strip()
            if p.wait() == 2 and err and not self.stopped:
                raise SearchError('bad_pattern', re.sub(r'\s+', ' ', err.split('error:')[-1]).strip())

    def first_time(self, path):
        with self.lock:
            if path in self.told:
                return False
            self.told.add(path)
            return True

    def file_hit(self, path, lines, count, rest):
        st = self.wanted(path)
        if not st or path in self.told:
            return
        more = check_rest(path, rest)
        if more is None:
            return
        # A line holding several of the words comes first: that is the one being looked for.
        by_line = {n: [text, list(spans), 1] for n, text, spans in lines}
        for n, text, spans in more:
            if n in by_line:
                by_line[n][1] += spans
                by_line[n][2] += 1
            else:
                by_line[n] = [text, spans, 1]
            count += len(spans)
        best = max(v[2] for v in by_line.values())
        keep = sorted(by_line.items(), key=lambda kv: (-kv[1][2], kv[0]))[:LINES_PER_FILE]
        shown = []
        for n, (text, spans, hits) in sorted(keep):
            t, s = cut(text, merge(spans))
            shown.append({'n': n, 'text': t, 'at': s, **({'best': True} if best > 1 and hits == best else {})})
        if not self.first_time(path):
            return
        self.files += 1
        self.out.put(('file', {'path': path, 'mtime': st.st_mtime, 'size': st.st_size, 'count': count, 'lines': shown}))

    def names(self):
        """Files and folders whose name holds every term, from fd."""
        fd = tool('fd')
        plain = [t for t, _ in self.terms if not t.get('not')]
        if not fd or (not plain and not (self.q.get('ext') or self.q.get('since') or self.q.get('path'))):
            return
        first = max(plain, key=lambda t: len(t['text'])) if plain else None
        args = [fd, '--hidden', '--absolute-path', '--color', 'never', '-s' if self.q.get('case') else '-i']
        if self.q.get('ignored'):
            args.append('--no-ignore')
        for s in SKIP if not self.q.get('ignored') else ['.git']:
            args += ['-E', s]
        for e in self.q.get('ext') or []:
            args += ['-e', e]
        if first and not first.get('regex'):
            args.append('-F')
        found = 0
        for root in self.walks:
            real = os.path.realpath(root)
            p = self.spawn(args + ['--', first['text'] if first else '.', root])
            for raw in p.stdout:
                if self.stopped or found >= MAX_FILES:
                    p.kill()
                    break
                path = raw.decode('utf-8', 'replace').rstrip('\n')
                # fd answers with links resolved; the person's own spelling of the folder is the one to show.
                if path.startswith(real) and real != root:
                    path = root + path[len(real):]
                name = os.path.basename(path.rstrip('/'))
                if any(bool(rx.search(name)) == bool(t.get('not')) for t, rx in self.terms):
                    continue
                if os.path.splitext(name)[1][1:].lower() in (self.q.get('not_ext') or []):
                    continue
                st = self.wanted(path)
                if not st:
                    continue
                found += 1
                is_dir = os.path.isdir(path)
                at = merge([[m.start(), m.end()] for t, rx in self.terms if not t.get('not') for m in rx.finditer(name) if m.end() > m.start()])
                self.out.put(('name', {'path': path.rstrip('/') + ('/' if is_dir else ''), 'mtime': st.st_mtime, 'size': 0 if is_dir else st.st_size, 'at': at}))
            p.wait()

    def index(self):
        """What the Mac's own index knows: PDF and Office files, which ripgrep cannot read, and in a search of the
        whole home folder a first few seconds' worth of text files too. It knows words, not patterns."""
        plain = [t for t, _ in self.terms if not t.get('not')]
        ext = set(self.q.get('ext') or [])
        wide = self.walks != self.roots
        if not plain or any(t.get('regex') for t in plain) or (ext and not ext & INDEXED and not wide):
            return
        quote = lambda s: s.replace('\\', '\\\\').replace('"', '\\"').replace('*', '\\*')
        ask = ' && '.join(f'kMDItemTextContent == "{quote(t["text"])}{"" if t.get("word") else "*"}"{"" if self.q.get("case") else "cd"}w' for t in plain)
        kinds = sorted(ext if ext else ([] if wide else INDEXED))
        if kinds:
            ask = f'({ask}) && (' + ' || '.join(f'kMDItemFSName == "*.{e}"c' for e in kinds) + ')'
        for root in self.roots:
            p = self.spawn(['/usr/bin/mdfind', '-0', '-onlyin', root, ask])
            for raw in p.communicate()[0].split(b'\0')[:1500]:
                path = raw.decode('utf-8', 'replace')
                if self.stopped or self.files >= MAX_FILES:
                    return
                if not path or self.skipped(path):
                    continue
                kind = os.path.splitext(path)[1][1:].lower()
                if kind in (self.q.get('not_ext') or []):
                    continue
                if kind in INDEXED:
                    st = self.wanted(path)
                    if st and self.first_time(path):
                        self.files += 1
                        self.out.put(('file', {'path': path, 'mtime': st.st_mtime, 'size': st.st_size, 'count': 0, 'lines': []}))
                elif os.path.isfile(path) and os.path.getsize(path) < 1_000_000:
                    # The index matches starts of words; the file itself decides.
                    lines = check_rest(path, self.terms)
                    if lines:
                        self.file_hit(path, lines, sum(len(x[2]) for x in lines), [])

    def skipped(self, path):
        """Whether the walk would have left this file out: installed packages, app data."""
        if not any(path.startswith(w.rstrip('/') + '/') for w in self.walks):
            return True
        return not self.q.get('ignored') and any(part in SKIP for part in path.split('/'))

    def run(self):
        """Yield {'t': 'found', files, names} batches, then {'t': 'end', ...}."""
        where, began = self.q.get('where') or 'all', time.monotonic()
        jobs = ([self.text, self.index] if where != 'names' else []) + ([self.names] if where != 'text' else [])
        error = []
        def job(fn):
            try:
                fn()
            except SearchError as e:
                error.append(e)
            finally:
                self.out.put(('done', None))
        for fn in jobs:
            threading.Thread(target=job, args=(fn,), daemon=True).start()
        left, batch, sent = len(jobs), {'files': [], 'names': []}, time.monotonic()
        while left:
            try:
                kind, item = self.out.get(timeout=BATCH_S)
                if kind == 'done':
                    left -= 1
                else:
                    batch['files' if kind == 'file' else 'names'].append(item)
            except queue.Empty:
                pass
            if (batch['files'] or batch['names']) and (time.monotonic() - sent > BATCH_S or not left or len(batch['files']) >= 80):
                yield {'t': 'found', **batch}
                batch, sent = {'files': [], 'names': []}, time.monotonic()
            if error and not self.stopped:
                self.stop()
                yield {'t': 'error', 'code': error[0].code, 'message': str(error[0])}
                return
        yield {'t': 'end', 'ms': round((time.monotonic() - began) * 1000), 'capped': self.files >= MAX_FILES, 'copies': self.copies.dropped}


def merge(spans):
    """Overlapping matches joined, so one stretch of a line is marked once."""
    out = []
    for a, b in sorted(spans):
        if out and a <= out[-1][1]:
            out[-1][1] = max(out[-1][1], b)
        else:
            out.append([a, b])
    return out


def around(path, line, reach=30):
    """The lines about one match, for the preview beside the results."""
    text = read_text(path)
    if text is None:
        raise SearchError('unreadable', 'that file could not be read')
    rows = text.split('\n')
    a = max(0, line - 1 - reach)
    return {'t': 'around', 'from': a + 1, 'total': len(rows), 'lines': [r[:600] for r in rows[a:line + reach]]}
