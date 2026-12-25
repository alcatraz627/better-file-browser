<div align="center">
  <img src="banner.svg" alt="Better File Browser: a clerk pulls a lamp cord and a grey file room turns into glass drawers that show what each file holds" width="100%"/>
  <br/><br/>
  <img src="chrome-badge.svg" alt="Chrome Extension v2.12" height="48"/>
  &nbsp;&nbsp;
  <img src="icon128.png" alt="Extension Icon" width="48" height="48" style="border-radius:10px;vertical-align:middle"/>
</div>

<br/>

A Chrome extension that replaces plain `file://` directory listings with a file explorer and renders supported files in the same page shell.

---

## Architecture

```
Chrome navigates to a file:// folder or supported file
        │
        ▼
┌─────────────────────────────────────────────────────────────┐
│  loader.js          (run_at: document_start)                │
│  └─ Prevents the default listing from flashing for folders │
└─────────────────────────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────────────────┐
│  content.js         (run_at: document_end)                  │
│  ├─ 1. Detect a listing or a supported file page            │
│  ├─ 2. Read the listing or file contents                    │
│  ├─ 3. Mount one shell with sidebar and page tabs           │
│  └─ 4. Attach file, search, preview, and Notes controls    │
└─────────────────────────────────────────────────────────────┘
        │
        ▼
┌──────────────┬──────────────────────────────────────────────┐
│  SIDEBAR     │  PATH BAR   / Users › alcatraz627 › Code     │
│              ├──────────────────────────────────────────────┤
│  Saved       │  PAGE TABS                                   │
│  Notes       ├──────────────────────────────────────────────┤
│  Recent      │  Toolbar: Find, sort, detail, view          │
│  Favorites   ├──────────────────────────────────────────────┤
│  System      │  Folder listing or rendered file page       │
└──────────────┴───────────────────────────────────────────────┘
```

---

## Features

### Views
| Mode | Description |
|------|-------------|
| **Details** | Full table — Name, Type, Size, Modified |
| **List** | Compact single-column rows |
| **Tree** | Folder rows expand in place; children load on demand |
| **Tiles** | Medium icon grid with name below |
| **Large Icons** | Oversized icon grid |
| **Gallery** | A large preview of the selected file over a strip of thumbnails; drag the line between them to size the thumbnails (keys `v s`) |

Switch with the toolbar buttons. Preference persists across sessions.

### Toolbar
- **Detail slider**: from Overview (few big items, names only) to Full detail (small items with type, size, date, tags and comments). Keys `=`, `-`, `0`.
- **View toggle** — Details / List / Tree / Tiles / Large Icons. Tree reads a folder when you expand it.
- **Filter**: narrows the folder on screen by name as you type, in every view
- **Hidden files** — show/hide dotfiles with one click
- **Terminal** — open current folder in Ghostty (or copy path to clipboard)
- **Theme** — dark / light toggle; kept in the extension's storage
- **Tinted glass on a soft sky**: what you read lies on one pane, over three dim glows that move slowly while the window is in front. Pick from 20 palettes, 8 gradients, 16 colour sets and 3 movements, or Random in any of them for another one each day ([how it looks and why](docs/plan/looks.md))

### Search, Home and Places
- **Search** (`g 5`, or `g f` for a large window): finds text and names in this folder, the project, your notes or your whole home folder. It takes exact words, words to leave out, patterns, and filters for kind, date and path. It needs `brew install ripgrep fd`. [What you can type](docs/plan/search.md)
- **Home** (`g 0`): the next thing to answer, what was written lately in this project, what else waits on you by project, and where you left off.
- **Places** (`g 1`): the folders in Finder's sidebar, kept up to date, and your disks. The **+** beside Disks adds a shared folder from a Pi, a NAS or another computer. It finds the ones on your tailnet and your network by itself, or takes an address. An added folder stays listed and says *off* while its device is away; a click joins it, with macOS asking for the password once, and opens it.

### File preview (Quick Look)
Select a file and press **Space** (or click the eye button on hover, or right-click → Preview) for a centered overlay that renders the file in place — Esc closes and ↑/↓ step between previewable files wherever you last clicked, inside an HTML page or a PDF too. The folder's other files are listed down its left side (**l** hides them), with Previous, Next and the place in the folder in the header. Renders by type:

| File type | Rendering |
|-----------|-----------|
| `.sh`, `.ts`/`.tsx`, `.py`, `.go`, `.rs`, `.sql`, `.yaml`, `.toml`, `.env`, CSS/HTML… | Syntax highlighting + line numbers. In TypeScript, JavaScript and Python, click a name to see where it is defined (here, in another file, or in a package) and every use in the file; **⇧O** lists the file's symbols; `#L42` in the address, or a click on a line number, names a line ([how](docs/plan/symbol-lookup.md)) |
| `.tsv` / `.csv` | Sortable table; numeric columns detected and right-aligned. A click on a cell cut short shows all of it |
| Excel (`.xlsx`, `.xlsm`, `.xls`) | The same table, a sheet at a time, up to 5,000 rows of each. Numbers and dates read as the sheet shows them |
| Word, PowerPoint, Pages, Numbers, Keynote, RTF | The document's pages, as Finder's Quick Look draws them. They run nothing and load nothing from outside the file |
| `.ipynb` | The notebook as a document: words, code, and what the code printed or drew |
| `.json` | Collapsible tree |
| `.jsonl` / `.ndjson` | One collapsible row per line; malformed lines badged |
| `.md` / `.mdx` | Rendered markdown: headings, code fences, Mermaid diagrams, aligned GFM tables, nested lists, GitHub alerts, footnotes, sanitized inline HTML, bare URLs as links; relative image/link paths resolve against the file |
| `.html` / `.htm` | The page itself in a sandbox, with a Page / Source toggle |
| Images | Fit-to-view, with pixel dimensions (W × H) |
| `.pdf` | Embedded PDF viewer |
| Audio / video (`.mp4`, `.webm`, `.mp3`, `.flac`…) | Native player |
| Fonts (`.ttf`, `.otf`, `.woff`, `.woff2`) | Multi-size glyph specimen |

