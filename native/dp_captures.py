#!/usr/bin/env python3
"""What a person recorded, attached or typed for a decision page, kept in that page's own folder.

    <page>/captures/<box>/<n>.<ext>   one file per take or attachment, never overwritten
    <page>/captures/index.json        what each file is, and the text typed in each box
    <page>/captures/note-<id>/<n>.png a picture put in the note on a decision or an item; notes-end for the page's last note

Only a box the page's config.json declares, or the note on one of its cards, can hold anything. The folder is
readable by this user alone and tells git to ignore it, since it holds a
person's voice. A deleted take goes to the macOS Trash.

The notes host calls this for bfb. Another server can run it as a command: one
JSON request on stdin ({"root", "do", "id", ...}), one JSON answer on stdout.
"""
import base64
import contextlib
import fcntl
import json
import os
import re
import secrets
import shutil
import sys
import time

MOST_MB = 45   # Chrome hands a helper at most 64 MB in one message, and base64 adds a third
KINDS = ('audio', 'image', 'file')
BOX = re.compile(r'[A-Za-z0-9][A-Za-z0-9_-]{0,63}')
EXTS = {'audio/webm': 'webm', 'audio/mp4': 'm4a', 'audio/x-m4a': 'm4a', 'audio/ogg': 'ogg', 'audio/mpeg': 'mp3', 'audio/wav': 'wav',
        'image/jpeg': 'jpg', 'image/png': 'png', 'image/heic': 'heic', 'image/webp': 'webp', 'image/gif': 'gif'}


class CaptureError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def boxes(root):
    """What on this page can hold something, by id: the boxes it declares, and its notes, which take pictures."""
    try:
        with open(os.path.join(root, 'config.json'), encoding='utf-8') as f:
            page = json.load(f)
        ids = lambda k: [c['id'] for c in page.get(k) or [] if isinstance(c, dict) and isinstance(c.get('id'), str)]
        declared, cards = ids('captures'), ids('decisions') + ids('sections')
    except (OSError, ValueError, AttributeError, TypeError):
        return {}
    notes = [] if page.get('notes') is False else ['notes-end', *(f'note-{i}' for i in cards)]
    return {i: kinds for some, kinds in ((notes, ('image',)), (declared, KINDS)) for i in some if BOX.fullmatch(i)}


def folder(root):
    """The captures folder, made private on first use. A link in its place is refused, so nothing is written elsewhere."""
    d = os.path.join(root, 'captures')
    if os.path.islink(d):
        raise CaptureError('notes_bad_path', 'the captures folder is a link')
    os.makedirs(d, mode=0o700, exist_ok=True)
    keep_out = os.path.join(d, '.gitignore')
    if not os.path.exists(keep_out):
        with open(keep_out, 'w', encoding='utf-8') as f:
            f.write('*\n')
    return d


def read(root):
    """The list as it stands; a page with nothing recorded has an empty one. A damaged list is an error, never an
    empty one, since the next save would then forget every take."""
    path = os.path.join(root, 'captures', 'index.json')
    try:
        with open(path, encoding='utf-8') as f:
            kept = json.load(f)
    except FileNotFoundError:
        kept = {}
    except ValueError:
        kept = None
    if not isinstance(kept, dict):
        raise CaptureError('notes_io', 'the list of takes, captures/index.json, is damaged')
    return {'takes': kept.get('takes') or [], 'texts': kept.get('texts') or {}, 'next': kept.get('next') or {}}


def replace_file(path, data):
    """Write a file in one step, readable by this user alone."""
    tmp = f'{path}.tmp-{secrets.token_hex(4)}'
    try:
        with os.fdopen(os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), 'wb') as f:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, path)
    finally:
        with contextlib.suppress(FileNotFoundError):
            os.unlink(tmp)


@contextlib.contextmanager
def changing(root):
    """The list, held from reading to writing, so two tabs saving at once both keep their take."""
    d = folder(root)
    with open(os.path.join(d, '.lock'), 'a', encoding='utf-8') as held:
        fcntl.flock(held, fcntl.LOCK_EX)
        kept = read(root)
        yield kept
        replace_file(os.path.join(d, 'index.json'), (json.dumps(kept, indent=2, ensure_ascii=False) + '\n').encode('utf-8'))


def to_trash(path):
    bin_dir = os.environ.get('BFB_TRASH_DIR') or os.path.expanduser('~/.Trash')   # the override keeps tests out of the real Trash
    if not os.path.isfile(path):
        return
    os.makedirs(bin_dir, exist_ok=True)
    shutil.move(path, os.path.join(bin_dir, f'{os.path.basename(os.path.dirname(path))}-{secrets.token_hex(3)}-{os.path.basename(path)}'))


def drop(root, kept, box, n):
    gone = [t for t in kept['takes'] if t.get('id') == box and t.get('n') == n]
    kept['takes'] = [t for t in kept['takes'] if t not in gone]
    for t in gone:
        # The name is rebuilt from its parts; a path written in the list is never followed.
        to_trash(os.path.join(root, 'captures', box, os.path.basename(str(t.get('file') or ''))))


