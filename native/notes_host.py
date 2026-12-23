#!/usr/bin/env python3
"""Native messaging host that reads and writes markdown notes in one folder.

The extension cannot touch the disk, so every Notes action is one request to
this host, answered with one frame, then the process exits. Every request
names the notes root; a path that resolves outside it is refused.

Ops (request -> reply):
  {op:"stat",   root}                        -> {t:"stat", root, count}
  {op:"list",   root}                        -> {t:"list", notes:[{rel,size,mtime}]}
  {op:"read",   root, rel}                   -> {t:"note", rel, text, mtime}
  {op:"write",  root, rel, text, expectMtime?} -> {t:"written", rel, mtime}
  {op:"create", root, rel, text?}            -> {t:"written", rel, mtime}
  {op:"rename", root, rel, to}               -> {t:"renamed", rel, to}
  {op:"delete", root, rel, notes?}           -> {t:"deleted", rel, trashed}   (notes: a note, whose own pictures go with it)
  {op:"trashList", root}                     -> {t:"trash", notes:[{trashed, name, title, size, mtime, deleted}]}   (what .trash holds, newest first)
  {op:"restore", root, trashed, to?, notes?} -> {t:"restored", rel, trashed}   (back to `to`, or the note's own name; never overwrites)
  {op:"purge", root, trashed}                -> {t:"purged", trashed}   (a deleted note leaves .trash for the macOS Trash)
  {op:"piShow", root, rel}                   -> {t:"pi", ok, message}   (the note's words on the Pi screen; the Pi being off is ok false with a sentence)
  {op:"writeBinary", root, rel, base64}      -> {t:"written", rel, mtime}   (attachments, never overwrites)
  {op:"history", root, rel}                  -> {t:"history", rel, versions:[{sha,when,reason}], repo}  (git log; none outside a repo)
  {op:"version", root, rel, sha}             -> {t:"version", rel, sha, text}
  {op:"pick", start?}                        -> {t:"picked", root}   (the system folder chooser; root is "" when cancelled)
  {op:"search", root, query}                 -> {t:"search", hits:[{rel, line}]}   (every word, any case; first matching line)
  {op:"fileRead",  root, rel}                -> {t:"file", rel, text, mtime}   (any text file; root is a folder allowed for editing)
  {op:"fileCreate", root, rel, text}         -> {t:"written", rel, mtime}   (only where there is no file)
  {op:"fileStat",  root, rel}                -> {t:"fstat", rel, mtime, size}
  {op:"commentsRead",  root, rel}            -> {t:"comments", rel, threads, where, companion, notes, doc}   (bfb-docs comments; spec .claude/specs/bfb-docs.md)
  {op:"commentsWrite", root, rel, ops}       -> the same, plus results   (writes the companion only, as the owner)
  {op:"suggestAccept", root, rel, thread, comment, start, end, expectMtime} -> the same, plus text and mtime   (a suggested edit: the document and the decision together)
  {op:"find", q, stream}                     -> {t:"found", files, names}… then {t:"end"}; without stream, one {t:"found", files, names, end}
  {op:"archive", path}                       -> {t:"archive", kind, bytes, capped, entries}   (what is inside; file_peek.py)
  {op:"archiveFile", path, name}             -> {t:"archiveFile", size, cut, base64}   (one file from inside)
  {op:"office", path, sheet?}                -> {t:"office", kind, names, at, rows | html}   (a workbook's rows, or a document as a page; office.py)
  {op:"fileHead", path}                      -> {t:"fileHead", size, base64}   (the first 64 KB)
  {op:"keepFile", name, base64}              -> {t:"keptFile", path}   (a copy of a file pasted or dropped into the chat; chat_files.py)
  {op:"unmapped", path}                      -> {t:"unmapped", kept}   (a file type bfb has no reader for was opened)
  {op:"around", path, line}                  -> {t:"around", from, total, lines}   (the text about one match)
  {op:"projectOf", path}                     -> {t:"projectOf", project}
  {op:"lately", path, recent}                -> {t:"lately", project, files}   (what was written in a project lately)
  {op:"docsIndex"}                           -> {t:"docsIndex", docs}   (every document with comments)
  {op:"people"}                              -> {t:"people", peers}   (live and idle claude-ipc agents, for @claude:<alias>)
  {op:"fileWrite", root, rel, text, expectMtime} -> {t:"written", rel, mtime, backup}   (existing text files under 20 MB; old text backed up 14 days)
  {op:"sendThread", root, rel, thread, to}   -> {t:"sent", to, thread}   (one comment thread to an agent, through claude-ipc)
  {op:"phone", action:"status"|"on"|"off"}   -> {t:"phone", on, server, served, url, why}   (bfb on the tailnet: web_server.py under pm2, tailscale serve)
  {op:"pdf", html}                           -> {t:"pdf", base64}   (a whole page printed by an unseen Chrome: print_pdf.py)
  {op:"terminalAsks", filed?, localOnly?}    -> {t:"terminalAsks", list}   (answers from `zbfb ask` for the chat history: terminal_asks.py)
  {op:"picture", html}                       -> {t:"picture", base64}   (the same page as one tall PNG: page_picture.py)
  {op:"phoneSeed", kv}                       -> {t:"seeded"}   (the Mac's settings, for the phone to start from)
  {op:"svc_seen", port}                      -> {t:"svc_seen"}   (bfb is running, and this local port's tab is in front; BFB_SVC_TOUCH_DIR overrides where svc reads it)
Errors: {t:"error", code, message} with code in notes_bad_root, notes_bad_path, notes_bad_args,
notes_missing, notes_exists, notes_conflict, notes_busy, notes_too_big, notes_io, notes_failed. mtime is epoch ms.
A request with parts: true takes a large reply as {t:"part", data, last} messages (see write_msg).
Delete moves the file into <root>/.trash/ rather than unlinking it; restore moves it back out. A picture or file
the note linked to goes to .trash/attachments too, unless another note or save links to it. trashList also lists
notes deleted in the last 300 git commits (trashed is `git:<sha>:<rel>`, history true), and restore reads those back.
"""
import bisect
import contextlib
import threading
import base64, hashlib, secrets
import sys, os, re, json, struct, time, shutil, subprocess
from datetime import datetime

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
import notefmt
import notes_lock
import lately
import find_files
import phone_places

def read_msg():
    raw = sys.stdin.buffer.read(4)
    if len(raw) < 4: return None
    length = struct.unpack('=I', raw)[0]
    return json.loads(sys.stdin.buffer.read(length).decode('utf-8'))

# Chrome drops the connection on any message from a host over 1 MB.
FRAME_MAX = 1_000_000
PART_BYTES = 700_000   # base64 makes this about 930,000 characters

def write_frame(enc):
    sys.stdout.buffer.write(struct.pack('=I', len(enc)))
    sys.stdout.buffer.write(enc)
    sys.stdout.buffer.flush()

def write_msg(obj, parts=False):
    """One reply to the page. A reply too large for one message goes out as a run of
    {t:"part", data, last} messages, each a base64 piece of the same JSON, for a caller that said it
    can join them (parts: true in the request). Anyone else gets an error that says why, not a dropped line."""
    enc = json.dumps(obj, ensure_ascii=False).encode('utf-8', 'replace')
    if len(enc) <= FRAME_MAX:
        return write_frame(enc)
    if not parts:
        return write_frame(json.dumps({'t': 'error', 'code': 'notes_too_big', 'message': 'the answer is too large to send in one piece'}).encode('utf-8'))
    for at in range(0, len(enc), PART_BYTES):
        piece = {'t': 'part', 'data': base64.b64encode(enc[at:at + PART_BYTES]).decode('ascii'), 'last': at + PART_BYTES >= len(enc)}
        write_frame(json.dumps(piece).encode('ascii'))

class NotesError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code

def need_text(v, what='text'):
    """Words to save. Missing or mistyped ones are refused: an empty file is only ever written on purpose, as ''."""
    if not isinstance(v, str):
        raise NotesError('notes_bad_args', f'{what} must be text; nothing was written')
    return v

def need_number(v, what):
    """A whole number from a request, or a refusal that names it."""
    if isinstance(v, bool) or not isinstance(v, (int, float)):
        raise NotesError('notes_bad_args', f'{what} must be a number')
    return int(v)

def resolve_root(root):
    """The notes folder as typed in Settings: a path, a file:// address, or ~ for home all mean the folder."""
    folder = phone_places.folder_path(root)
    if not folder:
        raise NotesError('notes_bad_root', 'root must be an absolute folder path, like /Users/you/Notes')
    real = os.path.realpath(folder)
    if not os.path.isdir(real):
        raise NotesError('notes_bad_root', f'not a folder: {folder}')
    return real

def resolve_rel(root, rel):
    if not isinstance(rel, str) or not rel or rel.startswith('/') or '\0' in rel:
        raise NotesError('notes_bad_path', 'path must be relative to the notes folder')
    full = os.path.realpath(os.path.join(root, rel))
    if full != root and not full.startswith(root + os.sep):
        raise NotesError('notes_bad_path', 'path escapes the notes folder')
    return full

def mtime_ms(p):
    return int(os.stat(p).st_mtime * 1000)

def read_bytes(full):
    """A file's bytes with the time that belongs to them. The time is taken from the open file before reading:
    a file swapped in meanwhile is another file, and one written to meanwhile gives a time that no longer matches,
    so a save made from these bytes is seen as stale either way."""
    with open(full, 'rb') as fh:
        mtime = int(os.fstat(fh.fileno()).st_mtime * 1000)
        return fh.read(), mtime

def note_files(root):
    """Every note in the folder as (full path, stat), in no order, without opening any."""
    for dirpath, dirs, files in os.walk(root):
        dirs[:] = sorted(d for d in dirs if not d.startswith('.'))
        for f in files:
            if not f.lower().endswith('.md') or f.startswith('.'):
                continue
            full = os.path.join(dirpath, f)
            try:
                yield full, os.stat(full)
            except OSError:   # a link to nowhere, or a note removed while the folder was read
                continue

def op_stat(root):
    return {'t': 'stat', 'root': root, 'count': sum(1 for _ in note_files(root))}

def list_notes(root):
    out = []
    for full, st in note_files(root):
        n = parsed_note(full)
        out.append({'rel': os.path.relpath(full, root), 'size': st.st_size,
                    'mtime': int(st.st_mtime * 1000), 'title': title_of(n, full), **props_of(n)})
    out.sort(key=lambda n: -n['mtime'])
    return out

def parsed_note(full):
    """One note read by the shared spec rules (notefmt.py), or None when it cannot be opened.
    A clash file is not parsed for a header, so its title is its file name."""
    try:
        with open(full, 'r', encoding='utf-8', errors='replace', newline='') as fh:
            text = fh.read(2 * 1024 * 1024)
    except OSError:
        return None
    name = os.path.basename(full)
    if name.lower().endswith('.md'):
        name = name[:-3]
    return notefmt.parse(text, name)

def props_of(n):
    """The colour, pin, tags and place a parsed note's header holds, by the spec rules."""
    props = {'color': '', 'pinned': False, 'tags': [], 'pos': '', 'created': None}
    if n is None:
        return props
    props.update(color=n['color'] or '', pinned=n['pinned'], tags=n['tags'], pos=n['pos'] or '')
    props.update(conflicted=n['conflicted'])
    for key in ('agent', 'source', 'url', 'device', 'expires', 'remindAt', 'remindRepeat', 'remindOn', 'remindPersist'):
        if n[key]:
            props[key] = n[key]
    if n['created']:
        try:
            props['created'] = int(datetime.fromisoformat(n['created'].replace('Z', '+00:00')).timestamp() * 1000)
        except ValueError:
            pass
    return props

def note_title(full):
    """What the sidebar calls a note, by the spec: its title key, else its first body line, else its file name."""
    return title_of(parsed_note(full), full)

def title_of(n, full):
    """The same, from a note already read."""
    if not n:
        return ''
    if n['title'] or n['conflicted']:
        return n['title']
    # An empty `title:` stays empty in the spec's parse; the list shows the first line instead of a stamp.
    name = os.path.basename(full)[:-3] if full.lower().endswith('.md') else os.path.basename(full)
    return notefmt._derive_title(n['body'], name)

