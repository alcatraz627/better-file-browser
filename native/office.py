"""Office files as something to read: a spreadsheet's rows, or a page of a Word,
PowerPoint, Pages, Numbers, Keynote or RTF file.

New Excel files are read here, a sheet at a time and only as far as is shown, so a
workbook of a million rows opens as quickly as a small one. Everything else is
drawn by macOS's own Quick Look, the preview Finder shows, and handed over as one
page with its pictures inside it. Nothing is changed or kept.
"""
import base64
import csv
import datetime
import glob
import html
import html.parser
import itertools
import os
import re
import shutil
import subprocess
import tempfile
import zipfile
from concurrent.futures import ThreadPoolExecutor
from xml.etree import ElementTree

from file_peek import PeekError, real_file

ROWS = 5_000           # rows handed over of one sheet
COLS = 256
CHARS = 16_000_000     # text handed over of one sheet
PICTURES = 24_000_000  # bytes of pictures put into one page
WAIT = 25
LOOK_ROWS = 600        # Quick Look stops a sheet about here
QLMANAGE = '/usr/bin/qlmanage'
SHEETS = {'xlsx', 'xlsm', 'xls'}


def office(path, sheet=0):
    """What to show of the file at `path`; `sheet` picks one of a workbook's sheets by its place."""
    path = real_file(path)
    ext = os.path.splitext(path)[1].lower().lstrip('.')
    at = sheet if isinstance(sheet, int) and sheet > 0 else 0
    try:
        with open(path, 'rb') as fh:
            start = fh.read(4096)
        if os.path.getsize(path) < 200 and start[:1] < b' ':
            raise PeekError('notes_bad_path', 'it only marks a file that was open in Office, and holds nothing')
        if ext in SHEETS and start.startswith(b'PK'):   # an old workbook can have a zip inside it, so its first bytes say
            return workbook(path, at)
        if ext in SHEETS and b'\0' not in start:
            return plain(path, start)
        return written(path) if ext == 'rtf' else looked(path, ext, at)
    except (zipfile.BadZipFile, ElementTree.ParseError, KeyError, EOFError, OSError, RuntimeError, ValueError, csv.Error) as e:
        raise PeekError('notes_bad_path', f'it could not be read: {e}')
    except subprocess.TimeoutExpired:
        raise PeekError('notes_timeout', 'it took too long to read')


def plain(path, start):
    """A download that is only named like a workbook: comma or tab separated text, or a web page."""
    if start.lstrip()[:1] in (b'<', b''):
        raise PeekError('notes_bad_path', 'it is a web page or empty, not a workbook')
    with open(path, encoding='utf-8-sig', errors='replace', newline='') as fh:
        head = fh.readline()
        fh.seek(0)
        rows = list(itertools.islice(csv.reader(fh, delimiter='\t' if '\t' in head else ','), ROWS + 1))
    return {'t': 'office', 'kind': 'table', 'names': [''], 'at': 0, 'rows': rows[:ROWS], 'total': None, 'cut': len(rows) > ROWS}


def written(path):
    """An RTF file, which Quick Look hands back as it is, so the text system turns it into a page."""
    p = subprocess.run(['/usr/bin/textutil', '-convert', 'html', '-stdout', path], capture_output=True, timeout=WAIT)
    if p.returncode or not p.stdout:
        raise PeekError('notes_bad_path', 'it is damaged, or not what its name says')
    body = '<style>body{margin:48px auto;max-width:720px;padding:0 20px}</style>' + p.stdout.decode('utf-8', 'replace')
    return {'t': 'office', 'kind': 'page', 'names': [], 'at': 0, 'html': Pictures('').page([body])}


# New Excel files

tag = lambda el: el.tag.rsplit('}', 1)[-1]
attr = lambda el, name: next((v for k, v in el.attrib.items() if k.rsplit('}', 1)[-1] == name), None)


