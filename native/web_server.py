#!/usr/bin/env python3
"""bfb for a phone: this Mac's folders and files as web pages on the tailnet.

The server answers the same pages Chrome shows for file:// addresses, at the
same paths, so the bfb web build (assets/web/web.js) runs on them as the
extension runs on Chrome's own: a folder is an "Index of" page with a table, a
text file is its text in a <pre>, and anything else is the file itself. A
request from the app (it sends X-Bfb-Raw) always gets the file's bytes, unless
there are more of them than its X-Bfb-Max.

    python3 web_server.py --port 5123

Only devices signed in to Tailscale as the Mac's owner are answered, and programs on this Mac (own_device.py).
It listens on 127.0.0.1 only. `tailscale serve` puts it on the tailnet; the
bfb setting "Open on my phone" runs both (see phone_ctl in notes_host.py).
Requests must name localhost or a *.ts.net host, and a POST must come from a
page this server served (Origin matches Host, or is one of this server's own
--also addresses, since csync relays those and rewrites Host), which also stops
DNS rebinding.
A document from the disk is served with an origin of its own, so it is no such page.
The notes host is asked only what protocol.json lists, and writes only in folders
the Mac allows. What acts on the Mac itself (its apps, the person's own commands, a kept
file, the Trash) needs one of the owner's devices by name, so a program on this Mac cannot ask for it here.

Routes:
  GET  /<any absolute path>   the folder listing, the file page, or the raw file
  GET  /_bfb/<asset>          the web build, mermaid, the search worker, app icons
  POST /_bfb/native           {host, payload} -> {ok, response | error}: one
                              request to a bfb native host, as the extension sends it
  POST /_bfb/llm              {op, ...} -> JSON lines: Ask through the Mac's AI host
                              (see ask_jobs.py; answers outlive the page)
"""
import argparse
import base64
import html
import json
import mimetypes
import os
import re
import struct
import subprocess
import sys
import threading
import time
import urllib.parse
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import own_device
from ask_jobs import ASK
from phone_places import PORT, SEED, folder_path

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
# The extension files a page may load, by the path chrome.runtime.getURL gives.
ASSETS = {'web.js': 'assets/web/web.js', 'vendor-mermaid.js': 'vendor-mermaid.js', 'search-worker.js': 'search-worker.js'}
ASSET_DIRS = ('assets/app-icons/',)
# Native hosts the phone may reach.
LAUNCHER = 'com.better_file_browser.ghostty'
HOSTS = {'com.better_file_browser.notes': os.path.join(HERE, 'notes_host.py'),
         LAUNCHER: os.environ.get('BFB_LAUNCHER') or os.path.join(HERE, 'ghostty_launcher.py')}
# What the launcher may be asked for: open an app or a terminal, run one of the person's own commands
# or look its program up for Settings, start a session.
LAUNCHES = {'open_with', 'open_terminal', 'open_file', 'run_with', 'check_cmd', 'resume', 'answer'}
NOT_YOURS = 'Open bfb at its tailnet address to do this.'
HOST_OK = re.compile(r'^(localhost|127\.0\.0\.1|\[::1\]|[a-z0-9-]+(\.[a-z0-9-]+)*\.ts\.net|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3})(:\d+)?$', re.I)
TEXT_LIMIT = 20 * 1024 * 1024
# Chrome renders these itself; a phone gets the same.
RENDERED = {'.html', '.htm', '.pdf'}
# A file from the disk is never part of the app, so it gets an origin of its own: its scripts run, but the app's storage
# and the routes to the Mac are another site's to it. A PDF is left out, since Chrome will not show one this way and it
# runs no page scripts.
DOCUMENT = {'Content-Security-Policy': 'sandbox allow-scripts allow-forms allow-popups allow-modals allow-downloads'}
DP_REGISTRY = os.environ.get('BFB_DP_REGISTRY') or os.path.expanduser('~/.claude/assets/decision-pages')
# What each request to the notes host is, from the host's own list; one it does not name is refused.
with open(os.path.join(HERE, 'protocol.json'), encoding='utf-8') as _fh:
    PROTOCOL = json.load(_fh)


def mac_commands():
    """The person's own "Open with" commands, as the Mac last sent them: {(command, in a terminal)}."""
    try:
        with open(SEED, encoding='utf-8') as f:
            return {(c['cmd'], bool(c['terminal'])) for c in json.load(f)['kv']['bfb-launch-v1']}
    except (OSError, ValueError, KeyError, TypeError):
        return set()


