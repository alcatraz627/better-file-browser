import { describe, it, expect } from 'vitest';
import { squeezeHtml, squeezeText, spanOfQuote, quoteOfSpan, spanOfElement, elementAt, readable } from '../src/page-anchor';
import { makeQuote } from '../src/site-marks-anchor';

const PAGE = `<!doctype html><html><head><title>Not this</title><style>p{color:red}</style></head>
<body>
<!-- the berths <p>hidden</p> -->
<h1>Harbour   plan</h1><p>Nothing <b>heavier</b> than
 four&nbsp;tonnes &amp; no more.</p>
<script>document.write("<p>four tonnes</p>")</script>
<img src="a.png" alt="The east pier"><button title="a > b">Book</button>
<p>It weighs four tonnes.</p><img src="pics/west.png">
</body></html>`;

/** What the page side does: the visible text with spaces out, and a quote of some words in it. */
function pick(words: string, nth = 0) {
  const page = squeezeText(new DOMParser().parseFromString(PAGE.replace(/<script>.*?<\/script>|<style>.*?<\/style>/gs, ''), 'text/html').body.textContent!).s;
  const w = squeezeText(words).s;
  let at = page.indexOf(w);
  for (let i = 0; i < nth; i++) at = page.indexOf(w, at + 1);
  return makeQuote(page, at, at + w.length);
}

describe('comments on an HTML page', () => {
  const map = squeezeHtml(PAGE);
  const inFile = (words: string, nth = 0) => { const s = spanOfQuote(map, pick(words, nth)); return s && PAGE.slice(s.start, s.end); };

  it('finds words in the file across tags, line breaks and character references', () => {
    expect(inFile('heavier than four tonnes & no')).toBe('heavier</b> than\n four&nbsp;tonnes &amp; no');
  });
  it('tells the same words apart by what stands around them, and never picks a script or a comment', () => {
    expect(PAGE.slice(0, spanOfQuote(map, pick('four tonnes', 1))!.start)).toMatch(/It weighs $/);
    expect(inFile('four tonnes', 0)).toBe('four&nbsp;tonnes');
    expect(map.s).not.toMatch(/hidden|Notthis|color/);
  });
  it('says so when a script drew the words', () => {
    expect(spanOfQuote(map, makeQuote('drawnlater', 0, 10))).toBeNull();
  });
  it('turns a span of the file back into the words to look for on the page', () => {
    const s = spanOfQuote(map, pick('four tonnes', 1))!;
    const q = quoteOfSpan(map, s.start, s.end - s.start)!;
    expect(q.exact).toBe('fourtonnes');
    expect(q.prefix.endsWith('Itweighs')).toBe(true);
    const img = PAGE.indexOf('<img');
    expect(quoteOfSpan(map, img, 10)).toBeNull();
  });
  it('finds a picture by its count, or by its name when the page added some', () => {
    const at = (spot: Parameters<typeof spanOfElement>[1]) => { const s = spanOfElement(PAGE, spot); return s && PAGE.slice(s.start, s.end); };
    expect(at({ tag: 'img', nth: 1, of: 2, text: '' })).toBe('<img src="pics/west.png">');
    expect(at({ tag: 'img', nth: 3, of: 5, text: 'The east pier' })).toContain('a.png');
    expect(at({ tag: 'img', nth: 3, of: 5, text: 'west.png' })).toContain('west.png');
    expect(at({ tag: 'img', nth: 3, of: 5, text: 'gone.png' })).toBeNull();
    expect(at({ tag: 'button', nth: 0, of: 1, text: 'Book' })).toBe('<button title="a > b">');
    expect(elementAt(PAGE, PAGE.indexOf('<img src="pics'))).toEqual({ tag: 'img', nth: 1, of: 2 });
  });
  it('reads a stretch of the file as a person would', () => {
    expect(readable('Nothing <b>heavier</b> than\n four&nbsp;tonnes</p><p>Next')).toBe('Nothing heavier than four tonnes Next');
  });
});
