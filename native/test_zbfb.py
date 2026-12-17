#!/usr/bin/env python3
"""zbfb from the front door, against a throwaway notes folder: the parser and the
feedback filer match the page's fixtures, a session is added once, updated and
taken off, bad words exit 2, and the real ~/Notes is never opened.
Run: python3 native/test_zbfb.py"""
import datetime
import json
import os
import pty
import re
import select
import subprocess
import sys
import tempfile
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import note_lists as n   # noqa: E402

failed = 0


def verdict(ok, label, got=None):
    global failed
    print(('ok   ' if ok else 'FAIL ') + label + ('' if ok or got is None else f'  got: {got!r}'))
    if not ok:
        failed += 1


fx = lambda f: json.load(open(os.path.join(HERE, '..', 'tests', 'fixtures', f), encoding='utf-8'))
R, F = fx('resumes.json'), fx('feedback.json')
for c in R['parse']:
    verdict(n.parse_resume(c['in'], R['home']) == c['out'], f'reads {c["in"][:60]}', n.parse_resume(c['in'], R['home']))
for c in R['add']:
    text, did, _ = n.add_resume(c['doc'], n.parse_resume(c['in'], R['home']), datetime.date.fromisoformat(c['now']), R['home'])
    verdict((did, text) == (c['did'], c['out']), c['why'], (did, text))
for c in F:
    got = n.add_feedback(c['doc'], c['in'], datetime.datetime.fromisoformat(c['now'] + 'T12:00'))
    verdict(got == c['out'], c['why'], got)

work = os.path.realpath(tempfile.mkdtemp(prefix='zbfb-'))
notes, proj, link = os.path.join(work, 'notes'), os.path.join(work, 'proj'), os.path.join(work, 'bin')
for d in (notes, proj, link):
    os.makedirs(d)
os.symlink(os.path.join(HERE, 'zbfb'), os.path.join(link, 'zbfb'))
for name, body in (('copy', 'cat > "$CLIP"'), ('paste', 'cat "$CLIP"')):
    with open(os.path.join(link, name), 'w') as fh:
        fh.write('#!/bin/sh\n' + body + '\n')
    os.chmod(os.path.join(link, name), 0o755)
cks = []
for name in ('_20261201-api.claude.md', '_20261210-api.claude.md', '_20261202-ui.claude.md'):
    cks.append(os.path.join(proj, name))
    open(cks[-1], 'w').write(f'# checkpoint {name}\n')
note = os.path.join(notes, 'r.md')
open(note, 'w').write('---\ntitle: x\nbfb-view: resumes\nupdated: 2026-10-31T20:29:49.487Z\n---\n# R\n')
env = dict(os.environ, BFB_NOTES=notes, PATH=link + os.pathsep + os.environ['PATH'], ZBFB_OPEN='echo', ZBFB_SHELL='/bin/echo',
           ZBFB_COPY=os.path.join(link, 'copy'), ZBFB_PASTE=os.path.join(link, 'paste'), CLIP=os.path.join(work, 'clip'))
env.pop('NO_COLOR', None)


def run(*args, stdin=''):
    p = subprocess.run(['zbfb', *args], input=stdin, capture_output=True, text=True, env=env, timeout=30, cwd=proj)
    return p.returncode, p.stdout, p.stderr


read = lambda: open(note).read()

# Front door
a, b, c = run('-h'), run('--help'), run('help')
verdict(a == b == c and a[0] == 0 and a[1].startswith('zbfb: ') and len(a[1].split('\n')) <= 41 and '\033' not in a[1], 'help answers three ways, fits a screen, plain in a pipe', len(a[1].split('\n')))
verdict(run('-V')[1] == 'zbfb 0.2.0\n', 'the version')
for args in (['--nope'], ['frobnicate'], ['session', 'frob'], ['session', '--nope'], ['feedback', 'typo'], ['open', '-x'],
             *[['session', v, '-x'] for v in ('add', 'list', 'start', 'copy', 'edit', 'rm', 'open')],
             ['session', 'start', 'api', '--json-ish'], *[['feedback', v, '-x'] for v in ('add', 'list', 'open')]):
    rc, out, err = run(*args)
    verdict(rc == 2 and not out and err.startswith('zbfb: '), f'{" ".join(args)} is refused with 2', (rc, out, err))
for args in (['session', '-h'], ['session', 'rm', '-h'], ['feedback', '-h'], ['feedback', 'add', '-h'], ['help', 'session'], ['comment', '-h'], ['note', '-h'], ['open', '-h'], ['docs', '-h'], ['examples']):
    verdict(run(*args)[0] == 0, f'{" ".join(args)} answers')

