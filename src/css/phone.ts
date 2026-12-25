// The phone's own parts: five named tabs, the folder's title, two-line rows and
// the floating bar. phone-ui.ts puts these on the page after its other rules.

/** Room for the tabs along the bottom; a file page has the floating bar instead. */
export const TABS_H = 'var(--tabs-h)';
const FOOT = `calc(var(--below,0px) + ${TABS_H} + env(safe-area-inset-bottom)`;

export const PHONE_NAV_CSS = `
#bfb-fan,#bfb-title,#bfb-up,#bfb-more,.bfb-sw,#bfb-find-done,#fe-ql-more{display:none}
@media (max-width:760px),(max-height:500px) and (pointer:coarse){
  .bfb-web #fe{--tabs-h:58px;--tap:44px}
  /* A file in the viewer: its name, the ones around it, one "…" and Close. */
  .bfb-web #fe-qlook #fe-ql-hdr{--tap-w:44px;--tap-h:44px;flex-wrap:nowrap;gap:0}
  .bfb-web #fe-qlook #fe-ql-hdr > :not(#fe-ql-icon,#fe-ql-name,#fe-ql-step,#fe-ql-modes,#fe-ql-more,#fe-ql-close){display:none}
  .bfb-web #fe-qlook:not(.gal) #fe-ql-step:not([hidden]){display:inline-flex}
  .bfb-web #fe-qlook #fe-ql-more{display:inline-flex}
  html.bfb-web #fe #fe-qlook #fe-ql-hdr > #fe-ql-name{flex:1 1 0;max-width:none}
  .bfb-web #fe-qlook #fe-ql-at{font-size:var(--fs-sm);color:var(--mt);white-space:nowrap}
  .bfb-web #fe.fe-file-page,.bfb-web #fe:has(#fe-dp:not([hidden])){--tabs-h:0px}
  .bfb-web #fe[data-fit]{bottom:auto;height:var(--seen-h)}

  /* Five tabs, each with its name. The other lists sit behind the switch on top of a sheet. */
  html.bfb-web #fe.fe-file-page > #fe-rail,html.bfb-web #fe:has(#fe-dp:not([hidden])) > #fe-rail{display:none}
  html.bfb-web #fe > #fe-rail .fe-rail-btn{display:none;flex:1 1 0;flex-direction:column;gap:var(--sp-1);font-size:11px;color:var(--mt)}
  html.bfb-web #fe > #fe-rail .fe-rail-btn[data-tab]{height:auto;display:flex;flex:1 1 0;max-width:none;margin:0;padding:0;gap:var(--sp-1);color:var(--mt)}
  html.bfb-web #fe > #fe-rail .fe-rail-btn[data-tab]::after{content:attr(data-tab)}
  html.bfb-web #fe > #fe-rail .fe-rail-btn svg{width:22px;height:22px}
  html.bfb-web #fe > #fe-rail #fe-rail-home{order:1}
  html.bfb-web #fe > #fe-rail #fe-rail-places{order:2}
  html.bfb-web #fe > #fe-rail #fe-rail-notes{order:3}
  html.bfb-web #fe > #fe-rail #fe-rail-ask{order:4}
  html.bfb-web #fe > #fe-rail #fe-rail-decisions{order:5}
  html.bfb-web #fe > #fe-rail .fe-rail-btn.on:not(.fe-lit) svg{color:inherit}
  html.bfb-web #fe > #fe-rail .fe-rail-btn[data-tab].fe-lit{color:var(--ac);box-shadow:none}
  /* A sheet that is down is out of sight altogether, whatever the browser shows below the page. */
  .bfb-web #fe-side:not(.fe-drawer-open),html.bfb-web #fe-tabbar:not(.bfb-pages-open){visibility:hidden;transition:transform var(--t-base) var(--ease),visibility 0s var(--t-base)}
  .bfb-web .bfb-sw{display:flex;margin:var(--sp-1) var(--sp-4) var(--sp-3);flex:none}
  .bfb-web .bfb-sw[hidden]{display:none}
  .bfb-web .bfb-sw .fe-seg-b{flex:1;min-height:36px}

  /* The top bar: up, where you are, the open pages and "…". */
  .bfb-web #fe-bar > :is(#bfb-up,#bfb-more){display:inline-flex;--tap-w:var(--tap)}
  .bfb-web #fe-bar > :is(#fe-open-with,#fe-bm-btn,#fe-talk-btn,#fe-bug-btn,#fe-theme-btn,#fe-help-btn,#fe-settings-btn){display:none}
  .bfb-web #fe-bc .fe-crumb.cur{font-size:16px}
  .bfb-web #fe:not(.fe-file-page,[data-scrolled]):has(#fe-dp[hidden]):has(#fe-home-page[hidden]) #fe-bc > .fe-cg:has(.cur){display:none}
  .bfb-web #fe:not(.fe-file-page,[data-scrolled]):has(#fe-dp[hidden]):has(#fe-home-page[hidden]) #fe-bc > .fe-cg:not(:has(.cur)):nth-last-child(1 of .fe-cg:not(:has(.cur))){display:inline-flex}
  /* A file's name needs the whole bar; the arrow beside it goes up. */
  .bfb-web #fe:is([data-scrolled],.fe-file-page) #fe-bc > .fe-cg:not(:has(.cur)){display:none}
  .bfb-web #bfb-title{display:block;flex:none;padding:var(--sp-2) var(--sp-6) var(--sp-3);overflow:hidden}
  .bfb-web #bfb-title h1{margin:0;font-size:28px;line-height:1.15;font-weight:700;letter-spacing:-.02em;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .bfb-web #bfb-title p{margin:var(--sp-1) 0 0;font-size:14px;color:var(--mt)}
  .bfb-web #fe[data-scrolled] #bfb-title{display:none}
  .bfb-web #fe-statusbar{display:none}

  /* The folder's tools are on the floating bar, so its own row is the search box alone. */
  .bfb-web #fe-toolbar{padding:var(--sp-2) var(--sp-5) var(--sp-4)}
  .bfb-web #fe-tb-right > :not(.fe-tb-box,.fe-view-tools){display:none}
  .bfb-web #fe-tb-right .fe-tb-box{flex:1;box-shadow:none;background:none}
  .bfb-web #fe-search{height:var(--tap);border-radius:var(--r-full)}

  /* A file is two lines and a "…": its name, then when and how big. */
  .bfb-web #fe[data-view="details"] thead{display:none}
  .bfb-web #fe[data-view="details"] :is(#fe-table,#fe-tbody){display:block}
  .bfb-web #fe[data-view="details"] #fe-tbody > tr.fe-spacer{display:block}
  .bfb-web #fe[data-view="details"] #fe-tbody > tr.fe-row{display:flex;flex-wrap:wrap;align-items:center;align-content:center;gap:0 var(--sp-4);position:relative;min-height:62px;box-sizing:border-box;padding:var(--sp-3) 56px var(--sp-3) 60px;border-bottom:1px solid color-mix(in srgb,var(--bd) 45%,transparent)}
  .bfb-web #fe:not(.show-hidden)[data-view="details"] #fe-tbody > tr.fe-row.dotfile,.bfb-web #fe[data-view="details"] #fe-tbody > tr.fe-row.par{display:none}
  .bfb-web #fe[data-view="details"] #fe-tbody > tr.fe-row > td{height:auto;padding:0;border:0;border-radius:0;width:auto;background:none}
  .bfb-web #fe[data-view="details"] #fe-tbody > tr.fe-row:is(.kb,.selected){background:var(--on)}
  .bfb-web #fe[data-view="details"] #fe-tbody > tr.fe-row > td.c-nm{flex:0 0 100%;min-width:0;position:static}
  .bfb-web #fe[data-view="details"] .c-nm > .fe-lnk{position:static}
  .bfb-web #fe[data-view="details"] .c-nm > .fe-lnk > svg:first-child{position:absolute;left:18px;top:50%;translate:0 -50%;width:26px;height:26px}
  .bfb-web #fe[data-view="details"] .fe-nm{font-size:16px;line-height:1.35}
  .bfb-web #fe[data-view="details"] #fe-tbody > tr.fe-row > :is(.c-dt,.c-sz){display:block;font-size:13px;line-height:1.35;text-align:left}
  .bfb-web #fe[data-view="details"] #fe-tbody > tr.fe-row > .c-dt{order:1}
  .bfb-web #fe[data-view="details"] #fe-tbody > tr.fe-row > .c-sz{order:2}
  .bfb-web #fe[data-view="details"] #fe-tbody > tr.fe-row > :is(.c-tp,.c-tg,.c-match),.bfb-web #fe[data-view="details"] #fe-tbody > tr.dir > .c-sz{display:none}
  .bfb-web #fe[data-view="details"] .fe-row .fe-acts{position:absolute;right:var(--sp-2);top:50%;translate:0 -50%;height:auto;transform:none}
  .bfb-web .fe-act-more{min-width:var(--tap);min-height:var(--tap)}
  /* The last row scrolls clear of the floating bar. */
  .bfb-web #fe-scroll{padding-bottom:84px}

  /* A file's bar shows while you find in it; the rest is on the floating bar. */
  .bfb-web #fe.fe-file-page:not([data-finding]) #fe-fp-bar{display:none}
  .bfb-web #fe[data-finding] #fe-fp-bar{order:0;border:0;padding:var(--sp-2) var(--sp-4)}
  .bfb-web #fe[data-finding] #fe-fp-bar > .btn:not(#bfb-find-done),.bfb-web #fe[data-finding] .fe-fp-panes{display:none}
  .bfb-web #fe[data-finding] #bfb-find-done{display:inline-flex}
  .bfb-web #fe-page .fe-md{padding-bottom:120px;font-size:16px}

  /* Gallery ends above the floating bar, and its strip, which has each name and "…", is short enough to leave the picture the room. */
  .bfb-web #fe[data-view="gallery"]:not(.fe-file-page) #fe-main{padding-bottom:calc(var(--tabs-h) + var(--sp-7))}
  .bfb-web #fe[data-view="gallery"] #fe-scroll{height:calc(var(--tabs-h) * 2)}
  .bfb-web #fe[data-view="gallery"] :is(#fe-gal-rz,#fe-ql-hdr){display:none}
  /* The filter's boxes are the width of the page and as tall as a fingertip. */
  .bfb-web #fe-filter-bar :is(.tb,.fe-dd-btn){min-height:var(--tap);font-size:16px}
  .bfb-web #fe-filter-bar :is(.fe-in-box,.fe-dd-btn){flex:1 1 0;width:auto}
  .bfb-web #fe-filter-bar :is(.fe-in-chip,.fe-panel-row>.btn){min-height:36px;min-width:36px}
  .bfb-web #fe-filter-bar :is(.fe-in-name,.fe-in-text){flex-basis:calc(100% - 70px)}
  /* The tab above already names the settings below it, and there are no keys to press. */
  .bfb-web :is(#fe-settings-modal .fe-dlg-ph,.fe-set-key,.fe-ask-keys){display:none}
  .bfb-web #fe-settings-modal .fe-dlg-pane{padding-top:var(--sp-4)}

  /* The floating bar: glass over the page, with the window's own three glows running slowly through it. */
  .bfb-web #bfb-fan{position:fixed;z-index:calc(var(--z-overlay) - var(--z-step));display:flex;align-items:center;gap:var(--sp-1);right:12px;bottom:${FOOT} + 12px + min(var(--up,0px),max(0px,var(--seen-h,100dvh) - 270px)));min-height:56px;padding:var(--sp-2);box-sizing:border-box;border-radius:28px;
    background:color-mix(in oklab,var(--card) 58%,transparent);backdrop-filter:blur(18px) saturate(1.5);box-shadow:var(--sheet-sh);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
  .bfb-web #bfb-fan[data-side="left"]{right:auto;left:12px;flex-direction:row-reverse}
  .bfb-web #bfb-fan[data-open]{left:12px;right:12px}
  .bfb-web #bfb-fan::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:inherit;opacity:.5;background:linear-gradient(100deg,var(--g1),var(--g2),var(--g3),var(--g1)) 0 0 / 300% 100%;animation:bfb-flow calc(var(--t-pulse) * 10) linear infinite;transition:opacity var(--t-base) var(--ease)}
  .bfb-web #fe[data-motion="still"] #bfb-fan::before{animation:none}
  .bfb-web #bfb-fan[data-busy]::before{opacity:.95}
  .bfb-web #bfb-fan[data-busy="move"]{scale:1.03}
  .bfb-fan-row{display:none;flex:1;min-width:0}
  #bfb-fan[data-open] > .bfb-fan-row{display:flex}
  .bfb-fan-row > button{flex:1 1 0;min-width:0;height:48px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--sp-1);padding:0;border:0;border-radius:24px;background:none;color:var(--tx);font:inherit;font-size:11px}
  .bfb-fan-row > button:active{background:var(--shade2)}
  .bfb-fan-row svg,.bfb-fan-knob svg{width:20px;height:20px}
  .bfb-fan-knob{flex:none;width:48px;height:48px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:color-mix(in oklab,var(--ac) 24%,transparent);color:var(--tx);touch-action:none}
  .bfb-fan-list{display:none;position:absolute;bottom:calc(100% + 8px);right:0;flex-direction:column;min-width:210px;padding:var(--sp-3);border-radius:20px;background:var(--pop-bg);box-shadow:var(--pop-sh);animation:bfb-sheet-in var(--t-base) var(--ease)}
  #bfb-fan[data-side="left"] .bfb-fan-list{right:auto;left:0}
  #bfb-fan[data-busy="slide"] .bfb-fan-list{display:flex}
  #bfb-fan[data-down] .bfb-fan-list{top:calc(100% + 8px);bottom:auto}
  .bfb-fan-list > span{display:flex;align-items:center;gap:var(--sp-5);height:var(--tap);padding:0 var(--sp-5);border-radius:14px;color:var(--mt);font-size:15px;transition:background var(--t-fast) var(--ease)}
  .bfb-fan-list > .on{background:var(--ac);color:var(--tx-on-ac);font-weight:600}
  .bfb-fan-list svg{width:20px;height:20px}
  .bfb-web #fe:is(.fe-file-editing,.fe-selecting) #bfb-fan,.bfb-web #fe:has(#fe-dp:not([hidden])) #bfb-fan,.bfb-web #fe:has(#fe-home-page:not([hidden])) #bfb-fan{display:none}

  /* Settings and Help name every page of theirs, in a row that slides. */
  html.bfb-web #fe .fe-dlg-tabs{justify-content:flex-start;gap:var(--sp-2);padding:var(--sp-2) var(--sp-4);overflow-x:auto;scrollbar-width:none}
  html.bfb-web #fe .fe-dlg-tab{flex:none;min-height:var(--tap);padding:0 var(--sp-5)}
  html.bfb-web #fe .fe-dlg-tab b{display:inline;white-space:nowrap}
  html.bfb-web #fe :is(.fe-dlg,#fe-qlook){box-sizing:border-box;padding-bottom:var(--below,0px)}
  /* Contents and comments rise above the floating bar, whose buttons put them away again. */
  .bfb-web #fe.fe-file-page #fe-toc-rail:not([hidden]){bottom:${FOOT} + 76px);border-radius:14px;left:var(--sp-2);right:var(--sp-2);height:min(60vh,560px)}
  /* Writing a comment, the panel is only as tall as what is in it, so the words it is about stay in sight. */
  .bfb-web #fe.fe-file-page[data-typing] #fe-toc-rail:not([hidden]){bottom:calc(var(--below,0px) + var(--sp-2));height:auto;max-height:calc(var(--seen-h) * .6)}
  /* While you type, the bar steps aside. Nothing else moves, or the tap that ends the typing would miss its button. */
  .bfb-web #fe[data-typing] #bfb-fan{display:none}
  /* What bfb says shows above the tabs and the floating bar. */
  .bfb-web #fe-toast{bottom:${FOOT} + 80px)}
}
@keyframes bfb-flow{to{background-position:300% 0}}`;
