#!/usr/bin/env python3
"""bfb-docs: comments on Markdown, code, web pages and pictures, and document icons, for people and agents in a terminal.

The same comments bfb shows beside a document in the browser. Every command
prints plain text, or JSON with --json. Writes say who wrote them on their
own (an agent by its claude-ipc alias, a person at a terminal as the owner);
--as and --role override that. Comment text understands #tags, @mentions,
@due YYYY-MM-DD, @today, @tomorrow, and /done or /reopen on a line of its own.

Spec: ~/Code/better-file-browser/.claude/specs/bfb-docs.md
"""
import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
import comments as C       # noqa: E402
import docs_store as S     # noqa: E402


def _out(args, data, text):
    print(json.dumps(data, indent=2, ensure_ascii=False) if args.json else text)


def _who(args):
    return S.whoami(getattr(args, 'as_', None), getattr(args, 'role', None))[0]


def _name(a):
    return 'You' if a.get('kind') == 'human' and not a.get('name') else (a.get('name') if a.get('kind') == 'human' else a.get('alias', '?'))


def _short(s, n=60):
    s = ' '.join(s.split())
    return s if len(s) <= n else s[:n - 1] + '…'


def _thread_line(rel, t):
    p = t['place']
    where = f"{rel}:{p['line']}" if p['line'] else f'{rel}:-'
    state = '' if p['state'] in ('anchored', 'doc') else f" [{p['state']}, was near line {p['nearLine']}]" if 'nearLine' in p else f" [{p['state']}]"
    first = t['comments'][0] if t['comments'] else {}
    extra = ''.join(f' #{g}' for g in t.get('tags', [])) + (f" due {t['due']}" if t.get('due') else '')
    status = 'done ' if t.get('status') == 'done' else ''
    on = 'the whole document' if p['state'] == 'doc' else f"\"{_short(t['anchor']['exact'], 40)}\""
    return f"{where}  {t['id'][:10]}  {status}{_name(first.get('author', {}))}  {on}  {_short(first.get('text', ''))}{extra}{state}"


def _docs_under(target):
    if os.path.isfile(target):
        return [target]
    out = []
    for dirpath, dirs, files in os.walk(target):
        dirs[:] = [d for d in dirs if not d.startswith('.') and d != 'node_modules']
        for f in files:
            if f.endswith(S.SUFFIX):
                out.append(os.path.join(dirpath, f[:-len(S.SUFFIX)]))
    return sorted(out)


def _for(t, who):
    """Whether an open thread waits on `who` (an alias, or 'user' for the owner):
    someone mentioned them after their own last comment, or they took part and
    the other side spoke last (for the owner: an agent spoke last)."""
    if t.get('status') == 'done':
        return False
    # An agent answers to its alias, to `claude:<alias>`, and to the generic `claude`.
    names = {who.lower()} | ({'user', 'owner'} if who == 'user' else {'claude', f'claude:{who.lower()}'})
    mine = [i for i, c in enumerate(t['comments']) if S.author_key(c.get('author', {})) == who]
    after = t['comments'][(mine[-1] + 1) if mine else 0:]
    if any(names & {m.lower() for m in C.parse(c.get('text') or '')['mentions']} for c in after):
        return True
    last = t['comments'][-1].get('author', {}) if t['comments'] else {}
    if who == 'user':
        return last.get('kind') == 'agent'
    return bool(mine) and S.author_key(last) != who and last.get('kind') == 'human'


def cmd_list(args):
    # A mistyped path must not read as "No comments."
    if not os.path.exists(args.target):
        raise FileNotFoundError(2, 'no such file', os.path.abspath(args.target))
    rows, out = [], []
    me = S.author_key(_who(args)) if args.for_ == 'me' else args.for_
    for doc in _docs_under(args.target):
        if not os.path.exists(doc):
            continue
        v = S.view(doc)
        rel = os.path.relpath(doc)
        for t in v['threads']:
            if args.state == 'open' and t.get('status') == 'done': continue
            if args.state == 'done' and t.get('status') != 'done': continue
            if args.tag and args.tag.lstrip('#').lower() not in t.get('tags', []): continue
            if me and not _for(t, me): continue
            rows.append({'file': doc, **t})
            out.append(_thread_line(rel, t))
        for n in v['notes']:
            out.append(f'  note: {n}')
    folder = args.target if os.path.isdir(args.target) else os.path.dirname(os.path.abspath(args.target))
    for s in S.stranded(folder):
        hint = 'not on this branch' if s['branch'] else (f"seems to be {os.path.relpath(s['guess'])}; run: bfb-docs comments relink {s['companion']} {s['guess']}" if s['guess'] else 'its document is gone')
        out.append(f"  stranded: {os.path.relpath(s['companion'])} ({hint})")
    _out(args, rows, '\n'.join(out) if out else 'No comments.')