def op_read(root, rel):
    full = resolve_rel(root, rel)
    if not os.path.isfile(full):
        raise NotesError('notes_missing', f'no such note: {rel}')
    raw, mtime = read_bytes(full)
    return {'t': 'note', 'rel': rel, 'text': raw.decode('utf-8', 'replace').replace('\r\n', '\n'), 'mtime': mtime}

def atomic_write(full, text):
    """Replace a file's text in one step, keeping its permission bits (an
    executable script stays executable). The new text is written to a hidden
    temp file beside it and synced, so a crash leaves the old file or the new
    one, never half of either."""
    write_bytes_atomic(full, text.encode('utf-8'), newline_ok=True)

def write_bytes_atomic(full, data, newline_ok=False, new=False):
    """The same for bytes. With `new` the file must not exist yet: a hard link cannot replace one,
    so a file that appears at the last moment is kept and this one is refused."""
    os.makedirs(os.path.dirname(full), exist_ok=True)
    tmp = os.path.join(os.path.dirname(full), '.' + os.path.basename(full) + '.tmp-' + str(os.getpid()) + secrets.token_hex(3))
    try:
        with open(tmp, 'wb') as fh:
            fh.write(data)
            fh.flush()
            os.fsync(fh.fileno())
        if new:
            try:
                os.link(tmp, full)
                return
            except FileExistsError:
                raise NotesError('notes_exists', f'already exists: {os.path.basename(full)}')
            except OSError:   # a disk without hard links, such as an exFAT stick
                if os.path.exists(full):
                    raise NotesError('notes_exists', f'already exists: {os.path.basename(full)}')
        elif os.path.exists(full):
            os.chmod(tmp, os.stat(full).st_mode & 0o7777)
        os.replace(tmp, full)
    finally:
        if os.path.exists(tmp):
            os.unlink(tmp)

def check_editable(full, raw):
    """Refuse files an edit would damage: read-only ones, and ones that are not
    valid UTF-8 (saving would replace the bad bytes for good)."""
    if not os.access(full, os.W_OK):
        raise NotesError('notes_bad_path', 'this file is read-only, so it is not edited here')
    try:
        raw.decode('utf-8')
    except UnicodeDecodeError:
        raise NotesError('notes_bad_path', 'this file is not UTF-8 text, so it is not edited here')

def like_before(text, old):
    """New text with the line endings the file already had. A file that mixes them keeps each unchanged
    line's own ending, and its new lines take the ending most of the file uses."""
    text = text.replace('\r\n', '\n')
    crlf, lf = old.count(b'\r\n'), old.count(b'\n')
    if not crlf:
        return text
    if crlf == lf:
        return text.replace('\n', '\r\n')
    import difflib
    was = old.decode('utf-8').split('\n')
    ends = [l.endswith('\r') for l in was]
    bare, lines = [l.rstrip('\r') for l in was], text.split('\n')
    keep = [crlf * 2 > lf] * len(lines)
    if len(lines) + len(bare) < 20_000:
        for a, b, n in difflib.SequenceMatcher(None, bare, lines, autojunk=False).get_matching_blocks():
            keep[b:b + n] = ends[a:a + n]
    return '\n'.join(l + ('\r' if keep[i] and i < len(lines) - 1 else '') for i, l in enumerate(lines))

def op_write(root, rel, text, expect_mtime=None):
    """Save a note. A note that exists keeps its line endings, and one that is not UTF-8 is refused rather than
    written back with its unreadable bytes replaced."""
    need_text(text)
    full = resolve_rel(root, rel)
    if not full.lower().endswith('.md'):
        raise NotesError('notes_bad_path', 'notes are .md files')
    if expect_mtime is not None:
        if not os.path.exists(full):
            raise NotesError('notes_missing', 'the note was removed from disk')
        if mtime_ms(full) != need_number(expect_mtime, 'expectMtime'):
            raise NotesError('notes_conflict', 'the note changed on disk since it was read')
    if os.path.exists(full):
        old = read_bytes(full)[0]
        check_editable(full, old)
        text = like_before(text, old)
    atomic_write(full, text)
    return {'t': 'written', 'rel': rel, 'mtime': mtime_ms(full)}

FILE_MAX = 20 * 1024 * 1024
# Chrome refuses any reply from a native host over 1 MB, so a file is read in
# slices whose JSON form stays under this many bytes.
READ_BYTES = 900_000
# BFB_BACKUP_DIR overrides where backups go (the e2e harness points it into its throwaway profile).
BACKUP_DIR = os.environ.get('BFB_BACKUP_DIR') or os.path.expanduser('~/Library/Application Support/BetterFileBrowser/backups')
BACKUP_DAYS = 14

def op_file_write(root, rel, text, expect_mtime):
    """Save a text file inside a folder the person allowed for editing.

    The previous text is copied to a dated backup folder first (kept 14 days),
    so an edit outside git can still be undone. Unlike notes, any text file
    type is fine, but the file must already exist and stay under 20 MB."""
    need_text(text)
    full = resolve_rel(root, rel)
    if not os.path.isfile(full):
        raise NotesError('notes_missing', f'no such file: {rel}')
    if expect_mtime is None or mtime_ms(full) != need_number(expect_mtime, 'expectMtime'):
        raise NotesError('notes_conflict', 'the file changed on disk since it was read')
    if len(text.encode('utf-8')) > FILE_MAX:
        raise NotesError('notes_bad_path', 'files over 20 MB are not edited here')
    old = read_bytes(full)[0]
    if b'\0' in old[:8192]:
        raise NotesError('notes_bad_path', 'binary files are not edited here')
    check_editable(full, old)
    dst = back_up(full, old)
    # The editor works in \n; the file keeps the line endings it had.
    atomic_write(full, like_before(text, old))
    return {'t': 'written', 'rel': rel, 'mtime': mtime_ms(full), 'backup': dst}

def op_file_create(root, rel, text):
    """Put back a text file that went missing while it was edited. One that is there, whoever made it, is left
    alone (notes_exists), and the page then compares the two."""
    need_text(text)
    full = resolve_rel(root, rel)
    if len(text.encode('utf-8')) > FILE_MAX:
        raise NotesError('notes_bad_path', 'files over 20 MB are not edited here')
    write_bytes_atomic(full, text.encode('utf-8'), new=True)
    return {'t': 'written', 'rel': rel, 'mtime': mtime_ms(full)}

def back_up(full, old):
    """Keep a file's bytes as they were before a save; the copy's path."""
    day = time.strftime('%Y%m%d')
    now = time.time()
    dst = os.path.join(BACKUP_DIR, day, full.lstrip('/') + time.strftime('.%H%M%S', time.localtime(now)) + f'.{int(now * 1000) % 1000:03d}')
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    with open(dst, 'wb') as fh:
        fh.write(old)
    prune_backups()
    return dst

def prune_backups():
    """Drop backup days older than the keep window."""
    cutoff = time.strftime('%Y%m%d', time.localtime(time.time() - BACKUP_DAYS * 86400))
    try:
        for day in os.listdir(BACKUP_DIR):
            if day.isdigit() and day < cutoff:
                shutil.rmtree(os.path.join(BACKUP_DIR, day), ignore_errors=True)
    except OSError:
        pass

def op_file_read(root, rel, offset=None):
    """A text file and its time, in one reply (write_msg sends a large one in parts).

    A page opened before that asks for slices with an `offset`: it gets one slice, and `next` is what it
    sends back for the following one, or None at the end. It checks that every slice has the same time."""
    full = resolve_rel(root, rel)
    if not os.path.isfile(full):
        raise NotesError('notes_missing', f'no such file: {rel}')
    if os.path.getsize(full) > FILE_MAX:
        raise NotesError('notes_bad_path', 'files over 20 MB are not edited here')
    raw, mtime = read_bytes(full)
    check_editable(full, raw)
    text = raw.decode('utf-8').replace('\r\n', '\n')
    if offset is None:
        return {'t': 'file', 'rel': rel, 'text': text, 'mtime': mtime}
    start = max(0, need_number(offset, 'offset'))
    end = start + READ_BYTES
    while end > start + 1 and len(json.dumps(text[start:end], ensure_ascii=False).encode('utf-8')) > READ_BYTES:
        end = start + (end - start) * 3 // 4
    return {'t': 'file', 'rel': rel, 'text': text[start:end], 'mtime': mtime,
            'next': end if end < len(text) else None}

def op_file_stat(root, rel):
    """A file's modified time and size, so a watcher can skip re-reading an unchanged file."""
    full = resolve_rel(root, rel)
    if not os.path.isfile(full):
        raise NotesError('notes_missing', f'no such file: {rel}')
    return {'t': 'fstat', 'rel': rel, 'mtime': mtime_ms(full), 'size': os.path.getsize(full)}

def op_search(root, query):
    """Notes whose text holds every word of the query (any case), newest first, each with its first matching line."""
    words = [w for w in (query or '').lower().split() if w]
    hits = []
    if not words:
        return {'t': 'search', 'hits': hits}
    for full, _ in sorted(note_files(root), key=lambda n: -n[1].st_mtime):
        try:
            with open(full, 'r', encoding='utf-8', errors='replace') as fh:
                text = fh.read(512 * 1024)
        except OSError:
            continue
        low = text.lower()
        if all(w in low for w in words):
            line = next((l.strip() for l in text.splitlines() if any(w in l.lower() for w in words)), '')
            hits.append({'rel': os.path.relpath(full, root), 'line': line[:160]})
        if len(hits) >= 200:
            break
    return {'t': 'search', 'hits': hits}

def op_create(root, rel, text):
    full = resolve_rel(root, rel)
    if not full.lower().endswith('.md'):
        raise NotesError('notes_bad_path', 'notes are .md files')
    write_bytes_atomic(full, need_text(text).encode('utf-8'), new=True)
    return {'t': 'written', 'rel': rel, 'mtime': mtime_ms(full)}

def op_write_binary(root, rel, b64):
    need_text(b64, 'base64')
    full = resolve_rel(root, rel)
    if os.path.exists(full):
        raise NotesError('notes_exists', f'already exists: {rel}')
    try:
        data = base64.b64decode(b64, validate=True)
    except Exception:
        raise NotesError('notes_bad_path', 'attachment payload is not base64')
    if len(data) > 20 * 1024 * 1024:
        raise NotesError('notes_io', 'attachment over 20 MB')
    write_bytes_atomic(full, data, new=True)
    return {'t': 'written', 'rel': rel, 'mtime': mtime_ms(full)}

def op_rename(root, rel, to):
    src = resolve_rel(root, rel)
    dst = resolve_rel(root, to)
    if not os.path.isfile(src):
        raise NotesError('notes_missing', f'no such note: {rel}')
    if os.path.exists(dst):
        raise NotesError('notes_exists', f'already exists: {to}')
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    os.replace(src, dst)
    # The note's comments go with it.
    if os.path.exists(src + COMPANION) and not os.path.exists(dst + COMPANION):
        os.replace(src + COMPANION, dst + COMPANION)
    return {'t': 'renamed', 'rel': rel, 'to': to}

def op_delete(root, rel, notes=False):
    """Move a file to .trash with its comments. A note (`notes`) also sets aside the pictures only it uses;
    an ordinary file owns nothing but itself."""
    full = resolve_rel(root, rel)
    if not os.path.isfile(full):
        raise NotesError('notes_missing', f'no such note: {rel}')
    trash = os.path.join(root, '.trash')
    os.makedirs(trash, exist_ok=True)
    stamp = time.strftime('%Y%m%d-%H%M%S')
    # The name in .trash carries the note's folder, so a restore can put it back there.
    name = trash_name(os.path.relpath(full, root))
    dst = os.path.join(trash, f'{stamp}-{name}')
    n = 1
    while os.path.exists(dst):
        n += 1
        dst = os.path.join(trash, f'{stamp}.{n}-{name}')
    text = ''
    if notes:
        with open(full, encoding='utf-8', errors='replace') as fh:
            text = fh.read()
    shutil.move(full, dst)
    if os.path.exists(full + COMPANION):
        shutil.move(full + COMPANION, dst + COMPANION)
    if notes:
        set_aside_attachments(root, text, os.path.relpath(full, root))
    return {'t': 'deleted', 'rel': rel, 'trashed': os.path.relpath(dst, root)}

