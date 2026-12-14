"""What was written lately in a project: the documents a person would open, newest first.

Used by bfb's Home list. It walks the folder itself rather than asking git, because
agents leave reports in ignored folders and those are the ones worth finding."""
import os
import time

READABLE = {'.md', '.mdx', '.markdown', '.html', '.htm', '.pdf', '.docx', '.csv', '.tsv', '.xlsx', '.txt', '.svg'}
# Folders that hold installed or generated files, never something written to be read.
SKIP = {'node_modules', 'dist', 'build', 'target', 'vendor', 'venv', 'site-packages', '__pycache__', 'coverage',
        'DerivedData', 'Pods', 'worktrees', 'fixtures', 'test-results', 'shots'}
# Dot folders are skipped, except the one agents write their reports in.
KEEP_DOT = {'.claude'}
# Files a program rewrites by itself, which would always sit on top.
NOISE = {'wal.md', 'requirements.txt', 'license.txt', 'robots.txt'}
MAX_DIRS = 6000
MAX_SECONDS = 1.5


def project_root(path):
    """The repo a folder sits in, or None outside one. A linked worktree counts as its own."""
    here = os.path.abspath(path)
    home = os.path.expanduser('~')
    while here not in ('/', home):
        if os.path.exists(os.path.join(here, '.git')):
            return here
        here = os.path.dirname(here)
    return None


def written_lately(root, limit=8, days=14, now=None):
    """Up to `limit` readable files under `root` changed in the last `days` days, newest first.
    Stops early on a very large folder, so it always answers in about a second."""
    now = now or time.time()
    cut, stop = now - days * 86400, time.monotonic() + MAX_SECONDS
    found, dirs, queue = [], 0, [root]
    while queue and dirs < MAX_DIRS and time.monotonic() < stop:
        folder = queue.pop(0)
        dirs += 1
        try:
            entries = list(os.scandir(folder))
        except OSError:
            continue
        for e in entries:
            try:
                if e.is_symlink():
                    continue
                if e.is_dir():
                    if e.name not in SKIP and (not e.name.startswith('.') or e.name in KEEP_DOT):
                        queue.append(e.path)
                    continue
                if os.path.splitext(e.name)[1].lower() not in READABLE or e.name.lower() in NOISE or e.name.startswith('_'):
                    continue
                mtime = e.stat().st_mtime
            except OSError:
                continue
            if mtime >= cut:
                found.append({'path': e.path, 'mtime': mtime})
    found.sort(key=lambda f: -f['mtime'])
    return found[:limit]


def lately(path, recent=()):
    """For the folder on screen: its project, and what was written there lately. Outside any
    project, the same for the projects of the places opened last."""
    folder = path if os.path.isdir(path) else os.path.dirname(path)
    root = project_root(folder)
    roots = [root] if root else []
    for p in ([] if root else recent):
        r = project_root(p if os.path.isdir(p) else os.path.dirname(p))
        if r and r not in roots and len(roots) < 5:
            roots.append(r)
    files = [{**f, 'project': r} for r in roots for f in written_lately(r)]
    files.sort(key=lambda f: -f['mtime'])
    return {'t': 'lately', 'project': root, 'files': files[:8]}