def cmd_inbox(args):
    me = S.author_key(_who(args))
    rows, out = [], []
    for comp, row in sorted(S.read_index().get('docs', {}).items()):
        doc = row.get('doc')
        if not doc or not os.path.exists(doc):
            continue
        for t in S.view(doc)['threads']:
            if _for(t, me):
                rows.append({'file': doc, **t})
                out.append(_thread_line(os.path.relpath(doc), t))
    _out(args, rows, '\n'.join(out) if out else f'Nothing waiting on {me}.')


def cmd_show(args):
    v = S.view(args.file)
    t = next((t for t in v['threads'] if t['id'].startswith(args.thread)), None)
    if not t:
        raise S.DocsError('docs_missing_thread', f'no thread {args.thread}')
    lines = [_thread_line(os.path.relpath(args.file), t).split('  ')[0] + f"  {t['id']}  {t.get('status')}",
             '  on: the whole document' if t['anchor'].get('whole') else f"  on: \"{(t['anchor'].get('spot') or {}).get('text') or t['anchor']['exact']}\""]
    lines += ['  ' + l for l in S.P.about(os.path.abspath(args.file), S.read_doc(args.file), t)]
    for c in t['comments']:
        tag = ' (deleted)' if c.get('deleted') else (' (edited)' if c.get('edited') else '')
        lines.append(f"  {_name(c.get('author', {}))} · {c.get('created', '')[:16].replace('T', ' ')}{tag}")
        for l in (c.get('text') or '').split('\n'):
            lines.append('    ' + l)
        if c.get('suggestion'):
            lines.append(f"    suggests: \"{c['suggestion']['replace']}\" ({c['suggestion']['state']})")
    _out(args, t, '\n'.join(lines))


def cmd_picture(args):
    """Photograph the spot a comment on a web page sits on, as the page looks now."""
    doc = os.path.abspath(args.file)
    if not S.P.is_page(doc):
        raise S.DocsError('docs_bad_args', 'a picture is for comments on HTML files')
    v = S.view(doc)
    t = next((t for t in v['threads'] if t['id'].startswith(args.thread)), None)
    if not t:
        raise S.DocsError('docs_missing_thread', f'no thread {args.thread}')
    dest = os.path.abspath(args.out) if args.out else S._state('pictures', t['id'] + '.png')
    try: found = S.P.picture(doc, S.read_doc(doc), t, dest)
    except (RuntimeError, TimeoutError, OSError) as e: raise S.DocsError('docs_no_picture', str(e))
    _out(args, {'picture': dest, 'found': found}, dest + ('' if found else '\n  note: the spot is not on the page now, so this is the top of it'))


def _span(text, quote, nth):
    hits = C.occurrences(text, quote)
    if not hits:
        raise S.DocsError('docs_no_quote', 'that text is not in the file; quote the source exactly')
    if len(hits) > 1 and not nth:
        lines = ', '.join(str(C.line_of(text, h)) for h in hits)
        raise S.DocsError('docs_ambiguous_quote', f'that text appears {len(hits)} times (lines {lines}); quote more of it or pass --nth')
    i = hits[(nth or 1) - 1] if (nth or 1) <= len(hits) else None
    if i is None:
        raise S.DocsError('docs_no_quote', f'there is no occurrence {nth}')
    return i, i + len(quote)


def _write(args, ops, say):
    results, data, path, notes = S.write(args.file, ops, _who(args))
    text = say(results) + ''.join(f'\n  note: {n}' for n in notes)
    _out(args, {'results': results, 'companion': path, 'notes': notes}, text)


def _picture_place(args):
    """A point (--at X,Y) or a box (--box X,Y,W,H) on a picture, in percent of its width and height."""
    raw = args.box or args.at
    try:
        nums = [float(v) for v in raw.split(',')]
    except ValueError:
        nums = []
    if len(nums) != (4 if args.box else 2):
        raise S.DocsError('docs_bad_args', '--at takes X,Y and --box takes X,Y,W,H, in percent of the picture')
    if not S.P.is_picture(args.file):
        raise S.DocsError('docs_bad_args', '--at and --box are for pictures; quote words in a document')
    return {'spot': S.P.picture_spot(*nums)}


