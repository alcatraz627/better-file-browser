"""Pictures and files pasted or dropped into the chat. A browser hands over what is in
them and not where they are, so a copy is kept for the model to read, each in a folder
of its own so it keeps its name. BFB_CHAT_FILES names another place for them.
"""
import base64
import binascii
import os
import re
import tempfile
import time

STORE = os.path.expanduser(os.environ.get('BFB_CHAT_FILES') or '~/Library/Application Support/better-file-browser/chat-files')
MOST = 20 * 1024 * 1024


def keep(name, b64):
    """Write the copy and say where it is. Raises ValueError with a sentence to show."""
    clean = re.sub(r'[\x00-\x1f/:\\]+', '-', name if isinstance(name, str) else '').strip(' .-')[-120:] or 'file'
    try:
        data = base64.b64decode(b64 if isinstance(b64, str) else '', validate=True)
    except binascii.Error:
        raise ValueError('the file did not arrive whole')
    if not data or len(data) > MOST:
        raise ValueError('it is empty' if not data else 'it is over 20 MB')
    os.makedirs(STORE, mode=0o700, exist_ok=True)
    folder = tempfile.mkdtemp(prefix=time.strftime('%Y%m%d-%H%M%S-'), dir=STORE)
    path = os.path.join(folder, clean)
    with open(path, 'wb') as fh:
        fh.write(data)
    return {'t': 'keptFile', 'path': path}
