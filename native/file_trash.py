#!/usr/bin/env python3
"""Files and folders from the listing into the macOS Trash, and back.

A name already in the Trash gets the time added, so nothing there is ever
written over, and the reply says where, which is what Undo needs. A link is
moved as a link; what it points at stays where it is. Home itself, a whole
disk, and anything that holds one of them are refused.
"""
import os
import secrets
import shutil
import time

COMPANION = '.bfb.json'   # a file's comments, beside it


class TrashError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def trash_dir(path):
    """The Trash of the disk a path is on: home's, or a mounted disk's own."""
    own = os.environ.get('BFB_TRASH_DIR')   # keeps tests out of the real Trash
    if own:
        return own
    home = os.path.expanduser('~')
    if os.lstat(path).st_dev == os.stat(home).st_dev:
        return os.path.join(home, '.Trash')
    top = os.path.dirname(path)
    while not os.path.ismount(top):
        top = os.path.dirname(top)
    return os.path.join(top, '.Trashes', str(os.getuid()))


def place(root, rel):
    """The path itself, its folder's links followed but not its own."""
    if not isinstance(rel, str) or not rel.strip('/') or '\0' in rel:
        raise TrashError('notes_bad_path', 'not a file here')
    full = os.path.join(root, rel.strip('/'))
    full = os.path.join(os.path.realpath(os.path.dirname(full)), os.path.basename(full))
    if os.path.basename(full) in ('', '.', '..') or not full.startswith(root.rstrip('/') + '/'):
        raise TrashError('notes_bad_path', 'the path leads out of this folder')
    if not os.path.lexists(full):
        raise TrashError('notes_missing', f'{os.path.basename(full)} is not there')
    home = os.path.realpath(os.path.expanduser('~'))
    if home == full or home.startswith(full + '/') or os.path.ismount(full) or full.count('/') < 2:
        raise TrashError('notes_bad_path', f'{os.path.basename(full)} is not something to delete')
    return full


def move(root, rels):
    """Move each to the Trash. All are checked before the first one goes."""
    if not isinstance(rels, list) or not rels:
        raise TrashError('notes_bad_args', 'nothing was picked')
    paths = list(dict.fromkeys(place(root, r) for r in rels))
    # A file inside a folder that is going too goes with it.
    paths = [p for p in paths if not any(p.startswith(q + '/') for q in paths)]
    moved, stamp = [], time.strftime('%H.%M.%S')
    for p in paths:
        bin_dir = trash_dir(p)
        os.makedirs(bin_dir, mode=0o700, exist_ok=True)
        stem, ext = os.path.splitext(os.path.basename(p))
        dst = os.path.join(bin_dir, stem + ext)
        if os.path.lexists(dst) or os.path.lexists(dst + COMPANION):
            dst = os.path.join(bin_dir, f'{stem} {stamp}-{secrets.token_hex(2)}{ext}')
        try:
            shutil.move(p, dst)
        except OSError as e:
            if not moved:
                raise TrashError('notes_io', f'macOS did not allow it: {e.strerror or e}')
            break   # what did go is in the reply, so it can be brought back
        moved.append({'from': p, 'to': dst})
        if os.path.exists(p + COMPANION):
            shutil.move(p + COMPANION, dst + COMPANION)
    return {'t': 'fileTrashed', 'moved': moved, 'left': len(paths) - len(moved)}


def bring_back(moved):
    """Put back what `move` answered. Something new under the old name is left alone, and the old one comes back beside it."""
    back = []
    for m in moved if isinstance(moved, list) else []:
        src, want = (m.get('to'), m.get('from')) if isinstance(m, dict) else (None, None)
        if not isinstance(src, str) or not isinstance(want, str) or not os.path.isabs(want):
            raise TrashError('notes_bad_args', 'not something from the Trash')
        # Only out of a Trash: this is an undo, not a way to move files about.
        if os.path.dirname(src) != trash_dir(src if os.path.lexists(src) else os.path.expanduser('~')):
            raise TrashError('notes_bad_path', 'not something from the Trash')
        if not os.path.lexists(src):
            raise TrashError('notes_missing', 'it is not in the Trash any more')
        stem, ext = os.path.splitext(want)
        dst, n = want, 1
        while os.path.lexists(dst):
            n += 1
            dst = f'{stem} ({n}){ext}'
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.move(src, dst)
        if os.path.exists(src + COMPANION) and not os.path.exists(dst + COMPANION):
            shutil.move(src + COMPANION, dst + COMPANION)
        back.append(dst)
    return {'t': 'fileBack', 'paths': back}
