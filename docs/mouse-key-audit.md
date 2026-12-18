# Mouse and key contract

One table per surface: what each gesture and key does. The code follows this
file; `npm run e2e` exercises the rows marked with a check, and the tooltip
sweep in the same run fails if any control lacks a title. Written 2026-09-15
after the owner found the strip's middle and double clicks unreliable.

Conventions that hold everywhere:

- Middle-click on anything that names a file or folder keeps it as a background
  strip tab and stays on the page. On a strip tab it closes the tab.
- Cmd-click reaches Chrome untouched, so it opens a Chrome tab the way it does
  on any page. The one exception is listing rows and tiles, where cmd-click and
  shift-click belong to multi-select (below).
- Esc closes the topmost thing: a menu, a dialog, the preview, then it clears
  the filter box.
- Single-letter keys only fire when no input has focus and no dialog is open.
- A double-click never repeats the single click's action; the first click of
  the pair may still fire on its own.

## Listing rows and tiles

| Gesture | File | Folder |
|---|---|---|
| click | look: opens the panel, URL unchanged ✓ | go ✓ |
| double-click | go: the file page in this tab ✓ | go (first click already went) |
| ⌥-click | keep as a background strip tab ✓ | same ✓ |
| note row tab button | | open rendered note in this page's strip ✓ |
| middle-click (name or whitespace) | keep as a background strip tab ✓ | same ✓ |
| ⇧-click, ⌘-click | toggle the row in the selection ✓ | same |
| ⇧⌘-click | range from the anchor ✓ | same |
| click, in Tree | look | open or shut it in place ✓ |
| double-click, in Tree | go | go, its fold left as it was ✓ |
| right-click | context menu: Preview, Copy path, Copy name, Open in terminal; in Tree, its buttons along the top ✓ | same, no Preview; the buttons act inside it ✓ |
| right-click on the empty part | | the folder's own menu, with the views along the top ✓ |
| right-click on the open menu | Chrome's menu ✓ | same ✓ |
| hover | tip: path, type, size, modified, the gesture line | same |
| hover, eye button | preview | none |
| hover, copy buttons | copy path, copy name | same |

| Key | Action |
|---|---|
| ↑ ↓ | move the selection |
| Enter | go |
| Space | preview the selection; on a folder, a toast |
| Backspace, ⌘↑ | parent folder |
| ⌘A | select all |
| ⌘C | copy the selected paths |
| ⌘F | focus the filter box; again, Chrome's find |
| n | new note when a Notes folder is set |
| t, w, p | keep, close, pin the current tab |
| [ ] | previous, next tab ✓ |
| 1 to 9 | jump to a tab |
| T (shift-t) | reopen the last closed tab, at its place ✓ |
| ? , | open Help, open Settings ✓ |

## Strip tabs

| Gesture | Kept tab | Temporary tab | Pinned tab |
|---|---|---|---|
| click | switch, real navigation ✓ | nothing | switch |
| double-click | nothing beyond the first click ✓ | keep ✓ | nothing |
| middle-click | close, URL unchanged ✓ | nothing | nothing ✓ |
| ⌘-click, ⇧-click | Chrome's own new tab or window (⌘ checked) ✓ | same | same |
| drag | follows the pointer after 4px, the others slide aside, the strip scrolls at its ends, Esc puts it back; stays within the pinned or unpinned block ✓ | none | reorder among pinned |
| wheel over the strip | a highlight steps one tab per notch, wrapping, and the page goes there once the wheel rests (200 ms); a sideways gesture scrolls the strip ✓ | same | same |
| hover, … | menu: copy path, save or unsave, pin or unpin, close, close others ✓ | none | same |
| hover, ✕ | close | none | no ✕ |

**Recent pages** (the clock button after the tabs) lists the 20 places opened most lately, without this page.
Click goes to the tab here, else brings forward the Chrome tab that shows it, else keeps a new tab and goes
there; middle click opens a Chrome tab; arrows and Enter work.

`w` on a pinned or temporary tab does nothing. `p` on a temporary tab keeps
it and pins it.

## Feedback box

The bug button (or ⇧F) opens the box; the same form sits under the bar of the feedback page, opened by New.

| Gesture or key | Action |
|---|---|
| a screenshot | pick it (ring and tick); again lets it go |
| eye on a screenshot | open it large over the box, with the five to step through (← →); Esc closes only the large view |
| Edit in page | carry the words, pictures and picks to the form on the feedback page, caret in the words |
| Open feedback | keep the feedback doc as a tab and go there |
| ⌘↵ | file it; picked screenshots go in as pictures after the words |

## Kept preview

A file in a small window over the page that does not block it. It comes from the pin button on a
`~/.claude` reference's hover card, or from Show contents in the Open with menu.

| Gesture or key | Action |
|---|---|
| title bar | drag |
| corner grip | resize; the size is kept for the next window |
| press anywhere on it | bring it to the front |
| Esc | close the window the keyboard is in |
| open-as-tab button | keep the file as a tab and go there |
| ✕ | close |

## Preview panel

| Gesture or key | Action |
|---|---|
| click on the scrim, ✕, Esc, Space | close ✓ |
| ↑ ↓ ← → | previous, next previewable file ✓ |
| dock button | move between floating and side ✓ |
| corner grip, side edge | resize ✓ |
| name in the header, open raw, links in rendered markdown | new Chrome tab ✓ |
| table header click | sort that column |
| AI bar: Enter in the ask box | ask |

