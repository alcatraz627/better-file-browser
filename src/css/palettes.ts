// Every palette past the first four in base.ts: dark tokens, then light.
// One part of the stylesheet; styles-ui.ts puts it in its place.

export const PALETTES_CSS = `
/* Palettes beyond the first four: dark tokens, then light. */
#fe[data-palette="pine"],html[data-bfb~="pine"]{
  --bg:oklch(0.172 0.015 190);--s1:oklch(0.2 0.015 190);--s2:oklch(0.268 0.015 190);--s3:oklch(0.34 0.015 190);--bd:oklch(0.325 0.015 190);--bd2:oklch(0.42 0.015 190);--tx:oklch(0.945 0.007 190);--mt:oklch(0.785 0.013 190);--dm:oklch(0.69 0.013 190);--ac:oklch(.83 .095 170);--tx-on-ac:oklch(0.19 0.015 190);--dir:oklch(.80 .060 182)}
#fe[data-palette="pine"][data-theme="light"],html[data-bfb~="pine"][data-bfb~="light"]{
  --bg:oklch(0.905 0.012 190);--s1:oklch(0.99 0.003 190);--s2:oklch(0.955 0.007 190);--s3:oklch(0.91 0.012 190);--bd:oklch(0.89 0.011 190);--bd2:oklch(0.79 0.015 190);--tx:oklch(0.25 0.020 190);--mt:oklch(0.425 0.022 190);--dm:oklch(0.5 0.022 190);--ac:oklch(.43 .085 172);--tx-on-ac:#ffffff;--dir:oklch(.48 .065 186)}
#fe[data-palette="rose"],html[data-bfb~="rose"]{
  --bg:oklch(0.172 0.017 330);--s1:oklch(0.2 0.017 330);--s2:oklch(0.268 0.017 330);--s3:oklch(0.34 0.017 330);--bd:oklch(0.325 0.017 330);--bd2:oklch(0.42 0.017 330);--tx:oklch(0.945 0.009 330);--mt:oklch(0.785 0.015 330);--dm:oklch(0.69 0.015 330);--ac:oklch(.80 .100 350);--tx-on-ac:oklch(0.19 0.017 330);--dir:oklch(.79 .055 325)}
#fe[data-palette="rose"][data-theme="light"],html[data-bfb~="rose"][data-bfb~="light"]{
  --bg:oklch(0.905 0.011 330);--s1:oklch(0.99 0.002 330);--s2:oklch(0.955 0.006 330);--s3:oklch(0.91 0.011 330);--bd:oklch(0.89 0.010 330);--bd2:oklch(0.79 0.013 330);--tx:oklch(0.25 0.018 330);--mt:oklch(0.425 0.020 330);--dm:oklch(0.5 0.020 330);--ac:oklch(.46 .145 354);--tx-on-ac:#ffffff;--dir:oklch(.50 .070 328)}
#fe[data-palette="copper"],html[data-bfb~="copper"]{
  --bg:oklch(0.172 0.005 265);--s1:oklch(0.2 0.005 265);--s2:oklch(0.268 0.005 265);--s3:oklch(0.34 0.005 265);--bd:oklch(0.325 0.005 265);--bd2:oklch(0.42 0.005 265);--tx:oklch(0.945 0.003 265);--mt:oklch(0.785 0.005 265);--dm:oklch(0.69 0.005 265);--ac:oklch(.79 .110 48);--tx-on-ac:oklch(0.19 0.005 265);--dir:oklch(.77 .030 255)}
#fe[data-palette="copper"][data-theme="light"],html[data-bfb~="copper"][data-bfb~="light"]{
  --bg:oklch(0.905 0.004 265);--s1:oklch(0.99 0.001 265);--s2:oklch(0.955 0.002 265);--s3:oklch(0.91 0.004 265);--bd:oklch(0.89 0.003 265);--bd2:oklch(0.79 0.005 265);--tx:oklch(0.25 0.006 265);--mt:oklch(0.425 0.007 265);--dm:oklch(0.5 0.007 265);--ac:oklch(.54 .140 42);--tx-on-ac:#ffffff;--dir:oklch(.50 .030 255)}
#fe[data-palette="teal"],html[data-bfb~="teal"]{
  --bg:#0f1316;--s1:#151b1f;--s2:#1c2328;--s3:#253039;--bd:#243038;--bd2:#34434d;--tx:#e7eef1;--mt:#a3b2ba;--dm:#7f9099;--ac:#3cc6c0;--tx-on-ac:#0f1316;--dir:#a3b2ba}
#fe[data-palette="teal"][data-theme="light"],html[data-bfb~="teal"][data-bfb~="light"]{
  --bg:#eef3f5;--s1:#ffffff;--s2:#eaf0f2;--s3:#dde6ea;--bd:#dbe4e8;--bd2:#c5d2d8;--tx:#17232a;--mt:#4f6370;--dm:#6b7f8a;--ac:#0b7a76;--tx-on-ac:#ffffff;--dir:#5d717c}
#fe[data-palette="ocean"],html[data-bfb~="ocean"]{
  --bg:#0d1219;--s1:#131a24;--s2:#19222f;--s3:#222d3d;--bd:#222c3a;--bd2:#313e50;--tx:#e6edf5;--mt:#a1b0c2;--dm:#7d8ca0;--ac:#4da3ff;--tx-on-ac:#0d1219;--dir:#a1b0c2}
#fe[data-palette="ocean"][data-theme="light"],html[data-bfb~="ocean"][data-bfb~="light"]{
  --bg:#eef3f9;--s1:#ffffff;--s2:#e9eff7;--s3:#dbe5f1;--bd:#d9e2ee;--bd2:#c2cfdf;--tx:#152030;--mt:#4b5d75;--dm:#687a92;--ac:#1f6fd1;--tx-on-ac:#ffffff;--dir:#5b6d85}
#fe[data-palette="forest"],html[data-bfb~="forest"]{
  --bg:#0e1310;--s1:#141b16;--s2:#1a231d;--s3:#232e26;--bd:#232d26;--bd2:#334136;--tx:#e6efe8;--mt:#a3b3a7;--dm:#7f9184;--ac:#5fc77a;--tx-on-ac:#0e1310;--dir:#a3b3a7}
#fe[data-palette="forest"][data-theme="light"],html[data-bfb~="forest"][data-bfb~="light"]{
  --bg:#f0f4ef;--s1:#ffffff;--s2:#eaf0e9;--s3:#dde6dc;--bd:#dbe3d9;--bd2:#c3d0c1;--tx:#18241a;--mt:#4d6151;--dm:#697d6c;--ac:#247338;--tx-on-ac:#ffffff;--dir:#5a6e5d}
#fe[data-palette="ember"],html[data-bfb~="ember"]{
  --bg:#14100d;--s1:#1c1612;--s2:#251d17;--s3:#30261e;--bd:#30261f;--bd2:#45372b;--tx:#f2e9e1;--mt:#bba99a;--dm:#988676;--ac:#ff8a3d;--tx-on-ac:#14100d;--dir:#bba99a}
#fe[data-palette="ember"][data-theme="light"],html[data-bfb~="ember"][data-bfb~="light"]{
  --bg:#f8f2ec;--s1:#fffcf9;--s2:#f4ebe2;--s3:#eadccf;--bd:#e8dccf;--bd2:#d6c3b0;--tx:#2b1f15;--mt:#6c5847;--dm:#88725f;--ac:#a64a0e;--tx-on-ac:#ffffff;--dir:#7a6553}
#fe[data-palette="nord"],html[data-bfb~="nord"]{
  --bg:#1f232b;--s1:#262b34;--s2:#2c323c;--s3:#353c48;--bd:#353c47;--bd2:#444c59;--tx:#e5e9f0;--mt:#aeb6c4;--dm:#8a93a3;--ac:#88c0d0;--tx-on-ac:#1f232b;--dir:#aeb6c4}
#fe[data-palette="nord"][data-theme="light"],html[data-bfb~="nord"][data-bfb~="light"]{
  --bg:#eceff4;--s1:#ffffff;--s2:#e5e9f0;--s3:#d8dee9;--bd:#d8dee9;--bd2:#c2cad6;--tx:#2e3440;--mt:#4c566a;--dm:#67728a;--ac:#4b6c96;--tx-on-ac:#ffffff;--dir:#5c667a}
#fe[data-palette="mocha"],html[data-bfb~="mocha"]{
  --bg:#1e1e2e;--s1:#232334;--s2:#2a2a3c;--s3:#313244;--bd:#313244;--bd2:#45475a;--tx:#cdd6f4;--mt:#a6adc8;--dm:#8a8fa8;--ac:#cba6f7;--tx-on-ac:#1e1e2e;--dir:#a6adc8}
#fe[data-palette="mocha"][data-theme="light"],html[data-bfb~="mocha"][data-bfb~="light"]{
  --bg:#eff1f5;--s1:#ffffff;--s2:#e6e9ef;--s3:#dce0e8;--bd:#dce0e8;--bd2:#bcc0cc;--tx:#4c4f69;--mt:#5c5f77;--dm:#646880;--ac:#8839ef;--tx-on-ac:#ffffff;--dir:#6c6f85}
#fe[data-palette="solar"],html[data-bfb~="solar"]{
  --bg:#002b36;--s1:#05323e;--s2:#073642;--s3:#0d4250;--bd:#0d3f4b;--bd2:#1a5463;--tx:#eee8d5;--mt:#93a1a1;--dm:#849597;--ac:#e0a800;--tx-on-ac:#002b36;--dir:#93a1a1}
#fe[data-palette="solar"][data-theme="light"],html[data-bfb~="solar"][data-bfb~="light"]{
  --bg:#fdf6e3;--s1:#fffbef;--s2:#eee8d5;--s3:#e4dcc4;--bd:#e6dfc8;--bd2:#d3c9ab;--tx:#073642;--mt:#586e75;--dm:#5b7178;--ac:#8a6700;--tx-on-ac:#ffffff;--dir:#657b82}
#fe[data-palette="grove"],html[data-bfb~="grove"]{
  --bg:#1d2021;--s1:#242526;--s2:#2c2a29;--s3:#3c3836;--bd:#3c3836;--bd2:#504945;--tx:#ebdbb2;--mt:#bdae93;--dm:#a89984;--ac:#b8bb26;--tx-on-ac:#1d2021;--dir:#bdae93}
#fe[data-palette="grove"][data-theme="light"],html[data-bfb~="grove"][data-bfb~="light"]{
  --bg:#f9f5d7;--s1:#fffbe8;--s2:#f2e5bc;--s3:#ebdbb2;--bd:#e5d6aa;--bd2:#d5c4a1;--tx:#3c3836;--mt:#665c54;--dm:#74685d;--ac:#6e6a0c;--tx-on-ac:#ffffff;--dir:#7c6f64}
#fe[data-palette="velvet"],html[data-bfb~="velvet"]{
  --bg:#22212c;--s1:#282a36;--s2:#2f3140;--s3:#383a4c;--bd:#363849;--bd2:#4a4d63;--tx:#f8f8f2;--mt:#b9bccf;--dm:#9195b0;--ac:#ff79c6;--tx-on-ac:#22212c;--dir:#b9bccf}
#fe[data-palette="velvet"][data-theme="light"],html[data-bfb~="velvet"][data-bfb~="light"]{
  --bg:#f7f5fb;--s1:#ffffff;--s2:#efebf6;--s3:#e3ddef;--bd:#e2dcee;--bd2:#cdc4e0;--tx:#282a36;--mt:#565975;--dm:#6b6e8b;--ac:#b4237a;--tx-on-ac:#ffffff;--dir:#626582}
#fe[data-palette="coral"],html[data-bfb~="coral"]{
  --bg:#161211;--s1:#1e1817;--s2:#271f1d;--s3:#322826;--bd:#322826;--bd2:#483a37;--tx:#f4ebe8;--mt:#c2aca6;--dm:#9f8984;--ac:#ff7b6b;--tx-on-ac:#161211;--dir:#c2aca6}
#fe[data-palette="coral"][data-theme="light"],html[data-bfb~="coral"][data-bfb~="light"]{
  --bg:#fcf3f1;--s1:#ffffff;--s2:#f7e8e4;--s3:#eed8d2;--bd:#edd9d3;--bd2:#dfc2ba;--tx:#2d1b17;--mt:#6f524b;--dm:#84665f;--ac:#c13a29;--tx-on-ac:#ffffff;--dir:#7b5d56}
#fe[data-palette="neon"],html[data-bfb~="neon"]{
  --bg:#1a1b26;--s1:#1f2030;--s2:#24283b;--s3:#2c3047;--bd:#2a2e42;--bd2:#3b4261;--tx:#c0caf5;--mt:#9aa5ce;--dm:#7d86aa;--ac:#7dcfff;--tx-on-ac:#1a1b26;--dir:#9aa5ce}
#fe[data-palette="neon"][data-theme="light"],html[data-bfb~="neon"][data-bfb~="light"]{
  --bg:#e9ebf3;--s1:#ffffff;--s2:#e1e4ef;--s3:#d3d8e8;--bd:#d5d9e7;--bd2:#bcc2d8;--tx:#343b58;--mt:#4c5578;--dm:#5e6688;--ac:#0b6f8f;--tx-on-ac:#ffffff;--dir:#5a6385}
#fe[data-palette="matcha"],html[data-bfb~="matcha"]{
  --bg:#12140f;--s1:#191c15;--s2:#20241b;--s3:#2a2f23;--bd:#292e22;--bd2:#3c4331;--tx:#ecefe2;--mt:#b0b79d;--dm:#90977e;--ac:#b5d36b;--tx-on-ac:#12140f;--dir:#b0b79d}
#fe[data-palette="matcha"][data-theme="light"],html[data-bfb~="matcha"][data-bfb~="light"]{
  --bg:#f4f5ec;--s1:#fefff8;--s2:#ecefe0;--s3:#e0e5cf;--bd:#dfe3cf;--bd2:#c9d0b0;--tx:#22261a;--mt:#545c42;--dm:#687056;--ac:#557311;--tx-on-ac:#ffffff;--dir:#626a4e}
#fe[data-palette="plum"],html[data-bfb~="plum"]{
  --bg:#18121a;--s1:#1f1722;--s2:#281d2c;--s3:#332538;--bd:#322537;--bd2:#47354e;--tx:#f1e9f3;--mt:#bba7c1;--dm:#98859e;--ac:#f2c14e;--tx-on-ac:#18121a;--dir:#bba7c1}
#fe[data-palette="plum"][data-theme="light"],html[data-bfb~="plum"][data-bfb~="light"]{
  --bg:#f8f2f9;--s1:#ffffff;--s2:#f1e7f3;--s3:#e6d7e9;--bd:#e5d6e8;--bd2:#d2bdd6;--tx:#2a1a2e;--mt:#634f68;--dm:#7a657f;--ac:#865700;--tx-on-ac:#ffffff;--dir:#705a75}
`;
