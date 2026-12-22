#!/usr/bin/python3
"""The lists the owner keeps as notes: Claude sessions to resume, and bfb feedback.

This is the terminal's half. The page's half is src/resumes-model.ts and
src/feedback-model.ts; both halves are held to tests/fixtures/resumes.json and
tests/fixtures/feedback.json. `zbfb` is the command people type; it calls this
file for everything that reads or writes a note.
"""
import argparse
import datetime
import json
import os
import re
import shlex
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))

MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
END = re.compile(r'\.claude\.md(?=$|[\s"\'`])')
# Where the path begins when nothing else says: a word of its own that starts at the root or home.
WORD = re.compile(r'(?:^|[\s"\'`=(])((?:~|/)[^\s"\'`]*/[^\s"\'`/]*)$')
FENCE = re.compile(r'^\s*(```|~~~)')
HEAD = re.compile(r'^#{1,6}\s+(.*)$')


class Problem(Exception):
    """Something to say to the person, in one line, with what to try next."""


def day_name(d):
    return f'{MONTHS[d.month - 1]} {d.day:02d}'


def today_re(d):
    return re.compile(rf'^###\s+{MONTHS[d.month - 1]}[a-z]*\.?\s+0?{d.day}\s*$', re.I)


# Sessions to resume

def project_of(file):
    """The folder a session starts in: the checkpoint's, or the one above a project's .claude."""
    folder = os.path.dirname(file) or '/'
    m = re.match(r'^(.*)/\.claude(/.*)?$', folder)
    if not m:
        return folder
    return m[1] + '/.claude' if re.match(r'^/(Users|home)/[^/]+$', m[1]) or m[1] == '~' else m[1]


def main_folder(folder):
    """The same folder in the project itself, when this one is in a git worktree of it."""
    top = folder
    while top not in ('/', '') and not os.path.exists(os.path.join(top, '.git')):
        top = os.path.dirname(top)
    try:
        with open(os.path.join(top, '.git'), encoding='utf-8') as fh:
            m = re.match(r'gitdir: (/.*)/\.git/worktrees/', fh.read(4096))
    except OSError:   # a project of its own keeps a folder there, not a file
        return folder
    if not m or not os.path.isdir(m[1]):
        return folder
    same = os.path.normpath(os.path.join(m[1], os.path.relpath(folder, top)))
    return same if os.path.isdir(same) else m[1]


def checkpoint_in(s):
    """The checkpoint path in a line and where it ends, or None. It may hold
    spaces when "/catchup at", a quote or the line's start says where it begins."""
    ends = list(END.finditer(s))
    if not ends:
        return None
    last = ends[-1]
    head = s[:last.start()]
    said = head.rfind('/catchup at ')
    quoted = max(max(head.rfind(c + '/'), head.rfind(c + '~/')) for c in '"\'`')
    rest = head[said + 12 if said >= 0 else quoted + 1 if quoted >= 0 else 0:]
    if rest[:1] in ('~', '/') and '/' in rest[1:]:
        return rest + last[0], last.end()
    word = WORD.search(head)
    return (word[1] + last[0], last.end()) if word else None


# A checkpoint kept in a worktree starts in the project itself, so its line changes there first.
CD = re.compile(r"""^`*\s*cd (?:'([^']+)'|"([^"]+)"|([^\s'"]+)) && """)


