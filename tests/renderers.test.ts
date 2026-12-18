import { describe, it, expect } from 'vitest';
import { parseDSV, numericCols, sortDSVRows, renderDSVTable, highlightCode, renderCode, sniffBinary, unrenderableNote, renderJsonl, renderJsonTree, RENDER_CAPS } from '../src/renderers';
import { renderMarkdown, mdInline, sanitizeHtml, resolveMdUrl, setLinkHome, linkText } from '../src/markdown';
// The page sets home from the path model; these tests write paths under this one.
setLinkHome('/Users/alcatraz627');
// Block source lines are checked in data-sl.test.ts; markup checks here ignore them.
const plain = (html: string) => html.replace(/ data-sl="[^"]*"/g, '');

describe('parseDSV', () => {
  it('parses simple TSV', () => {
    expect(parseDSV('a\tb\tc\n1\t2\t3\n', '\t')).toEqual([['a', 'b', 'c'], ['1', '2', '3']]);
  });

  it('handles quoted CSV cells with commas and escaped quotes', () => {
    const rows = parseDSV('name,quote\n"Smith, John","said ""hi"""\n', ',');
    expect(rows).toEqual([['name', 'quote'], ['Smith, John', 'said "hi"']]);
  });

  it('handles embedded newlines inside quoted cells', () => {
    const rows = parseDSV('a,b\n"line1\nline2",x\n', ',');
    expect(rows).toEqual([['a', 'b'], ['line1\nline2', 'x']]);
  });

  it('drops the empty trailing row from a final newline', () => {
    expect(parseDSV('a\tb\n', '\t')).toEqual([['a', 'b']]);
  });

  it('handles CRLF line endings', () => {
    expect(parseDSV('a\tb\r\n1\t2\r\n', '\t')).toEqual([['a', 'b'], ['1', '2']]);
  });
});

describe('numericCols', () => {
  it('detects numeric columns, ignoring the header', () => {
    const rows = [['name', 'count'], ['alpha', '41'], ['beta', '7'], ['gamma', '113']];
    const cols = numericCols(rows);
    expect(cols.has(1)).toBe(true);
    expect(cols.has(0)).toBe(false);
  });

  it('tolerates empty cells and decimals', () => {
    const rows = [['v'], ['1.5'], [''], ['-2'], ['3e10']];
    expect(numericCols(rows).has(0)).toBe(true);
  });
});

describe('sortDSVRows', () => {
  const rows = [['beta', '7'], ['alpha', '41'], ['gamma', '113']];
  it('sorts strings ascending', () => {
    expect(sortDSVRows(rows, 0, 'asc', false).map(r => r[0])).toEqual(['alpha', 'beta', 'gamma']);
  });
  it('sorts numbers numerically, not lexically', () => {
    expect(sortDSVRows(rows, 1, 'asc', true).map(r => r[1])).toEqual(['7', '41', '113']);
  });
  it('descends when asked', () => {
    expect(sortDSVRows(rows, 1, 'desc', true).map(r => r[1])).toEqual(['113', '41', '7']);
  });
});

describe('renderDSVTable, ragged rows', () => {
  it('shows every cell of a row longer than the header, under numbered columns', () => {
    const html = renderDSVTable(['a', 'b'], [['1', '2', '3', '4']], new Set());
    expect(html.match(/<th /g)?.length).toBe(4);
    expect(html).toContain('(4)');
    expect(html).toContain('<td class="">4</td>');
  });
});

describe('renderDSVTable', () => {
  it('renders header and escaped cells', () => {
    const html = renderDSVTable(['a<b'], [['<script>']], new Set());
    expect(html).toContain('a&lt;b');
    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('<script>');
  });
  it('notes truncation past the row cap', () => {
    const rows = Array.from({ length: RENDER_CAPS.tableRows + 10 }, () => ['x']);
    const html = renderDSVTable(['h'], rows, new Set());
    expect(html).toContain('Showing first');
  });
});

