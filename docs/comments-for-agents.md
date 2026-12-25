# Comments on files, for agents and other tools

People comment on files from better-file-browser, the way they would in a
Google Doc: Markdown, code and other text, web pages and pictures. Agents read and answer those comments from a terminal with
`bfb-docs`. This page is the contract both sides rely on.

## Where comments live

A document's comments sit in a JSON companion file next to it.

| Thing | Where | Rule |
|---|---|---|
| Comments of `plan.md` | `plan.md.bfb.json`, same folder | Read it freely. Change it only through `bfb-docs`, which takes a lock, merges other writers and never drops a thread. |
| Comments of a picture `shot.png` | `shot.png.bfb.json` | Same rule as `plan.md`. Threads stand on a point (`--at`) or a box (`--box`). |
| Companion file in a git repo | same place, listed in the clone's `.git/info/exclude` | Kept out of git unless the repo runs `bfb-docs config commit on`. |

A comment never changes the document. The one exception is a person pressing
Accept on a suggested edit in the browser. That replaces the quoted words and
keeps a backup.

## The commands an agent needs

```
bfb-docs comments inbox                         # threads waiting on you, in every document bfb has indexed
bfb-docs comments list plan.md                  # open threads in one file (--all for done ones too)
bfb-docs comments show plan.md <thread>         # one thread in full
bfb-docs comments reply plan.md <thread> "..."  # #tag, @mention, @due 2026-11-03 and /done work in the text
bfb-docs comments done plan.md <thread> "what you did"
bfb-docs comments tag plan.md <thread> risk     # untag removes one
bfb-docs comments new plan.md --quote "exact words in the file" "your comment"
bfb-docs comments new plan.md --whole "your comment"   # about the whole doc, no quote
bfb-docs comments new shot.png --box 10,20,30,40 "..." # box: x,y,w,h, percent of the picture's width and height
bfb-docs comments new shot.png --at 50,50 "..."        # point: x,y, same percent units
bfb-docs comments suggest plan.md --quote "exact words" --replace "new words" "why"
```

The owner reads the drawn page, which shows no line numbers. In a reply, quote
the words you mean. Never write "on line N".

- `--json` on any command gives machine-readable output.
- A thread id can be cut to its first 6 or more characters.
- `bfb-docs whoami` shows who you write as: your claude-ipc alias, or your session id when you have none.

## When you move or rewrite commented text

A thread holds on to the words it quotes. After an edit bfb looks for them
again, and each thread ends up in one of these states:

| State | When |
|---|---|
| anchored | The words are where they were, or text was added above or below them. |
| moved | A paragraph moved within the file, or a sentence was reworded in place. |
| detached | The words are gone. The thread keeps the place it was near and waits to be placed again. |
| ambiguous | The same words stand in several places and nothing says which. |

Placement is best effort. After any edit that touches commented text, run the steps below.

If you moved, reworded or deleted text that has comments, put the threads back
before you finish:

```
bfb-docs comments reanchor plan.md              # where every thread is now (anchored, moved, detached); saves nothing
bfb-docs comments attach plan.md <thread> --quote "the words it is about now"
bfb-docs comments move plan.md <thread> other.md --quote "the words in other.md"
bfb-docs comments reanchor plan.md --write      # save the places it found, once they look right
bfb-docs comments doctor .                      # comments whose document you renamed or moved
bfb-docs comments relink plan.md.bfb.json new-name.md
```

- Rewrote a sentence: `attach` the thread to the new wording.
- Moved a section to another file: `move` the thread; its replies, tags and
  status go with it.
- Renamed or moved the file itself: `doctor`, then `relink`.
- Deleted what a thread was about: leave it detached and say so in a reply.
  The owner can place it again from the comments panel.

The owner can also place a thread by hand in the browser: open it, press
"Change these words" beside the quote (⇧A), select the new words on the page,
then "Use these words". An ambiguous thread steps through its places instead.

## Paragraph for a project's CLAUDE.md

Paste this into a project whose files people comment on:

> **Comments on files.** Any file `X` (Markdown, code, a web page, a picture) may have
> review comments in `X.bfb.json` beside it, written by the owner in better-file-browser or by
> other agents. At the start of work, run `bfb-docs comments inbox` to see
> threads waiting on you, and `bfb-docs comments list X` before changing a
> file. Answer with `bfb-docs comments reply X <thread> "..."`.
> Close a thread with `bfb-docs comments done X <thread> "what you did"`
> only when you have done what it asked. When you move, reword or delete
> commented text, put its threads back before you finish: `bfb-docs comments
> reanchor X` shows where each one is, `attach` and `move` place them again
> (see docs/comments-for-agents.md in better-file-browser). To propose wording rather than change
> it, use `bfb-docs comments suggest`; never accept a suggestion yourself.
> Never edit or delete someone else's comment, never edit the `.bfb.json`
> file by hand, and never put comment markers in the file itself.

## Mentions

`@claude` puts a thread in every agent's inbox. `@claude:<alias>` puts it in
the inbox of the agent with that claude-ipc alias. `@user` is the owner.
Mentions do not message anyone; agents find them with `inbox`.

## Send

**Send** on a thread (or **⇧S**) does message an agent. The owner picks the
agent, and bfb's native host hands the thread to it through claude-ipc. The
message names the doc, the quoted words and every comment, and gives the
`bfb-docs comments show` and `reply` commands to answer with.

It goes out as a `request` with `bfb` as its source:

- Chrome runs the host outside any session, so the host names itself as the source and does not claim to be the owner.
- A request wakes an idle session. An `inform` would wait for its next turn.
- No reply to bfb is expected. The answer belongs in the thread.