ATTACH_REF = re.compile(r'((?:[^()\s"\'<>\[\]]*/)?)attachments/([^)\s"\'<>\]]+)')

def attachment_names(text, rel=None):
    """The `attachments/` file names a text links to, in any link form, percent-decoded. The folder is flat,
    so a name that climbs out of it (`attachments/../../x`) is not an attachment. With `rel`, the note's own
    path, only links that lead from there to the notes folder's attachments count, not a neighbour's
    `sub/attachments`. A save links from the top of the notes folder."""
    from urllib.parse import unquote
    here = os.path.dirname(rel or '')
    if here == SAVED_DIR:
        here = ''
    names = {unquote(m.group(2)) for m in ATTACH_REF.finditer(text or '')
             if rel is None or os.path.normpath(os.path.join(here, unquote(m.group(1)))) == '.'}
    return {n for n in names if n not in ('.', '..') and '/' not in n and '\\' not in n}

def other_notes_link(root, name):
    """Whether any note or save still in the folder links to `attachments/<name>`. Deliberately generous:
    a file kept by mistake costs nothing, and one removed by mistake takes a picture from another note."""
    from urllib.parse import quote
    needles = {f'attachments/{name}', f'attachments/{quote(name)}'}
    for dirpath, dirs, files in os.walk(root):
        dirs[:] = [d for d in dirs if d not in ('.trash', '.git', 'attachments')]
        for f in files:
            if not f.lower().endswith(('.md', '.html', '.htm', '.txt')):
                continue
            try:
                with open(os.path.join(dirpath, f), encoding='utf-8', errors='replace') as fh:
                    body = fh.read()
            except OSError:
                continue
            if any(n in body for n in needles) or name in attachment_names(body):
                return True
    return False

def set_aside_attachments(root, text, rel):
    """A deleted note owns nothing by file name: each file it linked to goes to .trash/attachments only
    when no other note or save links to it, so a restore can bring it back."""
    for name in attachment_names(text, rel):
        src = os.path.join(root, 'attachments', name)
        if os.path.dirname(os.path.realpath(src)) != os.path.realpath(os.path.join(root, 'attachments')) or not os.path.isfile(src):
            continue
        if other_notes_link(root, name):
            continue
        keep = os.path.join(root, '.trash', 'attachments')
        os.makedirs(keep, exist_ok=True)
        if not os.path.exists(os.path.join(keep, name)):
            shutil.move(src, os.path.join(keep, name))

def bring_back_attachments(root, text, rel):
    """The files a restored note links to that were set aside with it go back to attachments/."""
    for name in attachment_names(text, rel):
        held = os.path.join(root, '.trash', 'attachments', name)
        dst = os.path.join(root, 'attachments', name)
        if os.path.isfile(held) and not os.path.exists(dst):
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.move(held, dst)

TRASH_STAMP = re.compile(r'^(\d{8}-\d{6})(?:\.\d+)?-(.+)$')

def trash_name(rel):
    """A note's path folded into one file name: `sub/old.md` becomes `sub%2Fold.md`."""
    return rel.replace('%', '%25').replace(os.sep, '%2F')

def trash_rel(name):
    """The note path a .trash file name stands for; names from before folders were kept are bare."""
    return name.replace('%2F', '/').replace('%25', '%')

def op_trash_list(root):
    """The notes in <root>/.trash, newest first, each with the name it had before it was deleted."""
    trash = os.path.join(root, '.trash')
    out = []
    if os.path.isdir(trash):
        for f in os.listdir(trash):
            full = os.path.join(trash, f)
            if not f.lower().endswith('.md') or f.startswith('.') or not os.path.isfile(full):
                continue
            m = TRASH_STAMP.match(f)
            st = os.stat(full)
            when = int(st.st_mtime * 1000)
            if m:
                try: when = int(time.mktime(time.strptime(m.group(1), '%Y%m%d-%H%M%S')) * 1000)
                except ValueError: pass
            out.append({'trashed': '.trash/' + f, 'name': trash_rel(m.group(2)) if m else f, 'title': note_title(full),
                        'size': st.st_size, 'mtime': int(st.st_mtime * 1000), 'deleted': when})
    out.extend(history_deleted(root, [os.path.basename(n['trashed']) for n in out]))
    out.sort(key=lambda n: -n['deleted'])
    return {'t': 'trash', 'notes': out}

def op_restore(root, trashed, to, notes=False):
    """Move a deleted note back out of .trash, with its comments. It goes to `to` when that is free,
    otherwise under a numbered name beside it, so a restore never overwrites a note."""
    if isinstance(trashed, str) and trashed.startswith('git:'):
        return restore_from_history(root, trashed, to)
    src = resolve_rel(root, trashed)
    trash = os.path.join(root, '.trash')
    if os.path.dirname(src) != trash or not os.path.isfile(src):
        raise NotesError('notes_missing', f'no such note in .trash: {trashed}')
    m = TRASH_STAMP.match(os.path.basename(src))
    want = to if isinstance(to, str) and to else (trash_rel(m.group(2)) if m else os.path.basename(src))
    dst = resolve_rel(root, want)
    if dst == trash or dst.startswith(trash + os.sep):
        raise NotesError('notes_bad_path', 'a note is not restored into .trash')
    stem, ext = os.path.splitext(dst)
    n = 1
    while os.path.exists(dst):
        n += 1
        dst = f'{stem} ({n}){ext}'
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    os.replace(src, dst)
    if os.path.exists(src + COMPANION) and not os.path.exists(dst + COMPANION):
        os.replace(src + COMPANION, dst + COMPANION)
    if notes:
        with open(dst, encoding='utf-8', errors='replace') as fh:
            bring_back_attachments(root, fh.read(), trash_rel(m.group(2)) if m else os.path.relpath(dst, root))
    return {'t': 'restored', 'rel': os.path.relpath(dst, root), 'trashed': trashed}

def op_purge(root, trashed):
    """Remove one deleted note for good: into the macOS Trash, so even that can be undone."""
    src = resolve_rel(root, trashed)
    trash = os.path.join(root, '.trash')
    if os.path.dirname(src) != trash or not os.path.isfile(src):
        raise NotesError('notes_missing', f'no such note in .trash: {trashed}')
    bin_dir = os.environ.get('BFB_TRASH_DIR') or os.path.expanduser('~/.Trash')   # the override keeps tests out of the real Trash
    os.makedirs(bin_dir, exist_ok=True)
    for f in (src, src + COMPANION):
        if not os.path.exists(f):
            continue
        dst = os.path.join(bin_dir, os.path.basename(f))
        n = 1
        while os.path.exists(dst):
            n += 1
            dst = os.path.join(bin_dir, f'{n}-{os.path.basename(f)}')
        shutil.move(f, dst)
    return {'t': 'purged', 'trashed': trashed}

def history_deleted(root, seen):
    """Notes whose file was deleted in the last 300 commits (by anyone, on any device) and are neither in the
    folder nor in .trash, each with its last text. `seen` is the file names already in .trash."""
    out = git_out(root, ['log', '-300', '--diff-filter=D', '--name-only', '--format=%x00%H%x09%ct', '--', '*.md']) or ''
    prefix = git_out(root, ['rev-parse', '--show-prefix']) or ''
    prefix = prefix.strip()
    found, names = [], set()
    for block in out.split('\0'):
        lines = [l for l in block.splitlines() if l.strip()]
        if not lines or '\t' not in lines[0]:
            continue
        sha, ct = lines[0].split('\t', 1)
        for path in lines[1:]:
            if prefix and not path.startswith(prefix):
                continue
            rel = path[len(prefix):]
            if '/' in rel or rel.startswith('.') or rel in names or os.path.exists(os.path.join(root, rel)):
                continue
            if any(t.endswith('-' + trash_name(rel)) for t in seen):
                continue
            text = git_out(root, ['show', f'{sha}^:{path}'])
            if text is None:
                continue
            names.add(rel)
            when = int(ct) * 1000 if ct.isdigit() else 0
            found.append({'trashed': f'git:{sha}:{rel}', 'name': rel, 'title': notefmt_title(rel, text),
                          'size': len(text.encode('utf-8')), 'mtime': when, 'deleted': when, 'history': True})
    return found

def notefmt_title(rel, text):
    """What the list calls a deleted note, read from its last text the way note_title reads a file."""
    name = os.path.basename(rel)[:-3] if rel.lower().endswith('.md') else os.path.basename(rel)
    try:
        n = notefmt.parse(text, name)
        return n['title'] if n['title'] or n['conflicted'] else notefmt._derive_title(n['body'], name)
    except Exception:
        return name

def restore_from_history(root, trashed, to):
    """Put back a note that was deleted somewhere else, from the commit that still had it, with its pictures."""
    m = re.match(r'^git:([0-9a-f]{7,40}):(.+)$', trashed)
    if not m:
        raise NotesError('notes_missing', f'no such deleted note: {trashed}')
    sha, rel = m.group(1), m.group(2)
    prefix = (git_out(root, ['rev-parse', '--show-prefix']) or '').strip()
    text = git_out(root, ['show', f'{sha}^:{prefix}{rel}'])
    if text is None:
        raise NotesError('notes_missing', f'no such deleted note: {trashed}')
    want = to if isinstance(to, str) and to else rel
    dst = resolve_rel(root, want)
    stem, ext = os.path.splitext(dst)
    n = 1
    while os.path.exists(dst):
        n += 1
        dst = f'{stem} ({n}){ext}'
    atomic_write(dst, text)
    for name in attachment_names(text, rel):
        out = os.path.join(root, 'attachments', name)
        if os.path.exists(out) or '/' in name:
            continue
        try:
            r = subprocess.run(['git', '-C', root, 'show', f'{sha}^:{prefix}attachments/{name}'], capture_output=True, timeout=10)
        except (OSError, subprocess.TimeoutExpired):
            continue
        if r.returncode == 0:
            os.makedirs(os.path.dirname(out), exist_ok=True)
            write_bytes_atomic(out, r.stdout)
    return {'t': 'restored', 'rel': os.path.relpath(dst, root), 'trashed': trashed}

PI_HOST = '100.65.188.9'  # used only when the csync agent cannot be asked
PI_PORT = 8792

def pi_host():
    """Where the Pi is: the csync agent on this Mac knows, so ask it; fall back to the last known address."""
    import urllib.request
    try:
        with urllib.request.urlopen('http://127.0.0.1:8790/local/pi', timeout=1) as r:
            ip = json.loads(r.read().decode('utf-8')).get('ip')
            if ip:
                return ip
    except (OSError, ValueError):
        pass
    return PI_HOST

def pi_token():
    """The Pi's mesh token from the owner's csync config, or None. It is read here and never leaves this process."""
    path = os.environ.get('BFB_PI_TOKEN_FILE') or os.path.expanduser('~/.config/csync/mesh.token')
    try:
        with open(path, encoding='utf-8') as fh:
            t = fh.read().strip()
    except OSError:
        return None
    return t or None

def pi_screen_text(s):
    """At most 4000 characters, cut after a whole word, as the Pi expects."""
    if len(s) <= 4000:
        return s
    head = s[:4000]
    cut = max(head.rfind(c) for c in (' ', '\n', '\t'))
    return head[:cut].strip() if cut > 0 else head

