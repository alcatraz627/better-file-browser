import { describe, it, expect } from 'vitest';
import { readdirSync } from 'node:fs';
import { designGroups, tokens } from '../src/design-parts';

describe('the design page', () => {
  it('shows every part that has a page in docs/system', () => {
    // Services have no look of their own.
    const parts = readdirSync('docs/system').filter(f => f.endsWith('.md') && f !== 'services.md').map(f => `docs/system/${f}`);
    const where = designGroups().flatMap(g => g.parts).map(p => p.where).join(' ');
    expect(parts.filter(p => !where.includes(p))).toEqual([]);
  });
  it('reads its scales out of the stylesheet', () => {
    expect(tokens('sp')).toEqual(Array.from({ length: 9 }, (_, i) => `--sp-${i + 1}`));
    expect(tokens('ctl')).toEqual(['--ctl-xs', '--ctl-sm', '--ctl-md', '--ctl-lg']);
    for (const family of ['r', 'type', 'z', 't', 'tone', 'syn']) expect(tokens(family).length).toBeGreaterThan(3);
  });
});
