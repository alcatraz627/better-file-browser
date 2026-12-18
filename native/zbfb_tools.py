"""The zbfb verbs that do what a bfb page does, for a person or an agent in a terminal:
find files, ask about one, export it, see which decision pages wait, link and move tasks in a
directions doc, and put a place in Saved. Each goes through the same host code the page uses, so a
terminal and a page never disagree about the files on disk.

Every verb takes --json. A refusal is a sentence on stderr, JSON under --json, and
exit 2 when the words were wrong or 1 when the work could not be done.
"""
import json
import os
import re
import sys
import time
import urllib.parse

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)


class Usage(Exception):
    """The command was typed wrong."""


class Failed(Exception):
    """The command was fine and could not be done."""


# ---- Reading the command line

def read_words(argv, flags=(), values=()):
    """Split arguments into words and options. `flags` stand alone, `values` take the next word; any other option is refused."""
    words, opts, it = [], {}, iter(argv)
    for a in it:
        if a == '--':
            words += list(it)
        elif a in flags or a == '--json':
            opts[a] = True
        elif a in values:
            v = next(it, None)
            if v is None:
                raise Usage(f'{a} needs a value')
            opts[a] = v
        elif a.startswith('--') or (a.startswith('-') and len(a) == 2 and a[1].isalpha()):
            raise Usage(f'unknown option: {a}')
        else:
            words.append(a)
    return words, opts


def say_json(obj):
    print(json.dumps(obj, ensure_ascii=False, indent=2))


def short(path):
    home = os.path.expanduser('~')
    return '~' + path[len(home):] if path == home or path.startswith(home + '/') else path


def ago(stamp):
    s = max(0, time.time() - stamp)
    for size, unit in ((86400, 'd'), (3600, 'h'), (60, 'm')):
        if s >= size:
            return f'{int(s // size)}{unit} ago'
    return 'now'


# ---- find: the sidebar's search, with the same words and filters (src/search-query.ts; one fixture tests both)

KINDS = {
    'docs': ['md', 'mdx', 'markdown', 'txt', 'html', 'htm', 'pdf', 'docx', 'doc', 'rtf', 'pages'],
    'code': ['ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs', 'py', 'sh', 'zsh', 'bash', 'css', 'scss', 'go', 'rs', 'swift', 'kt', 'java', 'rb', 'c', 'h', 'cpp', 'sql', 'vue', 'svelte', 'lua', 'php'],
    'data': ['json', 'jsonl', 'yaml', 'yml', 'toml', 'csv', 'tsv', 'xml', 'xlsx', 'numbers', 'env', 'ini', 'plist'],
    'images': ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'heic', 'avif', 'ico', 'bmp'],
}
FILTER = re.compile(r'(^|\s)(-?)(kind|type|changed|path|in|case|ignored):("[^"]*"|\S+)(?=\s|$)')
WHEN = re.compile(r'^(?:today|\d+[dwmy]|\d{4}-\d{2}-\d{2})$')
PLACES = {'here', 'project', 'notes', 'home', 'everywhere'}


def parse_query(text):
    """The search a typed line asks for: its words as terms, and the filters typed among them."""
    q = {'kinds': [], 'not_kinds': [], 'path': [], 'not_path': [], 'changed': '', 'in': 'here', 'case': False, 'ignored': False}

    def add(key, more):
        q[key] += [m for m in more if m and m not in q[key]]

    def take(m):
        lead, no, key, v = m[1], m[2], m[3], m[4].strip('"')
        if key in ('kind', 'type'):
            add('not_kinds' if no else 'kinds', [k.lstrip('.') for k in v.lower().split(',')])
        elif key == 'path':
            add('not_path' if no else 'path', [v])
        elif key == 'changed' and not no and WHEN.match(v):
            q['changed'] = v
        elif key == 'in' and not no and (v in PLACES or v[:1] in '~/'):
            q['in'] = 'home' if v == 'everywhere' else (v.rstrip('/') or '/')
        elif key in ('case', 'ignored') and v == 'yes':
            q[key] = not no
        else:
            return m[0]
        return lead

    words = FILTER.sub(take, text)
    terms = []
    for m in re.finditer(r'(-?)(?:"([^"]+)"|/((?:\\.|[^/\\\s])+)/(?=\s|$)|(\S+))', words):
        no = {'not': True} if m[1] else {}
        if m[2]:
            terms.append({'text': m[2], **no})
        elif m[3]:
            terms.append({'text': m[3], 'regex': True, **no})
        elif m[4] and not re.fullmatch(r'["-]+', m[4]):
            terms.append({'text': m[4].lstrip('"'), **no})
    return {**q, 'terms': terms}


