#!/usr/bin/env python3
"""Protocol test for notes_host.py: spawns the host per request the way Chrome
does, over a temp folder. Run: python3 native/test_notes_host.py"""
import json, os, struct, subprocess, sys, tempfile, time

HOST = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'notes_host.py')
# Every host this test spawns keeps its backups here, never in the owner's real backup folder.
os.environ['BFB_BACKUP_DIR'] = tempfile.mkdtemp(prefix='bfb-backups-')
os.environ['BFB_SVC_TOUCH_DIR'] = tempfile.mkdtemp(prefix='bfb-svc-touch-')

def call(msg):
    enc = json.dumps(msg).encode('utf-8')
    out = subprocess.run([sys.executable, HOST], input=struct.pack('=I', len(enc)) + enc,
                         capture_output=True, timeout=10).stdout
    length = struct.unpack('=I', out[:4])[0]
    r = json.loads(out[4:4 + length].decode('utf-8'))
    if r.get('t') != 'error' and not (fault := reply_fault(msg['op'], r)) is None:
        check(False, f'{msg["op"]} answers as protocol.json says, but for {fault}: {str(r)[:200]}')
    return r

sys.path.insert(0, os.path.dirname(HOST))
import notes_host as NH   # for protocol.json and its kinds, which src/notes.ts holds every reply to

def reply_fault(op, r):
    spec = NH.PROTOCOL[op]
    if r.get('t') != spec['reply']: return 'its kind'
    return next((k for k, kind in spec['fields'].items() if not NH.is_kind(r.get(k), kind)), None)

fails = 0
def check(cond, label):
    global fails
    print(('ok   ' if cond else 'FAIL ') + label)
    if not cond: fails += 1

root = tempfile.mkdtemp(prefix='bfb-notes-')
os.makedirs(os.path.join(root, 'sub'))
with open(os.path.join(root, 'sub', 'old.md'), 'w') as fh: fh.write('# old\n')
with open(os.path.join(root, 'ignore.txt'), 'w') as fh: fh.write('x')

r = call({'op': 'stat', 'root': root})
check(r['t'] == 'stat' and r['count'] == 1, f'stat counts .md only: {r}')

r = call({'op': 'create', 'root': root, 'rel': 'today.md', 'text': '# today\n'})
check(r['t'] == 'written' and r['rel'] == 'today.md', f'create: {r}')
mt = r['mtime']

r = call({'op': 'create', 'root': root, 'rel': 'today.md', 'text': ''})
check(r['t'] == 'error' and r['code'] == 'notes_exists', f'create refuses an existing note: {r}')

r = call({'op': 'list', 'root': root})
rels = [n['rel'] for n in r['notes']]
check(r['t'] == 'list' and rels == ['today.md', 'sub/old.md'], f'list newest first, recursive, md only: {rels}')
check([n['title'] for n in r['notes']] == ['today', 'old'], f'list carries each note\'s title from its heading: {[n.get("title") for n in r["notes"]]}')
with open(os.path.join(root, 'fm.md'), 'w') as fh: fh.write('---\ntitle: "Groceries: milk"\ncreated: 2026-10-10T21:40:23Z\n---\n- milk\n')
r = call({'op': 'list', 'root': root})
check(next(n['title'] for n in r['notes'] if n['rel'] == 'fm.md') == 'Groceries: milk', 'a frontmatter title names the note, unquoted')

with open(os.path.join(root, 'tinted.md'), 'w') as fh: fh.write('---\ntitle: "Tinted"\ntags: "ops, later"\npinned: true\ncolor: purple\n---\nbody\n')
r = call({'op': 'list', 'root': root})
t = next(n for n in r['notes'] if n['rel'] == 'tinted.md')
check(t['color'] == 'purple' and t['pinned'] is True and t['tags'] == ['ops', 'later'], f'list carries colour, pin and tags: {t}')
p = next(n for n in r['notes'] if n['rel'] == 'fm.md')
check(p['color'] == '' and p['pinned'] is False and p['tags'] == [], f'a plain note has no colour, pin or tags: {p}')

# The contract's own examples: a YAML flow list of tags, and '' inside a single-quoted title.
yroot = tempfile.mkdtemp(prefix='bfb-notes-yaml-')
with open(os.path.join(yroot, 'y.md'), 'w') as fh: fh.write("---\ntitle: 'it''s mine'\ntags: [work, \"planning\"]\n---\nbody\n")
y = call({'op': 'list', 'root': yroot})['notes'][0]
check(y['title'] == "it's mine" and y['tags'] == ['work', 'planning'], f'flow-list tags and a quoted title read as the editor reads them: {y}')

r = call({'op': 'read', 'root': root, 'rel': 'sub/old.md'})
check(r['t'] == 'note' and r['text'] == '# old\n', f'read: {r}')

r = call({'op': 'write', 'root': root, 'rel': 'today.md', 'text': '# today\nmore\n', 'expectMtime': mt})
check(r['t'] == 'written', f'write with matching mtime: {r}')
r = call({'op': 'write', 'root': root, 'rel': 'today.md', 'text': 'clobber', 'expectMtime': mt})
check(r['t'] == 'error' and r['code'] == 'notes_conflict', f'write with stale mtime is a conflict: {r}')
with open(os.path.join(root, 'today.md')) as fh:
    check(fh.read() == '# today\nmore\n', 'conflicting write did not touch the file')

r = call({'op': 'write', 'root': root, 'rel': 'new/deep/note.md', 'text': 'nested'})
check(r['t'] == 'written' and os.path.isfile(os.path.join(root, 'new', 'deep', 'note.md')), f'write creates parent folders: {r}')

r = call({'op': 'rename', 'root': root, 'rel': 'today.md', 'to': 'sub/renamed.md'})
check(r['t'] == 'renamed' and os.path.isfile(os.path.join(root, 'sub', 'renamed.md')), f'rename: {r}')

r = call({'op': 'delete', 'root': root, 'rel': 'sub/old.md'})
check(r['t'] == 'deleted' and r['trashed'].startswith('.trash/') and os.path.isfile(os.path.join(root, r['trashed'])),
      f'delete moves into .trash: {r}')
r = call({'op': 'list', 'root': root})
check('.trash' not in ''.join(n['rel'] for n in r['notes']), 'list skips .trash')
trashed = call({'op': 'trashList', 'root': root})
check(trashed['t'] == 'trash' and [n['name'] for n in trashed['notes']] == ['sub/old.md'] and trashed['notes'][0]['title'] == 'old',
      f'trashList names what .trash holds, by its name before deletion: {trashed}')
item = trashed['notes'][0]['trashed']
r = call({'op': 'restore', 'root': root, 'trashed': item, 'to': 'sub/old.md'})
check(r['t'] == 'restored' and r['rel'] == 'sub/old.md' and os.path.isfile(os.path.join(root, 'sub', 'old.md')), f'restore puts a note back where it was: {r}')
check(call({'op': 'trashList', 'root': root})['notes'] == [], 'a restored note leaves .trash')
r = call({'op': 'delete', 'root': root, 'rel': 'sub/old.md'})
with open(os.path.join(root, 'sub', 'old.md'), 'w') as fh: fh.write('taken')
r = call({'op': 'restore', 'root': root, 'trashed': r['trashed'], 'to': 'sub/old.md'})
check(r['t'] == 'restored' and r['rel'] == 'sub/old (2).md', f'restore never overwrites a note that took the name: {r}')
with open(os.path.join(root, 'sub', 'old.md')) as fh: check(fh.read() == 'taken', 'the note that took the name is untouched')
r = call({'op': 'restore', 'root': root, 'trashed': 'sub/old.md'})
check(r['t'] == 'error', f'restore only takes what is in .trash: {r}')
r = call({'op': 'delete', 'root': root, 'rel': 'sub/old.md'})
r = call({'op': 'restore', 'root': root, 'trashed': r['trashed']})
check(r['t'] == 'restored' and r['rel'] == 'sub/old.md', f'with no destination a note returns to the folder it was deleted from: {r}')
os.makedirs(os.path.join(root, 'a')); os.makedirs(os.path.join(root, 'b'))
for d in ('a', 'b'):
    with open(os.path.join(root, d, 'todo.md'), 'w') as fh: fh.write(f'# {d}\n')
for d in ('a', 'b'): call({'op': 'delete', 'root': root, 'rel': f'{d}/todo.md'})
both = call({'op': 'trashList', 'root': root})['notes']
check(sorted(n['name'] for n in both) == ['a/todo.md', 'b/todo.md'], f'two same-named notes deleted together both stay in .trash: {both}')
for n in both: call({'op': 'restore', 'root': root, 'trashed': n['trashed']})
for d in ('a', 'b'):
    with open(os.path.join(root, d, 'todo.md')) as fh: check(fh.read() == f'# {d}\n', f'{d}/todo.md comes back to its own folder')
r = call({'op': 'delete', 'root': root, 'rel': 'sub/old.md'})
r = call({'op': 'write', 'root': root, 'rel': 'sub/old.md', 'text': 'recreated', 'expectMtime': mt})
check(r['code'] == 'notes_missing' and not os.path.exists(os.path.join(root, 'sub', 'old.md')),
      'saving a note removed outside the editor does not recreate it')

for bad in ['../escape.md', '/etc/passwd', 'sub/../../x.md']:
    r = call({'op': 'write', 'root': root, 'rel': bad, 'text': 'x'})
    check(r['t'] == 'error' and r['code'] == 'notes_bad_path', f'refuses {bad}: {r["code"]}')
lockedNote = os.path.join(root, 'locked.md')
with open(lockedNote, 'w') as fh: fh.write('keep\n')
os.chmod(lockedNote, 0o444)
r = call({'op': 'write', 'root': root, 'rel': 'locked.md', 'text': 'changed'})
check(r.get('code') == 'notes_bad_path' and open(lockedNote).read() == 'keep\n', f'a read-only note is refused, not written through: {r}')
os.chmod(lockedNote, 0o644)
os.remove(lockedNote)
r = call({'op': 'write', 'root': root, 'rel': 'notes.txt', 'text': 'x'})
check(r['code'] == 'notes_bad_path', 'refuses a non-.md write')
r = call({'op': 'read', 'root': root, 'rel': 'nope.md'})
check(r['code'] == 'notes_missing', 'missing note is notes_missing')
r = call({'op': 'list', 'root': os.path.join(root, 'nope')})
check(r['code'] == 'notes_bad_root', 'missing root is notes_bad_root')
r = call({'op': 'stat', 'root': 'file://' + root + '/'})
check(r['t'] == 'stat' and r['root'] == os.path.realpath(root), f'a file:// address names the same folder: {r}')
r = call({'op': 'stat', 'root': '~/' + os.path.relpath(root, os.path.expanduser('~')) if root.startswith(os.path.expanduser('~')) else root})
check(r['t'] == 'stat', f'~ means home: {r}')
import base64
png = base64.b64encode(b'\x89PNG\r\n\x1a\n' + b'\x00' * 16).decode()
r = call({'op': 'writeBinary', 'root': root, 'rel': 'attachments/pic.png', 'base64': png})
check(r['t'] == 'written' and os.path.getsize(os.path.join(root, 'attachments', 'pic.png')) == 24, f'writeBinary stores an attachment: {r}')
r = call({'op': 'writeBinary', 'root': root, 'rel': 'attachments/pic.png', 'base64': png})
check(r['code'] == 'notes_exists', 'writeBinary never overwrites')
# Speech: a stand-in `lm` that answers what the test writes, so no model runs and nobody's voice is used.
hear_dir = tempfile.mkdtemp(prefix='bfb-hear-')
fake_lm = os.path.join(hear_dir, 'lm')
with open(fake_lm, 'w') as fh: fh.write(f"""#!{sys.executable}
import json, os, sys
said = json.load(open({os.path.join(hear_dir, 'says.json')!r}))
open({os.path.join(hear_dir, 'calls')!r}, 'a').write(json.dumps(sys.argv[1:]) + chr(10))
if said.get('old') and '--no-save' in sys.argv: sys.stderr.write('unrecognized arguments: --no-save'); sys.exit(2)
if '-' in sys.argv: open({os.path.join(hear_dir, 'fields')!r}, 'w').write(sys.stdin.read())
print(json.dumps(said['answer'])); sys.exit(0 if said['answer'].get('ok') else 1)
""")
os.chmod(fake_lm, 0o755)
os.environ['BFB_LM_BIN'] = fake_lm
def hears(answer, msg, **more):
    with open(os.path.join(hear_dir, 'says.json'), 'w') as fh: json.dump({'answer': answer, **more}, fh)
    return call(msg)
hear_calls = lambda: [json.loads(l) for l in open(os.path.join(hear_dir, 'calls'))]
spoken = {'op': 'hear', 'base64': base64.b64encode(b'sound').decode(), 'mime': 'audio/webm;codecs=opus'}
r = hears({'ok': True, 'text': ' The kettle has boiled. '}, spoken)
said_in = hear_calls()[-1]
check(r['text'] == 'The kettle has boiled.' and said_in[1].endswith('.webm') and '--no-save' in said_in and not os.path.exists(said_in[1]), f'a recording comes back as words and is not kept: {r} {said_in}')
check(hears({'ok': True, 'text': 'Yes.'}, spoken, old=True)['text'] == 'Yes.', 'an lm from before --no-save still answers')
check(hears({'ok': False, 'error': 'no_speech', 'message': 'nobody'}, spoken)['text'] == '', 'silence is no words, not a fault')
r = hears({'ok': False, 'error': 'model_missing', 'message': 'Get the speech model first.'}, spoken)
check(r['t'] == 'error' and r['message'] == 'Get the speech model first.', f'a failure keeps the words that say what to do: {r}')
r = hears({'ok': True, 'intent': {'kind': 'reminder', 'text': 'call', 'when': 'tomorrow'}}, {'op': 'hearMeant', 'text': 'call tomorrow'})
check((r['to'], r['when']) == ('note', 'tomorrow') and '--no-save' in hear_calls()[-1] and 'call tomorrow' not in str(hear_calls()[-1]) and open(os.path.join(hear_dir, 'fields')).read() == 'call tomorrow', f'a spoken line is sorted by the local model, in no command line and not kept: {r}')
ask_form = {'op': 'hearForm', 'fields': [{'id': 'f0', 'label': 'Town', 'value': 'secret-town'}], 'text': 'Pune'}
r = hears({'ok': True, 'fills': [{'id': 'f0', 'value': 'Pune', 'was': '', 'said': 'Pune'}, 'junk'], 'left': 'and tea'}, ask_form)
check(r['fills'] == [{'id': 'f0', 'value': 'Pune'}] and r['left'] == 'and tea' and json.load(open(os.path.join(hear_dir, 'fields'))) == {'fields': ask_form['fields'], 'text': 'Pune'} and '--no-save' in hear_calls()[-1] and 'Pune' not in str(hear_calls()[-1]), f'a spoken line is matched to fields, with neither in a command line: {r}')
r = hears({'ok': False, 'error': 'model_failed', 'message': 'the local model gave no answer'}, ask_form)
check(r['t'] == 'error' and 'no answer' in r['message'], f'a form that could not be filled says why: {r}')

