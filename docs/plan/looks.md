# How bfb looks, and why

<!-- sessions: bfb-feed-4c@2026-12-15 -->

In December 2026 four designs were tried on real files: Cockpit, Reading room,
Chart table and Studio. The owner picked Studio for type, edges, rows, layout
and motion, and Reading room's calm contrast for colour, without its yellow
tint. That mix is now bfb's own look. The trial looks and their Settings card
are gone.

```
 ┌ sidebar ┐ ┌ tabs ─────────────────────── app buttons ┐
 │         │ ╭─────────────────────────────────────────╮
 │ on the  │ │ the sheet: this folder or file's tools, │
 │ ground  │ │ and the folder or file itself           │
 │         │ │                                         │
 │         │ ╰─────────────────────────────────────────╯
 └─────────┘ └ path ──────────────────── size and count ┘
```

## The idea

There are three heights instead of boxes. The window is the ground. The work
lies on it as one sheet. Small raised controls sit on the sheet, and raised
always means "this is on". Lines are kept for tables and lists of fields.

- The path is at the foot of the window, where Finder keeps it.
- Tabs share the top line with the app buttons, so about seven fit at 1440 wide.
- In a window under 900 wide the path goes back to the top, with the app buttons.
- A count is shown once. When the foot says it, the folder bar does not.
- A short foot drops the word and heading counts first, so the path stays readable.

## Colours

Slate is the default: blue-black ink and a clean cool white, with no yellow in
any surface. Pine, Rose and Copper are the same design in other inks. Teal is
the colour bfb had before. All 20 palettes work with the new layout, and each
keeps its own ground, sheet and accent.

Headings use SF Rounded by default. Settings, Look changes the palette and fonts.

## Where it lives

| File | Holds |
|---|---|
| `src/styles.ts` | Colours, sizes and shadows as named values, then the main parts |
| `src/styles-ui.ts` | The other palettes, chips, fields, menus and dialogs |
| `src/styles-shell.ts` | The frame: ground, sheet, top line and foot, and raised states |

They load in that order, and the style checker reads them in the same order.

## Checks

Before the old trial styles were dropped, every element on 108 screens was
compared with the design: folders, files, menus, dialogs, Home and decision
pages, dark and light, at three widths. The only difference kept is the green
edge on a sent decision.
