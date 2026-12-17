import { describe, it, expect } from 'vitest';
import { relativeHref, splitSelectors, standalonePage } from '../src/doc-page';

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

describe('the saved page', () => {
  const live = () => {
    const app = document.createElement('div'), page = document.createElement('div');
    app.id = 'fe'; page.id = 'fe-page'; app.append(page); document.body.append(app);
    return { app, page };
  };
  const doc = (icon?: string) => {
    const root = document.createElement('div');
    root.className = 'fe-md';
    root.innerHTML = '<h1>T</h1><h2 id="a">A</h2><h2 id="b">B</h2><h2 id="c">C</h2>';
    return { root, title: 'T', description: '', icon };
  };
  it('lists a long doc\'s headings beside it, unless contents is off', () => {
    expect(standalonePage(doc(), live())).toContain('<nav class="bfb-toc"');
    expect(standalonePage(doc(), live(), 'web', false)).not.toContain('<nav class="bfb-toc"');
  });
  it('gives the tab the doc\'s icon when it has one', () => {
    expect(standalonePage(doc('data:image/svg+xml,x'), live())).toContain('<link rel="icon" href="data:image/svg+xml,x">');
    expect(standalonePage(doc(), live())).not.toContain('rel="icon"');
  });
});