def since_of(changed):
    if changed == 'today':
        t = time.localtime()
        return time.mktime((t.tm_year, t.tm_mon, t.tm_mday, 0, 0, 0, 0, 0, -1))
    m = re.match(r'^(\d+)([dwmy])$', changed)
    if m:
        return time.time() - int(m[1]) * {'d': 1, 'w': 7, 'm': 30, 'y': 365}[m[2]] * 86400
    return time.mktime(time.strptime(changed, '%Y-%m-%d')) if changed else None


def notes_folder():
    import note_lists
    try:
        return note_lists.notes_root()
    except note_lists.Problem as e:
        raise Failed(str(e))


def folder_for(place):
    import lately
    if place == 'here':
        return os.getcwd()
    if place == 'home':
        return os.path.expanduser('~')
    if place == 'notes':
        return notes_folder()
    if place == 'project':
        return lately.project_root(os.getcwd()) or os.getcwd()
    return os.path.abspath(os.path.expanduser(place))


def cmd_find(argv):
    words, o = read_words(argv, ('--names', '--text'), ('--in', '--kind', '--changed'))
    q = parse_query(' '.join(f'"{w}"' if re.search(r'\s', w) and ':' not in w and len(words) > 1 else w for w in words))
    if o.get('--in'):
        q['in'] = 'home' if o['--in'] == 'everywhere' else o['--in']
    if o.get('--kind'):
        q['kinds'] += o['--kind'].lower().split(',')
    if o.get('--changed'):
        if not WHEN.match(o['--changed']):
            raise Usage('--changed takes today, 7d, 2w, 3m, 1y or a date')
        q['changed'] = o['--changed']
    if not q['terms'] and not (q['kinds'] or q['changed'] or q['path']):
        raise Usage('find needs something to look for')
    import notes_host as host
    ext = lambda kinds: list(dict.fromkeys(e for k in kinds for e in KINDS.get(k, [k])))
    root = folder_for(q['in'])
    if not os.path.isdir(root):
        raise Failed(f'no folder at {root}')
    where = 'names' if o.get('--names') else 'text' if o.get('--text') else 'all'
    got = host.op_find({'q': {'terms': q['terms'], 'case': q['case'], 'where': where, 'roots': [root], 'ext': ext(q['kinds']), 'not_ext': ext(q['not_kinds']),
                              'since': since_of(q['changed']), 'path': q['path'], 'not_path': q['not_path'], 'ignored': q['ignored']}})
    if got['t'] == 'error':
        raise Failed(got['message'])
    files = [{'path': f['path'], 'count': f['count'], 'lines': [{'n': l['n'], 'text': l['text']} for l in f['lines']]} for f in got['files']]
    names = [n['path'] for n in got['names']]
    if o.get('--json'):
        return say_json({'ok': True, 'in': root, 'files': files, 'names': names, 'capped': bool(got['end'].get('capped'))})
    shown = lambda p: os.path.relpath(p, root) + ('/' if p.endswith('/') else '') if p.startswith(root.rstrip('/') + '/') else short(p)
    for n in names:
        print(shown(n))
    for f in files:
        for l in f['lines'][:5] or [{'n': 0, 'text': ''}]:
            print(f'{shown(f["path"])}:{l["n"]}: {l["text"].strip()}' if l['n'] else shown(f['path']))
        if len(f['lines']) > 5:
            print(f'{shown(f["path"])}: {f["count"] - 5} more')
    if not names and not files:
        print(f'nothing in {short(root)}', file=sys.stderr)
        return 1