rc, out, _ = run('nope', '--json')
verdict(rc == 2 and json.loads(out)['ok'] is False, 'under --json a refusal is JSON', out)
shown = run('help')[1]
verdict('--__' not in shown and all(f'zbfb {v}' in shown for v in ('session add', 'feedback add', 'comment', 'note', 'open')), 'help names every thing and no hidden verb')

# Adding
rc, out, err = run(f'clo -n api "/catchup at {cks[0]}"')
verdict(rc == 0 and out.startswith('added api') and f'- `clo -n api "/catchup at {cks[0]}"`' in read(), 'a bare string adds the session', (rc, out, err))
verdict('2026-10-31T20' not in read() and 'bfb-view: resumes' in read(), 'the updated time moved and the other keys stayed')
before = read()
verdict(run('session', 'add', cks[0])[1] == 'api is already there\n' and read() == before, 'the same checkpoint changes nothing')
verdict(run('session', 'add', '--dry-run', cks[2])[1].startswith('would be: added ui') and read() == before, '--dry-run changes nothing')
rc, out, _ = run('session', 'add', cks[1])
verdict('newer checkpoint, was _20261201-api' in out and cks[0] not in read() and cks[1] in read(), 'a newer checkpoint takes the older one\'s place', out)
rc, out, _ = run('session', 'add', '-', stdin=f'- `/catchup at {cks[2]}`\nnothing here\nclo -n other "/catchup at {proj}/_20261111-x.claude.md"\n')
verdict(out.count('added') == 2, 'several lines from a pipe add several', out)
rc, out, err = run('session', 'add', 'no path here')
verdict(rc == 1 and 'checkpoint' in err, 'words with no checkpoint say what is missing', err)
rows = json.loads(run('session', 'list', '--json')[1])
verdict([r['name'] for r in rows] == ['other', 'ui', 'api'] and [r['exists'] for r in rows] == [False, True, True], 'the list as JSON, newest first, with what is missing', rows)
rc, out, _ = run('session')
verdict(rc == 0 and len(out.strip().split('\n')) == 3 and '\033' not in out, 'with no terminal, session prints the list and does not wait', out)

# The three ways the owner pasted one on 2026-12-15, as the shell hands them over.
for words in (['clo', '-n', 'api', f'/catchup at {cks[1]}'], ['clo -n api /catchup', 'at', cks[1]], [f'clo -n api "/catchup at {cks[1]}"'],
              ['session', 'clo', '-n', 'api', f'/catchup at {cks[1]}'], ['cl', cks[1]]):
    rc, out, err = run(*words)
    verdict((rc, out) == (0, 'api is already there\n'), f'pasted as {len(words)} words, it is read', (rc, out, err))

# One by name
rc, out, err = run('session', 'start', 'ap')
verdict(rc == 0 and out.strip() == f"-ic clo -n api '/catchup at {cks[1]}'", 'start takes the first letters of a name', (rc, out, err))
rc, out, err = run('session', 'start', 'zz')
verdict(rc == 1 and 'session list' in err, 'an unknown name says where to look', err)
run('session', 'copy', 'proj/ui')
verdict(open(env['CLIP']).read() == f'clo -n ui "/catchup at {cks[2]}"', 'copy puts the whole command on the clipboard')
before = read()
verdict(run('session', 'rm', 'other')[0] == 1 and read() == before, 'rm with no terminal and no -y takes nothing off')
verdict(run('session', 'rm', '--dry-run', 'other')[1].startswith('would') and read() == before, 'rm --dry-run changes nothing')
verdict(run('session', 'rm', '-y', 'other')[0] == 0 and 'other' not in read() and cks[1] in read() and cks[2] in read(), 'rm -y takes off that one and leaves its neighbours')
run('session', 'add', f'clo -n other "/catchup at {proj}/_20261111-x.claude.md"')
verdict(run('session', 'open')[1].strip() == f'file://{note}', 'session open gives the Resumes note')

