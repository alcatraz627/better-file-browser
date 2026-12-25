# Documentation map

Use [the project README](../README.md) for current controls, setup, and test
commands. The documents below have different purposes; older plans preserve
their original decision context and may describe a past version.

| Document | Use it for | Status |
|---|---|---|
| [Version 2.12](release-2.12.md) | User-facing changes in the current release | Current release |
| [Keyboard](keyboard.md) | Every key, written by the build from `src/keymap.ts` | Current |
| [Shared parts](system/) | One page for each part: button, dialog, list row, motion, services | Current |
| [Front matter](front-matter.md) | The fields bfb reads at the top of a document | Current |
| [Notes contract](notes-contract.md) | File format, saving, conflicts, and cross-tool use | Current, updated 2026-09-22 |
| [Following the shared notes spec](notes-spec-conformance.md) | Fixtures, Saved in the notes folder, sync state, reminders | Current, 2026-11-01 |
| [Doc views](doc-views.md) | Decision pages and directions docs: how the plugins work, how an answer reaches gcc, the checks | Current |
| [Site plugins](site-plugins.md) | bfb on ordinary websites: the Metro switch on Booking and Airbnb maps, and adding a plugin | Current |
| [Comments for agents](comments-for-agents.md) | Where comments on any file live, the `bfb-docs` commands, and a CLAUDE.md paragraph | Current |
| [Code shape](code-shape.md) | Auditing for crammed closures, the long-function check and its opt-out, how to split | Current |
| [Interaction map](interaction-map.md) | How the parts worked together in September 2026 | Historical; the gestures are in the mouse and key contract, the keys in Keyboard |
| [Mouse and key contract](mouse-key-audit.md) | What each click and gesture does, by surface | Current |
| [Architecture v2](architecture-v2.md) | URL, tab strip, and recovery design | Shipped design, with later sidebar notes |
| [Feature set](feature-set.md) | v2.8 product model and Notes design | Historical model with later corrections |
| [Highlighter plan](highlighter-plan.md) | Tokenizer design and test stages | Shipped through P4 in v2.10 |
| [Search improvements](plan/search-improvements.md) | v2.10 Find scope and acceptance cases | Implemented plan |
| [Adversarial UI review](plan/adversarial-ui-review.md) | Edge cases, fixes, and review evidence | Review record, 2026-09-22 |
| [Notes audit](notes-audit-20260922.md) | Notes checks and recorded limitations | Review record, 2026-09-22; no follow-up planned for this release |
| [Version 2.11](release-2.11.md) | User-facing changes in 2.11 | Past release |
| [Explorations](explorations.md) | Early file-page, tab, and Notes options | Historical exploration |
| [Modal survey](modal-survey.md) | Earlier panel and dialog research | Historical survey |
| [Saved places](saved-places.md) | Decision to merge Bookmarks and My Places | Historical proposal, resolved |
| [Sprint plan](sprint-plan.md) | v2.4 to v2.7 delivery record | Historical plan |
| [Usability v3 brief](plan/usability-v3-brief.md) | v2.9 release review | Historical brief |
| [Usability v3 plan](plan/usability-v3.md) | v2.9 design choices | Historical plan |

The in-app Help tabs are authored in `src/help.ts`. Update them with the README
when a gesture or setting changes.