# ---- export: a Markdown file as another kind of file, made as bfb's Export menu makes it

MAKES = {'pdf': 'pdf', 'word': 'docx', 'docx': 'docx', 'web': 'html', 'html': 'html', 'picture': 'png', 'png': 'png', 'zip': 'zip'}


def cmd_export(argv):
    words, o = read_words(argv, ('--light', '--dark'), ('--to',))
    if not words or len(words) > 2:
        raise Usage('export takes a file, then what to make of it')
    fmt = MAKES.get(words[1].lower().lstrip('.')) if len(words) == 2 else 'pdf'
    if not fmt:
        raise Usage(f'export makes pdf, word, web, picture or zip, not {words[1]}')
    path = os.path.abspath(os.path.expanduser(words[0]))
    if not os.path.isfile(path):
        raise Failed(f'no file at {words[0]}')
    if not re.search(r'\.(md|markdown|mdx)$', path, re.I):
        raise Failed('export reads Markdown files')
    stem = re.sub(r'\.[^.]+$', '', os.path.basename(path))
    if o.get('--to'):
        to = os.path.abspath(os.path.expanduser(o['--to']))
        if os.path.isdir(to):
            to = os.path.join(to, f'{stem}.{fmt}')
        if not os.path.isdir(os.path.dirname(to)):
            raise Failed(f'no folder at {short(os.path.dirname(to))}')
        if os.path.realpath(to) == os.path.realpath(path):
            raise Failed('that would write over the file itself')
    else:
        # A name of its own, so an export never lands on a file that is there.
        to, n = os.path.join(os.getcwd(), f'{stem}.{fmt}'), 2
        while os.path.exists(to):
            to, n = os.path.join(os.getcwd(), f'{stem} {n}.{fmt}'), n + 1
    import doc_maker
    import notes_host as host
    try:
        data, missing = doc_maker.make(path, fmt, 'light' if o.get('--light') else 'dark' if o.get('--dark') else None)
    except doc_maker.MakeError as e:
        raise Failed(f'{os.path.basename(path)} was not exported: {e}')
    host.write_bytes_atomic(to, data)
    if o.get('--json'):
        return say_json({'ok': True, 'path': to, 'size': len(data), 'missing': missing})
    print(to)
    if missing:
        print(f'{missing} of its pictures {"was" if missing == 1 else "were"} not found', file=sys.stderr)


# ---- ask: a question about a file or folder, as the Ask panel asks it

PICTURES = ('.png', '.jpg', '.jpeg', '.gif', '.webp', '.heic', '.bmp', '.tif', '.tiff')
ASK_TEXT_MAX = 2_000_000


def ask_context(path):
    """What the model reads about one place: a file's text, a folder's list, or nothing for a picture, which the host reads itself."""
    if os.path.isdir(path):
        rows = sorted((e for e in os.scandir(path) if not e.name.startswith('.')), key=lambda e: e.name.lower())
        size = lambda e: '' if e.is_dir() else f'{e.stat(follow_symlinks=False).st_size} bytes'
        return f'Folder {path}\n' + '\n'.join(f'{e.name}{"/" if e.is_dir() else ""}\t{size(e)}' for e in rows)
    if path.lower().endswith(PICTURES):
        return ''
    with open(path, 'rb') as fh:
        raw = fh.read(ASK_TEXT_MAX + 1)
    if b'\0' in raw[:4096]:
        raise Failed(f'{os.path.basename(path)} is not text')
    if len(raw) > ASK_TEXT_MAX:
        raise Failed(f'{os.path.basename(path)} is too large to ask about')
    return raw.decode('utf-8', 'replace')