def parse_resume(raw, home=''):
    """A pasted line into its parts, or None when it holds no checkpoint."""
    s = re.sub(r'\s+', ' ', raw).strip()
    found = checkpoint_in(s)
    if not found:
        return None
    path, end = found
    full = lambda p: home + p[1:] if home and p.startswith('~/') else p
    path = full(path)
    file = path.split('/')[-1]
    stamp = re.match(r'^_?(\d{4})(\d{2})(\d{2})-(.+)\.claude\.md$', file)
    flag = re.search(r'(?:^|\s)(?:-n|--name)[ =]["\']?([\w.-]+)', s)
    line = re.sub(r'^[-*+] (\[[ xX]\] )?', '', s)
    cd = CD.match(line)
    run = re.match(r'^`*\s*([A-Za-z][\w.-]*)\s+(?:-|["\']/catchup)', CD.sub('', line))
    after = re.sub(r'[`\s]+$', '', re.sub(r'^["\'`\s]+', '', s[end:]))
    return {
        'path': path, 'project': full(cd[1] or cd[2] or cd[3]) if cd else project_of(path),
        'name': flag[1] if flag else stamp[4] if stamp else re.sub(r'^_|\.claude\.md$', '', file),
        'named': bool(flag), 'run': run[1] if run else 'clo', 'note': re.sub(r'^#\s*', '', after),
        'saved': f'{stamp[1]}-{stamp[2]}-{stamp[3]}' if stamp else '',
    }


def resume_command(r):
    cd = '' if r['project'] == project_of(r['path']) else f'cd {shlex.quote(r["project"])} && '
    return f'{cd}{r["run"]} -n {r["name"]} "/catchup at {r["path"]}"'


def resume_line(r):
    return f'- `{resume_command(r)}`' + (f' # {r["note"]}' if r['note'] else '')


def read_resumes(text, home=''):
    lines, out, day, i = text.replace('\r\n', '\n').split('\n'), [], '', 0
    while i < len(lines):
        head = HEAD.match(lines[i])
        if head:
            day = head[1].strip()
        elif FENCE.match(lines[i]):
            end = i + 1
            while end < len(lines) and not re.match(r'^\s*(```|~~~)\s*$', lines[end]):
                end += 1
            # A line of words right above the block is its label; another block's fence or a session of its own is not.
            above = lines[i - 1] if i else ''
            label = i - 1 if above.strip() and not re.match(r'^(#|[-*+] |---)', above) and not FENCE.match(above) and not parse_resume(above, home) else i
            p = parse_resume(' '.join(lines[i + 1:end]), home)
            if p:
                out.append({**p, 'from': label, 'to': min(end, len(lines) - 1), 'day': day})
            i = end
        else:
            p = parse_resume(lines[i], home)
            if p:
                out.append({**p, 'from': i, 'to': i, 'day': day})
        i += 1
    return out


def drop_resume(text, path, home=''):
    r = next((x for x in read_resumes(text, home) if x['path'] == path), None)
    if not r:
        return None
    lines = text.split('\n')
    del lines[r['from']:r['to'] + 1]
    return '\n'.join(lines)


def add_resume(text, p, now, home=''):
    """Put a session under today. Returns (text, what happened, the older checkpoint it replaced)."""
    have = read_resumes(text, home)
    if any(r['path'] == p['path'] for r in have):
        return text, 'already there', None
    older = next((r for r in have if r['project'] == p['project'] and r['name'] == p['name']), None)
    t = text.replace('\r\n', '\n')
    if older:
        t = drop_resume(t, older['path'], home) or t
    lines, today = t.split('\n'), today_re(now)
    at = next((i for i, l in enumerate(lines) if today.match(l)), -1)
    if at >= 0:
        at += 1
        while at < len(lines) and not lines[at].strip():
            at += 1
        lines.insert(at, resume_line(p))
    else:
        block = [f'### {day_name(now)}', '', resume_line(p), '']
        at = next((i for i, l in enumerate(lines) if re.match(r'^###\s+[A-Z][a-z]{2,8}\.?\s+\d{1,2}\s*$', l)), -1)
        if at >= 0:
            lines[at:at] = block
        else:
            while lines and not lines[-1].strip():
                lines.pop()
            lines += ([''] if lines else []) + block
    return '\n'.join(lines), 'updated' if older else 'added', older and older['path']


# Feedback

ITEM = re.compile(r'^[-*+] (?:\[([ xX])\] ?)?(.*)$')
AT = re.compile(r'\s*<!-- (\d{4}-\d\d-\d\d \d\d:\d\d) -->\s*$')
DATED = re.compile(r'^(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2}\b|\d{4}-\d\d-\d\d)', re.I)