def extension(name, mime):
    own = os.path.splitext(name or '')[1].lower().lstrip('.')
    if re.fullmatch(r'[a-z0-9]{1,8}', own):
        return own
    return EXTS.get(mime.split(';')[0].strip().lower(), 'bin')


def add(root, box, msg):
    """Keep one take or attachment. With `replace`, the take it stands in for goes to the Trash once this one is safe."""
    kind = msg.get('kind')
    if kind not in KINDS:
        raise CaptureError('notes_bad_args', f'a capture is one of {", ".join(KINDS)}')
    try:
        data = base64.b64decode(msg.get('base64') or '', validate=True)
    except ValueError:
        raise CaptureError('notes_bad_args', 'the file arrived damaged')
    if not data:
        raise CaptureError('notes_bad_args', 'the file is empty')
    if len(data) > MOST_MB * 1024 * 1024:
        raise CaptureError('notes_too_big', f'over {MOST_MB} MB')
    text = lambda k, most: str(msg.get(k) or '')[:most]
    mime = text('mime', 100) or 'application/octet-stream'
    with changing(root) as kept:
        d = os.path.join(root, 'captures', box)
        if os.path.islink(d):
            raise CaptureError('notes_bad_path', 'the box is a link')
        os.makedirs(d, mode=0o700, exist_ok=True)
        # A number is used once, so a deleted take's name never comes back as another recording.
        used = [int(m.group(1)) for f in os.listdir(d) if (m := re.match(r'(\d+)\.', f))]
        n = max([int(kept['next'].get(box) or 1), *(u + 1 for u in used)])
        file = f'{n}.{extension(text("name", 200), mime)}'
        replace_file(os.path.join(d, file), data)
        kept['next'][box] = n + 1
        take = {'id': box, 'n': n, 'file': f'captures/{box}/{file}', 'kind': kind, 'mime': mime, 'bytes': len(data),
                'at': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())}
        if isinstance(msg.get('seconds'), (int, float)):
            take['seconds'] = round(msg['seconds'], 2)
        if isinstance(msg.get('line'), int):
            take['line'] = msg['line']
        take.update({k: v for k, v in (('prompt', text('prompt', 2000)), ('mic', text('mic', 200)), ('name', text('name', 200))) if v})
        kept['takes'].append(take)
        if isinstance(msg.get('replace'), int):
            drop(root, kept, box, msg['replace'])


def put_words(root, box, n):
    """Read what was said in one take and keep the words beside it. The list is not held while it is read, since that
    takes seconds; a take deleted meanwhile is left deleted."""
    import hear
    take = next((t for t in read(root)['takes'] if t.get('id') == box and t.get('n') == n and t.get('kind') == 'audio'), None)
    path = os.path.join(root, 'captures', box, os.path.basename(str((take or {}).get('file') or '')))
    if not take or not os.path.isfile(path):
        raise CaptureError('notes_missing', 'that take is not there')
    try:
        said = hear.words_in(path)
    except hear.HearError as e:
        raise CaptureError(e.code, str(e))
    with changing(root) as kept:
        for t in kept['takes']:
            if t.get('id') == box and t.get('n') == n:
                t['words'] = said


def act(root, msg):
    """Do one request and answer with the whole list, so the page always draws what is on disk."""
    do = msg.get('do')
    if do != 'list':
        box = msg.get('id')
        takes = boxes(root).get(box) if isinstance(box, str) else None
        if not takes:
            raise CaptureError('notes_bad_args', 'this page has no such box')
        if do == 'add' and msg.get('kind') in KINDS and msg['kind'] not in takes:
            raise CaptureError('notes_bad_args', 'a note takes pictures only')
        if do == 'add':
            add(root, box, msg)
        elif do == 'drop':
            with changing(root) as kept:
                drop(root, kept, box, msg.get('n'))
        elif do == 'words':
            put_words(root, box, msg.get('n'))
        elif do == 'text':
            with changing(root) as kept:
                # `was` is the text the typing began from; another tab's words since then are not written over.
                if isinstance(msg.get('was'), str) and msg['was'] != (kept['texts'].get(box) or ''):
                    raise CaptureError('notes_conflict', 'the text was changed somewhere else')
                kept['texts'][box] = str(msg.get('text') or '')
                if not kept['texts'][box].strip():
                    del kept['texts'][box]
        else:
            raise CaptureError('notes_bad_op', f'unknown capture request {do!r}')
    kept = read(root)
    return {'t': 'captures', 'takes': kept['takes'], 'texts': kept['texts']}


def main():
    try:
        msg = json.load(sys.stdin)
        root = os.path.realpath(msg['root'])
        out, code = act(root, msg), 0
    except CaptureError as e:
        out, code = {'t': 'error', 'code': e.code, 'message': str(e)}, 1
    except (ValueError, KeyError, TypeError, OSError) as e:
        out, code = {'t': 'error', 'code': 'notes_io', 'message': str(e)}, 1
    print(json.dumps(out, ensure_ascii=False))
    sys.exit(code)


if __name__ == '__main__':
    main()