def ask_model(word, host):
    """The model to ask, as an id, or '' for lm's own. Online ones wait for the person's say."""
    import ai_config
    import terminal_asks
    cfg = ai_config.load()
    remote = lambda m: m.startswith(('gemini:', 'gpt:'))
    shut = terminal_asks.local_only()
    if word:
        model = ai_config._model_id(word, host.model_list(host.find_lm()))
        if ai_config.is_off(cfg, model):
            raise Failed(f'{model} is off; turn it on with: zbfb ai on {model}')
        if remote(model) and shut:
            raise Failed('Only on this Mac is on in Settings, AI, so nothing was sent. Pick a local model.')
        return model
    model = cfg['default']
    # With no word yet from a bfb page about that switch, only a model named here goes online.
    return '' if not model or ai_config.is_off(cfg, model) or (remote(model) and shut is not False) else model


def cmd_ask(argv):
    words, o = read_words(argv, ('--no-save',), ('--model',))
    if len(words) < 2:
        raise Usage('ask takes a file or folder, then the question in quotes')
    *places, question = words
    paths = [os.path.abspath(os.path.expanduser(p)) for p in places]
    for p, typed in zip(paths, places):
        if not os.path.exists(p):
            raise Failed(f'nothing at {typed}')
    if not question.strip():
        raise Usage('the question is empty')
    import ai_config
    import ask_jobs
    import llm_host
    subject = paths[0]
    ctx = ask_context(subject)
    try:
        model = ask_model(o.get('--model'), llm_host)
    except ai_config.ConfigError as e:
        raise Failed(str(e))
    more = ([subject] if not ctx else []) + paths[1:]
    began = int(time.time() * 1000)
    text, frame, shown, as_json = '', {'t': 'error', 'code': 'disconnected'}, 0, bool(o.get('--json'))
    for f in ask_jobs.AskJobs().stream({'op': 'query', 'ctx': ctx, 'ctxName': os.path.basename(subject) or subject, 'intent': 'qa', 'question': question,
                                        'timeout': 300, **({'model': model} if model else {}), **({'files': more} if more else {}), 'path': subject}):
        if f.get('t') == 'chunk':
            text += f.get('text') or ''
            if not as_json:
                # A model that thinks aloud does so before it answers; only the answer is printed.
                said = said_aloud(text)
                sys.stdout.write(said[shown:])
                sys.stdout.flush()
                shown = len(said)
        elif f.get('t') == 'step' and not as_json:
            print(f'{f.get("text")}', file=sys.stderr)
        elif f.get('t') in ('done', 'error', 'native-gone'):
            frame = f
    answer = said_aloud(text).strip()
    if frame['t'] != 'done':
        raise Failed(ASK_FAILS.get(frame.get('code')) or frame.get('message') or 'the model did not answer')
    used = frame.get('model') or model
    if not o.get('--no-save'):
        import terminal_asks
        ident = f'{began:x}-{os.getpid():x}'
        turn = {'q': question, 'model': used, 'at': began, **({'files': paths[1:]} if paths[1:] else {})}
        terminal_asks.add({'job': {'id': ident, 'subject': subject, 'chatId': ident, 'turn': turn}, 'text': text, 'steps': [], 'frame': frame})
    if as_json:
        return say_json({'ok': True, 'answer': answer, 'model': used, 'ms': int(frame.get('ms') or 0), 'truncated': bool(frame.get('truncated'))})
    print('' if text.endswith('\n') else '\n', end='', flush=True)
    print(f'{used}, {int(frame.get("ms") or 0) / 1000:.1f}s' + (', the file was shortened to fit' if frame.get('truncated') else ''), file=sys.stderr)


def said_aloud(text):
    m = re.match(r'\s*<think>.*?(</think>\s*|$)', text, re.S)
    if m:
        return text[m.end():]
    # The start of a tag may still be arriving.
    return '' if '<think>'.startswith(text.strip()) and text.strip() else text


ASK_FAILS = {
    'server_down': 'the local model is not running; see: lm status',
    'model_missing': 'that model is not installed',
    'ctx_too_large': 'the file is too large for the model',
    'timeout': 'the model took too long and was stopped',
    'host_no_lm': 'the lm command was not found on this Mac',
    'disconnected': 'the AI helper stopped without an answer',
}


# ---- decide: the decision pages waiting on the owner

