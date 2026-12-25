"""Whether a request to the phone server comes from a device of the person whose Mac this is.

A tailnet can hold other people's devices too. The phone server answers only those signed in with the Mac's own
Tailscale login. Tailscale says whose an address is, so nothing the page sends decides it.

csync can stand between the phone and this server. It calls from the Mac's own address and adds the caller's to the
end of X-Forwarded-For, so for a call from this Mac that last address is the one asked about. A call from the Mac's
loopback address that names no other is a program on this Mac: it may read, but it is nobody's device in particular.

BFB_TAILSCALE_BIN stands in for the tailscale command in tests.
"""
import json
import os
import shutil
import subprocess
import time

PLACES = ('/opt/homebrew/bin/tailscale', '/usr/local/bin/tailscale', '/Applications/Tailscale.app/Contents/MacOS/Tailscale')
# An address stays with its device, so a yes is kept for a day: Tailscale can take seconds to answer on a busy Mac, and
# a page asks many times. A no is asked again each time, since it may only mean Tailscale did not answer.
KEPT_S = 24 * 60 * 60
_kept = {}


def tailscale():
    """The tailscale command, or None when it is not installed."""
    return os.environ.get('BFB_TAILSCALE_BIN') or shutil.which('tailscale') or next((p for p in PLACES if os.path.exists(p)), None)


def caller(address, forwarded, here=()):
    """The address a request started from. `here` are this Mac's own addresses; only a relay on this Mac is believed."""
    last = forwarded.split(',')[-1].strip()
    if address in ('127.0.0.1', '::1') or (address in here and last):
        return last
    return address


def ask_tailscale(*args):
    """What the tailscale command answers as JSON, or {} when it cannot say."""
    try:
        run = subprocess.run([tailscale(), *args], capture_output=True, text=True, timeout=5, stdin=subprocess.DEVNULL)
        said = json.loads(run.stdout) if run.returncode == 0 else {}
    except (OSError, ValueError, TypeError, subprocess.SubprocessError):
        return {}
    return said if isinstance(said, dict) else {}


def is_own(address):
    """Whether Tailscale says this address is signed in as the same person as this Mac."""
    if not address or not tailscale():
        return False
    if time.time() - _kept.get(address, 0) < KEPT_S:
        return True
    if theirs(address) or theirs(address):
        _kept[address] = time.time()
        return True
    return False


def theirs(address):
    """Asks Tailscale once whether this Mac and this address have the same login."""
    me = (ask_tailscale('status', '--json', '--peers=false').get('Self') or {}).get('UserID')
    return bool(me) and (ask_tailscale('whois', '--json', address).get('UserProfile') or {}).get('ID') == me
