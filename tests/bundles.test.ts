// @vitest-environment node
// The built files are committed and are what Chrome, the phone page and
// decision pages load. This fails when one no longer matches its source, so a
// source change cannot be committed without its build.
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import * as esbuild from 'esbuild';
import { BUNDLES } from '../build';
import { KEYBOARD_DOC, keyboardDoc } from '../keyboard-doc';

// Mermaid's bundle is five megabytes of a vendored library and changes only
// with package.json; rebuilding it here would cost more than it guards.
const checked = BUNDLES.filter(b => b.outfile !== 'vendor-mermaid.js');

describe('built files match their source', () => {
  it('covers every bundle but the vendored one', () => {
    expect(checked.length).toBe(BUNDLES.length - 1);
    expect(checked.length).toBeGreaterThanOrEqual(8);
  });
  it.each(checked.map(b => [b.outfile as string, b] as const))('%s', async (outfile, options) => {
    const built = await esbuild.build({ ...options, write: false, logLevel: 'silent' });
    const fresh = built.outputFiles![0].text;
    const onDisk = readFileSync(outfile, 'utf8');
    expect(fresh === onDisk, `${outfile} is older than its source: run npm run build and commit the result`).toBe(true);
  }, 60_000);
  it('the page of keys', () => {
    expect(readFileSync(KEYBOARD_DOC, 'utf8') === keyboardDoc(), `${KEYBOARD_DOC} is older than src/keymap.ts: run npm run build`).toBe(true);
  });
});

// `suites.py changed` picks the checks for a change by these patterns, so a file none of them names is changed unwatched.
it('every source file is named by a check in tests/suites.json', () => {
  const rows: { when?: string[] }[] = JSON.parse(readFileSync('tests/suites.json', 'utf8')).suites;
  const named = rows.flatMap(r => r.when ?? []).map(g => new RegExp(`^${g.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*+/g, '.*')}$`));
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter(f => /\.(ts|js|css)$/.test(f)).map(f => `src/${f}`);
  expect(files.length).toBeGreaterThan(300);
  expect(files.filter(f => !named.some(n => n.test(f))), 'add each to the `when` of the check that covers it').toEqual([]);
});

// A worker has no window, so one page-only call while it loads stops every text search.
it('the search worker starts and answers with no page around it', () => {
  const sent: unknown[] = [];
  const self: { onmessage?: (e: unknown) => void; postMessage: (m: unknown) => void } = { postMessage: m => sent.push(m) };
  runInNewContext(readFileSync('search-worker.js', 'utf8'), { self });
  self.onmessage!({ data: { type: 'names', pattern: 'plan', entries: [{ href: '/a', name: 'plan.md' }, { href: '/b', name: 'other.md' }] } });
  expect(JSON.parse(JSON.stringify(sent))).toEqual([{ type: 'name-result', matched: ['/a'] }]);
});