describe('highlightCode', () => {
  it('highlights shell comments, strings, and variables', () => {
    const html = highlightCode('# note\necho "hi" $USER', 'sh');
    expect(html).toContain('<span class="tok-cmt"># note</span>');
    expect(html).toContain('tok-str');
    expect(html).toContain('<span class="tok-var">$USER</span>');
    expect(html).toContain('<span class="tok-builtin">echo</span>');   // echo is a shell builtin (P1 categories)
  });

  it('colours uppercase SQL keywords, types and bind parameters', () => {
    const html = highlightCode("SELECT sku FROM parts WHERE updated_at > :watermark - interval '5 minutes';\nCREATE TABLE t (id bigserial PRIMARY KEY, p jsonb NOT NULL);", 'sql');
    expect(html).toContain('<span class="tok-kw-ctrl">SELECT</span>');
    expect(html).toContain('<span class="tok-kw">CREATE</span>');
    expect(html).toContain('<span class="tok-type">bigserial</span>');
    expect(html).toContain('<span class="tok-type">jsonb</span>');
    expect(html).toContain('<span class="tok-var">:watermark</span>');
  });

  it('colours YAML keys without their indent, plain values, anchors and documents', () => {
    const html = highlightCode("---\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - plain item\nkey: it's mine\nn: 3\nbase: &base\nok: true # note", 'yaml');
    expect(html).toContain('<span class="tok-cmt">---</span>');
    expect(html).toContain('    <span class="tok-key">runs-on</span>: <span class="tok-str">ubuntu-latest</span>');
    expect(html).toContain('      - <span class="tok-key">uses</span>: <span class="tok-str">actions/checkout@v4</span>');
    expect(html).toContain('      - <span class="tok-str">plain item</span>');
    expect(html).toContain(`<span class="tok-key">key</span>: <span class="tok-str">it's mine</span>`);
    expect(html).toContain('<span class="tok-num">3</span>');
    expect(html).toContain('<span class="tok-deco">&amp;base</span>');
    expect(html).toContain('<span class="tok-lit">true</span> <span class="tok-cmt"># note</span>');
  });

  it('maps common fence labels to their language', () => {
    expect(highlightCode('const a = 1', 'typescript')).toContain('tok-kw');
    expect(highlightCode('def f(): pass', 'python')).toContain('tok-kw');
    expect(highlightCode('echo $HOME', 'console')).toContain('tok-var');
    expect(highlightCode('select 1', 'postgres')).toContain('tok-kw-ctrl');
  });

  it('colours JSON keys apart from string values', () => {
    const html = highlightCode('{ "url": "https://a.com", "n": 2, "ok": true }', 'json');
    expect(html).toContain('<span class="tok-key">&quot;url&quot;</span>');
    expect(html).toContain('<span class="tok-str">&quot;https://a.com&quot;</span>');
    expect(html).toContain('<span class="tok-num">2</span>');
    expect(html).toContain('<span class="tok-lit">true</span>');
  });

  it('colours an HTTP request line, headers and JSON body', () => {
    const html = highlightCode('POST /v1/x?a=1\nAPI-Token: abc\n{ "Price": 44.99 }', 'http');
    expect(html).toContain('<span class="tok-kw">POST</span>');
    expect(html).toContain('<span class="tok-key">API-Token</span>');
    expect(html).toContain('<span class="tok-key">&quot;Price&quot;</span>');
  });

  it('colours markdown structure but not bare numbers in prose', () => {
    const html = highlightCode('# Title\n- item 42 with `code` and [a](b.md)', 'md');
    expect(html).toContain('<span class="tok-section"># Title</span>');
    expect(html).toContain('<span class="tok-str">`code`</span>');
    expect(html).toContain('<span class="tok-key">[a](b.md)</span>');
    expect(html).not.toContain('tok-num');
  });

  it('does not treat # inside a shell string as a comment', () => {
    const html = highlightCode('echo "a # b"', 'sh');
    expect(html).not.toContain('tok-cmt');
  });

  it('highlights js keywords and template literals across lines', () => {
    const html = highlightCode('const x = `a\nb`;', 'ts');
    expect(html).toContain('<span class="tok-kw">const</span>');
    expect(html).toContain('tok-str');
  });

  it('colours a comment on every line it runs over, closed or not', () => {
    expect(highlightCode('/* a\n b */ x', 'ts')).toBe('<span class="tok-cmt">/* a\n b */</span> x');
    expect(highlightCode('/* a\n b', 'ts')).toBe('<span class="tok-cmt">/* a\n b</span>');
  });

  it('escapes HTML in all output paths', () => {
    const html = highlightCode('echo "<b>" # <i>', 'sh');
    expect(html).not.toContain('<b>');
    expect(html).not.toContain('<i>');
  });

  it('returns escaped plain text for unknown extensions', () => {
    expect(highlightCode('<hello>', 'xyz')).toBe('&lt;hello&gt;');
  });

  it('categorizes keywords: control / type / literal / builtin (ts)', () => {
    const html = highlightCode('const x: string = true', 'ts');
    expect(html).toContain('<span class="tok-kw">const</span>');       // declaration → generic kw
    expect(html).toContain('<span class="tok-type">string</span>');    // type
    expect(html).toContain('<span class="tok-lit">true</span>');       // literal
    expect(highlightCode('return 1', 'ts')).toContain('<span class="tok-kw-ctrl">return</span>');
  });
  it('categorizes python literals and builtins', () => {
    const html = highlightCode('print(None)', 'py');
    expect(html).toContain('<span class="tok-builtin">print</span>');
    expect(html).toContain('<span class="tok-lit">None</span>');
  });
  it('leaves non-keyword identifiers unstyled', () => {
    expect(highlightCode('myVariable', 'ts')).toBe('myVariable');
  });

  it('handles Python triple-quoted strings as one string (regression)', () => {
    const html = highlightCode('x = """line one\nline two"""\ny = 1', 'py');
    // The whole triple-quoted block is one tok-str; the body does not bleed.
    expect(html).toContain('<span class="tok-str">&quot;&quot;&quot;line one\nline two&quot;&quot;&quot;</span>');
    expect(html).toContain('<span class="tok-num">1</span>');   // code after the docstring still tokenizes
  });
  it('recognizes Python string prefixes (f/r/b)', () => {
    expect(highlightCode('f"hi {x}"', 'py')).toContain('<span class="tok-str">f&quot;hi {x}&quot;</span>');
  });
  it('recognizes Rust raw strings', () => {
    expect(highlightCode('let s = r#"a "quote" b"#;', 'rs')).toContain('tok-str">r#&quot;a &quot;quote&quot; b&quot;#');
  });
  it('highlights decorators / annotations', () => {
    expect(highlightCode('@decorator\ndef f(): pass', 'py')).toContain('<span class="tok-deco">@decorator</span>');
    expect(highlightCode('@Override', 'java')).toContain('<span class="tok-deco">@Override</span>');
  });
  it('highlights numbers with separators, binary, and exponent', () => {
    expect(highlightCode('1_000_000', 'ts')).toContain('<span class="tok-num">1_000_000</span>');
    expect(highlightCode('0b1010', 'ts')).toContain('<span class="tok-num">0b1010</span>');
    expect(highlightCode('6.022e23', 'ts')).toContain('<span class="tok-num">6.022e23</span>');
  });
  it('keeps escaped slashes inside JS regexes while leaving division plain', () => {
    const html = highlightCode(String.raw`const re = /a\/b/g; const q = a / b; return /ok/;`, 'ts');
    expect(html).toContain('<span class="tok-regex">/a\\/b/g</span>');
    expect(html).toContain('q = a / b');
    expect(html).toContain('<span class="tok-regex">/ok/</span>');
    expect(highlightCode('function doWork(x: Widget) {}', 'ts')).toContain('<span class="tok-fn">doWork</span>(x: <span class="tok-type">Widget</span>)');
  });
  it('separates structural tokens from values in config and patch files', () => {
    const yaml = highlightCode('name: true\ntext: "a: b"', 'yaml');
    expect(yaml).toContain('<span class="tok-key">name</span>: <span class="tok-lit">true</span>');
    expect(yaml).toContain('<span class="tok-str">&quot;a: b&quot;</span>');
    const toml = highlightCode('[server]\nport = 3000', 'toml');
    expect(toml).toContain('<span class="tok-section">[server]</span>');
    expect(toml).toContain('<span class="tok-key">port</span>');
    const diff = highlightCode('+added\n-removed\n@@ -1 +1 @@', 'diff');
    expect(diff).toContain('<span class="tok-add">+added</span>');
    expect(diff).toContain('<span class="tok-del">-removed</span>');
  });
  it('renders HTML tags as escaped syntax and recognizes extension-specific commands', () => {
    const html = highlightCode('<h1 title="x">Hello</h1>', 'html');
    expect(html).toContain('<span class="tok-type">&lt;h1 title=&quot;x&quot;&gt;</span>');
    expect(html).not.toContain('<h1');
    expect(highlightCode('FROM node:22\nRUN echo hi', 'dockerfile')).toContain('<span class="tok-kw">FROM</span>');
    expect(highlightCode('query GetUser { user(id: 1) { id } }', 'graphql')).toContain('<span class="tok-kw-ctrl">query</span>');
    expect(highlightCode('syntax = "proto3";\nmessage User {}', 'proto')).toContain('<span class="tok-type">message</span>');
  });
});

