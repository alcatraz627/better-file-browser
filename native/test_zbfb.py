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
verdict(run('-V')[1] == 'zbfb 0.4.0\n', 'the version')
for args in (['--nope'], ['frobnicate'], ['session', 'frob'], ['session', '--nope'], ['feedback', 'typo'], ['open', '-x'],
             *[['session', v, '-x'] for v in ('add', 'list', 'start', 'copy', 'edit', 'rm', 'open')],
             ['session', 'start', 'api', '--json-ish'], *[['feedback', v, '-x'] for v in ('add', 'list', 'open')]):
    rc, out, err = run(*args)
    verdict(rc == 2 and not out and err.startswith('zbfb: '), f'{" ".join(args)} is refused with 2', (rc, out, err))
for args in (['session', '-h'], ['session', 'rm', '-h'], ['feedback', '-h'], ['feedback', 'add', '-h'], ['help', 'session'], ['comment', '-h'], ['note', '-h'], ['open', '-h'], ['find', '-h'], ['decide', '-h'], ['task', 'link', '-h'], ['save', '-h'], ['ask', '-h'], ['export', '-h'], ['docs', '-h'], ['examples']):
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

# File types bfb opened without knowing them
env['BFB_UNMAPPED'] = os.path.join(work, 'unmapped.json')
verdict('had a reader' in run('feedback', 'types')[2], 'with none kept, feedback types says so')
json.dump({'zig': ['/a/b.zig'], 'nim': ['/a/c.nim', '/a/d.nim']}, open(env['BFB_UNMAPPED'], 'w'))
verdict([l.split() for l in run('feedback', 'types')[1].splitlines()] == [['.nim', '2', '/a/c.nim'], ['.zig', '1', '/a/b.zig']], 'feedback types lists them, the most opened first', run('feedback', 'types'))
run('feedback', 'types', 'nim')
verdict(json.loads(run('feedback', 'types', '--json')[1]) == {'zig': ['/a/b.zig']}, 'and one can be cleared once it has a reader')

# A checkpoint in a worktree starts in the project it belongs to
tree = os.path.join(work, '_wt', 'proj-fix')
main = os.path.join(work, 'main')
os.makedirs(os.path.join(main, '.git', 'worktrees', 'proj-fix')); os.makedirs(tree)
open(os.path.join(tree, '.git'), 'w').write(f'gitdir: {main}/.git/worktrees/proj-fix\n')
wt = os.path.join(tree, '_20261212-tree.claude.md')
open(wt, 'w').write('# t\n')
run('session', 'add', wt)
verdict(f'- `cd {main} && clo -n tree "/catchup at {wt}"`' in read(), 'a checkpoint in a worktree is listed under its project', read())
row = next(r for r in json.loads(run('session', 'list', '--json')[1]) if r['name'] == 'tree')
verdict(row['project'] == main, 'and reads back as that project', row)
run('session', 'rm', '-y', 'tree')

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
before = read()
verdict('other' in run('session', 'prune', '--dry-run')[1] and read() == before, 'prune --dry-run names the ones whose checkpoint is gone and changes nothing')
verdict(run('session', 'prune')[0] == 1 and read() == before, 'prune with no terminal and no -y takes nothing off')
run('session', 'add', 'clo -n usb "/catchup at /Volumes/bfb-not-mounted/p/_20261201-usb.claude.md"')
rc, out, err = run('session', 'prune', '-y')
verdict(rc == 0 and '-x.claude.md' not in read() and cks[1] in read() and cks[2] in read() and run('session', 'prune', '-y')[1].startswith('nothing'), 'prune -y takes off those and keeps the rest', (rc, out, err, read()))
verdict('bfb-not-mounted' in read(), 'and one on a disk that is not mounted stays', read())
run('session', 'rm', '-y', 'usb')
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


# Files: the same words as the sidebar's search, in this folder unless told otherwise.
import zbfb_tools as tools   # noqa: E402
for c in fx('search-words.json'):
    g = tools.parse_query(c['line'])
    want = {'terms': c['terms'], 'kinds': c.get('kinds', []), 'not_kinds': c.get('notKinds', []), 'path': c.get('paths', []), 'not_path': c.get('notPaths', []),
            'changed': c.get('changed', ''), 'in': c.get('in', 'here'), 'case': c.get('case', False), 'ignored': c.get('ignored', False)}
    verdict(g == want, f'reads the search {c["line"]}', g)
