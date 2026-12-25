# Keyboard

Every action has a key. Three ways in:

| | |
|---|---|
| <kbd>⌘K</kbd> | **Command palette.** Type any action or place, then <kbd>↩</kbd>. <kbd>⌥↩</kbd> keeps a place as a background tab. |
| <kbd>?</kbd> | **Keyboard map.** A keyboard you can hover: a row lights its keys, a key lists its actions. |
| hold <kbd>⌥</kbd> | **Key badges.** Every button with a key shows it. |

Two habits cover the rest:

- **Areas.** <kbd>F6</kbd> walks sidebar, tabs, path bar, toolbar and listing. Inside an area the arrows move, <kbd>↩</kbd> acts and <kbd>Esc</kbd> returns to the listing.
- **Sequences.** <kbd>g</kbd> goes somewhere, <kbd>v</kbd> picks a view, <kbd>s</kbd> sorts. A pill shows what can follow.

Single letters work when no text box has focus. Chrome keeps <kbd>⌘T</kbd>, <kbd>⌘W</kbd> and <kbd>⌘L</kbd>.

These are the keys bfb ships with; Settings, Keyboard changes any of them. The build writes this file from `src/keymap.ts`, so edit that and not this.

## Anywhere

| Action | Keys |
|---|---|
| Command palette | <kbd>⌘K</kbd> |
| Keyboard map | <kbd>?</kbd> |
| Keyboard map, while typing too | <kbd>⌘/</kbd> |
| Undo, while a message offers it | <kbd>⌘Z</kbd> |
| Settings | <kbd>,</kbd> |
| Show keys on screen | hold <kbd>⌥</kbd> |
| Next area | <kbd>F6</kbd> or <kbd>⌃`</kbd> |
| Previous area | <kbd>⇧F6</kbd> or <kbd>⌃⇧`</kbd> |
| Sidebar on or off | <kbd>\</kbd> |
| Dark or light | <kbd>t</kbd> |
| File feedback | <kbd>⇧F</kbd> |
| Talk: into this text box, or choose where it goes | <kbd>⌥M</kbd> |
| Close, or step back | <kbd>Esc</kbd> |

## Go

| Action | Keys |
|---|---|
| Parent folder | <kbd>⌫</kbd> or <kbd>⌘↑</kbd> or <kbd>h</kbd> |
| Home | <kbd>g</kbd> then <kbd>h</kbd> or <kbd>e</kbd> then <kbd>0</kbd> |
| Type a path | <kbd>l</kbd> |
| Open the typed path as a background tab | <kbd>⌥↩</kbd> |
| Open a file or folder | <kbd>o</kbd> |
| Save or unsave folder | <kbd>b</kbd> |
| Copy a link to this page | <kbd>⇧L</kbd> |
| Copy the path of this page | <kbd>⇧P</kbd> |
| Open this page with another app | <kbd>⇧X</kbd> |
| Terminal here | <kbd>`</kbd> |
| Copy terminal command | <kbd>⇧`</kbd> |
| Focus the listing | <kbd>g</kbd> then <kbd>l</kbd> |
| Close the sidebar over the page, or go back to the listing | <kbd>Esc</kbd> |
| Folder menu of a path crumb | <kbd>↓</kbd> |
| Focus the sidebar | <kbd>g</kbd> then <kbd>s</kbd> |
| Focus the tabs | <kbd>g</kbd> then <kbd>t</kbd> |
| Focus the toolbar | <kbd>g</kbd> then <kbd>b</kbd> |
| Focus the path bar | <kbd>g</kbd> then <kbd>p</kbd> |
| Home | <kbd>g</kbd> then <kbd>0</kbd> |
| Places | <kbd>g</kbd> then <kbd>1</kbd> |
| Saved | <kbd>g</kbd> then <kbd>2</kbd> |
| Notes | <kbd>g</kbd> then <kbd>3</kbd> |
| History | <kbd>g</kbd> then <kbd>4</kbd> |
| Search | <kbd>g</kbd> then <kbd>5</kbd> |
| Search in a large window | <kbd>g</kbd> then <kbd>f</kbd> |
| Ask | <kbd>g</kbd> then <kbd>6</kbd> |
| Dock the chat at the right, or put it back | <kbd>g</kbd> then <kbd>d</kbd> |
| Comments | <kbd>g</kbd> then <kbd>7</kbd> |
| Decisions | <kbd>g</kbd> then <kbd>8</kbd> |

