# Trial looks

<!-- sessions: bfb-feed-4c@2026-12-15 -->

Four designs for bfb that you can wear whole or mix part by part, on your own
files. Open **Settings, Look, Trial looks**. Nothing changes until you pick
something, and **Today** puts it all back.

```
              Colour   Type   Edges   Rows   Layout   Motion
 Today          ·       ·       ·       ·       ·        ·
 Cockpit        ·       ·       ·       ●       ●        ·
 Reading room   ·       ·       ·       ·       ·        ·
 Chart table    ·       ·       ·       ·       ·        ·
 Studio         ●       ●       ●       ·       ·        ●
                              ● = the mix I would ship
```

Pictures of every part, alone and whole, are on the decision page:
`file:///Users/alcatraz627/.claude/assets/decision-pages/bfb-looks-1215/`

## The four ideas

| Look | The idea | Rows that fit at 1440 by 900 (today 19) |
|---|---|---:|
| Cockpit | One instrument panel. Panes touch, share single lines, and all nine lists are named down the left edge | 30 |
| Reading room | The page you read is lit and the rest lies in shade. Serif names, dotted lines to the facts, the path as a headline | 21 |
| Chart table | A sea chart. The page is water, the frame is land, and the path is a route with a stop for each folder | 23 |
| Studio | Three heights instead of boxes: a ground, a sheet on it, and small raised controls | 22 |

## What each one gives up

**Cockpit**
- The path shares its line with the tools, so middle folders fold into "…"
  sooner, and a long file name is cut there. The tab and the status line still show it.
- File tools show icons without words when the main pane is under 1080 wide.
- The moved buttons are no longer reached by arrow keys from the path.

**Reading room**
- "Full width" stops meaning full width: text, tables and code keep one column.
- The title has about 300 pixels beside the tools, so a long name ends in "…".
- In a narrow window the file tools take three lines.

**Chart table**
- File icons lose their letters (TS, PY). A shape and a colour stand for the kind.
- The written-out path at the foot is gone. Its copy button stays.
- In a narrow window the file tools take three lines.

**Studio**
- The path moves to the foot of the window, where Finder keeps it.
- Tabs share their line with the app buttons, so about seven fit instead of nine.
- The note colour filters are dots; their names are in the tooltips.

Colour replaces the palette and Type replaces the fonts you chose. Picking a
palette or a font in Settings sends that part back to Today.

## How it works

`src/looks.ts` holds the list. Each look is a folder in `src/looks/` with one
stylesheet per part, laid over bfb's own styles in a fixed order. Layout also
has a small `layout.js` that moves elements before the page is wired, so it
needs a reload, and a page keeps the layout it opened with. `e2e/looks-walk.mjs`
checks that every look keeps every control, in dark and light, with many tabs,
with a docked preview and in a narrow window.

## After you pick

1. The chosen parts move into bfb's own stylesheet and `page.ts`, using its
   tokens, and become Today. Colour joins the palettes rather than replacing them,
   and Type becomes a choice under Fonts.
2. The looks you did not pick are deleted, with the Trial looks card.
3. Arrow keys reach every moved button.

The stylesheets here are trial work. They sit outside the style checker, which
is why step 1 rewrites them instead of keeping them.

## Not checked

How the motion feels by eye, decision pages and directions pages in each look,
the phone page, palettes other than the default, and a folder with thousands of files.
