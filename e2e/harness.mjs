// Browser harness for the extension. Launches Chrome for Testing with the
// unpacked extension loaded, builds a throwaway fixture directory, and hands
// back a page already sitting on that directory's listing.
//
// Chrome for Testing is required: branded Chrome ignores --load-extension.
// Install once with `npx @puppeteer/browsers install chrome@stable`.
import puppeteer from 'puppeteer-core';
import { execFileSync, execSync, spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, rmSync, existsSync, readdirSync, symlinkSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve } from 'node:path';
import { tmpdir, homedir } from 'node:os';

// An unpacked extension's id is the first 32 hex of sha256(path), 0-9a-f → a-p.
function extensionId(dir) {
  return createHash('sha256').update(dir).digest('hex').slice(0, 32)
    .replace(/[0-9a-f]/g, c => String.fromCharCode(97 + parseInt(c, 16)));
}

// Native host manifests live inside the user-data-dir for Chrome for Testing.
// The host always runs through a launcher that keeps bfb-docs state (the
// comments index, last known copies) and file backups inside the profile,
// never the owner's.
// With pickReply, the launcher also answers the system folder chooser with
// that path, since a headless run has no dialog to click.
function installNotesHost(profile, pickReply) {
  const dir = join(profile, 'NativeMessagingHosts');
  mkdirSync(dir, { recursive: true });
  const hostPath = join(profile, 'notes_host_launcher.py');
  // Decision pages: a scratch registry, and a stand-in for gcc's command that
  // logs each call and, for seen, writes .seen.json the first time as gcc does.
  // reach answers from dp-reach.json in the profile, which a walk writes; with
  // no such file it answers {}, and a file holding "fail" makes it exit 1.
  mkdirSync(dpRegistry(profile), { recursive: true });
  const dpStub = join(profile, 'fake_decision_page.py');
  // Finder's sidebar as the notes helper would report it; a walk can rewrite this file to change it.
  const home = homedir();
  writeFileSync(join(profile, 'finder.json'), JSON.stringify({ favourites: ['Downloads', 'Code', 'Desktop', 'Movies'].map(n => ({ path: `${home}/${n}`, label: n })), disks: [{ path: '/Volumes/Backup', label: 'Backup' }] }));
  writeFileSync(dpStub, `#!/usr/bin/env python3
import json, os, sys, time
if sys.argv[1:] == ['reach']:
    p = ${JSON.stringify(join(profile, 'dp-reach.json'))}
    body = open(p).read() if os.path.exists(p) else '{}'
    if body.strip() == 'fail':
        sys.exit(1)
    print(body)
    sys.exit(0)
verb, slug, rest = sys.argv[1], sys.argv[2], sys.argv[3:]
payload = sys.stdin.read()
open(${JSON.stringify(join(profile, 'dp-calls.jsonl'))}, 'a').write(json.dumps({'verb': verb, 'slug': slug, 'args': rest, 'payload': payload}) + '\\n')
page = os.path.join(${JSON.stringify(dpRegistry(profile))}, slug)
if not os.path.isfile(os.path.join(page, 'config.json')):
    sys.stderr.write("decision-page %s: no page '%s'\\n" % (verb, slug)); sys.exit(1)
if verb == 'compose' and os.path.exists(${JSON.stringify(join(profile, 'dp-broken'))}):
    sys.stderr.write('decision-page compose: bun is not installed\\n'); sys.exit(1)
if verb in ('compose', 'parse'):
    # A walk that only looks at pages has every answer ready, so nothing is started for each page.
    ready = ${JSON.stringify(join(profile, 'dp-ready'))}
    if os.path.isdir(ready):
        mine = os.path.join(ready, slug + '.json')
        print('as drafted' if verb == 'compose' else open(mine).read() if os.path.exists(mine) else '{}'); sys.exit(0)
    # gcc's own composer takes this process's place, so ending one ends both. A page
    # that leaves can still abandon it, and the alarm, which outlives the exec, ends it then.
    import signal, tempfile
    f = tempfile.TemporaryFile(dir=${JSON.stringify(profile)}); f.write(payload.encode()); f.seek(0)
    os.dup2(f.fileno(), 0); signal.alarm(20)
    os.execv(${JSON.stringify(BUN)}, [${JSON.stringify(BUN)}, ${JSON.stringify(COMPOSER)}, verb, os.path.join(page, 'config.json')])
if verb == 'submit':
    if os.path.exists(${JSON.stringify(join(profile, 'dp-down'))}):
        sys.stderr.write('decision-page submit: the page server on http://127.0.0.1:5106 is not answering; nothing was written\\n'); sys.exit(4)
    ans = os.path.join(page, '.answer.json')
    if os.path.exists(ans) and '--replace' not in rest:
        print(json.dumps({'error': 'this page is already answered; send replace:true to overwrite it', 'answered': True, 'existing': json.load(open(ans))['answer']})); sys.exit(3)
    via = rest[rest.index('--via') + 1] if '--via' in rest else 'cli'
    json.dump({'answer': payload.rstrip('\\n'), 'submitted_at': int(time.time()), 'via': via}, open(ans, 'w'))
    p = ${JSON.stringify(join(profile, 'dp-notify.json'))}
    state = open(p).read().strip() if os.path.exists(p) else 'requested'
    notify = {'state': state, 'via': [], 'reason': '', 'at': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())}
    json.dump(notify, open(os.path.join(page, '.notify.json'), 'w'))
    print(json.dumps({'ok': True, 'slug': slug, 'routed': None, 'notify': notify})); sys.exit(0)
if verb == 'seen':
    p = os.path.join(page, '.seen.json')
    if not os.path.exists(p):
        open(p, 'w').write(json.dumps({'at': time.time()}))
print(json.dumps({'ok': True}))
`, { mode: 0o755 });
  // Speech: a stand-in for `lm hear` that never loads a model. A walk writes what was "said" into hears (nothing in it
  // means nobody spoke), or a failure into hears-error, and reads each call from hear-calls.jsonl.
  // For a form, hears-form holds {fills: {label: value or option label}, left}; what it was asked is kept in hear-form.json.
  writeFileSync(join(profile, 'fake_hear.py'), `#!/usr/bin/env python3
import json, os, sys
args = sys.argv[1:]
at = lambda n: os.path.join(${JSON.stringify(profile)}, n)
text = lambda n, other: open(at(n)).read() if os.path.exists(at(n)) else other
size = os.path.getsize(args[1]) if args[:1] == ['hear'] and len(args) > 1 and os.path.isfile(args[1]) else 0
open(at('hear-calls.jsonl'), 'a').write(json.dumps({'args': args, 'bytes': size}) + '\\n')
if args[:2] == ['hear', 'intent']:
    print(json.dumps({'ok': True, 'intent': json.loads(text('hears-intent', '{"kind": "none"}'))}))
elif args[:2] == ['hear', 'form'] and '--warm' in args: print(json.dumps({'ok': True}))
elif args[:2] == ['hear', 'form']:
    ask = sys.stdin.read(); open(at('hear-form.json'), 'w').write(ask)
    want = json.loads(text('hears-form', '{"fills": {}, "left": ""}'))
    code = lambda f, v: next((o['value'] for o in f.get('options') or [] if o['label'] == v), v)
    fills = [{'id': f['id'], 'value': [code(f, x) for x in v] if isinstance(v, list) else code(f, v)} for f in json.loads(ask)['fields'] for v in [want['fills'].get(f['label'])] if v is not None]
    print(json.dumps({'ok': True, 'fills': fills, 'left': want.get('left', '')}))
elif args[:1] == ['hear']:
    said, bad = text('hears', 'The kettle has boiled.'), text('hears-error', '')
    if bad: print(json.dumps({'ok': False, 'error': 'model_missing', 'message': bad}))
    elif not said: print(json.dumps({'ok': False, 'error': 'no_speech', 'message': 'no speech'}))
    else: print(json.dumps({'ok': True, 'text': said}))
`, { mode: 0o755 });
  // GitHub, for linked pull requests: a walk writes the answer into gh.json, and with no file nothing is known.
  writeFileSync(join(profile, 'fake_gh.py'), `#!/usr/bin/env python3
import os
p = ${JSON.stringify(join(profile, 'gh.json'))}
print(open(p).read() if os.path.exists(p) else '{}')
`, { mode: 0o755 });
  // Network disks: one device, box.local, that shares media and papers. A walk turns it on by writing the
  // port it listens at into smb-port; joining a folder adds it to the stand-in table of joined disks.
  mkdirSync(join(profile, 'joined', 'media', 'films'), { recursive: true });
  writeFileSync(join(profile, 'fake_disks.py'), `#!/usr/bin/env python3
import json, os, sys, urllib.parse
here, as_ = ${JSON.stringify(profile)}, os.path.basename(sys.argv[0])
table = os.path.join(here, 'mounts')
if as_ == 'mount': print(open(table).read() if os.path.exists(table) else '', end='')
if as_ == 'smbutil': print('Share   Type   Comments\\n-----\\nmedia   Disk   Films\\npapers   Disk\\nIPC$   Pipe   IPC')
if as_ == 'tailscale': print(json.dumps({'Self': {'UserID': 1}, 'Peer': {'a': {'UserID': 1, 'Online': True, 'HostName': 'box', 'TailscaleIPs': ['127.0.0.1']}}}))
if as_ == 'osascript':
    share = urllib.parse.unquote(sys.argv[-1].rstrip('"').rsplit('/', 1)[1])
    if share != 'media': sys.stderr.write('User canceled. (-128)'); sys.exit(1)
    open(table, 'a').write('//me@127.0.0.1/%s on %s/joined/%s (smbfs, nodev)\\n' % (share, here, share))
`, { mode: 0o755 });
  mkdirSync(join(profile, 'disk-bin'), { recursive: true });
  for (const n of ['mount', 'smbutil', 'tailscale', 'osascript']) symlinkSync(join(profile, 'fake_disks.py'), join(profile, 'disk-bin', n));
  writeFileSync(hostPath, `#!/usr/bin/env python3
import importlib.util, os
os.environ['BFB_DP_REGISTRY'] = ${JSON.stringify(dpRegistry(profile))}
os.environ['BFB_DP_BIN'] = ${JSON.stringify(dpStub)}
os.environ['BFB_GOALS_DIR'] = ${JSON.stringify(join(profile, 'goals'))}
os.environ['BFB_DOCS_HOME'] = ${JSON.stringify(docsHome(profile))}
os.environ['BFB_BACKUP_DIR'] = ${JSON.stringify(join(profile, 'backups'))}
os.environ['BFB_TRASH_DIR'] = ${JSON.stringify(join(profile, 'macos-trash'))}
os.environ.setdefault('BFB_PI_TOKEN_FILE', ${JSON.stringify(join(profile, 'pi-mesh.token'))})
os.environ.setdefault('BFB_PI_BASE', 'http://127.0.0.1:9')
os.environ['BFB_DIRECTIONS_ROOTS'] = ${JSON.stringify(join(profile, 'repos'))}
os.environ['BFB_FINDER_PLACES'] = ${JSON.stringify(join(profile, 'finder.json'))}
os.environ['BFB_LM_BIN'] = ${JSON.stringify(join(profile, 'fake_hear.py'))}
os.environ['BFB_GH_BIN'] = ${JSON.stringify(join(profile, 'fake_gh.py'))}
os.environ['BFB_NET_DISKS'] = ${JSON.stringify(join(profile, 'disks.json'))}
for _n in ('mount', 'smbutil', 'tailscale', 'osascript'): os.environ['BFB_%s_BIN' % _n.upper()] = os.path.join(${JSON.stringify(join(profile, 'disk-bin'))}, _n)
_port = ${JSON.stringify(join(profile, 'smb-port'))}
os.environ['BFB_SMB_PORT'] = open(_port).read() if os.path.exists(_port) else '9'
os.environ['BFB_UNMAPPED'] = ${JSON.stringify(join(profile, 'unmapped.json'))}
os.environ['BFB_CHAT_FILES'] = ${JSON.stringify(join(profile, 'chat-files'))}
os.environ['BFB_TERMINAL_ASKS'] = ${JSON.stringify(join(profile, 'terminal-asks.json'))}
os.environ['BFB_PHONE_SEED'] = ${JSON.stringify(join(profile, 'phone-seed.json'))}
# The Mac's own phone server may be running; a walk must not see it.
os.environ.setdefault('BFB_PHONE_PORT', '9')
spec = importlib.util.spec_from_file_location('notes_host', ${JSON.stringify(join(ROOT, 'native', 'notes_host.py'))})
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
# A walk writes seconds into this file to make every file save stall like a slow disk.
_file_write = m.op_file_write
def _stalled_file_write(*args):
    import time
    try:
        with open(${JSON.stringify(join(profile, 'write-stall'))}) as f: time.sleep(float(f.read()))
    except OSError: pass
    return _file_write(*args)
m.op_file_write = _stalled_file_write
${pickReply ? `m.run_picker = lambda start, kind=None: ${JSON.stringify(pickReply)}` : ''}
m.main()
`, { mode: 0o755 });
  writeFileSync(join(dir, 'com.better_file_browser.notes.json'), JSON.stringify({
    name: 'com.better_file_browser.notes',
    description: 'notes host (e2e)',
    path: hostPath,
    type: 'stdio',
    allowed_origins: [`chrome-extension://${extensionId(ROOT)}/`],
  }, null, 2));
}

