#!/usr/bin/env python3
"""The AI settings bfb and other agents share: which models Ask may use, which
one answers by default, and the standing prompts that go with a question.

They live in one file so Settings, the phone and a terminal change the same
thing. A prompt can belong to a model family, to one model, or to a folder, and
every prompt that applies is sent, widest first:

    family, then model, then folders from the outside in

A folder's prompt reaches everything below it, or only `depth` levels down:
0 is the files directly in that folder.

The file: {"default": "", "off": [id], "prompts": {id: text},
           "folders": [{"path", "depth": null or a number, "prompt"}]}
An id is a family (mac, gemini, gpt) or a model as Ask names it: `small`,
`gemini:NAME`, `gpt:NAME`.

BFB_AI_CONFIG names another file, which is how tests stay off the real one.
"""
import fcntl
import json
import os
import sys
import tempfile

FAMILIES = {'mac': 'This Mac', 'gemini': 'Gemini', 'gpt': 'GPT'}
EMPTY = {'default': '', 'off': [], 'prompts': {}, 'folders': []}
PROMPT_MAX = 8000


class ConfigError(Exception):
    """A change that was refused, with a sentence a person can act on."""

    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def config_path():
    return os.environ.get('BFB_AI_CONFIG') or os.path.expanduser(
        '~/Library/Application Support/better-file-browser/ai.json')


def load():
    """The settings as saved, with anything missing filled in. A file that cannot be read raises, so it is never written over."""
    try:
        with open(config_path(), encoding='utf-8') as f:
            raw = json.load(f)
    except FileNotFoundError:
        raw = {}
    except (OSError, ValueError) as e:
        raise ConfigError('ai_config_broken', f'{config_path()} cannot be read: {e}')
    if not isinstance(raw, dict):
        raise ConfigError('ai_config_broken', f'{config_path()} does not hold AI settings')
    cfg = json.loads(json.dumps(EMPTY))
    if isinstance(raw.get('default'), str):
        cfg['default'] = raw['default']
    if isinstance(raw.get('off'), list):
        cfg['off'] = [x for x in raw['off'] if isinstance(x, str)]
    if isinstance(raw.get('prompts'), dict):
        cfg['prompts'] = {k: v for k, v in raw['prompts'].items() if isinstance(v, str) and v.strip()}
    for f in raw.get('folders') if isinstance(raw.get('folders'), list) else []:
        if isinstance(f, dict) and isinstance(f.get('path'), str) and isinstance(f.get('prompt'), str):
            depth = f.get('depth')
            cfg['folders'].append({'path': f['path'], 'depth': depth if type(depth) is int and depth >= 0 else None, 'prompt': f['prompt']})
    return cfg


def _save(cfg):
    path = config_path()
    fd, tmp = tempfile.mkstemp(dir=os.path.dirname(path), prefix='.ai-')
    with os.fdopen(fd, 'w', encoding='utf-8') as f:
        json.dump(cfg, f, indent=2, ensure_ascii=False)
        f.write('\n')
    os.replace(tmp, path)


def family_of(model):
    """The family a model id belongs to; anything without a prefix runs on this Mac."""
    head = model.split(':', 1)[0]
    return head if head in ('gemini', 'gpt') and ':' in model else 'mac'


def is_off(cfg, model):
    return model in cfg['off'] or family_of(model) in cfg['off']


def _folder(path):
    if not isinstance(path, str) or not path.strip():
        raise ConfigError('ai_bad_change', 'name a folder')
    full = os.path.abspath(os.path.expanduser(path.strip()))
    if not os.path.isdir(full):
        raise ConfigError('ai_no_folder', f'no such folder: {full}')
    return full


def _text(text):
    if not isinstance(text, str):
        raise ConfigError('ai_bad_change', 'a prompt is text')
    text = text.strip()
    if len(text) > PROMPT_MAX:
        raise ConfigError('ai_bad_change', f'a prompt holds at most {PROMPT_MAX} characters; this one has {len(text)}')
    return text


