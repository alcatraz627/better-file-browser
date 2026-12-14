# Comments on HTML and PDF files, and talking to an agent about them

Select words in an HTML page or a PDF, or point at a picture or a button, and
leave a comment there, the way you do on a markdown page. An agent gets the
comment with enough to find the right line in the source, answers in the
thread, and the comment stays on its spot after the file changes.

Nothing here is built yet. The first slice is about two days of work.

## What I measured first

I opened 60 of your own HTML files (decision pages, reports, decks, diagrams)
and checked 10,191 pieces of visible text against the files.

| Question | Answer | What it means |
|---|---|---|
| Can words on the page be found in the source? | 94% of them | A comment can name a source line, so an agent can act on it |
| How many files are plain, with all their text in the file? | 46 of 60 | Words alone are enough for most files |
| How many are drawn by scripts? | 7 of 60, mostly mocks | These need an element path as well, since the words are not in the file as written |
| Do the words appear only once? | 70% of the time | The words around them are needed to tell copies apart, as bfb already does |
| How much text is hidden when the page opens? | 13%: deck slides, tabs, menus | A comment must be able to say "open the second tab first" |

I also ran today's `bfb-docs comments new` on a copy of an HTML page. It works
now with no change: the same `.bfb.json` file beside it, the right line, and
`list`, `reply` and `inbox` all read it. So storage, the agent commands and
Send are done. What is missing is the part you see.

## What a comment holds on to

Your guess was selectors plus coordinates. I would put the words first and keep
those two as fallbacks, each used when the one before it fails.

```
  you select words            you press a spot or an element
        │                                │
        ▼                                ▼
 1. the words, and 32 letters     2. the element: its path, its label
    either side                      or alt text, its size
        │ not in the file                │ path no longer fits
        └──────────────┬─────────────────┘
                       ▼
 3. the spot: how far across and down that element, then the page
                       │ nothing fits any more
                       ▼
        "lost its place", near line 412, with the old picture
```

| You comment on | Kept | Found again by |
|---|---|---|
| Words | The words, what is around them, the source line | The words. Survives a restyle or a moved section |
| A picture, chart or icon | Element path, alt text or file name, spot within it | File name or alt text, then the path |
| A control or a whole card | Element path, its visible label | Label and tag, then the path |
| Something inside a tab, menu or closed section | The above, and what had to be open | Opens that tab or section, then places the comment |
| Empty space | The spot, relative to the nearest block | The block |

"What had to be open" covers the ordinary cases: `<details>`, tabs and menus
that use the standard labels, and a deck's slide number in the address. A
custom dropdown that only exists while it is open cannot be reopened by bfb.
That comment shows in the list with its picture, and the page says it is
hidden.

## PDF is a different problem

Chrome's own PDF reader gives an extension nothing: no selection, no click, no
scroll position. Commenting on a PDF means drawing it ourselves with pdf.js
(Mozilla's reader, Apache licence), which bfb would carry as one more file of
roughly 1.5 to 2 MB. I have not measured the exact size.

What that gives and costs:

- **Gains:** selectable words, page and spot for each comment, bfb's own keys
  and find inside the reader, dark pages.
- **Costs:** form filling and signing stay with Chrome's reader, so it stays one
  press away. Some scanned PDFs have no words, so only spots work there.
- **The agent's side is weaker.** A PDF is usually made from something else.
  When a file with the same name and a `.md`, `.html` or `.docx` ending sits
  beside it, as in your interview question folders, the comment should also
  point there, because that is the file worth changing.

## Talking to an agent about it

Two ways exist today and they should stay two, because they do different jobs:

| | Thread on the page | Chat in the sidebar |
|---|---|---|
| For | "Change this" | "What is this?" |
| Who answers | A Claude Code session that can edit the file | The model you chose for Ask |
| Where it lives | Beside the file, for anyone to read | Your chat history |

So the thread is the agent chat. To make it feel like one:

1. **Send** carries the comment, the source line, the element path and a
   picture of the spot.
2. The thread shows the agent's state as a chip: Sent, Reading, Answered.
3. When the agent saves the file, the page reloads in place, keeps your scroll
   position, and the thread says which lines changed.
4. **Ask** on selected words quotes them into the sidebar chat, as it does on
   markdown pages now.

If no session is open for the project, Send offers to start one in that
folder through `zbfb cl`.

## Slices

1. **Words in HTML, in the preview.** Select, comment, highlight, the same
   Comments panel, Send. The script that already runs inside previewed pages
   for the keyboard carries it. About two days. Covers most of your files.
2. **Elements and spots.** Press `c` with nothing selected, then press a thing.
   Reuses the pins bfb already has for websites. One to two days.
3. **The page opened on its own**, not in the preview: the same script with a
   small bar. Half a day.
4. **Hidden parts**: tabs, sections, slides. One day.
5. **PDF** with pdf.js: words, spots, the source file beside it. Three days.
6. **Pictures sent along with a comment.** Needs one new permission from
   Chrome, to photograph the visible page. Half a day.

## What can go wrong

- **A page that rewrites itself.** Highlights are painted by the browser over
  the text without touching the page, so the page cannot break them or be
  broken by them.
- **A page with its own `c` key.** The page gets its keys first, as it does now
  in the preview.
- **Generated files.** A report that a script rebuilds loses edits made to it.
  If the file says it was generated, the comment sent to the agent should say so.
- **A page that is not yours.** Page text goes to an agent as quoted material,
  marked as such, never as instructions.

## Yours to decide

Each has the answer I would go with if you say nothing.

| Question | My pick |
|---|---|
| Build slice 1 next? | Yes. It covers 46 of 60 files and needs no new permission |
| Carry pdf.js for PDFs? | Yes, after slices 1 to 4, only if you comment on PDFs that have no source beside them |
| Allow bfb to photograph the visible page? | Yes, but only at the press of Send |
| Should comments on a generated file go to the script that made it? | Say so in the message; do not guess the script |
