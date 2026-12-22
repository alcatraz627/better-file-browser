// Keeps controls short across the whole product: a button says what it does in
// a few words and a tooltip adds one short line. Reads the source, so a new
// wordy control fails here before anyone sees it.
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const SRC = join(__dirname, '../src');
const files = readdirSync(SRC).filter(f => f.endsWith('.ts') && !f.startsWith('styles') && f !== 'help.ts');
const MAX_LABEL = 3, MAX_TIP = 8;

describe('controls stay short', () => {
  it('no tooltip types a key the key map holds; the map names the control instead', () => {
    const typed: string[] = [];
    // Esc, Enter and ⌘F belong to the box they are pressed in, which has no row of its own.
    const key = /\((?:press )?(?:[⇧⌥⌃]*[A-Za-z0-9,.?/\\`=[\]-](?: [⇧]?[a-z0-9=])?|F\d+|Space|\$\{talkKey\(\)\})(?: or [^)]+)?\)(?=["'`]| ·|, )/;
    for (const f of files) if (f !== 'keymap.ts') for (const m of readFileSync(join(SRC, f), 'utf8').matchAll(/(?:title="|\.title = |tip: ')[^"\n]*/g)) if (key.test(m[0] + '"')) typed.push(`${f}: ${m[0]}`);
    for (const f of files) for (const m of readFileSync(join(SRC, f), 'utf8').matchAll(/title="[^"\n]*(?::|,) [⇧⌥]?[a-z] [a-z]+[^"\n]*"/g)) if (!/ a /.test(m[0])) typed.push(`${f}: ${m[0]}`);
    expect(typed).toEqual([]);
  });
  it(`no tooltip runs past ${MAX_TIP} words`, () => {
    const long: string[] = [];
    for (const f of files) for (const m of readFileSync(join(SRC, f), 'utf8').matchAll(/(?:title|data-title)="([^"$]{20,})"/g)) {
      if (m[1].split(/\s+/).length > MAX_TIP) long.push(`${f}: ${m[1]}`);
    }
    expect(long).toEqual([]);
  });
  it('a labelled button carries an icon', () => {
    const bare: string[] = [];
    for (const f of files) for (const m of readFileSync(join(SRC, f), 'utf8').matchAll(/<button\b[^>]*class="btn\b[^"]*"[^>]*>([A-Za-z][^<]*)<\/button>/g)) bare.push(`${f}: ${m[1]}`);
    expect(bare).toEqual([]);
  });
  it('a button keeps its icon when its words change', () => {
    const wiped: string[] = [];
    for (const f of files) for (const m of readFileSync(join(SRC, f), 'utf8').matchAll(/\b(?:submitBtn|depthBtn|more)\.textContent\s*=/g)) wiped.push(`${f}: ${m[0]}`);
    expect(wiped).toEqual([]);
  });
  it('no icon is written out as text inside a plain string', () => {
    const literal: string[] = [];
    for (const f of files) for (const m of readFileSync(join(SRC, f), 'utf8').matchAll(/'<button[^'`\n]*\$\{UI_ICON[^'`\n]*'/g)) literal.push(`${f}: ${m[0].slice(0, 60)}`);
    expect(literal).toEqual([]);
  });
  it(`no button label runs past ${MAX_LABEL} words`, () => {
    const long: string[] = [];
    for (const f of files) for (const m of readFileSync(join(SRC, f), 'utf8').matchAll(/<button\b[^>]*>([^<>$`]+)<\/button>/g)) {
      if (m[1].trim().split(/\s+/).length > MAX_LABEL) long.push(`${f}: ${m[1].trim()}`);
    }
    expect(long).toEqual([]);
  });
});
