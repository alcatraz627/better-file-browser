#!/usr/bin/env python3
"""Checks for the shared AI settings: which prompts reach a question and in what
order, what a change may do, and that the host sends them to each kind of model.
Everything runs against a throwaway file and stand-ins for lm and Codex."""
import json
import os
import struct
import subprocess
import sys
import tempfile
import threading

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
work = os.path.realpath(tempfile.mkdtemp(prefix='bfb-ai-'))
os.environ['BFB_AI_CONFIG'] = os.path.join(work, 'conf', 'ai.json')
import ai_config as a  # noqa: E402


def refused(what, own=''):
    try:
        a.change(what, own)
    except a.ConfigError as e:
        return e.code
    return None


TIERS = [{'alias': 'small', 'model': 'gemma-x'}, {'alias': 'big', 'model': 'gemma-y'}]
top, mid, low = work + '/p', work + '/p/q', work + '/p/q/r'
os.makedirs(low)
os.makedirs(work + '/pq')
for f in (top + '/a.md', mid + '/b.md', low + '/c.md'):
    open(f, 'w').close()

assert a.load() == a.EMPTY, 'no file yet is empty settings'

# Prompts stack: family, model, then folders from the outside in.
a.change({'folder': {'path': mid, 'text': 'MID'}})
a.change({'folder': {'path': top, 'text': 'TOP', 'depth': 1}})
a.change({'prompt': {'for': 'small', 'text': 'SMALL'}})
a.change({'prompt': {'for': 'mac', 'text': 'MAC'}})
a.change({'prompt': {'for': 'gemini', 'text': 'GEM'}})
cfg = a.load()
texts = lambda model, path: [p['text'] for p in a.stack(cfg, model, path, TIERS)]
assert texts('small', mid + '/b.md') == ['MAC', 'SMALL', 'TOP', 'MID'], texts('small', mid + '/b.md')
assert texts('gemma-x:latest', top + '/a.md') == ['MAC', 'SMALL', 'TOP'], 'the model behind an alias gets the alias its prompt'
assert texts('big', top + '/a.md') == ['MAC', 'TOP']
assert texts('gemini:g', low + '/c.md') == ['GEM', 'MID'], 'two levels down is past a depth of 1'
assert texts('big', work + '/pq/x.md') == ['MAC'], 'a folder whose name only starts the same is not inside'
assert texts('gpt:z', mid) == ['TOP', 'MID'], 'a folder is asked about as itself'

# A depth of 0 is the files in that folder only, and a change leaves the rest alone.
a.change({'folder': {'path': top, 'depth': 0}})
cfg = a.load()
assert texts('gpt:z', top + '/a.md') == ['TOP'] and texts('gpt:z', mid + '/b.md') == ['MID']
a.change({'folder': {'path': top, 'text': ''}})
assert [f['path'] for f in a.load()['folders']] == [mid]

# The default stays on, and choosing one that is off switches it on.
assert refused({'off': 'mac'}, 'small') == 'ai_is_default' and refused({'off': 'small'}, 'small') == 'ai_is_default'
a.change({'off': 'gpt'})
a.change({'off': 'gpt:z'})
assert a.is_off(a.load(), 'gpt:y')
a.change({'default': 'gpt:z'})
assert a.load()['off'] == [] and refused({'off': 'gpt'}) == 'ai_is_default'
a.change({'off': 'mac'}, 'small')
assert a.is_off(a.load(), 'small')
a.change({'default': ''})
a.change({'on': 'mac'})
for bad in ({}, {'nope': 1}, {'off': ''}, {'folder': {'path': work + '/none', 'text': 'x'}}, {'folder': {'path': mid, 'depth': -1}}, {'prompt': {'for': 'mac', 'text': 5}}):
    assert refused(bad), bad

# Two writers at once lose nothing.
threads = [threading.Thread(target=a.change, args=({'off': f'gemini:{n}'},)) for n in range(12)]
[t.start() for t in threads]
[t.join() for t in threads]
assert len(a.load()['off']) == 12, a.load()['off']

# A file someone broke by hand is reported and left as it is.
good = open(a.config_path()).read()
open(a.config_path(), 'w').write('{ broken')
assert refused({'default': 'small'}) == 'ai_config_broken' and open(a.config_path()).read() == '{ broken'
open(a.config_path(), 'w').write(good)

