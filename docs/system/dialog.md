---
reader: a developer adding a dialog or changing Settings or Help
---

# Dialog

A Panel over a Scrim with a page title, side tabs and one pane at a time.
Settings and Help are Dialogs.

## Contract

| | |
|---|---|
| Code | `renderDialog(spec)` and `mountDialog(id)` in `src/dialog.ts` |
| Parts | `panel` box, `scrim` behind, page-level SectionTitle, side tabs, panes |
| Title | written once, in the dialog block of `src/css/overlays.ts` |
| Actions | size and close, top right, in `.fe-dlg-acts` |
| Keys | `[` and `]` change page; Esc closes; Tab stays inside |
| Memory | the last page and the size, per dialog |
| Narrow | in a box under 700px the tabs run across the top and Settings rows stack |
| Place | a window over the page, or docked at its right; the button left of size moves it, and each dialog remembers its place |

## Docked

The same markup moves into `#fe-side-pane`, a column at the right of the page,
so the two places cannot drift apart. The sidebar on the left never changes. A
docked preview waits under it and comes back when it closes. There it is a
docked Panel: no scrim, no size button, and Tab is not held inside it. Drag its
left edge to resize it. Esc closes it when the keyboard is in it; `[` and `]`
change its page only then. A window under 900px has no room for it, so the
dialog opens as a window there.

The narrow layout is a container query on the dialog's own box (`dlg`), so a
small window and the docked pane share one set of rules.

## Rules

- Every `.fe-dlg-*` rule is written once. The ratchet's `css-dup-selector`
  rule counts any selector defined twice.
- A page with an icon gets a header: a large tile, its title and a line.

## Asking yes or no

`askYesNo({ title, yes, icon, note?, danger? })` in `src/ask-yes-no.ts` is the only one.

| Part | Rule |
|---|---|
| Title | The action and the thing: "Replace answer?". The action's icon leads it |
| Line | One fact that matters first, or none |
| When | Only for what has no way back, or acts outside bfb. Where Undo can bring a thing back, do it at once and offer Undo in the message |
| Main button | The title's words and icon again: "Replace answer", never "Yes" or "Replace" |
| Cancel | Quiet, holds the keyboard. Esc and a click away also cancel |
| `danger` | Red, for what removes something. Sending and replacing stay in the accent |

## What it replaced

Three generations of dialog CSS laid over each other. The title, box, tabs
and pane each had two to four rules, and the narrow layout undid them.
