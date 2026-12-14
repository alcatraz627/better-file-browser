# Symbol lookup in code files

Click a name in a TypeScript, JavaScript or Python file and see where it is
defined and where this file uses it, the way GitHub's code view does. The
definition is followed through imports into other files and into installed
packages.

## What it answers

| You click | It shows |
|---|---|
| A function, class, type, constant or method defined here | Its line, the comment above it, every use in this file |
| A parameter or local variable | The one whose block you are in, when the same name is used twice |
| An imported name | The file it comes from, the line, and the comment above it, with a press to go there |
| A name from a package | The package's type declarations, or its source |
| A name with no definition it can see | Nothing: it is not underlined, so there is nothing to click |

It also lists the file's symbols in the side card that holds the contents of a
markdown page, adds them to the command palette, and gives every line an
address: `#L42`.

## How it works

Everything runs in the extension, over text it already reads. No language
server, no index on disk, no new permission, and nothing to install.

```
 click ──▶ word under the pointer ──▶ symbols.ts: definitions, imports, uses
                                          │ defined here        │ imported
                                          ▼                     ▼
                                     this file            module-paths.ts: which
                                                          file is "./x", "~/lib/x",
                                                          "react", "pkg.mod"?
                                                                │
                                                                ▼
                                                  read it, scan it, follow
                                                  re-exports up to five files
```

- **`src/symbols.ts`** blanks out comments and strings with the highlighter's
  own rules, then reads definitions, parameters, imports and re-exports from
  what is left. It knows blocks, so a local name belongs to its block.
- **`src/module-paths.ts`** turns an import into a file. Relative paths try the
  usual endings and `index`. Aliases come from the nearest `tsconfig.json`
  (`paths`, `baseUrl`, one `extends`). Packages are found in the nearest
  `node_modules` through `types`, `exports` and `@types`. Python tries the
  folders above the file, `src`, and a `.venv` beside them.
- **`src/code-nav.ts`** is the page: the hover, the card, the symbol list and
  the line links.

## Why not a real language server

| Choice | For | Against |
|---|---|---|
| **A scanner in the extension** (chosen) | Instant, works on any file, also on the phone; about 400 lines | Matches by name. It cannot tell two methods called `get` on different classes apart |
| `tsserver` and `pyright` through the native host | Exact types, overloads, inferred members | Seconds to start per project, needs each project's own install to be healthy, a long-lived process per repo, and Python needs a second tool |
| `ast-grep` or `ctags` through the host | Better parsing than a scanner | Still name matching, so the main weakness stays, for an install bfb would depend on |

The scanner fits the shape of the ask: the same file, what it imports, and
common packages. If exact types turn out to matter, the card stays and only the
place it asks changes.

## Slices

1. **Built 2026-12-14.** File pages for `ts tsx js jsx mjs cjs py`: click,
   card, definitions here and through imports and packages, uses in this file,
   symbol list, palette, `#L42`.
2. **Uses in other files.** "Used in 6 files" under the uses here, found by a
   text search of the project for files that import this one, then scanned the
   same way. The Search lens already has the crawler; a search through the
   native host with `rg` would be quicker on a large repo. Worth about a day.
3. **The folder preview and the chat's File tab.** The card works on the shared
   code view, so this is mostly deciding what a click does in a quick look.
4. **More languages.** Go and Rust have the same shape (`func`, `fn`, `use`);
   each needs its own import rules.
5. **Peek.** Open the definition inside the card instead of going there.

## Limits to know about

- Names inside a template string's `${}` are seen; names built at run time are not.
- `obj.method` shows every method with that name in the file, not the one on `obj`.
- A Python standard-library name shows no definition, since the library is
  outside the project.
