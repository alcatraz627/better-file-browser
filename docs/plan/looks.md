# How bfb looks, and why

<!-- sessions: bfb-feed-4c@2026-12-15 -->

bfb lies on a soft sky: three wide, dim glows that fade into the ground. What
you read lies on one pane of tinted glass, and what you can press or type in
catches light on its top edge. There are no ornaments and nothing moves by
itself.

```
 ┌ sidebar ┐ ┌ tabs ─────────────────────── app buttons ┐
 │         │ ╭─────────────────────────────────────────╮
 │ on the  │ │ the glass: this folder or file's tools, │
 │ sky     │ │ and the folder or file itself           │
 │         │ │                                         │
 │         │ ╰─────────────────────────────────────────╯
 └─────────┘ └ path ──────────────────── size and count ┘
```

## How it got here

In December 2026 the owner picked the Studio layout out of four trial designs.
Its grey surfaces then read as dull, and four louder glass designs read as
childish. The soft sky is the answer to both. The ceiling matters as much as
the floor: wide fades, low strength, no shapes, no pictures.

## Layout

- The path is at the foot of the window, where Finder keeps it.
- Tabs share the top line with the app buttons, so about seven fit at 1440 wide.
- In a window under 900 wide the path goes back to the top, with the app buttons.
- A count is shown once. When the foot says it, the folder bar does not.
- A short foot drops the word and heading counts first, so the path stays readable.

## Colours

Settings, Look has four choices, and each works with the others: every swatch is
drawn with the other choices that are on. When one changes, the old sky fades out over the new.

| Choice | Picks | Options |
|---|---|---|
| Mode | Dark, light, or what the Mac says | 3 |
| Palette | Ground, text and accent | 20, Slate by default |
| Gradient, Shape | Where the glows sit | 7, Aurora by default; off leaves a plain window |
| Gradient, Colours | What colour the glows are | 15; off takes them from the accent; not shown while Shape is off |

A new gradient or colour set is one line in `src/sky.ts`. Settings draws its
swatch from the same line.

## Surfaces

| Name | For |
|---|---|
| `--sky` | The window, and anything that hides part of it, such as a pinned tab |
| `--sky-own` | A window over the page, such as Settings: the same sky, drawn to its own size |
| `--side-sky` | The sidebar's slice of the sky, docked or peeking |
| `--glass` | The pane, and the cards on Home |
| `--foot-glass` | The foot of the pane, with more of the sky showing through |
| `--group` | A group of rows on the pane in Settings |
| `--pane` | A bar that rows slide under: glass and sky, with nothing showing through |
| `--lit`, `--pop-bg` | Dialogs and menus, which hide what is under them |
| `--field`, `--raise`, `--well` | A field, a chosen control, the tray a choice sits in |

The sky is fixed to the window, so a patch of it anywhere lines up with the rest.
A part in the top layer (the peeking sidebar) is the exception: Chrome measures a
fixed background there against the part, which is why it has `--side-sky`.

## Where it lives

| File | Holds |
|---|---|
| `src/sky.ts` | The gradients and their colours |
| `src/styles.ts` | Colours, sizes and shadows as named values, then the main parts |
| `src/styles-ui.ts` | The other palettes, chips, fields, menus and dialogs |
| `src/styles-shell.ts` | The frame: sidebar, pane, top line and foot, and raised states |

## The sky moves (17 December 2026)

The owner saw four movements on a decision page and picked Drift as the default, with Breathe and Turn kept as choices. Sway, Orbit and Glimmer came later (owner, 2026-12-18). Settings, Look, Gradient, Movement holds them, and Still.

It is one canvas 144 pixels wide, stretched under the window and drawn ten times a second (`src/live-sky.ts`). Ten seconds of it costs the page about 50 ms of work, against 10 when still. A CSS animation would have kept the whole screen redrawing at full speed all day.

- **Where the glows are comes from the clock**, so the next page or tab finds the sky where it was left.
- **It stands still** when another window is in front, in a hidden tab, on the phone and under Reduce Motion. Coming back, the glows glide to where the clock has them.
- **What stays put while rows slide under it** (the column names, a decision page's bar) gets a piece of the same sky drawn for it. A blur left grey smudges there, and a tint left a band.
- **Line numbers** in a file scrolled sideways take one flat colour, since there can be thousands of them.

**Random** comes first in Palette, Shape, Colours and Movement. The day picks (`src/random-look.ts`), so every tab agrees, the same one never comes two days running, and a list is worn through before any of it repeats. It never picks no gradient or no movement.