def cmd_new(args):
    if sum(map(bool, (args.quote, args.whole, args.at, args.box))) != 1:
        raise S.DocsError('docs_bad_args', 'give one of --quote for words, --whole for the whole document, or --at / --box for a spot on a picture')
    place = {'whole': True} if args.whole else _picture_place(args) if args.at or args.box \
        else dict(zip(('start', 'end'), _span(S.read_doc(args.file), args.quote, args.nth)))
    _write(args, [{'op': 'new', **place, 'text': args.text}], lambda r: f"new thread {r[0]['thread'][:10]}")


def cmd_reply(args):
    _write(args, [{'op': 'reply', 'thread': args.thread, 'text': args.text}], lambda r: f"replied on {r[0]['thread'][:10]}")


def cmd_done(args):
    _write(args, [{'op': 'done', 'thread': args.thread, 'text': args.text}], lambda r: f"done: {r[0]['thread'][:10]}")


def cmd_reopen(args):
    _write(args, [{'op': 'reopen', 'thread': args.thread, 'text': args.text}], lambda r: f"reopened {r[0]['thread'][:10]}")


def cmd_tag(args):
    _write(args, [{'op': args.cmd, 'thread': args.thread, 'tags': args.tags}], lambda r: f"{args.cmd}ged {r[0]['thread'][:10]}")


def cmd_due(args):
    d = None if args.date == 'none' else args.date
    _write(args, [{'op': 'due', 'thread': args.thread, 'due': d}], lambda r: f"due {args.date} on {r[0]['thread'][:10]}")


def cmd_attach(args):
    s, e = _span(S.read_doc(args.file), args.quote, args.nth)
    _write(args, [{'op': 'attach', 'thread': args.thread, 'start': s, 'end': e}], lambda r: f"attached {r[0]['thread'][:10]} at line {C.line_of(S.read_doc(args.file), s)}")


def cmd_suggest(args):
    if not args.quote and not args.thread:
        raise S.DocsError('docs_bad_args', 'name a thread, or --quote the text to replace')
    ops = []
    if args.quote:
        s, e = _span(S.read_doc(args.file), args.quote, args.nth)
        ops.append({'op': 'new', 'start': s, 'end': e, 'text': args.text or 'Suggested change'})
    ops.append({'op': 'suggest', 'thread': args.thread or '$new', 'replace': args.replace, 'text': '' if args.quote else args.text})
    _write(args, ops, lambda r: f"suggestion on {r[-1]['thread'][:10]}")


def cmd_move(args):
    """Move a thread to another document whose words it now belongs to."""
    data = S.load(os.path.abspath(args.file))[0]
    if not data:
        raise S.DocsError('docs_missing_thread', f'{args.file} has no comments')
    t = S._thread(data, args.thread)
    s, e = _span(S.read_doc(args.to), args.quote, args.nth)
    # Into the new document first: a failure after this leaves two copies, never none.
    S.write(args.to, [{'op': 'adopt', 'data': t, 'start': s, 'end': e, 'from': os.path.relpath(args.file, os.path.dirname(os.path.abspath(args.to)))}], _who(args))
    S.write(args.file, [{'op': 'movedOut', 'thread': t['id'], 'to': os.path.relpath(args.to, os.path.dirname(os.path.abspath(args.file)))}], _who(args))
    _out(args, {'thread': t['id'], 'to': args.to}, f"moved {t['id'][:10]} to {args.to} at line {C.line_of(S.read_doc(args.to), s)}")


def cmd_reanchor(args):
    v = S.view(args.file)
    out = [_thread_line(os.path.relpath(args.file), t) for t in v['threads']]
    if args.write and v['doc']:
        S.write(args.file, [], _who(args))
        out.append('anchors confirmed and saved')
    _out(args, v['threads'], '\n'.join(out) or 'No comments.')


def cmd_doctor(args):
    rows = S.stranded(args.folder)
    out = []
    for s in rows:
        if s['branch']: out.append(f"{s['companion']}: its document is not on this branch")
        elif s['guess']: out.append(f"{s['companion']}: seems to be {s['guess']}\n  bfb-docs comments relink {s['companion']} {s['guess']}")
        else: out.append(f"{s['companion']}: its document is gone and nothing nearby matches")
    _out(args, rows, '\n'.join(out) or 'Every companion has its document.')


