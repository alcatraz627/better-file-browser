import { describe, it, expect } from 'vitest';
import { docAndPictures } from '../src/doc-zip';

const HREF = 'file:///Users/me/docs/plan.md';
const pics: Record<string, string> = { 'file:///Users/me/docs/a.png': 'a', 'file:///Users/me/docs/img/my%20map.png': 'map', 'file:///Users/me/a.png': 'other a', 'file:///Users/me/x/a.png': 'third a' };
const bytes = async (u: string) => u in pics ? new TextEncoder().encode(pics[u]) : null;
const pack = async (text: string, shown = [...Object.keys(pics), 'file:///Users/me/docs/gone.png', 'https://web.example/p.png']) => {
  const r = await docAndPictures(text, HREF, new Set(shown), bytes);
  return { doc: r.files[0].data as string, missing: r.missing, names: r.files.map(f => f.name), said: r.files.slice(1).map(f => new TextDecoder().decode(f.data as Uint8Array)) };
};

describe('a doc zipped with its pictures', () => {
  it('keeps a picture beside the doc where it was, and leaves the doc as written', async () => {
    const text = '![](a.png) ![m](img/my%20map.png) ![](a.png)\n';
    expect(await pack(text)).toEqual({ doc: text, missing: 0, names: ['plan.md', 'a.png', 'img/my map.png'], said: ['a', 'map'] });
  });
  it('brings in pictures from elsewhere under names of their own, and points the doc at them', async () => {
    const r = await pack('![](../a.png) <img width="4" src="../x/a.png"> ![](a.png)');
    expect(r.doc).toBe('![](pictures/a.png) <img width="4" src="pictures/a%202.png"> ![](a.png)');
    expect(r.names).toEqual(['plan.md', 'pictures/a.png', 'pictures/a 2.png', 'a.png']);
    expect(r.said).toEqual(['other a', 'third a', 'a']);
  });
  it('counts a missing picture, and leaves web pictures and code samples alone', async () => {
    const text = '![](gone.png) ![](https://web.example/p.png)\n`![](a.png)`';
    expect(await pack(text, ['file:///Users/me/docs/gone.png', 'https://web.example/p.png'])).toEqual({ doc: text, missing: 1, names: ['plan.md'], said: [] });
  });
});
