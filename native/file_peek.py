"""A look inside files bfb has no reader for: what an archive holds, one file out
of it, or the first bytes of any other file. Nothing is unpacked to disk.

Zip files (apk, jar, docx, epub and many more are zips) and tar files are read
with Python's own modules. Everything else goes to macOS's bsdtar, which also
reads pkg, 7z, rar, iso, deb and cpio. It also keeps the list of file types
bfb opened without knowing them, for the next feedback round; BFB_UNMAPPED
names another file for that list.
"""
import base64
import bz2
import contextlib
import datetime
import gzip
import json
import lzma
import os
import re
import subprocess
import tarfile
import time
import zipfile

MOST = 20_000          # entries listed
MEMBER = 3_000_000     # bytes handed over of one file inside
HEAD = 65_536          # bytes handed over of a file nobody can read
WAIT = 25              # seconds for one look
BSDTAR = '/usr/bin/bsdtar' if os.path.exists('/usr/bin/bsdtar') else '/usr/bin/tar'
SINGLE = {'.gz': gzip.open, '.bz2': bz2.open, '.xz': lzma.open}
STORE = os.path.expanduser(os.environ.get('BFB_UNMAPPED') or '~/Library/Application Support/better-file-browser/unmapped.json')
PER_KIND = 20          # paths kept for one extension


class PeekError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def real_file(path):
    if not isinstance(path, str) or not path.startswith('/') or not os.path.isfile(path):
        raise PeekError('notes_missing', 'that file is not there')
    return path


def row(name, size, when=0, packed=None, is_dir=False):
    return {'name': name.lstrip('/').removeprefix('./').rstrip('/'), 'size': int(size or 0), 'when': int(when or 0), 'packed': packed, 'dir': is_dir}


def zip_when(d):
    try:
        return datetime.datetime(*d).timestamp() if d[0] > 1980 else 0
    except ValueError:
        return 0


def is_single(path):
    """A lone file pressed by gzip, bzip2 or xz, with no tar inside."""
    ext = os.path.splitext(path)[1].lower()
    return SINGLE.get(ext) if ext in SINGLE and not tarfile.is_tarfile(path) else None


def bsdtar(*args, limit=None):
    """Run bsdtar and take at most `limit` bytes of what it says."""
    p = subprocess.Popen([BSDTAR, *args], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, env={**os.environ, 'LC_ALL': 'en_US.UTF-8'})
    deadline, out = time.monotonic() + WAIT, b''
    try:
        while limit is None or len(out) < limit:
            piece = p.stdout.read(65_536)
            if not piece:
                return out, p.wait(5)
            out += piece
            if time.monotonic() > deadline:
                raise PeekError('notes_timeout', 'it took too long to read')
        return out[:limit], 0
    finally:
        p.kill()
        p.wait()


LINE = re.compile(r'^([\w-])\S*\s+\S+\s+\S+\s+\S+\s+(\d+)\s+(\w{3}\s+\d+\s+[\d:]+)\s(.*)$')


def bsdtar_rows(path):
    out, code = bsdtar('-tvf', path)
    if code and not out:
        raise PeekError('notes_bad_path', 'the file is damaged, or not what its name says')
    rows = []
    for l in out.decode('utf-8', 'replace').splitlines():
        m = LINE.match(l)
        if m:
            rows.append(row(m[4].split(' -> ')[0], m[2], is_dir=m[1] == 'd'))
    return rows


def entries(path):
    """What kind of archive it is and an iterator over what is in it."""
    if zipfile.is_zipfile(path):
        with zipfile.ZipFile(path) as z:
            return 'zip', [row(i.filename, i.file_size, zip_when(i.date_time), i.compress_size, i.is_dir()) for i in z.infolist()[:MOST + 1]]
    if tarfile.is_tarfile(path):
        rows, deadline = [], time.monotonic() + WAIT
        with tarfile.open(path, 'r:*') as t:
            for m in t:
                rows.append(row(m.name, m.size, m.mtime, is_dir=m.isdir()))
                if len(rows) > MOST or time.monotonic() > deadline:
                    break
        return 'tar', rows
    if is_single(path):
        return 'single', [row(os.path.splitext(os.path.basename(path))[0], 0, os.path.getmtime(path), os.path.getsize(path))]
    return 'other', bsdtar_rows(path)


