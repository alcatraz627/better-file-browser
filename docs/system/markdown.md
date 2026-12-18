---
reader: a developer changing how Markdown is drawn
---

# Markdown renderer

`src/markdown.ts` draws Markdown for every surface: the file page, the preview, decision pages, exports and the phone. One renderer means a document looks the same wherever it opens.

| Export | What it does |
|---|---|
| `renderMarkdown(src, baseUrl, inner?, nested?)` | The whole document, as HTML. `inner` and `nested` are for quotes, list items and table cells drawn by a recursive call. |
| `mdInline(s, baseUrl, { html? })` | One line's inline marks: code, emphasis, links, pictures, footnote refs. |
| `sanitizeHtml(html, baseUrl)` | Raw HTML in the source, kept to an allow-list of tags and attributes. |
| `resolveMdUrl(base, url)` | A link or picture path, made absolute from the file's own folder. |
| `setLinkHome(home)` | Which folder bare paths in the text may link into. |
| `headingId(text, seen)` | A heading's anchor id, unique within the document. |
| `frontMatterRows(lines)` | The front matter block, as rows for its table. |

## Why it is one long function

`renderMarkdown` runs to about 220 lines on purpose. Markdown is read line by line, and what a line means depends on the lines before it: inside a fence, a list, a quote or a table, and whether front matter has ended. Those states are clearest as one loop read in order. Splitting the loop into a function per block kind would pass the same half-dozen state values back and forth and make the order harder to follow.

Whatever stands alone lives beside it as a helper: inline marks, links, sanitising, front matter values and heading ids.

## The data-sl contract

Every top-level block carries `data-sl="first-last"`: the 1-based lines of the file it was drawn from. Other parts map between the page and the file through it.

| Part | Uses data-sl to |
|---|---|
| Comments (`comment-anchor.ts`) | place a thread on the words it quotes, and turn a selection back into a span of the file |
| Find in file | jump to a line |
| The editor's Rich view | open the one block clicked, and save only its lines |
| Go to line (`#L12`) | scroll to the block holding the line |

A change that drops or misnumbers `data-sl` breaks all four, so `tests/data-sl.test.ts` checks it on every kind of block.

## Safety

Text passes through `esc()` before any tag is added. Raw HTML goes through `sanitizeHtml`'s allow-list. Links with `javascript:`, `data:` or `vbscript:` addresses are dropped.

## Cost

Time grows in step with the document's length. Measured in jsdom on 2026-12-18: a 3,800-line document in 0.49 s and a 7,600-line one in 0.88 s, about 0.12 ms a line; a later run of the same 7,600 lines took 0.35 s on a quieter machine. Chrome is faster. A change that makes the time grow faster than the length, for example a scan of the whole text for every line, shows up as a doubling past 2x here.

## Tests

`tests/renderers.test.ts` covers the constructs, `tests/data-sl.test.ts` the line marks, and `tests/comment-anchor.test.ts` the mapping that comments rely on.
