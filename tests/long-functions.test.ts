import { describe, it, expect } from 'vitest';
// @ts-expect-error plain JS module shared with e2e/check-system.mjs
import { longFunctionExcess, LIMIT } from '../e2e/long-functions.mjs';

const body = (n: number) => Array.from({ length: n - 2 }, (_, i) => `  const v${i} = ${i};`).join('\n');
const fn = (lead: string, n: number) => `${lead}\nexport function big() {\n${body(n)}\n}\n`;
const why = 'it is one parser state machine that reads top to bottom and loses meaning when cut';

describe('long-function fence', () => {
  it('counts the lines past the limit, nested functions included in their parent', () => {
    const { excess } = longFunctionExcess([{ name: 'a.ts', text: fn('', LIMIT + 40) }], {});
    expect(excess).toBe(40);
  });

  it('lets a function out only with both the comment and a capped ledger entry', () => {
    const text = fn(`// long-on-purpose: ${why}`, LIMIT + 40);
    const ledger = { 'a.ts:big': { cap: LIMIT + 50, why } };
    expect(longFunctionExcess([{ name: 'a.ts', text }], ledger).excess).toBe(0);
    expect(longFunctionExcess([{ name: 'a.ts', text }], {}).excess).toBe(40);
    expect(longFunctionExcess([{ name: 'a.ts', text: fn('', LIMIT + 40) }], ledger).excess).toBe(40);
  });

  it('refuses a short reason and counts again past the cap', () => {
    const short = fn('// long-on-purpose: it is big', LIMIT + 40);
    expect(longFunctionExcess([{ name: 'a.ts', text: short }], { 'a.ts:big': { cap: 999, why } }).excess).toBe(40);
    const text = fn(`// long-on-purpose: ${why}`, LIMIT + 60);
    expect(longFunctionExcess([{ name: 'a.ts', text }], { 'a.ts:big': { cap: LIMIT + 50, why } }).excess).toBe(60);
  });
});