A **copy** button in the header copies the full raw file contents. Previews fetch `file://` content through the background service worker (page-context `file://` XHR is CORS-blocked in current Chrome). The worker reads files only for `file://` pages and the extension's own pages.

### AI (local model) — optional
With the [local-models `lm` CLI](https://github.com/alcatraz627/local-models) installed, the preview gains an **AI bar**: **Summarize**, **Explain** (→ **Describe** for tabular files), and an **Ask** box. Answers stream in and render as markdown; closing the overlay cancels the generation. A status chip shows whether the model is warm/cold/down, and Settings, AI lists every model by family (this Mac, Gemini, GPT) with a switch for each, the **default model**, and a **Keep warm** switch (runs `lm warm on/off`). Local by default: the extension shells out to `lm` via a native messaging host, and the default model answers on this Mac. Local questions never search the web, whatever `lm` is set to do in a terminal. Models marked **remote** send the question and the file to Google (Gemini) or OpenAI (GPT); the model picker, Settings and the Ask lens tag them. Requires the `install.sh` step below.

The chat takes files from the folder (the clip), a screenshot pasted into it, or a file dropped anywhere on it. A copy of what you paste or drop stays in `~/Library/Application Support/better-file-browser/chat-files`. Files leave the box once sent; the pin on one keeps it for every question. In its large window, a file an answer links to opens beside the answer; from the sidebar or the dock the file opens as the page and the chat comes along.

An archive opens to look around in: its folders and files with their sizes at the left, the one you pick at the right. That covers zip, tar, 7z, rar, iso, pkg and deb, and the zips with another name, such as Android, Java and epub files. An Office file has a switch at its top right that shows its parts the same way. Nothing is unpacked to disk. A type bfb has no reader for still opens: text is coloured by guessing its comment marks and quotes, and anything else shows the words found in it and its first bytes. Each such type is noted with the files it came from; `zbfb feedback types` lists them.

**Move to Trash.** **⌘⌫** in the listing, or the right-click menu, sends the selected files to the macOS Trash, with **Undo** in the message. A folder, a hidden file or several at once ask first. Comments go and come back with their file.

**Paths in a document are links.** A file or folder written in code, such as `docs/plan.md`, links to what it names, looked for from the document's folder, then the project's, then beside it. Bare script names, patterns (`reports/*.csv`), a line (`main.ts:42`) and the end of a name after its fuller sibling (`-batch2.jsonl`) work too. Hover for a card: a document's first lines and sections, a table's rows and columns, a script's first comment, a folder's files, a picture. The card opens the file right there in the page or keeps it in a window. The document itself is never changed, and a path that names nothing stays text.

**Talk instead of typing.** Any text box you are in has a small microphone in its corner (**⌥M**): press, speak, press again, and the words go in at the caret. **Esc** drops them and **⌘Z** takes them out. Away from a text box the same key opens **Talk**, which works out whether you meant a note, a question for the chat, a search, a place to open or feedback, and waits for you to press one. "Remind me tomorrow at 4" sets the note's reminder. Nothing is ever sent for you. The words are made on this Mac by `lm hear` from the local-models toolkit; without it, the microphone says so. The words said in a decision page's recordings show under each take, and **Speak** (**v**) on such a page fills in the picks and notes from what you say, lists each change with **Undo**, and submits nothing. It works on the page served at localhost:5106 too. `lm hear form` on this Mac reads the words, in a few seconds.

**Speak into a form on any website.** Press **Alt+Shift+S**, or **Speak** in the page panel, say what goes in the form in one go, and press again. Each value lands in its field, a card lists what changed with **Undo**, and the words that found no field are shown to copy. It never submits, and it never reads a password, card or one-time-code field. The site is given only the values, not the recording or your words ([how](docs/site-plugins.md#speaking-into-a-form)).

**Speak to bfb itself.** The microphone in the Settings header (**v** while Settings is open) changes any switch, choice or slider on any of its pages: "light mode, wider lines, folders on top". **Speak** above an open note sets its title, tags, colour, pin, reminder and expiry. Each change is listed with **Undo**, which leaves alone whatever you edited since. Settings that hold a path, a command or a prompt, and the switch that puts bfb on the tailnet, cannot be changed by voice.

**What changed, with Undo.** Deleting a comment or a chat is done at once, with **Undo** in the message. Renaming or merging a tag in Settings lists every note and save it touched, and **Undo** pulls even a merge apart. When one chat answer saves two files or more, a card after it lists them with one **Undo** for all.

**On your phone and other devices**, bfb opens over your tailnet: turn on **Open on my phone** in Settings, Data. It reads, edits, comments, files feedback and asks like the Mac does. Five named tabs run along the foot, with Places, Saved, History and Search under **Files**, and the top bar's buttons sit behind its **…**. A folder shows each file on two lines, and a tap opens it. A picture opens in bfb's viewer: two fingers zoom it, a swipe goes to the next one, and its other tools are behind the **…**. Back closes whatever is open before it leaves a page. The floating bar holds what you do most: tap its round button to open or fold it, press and slide up to run down every action and let go on one, or hold it for a moment and drag to leave it at either side. Opening an app, a terminal or one of your own commands from there happens on the Mac, and Move to Trash uses the Mac's Trash, with Undo. Only devices signed in to Tailscale as you can open it at all. The button with the arrow in the top bar also copies the path as it is on the Mac.

**From a terminal**, `zbfb` does what a page does: `find` words, `ask FILE "question"`, `export FILE pdf`, `save`, `open`, read and move the tasks of a `DIRECTIONS.md`, and list the decision pages that wait. `ask` uses the default model and prompts below, keeps the chat under that file in bfb, and sends nothing online while **Only on this Mac** is on. `zbfb help` has the rest, and `zbfb help agent` is one page for agents.

**Standing prompts** go with every question. Write one for a family, a model or a folder in Settings, AI. They stack in that order, then folders from the outside in, and where two disagree the last one wins. A folder's prompt reaches every level below it, or only as many as you choose. Agents and scripts manage the same settings with `zbfb ai` (`zbfb ai -h`), and `zbfb ai which PATH` shows what a question about a file would carry. Both use `~/Library/Application Support/better-file-browser/ai.json`.

**Ask** in the sidebar is a chat about the file or folder you are on. A chat is kept from the moment you send, under its first question until you click the title and give it another, with the model in a small line below. The clock lists this file's chats or every chat, to open, star, rename or delete; a starred chat stays on top and is never dropped for age. The dock button (**g d**) puts the chat at the right of the page, full height, with the page live beside it, on every page until you put it back. The expand button opens the chat as a window: the same list beside it, or the file itself in the same viewer the preview uses. Opening another chat leaves an answer running; only Stop ends it.

One line above an answer says what the model is doing, then how long it worked, and opens to what it read, its thinking and its tokens. The pencil on a question edits it and **Ask again** repeats it: the last question is replaced, with **Undo**, and an earlier one goes on in a new chat, so nothing after it is lost. **Continue** asks for the rest of a stopped answer. A failed answer offers **Retry**, **Another model** and, when this Mac's model is not running, **Start**.

Ask can also **write and change files**. Say what you want ("add a packing list", "make this friendlier") and the answer carries a card with the change: what differs, the text, or the page it makes, and a large view. Nothing is written until **Save**. Beside Save you choose how far that goes: just this once, this file, or everything in its folder, for this session, an hour, a day or always. What you allowed saves without asking after that, with **Undo** on its card, and is listed in Settings, AI, File changes, where you can change its time or remove it. Hidden files such as `.env` always ask, and a file that changed meanwhile is shown again, never written over. The old text of a changed file is kept for 14 days.

### Keyboard
Every action has a key. **⌘K** opens the command palette (any action, tab, saved place, note, file here, Settings row or Help card). **?** opens a keyboard map you can hover. Holding **⌥** shows each button's key on screen. **F6** walks the areas (sidebar, tabs, path bar, toolbar, listing), and sequences like **g h** (home), **v t** (tree view) and **s m** (sort by modified) cover the rest. The full list is [`docs/keyboard.md`](docs/keyboard.md), written from `src/keymap.ts` by the build. **Settings, Keyboard** changes any of them.

**Settings preview.** Look, Browse and Reading show a small bfb window at the top. It changes as you change their settings. Look shows the sky and colours. Browse shows the listing's order, hidden files and where the preview opens. Reading shows a sample page; the die picks another. The eye button in the header folds the window away.

### Context menu
Right-click any row or tile for its menu: open it in Finder, a terminal, Zed, VS Code or with a command of yours, preview, save, rename, ask, copy its path, name, link or contents, keep it as a tab, or move it to the Trash. **Settings → Tools → File menu** chooses the rows and their order.

### Tabs
The strip above the toolbar is the working set of one Chrome tab: folders and files, shown on the explorer and on file pages. State lives in `sessionStorage`, so it survives refresh and navigation and ends with the Chrome tab. When a Chrome tab closes, its tabs are kept for a day and listed under **Recent**; a click adds them to the current strip, and nothing is restored on its own. **Recent** also lists the files and folders opened lately. Switching tabs from a page you never kept keeps that page as a tab. The place you are in shows as an italic tab until **m** or a double-click keeps it. **w** closes, **p** pins (pinned tabs sit first with no ✕), **[** and **]** step, **e 1** to **e 9** jump, the wheel over the strip steps one tab a notch and wraps, drag reorders (the tab follows the pointer, **Esc** puts it back), middle-click closes, the clock after the tabs lists the 20 pages opened lately (it goes to the tab here, or brings forward the Chrome tab that shows it, or opens a new one), and **…** on hover offers copy path, save, pin, close and close others. Every gesture and key is listed in [`docs/mouse-key-audit.md`](docs/mouse-key-audit.md). Navigation is real, so the address bar is always the active tab's location.

### Editing any text file
Add folders under **Settings → Notes → Editable folders** (comma-separated, `~` means home). A text file inside one gets an **Edit** button (**e e**) on its page: Raw shows the source, Split puts it beside the live render, Rich shows the render alone; anything other than Markdown edits as source. **⌘S** saves through the native host, which refuses paths outside the folder, binary files and files over 2 MB. Each save keeps the previous text for 14 days in `~/Library/Application Support/BetterFileBrowser/backups`. If the file changes on disk while you have unsaved edits, a banner offers **Load from disk** or **Keep mine**. YAML, SQL, CSV and XML files, which Chrome would download, open in their folder's page (`folder/#view=name`) and edit there.

### Sidebar
- **Saved**: one list of your folders. The ★ in the path bar saves or unsaves the current folder, and **+** saves it with the name open for editing. Double-click a label to rename, drag to reorder, ✕ to remove. Hover a row and press **#** to type comma-separated tags. Tagged folders group under a coloured heading, and clicking the heading's dot changes the colour. Bookmarks and My Places from earlier versions are merged in on first load.
- **Notes**: stays in the sidebar and offers folder setup until a Notes folder is selected (see below).
- **History**: the files and folders you opened lately.
- Click a section title to collapse its contents. Collapse choices persist across reloads; Settings can hide a list entirely. The folder icon beside Notes opens its folder.
- What you fold, hide and pick in the sidebar is kept in the extension's storage.

### Notes
The **Notes** section stays visible in the sidebar. Click **Choose folder** (or **Type it in Settings**) to select a local folder. The native messaging host must be installed to read or write it. Notes are ordinary `.md` files in that folder. Pinned notes come first, then notes with a shared `pos` order key, then the rest newest-created first; editing a note does not move it. The filter box matches titles, file names, colours and `#tags`; switch **Names** to **Deep** in the box to search the notes' text too.

Press **n** or click **+** to create an empty note. Clicking a note opens the editor in the preview panel, with source on the left and rendered Markdown on the right. The toolbar covers bold, italic, code, strikethrough, headings, links, quotes, bullet and numbered lists, tasks, tables, images and versions. ⌥↑↓ moves lines; ⌥⇧↑↓ duplicates them; Tab indents; Enter continues a list. Pasted, dropped, or chosen images are saved under `attachments/` and linked from the note.

**Saving:** A 1.5-second pause saves automatically. **⌘S** saves immediately, and closing a dirty editor starts a save. The header shows an unsaved dot or a save error. A new note gets its filename from its first heading or first nonblank line on the first save. If another tool changes the file, the next save reports a conflict and offers reload or overwrite. A removed file produces a save error without recreating it. Double-click a sidebar label to rename; ✕ moves the note to `.trash/`.

The tab icon on a note row opens its **rendered file page as a tab in this page's strip**. The editor remains in the preview panel; the tab is a reading view. ⌥-click or the editor's **+ tab** keeps it in the background. [The Notes folder contract](docs/notes-contract.md) describes paths, attachments, and cross-tool use, and [Following the shared notes spec](docs/notes-spec-conformance.md) covers the fixtures, Saved in the notes folder, sync state and reminders.

### File pages
A file opened directly in the tab (markdown, code, json, jsonl, tsv/csv, txt) renders like the preview instead of Chrome's plain text, inside the same shell as a folder listing, so the sidebar, the strip and the path bar stay put. The main column carries a heading table of contents for markdown, **r** for raw, a remembered scroll position, and a re-render whenever the file changes on disk. The **Reading width** button cycles through Full, Wide, Medium, and Narrow; Settings can choose the starting width. Text size scales the whole interface. Paths beginning `/Users/alcatraz627` in Markdown become links that open in a new Chrome tab, including paths with spaces and `:line` references. **⌥-click** a link in a file to open it as a tab here and go there, or middle-click to keep it behind; a link whose file is already a tab goes to that tab. **Esc** or **⌫** goes back to the page it was opened from. Settings can limit file pages to non-markdown files or turn them off if you keep another markdown extension on file URLs. **Settings → Exclusions** lists extensions that Chrome opens natively; `.pdf`, `.html`, and `.htm` are excluded by default. Remove `.html` or `.htm` to show their source in the file page.

Printing a markdown page prints the doc alone, full length, with diagrams as still pictures. The **Export** menu copies it with its formatting, or turns it into a Google Doc (copied, then a new Doc opens to paste into), a Word `.docx`, a PDF, a web page, one long picture, or a zip holding the Markdown file and every picture it shows. The web page is one file that looks the way bfb shows the doc, in the theme you are using, with its pictures inside and links that read from beside the file. The PDF is the same page on light paper, with page numbers and an outline. It and the long picture need the native host and Google Chrome in Applications; without them the print window opens for a PDF. **Preview**, at the top of the menu, shows the export before it is saved, with its settings beside it: the front matter, the contents list and the doc's own icon in the browser tab. They are kept for every later export, from the menu or the terminal. `zbfb export FILE pdf` makes the same files from a terminal. Any table or code block also exports as SVG or PNG from its own corner button.

### Comments
Select words on a markdown page or in a code file and press **c** to comment. Threads sit in the Comments panel (**⇧C**) and in a `.bfb.json` file beside the doc. An open thread's bar is one row of icons: mark done, due date (**⇧U**), copy link (**⇧K**), and a pair for agents: copy as a brief (**⇧B**) and **Send** (**⇧S**). Send wakes the agent through claude-ipc, and its answer arrives in the thread. Opening a thread glides the page to its words. Open threads are highlighted, and done threads keep a faint dashed underline. HTML pages take comments too: on words, on a picture or a button, in the preview (**⇧C**) or on the page opened alone, with the button in its corner. That panel moves by its header and sizes from its lower-left corner, and the arrow in its header puts it back. While the page waits for a spot, **Esc** or the same button stops it and the panel stays open. An agent can ask for a picture of the spot with `bfb-docs comments picture` ([how](docs/plan/page-comments.md)). How agents read and answer threads: [Comments for agents](docs/comments-for-agents.md).

### Decision pages and directions docs
A folder holding an agent's decision-page `config.json` opens as the page to answer instead of a listing: cards to pick and agree on, pictures to grow or compare, notes, and an answer panel with **Copy** and **Submit** that hand the answer to gcc. A question's pictures show one large, with a button per screen and switches for light, dark and width, read from the file names (**← →** step). **Size** sets how big the pictures and the words are and cuts every picture to one shape, for every page and in Settings too; dragging a picture's edge sizes one question. **One by one** (**o**) gives each card the page, its picture beside its words and options; pages heavy with pictures open that way. A page can also ask for a recording, a file or a few words: **Record** (**r**) starts and stops a take, goes line by line when there are lines to read, and saves each one in the page's own folder on this Mac; files attach by picking, dropping or pasting. Chrome asks for the microphone once. On a phone the page is one list with **Submit** always in reach, and a question's options are tiles you swipe along, each with its picture. A tap on a picture opens the question alone: swipe through its screens and on to the next option, flip between options without choosing, press **Choose** to pick, and double-tap or pinch to read a picture up close, which stays at the same spot as you flip. Notes name the option they are about and drag into order. Submit shows your picks before it sends. A note the agent drafted goes with its own pick, so picking something else leaves it out. The **Decisions** lens lists every page waiting on you. A `DIRECTIONS.md` file page gains a pinned filter row (state chips, a filter box, Overview or Full, kept in the address) and a **List** layout: a card per direction saying where it stands, over one table of every row, with each row's links as chips. Only tables of work are counted. Both are plugins on one shared kit; [Doc views](docs/doc-views.md) explains how they work.

### Metro lines on Booking and Airbnb maps
Open the map on a Booking or Airbnb search and turn on the **Metro** switch at its top left. The map shows its metro and rail lines at once and its stations as dots soon after. Hover over either to see its name. Click one for a popup with its details, such as a station's lines and codes or a line's stops, hours and frequency, plus a Google Maps button. An area is only slow the first time. [Site plugins](docs/site-plugins.md) explains how it works and how to add another plugin.

### Find and saved views
The Filter panel's second row searches **text inside files**: the text files the name and type fields allow (2 MB each at most) are read through the service worker, with four reads shared across browser tabs. A separate **Text regex** checkbox applies to file contents. Results show the first matching line and the number of matches in each file. The Details view adds a Matches column while content results are shown. Cancel leaves a labelled partial result; changing a query stops its old scan. **Save view** keeps the folder plus the query as a Saved row with a funnel icon; the row is a plain URL with the query in its hash, so opening it brings the search back, and a hash change on an open page applies it in place.

### Deep search
The folder button beside the filter box includes subfolders. Names show their path from the current folder, so `src/main.ts` matches `main`. The scan skips `node_modules`, `.git` and dot-folders, stops at 5000 items, and uses the selected depth limit (1, 2, 4, or 8 levels). Filename regex matching runs in a worker with a time limit, so a costly pattern cannot hold the page open indefinitely.

The Tree view unfolds folders in place: a click opens or shuts one, a double-click goes to it. Open folders are remembered everywhere, across tabs and restarts. Its toolbar buttons expand all (**⇧→**), collapse all (**⇧←**), expand to a level (**v 1** to **v 9**), and let the filter open the folders that hold a match (**v f**).

Right-click any file or folder, in a list, the sidebar, the path bar or a document, for its menu. On the empty part of a folder the menu is about the folder and switches its view. A second right click, on the menu, gives Chrome's own.

Details-view columns are resizable: drag a header's right edge; widths persist. A plain click on a file opens it in the panel and leaves the address bar alone. A plain click on a folder goes there. Double-click opens a file's page in this tab, and ⌥-click or middle-click keeps the item as a background strip tab. Rows support multi-select (shift-click or ⌘/ctrl-click toggles, ⇧⌘-click ranges, ⌘A, or drag a box over the rows; Esc keeps only the last one), and ⌘C copies the selected paths.

### Breadcrumbs
Each path segment has a chevron button that lists that folder's contents with a focused filter box — type to narrow, Enter opens the first match.

### File Icons
30+ file types with distinct SVG icons and per-extension colour coding:

| Category | Colour |
|----------|--------|
| JS / MJS | Golden yellow |
| TS / TSX / JSX | Blue / Cyan |
| HTML / CSS | Orange / Deep blue |
| Python / Go / Rust | Blue variants |
| Images | Purple |
| Video / Audio | Red / Orange |
| Archives | Brown |
| JSON / YAML | Teal / Red |

Special folders (Desktop, Documents, Downloads, Code, etc.) render in amber; generic folders in blue.

### Tooltips
Hover any item for a rich tooltip showing:
- Full filename
- Full path
- File type
- Size (formatted)
- Modified date
- Hidden file indicator (if dotfile)


---

## Installation

### 1. Load the extension

1. Open `chrome://extensions/`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked** → select this folder (`better-file-browser/`)
4. On the extension card → **Details** → enable **"Allow access to file URLs"**

### 2. Native messaging hosts

```bash
# Find your Extension ID on chrome://extensions, then:
cd native/
./install.sh <your-extension-id>
```

This registers three native messaging hosts:
- **Ghostty launcher** — lets the terminal button open Ghostty directly in the current folder. Without it, the button copies the path to your clipboard instead.
- **lm bridge** — lets the preview's AI bar run the local `lm` CLI. Without it (or without `lm` installed), the AI bar simply doesn't appear; everything else works unchanged.
- **Notes host** — reads and writes the folder selected in Settings → Notes. Notes stays visible in the sidebar without the host, but lists and edits need it.

---

## What's not supported

| Feature | Reason |
|---------|--------|
| System Finder icons (`.icns`) | Chrome's extension sandbox cannot read macOS metadata APIs |
| File permissions / creation date | Require a native filesystem agent |
| Image dimensions in tooltips | Require loading each image — possible future enhancement with native host |

---

## File structure

```
better-file-browser/
├── manifest.json               MV3 extension manifest
├── loader.js                   document_start: hides Chrome listing before render
├── content.js                  document_end: bundled output (esbuild) — DO NOT edit by hand
├── background.js               service worker: file:// fetch relay + native-host proxy (built from src/background.js)
├── build.ts                    esbuild bundler (src/ → content.js)
├── src/                        TypeScript sources (entry: main.ts)
│   ├── main.ts                 entry: decide listing vs file, build the shell once, hand each part to its module
│   ├── app.ts                  the shared page context: identity, live settings, the hooks modules hand each other
│   ├── page.ts                 the page shell (path bar, sidebar, main column, the two dialogs) as one HTML string
│   ├── listing.ts              the folder listing: sort, group, filter, text and deep search, view, selection
│   ├── listing-search/-tree/-select/-order.ts  finding in and below a folder, the Tree view, what is selected, sorting and grouping
│   ├── listing-address/-columns/-panels.ts, name-match.ts  the address after #, column widths, the fold-open panels, which names a filter lets through
│   ├── listing-input.ts        pointer and keyboard for the listing: click model, hover tip, context menu, keydown router
│   ├── file-menu.ts, listing-menu.ts  the right-click menu: its rows and their order; opening it and what each row does
│   ├── row-tip.ts              the card shown over a row
│   ├── sidebar.ts              the Saved list, the Notes list, and the bookmark gestures shared by rows, crumbs, dropdown
│   ├── lens-rail.ts, saved-list.ts  the row of lens icons; the Saved list and its rows
│   ├── note-rows/-acts/-menu/-drag/-trash.ts  the Notes list: its rows, what a note can do, the right-click menu, ordering by hand, the deleted view
│   ├── side-fold.ts, side-where.ts  sections that fold; the line saying where a list is kept and whether it is in step
│   ├── saved-card.ts, saved-inside.ts, inline-edit.ts  the card over a saved row, looking inside saved folders, renaming in place
│   ├── strip.ts                the tab strip of one Chrome tab (sessionStorage state + local recovery); pure ops in tabs.ts
│   ├── strip-store/-draw/-menu.ts  where a strip is kept, how a tab is drawn, a tab's menu
│   ├── chrome.ts               the path bar's own controls: theme toggle, terminal button, crumb dropdown
│   ├── dialog.ts               one dialog chrome (title, tab strip, one scrolling pane) for Help and Settings
│   ├── settings-ui.ts          fills and saves the Settings and Help panes, the icon-rule editor
│   ├── settings-*.ts           one section of Settings each: look, icon rules, editable folders, data, keys, AI, tools
│   ├── help.ts                 the in-product help text, one markdown doc per Help tab
│   ├── preview.ts              Quick Look panel (modal or docked) and the chat beside the file
│   ├── note-editor.ts          writing a note in that panel: saving, clashes with the disk, naming a new note
│   ├── file-page.ts            takeover for a file opened directly in the tab
│   ├── file-reading/-rail/-editing/-live.ts  its parts: contents and problems, the side card, editing in place, following the disk
│   ├── file-view.ts            one file drawn in a panel: the preview and the chat window both use it
│   ├── preview-files.ts        the folder's files beside the preview; frame-keys.ts passes keys on from inside a page
│   ├── peek-window.ts          a file kept in a window over the page, or opened inside it under the line that names it
│   ├── strip-drag.ts · strip-wheel.ts · recent-menu.ts   the tab strip's pointer drag, the wheel, the Recent pages menu
│   ├── symbols.ts · module-paths.ts · code-nav.ts   names in code: what defines them, which file an import is, the card
│   ├── diff-model.ts · diff-view.ts   .diff and .patch files
│   ├── ask-*.ts                the chat: its panel, list, window, history, quoting, attached files and the line saying what it is doing
│   ├── file-meta.ts · settings-search.ts   the facts of an open file (size, lines, words); finding a setting
│   ├── saved-sync.ts · office-view.ts   Saved kept in the notes folder and in step with the phone; Office files as tables and pages (native/office.py)
│   ├── comments-ui.ts · comment-*.ts   comments on a file: the panel, its cards, the marks on the page, names while typing, the host
│   ├── front-keys*.ts · doc-tabs.ts   typed front matter; a long doc split into tabs
│   ├── feedback-*.ts · resumes-*.ts · page-doc.ts   the feedback and resumes pages, filing feedback, and the screenshots offered with it
│   ├── keymap.ts · commands.ts · key-overrides.ts   every key, what it runs, and your changes to it
│   ├── focus-nav.ts, key-badges.ts  moving between the page's areas by keyboard; the keys shown while ⌥ is held
│   ├── search-lens.ts, search-window/-filters.ts  finding words in files; its large window and its filters
│   ├── controls.ts · layer.ts · resize.ts   the shared controls, popovers and drag edges (docs/system/)
│   ├── site-*.ts               dark mode, marks, speaking into forms and the metro map on web pages
│   ├── form-fields.ts          reading a web page's form, and putting values in and back out
│   ├── site-frame.ts · panel-page.ts · find-doc.ts   the page panel on websites, in a frame of the extension's own
│   ├── say-form.ts · said-card.ts   listening for a form in a frame of the extension's own, and the card of what changed
│   ├── md-ui.ts                behaviour inside rendered markdown: code-block copy, image opens natively
│   ├── docview*.ts             doc views: the registry and the shared kit (pictures, meters, folding, rail)
│   ├── dp-*.ts · directions.ts the decision page, its answer panel and lens; the directions doc
│   ├── mic.ts · mic-frame.ts · recorder.ts   recording a voice, in a frame of the extension's own on file:// or out of sight of a website
│   ├── doc-path*.ts · file-card.ts   paths written in a document made into links, and the card a file shows on hover
│   ├── voice*.ts               talking into a text box, the Talk window, and reading what a spoken line is for
│   ├── dp-web.ts               the decision page as a standalone bundle for gcc's page server
│   ├── renderers.ts            pure render fns: code/DSV/JSON/JSONL/markdown (unit-tested)
│   ├── deep-search.ts          pure subtree crawler behind the deep search toggle
│   ├── tabs.ts · places.ts     pure cores for the tab strip and the Saved list
│   ├── notes.ts · editor.ts    notes host client + front matter; undo/insert core
│   ├── file-editor.ts · editor-*.ts   editing a file on its page: the painted text, saving and conflicts, editing a rendered block, the keys
│   ├── llm.ts                  native-messaging client for the lm CLI
│   ├── file-fetch.ts           service-worker fetch relay client (retries, error codes)
│   ├── toast.ts · styles*.ts · el.ts  status message; injected CSS (parts, menus, frame); the two element lookups
│   ├── parse.ts · render.ts · sort-filter.ts · icons.ts · storage.ts · utils.ts · types.ts
├── tests/                      vitest unit tests
├── e2e/                        browser harness + smoke run (npm run e2e)
├── docs/                       documentation map, Notes contract, design records
├── assets/dp-web/              built web bundle and shell for decision pages over http
├── icon.svg                    Extension icon (dark rounded square + folder)
├── README.md
└── native/
    ├── ghostty_launcher.py     Native host: opens Ghostty
    ├── llm_host.py             Native host: bridges Ask to lm and Codex
    ├── print_pdf.py            Prints an exported page to PDF with an unseen Chrome
    ├── page_picture.py         The same page as one tall PNG
    ├── doc_maker.py            Exports a Markdown file with no page open, for zbfb export
    ├── ask_jobs.py             Ask for the phone: answers outlive the page that asked
    ├── chat_files.py           Pictures and files pasted or dropped into the chat, kept for the model to read
    ├── find_files.py           Search of file names and text, in a folder or the whole home folder
    ├── file_peek.py            A look inside archives and files bfb has no reader for
    ├── office.py               Office files as rows or pages
    ├── file_trash.py           Files and folders into the Trash, and back
    ├── lately.py               Documents written lately in a project, for Home
    ├── net_disks.py            Network disks in Places: finding, joining, remembering
    ├── terminal_asks.py        Answers from zbfb ask, on their way into the chat history
    ├── ai_config.py            The shared AI settings: models in use, default, prompts; zbfb ai
    ├── notes_host.py           Native host: reads and writes notes in one folder
    ├── notefmt.py              The notes format: reading and writing one note
    ├── note_lists.py           The lists kept as notes: sessions to resume, bfb feedback
    ├── notes_lock.py           One writer at a time in the notes repo
    ├── docs_store.py           The .bfb.json file beside a document, where its comments are kept
    ├── comments.py             Where a comment sits in a document, and what its text says
    ├── page_spots.py           Comments on web pages: the spot, and a picture of it
    ├── hear.py                 Speech into words, through `lm hear` on this Mac
    ├── dp_captures.py          Recordings, files and words given on a decision page, kept in its folder
    ├── protocol.json           Every request the notes host answers, checked on both sides
    ├── web_server.py           bfb on a phone: this Mac's folders over the tailnet
    ├── own_device.py           Whether a request comes from one of your own tailnet devices
    ├── phone_places.py         What the notes host and the phone server agree on: folders, settings, the port
    ├── bfb_docs.py             bfb-docs: comments on files, from a terminal
    ├── zbfb                    one command for everything bfb does in a terminal
    ├── zbfb_tools.py           zbfb's verbs that do what a page does: find, ask, export, save a place
    ├── test_*.py               One test per host and tool (python3 native/test_notes_host.py)
    ├── install.sh              Registers the three hosts with Chrome
    └── com.better_file_browser.{ghostty,llm,notes}.json  Host manifest templates
```

[Documentation map](docs/README.md) separates current guides from earlier
plans and links the [Notes audit](docs/notes-audit-20260922.md).

---

## Development

Logic lives in `src/` (TypeScript) and bundles to `content.js` via esbuild.

```bash
npm install
npm run build      # src/ → content.js  (npm run watch for incremental)
npm test           # vitest unit tests (renderers, parsing, storage, crawler, tabs)
npm run e2e        # browser run: Chrome for Testing + puppeteer, screenshots in e2e/shots/
npm run e2e:light  # the same checks on the light theme
```

The e2e harness needs Chrome for Testing once: `npx @puppeteer/browsers install chrome@stable`. `BFB_CHROME` overrides the binary, `BFB_HEADED=1` shows the window.

The design system page shows every token and shared part, drawn by the app's own code, in either theme and any palette. Open `chrome-extension://<the extension's id>/design.html`; the id is on the extension's card in `chrome://extensions/`. Each part's rules are in `docs/system/`.

After a build:

1. Open `chrome://extensions/`
2. Click the refresh icon on the **Better File Browser** card
3. Reload any open `file://` tab

`content.js` is generated — never edit it by hand; edit `src/` and rebuild. On `file://` pages the extension makes no remote network requests. Its `fetch` calls read local `file://` URLs through the service worker. If enabled, the AI bar talks to the local `lm` CLI through a native host.

On a web page, the toolbar button (or **Alt+Shift+K**) opens the page panel: a find box for your Markdown and HTML files, dark mode for the site, **Speak** when the page has a form, its marks, and buttons for bfb Home and Settings. Anywhere else the button opens Home. The find box lists the docs opened in the last four days until you type; then it matches their names at once and searches the names and text of every such file under your home folder, through the native host. A result opens in a new tab, and the words are kept for next time. The panel is a page of the extension in a frame, built from bfb's own parts and wearing your palette, so the site can neither read it nor press its buttons.

The web page tools do reach the network, and the manifest asks for every http and https site because of them:

- Dark mode, once switched on for a site, fetches that site's own stylesheets to recolour them.
- The metro switch on Booking and Airbnb maps asks public OpenStreetMap (Overpass) servers for station data.

Only a remote model you pick (Gemini or GPT) sends your text off the machine, and that goes through `lm`, not the extension.

---

## Changelog

| Version | Highlights |
|---------|------------|
| **Unreleased** | On a phone, pictures zoom by double tap or pinch and hold the spot between options, options are tiles to swipe, Submit asks first, a tap on a file opens it, pictures swipe from one to the next, and Back closes what is open before it leaves; an agent's drafted note no longer goes out with a different pick; Folders and files have a layout of their own on a phone: named tabs, two-line rows and a floating bar you can move; Back on the phone steps out of a picture or a question before it leaves a decision page; A decision page on a phone reads as one list, and a tap on a picture opens its question with pictures to swipe, options to look at before choosing, and notes on the question, an option or the page; Comments and the notes on a decision page take pictures; From your phone, the Mac's apps, terminal and your own commands open, and Move to Trash works; only your own devices can open bfb over the tailnet; Settings, Help and the preview fill the phone; The comments panel over an HTML page can be moved and sized, and Esc stops picking before it closes anything; notes from agents sit under Pick up, not Waiting; the chat docks at the right, edits and repeats questions, takes pasted pictures, and says what the model is doing; Speak to Settings and to a note's details; one card for what a tag rename or a chat answer changed, with Undo; Speak into a form on any website, with Undo; Move to Trash from the listing, with Undo; say your answers to a decision page and have them filled in; file and folder paths written in a document are links, with a card on hover; talk into any text box, and Talk for a note, a question, a search or feedback; the words said under each recording; recordings, files and typed words on decision pages; a pin on the hover card of a `~/.claude` reference, and Show contents in Open with, keep a file in a window you can drag, size and stack; the wheel steps through the tab strip, tabs drag by pointer, and a clock button lists recent pages; the feedback box offers your last five screenshots to pick (an eye opens one large), and Edit in page carries the box to the feedback page, which has the same form under its bar; Archives open to look around in, and so does any unknown file type; the Tree view remembers open folders, opens by level and follows the filter; right-click works on any file link, with the views along the top; middle-click keeps a bfb tab everywhere; the sessions page groups by folder and edits in place; directions pages count only real work and say what each row waits on; every core-dump files itself in the sessions page; an icon and colour for each Markdown file ([which one](docs/front-matter.md)); picture size, crop and text size on decision pages; links in a file open as tabs that know where they came from; the feedback page has a card a day, edits and sub-tasks in place, and the time each item was filed; the preview's file list finds, sorts, filters and opens subfolders; the chat opens beside the previewed file; Settings and Help dock at the right; the file menu comes in sections you arrange; comments keep to the words you triple click; phone access on one port; feedback filed from the top bar; resumes page and `zbfb`; headings as tabs in any document, at the level you pick; pictures and tables in the contents; one bar while editing; a folder's filter and preview kept in its address; every key can be changed; diffs drawn side by side; typed front matter and tabs in long docs; editor split that drags and scrolls; the chat rebuilt, with its own window; pictures on decision pages shown large, one card at a time, and flipped in place between options; files beside the preview; names in code looked up; a new look, with the path at the foot, four new palettes and a gradient you can pick ([why](docs/plan/looks.md)); comments on HTML pages, in the preview and opened alone ([how](docs/plan/page-comments.md)); every kind of button in one place on each toolbar ([which](docs/plan/bar-slots.md)); network disks in Places; links and waiting pull requests on directions pages; exports as rich text, a long picture and a zip; `zbfb` finds, asks, exports, saves and moves tasks; a background that drifts, breathes, turns, sways, orbits or glimmers, and Random in every look picker; one set of eight colours in every colour picker; a preview before an export, with its settings; network places and the sidebar edge (width, delay, glow) in Settings, Sidebar; every installed local model in Ask; four windows in the Settings preview; group headings in Settings, Keyboard stack as you scroll and jump back on a click |
| **2.12** | Bare URLs link; fence aliases, case-free SQL, YAML values and coloured Raw; YAML/SQL/CSV/XML open in the explorer; edit any text file in folders you allow; HTML page preview; nested lists, alerts, footnotes; contents in the sidebar; no surprise tab restore, files in Recent; Notes text search and toolbar; every listed terminal opens. [Release details](docs/release-2.12.md) |
| **2.11** | Clickable sidebar titles; Notes reading tabs; Markdown HTML, fences, table and path-link fixes; reading width and text size; interface polish; bounded filename regex matching. [Release details](docs/release-2.11.md) |
| **2.10** | Lazy Tree view; HTML/PDF native-page exclusions; more syntax highlighting; Find snippets, counts, content regex and depth limit; cancellable, bounded search across tabs; Markdown Mermaid diagrams and reading controls |
| **2.9** | One shell for listings and file pages; the strip belongs to the Chrome tab with recovery, file tabs, pins and a hover menu; click model (click looks, double-click goes, alt keeps a tab); sidebar rows open as strip tabs; Saved filter box; Help and Settings on one tabbed dialog; file page fills the width; a written mouse and key contract with a tooltip on every control |
| **2.8** | Tabs (shared working set), Saved list replacing Bookmarks + My Places (names, tags, colours), Notes editor with a native host and a documented file contract, rendered file pages with ToC and autoreload, deep search, preview docks to the side or floats and resizes, preview links open in new tabs, sort/group persist, relay retry + reloaded-extension message, in-repo e2e harness |
| **2.7.1** | Image dimensions (W × H) in the preview |
| **2.7** | AI bar model picker (`-m`) + Keep-warm/Unload toggle |
| **2.6** | Syntax-highlighter upgrade — categorized keywords (control/type/builtin/literal), Python triple-quotes & string prefixes, Rust raw strings, decorators, richer numbers |
| **2.5** | Markdown relative-path resolution; PDF / audio / video / font previews |
| **2.4** | Date-parse fix (epoch, not the locale string — also fixes date sorting); multi-select with bulk copy; resizable columns; custom "My Places" sidebar |
| **2.3** | Documented the v2.x features; manifest/package version sync |
| **2.2** | TypeScript + esbuild + vitest migration; settings modal |
