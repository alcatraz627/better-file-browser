# Services

The parts of the explorer that have no look of their own: where values are
remembered, how the page moves to another place, what a failure says, how a
file changing on disk is noticed, and how a file is drawn. Each has one home,
and the source check (`e2e/check-system.mjs`) keeps it that way.

## Store: `src/storage.ts`

Every remembered value is a `Pref`. One declaration holds its key, its
default and how it is written.

- The helpers that make a `Pref` (`textPref`, `flagPref`, `jsonPref` and the
  rest) live in storage.ts.
- Each declaration lives with the feature that owns the value.
- About a dozen shared ones are declared in storage.ts itself.

| Helper | Holds |
|---|---|
| `textPref(id, init, where?)` | a word or line |
| `choicePref(id, choices, init)` | one of a fixed list; anything else reads as `init` |
| `flagPref(id, init, on, off)` | on or off, written as each key always wrote it |
| `numberPref(id, init, ok)` | a whole number |
| `jsonPref(id, init, valid, where?)` | a list or record; a damaged value reads as `init` |
| `setPref(id)` | a set of names, such as folded groups |

A `profile` Pref (the default) lives in the shared store and is seen by every
tab; a `tab` Pref lives in this tab's session. `onChange` reports another tab's
write (profile Prefs only; a tab Pref is this tab's alone). `exportAll` backs
Settings' export. `planImport` and `importPlan` back its import.

Banned: `kvGet`, `kvSet` or `localStorage`/`sessionStorage` outside kv.ts and
storage.ts (`js-storage`; the count left is in `e2e/system-baseline.json` and may only fall).

## Navigation: `src/nav.ts`

`go(href, how, { hash, exact })` opens a folder or file here or in a new
Chrome tab, and adds the file viewer's address for a type Chrome would
download. `openSite(url)` opens a web page in a new Chrome tab, at exactly that
address. `goSpot(hash)` moves within the page and gives Back a step;
`markPlace(hash)` only writes the address. `reload()` is the last one.

Banned: writing `location.href` or `location.hash`, `location.reload`, `history.*State` or
`window.open` outside nav.ts (`js-navigation`, 0).

The home folder comes from the path model (`homeDir` in storage.ts: a visit
under it, or the native host). The renderers link bare paths under it through
`setLinkHome`; no source names a home folder (`js-home-literal`, 0). A fresh
profile on a page outside home links no bare paths until it learns home; what is
already drawn is not drawn again.

## Errors: `src/errors.ts`

`errorText(err, doing)` gives the words for a failure by its code. A code
with one cause gets fixed words (`unavailable`, `notes_missing`,
`notes_conflict`, `read-failed`, `write-failed`, `match-timeout`). Any other
failure, including the notes host's codes it reuses for many causes, keeps its
own reason behind what was being done ("Copying the image failed: disk full").

Checker findings are not errors: a `Diagnostic`'s message is a finding in the
checker's words, and `detailOf(err)` passes a parser's words into a finding.

Banned: showing an error's raw message in a toast or a template outside
errors.ts (`js-message-shown`; the count left is in the baseline).

## Watching files: `src/watch.ts`

`watch(check, { pause })` puts a check on one shared two-second clock. Nothing
runs while the tab is hidden, a part pauses its own check while it saves or
edits, and a check still running is not started again. The file page, the
editor, the preview and the comments panel are its four subscribers. A check that has not
settled after three ticks is started again, and a pause that throws counts as
paused. smoke's "Updated from disk" check goes red when the clock stops.

## Drawing a file: `renderFile` in `src/formats.ts`

`renderFile(text, ext, href, host)` draws a file for the file page or the
preview: a note for empty or binary text, a table, the format's rich view, or
highlighted code. The hosts differ only on purpose:

| | File page | Preview |
|---|---|---|
| HTML | its source | the live page, with a Source toggle (preview.ts) |
| `.json` that is not strict | text; the problems strip says why | the tree's own note, then text |
| `.jsonc`, `.json5` | a tree when it is strict JSON, else text | text |
| Links in markdown | as written | every one opens a new tab |

Markdown is wrapped once: the file page and the editor's Rich and Split views
used to nest two wrappers and doubled their inset (the page from 48 to 96px,
the editor from 22 to 44px). The preview draws YAML as a tree and restores the
scroll position for every kind, as the page does.

Checked by `e2e/renderers-walk.mjs`, which draws ten kinds of file in both
hosts.

## The look on the page: `dressPage` in `src/theme.ts`

Tooltips and menus drawn outside `#fe` read their colours from `<html>`. `dressPage(fe)` copies the palette and theme
there as `data-bfb="violet light"` and keeps them in step. A page that makes its own `#fe` calls it once
(`followSystem` and `frameLook` already do).

Do not reach for `html:has(#fe[...])` or `:has(...) > *`. Each makes Chrome re-check the whole page on any small change:
45 ms a time on a long document, against under 5 ms without them. `css-wide-has` in `check-system` counts them, and the
count is zero.

## Long documents: `src/long-doc.ts`

A Markdown file of 300 blocks or more shows its first screen, then draws the rest while the page is idle. Until then the
heights of blocks off screen are guesses. Call `drawAll()` before scrolling to a place in the document; any key, click or
print does so by itself. To remember a place, keep `spotOf(page)` and return to it with `topOf(page, spot)`, never a
plain `scrollTop`.

## Big folders and matched letters

A folder of more than 300 rows keeps only the rows near the view in the page: `src/row-window.ts`. Rows are handed over as
functions and become HTML when they are drawn, so a filter over 5,000 files builds about a hundred rows, not 5,000.

To show why something was found, draw it with `marked(text, spots)` from `src/marked.ts`; `spotsOf(text, words)` finds the
spots when the search did not hand them over.