def op_pi_show(root, rel):
    """Put a note's words on the Raspberry Pi's screen. The Pi may be off or out of reach: that comes back as a
    plain sentence with ok false, never an error and never a hang (a five second limit)."""
    import urllib.request, urllib.error, socket
    full = resolve_rel(root, rel)
    n = parsed_note(full)
    if n is None:
        raise NotesError('notes_missing', f'no such note: {rel}')
    token = pi_token()
    if not token:
        return {'t': 'pi', 'ok': False, 'message': 'The Pi was not reached: there is no mesh token at ~/.config/csync/mesh.token.'}
    title, body = (n['title'] or '').strip(), (n['body'] or '').strip()
    text = pi_screen_text(body) if body else title
    if not text:
        return {'t': 'pi', 'ok': False, 'message': 'This note has no words to show.'}
    base = os.environ.get('BFB_PI_BASE') or f'http://{pi_host()}:{PI_PORT}'
    req = urllib.request.Request(base + '/v1/display/show', data=json.dumps({'title': title, 'text': text}).encode('utf-8'),
                                 headers={'Content-Type': 'application/json', 'X-Csync-Token': token}, method='POST')
    try:
        with urllib.request.urlopen(req, timeout=5) as r:
            raw = r.read()
    except urllib.error.HTTPError as e:
        if e.code in (401, 403):
            return {'t': 'pi', 'ok': False, 'message': 'The Pi did not accept the mesh token.'}
        return {'t': 'pi', 'ok': False, 'message': f'The Pi said no ({e.code}).'}
    except (urllib.error.URLError, socket.timeout, TimeoutError, ConnectionError, OSError):
        return {'t': 'pi', 'ok': False, 'message': 'The Pi did not answer. Is it on and on Tailscale? Nothing was changed.'}
    try:
        lit = json.loads(raw.decode('utf-8')).get('sentToDisplay', True)
    except (ValueError, AttributeError):
        lit = True
    return {'t': 'pi', 'ok': True, 'message': 'Showing on the Pi screen.' if lit else 'Sent. The Pi screen is off.'}

def in_repo(root):
    """Whether the notes folder is a git repository or sits inside one, as mnt-sync's notes/ does."""
    here = os.path.realpath(root)   # ~/Notes is a link into the clone, and the repository is found from where it points
    while True:
        if os.path.exists(os.path.join(here, '.git')):
            return True
        parent = os.path.dirname(here)
        if parent == here:
            return False
        here = parent

def git_out(root, args):
    """git's output in the notes folder, or None when the folder is not in a repository or git says no."""
    import subprocess
    if not in_repo(root):
        return None
    try:
        r = subprocess.run(['git', '-C', root, '-c', 'core.quotepath=off'] + args, capture_output=True, text=True, timeout=10,
                           env={**os.environ, 'GIT_TERMINAL_PROMPT': '0'})
    except (OSError, subprocess.TimeoutExpired):
        return None
    return r.stdout if r.returncode == 0 else None

def op_history(root, rel):
    """Every saved version of a note, newest first. A folder that is not a repository has none."""
    resolve_rel(root, rel)
    versions = []
    # --follow keeps the versions a note had under its earlier file name.
    for line in (git_out(root, ['log', '--follow', '--format=%h%x09%ct%x09%s', '--', rel]) or '').splitlines():
        parts = line.split('\t', 2)
        if len(parts) == 3 and parts[1].isdigit():
            versions.append({'sha': parts[0], 'when': int(parts[1]) * 1000, 'reason': parts[2]})
    return {'t': 'history', 'rel': rel, 'versions': versions, 'repo': in_repo(root)}

def renamed_paths(root, rel, sha):
    """The file names a note had at one commit, found by following its renames."""
    out = git_out(root, ['log', '--follow', '--format=%x00%h', '--name-only', '--', rel]) or ''
    for block in out.split('\0'):
        lines = [l for l in block.splitlines() if l.strip()]
        if lines and (sha.startswith(lines[0]) or lines[0].startswith(sha)):
            return lines[1:]
    return []

def op_version(root, rel, sha):
    resolve_rel(root, rel)
    if not isinstance(sha, str) or not sha.isalnum():
        raise NotesError('notes_bad_path', 'a version is named by its commit hash')
    # git names a file from the top of the repository, so a bare `plan.md` would be the one at the top, not this
    # folder's. The log's own name for the file at that commit comes first: it is right across a rename too.
    prefix = (git_out(root, ['rev-parse', '--show-prefix']) or '').strip()
    for name in [*renamed_paths(root, rel, sha), prefix + os.path.normpath(rel)]:
        text = git_out(root, ['show', f'{sha}:{name}'])
        if text is not None:
            break
    if text is None:
        raise NotesError('notes_missing', f'no version {sha} of {rel}')
    return {'t': 'version', 'rel': rel, 'sha': sha, 'text': text}

# A file or a folder from one chooser. AppleScript's own choosers take one or
# the other, so this asks AppKit through JavaScript for Automation.
PICK_ANY = """
ObjC.import('AppKit');
var p = $.NSOpenPanel.openPanel;
p.canChooseFiles = true; p.canChooseDirectories = true; p.allowsMultipleSelection = false;
p.message = 'Open a file or folder';
if (START) p.directoryURL = $.NSURL.fileURLWithPath(START);
$.NSApplication.sharedApplication.activateIgnoringOtherApps(true);
p.runModal == $.NSModalResponseOK ? ObjC.unwrap(p.URLs.objectAtIndex(0).path) : '';
"""

def run_picker(start, kind=None):
    """Ask macOS for a folder (or, with kind 'any', a file or a folder) and
    return its path, a folder ending in /; empty text when the person cancels."""
    if kind == 'any':
        here = os.path.realpath(os.path.expanduser(start)) if isinstance(start, str) and start else ''
        if here and not os.path.isdir(here): here = os.path.dirname(here)
        r = subprocess.run(['osascript', '-l', 'JavaScript', '-e', PICK_ANY.replace('START', json.dumps(here))], capture_output=True, text=True)
        if r.returncode != 0:
            raise NotesError('notes_io', r.stderr.strip() or 'the chooser failed')
        p = r.stdout.strip()
        return (p.rstrip('/') + '/') if p and os.path.isdir(p) else p
    where = ''
    if isinstance(start, str) and os.path.isdir(os.path.expanduser(start)) and not any(c in start for c in '"\\'):
        where = f' default location (POSIX file "{os.path.realpath(os.path.expanduser(start))}")'
    script = ['tell application "System Events"', 'activate',
              f'set p to POSIX path of (choose folder with prompt "Choose your notes folder"{where})',
              'end tell', 'return p']
    args = ['osascript']
    for line in script: args += ['-e', line]
    r = subprocess.run(args, capture_output=True, text=True)
    if r.returncode != 0:
        if 'User canceled' in r.stderr: return ''
        raise NotesError('notes_io', r.stderr.strip() or 'the folder chooser failed')
    return r.stdout.strip().rstrip('/') or '/'

COMPANION = '.bfb.json'

def _docs():
    """The bfb-docs store, imported on first use so notes never pay for it."""
    sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
    import docs_store
    return docs_store

# The page counts text in UTF-16 units, where an emoji or other character
# outside the basic plane is two; Python counts it as one. Comment positions
# cross that line here, both ways, so stored anchors stay in characters and
# the page gets numbers it can slice its own string with. Without this, every
# comment after an emoji landed that many characters early.
class _Units:
    def __init__(self, text):
        self.wide = [i for i, ch in enumerate(text) if ord(ch) > 0xFFFF]
    def to_py(self, n):
        """A page (UTF-16) offset as a character offset."""
        lo, hi = 0, len(self.wide)
        while lo < hi:   # astral characters wholly before the offset, each one unit too many
            mid = (lo + hi) // 2
            if self.wide[mid] + mid + 2 <= n: lo = mid + 1
            else: hi = mid
        return n - lo
    def to_page(self, i):
        """A character offset as a page (UTF-16) offset."""
        return i + bisect.bisect_left(self.wide, i)

def _page_ops(text, ops):
    """Spans in operations from the page, turned into character offsets in this text."""
    u = _Units(text)
    out = []
    for o in ops:
        o = dict(o)
        for k in ('start', 'end'):
            if isinstance(o.get(k), int): o[k] = u.to_py(o[k])
        out.append(o)
    return out

def _page_places(text, threads):
    """Thread positions in a reply, turned into page (UTF-16) offsets in the text they were found in."""
    u = _Units(text)
    if not u.wide:
        return threads
    def fix(d):
        if isinstance(d, dict) and isinstance(d.get('offset'), int):
            end = d['offset'] + (d.get('length') or 0)
            d['offset'] = u.to_page(d['offset'])
            if isinstance(d.get('length'), int): d['length'] = u.to_page(end) - d['offset']
        if isinstance(d, dict) and 'near' in d: d['near'] = u.to_page(d['near'])
        if isinstance(d, dict) and 'places' in d: d['places'] = [u.to_page(p) for p in d['places']]
    for t in threads:
        fix(t.get('place'))
        a = t.get('anchor') or {}
        if isinstance(a.get('offset'), int):
            a['offset'] = u.to_page(a['offset'])
        fix(a.get('lastSeen'))
    return threads

def _comments_reply(rel, v):
    """What the page gets. `stamp` is the version of the companion these threads came from, so the page can tell
    whether the file it polls has moved on since."""
    return {'t': 'comments', 'rel': rel, 'threads': _page_places(v['text'], v['threads']), 'where': v['where'],
            'companion': v['path'], 'stamp': v['stamp'], 'notes': v['notes'], 'doc': v['doc']}

def op_comments_read(root, rel):
    """Every thread on a document, each with where it sits in the text now."""
    full = resolve_rel(root, rel)
    if not os.path.isfile(full):
        raise NotesError('notes_missing', f'no such file: {rel}')
    S = _docs()
    try:
        S.finish_accept(full)
        return _comments_reply(rel, S.view(full))
    except S.DocsError as e:
        raise NotesError(e.code, str(e))

def op_comments_write(root, rel, ops):
    """Apply comment operations as the owner and return the threads after them.
    The document itself is never written here."""
    full = resolve_rel(root, rel)
    if not os.path.isfile(full):
        raise NotesError('notes_missing', f'no such file: {rel}')
    if not isinstance(ops, list) or not all(isinstance(o, dict) and o.get('op') for o in ops):
        raise NotesError('notes_bad_op', 'ops must be a list of operations')
    S = _docs()
    try:
        results, _, _, notes = S.write(full, lambda text: _page_ops(text, ops), S.whoami('user')[0])
        out = _comments_reply(rel, S.view(full))
    except S.DocsError as e:
        raise NotesError(e.code, str(e))
    except ValueError as e:
        raise NotesError('notes_bad_op', str(e))
    out['results'] = results
    out['notes'] = notes + out['notes']
    return out

def op_suggest_accept(root, rel, thread, comment, start, end, expect_mtime):
    """Put a suggested edit into the document as the owner: the document, its backup and the decision together,
    or nothing. `start` and `end` are where the page shows the words it replaces, in the file as of expectMtime."""
    full = resolve_rel(root, rel)
    if not os.path.isfile(full):
        raise NotesError('notes_missing', f'no such file: {rel}')
    start, end = need_number(start, 'start'), need_number(end, 'end')
    old, mtime = read_bytes(full)
    if mtime != need_number(expect_mtime, 'expectMtime'):
        raise NotesError('notes_conflict', 'the file changed on disk since it was read')
    check_editable(full, old)
    def span(text):
        u = _Units(text)
        return u.to_py(start), u.to_py(end)
    def save(text):
        back_up(full, old)
        atomic_write(full, like_before(text, old))
    S = _docs()
    try:
        (_, _, _, notes), text = S.accept(full, need_text(thread, 'thread'), need_text(comment, 'comment'), span, S.whoami('user')[0], save)
        out = _comments_reply(rel, S.view(full))
    except S.DocsError as e:
        raise NotesError(e.code, str(e))
    out['notes'] = notes + out['notes']
    out['text'] = text
    out['mtime'] = mtime_ms(full)
    return out

