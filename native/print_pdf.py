"""A web page printed to a PDF by Chrome, with no window and none of its own header lines.

The page's own print styles decide the paper, the margins and the page numbers.
Chrome runs with a profile of its own that is thrown away, so the person's
browser, tabs and sign-ins are not involved.

BFB_PRINT_CHROME names another Chrome to use.
"""
import os
import shutil
import signal
import subprocess
import sys
import tempfile
import threading
import time

CHROMES = ('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
           '~/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
           '/Applications/Chromium.app/Contents/MacOS/Chromium')
WAIT_S = 45


class PrintError(Exception):
    pass


def find_chrome():
    for c in (os.environ.get('BFB_PRINT_CHROME'), *CHROMES):
        path = c and os.path.expanduser(c)
        if path and os.access(path, os.X_OK):
            return path
    return None


def _whole(path):
    """Whether the PDF has been written to its end."""
    try:
        with open(path, 'rb') as f:
            f.seek(max(0, os.path.getsize(path) - 32))
            return b'%%EOF' in f.read()
    except OSError:
        return False


def to_pdf(html):
    """The PDF's bytes. Raises PrintError with a sentence a person can act on."""
    chrome = find_chrome()
    if not chrome:
        raise PrintError('Chrome was not found in Applications')
    work = tempfile.mkdtemp(prefix='bfb-pdf-')
    page, out = os.path.join(work, 'page.html'), os.path.join(work, 'page.pdf')
    child = None
    # A host stopped halfway still has to clear up, or its Chrome would stay running unseen.
    if threading.current_thread() is threading.main_thread():
        signal.signal(signal.SIGTERM, lambda *_: sys.exit(1))
    try:
        with open(page, 'w', encoding='utf-8') as f:
            f.write(html)
        child = subprocess.Popen(
            [chrome, '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
             f'--user-data-dir={os.path.join(work, "profile")}', '--no-pdf-header-footer', '--generate-pdf-document-outline',
             f'--print-to-pdf={out}', 'file://' + page],
            stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        end = time.monotonic() + WAIT_S
        # Chrome can stay up after the file is done, so the file decides, not the exit.
        while time.monotonic() < end and not _whole(out) and child.poll() is None:
            time.sleep(0.1)
        if not _whole(out):
            raise PrintError('Chrome took too long' if child.poll() is None else 'Chrome stopped before the PDF was done')
        with open(out, 'rb') as f:
            return f.read()
    finally:
        if child and child.poll() is None:
            child.terminate()
            try:
                child.wait(5)
            except subprocess.TimeoutExpired:
                child.kill()
                child.wait()
        shutil.rmtree(work, ignore_errors=True)