def change(what, own_default=''):
    """Make one change and return the settings after it.

    {"default": id or ""}             the model Ask answers with; "" is lm's own
    {"on": id} {"off": id}            a family or a model
    {"prompt": {"for": id, "text"}}   an empty text takes it away
    {"folder": {"path", "text", "depth"}}  fields left out stay as they are;
                                      an empty text takes the folder away

    `own_default` is the model lm answers with when none is chosen, so that it
    is not switched off while Ask still uses it."""
    if not isinstance(what, dict) or len(what) != 1:
        raise ConfigError('ai_bad_change', 'one change at a time')
    kind, arg = next(iter(what.items()))
    os.makedirs(os.path.dirname(config_path()), exist_ok=True)
    with open(config_path() + '.lock', 'w') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        cfg = load()
        if kind == 'default' and isinstance(arg, str):
            cfg['default'] = arg
            # A model that answers by default has to be on.
            cfg['off'] = [x for x in cfg['off'] if not arg or x not in (arg, family_of(arg))]
        elif kind in ('on', 'off') and isinstance(arg, str) and arg:
            used = cfg['default'] or own_default
            if kind == 'off' and used and arg in (used, family_of(used)):
                raise ConfigError('ai_is_default', f'{arg} has the default model; choose another default first')
            cfg['off'] = [x for x in cfg['off'] if x != arg] + ([arg] if kind == 'off' else [])
        elif kind == 'prompt' and isinstance(arg, dict) and isinstance(arg.get('for'), str) and arg['for']:
            text = _text(arg.get('text'))
            cfg['prompts'].pop(arg['for'], None)
            if text:
                cfg['prompts'][arg['for']] = text
        elif kind == 'folder' and isinstance(arg, dict):
            _change_folder(cfg, arg)
        else:
            raise ConfigError('ai_bad_change', f'not a change bfb knows: {kind}')
        _save(cfg)
        return cfg


def _change_folder(cfg, arg):
    # A folder that has since gone can still be taken off the list.
    saved = next((f for f in cfg['folders'] if f['path'] == arg.get('path')), None)
    if saved is None:
        path = _folder(arg.get('path'))
        saved = next((f for f in cfg['folders'] if f['path'] == path), None) or {'path': path, 'depth': None, 'prompt': ''}
    if 'depth' in arg:
        if arg['depth'] is not None and (type(arg['depth']) is not int or arg['depth'] < 0):
            raise ConfigError('ai_bad_change', 'depth is a number of levels, or none for every level')
        saved['depth'] = arg['depth']
    if 'text' in arg:
        saved['prompt'] = _text(arg['text'])
    cfg['folders'] = [f for f in cfg['folders'] if f['path'] != saved['path']]
    if saved['prompt']:
        cfg['folders'].append(saved)
        cfg['folders'].sort(key=lambda f: f['path'])


def _bare(model):
    return model[:-len(':latest')] if model.endswith(':latest') else model


def stack(cfg, model, path='', tiers=()):
    """The prompts that go with a question about `path`, in the order they are sent.

    `tiers` are lm's aliases, so a prompt saved for `small` also reaches a
    question that names the model behind it."""
    runs = {_bare(t['alias']): _bare(t['model']) for t in tiers}
    same = lambda a, b: runs.get(_bare(a), _bare(a)) == runs.get(_bare(b), _bare(b))
    out = []
    family = family_of(model)
    if family in cfg['prompts']:
        out.append({'from': family, 'text': cfg['prompts'][family]})
    out += [{'from': k, 'text': v} for k, v in cfg['prompts'].items()
            if k not in FAMILIES and (k == model or (family == 'mac' and family_of(k) == 'mac' and model and same(k, model)))]
    if path:
        full = os.path.realpath(os.path.expanduser(path))
        here = full if os.path.isdir(full) else os.path.dirname(full)
        hits = []
        for f in cfg['folders']:
            top = os.path.realpath(f['path'])
            if here != top and not here.startswith(top.rstrip('/') + '/'):
                continue
            down = 0 if here == top else here[len(top.rstrip('/')) + 1:].count('/') + 1
            if f['depth'] is None or down <= f['depth']:
                hits.append((len(top), {'from': f['path'], 'text': f['prompt']}))
        out += [h for _, h in sorted(hits, key=lambda x: x[0])]
    return out