os.makedirs(os.path.join(proj, 'docs', 'plan'))
os.makedirs(os.path.join(proj, '.git'))
open(os.path.join(proj, 'docs', 'berths.md'), 'w').write('# Berths\nThe winter berths open.\n')
open(os.path.join(proj, 'docs', 'winter.txt'), 'w').write('nothing\n')
rc, out, err = run('find', 'winter')
verdict(rc == 0 and 'docs/berths.md:2: The winter berths open.' in out and 'docs/winter.txt' in out, 'find gives names, and each line with its number', (rc, out, err))
got = json.loads(run('find', 'winter berths', '--kind', 'md', '--json')[1])
verdict([os.path.basename(f['path']) for f in got['files']] == ['berths.md'] and got['files'][0]['lines'][-1] == {'n': 2, 'text': 'The winter berths open.'}, 'find --json gives files and lines', got)
verdict(run('find', 'zzqqxx')[0] == 1 and run('find')[0] == 2 and run('find', 'x', '--frob')[0] == 2, 'find says when there is nothing, and refuses no words')

# Saved
rc, out, err = run('save', 'docs/berths.md', '#Dock', '#dock', '--name', 'Berth list')
saves = os.path.join(notes, '.saved')
first = os.listdir(saves)
text = open(os.path.join(saves, first[0])).read()
verdict((rc, out) == (0, 'saved: Berth list #dock\n') and len(first) == 1 and f'url: "file://{proj}/docs/berths.md"' in text and 'device: "mac"' in text, 'save writes one save file', (rc, out, err, text))
run('save', 'docs')
run('save', 'docs/')
run('save', 'docs/berths.md', '#winter')
text = open(os.path.join(saves, first[0])).read()
verdict(len(os.listdir(saves)) == 2 and 'title: "Berth list"' in text and 'tags: "dock, winter"' in text, 'saving it again adds the tag and keeps the name, and one folder makes one file', text)
verdict(run('save', 'nowhere')[0] == 1 and run('save', 'a', 'b')[0] == 2, 'save says when there is nothing there')

# Tasks
plan = os.path.join(proj, 'docs', 'plan', 'DIRECTIONS.md')
open(plan, 'w', encoding='utf-8').write(open(os.path.join(HERE, '..', 'tests', 'fixtures', 'directions', 'standard.md'), encoding='utf-8').read())
got = {t['id']: t for t in json.loads(run('task', '--json')[1])['tasks']}
verdict(list(got) == ['W1', 'W2', 'S2', 'S3', 'S4', 'A1', 'A2', 'A3'] and got['S2'] == {'id': 'S2', 'state': 'ready', 'title': 'Parse the fourth feed ⏩', 'links': []}, "task lists the open rows of this repo's directions doc", got)
lines = lambda: open(plan, encoding='utf-8').read().split('\n')
changed = lambda was: [(a, b) for a, b in zip(was, lines()) if a != b]
was = lines()
rc, out, err = run('task', 'link', 'S2', 'https://github.com/o/r/pull/41')
verdict(rc == 0 and changed(was) == [('| S2 | 🟢 ready | Parse the fourth feed ⏩ |', '| S2 | 🟢 ready | Parse the fourth feed ⏩ [PR 41](https://github.com/o/r/pull/41) |')], 'task link adds a link to that row and touches nothing else', (out, err, changed(was)))
was = lines()
verdict('already' in run('task', 'link', 's2', 'https://github.com/o/r/pull/41')[1] and lines() == was, 'the same link twice changes nothing')
run('task', 'link', 'W1', 'docs/berths.md', '--as', 'The | list')
verdict([b for a, b in changed(was)] == ['| W1 | Pick the moisture sensor [The   list](../berths.md) | A yes on model B, or another model | I order model B on Friday |'], 'a file in the repo is linked from where the doc is', changed(was))
was = lines()
rc, out, err = run('task', 'state', 'A2', 'ready')
verdict((rc, out) == (0, 'A2 is ready\n') and changed(was) == [('| A2 | 🟠 waiting | Sensor delivery |', '| A2 | 🟢 ready | Sensor delivery |')], 'task state changes the mark and its word', (out, err, changed(was)))
was = lines()
verdict(run('task', 'state', 'Z9', 'done')[0] == 1 and run('task', 'state', 'A2', 'wonderful')[0] == 2 and run('task', 'state', 'W2', 'done')[0] == 1 and lines() == was, 'a row or state that is not there changes nothing')
open(plan, 'a', encoding='utf-8').write('\n| id | task |\n|---|---|\n| S2 | again |\n')
rc, out, err = run('task', 'link', 'S2', 'https://example.com')
verdict(rc == 1 and 'names 2 rows' in err, 'an id on two rows is refused, with where they are', err)

