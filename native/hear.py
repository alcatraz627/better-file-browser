#!/usr/bin/env python3
"""Speech into words, on this Mac, by the `lm hear` command (the local-models toolkit).

Nothing here is sent anywhere, and nothing said is printed or logged: the
recording goes to a private temporary file that is removed when the words are
back. `warm` loads the speech model while the person is still talking, so the
words come quickly after they stop.

The notes host calls this for bfb. Another server can run it as a command: one
JSON request on stdin ({"base64", "mime"}, {"fields", "text"} or {"warm": true}),
one JSON answer.

BFB_LM_BIN names another `lm`; the tests point it at a stand-in.
"""
import base64
import contextlib
import json
import os
import shutil
import subprocess
import sys
import tempfile

WAIT = 120             # seconds; a minute of speech takes a few, a first run also fetches a decoder
MOST_MB = 45           # as native/dp_captures.py
PLACES = ('~/.local/bin/lm', '/opt/homebrew/bin/lm', '/usr/local/bin/lm')
EXTS = {'audio/webm': '.webm', 'audio/mp4': '.m4a', 'audio/x-m4a': '.m4a', 'audio/ogg': '.ogg', 'audio/mpeg': '.mp3', 'audio/wav': '.wav'}
# What `lm hear` calls a recording with nobody in it. That is an answer, not a fault.
NOBODY = {'no_speech', 'empty', 'silence'}
PATHS = os.pathsep.join(os.path.expanduser(p) for p in ('~/.local/bin', '/opt/homebrew/bin', '/usr/local/bin', '/usr/bin', '/bin'))


class HearError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def find_lm():
    """Chrome starts hosts with almost no PATH, so the usual places are looked in first."""
    for p in (os.environ.get('BFB_LM_BIN'), *PLACES):
        p = os.path.expanduser(p) if p else ''
        if p and os.path.isfile(p) and os.access(p, os.X_OK):
            return p
    found = shutil.which('lm')
    if not found:
        raise HearError('hear_missing', 'the lm command is not installed')
    return found


def run(args, wait, feed=None):
    """`lm` with a PATH that reaches the tools it calls itself."""
    env = {**os.environ, 'PATH': f'{PATHS}{os.pathsep}{os.environ.get("PATH", "")}'}
    try:
        return subprocess.run([find_lm(), *args], capture_output=True, text=True, timeout=wait, env=env, **({'stdin': subprocess.DEVNULL} if feed is None else {'input': feed}))
    except subprocess.TimeoutExpired:
        raise HearError('hear_slow', 'the words took too long')


def answer(done):
    """The command's one JSON object. Its own words for a failure are kept, since they say what to do."""
    try:
        out = json.loads(done.stdout.strip().splitlines()[-1])
    except (ValueError, IndexError):
        out = None
    if not isinstance(out, dict):
        raise HearError('hear_failed', 'lm hear gave no answer')
    return out


def words_in(path, keep=True):
    """The words in a recording on disk; empty when nobody spoke. With keep off, `lm` is asked not to put the audio in
    its own history, which an older one does not know how to do."""
    ask = ['hear', path, '--json', '--source', 'bfb']
    done = run(ask if keep else [*ask, '--no-save'], WAIT)
    if not keep and done.returncode == 2 and not done.stdout.strip():
        done = run(ask, WAIT)
    out = answer(done)
    if out.get('ok') is False:
        if out.get('error') in NOBODY:
            return ''
        raise HearError('hear_failed', str(out.get('message') or out.get('error') or 'lm hear could not read it'))
    return str(out.get('text') or '').strip()


def words(b64, mime):
    """The words in a recording just made. It is kept only as long as it takes to read it."""
    try:
        data = base64.b64decode(b64 or '', validate=True)
    except ValueError:
        raise HearError('notes_bad_args', 'the recording arrived damaged')
    if not data:
        raise HearError('notes_bad_args', 'the recording is empty')
    if len(data) > MOST_MB * 1024 * 1024:
        raise HearError('notes_too_big', f'over {MOST_MB} MB')
    fd, path = tempfile.mkstemp(prefix='bfb-said-', suffix=EXTS.get(str(mime or '').split(';')[0].strip().lower(), '.webm'))
    try:
        with os.fdopen(fd, 'wb') as f:
            f.write(data)
        return words_in(path, keep=False)
    finally:
        with contextlib.suppress(FileNotFoundError):
            os.unlink(path)


def warm(form=False):
    """Load the speech model for the time set in `lm settings`, and for a form the model that reads the words too. It
    answers whether that worked; talking works either way."""
    try:
        return run(['hear', 'form', '--warm', '--json'] if form else ['warm', 'on', 'hear', '--json'], 60).returncode == 0
    except HearError:
        return False


KINDS = {'note': 'note', 'reminder': 'note', 'question': 'ask', 'agent_command': 'ask', 'app_action': 'open'}


def meant(text):
    """What a spoken line asks for, by the local model behind `lm hear intent`: where it goes, its words without the
    asking, and a time when one was said. The words go in on stdin and are not kept. A kind with no place in bfb answers with none, and the page keeps its own guess."""
    out = answer(run(['hear', 'intent', '--text', '-', '--no-save', '--json'], 60, str(text or '')[:4000]))
    it = out.get('intent') if out.get('ok') else None
    if not isinstance(it, dict):
        return {'to': '', 'text': '', 'when': ''}
    return {'to': KINDS.get(it.get('kind'), ''), 'text': str(it.get('text') or ''), 'when': str(it.get('when') or '')}



def form(fields, text):
    """Which field of a form each part of a spoken line belongs to, by `lm hear form`, and the words that fit none.
    Both go in on stdin and `lm` is asked to keep neither, so what a page holds is in no command line and no log."""
    ask = json.dumps({'fields': fields, 'text': str(text or '')[:4000]})
    out = answer(run(['hear', 'form', '--fields', '-', '--no-save', '--json', '--source', 'bfb'], WAIT, ask))
    if not out.get('ok'):
        raise HearError('hear_failed', str(out.get('message') or out.get('error') or 'lm hear form gave no answer'))
    fills = [{'id': str(f['id']), 'value': f['value']} for f in out.get('fills') or [] if isinstance(f, dict) and 'id' in f and 'value' in f]
    return {'fills': fills, 'left': str(out.get('left') or '')}


def main():
    try:
        msg = json.load(sys.stdin)
        out, code = ({'t': 'warmed', 'ok': warm(bool(msg.get('form')))} if msg.get('warm') else {'t': 'formFilled', **form(msg['fields'], msg.get('text'))} if 'fields' in msg
                     else {'t': 'heard', 'text': words(msg.get('base64'), msg.get('mime'))}), 0
    except HearError as e:
        out, code = {'t': 'error', 'code': e.code, 'message': str(e)}, 1
    except (ValueError, AttributeError, OSError) as e:
        out, code = {'t': 'error', 'code': 'hear_failed', 'message': str(e)}, 1
    print(json.dumps(out, ensure_ascii=False))
    sys.exit(code)


if __name__ == '__main__':
    main()
