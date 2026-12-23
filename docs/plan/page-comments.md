# Comments on HTML files, and talking to an agent about them

Select words in an HTML page, or point at a picture or a button, and leave a
comment there, the way you do on a markdown page. An agent gets the comment
with enough to find the right line in the source, answers in the thread, and
the comment stays on its spot after the file changes.

Everything here is built except PDF, which the owner dropped.

| Where | How |
|---|---|
| In the folder preview | The comment button in its bar, or ⇧C. Select words and press Comment, or pick a spot |
| On the page opened on its own | The button in its corner, or Alt+Shift+M. Settings, Web pages turns it off |
| Moving the panel on a page opened alone | Drag its header, or its lower-left corner to size it. The arrow in the header puts it back. One place is kept for every page |
| Leaving pick mode | Esc, the same button, or Cancel on the page. The panel stays open |
| From an agent | `bfb-docs comments show`, `reply` and `picture` |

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

Comments sit in the same `.bfb.json` file beside the page that markdown uses, so
`list`, `reply` and `inbox` read them with no change.

## What a comment holds on to

The words come first. A selector and a position are fallbacks, each used when the
one before it fails.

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

## PDF is left out

Chrome's own PDF reader tells an extension nothing, so commenting on a PDF
would mean carrying a whole reader (pdf.js). The owner dropped it.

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
2. The thread says Sent until the agent answers. Whether it is reading cannot
   be known, so nothing claims it.
3. When the agent saves the file, the page reloads in place and keeps your
   scroll position, and every comment finds its spot again.
4. **Ask** on selected words quotes them into the sidebar chat, as it does on
   markdown pages now.

Send can also start a new Claude session in the file's project, told which
thread to answer.

## Where it lives

| File | Does |
|---|---|
| `src/page-anchor.ts` | Finds words and elements of a page in its source, and back |
| `src/page-marks.ts` | Inside the page: the tint, the pins, picking a spot |
| `src/page-link.ts`, `src/page-wire.ts` | The messages between the page and the panel |
| `src/preview-comments.ts` | The panel beside the preview |
| `src/page-bar.ts`, `src/page-comments.ts` | The corner button and the panel over a page opened alone |
| `src/page-bar-box.ts` | Moving and sizing that panel |
| `native/page_spots.py` | What an agent is told about a spot, and the picture of it |

A page can read and fake the messages, so they never carry what a comment
says, and none of them writes anything by itself.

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

## Decided

| Question | Answer |
|---|---|
| What to build | All of it, without PDF |
| A picture of the spot | Made only when an agent asks for it, by a hidden Chrome. This needs no new permission and nothing is stored beside the file |
| Comments on a generated file | They name what builds the file when the file says so, and the agent is told to change that |

A page that bfb itself shows as source (Settings, Files) has no comments yet.