def archive(path):
    path = real_file(path)
    try:
        kind, rows = entries(path)
    except (zipfile.BadZipFile, tarfile.TarError, EOFError, OSError, RuntimeError) as e:
        raise PeekError('notes_bad_path', f'this archive could not be read: {e}')
    rows = [r for r in rows if r['name'] and r['name'] != '.']
    return {'t': 'archive', 'kind': kind, 'bytes': os.path.getsize(path), 'capped': len(rows) > MOST, 'entries': rows[:MOST]}


def member(path, name):
    """One file from inside, or its first part."""
    path = real_file(path)
    if not isinstance(name, str) or not name:
        raise PeekError('notes_bad_path', 'name a file inside the archive')
    want = MEMBER + 1
    try:
        if zipfile.is_zipfile(path):
            with zipfile.ZipFile(path) as z:
                info = next((i for i in z.infolist() if not i.is_dir() and row(i.filename, 0)['name'] == name), None)
                if info is None:
                    raise PeekError('notes_missing', 'that is not in the archive')
                with z.open(info) as fh:
                    data, size = fh.read(want), info.file_size
        elif tarfile.is_tarfile(path):
            with tarfile.open(path, 'r:*') as t:
                info = next((m for m in t if m.isfile() and row(m.name, 0)['name'] == name), None)
                if info is None:
                    raise PeekError('notes_missing', 'that is not a file in the archive')
                with contextlib.closing(t.extractfile(info)) as fh:
                    data, size = fh.read(want), info.size
        elif is_single(path):
            with is_single(path)(path) as fh:
                data = fh.read(want)
                size = len(data)
        else:
            # bsdtar takes a pattern, so the name's own wildcards are escaped; it may be kept with a leading ./
            said = re.sub(r'([*?\[\]\\])', r'\\\1', name)
            data, _ = bsdtar('-xOf', path, '--include', said, '--include', './' + said, limit=want)
            size = len(data)
    except (zipfile.BadZipFile, tarfile.TarError, EOFError, OSError, RuntimeError, NotImplementedError) as e:
        raise PeekError('notes_bad_path', 'it is locked with a password' if 'encrypted' in str(e) else f'it could not be read: {e}')
    return {'t': 'archiveFile', 'size': size, 'cut': len(data) > MEMBER, 'base64': base64.b64encode(data[:MEMBER]).decode('ascii')}


def head(path):
    """The first bytes of a file, to tell text from data and to show the data."""
    with open(real_file(path), 'rb') as fh:
        data = fh.read(HEAD)
    return {'t': 'fileHead', 'size': os.path.getsize(path), 'base64': base64.b64encode(data).decode('ascii')}


# File types opened without a reader of their own

def unmapped():
    try:
        with open(STORE, encoding='utf-8') as fh:
            kept = json.load(fh)
        return {k: v for k, v in kept.items() if isinstance(v, list)} if isinstance(kept, dict) else {}
    except (OSError, ValueError):
        return {}


def keep_unmapped(kept):
    os.makedirs(os.path.dirname(STORE), exist_ok=True)
    part = f'{STORE}.{os.getpid()}'
    with open(part, 'w', encoding='utf-8') as fh:
        json.dump(kept, fh, indent=1, ensure_ascii=False, sort_keys=True)
    os.replace(part, STORE)


def note_unmapped(path):
    """Remember that a file of a type bfb does not know was opened. Each path is kept once, the latest first."""
    ext = os.path.splitext(real_file(path))[1].lower().lstrip('.')
    if re.fullmatch(r'[a-z0-9][\w+-]{0,15}', ext):
        kept = unmapped()
        paths = [path, *(p for p in kept.get(ext, []) if p != path)][:PER_KIND]
        if paths != kept.get(ext):
            keep_unmapped({**kept, ext: paths})
    return {'t': 'unmapped', 'kept': bool(ext)}
