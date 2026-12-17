"""A Markdown file exported with no bfb page open: a PDF, a Word file, a web page, one tall picture, or a zip.

A hidden Chrome draws the document with bfb's own code (assets/doc-maker.js, from src/doc-maker.ts) in the
colours and fonts the person picked, so the file matches what the Export menu makes.
"""
import base64
import json
import os
import pathlib
import shutil
import tempfile

import page_picture
import page_spots
import phone_places
import print_pdf

HERE = os.path.dirname(os.path.realpath(__file__))
MAKER = os.path.join(os.path.dirname(HERE), 'assets', 'doc-maker.js')
FORMATS = ('pdf', 'docx', 'html', 'png', 'zip')
LOOK = ('bfb-theme', 'bfb-palette', 'bfb-sky', 'bfb-glow', 'bfb-settings-v1', 'bfb-font-text', 'bfb-font-head', 'bfb-font-code')
WAIT_S = 60


class MakeError(Exception):
    pass


def look():
    """The look picked in bfb, from the copy of its settings kept for the phone. With no copy, bfb's own defaults."""
    try:
        with open(phone_places.SEED, encoding='utf-8') as fh:
            kept = json.load(fh).get('kv') or {}
    except (OSError, ValueError, AttributeError):
        return {}
    return {k: kept[k] for k in LOOK if isinstance(kept.get(k), str)}


def make(path, fmt, theme=None):
    """The exported file's bytes, and how many of the doc's pictures a zip had to leave out."""
    exe = print_pdf.find_chrome()
    if not exe:
        raise MakeError('Chrome was not found in Applications')
    try:
        with open(path, encoding='utf-8-sig') as fh:
            text = fh.read()
    except UnicodeDecodeError:
        raise MakeError('it is not UTF-8 text')
    with open(MAKER, encoding='utf-8') as fh:
        js = fh.read()
    order = {'text': text, 'href': pathlib.Path(path).as_uri(), 'fmt': fmt, 'home': pathlib.Path(HERE).parent.as_uri() + '/', 'user': os.path.expanduser('~'), 'look': look(), **({'theme': theme} if theme else {})}
    work, chrome = tempfile.mkdtemp(prefix='bfb-make-'), None
    try:
        blank = pathlib.Path(work, 'page.html')
        blank.write_text('<!doctype html><meta charset="utf-8"><title>bfb</title>', encoding='utf-8')
        # The page reads the doc's pictures and bfb's diagram code, which are files beside neither.
        chrome = page_spots.Chrome(exe, ['--allow-file-access-from-files'])
        target = chrome.call('Target.createTarget', {'url': 'about:blank'})['targetId']
        s = chrome.call('Target.attachToTarget', {'targetId': target, 'flatten': True})['sessionId']
        chrome.call('Page.enable', session=s)
        chrome.call('Emulation.setDeviceMetricsOverride', {'width': 1280, 'height': 900, 'deviceScaleFactor': 2, 'mobile': False}, s)
        chrome.call('Page.navigate', {'url': blank.as_uri()}, s)
        chrome.wait_for('Page.loadEventFired', 20)
        r = chrome.call('Runtime.evaluate', {'expression': f'{js};bfbMake({json.dumps(order)})', 'awaitPromise': True, 'returnByValue': True}, s, wait=WAIT_S)
        if r.get('exceptionDetails'):
            raise MakeError(str(r['exceptionDetails'].get('exception', {}).get('description', 'the page could not be drawn')).split('\n')[0][:200])
        made = r['result']['value']
    except (TimeoutError, RuntimeError) as e:
        raise MakeError(str(e))
    finally:
        if chrome:
            chrome.close()
        shutil.rmtree(work, ignore_errors=True)
    if 'base64' in made:
        return base64.b64decode(made['base64']), made.get('missing', 0)
    try:
        return (print_pdf.to_pdf(made['html']) if fmt == 'pdf' else page_picture.to_png(made['html']) if fmt == 'png' else made['html'].encode('utf-8')), 0
    except (print_pdf.PrintError, page_picture.PictureError) as e:
        raise MakeError(str(e))