def as_items(typed, now):
    """What was typed, as list items that carry the time they were filed."""
    lines = re.sub(r'^\s*\n', '', typed.replace('\r\n', '\n')).rstrip().split('\n')
    if not re.match(r'^\s*([-*+] |\d+[.)] |#{1,6} )', lines[0]):
        lines = [('- ' if i == 0 else '  ' if l.strip() else '') + l for i, l in enumerate(lines)]
    out, fence = [], False
    for l in lines:
        if FENCE.match(l):
            fence = not fence
        elif not fence and re.match(r'^#{1,3}\s', l):
            l = re.sub(r'^#+', '####', l)
        elif not fence and ITEM.match(l) and not AT.search(l) and not re.search(r'```|~~~', l):
            l = f'{l.rstrip()} <!-- {now:%Y-%m-%d %H:%M} -->'
        out.append(l)
    return '\n'.join(out)


def body_start(lines):
    if lines[0] != '---' or '---' not in lines[1:]:
        return 0
    return lines.index('---', 1) + 1


def add_feedback(text, typed, now):
    body, lines = as_items(typed, now), text.replace('\r\n', '\n').split('\n')
    start, today = body_start(lines), today_re(now)
    at = next((i for i, l in enumerate(lines) if i >= start and today.match(l)), -1)
    if at >= 0:
        end, fence = at + 1, False
        while end < len(lines):
            if FENCE.match(lines[end]):
                fence = not fence
            elif not fence and re.match(r'^(#{1,6}\s|---\s*$)', lines[end]):
                break
            end += 1
        while end > at + 1 and not lines[end - 1].strip():
            end -= 1
        lines.insert(end, body)
        return '\n'.join(lines)
    block = [f'### {day_name(now)}', *body.split('\n')]
    at = next((i for i, l in enumerate(lines) if i >= start and re.match(r'^###\s', l)), -1)
    if at < 0:
        title = next((i for i, l in enumerate(lines) if i >= start and re.match(r'^#{1,2}\s', l)), -1)
        at = title + 1 if title >= 0 else start
        if title >= 0:
            block.insert(0, '')
            while at < len(lines) and not lines[at].strip():
                del lines[at]
    if at < len(lines) and lines[at].strip():
        block.append('')
    lines[at:at] = block
    return '\n'.join(lines).rstrip('\n') + '\n'


REPLY = re.compile(r'^\s+[-*+] ([a-z][\w-]*) (\d{4}-\d{2}-\d{2}):')


def read_feedback(text):
    """Every item the owner filed: its words, its day, and whether it is open,
    answered and waiting for them to look (check), or done."""
    lines = text.replace('\r\n', '\n').split('\n')
    depth = lambda l: len(l) - len(l.lstrip())
    out, day, topic, fence, cur = [], '', '', False, None
    for l in lines[body_start(lines):]:
        if FENCE.match(l):
            fence = not fence
            continue
        if fence:
            continue
        head = HEAD.match(l)
        if head or re.match(r'^(---|\*\*\*|___)\s*$', l):
            name, cur = head[1].strip() if head else '', None
            # Under a dated heading, one that is not a date is the owner's own, and the day goes on.
            if head and DATED.match(day) and not DATED.match(name) and not re.match(r'^##?\s', l):
                topic = name
            else:
                day, topic = name, ''
            continue
        m = ITEM.match(l)
        if m:
            at = AT.search(m[2])
            cur = {'day': day, 'topic': topic, 'at': at[1] if at else '', 'text': AT.sub('', m[2]).strip(), 'done': (m[1] or '') in ('x', 'X'), 'reply': None, 'more': False}
            out.append(cur)
        elif cur and l.strip():
            cur['more'] = True
            if REPLY.match(l):
                cur['reply'] = depth(l)
            elif re.match(r'^\s+[-*+] (?!\[[xX]\])', l) and cur['reply'] is not None and depth(l) <= cur['reply']:
                cur['reply'] = None
    return [{'day': i['day'], 'topic': i['topic'], 'at': i['at'], 'text': i['text'], 'state': 'done' if i['done'] else 'open' if i['reply'] is None else 'check'}
            for i in out if i['text'] or i['more']]


