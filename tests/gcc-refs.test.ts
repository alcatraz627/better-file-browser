import { describe, it, expect, vi } from 'vitest';

vi.mock('../src/file-fetch', () => ({ fetchFileText: async () => '---\nname: shell\ndescription: One command per call.\n---\n# Shell\n', fileExists: async () => true, FileFetchError: class extends Error {} }));
import { refOf, refsIn, refCard } from '../src/gcc-refs';
import { cardFacts, scriptFacts, aboutParts, triggerRows, tableFacts, jsonFacts } from '../src/file-card';

const skills = new Set(['probe', 'plan']);

describe('what a card says about data', () => {
  it('counts a table and names its columns', () => {
    expect(tableFacts('"name",price\ntea,3\ncocoa,4\n', 'a.csv').lines).toEqual([['Rows', '2'], ['Columns', 'name, price']]);
  });
  it('counts JSON and names what it holds, and is quiet about broken JSON', () => {
    expect(jsonFacts('[{"a":1,"b":2}]', 'a.json').lines).toEqual([['Items', '1'], ['Holds', 'a, b']]);
    expect(jsonFacts('{"a":1}\n{"a":2}\n', 'a.jsonl').lines).toEqual([['Rows', '2'], ['Holds', 'a']]);
    expect(jsonFacts('{', 'a.json').lines).toBeUndefined();
  });
});

describe('gcc references', () => {
  it('names rules, features and conventions by path, with or without .md', () => {
    expect(refOf('rules/shell.md', skills)).toEqual({ kind: 'rule', rel: 'rules/shell.md' });
    expect(refOf('rules/shell', skills)).toEqual({ kind: 'rule', rel: 'rules/shell.md' });
    expect(refOf('~/.claude/features/wal.md', skills)).toEqual({ kind: 'feature', rel: 'features/wal.md' });
    expect(refOf('conventions/pages.md', skills)?.kind).toBe('convention');
  });

  it('names a skill by its folder or by /name only when the skill exists', () => {
    expect(refOf('skills/probe', skills)).toEqual({ kind: 'skill', rel: 'skills/probe/SKILL.md' });
    expect(refOf('/probe', skills)).toEqual({ kind: 'skill', rel: 'skills/probe/SKILL.md' });
    expect(refOf('/tmp', skills)).toBeNull();
    expect(refOf('scripts/x', skills)).toBeNull();
    expect(refOf('plain words', skills)).toBeNull();
  });

  it('names a script by its extension, from ~ or the absolute home path', () => {
    expect(refOf('scripts/wal/wal.sh', skills)).toEqual({ kind: 'script', rel: 'scripts/wal/wal.sh' });
    expect(refOf('/Users/me/.claude/scripts/emit-event.sh', skills)).toEqual({ kind: 'script', rel: 'scripts/emit-event.sh' });
    expect(refOf('scripts/data.json', skills)).toBeNull();
  });

  it('finds the references inside a hook command and leaves the rest of the text', () => {
    const cmd = 'bash ~/.claude/scripts/emit-event.sh Notification --from rules/shell.md, then /tmp/x';
    const hits = refsIn(cmd, skills);
    expect(hits.map(h => cmd.slice(h.start, h.end))).toEqual(['~/.claude/scripts/emit-event.sh', 'rules/shell.md']);
    expect(hits.map(h => h.ref.kind)).toEqual(['script', 'rule']);
    expect(refsIn('python3 /Users/me/Code/x/hooks/ask.py', skills)).toEqual([]);
    expect(refsIn('myscripts/x.sh', skills)).toEqual([]);
  });

  it('reads a script card from its top comment block or docstring', () => {
    const sh = '#!/usr/bin/env bash\n# FileChanged hook: notify on change\n# Filters own edits\nset -u\n# later\n';
    expect(scriptFacts(sh, 'scripts/file-changed.sh')).toEqual({ name: 'file-changed.sh', about: 'FileChanged hook: notify on change Filters own edits', triggers: [], sections: [] });
    const py = '#!/usr/bin/env python3\n"""Prune the log.\n\nKeeps two sessions."""\nimport os\n';
    expect(scriptFacts(py, 'scripts/p.py').about).toBe('Prune the log. Keeps two sessions.');
    expect(scriptFacts('echo hi\n', 'scripts/a.sh').about).toBeUndefined();
  });

  it('reads a card from front matter, or from the first heading and paragraph', () => {
    const skill = '---\nname: probe\ndescription: Isolates the mechanism first.\nargument-hint: "<the symptom>"\n---\n\n## Brief\n';
    expect(cardFacts(skill)).toEqual({ name: 'probe', about: 'Isolates the mechanism first.', triggers: [], sections: ['Brief'], hint: '<the symptom>', updated: undefined });
    const rule = '---\nbrief: One command per call\ntriggers:\n  - topic:shell\n  - tool:rm\n---\n# Shell\n';
    expect(cardFacts(rule)).toMatchObject({ name: 'Shell', about: 'One command per call', triggers: ['topic:shell', 'tool:rm'] });
    expect(cardFacts('# Title\n\nFirst line\nof the intro.\n\nMore.')).toMatchObject({ name: 'Title', about: 'First line of the intro.' });
  });
});

describe('what a card says, cut to be scanned', () => {
  it('leads with what the file is and gives each further sentence a line', () => {
    const { lead, points } = aboutParts('One anatomy for every callout, v3. Emoji names the emitter (closed vocab. see vocab.tsv), e.g. a disk. Render with `box a. b`; records with `rec.py`.');
    expect(lead).toBe('One anatomy for every callout, v3.');
    expect(points).toEqual(['Emoji names the emitter (closed vocab. see vocab.tsv), e.g. a disk.', 'Render with `box a. b`; records with `rec.py`.']);
  });
  it('cuts one long sentence at its semicolons and leaves a short one whole', () => {
    expect(aboutParts(`Ports belong to a project for good; ${'shared services keep their own bands; '.repeat(3)}the ledger is ports.sh`).points[0]).toBe('Shared services keep their own bands');
    expect(aboutParts('Tests; and more').points).toEqual([]);
    expect(aboutParts('')).toEqual({ lead: '', points: [] });
  });
  it('groups triggers by kind', () => {
    expect(triggerRows(['topic:a', 'phrase:"b c"', 'topic:d', 'plain'])).toEqual([['topic', ['a', 'd']], ['phrase', ['"b c"']], ['also', ['plain']]]);
  });
  it('lists the sections of a file, not the ones inside its code', () => {
    expect(cardFacts('# T\n\nIntro.\n\n## One `x`\n\n```sh\n## not a section\n```\n\n## Two\n').sections).toEqual(['One x', 'Two']);
  });
});

describe('the card on a reference', () => {
  it('keeps the file open in a window of its own, at the card\'s spot, from the button in its head', async () => {
    history.pushState({}, '', '/Users/me/.claude/rules/');
    document.body.innerHTML = '<div id="fe"></div>';
    const card = refCard({ kind: 'rule', rel: 'rules/shell.md' }, 'file:///Users/me/.claude/rules/shell.md');
    document.body.append(card);
    // The button is there while the card is still reading, and after.
    expect(card.querySelector('.fe-ref-head [data-keep]')).not.toBeNull();
    await new Promise(r => setTimeout(r));
    expect(card.querySelector('.fe-ref-name')?.textContent).toBe('shell');
    card.querySelector<HTMLElement>('[data-keep]')!.click();
    const win = document.querySelector<HTMLElement>('.fe-peek');
    expect(win?.dataset.path).toBe('/Users/me/.claude/rules/shell.md');
  });
});