## Listing

| Action | Keys |
|---|---|
| Move | <kbd>↑</kbd> or <kbd>↓</kbd> or <kbd>k</kbd> or <kbd>j</kbd> |
| Select upward | <kbd>⇧↑</kbd> |
| Select downward | <kbd>⇧↓</kbd> |
| First item | <kbd>Home</kbd> or <kbd>g</kbd> then <kbd>g</kbd> |
| Last item | <kbd>End</kbd> or <kbd>⇧G</kbd> |
| Page up | <kbd>PgUp</kbd> |
| Rename the file | <kbd>F2</kbd> |
| Move the selected to the Trash | <kbd>⌘⌫</kbd> |
| Page down | <kbd>PgDn</kbd> |
| Open | <kbd>↩</kbd> or <kbd>⌘↓</kbd> |
| Keep as a background tab | <kbd>⌥↩</kbd> |
| Open in a Chrome tab | <kbd>⌘↩</kbd> |
| Preview | <kbd>Space</kbd> |
| Expand folder (Tree) | <kbd>→</kbd> |
| Collapse folder (Tree) | <kbd>←</kbd> |
| Expand all (Tree) | <kbd>⇧→</kbd> |
| Collapse all (Tree) | <kbd>⇧←</kbd> |
| Expand 1 to 9 levels (Tree) | <kbd>v</kbd> then <kbd>1…9</kbd> |
| Filter opens folders (Tree) | <kbd>v</kbd> then <kbd>f</kbd> |
| Item menu | <kbd>x</kbd> or <kbd>⇧F10</kbd> |
| Select all | <kbd>⌘A</kbd> |
| Keep only the last one selected | <kbd>Esc</kbd> |
| Copy selected paths | <kbd>⌘C</kbd> |
| Copy path | <kbd>y</kbd> |
| Copy name | <kbd>⇧Y</kbd> |
| Filter | <kbd>/</kbd> or <kbd>⌘F</kbd> |
| New note | <kbd>n</kbd> |

## View

| Action | Keys |
|---|---|
| Details | <kbd>v</kbd> then <kbd>d</kbd> |
| List | <kbd>v</kbd> then <kbd>l</kbd> |
| Tree | <kbd>v</kbd> then <kbd>t</kbd> |
| Tiles | <kbd>v</kbd> then <kbd>i</kbd> |
| Large icons | <kbd>v</kbd> then <kbd>g</kbd> |
| Gallery | <kbd>v</kbd> then <kbd>s</kbd> |
| Sort by name | <kbd>s</kbd> then <kbd>n</kbd> |
| Sort by modified | <kbd>s</kbd> then <kbd>m</kbd> |
| Sort by size | <kbd>s</kbd> then <kbd>z</kbd> |
| Sort by type | <kbd>s</kbd> then <kbd>t</kbd> |
| Reverse the order | <kbd>s</kbd> then <kbd>r</kbd> |
| Next grouping | <kbd>s</kbd> then <kbd>g</kbd> |
| Filter panel | <kbd>f</kbd> |
| Include subfolders | <kbd>⇧D</kbd> |
| Hidden files | <kbd>.</kbd> |
| Less detail, bigger items | <kbd>=</kbd> |
| More detail, smaller items | <kbd>-</kbd> |
| Standard detail | <kbd>0</kbd> |

## Tabs

