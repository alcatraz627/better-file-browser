import { describe, it, expect } from 'vitest';
import { layXml, stringsIn, hexRows, treeOf } from '../src/archive-view';
import { guessLang, renderCode } from '../src/renderers';

const bytes = (s: string) => Uint8Array.from(s, c => c.charCodeAt(0));
const entry = (name: string, size = 1, dir = false) => ({ name, size, packed: null, when: 0, dir });

describe('inside an archive', () => {
  it('lays out XML kept on one line, with its text beside its tags', () => {
    expect(layXml('<?xml version="1.0"?><a><b>one</b><c/><d><e>x</e></d></a>')).toBe('<?xml version="1.0"?>\n<a>\n  <b>one</b>\n  <c/>\n  <d>\n    <e>x</e>\n  </d>\n</a>');
    const laid = '<a>\n  <b/>\n</a>';
    expect(layXml(laid)).toBe(laid);
  });
  it('finds words written one byte or two bytes a letter', () => {
    expect(stringsIn(bytes('\x01\x02permission\x00\x05ab\x01\x01' + [...'android'].map(c => c + '\x00').join('') + '\x03'))).toEqual(['permission', 'android']);
  });
  it('shows bytes sixteen to a row', () => {
    expect(hexRows(bytes('PK\x03\x04' + 'a'.repeat(13)))).toBe('000000  50 4b 03 04 61 61 61 61 61 61 61 61 61 61 61 61  PK··aaaaaaaaaaaa\n000010  61                                               a');
  });
  it('builds folders from paths, with or without an entry for the folder itself', () => {
    const t = treeOf([entry('a/', 0, true), entry('a/b/one', 3), entry('a/two', 4), entry('top')].map(e => ({ ...e, name: e.name.replace(/\/$/, '') })));
    expect([...t.kids.keys()]).toEqual(['a', 'top']);
    expect([t.n, t.size, t.kids.get('a')!.size, t.kids.get('a')!.kids.get('b')!.n]).toEqual([3, 8, 7, 1]);
  });
});

describe('a language bfb has no entry for', () => {
  const html = (src: string, ext = 'xyz') => renderCode(src, ext);
  it('reads its comment mark from the file', () => {
    expect(guessLang('-- a note\nlocal x = 1\n-- more\nprint("hi")\n').line).toEqual(['--']);
    expect(guessLang('; one\nmov ax, 1\n; two\n').line).toEqual([';']);
    expect(guessLang('#include <a>\n// note\nint x;\n').line).toEqual(['//']);
  });
  it('colours comments, strings, numbers and shared words', () => {
    const out = html('-- say hi\nfunction hello()\n  return "x -- y", 42\nend\n', 'lua');
    expect(out).toContain('<span class="tok-cmt">-- say hi</span>');
    expect(out).toContain('<span class="tok-str">&quot;x -- y&quot;</span>');
    expect(out).toContain('<span class="tok-num">42</span>');
    expect(out).toMatch(/<span class="tok-[a-z-]+">return<\/span>/);
  });
  it('takes an apostrophe for a quote only where they come in twos', () => {
    expect(guessLang("it's here\nthat's there\n").strings).toEqual(['"']);
    expect(guessLang("x = 'a'\ny = 'b'\n").strings).toEqual(['"', "'"]);
  });
  it('leaves plain text plain', () => expect(html('if you return "it"', 'txt')).not.toContain('tok-'));
});