# The host, over stand-ins that write down how they were called.
log = work + '/calls.jsonl'
lm = work + '/lm'
open(lm, 'w').write(f'''#!{sys.executable}
import json, sys
args = sys.argv[1:]
if args[:2] == ['q', 'intents']: print('OWN PROMPT'); sys.exit()
if args[0] == 'models': print(json.dumps({{'tiers': {TIERS!r}, 'gemini': [{{'name': 'g', 'default': True}}]}})); sys.exit()
if args[0] == 'status': print(json.dumps({{'default_model': 'gemma-x'}})); sys.exit()
sys.stdin.read()
open({log!r}, 'a').write(json.dumps(args) + '\\n')
print(json.dumps({{'ok': True, 'text': 'hi', 'model': 'g', 'ms': 1}} if args[0] == 'gemini' else {{'t': 'done', 'model': 'm', 'ms': 1, 'truncated': False}}))
''')
codex = work + '/codex'
open(codex, 'w').write(f'''#!{sys.executable}
import json, sys
sys.stdin.read()
open({log!r}, 'a').write(json.dumps(sys.argv[1:]) + '\\n')
print(json.dumps({{'type': 'item.completed', 'item': {{'type': 'agent_message', 'text': 'hi'}}}}))
''')
for f in (lm, codex):
    os.chmod(f, 0o755)
ENV = {**os.environ, 'BFB_LM_BIN': lm, 'BFB_CODEX_BIN': codex, 'BFB_CODEX_HOME': work}


def host(msg):
    p = subprocess.Popen([sys.executable, os.path.join(HERE, 'llm_host.py')], stdin=subprocess.PIPE, stdout=subprocess.PIPE, env=ENV)
    body = json.dumps(msg).encode()
    p.stdin.write(struct.pack('=I', len(body)) + body)
    p.stdin.flush()
    frames = []
    while len(head := p.stdout.read(4)) == 4:
        frames.append(json.loads(p.stdout.read(struct.unpack('=I', head)[0])))
        if frames[-1]['t'] in ('done', 'error', 'models', 'aiConfig'):
            break
    p.stdin.close()
    p.wait()
    return frames[-1]


last = lambda: json.loads(open(log).read().strip().split('\n')[-1])
ask = {'op': 'query', 'ctx': 'doc', 'intent': 'qa', 'question': 'why', 'path': mid + '/b.md'}
host(ask)
args = last()
system = args[args.index('--system') + 1]
assert system.startswith('OWN PROMPT') and [w for w in system.split() if w in ('MAC', 'SMALL', 'MID')] == ['MAC', 'SMALL', 'MID'], system
# Someone who turned web search on for q in a terminal must not have bfb's questions searched.
assert {'--no-web', '--no-diy', '--no-route'} <= set(args), args
host({**ask, 'model': 'gemini:g'})
assert last()[0] == 'gemini' and last()[-1].index('GEM') < last()[-1].index('MID') < last()[-1].index('why'), last()
host({**ask, 'model': 'gpt:z', 'path': work + '/pq/x.md'})
assert 'Standing instructions' not in last()[-1], last()
assert host({'op': 'models'})['config'] == a.load()
assert host({'op': 'aiSet', 'change': {'off': 'small'}})['code'] == 'ai_is_default', 'the host knows which model lm answers with'
assert host({'op': 'aiSet', 'change': {'default': 'big'}})['config']['default'] == 'big'


# The terminal.
def cli(*args, stdin=''):
    p = subprocess.run([os.path.join(HERE, 'zbfb'), 'ai', *args], input=stdin, capture_output=True, text=True, env=ENV, cwd=mid)
    return p.returncode, p.stdout, p.stderr


assert cli('default', 'gemma-x')[1] == 'small\n' and a.load()['default'] == 'small'
assert cli('prompt', 'set', '.', '--depth', '2', 'HERE')[0] == 0
assert a.load()['folders'] == [{'path': mid, 'depth': 2, 'prompt': 'HERE'}], a.load()['folders']
assert cli('prompt', 'set', 'g', '-', stdin='two\nlines\n')[0] == 0 and a.load()['prompts']['gemini:g'] == 'two\nlines'
which = json.loads(cli('which', low, 'g', '--json')[1])
assert which['model'] == 'gemini:g' and [p['text'] for p in which['prompts']] == ['GEM', 'two\nlines', 'HERE'], which
assert cli('prompt', 'rm', '.')[0] == 0 and a.load()['folders'] == []
code, _, err = cli('off', 'nothing-like-it')
assert code == 1 and 'no model' in err and 'gemini:g' in err, err
assert cli('frobnicate')[0] == 2
assert 'default' in cli()[1]
print('all ai settings checks passed')
