---
reader: a developer giving a control a key, or changing how keys work
---

# Keys

One row in the key map says everything about a key: what it is called, which
keys run it, where it works, and which control on screen does the same thing.
Every other place that shows or uses the key reads that row, so a key changed
in Settings shows everywhere at once and nothing names a key by hand.

```
src/keymap.ts   { id, group, title, keys, scope, button }
      │
      ├─ commands.ts     the listener, the command palette (⌘K), key sequences such as "g h"
      ├─ bindButtons()   a row with a button and no code of its own presses that button
      ├─ tooltips        the control's tooltip shows the row's keys (setTooltipKeys)
      ├─ held ⌥          a badge under each control on screen that has a key
      ├─ Help            the keyboard map, grouped by the row's group
      └─ Settings        Keyboard changes any row's keys (key-overrides.ts)
```

## Contract

| | |
|---|---|
| A row | `KeyDef` in `src/keymap.ts`: `id`, `group`, `title`, `keys`, and where it works (`scope`) |
| `button` | a selector for the control that does the same thing, such as `'#fe-fp-wrap'` |
| Action | `bind(id, run, when)` for a key that does more than press its button; otherwise `bindButtons()` presses the button while it is shown |
| Tooltip | written without a key; the row adds it. A key written by hand in a title is a bug |
| Changed keys | `key-overrides.ts` keeps them and puts them into the rows; `currentKeys(id)` reads one |
| Checks | `tests/keymap.test.ts` (a key used twice in one place, a broken selector); `e2e/keys-walk.mjs` (tooltip, key, badge, a moved key) |

## Giving a control a key

1. Pick a key no other row uses in the same place. `clashes(id, key)` in
   key-overrides.ts lists who has it; the key map test fails on a clash.
2. Add the row, with `button` set to the control.
3. Leave the key out of the control's `title`.

That is all: the key works, the tooltip and the ⌥ badge show it, Help lists it,
and Settings can change it.

## File page keys

| Key | Does |
|---|---|
| `i` | Icon and colour |
| `e e` | Edit |
| `r` | Raw or rendered |
| `⇧W` | Reading width |
| `⇧H` | Headings as tabs |
| `z` | Wrap long lines |
| `⇧M` | Keep this file |
| `y` | Copy the file |
| `⇧E` | Export |
| `⇧O` | Contents |
| `⇧C` | Comments |

## Not yet through the rows

- Menus that open from a button (Export, a row's menu) list their items with no
  keys. A menu item that has a row could show its key the same way.
- A few tooltips change with state (Comments while Raw is on) and still set
  their own words; the key is added on top.
- Settings rows that a key could flip (Wrap's default, the reading width) link
  to the setting only through the button.