// With cmdCheck, the launcher host answers only Settings' command check, through
// a wrapper that refuses every other action, so a walk can never open an app or
// run a command on this Mac.
function installCmdCheckHost(profile) {
  const dir = join(profile, 'NativeMessagingHosts');
  mkdirSync(dir, { recursive: true });
  const wrap = join(profile, 'cmd_check_launcher.py');
  writeFileSync(wrap, `#!/usr/bin/env python3
import io, json, runpy, struct, sys
raw = sys.stdin.buffer.read(4)
body = sys.stdin.buffer.read(struct.unpack('=I', raw)[0]) if raw else b''
msg = json.loads(body or b'{}')
if msg.get('action') != 'check_cmd':
    out = json.dumps({'success': False, 'error': 'walks only check commands'}).encode()
    sys.stdout.buffer.write(struct.pack('=I', len(out)) + out); sys.stdout.buffer.flush(); sys.exit(0)
sys.stdin = io.TextIOWrapper(io.BytesIO(raw + body))
runpy.run_path(${JSON.stringify(join(ROOT, 'native', 'ghostty_launcher.py'))}, run_name='__main__')
`, { mode: 0o755 });
  writeFileSync(join(dir, 'com.better_file_browser.ghostty.json'), JSON.stringify({
    name: 'com.better_file_browser.ghostty', description: 'bfb launcher, command check only (test)', path: wrap, type: 'stdio',
    allowed_origins: [`chrome-extension://${extensionId(ROOT)}/`],
  }, null, 2));
}