def cmd_relink(args):
    target = S.relink(args.companion, args.file)
    _out(args, {'companion': target}, f'comments now beside {args.file}')


def cmd_index(args):
    if args.rebuild:
        roots = args.roots or [os.getcwd()]
        n = 0
        for r in roots:
            for doc in _docs_under(r):
                data, path, _, _ = S.load(doc)
                if data and os.path.exists(doc):
                    S.index_put(path, S.summarize(data, doc)); n += 1
        print(f'indexed {n} documents')
        return
    idx = S.read_index().get('docs', {})
    lines = [f"{row['doc']}  {row['open']} open, {row['done']} done" + (f"  due {row['due'][0]}" if row.get('due') else '') for row in idx.values()]
    _out(args, idx, '\n'.join(sorted(lines)) or 'The index is empty.')


def cmd_config(args):
    print(S.set_commit(os.path.abspath(args.repo or os.getcwd()), args.value == 'on'))


KINDS_FILE = os.path.join(os.path.dirname(os.path.realpath(__file__)), 'doc-kinds.json')
COLORS = ('red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink')


def _set_key(text, key, value):
    """The text with one front matter key set, making the block when there is none."""
    line = f'{key}: {value}'
    m = re.match(r'---\r?\n(.*?)^---[ \t]*(?:\r?\n|$)', text, re.S | re.M)
    if not m:
        return f'---\n{line}\n---\n{text}'
    top, n = re.subn(rf'^{key}:.*?(?=\r?$)', line, m[1], count=1, flags=re.M)
    return text[:m.start(1)] + (top if n else f'{m[1]}{line}\n') + text[m.end(1):]


def cmd_icon(args):
    """Give a Markdown file the icon of the kind of document it is."""
    with open(KINDS_FILE, encoding='utf-8') as fh:
        kinds = json.load(fh)
    if not args.file:
        _out(args, kinds, '\n'.join(f'{k:<13} {c:<7} {use}' for k, (_, c, use) in kinds.items())
             + '\n\nbfb-docs icon FILE KIND [COLOUR]   colours: ' + ' '.join(COLORS))
        return
    with open(args.file, encoding='utf-8', newline='') as fh:
        text = fh.read()
    if not args.kind:
        has = re.search(r'^bfb-icon:[ \t]*(\S+)', text[:4096], re.M) if text.startswith('---') else None
        words = re.findall(r'[a-z]+', os.path.basename(args.file).lower())
        fits = [k for k in kinds if k in words or (k + 's') in words]
        _out(args, {'icon': has and has[1], 'fits': fits}, f'icon: {has[1]}' if has else 'no icon yet' + (f'  its name says: {", ".join(fits)}' if fits else '  see the kinds: bfb-docs icon'))
        return
    if args.kind not in kinds:
        raise SystemExit(f'bfb-docs: no kind called {args.kind}  see them all: bfb-docs icon')
    out = _set_key(text, 'bfb-icon', args.kind)
    if args.color:
        out = _set_key(out, 'bfb-color', args.color)
    if out != text:
        with open(args.file, 'w', encoding='utf-8', newline='') as fh:
            fh.write(out)
    _out(args, {'icon': args.kind, 'color': args.color or kinds[args.kind][1]}, f'{os.path.basename(args.file)} has the {args.kind} icon')


def cmd_whoami(args):
    a, why = S.whoami(getattr(args, 'as_', None), getattr(args, 'role', None))
    _out(args, {'author': a, 'why': why}, f"{_name(a)} ({a['kind']}, {why})" + (f"\n  session {a['session']}" if a.get('session') else ''))