def cmd_decide(argv):
    words, o = read_words(argv, ('--all', '--consume'))
    import notes_host as host
    verb, args = (words[0], words[1:]) if words else ('list', [])
    if verb in ('list', 'ls') and not args:
        pages = host.op_dp_pages()['pages']
        rows = pages if o.get('--all') else [p for p in pages if p['state'] == 'waiting']
        if o.get('--json'):
            return say_json({'ok': True, 'pages': [{k: p.get(k) for k in ('slug', 'title', 'state', 'path', 'items', 'mtime', 'answered')} for p in rows]})
        for p in rows:
            print(f'{p["slug"]:<32}  {p["state"]:<9} {ago(p["mtime"]):<9} {p.get("title", "")}')
        if not rows:
            print('no decision page waits for an answer', file=sys.stderr)
    elif verb == 'answer' and len(args) == 1:
        # Reading an answer is gcc's own verb; --consume clears it so the next one is seen as new.
        os.execv(host.DP_BIN, [host.DP_BIN, 'answer', args[0]] + (['--consume'] if o.get('--consume') else []))
    elif verb == 'path' and len(args) == 1:
        d = os.path.join(host.DP_REGISTRY, args[0])
        if not os.path.isfile(os.path.join(d, 'config.json')):
            raise Failed(f'no decision page called {args[0]}')
        print(d)
    else:
        raise Usage(f'not a command: decide {" ".join(words)}')


# ---- task: rows of a directions doc

STATES = {'needs': ('🔴', 'needs you'), 'waiting': ('🟠', 'waiting'), 'ready': ('🟢', 'ready'), 'parked': ('💤', 'parked'), 'done': ('✅', 'done')}
CELL = re.compile(r'(?<!\\)\|')
FENCE = re.compile(r'^\s*(```|~~~)')
IS_RULE = re.compile(r'^\s*\|?[\s:|-]+\|[\s:|-]*$')


def directions_doc(where):
    """The directions doc meant: the file given, or the one kept by the repo of the folder given."""
    path = os.path.abspath(os.path.expanduser(where or '.'))
    if os.path.isfile(path):
        return path
    import lately
    root = lately.project_root(path) or path
    for rel in ('docs/plan/DIRECTIONS.md', 'DIRECTIONS.md'):
        if os.path.isfile(os.path.join(root, rel)):
            return os.path.join(root, rel)
    raise Failed(f'no DIRECTIONS.md in {short(root)}; name one with --in FILE')


def split_row(line):
    """A table line as [text before the first bar, cell, cell, ..., text after the last bar], so joining it with bars gives the line back."""
    parts = CELL.split(line)
    if not line.lstrip().startswith('|'):
        parts = [''] + parts
    return parts


def task_rows(text):
    """Every task row: its line number, id, state, title, and which cells hold the task and the state."""
    rows, heads, fenced, lines = [], None, False, text.split('\n')
    for i, line in enumerate(lines):
        if FENCE.match(line):
            fenced = not fenced
        if fenced or '|' not in line:
            heads = None
            continue
        if heads is None:
            if i + 1 < len(lines) and IS_RULE.match(lines[i + 1]) and '-' in lines[i + 1]:
                heads = [c.strip().lower() for c in split_row(line)]
            continue
        if IS_RULE.match(line):
            continue
        cells = split_row(line)
        ident = cells[1].strip().strip('`') if len(cells) > 1 else ''
        if not re.fullmatch(r'#?[A-Za-z]{0,3}\d{1,4}[a-z]?', ident):
            continue
        col = lambda rx: next((n for n, h in enumerate(heads) if n > 1 and n < len(cells) and re.match(rx, h)), None)
        about = col(r'(ask|task|item|what|finding|direction|goal)\b')
        if about is None:
            about = max(range(2, len(cells)), key=lambda n: len(cells[n]), default=1)
        marks = [(line.find(m), s) for s, (m, _) in STATES.items() if m in line]
        rows.append({'line': i, 'id': ident, 'state': min(marks)[1] if marks else None, 'about': about, 'stateCell': col(r'(state|status)\b'),
                     'title': re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', cells[about]).strip(), 'links': re.findall(r'\[([^\]]+)\]\(([^)\s]+)\)', line)})
    return rows