// With lmStub, the AI host runs as it does for real but over a stand-in `lm`
// that answers at once, so Ask can be walked without models or a cloud call.
// Every call is logged to lm-calls.jsonl in the profile for the walk to read.
function installLlmHost(profile) {
  const dir = join(profile, 'NativeMessagingHosts');
  mkdirSync(dir, { recursive: true });
  const log = join(profile, 'lm-calls.jsonl');
  const fake = join(profile, 'fake_lm.py');
  writeFileSync(fake, `#!/usr/bin/env python3
import json, os, sys
args = sys.argv[1:]
# A file named lm-down in the profile makes the stand-in report its model server down.
down = os.path.exists(${JSON.stringify(join(profile, 'lm-down'))})
stdin = sys.stdin.read() if args[:1] == ['q'] or (args[:1] == ['gemini'] and '--json' in args) else ''
open(${JSON.stringify(log)}, 'a').write(json.dumps({'args': args, 'stdin': stdin[:4000]}) + '\\n')
if args[:2] == ['status', '--json']:
    # lm-slow-status makes the status check take a moment, so a walk can act while it runs.
    if os.path.exists(${JSON.stringify(join(profile, 'lm-slow-status'))}):
        import time; time.sleep(1.5)
    print(json.dumps({'api_version': 1, 'server': 'down' if down else 'up', 'default_model': 'gemma4-e4b-warm', 'warm': not down, 'latency_class': 'down' if down else 'warm'}))
elif args[:2] == ['models', '--json']:
    print(json.dumps({'default': 'gemma4-e4b-warm', 'resident': [], 'available': [],
        'tiers': [{'alias': 'small', 'model': 'gemma4-e4b-warm'}, {'alias': 'big', 'model': 'gemma4:26b'}, {'alias': 'code', 'model': 'qwen3.6:35b-a3b'}],
        'gemini': [{'name': 'gemini-3.8-flash', 'default': False}, {'name': 'gemini-3.5-flash', 'default': True}]}))
elif args[:2] == ['warm', 'on']:
    if down: os.remove(${JSON.stringify(join(profile, 'lm-down'))})
elif args[:1] == ['gemini']:
    asked = ' '.join(args)
    if 'Fail please' in asked:
        print(json.dumps({'ok': False, 'error': 'the file is too large for this model'}))
        sys.exit(0)
    if 'Stream code' in asked:
        import time; time.sleep(3)
    print(json.dumps({'ok': True, 'text': 'Gemini says hello.', 'model': 'gemini-3.5-flash', 'ms': 5}))
elif args[:2] == ['q', 'intents']:
    print('Answer from the document only.')
elif args[:1] == ['q'] and down:
    print(json.dumps({'t': 'error', 'code': 'server_down', 'message': 'ollama is not running'}))
elif args[:1] == ['q']:
    model = args[args.index('-m') + 1] if '-m' in args else 'gemma4-e4b-warm'
    q = args[-1]
    said = ('Seen the chat so far. ' if 'Earlier in this chat' in q else '') + 'Local answer from ' + model + '.'
    if 'Show your thinking' in q:
        said = '<think>\\nWeigh the two points first.\\n</think>\\n\\n- point one\\n- point two'
    # A walk puts the answer it wants into lm-says in the profile.
    if os.path.exists(${JSON.stringify(join(profile, 'lm-says'))}): said = open(${JSON.stringify(join(profile, 'lm-says'))}).read()
    if 'Fail please' in q:
        print(json.dumps({'t': 'error', 'code': 'timeout', 'message': 'took too long'}))
        sys.exit(0)
    if 'Break midway' in q:
        print(json.dumps({'t': 'chunk', 'text': 'Words written before the failure.'}), flush=True)
        print(json.dumps({'t': 'error', 'code': 'timeout', 'message': 'took too long'}))
        sys.exit(0)
    if 'Stream code' in q:
        import time
        for part in ['Here:\\n\\n', '\`\`\`js\\n', 'const a = 1;\\n', 'const b = 2;\\n']:
            print(json.dumps({'t': 'chunk', 'text': part}), flush=True)
            time.sleep(0.6)
        said = '\`\`\`\\n\\nDone.'
    if 'Say nothing' not in q: print(json.dumps({'t': 'chunk', 'text': said}))
    print(json.dumps({'t': 'done', 'model': model, 'ms': 1234, 'truncated': len(stdin) > 16000, 'tokens_in': 1204, 'tokens_out': 388}))
`, { mode: 0o755 });
  const hostPath = join(profile, 'llm_host_launcher.py');
  // A stand-in for `see`, the local vision reader, logged like lm.
  const fakeSee = join(profile, 'fake_see.py');
  writeFileSync(fakeSee, `#!/usr/bin/env python3
import json, sys
args = sys.argv[1:]
open(${JSON.stringify(log)}, 'a').write(json.dumps({'args': ['see', *args], 'stdin': ''}) + '\\n')
print(json.dumps({'ok': True, 'text': 'A screenshot with a blue Save button.', 'model': 'minicpm-v4.6', 'ms': 30}))
`, { mode: 0o755 });
  // A stand-in for `codex exec --json` and the model cache in its home folder,
  // so the GPT lane is walked without a sign-in. A file named codex-fail in the
  // profile makes it report a failed turn.
  // Ollama's model folder, as the host reads it: one tier model and two others installed.
  const ollama = join(profile, 'ollama');
  for (const [name, tag] of [['gemma4-e4b-warm', 'latest'], ['qwen4', '35b-a3b'], ['minicpm-v4.6', 'latest']]) {
    mkdirSync(join(ollama, 'manifests', 'registry.ollama.ai', 'library', name), { recursive: true });
    writeFileSync(join(ollama, 'manifests', 'registry.ollama.ai', 'library', name, tag), '{}');
  }
  const fakeCodex = join(profile, 'fake_codex.py');
  const codexHome = join(profile, 'codex-home');
  mkdirSync(codexHome, { recursive: true });
  writeFileSync(join(codexHome, 'models_cache.json'), JSON.stringify({ models: [
    { slug: 'gpt-6.1-sol', display_name: 'GPT-6.1-Sol', priority: 1, visibility: 'list' },
    { slug: 'gpt-6-astra', display_name: 'GPT-6-Astra', priority: 2, visibility: 'list' },
    { slug: 'gpt-internal', priority: 0, visibility: 'hide' },
  ] }));
  writeFileSync(join(codexHome, 'config.toml'), 'model = "gpt-6-astra"\n');
  writeFileSync(fakeCodex, `#!/usr/bin/env python3
import json, os, sys
args = sys.argv[1:]
stdin = sys.stdin.read()
open(${JSON.stringify(log)}, 'a').write(json.dumps({'args': ['codex', *args], 'stdin': stdin[:4000], 'home': os.environ.get('CODEX_HOME', '')}) + '\\n')
model = args[args.index('-m') + 1] if '-m' in args else '?'
events = [{'type': 'thread.started'}, {'type': 'item.completed', 'item': {'type': 'error', 'message': 'Under-development features enabled'}}]
if os.path.exists(${JSON.stringify(join(profile, 'codex-fail'))}):
    events.append({'type': 'turn.failed', 'error': {'message': 'not signed in'}})
else:
    events += [{'type': 'item.completed', 'item': {'type': 'agent_message', 'text': 'GPT answer from ' + model + '.'}},
               {'type': 'turn.completed', 'usage': {'input_tokens': 900, 'output_tokens': 12}}]
for e in events:
    print(json.dumps(e))
`, { mode: 0o755 });
  writeFileSync(hostPath, `#!/usr/bin/env python3
import os, runpy
# A file named lm-gone in the profile makes the AI host fail to start, as with no toolkit installed.
if os.path.exists(${JSON.stringify(join(profile, 'lm-gone'))}): raise SystemExit(1)
os.environ['BFB_LM_BIN'] = ${JSON.stringify(fake)}
os.environ['BFB_SEE_BIN'] = ${JSON.stringify(fakeSee)}
os.environ['BFB_CODEX_BIN'] = ${JSON.stringify(fakeCodex)}
os.environ['BFB_CODEX_HOME'] = ${JSON.stringify(codexHome)}
os.environ['BFB_AI_CONFIG'] = ${JSON.stringify(join(profile, 'ai.json'))}
os.environ['BFB_OLLAMA_MODELS'] = ${JSON.stringify(join(profile, 'ollama'))}
runpy.run_path(${JSON.stringify(join(ROOT, 'native', 'llm_host.py'))}, run_name='__main__')
`, { mode: 0o755 });
  writeFileSync(join(dir, 'com.better_file_browser.llm.json'), JSON.stringify({
    name: 'com.better_file_browser.llm', description: 'llm host (e2e)', path: hostPath, type: 'stdio',
    allowed_origins: [`chrome-extension://${extensionId(ROOT)}/`],
  }, null, 2));
  return log;
}