# Files from the listing go to the Trash under names of their own, and come back.
os.environ['BFB_TRASH_DIR'] = bin_dir = tempfile.mkdtemp(prefix='bfb-trash-')
pile = tempfile.mkdtemp(prefix='bfb-pile-')
for n in ('a.txt', 'b.txt', 'keep.txt', 'dir/in.txt'):
    os.makedirs(os.path.dirname(os.path.join(pile, n)), exist_ok=True)
    with open(os.path.join(pile, n), 'w') as fh: fh.write(n)
with open(os.path.join(pile, 'a.txt.bfb.json'), 'w') as fh: fh.write('{}')
os.symlink(os.path.join(pile, 'keep.txt'), os.path.join(pile, 'link.txt'))
r = call({'op': 'fileTrash', 'root': pile, 'rels': ['a.txt', 'dir', 'dir/in.txt', 'link.txt']})
check(r['t'] == 'fileTrashed' and len(r['moved']) == 3 and sorted(os.listdir(pile)) == ['b.txt', 'keep.txt'] and all(os.path.lexists(m['to']) and m['to'].startswith(bin_dir) for m in r['moved']), f'a file with its comments, a folder and a link go; what the link points at stays: {r}')
with open(os.path.join(pile, 'a.txt'), 'w') as fh: fh.write('newer')
b = call({'op': 'fileUntrash', 'moved': r['moved']})
check(sorted(os.listdir(pile)) == ['a (2).txt', 'a (2).txt.bfb.json', 'a.txt', 'b.txt', 'dir', 'keep.txt', 'link.txt'] and open(os.path.join(pile, 'a.txt')).read() == 'newer' and os.path.islink(os.path.join(pile, 'link.txt')), f'Undo brings them back, beside anything new under the old name: {b} {sorted(os.listdir(pile))}')
with open(os.path.join(bin_dir, 'b.txt'), 'w') as fh: fh.write('older')
r = call({'op': 'fileTrash', 'root': pile, 'rels': ['b.txt', 'keep.txt']})
check(open(os.path.join(bin_dir, 'b.txt')).read() == 'older' and r['moved'][0]['to'] != os.path.join(bin_dir, 'b.txt') and r['moved'][1]['to'] == os.path.join(bin_dir, 'keep.txt'), f'a name already in the Trash is not written over, and a free one is kept: {r}')
call({'op': 'fileUntrash', 'moved': r['moved']})
# Comments picked along with their file, and a folder macOS will not let go.
with open(os.path.join(pile, 'c.txt'), 'w') as fh: fh.write('c')
with open(os.path.join(pile, 'c.txt.bfb.json'), 'w') as fh: fh.write('{"c": 1}')
r = call({'op': 'fileTrash', 'root': pile, 'rels': ['c.txt', 'c.txt.bfb.json', 'b.txt']})
check(r['t'] == 'fileTrashed' and [os.path.basename(m['from']) for m in r['moved']] == ['c.txt', 'b.txt'] and r['left'] == 0, f'a file picked with its comments goes once, and the rest go too: {r}')
with open(os.path.join(pile, 'c.txt.bfb.json'), 'w') as fh: fh.write('{"new": 1}')
os.unlink(r['moved'][1]['to'])
b = call({'op': 'fileUntrash', 'moved': [r['moved'][1], r['moved'][0]]})
check(b['t'] == 'fileBack' and b['left'] == 1 and open(os.path.join(pile, 'c (2).txt.bfb.json')).read() == '{"c": 1}' and open(os.path.join(pile, 'c.txt.bfb.json')).read() == '{"new": 1}', f'Undo brings back what it can, each with its own comments, and says what is left: {b}')
with open(os.path.join(pile, 'b.txt'), 'w') as fh: fh.write('b.txt')
os.makedirs(os.path.join(pile, 'locked/project'))
for n in ('one.txt', 'two.txt'):
    with open(os.path.join(pile, 'locked/project', n), 'w') as fh: fh.write(n)
os.chmod(os.path.join(pile, 'locked'), 0o555)
was = sorted(os.listdir(bin_dir))
r = call({'op': 'fileTrash', 'root': pile, 'rels': ['locked/project']})
check(r['t'] == 'error' and sorted(os.listdir(os.path.join(pile, 'locked/project'))) == ['one.txt', 'two.txt'] and sorted(os.listdir(bin_dir)) == was, f'a move macOS refuses changes nothing: {r}')
os.chmod(os.path.join(pile, 'locked'), 0o755)
for bad in ([], ['../x'], ['nope.txt'], ['.'], ['dir/../..'], [3]):
    r = call({'op': 'fileTrash', 'root': pile, 'rels': bad})
    check(r['t'] == 'error', f'{bad} is refused: {r}')
r = call({'op': 'fileTrash', 'root': pile, 'rels': ['b.txt', 'nope.txt']})
check(r['t'] == 'error' and os.path.exists(os.path.join(pile, 'b.txt')), 'nothing goes when one of them is not there')
home = os.path.expanduser('~')
for top, rel in ((os.path.dirname(home), os.path.basename(home)), ('/', 'Users'), ('/', 'tmp')):
    r = call({'op': 'fileTrash', 'root': top, 'rels': [rel]})
    check(r['t'] == 'error' and os.path.exists(home), f'{rel} in {top} is never deleted: {r}')
r = call({'op': 'fileUntrash', 'moved': [{'from': os.path.join(pile, 'stolen'), 'to': os.path.join(pile, 'keep.txt')}]})
check(r['t'] == 'error' and os.path.exists(os.path.join(pile, 'keep.txt')), f'only something in the Trash is put back: {r}')

# What a person records for a decision page: kept in the page's folder, only in a box the page declares.
import base64 as b64, stat as st
os.environ['BFB_TRASH_DIR'] = tempfile.mkdtemp(prefix='bfb-trash-')
dp = tempfile.mkdtemp(prefix='bfb-dp-')
with open(os.path.join(dp, 'config.json'), 'w') as fh: json.dump({'title': 'P', 'captures': [{'id': 'lines'}, {'id': 'talk'}], 'decisions': [{'id': 'D1'}, {'id': '../up'}]}, fh)
voice = lambda s: b64.b64encode(s).decode()
r = call({'op': 'captures', 'root': dp})
check(r['takes'] == [] and not os.path.exists(os.path.join(dp, 'captures')), f'a page with nothing recorded lists nothing and gets no folder: {r}')
for i, s in enumerate((b'one', b'two')):
    r = call({'op': 'captureSave', 'do': 'add', 'root': dp, 'id': 'lines', 'kind': 'audio', 'base64': voice(s), 'mime': 'audio/webm;codecs=opus', 'mic': 'Desk mic', 'seconds': 1.234, 'line': i, 'prompt': f'Line {i}'})
r = call({'op': 'captureSave', 'do': 'add', 'root': dp, 'id': 'talk', 'kind': 'file', 'base64': voice(b'pdf'), 'mime': 'application/pdf', 'name': '../../Plan.PDF'})
check([t['file'] for t in r['takes']] == ['captures/lines/1.webm', 'captures/lines/2.webm', 'captures/talk/1.pdf'] and r['takes'][0]['seconds'] == 1.23 and r['takes'][1]['prompt'] == 'Line 1', f'each take is a file of its own with its line, length and microphone: {r["takes"]}')
r = call({'op': 'captureSave', 'do': 'add', 'root': dp, 'id': 'lines', 'kind': 'audio', 'base64': voice(b'again'), 'mime': 'audio/webm', 'line': 0, 'replace': 1})
check([(t['id'], t['n']) for t in r['takes']] == [('lines', 2), ('talk', 1), ('lines', 3)] and [f for f in os.listdir(os.environ['BFB_TRASH_DIR']) if f.endswith('-1.webm')], f'a redone take replaces its own line only, and the old one is in the Trash: {r["takes"]}')
r = call({'op': 'captureSave', 'do': 'drop', 'root': dp, 'id': 'lines', 'n': 3})
r = call({'op': 'captureSave', 'do': 'add', 'root': dp, 'id': 'lines', 'kind': 'audio', 'base64': voice(b'four'), 'mime': 'audio/webm'})
check(r['takes'][-1]['n'] == 4, 'a deleted take\'s number is never used again')
r = call({'op': 'captureSave', 'do': 'text', 'root': dp, 'id': 'talk', 'text': 'Names: Ærø'})
kept = json.load(open(os.path.join(dp, 'captures', 'index.json')))
check(r['texts'] == {'talk': 'Names: Ærø'} and kept['texts'] == r['texts'] and len(kept['takes']) == 3, f'typed text sits beside the takes: {r["texts"]}')
mode = lambda p: st.S_IMODE(os.stat(os.path.join(dp, 'captures', p)).st_mode)
check(mode('') == 0o700 and mode('lines/2.webm') == 0o600 and open(os.path.join(dp, 'captures', '.gitignore')).read() == '*\n', 'recordings are private to this user and out of git')
for bad in ({'id': 'other'}, {'id': '../x'}, {'id': 'talk', 'base64': '!!'}, {'id': 'talk', 'base64': ''}, {'id': 'talk', 'kind': 'exe'}):
    r = call({'op': 'captureSave', 'do': 'add', 'root': dp, 'kind': 'file', 'base64': voice(b'x'), 'mime': 'x/y', **bad})
    check(r['t'] == 'error', f'refused: {bad}')
pic = lambda i, kind='image': call({'op': 'captureSave', 'do': 'add', 'root': dp, 'id': i, 'kind': kind, 'base64': voice(b'png'), 'mime': 'image/png'})
check([pic(i)['takes'][-1]['file'] for i in ('note-D1', 'notes-end')] == ['captures/note-D1/1.png', 'captures/notes-end/1.png'], "a card's note and the last note hold a picture")
check([pic(*a).get('code') for a in (('note-D2',), ('note-../up',), ('note-D1', 'file'))] == ['notes_bad_args'] * 3, 'but not for a card the page lacks, a way out, or another kind of file')
check(not os.path.exists(os.path.join(dp, 'captures', 'other')), 'a box the page does not declare gets no folder')
r = call({'op': 'captureSave', 'do': 'text', 'root': dp, 'id': 'talk', 'text': 'Mine', 'was': 'Names'})
check(r.get('code') == 'notes_conflict' and call({'op': 'captures', 'root': dp})['texts']['talk'] == 'Names: Ærø', f'words another tab changed meanwhile are not written over: {r}')
r = call({'op': 'captureSave', 'do': 'text', 'root': dp, 'id': 'talk', 'text': 'Mine', 'was': 'Names: Ærø'})
check(r['texts']['talk'] == 'Mine', 'and are when nothing changed')
r = hears({'ok': True, 'text': 'Four.'}, {'op': 'captureWords', 'root': dp, 'id': 'lines', 'n': max(t['n'] for t in r['takes'] if t['id'] == 'lines')})
check([t.get('words') for t in r['takes'] if t['id'] == 'lines'][-1] == 'Four.' and '--no-save' not in hear_calls()[-1], f'the words of a take are kept beside it: {r["takes"]}')
with open(os.path.join(dp, 'captures', 'index.json'), 'w') as fh: fh.write('{broken')
r = call({'op': 'captureSave', 'do': 'text', 'root': dp, 'id': 'talk', 'text': 'x'})
check(r['t'] == 'error' and open(os.path.join(dp, 'captures', 'index.json')).read() == '{broken', 'a damaged list is reported and left as it is, never replaced by an empty one')

r = call({'op': 'writeBinary', 'root': root, 'rel': 'attachments/x.png', 'base64': '!!'})
check(r['code'] == 'notes_bad_path', 'writeBinary rejects non-base64')

# Editing any text file inside an allowed folder.
eroot = tempfile.mkdtemp(prefix='bfb-edit-')
with open(os.path.join(eroot, 'conf.yaml'), 'w') as fh: fh.write('a: 1\n')
r = call({'op': 'fileRead', 'root': eroot, 'rel': 'conf.yaml'})
check(r['t'] == 'file' and r['text'] == 'a: 1\n', f'fileRead reads any text file: {r}')
w = call({'op': 'fileWrite', 'root': eroot, 'rel': 'conf.yaml', 'text': 'a: 2\n', 'expectMtime': r['mtime']})
check(w['t'] == 'written' and open(os.path.join(eroot, 'conf.yaml')).read() == 'a: 2\n', f'fileWrite saves a .yaml: {w}')
check(open(w['backup']).read() == 'a: 1\n', 'fileWrite keeps the previous text as a backup')
check(w['backup'].startswith(os.environ['BFB_BACKUP_DIR']), f'the test keeps its backups out of the real backup folder: {w["backup"]}')
two = [call({'op': 'fileWrite', 'root': eroot, 'rel': 'conf.yaml', 'text': f'a: {t}\n', 'expectMtime': call({'op': 'fileRead', 'root': eroot, 'rel': 'conf.yaml'})['mtime']})['backup'] for t in (21, 22, 2)]
check(len(set(two)) == 3 and open(two[0]).read() == 'a: 2\n' and open(two[1]).read() == 'a: 21\n', f'saves in one second keep a backup each: {two}')
for b in two: os.remove(b)
os.remove(w['backup'])
w2 = call({'op': 'fileWrite', 'root': eroot, 'rel': 'conf.yaml', 'text': 'a: 3\n', 'expectMtime': r['mtime'] - 5000})
check(w2['code'] == 'notes_conflict' and open(os.path.join(eroot, 'conf.yaml')).read() == 'a: 2\n', 'fileWrite refuses a stale mtime')
outside = tempfile.mkdtemp(prefix='bfb-out-')
with open(os.path.join(outside, 'x.txt'), 'w') as fh: fh.write('x')
os.symlink(os.path.join(outside, 'x.txt'), os.path.join(eroot, 'link.txt'))
check(call({'op': 'fileRead', 'root': eroot, 'rel': 'link.txt'})['code'] == 'notes_bad_path', 'a symlink out of the allowed folder is refused')
check(call({'op': 'fileRead', 'root': eroot, 'rel': '../x.txt'})['code'] == 'notes_bad_path', 'a path out of the allowed folder is refused')
with open(os.path.join(eroot, 'b.bin'), 'wb') as fh: fh.write(b'\0\1\2')
rb = call({'op': 'fileRead', 'root': eroot, 'rel': 'b.bin'})
check(call({'op': 'fileWrite', 'root': eroot, 'rel': 'b.bin', 'text': 'x', 'expectMtime': rb['mtime']})['code'] == 'notes_bad_path', 'a binary file is not overwritten')

