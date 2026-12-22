---
reader: the owner, then a developer giving an action a key
---

# Keys

Every action in bfb has one row in the key map. The row holds the action's name, its icon, its keys, where it works, the control on screen that does the same thing, and the Settings row it changes. Everything that shows, runs or counts a key reads that row. When you change a key in Settings, the tooltip, the badge, the menus, Settings, the palette and Help all update, because no part of the app writes a key by hand.

```
                         ┌──────────────── one row in the key map ────────────────┐
                         │ name · icon · keys · place · control · setting it sets │
                         └──────────────────────────┬──────────────────────────────┘
        ┌──────────────┬──────────────┬─────────────┼──────────────┬──────────────┬──────────────┐
     listener       tooltip         menus        Settings       palette (⌘K)     key use
   runs it by key  "Wrap  z"     "Copy path y"  "Mode  t"     run it, pick a    counts key,
   in its place    and ⌥ badge   (file menu)    and Keyboard   value, open its   click and palette;
                                                 page           Settings row      shows clicked often
```

## How a tooltip reads

| Part | Rule |
|---|---|
| Name | What it does, in a few words. A button that shows its words has a tooltip only when there is more to say |
| Second line | One fact, after ` · ` or as `Talk: note, question or search`. A comma never splits |
| Key | Drawn from the row, and left out where the page does not answer it |

## The six parts

| Part | What it means | Today |
|---|---|---|
| **Action** | The thing done, with its name and icon. The row holds both, so the palette, Help and the design page draw the same icon and words. | Every action. The code that does it is bound by the module that owns it. |
| **Listener** | One key handler for the whole app. It knows where the keyboard is (the listing, a file page, the editor, a dialog), so one key can mean different things in different places without clashing. | Every key. Key sequences such as `g h` show a hint of what comes next. |
| **Tooltip and badge** | A control's tooltip shows its key, and holding ⌥ puts a badge under every control on screen that has one. Both read the row, so they show the current key. | 80 controls, on served decision pages too. No title carries a key written by hand; `tests/ui-words.test.ts` fails on one. |
| **Menus** | A menu row that does the same as an action shows that action's key. | The right-click file menu (Preview, Rename, Copy path, Copy name, Keep as tab). The tab list shows its jump keys. |
| **Settings link and value pick** | A Settings row shows the key that changes it. The palette can set a setting by name ("Palette: Ocean") or open Settings at its row ("Settings: Movement"). | Mode, Hidden files, Sidebar, Reading width and Detail show their keys. Mode, Palette, Shape, Colours and Movement can be picked from the palette. |
| **Key use** | bfb counts, on this Mac only, how each action is run: by key, by a click on its control, or from the palette. Settings, Keyboard lists first the actions you click often that have a key. | Working. An action appears there once it has been clicked at least 5 times and more often than its key has been pressed. |

Keys can be changed in Settings, Keyboard. A key already in use says who has it, and you can take it, share it where both work in different places, or cancel.

## Giving an action a key

1. Pick a key no other action uses in the same place. Settings, Keyboard tells you who has it, and the key map test fails on a clash.
2. Add the row with its name, group, keys, place and icon. If a control on screen does the same thing, name it as the row's control. If the key changes a setting, name the Settings control.
3. Bind the code that does it. If pressing the control is all the action does, skip this: a row with a control and no code presses the control.
4. Write the control's tooltip without the key. A control that repeats, such as the Note button on every card, goes in the row's `named`: its tooltip shows the key, and the key does not press it. Only Esc and Enter for one box are written in its title, as in "Cancel (Esc)". Where a key appears in text, such as an empty list's "Press n", draw it with the key cap helper.

The key then works, and the tooltip, badge, menu, Settings, palette, Help and key use all follow.

## What is not through the rows yet

| Gap | Why it matters | Next step |
|---|---|---|
| Nested menus, such as the right-click menu's view row and Open with | They are built by hand, so a sub-row cannot show a key | One builder that makes a menu, and its sub-menus, from actions |
| Value picks in the palette cover only the Look settings | Browse and Reading choices, such as Sort, Group and Width, still need Settings | Add them to the same list; each needs only its values and how to set them |

## For keys across every app

The one list of keys and behaviours the owner's apps share is `~/.claude/conventions/shared-keys.md`. bfb keeps to it. What it means here:

- Every search box answers the same way: the best match is selected while you type, ↑ ↓ move the selection and the cursor stays in the box, Enter opens it, the first Esc clears and the second leaves. The listing's filter does it in `src/filter-box.ts`, the search window in `src/result-cursor.ts`, find on a page in `src/find-in-page.ts`.
- ⌘/ shows the keys from anywhere, typing included, and ⌘Z runs an Undo while a message offers one. Both are in `src/shared-keys.ts`.
- A tooltip opens on a button reached with Tab as well as under the pointer.
- ⌘F is ours in a folder. On a file page Chrome's own find opens, and `/` is bfb's.
- 1 to 9 pick an option on a decision page. In a folder a number follows a letter: `e` for a tab, `g` for a list, `v` for a depth.

## Settled

- Dark or light is `t` in every app. Keep a tab is `m`. Single letters, `?` for help, `/` to find and ⌘K for commands follow common web apps such as GitHub, Linear and Gmail.
- Every menu shows keys where a row has one: the file menu, the tab menu, the sidebar's note menu, Expand to a level and the selection menu. Each draws its cap with `keyCap`, so a moved key moves there too.
- "Clicked often" in Settings, Keyboard also lists controls with no key and offers a free one. **Use** gives it; the control joins the map under "Your keys" and is bound like any button row. A suggestion is a letter of its name first, then any letter, then ⇧ with a letter, and never a key another row uses anywhere.

## Sources

- Key rows: `src/keymap.ts`, with `icon`, `button` and `setting` on each row.
- Listener, palette and a control's row: `src/commands.ts` (`dispatch`, `bindButtons`, `rowOfButton`, `iconFor`).
- Changed keys, key caps and repainting them: `src/key-overrides.ts` (`currentKeys`, `keyCap`, `repaintKeyCaps`).
- Settings links and palette picks: `src/setting-actions.ts`. Key use: `src/key-use.ts`. Settings, Keyboard: `src/settings-keys.ts`.
- Tooltips: `src/tooltip.ts` draws them and `src/commands.ts` (`tipKeys`) names their keys. ⌥ badges: `src/focus-nav.ts`. File menu rows: `src/file-menu.ts`.
- Checks: `tests/keymap.test.ts` and `e2e/keys-walk.mjs`.
- Theme key on decision pages: `src/keymap.ts`, the `dp-theme` row. Written 2026-12-18.
