---
reader: developer or agent changing bfb code
---

# Code shape: auditing for cramming, and when to split

In bfb, cramming means a whole subsystem living inside one `initX()` or `mountX()` closure, not long procedures.

- Every inner function sees every variable.
- A new feature costs one more inner function and one more `let` in the same scope.
- Nothing pushes back, because nothing has to be passed or exported.

This page covers the check that stops closures growing, how to audit, and when a split is worth it.

## The fence: `js-long-function`

`node e2e/check-system.mjs` counts, for each function in `src/` (subfolders included), the lines it runs past 300. Each long function is its own entry in the baseline and may only go down, so growing one by a line fails even if another shrank, and a new long function fails at once.

| Command | What it does |
|---|---|
| `node e2e/check-system.mjs` | Fails when any count rose |
| `node e2e/check-system.mjs --long` | Lists every function that counts, its length and why it is not excused |
| `node e2e/check-system.mjs --update` | Locks in the lower counts after a split |

When the check fails on your change, the fix is almost always to put the new code in its own module (see "How to split" below), not to excuse the function.

### Excusing a function that must be long

Some functions are one algorithm read top to bottom, and cutting them scatters one idea across files:

- a parser
- a renderer that walks a document in order
- a dispatch table

Those may step out. Stepping out is cumbersome on purpose, so it is used only when true. It needs both of:

1. A comment directly above the function, starting `long-on-purpose:`, with a reason of at least 12 words.
2. An entry in `e2e/long-functions.json`, keyed by the name `--long` prints (`file.ts:name`, `file.ts:Class.method`, `file.ts:obj.member`), with a whole-number `cap` (the most lines it may grow to) and the same reason, word for word:

   ```json
   { "parser.ts:parseBlocks": { "cap": 360, "why": "one block parser that walks the document in order; cutting it scatters the state machine" } }
   ```

A function past its cap counts again. Raising a cap is a visible diff to the ledger, so a reviewer sees it.

Not a valid reason: "it is the setup for X", "everything here shares state", "splitting is risky". Those describe a god closure, which is the thing the fence exists to shrink.

## Auditing

1. **List the long closures** with `node e2e/check-system.mjs --long`. For each, count inner functions, shared `let`s and listeners. Shared `let`s are the real cost, since every inner function can read or write each one.
2. **Find candidate seams.** A seam is a run of inner functions that serve one feature and are called from one or two places. Examples: find, drag and drop, history, save and conflicts.
3. **Trial-cut each seam before proposing it.**
   1. Move the block into a scratch file, `src/zz-probe.ts`.
   2. Run `npx tsc --noEmit --noUnusedLocals false --noUnusedParameters false`.
   3. Each `Cannot find name` is a value the block needs from the closure.
   4. Cut the other way (the closure without the block) for the names that flow back.
   5. `git restore` the file and delete the probe.
4. **Read the count.**

   | Seam needs | Call |
   |---|---|
   | Nothing, or plain values only | Split. It was a pure function hiding in a closure. |
   | A handful of values, few or none mutable | Split, passing a small typed `parts` object. |
   | Many names, several mutable `let`s | Do not split. The split only moves the tangle into a parameter list. The real fix is giving that state a type and one owner, which is a redesign, planned on its own. |

5. **Look one layer up for shared shapes before writing anything new.** Grep for the same job done twice (rename in place, file-kind checks, menus). Merge when there are real callers on both sides and the versions do the same thing. Leave them when one does more (the sidebar's drag drops into folders; `reorderable` does not), since merging would add options no caller needs.
6. **Write it up** under `.claude/output/<date>-code-audit/` with the trial-cut table, so a later audit does not redo a cut that already said no.

## How to split

Copy the shape `ask-list.ts` uses for `ask-panel.ts`. No new framework, event bus or class hierarchy.

| Part | In `ask-list.ts` |
|---|---|
| Entry point | `mountChatList(parts)` |
| What it takes | `ChatListParts`, a type holding the few values it needs |
| What it returns | the handful of functions the closure still calls |

- One split per commit, with the walk that covers the area run in dark and light.
- Pure logic that falls out of a split (like `readPage` in `page-mode.ts`) gets a unit test in a new test file for that module.
- After the split, `node e2e/check-system.mjs --update` locks in the lower total.

## Not worth splitting

- A long function that reads straight down (`renderMarkdown`, the notes host's flat `op_` handlers). Excuse it instead.
- A file that is long but flat: many short top-level functions found by name are easy to navigate.
- Code whose split would need new options that no caller uses ("for flexibility"). That is speculative, and it is the same cramming in another form.