## Notes editor, inside the panel

| Key | Action |
|---|---|
| ⌘S | save ✓ |
| ⌘B, ⌘I, ⌘E | bold, italic, code (⌘B checked) ✓ |
| ⌥↑ ⌥↓ | move lines |
| ⌥⇧↑ ⌥⇧↓ | duplicate lines |
| Tab, ⇧Tab | indent, outdent ✓ |
| Enter | continue a list |
| ⌘Z, ⌘⇧Z | undo, redo (⌘Z checked) ✓ |
| Esc | close the panel |
| paste or drop an image | saved under attachments/ and linked ✓ |
| save after another program changed the file | conflict banner: reload from disk or overwrite ✓ |

## Sidebar: Saved, Notes, Recent, Favorites, System

Sidebar rows are bookmarks, not listing rows. A click opens the place as a
strip tab: the tab that already holds it is switched to, otherwise a new one
is kept, and the page navigates there. Files and folders alike. A saved search
view (a row whose path carries a `#find` query) is the exception: a click
navigates to the folder and applies the query, without keeping a strip tab,
since a tab keyed by a path-plus-query would be odd.

| Gesture | Saved, Recent, Favorites, System row | Notes row |
|---|---|---|
| click | switch to its strip tab, or keep a new one, and go ✓ | open in the editor ✓ |
| double-click on the label | rename (Saved) ✓ | rename |
| ⌥-click | keep as a background strip tab ✓ | same ✓ |
| middle-click | keep as a background strip tab ✓ | same |
| ⌘-click | Chrome tab | same, plain text |
| hover, # | edit tags ✓ | none |
| hover, ✕ | remove ✓ | move to .trash ✓ |
| drag | reorder ✓ | none |
| tag heading dot | cycle the colour ✓ | |
| filter box | narrows by label, path, tag; Esc clears ✓ | |

Each section heading has a collapse button. Its state persists across reloads;
Settings can still hide Recent, Finder Favorites, or System entirely.

## Path bar and toolbar

| Gesture | Action |
|---|---|
| ≡ (top left) | show or hide the sidebar ✓ |
| crumb click | go |
| crumb ⌥-click | keep as a background strip tab ✓ |
| crumb middle-click | keep as a background strip tab |
| crumb ⌘-click | Chrome tab |
| crumb ▾ | dropdown of that folder; type to narrow, Enter opens the first match, Esc closes ✓ |
| dropdown item click, ⌥-click | go; keep as a background tab ✓ |
| ★ | save or unsave this folder ✓ |
| terminal button | open here; ⇧-click copies the command instead |
| sun or moon | toggle the theme ✓ |
| sidebar right edge | drag to resize the sidebar, the width persists ✓ |
| ? and gear | Help, Settings ✓ (the keys `?` and `,` open them too) |
| view buttons | Details, List, Tiles, Icons ✓ |
| Sort, Filter | open the panel ✓ |
| column header | sort; again flips ✓ |
| column edge | drag to resize ✓ |
| eye | show hidden files |
| detail slider | fewer, bigger items or smaller items with more facts |
| folder button by the filter | deep search ✓ |

## Dialogs

| Gesture or key | Action |
|---|---|
| tab click | show that pane ✓ |
| [ ] | previous, next tab |
| Esc, ✕, scrim click | close, focus returns ✓ |
| scroll a pane | the title row and tab strip hold still, both dialogs ✓ |

## File page

The file page is the listing's shell with the file in the main column: the
bar, the sidebar, the strip and the status bar sit in the same place on both
(checked to the pixel in e2e) and take the same gestures.

| Gesture or key | Action |
|---|---|
| r, raw button | raw or rendered ✓ |
| copy | copy the contents |
| ToC link | jump to the heading |
| Backspace, ⌘↑ | the folder |
| ⌘F | Chrome's own find |
| strip, sidebar, path bar | as above |

## Changed 2026-12-18

- Right-click on a link to a file or folder anywhere (sidebar, path bar, Home, a
  document) opens the row menu for it. Selected words, text boxes and web links
  keep Chrome's.
- Middle-click means one thing everywhere: a background strip tab. It used to
  open a Chrome tab from rows, the sidebar and crumbs, and a strip tab only
  from links inside a file. ⌘-click is still Chrome's.

## Changed in the second pass, 2026-09-16

- The file page no longer builds its own shell. It is the explorer shell in
  file mode, so nothing moves when a file opens.
- Sidebar rows open as strip tabs, switching to an open one first; crumbs and
  dropdown items go; ⌥ keeps a background tab everywhere; ⌘ and middle clicks
  stay Chrome's. An earlier version of this pass made a saved file look in
  the panel, which the owner rejected: bookmarks open, they do not preview.

## Changed in the first pass, 2026-09-15

- Strip: middle-click closes a kept tab and leaves a pinned one; a double-click
  on a kept tab no longer switches twice; cmd-click and shift-click reach
  Chrome instead of being swallowed.
- Listing: the double-click goes through the `dblclick` event, so the timing
  is Chrome's; middle-click on row whitespace opens a Chrome tab like the
  name does.
- Tooltips on every control that lacked one: crumbs, column headers, the crumb
  dropdown, dialog tabs, Settings inputs, the find case box, the AI explain
  button, the conflict and error buttons, ToC links. Rows and tiles gained a
  gesture line in their hover tip; strip tabs name their gestures.