s = call({'op': 'search', 'root': yroot, 'query': 'BODY'})
check(s['t'] == 'search' and [h['rel'] for h in s['hits']] == ['y.md'] and s['hits'][0]['line'] == 'body', f'search finds a word in a note body, any case: {s}')
check(call({'op': 'search', 'root': yroot, 'query': 'body nowhere'})['hits'] == [], 'search needs every word')

r = call({'op': 'zap', 'root': root})
check(r['code'] == 'notes_bad_op', 'unknown op')

# Versions come from git when the folder is a repository; a plain folder has none.
r = call({'op': 'history', 'root': root, 'rel': 'today.md'})
check(r['t'] == 'history' and r['versions'] == [] and r['repo'] is False, f'a plain folder has no versions: {r}')
repo = tempfile.mkdtemp(prefix='bfb-notes-git-')
def git(*a): subprocess.run(['git', '-C', repo] + list(a), check=True, capture_output=True)
git('init', '-q'); git('config', 'user.email', 't@t'); git('config', 'user.name', 't')
with open(os.path.join(repo, 'plan.md'), 'w') as fh: fh.write('first\n')
git('add', '-A'); git('commit', '-q', '-m', 'save')
with open(os.path.join(repo, 'plan.md'), 'w') as fh: fh.write('second\n')
git('add', '-A'); git('commit', '-q', '-m', 'merge: both sides kept')
r = call({'op': 'history', 'root': repo, 'rel': 'plan.md'})
check(r['t'] == 'history' and [v['reason'] for v in r['versions']] == ['merge: both sides kept', 'save'],
      f'history lists versions newest first: {r}')
r2 = call({'op': 'version', 'root': repo, 'rel': 'plan.md', 'sha': r['versions'][1]['sha']})
check(r2['t'] == 'version' and r2['text'] == 'first\n', f'an old version reads back: {r2}')
r2 = call({'op': 'version', 'root': repo, 'rel': 'plan.md', 'sha': 'nope'})
check(r2['code'] == 'notes_missing', 'a version that is not there is notes_missing')
r2 = call({'op': 'version', 'root': repo, 'rel': 'plan.md', 'sha': 'HEAD; rm -rf x'})
check(r2['code'] == 'notes_bad_path', 'a version name that is not a hash is refused')
check(r.get('repo') is True, f'history says the folder is a repository: {r}')
git('mv', 'plan.md', 'renamed-plan.md')
git('commit', '-q', '-m', 'rename')
r3 = call({'op': 'history', 'root': repo, 'rel': 'renamed-plan.md'})
check([v['reason'] for v in r3['versions']][-2:] == ['merge: both sides kept', 'save'], f'history follows a rename: {r3}')
r4 = call({'op': 'version', 'root': repo, 'rel': 'renamed-plan.md', 'sha': r3['versions'][-1]['sha']})
check(r4['t'] == 'version' and r4['text'] == 'first\n', f'a version from before a rename reads back: {r4}')
# A notes folder can be a subfolder of a larger repository, as notes/ is in mnt-sync.
os.makedirs(os.path.join(repo, 'notes'))
with open(os.path.join(repo, 'notes', 'inner.md'), 'w') as f: f.write('one\n')
git('add', '-A'); git('commit', '-q', '-m', 'inner one')
with open(os.path.join(repo, 'notes', 'inner.md'), 'w') as f: f.write('two\n')
git('add', '-A'); git('commit', '-q', '-m', 'inner two')
sub = os.path.join(repo, 'notes')
r5 = call({'op': 'history', 'root': sub, 'rel': 'inner.md'})
check(r5.get('repo') is True and [v['reason'] for v in r5['versions']] == ['inner two', 'inner one'], f'a folder inside a repository has versions: {r5}')
r6 = call({'op': 'version', 'root': sub, 'rel': 'inner.md', 'sha': r5['versions'][1]['sha']})
check(r6.get('text') == 'one\n', f'an old version reads back from a folder inside a repository: {r6}')
link = os.path.join(tempfile.mkdtemp(prefix='bfb-notes-link-'), 'Notes')
os.symlink(sub, link)
r5b = call({'op': 'history', 'root': link, 'rel': 'inner.md'})
check(r5b.get('repo') is True and len(r5b['versions']) == 2, f'a notes folder reached through a link has versions: {r5b}')
r5c = call({'op': 'write', 'root': link, 'rel': 'via-link.md', 'text': 'x\n'})
check(r5c.get('t') == 'written' and os.path.isfile(os.path.join(sub, 'via-link.md')), f'a note saves through a link to the folder: {r5c}')
os.remove(os.path.join(sub, 'via-link.md'))
git('mv', 'notes/inner.md', 'notes/moved.md')
git('commit', '-q', '-m', 'inner rename')
r7 = call({'op': 'history', 'root': sub, 'rel': 'moved.md'})
r8 = call({'op': 'version', 'root': sub, 'rel': 'moved.md', 'sha': r7['versions'][-1]['sha']})
check(r8.get('text') == 'one\n', f'a version from before a rename reads back inside a repository: {r8}')

with open(os.path.join(root, 'ordered.md'), 'w') as fh: fh.write('---\ntitle: "Ordered"\ncreated: 2026-10-11T08:00:00Z\npos: i\n---\nbody\n')
for raw in ('no', '1e5', 'null'):
    with open(os.path.join(root, 'raw.md'), 'w') as fh: fh.write(f'---\ntitle: "Raw"\npos: {raw}\n---\nbody\n')
    r = call({'op': 'list', 'root': root})
    check(next(n for n in r['notes'] if n['rel'] == 'raw.md')['pos'] == raw, f'pos: {raw} reads back as that exact string')
o = next(n for n in r['notes'] if n['rel'] == 'ordered.md')
check(o['pos'] == 'i' and o['created'] == 1791705600000, f'list carries pos and created in epoch ms: {o}')
p = next(n for n in r['notes'] if n['rel'] == 'fm.md')
check(p['pos'] == '' and p['created'] is not None, 'a note with no pos reports an empty one and still its created time')

# The folder chooser: the system dialog is faked, the framing and the cancel path are real.
import importlib.util
from unittest import mock
spec = importlib.util.spec_from_file_location('notes_host', HOST)
nh = importlib.util.module_from_spec(spec); spec.loader.exec_module(nh)
with mock.patch.object(nh, 'run_picker', return_value='/Users/me/Notes'):
    check(nh.handle({'op': 'pick'}) == {'t': 'picked', 'root': '/Users/me/Notes'}, 'pick answers with the chosen folder and needs no root')
with mock.patch.object(nh.subprocess, 'run', return_value=mock.Mock(returncode=1, stdout='', stderr='execution error: User canceled. (-128)')) as run:
    check(nh.run_picker(None) == '', 'cancelling the chooser gives an empty root, not an error')
with mock.patch.object(nh.subprocess, 'run', return_value=mock.Mock(returncode=0, stdout='/Users/me/Notes/\n', stderr='')) as run:
    check(nh.run_picker(root) == '/Users/me/Notes' and any(root in a for a in run.call_args[0][0]), 'a picked folder loses its trailing slash and the chooser opens on the current folder')
with mock.patch.object(nh.subprocess, 'run', return_value=mock.Mock(returncode=1, stdout='', stderr='boom')):
    try: nh.run_picker(None); check(False, 'a failed chooser raises')
    except nh.NotesError as e: check(e.code == 'notes_io', 'a failed chooser is notes_io')

r = call({'op': 'home'})
check(r == {'t': 'home', 'home': os.path.expanduser('~')}, f'home reports the account folder and needs no root: {r}')

# Saving an edited file keeps what the editor cannot see: line endings, the
# executable bit. Files a save would damage are refused before editing starts.
ed = tempfile.mkdtemp(prefix='bfb-edit-')
def put(name, data, mode=0o644):
    p = os.path.join(ed, name)
    with open(p, 'wb') as fh: fh.write(data)
    os.chmod(p, mode)
    return p
def save(name, text):
    r = nh.handle({'op': 'fileRead', 'root': ed, 'rel': name})
    return nh.handle({'op': 'fileWrite', 'root': ed, 'rel': name, 'text': text, 'expectMtime': r['mtime']})
with mock.patch.object(nh, 'BACKUP_DIR', os.path.join(ed, '.backups')):
    p = put('crlf.txt', b'one\r\ntwo\r\n')
    r = nh.handle({'op': 'fileRead', 'root': ed, 'rel': 'crlf.txt'})
    check(r['text'] == 'one\ntwo\n', f'a CRLF file reaches the editor with plain newlines: {r["text"]!r}')
    save('crlf.txt', 'one\ntwo\nthree\n')
    check(open(p, 'rb').read() == b'one\r\ntwo\r\nthree\r\n', f'a CRLF file is saved with CRLF: {open(p, "rb").read()!r}')
    p = put('lf.txt', b'a\nb\n')
    save('lf.txt', 'a\nb\nc\n')
    check(open(p, 'rb').read() == b'a\nb\nc\n', 'an LF file stays LF')
    p = put('run.sh', b'echo hi\n', 0o755)
    save('run.sh', 'echo bye\n')
    check(os.stat(p).st_mode & 0o777 == 0o755, f'an executable script stays executable: {oct(os.stat(p).st_mode & 0o777)}')
    put('bad.txt', b'hi\xff\xfe (\n')
    r = call({'op': 'fileRead', 'root': ed, 'rel': 'bad.txt'})
    check(r['t'] == 'error' and 'UTF-8' in r['message'], f'a file that is not UTF-8 is refused before editing: {r}')
    p = put('ro.md', b'# ro\n', 0o444)
    r = call({'op': 'fileRead', 'root': ed, 'rel': 'ro.md'})
    check(r['t'] == 'error' and 'read-only' in r['message'] and os.stat(p).st_mode & 0o777 == 0o444, f'a read-only file is refused and keeps its mode: {r}')

# A large file comes back in slices that each fit Chrome's 1 MB reply limit,
# and the slices join back into the exact text, emoji and all.
def read_all(name):
    parts, offset, frames = [], 0, []
    while offset is not None:
        r = nh.handle({'op': 'fileRead', 'root': ed, 'rel': name, 'offset': offset})
        frames.append(len(json.dumps(r, ensure_ascii=False).encode('utf-8')))   # as write_msg writes it
        parts.append(r['text']); offset = r['next']
    return ''.join(parts), frames
for name, text in [('big-ascii.txt', 'const value = compute(1, "row");\n' * 100_000),
                   ('big-emoji.md', ('note 😀 ü ' * 40 + '\n') * 8_000)]:
    put(name, text.encode('utf-8'))
    got, frames = read_all(name)
    check(got == text and len(frames) > 1 and max(frames) < 1024 * 1024,
          f'{name} ({len(text.encode())} bytes) reads back exactly in {len(frames)} slices, largest {max(frames)} bytes')
put('small.txt', b'tiny\n')
r = nh.handle({'op': 'fileRead', 'root': ed, 'rel': 'small.txt', 'offset': 0})
check(r['text'] == 'tiny\n' and r['next'] is None, 'a small file comes back whole with no next slice')
old = nh.handle({'op': 'fileRead', 'root': ed, 'rel': 'big-ascii.txt'})
check(len(old['text']) == 3_300_000 and 'next' not in old, 'a read with no offset (an older client) gets the whole file, never a slice')
s = nh.handle({'op': 'fileStat', 'root': ed, 'rel': 'small.txt'})
check(s['t'] == 'fstat' and s['size'] == 5 and s['mtime'] == r['mtime'], f'fileStat reports size and the same mtime as a read: {s}')
with mock.patch.object(nh, 'FILE_MAX', 100):
    try: nh.handle({'op': 'fileRead', 'root': ed, 'rel': 'big-ascii.txt'}); check(False, 'a file over the cap is refused')
    except nh.NotesError as e: check('20 MB' in str(e), f'a file over the cap is refused: {e}')

# Comments through the host: read and write as the owner, the document never
# written, paths kept inside the allowed folder, and rename and delete carry
# a note's comments along.
os.environ['BFB_DOCS_HOME'] = tempfile.mkdtemp(prefix='bfb-docs-state-')
cd = tempfile.mkdtemp(prefix='bfb-comments-')
doc = os.path.join(cd, 'plan.md')
with open(doc, 'w') as fh: fh.write('# Plan\n\nShip on Friday after the smoke run.\n')
before = (open(doc, 'rb').read(), os.stat(doc).st_mtime_ns)
r = call({'op': 'commentsRead', 'root': cd, 'rel': 'plan.md'})
check(r['t'] == 'comments' and r['threads'] == [], f'commentsRead on a file with no comments is an empty list: {r.get("threads")}')
at = open(doc).read().index('Friday')
r = call({'op': 'commentsWrite', 'root': cd, 'rel': 'plan.md', 'ops': [{'op': 'new', 'start': at, 'end': at + 6, 'text': 'Thursday? #schedule'}]})
check(r['t'] == 'comments' and len(r['threads']) == 1 and r['threads'][0]['comments'][0]['author']['kind'] == 'human' and r['threads'][0]['tags'] == ['schedule'],
      f'commentsWrite makes a thread as the owner: {r.get("threads", [{}])[0].get("comments") if r.get("threads") else r}')
