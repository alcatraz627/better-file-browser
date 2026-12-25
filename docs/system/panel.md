---
reader: a developer adding or changing a surface that floats over the page or docks beside it
---

# Panel

A bounded surface with a head, a scrolling body and an optional foot. It
floats over the page on a Scrim, or docks into the page. The preview and the
Settings and Help dialogs are Panels.

## Contract

| | |
|---|---|
| Class | `panel` |
| Surface | `--card`, a `--pop-bd` hairline, `--pop-r` corner (14px), `--pop-sh` shadow |
| Layout | a column; it clips its content to the corner |
| Docked | `data-dock`: no corner, no border, no shadow; the place draws the seam |
| Opens | rises in; the Scrim fades in |
| Scrim | class `scrim`: the dimmed, blurred page behind a floating panel |
| Size | `data-size` `lg` or `xl`, from the size button; none is md |

## Size

One button in the title bar steps md, lg, xl. Each panel remembers its own.

| Size | Width | Height |
|---|---|---|
| md | the panel's own | the panel's own |
| lg | 85% of the window, never less than md | 90% |
| xl | the window less 16px each side | the window less 16px |

The owner asked for lg at 75%. The preview's own size is already about 79% of a
1400px window, so lg at 75% made it smaller. lg is 85% instead.

Code: `wireSize(button, panel, key)` and `SIZE_BTN(id)` in `src/panel-size.ts`.
Dragging the preview's corner, or double-clicking it, sets it back to md. In a
window narrower than about 1180px, md is already wider than 85%, so lg grows
only the height there.

## Not a Panel yet

These float or dock with a skin of their own and move later: the contents
rail when it peeks over a narrow page (`#fe-toc-rail`), the narrow sidebar
overlay (`#fe-side.open #fe-lenses`) and the allow-editing popover
(`#fe-allow`, a Layer).

## The folder's files in a floating preview

A floating preview covers its folder, so it lists the folder's previewable
files down its left side (`src/preview-files.ts`), with Previous, Next and
"7 of 32" in the header. Docked, or in the gallery, the folder is in view and
both go away. A window under 820px wide keeps only Previous and Next.

The list has a Find box (`/`), Sort and Kind of file, and opens subfolders in
place. Find looks at names through six levels of folders below this one.
Previous, Next and the arrows follow whatever the list shows. The sort and the
width are remembered; the words and the kind are cleared when the preview
closes.

An HTML page in the preview passes on the keys it does not use
(`src/frame-keys.ts`, a script in every frame on `file://`). Chrome's PDF
reader cannot be listened to, so the preview takes the keyboard straight back
from it; typing a page number works only with the PDF opened on its own.

## The chat beside a preview

Ask in a preview opens the chat in a pane of the preview itself
(`src/preview-ask.ts`): beside the file, or under it when the preview is 720px
wide or less. That holds in a window, docked and in the Gallery. Its edge drags. It is
the sidebar's own chat, moved, so nothing restarts. It follows the file as you
step through the folder, and goes back to the sidebar when it or the preview
closes. Comments use the same place, one at a time.

## A picture's tools

Zoom, turn, mirror and copy stand in the preview's own header (`#fe-ql-pic`), so
a picture adds no second bar. A header under 720px docked, or 980px otherwise,
gives them a row of their own. The floating window, the chat window and the
search window are too narrow for that and keep the tools in a bar over the
picture: `mountFileView` draws one when it is given no `pic`.

## The kept preview

`src/peek-window.ts` shows one file in a Panel that floats without a Scrim, so
the page stays usable behind it. Its title bar drags (`startDrag`), its corner
sizes (`resizable`, the size kept in `bfb-peek-size-v1`), a press brings it to
the front, and several can be open at once. It is not a Layer: it takes no
outside press and Esc closes only the window the keyboard is in
(`peekKeys`, tried before the page's own keys). While focus is in one, only
keys that work in a text field run. Its body is `mountFileView`.

## The peek inside the page

`openInlinePeek` in the same file opens a file in the flow of a Markdown page,
under the block that holds the link, and pushes the rest down. It comes from a
hover card's Open here, or from the name of a section on the card, which opens
the file at that section. One is open at a time. Its foot sizes it
(`bfb-peek-inline-h-v1`), the pin turns it into a window, and Esc closes it.
Its headings lose their ids, so the page's own links keep working, and comments
skip its words (`SKIP` in `src/comment-anchor.ts`).

## Docked preview and the sidebar

A docked preview folds the sidebar away while it shows. Closing it, or
floating it, brings the sidebar back to its own setting. Settings, Folders,
"Make room for a docked preview" turns this off. A floating preview leaves the
sidebar alone: it sits over a Scrim and needs no room.

## Banned

- A floating surface with its own corner, shadow or scrim colour.
- A size held only in pixels for a panel that has the size button.

## What it replaced

Two skins: the preview at a 10px corner, a `0 24px 64px` shadow and a `#0009`
scrim; the dialogs at 14px, `--pop-sh` and `#00000088`.