def main(argv=None):
    p = argparse.ArgumentParser(prog='bfb-docs', description=__doc__.split('\n\n')[0])
    p.add_argument('--json', action='store_true', help='print JSON')
    p.add_argument('--as', dest='as_', help='write as this author (an agent alias, or user)')
    p.add_argument('--role', help='a label shown beside the author, for sub-agents')
    top = p.add_subparsers(dest='group', required=True)

    cm = top.add_parser('comments', help='comments on Markdown, code, web pages and pictures').add_subparsers(dest='cmd', required=True)
    x = cm.add_parser('list', help='threads in a file or folder'); x.add_argument('target', nargs='?', default='.')
    g = x.add_mutually_exclusive_group()
    g.add_argument('--open', dest='state', action='store_const', const='open')
    g.add_argument('--done', dest='state', action='store_const', const='done')
    g.add_argument('--all', dest='state', action='store_const', const='all')
    x.add_argument('--for', dest='for_', help='me, or an alias'); x.add_argument('--tag')
    x.set_defaults(func=cmd_list, state='open')
    cm.add_parser('inbox', help='threads waiting on me, everywhere').set_defaults(func=cmd_inbox)
    x = cm.add_parser('show'); x.add_argument('file'); x.add_argument('thread'); x.set_defaults(func=cmd_show)
    x = cm.add_parser('picture', help='photograph the spot a comment on an HTML page sits on'); x.add_argument('file'); x.add_argument('thread'); x.add_argument('--out'); x.set_defaults(func=cmd_picture)
    x = cm.add_parser('new'); x.add_argument('file'); x.add_argument('--quote'); x.add_argument('--whole', action='store_true', help='a thread about the whole document, with no quote'); x.add_argument('--at', metavar='X,Y', help='a point on a picture, in percent'); x.add_argument('--box', metavar='X,Y,W,H', help='a box drawn on a picture, in percent'); x.add_argument('--nth', type=int); x.add_argument('text'); x.set_defaults(func=cmd_new)
    x = cm.add_parser('reply'); x.add_argument('file'); x.add_argument('thread'); x.add_argument('text'); x.set_defaults(func=cmd_reply)
    for name, fn in (('done', cmd_done), ('reopen', cmd_reopen)):
        x = cm.add_parser(name); x.add_argument('file'); x.add_argument('thread'); x.add_argument('text', nargs='?', default=''); x.set_defaults(func=fn)
    for name in ('tag', 'untag'):
        x = cm.add_parser(name); x.add_argument('file'); x.add_argument('thread'); x.add_argument('tags', nargs='+'); x.set_defaults(func=cmd_tag)
    x = cm.add_parser('due', help='set a due date (YYYY-MM-DD) or clear it (none)'); x.add_argument('file'); x.add_argument('thread'); x.add_argument('date'); x.set_defaults(func=cmd_due)
    x = cm.add_parser('attach', help='move a thread to other words in the same file'); x.add_argument('file'); x.add_argument('thread'); x.add_argument('--quote', required=True); x.add_argument('--nth', type=int); x.set_defaults(func=cmd_attach)
    x = cm.add_parser('suggest'); x.add_argument('file'); x.add_argument('--thread'); x.add_argument('--quote'); x.add_argument('--nth', type=int)
    x.add_argument('--replace', required=True); x.add_argument('text', nargs='?', default=''); x.set_defaults(func=cmd_suggest)
    x = cm.add_parser('move', help='move a thread to words in another file'); x.add_argument('file'); x.add_argument('thread'); x.add_argument('to'); x.add_argument('--quote', required=True); x.add_argument('--nth', type=int); x.set_defaults(func=cmd_move)
    x = cm.add_parser('reanchor', help='find every thread again after an edit; --write saves the new places'); x.add_argument('file'); x.add_argument('--write', action='store_true'); x.set_defaults(func=cmd_reanchor)
    x = cm.add_parser('doctor', help='comments whose document was moved or renamed'); x.add_argument('folder', nargs='?', default='.'); x.set_defaults(func=cmd_doctor)
    x = cm.add_parser('relink', help='put a moved document\'s comments beside it again'); x.add_argument('companion'); x.add_argument('file'); x.set_defaults(func=cmd_relink)

    x = top.add_parser('index', help='the list of every document with comments'); x.add_argument('--rebuild', action='store_true'); x.add_argument('roots', nargs='*'); x.set_defaults(func=cmd_index)
    x = top.add_parser('config', help='repo settings'); x.add_argument('key', choices=['commit']); x.add_argument('value', choices=['on', 'off']); x.add_argument('repo', nargs='?'); x.set_defaults(func=cmd_config)
    x = top.add_parser('icon', help='the icon of a Markdown file, by the kind of document it is; alone, lists the kinds'); x.add_argument('file', nargs='?'); x.add_argument('kind', nargs='?'); x.add_argument('color', nargs='?', choices=COLORS); x.set_defaults(func=cmd_icon)
    top.add_parser('whoami', help='who writes from here').set_defaults(func=cmd_whoami)

    args = p.parse_args(argv)
    try:
        args.func(args)
    except S.DocsError as e:
        print(f'bfb-docs: {e}', file=sys.stderr)
        return 1
    except FileNotFoundError as e:
        print(f'bfb-docs: no such file: {e.filename}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