def the_row(text, ident, doc):
    found = [r for r in task_rows(text) if r['id'].lower() == ident.lower()]
    if not found:
        raise Failed(f'no task {ident} in {short(doc)}')
    if len(found) > 1:
        raise Failed(f'{ident} names {len(found)} rows in {short(doc)}, on lines {", ".join(str(r["line"] + 1) for r in found)}')
    return found[0]


def link_of(target, doc):
    """A link to what was given, and a short name for it: a pull request, a decision page, or a file beside the doc."""
    pr = re.match(r'^https?://github\.com/[^/]+/[^/]+/(pull|issues)/(\d+)', target)
    if pr:
        return target, f'{"PR" if pr[1] == "pull" else "Issue"} {pr[2]}'
    if re.match(r'^https?://', target):
        return target, urllib.parse.urlparse(target).hostname.removeprefix('www.')
    import notes_host as host
    path = os.path.abspath(os.path.expanduser(target))
    if not os.path.exists(path):
        page = os.path.join(host.DP_REGISTRY, target)
        if '/' in target or not os.path.isfile(os.path.join(page, 'config.json')):
            raise Failed(f'nothing at {target}')
        path = page
    quote = lambda p: urllib.parse.quote(p, safe="/~!$&'*+,;=:@")
    if os.path.isfile(os.path.join(path, 'config.json')) and os.path.dirname(path) == os.path.realpath(host.DP_REGISTRY).rstrip('/'):
        return 'file://' + quote(path) + '/', 'Decision'
    import lately
    top = lately.project_root(doc)
    name = os.path.basename(path)
    if top and path.startswith(top.rstrip('/') + '/'):
        return quote(os.path.relpath(path, os.path.dirname(doc))), name
    return 'file://' + quote(path) + ('/' if os.path.isdir(path) else ''), name


def edit_doc(doc, change):
    """Rewrite one line of a doc, again from the start if another app wrote in between."""
    import notes_host as host
    for _ in range(5):
        with open(doc, encoding='utf-8', newline='') as fh:
            text = fh.read()
        new, said = change(text)
        if new == text:
            return said
        with host.writer_lock(os.path.dirname(doc)):
            with open(doc, encoding='utf-8', newline='') as fh:
                if fh.read() != text:
                    continue
            host.atomic_write(doc, new)
        return said
    raise Failed(f'{short(doc)} keeps changing on disk. Try again in a moment.')


def cmd_task(argv):
    words, o = read_words(argv, ('--all',), ('--in', '--as'))
    verb, args = (words[0], words[1:]) if words else ('list', [])
    if verb in ('list', 'ls') and not args:
        doc = directions_doc(o.get('--in'))
        with open(doc, encoding='utf-8') as fh:
            rows = task_rows(fh.read())
        if not o.get('--all'):
            rows = [r for r in rows if r['state'] != 'done']
        if o.get('--json'):
            return say_json({'ok': True, 'doc': doc, 'tasks': [{'id': r['id'], 'state': r['state'], 'title': r['title'], 'links': [{'title': t, 'url': u} for t, u in r['links']]} for r in rows]})
        for r in rows:
            print(f'{r["id"]:<6} {STATES[r["state"]][1] if r["state"] else "":<10} {r["title"]}')
        return
    doc = directions_doc(o.get('--in'))
    if verb == 'link' and len(args) == 2:
        url, name = link_of(args[1], doc)
        name = re.sub(r'[\[\]|\n]', ' ', o.get('--as') or name).strip()

        def change(text):
            r = the_row(text, args[0], doc)
            if any(u == url for _, u in r['links']):
                return text, f'{r["id"]} already links it'
            lines = text.split('\n')
            cells = split_row(lines[r['line']])
            had = lines[r['line']].lstrip().startswith('|')
            body = cells[r['about']]
            cells[r['about']] = body.rstrip() + f' [{name}]({url})' + (body[len(body.rstrip()):] or ' ')
            lines[r['line']] = '|'.join(cells if had else cells[1:])
            return '\n'.join(lines), f'{r["id"]} now links {name}'
    elif verb == 'state' and len(args) == 2:
        want = next((s for s in STATES if args[1].lower().replace('-', ' ') in (s, STATES[s][1], STATES[s][0])), None)
        if not want:
            raise Usage(f'a state is one of: {", ".join(STATES)}')

        def change(text):
            r = the_row(text, args[0], doc)
            if r['state'] == want:
                return text, f'{r["id"]} is already {STATES[want][1]}'
            lines = text.split('\n')
            line, (mark, label) = lines[r['line']], STATES[want]
            if r['state']:
                old, word = STATES[r['state']]
                lines[r['line']] = re.sub(re.escape(old) + rf'(\s*{re.escape(word)})?', lambda m: mark + (' ' + label if m[1] else ''), line, count=1)
            elif r['stateCell'] is not None:
                cells, had = split_row(line), line.lstrip().startswith('|')
                cells[r['stateCell']] = f' {mark} {label} '
                lines[r['line']] = '|'.join(cells if had else cells[1:])
            else:
                raise Failed(f'{r["id"]} has no state to change in {short(doc)}')
            return '\n'.join(lines), f'{r["id"]} is {label}'
    else:
        raise Usage(f'not a command: task {" ".join(words)}')
    said = edit_doc(doc, change)
    say_json({'ok': True, 'doc': doc, 'said': said}) if o.get('--json') else print(said)


