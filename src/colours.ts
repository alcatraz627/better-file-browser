// The eight colours bfb offers wherever something takes a colour: a note, a
// file's picked icon, an icon rule, an Open with command, a tag. On screen each
// one follows the theme (--nc-red and the rest in styles.ts). Where the theme
// cannot reach, it is one fixed hex: a tag's colour in the notes folder, which
// other apps read too, and the picture on a Chrome tab.
//
// Colours saved before there was one list (the sixteen icon rule swatches and
// GitHub's tag colours) still draw as they were, and read as the nearest of the
// eight, so a picker shows which one they are.
import { esc } from './utils';
import { COLORS } from './notefmt';

export type ColorName = typeof COLORS[number];
export { COLORS };

/** Each colour as one fixed hex, dark enough for a white mark on it and bright enough for a dot on either theme. */
export const COLOR_HEX: Record<ColorName, string> = {
  red: '#e5484d', orange: '#e2701c', yellow: '#c99a06', green: '#2f9e5b', teal: '#12938c', blue: '#3b78e7', purple: '#8457d8', pink: '#d6479a',
};

const OLD: Record<string, ColorName> = {
  '#ff6b6b': 'red', '#f05133': 'red', '#f85149': 'red', '#f783ac': 'pink', '#f778ba': 'pink', '#da77f2': 'pink', '#d97757': 'orange', '#ffa94d': 'orange',
  '#f0883e': 'orange', '#a1887f': 'orange', '#e8b923': 'yellow', '#d29922': 'yellow', '#94d82d': 'green', '#40c057': 'green', '#3fb950': 'green',
  '#38d9a9': 'teal', '#3bc9db': 'teal', '#39c5cf': 'teal', '#4dabf7': 'blue', '#4a9eff': 'blue', '#58a6ff': 'blue', '#748ffc': 'purple',
  '#b197fc': 'purple', '#a371f7': 'purple',
};
for (const [n, hex] of Object.entries(COLOR_HEX)) OLD[hex] = n as ColorName;

const isName = (c: string): c is ColorName => (COLORS as readonly string[]).includes(c);
/** Which of the eight a saved colour is: its name, or the nearest to a hex saved before; null for any other. */
export const nameOf = (c: string | null | undefined): ColorName | null => !c ? null : isName(c) ? c : OLD[c.toLowerCase()] ?? null;
/** A saved colour as CSS draws it: a name follows the theme, anything else is itself. */
export const paintOf = (c: string): string => isName(c) ? `var(--nc-${c})` : c;
/** A colour's name as a person says it. */
export const colourWord = (c: ColorName): string => c[0].toUpperCase() + c.slice(1);

/**
 * The eight swatch buttons, each carrying in data-c what a pick saves: the name,
 * or with `as: 'hex'` its fixed hex. The one `cur` is, or is nearest to, is on.
 */
export function swatchesHtml(cur: string | null | undefined, as: 'name' | 'hex' = 'name'): string {
  const on = nameOf(cur);
  // A swatch draws exactly what a pick saves: the theme's colour for a name, the fixed hex for a hex.
  return COLORS.map(c => `<button type="button" class="fe-rp-c${c === on ? ' on' : ''}" data-c="${esc(as === 'hex' ? COLOR_HEX[c] : c)}" style="--c:${as === 'hex' ? COLOR_HEX[c] : `var(--nc-${c})`}" title="${colourWord(c)}" aria-label="${colourWord(c)}"></button>`).join('');
}
