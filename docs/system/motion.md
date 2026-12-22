# Motion

How things open, close, move and change size. What arrives or moves takes one
curve, `--ease`; what leaves takes `ease-in`. Three lengths: `--t-fast` 140ms
for hover, press and leaving, `--t-base` 240ms for opening and moving,
`--t-slow` 360ms for a change of look. A page you arrive on takes `--t-arrive`,
320ms, once. A mark on something jumped to stays `--t-flash`, 1s.
`motion-scale.ts` holds the same numbers for moves made in code.

## What moves

| What | How | Where |
|---|---|---|
| A menu, dropdown or card opens | grows out of the control that opened it | `[data-layer]`, `fe-drop` |
| A dialog opens | rises, over a page that dims | `.panel`, `fe-up` |
| Any of them closes | fades where it stands | `fadeAway` |
| A block leaves its list (a comment, a note sent to .trash) | shrinks away, quickly | `collapseOut` |
| A message replaces one still up | comes in again | `comeAgain` |
| A file is reloaded from disk, a comment is jumped to | one ring goes out | `pulse` |
| Waiting on a model | a dot that dims and returns | `fe-ask-live` |
| A search runs | a bar sweeps at a steady rate, then fades | `.fe-sq-in` |
| Settings' Movement swatches | rest until pointed at or focused | `css/settings.ts` |
| A choice in a group, a page in Settings | one thumb slides to it | `--thumb` in `styles-shell.ts` |
| A section in the sidebar | comes in from the side its icon lies on | `fe-lens-in`, `--way` |
| Rows after a sort, a filter or a drag | glide to their new place; new ones fade in | `flow` |
| A group folds | its height eases | `foldTo` |
| The sidebar shows or hides | is uncovered; its rows keep their width | `slideSidebar` (`side-shown.ts` decides) |
| A page, a view, Home's cards | come up 8px and settle | `fe-arrive` |

## Rules

- What closes is closed at once. A press, a key or the focus never waits for a
  fade: the fade is a still copy in its own tree, which nothing can find.
- With reduced motion, everything snaps. The lengths go to zero in one place and
  the helpers check `reduced()`. The exception is a "you are here" mark, which
  holds still for its moment so the place is still shown.
- Banned: a length or a curve written by hand. Use the tokens or `motion.ts`.
- Banned: motion that repeats, bounces or asks to be looked at. The exceptions
  are a spinner, a progress bar and the dot of something running, all only while
  it runs.

`e2e/motion-walk.mjs` checks each row of the table.
