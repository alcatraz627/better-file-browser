// Writes docs/keyboard.md, the full list of keys, from the same list the app
// reads. The build runs it, and tests/bundles.test.ts fails when the page is stale.
import { GROUPS, KEYMAP } from './src/keymap';

export const KEYBOARD_DOC = 'docs/keyboard.md';

const INTRO = `# Keyboard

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

These are the keys bfb ships with; Settings, Keyboard changes any of them. The build writes this file from \`src/keymap.ts\`, so edit that and not this.
`;

const cell = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\|/g, '\\|');
const cap = (k: string) => `<kbd>${cell(k)}</kbd>`;
const key = (k: string) => k.startsWith('hold ') ? `hold ${cap(k.slice(5))}` : k.split(' ').map(cap).join(' then ');

export function keyboardDoc(): string {
  const tables = GROUPS.map(g => ({ name: g.name, rows: KEYMAP.filter(d => d.group === g.name && d.keys.length) })).filter(g => g.rows.length)
    .map(g => `\n## ${g.name}\n\n| Action | Keys |\n|---|---|\n${g.rows.map(d => `| ${cell(d.title)} | ${d.keys.map(key).join(' or ')} |`).join('\n')}\n`);
  return INTRO + tables.join('');
}