def op_finder_places():
    """What Finder's sidebar shows now: the favourites in their order, then mounted disks.
    macOS answers this for any program; the list's own file would need Full Disk Access.
    BFB_FINDER_PLACES names a JSON file to answer from instead, for tests."""
    fake = os.environ.get('BFB_FINDER_PLACES')
    import net_disks
    if fake:
        with open(fake, encoding='utf-8') as fh: return {'t': 'finderPlaces', 'network': net_disks.listed(), **json.load(fh)}
    import ctypes
    from ctypes import c_void_p as P, c_uint32, c_long, c_bool, c_char_p, byref
    cf = ctypes.CDLL('/System/Library/Frameworks/CoreFoundation.framework/CoreFoundation')
    cs = ctypes.CDLL('/System/Library/Frameworks/CoreServices.framework/CoreServices')
    for lib, name, res, args in (
        (cf, 'CFArrayGetCount', c_long, [P]), (cf, 'CFArrayGetValueAtIndex', P, [P, c_long]), (cf, 'CFRelease', None, [P]),
        (cf, 'CFStringGetCString', c_bool, [P, c_char_p, c_long, c_uint32]), (cf, 'CFURLGetFileSystemRepresentation', c_bool, [P, c_bool, c_char_p, c_long]),
        (cs, 'LSSharedFileListCreate', P, [P, P, P]), (cs, 'LSSharedFileListCopySnapshot', P, [P, P]),
        (cs, 'LSSharedFileListItemCopyDisplayName', P, [P]), (cs, 'LSSharedFileListItemCopyResolvedURL', P, [P, c_uint32, P])):
        fn = getattr(lib, name); fn.restype, fn.argtypes = res, args
    def read(kind):
        out, lst = [], cs.LSSharedFileListCreate(None, P.in_dll(cs, kind), None)
        if not lst: return out
        seed = c_uint32(0)
        snap = cs.LSSharedFileListCopySnapshot(lst, byref(seed))
        for i in range(cf.CFArrayGetCount(snap) if snap else 0):
            item = cf.CFArrayGetValueAtIndex(snap, i)
            url = cs.LSSharedFileListItemCopyResolvedURL(item, 3, None)   # never asks the person anything, never mounts a disk
            if not url: continue
            path, label = ctypes.create_string_buffer(4096), ctypes.create_string_buffer(1024)
            ok = cf.CFURLGetFileSystemRepresentation(url, True, path, 4096)
            cf.CFRelease(url)
            name = cs.LSSharedFileListItemCopyDisplayName(item)
            if name: cf.CFStringGetCString(name, label, 1024, 0x08000100); cf.CFRelease(name)
            full = path.value.decode('utf-8', 'replace')
            if ok and full.startswith('/') and os.path.isdir(full):
                out.append({'path': full, 'label': label.value.decode('utf-8', 'replace') or os.path.basename(full)})
        if snap: cf.CFRelease(snap)
        cf.CFRelease(lst)
        return out
    # Which disks are joined comes from the system's table, since touching one whose device has gone would hang.
    network = net_disks.listed()
    added = {d['path'] for d in network}
    disks = [{'path': p, 'label': p[len('/Volumes/'):]} for p in sorted(net_disks.mounted()) if re.fullmatch(r'/Volumes/[^/.][^/]*', p) and p not in added]
    return {'t': 'finderPlaces', 'favourites': read('kLSSharedFileListFavoriteItems'), 'disks': disks, 'network': network}

def op_net_disk(msg):
    """Add, remove or join a network disk, and find ones to add. Every answer carries the list as it is then."""
    import net_disks
    action, address, share = msg.get('action') or 'list', msg.get('address'), msg.get('share')
    extra = {}
    try:
        if action == 'devices': extra = {'devices': net_disks.devices()}
        elif action == 'shares': extra = {'shares': net_disks.shares(address)}
        elif action == 'add': net_disks.add(msg.get('device'), address, msg.get('shares'))
        elif action == 'remove': net_disks.remove(address, share)
        elif action == 'connect': extra = {'path': net_disks.connect(address, share)}
        elif action != 'list': raise NotesError('notes_bad_op', f'unknown disk action {action!r}')
    except net_disks.DiskError as e:
        raise NotesError(e.code, str(e))
    return {'t': 'netDisk', 'disks': net_disks.listed(), **extra}

def find_stream(msg):
    """A search's batches as they are found. Closing the page closes this program's input, which ends the search."""
    q = dict(msg.get('q') or {})
    home = os.path.expanduser('~')
    q['roots'] = [os.path.expanduser(r) for r in q.get('roots') or []]
    try:
        search = find_files.Search(q, home)
        def until_closed():
            # A raw read. A thread waiting on sys.stdin.buffer holds its lock, and Python aborts if the search ends first.
            os.read(0, 1)
            search.stop()
            os._exit(0)
        if msg.get('stream'):
            threading.Thread(target=until_closed, daemon=True).start()
        yield from search.run()
    except find_files.SearchError as e:
        yield {'t': 'error', 'code': e.code, 'message': str(e)}

def op_find(msg):
    """The whole search in one reply, for a page that cannot stream (the phone). It stops after ten seconds."""
    out, began = {'t': 'found', 'files': [], 'names': []}, time.monotonic()
    for m in find_stream(msg):
        if m['t'] == 'error': return m
        out['files'] += m.get('files', [])
        out['names'] += m.get('names', [])
        if m['t'] == 'end': out['end'] = m
        if time.monotonic() - began > 10: break
    out['files'] = out['files'][:150]
    out['names'] = out['names'][:150]
    out.setdefault('end', {'t': 'end', 'ms': 10000, 'capped': True, 'copies': 0})
    return out

def op_doc_icons(path):
    """The lines of front matter that pick an icon (`bfb-icon`, `bfb-color`, and a
    note's `color`), for every Markdown file right inside a folder that has one.
    Only the first 4 KB of each is read."""
    icons = {}
    try:
        with os.scandir(path) as rows:
            files = [e for e in rows if e.name.lower().endswith(('.md', '.mdx', '.markdown')) and e.is_file()]
    except OSError:
        return {'t': 'docIcons', 'icons': {}}
    for e in files[:5000]:
        try:
            with open(e.path, 'rb') as fh:
                head = fh.read(4096)
        except OSError:
            continue
        if not head.startswith(b'---') or b'\nbfb-' not in head:
            continue
        top = head.decode('utf-8', 'replace').replace('\r\n', '\n').split('\n---', 1)[0]
        picked = re.findall(r'^(?:bfb-icon|bfb-color|color):.*$', top, re.M)
        if any(l.startswith('bfb-') for l in picked):
            icons[e.name] = '\n'.join(picked)
    return {'t': 'docIcons', 'icons': icons}


def op_pdf(html):
    if not isinstance(html, str) or not html.strip():
        return {'t': 'error', 'code': 'notes_bad_op', 'message': 'no page to print'}
    import print_pdf
    try:
        return {'t': 'pdf', 'base64': base64.b64encode(print_pdf.to_pdf(html)).decode('ascii')}
    except (print_pdf.PrintError, OSError) as e:
        return {'t': 'error', 'code': 'notes_io', 'message': str(e)}


def op_picture(html):
    if not isinstance(html, str) or not html.strip():
        return {'t': 'error', 'code': 'notes_bad_op', 'message': 'no page to picture'}
    import page_picture
    try:
        return {'t': 'picture', 'base64': base64.b64encode(page_picture.to_png(html)).decode('ascii')}
    except (page_picture.PictureError, OSError) as e:
        return {'t': 'error', 'code': 'notes_io', 'message': str(e)}


def op_docs_index():
    """Every document with comments that bfb or the CLI has written, for the Docs lens."""
    rows = []
    for comp, row in _docs().read_index().get('docs', {}).items():
        rows.append({**row, 'companion': comp, 'exists': os.path.exists(row.get('doc', ''))})
    return {'t': 'docsIndex', 'docs': rows}

def op_comments_search(query):
    """Comment threads, in every document the comment index knows, whose text holds every word of the query.
    Each hit names the document, the words commented on, and the matching line; newest document first, at most 100."""
    words = [w for w in (query or '').lower().split() if w]
    hits = []
    if not words:
        return {'t': 'commentsSearch', 'hits': hits}
    store = _docs()
    rows = sorted(store.read_index().get('docs', {}).values(), key=lambda r: r.get('updated') or '', reverse=True)
    for row in rows:
        doc = row.get('doc', '')
        if not doc or not os.path.exists(doc):
            continue
        try:
            data = store.load(doc)[0]
        except Exception:
            continue
        block = (data or {}).get('comments')
        for th in (block.get('threads', []) if isinstance(block, dict) else []):
            texts = [c.get('text', '') for c in th.get('comments', []) if not c.get('deleted')]
            hay = ' '.join(texts + [(th.get('anchor') or {}).get('exact', '')]).lower()
            if all(w in hay for w in words):
                line = next((t for t in texts if any(w in t.lower() for w in words)), texts[0] if texts else '')
                hits.append({'doc': doc, 'thread': th.get('id'), 'anchor': (th.get('anchor') or {}).get('exact', '')[:120],
                             'line': line.replace('\n', ' ')[:160], 'status': th.get('status', 'open')})
                if len(hits) >= 100:
                    return {'t': 'commentsSearch', 'hits': hits}
    return {'t': 'commentsSearch', 'hits': hits}

DP_VERBS = ('compose', 'submit', 'seen', 'parse')
# BFB_DP_BIN overrides gcc's command (the tests point it at a stub).
DP_BIN = os.environ.get('BFB_DP_BIN') or os.path.expanduser('~/.claude/scripts/decision-page/decision-page.sh')

# gcc's exit codes: 3 the page is already answered, 4 its page server is down
# and nothing was written.
DP_EXIT_CODES = {3: 'dp_conflict', 4: 'dp_unavailable'}

def op_dp(verb, slug, payload):
    """Hand a decision page's answer work to gcc's own command and relay its reply.

    bfb never composes, parses or writes an answer itself. compose sends the
    picks as JSON and gets the answer text back as {answer}; parse sends
    {answer} and gets the picks back; submit sends {answer, replace} and gets
    the server's reply with how the asker was told; seen sends nothing.
    A refusal comes back as a stable code read from gcc's exit status."""
    if verb not in DP_VERBS:
        raise NotesError('notes_bad_op', f'unknown decision-page verb {verb!r}')
    if not isinstance(slug, str) or not re.fullmatch(r'[a-z0-9][a-z0-9._-]{0,80}', slug):
        raise NotesError('notes_bad_path', 'not a decision page name')
    if not os.path.isfile(DP_BIN) or not os.access(DP_BIN, os.X_OK):
        raise NotesError('dp_unavailable', 'the decision-page command is not installed')
    payload = payload if isinstance(payload, dict) else {}
    args, stdin = [DP_BIN, verb, slug], ''
    if verb == 'compose':
        stdin = json.dumps(payload)
    elif verb in ('parse', 'submit'):
        stdin = payload.get('answer') if isinstance(payload.get('answer'), str) else ''
        if verb == 'submit':
            args += ['--via', 'page'] + (['--replace'] if payload.get('replace') is True else [])
    try:
        run = subprocess.run(args, input=stdin, capture_output=True, text=True, timeout=30)
    except subprocess.TimeoutExpired:
        raise NotesError('dp_unavailable', 'the decision-page command did not answer in 30 seconds')
    if verb == 'compose' and run.returncode == 0:
        return {'t': 'dp', 'verb': verb, 'slug': slug, 'result': {'answer': run.stdout.rstrip('\n')}}
    try:
        out = json.loads(run.stdout) if run.stdout.strip() else {}
    except ValueError:
        out = {'text': run.stdout}
    if run.returncode != 0:
        code = DP_EXIT_CODES.get(run.returncode) or (out.get('code') if isinstance(out, dict) else None) or 'dp_failed'
        msg = run.stderr.strip() or (out.get('message') or out.get('error') if isinstance(out, dict) else None) or f'exit {run.returncode}'
        raise NotesError(code, msg)
    return {'t': 'dp', 'verb': verb, 'slug': slug, 'result': out}

# BFB_DP_REGISTRY overrides where gcc keeps decision pages (the walks use a copy).
DP_REGISTRY = os.environ.get('BFB_DP_REGISTRY') or os.path.expanduser('~/.claude/assets/decision-pages')
DP_FRESH_S = 7 * 24 * 3600
DP_REACH = ('hot', 'cold', 'absent')

def _dp_reach():
    """Whether the agent behind each pending page can still be woken, from
    gcc's `decision-page.sh reach` in one call: {slug: hot|cold|absent}.
    None when the command is missing or fails, which the lens shows as unknown."""
    if not os.path.isfile(DP_BIN) or not os.access(DP_BIN, os.X_OK):
        return None
    try:
        run = subprocess.run([DP_BIN, 'reach'], capture_output=True, text=True, timeout=10)
        out = json.loads(run.stdout) if run.returncode == 0 else None
    except (subprocess.TimeoutExpired, ValueError):
        return None
    return out if isinstance(out, dict) else None