# The notes on disk

def notes_root():
    root = os.path.realpath(os.path.expanduser(os.environ.get('BFB_NOTES') or '~/Notes'))
    if not os.path.isdir(root):
        raise Problem(f'no notes folder at {root}. Set BFB_NOTES to yours.')
    return root


def header_value(text, key):
    if not text.startswith('---\n'):
        return ''
    m = re.search(rf'^{key}:[ \t]*(.*)$', text[:text.find('\n---', 3) + 1], re.M)
    return m[1].strip().strip('"\'') if m else ''


def marked_note(root, view, title):
    """The note whose properties say `bfb-view: <view>`, else the one with this title."""
    named = None
    for f in sorted(os.listdir(root)):
        if not f.endswith('.md') or f.startswith('.'):
            continue
        try:
            with open(os.path.join(root, f), encoding='utf-8', errors='replace') as fh:
                head = fh.read(4000)
        except OSError:
            continue
        if header_value(head, 'bfb-view') == view:
            return f
        if header_value(head, 'title').lower() == title.lower():
            named = f
    return named


def stamp(text):
    """Move `updated` where the note already keeps a full time there."""
    now = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='milliseconds').replace('+00:00', 'Z')
    end = text.find('\n---', 3) if text.startswith('---\n') else -1
    return text if end < 0 else re.sub(r'^updated: \d{4}-\d\d-\d\dT.*$', f'updated: {now}', text[:end], flags=re.M) + text[end:]


def change(root, rel, fn, new=''):
    """Rewrite one note through the host's own guarded write, again if another app wrote in between."""
    import notes_host as host
    for _ in range(5):
        try:
            doc = host.op_read(root, rel)
        except host.NotesError as e:
            if e.code != 'notes_missing':
                raise Problem(str(e))
            host.op_create(root, rel, new)
            continue
        text, result = fn(doc['text'])
        if text == doc['text']:
            return result
        try:
            host.op_write(root, rel, stamp(text), doc['mtime'])
            return result
        except host.NotesError as e:
            if e.code != 'notes_conflict':
                raise Problem(str(e))
    raise Problem(f'{rel} keeps changing on disk. Try again in a moment.')


def resumes_note(root, make=False):
    rel = marked_note(root, 'resumes', 'Claude Resumes')
    if rel or make:
        return rel or 'claude-resumes.md'
    raise Problem('no note is marked bfb-view: resumes. Adding a session makes one.')


NEW_RESUMES = '---\ntitle: "Claude Resumes"\nbfb-view: resumes\npinned: true\n---\n# Claude Resumes\n'
NEW_FEEDBACK = '---\npinned: true\nbfb-view: feedback\n---\n## Feedback\n'


def listed():
    root = notes_root()
    with open(os.path.join(root, resumes_note(root)), encoding='utf-8') as fh:
        return read_resumes(fh.read(), os.path.expanduser('~'))


def age(saved):
    if not saved:
        return ''
    n = (datetime.date.today() - datetime.date.fromisoformat(saved)).days
    return 'today' if n <= 0 else 'yesterday' if n == 1 else f'{n}d' if n < 14 else f'{n // 7}w' if n < 60 else f'{n // 30}mo'


def short(p):
    home = os.path.expanduser('~')
    return '~' + p[len(home):] if p == home or p.startswith(home + '/') else p


# Verbs. `rows` and `detail` draw a screen, so they always carry colour; the rest are plain.

DIM, BOLD, CYAN, AMBER, OFF = '\033[2m', '\033[1m', '\033[36m', '\033[33m', '\033[0m'   # z-handroll: an fzf feed, always a terminal


def v_rows(a):
    rows = listed()
    if not rows:
        print(f'-\t{DIM}No sessions listed. Add one: zbfb session add{OFF}')
    for r in rows:
        gone = not os.path.isfile(r['path'])
        tone = DIM if gone else BOLD
        print(f"{r['path']}\t{tone}{r['name'][:20]:<20}{OFF} {CYAN}{os.path.basename(r['project'])[:20]:<20}{OFF} {AMBER + 'gone' if gone else DIM + age(r['saved'])}{OFF}")