# Feedback
rc, out, err = run('feedback', 'add', 'the', 'sidebar', 'jumps')
untimed = lambda t: re.sub(r' <!-- \d{4}-\d\d-\d\d \d\d:\d\d -->$', '', t, flags=re.M)
raw = open(os.path.join(notes, 'feedback.md')).read()
fb = untimed(raw)
verdict(raw != fb, 'and it keeps the time it was filed', raw)
verdict(rc == 0 and fb.startswith('---\npinned: true\nbfb-view: feedback') and fb.endswith('\n- the sidebar jumps\n'), 'feedback makes its note and files a bullet', (out, err, fb))
run('feedback', 'add', '-', stdin='- one\n- two\n')
verdict(untimed(open(os.path.join(notes, 'feedback.md')).read()).endswith('- the sidebar jumps\n- one\n- two\n'), 'a list goes under the same day')

fb = os.path.join(notes, 'feedback.md')
with open(fb, 'a') as fh:
    fh.write('  - bfb 2026-12-15: fixed\n- [x] old one\n')
got = lambda *a: [(i['text'], i['state']) for i in json.loads(run('feedback', 'list', '--json', *a)[1])]
verdict(got() == [('the sidebar jumps', 'open'), ('one', 'open'), ('two', 'check')], 'feedback list leaves out what is ticked and marks what is answered', got())
verdict(got('--all')[-1] == ('old one', 'done'), '--all brings the ticked ones back', got('--all'))

# Handing on
verdict(run('open', cks[0])[1].strip() == f'file://{cks[0]}' and run('open')[1].strip() == f'file://{proj}/', 'open gives the file, or this folder')
verdict(run('open', 'nope')[0] == 1, 'open says when there is nothing there')
bad = dict(env, BFB_NOTES=os.path.join(work, 'none'))
p = subprocess.run(['zbfb', 'session', 'list'], capture_output=True, text=True, env=bad)
verdict(p.returncode == 1 and 'BFB_NOTES' in p.stderr and 'Traceback' not in p.stderr, 'a missing notes folder is one plain line', p.stderr)


def typed(args, keys, until, secs=12):
    """Run at a real terminal, press keys, and return what was on it."""
    pid, fd = pty.fork()
    if pid == 0:
        os.chdir(proj)
        os.execvpe('zbfb', ['zbfb', *args], dict(env, TERM='xterm-256color', COLUMNS='120', LINES='36'))
    import fcntl, struct, termios
    fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack('HHHH', 36, 120, 0, 0))
    seen, end = b'', time.time() + secs
    keys = list(keys)
    while time.time() < end:
        r, _, _ = select.select([fd], [], [], 0.2)
        if r:
            try:
                chunk = os.read(fd, 65536)
            except OSError:
                break
            if not chunk:
                break
            seen += chunk
        if keys and keys[0][0].encode() in seen:
            time.sleep(0.3)
            os.write(fd, keys.pop(0)[1].encode())
            seen += b'\n[key]\n'
    try:
        os.killpg(pid, 9)
    except OSError:
        pass
    os.waitpid(pid, 0)
    return re.sub(r'\x1b[\[(][0-9;?]*[A-Za-z]', '', seen.decode('utf-8', 'replace'))


# At a terminal: what was read is shown, e edits it, and the list starts the picked one.
run('session', 'add', '-y', cks[2])
before = read()
s = typed(['session', 'add', f'clo -n fresh "/catchup at {proj}/_20261212-fresh.claude.md" # hello'], [('enter add', 'q')], '')
verdict('fresh' in s and 'hello' in s and 'not on disk' in s and read() == before, 'at a terminal it shows what it read, and q leaves the note alone', s[-400:])
s = typed(['session', 'add', f'{proj}/_20261212-fresh.claude.md'], [('enter add', 'e'), ('session', '-two\r'), ('checkpoint', '\r'), ('note', 'edited\r')], '')
verdict('clo -n fresh-two' in read() and '# edited' in read(), 'e changes the parts before adding', s[-400:])
run('session', 'add', '-y', cks[2])
open(env['CLIP'], 'w').write(f'clo -n clip "/catchup at {proj}/_20261213-clip.claude.md"')
s = typed(['session', 'add'], [('enter add', '\r')], '')
verdict('clo -n clip' in read(), 'with nothing typed, add takes the line just copied', s[-400:])
s = typed(['session', 'rm', 'clip'], [('off the', 'y')], '')
verdict('clo -n clip' not in read(), 'rm asks, and y takes it off', s[-400:])
s = typed(['session'], [('Claude sessions', '/'), ('search', 'api'), ('_20261210-api', '\r')], '')
verdict(f"-ic clo -n api '/catchup at {cks[1]}'" in s.replace('\r\n', ''), 'the list starts the picked session in its project', s[-300:])

print('\nall checks passed' if not failed else f'\n{failed} FAILED')
sys.exit(1 if failed else 0)
