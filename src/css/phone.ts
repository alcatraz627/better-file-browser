// bfb on a phone: how the page is laid out where there is little room, and how big things are for a finger.
// phone-ui.ts puts this on the page after the shared styles. Only the phone's own page (html.bfb-web) has it.
import { NARROW, TOUCH } from '../screen-fit';

/** Room for the tabs along the bottom; a file page has the floating bar instead. */
export const TABS_H = 'var(--tabs-h)';
const FOOT = `calc(var(--below,0px) + ${TABS_H} + env(safe-area-inset-bottom)`;

const LAYOUT_CSS = `
@media ${NARROW}{
  html.bfb-web,html.bfb-web body{overscroll-behavior:none}
  .bfb-web #fe-body{padding:2px 2px calc(${TABS_H} + env(safe-area-inset-bottom))}
  .bfb-web #fe-side-rz,.bfb-web #fe-term-btn,.bfb-web #fe-path-btn,.bfb-web #fe-bar > .bar-sep,.bfb-web #fe-side-toggle{display:none!important}
  .bfb-web #fe-main{border-radius:10px}
  /* No tabs lie above the page here, so the pane starts at its top; a file page's own bar is its foot. */
  .bfb-web #fe-main::before{inset:0}
  .bfb-web #fe.fe-file-page{--foot-h:0px}
  .bfb-web #fe-bar{gap:2px;padding-left:max(4px,env(safe-area-inset-left));padding-right:max(4px,env(safe-area-inset-right))}

  /* The lens rail, moved out of the sidebar, is the bottom bar. */
  html.bfb-web #fe > #fe-rail{box-sizing:border-box;position:fixed;left:0;right:0;bottom:var(--below,0px);z-index:460;height:calc(${TABS_H} + env(safe-area-inset-bottom));
    flex-direction:row;align-items:stretch;gap:0;padding:0 2px env(safe-area-inset-bottom);
    background:var(--side);border:0;border-top:1px solid var(--bd)}
  html.bfb-web #fe > #fe-rail :is(em,.fe-rail-hl){display:none}
  /* The keyboard has the foot of the screen, and the tabs would take a row of what is left. */
  html.bfb-web #fe[data-typing] > #fe-rail{display:none}
  .bfb-web #fe[data-typing] #fe-body{padding-bottom:var(--sp-1)}
  /* An open list takes all of what is left, and a chat's opening words give way before the box and its Send do. */
  html.bfb-web #fe[data-typing] #fe-side{bottom:calc(var(--below,0px) + var(--sp-2));height:calc(var(--seen-h) - var(--sp-7))}
  .bfb-web #fe[data-typing] .fe-ask-empty{flex:1 1 0;min-height:0;overflow:hidden}
  .bfb-web #bfb-inbox-n{display:inline-block;position:absolute;top:6px;left:calc(50% + 4px);min-width:16px;height:16px;padding:0 4px;font-size:10px;line-height:16px;border-radius:8px}
  .bfb-web #bfb-inbox-n[hidden]{display:none!important}

  /* The open lens: a sheet that rises above the bottom bar. */
  .bfb-web #fe-side{position:fixed!important;left:4px;right:4px;bottom:calc(var(--below,0px) + ${TABS_H} + env(safe-area-inset-bottom) + 4px);top:auto;
    width:auto!important;height:min(calc(var(--seen-h,100dvh) * .7),600px);z-index:450;border-radius:14px;box-shadow:0 -10px 32px rgb(var(--ink) / .4);
    transform:translateY(calc(100% + ${TABS_H} + 24px));transition:transform var(--t-base) var(--ease);display:flex!important}
  .bfb-web #fe-side.fe-drawer-open{transform:none}
  html.bfb-web #fe #fe-side{z-index:450;width:auto!important;flex-direction:column;overflow:hidden;background:var(--side);border:1px solid var(--bd)}
  html.bfb-web #fe #fe-lenses,html.bfb-web #fe #fe-side.open #fe-lenses{display:block!important;position:static!important;width:auto!important;flex:1;min-height:0;
    overflow-y:auto;border:0;box-shadow:none;animation:none;background:none}
  .bfb-web #fe-side::before{content:'';display:block;width:36px;height:4px;margin:6px auto 2px;border-radius:2px;background:var(--bd2);flex:none}
  .bfb-web .fe-drawer-scrim{position:fixed;inset:0;z-index:440;background:rgb(var(--ink) / .35);opacity:0;pointer-events:none;transition:opacity var(--t-base) var(--ease)}
  .bfb-web .fe-drawer-scrim.on{opacity:1;pointer-events:auto}

  /* Menus rise from the bottom as sheets, over a dimmed page. */
  html.bfb-web #fe [data-sheet]{position:fixed;inset:auto 4px calc(var(--below,0px) + 4px + env(safe-area-inset-bottom));width:auto;margin:0;min-width:0;max-width:none;max-height:calc(var(--seen-h,100dvh) * .7);overflow-y:auto;
    border-radius:14px;padding:4px 4px 6px;animation:bfb-sheet-in var(--t-base) var(--ease);transform-origin:bottom center}
  html.bfb-web #fe [data-sheet]::before{content:'';display:block;width:36px;height:4px;margin:2px auto 4px;border-radius:2px;background:var(--bd2)}
  html.bfb-web #fe [data-sheet]::backdrop{background:rgb(0 0 0 / .35)}
  .bfb-web .fe-ctx-key{display:none}

  /* The folder's name, and its search box; the title says the count, and the floating bar has the rest. */
  .bfb-web #fe-bc{justify-content:flex-start}
  /* The name of the folder you are in is what the short path is for; "…" and the Parent row lead up. */
  .bfb-web #fe-bc > .fe-cg:not(:has(.cur)):nth-child(1 of .fe-cg){display:none}
  .bfb-web #fe-bc > .fe-cg:has(.cur){max-width:calc(100% - 28px);flex-shrink:0}
  .bfb-web #fe-count,.bfb-web #fe-density-wrap,.bfb-web #fe-tb-right > .bar-sep{display:none}
  .bfb-web #fe-tb-right{flex:1;min-width:0;flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}
  .bfb-web #fe-tb-right .fe-tb-box{order:-1;flex:1;min-width:0}
  .bfb-web #fe-sg-cur{display:none}

  /* The tab strip waits behind a count on the top bar and opens as a sheet,
     its tabs stacked as rows. The phone-link button is for reaching the phone. */
  .bfb-web #fe-phone-btn{display:none}
  .bfb-web #bfb-pages-btn{display:inline-flex;padding:0 6px;font-variant-numeric:tabular-nums;font-weight:600}
  .bfb-web #bfb-pages-btn span{min-width:20px;height:20px;padding:0 4px;border:1.5px solid currentColor;border-radius:5px;font-size:12px;line-height:17px;text-align:center}
  html.bfb-web #fe-tabbar{position:fixed;left:4px;right:4px;bottom:calc(var(--below,0px) + 4px + env(safe-area-inset-bottom));z-index:465;height:auto;display:grid;grid-template-columns:auto 1fr;align-items:stretch;
    max-height:calc(var(--seen-h,100dvh) * .7);overflow-y:auto;padding:4px 4px 6px;border:1px solid var(--bd);border-radius:14px;background:var(--card);box-shadow:0 -10px 32px rgb(var(--ink) / .4);
    transform:translateY(calc(100% + 40px));transition:transform var(--t-base) var(--ease)}
  html.bfb-web #fe-tabbar::before{content:'';display:block;width:36px;height:4px;margin:2px auto 6px;border-radius:2px;background:var(--bd2);flex:none}
  html.bfb-web #fe-tabbar.bfb-pages-open{transform:none}
  html.bfb-web #fe-tabbar #fe-tabs{flex-direction:column;align-items:stretch;overflow:visible;gap:2px}
  html.bfb-web #fe-tabbar .fe-tab{max-width:none;width:auto;min-height:44px;border-radius:8px}
  html.bfb-web #fe-tabbar .fe-tab-x{margin-left:auto}
  html.bfb-web #fe-tabbar::before,html.bfb-web #fe-tabbar #fe-tabs{grid-column:1/-1}
  html.bfb-web #fe-tabbar #fe-tab-home,html.bfb-web #fe-tabbar #fe-tabs-end{grid-row:3;border:0;border-top:1px solid var(--bd);margin-top:4px;padding-top:4px;min-height:40px}
  html.bfb-web #fe-tabbar #fe-tab-home{display:flex;align-items:center;padding-inline:10px}
  html.bfb-web #fe-tabbar #fe-tab-home::after{display:none}
  html.bfb-web #fe-tabbar #fe-tabs-end{justify-content:flex-end}
  /* Reorder mode: arrows on each row; the row's other buttons step aside. */
  .bfb-web .bfb-reorder-btn{display:inline-flex;padding:0 10px}
  .bfb-web .bfb-reorder-btn.on{color:var(--ac)}
  .bfb-web .bfb-mv{display:inline-flex;gap:2px;margin-left:auto;flex:none}
  .bfb-web #fe-side.bfb-reorder :is(.fe-pl-item,.fe-nt-item) > :not(.fe-si-link,.bfb-mv,.fe-si){display:none}
  .bfb-web #fe-side.bfb-reorder :is(.fe-pl-item,.fe-nt-item){display:flex;align-items:center}

  /* Select mode: a tap picks a row; the bar replaces the bottom bar meanwhile. */
  .bfb-web #bfb-select-btn{display:inline-flex;padding:0 10px}
  .bfb-web #bfb-select-btn.on{color:var(--ac)}
  .bfb-web #fe.fe-selecting .fe-acts{display:none}
  .bfb-web #bfb-select-bar.on{display:flex;align-items:center;gap:4px;position:fixed;left:0;right:0;bottom:var(--below,0px);z-index:461;
    height:calc(${TABS_H} + env(safe-area-inset-bottom));padding:0 6px env(safe-area-inset-bottom);background:var(--side);border-top:1px solid var(--bd)}
  .bfb-web #bfb-select-n{flex:1;min-width:0;padding-left:6px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

  /* Editing: one pane at a time. The file editor's Raw and Rich read as Write
     and Preview and Split steps aside; the note editor gets the same switch. */
  .bfb-web #fe-fe-modes [data-v="split"]{display:none}
  .bfb-web #fe-fe-modes .fe-seg-b{font-size:0;gap:0}
  .bfb-web #fe-fe-modes [data-v="raw"]::after{content:'Write';font-size:13px}
  .bfb-web #fe-fe-modes [data-v="rich"]::after{content:'Preview';font-size:13px}
  .bfb-web #fe-fe-modes svg{display:none}
  /* Done, the switch and the state make one row; the buttons slide in a row below it. */
  .bfb-web .fe-ed-tools{display:flex;order:1;flex:1 0 100%;overflow-x:auto;scrollbar-width:none}
  .bfb-web .fe-ed-tools > *{flex-shrink:0}
  .bfb-web .fe-ed-tools > .bar-sep:first-child{display:none}
  .bfb-web :is(#fe-fe-state,#fe-ed-state){min-width:0;font-size:0;gap:0}
  .bfb-web #fe-ed-rz{display:none}
  .bfb-web .fe-ed{flex-direction:column}
  .bfb-web #fe-ed-src{flex:1;border:0;font-size:16px}
  .bfb-web .fe-ed:not(.bfb-ed-preview) #fe-ed-view,.bfb-web .fe-ed.bfb-ed-preview #fe-ed-src{display:none}
  .bfb-web #bfb-ed-switch{display:flex;margin:4px 6px 0;align-self:flex-start}
  .bfb-web :is(#fe-ed-bar,#fe-fe-bar){gap:0;padding:2px 4px}
  .bfb-web #fe-ed-bar .btn > span{display:none}

  /* Tiles fill the width in even columns instead of fixed widths with a gap at the end. */
  .bfb-web #fe[data-view="tiles"] #fe-tiles,.bfb-web #fe[data-view="icons"] #fe-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:2px;padding:4px}
  .bfb-web #fe:not([data-view="gallery"]) #fe-tiles .fe-tile{width:auto!important;padding:8px 4px 6px;gap:4px;min-width:0}

  /* Each row keeps one "…" for its actions; the hover buttons are for a mouse. */
  .bfb-web .fe-row .fe-acts,.bfb-web .fe-tile .fe-acts{opacity:1;pointer-events:auto;background:none;padding:0}
  .bfb-web .fe-acts > .fe-act-btn{display:none}
  .bfb-web .fe-act-more{display:inline-flex;color:var(--dm)}
  .bfb-web .fe-tile .fe-acts{position:absolute;top:2px;right:2px;bottom:auto;left:auto;width:auto}

  .bfb-web #fe-qlook:not(.gal){position:fixed!important;inset:0!important;width:auto!important;height:auto!important;max-width:none!important;border-radius:0!important;z-index:420}
  .bfb-web #fe-fp-column{display:none!important}
  .bfb-web #fe-fp-bar{flex-wrap:nowrap;gap:2px}
  .bfb-web #fe-fp-bar>.btn{font-size:0;gap:0;padding:0 6px;justify-content:center;flex:none}
  .bfb-web #fe-fp-bar .fe-bar-end{flex:1 1 0;margin:0}
  .bfb-web #fe-fp-bar #fe-ff{flex:1 1 0;min-width:0}
  .bfb-web #fe-fp-bar .fe-fp-panes{flex:none}
  /* The bar has room for the match count and arrows or the two pane buttons, not both. */
  .bfb-web #fe-ff:has(#fe-ff-q:placeholder-shown) :is(#fe-ff-n,#fe-ff-prev,#fe-ff-next){display:none}
  .bfb-web #fe-ff:not(:has(#fe-ff-q:placeholder-shown)) ~ .fe-fp-panes{display:none}
  /* Settings, Help and the preview take the screen; there is no side to dock to and no size to pick. */
  html.bfb-web #fe .fe-dlg-box,html.bfb-web #fe #fe-qlook:not(.gal) #fe-ql-dialog{--scr-w:calc(100vw - 12px);--scr-h:calc(var(--seen-h,100dvh) - 12px);min-width:var(--scr-w);max-width:var(--scr-w);min-height:var(--scr-h);max-height:var(--scr-h)}
  html.bfb-web #fe .fe-dlg-acts > :is(.fe-dlg-place,[id$="-size"]){display:none}
  .bfb-web .fe-dv-view-box{inset:0!important;width:100vw!important;height:var(--seen-h,100dvh)!important;max-width:none!important;border-radius:0!important}

  .bfb-web #fe{--tabs-h:58px}
  /* A file in the viewer: its name, the ones around it, one "…" and Close. */
  .bfb-web #fe-qlook #fe-ql-hdr{flex-wrap:nowrap;gap:0;padding:var(--sp-2)}
  .bfb-web #fe-qlook #fe-ql-hdr > :not(#fe-ql-icon,#fe-ql-name,#fe-ql-step,#fe-ql-modes,#fe-ql-more,#fe-ql-close){display:none}
  .bfb-web #fe-qlook:not(.gal) #fe-ql-step:not([hidden]){display:inline-flex}
  .bfb-web #fe-qlook #fe-ql-more{display:inline-flex}
  html.bfb-web #fe #fe-qlook #fe-ql-hdr > #fe-ql-name{flex:1 1 0;min-width:0;max-width:none;padding-left:var(--sp-3)}
  .bfb-web #fe-qlook #fe-ql-at{font-size:var(--fs-sm);color:var(--mt);white-space:nowrap}
  .bfb-web #fe.fe-file-page,.bfb-web #fe:has(#fe-dp:not([hidden])){--tabs-h:0px}
  .bfb-web #fe[data-fit]{bottom:auto;height:var(--seen-h)}

  /* Five tabs, each with its name. The other lists sit behind the switch on top of a sheet. */
  html.bfb-web #fe.fe-file-page > #fe-rail,html.bfb-web #fe:has(#fe-dp:not([hidden])) > #fe-rail{display:none}
  html.bfb-web #fe > #fe-rail .fe-rail-btn{display:none}
  html.bfb-web #fe > #fe-rail .fe-rail-btn[data-tab]{height:auto;display:flex;flex:1 1 0;flex-direction:column;justify-content:center;min-width:0;max-width:none;margin:0;padding:0;gap:var(--sp-1);border-radius:0;font-size:11px;color:var(--mt)}
  html.bfb-web #fe > #fe-rail .fe-rail-btn[data-tab]::after{content:attr(data-tab)}
  html.bfb-web #fe > #fe-rail .fe-rail-btn svg{width:22px;height:22px}
  html.bfb-web #fe > #fe-rail #fe-rail-home{order:1}
  html.bfb-web #fe > #fe-rail #fe-rail-places{order:2}
  html.bfb-web #fe > #fe-rail #fe-rail-notes{order:3}
  html.bfb-web #fe > #fe-rail #fe-rail-ask{order:4}
  html.bfb-web #fe > #fe-rail #fe-rail-decisions{order:5;position:relative}
  html.bfb-web #fe > #fe-rail .fe-rail-btn.on:not(.fe-lit) svg{color:inherit}
  html.bfb-web #fe > #fe-rail .fe-rail-btn[data-tab].fe-lit{color:var(--ac)}
  /* A sheet that is down is out of sight altogether, whatever the browser shows below the page. */
  .bfb-web #fe-side:not(.fe-drawer-open),html.bfb-web #fe-tabbar:not(.bfb-pages-open){visibility:hidden;transition:transform var(--t-base) var(--ease),visibility 0s var(--t-base)}
  .bfb-web .bfb-sw{display:flex;margin:var(--sp-1) var(--sp-4) var(--sp-3);flex:none}
  .bfb-web .bfb-sw[hidden]{display:none}
  .bfb-web .bfb-sw .fe-seg-b{flex:1}

  /* The top bar: up, where you are, the open pages and "…". */
  .bfb-web #fe-bar > :is(#bfb-up,#bfb-more){display:inline-flex}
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
  .bfb-web #fe-search{border-radius:var(--r-full)}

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
  /* The last row scrolls clear of the floating bar. */
  .bfb-web #fe-scroll{padding-bottom:84px}

  /* A file's bar shows while you find in it; the rest is on the floating bar. */
  .bfb-web #fe.fe-file-page:not([data-finding]) #fe-fp-bar{display:none}
  .bfb-web #fe[data-finding] #fe-fp-bar{order:0;border:0;padding:var(--sp-2) var(--sp-4)}
  .bfb-web #fe[data-finding] #fe-fp-bar > .btn:not(#bfb-find-done),.bfb-web #fe[data-finding] #fe-fp-tabs,.bfb-web #fe[data-finding] .fe-fp-panes{display:none}
  .bfb-web #fe[data-finding] #bfb-find-done{display:inline-flex}
  .bfb-web #fe-page .fe-md{padding:14px 14px 120px;font-size:16px}

  /* Gallery ends above the floating bar, and its strip, which has each name and "…", is short enough to leave the picture the room. */
  .bfb-web #fe[data-view="gallery"]:not(.fe-file-page) #fe-main{padding-bottom:calc(var(--tabs-h) + var(--sp-7))}
  .bfb-web #fe[data-view="gallery"] #fe-scroll{height:calc(var(--tabs-h) * 2)}
  .bfb-web #fe[data-view="gallery"] :is(#fe-gal-rz,#fe-ql-hdr){display:none}
  /* The filter's boxes are the width of the page. */
  .bfb-web #fe-filter-bar :is(.tb,.fe-dd-btn){font-size:16px}
  .bfb-web #fe-filter-bar :is(.fe-in-box,.fe-dd-btn){flex:1 1 0;width:auto}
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
  html.bfb-web #fe .fe-dlg-tab{flex:none;padding:0 var(--sp-5)}
  html.bfb-web #fe .fe-dlg-tab b{display:inline;white-space:nowrap}
  html.bfb-web #fe :is(.fe-dlg,#fe-qlook){box-sizing:border-box;padding-bottom:var(--below,0px)}
  /* Contents and comments rise above the floating bar, whose buttons put them away again. */
  .bfb-web #fe-toc-rail:not([hidden]){position:fixed!important;inset:auto var(--sp-2) ${FOOT} + 76px);width:auto!important;height:min(calc(var(--seen-h,100dvh) * .6),560px);z-index:470;border:1px solid var(--bd);border-radius:14px;background:var(--card);box-shadow:0 -10px 32px rgb(var(--ink) / .4)}
  /* Writing a comment, the panel is only as tall as what is in it, so the words it is about stay in sight. */
  .bfb-web #fe[data-typing] #fe-toc-rail:not([hidden]){bottom:calc(var(--below,0px) + var(--sp-2));height:auto;max-height:calc(var(--seen-h) * .6)}
  /* While you type, the bar steps aside. Nothing else moves, or the tap that ends the typing would miss its button. */
  .bfb-web #fe[data-typing] #bfb-fan{display:none}
  /* What bfb says shows above the tabs and the floating bar. */
  .bfb-web #fe-toast{bottom:${FOOT} + 80px)}
  /* A panel here has one size, so there is no corner to drag, and no pointer waits at the edge of the screen. */
  html.bfb-web #fe :is(#fe-edge,.rz[data-axis="xy"],#fe-ql-rz,#fe-ql-rz-side){display:none}
}`;