export const ROOT = resolve(new URL('..', import.meta.url).pathname);
// gcc's composer runs under bun; the stand-in for its command needs the full path.
export const BUN = ['/opt/homebrew/bin/bun', '/usr/local/bin/bun', join(homedir(), '.bun', 'bin', 'bun')].find(p => existsSync(p)) ?? 'bun';
export const COMPOSER = join(ROOT, 'e2e', 'dp-composer.ts');
// gcc's decision-page registry for one run; the live one is never touched.
const dpRegistry = profile => join(profile, 'decision-pages');
// Where the host and a walk's own bfb-docs calls keep comment state for one run.
const docsHome = profile => join(profile, 'bfb-docs-state');
/** What the phone server is told, so a walk reads none of the owner's notes, pages, goals or pictures. */
export function phoneHome(dir) {
  const at = n => { const d = join(dir, n); mkdirSync(d, { recursive: true }); return d; };
  writeFileSync(join(dir, 'finder.json'), '[]');
  return { HOME: at('home'), BFB_DOCS_HOME: join(dir, 'home'), BFB_DP_REGISTRY: at('pages'), BFB_DP_BIN: '/usr/bin/true', BFB_GOALS_DIR: at('goals'), BFB_DIRECTIONS_ROOTS: at('repos'),
    BFB_BACKUP_DIR: at('backups'), BFB_TRASH_DIR: join(dir, 'bin'), BFB_CHAT_FILES: join(dir, 'chat-files'), BFB_FINDER_PLACES: join(dir, 'finder.json') };
}
export const SHOTS = join(ROOT, 'e2e', 'shots');
mkdirSync(SHOTS, { recursive: true });   // git ignores it, so a fresh copy has none