def workbook(path, at):
    with zipfile.ZipFile(path) as z:
        book = ElementTree.fromstring(z.read('xl/workbook.xml'))
        rels = {r.get('Id'): r.get('Target') for r in ElementTree.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
        every = [(s.get('name') or '', rels.get(attr(s, 'id')) or '', s.get('state')) for s in book.iter() if tag(s) == 'sheet']
        # A chart on a sheet of its own has no rows, and a hidden sheet is hidden in Excel too.
        sheets = [(n, t) for n, t, state in every if 'worksheets/' in t and state not in ('hidden', 'veryHidden')]
        if not sheets:
            raise ValueError('no sheet to show')
        at = min(at, len(sheets) - 1)
        from_1904 = any(tag(p) == 'workbookPr' and p.get('date1904') in ('1', 'true') for p in book.iter())
        target = sheets[at][1].lstrip('/')
        rows, total, cut = sheet_rows(z, target if target.startswith('xl/') else 'xl/' + target, cell_kinds(z), from_1904)
    return {'t': 'office', 'kind': 'table', 'names': [n for n, _ in sheets], 'at': at, 'rows': rows, 'total': total, 'cut': cut}


# The formats Excel knows by number and does not write down.
BUILT_IN = {'1': '0', '2': '0.00', '3': '#,##0', '4': '#,##0.00', '9': '0%', '10': '0.00%', '37': '#,##0', '38': '#,##0', '39': '#,##0.00', '40': '#,##0.00',
            **dict.fromkeys(('14', '15', '16', '17', '22'), 'yyyy'), **dict.fromkeys(('18', '19', '20', '21', '45', '46', '47'), 'h:mm')}
PLAIN = ('', None, False)


def cell_kinds(z):
    """For each cell style, what its number is and how it is written: ('date' | 'time' | 'percent' | '', decimals or None, thousands)."""
    if 'xl/styles.xml' not in z.namelist():
        return []
    root = ElementTree.fromstring(z.read('xl/styles.xml'))
    own = {f.get('numFmtId'): f.get('formatCode') or '' for f in root.iter() if tag(f) == 'numFmt'}
    out = []
    for xfs in (x for x in root if tag(x) == 'cellXfs'):
        for xf in xfs:
            i = xf.get('numFmtId') or '0'
            out.append(number_kind(own.get(i) or BUILT_IN.get(i, '')))
    return out


def number_kind(code):
    # Words in quotes, escaped letters and [Red] say nothing about the number.
    code = re.sub(r'"[^"]*"|\\.|_.|\[[^\]]*\]', '', code.split(';')[0]).lower()
    if re.search(r'[dy]', code):
        return 'date', None, False
    if re.search(r'[hs]', code):
        return 'time', None, False
    digits = re.search(r'[#0?][#0?,]*(?:\.([#0?]*))?', code)
    if not digits or 'e' in code or '/' in code:
        return PLAIN
    return 'percent' if '%' in code else '', len(digits[1] or ''), bool(re.search(r',[#0?]', digits[0]))


def number(text, how, from_1904):
    """A number as Excel shows it: with its own decimals and commas, or as the date it stands for."""
    kind, decimals, commas = how
    try:
        n = float(text)
        if kind in ('date', 'time') and 0 <= n < 2_958_466:
            when = datetime.datetime(1904, 1, 1) if from_1904 else datetime.datetime(1899, 12, 30)
            when += datetime.timedelta(seconds=round(n * 86_400))
            clock = '%H:%M:%S' if when.second else '%H:%M'
            return when.strftime(clock) if kind == 'time' and n < 1 else when.strftime('%Y-%m-%d' + (' ' + clock if n % 1 else ''))
        if kind == 'percent':
            return f'{n * 100:.{decimals}f}%'
        if decimals is not None:
            return f'{n:{"," if commas else ""}.{decimals}f}'
        return text if re.fullmatch(r'-?\d{1,15}', text) else f'{n:.15g}'
    except (ValueError, OverflowError):
        return text


def column(ref, after):
    letters = re.match(r'[A-Z]+', ref or '')
    if not letters:
        return after
    n = 0
    for c in letters[0]:
        n = n * 26 + ord(c) - 64
    return n - 1


def words(el):
    """The text of a cell or shared string; the reading aid over Japanese text is not part of it."""
    return ''.join(words(k) if tag(k) == 'r' else k.text or '' for k in el if tag(k) in ('t', 'r'))


def sheet_rows(z, name, kinds, from_1904):
    """The sheet's rows as text, how many it says it has, and whether that is more than came."""
    rows, wanted, total, last, size, cut = [], {}, None, 0, 0, False
    with z.open(name) as fh:
        within = None
        for event, el in ElementTree.iterparse(fh, ('start', 'end')):
            kind = tag(el)
            if event == 'start':
                if kind == 'sheetData':
                    within = el
                continue
            if kind == 'dimension':
                end = re.search(r'(\d+)$', el.get('ref') or '')
                total = int(end[1]) if end else None
            if kind == 'sheetData':
                break
            if kind != 'row':
                continue
            here = int(el.get('r') or last + 1)
            if len(rows) >= ROWS or size > CHARS:
                cut = True
                break
            # Rows left empty are not written down; a few of them are kept, as the space they are.
            rows.extend([] for _ in range(min(here - last - 1, 3, ROWS - len(rows) - 1)))
            last, row, col = here, [], -1
            for c in el:
                col = column(c.get('r'), col + 1)
                if col >= COLS:
                    break
                text, value = '', next((v.text or '' for v in c if tag(v) == 'v'), '')
                t = c.get('t') or 'n'
                if t == 'inlineStr':
                    text = ''.join(words(i) for i in c if tag(i) == 'is')
                elif t == 's' and value.isdigit():
                    wanted.setdefault(int(value), []).append((len(rows), col))
                elif t == 'b':
                    text = 'TRUE' if value == '1' else 'FALSE'
                elif t == 'n' and value:
                    s = int(c.get('s') or 0)
                    text = number(value, kinds[s] if s < len(kinds) else PLAIN, from_1904)
                else:
                    text = value
                row.extend([''] * (col + 1 - len(row)))
                row[col] = text
                size += len(text)
            rows.append(row)
            within.clear()
    size = fill_shared(z, wanted, rows, size)
    while rows and not any(rows[-1]):
        rows.pop()
    if cut and total and total <= last:
        total = None
    return rows, total, cut or size > CHARS


def fill_shared(z, wanted, rows, size):
    """Text used in many cells is kept once, in a list of its own. Read as far down it as these rows need."""
    if not wanted or 'xl/sharedStrings.xml' not in z.namelist():
        return size
    last, at, top = max(wanted), 0, None
    with z.open('xl/sharedStrings.xml') as fh:
        for event, el in ElementTree.iterparse(fh, ('start', 'end')):
            if event == 'start':
                top = el if top is None else top
                continue
            if tag(el) != 'si':
                continue
            if at in wanted:
                text = words(el)
                for r, c in wanted[at]:
                    if size > CHARS:
                        break
                    rows[r][c] = text
                    size += len(text)
            at += 1
            top.clear()
            if at > last:
                break
    return size


# Everything else, as Quick Look draws it

def looked(path, ext, at):
    if not os.path.exists(QLMANAGE):
        raise PeekError('notes_bad_path', 'only a Mac can draw this file')
    work = tempfile.mkdtemp(prefix='bfb-look-')
    try:
        subprocess.run([QLMANAGE, '-p', '-o', work, path], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=WAIT)
        made = glob.glob(os.path.join(glob.escape(work), '*.qlpreview', 'Preview.html'))
        if not made:
            raise PeekError('notes_bad_path', 'it is locked, damaged, or not what its name says')
        folder = os.path.dirname(made[0])
        first = read(folder, 'Preview.html')
        # A workbook comes as a page of tabs, each tab a page of its own.
        tabs = [(html.unescape(n), f) for n, f in re.findall(r'<div class="TabHeader">(.*?)</div>\s*<a href="([^"]+)"', first, re.S)]
        if ext in SHEETS:
            tabs = tabs or [('', 'Preview.html')]
            at = min(at, len(tabs) - 1)
            rows = Cells.of(read(folder, tabs[at][1]))
            return {'t': 'office', 'kind': 'table', 'names': [n for n, _ in tabs], 'at': at, 'rows': rows, 'total': None, 'cut': len(rows) >= LOOK_ROWS}
        wide = re.search(r'name="viewport" content="width=(\d+)', first)
        frame = re.search(r'<iframe[^>]*\bsrc="([^"]+)"', first)
        pages = [f for _, f in tabs] or ([frame[1]] if frame else ['Preview.html'])
        return {'t': 'office', 'kind': 'page', 'names': [n for n, _ in tabs], 'at': 0, 'html': Pictures(folder).page([read(folder, f) for f in pages], int(wide[1]) if wide else 0)}
    finally:
        shutil.rmtree(work, ignore_errors=True)


def read(folder, name):
    with open(os.path.join(folder, os.path.basename(name)), encoding='utf-8', errors='replace') as fh:
        return fh.read()


class Cells(html.parser.HTMLParser):
    """The rows of the tables in a page."""

    @classmethod
    def of(cls, page):
        p = cls()
        p.feed(page)
        while p.rows and not any(p.rows[-1]):
            p.rows.pop()
        return p.rows[:ROWS]

    def __init__(self):
        super().__init__()
        self.rows, self.cell, self.span = [], None, 1

    def handle_starttag(self, name, attrs):
        if name == 'tr':
            self.rows.append([])
        elif name == 'td' and self.rows:
            wide = dict(attrs).get('colspan') or '1'
            self.cell, self.span = [], min(int(wide), COLS) if wide.isdigit() else 1
        elif name == 'br' and self.cell is not None:
            self.cell.append('\n')

    def handle_data(self, data):
        if self.cell is not None:
            self.cell.append(data)

    def handle_endtag(self, name):
        if name == 'td' and self.cell is not None:
            self.rows[-1] += [''.join(self.cell).replace('\xa0', ' ').strip()] + [''] * (self.span - 1)
            self.cell = None


class Pictures:
    """Puts the files a Quick Look page points at inside it, and takes out what could run."""

    def __init__(self, folder):
        self.folder, self.left, self.done = folder, PICTURES, {}
        # Drawings come as PDF, which Chrome does not show as a picture. A deck has dozens, so they are turned side by side.
        with ThreadPoolExecutor(6) as pool:
            list(pool.map(self.as_png, glob.glob(os.path.join(glob.escape(folder), '*.pdf')) if folder else []))

    @staticmethod
    def as_png(file):
        size = subprocess.run(['/usr/bin/sips', '-g', 'pixelWidth', '-g', 'pixelHeight', file], capture_output=True, text=True, timeout=WAIT).stdout
        longest = max((int(float(n)) for n in re.findall(r'pixel\w+: ([\d.]+)', size)), default=800)
        subprocess.run(['/usr/bin/sips', '-s', 'format', 'png', '-Z', str(min(longest * 2, 5000)), file, '--out', file + '.png'], capture_output=True, timeout=WAIT)

    def page(self, pages, wide=0):
        """One page of them all. `wide` is how wide they were drawn: they sit in the middle, larger where there is room and shrunk to fit where there is not."""
        out = []
        for p in pages:
            p = re.sub(r'<script\b.*?</script\s*>|<!DOCTYPE[^>]*>|<meta\b[^>]*>|\sonload="[^"]*"', '', p, flags=re.S | re.I)
            p = re.sub(r'<link\b[^>]*\bhref="(Attachment[^"]+)"[^>]*>', self.style, p, flags=re.I)
            out.append(re.sub(r'(<img\b[^>]*?\bsrc=")(Attachment[^"]+)"', lambda m: f'{m[1]}{self.data(m[2])}"', p, flags=re.I))
        # A table that starts left of the margin hangs over the page's edge, where Quick Look cuts it off.
        fits = ''.join(f'@media(max-width:{wide * (z + 1) // 10}px){{body{{zoom:.{z}}}}}' for z in range(9, 2, -1))
        middle = f'<style>body{{width:{wide}px!important;margin:0 auto!important}}body>div:not(.slide){{overflow:visible!important}}@media(min-width:{wide * 3 // 2}px){{body{{zoom:1.4}}}}{fits}</style>' if wide else ''
        # Nothing in the file may load from elsewhere: opening it must not tell anybody.
        rule = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src data:"
        return f'<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="{rule}"><base target="_blank">{middle}' + '\n'.join(out)

    def style(self, m):
        try:
            return f'<style>{read(self.folder, m[1])}</style>'
        except OSError:
            return ''

    def data(self, name):
        if name not in self.done:
            self.done[name] = self.picture(os.path.join(self.folder, os.path.basename(name)))
        return self.done[name]

    def picture(self, file):
        ext = os.path.splitext(file)[1].lower().lstrip('.')
        try:
            if ext in ('tiff', 'tif', 'heic'):
                self.as_png(file)
            if os.path.exists(file + '.png'):
                file, ext = file + '.png', 'png'
            size = os.path.getsize(file)
            if size > self.left:
                return ''
            self.left -= size
            with open(file, 'rb') as fh:
                return f'data:image/{"jpeg" if ext == "jpg" else ext};base64,' + base64.b64encode(fh.read()).decode('ascii')
        except (OSError, subprocess.TimeoutExpired):
            return ''