# Decision pages, from a registry of its own
pages = os.path.join(work, 'pages')
for slug, title in (('colours', 'Pick colours'), ('old', 'Long answered')):
    os.makedirs(os.path.join(pages, slug))
    json.dump({'title': title, 'decisions': []}, open(os.path.join(pages, slug, 'config.json'), 'w'))
open(os.path.join(pages, 'old', '.answer.json'), 'w').write('{}')
stub = os.path.join(link, 'dp')
open(stub, 'w').write('#!/bin/sh\necho "dp $*"\n')
os.chmod(stub, 0o755)
env.update(BFB_DP_REGISTRY=pages, BFB_DP_BIN=stub)
rc, out, err = run('decide')
verdict(rc == 0 and 'Pick colours' in out and 'Long answered' not in out and 'Long answered' in run('decide', '--all')[1], 'decide lists what waits, and --all the rest', (out, err))
verdict(json.loads(run('decide', '--json')[1])['pages'][0]['slug'] == 'colours', 'decide --json names the page')
verdict(run('decide', 'answer', 'colours', '--consume')[1] == 'dp answer colours --consume\n', 'decide answer hands over to the decision page command')
run('task', 'link', 'S3', 'colours')
verdict(f'[Decision](file://{os.path.realpath(pages)}/colours/)' in open(plan, encoding='utf-8').read(), 'a decision page is linked by its name')

# Asking, over a stand-in lm that logs what it was given
lm, asked = os.path.join(link, 'lm'), os.path.join(work, 'asked.jsonl')
open(lm, 'w').write(f'''#!/usr/bin/env python3
import json, sys
a = sys.argv[1:]
if a[:2] == ['models', '--json']:
    print(json.dumps({{'tiers': [{{'alias': 'small', 'model': 'tiny:1b'}}], 'gemini': [{{'name': 'flash'}}]}})); sys.exit()
if a[:1] == ['status']:
    print(json.dumps({{'default_model': 'tiny:1b'}})); sys.exit()
if a[:2] == ['q', 'intents']:
    print('Answer.'); sys.exit()
open({asked!r}, 'a').write(json.dumps({{'args': a, 'stdin': sys.stdin.read()}}) + '\\n')
if a[:1] == ['gemini']:
    print(json.dumps({{'ok': True, 'text': 'From afar.', 'model': 'flash', 'ms': 3}})); sys.exit()
if 'fail' in a[-1]:
    print(json.dumps({{'t': 'error', 'code': 'server_down', 'message': 'x'}})); sys.exit()
for t in ('<thi', 'nk>hmm</think>\\n\\nTwo', ' berths.'):
    print(json.dumps({{'t': 'chunk', 'text': t}}))
print(json.dumps({{'t': 'done', 'model': 'tiny:1b', 'ms': 1500}}))
''')
os.chmod(lm, 0o755)
waiting = os.path.join(work, 'asks.json')
env.update(BFB_LM_BIN=lm, BFB_CODEX_BIN='/nowhere', BFB_AI_CONFIG=os.path.join(work, 'ai.json'), BFB_TERMINAL_ASKS=waiting)
calls = lambda: [json.loads(x) for x in open(asked)] if os.path.exists(asked) else []
held = lambda: json.load(open(waiting))['list'] if os.path.exists(waiting) else []
json.dump({'default': 'gemini:flash', 'off': [], 'prompts': {}, 'folders': [{'path': proj, 'depth': None, 'prompt': 'Be brief about boats.'}]}, open(env['BFB_AI_CONFIG'], 'w'))
rc, out, err = run('ask', 'docs/berths.md', 'How many?')
c = calls()[-1]
verdict((rc, out) == (0, 'Two berths.\n') and 'tiny:1b, 1.5s' in err, 'ask prints the answer alone, without the thinking before it', (rc, out, err))
verdict('winter berths' in c['stdin'] and any('Be brief about boats.' in x for x in c['args']) and c['args'][0] == 'q', "it sends the file's text and the folder's prompt, and stays on this Mac until bfb has said online is fine", c)
verdict([(a['job']['subject'], a['job']['turn']['q'], a['text'][-7:]) for a in held()] == [(os.path.join(proj, 'docs/berths.md'), 'How many?', 'berths.')], 'the answer waits for a bfb page', held())
got = json.loads(run('ask', '.', 'What is here?', '--json', '--no-save')[1])
verdict(got['answer'] == 'Two berths.' and 'docs/' in calls()[-1]['stdin'] and len(held()) == 1, 'a folder is asked about by its list, and --no-save keeps nothing', got)
import terminal_asks   # noqa: E402
os.environ['BFB_TERMINAL_ASKS'] = waiting
terminal_asks.settle(switch=False)
verdict(run('ask', 'docs/berths.md', 'How many?', '--no-save')[1] == 'From afar.\n', 'with the switch off, the default model is used wherever it is')
terminal_asks.settle(switch=True)
rc, out, err = run('ask', 'docs/berths.md', 'How many?', '--model', 'flash')
verdict(rc == 1 and 'Only on this Mac' in err and run('ask', 'docs/berths.md', 'How many?', '--no-save')[1] == 'Two berths.\n', 'with it on, an online model is refused and the default falls back to a local one', err)
rc, out, err = run('ask', 'docs/berths.md', 'fail')
verdict(rc == 1 and 'not running' in err and len(held()) == 1, 'a failed answer says why and is not kept', err)
verdict(run('ask', 'docs/berths.md')[0] == 2 and run('ask', 'nope.md', 'x')[0] == 1, 'ask wants a file that is there and a question')
verdict(terminal_asks.settle([held()[0]['job']['id']]) == [] and held() == [], 'an answer a page has kept stops waiting')