def launch_refusal(payload, own):
    """Why the launcher may not be asked this from here, or None when it may. `own` answers whether the device is the person's."""
    action = payload.get('action')
    if action not in LAUNCHES:
        return {'ok': False, 'error': 'This needs the Mac itself; it is not available on the phone.'}
    why = ''
    if not own():
        why = NOT_YOURS
    elif action == 'run_with' and (payload.get('cmd'), bool(payload.get('terminal'))) not in mac_commands():
        why = 'That command is not in Settings on the Mac.'
    return {'ok': True, 'response': {'success': False, 'code': 'phone_refused', 'error': why}} if why else None


def mac_folders():
    """The folders and single files the Mac allows bfb to write: its notes folder and the list in Settings, Editing."""
    try:
        with open(SEED, encoding='utf-8') as f:
            kept = json.load(f)['kv'].get('bfb-settings-v1') or '{}'
        s = json.loads(kept) if isinstance(kept, str) else kept
        said = [s.get('notesRoot'), *(s.get('editableFolders') or [])]
    except (OSError, ValueError, KeyError, AttributeError, TypeError):
        return []
    return [os.path.realpath(f) for f in map(folder_path, said) if f]


def refusal(payload, own):
    """Why the phone may not ask this of the notes host: an answer to send back, or None when it may."""
    op = payload.get('op')
    spec = PROTOCOL.get(op) if isinstance(op, str) else None
    if not spec or spec.get('desk'):
        return {'ok': False, 'error': 'This needs the Mac itself; it is not available on the phone.'}
    if spec.get('own') and not own():
        return {'ok': True, 'response': {'t': 'error', 'code': 'phone_refused', 'message': NOT_YOURS}}
    if spec.get('writes') and not spec.get('own'):   # the Trash takes a file from any folder, as it does on the Mac
        root = folder_path(payload.get('root'))
        root = os.path.realpath(root) if root else ''
        named = [payload[k] for k in ('rel', 'to', 'trashed') if isinstance(payload.get(k), str) and payload[k]]
        allowed = mac_folders()
        def inside(path):
            return any(path == f or path.startswith(f.rstrip('/') + '/') for f in allowed)
        # A decision page's own boxes: the host writes only inside that page's captures folder.
        if op == 'captureSave' and os.path.dirname(root) == os.path.realpath(DP_REGISTRY):
            return None
        if not root or not all(inside(os.path.realpath(os.path.join(root, n))) for n in named or ['']):
            return {'ok': True, 'response': {'t': 'error', 'code': 'phone_folder', 'message': 'the Mac does not allow changes in this folder'}}
    return None


def is_text(path):
    try:
        with open(path, 'rb') as f:
            head = f.read(8192)
    except OSError:
        return False
    if b'\0' in head:
        return False
    try:
        head.decode('utf-8')
        return True
    except UnicodeDecodeError as e:
        return e.start > len(head) - 4   # a character cut at the end of the sample


def fmt_size(n):
    for unit in ('B', 'kB', 'MB', 'GB'):
        if n < 1024 or unit == 'GB':
            return f'{n:.0f} {unit}' if unit == 'B' else f'{n:.1f} {unit}'
        n /= 1024


def listing_html(path):
    """The folder as Chrome lists a file:// folder: a title starting "Index of" and a table."""
    rows = []
    try:
        names = sorted(os.listdir(path), key=str.lower)
    except OSError as e:
        raise PermissionError(str(e))
    for name in names:
        full = os.path.join(path, name)
        try:
            st = os.stat(full)
        except OSError:
            continue
        is_dir = os.path.isdir(full)
        href = urllib.parse.quote(name) + ('/' if is_dir else '')
        size = 0 if is_dir else st.st_size
        when = datetime.fromtimestamp(st.st_mtime).strftime('%d/%m/%Y, %H:%M:%S')
        rows.append(
            f'<tr><td data-value="{html.escape(name)}"><a class="icon {"dir" if is_dir else "file"}" href="{html.escape(href)}">'
            f'{html.escape(name)}{"/" if is_dir else ""}</a></td>'
            f'<td class="detailsColumn" data-value="{size}">{"" if is_dir else fmt_size(size)}</td>'
            f'<td class="detailsColumn" data-value="{int(st.st_mtime)}">{when}</td></tr>')
    title = html.escape(path if path.endswith('/') else path + '/')
    return page(f'Index of {title}',
                f'<h1>Index of {title}</h1><table><thead><tr><th>Name</th><th>Size</th><th>Date Modified</th></tr></thead>'
                f'<tbody>{"".join(rows)}</tbody></table>')