describe('renderCode', () => {
  it('renders a line-number gutter matching the line count', () => {
    const html = renderCode('a\nb\nc', 'txt');
    expect([...html.matchAll(/class="fe-cl-n">(\d+)</g)].map(m => m[1])).toEqual(['1', '2', '3']);   // one number per line row
  });
  it('notes truncation past the char cap', () => {
    const html = renderCode('x'.repeat(RENDER_CAPS.codeChars + 1), 'txt');
    expect(html).toContain('Showing first');
  });
});

describe('sniffBinary', () => {
  it('flags NUL bytes', () => {
    expect(sniffBinary('PK\u0000\u0003binarystuff')).toBe(true);
  });
  it('passes normal text including tabs and newlines', () => {
    expect(sniffBinary('hello\tworld\nline two\r\n')).toBe(false);
  });
  it('passes empty input', () => {
    expect(sniffBinary('')).toBe(false);
  });
});

describe('renderJsonl', () => {
  it('renders one collapsible line per JSON record', () => {
    const html = renderJsonl('{"a":1}\n{"b":2}\n');
    expect(html.match(/class="fe-jl-line"/g)?.length).toBe(2);
    expect(html).toContain('fe-jl-prev');
  });
  it('marks malformed lines instead of failing', () => {
    const html = renderJsonl('{"ok":true}\nnot-json-at-all\n');
    expect(html).toContain('not JSON');
    expect(html).toContain('not-json-at-all');
  });
  it('skips blank lines', () => {
    const html = renderJsonl('{"a":1}\n\n\n{"b":2}\n');
    expect(html.match(/class="fe-jl-line"/g)?.length).toBe(2);
    expect([...html.matchAll(/class="fe-jl-n">(\d+)</g)].map(m => m[1])).toEqual(['1', '4']);   // file line numbers
  });
  it('notes truncation past the line cap', () => {
    const text = Array.from({ length: RENDER_CAPS.jsonlLines + 5 }, () => '{"x":1}').join('\n');
    expect(renderJsonl(text)).toContain('Showing first');
  });
});