export function findChrome() {
  if (process.env.BFB_CHROME) return process.env.BFB_CHROME;
  const base = join(homedir(), '.cache', 'puppeteer', 'chrome');
  if (!existsSync(base)) throw new Error('no Chrome for Testing in ~/.cache/puppeteer/chrome');
  const builds = readdirSync(base).filter(d => d.startsWith('mac_arm-')).sort();
  const latest = builds.at(-1);
  if (!latest) throw new Error('no mac_arm Chrome for Testing build cached');
  return join(base, latest, 'chrome-mac-arm64',
    'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing');
}

// A small directory with one file per preview family, plus a nested folder
// so deep search and parent navigation have something to find.
export function makeFixture() {
  const dir = join(tmpdir(), `bfb-fixture-${process.pid}`);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, 'nested', 'deeper'), { recursive: true });
  const files = {
    'readme.md': '---\ntitle: Fixture\ntags: demo\n---\n# Fixture\n\nA **markdown** file with a [link](notes.txt).\n\n- one\n- two\n- [x] done\n- [ ] open\n\n```js\nconst a = 1;\n```\n\n```mermaid\nflowchart LR\n  A[Start] --> B[Finish]\n```\n\n| k | v |\n|---|---|\n| a | 1 |\n',
    'notes.txt': 'plain text\nsecond line\n',
    'data.json': JSON.stringify({ a: 1, b: [1, 2, 3], c: { d: 'e' } }, null, 2),
    'rows.tsv': 'name\tsize\nalpha\t1\nbeta\t22\n',
    'script.sh': '#!/bin/bash\necho "hi"\n',
    'code.py': 'def f(x):\n    return x * 2\n',
    '.hidden': 'secret\n',
    'nested/inner.txt': 'inner\n',
    'nested/deeper/deepest.md': '# deep\n',
  };
  for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), body);
  return dir;
}

