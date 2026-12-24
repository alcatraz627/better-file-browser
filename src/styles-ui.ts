// Styles for the shared controls (button rows, sliders, dropdowns, chip
// lists), the newer palettes, and the Settings pages built from them.
// Appended after the main sheet, so these rules win where they overlap.
import { CONTROLS_CSS } from './css/controls';
import { PALETTES_CSS } from './css/palettes';

export const UI_CSS = `
${PALETTES_CSS}.fe-set-thumb[data-p="pine"]{--a:oklch(.83 .095 170);--b:oklch(.242 0.015 190)}
#fe[data-theme="light"] .fe-set-thumb[data-p="pine"]{--a:oklch(.43 .085 172);--b:oklch(.95 0.01 190)}
.fe-set-thumb[data-p="rose"]{--a:oklch(.80 .100 350);--b:oklch(.242 0.017 330)}
#fe[data-theme="light"] .fe-set-thumb[data-p="rose"]{--a:oklch(.46 .145 354);--b:oklch(.95 0.009 330)}
.fe-set-thumb[data-p="copper"]{--a:oklch(.79 .110 48);--b:oklch(.242 0.005 265)}
#fe[data-theme="light"] .fe-set-thumb[data-p="copper"]{--a:oklch(.54 .140 42);--b:oklch(.95 0.003 265)}
.fe-set-thumb[data-p="teal"]{--a:#3cc6c0;--b:#1c2328}
#fe[data-theme="light"] .fe-set-thumb[data-p="teal"]{--a:#0e8f8a;--b:#eef3f5}
.fe-set-thumb[data-p="ocean"]{--a:#4da3ff;--b:#19222f}
.fe-set-thumb[data-p="forest"]{--a:#5fc77a;--b:#1a231d}
.fe-set-thumb[data-p="ember"]{--a:#ff8a3d;--b:#251d17}
.fe-set-thumb[data-p="nord"]{--a:#88c0d0;--b:#2c323c}
#fe[data-theme="light"] .fe-set-thumb[data-p="ocean"]{--a:#1f6fd1;--b:#eef3f9}
#fe[data-theme="light"] .fe-set-thumb[data-p="forest"]{--a:#2e8b47;--b:#f0f4ef}
#fe[data-theme="light"] .fe-set-thumb[data-p="ember"]{--a:#c85a12;--b:#f8f2ec}
#fe[data-theme="light"] .fe-set-thumb[data-p="nord"]{--a:#5e81ac;--b:#eceff4}
.fe-set-thumb[data-p="mocha"]{--a:#cba6f7;--b:#2a2a3c}
.fe-set-thumb[data-p="solar"]{--a:#e0a800;--b:#073642}
.fe-set-thumb[data-p="grove"]{--a:#b8bb26;--b:#2c2a29}
.fe-set-thumb[data-p="velvet"]{--a:#ff79c6;--b:#2f3140}
.fe-set-thumb[data-p="coral"]{--a:#ff7b6b;--b:#271f1d}
.fe-set-thumb[data-p="neon"]{--a:#7dcfff;--b:#24283b}
.fe-set-thumb[data-p="matcha"]{--a:#b5d36b;--b:#20241b}
.fe-set-thumb[data-p="plum"]{--a:#f2c14e;--b:#281d2c}
#fe[data-theme="light"] .fe-set-thumb[data-p="mocha"]{--a:#8839ef;--b:#eff1f5}
#fe[data-theme="light"] .fe-set-thumb[data-p="solar"]{--a:#8a6700;--b:#fdf6e3}
#fe[data-theme="light"] .fe-set-thumb[data-p="grove"]{--a:#6e6a0c;--b:#f9f5d7}
#fe[data-theme="light"] .fe-set-thumb[data-p="velvet"]{--a:#b4237a;--b:#f7f5fb}
#fe[data-theme="light"] .fe-set-thumb[data-p="coral"]{--a:#c13a29;--b:#fcf3f1}
#fe[data-theme="light"] .fe-set-thumb[data-p="neon"]{--a:#0b6f8f;--b:#e9ebf3}
#fe[data-theme="light"] .fe-set-thumb[data-p="matcha"]{--a:#557311;--b:#f4f5ec}
#fe[data-theme="light"] .fe-set-thumb[data-p="plum"]{--a:#865700;--b:#f8f2f9}


/* Settings rows: a wide row puts its control under the label. */
.fe-set.wide{flex-direction:column;align-items:stretch;gap:var(--sp-4)}
.fe-set.wide .fe-set-c{max-width:none;justify-content:flex-start}
/* A wide row's lone control takes the row's width. Without this a grid that
   fits "as many columns as there is room for" sits in a box as narrow as its
   content and lays itself out one item per line (the App icon list did). */
.fe-set.wide .fe-set-c>:only-child{flex:1 1 auto;min-width:0}
/* A section heading with buttons keeps the height of one without, so every card sits the same distance under its title. */
.fe-set-h .sect-acts{margin-block:-6px}
.fe-set.wide .fe-st-input{width:100%}
.fe-set[hidden],#fe-st-saved-move[hidden]{display:none}
#fe-st-notes-root{width:420px}
#fe-st-home-url{background:none;border-color:transparent;color:var(--mt);text-align:right;text-overflow:ellipsis}
.fe-st-fontsample{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-5) var(--sp-6);background:var(--wash);border-bottom:1px solid var(--shade)}
.fe-st-fontsample b{font:600 calc(var(--fs-xl) * 1.1) var(--font-head)}
.fe-st-fontsample span{font:var(--fs-md) var(--font-text);color:var(--mt)}
.fe-st-fontsample code{font:var(--fs-md) var(--mono);color:var(--mt)}
.fe-st-readsample{padding:var(--sp-5) var(--sp-6);background:var(--wash);border-bottom:1px solid var(--shade)}
.fe-st-readsample > div{transition:max-width var(--t-fast) var(--ease)}
.fe-st-readsample[data-col="xl"] > div{max-width:88%}
.fe-st-readsample[data-col="lg"] > div{max-width:72%}
.fe-st-readsample[data-col="md"] > div{max-width:56%}
.fe-st-readsample b{font-family:var(--font-head);font-size:var(--fs-xl)}
.fe-st-readsample p{margin:var(--sp-2) 0;font-family:var(--font-text);font-size:calc(15px * var(--ui-text-scale,1));line-height:var(--rd-lh,1.65);color:var(--tx)}
.fe-st-readsample pre{margin:0;padding:var(--sp-3);overflow:auto;border-radius:var(--r-sm);background:var(--card);font:var(--rd-code,13px) var(--mono);white-space:pre}
#fe[data-wrap="on"] .fe-st-readsample pre{white-space:pre-wrap}
.fe-set-c .fe-seg{flex-wrap:wrap;height:auto;min-height:var(--seg-h)}
#fe-st-reset:not(:hover){color:var(--tone-danger)}
.fe-switch:disabled{opacity:.45;cursor:not-allowed}
.fe-dv-clamp.open .fe-dv-more svg{transform:rotate(180deg)}
.fe-set.wide .fe-set-tx:has(.fe-set-l:empty){gap:0}
.fe-set-c{display:flex;align-items:center;justify-content:flex-end;gap:var(--sp-4);flex:none;max-width:70%;flex-wrap:wrap}
#fe-st-term-hint{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--mono);font-size:var(--fs-sm)}
.fe-set-sws.grid4{display:grid;grid-template-columns:repeat(4,max-content);gap:var(--sp-2) var(--sp-4);justify-content:end}
/* Palettes and gradients sit eight to a row, at one size, with their names under them. */
.fe-set-sws.grid8{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:var(--sp-1) var(--sp-2)}
.fe-set-sws.grid8 .fe-set-sw{padding:var(--sp-2) 0;gap:var(--sp-2);font-size:var(--fs-sm)}
.fe-set-sws.grid8 .fe-set-thumb{width:100%;max-width:76px;height:var(--bar-h)}
.fe-set-modes .fe-set-sw{align-items:stretch;text-align:center;padding:var(--sp-1);font-size:var(--fs-sm)}
.fe-set-modes .fe-set-thumb{width:76px;height:var(--bar-h)}

/* Icon button: no fill until hovered. */
.fe-ibtn{flex:none}




${CONTROLS_CSS}/* App icons: a grid of 16 tiles. */
.fe-appicons{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:var(--sp-2)}
.fe-appicon{position:relative;display:flex;flex-direction:column;align-items:center;gap:var(--sp-2);padding:var(--sp-2);border-radius:10px;cursor:pointer;color:var(--mt);font-size:var(--fs-sm);
  transition:background var(--t-fast) var(--ease)}
.fe-appicon:hover{background:var(--hover)}
.fe-appicon input{position:absolute;opacity:0;pointer-events:none}
.fe-appicon img{width:32px;height:32px;border-radius:10px;box-shadow:0 1px 3px rgb(var(--ink) / .25);transition:transform var(--t-fast) var(--ease)}
.fe-appicon:hover img{transform:translateY(-1px) scale(1.04)}
.fe-appicon:has(input:checked){color:var(--tx)}
.fe-appicon:has(input:checked) img{box-shadow:0 0 0 2px var(--ac),0 2px 6px rgb(var(--ink) / .25)}
.fe-appicon:has(input:focus-visible){outline:2px solid var(--ac);outline-offset:1px}

/* Icon rules. */
/* "Add" stands in its own column, so a second line of chips starts under the first chip, not under the word. */
.fe-rule-sugg{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-3);padding:var(--sp-5) var(--sp-6) var(--sp-2) calc(var(--sp-6) + 36px)}
.fe-rule-sugg:empty{display:none}
.fe-rule-sugg-l{position:absolute;left:var(--sp-6);top:calc(var(--sp-5) + 4px);font-size:var(--fs-sm);color:var(--dm)}
.chip.fe-rule-add > svg{width:13px;height:15px}
#fe-st-rules-list{padding:var(--sp-3) 0 var(--sp-4)}
.fe-rule{display:grid;grid-template-columns:auto auto minmax(80px,.55fr) minmax(0,1fr) auto auto;align-items:center;gap:var(--sp-4);padding:var(--sp-3) 0;border-radius:var(--row-r)}
.fe-rule:hover{background:var(--hover)}
.fe-rule.off .fe-rule-ico,.fe-rule.off .fe-st-rule-pattern,.fe-rule.off .fe-st-rule-name{opacity:.45}
.fe-rule.win{background:color-mix(in srgb,var(--ac) 12%,transparent);box-shadow:inset 3px 0 0 var(--ac)}
.fe-rule-try{display:flex;align-items:center;gap:var(--sp-4);flex-wrap:wrap;padding:var(--sp-3) 0 0}
.fe-rule-try>input{flex:0 1 260px;min-width:0}
#fe-st-rule-try-out{display:flex;align-items:center;gap:var(--sp-3);color:var(--mt);font-size:var(--fs-sm)}
#fe-st-rule-try-out svg{width:16px;height:18px;flex:none}
#fe-st-rule-try-out b{color:var(--tx);font-weight:600}
/* Settings, Web pages: a site with its mode, and a marked page with its count. */
.fe-rule.fe-web-site{grid-template-columns:minmax(0,1fr) auto auto;padding:var(--sp-3) var(--sp-5) var(--sp-3) var(--sp-6)}
.fe-rule.fe-web-page{grid-template-columns:minmax(0,1fr) auto auto;padding:var(--sp-3) var(--sp-5) var(--sp-3) var(--sp-6)}
.fe-web-host,.fe-web-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-web-title{color:inherit;text-decoration:none}
.fe-web-title:hover{text-decoration:underline}
.fe-web-meta{color:var(--dm);font-size:var(--fs-sm);white-space:nowrap}
#fe-st-web-add-host{width:200px}
:is(#fe-st-web-sites,#fe-st-web-marks,#fe-st-ai-rules)>.empty{padding-inline:var(--sp-6)}
/* A note inside a list that is already padded would be indented twice. */
.fe-tc>.fe-set-note{padding-inline:0;grid-column:1/-1}
/* Settings, Data: what Export holds, a switch each. */
.fe-st-parts{display:flex;flex-wrap:wrap;gap:var(--sp-3) var(--sp-7);padding:0 var(--sp-6) var(--sp-5)}
.fe-st-part{display:inline-flex;align-items:center;gap:var(--sp-3);color:var(--mt);cursor:pointer}
.fe-st-part:has(:checked){color:var(--tx)}
/* Settings, Browse: each view drawn small, so the choice shows what it looks like. */
#fe-st-defview{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:var(--sp-3);width:100%;padding:0;background:none;border:0;box-shadow:none;height:auto}
#fe-st-defview .fe-seg-b{display:flex;flex-direction:column;align-items:center;gap:var(--sp-3);height:auto;padding:var(--sp-4) var(--sp-2) var(--sp-3);border:1px solid var(--shade2);border-radius:10px;background:none;color:var(--mt)}
#fe-st-defview .fe-seg-b:hover{background:var(--hover);color:var(--tx)}
#fe-st-defview .fe-seg-b[aria-checked="true"]{border-color:var(--ac);background:color-mix(in srgb,var(--ac) 12%,transparent);color:var(--tx)}
.fe-st-mini{display:flex;flex-direction:column;gap:4px;width:100%;max-width:84px;height:48px;padding:6px;border-radius:6px;background:var(--bg);border:1px solid var(--bd);overflow:hidden}
.fe-st-mini i,.fe-st-mini b{display:block}
.fe-st-mini i{height:3px;border-radius:2px;background:color-mix(in srgb,var(--tx) 24%,transparent)}
.fe-st-mini b{display:grid;gap:4px;width:100%}
/* Settings, Reading: editable folders, one row each. */
.fe-st-folders{display:flex;flex-direction:column;width:100%}
.fe-st-folder{display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;align-items:center;gap:var(--sp-2);padding:var(--sp-1) 0}
.fe-st-folder .tb{font-family:var(--mono)}
.fe-switch.sm{width:28px;height:16px;border-radius:var(--row-r)}
.fe-switch.sm::after{width:12px;height:12px}
.fe-switch.sm:checked::after{transform:translateX(12px)}
.fe-rule-ico svg{width:18px;height:20px}
.fe-st-rule-pattern{width:100%}
.fe-rule-n{min-width:26px;padding:var(--sp-1) var(--sp-3);border-radius:10px;background:color-mix(in srgb,var(--tx) 7%,transparent);color:var(--mt);font:500 var(--fs-sm) var(--mono);text-align:center}
.fe-tc-pop{position:fixed;display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-3);width:220px;padding:var(--sp-4);border-radius:var(--pop-r);background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);z-index:var(--z-pop,60)}
.fe-rule-pop{position:fixed;width:330px;padding:var(--sp-5);border-radius:var(--pop-r);display:flex;flex-direction:column;gap:var(--sp-5);
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur)}
.fe-rp-sec{display:flex;flex-direction:column;gap:var(--sp-3)}
.fe-rp-l{font-size:var(--fs-xs);font-weight:600;color:var(--dm);text-transform:none;letter-spacing:0}
.fe-rp-glyphs{display:grid;grid-template-columns:repeat(9,1fr);gap:var(--sp-2)}
.fe-rp-g{display:grid;place-items:center;height:34px;padding:0;border:0;border-radius:7px;background:none;cursor:pointer}
.fe-rp-g svg{width:20px;height:var(--ctl-sm)}
.fe-rp-g:hover{background:var(--hover)}
.fe-rp-g.on{background:var(--on);box-shadow:inset 0 0 0 1.5px var(--ac)}
.fe-rp-label{width:90px}
.fe-mark-pop{max-height:min(70vh,620px);overflow:auto}
.fe-mark-pop>.btn{align-self:flex-end}
.fe-rp-sw{display:grid;grid-template-columns:repeat(8,1fr);gap:var(--sp-3);align-items:center}
.fe-ow-pop{width:auto}
.fe-ow-pop .fe-rp-sw{grid-template-columns:repeat(5,26px);justify-content:start}
.fe-rp-c{width:26px;height:26px;padding:0;border:0;border-radius:50%;background:var(--c);cursor:pointer;box-shadow:inset 0 0 0 1px rgb(var(--ink) / .15);transition:transform var(--t-fast) var(--ease)}
.fe-rp-c:hover{transform:scale(1.1)}
.fe-rp-c.none{background:linear-gradient(135deg,transparent 46%,var(--nc-red) 46% 54%,transparent 54%);box-shadow:inset 0 0 0 1px var(--bd2)}
.fe-rp-c.none.on{box-shadow:inset 0 0 0 1px var(--bd2),0 0 0 2px var(--card),0 0 0 4px var(--dm)}
.fe-dlg-title:has(.fe-dlg-search){flex-wrap:wrap;row-gap:var(--sp-5)}
.fe-dlg-search{display:flex;flex-basis:100%}
.fe-dlg-search>input{width:100%}
.fe-dlg-box.searching .fe-dlg-tab.on:not(:hover){background:none;color:var(--mt)}
.fe-dlg-results{display:none}
.fe-dlg-box.searching>.fe-dlg-pane:not(.fe-dlg-results){display:none}
.fe-dlg-box.searching .fe-dlg-results{display:flex;flex-direction:column;gap:var(--sp-7);padding-top:var(--sp-5)}
.fe-dlg-results>.fe-dlg-pane{display:flex;flex-direction:column;gap:var(--sp-6);margin:0;padding:0;overflow:visible;min-height:auto;background:none;box-shadow:none;animation:none}
.fe-dlg-results .fe-dlg-ph{position:relative}
.fe-dlg-results .fe-dlg-ph::before{display:none}
.fe-sr-miss{display:none!important}
.fe-dlg-tab.fe-sr-none{opacity:.45}
.fe-dlg-n{margin-left:auto}
.fe-dlg-hits{display:flex;flex-direction:column;gap:1px;margin:calc(var(--sp-1) * -1) 0 var(--sp-2);padding-left:calc(var(--sp-4) + 22px + var(--row-gap))}
.fe-dlg-hit{padding:3px var(--sp-3);border:0;border-radius:6px;background:none;color:var(--mt);font-size:var(--fs-sm);text-align:left;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fe-dlg-hit:hover,.fe-dlg-hit:focus-visible{background:var(--hover);color:var(--tx)}
/* A narrow dialog has its tabs as a row of icons: counts stay, the named matches go. */
@container dlg (max-width:420px){.fe-dlg-hits{display:none}.fe-dlg-n{margin-left:2px}}
.fe-dlg-more{padding:2px var(--sp-3);font-size:var(--fs-xs);color:var(--dm)}
::highlight(bfb-settings-hit){background:color-mix(in srgb,var(--gold) 45%,transparent);color:inherit}
@keyframes fe-sr-flash{from{background:color-mix(in srgb,var(--ac) 22%,transparent)}to{background:transparent}}
.fe-sr-flash{animation:fe-sr-flash calc(var(--t-flash) + var(--t-base)) var(--ease)}
.fe-fv-bar{display:flex;align-items:center;gap:var(--sp-5);padding:var(--sp-4) var(--sp-6) var(--sp-2)}
.fe-fv-l{font-size:var(--fs-md);color:var(--mt);margin-right:calc(var(--sp-2) * -1)}
.fe-fv-tree{display:inline-flex;align-items:center;gap:var(--sp-3);font-size:var(--fs-md);color:var(--mt);cursor:pointer}
#fe-st-fv-list{display:flex;flex-direction:column;gap:2px;padding:var(--sp-2) var(--sp-5) var(--sp-4)}
#fe-st-fv-list>.empty{padding:var(--sp-5) var(--sp-2)}
.fe-fv-group{display:flex;flex-direction:column;gap:2px}
.fe-fv-group+.fe-fv-group{margin-top:var(--sp-4)}
.fe-fv-group h4{padding:var(--sp-2) var(--sp-2)}
.fe-fv-group h4 span{font-weight:500}
.fe-fv-row{display:grid;grid-template-columns:minmax(0,1fr) 168px 28px;align-items:center;gap:var(--sp-4);padding:var(--sp-2) var(--sp-2) var(--sp-2) calc(var(--sp-2) + var(--depth,0) * 18px);border-radius:var(--row-r)}
.fe-fv-row:hover{background:var(--hover)}
.fe-fv-row.here{background:color-mix(in srgb,var(--ac) 9%,transparent)}
.fe-fv-path{display:flex;align-items:center;gap:var(--sp-3);min-width:0;color:var(--tx);text-decoration:none;font-size:var(--fs-lg)}
.fe-fv-path svg{flex:none;width:15px;height:15px;color:var(--dir)}
.fe-fv-path span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--mono);font-size:var(--fs-md)}
.fe-fv-path em{flex:none;font-style:normal;font-size:var(--fs-xs);color:var(--ac)}
.fe-fv-path:hover span{text-decoration:underline}
.fe-fv-view{width:100%}
.fe-st-lenses{display:flex;flex-direction:column;gap:2px}
.fe-lens-row{display:grid;grid-template-columns:24px 20px minmax(0,1fr) auto;align-items:center;gap:var(--sp-4);padding:var(--sp-2) 0;border-radius:var(--row-r)}
.fe-lens-row:hover{background:var(--hover)}
.fe-menu-cut{grid-template-columns:24px minmax(0,1fr) auto}
.fe-menu-cut-ln{border-top:1px solid var(--bd2)}
.fe-lens-row.dragging{opacity:.4}
.fe-lens-row.off .fe-lens-ico,.fe-lens-row.off .fe-lens-nm{opacity:.45}
.fe-lens-grip{display:grid;place-items:center;width:24px;height:28px;padding:0;border:0;border-radius:6px;background:none;color:var(--dm);cursor:grab}
.fe-lens-grip:hover{color:var(--tx);background:var(--hover)}
.fe-lens-grip:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
.fe-lens-ico{display:grid;place-items:center;color:var(--mt)}
.fe-lens-ico svg{width:16px;height:16px}
.fe-lens-nm{font-size:var(--fs-lg);color:var(--tx)}
.fe-set-c:has(>#fe-st-ow-list){flex-direction:column;align-items:stretch;gap:var(--sp-3)}
#fe-st-ow-add{align-self:flex-start}
.fe-ow-list{display:flex;flex-direction:column;gap:2px;min-width:0}
.fe-ow-head,.fe-ow-row{display:grid;grid-template-columns:34px minmax(96px,.45fr) minmax(0,1fr) 64px 56px 28px;align-items:center;column-gap:var(--sp-4)}
.fe-ow-row{padding:var(--sp-2) 0;border-radius:var(--row-r)}
.fe-ow-head{padding-bottom:var(--sp-1)}
.fe-ow-head span{font-size:var(--fs-sm);color:var(--dm);text-align:center}
.fe-ow-head span:nth-child(2),.fe-ow-head span:nth-child(3){text-align:left}
.fe-ow-row>.fe-switch{justify-self:center}
.fe-ow-row>input.tb{width:100%;min-width:0}
.fe-ow-ball{width:14px;height:14px;border-radius:50%;background:var(--c)}
.fe-ow-ball.none{background:none;border:1.5px dashed var(--dm)}
.fe-ow-st{grid-column:2/-1;padding-top:var(--sp-1);font-size:var(--fs-sm);color:var(--dm);overflow-wrap:anywhere}
.fe-ow-st:empty{display:none}
.fe-ow-st[data-tone="bad"]{color:var(--nc-red)}
.fe-ow-pick{width:26px;height:26px;padding:3px;border:0;border-radius:50%;background:conic-gradient(#ff6b6b,#ffd43b,#51cf66,#3bc9db,#748ffc,#da77f2,#ff6b6b);cursor:pointer}
.fe-ow-pick::-webkit-color-swatch-wrapper{padding:0}
.fe-ow-pick::-webkit-color-swatch{border:2px solid var(--card);border-radius:50%}
.fe-ow-dot{flex:none;width:16px;height:16px;background:radial-gradient(circle,var(--c) 0 4.5px,transparent 5px)}
.fe-rp-c.on{box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--c)}
.fe-rp-c:focus-visible,.fe-rp-g:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
.fe-rp-hex{grid-column:span 4}

/* AI: a status line on top, then the model controls and the list. */
.fe-ai-hero{display:flex;align-items:center;gap:var(--sp-5);padding:var(--sp-6) 18px;flex:none;background:var(--group)}
.fe-ai-hero .fe-st-ai-head{margin:0}
.fe-ai-hero .fe-st-ai-blink,.fe-ai-hero .fe-st-ai-blink .dot{width:12px;height:12px}
.fe-ai-hero-tx{flex:1;display:flex;flex-direction:column;gap:var(--sp-2);min-width:0}
.fe-ai-hero-tx b{font-size:var(--fs-xl);font-weight:650;color:var(--tx)}
.fe-ai-hero-tx span{font-size:var(--fs-md);color:var(--mt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#fe-st-ai-grid{display:grid;grid-template-columns:auto 1fr;gap:var(--sp-2) var(--sp-5);padding:var(--sp-4) var(--sp-6) var(--sp-5);border-top:1px solid var(--shade)}
#fe-st-ai-grid:empty{display:none}
.fe-st-ai-hint code{background:var(--bg);border:1px solid var(--bd);border-radius:3px;padding:0 var(--sp-2);font-size:var(--fs-sm);color:var(--mt);font-family:var(--mono)}
.fe-dm{color:var(--dm)}
/* A model's name lines up under its family's: past the chevron and the icon. */
.fe-ai-fam{--in-m:calc(var(--sp-4) + 2*var(--sp-7) + var(--sp-2));padding:var(--sp-3);border-top:1px solid var(--shade)}
.fe-ai-fam:first-child{border-top:0}
.fe-ai-fam-h,.fe-ai-m,.fe-ai-dir-h{display:flex;align-items:center;gap:var(--sp-4);min-height:var(--bar-h);padding:0 var(--sp-4);border-radius:var(--row-r)}
.fe-ai-m:hover{background:var(--hover)}
.fe-ai-fam > .fe-ai-m{padding-left:var(--in-m)}
.fe-ai-fold{display:flex;align-items:center;gap:var(--sp-4);flex:1 0 auto;min-height:var(--bar-h);padding:0;border:0;background:none;color:var(--mt);font:inherit;text-align:left;cursor:pointer}
.fe-ai-fold:disabled{cursor:default}
.fe-ai-fold:disabled .chev{visibility:hidden}
.fe-ai-fold b{font-size:var(--fs-lg);font-weight:650;color:var(--tx)}
.fe-ai-fold .fe-grp-n{margin-left:0}
.fe-ai-m b{flex:none;font-size:var(--row-fs);font-weight:550;color:var(--tx)}
.fe-ai-m-id{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:var(--fs-sm) var(--mono);color:var(--dm)}
.fe-ai-gap{flex:1}
.fe-ai-said{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-sm);font-style:italic;color:var(--dm)}
.fe-ai-said[hidden]{display:none}
.fe-ai-fam.off b,.fe-ai-m.off b,.fe-ai-m.off .fe-ai-m-id{color:var(--dm);font-weight:500}
.fe-ai-words{display:block;width:calc(100% - 2*var(--sp-4));margin:var(--sp-2) var(--sp-4) var(--sp-4)}
.fe-ai-m + .fe-ai-words{width:calc(100% - var(--sp-4) - var(--in-m));margin-left:var(--in-m)}
.fe-ai-dir{padding:var(--sp-3) var(--sp-3) 0 calc(var(--sp-3) + var(--in)*var(--sp-7));border-bottom:1px solid var(--shade)}
.fe-ai-dir-h > svg{flex:none;width:15px;height:15px;color:var(--mt)}
.fe-ai-dir > .fe-ai-dir-h{flex-wrap:wrap}
.fe-ai-dir-h b{flex:none;max-width:50%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--row-fs);font-weight:550;color:var(--tx)}
.fe-ai-path{flex:1 1 0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:var(--fs-sm) var(--mono);color:var(--dm)}
.fe-ai-add{display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-4) var(--sp-6)}

/* The command palette. */
.fe-pal-wrap{position:fixed;inset:0;z-index:var(--z-tip);display:flex;justify-content:center;align-items:flex-start;padding-top:12vh;animation:fe-fade var(--t-fast) var(--ease);background:var(--veil)}
.fe-pal{--dm:var(--mt);max-height:min(560px,72vh);display:flex;flex-direction:column;overflow:hidden;background:var(--sky-own);border:0;border-radius:var(--r-sheet);box-shadow:var(--pop-sh);width:min(760px,calc(100vw - 32px));animation:fe-up var(--t-base) var(--ease)}
.fe-pal-q{display:flex;align-items:center;gap:var(--sp-4);padding:var(--sp-5) var(--sp-6);color:var(--dm);border:0}
.fe-pal-q input{flex:1;border:0;outline:0;background:none;color:var(--tx);font:inherit;font-family:var(--font-head);font-size:calc(var(--fs-xl) * 1.25);font-weight:550}
.fe-pal-list{flex:1;overflow-y:auto;padding:var(--sp-3)}
/* Palette tabs: one per kind of entry, each with its own colour, which the
   entries of that kind share. */
.fe-pal-tabs{flex:none;display:flex;flex-wrap:wrap;gap:var(--sp-1);padding:var(--sp-2) var(--sp-3);border:0}
.fe-pal-tab{display:inline-flex;align-items:center;gap:var(--sp-2);flex:none;height:var(--ctl-md);padding:0 var(--sp-3);border:0;border-radius:var(--r-full);background:none;color:var(--mt);font:inherit;font-size:var(--fs-sm);cursor:pointer;transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.fe-pal-tab svg{width:1.1em;height:1.1em;color:var(--tab-c,var(--mt))}
.fe-pal-tab i{font-style:normal;color:var(--dm);font-size:var(--fs-xs)}
.fe-pal-tab:hover{background:var(--hover);color:var(--tx)}
.fe-pal-tab.on{background:color-mix(in srgb,var(--tab-c,var(--ac)) 16%,transparent);color:var(--tx)}
.fe-pal-tab.is-empty{opacity:.65}.fe-pal-tab.is-empty:not(.on)>span{display:none}
.fe-pal-tab[data-tab="actions"],.fe-pal-i[data-tab="actions"]{--tab-c:var(--ac)}
.fe-pal-tab[data-tab="tabs"],.fe-pal-i[data-tab="tabs"]{--tab-c:var(--nc-blue)}
.fe-pal-tab[data-tab="saved"],.fe-pal-i[data-tab="saved"]{--tab-c:var(--nc-yellow)}
.fe-pal-tab[data-tab="recent"],.fe-pal-i[data-tab="recent"]{--tab-c:var(--nc-purple)}
.fe-pal-tab[data-tab="notes"],.fe-pal-i[data-tab="notes"]{--tab-c:var(--nc-green)}
.fe-pal-tab[data-tab="here"],.fe-pal-i[data-tab="here"]{--tab-c:var(--dir)}
.fe-pal-tab[data-tab="comments"],.fe-pal-i[data-tab="comments"]{--tab-c:var(--nc-orange)}
.fe-pal-tab[data-tab="chats"],.fe-pal-i[data-tab="chats"]{--tab-c:var(--nc-pink)}
.fe-pal-g{padding:var(--sp-4) var(--sp-4) var(--sp-2)}
.fe-pal-i{display:flex;align-items:center;gap:var(--sp-4);padding:0 var(--sp-4);color:var(--tx);font-size:var(--row-fs);cursor:pointer;border-radius:var(--r-md);min-height:34px}
.fe-pal-i svg{flex:none;width:16px;height:16px;color:var(--tab-c,var(--mt))}
.fe-pal-t{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:450}
.fe-pal-s{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--dm);font-size:var(--fs-sm)}
.fe-pal-i kbd{margin-left:auto}
.fe-pal-foot{display:flex;gap:var(--sp-6);padding:var(--sp-4) var(--sp-5);font-size:var(--fs-sm);color:var(--dm);border:0;border-top:1px solid color-mix(in srgb,var(--bd) 55%,transparent)}
.fe-pal-foot span{display:inline-flex;align-items:center;gap:var(--sp-2)}

/* A key sequence waiting for its second key. */
.fe-chord{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:var(--z-tip);display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:var(--sp-4);max-width:min(720px,90vw);
  padding:var(--sp-4) var(--sp-5);border-radius:var(--pop-r);background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur);
  font-size:var(--fs-md);color:var(--mt);animation:fe-rise var(--t-fast) var(--ease)}
.fe-chord > kbd{background:var(--ac);color:var(--tx-on-ac);box-shadow:none}
.fe-chord-o{display:inline-flex;align-items:center;gap:var(--sp-2);color:var(--tx)}

/* Key badges while ⌥ is held. */
.fe-hints{position:fixed;inset:0;pointer-events:none}
.fe-hints > kbd{position:fixed;left:var(--x);top:var(--y);transform:translate(-50%,0);background:var(--ac);color:var(--tx-on-ac);box-shadow:0 2px 6px rgb(var(--ink) / .35);animation:fe-rise var(--t-fast) var(--ease)}
.fe-hints-tip{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-4) var(--sp-5);border-radius:var(--pop-r);
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);font-size:var(--fs-md);color:var(--mt)}

/* Where the keyboard is. */
.fe-area-flash{animation:fe-area var(--t-flash) var(--ease)}
@keyframes fe-area{0%{box-shadow:inset 0 0 0 2px var(--ac)}100%{box-shadow:inset 0 0 0 2px transparent}}
#fe-side .fe-si:focus-visible,#fe-side .fe-si-link:focus-visible,#fe-side summary:focus-visible,#fe-side .fe-nt-grp:focus-visible,
#fe-tabs .fe-tab:focus-visible,#fe-bc a:focus-visible,#fe-bc button:focus-visible{outline:2px solid var(--ac);outline-offset:-2px;border-radius:var(--row-r)}

/* Help: the keyboard map. Keys with a use are tinted; hovering an action
   lights its keys, hovering a key lights its actions. */
/* Settings, Keyboard: one row per action, its keys as buttons. */
.fe-keys-bar{display:flex;align-items:center;gap:var(--sp-4);margin-bottom:var(--sp-5)}
.fe-keys-bar>input{flex:1;min-width:0}
.fe-keys-bar .badge:empty{display:none}
.fe-set.fe-key{flex-wrap:wrap;min-height:42px;padding-block:var(--sp-2)}
.fe-key.changed .fe-set-l{color:var(--ac)}
.fe-key-c{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:var(--sp-2)}
.fe-key-slot{display:inline-flex;align-items:center;gap:var(--sp-2)}
.fe-key-slot+.fe-key-slot{margin-left:var(--sp-2)}
.fe-key-place{font-size:var(--fs-sm);color:var(--dm)}
.fe-key-k{display:inline-flex;align-items:center;gap:var(--sp-1);min-height:var(--ctl-md);padding:0 var(--sp-2);border:1px solid transparent;border-radius:var(--row-r);background:none;color:var(--tx);cursor:pointer;font:inherit}
.fe-key-k:hover{background:var(--hover);border-color:var(--bd2)}
.fe-key-k:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
.fe-key-k.on{border-color:var(--ac);background:color-mix(in srgb,var(--ac) 12%,transparent)}
.fe-key-k i,.fe-key-fixed i{font-style:normal;font-size:var(--fs-sm);color:var(--dm)}
.fe-key-k.on i{color:var(--ac)}
#fe-st-keys-list{display:flex;flex-direction:column;gap:var(--sp-6)}
.fe-key-fixed{display:inline-flex;align-items:center;gap:var(--sp-2);color:var(--dm)}
.fe-key-fixed svg{width:13px;height:13px}
.fe-key-reset:disabled{visibility:hidden}
.fe-key-ask{flex:1 0 100%;margin-top:var(--sp-2)}
.fe-km{display:flex;flex-direction:column;gap:var(--sp-5)}
.fe-km-board{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-5);border-radius:14px;background:color-mix(in srgb,var(--tx) 4%,var(--card));
  border:1px solid var(--bd);position:sticky;top:-2px;z-index:2;box-shadow:0 8px 16px -12px rgb(var(--ink) / .4)}
.fe-km-row-k{display:flex;gap:var(--sp-2)}
.fe-km-cap{flex:var(--w,1) 1 0;min-width:0;height:34px;display:grid;place-items:center;border-radius:7px;font:500 var(--fs-sm) var(--mono);color:var(--dm);
  background:color-mix(in srgb,var(--tx) 5%,transparent);box-shadow:inset 0 -2px 0 color-mix(in srgb,rgb(var(--ink)) 22%,transparent);transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease),transform var(--t-fast) var(--ease)}
.fe-km-cap.fn{height:var(--ctl-sm);font-size:var(--fs-xs)}
.fe-km-cap.used{color:var(--tx);background:color-mix(in srgb,var(--ac) 12%,transparent);cursor:pointer}
.fe-km-cap.hl{background:var(--ac);color:var(--tx-on-ac);transform:translateY(1px);box-shadow:inset 0 -1px 0 rgb(var(--ink) / .25),0 0 0 3px color-mix(in srgb,var(--ac) 30%,transparent)}
.fe-km-cap.pin{outline:2px solid var(--ac);outline-offset:2px}
.fe-km-ud{flex:1 1 0;display:flex;flex-direction:column;gap:var(--sp-1)}
.fe-km-cap.half{height:16px;font-size:9px}
.fe-km-bar{display:flex;align-items:center;gap:var(--sp-5);flex-wrap:wrap}
.fe-km-q{flex:1;min-width:200px;width:auto}
.fe-km-legend{font-size:var(--fs-sm);color:var(--dm);display:inline-flex;align-items:center;gap:var(--sp-2)}
.fe-km-list{columns:2 320px;column-gap:18px}
.fe-km-g{break-inside:avoid;margin-bottom:var(--sp-6);padding:var(--sp-2)}
.fe-km-g h3{padding:var(--sp-4) var(--sp-4) var(--sp-3)}
.fe-km-g h3 svg{width:14px;height:14px}
.fe-km-i{display:flex;align-items:center;justify-content:space-between;gap:var(--sp-4);min-height:var(--ctl-lg);padding:0 var(--sp-4);border-radius:var(--row-r);font-size:var(--row-fs);color:var(--tx)}
.fe-km-k{display:inline-flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:var(--sp-2);flex:0 1 auto;min-width:0}
.fe-km-then,.fe-km-or{font-style:normal;font-size:var(--fs-xs);color:var(--dm);padding:0 var(--sp-1)}

/* Help: cards. */
.fe-hs{display:flex;flex-direction:column;gap:var(--sp-4)}
.fe-hs h3{padding:0 var(--sp-1)}
.fe-hcs{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:var(--sp-4)}
.fe-hc{display:flex;align-items:center;gap:var(--sp-5);min-height:62px;padding:var(--sp-4) var(--sp-5);
  transition:transform var(--t-fast) var(--ease),border-color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease)}
.fe-hc:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--tone) 45%,var(--bd));box-shadow:0 6px 16px -10px color-mix(in srgb,var(--tone) 55%,transparent)}
.fe-hc-ico{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:10px;color:var(--tone);background:color-mix(in srgb,var(--tone) 16%,transparent)}
.fe-hc-ico svg{width:18px;height:var(--ctl-xs)}
.fe-hc-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--sp-1)}
.fe-hc-tx b{font-size:var(--fs-lg);font-weight:650;color:var(--tx)}
.fe-hc-tx span{font-size:var(--fs-md);color:var(--mt);line-height:1.35}
.fe-hc-tag{padding:var(--sp-1) var(--sp-4);border-radius:10px;font-size:var(--fs-sm);color:var(--tone);background:color-mix(in srgb,var(--tone) 14%,transparent)}
/* A journey card: a title, then its steps, each with its keys on the right. */
.fe-hj{display:flex;flex-direction:column;gap:var(--sp-4);padding:var(--sp-5) var(--sp-5)}
.fe-hj-h{display:flex;align-items:center;gap:var(--sp-4)}
.fe-hj-h .fe-hc-ico{width:28px;height:var(--ctl-md);border-radius:var(--row-r)}
.fe-hj-h b{font-size:var(--fs-lg);font-weight:650;color:var(--tx)}
.fe-hj-steps{display:flex;flex-direction:column;gap:var(--sp-2);margin:0;padding:0 0 0 38px;list-style:none;counter-reset:step}
.fe-hj-steps li{display:flex;align-items:center;justify-content:space-between;gap:var(--sp-4);min-height:24px;font-size:var(--fs-md);color:var(--mt);counter-increment:step}
.fe-hj-steps li::before{content:counter(step);flex:none;width:16px;font-size:var(--fs-xs);color:var(--dm)}
.fe-hj-steps li > span:first-of-type{flex:1;min-width:0}
#fe-help-modal .fe-dlg-pane.on{gap:22px}
/* Diff: a changed file per card, its name and counts staying in view while its lines scroll. */
.fe-df{--df-new:color-mix(in srgb,var(--tone-ok) 13%,transparent);--df-gone:color-mix(in srgb,var(--tone-danger) 13%,transparent);
  display:flex;flex-direction:column;gap:var(--sp-5);padding:0 var(--sp-6) var(--sp-8);container-type:inline-size}
.fe-df [data-k="new"]{--k:var(--tone-ok);--kb:var(--df-new)}
.fe-df [data-k="gone"]{--k:var(--tone-danger);--kb:var(--df-gone)}
.fe-df-bar{display:flex;align-items:center;gap:var(--sp-4);min-height:40px;color:var(--mt);font-size:var(--fs-md)}
.fe-df-bar b{color:var(--tx)}
.fe-df-sp{flex:1}
.fe-df-n{display:inline-flex;gap:var(--sp-3);font:600 var(--fs-sm) var(--mono);font-variant-numeric:tabular-nums}
.fe-df .fe-df-n b{font-weight:600;color:var(--k)}
.fe-df-sq{display:inline-flex;gap:2px}
.fe-df-sq i{width:8px;height:8px;border-radius:2px;background:var(--k)}
.fe-df-list>summary{cursor:pointer;color:var(--dm);font-size:var(--fs-sm);padding:var(--sp-1) 0;width:max-content}
.fe-df-list .row{width:100%;display:flex;align-items:center;gap:var(--sp-4);font:inherit;font-size:var(--fs-md);color:var(--tx);background:none;border:0;text-align:left;cursor:pointer}
.fe-df-list .row:hover{background:var(--hover)}
.fe-df-path{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--mono)}
.fe-df-st{flex:none;width:7px;height:7px;border-radius:50%;background:var(--nc-orange)}
.fe-df-st[data-state="added"]{background:var(--tone-ok)}.fe-df-st[data-state="deleted"]{background:var(--tone-danger)}
.fe-df-st:is([data-state="renamed"],[data-state="copied"]){background:var(--tone-info)}
.fe-df-lead>summary{cursor:pointer;font-weight:600;color:var(--tx)}
.fe-df-lead>pre{margin:var(--sp-3) 0 0;white-space:pre-wrap;overflow-wrap:anywhere;font:var(--fs-md)/1.5 var(--mono);color:var(--mt)}
.fe-df-f{overflow:clip;scroll-margin-top:var(--sp-3)}
.fe-df-f>summary{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:var(--sp-4);min-height:38px;padding:0 var(--sp-3) 0 var(--sp-4);background:var(--s2);cursor:pointer;list-style:none}
.fe-df-f[open]>summary{border-bottom:1px solid var(--bd)}
.fe-df-f>summary::-webkit-details-marker{display:none}
.fe-df-f>summary:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.fe-df-fold{display:grid;color:var(--dm);transition:transform var(--t-fast) var(--ease)}
.fe-df-f:not([open]) .fe-df-fold{transform:rotate(-90deg)}
.fe-df-name{flex:1;min-width:0;display:flex;align-items:baseline;gap:var(--sp-3);white-space:nowrap;overflow:hidden;font-size:var(--fs-lg)}
.fe-df-name b{flex:none;max-width:100%;overflow:hidden;text-overflow:ellipsis;font-weight:600}
.fe-df-dir{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;color:var(--dm);font:var(--fs-sm) var(--mono);direction:rtl;unicode-bidi:plaintext}
.fe-df-from{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;color:var(--mt);text-decoration:line-through;text-decoration-color:var(--dm)}
.fe-df-arrow{color:var(--dm)}
.fe-df-acts{flex:none;display:inline-flex}
.fe-df-b{font:calc(var(--rd-code,var(--fs-lg)) * var(--ui-text-scale,1))/1.6 var(--mono)}
.fe-df-note{font-family:var(--font-text)}
.fe-df-h{display:flex;gap:var(--sp-5);padding:var(--sp-2) var(--sp-5);color:var(--dm);background:color-mix(in srgb,var(--tone-info) 8%,transparent);font-size:var(--fs-sm);white-space:nowrap}
.fe-df-ctx{overflow:hidden;text-overflow:ellipsis}
.fe-df-l,.fe-df-c{display:grid;grid-template-columns:5.5ch 5.5ch minmax(0,1fr);background:var(--kb,none)}
.fe-df-c{grid-template-columns:5.5ch minmax(0,1fr)}
/* Numbers and signs are drawn, not written, so a copy holds only the code. */
.fe-df-ln{padding-right:var(--sp-3);text-align:right;color:var(--dm);font-size:.86em;line-height:1.86;user-select:none;background:var(--kb,none)}
.fe-df-ln::before{content:attr(data-n)}
.fe-df-t{position:relative;padding:0 var(--sp-4) 0 3ch;white-space:pre-wrap;overflow-wrap:anywhere;tab-size:4}
.fe-df-t::before{position:absolute;left:1ch;color:var(--k);font-weight:600}
[data-k="new"]>.fe-df-t::before{content:"+"}[data-k="gone"]>.fe-df-t::before{content:"−"}
.fe-df-w{border-radius:3px;background:color-mix(in srgb,var(--k) 34%,transparent);box-decoration-break:clone;-webkit-box-decoration-break:clone}
.fe-df-eol{margin-left:var(--sp-4);font:normal var(--fs-xs) var(--font-text);color:var(--dm)}
.fe-df-2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.fe-df-c+.fe-df-c{border-left:1px solid var(--bd)}
.fe-df-c.none{background:repeating-linear-gradient(-45deg,transparent 0 5px,color-mix(in srgb,var(--tx) 4%,transparent) 5px 6px)}
.fe-df[data-pick="old"] .fe-df-c[data-side="new"],.fe-df[data-pick="new"] .fe-df-c[data-side="old"]{user-select:none}
/* Wrap off: one column keeps each line whole and scrolls sideways; Split always wraps to fit its halves. */
#fe[data-wrap="off"] .fe-df[data-layout="one"] .fe-df-b{overflow-x:auto}
#fe[data-wrap="off"] .fe-df-l{width:max-content;min-width:100%}
#fe[data-wrap="off"] .fe-df-l>.fe-df-t{white-space:pre}
/* A narrow pane stacks the two sides and keeps one number per line. */
@container (max-width:560px){
  .fe-df-2{grid-template-columns:minmax(0,1fr)}
  .fe-df-2>.fe-df-c.none,.fe-df-2:not(:has([data-k="gone"],[data-k="new"]))>[data-side="old"]{display:none}
  .fe-df-c+.fe-df-c{border-left:0}
  .fe-df-l{grid-template-columns:4.5ch 4.5ch minmax(0,1fr)}
  .fe-df-sq,.fe-df-dir{display:none}
}
#fe-ql-body .fe-df{padding:0 var(--sp-4) var(--sp-5)}
`;