def as_text(prompts):
    """The prompts as one block of standing instructions, or ''."""
    if not prompts:
        return ''
    return ('Standing instructions from the person asking. Where two disagree, the later one wins.\n\n'
            + '\n\n'.join(p['text'] for p in prompts))


# The terminal: zbfb ai ...

HELP = """zbfb ai: the models Ask uses, and the prompts that go with a question

USAGE  zbfb ai [VERB] [ARGS]

  zbfb ai                         the models by family, what is off, the default
  zbfb ai default [MODEL]         show or set the default; "lm" goes back to lm's own
  zbfb ai on|off MODEL|FAMILY     a family is mac, gemini or gpt
  zbfb ai prompt                  every prompt
  zbfb ai prompt set FOR TEXT     FOR is a family, a model or a folder; - reads a pipe
  zbfb ai prompt rm FOR           take one away
  zbfb ai which PATH [MODEL]      the prompts a question about PATH gets, in order

  --depth N    with a folder: how many levels down it reaches (0 is only that
               folder; "all" is every level, the default)
  --json       for scripts

Prompts stack: family, then model, then folders from the outside in. A folder
path needs a / or a ~ in it. "Only on this Mac" is set in bfb's own Settings."""


class Usage(Exception):
    pass


def _models():
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import llm_host
    return llm_host.model_list(llm_host.find_lm()), llm_host


def _ids(models):
    return ([t['alias'] for t in models['tiers']] + ['gemini:' + g['name'] for g in models['gemini']]
            + ['gpt:' + g['name'] for g in models['gpt']])


def _model_id(word, models):
    """The id for a name typed by hand: an alias, a full id, or a bare online name."""
    ids = _ids(models)
    for t in models['tiers']:
        if word == t['model']:
            return t['alias']
    for i in ids:
        if word in (i, i.split(':', 1)[-1]):
            return i
    raise ConfigError('ai_no_model', f'no model "{word}"; there is {", ".join(ids) or "none, as lm gave no list"}')


def _target(word, models):
    if '/' in word or word.startswith('~') or word in ('.', '..'):
        return 'folder', os.path.abspath(os.path.expanduser(word))
    return ('family', word) if word in FAMILIES else ('model', _model_id(word, models))


def _reach(depth):
    return 'every level' if depth is None else 'this folder only' if depth == 0 else f'{depth} level{"s" if depth != 1 else ""} down'


def _show_prompts(cfg):
    rows = [(FAMILIES.get(k, k), '', v) for k, v in cfg['prompts'].items()]
    rows += [(f['path'], _reach(f['depth']), f['prompt']) for f in cfg['folders']]
    if not rows:
        print('no prompts yet')
    for name, reach, text in rows:
        print(name + (f'  ({reach})' if reach else ''))
        print('\n'.join('  ' + line for line in text.split('\n')))