export function makeNotesDir() {
  const dir = join(tmpdir(), `bfb-notes-${process.pid}`);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'existing-note.md'), '---\ntitle: Existing note\n---\n\n# Existing note\n\nhello\n');
  return dir;
}

// On macOS a headless Chrome draws no new frames while the display sleeps,
// so a screenshot of a page that has gone still waits forever. Keep the
// display awake for as long as this run lives.
function keepDisplayAwake() {
  if (process.platform !== 'darwin') return;
  try { spawn('caffeinate', ['-u', '-d', '-w', String(process.pid)], { stdio: 'ignore' }).unref(); } catch { /* not fatal */ }
}

// savedFolder: leave Saved syncing with the notes folder. Other walks seed Saved straight into storage,
// which the folder would read over, so they start with Saved kept in the browser (what Undo leaves).
// Puppeteer reads where a thing is, then presses there. On a busy Mac a dialog or
// pane still sliding in has moved on by then, and the press lands beside it, so a
// click waits for its target to stand still first, as a person's would.
function steadyClicks(page) {
  const click = page.click.bind(page);
  page.click = async (selector, options) => {
    await page.evaluate(sel => new Promise(done => {
      const el = document.querySelector(sel), end = Date.now() + 1500;
      let last = '', same = 0;
      const look = () => {
        const r = el?.getBoundingClientRect(), now = r ? [r.x, r.y, r.width, r.height].join() : '';
        same = now === last ? same + 1 : 0;
        last = now;
        if (!el || same >= 2 || Date.now() > end) done(); else setTimeout(look, 16);
      };
      look();
    }), selector).catch(() => null);   // a selector only Puppeteer knows, or a page on its way out
    return click(selector, options);
  };
  return page;
}