describe('unrenderableNote', () => {
  it('names an empty or blank file, a binary one, and passes text through', () => {
    expect(unrenderableNote('')).toContain('Empty file');
    expect(unrenderableNote('  \n\t')).toContain('Empty file');
    expect(unrenderableNote('PNG\u0000\u0001\u0002')).toContain('Binary file');
    expect(unrenderableNote('# hi')).toBe('');
  });
});

describe('mdInline', () => {
  it('formats bold, italic, code spans, strikethrough', () => {
    const html = mdInline('**b** and *i* and `c` and ~~s~~');
    expect(html).toContain('<strong>b</strong>');
    expect(html).toContain('<em>i</em>');
    expect(html).toContain('<code>c</code>');
    expect(html).toContain('<del>s</del>');
  });
  it('renders links and blocks javascript: URLs', () => {
    const ok = mdInline('[ok](https://x.dev)');
    expect(ok).toContain('<a href="https://x.dev"');
    expect(ok).toContain('target="_blank"');
    expect(mdInline('[rel](./other.md)')).not.toContain('target=');   // relative stays in-tab
    const evil = mdInline('[bad](javascript:alert(1))');
    expect(evil).not.toContain('<a');
    expect(evil).toContain('bad');
  });
  it('escapes HTML before formatting', () => {
    expect(mdInline('<script> **x**')).not.toContain('<script>');
  });
  it('reads underscore emphasis at word edges only', () => {
    const html = mdInline('_i_ and __b__ but snake_case_name and a__b__c');
    expect(html).toContain('<em>i</em>');
    expect(html).toContain('<strong>b</strong>');
    expect(html).toContain('snake_case_name');
    expect(html).toContain('a__b__c');
    expect(mdInline('[x](https://a.dev/_p_/q)')).toContain('href="https://a.dev/_p_/q"');
    expect(mdInline('`_x_`')).toBe('<code>_x_</code>');
    expect(mdInline('go to https://a.dev/_p_ now')).toContain('https://a.dev/_p_ now');
  });
  it('drops the brackets of an autolink so it can be linked', () => {
    expect(mdInline('see <https://x.dev/a> now')).toBe('see https://x.dev/a now');
  });
});

