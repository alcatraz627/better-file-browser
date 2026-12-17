// The sky behind the window: three wide, dim glows that fade into the ground.
// Two choices make it, both picked in Settings beside the palette: where the
// glows sit, and which colours they take. "Palette" colours come from the
// accent, so the sky follows whichever palette is on.

/** Where the three glows sit, each as a size and a centre. Plain has none. */
export const SKIES: [id: string, name: string, first: string, second: string, third: string][] = [
  ['aurora', 'Aurora', '95% 110% at 4% -12%', '90% 115% at 98% -6%', '120% 90% at 46% 118%'],
  ['horizon', 'Horizon', '95% 80% at 8% 114%', '95% 80% at 94% 114%', '150% 62% at 50% 122%'],
  ['dawn', 'Dawn', '85% 82% at 12% -16%', '85% 82% at 90% -16%', '160% 64% at 50% -22%'],
  ['corner', 'Corner', '78% 96% at 104% -10%', '118% 140% at 104% -10%', '70% 70% at -8% 112%'],
  ['sweep', 'Sweep', '84% 96% at -4% -8%', '74% 74% at 52% 52%', '84% 96% at 104% 108%'],
  ['halo', 'Halo', '46% 56% at 38% 36%', '50% 60% at 74% 48%', '90% 60% at 54% 112%'],
  ['tide', 'Tide', '62% 130% at -10% 46%', '62% 130% at 110% 54%', '90% 46% at 50% 118%'],
  ['plain', 'Plain', '0 0 at 0 0', '0 0 at 0 0', '0 0 at 0 0'],
];

/** The three hues of each colour set, in OKLCH degrees. Palette has none of its own. */
export const GLOWS: [id: string, name: string, first: number, second: number, third: number][] = [
  ['palette', 'Palette', 0, 0, 0],
  ['northern', 'Northern', 165, 300, 250], ['lagoon', 'Lagoon', 190, 240, 215], ['ice', 'Ice', 215, 262, 235],
  ['dusk', 'Dusk', 275, 330, 250], ['iris', 'Iris', 255, 300, 280], ['orchid', 'Orchid', 335, 290, 310], ['berry', 'Berry', 355, 305, 330],
  ['sunset', 'Sunset', 35, 345, 310], ['ember', 'Ember', 42, 15, 350], ['peach', 'Peach', 20, 45, 330], ['twilight', 'Twilight', 268, 20, 300],
  ['mint', 'Mint', 172, 205, 155], ['meadow', 'Meadow', 145, 180, 160], ['reef', 'Reef', 25, 200, 230], ['opal', 'Opal', 180, 345, 265],
];

/** Hues chosen by eye for palettes whose accent turns olive when it is only rotated. */
const PALETTE_HUES: Record<string, [number, number, number]> = {
  pine: [190, 230, 165], teal: [170, 235, 200], forest: [175, 200, 150], matcha: [155, 185, 145], solar: [205, 240, 190], grove: [30, 165, 45],
  copper: [345, 20, 40], ember: [350, 25, 40], coral: [340, 25, 10], sand: [300, 15, 340], plum: [325, 285, 310],
};

/** How the glows move (live-sky.ts). */
export const MOTIONS: [id: string, name: string][] = [['drift', 'Drift'], ['breathe', 'Breathe'], ['turn', 'Turn'], ['sway', 'Sway'], ['orbit', 'Orbit'], ['glimmer', 'Glimmer'], ['still', 'Still']];

/** The choice that means a part is off. Settings shows it as a switch, not as a tile. */
export const LOOK_OFF = { sky: 'plain', glow: 'palette', motion: 'still' } as const;

export const SKY_IDS = SKIES.map(s => s[0]);
export const GLOW_IDS = GLOWS.map(g => g[0]);

// Each glow fades over many stops, so the eye finds no edge where it ends.
export const FADE: [share: number, at: number][] = [[1, 0], [.74, 18], [.44, 36], [.18, 54], [.05, 70]];
/** How strong each glow is at its centre, in percent. */
export const POWER = [62, 66, 52];
const glow = (n: number, strength: number) =>
  `--glow${n}:radial-gradient(var(--at${n}) in oklab,${FADE.map(([share, at]) => `color-mix(in oklab,var(--g${n}) ${Math.round(strength * share)}%,transparent) ${at}%`).join(',')},transparent 84%)`;

// The lightness and most colour each glow may have, dark then light. A palette with no hue of its own stays plain.
const TONE = { dark: [[.50, .08], [.46, .095], [.42, .08]], light: [[.86, .075], [.85, .075], [.86, .065]] } as const;
const TURN = [-74, 38, -8];
const own = (t: 'dark' | 'light') => TONE[t].map(([l, c], n) => `--g${n + 1}:oklch(from var(--ac) ${l} min(${c},c) calc(h + ${TURN[n]}))`).join(';');
const set = (t: 'dark' | 'light') => TONE[t].map(([l, c], n) => `--g${n + 1}:oklch(${l} ${c} var(--h${n + 1}))`).join(';');

// A swatch in Settings wears the class fe-sky and the same data attributes as the window, so it is drawn by the same rules.
export const SKY_CSS = `
:root,#fe{${SKIES[0].slice(2).map((at, n) => `--at${n + 1}:${at}`).join(';')}}
:root,#fe,#fe .fe-sky[data-glow="palette"]{${own('dark')}}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky[data-glow="palette"]{${own('light')}}
#fe[data-glow="palette"] .fe-sky[data-p]{${own('dark')}}
#fe[data-theme="light"][data-glow="palette"] .fe-sky[data-p]{${own('light')}}
${SKIES.map(([id, , ...at]) => `:is(#fe,.fe-sky)[data-sky="${id}"]{${at.map((a, n) => `--at${n + 1}:${a}`).join(';')}}`).join('\n')}
${GLOWS.slice(1).map(([id, , ...h]) => `:is(#fe,.fe-sky)[data-glow="${id}"]{${h.map((x, n) => `--h${n + 1}:${x}`).join(';')}}`).join('\n')}
${Object.entries(PALETTE_HUES).map(([id, h]) => ['', '[data-theme="light"]'].map(t => `#fe[data-palette="${id}"]${t}[data-glow="palette"],#fe[data-palette="${id}"]${t} .fe-sky[data-glow="palette"],#fe${t}[data-glow="palette"] .fe-sky.fe-sky[data-p="${id}"]{${h.map((x, n) => `--h${n + 1}:${x}`).join(';')};${set(t ? 'light' : 'dark')}}`).join('\n')).join('\n')}
#fe[data-glow]:not([data-glow="palette"]),#fe .fe-sky[data-glow]:not([data-glow="palette"]){${set('dark')}}
#fe[data-theme="light"][data-glow]:not([data-glow="palette"]),#fe[data-theme="light"] .fe-sky[data-glow]:not([data-glow="palette"]){${set('light')}}
:root,#fe,#fe .fe-sky{${POWER.map((p, n) => glow(n + 1, p)).join(';')};
  --ground:color-mix(in oklab,var(--bg) 90%,var(--g3))}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky{--ground:oklch(from var(--bg) max(l,.94) c h)}
`;