# What is under bfb until it has drawn: the page's own dark or light with nothing on it, not a flash of a bare list.
# If bfb never draws, the list shows after three seconds.
UNDER = ('<style>html{background:#f4f5fa}@media(prefers-color-scheme:dark){html{background:#12151d;color:#ddd}}'
         'body>:is(h1,table,pre){animation:late 0s 3s both}@keyframes late{from{visibility:hidden}}</style>')


def page(title, body):
    return ('<!doctype html><html><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
            f'<title>{html.escape(title, quote=False)}</title>{UNDER}</head><body>{body}'
            '<script src="/_bfb/web.js"></script></body></html>').encode('utf-8')


def run_host(script, payload):
    """One request to a native host, framed as Chrome frames it: a 4-byte length, then JSON."""
    data = json.dumps({**payload, 'parts': True}).encode('utf-8')
    r = subprocess.run([sys.executable, script], input=struct.pack('<I', len(data)) + data,
                       capture_output=True, timeout=60)
    out = r.stdout
    if len(out) < 4:
        raise RuntimeError((r.stderr or b'the host answered nothing').decode('utf-8', 'replace')[-400:])
    frames = []
    while len(out) >= 4:
        n = struct.unpack('<I', out[:4])[0]
        frames.append(json.loads(out[4:4 + n].decode('utf-8')))
        out = out[4 + n:]
    if frames[0].get('t') != 'part':
        return frames[0]
    if not frames[-1].get('last'):
        raise RuntimeError('the answer was cut short')
    return json.loads(b''.join(base64.b64decode(f['data']) for f in frames).decode('utf-8'))


