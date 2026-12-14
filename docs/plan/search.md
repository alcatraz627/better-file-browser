# Search

Search finds text and names in files, in one folder or the whole home folder. It
opens as a list in the sidebar (`g 5`) or as a large window with a preview (`g f`).

## What you can type

| You type | It finds |
|---|---|
| `winter berths` | Files that hold both words, in any order |
| `"pump room"` | Those words together |
| `-draft` | Leaves out files that hold the word |
| `/v\d+/` | A pattern. The `.*` button makes the whole box one pattern |
| `kind:docs` `kind:md,ts` `-kind:csv` | Only, or never, these kinds. Named kinds are docs, code, data and images |
| `changed:7d` | Files changed lately. Also `today`, `2w`, `3m`, `1y` or a date |
| `path:src` `-path:test` | Only, or never, paths that hold the words |
| `in:everywhere` | Where to look. Also `in:project`, `in:notes` or `in:~/Code` |

A filter becomes a chip once you type the space after it. The same filters are
in the funnel menu. Filters with no words list the files that match them.

## What it reads

- ripgrep reads the text and fd reads the names. Both must be installed
  (`brew install ripgrep fd`). Without ripgrep, the panel shows the command.
- The Mac's own index answers for PDF and Office files, with the file but no line.
  In a search of the home folder it also gives the first results.
- It skips what git ignores, installed packages, and linked copies of a repo. The
  **Ignored files too** filter brings them back.
- A search of the home folder leaves out app data, media and agent transcripts. It
  looks in Code, Documents, Desktop, Downloads and Notes first.
- It shows up to 400 files, and up to 20 lines from each.

On 15 December 2026 a project took about 0.2 seconds. The home folder showed its
first results in about 0.3 seconds and finished in about 11.

## How it is built

```
search-lens.ts    the panel, the window, the results
search-query.ts   what the typed words and filters mean (no screen)
search-client.ts  one search over a port; closing the port stops it
background.js     passes the port on to the native helper
find_files.py     runs ripgrep, fd and the index, and sends batches
```

The phone cannot stream, so it gets one reply after ten seconds at most.

## Shapes considered

1. **A form of conditions**, one row each, like a mail filter. It is clear, but slow
   to use, and it does not fit a sidebar.
2. **A page of its own.** It has room, but you leave the file you are reading.
3. **One box whose filters turn into chips**, the same in the sidebar and in a
   window. This is the one built. Typing is fast, the menu teaches the words, and
   the list stays beside the file you open.
