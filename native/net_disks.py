"""Network disks in Places: a Pi, a NAS or another computer whose shared folders the person added once.

An added folder stays in the list whether or not its device is on. Each one is
  on     joined to this Mac now, so it opens like any folder
  ready  its device answers, and a click joins it
  off    its device does not answer

Nothing here reads a disk to learn its state: a joined folder whose device has gone makes any
read of it hang, so the Mac's own table of joined disks and one short knock at the device are
all that is asked. Signing in is macOS's own window, which keeps the password in the Keychain;
bfb never sees it.

For tests: BFB_NET_DISKS is the list's file (and turns off asking the local network), BFB_SMB_PORT
the port to knock at, and BFB_MOUNT_BIN, BFB_SMBUTIL_BIN, BFB_TAILSCALE_BIN and BFB_OSASCRIPT_BIN
stand in for those programs.
"""
import concurrent.futures
import json
import os
import re
import shutil
import socket
import subprocess
import urllib.parse

PORT = 445
KNOCK_S = 0.8
SKIP_SHARES = re.compile(r'\$$|^(nobody|homes|printers)$', re.I)


class DiskError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def store_path():
    return os.environ.get('BFB_NET_DISKS') or os.path.expanduser('~/Library/Application Support/better-file-browser/disks.json')


def load():
    """The folders the person added: [{device, address, share, name}]. A row that does not read is left out."""
    try:
        with open(store_path(), encoding='utf-8') as fh:
            rows = json.load(fh)
    except (OSError, ValueError):
        return []
    ok = lambda r: isinstance(r, dict) and all(isinstance(r.get(k), str) and r[k] for k in ('device', 'address', 'share'))
    return [{'device': r['device'], 'address': r['address'], 'share': r['share'], 'name': str(r.get('name') or r['share'])} for r in rows if ok(r)] if isinstance(rows, list) else []


def save(rows):
    p = store_path()
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p + '.tmp', 'w', encoding='utf-8') as fh:
        json.dump(rows, fh, ensure_ascii=False, indent=2)
    os.replace(p + '.tmp', p)


def _run(args, timeout=10):
    try:
        return subprocess.run(args, capture_output=True, text=True, timeout=timeout, stdin=subprocess.DEVNULL)
    except (OSError, subprocess.TimeoutExpired):
        return None


def mounted():
    """Every disk joined to this Mac: {folder: (address, share)}, with (None, None) for one that is not a shared folder.
    The table is the system's own memory of them, so a device that went away cannot hold this up."""
    out = {}
    run = _run([os.environ.get('BFB_MOUNT_BIN') or '/sbin/mount'])
    for line in (run.stdout if run else '').splitlines():
        m = re.match(r'^(.+) on (/.*) \(([^,)]+)', line)
        if not m:
            continue
        src = re.match(r'^//(?:[^@/]*@)?([^/]+)/(.+)$', m[1]) if m[3] == 'smbfs' else None
        out[m[2]] = (src[1].lower(), urllib.parse.unquote(src[2])) if src else (None, None)
    return out


def answers(address):
    """Whether a device takes file sharing now."""
    try:
        with socket.create_connection((address, int(os.environ.get('BFB_SMB_PORT') or PORT)), timeout=KNOCK_S):
            return True
    except OSError:
        return False


def _knock(addresses):
    with concurrent.futures.ThreadPoolExecutor(max_workers=16) as pool:
        return dict(zip(addresses, pool.map(answers, addresses)))


def listed():
    """The added folders with where each stands now."""
    rows = load()
    if not rows:
        return []
    table, up = mounted(), _knock(list(dict.fromkeys(r['address'] for r in rows)))
    at = {v: k for k, v in table.items()}
    out = []
    for r in rows:
        path = at.get((r['address'].lower(), r['share']))
        out.append({**r, 'state': 'off' if not up[r['address']] else 'on' if path else 'ready', 'path': path or ''})
    return out


def shares(address):
    """The folders a device offers, by asking it as a guest. macOS's printer and system entries are left out."""
    if not re.fullmatch(r'[A-Za-z0-9._:-]+', address or '') or address.startswith('-'):
        raise DiskError('disk_bad', 'not an address')
    run = _run([os.environ.get('BFB_SMBUTIL_BIN') or '/usr/bin/smbutil', 'view', '-g', '-N', f'//{address}'], timeout=15)
    if not run or run.returncode != 0:
        # Some devices name their folders only to people they know; the person can still type one.
        return []
    out = []
    for line in run.stdout.splitlines():
        m = re.match(r'^(.+?)\s+Disk(?:\s+(.*))?$', line)
        if m and not SKIP_SHARES.search(m[1]):
            out.append({'share': m[1], 'about': (m[2] or '').strip()})
    return out


