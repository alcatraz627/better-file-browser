# Better File Browser (bfb)

A Chrome extension that turns `file://` folders and files into a full file explorer, with notes, comments, an AI chat and decision pages. The same code also serves the owner's phone over the tailnet. There is one user, who runs this folder as an unpacked extension all day, so a broken build breaks their browser.

## Start every session with the owner's feedback

Run `note standing` before any other work, every session. It prints `/Users/alcatraz627/Notes/feedback.md`, where the owner files bugs and ideas. Work its open items before queued plan work: newest date first, broken things before new ones. Reply under each item you touch and never tick a box (`.claude/rules/feedback-doc.md` has the format).

## Commands

| Do | Run |
|---|---|
| Build every bundle | `npm run -s build` |
| Type check | `npx tsc --noEmit` |
| Unit tests | `npx vitest run` |
| Extension loads and works in Chrome | `node e2e/smoke.mjs` |
| Shared parts are used, not copied | `node e2e/check-system.mjs` |
| One feature in a real browser | `node e2e/<feature>-walk.mjs` (`BFB_THEME=light` for light, `BFB_HEADED=1` to watch) |
| A phone change, on the test phone | `node e2e/redmi/stand.mjs`, then `python3 e2e/redmi/hand.py open:URL on:SELECTOR shot:NAME` (steps in the file's head) |
| A native host | `python3 native/test_<host>.py` |
| Several walks, by name or pattern | `node e2e/walks.mjs dp-web 'ask-*'` |
| What this change calls for | `python3 ~/.claude/scripts/suites/suites.py changed` |
| Is each promise to the owner watched | `python3 ~/.claude/scripts/suites/suites.py breaks` (slow; run it in the background) |

`tests/suites.json` lists every check and what a green run proves. Its `breaks` are promises to the owner: each one is broken in a copy, and its check has to fail. A new promise gets a row there. A new walk belongs to a row by its name; one no row names still runs before a release.

Walks need Chrome for Testing once: `npx @puppeteer/browsers install chrome@stable`. Branded Chrome ignores the flag that loads an extension.

## Layout

| Path | What it is |
|---|---|
| `src/` | All TypeScript. `main.ts` starts a page, `app.ts` is the context modules share, `page.ts` is the shell's HTML. The README lists the rest. |
| `*.js` in the root, `assets/web/`, `assets/dp-web/`, `assets/page-shot.js` | Built files, except `loader.js`. `build.ts` names each one's source. |
| `native/` | Python hosts Chrome starts for notes, files, AI and the terminal. `web_server.py` serves the phone. `protocol.json` lists every request the notes host answers. |
| `native/zbfb`, `native/bfb_docs.py` | The terminal commands `zbfb` and `bfb-docs`. |
| `docs/system/` | One page per shared part: button, dialog, list row, motion, services. Read the page before using or changing a part. |
| `docs/README.md` | Which docs are current and which are history. |
| `e2e/` | `harness.mjs` starts a throwaway Chrome profile with its own files, notes and hosts. |

## Rules that break things when missed

- **Build after every `src/` change and commit the bundles with it.** Chrome, the phone and decision pages load the built files as they are. `tests/bundles.test.ts` fails on a stale one. Never edit a built file.
- **No file or folder starting with `_` in the root.** Chrome then refuses to load the extension. Scratch files go under `.claude/`, which git ignores.
- **Work on `main` and push it directly.** No feature branches (owner, 2026-12-18). Run the checks under "Before calling work done" before each push, since main is what Chrome loads.
- **This repo is public.** No real notes, decision pages, customer names or tokens in code, tests or docs.
- **Tests never touch the owner's real files.** Walks use the harness's folders, never `~/Notes` or the real Chrome profile.
- **New code goes in its own module, not into a long `initX()`/`mountX()` closure.** `check-system` fails when any top-level function past 300 lines grows. Excusing one takes a `long-on-purpose:` comment and a capped entry in `e2e/long-functions.json`, and is only for a single algorithm read top to bottom. `docs/code-shape.md` has the rules and how to split.
- **The content script cannot read files or reach native hosts itself.** On `file://` pages it asks `src/background.js`, which can.

## One owner for each job

`e2e/check-system.mjs` counts anything done outside these, and the counts may only go down.

| Job | Goes through |
|---|---|
| Opening a place or changing the address | `nav.ts` |
| Remembering a value | a `Pref` from `storage.ts` |
| Menus, popovers, Esc and outside clicks | `layer.ts` |
| Keys | `keymap.ts` and `commands.ts` |
| Words for a failure | `errorText` in `errors.ts` |
| Watching a file for changes | `watch.ts` |
| Drawing a file | `renderFile` in `formats.ts` |
| Selects, switches, segmented controls | `controls.ts` |
| Icons | `control-icons.ts` |
| Sizes, colours, spacing, layers | the tokens in `src/css/frame.ts` (palettes in `src/css/base.ts`); `styles.ts` joins the parts in order |
| Anything that moves | the tokens, or `motion.ts` |

## How it should look

- One soft aurora behind tinted glass. No ornaments, no loud gradients, no flat grey.
- A button is one to three words with an icon and a proper variant. A tooltip is one short line that adds something. A status is a word or a number, never a sentence.
- Match the siblings. A new row, toolbar or chip uses the shared part that the sidebar, preview window, side panel and file page already use.
- The owner judges what is on screen. Open the change in a browser, in dark and light, and look at the picture before calling it done.

## Before calling work done

1. `npm run -s build`, then `npx tsc --noEmit`, `npx vitest run` and `node e2e/check-system.mjs`.
2. The walk for the feature you changed. A fix adds one check that fails without it, to the test or walk that already covers the area.
   A phone change is also used on the Redmi: the real keyboard leaves 507 px, and the walks only imitate it.
3. `node e2e/smoke.mjs`, and `ls -a` on the root for a stray `_` file.
4. Update `src/help.ts` and the README when a key, gesture or setting changes.
5. Reply in the feedback doc, and tell the owner to reload the extension.

## Things that catch people out

- A walk that fails once may be a real bug or a busy Mac. Run it alone before deciding. Do not edit `src/` while a walk runs, since some walks read the built files late.
- `help.ts` is one template literal, so its text cannot hold backticks.
- A `Pref`'s `onChange` hears other tabs only. A live setting in the same tab needs its own call.
- Puppeteer needs `mouse.click(x, y, { count: 3 })` for a real triple click. `clickCount: 3` sends a single press.
- The phone server runs under pm2 as `bfb-phone` on port 5123, and csync relays that port to the tailnet. Turn it on and off from bfb's Settings.
- Lessons from past sessions are in `.claude/skills/runtime-notes.md`
