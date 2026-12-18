import { describe, it, expect } from 'vitest';
// @ts-expect-error plain JS module shared with e2e/check-system.mjs
import { longFunctions, LIMIT } from '../e2e/long-functions.mjs';

const body = (n: number) => Array.from({ length: n - 2 }, (_, i) => `  const v${i} = ${i};`).join('\n');
const fn = (lead: string, n: number, head = 'export function big() {', tail = '}') => `${lead}\n${head}\n${body(n)}\n${tail}\n`;
const why = 'it is one parser state machine that reads top to bottom and loses meaning when cut';
const mark = `// long-on-purpose: ${why}`;
type Hit = { key: string; excess: number; reason: string };
const run = (text: string, ledger: object = {}) => longFunctions([{ name: 'a.ts', text }], ledger) as Hit[];

describe('long-function fence', () => {
  it('counts each long function by name, nested functions inside their parent', () => {
    expect(run(fn('', LIMIT + 40)).map(h => [h.key, h.excess])).toEqual([['a.ts:big', 40]]);
  });

  it('lets a function out only with the comment and a capped ledger entry giving the same reason', () => {
    const ledger = { 'a.ts:big': { cap: LIMIT + 50, why } };
    expect(run(fn(mark, LIMIT + 40), ledger)).toEqual([]);
    expect(run(fn(mark, LIMIT + 40))[0].reason).toMatch(/no entry/);
    expect(run(fn('', LIMIT + 40), ledger)[0].reason).toMatch(/no long-on-purpose/);
    expect(run(fn(mark, LIMIT + 40), { 'a.ts:big': { cap: LIMIT + 50, why: why.replace('parser', 'printer') } })[0].reason).toMatch(/different reasons/);
    expect(run(fn(mark, LIMIT + 40), { 'a.ts:big': { cap: 'Infinity', why } })[0].reason).toMatch(/cap/);
  });

  it('refuses a short reason, a marker that is not right above, and growth past the cap', () => {
    expect(run(fn('// long-on-purpose: it is big', LIMIT + 40), { 'a.ts:big': { cap: 999, why } })).toHaveLength(1);
    expect(run(fn(`// long-on-purpose: short\n// ${why}`, LIMIT + 40), { 'a.ts:big': { cap: 999, why } })).toHaveLength(1);
    expect(run(fn(`${mark}\n\nconst x = 1;`, LIMIT + 40), { 'a.ts:big': { cap: 999, why } })).toHaveLength(1);
    expect(run(fn(mark, LIMIT + 60), { 'a.ts:big': { cap: LIMIT + 50, why } })[0].reason).toMatch(/past its cap/);
  });

  it('sees constructors, accessors and class methods, each under its own class', () => {
    const cls = (c: string, m: string) => `class ${c} {\n${m}\n${body(LIMIT + 10)}\n}\n}\n`;
    const keys = run(cls('A', '  constructor() {') + cls('B', '  get work() {') + cls('C', '  work() {') + cls('D', '  work() {')).map(h => h.key);
    expect(keys).toEqual(['a.ts:A.constructor', 'a.ts:B.work', 'a.ts:C.work', 'a.ts:D.work']);
  });

  it('names an object member, an assigned function and a default export, and reads the comment above each', () => {
    const keys = run(fn('', LIMIT + 5, 'const api = { work: () => {', '} };') + fn('', LIMIT + 5, 'obj.run = () => {', '};') + fn('', LIMIT + 5, 'export default () => {', '};')).map(h => h.key);
    expect(keys).toEqual(['a.ts:api.work', 'a.ts:obj.run', 'a.ts:default']);
    expect(run(fn(mark, LIMIT + 5, 'obj.run = () => {', '};'), { 'a.ts:obj.run': { cap: 999, why } })).toEqual([]);
  });
});