describe('renderMarkdown', () => {
  it('renders headings by level with an id and a hover anchor', () => {
    const html = plain(renderMarkdown('# One\n\n### Three\n\n### Three'));
    expect(html).toContain('<h1 id="one">One<a class="fe-md-anchor" href="#one" title="Link to this heading"></a></h1>');
    expect(html).toContain('<h3 id="three">Three');
    expect(html).toContain('<h3 id="three-1">Three');
  });
  it('gives numbered headings the id GitHub gives them, so GitHub-style links work', () => {
    const html = plain(renderMarkdown('## 2.11 What must be confirmed\n\n## 1.1 TL;DR'));
    expect(html).toContain('<h2 id="211-what-must-be-confirmed">');
    expect(html).toContain('<h2 id="11-tldr">');
  });
  it('renders front matter as a key and value block, task items as boxes, fences with a chip', () => {
    const html = renderMarkdown('---\ntitle: T\nn: 2\n---\n# H\n\n- [x] a\n- [ ] b\n\n```py\nx = 1\n```\n');
    expect(html).toContain('<dl class="fe-md-fm" data-fm-base=""><dt>title</dt><dd>T</dd><dt>n</dt><dd>2</dd></dl>');
    expect(html).toContain('<li class="fe-task"><input type="checkbox" disabled checked> a</li>');
    expect(html).toContain('<input type="checkbox" disabled> b</li>');
    expect(html).toMatch(/<span class="fe-md-lang">py<\/span><span class="fe-md-code-acts"><button type="button" class="btn fe-blk-x"[^>]*>.*?<\/button><button type="button" class="btn fe-md-copy" data-icon data-size="sm" title="Copy this block" aria-label="Copy this block"><svg/);
    expect(html).not.toContain('<h1 id="---">');
  });
  it('joins consecutive lines into one paragraph, splits on blanks', () => {
    const html = plain(renderMarkdown('line a\nline b\n\nline c'));
    expect(html.match(/<p>/g)?.length).toBe(2);
    expect(html).toContain('<p>line a line b</p>');
  });
  it('highlights fenced code blocks by language', () => {
    const html = renderMarkdown('```sh\necho "hi"\n```');
    expect(html).toContain('fe-md-pre');
    expect(html).toContain('tok-str');   // the "hi" string — language-aware highlighting ran
  });
  it('keeps indented and longer GFM fences intact', () => {
    const html = renderMarkdown('  ```yaml\n  title: Weekly plan\n  ```\n\n````md\n``` inside the block\n````\n\n~~~txt\nlast block\n~~~');
    const doc = new DOMParser().parseFromString(html, 'text/html');
    expect([...doc.querySelectorAll('.fe-md-code .fe-md-pre')].map(el => el.textContent)).toEqual([
      'title: Weekly plan', '``` inside the block', 'last block',
    ]);
    expect(doc.querySelectorAll('.fe-md-code')).toHaveLength(3);
  });
  it('marks Mermaid fences for diagram rendering and escapes their source', () => {
    const html = renderMarkdown('```mermaid\nflowchart LR\nA[<script>] --> B\n```');
    expect(html).toContain('class="fe-md-mermaid"');
    expect(html).toContain('A[&lt;script&gt;] --&gt; B');
    expect(html).not.toContain('class="fe-md-code"');
  });
  it('renders unordered and ordered lists', () => {
    expect(plain(renderMarkdown('- a\n- b'))).toContain('<ul><li');
    expect(plain(renderMarkdown('1. a\n2. b'))).toContain('<ol><li');
  });
  it('renders GFM tables', () => {
    const html = renderMarkdown('| h1 | h2 |\n|---|---|\n| a | b |');
    expect(html).toContain('<th>h1<span class="fe-col-rz rz"');
    expect(html).toContain('<table class="fe-md-table fe-rz">');
    expect(html).toContain('<td>b</td>');
  });
  it('pads and trims uneven table rows to the header width', () => {
    const html = renderMarkdown('| A | B | C |\n|---|---|---|\n| one | two |\n| alpha | beta | gamma | extra |');
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const rows = [...doc.querySelectorAll('.fe-md-table tr')];
    expect(rows.map(row => row.children.length)).toEqual([3, 3, 3]);
    expect(rows[1].children[2].textContent).toBe('');
    expect(rows[2].textContent).not.toContain('extra');
  });
  it('keeps pipes in command code spans and escaped pipes inside their table cells', () => {
    const html = renderMarkdown('| Command | What | Help |\n|---|---|---|\n| `review <pr#\\|file\\|dir>` | local code review | `review -h` |\n| `warm on\\|off [tier\\|model]` | companion lease | `warm -h` |');
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const rows = [...doc.querySelectorAll('.fe-md-table tr')];
    expect(rows).toHaveLength(3);
    expect(rows.every(row => row.children.length === 3)).toBe(true);
    expect(rows[1].children[0].textContent).toBe('review <pr#|file|dir>');
    expect(rows[1].children[1].textContent).toBe('local code review');
    expect(rows[2].children[0].textContent).toBe('warm on|off [tier|model]');
  });
  it('renders blockquotes and hr', () => {
    expect(plain(renderMarkdown('> quoted'))).toContain('<blockquote>');
    expect(plain(renderMarkdown('above\n\n---\n\nbelow'))).toContain('<hr>');
  });
  it('links local absolute paths with spaces and line references in a new tab', () => {
    const html = renderMarkdown('See /Users/alcatraz627/Code/My Project/notes file.md:42, then continue.');
    expect(html).toContain('href="file:///Users/alcatraz627/Code/My%20Project/notes%20file.md" target="_blank" rel="noopener"');
    expect(html).toContain('>\/Users/alcatraz627/Code/My Project/notes file.md:42</a>, then continue.');
  });
  it('encodes filename characters and links paths in code spans and blockquotes', () => {
    const html = renderMarkdown('`/Users/alcatraz627/My Docs/a #1?.md:7`\n\n`/Users/alcatraz627/My Docs/a&b[1].md`\n\n> /Users/alcatraz627/Code/a.md:12');
    expect(html).toContain('href="file:///Users/alcatraz627/My%20Docs/a%20%231%3F.md"');
    expect(html).toContain('href="file:///Users/alcatraz627/My%20Docs/a%26b%5B1%5D.md"');
    expect(html).toContain('href="file:///Users/alcatraz627/Code/a.md"');
  });
  it('links a quoted extensionless path with spaces', () => {
    const html = renderMarkdown('Open "/Users/alcatraz627/My Projects/Current Draft" next.');
    expect(html).toContain('href="file:///Users/alcatraz627/My%20Projects/Current%20Draft"');
    expect(html).toContain('</a>" next.');
  });
  it('does not relink an explicit link or a fenced code sample', () => {
    const html = renderMarkdown('[file](/Users/alcatraz627/a.md)\n\n```txt\n/Users/alcatraz627/b.md\n```');
    expect(html.match(/<a /g)?.length).toBe(1);
    expect(html).toContain('href="file:///Users/alcatraz627/a.md" target="_blank"');
    expect(html).toContain('/Users/alcatraz627/b.md</span></pre>');
  });
  it('links bare web and file:// addresses in prose and table cells', () => {
    const html = renderMarkdown('Docs: https://docs.devin.ai/integrations/slack.\n\n| A | B |\n|---|---|\n| x | https://a.com/x and (https://en.wikipedia.org/wiki/Foo_(bar)) |\n\nOpen file:///Users/alcatraz627/a%20b.md now');
    expect(html).toContain('<a href="https://docs.devin.ai/integrations/slack" target="_blank" rel="noopener">https://docs.devin.ai/integrations/slack</a>.');
    expect(html).toContain('href="https://a.com/x"');
    expect(html).toContain('>https://en.wikipedia.org/wiki/Foo_(bar)</a>)');
    expect(html).toContain('href="file:///Users/alcatraz627/a%20b.md"');
  });
  it('links a ~/ path in plain text by its full place', () => {
    const html = linkText('Plan: ~/notes/PLAN.md, about ~5 of 10 and a~/b');
    expect(html).toContain('<a href="file:///Users/alcatraz627/notes/PLAN.md" target="_blank" rel="noopener">/Users/alcatraz627/notes/PLAN.md</a>, about ~5 of 10 and a~/b');
  });
  it('leaves bare URLs in fenced code and explicit links alone', () => {
    const html = renderMarkdown('[site](https://a.com)\n\n```\nhttps://b.com\n```');
    expect(html.match(/<a /g)?.length).toBe(1);
  });
  it('nests lists by indent and keeps continued items in one list', () => {
    const html = plain(renderMarkdown('1. First item\n   continued here\n2. Second item\n   - nested bullet\n   - another nested\n3. Third item'));
    expect(html).toContain('<ol><li>First item continued here</li><li>Second item\n<ul><li>nested bullet</li><li>another nested</li></ul></li><li>Third item</li></ol>');
  });
  it('keeps an ordered list start number and a lazy continuation line', () => {
    const html = plain(renderMarkdown('3. three\nstill three\n4. four'));
    expect(html).toContain('<ol start="3"><li>three still three</li><li>four</li></ol>');
  });
  it('renders GitHub alerts, footnotes and hard breaks', () => {
    const html = plain(renderMarkdown('> [!WARNING]\n> Mind the gap.\n\nText with a note[^1].\nline one  \nline two\n\n[^1]: The footnote.'));
    expect(html).toContain('<div class="fe-md-alert fe-md-alert-warning"><p class="fe-md-alert-title">Warning</p><p>Mind the gap.</p></div>');
    expect(html).toContain('<sup class="fe-md-fnref"><a href="#fn-1" id="fnref-1">1</a></sup>');
    expect(html).toContain('<li id="fn-1">The footnote. <a href="#fnref-1"');
    expect(html).toContain('line one<br>line two');
    expect(html).not.toContain('[^1]:');
  });
  it('renders whitelisted raw HTML blocks instead of escaping them', () => {
    const html = renderMarkdown('<div align="center">\n<img src="logo.svg" width="320">\n<strong>Tagline</strong>\n</div>');
    expect(html).toContain('<div align="center">');
    expect(html).toContain('<img src="logo.svg" width="320">');
    expect(html).toContain('<strong>Tagline</strong>');
  });
  it('renders safe inline HTML while keeping code and unsafe tags inert', () => {
    const html = renderMarkdown('Press <kbd>⌘</kbd><br>then <strong>go</strong> and `<kbd>literal</kbd>`. <img src="logo.svg" onerror="alert(1)"> <script>alert(2)</script>');
    expect(html).toContain('<kbd>⌘</kbd><br>then <strong>go</strong>');
    expect(html).toContain('<code>&lt;kbd&gt;literal&lt;/kbd&gt;</code>');
    expect(html).not.toContain('onerror');
    expect(html).not.toContain('<script>');
  });
  it('keeps safe raw HTML controls and table spans', () => {
    const html = renderMarkdown('<details open><summary>More</summary><table><tr><td colspan="2">Wide</td></tr></table></details>');
    const doc = new DOMParser().parseFromString(html, 'text/html');
    expect(doc.querySelector('details')?.hasAttribute('open')).toBe(true);
    expect(doc.querySelector('td')?.colSpan).toBe(2);
  });
  it('strips dangerous HTML even inside raw blocks', () => {
    expect(renderMarkdown('<img src=x onerror=alert(1)>')).not.toContain('onerror');
  });
});