export async function launch({ headless = true, pickReply, lmStub = false, savedFolder = false, cmdCheck = false, args = [] } = {}) {
  keepDisplayAwake();
  // BFB_BUILT=1 when the bundles are fresh already, so several walks can run side by side without rebuilding under each other.
  if (!process.env.BFB_BUILT) execSync('npm run -s build', { cwd: ROOT, stdio: 'inherit' });
  const profile = join(tmpdir(), `bfb-profile-${process.pid}`);
  rmSync(profile, { recursive: true, force: true });
  const notesDir = makeNotesDir();

  const browser = await puppeteer.launch({
    executablePath: findChrome(),
    headless,
    ignoreDefaultArgs: ['--disable-extensions'],
    userDataDir: profile,
    args: [
      `--load-extension=${ROOT}`,
      `--disable-extensions-except=${ROOT}`,
      '--allow-file-access-from-files',
      '--no-first-run',
      '--window-size=1400,900',
      ...args,
    ],
    defaultViewport: { width: 1400, height: 900 },
    dumpio: !!process.env.BFB_DUMPIO,
  });

  const newPage = browser.newPage.bind(browser);
  browser.newPage = async (...a) => steadyClicks(await newPage(...a));

  // Settings live in chrome.storage.local, which only extension contexts can
  // reach; the service worker is the one that is always there.
  const swTarget = await browser.waitForTarget(t => t.type() === 'service_worker' && t.url().includes('/background.js'), { timeout: 10_000 });
  const sw = await swTarget.worker();
  store = {
    get: key => sw.evaluate(k => chrome.storage.local.get(k).then(r => r[k] ?? null), key),
    set: (key, value) => sw.evaluate((k, v) => chrome.storage.local.set({ [k]: v }), key, typeof value === 'string' ? value : JSON.stringify(value)),
    remove: key => sw.evaluate(k => chrome.storage.local.remove(k), key),
    json: async (key, fallback) => { const v = await store.get(key); try { return v === null ? fallback : JSON.parse(v); } catch { return fallback; } },
    // Read, change and write back one JSON value, such as the settings object.
    edit: async (key, change, fallback = {}) => { const v = await store.json(key, fallback); const out = change(v) ?? v; await store.set(key, out); return out; },
  };

  // bfb's home folder is a made-up one, so no walk shows or searches the person's own files.
  mkdirSync(join(profile, 'home', 'Desktop'), { recursive: true });
  await store.set('bfb-home-v1', join(profile, 'home'));
  if (!savedFolder) await store.set('bfb-saved-folder-off-v1', '1');

  // A download lands in the throwaway profile, never in the person's Downloads folder.
  const downloads = join(profile, 'downloads');
  mkdirSync(downloads, { recursive: true });
  await (await browser.target().createCDPSession()).send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: downloads });

  const fixture = makeFixture();
  // After launch: a pre-existing profile folder makes Chrome skip loading
  // the unpacked extension; the manifest is only read when a port opens.
  installNotesHost(profile, pickReply);
  const lmLog = lmStub ? installLlmHost(profile) : null;
  if (cmdCheck) installCmdCheckHost(profile);
  const lmCalls = () => { try { return readFileSync(lmLog, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)); } catch { return []; } };

  async function open(dirPath = fixture) {
    const page = await browser.newPage();
    page.on('pageerror', e => console.error('[pageerror]', e.message));
    page.on('console', m => { if (m.type() === 'error') console.error('[console]', m.text()); });
    // A fresh target occasionally detaches mid-navigation on a busy browser; one retry covers it.
    try { await page.goto('file://' + dirPath + '/', { waitUntil: 'load' }); }
    catch (err) {
      if (!/detached/.test(String(err))) throw err;
      await new Promise(r => setTimeout(r, 400));
      await page.goto('file://' + dirPath + '/', { waitUntil: 'load' });
    }
    await page.waitForSelector('#fe', { timeout: 10_000 });
    return page;
  }

  async function close() {
    await browser.close();
    // Nothing a walk started may outlive it.
    try { execFileSync('pkill', ['-f', profile + '/']); } catch { /* nothing was left */ }
    rmSync(profile, { recursive: true, force: true });
    rmSync(fixture, { recursive: true, force: true });
    rmSync(notesDir, { recursive: true, force: true });
  }

  // The AI stand-ins, the settings and the waiting answers, for running the real zbfb beside the browser.
  const askEnv = { BFB_LM_BIN: join(profile, 'fake_lm.py'), BFB_SEE_BIN: join(profile, 'fake_see.py'), BFB_CODEX_BIN: join(profile, 'fake_codex.py'), BFB_CODEX_HOME: join(profile, 'codex-home'), BFB_AI_CONFIG: join(profile, 'ai.json'), BFB_TERMINAL_ASKS: join(profile, 'terminal-asks.json') };
  return { askEnv, browser, fixture, trashDir: join(profile, 'macos-trash'), notesDir, downloads, open, close, store, sw, docsHome: docsHome(profile), lmCalls, writeStall: join(profile, 'write-stall'), lmDown: join(profile, 'lm-down'), lmSays: join(profile, 'lm-says'), aiConfig: join(profile, 'ai.json'), lmGone: join(profile, 'lm-gone'), codexFail: join(profile, 'codex-fail'), reposDir: join(profile, 'repos'), lmSlowStatus: join(profile, 'lm-slow-status'), dpRegistry: dpRegistry(profile), ghSays: join(profile, 'gh.json'), hears: join(profile, 'hears'), hearsError: join(profile, 'hears-error'), hearsIntent: join(profile, 'hears-intent'), hearsForm: join(profile, 'hears-form'), hearForm: join(profile, 'hear-form.json'), hearCalls: join(profile, 'hear-calls.jsonl'), smbPort: join(profile, 'smb-port'), joined: join(profile, 'joined'), goalsDir: join(profile, 'goals'), dpCalls: join(profile, 'dp-calls.jsonl'), dpReach: join(profile, 'dp-reach.json'), dpReady: join(profile, 'dp-ready'), dpDown: join(profile, 'dp-down'), dpBroken: join(profile, 'dp-broken'), dpNotify: join(profile, 'dp-notify.json') };
}

// The extension's settings store for the running browser; set by launch().
export let store = null;

// BFB_THEME=light (or --light) runs the same checks on the light theme;
// screenshots get a -light suffix so both sets sit side by side.
export const THEME = process.env.BFB_THEME === 'light' || process.argv.includes('--light') ? 'light' : 'dark';

export async function applyTheme(page) {
  if (THEME === 'dark') return;
  await store.set('bfb-theme', 'light');
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#fe');
}

export async function shot(page, name) {
  const file = join(SHOTS, `${name}${THEME === 'light' ? '-light' : ''}.png`);
  await page.screenshot({ path: file });
  return file;
}
