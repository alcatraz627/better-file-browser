# Front matter bfb acts on

Any Markdown file can start with a block of `key: value` lines between two `---` lines. bfb lists every key you write. It acts on the ones below and leaves the rest alone.

On the page, a key bfb acts on has a small mark, and its tooltip says what it does. A key or value that looks like a slip has a light dashed line. Where bfb can tell what you meant, click it and the file is put right. The editor marks the same lines in its gutter. Nothing is ever refused.

## In any Markdown file

| Key | Takes | What it does |
| --- | --- | --- |
| `bfb-view` | `feedback`, `resumes` | Opens the file in its own layout |
| `bfb-tabs` | `true`, `false`, `h1`, `h2`, `h3` | Shows headings as tabs; `true` picks the level |

## In notes

These are read in the notes folder, and in any file that has `pinned`, `pos` or `remind_at`. Elsewhere the same words are yours to use.

| Key | Takes | What it does |
| --- | --- | --- |
| `title` | text | The name shown in lists |
| `pinned` | `true`, `false` | Keeps the note on top |
| `color` | red, orange, yellow, green, teal, blue, purple, pink | The note's dot in lists |
| `tags` | `a, b` or `[a, b]` | Groups the note with others |
| `created`, `updated` | a date | When it was made, and last saved |
| `expires` | a date | Moves the note to Expired after this time |
| `remind_at` | a date and time | Rings then |
| `remind_repeat` | daily, weekly, monthly | How often it rings again |
| `remind_on` | mac, phone | The device that rings |
| `remind_persist` | `true`, `false` | Rings until you dismiss it |
| `agent`, `source`, `url`, `device` | text | Who or what it came from |
| `reminder_id`, `pos` | written by the apps | Leave these alone |

## Why some keys start with `bfb-`

The prefix is for keys that only bfb understands. Keys that Switchboard and the phone also read (`pinned`, `tags`, `color`) have no prefix, because they belong to the shared notes format. Two benefits: a `bfb-` key can be checked for spelling in any file, and it can never clash with a key some other tool reads.

## A file in tabs

Any document can be read in tabs: pick **H1**, **H2** or **H3 tabs** in its toolbar. bfb remembers the choice for that file, and it wins over the front matter.

With `bfb-tabs: true`, bfb takes the highest heading level used more than once. With `h2`, every H1 and H2 is a tab. The title stays on top, and text before the first tab is a tab called Start.

- The contents card lists only the open tab: its headings, pictures and tables.
- <kbd>⌥←</kbd> and <kbd>⌥→</kbd> go to the previous and next part. The end of each part links to the next.
- A heading link, a comment or a reload opens the part it belongs to.
- Find looks through the whole file. A print has every part.