def devices():
    """Devices the person could add: their own ones on Tailscale that take file sharing, and what the local network announces."""
    found = {}
    ts = os.environ.get('BFB_TAILSCALE_BIN') or shutil.which('tailscale') or next((p for p in ('/opt/homebrew/bin/tailscale', '/usr/local/bin/tailscale', '/Applications/Tailscale.app/Contents/MacOS/Tailscale') if os.path.exists(p)), None)
    run = _run([ts, 'status', '--json']) if ts else None
    try:
        net = json.loads(run.stdout) if run and run.returncode == 0 else {}
    except ValueError:
        net = {}
    me = (net.get('Self') or {}).get('UserID')
    for p in (net.get('Peer') or {}).values():
        ip = next((a for a in p.get('TailscaleIPs') or [] if ':' not in a), None)
        if ip and p.get('Online') and p.get('UserID') == me:
            found[ip] = p.get('HostName') or ip
    up = _knock(list(found))
    out = [{'device': found[ip], 'address': ip} for ip in found if up[ip]]
    names = {d['device'].lower() for d in out}
    near = {re.sub(r'[^A-Za-z0-9-]+', '-', n).strip('-') + '.local': n for n in _announced() if n.lower() not in names}
    up = _knock(list(near))
    out += [{'device': near[host], 'address': host} for host in near if up[host]]
    return sorted(out, key=lambda d: d['device'].lower())


def _announced():
    """Names the local network announces as sharing files. dns-sd never ends by itself, so it is given a second."""
    if os.environ.get('BFB_NET_DISKS'):
        return []
    try:
        p = subprocess.Popen(['/usr/bin/dns-sd', '-B', '_smb._tcp', 'local'], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, stdin=subprocess.DEVNULL, text=True)
    except OSError:
        return []
    try:
        text = p.communicate(timeout=1.2)[0]
    except subprocess.TimeoutExpired:
        p.kill()
        text = p.communicate()[0]
    own = socket.gethostname().removesuffix('.local').lower()
    got = [m[1].strip() for m in re.finditer(r'\bAdd\b.*_smb\._tcp\.\s+(.+)$', text or '', re.M)]
    return [n for n in dict.fromkeys(got) if re.sub(r'[^a-z0-9]+', '-', n.lower()).strip('-') != own]


def add(device, address, picked):
    if not isinstance(picked, list) or not picked or not all(isinstance(s, str) and s and '/' not in s and not any(c in s for c in '"\\\n') for s in picked):
        raise DiskError('disk_bad', 'pick a folder to add')
    if not isinstance(address, str) or not re.fullmatch(r'[A-Za-z0-9._-]+', address) or address.startswith('-'):
        raise DiskError('disk_bad', 'not an address')
    rows = load()
    have = {(r['address'], r['share']) for r in rows}
    save(rows + [{'device': str(device or address), 'address': address, 'share': s, 'name': s} for s in dict.fromkeys(picked) if (address, s) not in have])


def remove(address, share):
    """Take one out of the list. A folder joined now stays joined until it is ejected in Finder."""
    save([r for r in load() if (r['address'], r['share']) != (address, share)])


def connect(address, share):
    """Join an added folder to this Mac and give back where it is. macOS asks for the name and password when it needs them."""
    row = next((r for r in load() if (r['address'], r['share']) == (address, share)), None)
    if not row:
        raise DiskError('disk_unknown', 'that folder is not in the list')
    if not answers(address):
        raise DiskError('disk_off', f'{row["device"]} does not answer. It may be off, or out of reach.')
    where = lambda: next((p for p, at in mounted().items() if at == (address.lower(), share)), None)
    if not where():
        url = f'smb://{address}/{urllib.parse.quote(share)}'
        run = _run([os.environ.get('BFB_OSASCRIPT_BIN') or '/usr/bin/osascript', '-e', f'mount volume "{url}"'], timeout=180)
        if not where():
            said = (run.stderr if run else '') or ''
            if '-128' in said:
                raise DiskError('disk_cancelled', 'Sign-in was closed.')
            raise DiskError('disk_refused', f'{row["device"]} did not let this Mac in.')
    return where()
