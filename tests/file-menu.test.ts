import { describe, it, expect } from 'vitest';
import { DEFAULT_SECTIONS, fileMenuHtml, menuSections } from '../src/file-menu';

const draw = (s: object) => fileMenuHtml(s, id => `<${id}>`);

describe('file menu', () => {
  it('is the usual sections until changed', () => expect(menuSections({})).toEqual(DEFAULT_SECTIONS));
  it('a phone gets every row too, with the ones that open on the Mac together', () => {
    const got = menuSections({}, true);
    expect(got.flat().sort()).toEqual(DEFAULT_SECTIONS.flat().sort());
    expect(got.find(g => g.includes('finder'))).toEqual(expect.arrayContaining(['term', 'zed', 'vscode']));
  });
  it('a row added to bfb later joins the section its neighbours are in', () => {
    const s = { fileMenu: { sections: [['cp-path', 'cp-name'], ['pv', 'rename']], hidden: [] } };
    const got = menuSections(s);
    expect(got[0]).toEqual(['cp-path', 'cp-name', 'cp-phone', 'cp-text']);
    expect(got.flat().sort()).toEqual(DEFAULT_SECTIONS.flat().sort());
  });
  it('a damaged setting still gives a whole menu, each row once', () => {
    const got = menuSections({ fileMenu: { sections: [['pv', 'pv', 'nope'], null, []] as never, hidden: [] } }).flat();
    expect(got.length).toBe(new Set(got).size);
    expect(got.sort()).toEqual(DEFAULT_SECTIONS.flat().sort());
  });
  it('a section with nothing to show leaves no line behind', () => {
    const s = { fileMenu: { sections: DEFAULT_SECTIONS, hidden: ['rename', 'ask'] } };
    expect(draw(s)).toContain('<save><div class="fe-ctx-sep"></div><cp-path>');
  });
});