def find(ref, newest=False):
    """A session by its checkpoint path, its name, project/name, or the start of
    either. `newest` takes the latest checkpoint when one session is listed twice;
    an edit or a removal asks for the path instead."""
    rows, full = listed(), os.path.expanduser(ref)
    whole = lambda r: f"{os.path.basename(r['project'])}/{r['name']}"
    for test in (lambda r: r['path'] == full, lambda r: ref in (r['name'], whole(r)), lambda r: r['name'].startswith(ref) or whole(r).startswith(ref)):
        hits = [r for r in rows if test(r)]
        if newest and len({(r['project'], r['name']) for r in hits}) == 1:
            return max(hits, key=lambda r: r['saved'])
        if len(hits) == 1:
            return hits[0]
        if hits:
            raise Problem(f'{ref} could be:\n' + '\n'.join(f"  {whole(r):<32} {short(r['path'])}" for r in hits))
    raise Problem(f'no session called {ref} on the list  try: zbfb session list')


def v_detail(a):
    if a.path == '-':
        return
    r = find(a.path)
    print(f"{BOLD}{r['name']}{OFF}\n{DIM}{'─' * 56}{OFF}")
    for k, v in (('project', short(r['project'])), ('saved', r['saved'] or 'no date'), ('listed', r['day']), ('note', r['note'])):
        if v:
            print(f'{DIM}{k:<9}{OFF}{v}')
    print(f'\n{resume_command(r)}\n')
    try:
        with open(r['path'], encoding='utf-8', errors='replace') as fh:
            print(fh.read(3000))
    except OSError:
        print(f'{AMBER}The checkpoint is gone.{OFF}')


def v_shell(a):
    """What the front door runs for a picked row: the folder, then the command, on two lines."""
    r = find(a.path, newest=True)
    if not os.path.isfile(r['path']):
        raise Problem(f"the checkpoint is gone: {short(r['path'])}")
    print(r['project'])
    print(f"{r['run']} -n {shlex.quote(r['name'])} {shlex.quote('/catchup at ' + r['path'])}")


def v_command(a):
    print(resume_command(find(a.path, newest=True)))


def v_list(a):
    rows = listed()
    if a.json:
        print(json.dumps([{**{k: r[k] for k in ('name', 'project', 'path', 'saved', 'day', 'note')}, 'command': resume_command(r), 'exists': os.path.isfile(r['path'])} for r in rows], indent=2))
        return
    for r in rows:
        print(f"{r['name']:<22} {os.path.basename(r['project']):<22} {'gone' if not os.path.isfile(r['path']) else age(r['saved']) or '-':<10} {short(r['path'])}")
    if not rows:
        print('zbfb: no sessions listed', file=sys.stderr)


def show(p, out):
    missing = '' if os.path.isfile(p['path']) else '  (not on disk)'
    for k, v in (('session', p['name']), ('project', short(p['project'])), ('checkpoint', os.path.basename(p['path']) + missing), ('note', p['note'])):
        if v:
            print(f'  {k:<11}{v}', file=out)


def ask_key(text):
    sys.path.insert(0, os.path.expanduser('~/.claude/scripts/tui'))
    import tuikit
    fd = os.open('/dev/tty', os.O_RDWR)
    try:
        os.write(fd, text.encode())
        k = tuikit.read_key(fd)
        os.write(fd, b'\n')
        return k
    finally:
        os.close(fd)


