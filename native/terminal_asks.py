"""Questions asked with `zbfb ask`, on their way into bfb's chat history.

The history lives in the extension's own storage, which a terminal cannot write. So an answer waits in a
small file here until a bfb page puts it in the chat of the file it was about and says so. The page also
leaves word of its "Only on this Mac" switch, which the terminal has to honour and cannot see for itself.

BFB_TERMINAL_ASKS names another file, which is how tests stay off the real one.
"""
import contextlib
import fcntl
import json
import os

KEPT = 50


def _path():
    return os.environ.get('BFB_TERMINAL_ASKS') or os.path.expanduser('~/Library/Application Support/better-file-browser/terminal-asks.json')


def _read():
    try:
        with open(_path(), encoding='utf-8') as fh:
            got = json.load(fh)
    except (OSError, ValueError):
        got = {}
    got = got if isinstance(got, dict) else {}
    return {'localOnly': got.get('localOnly') if isinstance(got.get('localOnly'), bool) else None,
            'list': [a for a in got.get('list') or [] if isinstance(a, dict) and isinstance(a.get('job'), dict)]}


@contextlib.contextmanager
def _changing():
    """The state, written back if it was changed. Two programs take turns."""
    p = _path()
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p + '.lock', 'a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        now = _read()
        was = json.dumps(now)
        yield now
        if json.dumps(now) != was:
            with open(p + '.tmp', 'w', encoding='utf-8') as fh:
                json.dump(now, fh, ensure_ascii=False)
            os.chmod(p + '.tmp', 0o600)
            os.replace(p + '.tmp', p)


def local_only():
    """Whether the person lets nothing go online: True, False, or None when no page has said."""
    return _read()['localOnly']


def add(answer):
    with _changing() as now:
        now['list'] = (now['list'] + [answer])[-KEPT:]


def settle(filed=None, switch=None):
    """Forget the answers a page has kept, note the switch, and give back the ones still waiting."""
    if not filed and (switch is None or switch == _read()['localOnly']):
        return _read()['list']
    with _changing() as now:
        now['list'] = [a for a in now['list'] if a['job'].get('id') not in (filed or [])]
        if switch is not None:
            now['localOnly'] = switch
        return now['list']