# Exporting, by the Chrome on this Mac
import print_pdf   # noqa: E402
env['BFB_PHONE_SEED'] = os.path.join(work, 'seed.json')
verdict(run('export')[0] == 2 and run('export', 'docs/berths.md', 'slides')[0] == 2 and run('export', 'docs/winter.txt')[0] == 1 and run('export', 'docs/berths.md', '--to', 'no/x.pdf')[0] == 1, 'export refuses what it cannot make')
if print_pdf.find_chrome():
    open(os.path.join(proj, 'docs', 'gone.md'), 'w').write('# Gone\n![](nope.png)\n\n```mermaid\nflowchart LR\n  A[Left] --> B[Right]\n```\n')
    rc, out, err = run('export', 'docs/berths.md')
    made = os.path.join(proj, 'berths.pdf')
    verdict((rc, out.strip()) == (0, made) and open(made, 'rb').read(5) == b'%PDF-', 'export makes a PDF in this folder and prints where', (rc, out, err))
    verdict(run('export', 'docs/berths.md')[1].strip() == os.path.join(proj, 'berths 2.pdf'), 'a name already taken gets a number')
    run('export', 'docs/gone.md', 'web', '--light', '--to', 'docs')
    web = open(os.path.join(proj, 'docs', 'gone.html')).read()
    verdict('<title>Gone</title>' in web and 'data-theme="light"' in web and '>Right<' in web and 'class="bfb-fig"' in web, 'a web page is drawn with its diagram, in the theme asked for', web[:300])
    got = json.loads(run('export', 'docs/gone.md', 'zip', '--json')[1])
    verdict(got['missing'] == 1 and open(got['path'], 'rb').read(2) == b'PK', 'a zip says how many pictures were not there', got)

# One page for agents
out = run('help', 'agent')[1]
verdict(all(f'zbfb {v}' in out for v in ('find', 'ask', 'export', 'decide', 'task link', 'task state', 'save', 'session', 'feedback', 'comment', 'note', 'ai')), 'help agent names every command', out[:300])
spec = json.loads(run('help', 'agent', '--json')[1])
verdict(all({'run', 'does'} <= set(c) for c in spec['commands']), 'and has the same as JSON')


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