tid = r['threads'][0]['id']
r = call({'op': 'commentsWrite', 'root': cd, 'rel': 'plan.md', 'ops': [{'op': 'reply', 'thread': tid, 'text': 'ok'}, {'op': 'done', 'thread': tid}]})
check(len(r['threads'][0]['comments']) == 2 and r['threads'][0]['status'] == 'done' and r['threads'][0]['place']['state'] == 'anchored', 'several operations apply in one write, and each thread says where it sits')
check((open(doc, 'rb').read(), os.stat(doc).st_mtime_ns) == before, 'the document is untouched by comment writes')
r = call({'op': 'commentsWrite', 'root': cd, 'rel': 'plan.md', 'ops': [{'op': 'reply', 'thread': 't-nope', 'text': 'x'}]})
check(r['t'] == 'error' and r['code'] == 'docs_missing_thread', f'a reply to a thread that is not there says so: {r}')
r = call({'op': 'commentsWrite', 'root': cd, 'rel': 'plan.md', 'ops': [{'op': 'new', 'start': 0, 'end': 99999, 'text': 'x'}]})
check(r['t'] == 'error' and r['code'] == 'notes_bad_op', f'a span outside the document is refused: {r}')
check(call({'op': 'commentsRead', 'root': cd, 'rel': '../plan.md'})['code'] == 'notes_bad_path', 'a path out of the allowed folder is refused')
r = call({'op': 'docsIndex'})
check(r['t'] == 'docsIndex' and any(d['doc'] == os.path.realpath(doc) and d['done'] == 1 for d in r['docs']), 'docsIndex lists the document with its counts')
r = call({'op': 'commentsSearch', 'query': 'thursday'})
check(r['t'] == 'commentsSearch' and any(h['doc'] == os.path.realpath(doc) and 'Thursday' in h['line'] for h in r['hits']), f'commentsSearch finds a thread by its words: {r["hits"][:1]}')
check(call({'op': 'commentsSearch', 'query': 'thursday zzzznomatch'})['hits'] == [] and call({'op': 'commentsSearch', 'query': ''})['hits'] == [], 'commentsSearch needs every word, and an empty query finds nothing')
nh.handle({'op': 'rename', 'root': cd, 'rel': 'plan.md', 'to': 'later.md'})
check(os.path.exists(os.path.join(cd, 'later.md.bfb.json')) and not os.path.exists(doc + '.bfb.json'), 'renaming a note moves its comments with it')
r = nh.handle({'op': 'delete', 'root': cd, 'rel': 'later.md'})
check(os.path.exists(os.path.join(cd, r['trashed'] + '.bfb.json')), 'deleting a note moves its comments into .trash beside it')

# The page counts an emoji as two units and Python as one. A comment after
# emoji lands on the words selected, and the page gets back offsets it can
# slice its own string with.
emo = os.path.join(cd, 'emoji.md')
text = '| id | state | default |\n| `A` | 🔴 🗣 🧪 | stays open |\n| `B` | 🟢 💭 | not sent |\n'
with open(emo, 'w') as fh: fh.write(text)
def u16(i): return len(text[:i].encode('utf-16-le')) // 2
at = text.index('not sent')
r = call({'op': 'commentsWrite', 'root': cd, 'rel': 'emoji.md', 'ops': [{'op': 'new', 'start': u16(at), 'end': u16(at) + 8, 'text': 'x'}]})
st = json.load(open(emo + '.bfb.json'))['comments']['threads'][0]['anchor']
check(st['exact'] == 'not sent', f'a comment after emoji anchors to the selected words: {st["exact"]!r}')
pl = r['threads'][0]['place']
page = text.encode('utf-16-le')
check(page[pl['offset'] * 2:(pl['offset'] + pl['length']) * 2].decode('utf-16-le') == 'not sent', f'the page gets UTF-16 offsets back: {pl}')
r = call({'op': 'commentsRead', 'root': cd, 'rel': 'emoji.md'})
pl = r['threads'][0]['place']
check(page[pl['offset'] * 2:(pl['offset'] + pl['length']) * 2].decode('utf-16-le') == 'not sent', f'reading back gives the same UTF-16 place: {pl}')

# Decision pages: the host only relays to gcc's command, here a stub that
# echoes what it was given and plays a conflict and a failed wake.
stub_dir = tempfile.mkdtemp(prefix='bfb-dp-')
stub = os.path.join(stub_dir, 'decision-page.sh')
with open(stub, 'w') as fh:
    fh.write('''#!/usr/bin/env python3
import json, sys
verb, slug, rest = sys.argv[1], sys.argv[2], sys.argv[3:]
got = sys.stdin.read()
if verb == 'compose':
    print('hdr:\\nD1' + json.loads(got)['d']['D1']); sys.exit(0)
if verb == 'submit' and slug == 'taken':
    print(json.dumps({'error': 'already answered', 'answered': True, 'existing': 'old'})); sys.exit(3)
if verb == 'submit' and slug == 'down':
    sys.stderr.write('decision-page submit: the page server is not answering; nothing was written\\n'); sys.exit(4)
if verb == 'parse' and slug == 'gone':
    sys.stderr.write("decision-page parse: no page 'gone'\\n"); sys.exit(1)
print(json.dumps({'verb': verb, 'slug': slug, 'args': rest, 'stdin': got}))
''')
os.chmod(stub, 0o755)
os.environ['BFB_DP_BIN'] = stub
r = call({'op': 'dp', 'verb': 'compose', 'slug': 'my-page', 'payload': {'d': {'D1': 'b'}}})
check(r.get('t') == 'dp' and r['result'] == {'answer': 'hdr:\nD1b'}, f'compose sends the picks as JSON and returns the answer text: {r}')
r = call({'op': 'dp', 'verb': 'submit', 'slug': 'my-page', 'payload': {'answer': 'hdr:\nD1b', 'replace': True}})
check(r.get('result') == {'verb': 'submit', 'slug': 'my-page', 'args': ['--via', 'page', '--replace'], 'stdin': 'hdr:\nD1b'},
      f'submit sends the answer itself, says it came from the page, and asks to replace only when told: {r}')
r = call({'op': 'dp', 'verb': 'submit', 'slug': 'my-page', 'payload': {'answer': 'x', 'replace': 'true'}})
check(r['result']['args'] == ['--via', 'page'], f'replace needs a literal true: {r}')
r = call({'op': 'dp', 'verb': 'parse', 'slug': 'my-page', 'payload': {'answer': 'hdr:\nD1b'}})
check(r['result']['stdin'] == 'hdr:\nD1b' and r['result']['args'] == [], f'parse sends the answer text: {r}')
r = call({'op': 'dp', 'verb': 'submit', 'slug': 'taken', 'payload': {'answer': 'x'}})
check(r.get('t') == 'error' and r['code'] == 'dp_conflict', f'gcc exit 3 is a conflict: {r}')
r = call({'op': 'dp', 'verb': 'submit', 'slug': 'down', 'payload': {'answer': 'x'}})
check(r.get('code') == 'dp_unavailable' and 'nothing was written' in r['message'], f'gcc exit 4 means its server is down and nothing was written: {r}')
r = call({'op': 'dp', 'verb': 'parse', 'slug': 'gone', 'payload': {'answer': 'x'}})
check(r.get('code') == 'dp_failed' and 'no page' in r['message'], f'any other refusal is dp_failed with gcc\'s reason: {r}')
r = call({'op': 'dp', 'verb': 'seen', 'slug': 'my-page'})
check(r.get('t') == 'dp' and r['result']['verb'] == 'seen' and r['result']['stdin'] == '', f'dp seen relays and sends nothing: {r}')
r = call({'op': 'dp', 'verb': 'rm', 'slug': 'my-page'})
check(r.get('code') == 'notes_bad_op', f'a verb outside the four is refused: {r}')
r = call({'op': 'dp', 'verb': 'parse', 'slug': '../etc'})
check(r.get('code') == 'notes_bad_path', f'a slug that is not a page name is refused: {r}')
os.environ['BFB_DP_BIN'] = os.path.join(stub_dir, 'missing.sh')
r = call({'op': 'dp', 'verb': 'compose', 'slug': 'my-page'})
check(r.get('code') == 'dp_unavailable', f'no command installed gives a stable code: {r}')
del os.environ['BFB_DP_BIN']

# The Decisions lens reads gcc's registry: waiting, answered, never answered, seen.
reg = tempfile.mkdtemp(prefix='bfb-dpreg-')
def page(slug, age_days, *dots, cfg=None):
    d = os.path.join(reg, slug); os.makedirs(d)
    with open(os.path.join(d, 'config.json'), 'w') as fh: fh.write(cfg if cfg is not None else json.dumps({'title': slug.upper(), 'origin': {'project': 'p'}, 'decisions': [{'id': 'D1'}], 'sections': [{'id': 's1'}, {'id': 's2'}]}))
    t = time.time() - age_days * 86400
    os.utime(os.path.join(d, 'config.json'), (t, t))
    for dot in dots:
        with open(os.path.join(d, dot), 'w') as fh: fh.write('{}')
page('old-listed', 30)
page('old-quiet', 30)
page('fresh', 1)
page('done', 2, '.answer.json', '.seen.json')
page('broken', 3, cfg='{not json')
page('handled', 3.5, '.cleared')
os.makedirs(os.path.join(reg, 'not-a-page'))
with open(os.path.join(reg, '.pending.txt'), 'w') as fh: fh.write('old-listed\n')
os.environ['BFB_DP_REGISTRY'] = reg
r = call({'op': 'dpPages'})
states = {p['slug']: p['state'] for p in r.get('pages', [])}
check(states == {'old-listed': 'waiting', 'old-quiet': 'never', 'fresh': 'waiting', 'done': 'answered', 'broken': 'broken', 'handled': 'cleared'},
      f'pages are waiting when listed or fresh, answered with an answer, never otherwise: {states}')
check([p['slug'] for p in r['pages']][:4] == ['fresh', 'done', 'broken', 'handled'], f'newest first: {[p["slug"] for p in r["pages"]]}')
fresh = next(p for p in r['pages'] if p['slug'] == 'fresh')
check(fresh['title'] == 'FRESH' and fresh['items'] == 3 and fresh['origin'] == {'project': 'p'} and fresh['seen'] is False, f'a row carries title, item count, origin and seen: {fresh}')
check(next(p for p in r['pages'] if p['slug'] == 'done')['seen'] is True, 'a page with .seen.json reads as seen')
# Whether the asker was told: read from .notify.json on answered pages only.
with open(os.path.join(reg, 'done', '.notify.json'), 'w') as fh: fh.write(json.dumps({'state': 'undelivered'}))
told = {p['slug']: p.get('told') for p in call({'op': 'dpPages'})['pages']}
check(told['done'] == 'undelivered' and told['fresh'] is None, f'an answered page carries whether the agent was told: {told}')

# What agents left for the owner on live goals travels with the pages.
goals = tempfile.mkdtemp(prefix='bfb-goals-')
def goal(gid, status, *tasks):
    with open(os.path.join(goals, gid + '.json'), 'w') as fh: fh.write(json.dumps({'id': gid, 'status': status, 'cwd': '/x/shop', 'outcome': 'Ship ' + gid, 'tasks': list(tasks)}))
gate = lambda i, at, **kw: {'id': i, 'state': 'owner-gate', 'subject': 's', 'updated': at, 'gate': {'text': 'ask ' + i, 'do': 'steps'}, **kw}
ago = lambda d: time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime(time.time() - d * 86400))
goal('live', 'live', gate('1', ago(4)), gate('2', ago(2)), gate('3', ago(1), closed='x'), gate('5', ago(6)), {'id': '4', 'state': 'ready', 'subject': 'not yours'})
goal('over', 'met', gate('1', ago(1)))
with open(os.path.join(goals, 'bad.json'), 'w') as fh: fh.write('{not json')
os.environ['BFB_GOALS_DIR'] = goals
asks = call({'op': 'dpPages'}).get('goals')
check([(a['goal'], a['row'], a['ask']) for a in asks] == [('live', '2', 'ask 2'), ('live', '1', 'ask 1')], f'open owner asks on live goals from the last five days, newest first: {asks}')
os.environ['BFB_GOALS_DIR'] = os.path.join(goals, 'nowhere')
check(call({'op': 'dpPages'}).get('goals') == [], 'no goals folder means no asks, and the pages still list')
del os.environ['BFB_GOALS_DIR']

# Reach comes from gcc's one batched call; only waiting pages carry it.
reach_stub = os.path.join(stub_dir, 'reach.sh')
with open(reach_stub, 'w') as fh:
    fh.write('#!/usr/bin/env python3\nimport json, sys\nassert sys.argv[1:] == ["reach"]\nprint(json.dumps({"old-listed": "hot", "done": "cold", "fresh": "warm"}))\n')
os.chmod(reach_stub, 0o755)
os.environ['BFB_DP_BIN'] = reach_stub
r = call({'op': 'dpPages'})
reach = {p['slug']: p.get('reach') for p in r.get('pages', [])}
check(reach == {'old-listed': 'hot', 'old-quiet': None, 'fresh': 'unknown', 'done': None, 'broken': None, 'handled': None},
      f'waiting pages carry reach, an odd value reads unknown, other pages none: {reach}')
os.environ['BFB_DP_BIN'] = os.path.join(stub_dir, 'missing.sh')
r = call({'op': 'dpPages'})
reach = {p['slug']: p.get('reach') for p in r.get('pages', []) if p['state'] == 'waiting'}
check(reach == {'old-listed': 'unknown', 'fresh': 'unknown'}, f'no command means every waiting page reads unknown: {reach}')
del os.environ['BFB_DP_BIN']