describe('resolveMdUrl', () => {
  const base = 'file:///a/b/README.md';
  it('resolves a bare relative path against the file dir', () => {
    expect(resolveMdUrl(base, 'logo.svg')).toBe('file:///a/b/logo.svg');
  });
  it('resolves ./ and ../ paths', () => {
    expect(resolveMdUrl(base, './sub/x.png')).toBe('file:///a/b/sub/x.png');
    expect(resolveMdUrl(base, '../y.png')).toBe('file:///a/y.png');
  });
  it('leaves scheme/protocol-relative/anchor URLs untouched', () => {
    expect(resolveMdUrl(base, 'https://x.dev/i.png')).toBe('https://x.dev/i.png');
    expect(resolveMdUrl(base, '//cdn/i.png')).toBe('//cdn/i.png');
    expect(resolveMdUrl(base, '#section')).toBe('#section');
  });
  it('no-ops without a base', () => {
    expect(resolveMdUrl('', 'logo.svg')).toBe('logo.svg');
  });
});

describe('renderMarkdown relative-path resolution', () => {
  const base = 'file:///a/b/README.md';
  it('resolves relative image src against the file', () => {
    expect(renderMarkdown('![logo](logo.svg)', base)).toContain('src="file:///a/b/logo.svg"');
  });
  it('relative links stay in-tab; external links open in a new tab', () => {
    expect(renderMarkdown('[rel](./other.md)', base)).not.toContain('target=');
    expect(renderMarkdown('[ext](https://x.dev)', base)).toContain('target="_blank"');
  });
  it('resolves relative src inside raw-HTML blocks too', () => {
    expect(renderMarkdown('<img src="cover.png">', base)).toContain('src="file:///a/b/cover.png"');
  });
});