DP_TOLD = ('requested', 'queued', 'undelivered', 'no-origin')

def _dp_told(d):
    """Whether the agent that asked was told of the answer, from the page server's .notify.json; None when not recorded."""
    try:
        with open(os.path.join(d, '.notify.json'), encoding='utf-8') as f:
            st = (json.load(f) or {}).get('state')
    except (OSError, ValueError, AttributeError):
        return None
    return st if st in DP_TOLD else None

GOALS_DIR = os.environ.get('BFB_GOALS_DIR') or os.path.expanduser('~/.claude/goals/by-id')

# An ask nobody has touched for this long leaves the list, as an unanswered decision page does.
GOAL_ASK_DAYS = 5

def _goal_asks():
    """What agents left for the owner to do on each live goal, newest first.
    Read only: gcc's own command writes the goal records."""
    out = []
    try:
        names = [n for n in os.listdir(GOALS_DIR) if n.endswith('.json')]
    except OSError:
        return out
    for n in names:
        try:
            with open(os.path.join(GOALS_DIR, n), encoding='utf-8') as f:
                g = json.load(f)
        except (OSError, ValueError):
            continue
        if not isinstance(g, dict) or g.get('status') != 'live':
            continue
        for t in g.get('tasks') or []:
            gate = t.get('gate') or {}
            if t.get('state') != 'owner-gate' or t.get('closed') or not gate.get('text'):
                continue
            out.append({'goal': g.get('id'), 'project': os.path.basename((g.get('cwd') or '').rstrip('/')), 'outcome': g.get('outcome') or '', 'row': str(t.get('id')),
                        'ask': gate['text'], 'do': gate.get('do'), 'about': t.get('subject'),
                        'at': t.get('updated') or t.get('created') or ''})
    since = time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime(time.time() - GOAL_ASK_DAYS * 86400))
    out = [r for r in out if r['at'] >= since]
    out.sort(key=lambda r: r['at'], reverse=True)
    return out

def op_dp_pages():
    """Every decision page in gcc's registry with whether it waits on the owner,
    for the Decisions lens. Read only: the lens never writes the registry.

    A page waits when gcc listed it as pending, or when it is under a week old
    and unanswered, since agents forget to mark a page pending. A waiting page
    gcc lists as pending also says whether its agent can be reached."""
    pending = set()
    try:
        with open(os.path.join(DP_REGISTRY, '.pending.txt'), encoding='utf-8') as f:
            pending = {ln.strip() for ln in f if ln.strip()}
    except OSError:
        pass
    now = time.time()
    rows = []
    try:
        slugs = sorted(os.listdir(DP_REGISTRY))
    except OSError:
        raise NotesError('dp_unavailable', f'no decision pages at {DP_REGISTRY}')
    for slug in slugs:
        d = os.path.join(DP_REGISTRY, slug)
        cfg_path = os.path.join(d, 'config.json')
        if slug.startswith('.') or not os.path.isfile(cfg_path):
            continue
        try:
            with open(cfg_path, encoding='utf-8') as f:
                cfg = json.load(f)
        except (OSError, ValueError):
            rows.append({'slug': slug, 'path': d, 'broken': True, 'state': 'broken', 'mtime': os.path.getmtime(cfg_path)})
            continue
        mtime = os.path.getmtime(cfg_path)
        ans = os.path.join(d, '.answer.json')
        answered = os.path.getmtime(ans) if os.path.isfile(ans) else None
        if answered:
            state = 'answered'
        elif slug not in pending and os.path.isfile(os.path.join(d, '.cleared')):
            # The agent took it off the pending list (decision-page.sh pending clear): handled elsewhere.
            state = 'cleared'
        elif slug in pending or now - mtime < DP_FRESH_S:
            state = 'waiting'
        else:
            state = 'never'
        rows.append({
            'slug': slug, 'path': d, 'title': cfg.get('title') or slug, 'origin': cfg.get('origin') or {},
            'items': len(cfg.get('decisions') or []) + len(cfg.get('sections') or []) + len(cfg.get('captures') or []),
            'mtime': mtime, 'answered': answered, 'state': state,
            'seen': os.path.isfile(os.path.join(d, '.seen.json')),
            'told': _dp_told(d) if answered else None,
        })
    reach = _dp_reach() if any(r['state'] == 'waiting' for r in rows) else {}
    for r in rows:
        if r['state'] != 'waiting':
            continue
        if reach is None:
            r['reach'] = 'unknown'
        elif r['slug'] in reach:
            r['reach'] = reach[r['slug']] if reach[r['slug']] in DP_REACH else 'unknown'
    rows.sort(key=lambda r: -r['mtime'])
    return {'t': 'dpPages', 'registry': DP_REGISTRY, 'pages': rows, 'goals': _goal_asks()}

# BFB_DIRECTIONS_ROOTS overrides where repos are looked for (colon-separated;
# the walks point it at a copy). Each root holds repos, or folders of repos.
DIR_ROOTS = [r for r in (os.environ.get('BFB_DIRECTIONS_ROOTS') or os.path.expanduser('~/Code')).split(':') if r]
DIR_TEXT_MAX = 400_000

def op_directions_docs():
    """Each repo's directions doc, for the Home lens: its path, repo name, when
    it changed and its text. Repos sit one or two folders under a root; a linked
    worktree (whose .git is a file) repeats its main repo's doc, so it is left out."""
    docs, seen = [], set()
    def repo_doc(repo):
        if not os.path.isdir(os.path.join(repo, '.git')):
            return None
        for rel in ('docs/plan/DIRECTIONS.md', 'DIRECTIONS.md'):
            p = os.path.join(repo, rel)
            if os.path.isfile(p):
                return p
        return None
    for root in DIR_ROOTS:
        try:
            tops = sorted(os.scandir(root), key=lambda e: e.name)
        except OSError:
            continue
        for top in tops:
            if top.name.startswith('.') or not top.is_dir(follow_symlinks=False):
                continue
            kids = [top.path]
            if not os.path.exists(os.path.join(top.path, '.git')):
                try:
                    kids = [e.path for e in sorted(os.scandir(top.path), key=lambda e: e.name)
                            if not e.name.startswith('.') and e.is_dir(follow_symlinks=False)]
                except OSError:
                    kids = []
            for repo in kids:
                p = repo_doc(repo)
                if not p or p in seen:
                    continue
                seen.add(p)
                try:
                    with open(p, encoding='utf-8', errors='replace') as f:
                        text = f.read(DIR_TEXT_MAX)
                except OSError:
                    continue
                docs.append({'path': p, 'repo': os.path.basename(repo), 'mtime': os.path.getmtime(p), 'text': text})
    docs.sort(key=lambda d: -d['mtime'])
    return {'t': 'directionsDocs', 'docs': docs}

PR_URL = re.compile(r'^https://github\.com/([A-Za-z0-9-]+)/([A-Za-z0-9._-]+)/pull/(\d+)')
PRS_MAX = 60

def op_pr_states(urls):
    """Where each linked pull request stands, from one question to GitHub through the gh command.

    One waits on the owner when it is open and not a draft, nobody has asked for changes, and it either
    asks the owner's review or was raised under their account, as the ones agents raise are. With no gh,
    no network or no access the address is left out, and the page shows the link with nothing beside it."""
    asked = {}
    for u in urls or []:
        m = PR_URL.match(u) if isinstance(u, str) else None
        if m and len(asked) < PRS_MAX:
            asked[u] = m.groups()
    gh = os.environ.get('BFB_GH_BIN') or find_files.tool('gh')
    if not asked or not gh:
        return {'t': 'prStates', 'prs': {}}
    parts = [f'p{i}: repository(owner: "{o}", name: "{r}") {{ pullRequest(number: {n}) {{ state isDraft title reviewDecision author {{ login }} '
             'reviewRequests(first: 20) { nodes { requestedReviewer { ... on User { login } } } } } }' for i, (o, r, n) in enumerate(asked.values())]
    try:
        run = subprocess.run([gh, 'api', 'graphql', '-f', 'query={ viewer { login } ' + ' '.join(parts) + ' }'], capture_output=True, text=True, timeout=15)
        # One repository out of reach makes gh exit 1, and the others are still answered.
        data = (json.loads(run.stdout) if run.stdout.strip() else {}).get('data') or {}
    except (OSError, ValueError, subprocess.TimeoutExpired):
        data = {}
    me, out = (data.get('viewer') or {}).get('login'), {}
    for i, u in enumerate(asked):
        pr = (data.get(f'p{i}') or {}).get('pullRequest')
        if not pr:
            continue
        wanted = [(n.get('requestedReviewer') or {}).get('login') for n in (pr.get('reviewRequests') or {}).get('nodes') or []]
        ready = pr.get('state') == 'OPEN' and not pr.get('isDraft')
        mine = bool(me) and (me in wanted or (pr.get('author') or {}).get('login') == me)
        out[u] = {'state': 'draft' if pr.get('state') == 'OPEN' and pr.get('isDraft') else str(pr.get('state') or '').lower(),
                  'waits': ready and mine and pr.get('reviewDecision') != 'CHANGES_REQUESTED', 'title': pr.get('title') or ''}
    return {'t': 'prStates', 'prs': out}

# ---- Phone access: bfb as web pages on the tailnet (native/web_server.py).
# The server runs under pm2 as bfb-phone on its tier-2 port, and is reached on
# the same port at this Mac's tailnet IP, which only tailnet devices can reach.
# csync relays that address when it runs; otherwise the server answers there itself. The phone
# opens it by that IP over plain http, so it needs no Tailscale DNS and no
# certificate. The bfb setting "Open on my phone" turns it on or off;
# phoneSeed hands the phone the Mac's settings.
PHONE_PORT = phone_places.PORT
PHONE_NAME = 'bfb-phone'
PHONE_SEED = phone_places.SEED


def _exe(name, extra=()):
    for p in (*extra, f'/opt/homebrew/bin/{name}', f'/usr/local/bin/{name}', os.path.expanduser(f'~/.local/bin/{name}'), shutil.which(name)):
        if p and os.path.exists(p):
            return p
    return None


def _run(args, timeout=20):
    # Chrome starts this host with a bare PATH; pm2 needs node on it.
    env = dict(os.environ)
    env['PATH'] = ':'.join(filter(None, [os.path.dirname(_exe('node') or ''), '/opt/homebrew/bin', '/usr/local/bin', env.get('PATH', '')]))
    return subprocess.run(args, capture_output=True, text=True, timeout=timeout, env=env)


def _tailscale():
    return _exe('tailscale', ('/Applications/Tailscale.app/Contents/MacOS/Tailscale',))


def _tailnet_ip(ts):
    """This Mac's IPv4 address on the tailnet, and why there is none."""
    if not ts:
        return '', 'Tailscale is not installed'
    try:
        st = json.loads(_run([ts, 'status', '--json', '--peers=false'], 5).stdout)
    except (OSError, ValueError, subprocess.SubprocessError):
        return '', 'Tailscale is not answering'
    if st.get('BackendState') != 'Running':
        return '', f"Tailscale is {str(st.get('BackendState') or 'off').lower()}"
    return next((a for a in (st.get('Self') or {}).get('TailscaleIPs') or [] if '.' in a), ''), ''


def _listening(host, port):
    import socket
    with socket.socket() as s:
        s.settimeout(0.5)
        return bool(host) and s.connect_ex((host, port)) == 0


def _wait_for(ready, seconds=10):
    """Wait until something is so, such as a port answering. pm2 says "online" as soon as it starts a process, well before that."""
    until = time.monotonic() + seconds
    while not ready() and time.monotonic() < until:
        time.sleep(0.25)


@contextlib.contextmanager
def _seed_lock():
    """Keeps a settings write that is already under way from landing after phone access was turned off."""
    import fcntl
    os.makedirs(os.path.dirname(PHONE_SEED), exist_ok=True)
    with open(PHONE_SEED + '.lock', 'a') as fh:
        fcntl.flock(fh, fcntl.LOCK_EX)
        yield