os.environ['BFB_DP_REGISTRY'] = os.path.join(reg, 'nowhere')
r = call({'op': 'dpPages'})
check(r.get('code') == 'dp_unavailable', f'a missing registry gives a stable code: {r}')
del os.environ['BFB_DP_REGISTRY']

# Directions docs for the Home lens: a repo at the root and one inside an org
# folder are found, a linked worktree (its .git a file) and a folder that is
# not a repo are left out.
code = tempfile.mkdtemp(prefix='bfb-code-')
def repo(rel, doc_rel, git_dir=True):
    d = os.path.join(code, rel)
    os.makedirs(os.path.dirname(os.path.join(d, doc_rel)), exist_ok=True)
    if git_dir: os.makedirs(os.path.join(d, '.git'), exist_ok=True)
    else: open(os.path.join(d, '.git'), 'w').write('gitdir: elsewhere\n')
    open(os.path.join(d, doc_rel), 'w').write(f'# {rel}\n')
repo('solo', 'DIRECTIONS.md')
repo('Org/app', 'docs/plan/DIRECTIONS.md')
repo('Org/app-wt', 'docs/plan/DIRECTIONS.md', git_dir=False)
os.makedirs(os.path.join(code, 'loose'))
open(os.path.join(code, 'loose', 'DIRECTIONS.md'), 'w').write('# loose\n')
os.utime(os.path.join(code, 'solo', 'DIRECTIONS.md'), (1, 1))
os.environ['BFB_DIRECTIONS_ROOTS'] = code
r = call({'op': 'directionsDocs'})
got = [(d['repo'], d['text'].strip()) for d in r.get('docs', [])]
check(got == [('app', '# Org/app'), ('solo', '# solo')], f'directions docs: repos found, worktree and non-repo left out, newest first: {got}')
os.environ['BFB_DIRECTIONS_ROOTS'] = os.path.join(code, 'nowhere')
check(call({'op': 'directionsDocs'}).get('docs') == [], 'a missing root lists no directions docs')
del os.environ['BFB_DIRECTIONS_ROOTS']

# Sending a thread to an agent goes out as a request, the kind claude-ipc
# wakes an idle session for, and asks for no reply back to bfb.
open(os.path.join(ed, 'sent.md'), 'w').write('# sent\nthe words\n')
th = {'id': 't-1', 'anchor': {'exact': 'the words', 'line': 2}, 'place': {'line': 2},
      'comments': [{'author': {'kind': 'human'}, 'text': 'look at this'}]}
with mock.patch.object(nh, 'op_comments_read', return_value={'threads': [th]}), \
     mock.patch.object(nh, '_run', return_value=mock.Mock(returncode=0, stdout='', stderr='')) as run:
    r = nh.handle({'op': 'sendThread', 'root': ed, 'rel': 'sent.md', 'thread': 't-1', 'to': 'bfb'})
    argv = run.call_args[0][0]
    kind = argv[argv.index('--kind') + 1] if '--kind' in argv else None
    check(r == {'t': 'sent', 'to': 'bfb', 'thread': 't-1'} and kind == 'request' and '--no-reply-expected' in argv
          and argv[argv.index('--to') + 1] == 'bfb' and 'look at this' in argv[-1],
          f'a sent thread is a request that wakes the agent and wants no reply: {argv[1:-1]}')
    # Chrome runs the host with no session, and claude-ipc refuses a sender it cannot name.
    check('--source' in argv and argv[argv.index('--source') + 1] == 'bfb' and '--from' not in argv, f'the thread names bfb as its source and does not claim to be the owner: {argv[1:-1]}')

# Local tools: only listed names can be started, start waits for the port, and
# a failed pm2 call says why instead of reporting the tool as up.
try:
    nh.handle({'op': 'service', 'name': 'kanban', 'action': 'stop'})
    check(False, 'an unlisted service is refused')
except nh.NotesError as e:
    check('not a local tool' in str(e), f'an unlisted service is refused: {e}')
up = iter([False, False, True])
with mock.patch.object(nh, '_exe', return_value='/opt/homebrew/bin/pm2'), \
     mock.patch.object(nh, '_run', return_value=mock.Mock(returncode=0, stdout='', stderr='')) as run, \
     mock.patch.object(nh, '_listening', side_effect=lambda h, p: next(up, True)), \
     mock.patch.object(nh.time, 'sleep'):
    r = nh.handle({'op': 'service', 'name': 'ghostty-settings', 'action': 'start'})
    check(run.call_args[0][0][1:] == ['start', 'ghostty-settings'] and r['up'] and r['url'] == 'http://127.0.0.1:5124/',
          f'start runs pm2 start and waits for the port: {r}')
with mock.patch.object(nh, '_exe', return_value='/opt/homebrew/bin/pm2'), \
     mock.patch.object(nh, '_run', return_value=mock.Mock(returncode=1, stdout='', stderr='[PM2][ERROR] Process not found')):
    try:
        nh.handle({'op': 'service', 'name': 'ghostty-settings', 'action': 'start'})
        check(False, 'a failed pm2 start is an error')
    except nh.NotesError as e:
        check('Process not found' in str(e), f'a failed pm2 start is an error with the reason: {e}')
with mock.patch.object(nh, '_listening', return_value=False):
    r = nh.handle({'op': 'services'})
    check([s['name'] for s in r['services']] == ['ghostty-settings'] and r['services'][0]['up'] is False,
          f'services lists each local tool and whether it is up: {r}')

# Phone access uses its own port only: it never clears what another app serves on the tailnet.
with mock.patch.object(nh, '_exe', return_value='/bin/tool'), \
     mock.patch.object(nh, '_tailnet_ip', return_value=('100.64.0.9', '')), \
     mock.patch.object(nh, '_run', return_value=mock.Mock(returncode=0, stdout='', stderr='')) as run, \
     mock.patch.object(nh, '_listening', return_value=True):
    r = nh.handle({'op': 'phone', 'action': 'on'})
    ran = [c[0][0] for c in run.call_args_list]
    check(r['on'] and r['url'] == f'http://100.64.0.9:{nh.PHONE_PORT}' and not any('serve' in a for a in ran),
          f'phone access turns on at its own port and leaves other apps alone: {r}')

touch_dir = os.environ['BFB_SVC_TOUCH_DIR']
check(call({'op': 'svc_seen', 'port': None})['t'] == 'svc_seen' and os.listdir(touch_dir) == ['.browser'],
      'with no service tab in front, svc only hears that bfb is running')
check(call({'op': 'svc_seen', 'port': '5124'})['t'] == 'svc_seen' and sorted(os.listdir(touch_dir)) == ['.browser', '5124'],
      'the service tab in front is noted by its port')
for bad in ['../../evil', '70000', '0', 'x']:
    r = call({'op': 'svc_seen', 'port': bad})
    check(r['t'] == 'error' and sorted(os.listdir(touch_dir)) == ['.browser', '5124'], f'a bad port writes nothing: {bad}')

# The Mac's settings are kept for the phone only while its server runs, so a late write cannot outlive phone access.
import socket
os.environ['BFB_PHONE_SEED'] = os.path.join(tempfile.mkdtemp(prefix='bfb-seed-'), 'phone-seed.json')
with socket.socket() as srv:
    srv.bind(('127.0.0.1', 0))
    os.environ['BFB_PHONE_PORT'] = str(srv.getsockname()[1])
    call({'op': 'phoneSeed', 'kv': {'a': '1'}})
    check(not os.path.exists(os.environ['BFB_PHONE_SEED']), 'with phone access off, the settings are not written for it')
    srv.listen()
    call({'op': 'phoneSeed', 'kv': {'a': '1'}})
    with open(os.environ['BFB_PHONE_SEED']) as fh:
        check(json.load(fh)['kv'] == {'a': '1'}, 'with it on, they are')
del os.environ['BFB_PHONE_SEED'], os.environ['BFB_PHONE_PORT']

# The one-writer lock: a note folder inside a repo takes <repo>/.git/mnt-sync.lock for every write.
lockrepo = tempfile.mkdtemp(prefix='bfb-lock-')
subprocess.run(['git', 'init', '-q', lockrepo], check=True)
os.makedirs(os.path.join(lockrepo, 'notes'))
lroot = os.path.join(lockrepo, 'notes')
LOCKPY = os.path.join(os.path.dirname(HOST), 'notes_lock.py')
holder = subprocess.Popen([sys.executable, LOCKPY, lockrepo, '--', 'sleep', '2.5'])
time.sleep(0.6)
os.environ['BFB_LOCK_WAIT'] = '0.3'
r = call({'op': 'write', 'root': lroot, 'rel': 'a.md', 'text': 'x'})
check(r['t'] == 'error' and r['code'] == 'notes_busy', f'a write while another writer holds the lock is notes_busy: {r}')
check(not os.path.exists(os.path.join(lroot, 'a.md')), 'a refused write leaves nothing behind')
r = call({'op': 'read', 'root': lroot, 'rel': 'a.md'})
check(r['code'] == 'notes_missing', 'reads never wait for the lock')
os.environ['BFB_LOCK_WAIT'] = '5'
t0 = time.time()
r = call({'op': 'write', 'root': lroot, 'rel': 'a.md', 'text': 'x'})
check(r['t'] == 'written' and time.time() - t0 > 0.8, f'a write waits for the lock to clear, then lands: {r["t"]} after {time.time() - t0:.1f}s')
holder.wait()
del os.environ['BFB_LOCK_WAIT']
check(not [f for f in os.listdir(lroot) if '.tmp-' in f], 'no temp file is left beside the note')
r = call({'op': 'write', 'root': root, 'rel': 'nolock.md', 'text': 'y'})
check(r['t'] == 'written', 'a folder outside a repo writes with no lock')

# Saved in the folder: .saved/<key>.md files and .meta/tags.json, written in locked batches.
sroot = tempfile.mkdtemp(prefix='bfb-saved-')
r = call({'op': 'savedList', 'root': sroot})
check(r['t'] == 'saved' and r['exists'] is False and r['items'] == [] and r['tags'] is None, f'a folder that never held Saved says so: {r}')
r = call({'op': 'savedSync', 'root': sroot, 'writes': [{'key': '62e5caffb1fb', 'text': '---\ntitle: "Code"\nurl: "file:///x/"\n---\n'}], 'tags': {'work': '#58a6ff'}})
check(r['t'] == 'savedSynced' and r['written'] == ['62e5caffb1fb'], f'savedSync writes a save file: {r}')
check(os.path.isfile(os.path.join(sroot, '.saved', '62e5caffb1fb.md')), 'the file is in .saved')
r = call({'op': 'savedList', 'root': sroot})
check(r['exists'] and [i['key'] for i in r['items']] == ['62e5caffb1fb'] and r['tags'] == {'work': '#58a6ff'}, f'savedList returns files and tag colours: {r["tags"]}')
r = call({'op': 'savedSync', 'root': sroot, 'writes': [{'key': '62e5caffb1fb', 'text': 'changed'}], 'createOnly': True})
check(r['written'] == [] and r['skipped'] == ['62e5caffb1fb'], f'createOnly leaves an existing file alone (the migration is safe to run twice): {r}')
check(open(os.path.join(sroot, '.saved', '62e5caffb1fb.md')).read().startswith('---'), 'the existing file is unchanged')
r = call({'op': 'savedSync', 'root': sroot, 'tags': {'code': '#3fb950'}})
check(json.load(open(os.path.join(sroot, '.meta', 'tags.json'))) == {'code': '#3fb950', 'work': '#58a6ff'}, 'tag colours merge, never replace')
r = call({'op': 'savedSync', 'root': sroot, 'writes': [{'key': '../evil', 'text': 'x'}]})
check(r['t'] == 'error' and r['code'] == 'notes_bad_path', f'a save name that is not an id is refused: {r}')
r = call({'op': 'savedSync', 'root': sroot, 'removes': ['62e5caffb1fb']})
check(r['removed'] == ['62e5caffb1fb'] and not os.path.exists(os.path.join(sroot, '.saved', '62e5caffb1fb.md')), f'a removed save leaves .saved: {r}')
check(any(f.endswith('.saved%2F62e5caffb1fb.md') for f in os.listdir(os.path.join(sroot, '.trash'))), 'and goes to .trash for undo')
r = call({'op': 'list', 'root': sroot})
check(r['notes'] == [], 'saves never show in the note list')

# Sync state: read from <repo>/.git/mnt-sync-state.json, never written here.
r = call({'op': 'syncState', 'root': root})
check(r['t'] == 'syncState' and r['repo'] is False and r['state'] is None, f'a folder in no repository says so: {r}')
r = call({'op': 'syncState', 'root': lroot})
check(r['repo'] is True and r['state'] is None, f'a repo with no state file has no state: {r}')
st = {'at': '2026-11-01T14:00:00Z', 'ok': True, 'problem': None, 'ahead': 0, 'behind': 2, 'clashes': 1, 'cameBack': ['x'], 'lastOk': '2026-11-01T14:00:00Z'}
with open(os.path.join(lockrepo, '.git', 'mnt-sync-state.json'), 'w') as fh: json.dump(st, fh)
r = call({'op': 'syncState', 'root': lroot})
check(r['state'] == st and abs(r['now'] - time.time()) < 5, 'the state file comes back as written, with the host clock beside it')
with open(os.path.join(lockrepo, '.git', 'mnt-sync-state.json'), 'w') as fh: fh.write('{broken')
check(call({'op': 'syncState', 'root': lroot})['state'] == {'unreadable': True}, 'a damaged state file is reported as damaged, not as no file')

# An empty title key lists the note by its first line, not a stamp.
with open(os.path.join(root, 'emptykey.md'), 'w') as fh: fh.write('---\ntitle: ""\n---\nFirst line here\nmore\n')
r = call({'op': 'list', 'root': root})
check(next(n['title'] for n in r['notes'] if n['rel'] == 'emptykey.md') == 'First line here', 'an empty title key lists by the first line of the note')