class Handler(BaseHTTPRequestHandler):
    server_version = 'bfb-phone'

    def log_message(self, fmt, *args):
        sys.stderr.write('%s %s\n' % (self.command, self.path[:200]))

    def send(self, code, body=b'', ctype='text/plain; charset=utf-8', extra=None):
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        for k, v in (extra or {}).items():
            self.send_header(k, v)
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)

    def host_ok(self):
        if HOST_OK.match(self.headers.get('Host', '')):
            return True
        self.send(421, b'This server answers only on localhost and the tailnet.\n')
        return False

    def caller(self):
        """The address of the device asking, or '' for a program on this Mac."""
        return own_device.caller(self.client_address[0], self.headers.get('X-Forwarded-For', ''),
                                 {a.rpartition(':')[0] for a in OWN_ADDRESSES})

    def welcome(self):
        who = self.caller()
        if not who or own_device.is_own(who):
            return True
        self.close_connection = True   # what a refused request carried is not read
        self.send(403, b'Only devices signed in to Tailscale as the owner of this Mac can open it.\n')
        return False

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        if not self.host_ok() or not self.welcome():
            return
        url = urllib.parse.urlsplit(self.path)
        path = urllib.parse.unquote(url.path)
        if path.startswith('/_bfb/'):
            return self.asset(path[len('/_bfb/'):])
        path = os.path.normpath(path) + ('/' if path.endswith('/') and path != '/' else '')
        raw = self.headers.get('X-Bfb-Raw') == '1' or self.headers.get('Sec-Fetch-Dest') not in (None, 'document', 'iframe')
        if os.path.isdir(path):
            if not path.endswith('/'):
                return self.send(301, b'', extra={'Location': urllib.parse.quote(path + '/')})
            try:
                return self.send(200, listing_html(path), 'text/html; charset=utf-8')
            except PermissionError as e:
                return self.send(403, f'This folder cannot be read: {e}\n'.encode())
        if not os.path.isfile(path):
            return self.send(404, b'Not found\n')
        ext = os.path.splitext(path)[1].lower()
        text = is_text(path)
        if not raw and text and ext not in RENDERED and os.path.getsize(path) <= TEXT_LIMIT:
            with open(path, 'rb') as f:
                body = f.read().decode('utf-8', 'replace')
            return self.send(200, page(os.path.basename(path), f'<pre>{html.escape(body, quote=False)}</pre>'), 'text/html; charset=utf-8')
        ctype = 'text/plain; charset=utf-8' if text and (raw or ext not in RENDERED) else (mimetypes.guess_type(path)[0] or 'application/octet-stream')
        if ext in RENDERED and not raw:
            ctype = mimetypes.guess_type(path)[0] or ctype
        # An SVG sent as text never draws as a picture.
        if raw and ext == '.svg':
            ctype = 'image/svg+xml'
        # What a search or a copy reads in passing names the most it will take.
        most = self.headers.get('X-Bfb-Max', '')
        if most.isdigit() and os.path.getsize(path) > int(most):
            return self.send(413, b'This file is longer than was asked for.\n')
        try:
            with open(path, 'rb') as f:
                return self.send(200, f.read(), ctype, None if ext == '.pdf' else DOCUMENT)
        except OSError as e:
            return self.send(403, f'This file cannot be read: {e}\n'.encode())

    def asset(self, rel):
        rel = rel.split('?')[0]
        if rel == 'seed.json':
            try:
                with open(SEED, 'rb') as f:
                    return self.send(200, f.read(), 'application/json')
            except OSError:
                return self.send(404, b'{}', 'application/json')
        target = ASSETS.get(rel) or (rel if rel.startswith(ASSET_DIRS) and '..' not in rel else None)
        full = os.path.join(ROOT, target) if target else None
        if not full or not os.path.isfile(full):
            return self.send(404, b'Not found\n')
        with open(full, 'rb') as f:
            body = f.read()
        ctype = 'text/javascript; charset=utf-8' if full.endswith('.js') else (mimetypes.guess_type(full)[0] or 'application/octet-stream')
        self.send(200, body, ctype)

    def ask(self, msg):
        """Ask: one request to the AI host, answered as a stream of JSON lines, one frame each."""
        self.send_response(200)
        self.send_header('Content-Type', 'application/x-ndjson; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('X-Accel-Buffering', 'no')
        self.send_header('Connection', 'close')
        self.end_headers()
        frames = ASK.stream(msg)
        try:
            for frame in frames:
                self.wfile.write(json.dumps(frame).encode('utf-8') + b'\n')
                self.wfile.flush()
        except OSError:
            pass  # the phone left; closing the stream below detaches it (and stops a question nobody holds)
        finally:
            frames.close()
            self.close_connection = True

    def do_POST(self):
        if not self.host_ok() or not self.welcome():
            return
        origin = urllib.parse.urlsplit(self.headers.get('Origin', '')).netloc
        if origin not in (self.headers.get('Host', ''), *OWN_ADDRESSES) or self.headers.get('X-Bfb-Web') != '1':
            return self.send(403, b'Only a page this server served may send.\n')
        if self.path not in ('/_bfb/native', '/_bfb/llm'):
            return self.send(404, b'Not found\n')
        try:
            body = json.loads(self.rfile.read(int(self.headers.get('Content-Length') or 0)) or b'{}')
        except ValueError:
            return self.send(400, b'Bad JSON\n')
        if self.path == '/_bfb/llm':
            return self.ask(body if isinstance(body, dict) else {})
        script = HOSTS.get(body.get('host'))
        payload = body.get('payload')
        payload = payload if isinstance(payload, dict) else {}
        own = lambda: own_device.is_own(self.caller())
        check = launch_refusal if body.get('host') == LAUNCHER else refusal
        if not script:
            reply = {'ok': False, 'error': 'This needs the Mac itself; it is not available on the phone.'}
        elif (no := check(payload, own)):
            reply = no
        else:
            try:
                reply = {'ok': True, 'response': run_host(script, payload)}
            except Exception as e:  # the host crashed or timed out: say so to the page
                reply = {'ok': False, 'error': str(e)}
        self.send(200, json.dumps(reply).encode('utf-8'), 'application/json')


# The tailnet addresses this server's pages are opened at, as HOST:PORT.
OWN_ADDRESSES = set()


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--port', type=int, default=PORT)
    ap.add_argument('--also', action='append', default=[], metavar='HOST:PORT',
                    help="another address to answer on, such as this Mac's tailnet IP")
    a = ap.parse_args()
    OWN_ADDRESSES.update(a.also)
    srv = ThreadingHTTPServer(('127.0.0.1', a.port), Handler)
    srv.daemon_threads = True
    print(f'bfb phone server on http://127.0.0.1:{srv.server_address[1]}', flush=True)
    for addr in a.also:
        host, _, port = addr.rpartition(':')
        threading.Thread(target=serve_when_free, args=(host, int(port)), daemon=True).start()
    srv.serve_forever()


def serve_when_free(host, port):
    """Answer on another address as soon as it can be had.

    The tailnet address appears only once Tailscale is up, and Tailscale can
    hold a port for a while after a serve entry on it is removed, so keep
    trying instead of taking the whole server down."""
    said = False
    while True:
        try:
            extra = ThreadingHTTPServer((host, port), Handler)
            break
        except OSError as e:
            if not said:
                print(f'waiting for {host}:{port} ({e.strerror}); retrying every 5 s', flush=True)
                said = True
            time.sleep(5)
    extra.daemon_threads = True
    print(f'bfb phone server also on http://{host}:{port}', flush=True)
    extra.serve_forever()


if __name__ == '__main__':
    main()