def _phone_status():
    ip, why = _tailnet_ip(_tailscale())
    up, served = _listening('127.0.0.1', PHONE_PORT), _listening(ip, PHONE_PORT)
    return {'t': 'phone', 'on': up and served, 'server': up, 'served': served,
            'url': f'http://{ip}:{PHONE_PORT}' if ip else '', 'why': why}


def op_phone(action):
    """Turn phone access on or off, or say whether it is on and where."""
    if action in ('on', 'off'):
        pm2, ts = _exe('pm2'), _tailscale()
        if not pm2:
            raise NotesError('notes_io', 'pm2 is not installed, so the phone server cannot run')
        if action == 'on':
            ip, why = _tailnet_ip(ts)
            if not ip:
                raise NotesError('notes_io', why or 'This Mac has no tailnet address')
            server = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'web_server.py')
            # Start fresh so the tailnet address is current (pm2 restart keeps old arguments).
            _run([pm2, 'delete', PHONE_NAME])
            _run([pm2, 'start', server, '--name', PHONE_NAME, '--interpreter', sys.executable, '--',
                  '--port', str(PHONE_PORT), '--also', f'{ip}:{PHONE_PORT}'])
            _run([pm2, 'save'])
            _wait_for(lambda: _listening('127.0.0.1', PHONE_PORT) and _listening(ip, PHONE_PORT))
        else:
            _run([pm2, 'stop', PHONE_NAME])
            _run([pm2, 'save'])
            _wait_for(lambda: not _listening('127.0.0.1', PHONE_PORT))
            with _seed_lock(), contextlib.suppress(FileNotFoundError):
                os.unlink(PHONE_SEED)   # a copy of the settings, made again when access is turned on
    return _phone_status()


# ---- Local tools: small local web apps that run only while you use them.
# Each is a pm2 process on its tier-2 port that stops itself when idle, so Home
# shows whether it is up and starts or stops it. Only names listed here can be
# touched, so a page cannot ask the host to start anything else.
SERVICES = {
    'ghostty-settings': {'label': 'Ghostty settings', 'port': 5124,
                         'about': 'Edit the Ghostty config with a preview and a backup. Stops after 5 idle minutes.'},
}


def _service_state(name):
    s = SERVICES[name]
    return {'name': name, 'label': s['label'], 'about': s['about'],
            'up': _listening('127.0.0.1', s['port']), 'url': f"http://127.0.0.1:{s['port']}/"}


def op_services():
    return {'t': 'services', 'services': [_service_state(n) for n in SERVICES]}


def op_service(name, action):
    """Start or stop one local tool, then say whether it is up."""
    if name not in SERVICES:
        raise NotesError('notes_bad_path', f'{name or "that"} is not a local tool bfb can start')
    if action in ('start', 'stop'):
        pm2 = _exe('pm2')
        if not pm2:
            raise NotesError('notes_io', 'pm2 is not installed, so local tools cannot run')
        r = _run([pm2, action, name])
        if r.returncode:
            raise NotesError('notes_io', (r.stderr or r.stdout).strip()[-300:] or f'pm2 could not {action} {name}')
        _wait_for(lambda: _listening('127.0.0.1', SERVICES[name]['port']) == (action == 'start'))
    return {'t': 'service', **_service_state(name)}


# Where svc looks for signs of a person. See ~/.claude/features/dev-servers.md.
SVC_TOUCH_DIR = os.environ.get('BFB_SVC_TOUCH_DIR') or os.path.expanduser('~/.claude/dev-servers/svc-touch')


def op_svc_seen(port):
    """Note that bfb is running and, when given, that this port's tab is in front."""
    names = ['.browser']
    if port is not None:
        if not str(port).isdigit() or not 0 < int(port) < 65536:
            raise NotesError('notes_bad_path', 'that is not a port')
        names.append(str(int(port)))
    os.makedirs(SVC_TOUCH_DIR, exist_ok=True)
    for name in names:
        with open(os.path.join(SVC_TOUCH_DIR, name), 'a'):
            os.utime(os.path.join(SVC_TOUCH_DIR, name))
    return {'t': 'svc_seen'}


def op_phone_seed(kv):
    """Keep the Mac's bfb settings where the phone server hands them to the phone, while that server runs."""
    if not isinstance(kv, dict):
        raise NotesError('notes_bad_path', 'phoneSeed needs the settings as an object')
    with _seed_lock():
        if _listening('127.0.0.1', PHONE_PORT):
            atomic_write(PHONE_SEED, json.dumps({'at': int(time.time() * 1000), 'kv': kv}))
    return {'t': 'seeded'}


def op_send_thread(root, rel, thread_id, to):
    """Hand one comment thread to an agent through claude-ipc, with how to answer it."""
    if not to or not re.fullmatch(r'[A-Za-z][\w.-]{0,63}', to):
        raise NotesError('notes_bad_path', 'pick an agent to send to')
    reply = op_comments_read(root, rel)
    t = next((x for x in reply.get('threads', []) if x.get('id') == thread_id), None)
    if not t:
        raise NotesError('notes_missing', 'that thread is gone')
    full = resolve_rel(root, rel)
    line = (t.get('place') or {}).get('line') or (t.get('anchor') or {}).get('line')
    quote = ((t.get('anchor') or {}).get('exact') or '').strip()
    said = '\n'.join(f"- {c.get('author', {}).get('alias') or c.get('author', {}).get('name') or 'owner'}: {c.get('text', '').strip()}"
                     for c in t.get('comments', []) if not c.get('deleted'))
    S = _docs()
    page = S.P.about(full, S.read_doc(full), t)
    spot = (t.get('anchor') or {}).get('spot') or {}
    msg = (f"A comment thread from bfb.\n"
           f"Doc: {full}{f' (line {line})' if line else ''}\n"
           + ("On: the whole document\n" if (t.get('anchor') or {}).get('whole') else f"On: \"{(spot.get('text') or quote)[:300]}\"\n") + ''.join(l + '\n' for l in page) + f"{said}\n\n"
           f"Read it with: bfb-docs comments show {full} {thread_id}\n"
           + (f"See it with: bfb-docs comments picture {full} {thread_id}\n" if S.P.is_page(full) else '') +
           f"Answer in the thread with: bfb-docs comments reply {full} {thread_id} \"<your reply>\"\n"
           f"The owner reads the drawn page, which has no line numbers: quote the words you mean.")
    exe = os.environ.get('BFB_CLAUDE_IPC') or _exe('claude-ipc')
    if not exe:
        raise NotesError('notes_io', 'claude-ipc is not installed')
    # Chrome starts this host outside any session, so it names itself as a
    # source and makes no claim to be the owner.
    # A request, not an inform: claude-ipc wakes an idle session only for
    # query, request or response mail, and an inform waits until the owner
    # types there. No reply is owed to bfb, so nothing is chased either.
    r = _run([exe, 'send', '--source', 'bfb', '--to', to, '--kind', 'request', '--no-reply-expected', msg], 15)
    if r.returncode:
        raise NotesError('notes_io', (r.stderr or r.stdout).strip()[-300:] or f'could not send to {to}')
    # It was sent whatever happens here; the mark only lets the panel say so.
    try: S.write(full, [{'op': 'sent', 'thread': thread_id, 'to': to}], S.whoami('user')[0])
    except (S.DocsError, OSError): pass
    return {'t': 'sent', 'to': to, 'thread': thread_id}



STATE_FILE = 'mnt-sync-state.json'

def op_sync_state(root):
    """What Switchboard last reported about syncing this notes folder, read from <repo>/.git/mnt-sync-state.json
    so any app can show it without running sync. `repo` is false when the folder sits in no repository."""
    repo = repo_root_of(root)
    now = int(time.time())
    if repo is None:
        return {'t': 'syncState', 'repo': False, 'state': None, 'now': now}
    path = os.path.join(repo, '.git', STATE_FILE)
    state = None
    if os.path.isfile(path):
        try:
            with open(path, 'r', encoding='utf-8') as fh:
                got = json.load(fh)
            if isinstance(got, dict):
                state = got
        except (OSError, ValueError):
            state = {'unreadable': True}
    return {'t': 'syncState', 'repo': True, 'state': state, 'now': now}


SAVED_DIR = '.saved'
META_TAGS = os.path.join('.meta', 'tags.json')

def read_save(full):
    """A save file whole: its text, and a short name for this version of it, to tell that a page's plan was made from the
    file as it is now. Every byte counts towards the name, so no change to the file can pass for none."""
    with open(full, 'rb') as fh:
        raw = fh.read()
    return raw.decode('utf-8', 'replace'), hashlib.sha256(raw).hexdigest()[:16]

def saved_stamp(full):
    """The version of a save file now, '' when there is none."""
    try:
        return read_save(full)[1]
    except FileNotFoundError:
        return ''

def saved_key_ok(key):
    return isinstance(key, str) and notefmt.valid_id(key)

def op_saved_list(root):
    """Every save in <root>/.saved with its file text, plus the tag colours in .meta/tags.json.
    `exists` is false when the folder has never been made, which is how an app knows to migrate."""
    d = os.path.join(root, SAVED_DIR)
    items = []
    exists = os.path.isdir(d)
    if exists:
        for f in sorted(os.listdir(d)):
            if not f.endswith('.md') or f.startswith('.'):
                continue
            full = os.path.join(d, f)
            if not os.path.isfile(full):
                continue
            try:
                text, stamp = read_save(full)
            except OSError:
                continue
            items.append({'key': f[:-3], 'text': text, 'mtime': mtime_ms(full), 'stamp': stamp})
    tags = None
    tp = os.path.join(root, META_TAGS)
    if os.path.isfile(tp):
        try:
            with open(tp, 'r', encoding='utf-8') as fh:
                got = json.load(fh)
            if isinstance(got, dict):
                tags = {str(k): str(v) for k, v in got.items() if isinstance(v, str)}
        except (OSError, ValueError):
            tags = None
    return {'t': 'saved', 'exists': exists, 'items': items, 'tags': tags}

def op_saved_sync(root, writes, removes, tags, create_only, expect=None):
    """Apply a batch to <root>/.saved: write or replace files, move removed ones into .trash, and merge
    tag colours into .meta/tags.json. With create_only a file that already exists is left alone, which is
    what makes the one-time migration safe to run twice. `expect` gives the version each file was when the
    batch was planned ('' for none). If any has moved on, nothing at all is done and `changed` names them."""
    d = os.path.join(root, SAVED_DIR)
    os.makedirs(d, exist_ok=True)
    written, skipped, removed, changed = [], [], [], []
    if isinstance(expect, dict):
        for key, was in expect.items():
            if not saved_key_ok(key):
                raise NotesError('notes_bad_path', f'not a save name: {key!r}')
            if saved_stamp(os.path.join(d, key + '.md')) != was:
                changed.append(key)
        if changed and (writes or not removes):
            return {'t': 'savedSynced', 'written': [], 'skipped': [], 'removed': [], 'changed': changed, 'stamps': {}}
        # A batch that only removes (taking back a move) removes the rest and leaves the changed ones be.
        removes = [k for k in removes or [] if k not in changed]
    for w in (writes or []):
        key, text = w.get('key'), w.get('text')
        if not saved_key_ok(key) or not isinstance(text, str):
            raise NotesError('notes_bad_path', f'not a save name: {key!r}')
        full = os.path.join(d, key + '.md')
        if create_only and os.path.exists(full):
            skipped.append(key)
            continue
        atomic_write(full, text)
        written.append(key)
    for key in (removes or []):
        if not saved_key_ok(key):
            raise NotesError('notes_bad_path', f'not a save name: {key!r}')
        full = os.path.join(d, key + '.md')
        if os.path.isfile(full):
            op_delete(root, os.path.join(SAVED_DIR, key + '.md'), notes=True)
            removed.append(key)
    if isinstance(tags, dict) and tags:
        tp = os.path.join(root, META_TAGS)
        cur = {}
        if os.path.isfile(tp):
            try:
                with open(tp, 'r', encoding='utf-8') as fh:
                    got = json.load(fh)
                if isinstance(got, dict):
                    cur = got
            except (OSError, ValueError):
                cur = {}
        merged = {**cur, **{str(k): str(v) for k, v in tags.items() if v is not None}}
        for k, v in tags.items():
            if v is None:   # a renamed or forgotten tag: its colour leaves the file too
                merged.pop(str(k), None)
        if merged != cur:
            atomic_write(tp, json.dumps(merged, indent=2, ensure_ascii=False, sort_keys=True) + '\n')
    return {'t': 'savedSynced', 'written': written, 'skipped': skipped, 'removed': removed, 'changed': changed,
            'stamps': {k: saved_stamp(os.path.join(d, k + '.md')) for k in written}}