# ---- save: put a file, folder or link in Saved

def cmd_save(argv):
    words, o = read_words(argv, (), ('--name',))
    tags = list(dict.fromkeys(w[1:].lower() for w in words if re.fullmatch(r'#[^\s#,]+', w)))
    places = [w for w in words if not re.fullmatch(r'#[^\s#,]+', w)]
    if len(places) > 1:
        raise Usage('save takes one path or link')
    import notefmt
    import notes_host as host
    target = places[0] if places else os.getcwd()
    web = bool(re.match(r'^https?://', target))
    path = target if web else os.path.abspath(os.path.expanduser(target))
    if not web:
        if not os.path.exists(path):
            raise Failed(f'nothing at {target}')
        path += '/' if os.path.isdir(path) and not path.endswith('/') else ''
    # The page writes a Mac path the same way (placeUrl in src/saved-files.ts), so both make one file for one place.
    url = path if web else 'file://' + urllib.parse.quote(path, safe="/~!$&'()*+,;=:@-_.")
    root = notes_folder()
    for _ in range(5):
        items = host.op_saved_list(root)['items']
        parsed = {i['key']: notefmt.parse(i['text'], i['key']) for i in items}
        same = lambda u: notefmt.normalise_url(u or '').rstrip('/')
        key = next((k for k, n in parsed.items() if n['url'] and same(n['url']) == same(url)), notefmt.save_key(url))
        was = parsed.get(key)
        if was and was['conflicted']:
            raise Failed('two versions of that save wait to be settled in bfb, under Saved')
        note = dict(was) if was else {'created': notefmt.iso_now(), 'url': url, **({} if web else {'device': 'mac'}), 'body': ''}
        note['title'] = o.get('--name') or note.get('title') or (path.rstrip('/').split('/')[-1] or path)
        note['tags'] = list(dict.fromkeys([*(note.get('tags') or []), *tags]))
        if not note.get('pos'):
            last = max((n['pos'] for n in parsed.values() if n['pos']), default=None)
            note['pos'] = notefmt.pos_between(last, None)
        stamp = next((i['stamp'] for i in items if i['key'] == key), '')
        got = host.handle({'op': 'savedSync', 'root': root, 'writes': [{'key': key, 'text': notefmt.render(note)}], 'expect': {key: stamp}})
        if not got['changed']:
            break
    else:
        raise Failed('Saved keeps changing on disk. Try again in a moment.')
    said = f'{"updated" if was else "saved"}: {note["title"]}' + ''.join(f' #{t}' for t in note['tags'])
    say_json({'ok': True, 'path': path, 'title': note['title'], 'tags': note['tags'], 'new': not was}) if o.get('--json') else print(said)


# ---- One page for agents. Each entry: the command, what it does, and what --json gives back.