# Deleting a note sets aside only the pictures nothing else links to; a restore brings them back.
arc = tempfile.mkdtemp(prefix='bfb-notes-attach-')
os.makedirs(os.path.join(arc, 'attachments'))
for f in ('only.png', 'shared.png', 'my pic.png'): open(os.path.join(arc, 'attachments', f), 'wb').write(b'png')
with open(os.path.join(arc, 'a.md'), 'w') as fh: fh.write('---\ntitle: "A"\n---\n![x](attachments/only.png)\n![y](attachments/shared.png)\n![z](attachments/my%20pic.png)\n')
with open(os.path.join(arc, 'b.md'), 'w') as fh: fh.write('see ![y](attachments/shared.png)\n')
r = call({'op': 'delete', 'root': arc, 'rel': 'a.md', 'notes': True})
check(not os.path.exists(os.path.join(arc, 'attachments', 'only.png')) and os.path.exists(os.path.join(arc, '.trash', 'attachments', 'only.png')),
      'deleting a note sets aside a picture only that note linked to')
check(os.path.exists(os.path.join(arc, 'attachments', 'shared.png')), 'but keeps a picture another note links to')
check(os.path.exists(os.path.join(arc, '.trash', 'attachments', 'my pic.png')), 'a percent-encoded link finds its file')
r = call({'op': 'restore', 'root': arc, 'trashed': r['trashed'], 'notes': True})
check(os.path.exists(os.path.join(arc, 'attachments', 'only.png')) and os.path.exists(os.path.join(arc, 'attachments', 'my pic.png')) and not os.path.exists(os.path.join(arc, '.trash', 'attachments', 'only.png')),
      'restoring the note brings its pictures back')

# A different spelling of the same picture's name still counts as a link to it.
enc = tempfile.mkdtemp(prefix='bfb-notes-attach-enc-')
os.makedirs(os.path.join(enc, 'attachments'))
open(os.path.join(enc, 'attachments', 'my,pic.png'), 'wb').write(b'png')
with open(os.path.join(enc, 'a.md'), 'w') as fh: fh.write('![x](attachments/my%2Cpic.png)\n')
with open(os.path.join(enc, 'b.md'), 'w') as fh: fh.write('![y](attachments/my%2cpic.png)\n')
call({'op': 'delete', 'root': enc, 'rel': 'a.md', 'notes': True})
check(os.path.exists(os.path.join(enc, 'attachments', 'my,pic.png')), 'a picture stays when another note links to it with a different percent spelling')

# A link that climbs out of attachments/ never moves a file on restore or delete.
esc = tempfile.mkdtemp(prefix='bfb-notes-attach-esc-')
os.makedirs(os.path.join(esc, 'notes', 'attachments'))
os.makedirs(os.path.join(esc, 'notes', '.trash', 'attachments'))
with open(os.path.join(esc, 'notes', 'victim.md'), 'w') as fh: fh.write('keep me\n')
with open(os.path.join(esc, 'notes', 'bad.md'), 'w') as fh: fh.write('![x](attachments/../../victim.md)\n')
r = call({'op': 'delete', 'root': os.path.join(esc, 'notes'), 'rel': 'bad.md', 'notes': True})
call({'op': 'restore', 'root': os.path.join(esc, 'notes'), 'trashed': r['trashed'], 'notes': True})
check(os.path.exists(os.path.join(esc, 'notes', 'victim.md')) and not os.path.exists(os.path.join(esc, 'victim.md')),
      'restoring a note with a climbing link leaves other files where they are')

# Remove for good: the note leaves .trash for the macOS Trash (here a scratch home).
fake_bin = tempfile.mkdtemp(prefix='bfb-bin-')
os.environ['BFB_TRASH_DIR'] = fake_bin
r = call({'op': 'delete', 'root': arc, 'rel': 'b.md'})
pr = call({'op': 'purge', 'root': arc, 'trashed': r['trashed']})
check(pr['t'] == 'purged' and not os.path.exists(os.path.join(arc, r['trashed'])) and len(os.listdir(fake_bin)) == 1,
      f'purge moves a deleted note to the macOS Trash: {pr}')
check(call({'op': 'purge', 'root': arc, 'trashed': 'a.md'})['t'] == 'error', 'purge only takes what is in .trash')

# Notes deleted somewhere else show in the deleted list, from git, and restore with their pictures.
gr = tempfile.mkdtemp(prefix='bfb-notes-gone-')
def ggit(*a): subprocess.run(['git', '-C', gr] + list(a), check=True, capture_output=True)
ggit('init', '-q'); ggit('config', 'user.email', 't@t'); ggit('config', 'user.name', 't')
os.makedirs(os.path.join(gr, 'attachments'))
open(os.path.join(gr, 'attachments', 'gone.png'), 'wb').write(b'PNGDATA')
with open(os.path.join(gr, 'elsewhere.md'), 'w') as fh: fh.write('---\ntitle: "Gone elsewhere"\n---\n![p](attachments/gone.png)\n')
with open(os.path.join(gr, 'stays.md'), 'w') as fh: fh.write('stays\n')
ggit('add', '-A'); ggit('commit', '-q', '-m', 'add')
ggit('rm', '-q', 'elsewhere.md', 'attachments/gone.png'); ggit('commit', '-q', '-m', 'deleted on the other device')
tl = call({'op': 'trashList', 'root': gr})['notes']
check([n['name'] for n in tl] == ['elsewhere.md'] and tl[0]['title'] == 'Gone elsewhere' and tl[0].get('history') is True,
      f'a note deleted on another device is listed from git history: {tl}')
rr = call({'op': 'restore', 'root': gr, 'trashed': tl[0]['trashed']})
check(rr['t'] == 'restored' and os.path.isfile(os.path.join(gr, 'elsewhere.md')) and open(os.path.join(gr, 'attachments', 'gone.png'), 'rb').read() == b'PNGDATA',
      f'restoring it writes the note and fetches its picture back: {rr}')
check(call({'op': 'trashList', 'root': gr})['notes'] == [], 'once restored it is no longer listed')

# Saves that overlap, and requests that are not what they should be.
def raw_call(msg):
    """Every message the host sends back, as sent."""
    enc = json.dumps(msg).encode('utf-8')
    out = subprocess.run([sys.executable, HOST], input=struct.pack('=I', len(enc)) + enc, capture_output=True, timeout=30).stdout
    got = []
    while out:
        n = struct.unpack('=I', out[:4])[0]
        got.append(out[4:4 + n]); out = out[4 + n:]
    return got
def many(msgs):
    """The same moment for several requests, each in a host of its own."""
    import concurrent.futures
    with concurrent.futures.ThreadPoolExecutor(len(msgs)) as pool: return list(pool.map(call, msgs))
safe = os.path.realpath(tempfile.mkdtemp(prefix='bfb-safe-'))
def safe_file(rel, raw=b'x\n'):
    full = os.path.join(safe, rel)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, 'wb') as fh: fh.write(raw)
    return full
def safe_raw(rel):
    with open(os.path.join(safe, rel), 'rb') as fh: return fh.read()

safe_file('in/both.txt')
mt = call({'op': 'fileStat', 'root': safe, 'rel': 'in/both.txt'})['mtime']
rs = many([{'op': 'fileWrite', 'root': safe if i % 2 else os.path.join(safe, 'in'), 'rel': 'in/both.txt' if i % 2 else 'both.txt', 'text': f'writer {i}\n', 'expectMtime': mt} for i in range(8)])
kinds = sorted(r['t'] if r['t'] != 'error' else r['code'] for r in rs)
check(kinds == ['notes_conflict'] * 7 + ['written'], f'of eight saves from one version, through two folders, one lands and the rest are told: {kinds}')
os.environ['BFB_LOCK_WAIT'] = '0.3'
with NH.files_lock(1):
    r = call({'op': 'fileWrite', 'root': safe, 'rel': 'in/both.txt', 'text': 'meanwhile\n', 'expectMtime': call({'op': 'fileStat', 'root': safe, 'rel': 'in/both.txt'})['mtime']})
del os.environ['BFB_LOCK_WAIT']
check(r.get('code') == 'notes_busy' and safe_raw('in/both.txt') != b'meanwhile\n', f'a save outside any repository waits for the one under way: {r}')
rs = many([{'op': 'fileCreate', 'root': safe, 'rel': 'made.txt', 'text': f'maker {i}\n'} for i in range(6)])
won = [i for i, r in enumerate(rs) if r['t'] == 'written']
check(len(won) == 1 and safe_raw('made.txt') == f'maker {won[0]}\n'.encode() and all(r['code'] == 'notes_exists' for r in rs if r['t'] == 'error'), f'putting back a missing file never replaces one that is there: {won}')

safe_file('n.md', b'# n\r\nbody\r\n')
t = call({'op': 'read', 'root': safe, 'rel': 'n.md'})
call({'op': 'write', 'root': safe, 'rel': 'n.md', 'text': '---\npos: i\n---\n' + t['text'], 'expectMtime': t['mtime']})
check(safe_raw('n.md') == b'---\r\npos: i\r\n---\r\n# n\r\nbody\r\n', 'moving a note in the order keeps its line endings')
safe_file('odd.md', b'caf\xe9\n')
t = call({'op': 'read', 'root': safe, 'rel': 'odd.md'})
r = call({'op': 'write', 'root': safe, 'rel': 'odd.md', 'text': t['text'], 'expectMtime': t['mtime']})
check(r['t'] == 'error' and safe_raw('odd.md') == b'caf\xe9\n', 'a note that is not UTF-8 is never written back changed')

before = safe_raw('n.md'); mt = call({'op': 'fileStat', 'root': safe, 'rel': 'n.md'})['mtime']
for msg in ({'op': 'write'}, {'op': 'write', 'text': 5}, {'op': 'fileWrite', 'expectMtime': mt}, {'op': 'fileWrite', 'text': 'x', 'expectMtime': 'soon'}, {'op': 'writeBinary'}, {'op': 'create', 'text': ['x']}):
    r = call({'root': safe, 'rel': 'n.md', **msg})
    check(r['t'] == 'error' and r['code'] == 'notes_bad_args' and safe_raw('n.md') == before, f'a request with a field missing or mistyped changes nothing: {msg}')
check(call({'op': 'nothing'})['code'] == 'notes_bad_op' and call({'op': 'around', 'path': safe, 'line': 'x'})['code'] == 'notes_bad_args', 'an unknown request and a mistyped number say which they are')

safe_file('icons/a.md', b'---\nbfb-icon: plan\ncolor: red\n---\nx'); safe_file('icons/b.md', b'---\ncolor: red\n---\nx'); safe_file('icons/c.md', b'# bfb-icon: plan'); safe_file('icons/d.txt', b'---\nbfb-icon: plan\n---\n'); safe_file('icons/sub/e.md', b'---\nbfb-icon: plan\n---\n')
check(call({'op': 'docIcons', 'path': os.path.join(safe, 'icons')})['icons'] == {'a.md': 'bfb-icon: plan\ncolor: red'}, 'docIcons gives the picks of one folder only, and leaves out files that picked none')
check(call({'op': 'docIcons', 'path': '/no/such/folder'})['icons'] == {}, 'a folder that is not there has none')

# A page printed to PDF, over stand-ins for Chrome: one that writes the file and stays up, one that never does.
import print_pdf
chrome = os.path.join(safe, 'chrome')
def stand_in(body):
    with open(chrome, 'w') as f: f.write('#!/bin/sh\nfor a in "$@"; do case "$a" in --print-to-pdf=*) out="${a#*=}";; file://*) page="${a#file://}";; esac; done\n' + body)
    os.chmod(chrome, 0o755)
with mock.patch.dict(os.environ, {'BFB_PRINT_CHROME': chrome}), mock.patch.object(print_pdf, 'WAIT_S', 1.5):
    stand_in('{ printf "%%PDF-1.4 "; cat "$page"; printf "\\n%%%%EOF\\n"; } > "$out"\nexec sleep 30\n')
    began = time.monotonic()
    r = NH.op_pdf('<h1>Hi</h1>')
    check(r.get('t') == 'pdf' and base64.b64decode(r['base64']) == b'%PDF-1.4 <h1>Hi</h1>\n%%EOF\n' and time.monotonic() - began < 1.4, f'a page comes back as a PDF as soon as it is whole: {r}')
    stand_in(f'echo $$ > {safe}/chrome.pid\nexec sleep 30\n')
    r = NH.op_pdf('<h1>Hi</h1>')
    left = subprocess.run(['ps', '-p', open(safe + '/chrome.pid').read().strip()], capture_output=True).returncode == 0
    check(r == {'t': 'error', 'code': 'notes_io', 'message': 'Chrome took too long'} and not left, f'a Chrome that hangs is given up on and stopped: {r}')
check(NH.op_pdf(' ').get('code') == 'notes_bad_op' and NH.op_picture(' ').get('code') == 'notes_bad_op', 'an empty page is refused')

# A tall picture is joined from strips. Each strip's rows are written as differences, in each of PNG's five ways.
import page_picture, random, struct, zlib
def _guess(kind, a, b, c):
    p = a + b - c
    near = min((abs(p - a), 0, a), (abs(p - b), 1, b), (abs(p - c), 2, c))[2]
    return (0, a, b, (a + b) >> 1, near)[kind]
def png_of(rows, px, kinds):
    body, above = b'', bytes(len(rows[0]))
    for row, k in zip(rows, kinds):
        body += bytes([k]) + bytes((v - _guess(k, row[i - px] if i >= px else 0, above[i], above[i - px] if i >= px else 0)) & 255 for i, v in enumerate(row))
        above = row
    chunk = lambda kind, data: struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data))
    return b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', len(rows[0]) // px, len(rows), 8, 2 if px == 3 else 6, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(body)) + chunk(b'IEND', b'')
def rows_of(png):
    head, raw = page_picture._read(png)
    px = 3 if head[3] == 2 else 4
    wide, out, above = head[0] * px, [], bytes(head[0] * px)
    for y in range(head[1]):
        k, line, row = raw[y * (wide + 1)], raw[y * (wide + 1) + 1:(y + 1) * (wide + 1)], bytearray()
        for i, v in enumerate(line): row.append((v + _guess(k, row[i - px] if i >= px else 0, above[i], above[i - px] if i >= px else 0)) & 255)
        out.append(bytes(row)); above = row
    return out