// A control is one fingertip high, whatever size it has on the Mac, because every size comes from these few.
// What has to stay small to look at (a switch, a dot) answers over a fingertip around it instead.
const FINGERS_CSS = `
@media ${TOUCH}{
  html.bfb-web,html.bfb-web #fe{--tap:44px;--ctl-md:var(--tap);--ctl-lg:var(--tap);--row-h:var(--tap)}
  .bfb-web #fe .btn{--btn-h:var(--tap);min-width:var(--tap)}
  .bfb-web #fe .tb{--tb-h:var(--tap)}
  .bfb-web #fe .fe-dd{--dd-h:var(--tap)}
  .bfb-web #fe .fe-seg{--seg-h:calc(var(--tap) + 2 * var(--sp-1))}
  .bfb-web #fe .fe-seg-b{min-width:var(--tap)}
  .bfb-web #fe .chip:has(> .btn){--chip-h:var(--tap)}
  .bfb-web #fe button.chip{--chip-h:36px;position:relative;min-width:var(--tap);margin-block:var(--sp-2);justify-content:center}
  .bfb-web :is(.fe-check,label:has(> .fe-switch),.fe-ctx-item,.fe-dd-item,.fe-cm-filters button,#fe-ask-title,#fe-ql-name,.fe-ask-work > summary,.fe-dlg-tab,.fe-lens-row,.fe-lens-grip,.fe-tree-row,.fe-sh-collapse,.fe-ai-fold){min-height:var(--tap)}
  .bfb-web :is(#fe-ql-name,#fe-toc-rail .row){align-content:center}
  .bfb-web #fe-bc .fe-cg > a,.bfb-web .fe-key-k{display:inline-flex;align-items:center;justify-content:center;min-width:var(--tap);min-height:var(--tap);box-sizing:border-box}
  .bfb-web :is(.fe-lens-grip,.fe-sh-collapse){min-width:var(--tap)}
  .bfb-web .fe-set-c :is(.fe-ow-head,.fe-ow-row){grid-template-columns:var(--tap) minmax(0,1fr) 58px 48px var(--tap);column-gap:var(--sp-2)}
  /* Beside a tablet's narrow list the filter takes a row of its own, and its words end before the switch in it. */
  .bfb-web .fe-lens-tools{flex-wrap:wrap}
  .bfb-web .fe-lens-box{flex:1 0 180px}
  .bfb-web .fe-lens-box #fe-lens-filter{padding-right:calc(2 * var(--tap))}
  /* The nine colours share the sheet's whole width, so none is out of reach at the side. */
  .bfb-web #fe #fe-lens-colours:not([hidden]){display:flex;flex-wrap:nowrap;gap:0;padding-inline:0}
  .bfb-web #fe #fe-lens-colours > button.chip{flex:1 1 0;min-width:0;max-width:none}
  .bfb-web #fe #fe-lens-colours > button.chip::before{width:100%}
  .bfb-web .fe-lens-row:not(.fe-menu-cut){grid-template-columns:var(--tap) 20px minmax(0,1fr) auto}
  .bfb-web .fe-menu-cut{grid-template-columns:var(--tap) minmax(0,1fr) auto}
  .bfb-web .fe-set :is(.fe-set-c,.fe-set-l) > .fe-switch{margin-block:var(--sp-4)}
  .bfb-web #fe .fe-cm-th > .fe-cm-tools{gap:0}
  .bfb-web #fe-ask-q{box-sizing:border-box;min-height:var(--tap);padding-block:var(--sp-4)}
  .bfb-web #fe[data-view="list"] #fe-table tbody td{height:var(--tap);padding-block:0}
  .bfb-web .fe-ctx-item{gap:12px;padding-inline:10px}
  .bfb-web .fe-sld input{height:var(--tap)}
  .bfb-web #fe-ff input{height:100%}
  .bfb-web #fe :is(.fe-switch,button.chip)::before{content:'';position:absolute;left:50%;top:50%;width:max(100%,var(--tap));height:var(--tap);translate:-50% -50%}
  .bfb-web #fe-tbody tr td{padding-top:7px;padding-bottom:7px}
  /* Wide enough that the eye in the corner leaves the picture its own room. */
  .bfb-web .fe-bug-shots{overflow-x:auto;scrollbar-width:none}
  .bfb-web .fe-shot{flex:0 0 128px}
  .bfb-web textarea,.bfb-web input[type="text"],.bfb-web input[type="search"]{font-size:16px}
}`;

// The phone's own parts, on a screen with room for the page as the Mac has it.
const PARTS_OFF = '#bfb-fan,#bfb-title,#bfb-up,#bfb-more,.bfb-sw,#bfb-find-done,#fe-ql-more,#bfb-pages-btn,#bfb-select-btn,#bfb-select-bar,#bfb-inbox-n,.bfb-reorder-btn{display:none}';
// The Mac's file chooser opens on the Mac's screen, and the interface size is Chrome's own zoom, set by the extension.
const NOT_HERE = '.bfb-web #fe-open-pick,.bfb-web .fe-set:has(#fe-st-uiscale){display:none}';

export const PHONE_CSS = PARTS_OFF + NOT_HERE + LAYOUT_CSS + FINGERS_CSS + `
@keyframes bfb-sheet-in{from{transform:translateY(24px);opacity:.6}}
@keyframes bfb-flow{to{background-position:300% 0}}`;