AGENT = [
    ('zbfb find WORDS [in:PLACE] [kind:md] [changed:7d]', 'Search names and text, as the sidebar does.', '{files: [{path, count, lines: [{n, text}]}], names: [path], capped}'),
    ('zbfb ask FILE "QUESTION" [--model NAME] [--no-save]', "Ask the owner's default model about a file or folder. The chat shows in bfb under that file; --no-save keeps it out.", '{answer, model, ms, truncated}'),
    ('zbfb export FILE [pdf|word|web|picture|zip] [--to PATH] [--light]', 'Turn a Markdown file into another kind of file, in this folder unless told otherwise.', '{path, size, missing}'),
    ('zbfb save [PATH|URL] [#TAG] [--name NAME]', "Put a place in the owner's Saved list.", '{path, title, tags, new}'),
    ('zbfb open [PATH]', "Open a file or folder in the owner's browser.", ''),
    ('zbfb task [--all] [--in FILE]', "List the tasks in a repo's DIRECTIONS.md.", '{doc, tasks: [{id, state, title, links: [{title, url}]}]}'),
    ('zbfb task link ID URL|PATH|PAGE [--as NAME]', 'Attach a decision page, report, pull request or file to a task. The owner sees it as a chip.', '{doc, said}'),
    ('zbfb task state ID needs|waiting|ready|parked|done', "Change a task's state.", '{doc, said}'),
    ('zbfb decide [--all]', 'List decision pages waiting for an answer.', '{pages: [{slug, title, state, path, items, mtime, answered}]}'),
    ('zbfb decide answer NAME [--consume]', 'Read an answer. Exit 1 while there is none.', ''),
    ('zbfb comment list PATH', 'Comment threads on a file or folder. Also: show, reply, done (zbfb help comment).', 'as bfb-docs'),
    ('zbfb docs icon FILE KIND [COLOUR]', "Pick a Markdown file's icon; with no file it lists the kinds.", 'as bfb-docs'),
    ('zbfb note list|read|add|search', "The owner's notes.", 'as note'),
    ('zbfb feedback list', 'What the owner reported about bfb and is still open.', '[{text, state}]'),
    ('zbfb session add LINE', 'Put a /catchup line on the list of sessions to resume.', ''),
    ('zbfb ai [prompt]', 'The models and prompts Ask uses.', '{default, off, prompts, folders}'),
]


def cmd_agent(argv):
    words, o = read_words(argv)
    if words:
        raise Usage('help agent takes no words')
    if o.get('--json'):
        return say_json({'ok': True, 'commands': [{'run': r, 'does': d, **({'json': j} if j else {})} for r, d, j in AGENT]})
    print('zbfb for agents: bfb from a terminal. Add --json to get data back.\n')
    for run, does, gives in AGENT:
        print(f'{run}\n    {does}' + (f'\n    --json  {gives}' if gives else ''))
    print('\nUnder --json a refusal is {"ok": false, "error": "..."}. Exit 2 means the words were wrong,\n1 that it could not be done. bfb-docs and note still work under their own names.')


VERBS = {'find': cmd_find, 'ask': cmd_ask, 'export': cmd_export, 'decide': cmd_decide, 'task': cmd_task, 'save': cmd_save, 'agent': cmd_agent}


def main(argv):
    verb, rest = (argv[0], argv[1:]) if argv else ('', [])
    try:
        if verb not in VERBS:
            raise Usage(f'no command {verb!r}')
        return VERBS[verb](rest) or 0
    except (Usage, Failed) as e:
        code, text = (2 if isinstance(e, Usage) else 1), str(e)
    except Exception as e:   # noqa: BLE001  a host refusal carries a sentence meant to be read
        if not hasattr(e, 'code'):
            raise
        code, text = 1, str(e)
    if '--json' in rest:
        print(json.dumps({'ok': False, 'error': text}, ensure_ascii=False))
    print(f'zbfb: {text}', file=sys.stderr)
    if code == 2:
        print(f'  try: zbfb help {verb}', file=sys.stderr)
    return code


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