| Action | Keys |
|---|---|
| Keep this place | <kbd>m</kbd> |
| Close | <kbd>w</kbd> |
| Pin | <kbd>p</kbd> |
| Previous or next | <kbd>[</kbd> or <kbd>]</kbd> |
| Jump to tab 1 to 9 | <kbd>e</kbd> then <kbd>1…9</kbd> |
| Reopen closed | <kbd>⇧T</kbd> |
| Move tab left | <kbd>⇧[</kbd> |
| Move tab right | <kbd>⇧]</kbd> |
| All tabs | <kbd>g</kbd> then <kbd>a</kbd> |
| Move between tabs | <kbd>←</kbd> or <kbd>→</kbd> |
| Drag the focused tab | <kbd>⇧←</kbd> or <kbd>⇧→</kbd> |
| Close the focused tab | <kbd>⌫</kbd> |
| Menu of the focused tab | <kbd>⇧F10</kbd> |
| Back to the tab it was opened from | <kbd>Esc</kbd> or <kbd>⌫</kbd> |

## Sidebar

| Action | Keys |
|---|---|
| Move | <kbd>↑</kbd> or <kbd>↓</kbd> |
| Switch lens (on the bar) | <kbd>←</kbd> or <kbd>→</kbd> |
| Open as a tab | <kbd>↩</kbd> |
| Background tab | <kbd>⌥↩</kbd> |
| Rename | <kbd>F2</kbd> |
| Tags | <kbd>#</kbd> |
| Remove | <kbd>⌫</kbd> |
| Move a Saved or Notes row | <kbd>⌥↑</kbd> or <kbd>⌥↓</kbd> |
| To the lens bar | <kbd>←</kbd> |
| Into the open lens (on the bar) | <kbd>⌥↓</kbd> |
| Fold a group | <kbd>Space</kbd> |
| Filter this list | <kbd>/</kbd> |
| Quote the selection or the part of a chat under the pointer into a chat | <kbd>q</kbd> |
| Tag chips | <kbd>g</kbd> then <kbd>#</kbd> |
| Preview a file | <kbd>Space</kbd> |
| Open in a Chrome tab | <kbd>⌘↩</kbd> |
| Note colour, pin and tags | <kbd>#</kbd> |

## Preview

| Action | Keys |
|---|---|
| Close | <kbd>Space</kbd> or <kbd>Esc</kbd> |
| Previous or next file | <kbd>↑</kbd> or <kbd>↓</kbd> or <kbd>←</kbd> or <kbd>→</kbd> or <kbd>k</kbd> or <kbd>j</kbd> |
| Open the page | <kbd>↩</kbd> |
| Keep as a tab | <kbd>m</kbd> |
| Files in this folder | <kbd>l</kbd> |
| Find in the file list | <kbd>/</kbd> |
| In Find: move through the files, clear it | <kbd>↑</kbd> or <kbd>↓</kbd> or <kbd>Esc</kbd> |
| Dock or float | <kbd>d</kbd> |
| Copy contents | <kbd>c</kbd> |
| Comments on a web page | <kbd>⇧C</kbd> |
| Ask about it | <kbd>a</kbd> |

## File page

| Action | Keys |
|---|---|
| Raw or rendered | <kbd>r</kbd> |
| Scroll a little | <kbd>k</kbd> or <kbd>j</kbd> |
| Top or end of the file | <kbd>g</kbd> then <kbd>g</kbd> or <kbd>⇧G</kbd> |
| Edit | <kbd>e</kbd> then <kbd>e</kbd> |
| Find in file | <kbd>/</kbd> |
| Comment on the selection or paragraph | <kbd>c</kbd> |
| Reply to the comment | <kbd>⇧R</kbd> |
| Contents, or the symbols of a code file | <kbd>⇧O</kbd> |
| Reading width | <kbd>⇧W</kbd> |
| Comments panel | <kbd>⇧C</kbd> |
| Icon and colour | <kbd>i</kbd> |
| Wrap long lines | <kbd>z</kbd> |
| Keep this file | <kbd>⇧M</kbd> |
| Export | <kbd>⇧E</kbd> |
| Headings as tabs | <kbd>⇧H</kbd> |
| Copy the file | <kbd>y</kbd> |
| Copy a link to the comment | <kbd>⇧K</kbd> |
| Copy the open comment, or else the comments shown, as a brief for an agent | <kbd>⇧B</kbd> |
| Send the comment to an agent | <kbd>⇧S</kbd> |
| Set a due date on the comment | <kbd>⇧U</kbd> |
| Change the words the comment sits on | <kbd>⇧A</kbd> |
| Previous or next part of a file in tabs | <kbd>⌥←</kbd> or <kbd>⌥→</kbd> |
| Previous or next comment | <kbd>⌥↑</kbd> or <kbd>⌥↓</kbd> |
| Let go of the comment being looked at or written, or close a floating Contents | <kbd>Esc</kbd> |
| Post or reply; with ⇧, also mark the thread done or reopen it | <kbd>⌘↩</kbd> or <kbd>⌘⇧↩</kbd> |

