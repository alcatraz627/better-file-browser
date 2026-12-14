import { describe, it, expect } from 'vitest';
import { parseDiff, headerPath, pairLines, wordChanges, markHtml } from '../src/diff-model';
import { diagnose } from '../src/formats';

const GIT = `From 1234 Mon Sep 17 00:00:00 2001
Subject: [PATCH] Tidy

diff --git a/src/a.ts b/src/a.ts
index f44d121..ed98990 100644
--- a/src/a.ts
+++ b/src/a.ts
@@ -1,3 +1,4 @@ function top() {
 keep
-old line
+new line
+--- looks like a header
 end
\\ No newline at end of file
diff --git a/old name.md b/new name.md
similarity index 98%
rename from old name.md
rename to new name.md
diff --git a/gone.txt b/gone.txt
deleted file mode 100644
--- a/gone.txt
+++ /dev/null
@@ -1 +0,0 @@
-bye
diff --git a/run.sh b/run.sh
old mode 100644
new mode 100755
diff --git a/pic.png b/pic.png
new file mode 100644
Binary files /dev/null and b/pic.png differ
--
2.50.0
`;

describe('parseDiff', () => {
  it('reads each kind of change git writes', () => {
    const { files, problems } = parseDiff(GIT);
    expect(files.map(f => [f.from, f.to, f.state, f.plus, f.minus, f.notes.join()])).toEqual([
      ['src/a.ts', 'src/a.ts', 'changed', 2, 1, ''],
      ['old name.md', 'new name.md', 'renamed', 0, 0, '98% the same'],
      ['gone.txt', 'gone.txt', 'deleted', 0, 1, ''],
      ['run.sh', 'run.sh', 'changed', 0, 0, 'Made executable'],
      ['pic.png', 'pic.png', 'added', 0, 0, 'Binary file'],
    ]);
    expect(problems).toEqual([]);
    expect(files[0].lead).toContain('Subject: [PATCH] Tidy');
    expect(files[0].hunks[0].context).toBe('function top() {');
    expect(files[0].hunks[0].lines.map(l => [l.kind, l.a, l.b])).toEqual([['same', 1, 1], ['gone', 2, undefined], ['new', undefined, 2], ['new', undefined, 3], ['same', 3, 4]]);
    expect(files[0].hunks[0].lines[4].noEol).toBe(true);
  });
  it('reads a plain diff with dates, and blank context lines whose space was lost', () => {
    const { files } = parseDiff('--- x.py\t2026-01-01 10:00\n+++ x.py\t2026-01-02 10:00\n@@ -1,3 +1,3 @@\n a\n\n-b\n+c\n--- y.py\n+++ y.py\n@@ -1 +1 @@\n-1\n+2\n');
    expect(files.map(f => [f.to, f.plus, f.minus])).toEqual([['x.py', 1, 1], ['y.py', 1, 1]]);
  });
  it('gives back a path outside a repo as it is on disk, and a quoted one as its real name', () => {
    expect(headerPath('b/Users/me/x.md')).toBe('/Users/me/x.md');
    expect(headerPath('"b/caf\\303\\251.txt"')).toBe('café.txt');
  });
  it('reads a word diff as old and new lines', () => {
    const { files, problems } = parseDiff('--- a/x.md\n+++ b/x.md\n@@ -4,4 +4,4 @@\n# Same\n\nIt [-was-]{+is+} one [-service.-]{+app.+}\n{+Only new+}\n[-Only old-]\n');
    expect(files[0].hunks[0].lines.map(l => [l.kind, l.text])).toEqual([['same', '# Same'], ['same', ''], ['gone', 'It was one service.'], ['gone', 'Only old'], ['new', 'It is one app.'], ['new', 'Only new']]);
    expect(problems).toEqual([]);
  });
  it('reads a hunk headed by words instead of line numbers', () => {
    const { files } = parseDiff('--- a/d.sh\n+++ b/d.sh\n@@ the roll step @@\n one \\\n+two \\\n three\n');
    expect([files[0].plus, files[0].hunks[0].context, files[0].hunks[0].lines.length]).toEqual([1, 'the roll step', 3]);
  });
  it('warns when a hunk holds fewer lines than it promises', () => {
    expect(diagnose('diff', '--- a/x\n+++ b/x\n@@ -1,3 +1,3 @@\n a\n-b\n+c\n')[0]).toMatchObject({ line: 3, severity: 'warn' });
  });
});

describe('changed words', () => {
  it('marks only the words that differ, and leaves unrelated lines alone', () => {
    const a = 'const size = 10;', b = 'const width = 20;';
    const w = wordChanges(a, b)!;
    expect([w.a.map(r => a.slice(...r)), w.b.map(r => b.slice(...r))]).toEqual([['size = 10'], ['width = 20']]);
    expect(wordChanges('alpha beta gamma', 'one two three')).toBeNull();
  });
  it('puts a mark across colour spans and counts an entity as one character', () => {
    expect(markHtml('<span class="k">a&lt;b</span>c', [[1, 4]], 'w')).toBe('<span class="k">a<span class="w">&lt;b</span></span><span class="w">c</span>');
  });
  it('sets a removed line beside the one that replaced it', () => {
    const { files } = parseDiff('--- a/x\n+++ b/x\n@@ -1,2 +1 @@\n-a\n-b\n+c\n');
    expect(pairLines(files[0].hunks[0].lines).map(p => [p.old?.text, p.new?.text])).toEqual([['a', 'c'], ['b', undefined]]);
  });
});
