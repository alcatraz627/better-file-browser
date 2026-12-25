// Rules that must come last: hidden parts, reduced motion, narrow windows.
// One part of the stylesheet; styles.ts joins the parts in order, and order decides which rule wins.

export const LAST_CSS = `/* Parts that start hidden and are shown by clearing their hidden attribute. */
#fe-ed-hist[hidden],#fe-fe-banner[hidden],#fe-fe[hidden],.fe-dlg[hidden],#fe-rc-tabs-sec[hidden],
#fe-sg-panel[hidden],#fe-filter-bar[hidden],#fe-find-depth-wrap[hidden],#fe-st-term-custom-row[hidden],#fe-ed-file[hidden],#fe-st-import-file[hidden]{display:none}
/* Reduced motion, in one place: the motion tokens go to zero and anything left still settles at once. */
@media (prefers-reduced-motion:reduce){
  :root,#fe{--t-fast:0ms;--t-base:0ms;--t-slow:0ms;--t-arrive:0ms}
  #fe-hint{transition:none}
  #fe *:not(.fe-area-flash,.fe-sr-flash,.fe-cl.flash),#fe *::before,#fe *::after{animation-duration:var(--t-off)!important;animation-iteration-count:1!important;transition-duration:var(--t-off)!important}
  /* "You are here" marks hold still for their moment instead of going. */
  #fe .fe-area-flash,#fe .fe-sr-flash,#fe .fe-cl.flash{animation-timing-function:step-end}
}

/* Narrow windows keep the reading column usable: the listing drops its
   lesser columns, Contents gives way to the text, and the sidebar is held
   to a share of the width (max-width beats a dragged inline width). */
@container fe-main (max-width:480px){
  .c-tp,.c-tg{display:none}
}
@container fe-main (max-width:480px){
  .c-dt{display:none}
}
/* A narrow window keeps the card out of the text until it is asked for;
   then it floats over the right side (the peek state, set in file-page.ts). */
@media (max-width:720px){
  #fe-toc-rail:not(.peek){display:none}
  #fe-toc-rail.peek{width:min(300px,calc(100% - 24px));right:12px}
}
@media (max-width:720px){
  #fe-side{max-width:42vw}
  #fe-side{width:clamp(180px,30vw,220px)}
  #fe-body{padding:var(--sp-3)}
  #fe-side-rz{width:6px}
  #fe-qlook.side{margin-left:var(--sp-3)}
}
/* A narrow dialog, in a small window or in the sidebar: the tabs run across the top. */
/* In the sidebar every tab stays in sight as an icon; the page's own header names the open one. */
@container dlg (max-width:480px){
  .fe-dlg-tabs{justify-content:space-between;gap:0;padding:var(--sp-2) var(--sp-2);overflow:hidden}
  /* The icons share the width equally, so a ninth tab still fits a narrow sidebar. */
  .fe-dlg-tab{flex:1 1 0;min-width:0;padding:var(--sp-2) 0;justify-content:center}
  .fe-dlg-tab b,.fe-dlg-tab i{display:none}
  /* A command's own line goes under its name, so the row keeps all its parts in sight. */
  .fe-set-c :is(.fe-ow-head,.fe-ow-row){grid-template-columns:34px minmax(0,1fr) 58px 50px 28px;column-gap:var(--sp-3)}
  .fe-set-c .fe-ow-head span:nth-child(3){display:none}
  .fe-set-c .fe-ow-row>.fe-ow-cmd{grid-column:2 / -1;grid-row:2}
  .fe-set-c .fe-ow-row>.fe-ow-st{grid-row:3}
  .fe-set-c #fe-st-defview{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
  .fe-dlg-pane .fe-keys-bar{flex-wrap:wrap}
  .fe-dlg-pane .fe-keys-bar>input{flex:1 0 100%}
}
@container dlg (max-width:720px){
  .fe-dlg-box{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr)}
  #fe-st-said{left:var(--sp-4)}
  .fe-dlg-tabs{grid-row:2;flex-direction:row}
  .fe-dlg-tab{flex:none}
  .fe-dlg-tab i,.fe-dlg-tab:not(.on) b{display:none}
  .fe-dlg-pane{grid-column:1;grid-row:3;margin:0 var(--sp-4) var(--sp-4)}
  /* In a narrow box, or docked, the preview is a row of its own between the tabs and the page. */
  .fe-dlg-box:has(>#fe-set-pv:not([hidden])){grid-template-rows:auto auto auto minmax(0,1fr)}
  #fe-set-pv{position:relative;top:auto;left:auto;right:auto;grid-column:1;grid-row:3;height:var(--pv-h-sm);margin:0 var(--sp-4) var(--sp-4)}
  #fe-set-pv[data-folded]{height:0;margin-bottom:0}
  .fe-dlg-box:has(>#fe-set-pv:not([hidden]))>.fe-dlg-pane{grid-row:4}
  .fe-dlg-box[data-pv]:not(.searching)>.fe-dlg-pane{margin-top:0}
  /* Settings rows stack: the label, then the control the full width. Written
     one step more specific than the wide rules in styles-ui.ts, which come later. */
  .fe-set-card .fe-set{flex-direction:column;align-items:stretch;gap:var(--sp-4)}
  .fe-set > .fe-set-c{max-width:none;justify-content:flex-start}
  .fe-ai-fam-h > .fe-ai-said,.fe-ai-m > .fe-ai-said{display:none}
  .fe-set-c .fe-set-sws.grid4{grid-template-columns:repeat(auto-fill,minmax(68px,1fr));justify-content:start}
  .fe-set-c .fe-set-sws.grid8{grid-template-columns:repeat(auto-fill,minmax(48px,1fr))}
  .fe-set-c .fe-set-modes{display:grid;grid-template-columns:repeat(3,minmax(0,76px))}
  .fe-set-c .fe-set-modes .fe-set-thumb{width:100%}
  .fe-set-c .fe-set-sws{width:100%;justify-content:flex-start}
  /* Help: one column of cards; the page header needs no room for the buttons. */
  .fe-dlg-pane .fe-hcs{grid-template-columns:minmax(0,1fr)}
  .fe-dlg-ph{padding-right:var(--sp-8)}
  .fe-km-g .fe-km-i{flex-wrap:wrap;padding-block:var(--sp-2)}
  .fe-km-i .fe-km-k{flex-wrap:wrap;margin-left:auto}
}
`;
