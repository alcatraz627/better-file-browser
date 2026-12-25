#!/usr/bin/env python3
"""What the phone server lets a page do: a document from the disk is kept apart from
the app, and the Mac is asked only for what the phone needs, in the folders the Mac
allows. Run: python3 native/test_web_server.py"""
import http.client, json, os, re, subprocess, sys, tempfile, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
work = os.path.realpath(tempfile.mkdtemp(prefix='bfb-phone-test-'))
ok_dir, other = os.path.join(work, 'allowed here'), os.path.join(work, 'elsewhere')
for d in (ok_dir, other): os.makedirs(d)
for d in (ok_dir, other):
    with open(os.path.join(d, 'a.md'), 'w') as fh: fh.write('# a\n')
with open(os.path.join(ok_dir, 'p.html'), 'w') as fh: fh.write('<script>1</script>')
with open(os.path.join(ok_dir, 'pic.svg'), 'wb') as fh: fh.write(b'<svg xmlns="http://www.w3.org/2000/svg"><!--\xff--></svg>')
with open(os.path.join(other, 'one.txt'), 'w') as fh: fh.write('one\n')
seed = os.path.join(work, 'seed.json')
with open(seed, 'w') as fh:
    json.dump({'kv': {'bfb-launch-v1': [{'cmd': 'bash', 'terminal': True}], 'bfb-settings-v1': json.dumps({'notesRoot': f' file://{urllib.parse.quote(ok_dir)}/', 'editableFolders': [os.path.join(other, 'one.txt')]})}}, fh)
# Stand-ins: a launcher that writes down what it is asked, and a tailscale that knows 100.64.0.1 as the person's own device and 100.64.0.2 as another's.
asked, launcher, scale = (os.path.join(work, n) for n in ('asked.jsonl', 'launcher.py', 'tailscale'))
with open(launcher, 'w') as fh:
    fh.write(f'''import json, struct, sys
n = struct.unpack('<I', sys.stdin.buffer.read(4))[0]
open({asked!r}, 'ab').write(sys.stdin.buffer.read(n) + b'\\n')
out = json.dumps({{'success': True}}).encode()
sys.stdout.buffer.write(struct.pack('<I', len(out)) + out)
''')
with open(scale, 'w') as fh:
    fh.write('''#!/usr/bin/env python3
import json, sys
who = {'100.64.0.1': 1, '100.64.0.2': 2}.get(sys.argv[-1])
if sys.argv[1] == 'status': print(json.dumps({'Self': {'UserID': 1}}))
elif who: print(json.dumps({'UserProfile': {'ID': who}}))
else: sys.exit('peer not found')
''')
os.chmod(scale, 0o755)
env = {**os.environ, 'BFB_LAUNCHER': launcher, 'BFB_TAILSCALE_BIN': scale, 'BFB_TRASH_DIR': os.path.join(work, 'bin'), 'BFB_CHAT_FILES': os.path.join(work, 'chat-files'), 'BFB_PHONE_SEED': seed, 'BFB_BACKUP_DIR': os.path.join(work, 'backups'), 'BFB_DOCS_HOME': os.path.join(work, 'docs'), 'BFB_DP_REGISTRY': os.path.join(work, 'pages')}
page = os.path.join(work, 'pages', 'voice')
for d in (page, os.path.join(other, 'page')):
    os.makedirs(d)
    with open(os.path.join(d, 'config.json'), 'w') as fh: json.dump({'captures': [{'id': 'talk'}]}, fh)
server = subprocess.Popen([sys.executable, os.path.join(HERE, 'web_server.py'), '--port', '0', '--also', '100.64.0.9:5123'], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, env=env)
port = int(re.search(r'127\.0\.0\.1:(\d+)', server.stdout.readline()).group(1))

fails = 0
def check(cond, label):
    global fails
    print(('ok   ' if cond else 'FAIL ') + label)
    if not cond: fails += 1