rnd = random.Random(7)
for px in (3, 4):
    strips = [[rnd.randbytes(6 * px) for _ in range(3)] for _ in range(5)]
    joined = page_picture.join([png_of(s, px, [k, (k + 1) % 5, (k + 2) % 5]) for k, s in enumerate(strips)])
    check(rows_of(joined) == [r for s in strips for r in s], f'strips join into one picture with every pixel as it was, {px} bytes a pixel')

safe_file('proj/report.html', b'<img src="attachments/chart.png">'); safe_file('proj/attachments/chart.png', b'mine'); safe_file('attachments/chart.png', b'other')
r = call({'op': 'delete', 'root': safe, 'rel': 'proj/report.html'})
check(r['t'] == 'deleted' and safe_raw('attachments/chart.png') == b'other' and safe_raw('proj/attachments/chart.png') == b'mine', 'deleting an ordinary file leaves every picture where it is')

# Two files of one name in a repository: a version is of the file asked about.
vr = tempfile.mkdtemp(prefix='bfb-notes-same-')
def vgit(*a): subprocess.run(['git', '-C', vr, '-c', 'user.email=t@t', '-c', 'user.name=t', *a], check=True, capture_output=True)
vgit('init', '-q'); os.makedirs(os.path.join(vr, 'notes'))
for rel, said in (('plan.md', 'the top one'), ('notes/plan.md', 'the nested one')):
    with open(os.path.join(vr, rel), 'w') as fh: fh.write(said + '\n')
vgit('add', '-A'); vgit('commit', '-q', '-m', 'both')
h = call({'op': 'history', 'root': os.path.join(vr, 'notes'), 'rel': 'plan.md'})['versions']
r = call({'op': 'version', 'root': os.path.join(vr, 'notes'), 'rel': 'plan.md', 'sha': h[0]['sha']})
check(r.get('text') == 'the nested one\n', f'a version is of the note, not of a namesake at the top: {r}')

# A reply over Chrome's 1 MB limit goes out in parts for a page that can join them, and is a plain refusal otherwise.
big = 'long 😀 line\n' * 120_000
safe_file('big.md', big.encode())
frames = raw_call({'op': 'read', 'root': safe, 'rel': 'big.md', 'parts': True})
import base64
joined = json.loads(b''.join(base64.b64decode(json.loads(f)['data']) for f in frames))
check(len(frames) > 1 and max(map(len, frames)) < 1024 * 1024 and joined['text'] == big, f'a large note arrives whole in {len(frames)} messages')
check(json.loads(raw_call({'op': 'read', 'root': safe, 'rel': 'big.md'})[0]).get('code') == 'notes_too_big', 'a caller that cannot join them is told why')

# Listing reads each note once, and counting reads none.
import builtins
opened, real_open = [], builtins.open
def counting(f, *a, **k):
    if str(f).startswith(safe): opened.append(str(f))
    return real_open(f, *a, **k)
builtins.open = counting
try:
    NH.op_stat(safe); counted = len(opened); opened.clear()
    NH.list_notes(safe); listed = [f for f in opened if f.endswith('.md')]
finally: builtins.open = real_open
check(counted == 0 and len(listed) == len(set(listed)) and listed, f'counting notes opens none and listing opens each once: {counted}, {len(listed)}')

# Saved: a file that moved on since the batch was planned stops the batch.
call({'op': 'savedSync', 'root': safe, 'writes': [{'key': 'aaaaaaaaaaaa', 'text': 'one'}]})
first = call({'op': 'savedList', 'root': safe})['items'][0]['stamp']
safe_file('.saved/aaaaaaaaaaaa.md', b'<<<<<<< theirs\n')
long = b'x' * (1024 * 1024)
safe_file('.saved/cccccccccccc.md', long + b' end one')
listed = json.loads(b''.join(base64.b64decode(json.loads(f)['data']) for f in raw_call({'op': 'savedList', 'root': safe, 'parts': True})))
item = [i for i in listed['items'] if i['key'] == 'cccccccccccc'][0]
safe_file('.saved/cccccccccccc.md', long + b' end two')
r = call({'op': 'savedSync', 'root': safe, 'writes': [{'key': 'cccccccccccc', 'text': 'mine'}], 'expect': {'cccccccccccc': item['stamp']}})
check(item['text'].endswith(' end one') and r['changed'] == ['cccccccccccc'], 'a long save is listed whole, and a change at its end counts')
os.remove(os.path.join(safe, '.saved', 'cccccccccccc.md'))
r = call({'op': 'savedSync', 'root': safe, 'writes': [{'key': 'aaaaaaaaaaaa', 'text': 'mine'}, {'key': 'bbbbbbbbbbbb', 'text': 'b'}], 'expect': {'aaaaaaaaaaaa': first, 'bbbbbbbbbbbb': ''}})
check(r['changed'] == ['aaaaaaaaaaaa'] and r['written'] == [] and safe_raw('.saved/aaaaaaaaaaaa.md') == b'<<<<<<< theirs\n', f'a save changed on another device is never written over: {r}')

# A suggestion goes in whole or not at all, at the words shown, after a Windows line ending and an emoji.
os.environ['BFB_DOCS_HOME'] = tempfile.mkdtemp(prefix='bfb-docs-home-')
safe_file('s.md', '😀\r\nz and the rest\r\n'.encode())
r = call({'op': 'commentsWrite', 'root': safe, 'rel': 's.md', 'ops': [{'op': 'new', 'start': 3, 'end': 4, 'text': 'this one', 'cid': 'c-' + 'a' * 32}]})
place = r['threads'][0]['place']
check((place['offset'], place['length']) == (3, 1) and r['threads'][0]['anchor']['exact'] == 'z', f'a comment sits on the words it was made on: {place}')
again = call({'op': 'commentsWrite', 'root': safe, 'rel': 's.md', 'ops': [{'op': 'new', 'start': 3, 'end': 4, 'text': 'this one', 'cid': 'c-' + 'a' * 32}]})
check(len(again['threads']) == 1 and again['threads'][0]['comments'][0]['id'] == 'c-' + 'a' * 32, 'a comment sent twice, its first reply lost, is there once')
import zlib
with open(r['companion'], 'rb') as fh: comp = fh.read()
check(call({'op': 'commentsRead', 'root': safe, 'rel': 's.md'})['stamp'] == f'{len(comp)}:{zlib.crc32(comp)}', 'the reply names the version of the companion it came from')
tid = r['threads'][0]['id']
sg = call({'op': 'commentsWrite', 'root': safe, 'rel': 's.md', 'ops': [{'op': 'suggest', 'thread': tid, 'replace': 'y' * 1001, 'text': 'longer'}]})
c = next((c for t in sg.get('threads', []) for c in t['comments'] if c.get('suggestion')), None)
check(c is not None, f'a long suggestion is kept: {str(sg)[:200]}')
if c:
    mt = call({'op': 'fileStat', 'root': safe, 'rel': 's.md'})['mtime']
    ask = {'op': 'suggestAccept', 'root': safe, 'rel': 's.md', 'thread': tid, 'comment': c['id'], 'start': 3, 'end': 4, 'expectMtime': mt}
    r = call({**ask, 'comment': 'c-missing'})
    check(r['t'] == 'error' and 'y' not in safe_raw('s.md').decode(), 'accepting a suggestion that is not there leaves the document alone')
    r = call(ask)
    state = next(x['suggestion']['state'] for t in r['threads'] for x in t['comments'] if x.get('suggestion'))
    check(state == 'accepted' and safe_raw('s.md').decode() == '😀\r\n' + 'y' * 1001 + ' and the rest\r\n', 'a replacement longer than a quote goes in and is marked accepted, together')
    r = call({**ask, 'expectMtime': r['mtime']})
    check(r['t'] == 'error' and safe_raw('s.md').decode().count('y') == 1001, 'the same suggestion is not taken twice')

# Show on the Pi: a stand-in Pi answers; the token comes from a scratch file; an absent Pi is a sentence, quickly.
import threading, http.server
seen = []
class FakePi(http.server.BaseHTTPRequestHandler):
    mode = 'on'
    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers.get('Content-Length', 0))))
        seen.append((self.path, self.headers.get('X-Csync-Token'), body))
        if FakePi.mode == '401': self.send_response(401); self.end_headers(); return
        if FakePi.mode == '500': self.send_response(500); self.end_headers(); return
        out = json.dumps({'sentToDisplay': FakePi.mode == 'on'}).encode()
        self.send_response(200); self.send_header('Content-Length', str(len(out))); self.end_headers(); self.wfile.write(out)
    def log_message(self, *a): pass
srv = http.server.HTTPServer(('127.0.0.1', 0), FakePi)
threading.Thread(target=srv.serve_forever, daemon=True).start()
tokfile = os.path.join(tempfile.mkdtemp(prefix='bfb-pitok-'), 'mesh.token')
os.environ['BFB_PI_TOKEN_FILE'] = tokfile
os.environ['BFB_PI_BASE'] = f'http://127.0.0.1:{srv.server_port}'
proot = tempfile.mkdtemp(prefix='bfb-notes-pi-')
with open(os.path.join(proot, 'shown.md'), 'w') as fh: fh.write('---\ntitle: "Shown"\n---\n' + ('word ' * 1200) + '\n')
r = call({'op': 'piShow', 'root': proot, 'rel': 'shown.md'})
check(r['t'] == 'pi' and r['ok'] is False and 'no mesh token' in r['message'] and not seen, f'with no token the Pi is not asked: {r}')
with open(tokfile, 'w') as fh: fh.write('s3cret\n')
r = call({'op': 'piShow', 'root': proot, 'rel': 'shown.md'})
check(r == {'t': 'pi', 'ok': True, 'message': 'Showing on the Pi screen.'}, f'the Pi shows it: {r}')
check(seen and seen[0][0] == '/v1/display/show' and seen[0][1] == 's3cret' and seen[0][2]['title'] == 'Shown' and len(seen[0][2]['text']) <= 4000 and not seen[0][2]['text'].endswith(' '),
      f'it posts the title and the words, cut to 4000 after a whole word, with the token header: {len(seen[0][2]["text"])} chars')
check('s3cret' not in json.dumps(r), 'and the token does not come back to the page')
FakePi.mode = 'off'
check(call({'op': 'piShow', 'root': proot, 'rel': 'shown.md'})['message'] == 'Sent. The Pi screen is off.', 'a Pi with its screen off says so')
FakePi.mode = '401'
check(call({'op': 'piShow', 'root': proot, 'rel': 'shown.md'})['message'] == 'The Pi did not accept the mesh token.', 'a refused token is said plainly')
FakePi.mode = '500'
check('said no (500)' in call({'op': 'piShow', 'root': proot, 'rel': 'shown.md'})['message'], 'any other refusal names its code')
srv.shutdown(); srv.server_close()
t0 = time.time()
r = call({'op': 'piShow', 'root': proot, 'rel': 'shown.md'})
check(r['ok'] is False and 'did not answer' in r['message'] and time.time() - t0 < 8, f'a Pi that is off is a sentence, not a hang or an error: {r["message"]} in {time.time() - t0:.1f}s')

# Pull requests a task links, asked of a stand-in for gh that keeps the question and gives one answer.
fakes = tempfile.mkdtemp(prefix='bfb-fakes-')
def fake(name, body):
    path = os.path.join(fakes, name)
    with open(path, 'w') as fh: fh.write('#!/usr/bin/env python3\nimport sys, os\n' + body)
    os.chmod(path, 0o755)
    return path
pr = lambda **o: {'pullRequest': {'state': 'OPEN', 'isDraft': False, 'title': 'T', 'reviewDecision': None, 'author': {'login': 'bot'}, 'reviewRequests': {'nodes': []}, **o}}
answer = {'data': {'viewer': {'login': 'me'}, 'p0': pr(author={'login': 'me'}), 'p1': pr(), 'p2': pr(reviewRequests={'nodes': [{'requestedReviewer': {'login': 'me'}}, {'requestedReviewer': None}]}),
                   'p3': pr(author={'login': 'me'}, isDraft=True), 'p4': pr(author={'login': 'me'}, reviewDecision='CHANGES_REQUESTED'), 'p5': None, 'p6': pr(state='MERGED', author={'login': 'me'})}}
os.environ['BFB_GH_BIN'] = fake('gh', f'open({os.path.join(fakes, "asked")!r}, "w").write(sys.argv[-1])\nprint({json.dumps(answer)!r})\nsys.exit(1)\n')
urls = [f'https://github.com/o/r/pull/{n}' for n in range(7)]
r = call({'op': 'prStates', 'urls': urls + ['https://evil.example/o/r/pull/9', 'https://github.com/o"/r/pull/1', 7]})
got = [r['prs'].get(u, {}).get('waits') for u in urls]
check(got == [True, False, True, False, False, None, False], f'a pull request waits on you when it is open, ready, and yours or asks you: {got}')
check([r['prs'][u]['state'] for u in (urls[3], urls[6])] == ['draft', 'merged'] and len(r['prs']) == 6, f'and the rest say where they stand: {r["prs"]}')
asked = open(os.path.join(fakes, 'asked')).read()
check(asked.count('pullRequest(') == 7 and 'evil' not in asked, 'one question asks for them all, and only GitHub addresses go in it')
os.environ['BFB_GH_BIN'] = os.path.join(fakes, 'not-there')
check(call({'op': 'prStates', 'urls': urls})['prs'] == {}, 'with no gh, nothing is said about them')