def edit_parts(p):
    """Each part on its own line, filled in, so Enter keeps it."""
    import subprocess

    # zsh's own line editor: the readline macOS gives Python cannot start with text in the line.
    def field(label, value):
        r = subprocess.run(['/bin/zsh', '-f', '-c', 'v=$1; vared -p "$2" v || exit 1; print -r -- "$v"', 'zbfb', value, f'  {label:<11}'],
                           stdout=subprocess.PIPE, text=True)
        if r.returncode:
            raise KeyboardInterrupt
        return r.stdout.strip()
    while True:
        name = field('session', p['name']) or p['name']
        path = os.path.expanduser(field('checkpoint', p['path']) or p['path'])
        note = field('note', p['note'])
        if not re.fullmatch(r'\w[\w.-]*', name):
            print('  a session name is letters, digits, dots and dashes', file=sys.stderr)
            continue
        fresh = parse_resume(path, os.path.expanduser('~'))
        if not fresh:
            print('  the checkpoint is a path ending in .claude.md', file=sys.stderr)
            continue
        project = p['project'] if fresh['path'] == p['path'] else main_folder(fresh['project'])
        return {**fresh, 'name': name, 'named': True, 'run': p['run'], 'note': note, 'project': project}


def put(p, old=None, dry=False):
    root, home, now = notes_root(), os.path.expanduser('~'), datetime.date.today()
    rel = resumes_note(root, make=True)

    def fn(text):
        if old:
            text = drop_resume(text, old, home) or text
        t, did, was = add_resume(text, p, now, home)
        return (text if dry else t), (did, was)
    if dry and not os.path.exists(os.path.join(root, rel)):
        return 'added', None
    return change(root, rel, fn, NEW_RESUMES)


def v_add(a):
    raw = sys.stdin.read() if a.text == ['-'] else ' '.join(a.text)
    home = os.path.expanduser('~')
    # A paste of several lines is several sessions; one command split over lines is still one.
    each = [x for x in (parse_resume(l, home) for l in raw.split('\n')) if x] or [x for x in [parse_resume(raw, home)] if x]
    if not each:
        raise Problem('no checkpoint in that. It needs a path ending in .claude.md')
    ask = sys.stdout.isatty() and sys.stdin.isatty() and not a.yes and not a.dry_run and len(each) == 1
    for p in each:
        p = {**p, 'project': main_folder(p['project'])}
        if ask:
            show(p, sys.stderr)
            k = ask_key('  enter add   e edit   q leave  ')
            if k in ('e', 'E'):
                p = edit_parts(p)
            elif k not in ('\r', '\n', 'y'):
                print('nothing added', file=sys.stderr)
                return
        did, was = put(p, dry=a.dry_run)
        words = {'added': f"added {p['name']} under {day_name(datetime.date.today())}", 'already there': f"{p['name']} is already there",
                 'updated': f"{p['name']} now points at its newer checkpoint" + (f', was {os.path.basename(was)}' if was else '')}[did]
        print(('would be: ' if a.dry_run else '') + words)


def v_edit(a):
    r = find(a.path)
    p = edit_parts(r)
    put(p, old=r['path'])


def v_name(a):
    r = find(a.path)
    print(f"{r['name']}  {short(r['path'])}")


def v_drop(a):
    r, root, home = find(a.path), notes_root(), os.path.expanduser('~')
    change(root, resumes_note(root), lambda t: (drop_resume(t, r['path'], home) or t, None))
    print(f"took {r['name']} off the list")


def gone(path):
    """Whether a checkpoint is really gone. One on a disk that is not mounted now may still be there."""
    disk = re.match(r'/Volumes/[^/]+', path)
    return not os.path.isfile(path) and not (disk and not os.path.isdir(disk[0]))


def gone_rows(rows):
    return [r for r in rows if gone(r['path'])]


def v_gone(a):
    """The sessions whose checkpoint is no longer on disk."""
    for r in gone_rows(listed()):
        print(f"{r['name']}  {short(r['path'])}")


def v_prune(a):
    root, home, took = notes_root(), os.path.expanduser('~'), []

    def fn(text):
        took[:] = [r['name'] for r in gone_rows(read_resumes(text, home))]
        for r in gone_rows(read_resumes(text, home)):
            text = drop_resume(text, r['path'], home) or text
        return text, None
    change(root, resumes_note(root), fn)
    print(f"took {len(took)} off the list: {', '.join(took)}" if took else 'nothing to take off')