## Editor

| Action | Keys |
|---|---|
| Save | <kbd>⌘S</kbd> |
| Save and close | <kbd>⌘↩</kbd> |
| Bold, italic, code | <kbd>⌘B</kbd> or <kbd>⌘I</kbd> or <kbd>⌘E</kbd> |
| Move line | <kbd>⌥↑</kbd> or <kbd>⌥↓</kbd> |
| Copy line | <kbd>⌥⇧↑</kbd> or <kbd>⌥⇧↓</kbd> |
| Indent | <kbd>⇥</kbd> or <kbd>⇧⇥</kbd> |
| Undo, redo | <kbd>⌘Z</kbd> or <kbd>⌘⇧Z</kbd> |
| Link | <kbd>⌘K</kbd> |
| Strike, heading, quote, numbered list | <kbd>⌘⇧X</kbd> or <kbd>⌘⇧H</kbd> or <kbd>⌘⇧.</kbd> or <kbd>⌘⇧7</kbd> |
| Raw, split or rich | <kbd>⌘⇧P</kbd> |
| Rename this note | <kbd>F2</kbd> |
| Move this note to Trash | <kbd>⌘⇧⌫</kbd> |

## Decision page

| Action | Keys |
|---|---|
| Next card | <kbd>j</kbd> or <kbd>↓</kbd> |
| Previous card | <kbd>k</kbd> or <kbd>↑</kbd> |
| One card at a time, or all of them | <kbd>o</kbd> |
| Previous or next screen of this card | <kbd>←</kbd> or <kbd>→</kbd> |
| Bigger or smaller pictures | <kbd>=</kbd> or <kbd>-</kbd> |
| First card | <kbd>g</kbd> or <kbd>Home</kbd> |
| Last card | <kbd>⇧G</kbd> or <kbd>End</kbd> |
| Pick an option of this decision | <kbd>1…9</kbd> |
| Agree or disagree with this item | <kbd>a</kbd> |
| Record in this box, or stop | <kbd>r</kbd> |
| Say your answers, and have them filled in | <kbd>v</kbd> |
| Note on this card | <kbd>n</kbd> |
| Note fields on every card | <kbd>m</kbd> |
| Notes for Claude at the end | <kbd>⇧N</kbd> |
| Only the cards you changed | <kbd>f</kbd> |
| Dark or light | <kbd>t</kbd> |
| Show the answer as it will be sent | <kbd>p</kbd> |
| Copy the answer | <kbd>c</kbd> |
| Send the answer, or replace the one sent | <kbd>s</kbd> or <kbd>⌘↩</kbd> |
| Shrink grown pictures, or leave the note you are typing in | <kbd>Esc</kbd> |
| Previous or next picture in the large view | <kbd>←</kbd> or <kbd>→</kbd> |

## Menus and dialogs

| Action | Keys |
|---|---|
| Move in a menu | <kbd>↑</kbd> or <kbd>↓</kbd> |
| Pick | <kbd>↩</kbd> |
| Dialog pages | <kbd>[</kbd> or <kbd>]</kbd> |
| Say what to change in Settings | <kbd>v</kbd> |
| Next control | <kbd>⇥</kbd> |
| Change a choice | <kbd>←</kbd> or <kbd>→</kbd> |
