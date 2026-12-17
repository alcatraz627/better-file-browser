import { describe, it, expect } from 'vitest';
import { relativeHref, splitSelectors } from '../src/doc-page';

describe('links in an exported page', () => {
  const from = 'file:///Users/me/Code/app/docs/plan.md';
  it('read from beside the file and name no folder they share', () => {
    expect(relativeHref(from, 'file:///Users/me/Code/app/docs/notes/a%20b.md#top')).toBe('notes/a%20b.md#top');
    expect(relativeHref(from, 'file:///Users/me/Code/app/src/main.ts')).toBe('../src/main.ts');
    expect(relativeHref(from, `${from}#the-code`)).toBe('#the-code');
    expect(relativeHref(from, 'file:///Users/me/Code/app/docs/')).toBe('./');
  });
  it('leaves the web alone', () => {
    expect(relativeHref(from, 'https://example.com/x?y=1')).toBe('https://example.com/x?y=1');
  });
  it('a file name with a colon is not read as a web address', () => {
    expect(relativeHref(from, 'file:///Users/me/Code/app/docs/a:b.md')).toBe('./a:b.md');
  });
});

it('a selector list is cut at its own commas only', () => {
  expect(splitSelectors('#fe :is(h1,h2) a, .x[title="a,b"],p')).toEqual(['#fe :is(h1,h2) a', '.x[title="a,b"]', 'p']);
});