def feedback_note(root):
    return os.environ.get('BFB_FEEDBACK') or marked_note(root, 'feedback', 'BFB Feedback') or 'feedback.md'


def v_note(a):
    root = notes_root()
    print(os.path.join(root, resumes_note(root) if a.which == 'resumes' else feedback_note(root)))


def v_items(a):
    file = os.path.join(notes_root(), feedback_note(notes_root()))
    try:
        with open(file, encoding='utf-8') as fh:
            items = read_feedback(fh.read())
    except FileNotFoundError:
        raise Problem(f'no feedback note yet at {short(file)}  try: zbfb feedback add "the first thing"')
    left = items if a.all else [i for i in items if i['state'] != 'done']
    if a.json:
        print(json.dumps(left, indent=2, ensure_ascii=False))
        return
    words = {'open': 'open', 'check': 'answered', 'done': 'done'}
    for i in left:
        print(f"{i['day']:<8} {words[i['state']]:<10} {i['text'] if len(i['text']) <= 100 else i['text'][:99] + '…'}")
    if not left:
        print('zbfb: nothing left in your feedback', file=sys.stderr)


def v_unmapped(a):
    import file_peek
    kept = file_peek.unmapped()
    if a.clear:
        gone = kept.pop(a.clear.lower().lstrip('.'), None)
        if gone is None:
            raise Problem(f'nothing kept for {a.clear}')
        file_peek.keep_unmapped(kept)
        print(f'cleared {a.clear}')
    elif a.json:
        print(json.dumps(kept, indent=2, ensure_ascii=False))
    else:
        for ext, paths in sorted(kept.items(), key=lambda kv: -len(kv[1])):
            print(f"{'.' + ext:<10} {len(paths):<4} {short(paths[0])}")
        if not kept:
            print('zbfb: every file opened so far had a reader', file=sys.stderr)


def v_feedback(a):
    typed = sys.stdin.read() if a.text == ['-'] else ' '.join(a.text)
    if not typed.strip():
        raise Problem('nothing to file')
    root, now = notes_root(), datetime.datetime.now()
    rel = feedback_note(root)
    if a.dry_run:
        print(f'would be: {rel}, under {day_name(now)}\n{as_items(typed, now)}')
        return
    change(root, rel, lambda t: (add_feedback(t, typed, now), None), NEW_FEEDBACK)
    print(f'filed under {day_name(now)} in {short(os.path.join(root, rel))}')


def main():
    ap = argparse.ArgumentParser(prog='zbfb', add_help=False)
    sub = ap.add_subparsers(dest='verb', required=True)
    for name, fn in (('rows', v_rows), ('list', v_list), ('detail', v_detail), ('shell', v_shell), ('command', v_command), ('add', v_add), ('edit', v_edit), ('drop', v_drop), ('gone', v_gone), ('prune', v_prune), ('name', v_name), ('note', v_note), ('items', v_items), ('unmapped', v_unmapped), ('feedback', v_feedback)):
        s = sub.add_parser(name, add_help=False)
        s.set_defaults(fn=fn)
        if name in ('detail', 'shell', 'command', 'edit', 'drop', 'name'):
            s.add_argument('path')
        if name in ('add', 'feedback'):
            s.add_argument('text', nargs='*')
            s.add_argument('--dry-run', action='store_true')
            s.add_argument('--yes', action='store_true')
        if name == 'unmapped':
            s.add_argument('--clear', default='')
        if name in ('list', 'items', 'unmapped'):
            s.add_argument('--json', action='store_true')
        if name == 'items':
            s.add_argument('--all', action='store_true')
        if name == 'note':
            s.add_argument('which', choices=('resumes', 'feedback'))
    a = ap.parse_args()
    try:
        a.fn(a)
    except Problem as e:
        if getattr(a, 'json', False):
            print(json.dumps({'ok': False, 'error': str(e)}))
        print(f'zbfb: {e}', file=sys.stderr)
        sys.exit(1)
    except (KeyboardInterrupt, EOFError):
        print('\nzbfb: left as it was', file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