def run(argv):
    words, depth, as_json, has_depth = [], None, False, False
    it = iter(argv)
    for a in it:
        if a == '--json':
            as_json = True
        elif a == '--depth':
            n = next(it, '')
            if n != 'all' and not n.isdigit():
                raise Usage('--depth takes a number, or all')
            depth, has_depth = None if n == 'all' else int(n), True
        elif a in ('-h', '--help', 'help') and not words:
            print(HELP)
            return
        elif a.startswith('--') and words[:2] != ['prompt', 'set']:
            raise Usage(f'unknown option: {a}')
        else:
            words.append(a)
    verb, args = (words[0] if words else 'list'), words[1:]
    cfg = load()
    say = lambda obj: print(json.dumps(obj, ensure_ascii=False, indent=2))

    if verb in ('list', 'ls') and not args:
        models, host = _models()
        own = host.own_default(host.find_lm(), models['tiers'])
        if as_json:
            say({**models, **cfg, 'lm_default': own})
            return
        used = cfg['default'] or own
        for fam, name in FAMILIES.items():
            ids = [i for i in _ids(models) if family_of(i) == fam]
            if not ids:
                continue
            print(name + ('  off' if fam in cfg['off'] else '') + ('  has a prompt' if fam in cfg['prompts'] else ''))
            for i in ids:
                notes = ['default'] * (i == used) + ['off'] * (i in cfg['off']) + ['has a prompt'] * (i in cfg['prompts'])
                print(f'  {i:<28}{", ".join(notes)}'.rstrip())
        if cfg['folders']:
            print(f'{len(cfg["folders"])} folder prompt{"s" if len(cfg["folders"]) != 1 else ""}: zbfb ai prompt')
    elif verb == 'default' and len(args) <= 1:
        if args:
            cfg = change({'default': '' if args[0] == 'lm' else _model_id(args[0], _models()[0])})
        print(json.dumps(cfg['default']) if as_json else cfg['default'] or "lm's own")
    elif verb in ('on', 'off') and len(args) == 1:
        models, host = _models()
        kind, ident = _target(args[0], models)
        if kind == 'folder':
            raise Usage(f'{verb} takes a model or a family')
        change({verb: ident}, host.own_default(host.find_lm(), models['tiers']))
        print(f'{ident} is {verb}')
    elif verb == 'prompt' and not args:
        say({'prompts': cfg['prompts'], 'folders': cfg['folders']}) if as_json else _show_prompts(cfg)
    elif verb == 'prompt' and args[0] == 'set' and len(args) >= 3:
        text = sys.stdin.read() if args[2:] == ['-'] else ' '.join(args[2:])
        if not text.strip():
            raise Usage('the prompt is empty; to take one away: zbfb ai prompt rm FOR')
        kind, ident = _target(args[1], _models()[0] if args[1] not in FAMILIES else {'tiers': [], 'gemini': [], 'gpt': []})
        if kind == 'folder':
            change({'folder': {'path': ident, 'text': text, **({'depth': depth} if has_depth else {})}})
        elif has_depth:
            raise Usage('--depth goes with a folder')
        else:
            change({'prompt': {'for': ident, 'text': text}})
        print(f'saved for {ident}')
    elif verb == 'prompt' and args[0] == 'rm' and len(args) == 2:
        word = args[1]
        ident = word if word in cfg['prompts'] else _target(word, _models()[0])[1]
        if ident in cfg['prompts']:
            change({'prompt': {'for': ident, 'text': ''}})
        elif any(f['path'] == ident for f in cfg['folders']):
            change({'folder': {'path': ident, 'text': ''}})
        else:
            raise ConfigError('ai_no_prompt', f'no prompt for {ident}')
        print(f'taken away from {ident}')
    elif verb == 'which' and len(args) in (1, 2):
        models, host = _models()
        model = _model_id(args[1], models) if len(args) == 2 else cfg['default'] or host.own_default(host.find_lm(), models['tiers'])
        got = stack(cfg, model, args[0], models['tiers'])
        if as_json:
            say({'model': model, 'prompts': got})
            return
        print(f'{model}: {len(got)} prompt{"s" if len(got) != 1 else ""}')
        for n, p in enumerate(got, 1):
            print(f'{n}. {FAMILIES.get(p["from"], p["from"])}')
            print('\n'.join('   ' + line for line in p['text'].split('\n')))
    else:
        raise Usage(f'not a command: ai {" ".join(words)}')


def main(argv):
    try:
        run(argv)
        return 0
    except (Usage, ConfigError) as e:
        if '--json' in argv:
            print(json.dumps({'ok': False, 'error': str(e)}))
        print(f'zbfb: {e}', file=sys.stderr)
        if isinstance(e, Usage):
            print('  try: zbfb ai -h', file=sys.stderr)
        return 2 if isinstance(e, Usage) else 1


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
