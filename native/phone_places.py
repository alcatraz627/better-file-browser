"""What the notes host and the phone server have to agree on: how a folder typed in Settings is read, where the
Mac's settings wait for the phone, and the port the phone server answers on. BFB_PHONE_SEED and BFB_PHONE_PORT
override the last two, for tests."""
import os
from urllib.parse import unquote, urlparse

PORT = int(os.environ.get('BFB_PHONE_PORT') or 5123)
SEED = os.environ.get('BFB_PHONE_SEED') or os.path.expanduser('~/Library/Application Support/better-file-browser/phone-seed.json')


def folder_path(said):
    """The folder a person means by a path, a file:// address, or ~ for home; '' when it names none."""
    if not isinstance(said, str):
        return ''
    said = said.strip()
    if said.startswith('file://'):
        said = unquote(urlparse(said).path)
    said = os.path.expanduser(said)
    return said if said.startswith('/') else ''