describe('sanitizeHtml', () => {
  it('keeps whitelisted tags and attributes', () => {
    const out = sanitizeHtml('<div align="center"><a href="https://x.dev"><img src="b.svg" alt="b"></a></div>');
    expect(out).toContain('<div align="center">');
    expect(out).toContain('<img src="b.svg" alt="b">');
    expect(out).toContain('target="_blank"');
  });
  it('drops scripts and event handlers, unwraps unknown tags', () => {
    // Inside a body element: a leading <script> parses into <head> and never reaches the walk.
    expect(sanitizeHtml('<p>x</p><div><script>alert(1)</script></div>')).toBe('<p>x</p><div>alert(1)</div>');
    expect(sanitizeHtml('<img src="x.png" onerror="alert(1)">')).not.toContain('onerror');
    expect(sanitizeHtml('<marquee>hi</marquee>')).toBe('hi');
  });
  it('blocks javascript: URLs in src and href', () => {
    expect(sanitizeHtml('<a href="javascript:alert(1)">x</a>')).not.toContain('href');
  });
});

describe('renderJsonTree', () => {
  it('renders object keys and typed leaves', () => {
    const html = renderJsonTree('{"name":"x","n":42,"ok":true,"nil":null}');
    expect(html).toContain('fe-jt-key');
    expect(html).toContain('<span class="tok-num">42</span>');
    expect(html).toContain('<span class="tok-lit">true</span>');
    expect(html).toContain('<span class="tok-lit">null</span>');
  });
  it('reports invalid JSON with a raw fallback', () => {
    const html = renderJsonTree('{nope');
    expect(html).toContain('Not strict JSON');
    expect(html).toContain('{nope');
    expect(renderJsonTree('{"a": 1, // note\n}')).toContain('<span class="tok-cmt">// note</span>');
  });
  it('escapes string values', () => {
    const html = renderJsonTree('{"x":"<script>"}');
    expect(html).not.toContain('<script>');
  });
});