# Every request this host answers: the fields it takes, the reply's kind and its fields, which ones write, and which
# only make sense at the Mac's own screen. The page checks replies against the same file (src/notes.ts).
with open(os.path.join(os.path.dirname(os.path.realpath(__file__)), 'protocol.json'), encoding='utf-8') as _fh:
    PROTOCOL = json.load(_fh)
WRITE_OPS = {name for name, spec in PROTOCOL.items() if spec.get('writes')}

def is_kind(v, kind):
    """Whether a value is of a kind protocol.json names; a ? at the end also takes a missing one."""
    if kind.endswith('?'):
        return v is None or is_kind(v, kind[:-1])
    if kind == 'number':
        return isinstance(v, (int, float)) and not isinstance(v, bool)
    return {'string': lambda: isinstance(v, str), 'boolean': lambda: isinstance(v, bool), 'array': lambda: isinstance(v, list),
            'object': lambda: isinstance(v, dict), 'any': lambda: True}[kind]()

def check_request(msg):
    """Refuse a request with a field missing or of the wrong kind before anything is read or written."""
    op = msg.get('op')
    spec = PROTOCOL.get(op) if isinstance(op, str) else None
    if spec is None:
        raise NotesError('notes_bad_op', f'unknown op {op!r}')
    for name, kind in spec['args'].items():
        if not is_kind(msg.get(name), kind):
            raise NotesError('notes_bad_args', f'{op} needs {name} to be of kind {kind.rstrip("?")}; nothing was done')

def repo_root_of(root):
    """The git repository (with a .git folder) a notes folder sits in, or None."""
    here = os.path.abspath(root)
    while True:
        if os.path.isdir(os.path.join(here, '.git')):
            return here
        parent = os.path.dirname(here)
        if parent == here:
            return None
        here = parent

def repo_top_of(folder):
    """The top of the repository or linked worktree a folder sits in (whose .git is a file), or None."""
    here = os.path.realpath(folder)
    while not os.path.exists(os.path.join(here, '.git')):
        parent = os.path.dirname(here)
        if parent == here:
            return None
        here = parent
    return here

@contextlib.contextmanager
def files_lock(wait):
    """One bfb save at a time on this Mac, in any folder. The same file can be reached through two editable
    folders, so the lock is for all of them; a save is over in milliseconds."""
    import fcntl
    os.makedirs(BACKUP_DIR, exist_ok=True)
    with open(os.path.join(BACKUP_DIR, '.files.lock'), 'a') as fh:
        deadline = time.monotonic() + wait
        while True:
            try:
                fcntl.flock(fh, fcntl.LOCK_EX | fcntl.LOCK_NB)
                break
            except OSError:
                if time.monotonic() >= deadline:
                    raise notes_lock.LockTimeout('another bfb save is under way')
                time.sleep(notes_lock.POLL_SECONDS)
        yield

@contextlib.contextmanager
def writer_lock(folder):
    """Held from a save's first check to its last write. In a repository or a worktree it is also the lock the
    notes spec asks every writer on the Mac to hold (mnt-sync.lock in its git folder, waiting up to 5 seconds).
    BFB_LOCK_WAIT shortens the wait for tests."""
    wait = float(os.environ.get('BFB_LOCK_WAIT') or notes_lock.WAIT_SECONDS)
    repo = repo_top_of(folder)
    try:
        with contextlib.ExitStack() as held:
            if repo is not None:
                try:
                    held.enter_context(notes_lock.repo_lock(repo, wait))
                except (ValueError, PermissionError):   # a .git that leads nowhere, or that this user may not write to
                    pass
            held.enter_context(files_lock(wait))
            yield
    except notes_lock.LockTimeout:
        raise NotesError('notes_busy', 'another app is writing the notes folder; try again in a moment')

def handle(msg):
    check_request(msg)
    op = msg.get('op')
    if op in WRITE_OPS and isinstance(msg.get('root'), str):
        folder = resolve_root(msg.get('root'))
        # A folder of projects is in no repository itself, but the file being saved may be.
        if isinstance(msg.get('rel'), str) and msg['rel']:
            near = os.path.dirname(resolve_rel(folder, msg['rel']))
            while not os.path.isdir(near):
                near = os.path.dirname(near)
            folder = near
        with writer_lock(folder):
            return handle_unlocked(msg)
    return handle_unlocked(msg)

def handle_unlocked(msg):
    op = msg.get('op')
    if op == 'phone': return op_phone(msg.get('action') or 'status')
    if op == 'svc_seen': return op_svc_seen(msg.get('port'))
    if op == 'services': return op_services()
    if op == 'service': return op_service(msg.get('name'), msg.get('action') or 'status')
    if op == 'phoneSeed': return op_phone_seed(msg.get('kv'))
    if op == 'directionsDocs': return op_directions_docs()
    if op == 'prStates': return op_pr_states(msg.get('urls'))
    if op == 'dp': return op_dp(msg.get('verb'), msg.get('slug'), msg.get('payload'))
    if op == 'people': return {'t': 'people', 'peers': _docs().ipc_peers()}
    if op == 'pick': return {'t': 'picked', 'root': run_picker(msg.get('start'), msg.get('kind'))}
    if op == 'home': return {'t': 'home', 'home': os.path.expanduser('~')}
    if op == 'finderPlaces': return op_finder_places()
    if op == 'netDisk': return op_net_disk(msg)
    if op == 'terminalAsks':
        import terminal_asks
        return {'t': 'terminalAsks', 'list': terminal_asks.settle(msg.get('filed'), msg.get('localOnly'))}
    if op == 'docsIndex': return op_docs_index()
    if op == 'find': return op_find(msg)
    if op == 'keepFile':
        import chat_files
        try:
            return chat_files.keep(msg.get('name'), msg.get('base64'))
        except ValueError as e:
            raise NotesError('notes_bad_path', str(e))
    if op in ('archive', 'archiveFile', 'fileHead', 'unmapped', 'office'):
        import file_peek
        try:
            if op == 'office':
                import office
                return office.office(msg.get('path'), msg.get('sheet'))
            if op == 'archiveFile': return file_peek.member(msg.get('path'), msg.get('name'))
            return {'archive': file_peek.archive, 'fileHead': file_peek.head, 'unmapped': file_peek.note_unmapped}[op](msg.get('path'))
        except file_peek.PeekError as e:
            raise NotesError(e.code, str(e))
    if op == 'around': return find_files.around(str(msg.get('path')), need_number(msg.get('line') or 1, 'line'))
    if op == 'pdf':     return op_pdf(msg.get('html'))
    if op == 'picture': return op_picture(msg.get('html'))
    if op == 'docIcons': return op_doc_icons(str(msg.get('path')))
    if op == 'projectOf': return {'t': 'projectOf', 'project': lately.project_root(str(msg.get('path') or '/'))}
    if op == 'lately': return lately.lately(str(msg.get('path') or '/'), [p for p in msg.get('recent') or [] if isinstance(p, str)])
    if op == 'commentsSearch': return op_comments_search(msg.get('query'))
    if op == 'dpPages': return op_dp_pages()
    if op in ('hear', 'hearWarm', 'hearMeant', 'hearForm'):
        import hear
        try:
            if op == 'hear': return {'t': 'heard', 'text': hear.words(msg.get('base64'), msg.get('mime'))}
            if op == 'hearForm': return {'t': 'formFilled', **hear.form(msg.get('fields'), msg.get('text'))}
            return {'t': 'warmed', 'ok': hear.warm(bool(msg.get('form')))} if op == 'hearWarm' else {'t': 'meant', **hear.meant(msg.get('text'))}
        except hear.HearError as e:
            raise NotesError(e.code, str(e))
    if op in ('fileTrash', 'fileUntrash'):
        import file_trash
        try:
            return file_trash.move(resolve_root(msg.get('root')), msg.get('rels')) if op == 'fileTrash' else file_trash.bring_back(msg.get('moved'))
        except file_trash.TrashError as e:
            raise NotesError(e.code, str(e))
    root = resolve_root(msg.get('root'))
    if op in ('captures', 'captureSave', 'captureWords'):
        import dp_captures
        try:
            return dp_captures.act(root, {**msg, 'do': {'captures': 'list', 'captureWords': 'words'}.get(op) or msg.get('do')})
        except dp_captures.CaptureError as e:
            raise NotesError(e.code, str(e))
    if op == 'stat':   return op_stat(root)
    if op == 'list':   return {'t': 'list', 'notes': list_notes(root)}
    if op == 'read':   return op_read(root, msg.get('rel'))
    if op == 'write':  return op_write(root, msg.get('rel'), msg.get('text'), msg.get('expectMtime'))
    if op == 'create': return op_create(root, msg.get('rel'), '' if msg.get('text') is None else msg['text'])
    if op == 'rename': return op_rename(root, msg.get('rel'), msg.get('to'))
    if op == 'delete': return op_delete(root, msg.get('rel'), msg.get('notes') is True)
    if op == 'trashList': return op_trash_list(root)
    if op == 'restore': return op_restore(root, msg.get('trashed'), msg.get('to'), msg.get('notes') is True)
    if op == 'purge':   return op_purge(root, msg.get('trashed'))
    if op == 'piShow':  return op_pi_show(root, msg.get('rel'))
    if op == 'writeBinary': return op_write_binary(root, msg.get('rel'), msg.get('base64'))
    if op == 'history': return op_history(root, msg.get('rel'))
    if op == 'version': return op_version(root, msg.get('rel'), msg.get('sha'))
    if op == 'syncState': return op_sync_state(root)
    if op == 'savedList': return op_saved_list(root)
    if op == 'savedSync': return op_saved_sync(root, msg.get('writes'), msg.get('removes'), msg.get('tags'), bool(msg.get('createOnly')), msg.get('expect'))
    if op == 'search':    return op_search(root, msg.get('query'))
    if op == 'fileRead':  return op_file_read(root, msg.get('rel'), msg.get('offset'))
    if op == 'fileStat':  return op_file_stat(root, msg.get('rel'))
    if op == 'commentsRead':  return op_comments_read(root, msg.get('rel'))
    if op == 'commentsWrite': return op_comments_write(root, msg.get('rel'), msg.get('ops'))
    if op == 'suggestAccept': return op_suggest_accept(root, msg.get('rel'), msg.get('thread'), msg.get('comment'), msg.get('start'), msg.get('end'), msg.get('expectMtime'))
    if op == 'sendThread': return op_send_thread(root, msg.get('rel'), msg.get('thread'), msg.get('to'))
    if op == 'fileCreate': return op_file_create(root, msg.get('rel'), msg.get('text'))
    if op == 'fileWrite': return op_file_write(root, msg.get('rel'), msg.get('text'), msg.get('expectMtime'))
    raise NotesError('notes_bad_op', f'unknown op {op!r}')

def main():
    msg = read_msg()
    if msg is None:
        return
    if isinstance(msg, dict) and msg.get('op') == 'find' and msg.get('stream'):
        for m in find_stream(msg):
            write_msg(m)
        return
    parts = isinstance(msg, dict) and msg.get('parts') is True
    try:
        if not isinstance(msg, dict):
            raise NotesError('notes_bad_args', 'a request is an object')
        write_msg(handle(msg), parts)
    except (NotesError, find_files.SearchError) as e:
        write_msg({'t': 'error', 'code': e.code, 'message': str(e)})
    except OSError as e:
        write_msg({'t': 'error', 'code': 'notes_io', 'message': str(e)})
    except Exception as e:   # a mistake in this host still answers the page, instead of looking like a missing one
        import traceback
        traceback.print_exc()
        write_msg({'t': 'error', 'code': 'notes_failed', 'message': f'the notes helper could not do that ({type(e).__name__})'})

if __name__ == '__main__':
    main()
