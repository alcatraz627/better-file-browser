#!/usr/bin/env python3
"""Native messaging host: opens a terminal in a directory, or an image in its default app."""
import sys, os, json, struct, subprocess

# Same set as IMG_EXTS in src/icons.ts: the only files this host will hand to `open`.
IMAGE_EXTS = {'.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico', '.avif', '.bmp'}

# The terminals Settings offers, by the name `open -a` knows them. Nothing else is launched.
TERMINALS = {'ghostty': 'Ghostty', 'terminal': 'Terminal', 'iterm': 'iTerm', 'wezterm': 'WezTerm', 'kitty': 'kitty'}

def read_msg():
    raw = sys.stdin.buffer.read(4)
    if not raw: return None
    length = struct.unpack('=I', raw)[0]
    return json.loads(sys.stdin.buffer.read(length).decode('utf-8'))

def write_msg(obj):
    enc = json.dumps(obj).encode('utf-8')
    sys.stdout.buffer.write(struct.pack('=I', len(enc)))
    sys.stdout.buffer.write(enc)
    sys.stdout.buffer.flush()

OPEN_WAIT = 15   # seconds; `open` answers once the app has been asked, and a cold start takes a few


class LaunchError(Exception):
    code = 'launch_failed'


class LaunchTimeout(LaunchError):
    code = 'launch_timeout'


def mac_open(*args):
    """Ask macOS to open something, and wait to hear whether it could. It says nothing about what the app does next."""
    try:
        r = subprocess.run(['open', *args], capture_output=True, text=True, timeout=OPEN_WAIT)
    except subprocess.TimeoutExpired:
        raise LaunchTimeout('macOS did not answer in time')
    if r.returncode:
        said = (r.stderr.strip().splitlines() or ['macOS could not open it'])[0]
        raise LaunchError(said[:300])


def refusal(e):
    """What went wrong, with a code the page can tell apart: bad_request, launch_failed, launch_timeout or launcher_error."""
    code = getattr(e, 'code', None) or ('bad_request' if isinstance(e, ValueError) else 'launcher_error')
    return {'success': False, 'code': code, 'error': str(e)}


msg = read_msg()
if msg and msg.get('action') == 'open_terminal':
    path = msg.get('path', '/')
    app = TERMINALS.get(msg.get('app') or 'ghostty')
    # Pass the directory as a separate argv element to `open` — no shell, no
    # AppleScript string-building, so a maliciously-named directory cannot inject
    # commands (Ghostty opens a new window with that path as the working dir).
    try:
        if not isinstance(path, str) or not path.startswith('/'):
            raise ValueError('path must be an absolute string')
        if app is None:
            raise ValueError('unknown terminal')
        mac_open('-a', app, path)
        write_msg({'success': True})
    except Exception as e:
        write_msg(refusal(e))
elif msg and msg.get('action') == 'open_with':
    # A file or folder in an editor by its macOS app name, or shown in Finder. Only these apps.
    path = msg.get('path')
    apps = {'zed': 'Zed', 'vscode': 'Visual Studio Code', 'cursor': 'Cursor'}
    try:
        if not isinstance(path, str) or not path.startswith('/') or not os.path.exists(path):
            raise ValueError('path must be an existing absolute path')
        target = msg.get('target')
        if target == 'finder':
            mac_open('-R', path)
        elif target in apps:
            mac_open('-a', apps[target], path)
        else:
            raise ValueError('unknown app')
        write_msg({'success': True})
    except Exception as e:
        write_msg(refusal(e))