describe('numbered code lines', () => {
  it('each line is its own element and the block text is unchanged', () => {
    const doc = new DOMParser().parseFromString(renderMarkdown('```js\nconst a = 1;\n/* two\nlines */\n```'), 'text/html');
    const pre = doc.querySelector('.fe-md-pre')!;
    expect(pre.querySelectorAll('.fe-md-l').length).toBe(3);
    expect(pre.textContent).toBe('const a = 1;\n/* two\nlines */');
  });
});

describe('colouring CSS', () => {
  const css = highlightCode('.card:hover, a {\n  color: #fff;\n  margin: 12px auto;\n}\n@media (min-width: 40em) { b { top: 0; } }', 'css');
  it('tells selectors, properties and values apart', () => {
    expect(css).toContain('<span class="tok-type">.card:hover, a ');
    expect(css).toContain('<span class="tok-key">color</span>');
    expect(css).toContain('<span class="tok-num">#fff</span>');
    expect(css).toContain('<span class="tok-num">12px</span>');
    expect(css).toContain('<span class="tok-deco">@media</span>');
  });
  it('colours a style block inside HTML as CSS, and a script as script', () => {
    const html = highlightCode('<!doctype html>\n<style media="all">\n.a { color: red; }\n</style>\n<script>\nconst x = 1;\n</script>\n<p class="b\n c">hi</p>', 'html');
    expect(html).toContain('<span class="tok-key">color</span>');
    expect(html).toContain('<span class="tok-kw">const</span>');
    expect(html).toContain('tok-type">&lt;style media');
    expect(html).toContain('hi');
  });
});
