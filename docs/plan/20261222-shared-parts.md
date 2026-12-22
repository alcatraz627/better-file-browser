---
reader: the agent building it, then whoever reviews it
status: building
---

# Faster long documents, one set of parts, shorter functions

Go given by the owner on 2026-12-22 for the whole list. Each item is built, checked and pushed to `main` on its own, in this order. A closing adversarial review covers all of them.

## Numbers to beat (measured 2026-12-22, headless Chrome, `.claude/perf.mjs` and `.claude/perf-long.mjs`)

| What | Before | Target |
|---|---|---|
| Markdown, 1,500 sections, first drawn | 2,125 ms | under 1,000 ms |
| Markdown, 150 sections | 321 ms | no slower |
| Filter keystroke, 5,000 files | 73 to 110 ms | under 50 ms |
| `say-form.js` and `panel-search.js` | 382 KB and 392 KB | one shared bundle, under 200 KB |
| `site-tools.js`, on every website | 70 KB | no larger |
| Functions over 300 lines | 12, longest 1,065 | every seam that cuts cleanly is out; the total over the limit at least halved |
| `!important` / raw colours in CSS | 93 / 76 | under 40 / under 30 |

## What must survive

These are surfaces and promises that exist today. Each has the check that would catch its loss.

| Survives | Check |
|---|---|
| The site never sees what is searched, said or listed | `site-tools-walk` ("the page cannot read the find box"), `site-say-walk` ("the site cannot read what was said") |
| Only a person starts the microphone | `site-say-walk` ("a click made by the page does not start it") |
| The site panel: find box, dark mode modes and default, form, marks with copy, delete and undo, keys, all pages, Home, Settings | `site-tools-walk` |
| Pins, badges, highlights and the note card on the page | `site-tools-walk` |
| Find, comments, contents, heading tabs, links to a heading, print, export and place-keeping in a long document | `comments-*-walk`, `heads-*`, `export-walk`, `smoke` |
| Nothing said is ever submitted | `voice-walk`, `site-say-walk`, `dp-web-walk` |
| Every key and tooltip | `keys-walk`, `tests/ui-words.test.ts` |
| Phone page and served decision pages, built from the same source | `dp-web-walk`, `phone-*-walk` |

## 1. Diagram keys

gcc's diagram viewer now keeps its keys in `data-key`. Run `npm run sync:diagram` and make the tooltip read `el.dataset.key` in the same commit. Check: a diagram's Zoom in tooltip shows `+`.

## 2. Long documents

Blocks of `.fe-md` off screen are not laid out or drawn (`content-visibility: auto`, with a remembered size). Print and export must draw everything. Anything that measures blocks off screen has to be checked: comment highlights and their counts, jump to a heading, the contents list following the scroll, find's matches and its scroll, the editor's paired scrolling, keeping the reader's place on reload.

## 3. The website panel, on bfb's own parts

The panel becomes a page of the extension in a frame, as the find box inside it already is, so it uses bfb's stylesheet, controls and tooltips. The content script keeps only what has to be on the page: pins, badges, highlights, the note card, dark mode and the form's fields. They talk over a port opened by the content script, as `say-wire.ts` does.

- Find a doc moves from its own frame into the panel page. The spoken form's card uses the same bundle.
- The note card and hints stay on the page. Their colours and sizes come from the same tokens as bfb, written into the overlay at build time, not copied.
- The panel opens as fast as today (under 150 ms to its first drawing).

## 4. Lighter frames

`frameLook` takes only the stylesheet parts a frame uses. The parts already are separate files in `src/css/`.

## 5. Functions over 300 lines

By `docs/code-shape.md`: trial-cut each seam, split where it needs a handful of values, and leave it where it needs many changing ones, with the table of cuts kept in `.claude/output/20261222-code-audit/`. A split is not forced to reach a number. One function a commit, comments first, then sidebar, listing, editor, chat, then the other seven. A split moves code and changes no behaviour: the walk for that area passes before and after, unchanged. `e2e/system-baseline.json` goes down with each.

## 6. Leftover styling

While in each area: raw colours become tokens, and an `!important` goes when the rule it fights is gone. Contact sheets of every main screen in dark and light, before and after (`e2e/audit-shots.mjs`).

Where it stands: in bfb's own screens the only raw colours outside the token files are the phone's backdrop and the colour wheel. What the counter still finds is in print, exported pages and website styles, which have to win over a page bfb did not write, so those counts are not chased further.

## 7. Filter speed

Find where the time goes first. The list should only build rows that show.

## 8. Voice where there are forms

Settings and a note's details get Speak through the same reader (`form-fields.ts`) and card (`said-card.ts`). It fills and lists with Undo, as elsewhere. Settings that hold a path to run or a command are left out. Built: `settings-speak.ts`, `note-speak.ts` and the flow they share, `speak-into.ts`.

## 9. One "what changed" card

Where bfb changes several things at once it shows the same list with Undo: renaming or merging a tag, and saved AI file changes. Built: `changed-card.ts`, used by both, by `tag-rename.ts` and by `ask-edit-sum.ts`. A single AI change keeps its own card, which already has Save and Undo; the shared one appears when an answer saved two or more.

## Out of scope

Pi access and the Web Store, on hold by the owner. Common keys across apps were done separately the same day.