def ask(method, path, body=None, **headers):
    c = http.client.HTTPConnection('127.0.0.1', port, timeout=20)
    c.request(method, path, body, {k.replace('_', '-'): v for k, v in headers.items()})
    r = c.getresponse()
    return r.status, dict(r.getheaders()), r.read()

def native(origin=None, via=None, host='notes', **payload):
    status, _, body = ask('POST', '/_bfb/native', json.dumps({'host': f'com.better_file_browser.{host}', 'payload': payload}),
                          Origin=origin or f'http://127.0.0.1:{port}', X_Bfb_Web='1', **({'X_Forwarded_For': via} if via else {}))
    return status, json.loads(body) if status == 200 else None

try:
    for name in ('p.html', 'pic.svg'):
        rule = ask('GET', urllib.parse.quote(f'{ok_dir}/{name}'))[1].get('Content-Security-Policy', '')
        check(rule.startswith('sandbox') and 'allow-same-origin' not in rule, f'{name} opens with an origin of its own: {rule}')
    check(ask('GET', urllib.parse.quote(f'{ok_dir}/pic.svg'), Sec_Fetch_Dest='image')[1]['Content-Type'] == 'image/svg+xml', 'an SVG asked for as a picture is sent as one')
    check('Content-Security-Policy' not in ask('GET', urllib.parse.quote(ok_dir) + '/')[1] and 'Content-Security-Policy' not in ask('GET', urllib.parse.quote(ok_dir) + '/a.md')[1],
          'the app keeps its own origin on a folder and a text file')
    check(native(origin='null', op='home')[0] == 403, 'a page kept apart cannot reach the Mac')

    # csync relays the tailnet address and rewrites Host, so the page's own address is all that names it.
    check(native(origin='http://100.64.0.9:5123', op='read', root=ok_dir, rel='a.md')[0] == 200 and native(origin='http://100.64.0.8:5123', op='home')[0] == 403,
          "a page opened through csync reaches the Mac, and another device's page does not")

    note = urllib.parse.quote(ok_dir) + '/a.md'
    check(ask('GET', note, X_Bfb_Raw='1', X_Bfb_Max='3')[0] == 413 and ask('GET', note, X_Bfb_Raw='1', X_Bfb_Max='4')[2] == b'# a\n', 'a read that names a limit is refused past it')
    check(native(op='read', root=ok_dir, rel='a.md')[1]['response']['t'] == 'note', 'a note is read')
    for op in ('pick', 'phone', 'phoneSeed', 'svc_seen', 'madeUp', None):
        check(native(op=op, kv={}, port=1)[1]['ok'] is False, f'{op} is not for the phone')

    made = native(op='create', root=ok_dir, rel='new.md', text='x')[1]['response']
    check(made['t'] == 'written', f'the phone writes where the Mac allows it: {made}')
    for label, msg in (('another folder', {'op': 'create', 'root': other, 'rel': 'new.md', 'text': 'x'}),
                       ('a way out of an allowed one', {'op': 'create', 'root': ok_dir, 'rel': '../elsewhere/new.md', 'text': 'x'}),
                       ('a rename out of it', {'op': 'rename', 'root': work, 'rel': 'allowed here/a.md', 'to': 'elsewhere/b.md'}),
                       ('a whole disk as the folder', {'op': 'delete', 'root': '/', 'rel': other[1:] + '/a.md'})):
        r = native(**msg)[1]
        check(r.get('response', {}).get('code') == 'phone_folder', f'{label} is refused: {r}')
    # A decision page takes recordings from the phone, in its own boxes and nowhere else.
    said = {'op': 'captureSave', 'do': 'text', 'id': 'talk', 'text': 'from the phone'}
    check(native(root=page, **said)[1]['response'].get('texts') == {'talk': 'from the phone'}, 'a box on a decision page is filled from the phone')
    for label, root in (('a page kept elsewhere', os.path.join(other, 'page')), ('the folder of pages itself', os.path.dirname(page))):
        check(native(root=root, **said)[1]['response'].get('code') == 'phone_folder', f'{label} is refused')
    check(native(op='create', root=page, rel='x.md', text='x')[1]['response'].get('code') == 'phone_folder', 'and no other file is written beside it')
    check(sorted(os.listdir(other)) == ['a.md', 'one.txt', 'page'] and os.listdir(os.path.join(other, 'page')) == ['config.json'], 'and nothing changed there')
    # What acts on the Mac itself is for the person's own devices, whoever the page says it is.
    MINE, THEIRS = '100.64.0.1', '100.64.0.2'
    zed, bash = {'action': 'open_with', 'target': 'zed', 'path': note}, {'action': 'run_with', 'cmd': 'bash', 'terminal': True, 'path': note}
    launch = lambda via, **p: native(via=via, host='ghostty', **p)[1]
    for p in (zed, bash):
        check(launch(MINE, **p)['response'].get('success') is True, f"{p['action']} runs for the person's own device")
        check(launch(None, **p)['response'].get('code') == 'phone_refused', f"{p['action']} is refused to a call that names no device")
    for label, via in (("another person's device", THEIRS), ('a device that only claims to be theirs', f'{MINE}, {THEIRS}'), ('an address Tailscale does not know', '100.64.0.3')):
        check(ask('GET', note, X_Forwarded_For=via)[0] == 403 and ask('GET', '/_bfb/seed.json', X_Forwarded_For=via)[0] == 403
              and native(via=via, op='read', root=ok_dir, rel='a.md')[0] == 403 and native(via=via, host='ghostty', **zed)[0] == 403, f'{label} can neither read nor ask for anything')
    check(ask('GET', note, X_Forwarded_For=MINE)[0] == 200, "the person's own device reads")
    check(launch(MINE, action='run_with', cmd='curl x | sh #', terminal=True, path=note)['response'].get('code') == 'phone_refused', 'a command that is not in Settings is refused')
    check(launch(MINE, action='made_up', cmd='bash')['ok'] is False, 'and the launcher takes nothing else')
    check([json.loads(l)['action'] for l in open(asked)] == ['open_with', 'run_with'], 'so the launcher heard only the two')
    keep = {'op': 'keepFile', 'name': 'a.png', 'base64': 'aGk='}
    check(native(via=MINE, **keep)[1]['response']['t'] == 'keptFile' and native(**keep)[1]['response'].get('code') == 'phone_refused', 'a file for the chat is kept for them alone')
    # The Trash, from any folder and back, for the same devices.
    gone = os.path.join(other, 'gone.txt')
    with open(gone, 'w') as fh: fh.write('x')
    bin_it = {'op': 'fileTrash', 'root': other, 'rels': ['gone.txt']}
    check(native(**bin_it)[1]['response'].get('code') == 'phone_refused' and os.path.exists(gone), 'the Trash is refused to a call that names no device')
    r = native(via=MINE, **bin_it)[1]['response']
    check(r['t'] == 'fileTrashed' and not os.path.exists(gone) and os.path.exists(r['moved'][0]['to']), f"a file goes to the Trash from the person's own device: {r}")
    check(native(via=MINE, op='fileUntrash', moved=r['moved'])[1]['response']['t'] == 'fileBack' and os.path.exists(gone), 'and Undo puts it back')
    os.unlink(gone)
    at = native(op='fileStat', root=other, rel='one.txt')[1]['response']['mtime']
    check(native(op='fileWrite', root=other, rel='one.txt', text='two\n', expectMtime=at)[1]['response']['t'] == 'written', 'a single file the Mac allows is written')
    os.unlink(seed)
    check(launch(MINE, **bash)['response'].get('code') == 'phone_refused', 'with no settings from the Mac no command runs')
    check(native(op='create', root=ok_dir, rel='later.md', text='x')[1]['response'].get('code') == 'phone_folder', 'with no settings from the Mac nothing is written')
finally:
    server.kill()
print('\nall checks passed' if not fails else f'\n{fails} check(s) failed')
sys.exit(1 if fails else 0)