elif msg and msg.get('action') == 'run_with':
    # One of the person's own commands from Settings, with the path quoted as its
    # last argument: in a new Ghostty window that stays open, or in the background.
    import shlex
    path, cmd = msg.get('path'), msg.get('cmd')
    try:
        if not isinstance(path, str) or not path.startswith('/'):
            raise ValueError('path must be an absolute string')
        if not isinstance(cmd, str) or not cmd.strip() or '\n' in cmd:
            raise ValueError('the command must be one line')
        line = f'{cmd.strip()} {shlex.quote(path)}'
        if msg.get('terminal'):
            mac_open('-na', 'Ghostty', '--args', '-e', '/bin/zsh', '-lc', f'{line}; exec /bin/zsh -l')
        else:
            subprocess.Popen(['/bin/zsh', '-lc', line], start_new_session=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        write_msg({'success': True})
    except Exception as e:
        write_msg(refusal(e))
elif msg and msg.get('action') == 'resume':
    # A Claude session from the owner's resumes note, started again in its project in a new
    # Ghostty window that stays open. Only a checkpoint that exists, in a folder that exists;
    # the starter is one word (an alias such as `clo`), so the shell is an interactive one.
    import re, shlex
    cwd, run, name, ck = (msg.get(k) for k in ('cwd', 'run', 'name', 'checkpoint'))
    try:
        if not all(isinstance(x, str) for x in (cwd, run, name, ck)):
            raise ValueError('a part is missing')
        if not re.fullmatch(r'[A-Za-z][\w.-]*', run) or not re.fullmatch(r'\w[\w.-]*', name):
            raise ValueError('the command or the name has odd characters')
        if not ck.startswith('/') or not ck.endswith('.claude.md') or not os.path.isfile(ck):
            raise ValueError('the checkpoint is gone')
        if not cwd.startswith('/') or not os.path.isdir(cwd):
            raise ValueError('the project folder is gone')
        line = f'cd {shlex.quote(cwd)} && {run} -n {name} {shlex.quote("/catchup at " + ck)}'
        mac_open('-na', 'Ghostty', '--args', '-e', '/bin/zsh', '-ic', f'{line}; exec /bin/zsh -l')
        write_msg({'success': True})
    except Exception as e:
        write_msg(refusal(e))
elif msg and msg.get('action') == 'answer':
    # A new Claude session in a document's project, asked to answer one comment on it. The
    # comment is named by its id, never quoted: what it says is read from the file later.
    import re, shlex
    cwd, run, doc, thread = (msg.get(k) for k in ('cwd', 'run', 'doc', 'thread'))
    try:
        if not all(isinstance(x, str) for x in (cwd, run, doc, thread)):
            raise ValueError('a part is missing')
        if not re.fullmatch(r'[A-Za-z][\w.-]*', run) or not re.fullmatch(r't-[\w-]+', thread):
            raise ValueError('the command or the thread has odd characters')
        if not doc.startswith('/') or not os.path.isfile(doc):
            raise ValueError('the document is gone')
        if not cwd.startswith('/') or not os.path.isdir(cwd):
            raise ValueError('the folder is gone')
        ask = f'Answer comment {thread} on {doc}. Read it with: bfb-docs comments show {shlex.quote(doc)} {thread}'
        line = f'cd {shlex.quote(cwd)} && {run} -n bfb-{thread[2:8]} {shlex.quote(ask)}'
        mac_open('-na', 'Ghostty', '--args', '-e', '/bin/zsh', '-ic', f'{line}; exec /bin/zsh -l')
        write_msg({'success': True})
    except Exception as e:
        write_msg(refusal(e))
elif msg and msg.get('action') == 'check_cmd':
    # Whether a command's program can be found by the same login shell that runs it,
    # so Settings can say "not found" before the command is ever picked. The command itself
    # never runs: a login zsh (which reads the login startup files) looks the program up,
    # and the program is passed to it as an argument, never as code.
    import shlex
    cmd = msg.get('cmd')
    try:
        if not isinstance(cmd, str) or not cmd.strip() or '\n' in cmd:
            raise ValueError('the command must be one line')
        # The program is the first word before any ; | & that is not a VAR=value
        # setting, with ~ and $VARS expanded as the shell would.
        try:
            lex = shlex.shlex(cmd, posix=True, punctuation_chars=True)
            lex.whitespace_split = True
            words = list(lex)
        except ValueError:
            write_msg({'success': True, 'found': False, 'problem': 'A quote is left open'})
            sys.exit(0)
        prog = ''
        for w in words:
            if w and set(w) <= set(';|&'):
                break
            if '=' in w and w.split('=', 1)[0].isidentifier():
                continue
            prog = os.path.expandvars(os.path.expanduser(w))
            break
        if '/' in prog:
            where = prog if os.path.isfile(prog) and os.access(prog, os.X_OK) else ''
        else:
            r = subprocess.run(['/bin/zsh', '-lc', 'whence -p -- "$1" || whence -w -- "$1"', 'check', prog],
                               capture_output=True, text=True, timeout=5)
            where = r.stdout.strip().splitlines()[0] if r.returncode == 0 and r.stdout.strip() else ''
        write_msg({'success': True, 'found': bool(where), 'program': prog, 'where': where})
    except Exception as e:
        write_msg(refusal(e))
elif msg and msg.get('action') == 'open_file':
    # Only an existing image file: `open` would also launch an app bundle or a script.
    path = msg.get('path')
    try:
        if not isinstance(path, str) or not path.startswith('/'):
            raise ValueError('path must be an absolute string')
        real = os.path.realpath(path)
        if not os.path.isfile(real) or os.path.splitext(real)[1].lower() not in IMAGE_EXTS:
            raise ValueError('not an image file')
        mac_open(real)
        write_msg({'success': True})
    except Exception as e:
        write_msg(refusal(e))
