"""A whole web page as one tall PNG, taken by a hidden Chrome.

Chrome cannot photograph more than about 16,000 pixels at once, so a long page is
taken in strips and the strips are joined here. The picture has twice the page's
pixels while that keeps it a size other programs open, and the page's own pixels
past that.
"""
import base64
import os
import pathlib
import shutil
import signal
import struct
import sys
import tempfile
import threading
import zlib

import page_spots
import print_pdf

WIDTH = 900
STRIP = 4000
SHARP_TO = 16000
TALLEST = 60000


class PictureError(Exception):
    pass


def to_png(html):
    """The picture's bytes. Raises PictureError with a sentence a person can act on."""
    exe = print_pdf.find_chrome()
    if not exe:
        raise PictureError('Chrome was not found in Applications')
    work = tempfile.mkdtemp(prefix='bfb-picture-')
    # A host stopped halfway still has to clear up, or its Chrome would stay running unseen.
    if threading.current_thread() is threading.main_thread():
        signal.signal(signal.SIGTERM, lambda *_: sys.exit(1))
    chrome = None
    try:
        page = pathlib.Path(work, 'page.html')
        page.write_text(html, encoding='utf-8')
        chrome = page_spots.Chrome(exe)
        target = chrome.call('Target.createTarget', {'url': 'about:blank'})['targetId']
        s = chrome.call('Target.attachToTarget', {'targetId': target, 'flatten': True})['sessionId']
        chrome.call('Page.enable', session=s)
        size = lambda scale: chrome.call('Emulation.setDeviceMetricsOverride', {'width': WIDTH, 'height': 1000, 'deviceScaleFactor': scale, 'mobile': False}, s)
        size(2)
        chrome.call('Page.navigate', {'url': page.as_uri()}, s)
        chrome.wait_for('Page.loadEventFired', 20)
        tall = chrome.call('Runtime.evaluate', {'expression': 'document.fonts.ready.then(() => Math.ceil(document.body.getBoundingClientRect().height))', 'awaitPromise': True, 'returnByValue': True}, s)['result']['value']
        if tall > TALLEST:
            raise PictureError('This doc is too long for one picture. A PDF holds all of it.')
        if tall > SHARP_TO:
            size(1)
        strips = []
        for y in range(0, tall, STRIP):
            clip = {'x': 0, 'y': y, 'width': WIDTH, 'height': min(STRIP, tall - y), 'scale': 1}
            strips.append(base64.b64decode(chrome.call('Page.captureScreenshot', {'format': 'png', 'clip': clip, 'captureBeyondViewport': True}, s, wait=60)['data']))
        return join(strips)
    except (TimeoutError, RuntimeError) as e:
        raise PictureError(f'The picture was not made: {e}')
    finally:
        if chrome:
            chrome.close()
        shutil.rmtree(work, ignore_errors=True)


def _read(png):
    """A PNG's header fields and its rows, each still behind its filter byte."""
    at, body, head = 8, b'', None
    while at < len(png):
        size, kind = struct.unpack('>I4s', png[at:at + 8])
        data = png[at + 8:at + 8 + size]
        if kind == b'IHDR': head = struct.unpack('>IIBBBBB', data)
        if kind == b'IDAT': body += data
        at += size + 12
    return head, zlib.decompress(body)


def join(strips):
    """PNGs of one width, one under the other, as one PNG."""
    if len(strips) == 1:
        return strips[0]
    pack, body, tall, first = zlib.compressobj(6), [], 0, None
    for strip in strips:
        head, rows = _read(strip)
        if first is None: first = head
        if (head[0], *head[2:]) != (first[0], *first[2:]) or head[2] != 8 or head[6]:
            raise PictureError('The picture was not made: its strips do not match')
        px = {0: 1, 2: 3, 4: 2, 6: 4}[head[3]]
        wide = head[0] * px
        # A row may be written as its difference from the row above. A strip's first row had nothing
        # above it and now does, so it is written out plain.
        body.append(pack.compress(_plain(rows[:wide + 1], px)))
        body.append(pack.compress(rows[wide + 1:]))
        tall += head[1]
    body.append(pack.flush())
    chunk = lambda kind, data: struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data))
    return b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', first[0], tall, *first[2:])) + chunk(b'IDAT', b''.join(body)) + chunk(b'IEND', b'')


def _plain(row, px):
    """A picture's top row without its filter: with nothing above, only what is to the left counts."""
    kind, out = row[0], bytearray(row[1:])
    if kind in (1, 3, 4):
        for i in range(px, len(out)):
            out[i] = (out[i] + (out[i - px] >> 1 if kind == 3 else out[i - px])) & 255
    return b'\0' + bytes(out)