# Network disks: a port to knock at, and stand-ins for the programs that list, join and show them.
import socket
door = socket.socket(); door.bind(('127.0.0.1', 0)); door.listen(8)
table = os.path.join(fakes, 'table')
open(table, 'w').write('/dev/disk3s1 on / (apfs, local)\n/dev/disk9 on /Volumes/Backup Two (hfs, local)\n')
os.environ.update(BFB_NET_DISKS=os.path.join(fakes, 'disks.json'), BFB_SMB_PORT=str(door.getsockname()[1]),
    BFB_MOUNT_BIN=fake('mount', f'print(open({table!r}).read(), end="")\n'),
    BFB_SMBUTIL_BIN=fake('smbutil', 'print("Share      Type    Comments\\n-----\\nmedia files    Disk    Films\\nprint$     Disk    Printer Drivers\\nnobody     Disk    Home Directories\\nIPC$       Pipe    IPC")\n'),
    BFB_TAILSCALE_BIN=fake('tailscale', 'import json\nprint(json.dumps({"Self": {"UserID": 1}, "Peer": {"a": {"UserID": 1, "Online": True, "HostName": "box", "TailscaleIPs": ["127.0.0.1"]}, "b": {"UserID": 2, "Online": True, "HostName": "theirs", "TailscaleIPs": ["127.0.0.1"]}, "c": {"UserID": 1, "Online": False, "HostName": "asleep", "TailscaleIPs": ["127.0.0.2"]}}}))\n'),
    BFB_OSASCRIPT_BIN=fake('osascript', f'open({table!r}, "a").write("//me@127.0.0.1/media%20files on /Volumes/media files (smbfs, nodev)\\n")\nopen({os.path.join(fakes, "joined")!r}, "w").write(sys.argv[-1])\n'))
disk = lambda action, **o: call({'op': 'netDisk', 'action': action, **o})
check(disk('devices')['devices'] == [{'device': 'box', 'address': '127.0.0.1'}], 'the devices offered are your own, on, and sharing files')
check(disk('shares', address='127.0.0.1')['shares'] == [{'share': 'media files', 'about': 'Films'}], 'a device names its folders, without the printer and system ones')
for bad in ({'address': '-x', 'shares': ['a']}, {'address': '127.0.0.1', 'shares': ['a"; do shell script "x']}, {'address': '127.0.0.1', 'shares': []}):
    check(disk('add', device='box', **bad).get('code') == 'disk_bad', f'an address or folder that is not one is refused: {bad}')
r = disk('add', device='box', address='127.0.0.1', shares=['media files'])
check([(d['name'], d['state'], d['path']) for d in r['disks']] == [('media files', 'ready', '')], f'an added folder is listed, ready to join: {r["disks"]}')
r = disk('connect', address='127.0.0.1', share='media files')
check(r.get('path') == '/Volumes/media files' and r['disks'][0]['state'] == 'on' and open(os.path.join(fakes, 'joined')).read() == 'mount volume "smb://127.0.0.1/media%20files"', f'joining it gives back where it is: {r}')
door.close()
r = disk('list')
check([d['state'] for d in r['disks']] == ['off'], f'with the device gone it stays listed, as off: {r["disks"]}')
check(disk('connect', address='127.0.0.1', share='media files').get('code') == 'disk_off', 'and joining says the device does not answer')
check(disk('remove', address='127.0.0.1', share='media files')['disks'] == [], 'it can be taken off the list')
import net_disks
check(list(net_disks.mounted()) == ['/', '/Volumes/Backup Two', '/Volumes/media files'], 'the table of joined disks is read whole, spaces and all')

# A look inside archives and at files nobody can read.
import base64, gzip, io, tarfile, zipfile
import file_peek
inside = tempfile.mkdtemp(prefix='bfb-peek-')
at = lambda n: os.path.join(inside, n)
os.environ['BFB_UNMAPPED'] = at('unmapped.json')   # the host runs apart, so this is how it hears
file_peek.STORE = at('unmapped.json')
with zipfile.ZipFile(at('a.docx'), 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('word/document.xml', '<w:p>hello</w:p>' * 400)
    z.writestr('word/media/', '')
    z.writestr('odd [1]*.txt', 'starred')
    z.writestr('big.bin', b'x' * (file_peek.MEMBER + 5))
with tarfile.open(at('b.tar.gz'), 'w:gz') as t:
    for n, body in (('./src/one.py', b'print(1)\n'), ('./src/two[1].py', b'print(2)\n')):
        i = tarfile.TarInfo(n); i.size = len(body); i.mtime = 1700000000
        t.addfile(i, io.BytesIO(body))
with gzip.open(at('c.log.gz'), 'wb') as fh: fh.write(b'one line\n')
open(at('src.txt'), 'w').write('packed by bsdtar')
subprocess.run([file_peek.BSDTAR, '-cf', at('d.7z'), '--format', '7zip', '-C', inside, 'src.txt'], check=True)
open(at('not.zip'), 'w').write('plain words')
look = lambda n: call({'op': 'archive', 'path': at(n), 'parts': True})
take = lambda n, name: call({'op': 'archiveFile', 'path': at(n), 'name': name, 'parts': True})
said = lambda r: base64.b64decode(r['base64'])
r = look('a.docx')
check(r['kind'] == 'zip' and [(e['name'], e['dir']) for e in r['entries']] == [('word/document.xml', False), ('word/media', True), ('odd [1]*.txt', False), ('big.bin', False)] and r['entries'][0]['size'] == 6400 > r['entries'][0]['packed'], f'a Word file lists its parts, with both sizes: {r["entries"][:1]}')
check(said(take('a.docx', 'odd [1]*.txt')) == b'starred', 'one of them reads, whatever is in its name')
r = look('b.tar.gz')
check(r['kind'] == 'tar' and [(e['name'], e['when']) for e in r['entries']] == [('src/one.py', 1700000000), ('src/two[1].py', 1700000000)] and said(take('b.tar.gz', 'src/two[1].py')) == b'print(2)\n', f'so does a pressed tar: {r["entries"]}')
check(look('c.log.gz')['kind'] == 'single' and said(take('c.log.gz', 'c.log')) == b'one line\n', 'a lone .gz is the one file in it')
r = look('d.7z')
check(r['kind'] == 'other' and [e['name'] for e in r['entries']] == ['src.txt'] and said(take('d.7z', 'src.txt')) == b'packed by bsdtar', f'others go through bsdtar: {r["entries"]}')
check(look('not.zip').get('code') == 'notes_bad_path' and take('a.docx', 'nope').get('code') == 'notes_missing' and call({'op': 'archive', 'path': at('gone.zip')}).get('code') == 'notes_missing', 'what is not one, or not there, says so')
r = file_peek.member(at('a.docx'), 'big.bin')   # it leaves the host in pieces, as a large note does above
check(r['cut'] and len(said(r)) == file_peek.MEMBER and r['size'] == file_peek.MEMBER + 5, 'a large file comes cut, with its whole size')
check(said(call({'op': 'fileHead', 'path': at('not.zip')})) == b'plain words', 'any file gives its first bytes')
# Office files to read. The workbook is written by hand, so what Excel leaves out or writes oddly is in it.
import office
X = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
def book(name, sheets, shared=()):
    with zipfile.ZipFile(at(name), 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('xl/workbook.xml', f'<workbook {X}><sheets>' + ''.join(f'<sheet name="{n}" sheetId="{i}" r:id="r{i}"{" state=" + chr(34) + "hidden" + chr(34) if n == "Secret" else ""}/>' for i, (n, _) in enumerate(sheets, 1)) + '</sheets></workbook>')
        z.writestr('xl/_rels/workbook.xml.rels', '<Relationships>' + ''.join(f'<Relationship Id="r{i}" Target="worksheets/sheet{i}.xml"/>' for i in range(1, len(sheets) + 1)) + '</Relationships>')
        z.writestr('xl/styles.xml', f'<styleSheet {X}><numFmts><numFmt numFmtId="170" formatCode="&quot;due&quot; dd\\-mmm\\-yy"/><numFmt numFmtId="171" formatCode="[$$-409]#,##0.00;[Red]-0.00"/></numFmts><cellXfs><xf numFmtId="0"/><xf numFmtId="14"/><xf numFmtId="170"/><xf numFmtId="171"/><xf numFmtId="10"/><xf numFmtId="20"/></cellXfs></styleSheet>')
        z.writestr('xl/sharedStrings.xml', f'<sst {X}>' + ''.join(f'<si>{s}</si>' for s in shared) + '</sst>')
        for i, (_, body) in enumerate(sheets, 1): z.writestr(f'xl/worksheets/sheet{i}.xml', f'<worksheet {X}>{body}</worksheet>')
read = lambda n, sheet=0: call({'op': 'office', 'path': at(n), 'sheet': sheet, 'parts': True})
book('shop.xlsx', [
    ('Stock', '<dimension ref="A1:F4"/><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="inlineStr"><is><t>Due</t></is></c><c r="D1" t="s"><v>1</v></c></row>'
              '<row r="3"><c r="A3"><v>0.30000000000000004</v></c><c r="B3" s="1"><v>46000</v></c><c r="C3" s="2"><v>46000.75</v></c><c r="D3" s="3"><v>1234.5</v></c><c r="E3" s="4"><v>0.125</v></c><c r="F3" s="5"><v>0.5</v></c></row>'
              '<row r="4"><c r="A4" t="b"><v>1</v></c><c r="B4" t="e"><v>#N/A</v></c><c r="C4" t="str"><f>A1</f><v>made</v></c></row><row r="5"><c r="A5"/></row></sheetData>'),
    ('Secret', '<sheetData><row r="1"><c><v>1</v></c></row></sheetData>'), ('Empty', '<sheetData/>'),
], ('<t>Item</t><rPh sb="0" eb="1"><t>reading aid</t></rPh>', '<r><t>two </t></r><r><t>runs</t></r>'))
r = read('shop.xlsx')
check(r['names'] == ['Stock', 'Empty'] and r['kind'] == 'table', f'a workbook names its sheets, not the hidden one: {r.get("names")}')
check(r['rows'][0] == ['Item', 'Due', '', 'two runs'], f'a cell sits in its own column, with its words whole: {r["rows"][0]}')
check(r['rows'][1] == [] and r['rows'][2] == ['0.3', '2025-12-09', '2025-12-09 18:00', '1,234.50', '12.50%', '12:00'], f'numbers read as the sheet shows them, dates as dates, and an empty row stays: {r["rows"][1:3]}')
check(r['rows'][3:] == [['TRUE', '#N/A', 'made']], f'so do yes and no, errors and sums: {r["rows"][3:]}')
check(read('shop.xlsx', 1)['rows'] == [] and read('shop.xlsx', 9)['at'] == 1, 'another sheet opens by its place')
rows = office.ROWS + 40
book('long.xlsx', [('All', f'<dimension ref="A1:A{rows}"/><sheetData>' + ''.join(f'<row r="{i}"><c r="A{i}"><v>{i}</v></c></row>' for i in range(1, rows + 1)) + '</sheetData>')])
r = read('long.xlsx')
check(len(r['rows']) == office.ROWS and r['cut'] and r['total'] == rows, f'a long sheet comes cut, with how many rows it has: {len(r["rows"])} of {r["total"]}')
open(at('saved.xlsx'), 'w').write('a,b\n1,"x, y"\n'); open(at('page.xlsx'), 'w').write('<!doctype html><p>Sign in')
open(at('mark.xlsx'), 'wb').write(b'\x05Alice' + b' ' * 150)
check(read('saved.xlsx')['rows'] == [['a', 'b'], ['1', 'x, y']] and 'web page' in read('page.xlsx')['message'] and 'holds nothing' in read('mark.xlsx')['message'], 'a download only named like a workbook shows its rows, or says what it is')
if os.path.exists(office.QLMANAGE):
    open(at('src.html'), 'w').write('<h1>Beds</h1><p>Turn the compost.</p><p><a href="https://example.com/x">more</a></p>')
    for ext in ('docx', 'rtf'): subprocess.run(['/usr/bin/textutil', '-convert', ext, '-output', at('d.' + ext), at('src.html')], check=True)
    for ext in ('docx', 'rtf'):
        r = read('d.' + ext)
        check(r.get('kind') == 'page' and 'Turn the compost.' in r['html'] and "default-src 'none'" in r['html'] and '<script' not in r['html'], f'a {ext} comes as a page that loads nothing from outside: {str(r)[:120]}')
    page = office.Pictures(inside).page(['<!DOCTYPE html><script>x()</script><body onload="x()"><p>onload=1</p><img src="Attachment1.png"></body>'], 600)
    check('x()' not in page and 'onload=1' in page and 'src=""' in page and 'width:600px' in page and 'overflow:visible' in page, 'what could run is taken out, and a picture that is not there is left empty')
check(read('gone.docx').get('code') == 'notes_missing', 'one that is not there says so')
# A file pasted into the chat keeps its name, and a name cannot lead out of its folder.
os.environ['BFB_CHAT_FILES'] = at('chat')
keep = lambda name, data: call({'op': 'keepFile', 'name': name, 'base64': base64.b64encode(data).decode()})
one, two = keep('a shot.png', b'pic'), keep('../../etc/a shot.png', b'pic2')
check(os.path.basename(one['path']) == 'a shot.png' and open(one['path'], 'rb').read() == b'pic', f'a pasted file is kept under its own name: {one}')
check(all(os.path.dirname(os.path.dirname(x['path'])) == at('chat') for x in (one, two)) and one['path'] != two['path'], f'each in a folder of its own, wherever its name points: {two}')
check('empty' in keep('x', b'').get('message', ''), 'an empty one says so')
open(at('x.zig'), 'w').write('a'); open(at('y.zig'), 'w').write('b')
for n in ('x.zig', 'y.zig', 'x.zig', 'not.zip'): call({'op': 'unmapped', 'path': at(n)})
check(file_peek.unmapped() == {'zig': [at('x.zig'), at('y.zig')], 'zip': [at('not.zip')]}, f'a type opened without a reader is kept once per file, the latest first: {file_peek.unmapped()}')

# Chrome keeps a search's input open until the page is done with it, so a search that ends first must still exit cleanly.
enc = json.dumps({'op': 'find', 'stream': True, 'q': {'terms': [], 'ext': ['zig'], 'roots': [inside]}}).encode()
p = subprocess.Popen([sys.executable, HOST], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
p.stdin.write(struct.pack('=I', len(enc)) + enc); p.stdin.flush()
out, err = p.stdout.read(), p.stderr.read()
check(p.wait(timeout=10) == 0 and b'"t": "end"' in out, f'a finished search exits cleanly while its input is still open: {p.returncode} {err[-200:]}')
p.stdin.close()

print(f'\n{"all checks passed" if not fails else str(fails) + " check(s) failed"}')
sys.exit(1 if fails else 0)
