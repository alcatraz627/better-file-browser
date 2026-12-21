"use strict";(()=>{var dl=`
*{box-sizing:border-box;margin:0;padding:0}
/* Palettes: Slate is the default and the rest are picked in Settings. Each palette sets only the surface,
   text and accent colours below, so every rule reads the same tokens.
   Selection and hover are washes mixed from the accent, so they follow it. */
/* The html:has twin of each rule paints the page behind #fe to match. */
#fe[data-theme="light"],html:has(#fe[data-theme="light"]){
  --bg:oklch(0.905 0.012 255);--s1:oklch(0.99 0.003 255);--s2:oklch(0.955 0.007 255);--s3:oklch(0.91 0.012 255);--bd:oklch(0.89 0.011 255);--bd2:oklch(0.79 0.015 255);--tx:oklch(0.25 0.020 255);--mt:oklch(0.425 0.022 255);--dm:oklch(0.5 0.022 255);--ac:oklch(.43 .135 262);--tx-on-ac:#ffffff;--dir:oklch(.50 .075 252);
  --hover:color-mix(in srgb,var(--tx) 5%,transparent);--on:color-mix(in srgb,var(--ac) 14%,transparent);
  --card:var(--s1);--lit:rgb(var(--paper));--ink:26 30 44;--veil:rgb(38 44 62 / .36);
  --gold:oklch(.60 .125 75);--green:oklch(.52 .12 152);
  --nc-red:oklch(.53 .16 24);--nc-orange:oklch(.57 .13 50);--nc-yellow:oklch(.59 .115 86);--nc-green:oklch(.52 .11 150);--nc-teal:oklch(.52 .085 190);--nc-blue:oklch(.51 .13 255);--nc-purple:oklch(.52 .13 300);--nc-pink:oklch(.54 .14 354);
}
#fe[data-palette="violet"],html:has(#fe[data-palette="violet"]){
  --bg:#101014;--s1:#17171d;--s2:#1f1f27;--s3:#292933;
  --bd:#2a2a33;--bd2:#3a3a46;--tx:#ececf1;--mt:#a9a9b8;--dm:#85859c;
  --ac:#9d7cff;--tx-on-ac:#101014;--dir:#a9a9b8;
}
#fe[data-palette="violet"][data-theme="light"],html:has(#fe[data-palette="violet"][data-theme="light"]){
  --bg:#f4f4f7;--s1:#ffffff;--s2:#f0f0f5;--s3:#e6e6ee;
  --bd:#e3e3ea;--bd2:#cfcfdb;--tx:#1c1c24;--mt:#5d5d70;--dm:#76768c;
  --ac:#6d4aff;--tx-on-ac:#ffffff;--dir:#6e6e84;
}
#fe[data-palette="sand"],html:has(#fe[data-palette="sand"]){
  --bg:#13110f;--s1:#1b1815;--s2:#24201c;--s3:#2f2a24;
  --bd:#2f2a25;--bd2:#433b33;--tx:#efe9e2;--mt:#b8ab9c;--dm:#958778;
  --ac:#e8789a;--tx-on-ac:#13110f;--dir:#b8ab9c;
}
#fe[data-palette="sand"][data-theme="light"],html:has(#fe[data-palette="sand"][data-theme="light"]){
  --bg:#f6f2ec;--s1:#fffdfa;--s2:#f2ece4;--s3:#e8e0d5;
  --bd:#e6ddd1;--bd2:#d3c6b6;--tx:#2a221b;--mt:#6b5d4f;--dm:#867767;
  --ac:#c2406b;--tx-on-ac:#ffffff;--dir:#7a6a5a;
}
#fe[data-palette="ink"],html:has(#fe[data-palette="ink"]){
  --bg:#0c0c0d;--s1:#141415;--s2:#1b1b1d;--s3:#252527;
  --bd:#242426;--bd2:#353538;--tx:#f2f2f3;--mt:#a8a8ad;--dm:#86868c;
  --ac:#f2f2f3;--tx-on-ac:#0c0c0d;--dir:#a8a8ad;
}
#fe[data-palette="ink"][data-theme="light"],html:has(#fe[data-palette="ink"][data-theme="light"]){
  --bg:#f5f5f5;--s1:#ffffff;--s2:#f0f0f0;--s3:#e5e5e5;
  --bd:#e4e4e4;--bd2:#cfcfcf;--tx:#141414;--mt:#5c5c5c;--dm:#777777;
  --ac:#141414;--tx-on-ac:#ffffff;--dir:#666666;
}
`;var cl=`/* Button, the one button part (docs/system/button.md). Class btn.
   data-variant: plain (the default), shade, surface (a solid fill for a
   button floating over content), outline, solid (the main action: accent
   words on a tint of the accent, never a filled block).
   data-size: xs 18, sm 22, md 28 (the default), lg 32.
   data-icon: an icon alone, square at its size and round.
   data-shape="pill": a text button with round ends, for a pill bar.
   data-mono: a code glyph label (.* or Aa).
   A Toggle is a button that stays on; it may wrap a hidden check box.
   data-tone: danger (red on hover), accent (accent text at rest).
   On: .on, .active, aria-pressed or aria-expanded="true". Busy:
   aria-busy="true" (a spinner in place of the content). Done: data-done
   (green text; the caller removes it after a moment). A disabled button
   keeps its rest look and loses every hover. */
.btn{--btn-h:var(--ctl-md);display:inline-flex;align-items:center;justify-content:center;gap:var(--sp-3);height:var(--btn-h);padding:0 var(--sp-4);flex-shrink:0;
  border:1px solid transparent;border-radius:var(--row-r);background:none;color:var(--mt);font:inherit;font-size:var(--type-ui);
  line-height:1;white-space:nowrap;text-decoration:none;cursor:pointer;box-sizing:border-box;transition:background-color var(--t-fast) var(--ease),color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease),transform var(--t-fast) var(--ease),opacity var(--t-fast) var(--ease)}
.btn[hidden]{display:none}
.btn[data-size="xs"]{--btn-h:var(--ctl-xs);--btn-ic:10px;padding:0 var(--sp-2);font-size:var(--type-micro)}
.btn[data-size="sm"]{--btn-h:var(--ctl-sm);--btn-ic:14px;padding:0 var(--sp-3);font-size:var(--type-small)}
.btn[data-size="lg"]{--btn-h:var(--ctl-lg);padding:0 var(--sp-5)}
.btn[data-icon]{width:var(--btn-h);padding:0;border-radius:var(--r-sm)}
.btn[data-shape="pill"]{padding:0 var(--sp-5);border-radius:var(--r-full)}
.btn svg{flex:none;width:var(--btn-ic,var(--ic));height:var(--btn-ic,var(--ic))}
.btn[data-variant="shade"],.btn[data-shade]{background:var(--shade)}
.btn[data-variant="surface"]{border-color:transparent;background:var(--raise);box-shadow:var(--lift)}
.btn[data-variant="outline"]{border-color:transparent;background:var(--raise);box-shadow:var(--lift)}
.btn[data-variant="outline"][data-tone="accent"]{border-color:color-mix(in srgb,var(--ac) 45%,transparent)}
.btn[data-variant="solid"]{background:var(--soft);color:var(--ac);font-weight:600}
.btn[data-tone="accent"]{color:var(--ac)}
.btn:not(:disabled):not([aria-disabled="true"]):hover{color:var(--tx);background:var(--hover)}
.btn:not(:disabled):not([aria-disabled="true"]):is([data-variant="shade"],[data-shade]):hover{background:var(--shade2)}
.btn:not(:disabled):not([aria-disabled="true"])[data-variant="surface"]:hover{background:var(--s3)}
.btn:not(:disabled):not([aria-disabled="true"])[data-variant="outline"]:hover{border-color:var(--mt)}
.btn:not(:disabled):not([aria-disabled="true"])[data-variant="solid"]:hover{background:var(--soft2);color:var(--ac)}
.btn:not(:disabled):not([aria-disabled="true"])[data-tone="danger"]:hover{color:var(--tone-danger)}
.btn[data-variant="solid"][data-tone="danger"],.btn:not(:disabled):not([aria-disabled="true"])[data-variant="solid"][data-tone="danger"]:hover{background:color-mix(in srgb,var(--tone-danger) 16%,transparent);color:var(--tone-danger)}
.btn.kb{color:var(--tx);background:var(--hover)}
.btn.on,.btn.active,.btn[aria-pressed="true"],.btn[aria-expanded="true"],.btn:has(> input:checked){color:var(--ac);background:var(--on)}
.btn[data-variant="outline"]:is(.on,.active,[aria-pressed="true"],:has(> input:checked)){border-color:color-mix(in srgb,var(--ac) 45%,transparent)}
/* A toggle can wrap a native check box, laid invisibly over the whole button. */
.btn:has(> input){position:relative}
.btn > input[type="checkbox"]{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.btn:has(> input:focus-visible){outline:2px solid var(--ac);outline-offset:1px}
.btn[data-mono]{font-family:var(--mono)}
.btn:not(:disabled):active{background:var(--shade2)}
.btn:disabled,.btn[aria-disabled="true"]{opacity:.45;cursor:default}
.btn:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
.btn[aria-busy="true"]{position:relative;cursor:progress;color:transparent}
.btn[aria-busy="true"] > *{visibility:hidden}
.btn[aria-busy="true"]::after{content:'';position:absolute;width:var(--btn-ic,var(--ic));height:var(--btn-ic,var(--ic));border:2px solid var(--mt);border-right-color:transparent;border-radius:var(--r-full);animation:fe-spin var(--t-slow) linear infinite}
.btn[data-done],.btn[data-done]:not(:disabled):not([aria-disabled="true"]):hover{color:var(--tone-ok)}
/* Toolbar, the one bar (docs/system/toolbar.md). Class bar. A bar along a
   page or panel is 40px with 12px sides; its controls are md. data-inset: a
   toolbar inside content (a code block, a comment, a lens) keeps the gap
   but takes its size from its place. Controls sit 4px apart; a bar-sep
   between groups makes 12px. */
.bar{display:flex;align-items:center;gap:var(--sp-2);box-sizing:border-box;flex-shrink:0}
.bar:not([data-inset]){min-height:var(--bar-h);padding:var(--sp-2) var(--gut)}
.bar-sep{flex:none;width:1px;height:16px;margin:0 var(--sp-2);background:var(--bd)}
/* SectionTitle, the one heading for a part of the page (docs/system/section-title.md).
   Class sect with data-level: group (a small capital label over a list or
   card), panel (a panel's or rail's title, with its icon and count), page (a
   dialog or page header: a tile, a title and a line under it). Actions sit
   at the end in sect-acts. The place sets padding. */
/* ListRow: one line in any list (sidebar, menus, dropdowns, palette, key
   map, contents, versions). Hover and the keyboard cursor share one wash; the
   selected, current or active row takes the accent wash with body text and an
   accent icon. The place sets its own height and padding where it differs
   (docs/system/list-row.md). */
.row{display:flex;align-items:center;gap:var(--row-gap);min-width:0;min-height:var(--row-h);padding:0 var(--row-px);
  border-radius:var(--row-r);font-size:var(--row-fs);color:var(--mt);text-decoration:none;
  transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.row:hover,.row.kb,.row:focus-visible{background:var(--hover);color:var(--tx)}
.row:is(.active,.on,.selected,[aria-selected="true"],[aria-current="page"]),.row:has(> .active){color:var(--tx);background:var(--on)}
.row:is(.active,.on,.selected,[aria-selected="true"],[aria-current="page"]) svg,.row:has(> .active) svg{color:var(--ac);opacity:1}
/* EmptyState: what a list shows in place of rows while it loads, when it is
   empty, when a filter hides everything, or when it could not be read. Inline
   sits among rows (menus, sidebar, a tree level); the default is centered in
   the space the list would fill (docs/system/empty-state.md). */
.empty{display:flex;flex-direction:column;align-items:center;gap:var(--sp-2);padding:var(--sp-8) var(--sp-5) var(--sp-7);
  text-align:center;color:var(--tx);font-size:var(--fs-md);line-height:1.5}
.empty p{margin:0}
.empty-h{color:var(--dm);font-size:var(--fs-sm)}
.empty-h kbd{font:inherit;font-family:var(--mono);padding:0 var(--sp-2);border:1px solid var(--bd2);border-radius:var(--sp-2)}
.empty-ico{display:inline-grid;place-items:center;width:34px;height:34px;margin-bottom:var(--sp-2);border-radius:50%;background:var(--s2);color:var(--dm)}
.empty-ico svg{width:16px;height:16px}
.empty-a{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--sp-3);margin-top:var(--sp-3)}
.empty[data-inline]{align-items:flex-start;text-align:left;gap:var(--sp-1);padding:var(--sp-3) var(--row-px);font-size:var(--fs-sm)}
#fe-lenses .empty[data-inline]{padding-inline:calc(var(--gut) + var(--row-px))}
.empty[data-inline] .empty-a{justify-content:flex-start;margin-top:var(--sp-2)}
.empty[data-indent]{padding-left:calc(var(--row-px) + var(--sp-8) + var(--depth) * var(--sp-7))}
.empty:is([data-inline],[data-state="loading"]) .empty-t{color:var(--dm)}
#fe-empty[hidden]{display:none}
/* Disclosure: the chevron on anything that folds turns right when folded,
   read from aria-expanded on its button or a closed <details> around its
   summary. */
.chev{width:12px;height:12px;flex:none;transition:transform var(--t-fast) var(--ease)}
:is([aria-expanded="false"],details:not([open]) > summary) > .chev{transform:rotate(-90deg)}
.sect{display:flex;align-items:center;gap:var(--sp-3);min-width:0;margin:0}
.sect-tx{display:flex;flex-direction:column;gap:var(--sp-1);min-width:0;flex:1}
.sect-acts{display:inline-flex;align-items:center;gap:var(--sp-2);margin-left:auto}
.sect[data-level="group"]{text-transform:none;letter-spacing:0;font-family:var(--font-head);font-size:var(--fs-md);font-weight:600;color:var(--mt)}
.sect[data-level="panel"]{font-size:var(--type-ui);color:var(--tx);font-family:var(--font-head);font-weight:650}
.sect[data-level="page"]{gap:var(--sp-5)}
.sect[data-level="page"] .sect-tx > :first-child{margin:0;font-size:var(--fs-xl);font-weight:650;line-height:1.25;color:var(--tx);letter-spacing:-.01em}
.sect[data-level="page"] .sect-tx > :nth-child(2){margin:0;font-size:var(--fs-md);font-style:normal;font-weight:400;line-height:1.35;color:var(--dm)}
/* Panel: a bounded surface with a head, a scrolling body and an optional
   foot, floating over the page or docked into it. Scrim: the dimmed page
   behind a floating panel. (docs/system/panel.md) */
.panel{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;outline:none;
  background:var(--card);border:1px solid var(--pop-bd);border-radius:var(--pop-r);box-shadow:var(--pop-sh)}
.panel[data-dock]{border:0;box-shadow:none;border-radius:0}
.scrim{position:absolute;inset:0;backdrop-filter:blur(2px);animation:fe-fade var(--t-base) var(--ease);background:var(--veil)}
.panel:not([data-dock]){border:0;border-radius:var(--r-sheet);box-shadow:var(--pop-sh);animation:fe-up var(--t-base) var(--ease)}
/* Card: a bounded group inside a panel or a page. The place sets padding. */
.card{background:var(--card);border:1px solid var(--bd);border-radius:var(--row-r);border-color:transparent;box-shadow:var(--lift)}
/* Notice, a line that tells the reader about the page itself
   (docs/system/notice.md): empty, cut short, could not render, changed on
   disk. Class notice; data-tone danger, warn or ok; buttons in it act on it. */
.notice{display:flex;align-items:center;flex-wrap:wrap;gap:var(--sp-3);padding:var(--sp-3) var(--sp-5);color:var(--dm);font-size:var(--type-small);line-height:1.4}
.notice[data-tone="danger"]{color:var(--tone-danger)}
.notice[data-tone="warn"]{color:var(--tone-warn)}
.notice[data-tone="ok"]{color:var(--tone-ok)}
#fe-conn{flex:none;border-bottom:1px solid var(--bd);background:var(--s1)}
/* Resize handle (docs/system/resize.md). Class rz, set by resizable(). A
   thin hit area whose 2px accent line grows in on hover, drag or focus, the
   sidebar's look everywhere. data-axis="y" lies flat, between two rows, and
   keeps a short grip at rest. data-axis="xy" is a corner grip, which keeps
   two faint lines at rest so it can be found. */
.rz{flex-shrink:0;cursor:col-resize;user-select:none;touch-action:none;outline:0;
  background:linear-gradient(var(--ac),var(--ac)) center/0 100% no-repeat;transition:background-size var(--t-fast) var(--ease)}
.rz:hover,.rz.drag,.rz:focus-visible{background-size:2px 100%}
.rz[data-axis="y"]{cursor:row-resize;background:linear-gradient(var(--ac),var(--ac)) center/0 2px no-repeat,linear-gradient(var(--bd2),var(--bd2)) center/48px 4px no-repeat}
.rz[data-axis="y"]:is(:hover,.drag,:focus-visible){background:linear-gradient(var(--ac),var(--ac)) center/100% 2px no-repeat,linear-gradient(var(--ac),var(--ac)) center/48px 4px no-repeat}
.rz[data-axis="xy"]{cursor:nwse-resize;background:linear-gradient(135deg,transparent 50%,var(--bd) 50%,var(--bd) 60%,transparent 60%,transparent 75%,var(--bd) 75%,var(--bd) 85%,transparent 85%)}
.rz[data-axis="xy"]:hover,.rz[data-axis="xy"].drag,.rz[data-axis="xy"]:focus-visible{background:linear-gradient(var(--ac),var(--ac)) right bottom/100% 2px no-repeat,linear-gradient(var(--ac),var(--ac)) right bottom/2px 100% no-repeat}
body.fe-resizing{user-select:none}
table.fe-col-edge,table.fe-col-edge *{cursor:col-resize}
#fe-page:focus{outline:none}
.fe-tab-menu{max-height:calc(100vh - var(--sp-9));overflow-y:auto}
.fe-yesno-box{position:relative;z-index:1;width:min(420px,calc(100vw - var(--sp-9)));padding:var(--sp-6);display:flex;flex-direction:column;gap:var(--sp-5);outline:none}
.fe-yesno-box p{margin:0;color:var(--tx)}
.fe-yesno-acts{display:flex;justify-content:flex-end;gap:var(--sp-4)}
#fe-ed-conflict.flash{outline:2px solid var(--nc-red)}
#fe-ed-diff{max-height:40%;overflow:auto;padding:var(--sp-3) var(--sp-5);border-bottom:1px solid var(--bd);background:var(--s1);font-family:var(--mono);font-size:var(--fs-sm);line-height:1.5}
.fe-col-line{box-shadow:inset -2px 0 0 var(--ac)}
/* TextBox, the one text field (docs/system/textbox.md). Class tb, on an
   input or textarea. data-size: sm 22, md 28 (the default), lg 32. A textarea
   grows from one control high. Invalid: aria-invalid="true". */
.tb{--tb-h:var(--ctl-md);display:block;width:100%;height:var(--tb-h);margin:0;padding:0 var(--sp-4);box-sizing:border-box;
  border:1px solid var(--bd2);border-radius:var(--row-r);background:var(--bg);color:var(--tx);font:inherit;font-size:var(--type-ui);outline:0;
  transition:border-color var(--t-fast) var(--ease);border-color:transparent;background-color:var(--field);box-shadow:var(--field-sh)}
.tb[data-size="sm"]{--tb-h:var(--ctl-sm);padding:0 var(--sp-3);font-size:var(--type-small)}
.tb[data-size="lg"]{--tb-h:var(--ctl-lg);padding:0 var(--sp-5)}
textarea.tb{height:auto;min-height:calc(2lh + 2*var(--sp-3) + 2px);max-height:70vh;padding:var(--sp-3) var(--sp-4);line-height:1.45;resize:vertical;field-sizing:content}
/* The grip under a box: the whole strip drags, so it needs no aim. */
textarea:has(+ .fe-grip){resize:none}
.fe-grip{display:block;height:12px;cursor:ns-resize;touch-action:none;background:linear-gradient(var(--bd2),var(--bd2)) center/32px 3px no-repeat;border-radius:var(--r-sm)}
.fe-grip:hover,.fe-grip:active{background-image:linear-gradient(var(--ac),var(--ac));background-color:var(--hover)}
.tb::placeholder{color:var(--dm)}
.tb:hover{border-color:transparent}
.tb:focus{box-shadow:var(--ring)}
.tb[aria-invalid="true"]{border-color:var(--tone-danger)}
.tb:disabled{opacity:.45;cursor:default}
.tb[data-mono]{font-family:var(--mono)}
/* A search field shows a magnifier at its start. */
.tb[data-lead="search"]{padding-left:var(--sp-8);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:var(--sp-4) 50%}
@keyframes fe-spin{to{transform:rotate(1turn)}}
html:has(#fe){background:var(--bg)}
html,body{height:100%;color:var(--tx);
  font:var(--fs-lg)/1.5 var(--font-text);overflow:hidden}
body{opacity:1!important}
#fe{display:flex;flex-direction:column;height:100vh;color:var(--tx);font-family:var(--font-text);background:var(--sky);-webkit-font-smoothing:antialiased;letter-spacing:-.005em}
#fe-bar{flex-shrink:0;background:none;border-bottom:0}
#fe-bc{display:flex;align-items:center;gap:var(--sp-1);flex:1;overflow:hidden;white-space:nowrap;min-width:0;align-self:stretch;cursor:text}
#fe-bc[hidden]{display:none}
#fe-bc > *{cursor:default}
#fe-bc-edit{flex:1;min-width:0;display:flex}
#fe-bc-edit input{flex:1;min-width:0}

`;var fl=`/* A long folder name (a hash, a generated id) shortens so the path around it stays readable. */
.fe-crumb{color:var(--mt);text-decoration:none;padding:var(--sp-1) var(--sp-2);border-radius:var(--r-xs);
  font-size:var(--fs-md);flex-shrink:0;transition:background var(--t-fast),color var(--t-fast);
  max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.fe-cg{display:inline-flex;align-items:center;flex-shrink:0;min-width:0}
.fe-cg[hidden]{display:none}
.fe-crumb.cur{color:var(--tx);font-weight:600}
/* The current folder and a file name keep their full width while middle
   folders fold; past that they shorten, but never below a readable share. */
.fe-crumb.cur,.fe-crumb-file{flex-shrink:0;max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-cg:has(.cur){flex-shrink:0;max-width:45%}
.fe-cg:has(.cur) .fe-crumb.cur{max-width:100%}
.fe-crumb-more{flex:none}
#fe-bar .fe-crumb-more[hidden]{display:none}
.fe-crumb:hover{background:var(--hover);color:var(--tx)}
.fe-sep{color:var(--dm);font-size:var(--fs-sm);flex-shrink:0;padding:0 var(--sp-1)}
#fe-bar .fe-crumb-dd svg{display:block}
#fe-crumb-menu{
  position:fixed;z-index:var(--z-popover);
  min-width:220px;max-width:340px;max-height:340px;overflow:hidden;
}
#fe-crumb-menu:not([data-layer]){display:none}
.fe-dd-search{width:100%}

.fe-dd-item{display:flex;align-items:center;
  color:var(--tx);text-decoration:none;white-space:nowrap;
  overflow:hidden;text-overflow:ellipsis}
.fe-dd-item.dir{color:var(--dir)}
.fe-dd-item svg{flex-shrink:0}
#fe-bm-btn.on,#fe-bm-btn.on:hover{color:var(--gold)}
#fe-theme-btn #fe-sun{display:none}
#fe-theme-btn #fe-moon{display:block}
#fe[data-theme="light"] #fe-theme-btn #fe-sun{display:block}
#fe[data-theme="light"] #fe-theme-btn #fe-moon{display:none}
/* The lens bar sits on top: icons in a row, the open lens grown to show its
   name; the wheel over the bar moves between lenses. The lens fills the rest. */
#fe-rail{flex:none;display:flex;align-items:center;gap:0;padding:var(--sp-3) var(--gut);overflow:hidden;border-bottom:0}
.fe-rail-btn{flex:1 1 0;min-width:18px;max-width:calc(var(--ctl-md) + var(--sp-4));height:var(--ctl-md);display:flex;align-items:center;justify-content:center;gap:0;padding:0;border:0;border-radius:var(--r-sm);background:none;color:var(--mt);cursor:pointer;
  font:inherit;position:relative;z-index:1;transition:background-color var(--t-fast) var(--ease),color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease),transform var(--t-fast) var(--ease),opacity var(--t-fast) var(--ease)}
.fe-rail-btn[hidden]{display:none}
.fe-rail-btn svg{width:var(--ic);height:var(--ic);flex:none}
.fe-rail-btn em{font-style:normal;font-size:var(--fs-md);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:0;opacity:0;font-family:var(--font-head);font-weight:600}
.fe-rail-btn.on{flex:0 0 auto;max-width:none;margin:0 var(--sp-2);padding:0 var(--sp-4);gap:var(--sp-3)}
.fe-rail-btn.on em{max-width:110px;opacity:1}
/* The open lens's highlight. It sits inside its button, so it always fits it;
   a lens switch slides it over from the old button. */
.fe-rail-hl{position:absolute;inset:0;z-index:-1;border-radius:var(--r-sm);pointer-events:none;transform-origin:0 0}
.fe-rail-btn:is(:nth-child(1 of :not([hidden])),:nth-last-child(1 of :not([hidden]))).on{margin:0}
.fe-rail-btn.on .fe-rail-hl{background:color-mix(in oklab,var(--lens,var(--ac)) 12%,var(--raise));box-shadow:var(--lift)}
.fe-rail-btn.on:hover .fe-rail-hl{background:color-mix(in oklab,var(--lens,var(--ac)) 12%,var(--raise));box-shadow:var(--lift)}
#fe-rail.tight .fe-rail-btn.on{margin:0;padding:0 var(--sp-2);gap:var(--sp-2)}
#fe-rail.tighter .fe-rail-btn.on{flex:1 1 0;padding:0;gap:0}
#fe-rail.tighter .fe-rail-btn em{display:none}
.fe-rail-btn:hover{background:var(--hover);color:var(--tx)}
.fe-rail-btn.on,.fe-rail-btn.on:hover{background:none;color:var(--tx)}
.fe-rail-btn:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
.fe-lens[hidden]{display:none}
.fe-doc-row,.fe-dpl-row{display:flex;align-items:center;gap:var(--sp-4);width:calc(100% - 2 * var(--gut));margin:var(--sp-1) var(--gut);padding:var(--sp-3) var(--row-px);border:0;border-radius:var(--row-r);background:none;color:var(--tx);font:inherit;text-align:left;cursor:pointer}
.fe-doc-tx,.fe-dpl-tx{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.3}
.fe-doc-name,.fe-doc-dir{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-doc-name{font-size:var(--row-fs)}
.fe-docs-top[hidden]{display:none}
.fe-doc-dir{font-size:var(--fs-sm);color:var(--dm)}
.fe-dpl-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--row-fs)}
.fe-dpl-origin{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-sm);color:var(--dm)}
.fe-doc-me{display:inline-flex;color:var(--ac)}
.fe-doc-me svg{width:13px;height:13px}
.fe-doc-due{font-size:var(--fs-sm);color:var(--tx);padding:0 var(--sp-3);border-radius:var(--r-full);background:color-mix(in srgb,var(--nc-orange) 16%,transparent)}
.fe-doc-n,.fe-dpl-n{flex:none}
.fe-dpl-age{flex:none;font-size:var(--fs-sm);color:var(--dm)}
.fe-dpl-reach[data-reach="hot"]{color:var(--green)}
.fe-dpl-told{color:var(--tone-warn);font-weight:500}
.fe-dpl-ask{font-size:var(--row-fs);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.fe-dpl-goal>summary{list-style:none}
.fe-dpl-goal>summary::-webkit-details-marker{display:none}
.fe-dpl-goal[open] .fe-dpl-ask{-webkit-line-clamp:unset}
.fe-dpl-still{cursor:default}
.fe-dpl-do{margin:0 calc(var(--gut) + var(--row-px)) var(--sp-4);padding-left:calc(var(--sp-6) + var(--sp-4));font-size:var(--fs-sm);line-height:1.5;color:var(--mt);overflow-wrap:anywhere;user-select:text}
.fe-dpl-arch{flex:none;opacity:0}
.fe-dpl-row:hover .fe-dpl-arch,.fe-dpl-row:focus-visible .fe-dpl-arch{opacity:1}
.fe-dpl-row.unseen{background:color-mix(in srgb,var(--gold) 9%,transparent)}
.fe-dpl-row.unseen .fe-dpl-title{font-weight:600}
.fe-dpl-row .fe-row-ico{position:relative;display:flex}
.fe-dpl-dot{position:absolute;top:calc(var(--sp-1) * -1);right:calc(var(--sp-1) * -1);width:var(--sp-3);height:var(--sp-3);border-radius:50%;background:var(--gold);box-shadow:0 0 0 2px var(--side)}
.fe-row-cm{flex:none}
.fe-home-row{display:flex;align-items:center;gap:var(--sp-4);width:calc(100% - 2 * var(--gut));margin:var(--sp-1) var(--gut);padding:var(--sp-3) var(--row-px);border:0;background:none;color:var(--tx);font:inherit;text-align:left;cursor:pointer;border-radius:var(--r-sm)}
.fe-home-row.unseen .fe-home-t{font-weight:600}
.fe-home-row .fe-row-ico{position:relative;display:flex;align-self:flex-start;margin-top:var(--sp-1)}
.fe-home-tx{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.3}
.fe-home-t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--row-fs)}
.fe-home-s{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-sm);color:var(--dm)}
.fe-home-p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:var(--sp-1);font-size:var(--fs-sm);color:var(--mt)}
.fe-home-age{flex:none;font-size:var(--fs-sm);color:var(--dm)}
.fe-home-you{flex:none;font-size:var(--fs-sm);font-weight:500;color:var(--tx);padding:0 var(--sp-3);border-radius:var(--r-full);background:color-mix(in srgb,var(--ac) 18%,transparent)}
.fe-home-none{margin:var(--sp-2) var(--sp-6) var(--sp-4);font-size:var(--fs-sm);color:var(--dm)}
.fe-home-more{margin:var(--sp-1) var(--sp-5) var(--sp-4)}
.fe-home-row.has-p .fe-home-age{align-self:flex-start;margin-top:var(--sp-1)}
/* Home in the sidebar: the one thing to do next on a tinted card, then folding sections of rows. */
.fe-hs-next{display:flex;flex-direction:column;gap:var(--sp-2);margin:0 var(--gut) var(--sp-4);padding:var(--sp-5);border-radius:var(--pop-r);background:linear-gradient(160deg,color-mix(in oklab,var(--ac) 11%,transparent),color-mix(in oklab,var(--g2) 24%,transparent));box-shadow:var(--sheet-sh);
  --quiet:color-mix(in oklab,var(--tx) 86%,var(--bg));--mt:var(--quiet);--dm:var(--quiet)}
.fe-hs-next[data-tone="calm"]{flex-direction:row;align-items:center;gap:var(--sp-3);padding:var(--sp-3) var(--sp-5);background:none;font-size:var(--fs-md);color:var(--tone-ok)}
.fe-hs-next-h{display:flex;align-items:center;gap:var(--sp-3);font-size:var(--fs-sm);color:var(--mt)}
.fe-hs-next-p{flex:1;min-width:0;overflow-wrap:anywhere}
.fe-hs-next-t{font-family:var(--font-head);font-size:var(--fs-xl);font-weight:650;line-height:1.3;color:var(--tx);overflow-wrap:anywhere}
.fe-hs-next-s{font-size:var(--fs-sm);color:var(--mt)}
.fe-hs-next-b{display:flex;gap:var(--sp-3);margin-top:var(--sp-2)}
#fe-home .fe-ptile{width:var(--sp-7);height:var(--sp-7);border-radius:var(--r-xs);font-size:var(--fs-xs)}
#fe-home .fe-home-row{align-items:flex-start;width:calc(100% - 2 * var(--gut));min-height:var(--row-h);height:auto;margin:0 var(--gut);padding:var(--sp-3) var(--row-px);gap:var(--row-gap);border-radius:var(--row-r);white-space:normal}
#fe-home .fe-home-row .fe-row-ico{width:var(--sp-7);justify-content:center;margin-top:0}
#fe-home .fe-home-t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;white-space:normal;overflow-wrap:anywhere}
#fe-home .fe-grp>summary .fe-ptile+span{color:var(--tx)}
.fe-hs-proj>summary{list-style:none;cursor:pointer}
.fe-hs-proj>summary::-webkit-details-marker{display:none}
.fe-hs-proj[open]>summary .fe-hs-peek{display:none}
.fe-hs-proj[open]>summary .fe-home-t{font-weight:600}
#fe-home .fe-hs-proj>.fe-home-row:not(summary){margin-left:var(--sp-7);width:calc(100% - var(--sp-7) - var(--sp-3))}
`;var pl=`/* Every part of the listing sits in #fe-listing, which adds no box of its own. A page
   that replaces the listing joins this one list; main-surface.ts reads the result. */
#fe-listing{display:contents}
#fe:is(.fe-home-mode,.fe-file-page,.fe-dp-pending,.fe-dp-page) #fe-listing{display:none}
#fe.fe-home-mode #fe-dp,#fe.fe-home-mode #fe-statusbar{display:none}
#fe-home-page{flex:1;min-height:0;overflow:auto;margin:0 calc(-1 * var(--sp-4));padding:var(--sp-4) var(--sp-4) var(--sp-9)}
#fe-home-page[hidden]{display:none}
.fe-hp{max-width:100rem;margin:0 auto;display:flex;flex-direction:column;gap:var(--sp-6)}
/* The head (docs/plan/home-rail.md): the day on the left, actions on the right, the path bar under both. */
.fe-hp-head{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"hello acts" "go go";align-items:center;gap:var(--sp-5) var(--sp-6);border-radius:var(--r-sm);border:0;background:none;padding:0 0 var(--sp-3)}
.fe-hp-hello{grid-area:hello;padding-left:var(--sp-5);display:flex;align-items:baseline;flex-wrap:wrap;gap:var(--sp-1) var(--sp-5);min-width:0}
.fe-hp-hello h1{margin:0;line-height:1.15;color:var(--tx);font-family:var(--font-head);font-size:calc(var(--fs-xl) * 1.8);font-weight:700;letter-spacing:0}
.fe-hp-date{font-size:var(--fs-md);color:var(--mt)}
.fe-hp-acts{grid-area:acts;display:flex;gap:var(--sp-2);padding-right:var(--gut)}
.fe-hp-go{grid-area:go;display:flex;align-items:center;gap:var(--sp-2);padding:var(--sp-2) calc(var(--gut) - 1px) var(--sp-2) var(--sp-5);border:1px solid var(--bd2);transition:border-color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease);border-color:transparent;border-radius:var(--r-lg);background:var(--field);box-shadow:var(--field-sh),0 8px 22px -12px rgb(var(--ink) / .4)}
.fe-hp-go:focus-within{border-color:var(--ac);box-shadow:0 0 0 3px color-mix(in srgb,var(--ac) 18%,transparent)}
.fe-hp-go-ico{display:flex;flex:none;color:var(--dm)}
.fe-hp-go-in{flex:1;min-width:0;height:var(--ctl-lg);border:0;background:none;color:var(--tx);font:inherit;font-family:var(--mono);outline:none;font-size:var(--fs-lg)}
.fe-hp-go-in::placeholder{color:var(--dm);font-family:var(--font-text)}
.fe-hp-go-msg{grid-column:1 / -1;margin:calc(var(--sp-3) * -1) 0 0;font-size:var(--fs-sm);color:var(--tone-warn)}
.fe-hp-go-msg[hidden]{display:none}
/* The numbers: one band of buttons, each going where its count lives. */
.fe-hp-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));overflow:hidden;border:0;border-radius:var(--pop-r);background:var(--glass);box-shadow:var(--card-sh)}
@container fe-main (min-width:1100px){.fe-hp-stats{grid-template-columns:repeat(6,minmax(0,1fr))}}
@container fe-main (max-width:480px){.fe-hp-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
.fe-hp-stat{display:flex;align-items:center;gap:var(--sp-4);min-width:0;padding:var(--sp-5);border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background var(--t-fast) var(--ease);box-shadow:none}
.fe-hp-stat:hover{background:var(--hover)}
.fe-hp-stat:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.fe-hp-stat-tx{flex:1;display:flex;flex-direction:column;min-width:0;line-height:1.25}
.fe-hp-stat b{font-size:calc(var(--fs-xl) * 1.4);letter-spacing:-.01em;line-height:1.1;color:var(--tx);font-variant-numeric:tabular-nums;font-family:var(--font-head);font-weight:700}
.fe-hp-stat.hot b{color:var(--ac)}
.fe-hp-stat-l{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-sm);color:var(--mt)}
.fe-hp-stat-s{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-xs);color:var(--dm)}
.fe-hp-stat-top{display:flex;align-items:flex-end;justify-content:space-between;gap:var(--sp-3)}
.fe-hp-bars{flex:none;display:flex;align-items:flex-end;gap:var(--sp-1);height:var(--ctl-sm);margin-bottom:var(--sp-1)}
.fe-hp-bars i{width:var(--sp-3);height:var(--h);border-radius:var(--r-xs);background:color-mix(in srgb,var(--ac) 70%,transparent)}
.fe-hp-bars i.nil{background:color-mix(in srgb,var(--tx) 14%,transparent)}
/* The body: a main column beside a fixed rail of quick links. */
.fe-hp-body{display:grid;grid-template-columns:minmax(0,1fr) 20rem;gap:var(--sp-6);align-items:start}
.fe-hp-main{display:flex;flex-direction:column;gap:var(--sp-6);min-width:0}
.fe-hp-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--sp-6);align-items:start}
/* After .fe-hp-pair, or its two columns win and squeeze every title on a narrow page. */
@container fe-main (max-width:720px){.fe-hp-body,.fe-hp-pair{grid-template-columns:minmax(0,1fr)}}
@container fe-main (max-width:480px){
  .fe-hp-head{grid-template-columns:minmax(0,1fr);grid-template-areas:"hello" "acts" "go"}
  .fe-hp-acts{flex-wrap:wrap}
}
.fe-hp-rail{display:flex;flex-direction:column;gap:var(--sp-6);min-width:0}
/* A card: icon, title and what it holds, a count, and a body that folds away. */
.fe-hp-card{overflow:hidden;border:0;border-radius:var(--pop-r);background:var(--glass);box-shadow:var(--card-sh)}
.fe-hp-card-h{display:flex;align-items:center;gap:var(--sp-4);padding:var(--sp-4) var(--sp-5);list-style:none;cursor:pointer;user-select:none}
.fe-hp-card-h::-webkit-details-marker{display:none}
.fe-hp-card-h:hover{background:var(--hover)}
.fe-hp-card-h:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.fe-hp-card[open]>.fe-hp-card-h{border-bottom:0;padding-bottom:var(--sp-2)}
.fe-hp-card-tx{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}
.fe-hp-card-tx b{color:var(--tx);font-family:var(--font-head);font-size:var(--fs-lg);font-weight:650}
.fe-hp-card-tx span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-sm);color:var(--dm)}
.fe-hp-card-h>.chev{flex:none;color:var(--dm)}
.fe-hp-card-b{padding:var(--sp-2) 0 var(--sp-3)}
.fe-hp-card-b>.fe-home-more{margin:var(--sp-1) var(--sp-4)}
.fe-hp-card .fe-home-row{width:calc(100% - 8px);margin:0 var(--sp-2)}
.fe-hp-calm{display:flex;align-items:center;gap:var(--sp-3);color:var(--tone-ok)}
/* Quick links: a row per place, its actions showing on hover. */
.fe-hp-links{display:flex;flex-direction:column;padding:0 var(--sp-2)}
.fe-hp-link{display:flex;align-items:center;gap:var(--sp-1);min-width:0;transition:background var(--t-fast) var(--ease);border-radius:var(--r-sm)}
.fe-hp-link:hover,.fe-hp-link:focus-within{background:var(--hover)}
.fe-hp-link-a{flex:1;display:flex;align-items:center;gap:var(--sp-4);min-width:0;padding:var(--sp-3) var(--sp-4);color:var(--tx);font-size:var(--fs-sm);text-decoration:none;border-radius:var(--row-r)}
.fe-hp-link-a:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.fe-hp-link-a svg{flex:none}
.fe-hp-link-tx{flex:1;min-width:0;display:flex;align-items:center;gap:var(--sp-3)}
.fe-hp-link-l{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* The name is what you came for: tags give up their room first. */
.fe-hp-link-tags{display:flex;gap:var(--sp-1);flex:0 1000 auto;min-width:0;overflow:hidden}
.fe-hp-link-tags i{flex:none;font-style:normal;font-size:var(--fs-xs);color:var(--mt);padding:0 var(--sp-2);border-radius:var(--r-full);background:color-mix(in srgb,var(--tx) 8%,transparent)}
.fe-hp-link-act{flex:none;margin-right:var(--sp-2);opacity:0}
.fe-hp-link:hover .fe-hp-link-act,.fe-hp-link:focus-within .fe-hp-link-act,.fe-hp-link-act[aria-expanded="true"]{opacity:1}
.fe-hp-edit{display:flex;flex-direction:column;gap:var(--sp-4);width:18rem;padding:var(--sp-5)}
.fe-hp-edit label{display:flex;flex-direction:column;gap:var(--sp-2);font-size:var(--fs-sm);color:var(--mt)}
.fe-hp-edit-acts{display:flex;justify-content:flex-end;gap:var(--sp-2)}
#fe-side-rz{width:10px}
.fe-sec{margin-bottom:var(--sp-2)}
.fe-sec.fe-collapsed>:not(.fe-sh){display:none}
#fe-side .fe-sh{justify-content:flex-start}
`;var hl=`/* A hidden sidebar peeks out over the page from the left edge (side-peek.ts). */
#fe-side{--side-sky:var(--sky)}
/* Peeking, the sidebar is drawn above the page, where a fixed background is measured against the panel instead of the
   window. The glows are sized to the window and pulled back by the panel's own place, which leaves the same slice of sky. */
#fe-side.peek{--peek-top:calc(var(--bar-h) + var(--sp-4));--win-at:calc(-1 * var(--sp-4)) calc(-1 * var(--peek-top)) / 100vw 100vh no-repeat;
  --side-sky:var(--grain),var(--glow1) var(--win-at),var(--glow2) var(--win-at),var(--glow3) var(--win-at),var(--ground);
  position:fixed;left:var(--sp-4);top:var(--peek-top);bottom:var(--sp-4);z-index:var(--z-popover);border:0;border-radius:var(--r-sheet);background:var(--side-sky);box-shadow:var(--pop-sh)}
#fe-edge{position:fixed;left:0;top:var(--bar-h);bottom:0;width:var(--sp-5);z-index:var(--z-popover);cursor:e-resize}
#fe-edge::after{content:'';position:absolute;left:var(--sp-1);top:30%;bottom:30%;width:var(--sp-1);border-radius:var(--r-full);background:var(--ac);opacity:0;transition:opacity var(--t-fast) var(--ease)}
/* Drag to scroll (drag-pan.ts): the hand while the key is held over a page, the closed hand while dragging. */
[data-pan-on],[data-pan-on] *{cursor:grab}
html[data-pan="grabbing"],html[data-pan="grabbing"] *{cursor:grabbing;user-select:none}
#fe-edge.near::after{opacity:.55}
#fe-edge[hidden]{display:none}
#fe-edge[data-size="thin"]{width:var(--sp-3)}#fe-edge[data-size="wide"]{width:calc(var(--sp-9) + var(--sp-6))}
.fe-sh-collapse{min-height:24px;min-width:0;display:flex;align-items:center;gap:var(--sp-3);padding:0;border:0;background:none;color:inherit;cursor:pointer;font:inherit;letter-spacing:inherit;text-transform:inherit;text-align:left}
.fe-sh-collapse:hover{color:var(--tx)}
.fe-si{display:flex;align-items:center;color:var(--mt);text-decoration:none}
.fe-rc-ago{font-size:var(--fs-sm);color:var(--dm);flex-shrink:0}
.fe-si svg{flex-shrink:0;opacity:.7;width:19px;height:19px}
.fe-bm-item{display:flex;align-items:center;position:relative;user-select:none}
.fe-drag-h{padding:var(--sp-4) var(--sp-2) var(--sp-4) var(--sp-4);color:var(--dm);cursor:grab;opacity:0;transition:opacity var(--t-fast);flex-shrink:0;display:flex;align-items:center}
.fe-bm-item:hover .fe-drag-h{opacity:1}
.fe-bm-item.dragging{opacity:.4;background:var(--hover)}
.fe-bm-item.drag-over{border-top:2px solid var(--ac)}
.fe-si-link svg{flex-shrink:0;opacity:.7;width:19px;height:19px}
.fe-rm-btn{opacity:0;flex-shrink:0}
.fe-bm-item:hover .fe-rm-btn{opacity:1}

#fe-lens-filter,#fe-docs-q{display:block;width:calc(100% - 2 * var(--gut));margin:0 var(--gut) var(--sp-4)}

.fe-pl-label.editing{outline:1px solid var(--ac);border-radius:3px;background:var(--s2);padding:0 var(--sp-2);cursor:text}
.fe-sv-tag{gap:var(--sp-4);padding:var(--sp-4) var(--sp-5) var(--sp-2)}
.fe-sv-dot{width:9px;height:9px;border-radius:50%;cursor:pointer;flex-shrink:0;box-shadow:0 0 0 1px rgb(var(--ink) / calc(4 / 15));background:var(--dot)}
#fe-lens-filter[hidden],.fe-lens-tags[hidden]{display:none}
.fe-grp > summary::-webkit-details-marker{display:none}
.fe-grp-n{margin-left:auto;font-weight:500;color:var(--dm);font-variant-numeric:tabular-nums}
.fe-sv-dot:hover{transform:scale(1.25)}
.fe-pl-dots{display:flex;align-items:center;gap:var(--sp-2);margin-left:auto;padding-right:var(--sp-1);flex:none}
.fe-sv-mini{width:6px;height:6px;border-radius:50%;display:inline-block}
.fe-sv-more{font-size:var(--fs-xs);color:var(--dm);line-height:6px}
.fe-tag-btn{opacity:0;flex-shrink:0}
.fe-bm-item:hover .fe-tag-btn{opacity:1}

/* clip, not hidden: focusing a control past the edge must not scroll the pane sideways.
   The pane is a size container so its toolbar wraps by the pane's width, which a
   docked preview can make narrow in a wide window. */
#fe-main{flex:1;display:flex;flex-direction:column;container:fe-main / inline-size;min-width:0;position:relative;isolation:isolate;margin:0;border:0;border-radius:0;box-shadow:none;background:none;overflow:visible}
#fe-toolbar{flex-shrink:0;border:0;background:none;min-height:var(--head-h);padding-inline:var(--sp-4)}
#fe-count{font-size:var(--fs-sm);color:var(--dm);flex:1;white-space:nowrap}
#fe-tb-right{display:flex;align-items:center;gap:var(--sp-2)}
#fe-sg-cur{font-variant-numeric:tabular-nums}
/* One "on" look across the toolbar: the accent tint the chosen view wears. */
/* Detail: a small slider between a big-square and a dense-rows icon, its stop named beside it. */
#fe-density-wrap{display:none;align-items:center;gap:var(--sp-3);color:var(--dm)}
.fe-density-end{display:inline-grid;place-items:center}
#fe-density{display:contents}
#fe-density input{order:1;flex:none;width:72px}
#fe-density-wrap .fe-density-end:last-of-type{order:2}
#fe-density output{order:3;min-width:72px;padding:0;background:none;font-family:inherit;font-size:var(--fs-sm);color:var(--mt);text-align:left}
/* One text box for the toolbar filter and the filter bar: the sidebar filter's
   look, with toggles (.*, Aa) as chips inside its right end. */
.fe-in-box{position:relative;display:inline-flex;align-items:center;flex:none}
.fe-in-box input[type="text"]{width:100%;margin:0}

/* Buttons that only one view has, beside the view switch while that view is on. */
.fe-view-tools{display:none;align-items:center}
#fe[data-view="tree"] .fe-view-tools[data-for="tree"]{display:flex}
.fe-tb-box{width:170px;margin-left:var(--sp-2)}
.fe-in-name{width:220px}
.fe-in-name input[type="text"]{padding-right:40px}
.fe-in-text{width:300px}
.fe-in-text input[type="text"]{padding-right:68px}
.fe-in-chips{position:absolute;right:4px;top:50%;transform:translateY(-50%);display:flex;gap:var(--sp-2)}
#fe-sg-panel,#fe-filter-bar{display:flex;flex-direction:column;gap:var(--sp-4);
  padding:var(--sp-4) var(--sp-5);background:var(--lit);border:0;flex-shrink:0}
.fe-panel-row{display:flex;align-items:center;gap:var(--sp-4);flex-wrap:wrap}
.fe-panel-lbl{min-width:52px;font-size:var(--fs-sm);color:var(--dm);font-weight:500;white-space:nowrap}
.fe-panel-sub{display:inline-flex;align-items:center;gap:var(--sp-4)}
.fe-panel-sub .fe-panel-lbl{min-width:0}
.fe-panel-gap{margin-left:var(--sp-5)}
#fe-filter-bar .fe-dd-btn,#fe-sg-panel .fe-dd-btn{min-width:150px}
#fe-find-depth .fe-dd-btn{min-width:100px}
#fe-find-status{font-size:var(--fs-sm);color:var(--mt);margin-left:var(--sp-2)}
#fe-find-save{margin-left:auto}
.fe-view .fe-si-link svg{color:var(--ac);opacity:.9}
thead{position:sticky;top:0;z-index:var(--z-sticky)}
thead th{padding:var(--sp-3) var(--sp-5);text-align:left;border-bottom:1px solid var(--bd);user-select:none;white-space:nowrap;position:relative;border-bottom-color:color-mix(in srgb,var(--bd) 55%,transparent);text-transform:none;letter-spacing:0;font-size:var(--fs-sm);font-weight:500;padding-block:var(--sp-3);color:var(--dm)}
thead th[data-sort]{cursor:pointer}
thead th[data-sort]:hover{color:var(--tx)}
.fe-col-rz{position:absolute;top:0;right:0;width:7px;height:100%}
/* Rendered tables (markdown, CSV/TSV) share the handle; col-resize.ts fixes
   the layout on the first drag so one column moves at a time. */
.fe-md-table th{position:relative}
table.fe-rz-fixed{table-layout:fixed}
.fe-ql-table.fe-rz-fixed th,.fe-ql-table.fe-rz-fixed td{overflow:hidden;text-overflow:ellipsis}
.fe-md-table.fe-rz-fixed td,.fe-md-table.fe-rz-fixed th{overflow-wrap:anywhere}
.si{font-size:var(--fs-xs);opacity:0}
th.sorted .si{color:var(--ac);opacity:1}
.c-nm{width:40%}.c-tp{width:14%}.c-tg{width:14%}.c-sz{width:11%;text-align:right}.c-dt{width:21%}
td.c-tg{white-space:nowrap;overflow:hidden}
/* With nothing in the folder tagged, the Tags column would only be an empty stripe. */
#fe.fe-no-tags[data-view="details"] .c-tg{display:none}
/* Named chips give up width (ending in \u2026) before the +N count does. */
.fe-chips{display:flex;gap:var(--sp-2);min-width:0;overflow:hidden}
.fe-chips .chip{flex:0 1 auto;min-width:28px}
.fe-chips .fe-chip-more{flex:none;min-width:0}
.c-match{display:none;text-align:right;width:72px;color:var(--dm)}
#fe.fe-has-find-hits[data-view="details"] .c-match{display:table-cell}
#fe.fe-has-find-hits[data-view="details"] .c-nm{width:42%}
#fe.fe-has-find-hits[data-view="details"] .c-dt{width:19%}
.fe-find-snippet{display:block;color:var(--dm);font-size:var(--fs-sm);margin:var(--sp-2) 0 var(--sp-1) 22px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-find-snippet mark{background:var(--ac);color:var(--bg);border-radius:2px;padding:0 var(--sp-1)}
.fe-find-badge{margin-left:22px}
#fe-find-error{color:var(--tone-danger);font-size:var(--type-small)}
#fe[data-view="details"] .fe-row .fe-find-badge{display:none}
tbody tr{border-bottom:1px solid var(--bg);transition:background var(--t-fast)}
tbody tr:hover{background:var(--hover)}
tbody td{padding:var(--sp-2) var(--sp-5);vertical-align:middle}
td.c-sz{text-align:right;white-space:nowrap;font-size:var(--fs-md);font-variant-numeric:tabular-nums;color:var(--mt)}
td.c-dt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:var(--fs-md);font-variant-numeric:tabular-nums;color:var(--mt)}
td.c-tp{font-size:var(--fs-md);color:var(--mt)}
.fe-lnk{display:flex;align-items:center;gap:var(--sp-4);text-decoration:none;color:var(--tx)}
.fe-lnk svg{flex-shrink:0}
.fe-lnk:hover .fe-nm{color:var(--ac);text-decoration:underline}
.fe-nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:450}
.dir .fe-nm{color:var(--dir);font-weight:600}
.par td.c-nm .fe-nm{color:var(--dm)}
.par:hover .fe-nm{color:var(--mt)}
.dotfile{opacity:.65}
.fe-group-hdr td{padding:var(--sp-2) var(--sp-5);font-size:var(--fs-sm);font-weight:600;text-transform:none;letter-spacing:0;background:none;border:0;color:var(--mt)}
.fe-group-hdr-tile{width:100%;padding:var(--sp-3) var(--sp-2) var(--sp-1);font-size:var(--fs-sm);font-weight:600;color:var(--dm);text-transform:none;letter-spacing:0}
#fe:not(.show-hidden) .fe-row.dotfile,
#fe:not(.show-hidden) .fe-tile.dotfile,
#fe:not(.show-hidden) .fe-tree-row.dotfile{display:none}
#fe[data-view="list"] .c-tp,#fe[data-view="list"] .c-tg,#fe[data-view="list"] .c-sz,#fe[data-view="list"] .c-dt{display:none}
#fe[data-view="list"] .c-nm{width:100%}
#fe[data-view="list"] tbody td{padding:var(--sp-2) var(--sp-5)}
#fe-tiles{display:none;flex-wrap:wrap;gap:var(--sp-2) var(--sp-3);padding:var(--sp-4) var(--sp-5);align-content:flex-start;align-items:flex-start}
#fe[data-view="tiles"] #fe-table,#fe[data-view="icons"] #fe-table{display:none}
#fe[data-view="tree"] #fe-table{display:none}
#fe-tree{display:none;padding:var(--sp-3) 0}
#fe[data-view="tree"] #fe-tree{display:block}
#fe[data-view="tree"] #fe-tiles{display:none}
.fe-tree-row{display:flex;align-items:center;min-height:29px;padding-right:var(--sp-5);gap:var(--sp-2);padding-left:calc(var(--row-px) + var(--depth,0) * var(--sp-7))}
.fe-tree-toggle,.fe-tree-spacer{width:20px;height:20px;flex:none}
.fe-tree-toggle{display:flex;align-items:center;justify-content:center;border:0;background:none;color:var(--dm);cursor:pointer;border-radius:var(--r-xs)}
.fe-tree-toggle:hover{background:var(--s2);color:var(--tx)}
.fe-tree-link{display:flex;align-items:center;gap:var(--sp-4);color:var(--tx);text-decoration:none;min-width:0}
.fe-tree-link svg{flex:none}
.fe-tree-link:hover .fe-nm{text-decoration:underline;color:var(--ac)}
#fe[data-view="tiles"] #fe-tiles,#fe[data-view="icons"] #fe-tiles{display:flex}
.fe-tile{display:flex;flex-direction:column;align-items:center;gap:var(--sp-2);
  padding:var(--sp-4) var(--sp-3) var(--sp-4);border-radius:var(--r-sm);text-decoration:none;
  color:var(--tx);border:1px solid transparent;transition:all var(--t-fast);
  width:96px;overflow:hidden;cursor:pointer;position:relative}
.fe-tile:hover{background:var(--hover);border-color:var(--bd)}
.fe-tile-ic{font-size:0;line-height:0}
.fe-tile-ic svg{display:block}
.fe-tile-nm{font-size:var(--fs-sm);text-align:center;overflow-wrap:anywhere;word-break:normal;max-width:100%;
  overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;
  line-height:1.3}
.fe-tile-sz{font-size:var(--fs-xs);color:var(--dm)}
.fe-tile.dir .fe-tile-nm{color:var(--dir)}
.fe-tile.par .fe-tile-nm{color:var(--dm)}
#fe[data-view="tiles"] .fe-tile-ic svg{transform:scale(1.5);margin:var(--sp-2)}
#fe[data-view="icons"] .fe-tile{width:116px;padding:var(--sp-4) var(--sp-4) var(--sp-4);gap:var(--sp-2)}
#fe[data-view="icons"] .fe-tile-ic svg{transform:scale(2);margin:var(--sp-4) var(--sp-4) var(--sp-3)}
#fe[data-view="icons"] .fe-tile-nm{font-size:var(--fs-md)}
.fe-tile-img-wrap{display:block;width:68px;height:56px;border-radius:5px;overflow:hidden;
  box-shadow:0 1px 4px rgb(var(--ink) / calc(1 / 3));flex-shrink:0}
.fe-tile-thumb{width:100%;height:100%;object-fit:cover;display:block;border-radius:5px}
.fe-tile-img-wrap svg{display:none;transform:none;margin:var(--sp-2);width:24px;height:24px}
.fe-tile-img-wrap.err .fe-tile-thumb{display:none}
.fe-tile-img-wrap.err svg{display:block}
#fe[data-view="tiles"] .fe-tile-ic .fe-tile-img-wrap{width:68px;height:56px}
#fe[data-view="icons"] .fe-tile-ic .fe-tile-img-wrap{width:86px;height:70px}
/* Gallery (gallery.ts): the preview fills a stage on top, a grip, then the
   thumbnails in one row along the bottom, --gal-strip tall. */
#fe-gal{display:none;position:relative;flex:1;min-height:120px;min-width:0}
#fe[data-view="gallery"] #fe-gal{display:flex}
#fe[data-view="gallery"] #fe-table,#fe[data-view="gallery"] #fe-tree{display:none}
#fe[data-view="gallery"] #fe-scroll{flex:none;height:var(--gal-strip,168px);overflow-x:auto;overflow-y:hidden;padding:0;scroll-padding-inline:var(--sp-6)}
#fe[data-view="gallery"] #fe-tiles{display:flex;flex-wrap:nowrap;align-items:stretch;height:100%;gap:var(--sp-3);padding:var(--sp-3) var(--sp-5)}
#fe[data-view="gallery"] :is(.fe-group-hdr-tile,.fe-tile.par){display:none}
#fe[data-view="gallery"] .fe-tile{flex:none;width:calc((var(--gal-strip,168px) - 48px) * 1.3);padding:var(--sp-2);gap:var(--sp-2);justify-content:flex-start}
#fe[data-view="gallery"] .fe-tile :is(.fe-tile-sz,.fe-tile-meta,.fe-find-badge,.fe-hit,.fe-act){display:none}
#fe[data-view="gallery"] .fe-tile-nm{-webkit-line-clamp:1;font-size:var(--fs-sm)}
#fe[data-view="gallery"] .fe-tile-ic{flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;border-radius:var(--r-sm);background:var(--s2)}
#fe[data-view="gallery"] .fe-tile-ic>svg{transform:scale(1.8)}
#fe[data-view="gallery"] .fe-tile-ic .fe-tile-img-wrap{width:100%;height:100%;box-shadow:none;border-radius:var(--r-sm)}
#fe[data-view="gallery"] .fe-tile-thumb{object-fit:contain;border-radius:var(--r-sm)}
#fe[data-view="gallery"] .fe-tile.selected{border-color:var(--ac);background:var(--on);box-shadow:0 0 0 1px var(--ac)}
.fe-gal-vid video{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
#fe[data-view="gallery"] .fe-tile-ic .fe-gal-snip{background:var(--s1);border:1px solid var(--bd);text-align:left}
.fe-gal-snip>span{display:block;padding:6px 7px;font:9px/1.35 var(--mono);color:var(--mt);white-space:pre-wrap;overflow-wrap:anywhere;overflow:hidden;height:100%}
#fe-gal-rz{display:none;flex:none;height:12px}
#fe[data-view="gallery"] #fe-gal-rz{display:block}
#fe #fe-qlook.gal{flex:1;width:auto!important;max-width:none;margin:0;border:0;border-bottom:1px solid var(--bd);border-radius:0;animation:none}
#fe #fe-qlook.gal #fe-ql-body > .fe-md{margin:0 auto}
#fe #fe-qlook.gal :is(#fe-ql-close,#fe-ql-dock,#fe-ql-rz-side,#fe-ql-size,.bar-sep:has(+ #fe-ql-size)){display:none}
.fe-gal-card{position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;background:var(--card);border-bottom:1px solid var(--bd)}
.fe-gal-card[hidden]{display:none}
.fe-gal-card-in{display:flex;flex-direction:column;align-items:center;gap:var(--sp-3);text-align:center;padding:var(--sp-7)}
.fe-gal-card-ic svg{width:64px;height:64px}
.fe-gal-card-nm{font-size:var(--fs-xl);font-weight:600;color:var(--tx);overflow-wrap:anywhere}
.fe-gal-card-meta{font-size:var(--fs-md);color:var(--mt)}
.fe-gal-card-note{margin:var(--sp-2) 0;font-size:var(--fs-md);color:var(--dm)}
.fe-gal-none{color:var(--mt)}
#fe[data-view="tiles"] .fe-tile-ic .fe-tile-img-wrap.err svg,
#fe[data-view="icons"] .fe-tile-ic .fe-tile-img-wrap.err svg{transform:none;margin:var(--sp-4)}
.fe-tile-meta{display:none}

/* Detail levels (data-density 1 to 5, 3 is the standard look). Low numbers
   show fewer, bigger items with names only; high numbers show smaller items
   and add facts: type, date, tags and comments on tiles, columns on lists. */
#fe[data-density="1"][data-view="details"] tbody td{padding:var(--sp-5) var(--sp-6)}
#fe[data-density="1"][data-view="details"] .fe-lnk{gap:var(--sp-5);font-size:var(--fs-lg)}
#fe[data-density="1"][data-view="details"] .fe-lnk svg{transform:scale(1.45)}
#fe[data-density="1"][data-view="details"] :is(.c-tp,.c-tg,.c-sz,.c-dt){display:none}
#fe[data-density="1"][data-view="details"] .c-nm{width:100%}
#fe[data-density="2"][data-view="details"] tbody td{padding:var(--sp-4) var(--sp-5)}
#fe[data-density="2"][data-view="details"] .fe-lnk svg{transform:scale(1.2)}
#fe[data-density="2"][data-view="details"] :is(.c-tp,.c-tg){display:none}
#fe[data-density="2"][data-view="details"] .c-nm{width:60%}
#fe[data-density="4"][data-view="details"] tbody td{padding:var(--sp-2) var(--sp-5)}
#fe[data-density="5"][data-view="details"] tbody td{padding:var(--sp-1) var(--sp-4);font-size:var(--fs-sm)}
#fe[data-density="5"][data-view="details"] .fe-lnk svg{transform:scale(.85)}

#fe[data-density="1"][data-view="list"] tbody td{padding:11px var(--sp-6)}
#fe[data-density="1"][data-view="list"] .fe-lnk{gap:var(--sp-5);font-size:var(--fs-lg)}
#fe[data-density="1"][data-view="list"] .fe-lnk svg{transform:scale(1.45)}
#fe[data-density="2"][data-view="list"] tbody td{padding:var(--sp-4) var(--sp-5)}
#fe[data-density="2"][data-view="list"] .fe-lnk svg{transform:scale(1.2)}
/* List gains columns as detail goes up: size and date, then type too. */
#fe[data-density="4"][data-view="list"] :is(.c-sz,.c-dt),
#fe[data-density="5"][data-view="list"] :is(.c-sz,.c-dt,.c-tp){display:table-cell}
#fe[data-density="4"][data-view="list"] .c-nm,#fe[data-density="5"][data-view="list"] .c-nm{width:auto}
#fe[data-density="4"][data-view="list"] tbody td{padding:var(--sp-2) var(--sp-5)}
#fe[data-density="5"][data-view="list"] tbody td{padding:var(--sp-1) var(--sp-4);font-size:var(--fs-sm)}

#fe[data-density="1"] .fe-tree-row{min-height:42px;font-size:var(--fs-lg)}
#fe[data-density="1"] .fe-tree-link svg{transform:scale(1.4)}
#fe[data-density="2"] .fe-tree-row{min-height:35px}
#fe[data-density="4"] .fe-tree-row{min-height:24px}
#fe[data-density="5"] .fe-tree-row{min-height:20px;font-size:var(--fs-sm)}

/* Tiles and icons: big name-only tiles at 1 and 2; at 4 a type and date line;
   at 5 a card with the icon beside the name, type, size, date, tags, comments. */
#fe[data-density="1"] #fe-tiles,#fe[data-density="2"] #fe-tiles{gap:var(--sp-4) var(--sp-5);padding:var(--sp-5) var(--sp-6)}
#fe[data-density="1"] .fe-tile-sz,#fe[data-density="2"] .fe-tile-sz{display:none}
#fe[data-density="1"][data-view="tiles"] .fe-tile{width:168px;padding:var(--sp-6) var(--sp-4) var(--sp-5);gap:var(--sp-4)}
#fe[data-density="1"][data-view="tiles"] .fe-tile-ic svg{transform:scale(3.2);margin:22px}
#fe[data-density="1"][data-view="icons"] .fe-tile{width:220px;padding:var(--sp-7) var(--sp-5) var(--sp-5);gap:var(--sp-4)}
#fe[data-density="1"][data-view="icons"] .fe-tile-ic svg{transform:scale(4.4);margin:var(--sp-9)}
#fe[data-density="1"] .fe-tile-nm{font-size:var(--fs-lg)}
#fe[data-density="1"][data-view="tiles"] .fe-tile-ic .fe-tile-img-wrap{width:148px;height:112px}
#fe[data-density="1"][data-view="icons"] .fe-tile-ic .fe-tile-img-wrap{width:196px;height:148px}
#fe[data-density="2"][data-view="tiles"] .fe-tile{width:128px;padding:var(--sp-5) var(--sp-4) var(--sp-4);gap:var(--sp-3)}
#fe[data-density="2"][data-view="tiles"] .fe-tile-ic svg{transform:scale(2.3);margin:var(--sp-5)}
#fe[data-density="2"][data-view="icons"] .fe-tile{width:160px;padding:var(--sp-5) var(--sp-4) var(--sp-4);gap:var(--sp-4)}
#fe[data-density="2"][data-view="icons"] .fe-tile-ic svg{transform:scale(3);margin:var(--sp-7)}
#fe[data-density="2"] .fe-tile-nm{font-size:var(--fs-md)}
#fe[data-density="2"][data-view="tiles"] .fe-tile-ic .fe-tile-img-wrap{width:108px;height:84px}
#fe[data-density="2"][data-view="icons"] .fe-tile-ic .fe-tile-img-wrap{width:140px;height:108px}
#fe[data-density="4"] .fe-tile-meta{display:flex;flex-direction:column;align-items:center;gap:var(--sp-1);max-width:100%;font-size:var(--fs-xs);color:var(--dm)}
#fe[data-density="4"] .fe-tile-meta > span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#fe[data-density="4"] .fe-tile-tags{display:none}
#fe[data-density="5"][data-view="tiles"] #fe-tiles{gap:var(--sp-2) var(--sp-3)}
#fe[data-density="5"][data-view="tiles"] .fe-tile{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto 1fr;column-gap:var(--sp-4);row-gap:var(--sp-1);
  align-items:start;justify-items:start;width:250px;padding:var(--sp-4) var(--sp-4);text-align:left}
#fe[data-density="5"][data-view="tiles"] .fe-tile-ic{grid-row:1 / span 3;align-self:center}
#fe[data-density="5"][data-view="tiles"] .fe-tile-ic svg{transform:scale(1.6);margin:var(--sp-3)}
#fe[data-density="5"][data-view="tiles"] .fe-tile-ic .fe-tile-img-wrap{width:44px;height:36px}
#fe[data-density="5"][data-view="tiles"] .fe-tile-nm{text-align:left;-webkit-line-clamp:1;font-size:var(--fs-md)}
#fe[data-density="5"][data-view="tiles"] .fe-tile-sz{grid-column:2;font-size:var(--fs-xs)}
#fe[data-density="5"][data-view="tiles"] .fe-tile-meta{grid-column:2;display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-1) var(--sp-4);font-size:var(--fs-xs);color:var(--dm)}
#fe[data-density="5"][data-view="tiles"] .fe-tile-tags{display:flex;align-items:center;gap:var(--sp-2)}
#fe[data-density="5"][data-view="tiles"] .fe-tile-tags .fe-chips{max-width:150px}
/* Icons keep their centred shape at 5: a smaller icon over the name and every fact. */
#fe[data-density="5"][data-view="icons"] .fe-tile{width:112px;padding:var(--sp-4) var(--sp-3) var(--sp-4);gap:var(--sp-2)}
#fe[data-density="5"][data-view="icons"] .fe-tile-ic svg{transform:scale(1.5);margin:var(--sp-2) var(--sp-4) var(--sp-2)}
#fe[data-density="5"][data-view="icons"] .fe-tile-ic .fe-tile-img-wrap{width:72px;height:56px}
#fe[data-density="5"][data-view="icons"] .fe-tile-nm{font-size:var(--fs-sm)}
#fe[data-density="5"][data-view="icons"] .fe-tile-meta{display:flex;flex-direction:column;align-items:center;gap:var(--sp-1);max-width:100%;font-size:var(--fs-xs);color:var(--dm)}
#fe[data-density="5"][data-view="icons"] .fe-tile-meta > span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#fe[data-density="5"][data-view="icons"] .fe-tile-tags{display:flex;justify-content:center;gap:var(--sp-2)}
.fe-row .fe-acts{
  display:inline-flex;align-items:center;gap:var(--sp-2);
  position:absolute;right:8px;top:50%;transform:translateY(-50%);
  opacity:0;transition:opacity var(--t-fast);pointer-events:none}
.fe-row:hover .fe-acts{opacity:1;pointer-events:auto}
.fe-act-more{display:none}
.fe-tile .fe-acts{
  display:flex;justify-content:center;gap:var(--sp-2);
  position:absolute;bottom:0;left:0;right:0;
  padding:var(--sp-2) var(--sp-2) var(--sp-2);
  background:linear-gradient(transparent,var(--s1)cc 40%,var(--s1) 100%);
  border-radius:0 0 var(--r-sm) var(--r-sm);
  opacity:0;transition:opacity var(--t-fast);pointer-events:none}
.fe-tile:hover .fe-acts{opacity:1;pointer-events:auto}
#fe[data-view="list"] .fe-tile .fe-acts{
  position:absolute;right:6px;top:50%;transform:translateY(-50%);
  background:none;border-radius:0;padding:0;width:auto;left:auto}

.fe-row td.c-nm{position:relative}
#fe-statusbar{border-top:1px solid var(--bd);flex-shrink:0;font-size:var(--fs-md);color:var(--mt)}
#fe-status-meta{display:flex;align-items:center;gap:var(--sp-5)}
.fe-meta-item{display:inline-flex;align-items:center;gap:var(--sp-2)}
.fe-meta-item svg{color:var(--dm)}
.fe-status-grow{flex:1}
#fe-fp-reload[hidden]{display:none}
#fe-fp-reload.off{color:var(--dm)}
#fe-fp-reload.waiting{color:var(--ac);cursor:pointer;text-decoration:underline;text-underline-offset:3px}
@keyframes fe-fade-in{from{opacity:0}to{opacity:1}}
#fe-tip{
  position:fixed;pointer-events:none;z-index:var(--z-tip);
  padding:var(--sp-4) var(--sp-5);font-size:var(--fs-md);line-height:1.7;
  max-width:380px;overflow-wrap:anywhere;word-break:break-word;
  opacity:0;
  transition:opacity var(--t-fast) ease-out;
  border-color:transparent;
}
#fe-tip.show{opacity:1;transition:opacity var(--t-base) ease-in calc(var(--t-fast) / 2)}
.tip-header{display:flex;align-items:center;gap:var(--sp-4);margin-bottom:var(--sp-2)}
.tip-icon{flex-shrink:0;display:flex;align-items:center}
.tip-icon svg{display:block}
.tip-name{font-weight:600;font-size:var(--fs-md);word-break:break-all;color:var(--tx)}
.tip-line{color:var(--mt);font-size:var(--fs-sm);line-height:1.6}
.tip-warn{color:var(--dm);font-size:var(--fs-sm);margin-top:var(--sp-2);border-top:1px solid var(--bd);padding-top:var(--sp-2)}
#fe-toast{
  position:fixed;bottom:32px;left:50%;transform:translateX(-50%) translateY(6px);
  padding:var(--sp-4) 18px;border-radius:20px;
  font-size:var(--fs-md);opacity:0;transition:all var(--t-base);pointer-events:none;white-space:nowrap;
  z-index:var(--z-toast)
}
#fe-toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
`;var ml=`/* The label for anything with a title (tooltip.ts); same surface as the row card #fe-tip. */
#fe-hint.on{opacity:1}
/* A control's tooltip: icon and title, a lighter line, then its keys. */
#fe-hint.rich{white-space:normal;display:flex;flex-direction:column;gap:var(--sp-1);padding:var(--sp-3) var(--sp-5)}
.fe-hint-h{display:flex;align-items:center;gap:var(--sp-3)}
.fe-hint-h svg{width:1.15em;height:1.15em;flex:none;color:var(--ac)}
.fe-hint-h b{font-weight:600}
.fe-hint-s{color:var(--dm);font-size:var(--fs-xs)}
.fe-hint-k{display:flex;align-items:center;gap:var(--sp-2);margin-top:var(--sp-1)}
.fe-hint-k i{color:var(--dm);font-style:normal;font-size:var(--fs-xs)}
/* A problem on a line: the kind in its tone and the line number, then each
   message at reading size, since the message is the point. */
#fe-hint.problem{border:1px solid var(--tone-warn)}
#fe-hint.problem.err{border-color:var(--tone-danger)}
#fe-hint.problem .fe-hint-h b{color:var(--tone-warn)}
#fe-hint.problem.err .fe-hint-h b{color:var(--tone-danger)}
.fe-hint-ln{color:var(--dm);font-size:var(--fs-xs);font-variant-numeric:tabular-nums}
#fe-hint.problem .fe-hint-s{color:var(--tx);font-size:var(--fs-sm)}
/* Parts in the top layer (layer.ts) keep their own look and placement, not the
   browser's popover defaults; zero specificity, so every part's own rule wins. */
:where([popover]){inset:auto;margin:0;padding:0;border:0;background:none;color:inherit;width:auto;height:auto;overflow:visible}
#fe-toast.act.show{pointer-events:auto}
::-webkit-scrollbar{width:9px;height:9px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:var(--bd);border-radius:var(--r-md);border:2px solid transparent;background-clip:padding-box;background-color:color-mix(in srgb,var(--tx) 20%,transparent)}
::-webkit-scrollbar-thumb:hover{background:var(--dm);background-color:color-mix(in srgb,var(--tx) 36%,transparent)}
/* Dialog: Settings and Help. A Panel over a Scrim with the title and the
   tabs down the left and one scrolling pane on the right. Every rule for it
   is here, and in the 700px block at the end (docs/system/dialog.md). */
.fe-dlg{position:fixed;inset:0;z-index:var(--z-overlay);display:flex;align-items:center;justify-content:center;container:dlg/inline-size}
/* Docked: the same box in a pane at the right of the page, where a docked preview also stands; the preview waits under it. */
#fe-side-pane{position:relative;flex:none;width:clamp(360px,30vw,460px);min-height:0;display:flex;container:dlg/inline-size;border-radius:var(--r-sheet);background:var(--glass);box-shadow:var(--sheet-sh);overflow:hidden}
#fe-side-pane[hidden]{display:none}
#fe-body:has(> #fe-side-pane:not([hidden])) > #fe-qlook.side{position:fixed;visibility:hidden}
.fe-side-pane-rz{position:absolute;left:0;top:0;width:8px;height:100%;z-index:var(--z-sticky)}
.fe-dlg-box.panel[data-dock]{width:100%;height:100%;max-height:none;background:none}
.fe-dlg-box[data-dock] [id$="-size"]{display:none}
.fe-dlg-box{position:relative;z-index:1;display:grid;grid-template-columns:216px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);
  width:min(1000px,calc(100vw - 48px));height:min(780px,84vh);background:var(--sky-own)}
/* Large and extra large never come out smaller than the panel's own size. */
.fe-dlg-box[data-size="lg"]{width:max(min(1000px,calc(100vw - 48px)),85vw);height:max(min(780px,84vh),90vh)}
#fe-ql-dialog[data-size="lg"]{width:max(min(1100px,calc(100vw - 64px)),85vw);height:max(min(84vh,1000px),90vh)}
.fe-dlg-box[data-size="xl"],#fe-ql-dialog[data-size="xl"]{width:calc(100vw - 32px);height:calc(100vh - var(--ctl-lg))}
.fe-dlg-title b{font-family:var(--font-head)}
.fe-dlg-title{grid-column:1;grid-row:1;padding:18px var(--sp-6) var(--sp-4);align-items:flex-start}
.fe-dlg-mark{flex:none;width:26px;height:26px;border-radius:var(--row-r);display:grid;place-items:center;background:var(--on);color:var(--ac)}
.fe-dlg-acts{position:absolute;top:14px;right:14px;z-index:var(--z-sticky);display:flex;gap:var(--sp-2)}
.fe-dlg-tabs{--thumb-r:var(--row-r);grid-column:1;grid-row:2;display:flex;flex-direction:column;gap:var(--sp-1);padding:var(--sp-2) var(--sp-4) var(--sp-5);overflow:auto}
.fe-dlg-tab{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-4) var(--sp-4);border:0;border-radius:var(--row-r);background:none;color:var(--mt);
  cursor:pointer;text-align:left;line-height:1;transition:background var(--t-base) var(--ease),color var(--t-base) var(--ease),box-shadow var(--t-base) var(--ease)}
.fe-dlg-tab:hover{background:var(--hover);color:var(--tx)}
.fe-dlg-tab.on{background:var(--raise);color:var(--tx);box-shadow:var(--lift)}
.fe-dlg-tab-main{display:flex;align-items:center;gap:var(--row-gap);min-width:0}
.fe-dlg-tab b{font-size:var(--row-fs);font-weight:500;color:inherit}
.fe-dlg-tab i{padding-left:calc(22px + var(--row-gap));font-size:var(--fs-sm);font-style:normal;line-height:1.3;color:var(--dm);opacity:.85}
.fe-dlg-tab.on i{opacity:1}
.fe-dlg-tile{flex:none;display:inline-grid;place-items:center;color:var(--tone);
  background:color-mix(in oklab,var(--tone) 18%,transparent);width:24px;height:24px;border-radius:var(--r-in);transition:transform var(--t-base) var(--ease)}
.fe-dlg-tile svg{width:13px;height:13px}
.fe-dlg-tile.lg{width:40px;height:var(--bar-h);border-radius:var(--r-lg)}
.fe-dlg-tile.lg svg{width:22px;height:var(--ctl-sm)}
.fe-dlg-pane{grid-column:2;grid-row:1/span 2;display:none;min-height:0;padding:var(--sp-7) var(--sp-8) var(--sp-8);overflow:auto;scroll-padding-top:calc(var(--sp-9) * 3);margin:var(--sp-4) var(--sp-4) var(--sp-4) 0;border-radius:var(--r-lg);background:var(--glass);box-shadow:var(--sheet-sh)}
.fe-dlg-pane.on{display:flex;flex-direction:column;gap:var(--sp-7);animation:fe-fade var(--t-slow) var(--ease)}
.fe-dlg-pane:has(> .fe-dlg-ph){padding-top:0}
`;var gl=`/* Settings' live preview: four bfb windows in blocks over the open page of Look, Browse or Reading.
   It sits below the header buttons, and the open page moves down to make room. */
#fe-set-pv{container:pv/inline-size;position:absolute;top:calc(var(--sp-9) + var(--sp-8));left:216px;right:var(--sp-4);z-index:2;height:var(--pv-h);transition:height var(--t-base) var(--ease),opacity var(--t-base) var(--ease)}
#fe-set-pv[hidden],.fe-dlg-box.searching>#fe-set-pv,.fe-pv-eye[hidden]{display:none}
#fe-set-pv[data-folded]{height:0;opacity:0;pointer-events:none}
.fe-dlg-box>.fe-dlg-pane{transition:margin-top var(--t-base) var(--ease)}
.fe-dlg-box[data-pv]:not(.searching)>.fe-dlg-pane{margin-top:calc(var(--sp-9) + var(--sp-8) + var(--pv-h) + var(--sp-4))}
/* Four small windows of about 15:13, centred; they shrink to share the row, and the last ones step out where they would get too small. */
.fe-pv-set{height:100%;display:flex;justify-content:center;align-items:center;gap:var(--sp-4);padding:var(--sp-1) 0}
@container pv (max-width:720px){.fe-pv-box:nth-child(4){display:none}}
@container pv (max-width:480px){.fe-pv-box:nth-child(3){display:none}}
.fe-pv-box{position:relative;isolation:isolate;flex:0 1 calc((var(--pv-h) - var(--sp-2)) * 15 / 13);min-width:0;height:auto;aspect-ratio:15/13;display:flex;flex-direction:column;border-radius:var(--r-md);overflow:hidden;box-shadow:var(--sheet-sh)}
.fe-pv-box .fe-pv-sky{position:absolute;inset:0;z-index:-1;width:auto;height:auto;border-radius:0}
/* Everything drawn is a block; a tab's name is the only words. */
.fe-pv-box :is(i,b,span,s,u){display:block;border-radius:var(--r-xs);text-decoration:none}
.fe-pv-box svg{display:block;flex:none;width:var(--sp-5);height:var(--sp-5)}
.fe-pv-tabs{display:flex;align-items:center;gap:var(--sp-2);padding:var(--sp-2) var(--sp-3)}
.fe-pv-tabs .pv-app{flex:none;width:var(--sp-3);height:var(--sp-3);border-radius:50%;background:var(--ac)}
.fe-pv-tabs .pv-tab{display:flex;align-items:center;gap:var(--sp-1);min-width:0;height:var(--sp-6);padding:0 var(--sp-2);background:rgb(var(--paper) / .3)}
.fe-pv-tabs .pv-tab.on{max-width:72%;background:var(--raise);box-shadow:var(--lift)}
.fe-pv-tabs .pv-tab:not(.on){width:16%}
.fe-pv-tabs em{display:block;min-width:0;font-size:var(--fs-xs);font-style:normal;line-height:1;color:var(--tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fe-pv-in{flex:1;min-height:0;display:flex;gap:var(--sp-2);padding:0 var(--sp-2) var(--sp-2)}
.fe-pv-box .pv-side{flex:none;width:22%;display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-3) var(--sp-2);border-radius:var(--r-sm);background:var(--side)}
.pv-side .pv-rail{width:70%;height:var(--sp-3);background:var(--ac);opacity:.55}
.pv-side .pv-ln{height:var(--sp-2);background:var(--tx);opacity:.18}
.pv-side .pv-ln:nth-child(odd){width:72%}
.fe-pv-box .pv-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-2);border-radius:var(--r-sm);background:var(--glass);overflow:hidden}
.fe-pv-box .pv-bar{flex:none;display:flex;align-items:center;gap:var(--sp-1)}
.pv-bar i{width:var(--sp-4);height:var(--sp-4);background:var(--tx);opacity:.16}
.pv-bar b{margin-left:auto;width:32%;height:var(--sp-4);background:var(--tx);opacity:.08}
.fe-pv-box .pv-stage{position:relative;flex:1;min-height:0;display:flex;gap:var(--sp-2)}
/* Pictures: a soft gradient, one of four tints, the same for one name everywhere. */
.fe-pv-box :is(.pv-thumb,.pv-hero,.dp-shot,.d-img){background:linear-gradient(135deg,var(--nc-teal),var(--nc-blue));opacity:.7}
.fe-pv-box [data-tint="1"]{background:linear-gradient(135deg,var(--nc-teal),var(--nc-purple))}
.fe-pv-box [data-tint="2"]{background:linear-gradient(135deg,var(--nc-orange),var(--nc-pink))}
.fe-pv-box [data-tint="3"]{background:linear-gradient(160deg,var(--nc-blue),var(--nc-purple) 70%)}
/* The folder, in the view Settings names: real file icons, then name, kind, size and date. */
.fe-pv-box .pv-fold{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--sp-2);overflow:hidden}
.fe-pv-box .fe-pv-list{--rh:var(--sp-5);flex:1;min-height:0;display:flex;flex-direction:column;gap:var(--sp-1);overflow:hidden}
.fe-pv-list[data-density="1"]{--rh:var(--sp-7)}.fe-pv-list[data-density="2"]{--rh:var(--sp-6)}.fe-pv-list:is([data-density="4"],[data-density="5"]){--rh:var(--sp-4)}
.fe-pv-box .fe-pv-row{flex:none;display:flex;align-items:center;gap:var(--sp-2);height:var(--rh);padding:0 var(--sp-1)}
.fe-pv-row:nth-child(2){background:color-mix(in srgb,var(--ac) 16%,transparent)}
.fe-pv-row svg,.fe-pv-row .pv-thumb{flex:none;width:var(--sp-4);height:var(--sp-4)}
.fe-pv-row span{width:calc(var(--w) * 40%);height:var(--sp-2);background:var(--tx);opacity:.45}
.fe-pv-row u{margin-left:auto;width:10%;height:var(--sp-1);background:var(--tx);opacity:.2}
.fe-pv-row s{width:calc(var(--s) * 12% + 4%);height:var(--sp-1);background:var(--tx);opacity:.25}
.fe-pv-row .pv-date{width:12%;height:var(--sp-1);background:var(--tx);opacity:.15}
.fe-pv-list[data-density="5"] .fe-pv-row .pv-date{width:18%}
/* A group's heading: its name, then how many. */
.fe-pv-box .pv-gh{flex:none;grid-column:1/-1;display:flex;align-items:center;gap:var(--sp-1);height:var(--sp-4);margin-top:var(--sp-1)}
.pv-gh span{width:calc(var(--w) * 36%);height:var(--sp-2);background:var(--ac);opacity:.55}
.pv-gh b{width:var(--sp-3);height:var(--sp-2);background:var(--tx);opacity:.15}
.fe-pv-list>.pv-gh:first-child{margin-top:0}
/* List: names only, in two columns. Tree: indented, a chevron on each folder. */
.fe-pv-box .fe-pv-list[data-view="list"]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start}
.fe-pv-list[data-view="list"] .fe-pv-row span{width:calc(var(--w) * 70%)}
.fe-pv-list:is([data-view="list"],[data-view="tree"]) .fe-pv-row :is(u,s,.pv-date){display:none}
.fe-pv-list[data-view="tree"] .fe-pv-row{padding-left:calc(var(--d) * var(--sp-5) + var(--sp-1))}
.fe-pv-list[data-view="tree"] .pv-chev{flex:none;width:0;height:0;border-radius:0;border:var(--sp-1) solid transparent;border-top-color:var(--tx);border-bottom-width:0;opacity:.4}
.fe-pv-list[data-view="tree"] .pv-chev[data-leaf]{visibility:hidden}
.fe-pv-list[data-view="tree"] .fe-pv-row s{display:block;margin-left:auto}
/* Tiles: a big icon beside its name and size. Large Icons: a grid of big icons. Gallery: one large picture over a strip. */
.fe-pv-box .fe-pv-list:is([data-view="tiles"],[data-view="icons"],[data-view="gallery"]){display:grid;align-content:start;gap:var(--sp-2)}
.fe-pv-list[data-view="tiles"]{grid-template-columns:repeat(2,minmax(0,1fr))}
.fe-pv-list[data-view="tiles"][data-density="1"]{grid-template-columns:minmax(0,1fr)}
.fe-pv-list[data-view="tiles"] .fe-pv-row{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:var(--sp-2);row-gap:var(--sp-1);height:auto;padding:var(--sp-1)}
.fe-pv-list[data-view="tiles"] .fe-pv-row :is(svg,.pv-thumb){grid-row:1/3;width:var(--sp-6);height:var(--sp-6)}
.fe-pv-list[data-view="tiles"] .fe-pv-row span{width:calc(var(--w) * 90%)}
.fe-pv-list[data-view="tiles"] .fe-pv-row s{width:calc(var(--s) * 50% + 10%)}
.fe-pv-list[data-view="tiles"] .fe-pv-row :is(u,.pv-date){display:none}
.fe-pv-list[data-view="icons"]{grid-template-columns:repeat(3,minmax(0,1fr))}
.fe-pv-list[data-view="icons"]:is([data-density="1"],[data-density="2"]){grid-template-columns:repeat(2,minmax(0,1fr))}
.fe-pv-list[data-view="icons"]:is([data-density="4"],[data-density="5"]){grid-template-columns:repeat(4,minmax(0,1fr))}
.fe-pv-list[data-view="icons"] .fe-pv-row{flex-direction:column;height:auto;gap:var(--sp-1);padding:var(--sp-1)}
.fe-pv-list[data-view="icons"] .fe-pv-row :is(svg,.pv-thumb){width:var(--sp-7);height:var(--sp-7)}
.fe-pv-list[data-view="icons"] .fe-pv-row span{width:70%}
.fe-pv-list:is([data-view="icons"],[data-view="gallery"]) .fe-pv-row :is(u,s,.pv-date){display:none}
.fe-pv-box .pv-hero{flex:none;height:46%;border-radius:var(--r-sm)}
.fe-pv-box .pv-hero:not([data-tint]){background:rgb(var(--ink) / .12);opacity:1}
.fe-pv-list[data-view="gallery"]{grid-template-columns:repeat(4,minmax(0,1fr))}
.fe-pv-list[data-view="gallery"] .fe-pv-row{flex-direction:column;height:auto;gap:var(--sp-1);padding:var(--sp-1)}
.fe-pv-list[data-view="gallery"] .fe-pv-row span{width:80%;height:var(--sp-1)}
.fe-pv-list[data-view="gallery"] .pv-gh{display:none}
/* The preview of the picked file, over the folder or docked beside it. */
.fe-pv-box .fe-pv-peek{display:flex;flex-direction:column;gap:var(--sp-1);padding:var(--sp-2);border-radius:var(--r-sm);background:var(--raise);box-shadow:var(--lift)}
.fe-pv-peek[data-place="modal"]{position:absolute;inset:14% 10%}
.fe-pv-peek[data-place="side"]{flex:none;width:40%}
.fe-pv-peek i{height:var(--sp-1);background:var(--tx);opacity:.25}
.fe-pv-peek i:first-child{width:55%;height:var(--sp-3);opacity:.45}
.fe-pv-peek i:nth-child(2){flex:1;background:linear-gradient(135deg,var(--nc-teal),var(--nc-blue));opacity:.5}
.fe-pv-peek i:last-child{width:70%}
/* The page: a heading, tags, lines, a list, tasks, a quote, code, a table or a picture, and its contents beside it. */
.fe-pv-box .fe-pv-page{flex:1;min-height:0;display:flex;gap:var(--sp-2);overflow:hidden}
.fe-pv-box .fe-pv-doc{flex:1;min-width:0;margin:0 auto;display:flex;flex-direction:column;gap:calc(var(--pv-lh) * var(--sp-2));overflow:hidden}
.fe-pv-page[data-col="xl"] .fe-pv-doc{max-width:88%}.fe-pv-page[data-col="lg"] .fe-pv-doc{max-width:72%}.fe-pv-page[data-col="md"] .fe-pv-doc{max-width:56%}
.fe-pv-doc>i{flex:none}
.fe-pv-box :is(.fe-pv-doc,.fe-pv-dp) .d-p{width:calc(var(--w) * 100%);height:var(--sp-2);background:var(--tx);opacity:.32}
.fe-pv-doc .d-h1{width:calc(var(--w) * 100%);height:var(--sp-4);background:var(--tx);opacity:.72}
.fe-pv-doc .d-h2{width:calc(var(--w) * 100%);height:var(--sp-3);margin-top:var(--sp-1);background:var(--tx);opacity:.56}
.fe-pv-doc .d-sub{width:calc(var(--w) * 100%);height:var(--sp-2);background:var(--dm);opacity:.5}
.fe-pv-doc .d-hr{height:var(--sp-1);border-radius:0;box-shadow:inset 0 -1px 0 rgb(var(--ink) / .14)}
.fe-pv-box :is(.d-tags,.d-li,.d-task){display:flex;align-items:center;gap:var(--sp-1)}
.d-tags b{width:16%;height:var(--sp-2);border-radius:var(--r-full);opacity:.65}
.d-tags b:nth-child(1){background:var(--nc-blue)}.d-tags b:nth-child(2){background:var(--nc-green)}.d-tags b:nth-child(3){background:var(--nc-pink)}
.d-li b{flex:none;width:var(--sp-1);height:var(--sp-1);border-radius:50%;background:var(--ac)}
.fe-pv-box :is(.d-li,.d-task) .d-p{width:calc(var(--w) * 90%)}
.d-task b{flex:none;width:var(--sp-2);height:var(--sp-2);box-shadow:inset 0 0 0 1px var(--tx);opacity:.45}
.d-task.done b{background:var(--ac);box-shadow:none;opacity:.8}
.d-task.done .d-p{opacity:.16}
.fe-pv-box .d-quote{display:flex;flex-direction:column;gap:var(--sp-1);padding-left:var(--sp-2);box-shadow:inset 2px 0 0 var(--ac)}
.fe-pv-box .d-call{height:var(--sp-6);background:color-mix(in srgb,var(--nc-yellow) 18%,transparent);box-shadow:inset 2px 0 0 var(--nc-yellow)}
.fe-pv-box .d-img{height:calc(var(--h) * 1%);opacity:.55}
.fe-pv-box :is(.d-code,.d-fm){display:flex;flex-direction:column;gap:var(--sp-1);padding:var(--sp-2);background:rgb(var(--ink) / .1)}
.fe-pv-box .d-fm{box-shadow:inset 2px 0 0 var(--dm)}
.fe-pv-box .d-cols{display:flex;gap:var(--sp-2);height:var(--sp-9)}
.d-cols>.d-img{flex:none;width:36%;height:auto}
.d-cols>i:last-child{flex:1;display:flex;flex-direction:column;gap:var(--sp-1)}
.fe-pv-box .d-table{display:grid;grid-template-columns:2fr 1fr 1fr;gap:calc(var(--sp-1) / 2);overflow:hidden;background:rgb(var(--ink) / .14)}
.fe-pv-box .d-table.c4{grid-template-columns:2fr 1fr 1fr 1fr}
.d-table b{height:var(--sp-3);border-radius:0;background:var(--glass)}
.d-table b:nth-child(-n+3),.d-table.c4 b:nth-child(4){background:color-mix(in srgb,var(--tx) 14%,var(--glass))}
.fe-pv-box .fe-pv-toc{flex:none;width:18%;display:flex;flex-direction:column;gap:var(--sp-2);padding-top:var(--sp-1)}
.fe-pv-toc i{height:var(--sp-1);background:var(--tx);opacity:.22}
.fe-pv-toc i:first-child{background:var(--ac);opacity:.65}
.fe-pv-box .fe-pv-page[data-toc="false"] .fe-pv-toc{display:none}
/* Code: a gutter, coloured tokens, and one long line that wraps or runs off as Wrap lines says. */
.fe-pv-box .fe-pv-code{flex:1;min-height:0;display:flex;flex-direction:column;gap:var(--sp-3);overflow:hidden}
.fe-pv-box .c-r{flex:none;display:flex;align-items:center;gap:var(--sp-1);min-height:var(--sp-1)}
.fe-pv-code[data-wrap="true"] .c-r{flex-wrap:wrap;row-gap:var(--sp-3);padding-left:calc(var(--sp-3) + var(--sp-1))}
.fe-pv-code[data-wrap="true"] .c-r u{margin-left:calc(-1 * (var(--sp-3) + var(--sp-1)))}
.c-r u{flex:none;width:var(--sp-3);height:var(--sp-2);background:var(--dm);opacity:.4}
.c-r b{flex:none;width:calc(var(--w) * 1%);height:var(--sp-2)}
.t-k{background:var(--nc-purple)}.t-f{background:var(--nc-blue)}.t-s{background:var(--nc-green)}.t-n{background:var(--nc-orange)}
.t-v{background:var(--tx);opacity:.5}.t-p,.t-c{background:var(--dm);opacity:.45}
/* A decision page: its progress, then cards of a question with options or pictures, sized by the page's Pictures, Crop and Text. */
.fe-pv-box .fe-pv-dp{flex:1;min-height:0;display:flex;flex-direction:column;gap:var(--sp-2);overflow:hidden}
.fe-pv-box .dp-head{flex:none;display:flex;align-items:center;gap:var(--sp-1)}
.dp-head b{flex:1;height:var(--sp-1);background:linear-gradient(90deg,var(--ac) 40%,rgb(var(--ink) / .14) 40%)}
.dp-head s{width:var(--sp-4);height:var(--sp-3);border-radius:var(--r-full);background:var(--tx);opacity:.12}
.fe-pv-box .dp-card{flex:none;display:flex;flex-direction:column;gap:calc(var(--dtx) * var(--sp-2));padding:var(--sp-2);border-radius:var(--r-sm);background:var(--raise);box-shadow:var(--lift)}
.fe-pv-box .dp-top{display:flex;align-items:center;gap:var(--sp-1)}
.fe-pv-box .dp-top u{display:flex;gap:calc(var(--sp-1) / 2)}
.dp-top u b{width:var(--sp-1);height:calc(var(--dtx) * var(--sp-2));background:var(--dm);opacity:.6}
.dp-top .dp-q{width:calc(var(--w) * 100%);height:calc(var(--dtx) * var(--sp-3));background:var(--tx);opacity:.62}
.dp-top .dp-agree{flex:none;margin-left:auto;width:var(--sp-5);height:var(--sp-3);border-radius:var(--r-full);background:var(--ac);opacity:.7}
.fe-pv-dp .d-p{height:calc(var(--dtx) * var(--sp-2))}
.fe-pv-box .dp-opts{display:flex;flex-direction:column;gap:var(--sp-1)}
.fe-pv-box .dp-opt{display:flex;align-items:center;gap:var(--sp-1);padding:var(--sp-1);box-shadow:inset 0 0 0 1px rgb(var(--ink) / .12)}
.dp-opt>b,.dp-lab>b{flex:none;width:var(--sp-2);height:var(--sp-2);border-radius:50%;box-shadow:inset 0 0 0 1px var(--tx);opacity:.5}
.dp-opt.on{background:color-mix(in srgb,var(--ac) 14%,transparent)}
.dp-opt.on>b,.dp-pic.on .dp-lab>b{background:var(--ac);box-shadow:none;opacity:1}
.fe-pv-box .dp-rec{flex:none;margin-left:auto;width:var(--sp-5);height:var(--sp-2);border-radius:var(--r-full);background:var(--nc-green);opacity:.6}
.fe-pv-box .dp-pics{display:flex;gap:var(--sp-2);overflow:hidden}
.fe-pv-box .dp-pic{flex:none;width:min(100%,calc(var(--pic) * 30%));display:flex;flex-direction:column;gap:var(--sp-1);padding:var(--sp-1)}
.fe-pv-box .dp-pic.wide{width:min(100%,calc(var(--pic) * 72%))}
.dp-pic.on{box-shadow:0 0 0 2px var(--ac)}
.fe-pv-box .dp-shot{position:relative;aspect-ratio:1.6}
.fe-pv-dp[data-crop] .dp-shot{aspect-ratio:var(--crop)}
.fe-pv-box .dp-lab,.fe-pv-box .dp-key{display:flex;align-items:center;gap:var(--sp-1)}
.fe-pv-box .dp-mark{position:absolute;left:calc(var(--x) * 100%);top:calc(var(--y) * 100%);width:calc(var(--mw) * 100%);height:calc(var(--mh) * 100%);box-shadow:inset 0 0 0 1px var(--nc-orange)}
.dp-mark b,.dp-key b{flex:none;width:var(--sp-2);height:var(--sp-2);background:var(--nc-orange)}
.fe-pv-dp .dp-cap{width:calc(var(--w) * 100%);height:calc(var(--dtx) * var(--sp-2));background:var(--tx);opacity:.55}
.fe-pv-box .dp-note{height:var(--sp-5);box-shadow:inset 0 0 0 1px rgb(var(--ink) / .14)}
.fe-pv-next{position:absolute;right:0;bottom:var(--sp-1);z-index:1}
#fe-set-pv[data-folded] .fe-pv-next{display:none}
.fe-dlg-ph{position:sticky;top:0;z-index:3;margin:0 -24px;padding:22px 96px 18px var(--sp-8)}
`;var ul=`/* Rows sliding under the page's name go behind frost, which comes in with the scroll: at rest there is no band. */
.fe-dlg-ph::before{content:'';position:absolute;inset:0;z-index:-1;background:color-mix(in srgb,var(--lit) 88%,transparent);backdrop-filter:blur(22px);mask-image:linear-gradient(black 78%,transparent);
  animation:fe-fade linear both;animation-timeline:scroll(nearest);animation-range:0 48px}
.fe-dlg-pane .fe-md{max-width:none;padding:0}
.fe-dlg-pane .fe-md h2{font-size:1.15em;border:0;padding:0}
.fe-dlg-pane .fe-md>:first-child{margin-top:0;padding-right:36px}

.fe-st-input{width:100%}
.fe-st-plan{display:flex;align-items:center;gap:var(--sp-5);flex-wrap:wrap;margin:var(--sp-3) var(--sp-5)}
.fe-st-plan[hidden]{display:none}
.fe-st-plan-acts{display:inline-flex;gap:var(--sp-3);margin-left:auto}

.fe-st-ai-head{display:flex;align-items:center;gap:var(--sp-4);margin-bottom:var(--sp-4)}
.fe-st-ai-blink{position:relative;display:inline-flex;width:9px;height:9px;flex-shrink:0}
.fe-st-ai-blink .dot{width:9px;height:9px;border-radius:50%;background:var(--dm);z-index:1}
.fe-st-ai-blink::after{content:'';position:absolute;inset:0;border-radius:50%;background:inherit}
.fe-st-ai-head.ready .dot{background:var(--green)}
.fe-st-ai-head.cold .dot{background:var(--gold)}
/* Pulsing halo only when the model is actually resident (ready). */
.fe-st-ai-head.ready .fe-st-ai-blink::after{background:var(--green);animation:fe-blink var(--t-pulse) ease-out infinite}
.fe-st-ai-head.cold .fe-st-ai-blink::after{background:var(--gold);animation:fe-blink calc(var(--t-pulse) * 1.5) ease-out infinite}
@keyframes fe-blink{0%{transform:scale(1);opacity:.55}70%,100%{transform:scale(2.6);opacity:0}}
.fe-st-ai-state{font-size:var(--fs-md);font-weight:600;color:var(--tx)}
.fe-st-ai-grid{display:grid;grid-template-columns:auto 1fr;gap:var(--sp-2) var(--sp-5);font-size:var(--fs-md)}
.fe-st-ai-grid .k{color:var(--dm)}
.fe-st-ai-grid .v{color:var(--tx);font-family:var(--mono);font-size:var(--fs-sm);
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-st-ai-grid .v.warm-yes{color:var(--green)}
.fe-st-ai-grid .v.warm-no{color:var(--gold)}
.fe-st-ai-hint{font-size:var(--fs-sm);color:var(--dm);margin-top:var(--sp-4);line-height:1.5}
#fe-qlook{position:fixed;inset:0;z-index:var(--z-overlay);display:flex;align-items:center;justify-content:center}
#fe-ql-dialog{container:ql / inline-size;position:relative;z-index:1;width:min(1100px,calc(100vw - 64px));height:min(84vh,1000px);max-width:calc(100vw - 16px);max-height:calc(100vh - 16px)}
#fe-ql-rz{position:absolute;right:0;bottom:0;width:16px;height:16px;z-index:2}
#fe-ql-rz-side{display:none;position:absolute;left:-3px;top:0;width:8px;height:100%;z-index:2}
#fe-qlook.side #fe-ql-bg,#fe-qlook.side #fe-ql-rz,#fe-qlook.side #fe-ql-size{display:none}
#fe-qlook.side #fe-ql-rz-side{display:block}
#fe-qlook.side #fe-ql-dialog{width:100%;height:100%;max-width:none;max-height:none}
#fe-tabbar{display:flex;flex-shrink:0;height:var(--head-h);min-height:0;border:0;background:none;align-items:center}
/* The strip takes only the room its tabs need, so + and the path button sit
   right after the last tab; past the bar's width the tabs scroll and the
   buttons stay in view. */
#fe-tabs{display:flex;gap:var(--sp-2);flex:0 1 auto;min-width:0;overflow-x:auto;scrollbar-width:none;align-items:center;padding:var(--sp-1) var(--sp-2);background:none}
#fe-tabs-end{display:flex;align-items:center;gap:var(--sp-2);flex:none;padding:0 var(--sp-2)}
#fe-goto{position:fixed;width:min(460px,calc(100vw - 16px));padding:var(--sp-4);border-radius:var(--pop-r);
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur)}
#fe-goto input{width:100%}

.fe-goto-msg{margin:var(--sp-3) var(--sp-1) 0;font-size:var(--fs-sm);color:var(--dm)}
#fe-tabs::-webkit-scrollbar{display:none}
/* The list of every tab: icon, name, and the digit that jumps to it. */
.fe-tab-menu .fe-ctx-item span:not(.fe-ctx-key){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-recent-menu{min-width:320px;max-width:calc(100vw - var(--sp-9))}
.fe-recent-menu .fe-rm-name{flex:none;max-width:60%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tx)}
.fe-recent-menu .fe-rm-dir{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dm);font-size:var(--fs-sm)}
.fe-recent-menu .fe-rm-ago{flex:none;font-size:var(--fs-xs);color:var(--dm)}
.fe-rm-none{padding:var(--sp-3) var(--row-px);color:var(--dm)}
.fe-tab-menu kbd{font:500 var(--fs-xs) var(--mono);color:var(--dm);padding-left:var(--sp-5)}
/* A pinned tab is its icon, kept at the left edge while the strip scrolls; strip.ts sets its left. */
.fe-tab.pinned,.fe-tab.pinned.on{justify-content:center;padding:var(--sp-2) var(--sp-3);min-width:var(--ctl-md);flex:none;position:sticky;z-index:1}
/* A tab sliding under the pinned ones fades out before it reaches them; strip.ts says how much of it is under. */
.fe-tab.under{mask-image:linear-gradient(90deg,transparent var(--under),black calc(var(--under) + var(--sp-8)))}
.fe-tab.pinned .fe-tab-lbl,.fe-tab.pinned .fe-tab-more{display:none}
/* Home sits before the tabs as a bare icon. It never looks selected: being on
   Home is what having no tab open looks like. */
#fe-tab-home{flex:none;display:flex;align-items:center;justify-content:center;width:var(--ctl-md);height:var(--ctl-md);margin:0 0 0 var(--sp-2);position:relative;color:var(--mt);text-decoration:none;transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease);border-radius:var(--r-sm);margin-top:0}
#fe-tab-home:hover{background:var(--s3);color:var(--tx)}
#fe-tab-home:focus-visible{outline:2px solid var(--mt);outline-offset:-2px}
#fe-tab-home[hidden]{display:none}
#fe-tab-home::after{content:'';position:absolute;top:var(--sp-2);bottom:var(--sp-2);right:calc(var(--sp-2) * -1);border-right:1px solid var(--bd2);display:none}
#fe-tabs.is-empty{padding-top:var(--sp-2)}
.fe-tab{display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-2) var(--sp-4) var(--sp-2) var(--sp-4);height:var(--ctl-md);box-sizing:border-box;font-size:var(--fs-md);color:var(--mt);text-decoration:none;white-space:nowrap;max-width:200px;min-width:112px;flex:0 1 auto;position:relative;border:0;background:none;top:0;border-bottom:1px solid transparent;border-radius:var(--r-sm);transition:background-color var(--t-fast) var(--ease),color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease),transform var(--t-fast) var(--ease),opacity var(--t-fast) var(--ease)}
.fe-tab:hover{color:var(--tx);background:var(--hover)}
.fe-tab.temp{border:0;background:none;top:0;border-bottom:1px solid transparent;border-radius:var(--r-sm)}
.fe-tab.temp.on{color:var(--tx);border-color:transparent;background:var(--raise);box-shadow:var(--lift)}
.fe-tab.hl{color:var(--tx);background:var(--hover);box-shadow:inset 0 0 0 1px var(--ac)}
/* A tab being dragged follows the pointer, so it takes no easing of its own; the others still slide aside. */
.fe-tab.drag{z-index:3;transition:none;color:var(--tx);background:var(--raise);box-shadow:var(--pop-sh)}
#fe-tabs.dragging{cursor:grabbing}
.fe-tab-lbl{display:flex;overflow:hidden;min-width:0}
.fe-tab-head{overflow:hidden;white-space:pre;min-width:0}
.fe-tab-tail{white-space:nowrap;flex-shrink:0}

.fe-tab:hover .fe-tab-x,.fe-tab.on .fe-tab-x,.fe-tab:hover .fe-tab-more{opacity:1}

/* A tab you are not on gives its name the whole width: its menu and close
   buttons float over the end of the name, and only while it is hovered. */
.fe-tab:not(.on) .fe-tab-x,.fe-tab:not(.on) .fe-tab-more{position:absolute;top:50%;margin-top:calc(var(--btn-h) / -2);background:var(--s3)}
.fe-tab:not(.on) .fe-tab-x:hover,.fe-tab:not(.on) .fe-tab-more:hover{background:var(--bd2)}
.fe-tab:not(.on) .fe-tab-x{right:6px}
.fe-tab:not(.on) .fe-tab-more{right:26px}
.fe-tab:not(.on):not(:hover):not(:focus-within) .fe-tab-x,.fe-tab:not(.on):not(:hover):not(:focus-within) .fe-tab-more{visibility:hidden}

.fe-tab-ico{display:flex;flex-shrink:0;position:relative}
.fe-tab.pinned .fe-tab-ico::after{content:'';position:absolute;top:-3px;right:-3px;width:5px;height:5px;border-radius:50%;background:var(--ac)}
.fe-tab-menu{position:fixed}
/* Buttons that do not fit wrap to a second row; clipping would hide Find, Contents and Comments. */
#fe-fp-bar{flex-shrink:0;flex-wrap:wrap;border:0;background:none;min-height:var(--head-h);padding-inline:var(--sp-4)}
/* Contents and Comments float over the page as a translucent card, shown and
   hidden by the two buttons right of find. The page keeps its width under it. */
#fe-fp{display:flex;flex:1;min-height:0;position:relative;overflow:clip}
/* While editing it hangs below the editor's bar (--ed-bar, its height), wherever it was put, so Done is never under it. */
#fe-toc-rail{position:absolute;top:12px;right:8px;z-index:4;width:240px;margin-top:var(--ed-bar,0px);max-height:calc(100% - 24px - var(--ed-bar,0px));display:flex;flex-direction:column;min-height:0;
  transition:width var(--t-base) var(--ease),border-radius var(--t-base) var(--ease)}
#fe-toc-rail[hidden]{display:none}
#fe-toc-rail.peek{box-shadow:var(--pop-sh)}
/* Where it hangs by default it points at the button that opened it; --point is how far that is from its right edge. */
#fe-toc-rail[data-point]::before{content:"";position:absolute;top:-8px;right:calc(var(--point) - 8px);width:16px;aspect-ratio:1;rotate:45deg;
  background:var(--pop-bg);border:1px solid color-mix(in srgb,var(--tx) 22%,var(--pop-bg));border-top-left-radius:3px;clip-path:polygon(0 0,100% 0,0 100%)}
.fe-toc-head{display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-4) var(--sp-4) var(--sp-3) var(--sp-6);flex:none;cursor:grab}
#fe-toc{flex:1;min-height:0;overflow-y:auto;padding:var(--sp-1) 0 var(--sp-6)}
#fe-toc a.fe-toc-h1{font-size:var(--fs-lg);font-weight:600;color:var(--tx)}
#fe-toc a.fe-toc-h2{font-size:var(--fs-md);padding-left:22px}
#fe-toc a.fe-toc-h3{font-size:var(--fs-md);padding-left:34px}
#fe-toc a.fe-toc-h4{font-size:var(--fs-md);padding-left:46px;color:var(--dm)}
/* The rail's two tabs, Contents and Comments. Comments needs more room, so
   the rail widens while it shows (file-page.ts docks it only where it fits). */
.fe-rail-title{flex:1}
.fe-rail-ico{display:inline-flex;color:var(--mt)}
.fe-rail-ico svg{width:14px;height:14px}
.fe-rt{border:0;background:none;padding:var(--sp-2) var(--sp-4);border-radius:var(--r-full);font-size:var(--fs-md);font-weight:500;
  color:var(--mt);cursor:pointer;display:inline-flex;align-items:center;gap:var(--sp-3);white-space:nowrap}
.fe-rt svg{width:13px;height:13px;opacity:.85}
.fe-rt:hover{color:var(--tx);background:var(--hover)}
.fe-rt.on{color:var(--tx);background:var(--on)}
.fe-rt[hidden]{display:none}
#fe-toc-rail[data-tab="cm"]{width:320px}
/* The card moves by its header and resizes from its lower-left corner (rail-box.ts). */
#fe-toc-rail[data-moving]{transition:none;box-shadow:var(--pop-sh);cursor:grabbing}
.fe-resizing #fe-toc-rail{transition:none}
.fe-rail-rz{position:absolute;left:0;bottom:0;width:14px;aspect-ratio:1;z-index:1;transform:scaleX(-1)}
.fe-rail-rz.rz[data-axis="xy"]{cursor:nesw-resize}
/* Comments open beside the editor: the text and rendered sides make room rather than sit under the card. */
#fe-fp:has(#fe-toc-rail[data-tab="cm"]:not([hidden])) #fe-fe-stage{margin-right:336px}
/* The pane buttons right of find: icons only, the comment count as a small badge. */
.fe-fp-panes{display:inline-flex;gap:var(--sp-2);flex:none}
/* Find, Contents and Comments: one group at the right, kept whole when the bar runs out of room. */
.fe-bar-end{display:flex;align-items:center;gap:var(--sp-2);margin-left:auto;min-width:0}
#fe-fp-bar .fe-fp-panes button[hidden]{display:none}
:is(#fe-fp-cm,#fe-ql-cm){position:relative}
:is(#fe-fp-cm-n,.fe-cm-btn-n):empty{display:none}
:is(.fe-cm-btn-n,#fe-fp-cm-n){position:absolute;top:-3px;right:-4px;min-width:14px;padding:0 var(--sp-2);border-radius:var(--r-full);background:var(--ac);color:var(--tx-on-ac);font-size:var(--fs-xs);line-height:14px;text-align:center}
`;var vl=`/* Comment threads: a quote, then each comment with who and when, then chips. */
:is(#fe-cm,.fe-cm-host){flex:1;min-height:0;display:flex;flex-direction:column;position:relative}
.fe-cm-top{flex:none;display:flex;align-items:center;gap:var(--sp-2);padding:0 var(--sp-4) var(--sp-4)}
.fe-cm-list{flex:1;min-height:0;overflow-y:auto;padding:var(--sp-1) var(--sp-4) var(--sp-5)}
#fe-cm[hidden]{display:none}
.fe-cm-filters{flex:1;display:flex;gap:var(--sp-1);padding:var(--sp-1);border-radius:10px;border:0;background:var(--well)}
.fe-cm-filters button{flex:1;border:0;background:none;border-radius:var(--row-r);padding:var(--sp-2) var(--sp-2);font-size:var(--fs-sm);color:var(--mt);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:var(--sp-2);white-space:nowrap}
.fe-cm-filters button svg{width:11px;height:11px;opacity:.75}
.fe-cm-fn{color:var(--dm)}
.fe-cm-ib{flex:none}

.fe-cm-filters button.on{color:var(--tx);background:var(--raise);box-shadow:var(--lift)}
.fe-cm-group{gap:var(--sp-3);margin:var(--sp-5) var(--sp-1) var(--sp-3);cursor:default}
.fe-cm-group span{font-weight:500;letter-spacing:0}
details.fe-cm-done > summary{cursor:pointer;list-style:none}
details.fe-cm-done > summary::-webkit-details-marker{display:none}
.fe-cm-th{position:relative;margin:0 0 var(--sp-4);padding:var(--sp-4) var(--sp-5);cursor:pointer;
  transition:border-color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease)}
.fe-cm-th:hover{border-color:var(--bd2)}
.fe-cm-th.on{border-color:color-mix(in srgb,var(--ac) 60%,var(--bd));box-shadow:0 0 0 3px color-mix(in srgb,var(--ac) 14%,transparent)}
.fe-cm-th:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
.fe-cm-status{display:inline-flex;flex:none}
.fe-cm-status svg{width:15px;aspect-ratio:1}
.fe-cm-status[data-state="open"]{color:var(--tone-warn)}
.fe-cm-status[data-state="done"]{color:var(--tone-ok)}
.fe-cm-th > .fe-cm-status{position:absolute;top:var(--sp-4);right:var(--sp-4)}
.fe-cm-th:has(> .fe-cm-status) > .fe-cm-q{padding-right:var(--sp-7)}
.fe-cm-q{margin:0 0 var(--sp-4);padding:0 0 0 var(--sp-4);border-left:2px solid color-mix(in srgb,var(--ac) 55%,transparent);font-size:var(--fs-sm);line-height:1.45;color:var(--mt);
  display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.fe-cm-state{display:flex;align-items:center;gap:var(--sp-2);margin:-2px 0 var(--sp-4);font-size:var(--fs-xs);color:color-mix(in srgb,var(--nc-orange) 75%,var(--mt));cursor:default}
.fe-cm-state svg{width:12px;height:12px;flex:none}
.fe-cm-c + .fe-cm-c{margin-top:var(--sp-4);padding-top:var(--sp-4);border-top:1px solid color-mix(in srgb,var(--bd) 70%,transparent)}
.fe-cm-who{display:flex;align-items:center;gap:var(--sp-3);margin-bottom:var(--sp-2)}
.fe-cm-who b{display:inline-flex;align-items:center;gap:var(--sp-2);font-size:var(--fs-md);font-weight:600;color:var(--tx)}
.fe-cm-who b.agent{color:var(--nc-purple)}
.fe-cm-who b svg{width:12px;height:12px}
.fe-cm-who time{font-size:var(--fs-sm);color:var(--dm)}
.fe-cm-tx{font-size:var(--fs-md);line-height:1.5;color:var(--tx);overflow-wrap:anywhere}
.fe-cm-tx code{font-size:.92em}
.fe-cm-tx p{margin:0}
.fe-cm-tx p + p,.fe-cm-tx ul + p,.fe-cm-tx p + ul{margin-top:.45em}
.fe-cm-tx ul{margin:.15em 0;padding-left:1.15em}
.fe-cm-own{margin-left:auto;display:inline-flex;opacity:0;transition:opacity var(--t-fast) var(--ease)}
.fe-cm-c:hover .fe-cm-own,.fe-cm-own:focus-within{opacity:1}

.fe-cm-c.gone .fe-cm-tx{color:var(--dm)}
.fe-cm-sug{margin-top:var(--sp-3);font-size:var(--fs-sm);color:var(--mt)}
.fe-cm-diff{display:flex;flex-wrap:wrap;gap:var(--sp-2);padding:var(--sp-3) var(--sp-4);border-radius:var(--row-r);background:var(--shade);line-height:1.5;overflow-wrap:anywhere}
.fe-cm-diff del{background:color-mix(in srgb,var(--nc-red) 14%,transparent);color:var(--mt);padding:0 var(--sp-2);border-radius:3px}
.fe-cm-sug ins{text-decoration:none;background:color-mix(in srgb,var(--nc-green) 18%,transparent);padding:0 var(--sp-2);border-radius:3px;color:var(--tx)}
.fe-cm-sug .fe-cm-tools{margin-top:var(--sp-3)}
.fe-cm-sug-state{display:inline-flex;align-items:center;gap:var(--sp-2);margin-top:var(--sp-2);font-size:var(--fs-xs);color:var(--dm)}
.fe-cm-sug-state svg{width:12px;height:12px}
.fe-cm-sug.rejected .fe-cm-diff{opacity:.6}
.fe-cm-sug-msg{display:flex;gap:var(--sp-3);align-items:flex-start;margin:var(--sp-3) 0 0;font-size:var(--fs-sm);color:color-mix(in srgb,var(--nc-orange) 75%,var(--mt));line-height:1.4}
.fe-cm-sug-msg svg{flex:none;width:13px;height:13px;margin-top:var(--sp-1)}
.fe-cm-chips{display:flex;flex-wrap:wrap;gap:var(--sp-2);margin-top:var(--sp-4)}
.fe-cm-note{margin:0 var(--sp-1) var(--sp-4);font-size:var(--fs-sm);color:var(--dm);line-height:1.4}
/* The words the open comment sits on, and the way to change them. */
.fe-cm-on{display:flex;align-items:flex-start;gap:var(--sp-2);margin-bottom:var(--sp-4)}
.fe-cm-on>.fe-cm-q{flex:1;min-width:0;margin:0}
.fe-cm-on>.btn{flex:none;margin:-3px -4px 0 0}
.fe-cm-th.picking .fe-cm-on{outline:1.5px dashed color-mix(in srgb,var(--ac) 70%,transparent);outline-offset:4px;border-radius:var(--r-xs)}
.fe-cm-spots{display:inline-flex;align-items:center;gap:var(--sp-1);margin-left:auto}
.fe-cm-pick{position:fixed;z-index:var(--z-panel);display:flex;align-items:center;gap:var(--sp-4);height:var(--ctl-lg);padding:0 var(--sp-2) 0 var(--sp-5);border-radius:var(--r-full);color:var(--tx);font-size:var(--fs-md);
  background:var(--pop-bg);border:1px solid color-mix(in srgb,var(--ac) 55%,var(--pop-bd));box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur)}
.fe-cm-pick[hidden]{display:none}
.fe-cm-pick>svg{width:14px;height:14px;color:var(--ac)}
#fe-page.fe-cm-picking{cursor:text}
/* Writing: the composer card, the reply box on the open thread, its tools. */
.fe-cm-new{cursor:default}
.fe-cm-box{margin-top:var(--sp-4)}
.fe-cm-new .fe-cm-box{margin-top:0}
.fe-cm-box textarea{display:block;width:100%}

.fe-cm-ac{position:absolute;z-index:var(--z-step);max-width:calc(100% - 20px);box-sizing:border-box;padding:var(--sp-2);border-radius:10px;
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur)}
.fe-cm-ac[hidden]{display:none}
.fe-cm-ac > div{padding:var(--sp-2) var(--sp-4);border-radius:var(--r-sm);font-size:var(--fs-md);color:var(--tx);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fe-cm-ac > div span{color:var(--dm);font-size:var(--fs-sm);margin-left:var(--sp-2)}
.fe-cm-ac > div:hover{background:var(--hover)}
.fe-cm-ac > div.on{background:var(--on)}
.fe-cm-tools{flex-wrap:wrap;margin-top:var(--sp-3)}
.fe-cm-th > .fe-cm-tools{flex-wrap:nowrap}
.fe-cm-th > .fe-cm-tools .fe-cm-date{min-width:0;flex:0 1 auto}
.fe-cm-grp{display:inline-flex;flex:none;gap:1px;padding:1px;border:1px solid var(--bd);border-radius:var(--r-full);background:color-mix(in srgb,var(--ac) 9%,var(--s1))}
.fe-cm-grp .btn{border-radius:var(--r-full);border-color:transparent;background:transparent}
.fe-cm-grp .btn:hover{background:color-mix(in srgb,var(--ac) 14%,transparent)}
.fe-cm-grow{flex:1}
.fe-cm-date{width:auto;color-scheme:light dark}
.fe-cm-x{margin:0 -3px 0 var(--sp-1)}

/* The floating Comment button above a selection on the page. */
#fe-cm-add{position:fixed;z-index:var(--z-panel);height:var(--ctl-md);padding:0 var(--sp-4);border-radius:var(--r-full);color:var(--tx);
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur)}
#fe-cm-add:hover{color:var(--ac)}
#fe-cm-add[hidden]{display:none}
#fe-cm-add svg{width:13px;height:13px}
/* In the editor, a row where an open comment starts carries a mark in the gutter. */
.fe-fe-row.cm .fe-fe-ln{position:relative}
.fe-fe-row.cm .fe-fe-ln::before{content:'';position:absolute;left:6px;top:.55em;width:9px;height:8px;border-radius:3px 3px 3px 0;background:var(--ac);cursor:pointer}
/* In the text: commented words get a wash, the open thread a stronger one,
   and each block with comments a count in the right margin. */
::highlight(bfb-cm){background-color:color-mix(in srgb,var(--ac) 9%,transparent)}
/* Commented words under the pointer: the tint deepens smoothly and a dashed
   underline marks them as something to click (--cm-hov eases on #fe-page). */
@property --cm-hov{syntax:'<percentage>';inherits:true;initial-value:0%}
::highlight(bfb-cm-hover){background-color:color-mix(in srgb,var(--ac) calc(var(--cm-hov) * .17),transparent);text-decoration:underline dashed color-mix(in srgb,var(--ac) var(--cm-hov),transparent)}
::highlight(bfb-cm-done){text-decoration:underline dashed color-mix(in srgb,var(--mt) 55%,transparent);text-decoration-thickness:1px;text-underline-offset:3px}
::highlight(bfb-cm-on){background-color:color-mix(in srgb,var(--ac) 24%,transparent)}
#fe-page.fe-cm-pointing{cursor:pointer;--cm-hov:100%}
/* What a thread says, shown above its words after a few seconds of hover. */
.fe-cm-peek{position:fixed;top:0;left:0;z-index:var(--z-popover);width:max-content;max-width:320px;background:var(--s2);color:var(--tx);border:1px solid var(--bd);border-radius:var(--row-r);padding:var(--sp-3) var(--sp-4);font-size:var(--fs-md);line-height:1.4;cursor:pointer;animation:fe-fade var(--t-base) var(--ease);border-color:transparent;box-shadow:var(--pop-sh)}
.fe-cm-peek[hidden]{display:none}
.fe-cm-peek:hover{border-color:var(--bd2)}
.fe-cm-peek-tx{white-space:pre-line;margin-top:var(--sp-1)}
.fe-cm-peek-more{margin-top:var(--sp-2);color:var(--mt);font-size:var(--fs-sm)}
.fe-md [data-cm]{position:relative}
.fe-md [data-cm]::after{content:attr(data-cm);position:absolute;top:2px;right:-30px;min-width:20px;height:var(--ctl-xs);padding:0 var(--sp-2);border-radius:9px 9px 9px 2px;
  background:color-mix(in srgb,var(--ac) 22%,var(--card));color:var(--tx);font-size:var(--fs-xs);font-weight:600;line-height:18px;text-align:center;cursor:pointer}
/* In Raw a commented line's number is its mark, and a click on it opens the thread. */
.fe-cl[data-cm]>.fe-cl-n{box-shadow:inset 2px 0 0 var(--ac),inset 0 0 0 99px color-mix(in srgb,var(--ac) 22%,transparent);color:var(--tx);font-weight:600;cursor:pointer}
`;var bl=`/* Find in file, at the right end of the file bar. */
#fe-ff{display:inline-flex;align-items:center;gap:var(--sp-2);height:var(--ctl-md);padding:0 var(--sp-2) 0 var(--sp-4);border:1px solid var(--bd);border-radius:var(--row-r);
  background:color-mix(in srgb,var(--tx) 3%,var(--card));color:var(--dm);transition:border-color var(--t-fast) var(--ease),background var(--t-fast) var(--ease);border-color:transparent;background-color:var(--field);box-shadow:var(--field-sh)}
#fe-ff:focus-within{box-shadow:var(--ring)}
#fe-ff[hidden]{display:none}
#fe-ff-q{flex:0 1 150px;width:150px;min-width:0;border:0;outline:0;background:none;color:var(--tx);font:inherit;font-size:var(--fs-md)}
#fe-ff-n{flex:none;width:7.5ch;text-align:right;font-size:var(--fs-sm);color:var(--dm);white-space:nowrap;font-variant-numeric:tabular-nums}
#fe-ff-n.none{color:var(--mt);font-style:italic}
#fe-ff-n.part{text-decoration:underline dotted;text-underline-offset:3px;cursor:help}
mark.fe-ff-hit{background:color-mix(in srgb,var(--gold) 35%,transparent);color:inherit;border-radius:2px}
mark.fe-ff-hit.on{background:var(--gold);color:var(--tx-on-gold)}
#fe-page{flex:1;min-width:0;overflow:auto;font-size:var(--fs-md);transition:--cm-hov var(--t-base) var(--ease)}
#fe-page .fe-md{overflow-wrap:break-word;max-width:none;margin:0;padding:40px 48px max(96px,22vh);font-size:var(--fs-xl);line-height:var(--rd-lh,1.65)}
#fe.fe-column-xl #fe-page .fe-md{max-width:150ch;margin:0 auto}
#fe.fe-column-lg #fe-page .fe-md{max-width:130ch;margin:0 auto}
#fe.fe-column-md #fe-page .fe-md{max-width:80ch;margin:0 auto}
#fe-page .fe-md blockquote > .fe-md{padding:0;margin:0;max-width:none}
.fe-md-alert{--al:#4493f8;border-left:0;border-radius:var(--r-md);padding:.8em 1.1em;background:color-mix(in srgb,var(--al) 11%,transparent)}
.fe-md-alert>.fe-md-alert-title{font-weight:600;color:var(--al);margin:0 0 var(--sp-2)}
.fe-md-alert-tip{--al:#3fb950}.fe-md-alert-important{--al:#ab7df8}.fe-md-alert-warning{--al:#d29922}.fe-md-alert-caution{--al:#f85149}
#fe[data-theme="light"] .fe-md-alert{--al:#0969da}
#fe[data-theme="light"] .fe-md-alert-tip{--al:#1a7f37}#fe[data-theme="light"] .fe-md-alert-important{--al:#8250df}
#fe[data-theme="light"] .fe-md-alert-warning{--al:#9a6700}#fe[data-theme="light"] .fe-md-alert-caution{--al:#d1242f}
.fe-md-footnotes{border-top:1px solid var(--bd);margin-top:2em;padding-top:.8em;font-size:.88em;color:var(--mt)}
.fe-md-fnref a,.fe-md-fnback{text-decoration:none}
#fe-page .fe-md code,#fe-page .fe-md-pre,#fe-ql-body .fe-md code,#fe-ql-body .fe-md-pre,#fe-page .fe-code,#fe-ql-body .fe-code{font-size:calc(var(--rd-code,var(--fs-lg)) * var(--ui-text-scale,1))}
#fe-fp-column:hover{border-color:var(--ac);color:var(--ac)}
.fe-crumb-file{color:var(--tx);font-weight:500}
/* A text match sits on its own line under the title, inside the link, so the title keeps its width and the whole row opens the note. */
#fe-nt-list .fe-si-link:has(.fe-nt-hit){flex-wrap:wrap;row-gap:var(--sp-1)}
#fe-nt-list .fe-nt-hit{flex:1 0 100%;min-width:0;padding:0 0 var(--sp-1) var(--sp-8);font-size:var(--fs-sm);color:var(--dm);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* Editing in place: coloured, numbered source in the reading column. The
   painted copy (#fe-fe-paint) and the textarea share font, padding and
   wrapping exactly, so the caret sits over its own text. */
#fe-fe{flex:1;min-width:0;display:flex;flex-direction:column;min-height:0;position:relative}
#fe-fe-banner{position:absolute;top:0;left:0;right:0;z-index:var(--z-sticky);border-bottom:1px solid var(--bd);background:var(--s1);transition:background var(--t-flash) var(--ease)}
#fe-fe-banner.flash{background:var(--on)}
/* The lines that differ between the file on disk and the text being edited. */
#fe-fe-diff{flex:none;max-height:40%;overflow:auto;border-bottom:1px solid var(--bd);background:var(--s1);padding:var(--sp-3) var(--sp-5);font-family:var(--mono);font-size:var(--fs-sm);line-height:1.5}
#fe-fe-diff[hidden]{display:none}
.fe-fe-dhead{display:flex;gap:var(--sp-5);padding-bottom:var(--sp-2);color:var(--dm);font-family:var(--font-text)}
.fe-fe-dhead [data-k="gone"],.fe-fe-dl[data-k="gone"] .fe-fe-dm{color:var(--tone-danger)}
.fe-fe-dhead [data-k="new"],.fe-fe-dl[data-k="new"] .fe-fe-dm{color:var(--tone-ok)}
.fe-fe-dl{display:grid;grid-template-columns:var(--sp-6) minmax(0,1fr);white-space:pre-wrap;overflow-wrap:anywhere;color:var(--dm)}
.fe-fe-dl[data-k="gone"]{color:var(--tx);background:color-mix(in srgb,var(--tone-danger) 12%,transparent)}
.fe-fe-dl[data-k="new"]{color:var(--tx);background:color-mix(in srgb,var(--tone-ok) 12%,transparent)}
.fe-fe-dgap{color:var(--dm);padding-left:var(--sp-6)}
#fe-fe-scroll{flex:1;min-height:0;overflow:auto;cursor:text}
#fe-fe-src{position:relative}
#fe-fe-src[hidden]{display:none}
#fe-fe-paint,#fe-fe-ta{margin:0;font-family:var(--mono);font-size:calc(var(--rd-code,var(--fs-lg)) * var(--ui-text-scale,1));line-height:1.7;
  white-space:pre-wrap;overflow-wrap:anywhere;tab-size:4;letter-spacing:0}
#fe-fe-paint{padding:0;color:var(--tx);pointer-events:none}
.fe-fe-row{display:grid;grid-template-columns:52px minmax(0,1fr)}
.fe-fe-ln{color:var(--dm);text-align:right;padding-right:var(--sp-6);user-select:none}
/* The caret's line, so every click shows where it landed. */
.fe-fe-row.cur{background:color-mix(in srgb,var(--ac) 8%,transparent);border-radius:3px}
.fe-fe-row.cur .fe-fe-ln{color:var(--tx)}
#fe-fe-ta{position:absolute;top:0;left:0;width:100%;padding:0 0 0 52px;border:0;outline:0;resize:none;overflow:hidden;
  background:transparent;color:transparent;caret-color:var(--ac)}
#fe-fe-ta::selection{background:color-mix(in srgb,var(--ac) 40%,transparent);color:transparent}
/* The Wrap button: long lines run on, and the column scrolls sideways to reach them. */
#fe[data-wrap="off"] #fe-fe-src{width:max-content;min-width:100%}
#fe[data-wrap="off"] :is(#fe-fe-paint,#fe-fe-ta){white-space:pre;overflow-wrap:normal}
#fe[data-wrap="off"] #fe-fe-paint{width:max-content;min-width:100%}
/* Large files: no wrapping, so every row is one line tall and only a window
   of rows is painted (#fe-fe-win, moved down to where the viewport is). */
.fe-fe-big #fe-fe-paint,.fe-fe-big #fe-fe-ta{white-space:pre;overflow-wrap:normal}
#fe-fe-win{will-change:transform}
#fe-fe-view{padding:0;max-width:none}
/* Rich: a block shows its Markdown where it sat, and the pointer says blocks can be clicked. */
[data-mode="rich"] #fe-fe-view [data-sl]{cursor:text;border-radius:6px;transition:box-shadow var(--t-fast,.12s) var(--ease,ease)}
[data-mode="rich"] #fe-fe-view [data-sl]:hover{box-shadow:0 0 0 6px var(--hover)}
.fe-fe-block{display:block;box-sizing:border-box;width:100%;margin:.5em 0;padding:8px 10px;border:1px solid color-mix(in srgb,var(--ac) 55%,var(--bd));border-radius:8px;
  background:color-mix(in srgb,var(--ac) 5%,transparent);color:inherit;font-family:var(--mono);font-size:calc(var(--rd-code,var(--fs-lg)) * var(--ui-text-scale,1));line-height:1.6;
  resize:none;overflow:hidden;outline:0;box-shadow:0 0 0 3px color-mix(in srgb,var(--ac) 16%,transparent);white-space:pre-wrap;tab-size:2}
/* An editor's bar: Done and the view where Edit and Raw stand while reading; what is saved at the far end, in one width, so nothing beside it moves. */
:is(.fe-ed-lead,.fe-ed-end){display:inline-flex;align-items:center;gap:var(--sp-4)}
.fe-ed-lead{margin-right:var(--sp-2)}
.fe-ed-end{margin-left:auto}
:is(#fe-fe-state,#fe-ed-state){display:inline-flex;align-items:center;justify-content:flex-end;gap:var(--sp-2);min-width:76px;font-size:var(--fs-md);color:var(--mt);white-space:nowrap;
  transition:color var(--t-fast) var(--ease)}
:is(#fe-fe-state,#fe-ed-state).saved{color:var(--green)}
:is(#fe-fe-state,#fe-ed-state).failed{color:var(--nc-red)}
:is(#fe-fe-state,#fe-ed-state).failed .fe-fe-dot{background:var(--nc-red)}
:is(#fe-fe-state,#fe-ed-state) svg{width:13px;height:13px}
.fe-fe-dot{width:6px;height:6px;border-radius:50%;background:var(--ac)}
#fe-allow{position:fixed;width:340px;padding:var(--sp-5)}
#fe-allow p{color:var(--mt);font-size:var(--fs-md);margin:var(--sp-3) 0 var(--sp-5);line-height:1.5}
#fe-allow code{font:var(--fs-md) var(--mono);background:var(--s2);padding:var(--sp-1) var(--sp-2);border-radius:var(--r-xs);overflow-wrap:anywhere}
.fe-allow-title{display:flex;align-items:center;gap:var(--sp-4);font-weight:600}
.fe-allow-acts{display:flex;gap:var(--sp-3);justify-content:flex-end}
#fe-allow.fe-allow-note{border-color:color-mix(in srgb,var(--nc-red) 50%,var(--bd2))}
#fe-fp-edit.busy{opacity:.6;cursor:progress}
/* The Keep card: a file's name, its Saved entry and, for a note, its pin and title. */
#fe-keep{position:fixed;width:min(320px,calc(100vw - 16px));padding:var(--sp-4);display:flex;flex-direction:column;gap:var(--sp-4);border-radius:var(--pop-r);color:var(--tx);
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur)}
#fe-keep.fe-rename{width:min(280px,calc(100vw - 16px))}
.fe-keep-f{display:flex;flex-direction:column;gap:var(--sp-2)}
.fe-keep-row{display:flex;gap:var(--sp-2);align-items:center}
.fe-keep-row input{flex:1;min-width:0}
.fe-keep-f input{width:100%}
.fe-keep-l{font-size:var(--fs-sm);color:var(--dm)}
.fe-keep-sec{display:flex;flex-direction:column;gap:var(--sp-3);padding-top:var(--sp-4);border-top:1px solid var(--bd)}
.fe-keep-h{display:flex;align-items:center;gap:var(--sp-3);font-size:var(--fs-md);color:var(--tx)}
.fe-keep-note{margin:0;font-size:var(--fs-sm);color:var(--dm);line-height:1.5}
.fe-keep-msg{margin:0;font-size:var(--fs-sm);color:var(--mt)}
.fe-keep-msg:empty{display:none}
#fe-fp-reload{animation:fe-fade-in var(--t-base) var(--ease);font-size:var(--fs-sm);color:var(--dm)}
#fe-ed-bar,#fe-fe-bar{flex-shrink:0;flex-wrap:wrap}
/* While a file is edited the editor's bar is the only one: it takes the file bar's own buttons, as icons. */
#fe.fe-file-editing :is(#fe-fp-bar,#fe-doc-tabs){display:none}
#fe-fe-bar > .btn[data-icon] > span{display:none}
/* The banner sits inside this, over the text, so it never covers the bar. */
#fe-fe-stage{position:relative;flex:1;min-height:0;display:flex;flex-direction:column}
.fe-ed-hint{flex:1 1 0;min-width:0;text-align:right;overflow:hidden;text-overflow:ellipsis;font-size:var(--fs-sm);color:var(--dm);white-space:nowrap}
#fe-ed-hist{display:flex;flex-direction:column;gap:var(--sp-1);padding:var(--sp-3) var(--sp-4);border-bottom:1px solid var(--bd);background:var(--s2);max-height:180px;overflow:auto;flex-shrink:0;font-size:var(--fs-sm);color:var(--dm)}
.fe-hist-row{display:grid;grid-template-columns:minmax(120px,160px) 1fr auto;gap:var(--sp-4);align-items:baseline;text-align:left;background:none;border:1px solid transparent;border-radius:5px;padding:var(--sp-2) var(--sp-3);color:var(--tx);cursor:pointer;font:inherit}
.fe-hist-row code{color:var(--dm)}
.fe-hist-head{display:flex;gap:var(--sp-4);align-items:center;padding:var(--sp-4) var(--sp-5);border-bottom:1px solid var(--bd);color:var(--dm);font-size:var(--fs-sm)}
#fe-ql-body.fe-editing{display:flex;flex-direction:column}
.fe-ed{display:flex;flex:1;min-height:0}
#fe-ed-src{flex:0 0 var(--split,60%);min-width:0;resize:none;border:none;background:var(--s1);color:var(--tx);
  font:var(--fs-md)/1.6 var(--mono);padding:var(--sp-5) var(--sp-6);outline:none;tab-size:2}
#fe-ed-rz{flex:0 0 9px}
#fe-ed-view{flex:1;min-width:0;overflow:auto}
/* Docked, the two sit one above the other. */
#fe-qlook.side .fe-ed{flex-direction:column}
#fe-qlook.side #fe-ed-src{flex:1;border-bottom:1px solid var(--bd);min-height:40%}
#fe-qlook.side #fe-ed-rz{display:none}
#fe-ed-conflict{display:flex;align-items:center;gap:var(--sp-4);padding:var(--sp-4) var(--sp-5);border-bottom:1px solid var(--bd)}
#fe-ed-meta{display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-4) var(--sp-4);border-bottom:1px solid var(--bd);background:var(--s1);flex-shrink:0;flex-wrap:wrap}
/* The note's title reads as a heading on the chip row; hover shows it can be
   edited, and the edit box opens with the same font and padding so nothing jumps. */
.fe-chip-title{flex:1 1 180px;min-width:120px;min-height:var(--ctl-md);padding:var(--sp-1) var(--sp-3);border:1px solid transparent;border-radius:var(--r-sm);font:inherit;font-size:var(--fs-lg);font-weight:600;line-height:1.35;color:var(--tx)}
button.fe-chip-title{display:flex;align-items:center;gap:var(--sp-3);background:none;text-align:left;cursor:text;min-width:0}
button.fe-chip-title:hover{background:var(--hover)}
button.fe-chip-title:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
button.fe-chip-title svg{flex:none;width:12px;height:12px;color:var(--dm);opacity:0;transition:opacity var(--t-fast) var(--ease)}
button.fe-chip-title:hover svg,button.fe-chip-title:focus-visible svg{opacity:1}
button.fe-chip-title.untitled{color:var(--dm);font-weight:400;font-style:italic}
textarea.fe-chip-title{resize:none;min-height:0;overflow:hidden;box-sizing:border-box;padding:var(--sp-1) var(--sp-3);background:var(--s2);border-color:var(--ac);outline:none}
.fe-cdot{flex:none}
.fe-pmenu{position:fixed;width:250px;padding:var(--sp-4);display:flex;flex-direction:column;gap:var(--sp-3)}
.fe-pmenu .btn{justify-content:flex-start}
.fe-pm-lbl{font-size:var(--fs-sm);color:var(--mt);text-transform:uppercase;letter-spacing:.04em}
.fe-pm-colors{display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-2)}
.fe-pm-tags{display:flex;flex-wrap:wrap;gap:var(--sp-2)}
.fe-pm-add{display:flex;gap:var(--sp-2)}
.fe-pm-add input{flex:1;min-width:0}

.fe-mid{display:flex;min-width:0;max-width:100%;overflow:hidden}
.fe-mid-h{overflow:hidden;text-overflow:ellipsis;white-space:pre;min-width:0}
.fe-mid-t{white-space:pre;flex:none}
.fe-nt-label{min-width:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;line-height:1.3;font-weight:450}
.fe-nt-label.editing{display:block;white-space:normal;overflow:visible;overflow-wrap:anywhere}
.fe-nt-item:hover .fe-nt-acts,.fe-nt-item:focus-within .fe-nt-acts{opacity:1;pointer-events:auto}
.fe-nt-tags span{display:inline-flex;align-items:center;gap:var(--sp-2)}
.fe-nt-tags svg{width:10px;height:10px;flex:none}
.fe-nt-flags{display:inline-flex;align-items:center;gap:var(--sp-2);flex:none}
.fe-nt-flags svg{width:12px;height:12px}
.fe-nt-pin{color:var(--gold)}
.fe-nt-props{opacity:0;flex:none}
.fe-nt-item:hover .fe-nt-props,.fe-nt-props:focus-visible{opacity:1}

.fe-nt-tab{opacity:0;flex:none}
.fe-nt-item:hover .fe-nt-tab,.fe-nt-tab:focus-visible{opacity:1}

.fe-sh a{color:inherit;text-decoration:none}
.fe-sh a:hover{color:var(--ac)}
#fe-ql-hdr{flex-shrink:0;background:var(--lit);border:0}
#fe-ql-icon svg{display:block}
/* Docked, the header keeps its name readable and its close button inside the panel: buttons go icon-only. */
#fe-qlook.side #fe-ql-hdr > button > span,#fe-qlook.side #fe-ql-hdr > a:not(#fe-ql-name) > span{display:none}

/* Docked, the header's labelled buttons lose their labels and become icon circles. */
#fe-qlook.side #fe-ql-hdr > *{flex-shrink:0}
#fe-qlook.side #fe-ql-name,#fe-qlook.side #fe-ql-meta{flex-shrink:1;min-width:0}
/* A narrow docked pane cannot hold every button on one line, so the name, Dock and Close keep the first and the rest go under it. */
@container ql-docked (max-width:720px){
  #fe-qlook.side #fe-ql-hdr{flex-wrap:wrap;row-gap:0}
  #fe-qlook.side #fe-ql-name{flex:0 1 auto;max-width:calc(100% - 104px);margin:0 var(--sp-2)}
  #fe-qlook.side #fe-ql-meta{flex:1 1 0}
  #fe-qlook.side #fe-ql-hdr > :is(#fe-ql-dock,#fe-ql-close){order:1}
  #fe-qlook.side #fe-ql-hdr::before{content:"";order:2;flex:0 0 100%}
  #fe-qlook.side #fe-ql-hdr > :is(#fe-ql-modes,#fe-ql-pic,#fe-ql-copy,#fe-ql-cm,#fe-ql-open,#fe-ql-go,#fe-ql-tab,#fe-ql-app-group,#fe-ql-rename,#fe-ql-save,#fe-ql-term,#fe-ql-ai-btn,.bar-sep){order:3}
  #fe-qlook.side #fe-ql-hdr > .bar-sep:has(+ :is(#fe-ql-size,#fe-ql-copy)){display:none}
}
/* A picture's tools need the room of a wide header. In a narrower one they take a row of their own. */
@container ql (max-width:980px){
  #fe-ql-hdr:has(> #fe-ql-pic:not([hidden])){flex-wrap:wrap;row-gap:0}
  #fe-qlook #fe-ql-hdr:has(> #fe-ql-pic:not([hidden])) > #fe-ql-name{flex:1 1 80px;max-width:max-content}
  #fe-qlook #fe-ql-hdr:has(> #fe-ql-pic:not([hidden])) > #fe-ql-meta{flex:4 1 0}
  #fe-qlook #fe-ql-pic{order:2;flex:1 0 100%}
}
#fe-qlook.side #fe-ed-bar > button > span{display:none}
#fe-qlook.side .fe-ed-hint{display:none}
#fe-ql-name:hover{color:var(--ac);text-decoration:underline}
#fe-ql-meta{font-size:var(--fs-sm);color:var(--dm);flex:1;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}
#fe-ql-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:inherit;text-decoration:none;min-width:0;flex-shrink:1;font-family:var(--font-head);font-size:calc(var(--fs-lg) * 1.08);font-weight:650}
#fe-ql-main{flex:1;min-height:0;display:flex}
#fe-ql-body{flex:1;min-width:0;overflow:auto;font-size:var(--fs-md);outline:none}
/* Comments and the chat stand beside the file wherever the preview has the width for both, and under it otherwise. */
#fe-ql-cm-pane{position:relative;flex:none;display:flex;flex-direction:column;width:var(--pane-w,clamp(260px,32%,340px));max-width:60%;min-height:0}
:is(#fe-ql-cm-pane,#fe-ql-ask-pane)[hidden]{display:none}
#fe-ql-ask-pane{position:relative;flex:none;display:flex;flex-direction:column;width:var(--pane-w,clamp(300px,36%,420px));max-width:60%;min-height:0}
#fe-ql-ask-pane > #fe-ask{padding-top:var(--sp-3)}
#fe-ask-shut{display:none}
#fe-ql-ask-pane #fe-ask-shut{display:inline-flex}
.fe-ask-away{flex:1;display:grid;place-items:center}
#fe-ql-cm-pane>header,.fe-cm-page>header{flex:none;padding:var(--sp-3) var(--sp-4) var(--sp-3) var(--sp-5)}
@container ql (max-width:720px){
  #fe-ql-main:has(> aside:not([hidden])){flex-direction:column}
  #fe-ql-cm-pane{width:auto;max-width:none;height:46%}
  #fe-ql-ask-pane{width:auto;max-width:none;height:54%}
  :is(#fe-ql-cm-pane,#fe-ql-ask-pane) > .fe-pane-rz{display:none}
}
/* The same panel over a web page opened on its own (page-comments.html). */
#fe.fe-cm-page{height:100vh}
#fe-cmp-say{flex:none;min-height:var(--ctl-sm);margin:0;padding:var(--sp-2) var(--sp-5);color:var(--mt);font-size:var(--fs-sm)}
#fe-cmp-say:empty{display:none}
#fe-ql-files{position:relative;flex:none;width:var(--pane-w,clamp(190px,24%,280px));max-width:50%;display:flex;flex-direction:column;border-right:0;background:color-mix(in srgb,var(--bg) 60%,var(--card))}
.fe-qf-top{flex:none;display:flex;align-items:center;gap:var(--sp-1);padding:var(--sp-2) var(--sp-4) var(--sp-3)}
.fe-qf-top > .tb{flex:1;width:auto;min-width:0;margin-right:var(--sp-1)}
#fe-qf-rows{flex:1;min-height:0;overflow-y:auto;padding:0 var(--sp-3) var(--sp-3)}
#fe-qf-rows .row{width:100%;border:0;padding-left:calc(var(--row-px) + var(--depth,0) * var(--sp-6));background:none;text-decoration:none;font:inherit;font-size:var(--fs-md);text-align:left;cursor:pointer}
#fe-qf-rows .row > svg{flex:none}
#fe-qf-rows .row > span{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#fe-qf-rows .row > i{flex:1 4 0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-style:normal;font-size:var(--fs-sm);color:var(--dm)}
#fe-qf-rows .row > em{flex:none;margin-left:auto;font-style:normal;font-size:var(--fs-sm);color:var(--dm);font-variant-numeric:tabular-nums}
#fe-qf-rows mark{background:none;color:var(--ac);font-weight:600}
#fe-qf-rows .fe-ql-more{justify-content:center;font-size:var(--fs-sm)}
.fe-qf-nocheck{width:16px;flex:none}
.fe-pane-rz{position:absolute;right:0;top:0;width:8px;height:100%;z-index:var(--z-sticky)}
.fe-pane-rz[data-left]{right:auto;left:0}
/* The folder's files beside a floating preview; docked or in the gallery, the folder is in view already. */
#fe-ql-files[hidden],#fe-qlook:is(.side,.gal) #fe-ql-files,#fe-qlook:is(.side,.gal) #fe-ql-list,#fe-qlook:is(.side,.gal) #fe-ql-step,#fe-ql-step[hidden],#fe-ql-list[hidden]{display:none}
#fe-ql-step{display:inline-flex;align-items:center;gap:var(--sp-1);flex-shrink:0}
#fe-ql-at{color:var(--dm);font-size:var(--fs-sm);font-variant-numeric:tabular-nums;white-space:nowrap}
#fe-ql-body:has(> iframe.fe-ql-html),.fe-fv:has(> iframe.fe-ql-html){display:flex;flex-direction:column}
#fe-ql-modes[hidden],#fe-ql-pic[hidden]{display:none}
#fe-ql-pic,#fe-ql-pic > .fe-ql-imgbar{display:inline-flex;align-items:center;gap:var(--sp-1);flex:none}
#fe-ql-pic .fe-ql-dim{min-width:4ch;text-align:right}
#fe-ql-app-group{display:inline-flex;align-items:center}
/* Two buttons that read as one: the action, and the arrow listing the others. */
.fe-split{display:inline-flex;align-items:center;flex:none;gap:1px}
.fe-split > .fe-split-more{width:auto;min-width:0;padding:0 2px}
.fe-split > .fe-split-more svg{width:12px;height:12px}
.fe-ql-html{flex:1;min-height:0;width:100%;border:0;background:rgb(var(--paper))}
/* The preview panel reads at the same reader sizes as the file page; dialogs keep the base size. */
:is(#fe-ql-body,.fe-fv) .fe-md{font-size:var(--fs-xl);line-height:var(--rd-lh,1.65)}


.fe-ql-center{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:var(--sp-4)}
.fe-ql-imgwrap{display:flex;flex-direction:column;height:100%}
.bar.fe-ql-imgbar{background:var(--s2);flex-shrink:0;flex-wrap:wrap;border:0}
.fe-ql-imgstage{flex:1;min-height:0;overflow:auto;display:flex}
.fe-ql-imgsizer{position:relative;margin:auto;flex:none}
.fe-ql-img{position:absolute;left:50%;top:50%;max-width:none;max-height:none;border-radius:var(--r-xs);transform-origin:center}
.fe-ql-imgwrap .fe-ql-dim{padding:var(--sp-2) var(--sp-5);border-top:1px solid var(--bd);text-align:center;flex-shrink:0}
.fe-ql-dim{font-size:var(--fs-sm);color:var(--dm);font-variant-numeric:tabular-nums}
.fe-ql-pdf{width:100%;height:100%;border:none}
.fe-ql-media-wrap{display:flex;align-items:center;justify-content:center;height:100%;padding:var(--sp-6)}
.fe-ql-media{max-width:100%;max-height:100%;border-radius:var(--r-xs);background:rgb(var(--ink))}
.fe-ql-center audio{width:min(480px,90%)}
.fe-ql-font{padding:var(--sp-7) 26px;overflow:auto;line-height:1.5}
.fe-ql-font>div{margin:var(--sp-3) 0;word-break:break-word;border-bottom:1px solid var(--s2);padding-bottom:var(--sp-3);font-size:var(--fs)}
.fe-code-wrap{font:var(--fs-md)/1.55 var(--mono);min-height:100%}
.fe-code{padding:var(--sp-4) var(--sp-5) var(--sp-5) 0;width:max-content;min-width:100%}
.fe-cl-blk{content-visibility:auto;contain-intrinsic-size:auto calc(var(--n) * 1.55em)}
.fe-cl{display:grid;grid-template-columns:calc(var(--gut,4ch) + 22px) minmax(0,1fr)}
.fe-cl-n{position:sticky;left:0;padding:0 var(--sp-4) 0 var(--sp-5);text-align:right;color:var(--dm);user-select:none;background:var(--card)}
.fe-cl-t{white-space:pre;padding-left:var(--sp-4)}
`;var wl=`/* Wrap (Settings, and the file bar toggle): long lines fold inside the page. */
#fe[data-wrap="on"] .fe-code{width:auto}
#fe[data-wrap="on"] .fe-cl-t{white-space:pre-wrap;overflow-wrap:anywhere}
.tok-cmt{color:var(--mt);font-style:italic}
.tok-str{color:var(--syn-str)}
.tok-kw,.tok-kw-ctrl{color:var(--syn-kw)}
.tok-type{color:var(--syn-type)}
.tok-builtin{color:var(--syn-builtin)}
.tok-lit{color:var(--syn-lit)}
.tok-num{color:var(--syn-num)}
.tok-var{color:var(--syn-var)}
.tok-deco{color:var(--syn-deco)}
.tok-fn{color:var(--syn-fn)}.tok-regex{color:var(--syn-regex)}
.tok-key{color:var(--syn-key)}.tok-section{color:var(--syn-section)}
.tok-add{color:var(--syn-add)}.tok-del{color:var(--syn-del)}
.fe-ql-table{border-collapse:collapse;width:100%;font:var(--fs-md) var(--mono)}
.fe-ql-table th{position:sticky;top:0;background:var(--s2);padding:var(--sp-3) var(--sp-4);text-align:left;
  border-bottom:1px solid var(--bd);cursor:pointer;white-space:nowrap;color:var(--mt);font-weight:600;z-index:1}
.fe-ql-table th:hover{color:var(--tx)}
.fe-ql-table th.sorted{color:var(--ac)}
.fe-ql-table td{padding:var(--sp-2) var(--sp-4);border-bottom:1px solid var(--s2);white-space:pre;
  max-width:340px;overflow:hidden;text-overflow:ellipsis}
.fe-ql-table th.num,.fe-ql-table td.num{text-align:right;font-variant-numeric:tabular-nums}
.fe-ql-table tbody tr:hover{background:var(--hover)}
.fe-jt-root,.fe-jl-root{padding:var(--sp-4) var(--sp-5);font:var(--fs-md)/1.6 var(--mono)}
.fe-jt summary,.fe-jl-line summary{cursor:pointer;list-style:none}
.fe-jt summary::-webkit-details-marker,.fe-jl-line summary::-webkit-details-marker{display:none}
.fe-jt summary svg,.fe-jl-line summary svg{color:var(--dm);vertical-align:-2px}
.fe-jt summary svg{margin-right:var(--sp-2)}
.fe-jt summary:hover{background:var(--hover)}
.fe-jt-kids{padding-left:var(--sp-6);border-left:1px solid var(--s3);margin-left:var(--sp-2)}
.fe-jt-key{color:var(--syn-key)}
.fe-jt-colon{color:var(--dm)}
.fe-jt-badge{color:var(--dm);font-size:var(--fs-sm)}
.fe-jt-row{padding-left:var(--sp-5)}
.fe-jl-line{border-bottom:1px solid var(--s2);padding:var(--sp-1) 0}
.fe-jl-line summary{display:flex;gap:var(--sp-4);align-items:baseline}
.fe-jl-n{color:var(--dm);min-width:28px;text-align:right;user-select:none;font-size:var(--fs-sm);flex-shrink:0}
.fe-jl-prev{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--mt)}
.fe-jl-line.bad{display:flex;gap:var(--sp-4);align-items:baseline}
.fe-jl-err{color:var(--danger);font-size:var(--fs-xs);border:1px solid color-mix(in srgb,var(--danger) calc(64% / 2.55),transparent);border-radius:3px;padding:0 var(--sp-2);flex-shrink:0}
.fe-md{padding:var(--sp-5) 22px var(--sp-7);font-size:var(--fs-lg);line-height:1.65;max-width:760px;color:var(--tx)}
/* Reading rhythm: every block owns the space below it, in em, so one scale
   holds in the file page, preview, notes, dialogs and AI answers alike. */
.fe-md>*,.fe-md-alert>*,.fe-md blockquote>*{margin:0 0 .9em}
.fe-md>:last-child,.fe-md-alert>:last-child,.fe-md blockquote>:last-child{margin-bottom:0}
.fe-md h1,.fe-md h2,.fe-md h3,.fe-md h4,.fe-md h5,.fe-md h6{font-family:var(--font-head);font-weight:600;line-height:1.3;margin:1.6em 0 .5em;color:var(--tx)}
.fe-md>h1:first-child,.fe-md>h2:first-child,.fe-md>h3:first-child,.fe-md>.fe-md-fm+h1,.fe-md>.fe-md-fm+h2{margin-top:0}
.fe-md h1{border-bottom:0;padding-bottom:0;font-size:2.05em;font-weight:700;letter-spacing:-.005em;line-height:1.15}
.fe-md h2{border-bottom:0;padding-bottom:0;font-size:1.36em;font-weight:650;letter-spacing:0}
.fe-md h3{font-size:1.12em;font-weight:650}
.fe-md h4,.fe-md h5,.fe-md h6{font-size:1em}
.fe-md h5,.fe-md h6{color:var(--mt)}
.fe-md ul,.fe-md ol{padding-left:1.6em}
.fe-md li{margin:0}
.fe-md li+li{margin-top:.35em}
.fe-md li>p{margin:0}
.fe-md li>p+p,.fe-md li>p+ul,.fe-md li>p+ol,.fe-md li>ul,.fe-md li>ol,.fe-md li>.fe-md-code,.fe-md li>.fe-md-pre{margin:.35em 0 0}
.fe-md li::marker{color:var(--mt)}
.fe-md code{border:0;padding:.12em .4em;font-family:var(--mono);font-size:.86em;border-radius:var(--r-xs);background:var(--wash)}
.fe-md a code{color:inherit}
.fe-md-code-bar{justify-content:space-between;padding:var(--sp-2) var(--sp-3) 0 var(--sp-5);background:none}
.fe-md-lang{font:600 var(--fs-sm)/1 var(--mono);color:var(--dm);text-transform:none;letter-spacing:0}
.fe-md-pre{padding:.75em 1em;
  overflow-x:auto;font-family:var(--mono);font-size:.86em;line-height:1.55;white-space:pre;color:var(--tx);border:0;border-radius:var(--r-md);background:color-mix(in srgb,var(--tx) 4%,transparent)}
.fe-md-code .fe-md-pre{border:none;border-radius:0;margin:0;padding-top:.4em;background:none}
.fe-md-code{overflow:hidden;border:0;border-radius:var(--r-md);background:var(--wash)}
.fe-md-lines{counter-reset:ln;padding-left:.2em}
.fe-md-l{display:block;width:max-content;min-width:100%;box-sizing:border-box;padding-right:1em;border-radius:3px;counter-increment:ln}
.fe-md-l::before{content:counter(ln);display:inline-block;width:2.2em;margin-right:1em;text-align:right;color:var(--dm);user-select:none;opacity:.85}
.fe-md-l:hover{background:color-mix(in srgb,var(--tx) 6%,transparent)}
.fe-md-mermaid{border:1px solid var(--bd);border-radius:var(--r-sm);background:var(--s1);overflow:hidden}
/* The diagram viewer (diagram-lab.ts) draws inside the card; the card keeps the border. */
.fe-md-mermaid>.dl{border:0;border-radius:0}
.fe-md-mermaid-source[hidden]{display:none}
.fe-md-mermaid-source{margin:0 var(--sp-5) var(--sp-5);padding:var(--sp-4);text-align:left;white-space:pre-wrap;
  background:var(--s2);border-radius:var(--r-xs);font:var(--fs-md)/1.55 var(--mono)}
.fe-dv-diagram{flex:1;min-height:0;display:flex}
.fe-dv-diagram.dl{border:0;border-radius:0;width:100%}
.fe-dv-view-diagram .fe-dv-view-head{display:none}
.fe-md-anchor{margin-left:var(--sp-4);color:var(--dm);font-weight:400;text-decoration:none;opacity:0;transition:opacity var(--t-fast)}
.fe-md-anchor::before{content:'#'}
.fe-md h1:hover .fe-md-anchor,.fe-md h2:hover .fe-md-anchor,.fe-md h3:hover .fe-md-anchor,.fe-md h4:hover .fe-md-anchor,.fe-md h5:hover .fe-md-anchor,.fe-md h6:hover .fe-md-anchor{opacity:1}
.fe-md-fm{display:grid;grid-template-columns:max-content 1fr;gap:var(--sp-2) var(--sp-5);padding:var(--sp-4) var(--sp-5);font-size:var(--fs-md);border:0;border-radius:var(--r-md);background:var(--wash)}
.fe-md-fm dt{color:var(--dm);font-weight:600}
.fe-md-fm dd{margin:0;color:var(--tx)}
/* A key bfb acts on carries the mark of what it takes; one that looks like a slip gets a light dashed line. */
.fe-md-fm dt.known{display:inline-flex;align-items:center;gap:var(--sp-2);width:max-content;color:var(--mt);cursor:help}
.fe-fm-ico{display:inline-flex;color:color-mix(in srgb,var(--ac) 70%,var(--dm))}
.fe-fm-ico svg{width:12px;height:12px}
.fe-fm-dot{display:inline-block;width:9px;height:9px;margin-right:var(--sp-3);border-radius:50%}
.fe-md-fm .odd{width:max-content;max-width:100%;border-radius:var(--r-xs);outline:1px dashed color-mix(in srgb,var(--nc-orange) 75%,transparent);outline-offset:2px;background:color-mix(in srgb,var(--nc-orange) 8%,transparent)}
.fe-md-fm .odd[role="button"]{cursor:pointer}
.fe-md-fm .odd[role="button"]:is(:hover,:focus-visible){background:color-mix(in srgb,var(--nc-orange) 18%,transparent)}
/* A doc read in tabs: its parts across the top, staying in view; one part shown at a time. */
.fe-md:not([data-tabs-all]) [data-tab-off]{display:none!important}
#fe-fp-tabs[hidden],#fe-doc-tabs[hidden]{display:none}
#fe-doc-tabs{flex:none;min-width:0;padding:0 var(--sp-4)}
.fe-tabs-bar{display:flex;gap:var(--sp-1);padding:var(--sp-1) 0 var(--sp-2);overflow-x:auto;scrollbar-width:none;border-bottom:1px solid color-mix(in srgb,var(--bd) 60%,transparent)}
.fe-tabs-b{flex:none;max-width:260px;height:var(--ctl-md);padding:0 var(--sp-4);border:0;border-radius:var(--r-sm);background:none;color:var(--mt);font:500 var(--fs-md) var(--font-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;
  transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.fe-tabs-b:hover{color:var(--tx);background:var(--hover)}
.fe-tabs-b[aria-selected="true"]{color:var(--ac);background:var(--on)}
.fe-tabs-b:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.fe-tabs-bar[data-tabs-all] .fe-tabs-b[aria-selected="true"]{color:var(--mt);background:none}
.fe-tabs-foot{display:flex;justify-content:space-between;gap:var(--sp-5);margin-top:var(--sp-8);padding-top:var(--sp-5);border-top:1px solid var(--bd)}
.fe-tabs-foot .btn{min-width:0;max-width:48%}
.fe-tabs-foot .btn span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-tabs-all] .fe-tabs-foot{display:none}
#fe-toc a.fe-toc-fig{display:flex;align-items:center;gap:var(--sp-3);font-size:var(--fs-sm);color:var(--dm)}
#fe-toc a.fe-toc-fig>svg{flex:none;width:1em;height:1em;opacity:.75}
#fe-toc a.fe-toc-fig>span{overflow:hidden;text-overflow:ellipsis}
#fe-toc a[hidden]{display:none}
.fe-md-fm-warn{grid-column:1/-1;display:flex;flex-direction:column;align-items:flex-start;gap:var(--sp-1);margin-top:var(--sp-2);padding:var(--sp-2) 0 0;border-top:1px solid var(--bd)}
.fe-md-fm-note{font-size:var(--fs-sm);color:var(--dm)}
.fe-fm-items{display:flex;flex-wrap:wrap;gap:var(--sp-1) var(--sp-3)}
a.fe-fm-path{color:var(--ac);text-decoration:none}
a.fe-fm-path:hover{text-decoration:underline}
.fe-md li.fe-task{list-style:none;margin-left:-1.3em;padding-left:0}
.fe-md li.fe-task > :is(ul,ol){margin-left:1.3em}
.fe-md li.fe-task input{accent-color:var(--ac);margin-right:var(--sp-3);vertical-align:-2px}
.fe-md-tablewrap{overflow-x:auto;position:relative}
/* Save-as-picture: in a code block's bar beside Copy; on a table, top right while the pointer is on it (doc-export.ts). */
.fe-md-code-acts{display:inline-flex;gap:var(--sp-1)}
.fe-md-code .fe-blk-x{opacity:0;transition:opacity var(--t-fast) var(--ease)}
.fe-md-code:is(:hover,:focus-within) .fe-blk-x{opacity:1}
.fe-md-tablewrap>.fe-blk-x{position:absolute;top:var(--sp-2);right:var(--sp-2);z-index:1;opacity:0;background:var(--card);border:1px solid var(--bd);transition:opacity var(--t-fast) var(--ease)}
.fe-md-tablewrap:is(:hover,:focus-within)>.fe-blk-x{opacity:1}
`;var xl=`/* A directions doc: one tone per state mark, on the row's edge, the meters and the filter chips. */
/* A project's tile: two letters on its own colour, the same one frontdesk shows. */
.fe-ptile{flex:none;display:inline-grid;place-items:center;width:28px;height:28px;border-radius:var(--r-sm);background:oklch(.62 .13 var(--h) / .2);color:oklch(.82 .09 var(--h));font:600 var(--fs-sm) var(--mono)}
[data-theme="light"] .fe-ptile{background:oklch(.62 .13 var(--h) / .16);color:oklch(.42 .14 var(--h))}
/* Feedback doc: a card a day, hairlines between its items; the tick's edge and one grey line say whose turn it is. */
.fe-md .fe-fb-list{margin:0 0 var(--sp-6);padding:0;list-style:none}
.fe-md :is(.fe-fb-list,.fe-fb-topic)[hidden]{display:none}
.fe-md li.fe-fb{position:relative;list-style:none;margin:0;padding:var(--sp-4) calc(var(--sp-5) + 64px) var(--sp-4) calc(var(--sp-5) + 30px)}
.fe-md li.fe-fb[hidden]{display:none}
.fe-md li.fe-fb+li.fe-fb{border-top:1px solid color-mix(in srgb,var(--bd) 70%,transparent)}
.fe-md li.fe-fb img{margin:0 0 var(--sp-3);width:auto;max-height:17em;border:1px solid var(--bd)}
.fe-md .fe-fb-topic{margin:0 0 var(--sp-6)}
.fe-md .fe-fb-topic>:is(h3,h4,h5,h6){margin:0;padding:var(--sp-4) var(--sp-5) 0;font-size:1em}
.fe-md .fe-fb-topic>p{margin:0;padding:var(--sp-3) var(--sp-5) 0}
.fe-md .fe-fb-topic>p img{margin:0;max-height:17em;border:1px solid var(--bd)}
.fe-md .fe-fb-topic>.fe-fb-list{margin:var(--sp-3) 0 0;border-top:1px solid color-mix(in srgb,var(--bd) 70%,transparent)}
.fe-fb-tick{position:absolute;left:var(--sp-5);top:calc(var(--sp-4) + .3em);display:grid;place-items:center;width:18px;height:18px;padding:0;border:1.5px solid var(--st);border-radius:5px;background:none;color:transparent;cursor:pointer;transition:background var(--t-fast) var(--ease),border-color var(--t-fast) var(--ease)}
.fe-fb-tick::after{content:"";position:absolute;inset:-8px}
.fe-fb-tick svg{width:12px;height:12px;stroke-width:3}
.fe-fb-tick:hover{color:var(--st)}
.fe-fb-tick:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
.fe-fb-tick[aria-checked="true"]{background:var(--st);color:var(--bg)}
.fe-fb-meta{display:block;font-size:var(--fs-sm);line-height:1.6;color:var(--dm)}
.fe-md .fe-fb li>.fe-fb-meta{display:inline;margin-left:var(--sp-3)}
.fe-md .fe-fb>ul{margin:var(--sp-2) 0 0}
.fe-md .fe-fb li.fe-task input{appearance:none;display:inline-grid;place-items:center;width:1em;height:1em;margin:0 var(--sp-3) 0 0;border:1.5px solid var(--nc-orange);border-radius:var(--r-xs);cursor:pointer}
.fe-md .fe-fb li.fe-task input:checked{border-color:var(--nc-teal);background:var(--nc-teal)}
.fe-md .fe-fb li.fe-task input:checked::before{content:'';width:.5em;height:.25em;margin-top:-.12em;border:solid var(--bg);border-width:0 0 2px 2px;transform:rotate(-45deg)}
.fe-md li.fe-fb-reply{list-style:none;margin:var(--sp-3) 0 0 -1.6em;padding:var(--sp-3) var(--sp-4);border-radius:var(--r-sm);background:color-mix(in srgb,var(--tx) 4%,transparent);color:var(--mt)}
.fe-fb-sig{display:block;font-size:var(--fs-sm);line-height:1.6;color:var(--dm)}
.fe-fb-sig b{margin-right:var(--sp-3);color:var(--mt)}
.fe-fb:not([data-all]) .fe-fb-reply.old{display:none}
.fe-fb-more{display:inline-flex;width:auto;margin:var(--sp-2) 0 0 -1.6em;padding:0 var(--sp-3);color:var(--dm)}
.fe-fb-more::after{content:attr(data-n);font-size:var(--fs-sm);margin-left:var(--sp-2)}
.fe-fb-more svg,.fe-fb-fold svg{transition:transform var(--t-fast) var(--ease)}
.fe-fb-more[aria-expanded="true"] svg,.fe-fb-fold[aria-expanded="true"] svg{transform:rotate(180deg)}
.fe-fb-acts{position:absolute;right:var(--sp-3);top:var(--sp-3);display:flex;gap:var(--sp-1)}
:is(.fe-fb-acts,.fe-fb-edit){opacity:.45;transition:opacity var(--t-fast) var(--ease)}
:is(.fe-fb:hover>.fe-fb-acts,.fe-fb-acts:focus-within,.fe-fb-ask:hover>.fe-fb-edit,.fe-fb-edit:focus-visible){opacity:1}
.fe-fb-edit{margin-left:var(--sp-2);vertical-align:middle}
.fe-fb-type{display:flex;align-items:flex-start;gap:var(--sp-2);margin:var(--sp-3) 0 0}
.fe-fb-type textarea{flex:1;min-width:0;font:inherit;line-height:1.5;resize:none;overflow:hidden}
.fe-md .fe-fb-typing{font-size:0}
.fe-md .fe-fb-typing>*{font-size:var(--fs-xl)}
.fe-md .fe-fb-typing>:is(img,p,a,strong,em,code,del,br,.fe-fb-meta,.fe-fb-edit){display:none}
.fe-fb-typing>.fe-fb-type{margin:0}
.fe-md .fe-fb-typing>:is(ul,ol)>li:not(.fe-fb-reply,.fe-fb-ask){display:none}
.fe-fb-typing>.fe-fb-acts{display:none}
.fe-md li.fe-fb.fe-fb-typing{padding-right:var(--sp-5)}
.fe-md li.fe-fb[data-turn="done"]{color:var(--dm)}
.fe-md li.fe-fb[data-turn="done"]:not([data-open]){max-height:calc(1.65em + var(--sp-4) * 2);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.fe-md li.fe-fb[data-turn="done"]:not([data-open])>:is(ul,p:not(:first-of-type),pre,br,img,.fe-fb-meta){display:none}
.fe-fb-bar .fe-dir-status{margin-left:auto}
[data-docview="feedback"]>h3{scroll-margin-top:calc(var(--ctl-md) + var(--sp-8))}
/* The box that files feedback. */
.fe-bug{position:fixed;display:flex;flex-direction:column;gap:var(--sp-3);width:min(460px,calc(100vw - 24px));padding:var(--sp-4)}
/* The box's head: the bug, "Feedback" over the day in grey, then edit and open. */
.fe-bug-h{display:flex;align-items:center;gap:var(--sp-2)}
.fe-bug-ico{display:inline-flex;flex:none;padding-right:var(--sp-2);color:var(--mt)}
.fe-bug-tt{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}
.fe-bug-tt b{font-weight:600;color:var(--tx)}
.fe-bug-tt span{font-size:var(--fs-xs);color:var(--dm)}
/* The form, in the box and inline on the feedback page. */
.fe-bug-body{display:flex;flex-direction:column;gap:var(--sp-3)}
.fe-bug-body textarea{width:100%;min-height:104px;max-height:50vh;padding:var(--sp-3) var(--sp-4);line-height:1.5;font-size:var(--fs-lg)}
.fe-bug-pics{display:flex;flex-wrap:wrap;gap:var(--sp-2)}
.fe-bug-pics[hidden]{display:none}
.fe-bug-body .fe-bug-pics img{margin:0;height:56px;max-width:140px;object-fit:cover;border:1px solid var(--bd);border-radius:var(--r-sm)}
.fe-bug-f{display:flex;align-items:center;gap:var(--sp-2)}
.fe-bug-say{flex:1;min-width:0;font-size:var(--fs-sm);color:var(--nc-red)}
/* The last screenshots: a click picks one, which shows a ring and a tick; the eye at the corner opens it large. */
.fe-bug-shots{display:flex;gap:var(--sp-2)}
.fe-bug-shots[hidden]{display:none}
.fe-shot{position:relative;flex:1 1 0;min-width:0;max-width:calc(var(--sp-9) * 5)}
.fe-shot-pick{position:relative;display:block;width:100%;aspect-ratio:16 / 10;padding:0;overflow:hidden;cursor:pointer;background:var(--s2);border:1px solid var(--bd);border-radius:var(--r-sm)}
.fe-shot-pick img{display:block;width:100%;height:100%;object-fit:cover}
.fe-shot.on .fe-shot-pick{border-color:var(--ac);box-shadow:0 0 0 2px var(--ac)}
.fe-shot-tick{position:absolute;top:var(--sp-2);left:var(--sp-2);display:none;align-items:center;justify-content:center;width:var(--ctl-xs);height:var(--ctl-xs);border-radius:var(--r-full);background:var(--ac);color:var(--card)}
.fe-shot-tick svg{width:70%;height:70%}
.fe-shot.on .fe-shot-tick{display:flex}
.fe-shot-eye{position:absolute;right:var(--sp-2);bottom:var(--sp-2)}
.fe-fb-form{margin:var(--sp-4) 0;padding:var(--sp-4)}
/* Inside an archive: what it holds at the left, the file picked at the right; one above the other where it is narrow. */
:is(.fe-fv,#fe-page):has(>.fe-ar){container:fe-ar / inline-size}
.fe-ar{display:grid;grid-template-columns:minmax(200px,34%) minmax(0,1fr);height:100%;min-height:0}
.fe-ar-side{display:flex;flex-direction:column;gap:var(--sp-3);min-height:0;padding:var(--sp-4) var(--sp-3);border-right:1px solid var(--bd)}
.fe-ar-side>.tb{flex:none;width:auto;margin:0 var(--gut)}
.fe-ar-h{display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-1) var(--sp-4);padding:0 var(--row-px) 0 calc(var(--gut) + var(--row-px));font-size:var(--fs-sm);color:var(--mt)}
.fe-ar-h b{font-weight:600;color:var(--tx)}
.fe-ar-about{flex:none;margin:0;padding:var(--sp-3) calc(var(--gut) + var(--row-px)) 0;border-top:1px solid var(--bd);font-size:var(--fs-sm);line-height:1.5;color:var(--mt)}
.fe-ar-list{flex:1;min-height:0;overflow:auto}
:where(.fe-ar-list .row){background:none}
.fe-ar-list .row{width:100%;border:0;font:inherit;font-size:var(--fs-md);text-align:left;cursor:pointer;padding-left:calc(var(--row-px) + var(--depth,0) * var(--sp-6))}
.fe-ar-row>span:not(.fe-ar-chev){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ar-row em{flex:none;font-style:normal;font-size:var(--fs-sm);color:var(--dm);font-variant-numeric:tabular-nums}
.fe-ar-chev{flex:none;display:grid;width:12px}
.fe-ar-main{min-width:0;min-height:0;overflow:auto;padding:var(--sp-4) var(--sp-5)}
.fe-ar-name{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 var(--sp-4);margin-bottom:var(--sp-4);overflow-wrap:anywhere}
.fe-ar-name span{font-size:var(--fs-sm);color:var(--dm)}
.fe-ar-pic img{display:block;max-width:100%;border-radius:var(--r-sm)}
.fe-hex{display:flex;flex-direction:column;gap:var(--sp-3);padding:var(--sp-4) var(--sp-5)}
.fe-ar-main .fe-hex{padding:0}
.fe-hex pre{margin:0 0 var(--sp-5);padding:var(--sp-4);overflow:auto;border-radius:var(--r-md);background:var(--wash);font:var(--fs-md)/1.6 var(--mono)}
.fe-hex-s{max-height:40vh}
#fe.fe-archive-page :is(#fe-fp-bar,#fe-toc,#fe-cm){display:none}
#fe.fe-archive-page #fe-page{padding:0;overflow:hidden}
@container fe-ar (max-width:480px){.fe-ar{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,2fr) minmax(0,3fr)}.fe-ar-side{border-right:0;border-bottom:1px solid var(--bd)}}
/* Sessions to resume. */
[data-docview="resumes"][data-rs-layout="list"]>:not(.fe-rs,h1,h2,h3:first-of-type,.fe-md-fm){display:none}
.fe-rs-bar{flex-wrap:wrap}
.fe-rs-add{display:flex;flex:1 1 280px;gap:var(--sp-2);justify-content:flex-end}
.fe-rs-add input{flex:0 1 240px}
.fe-rs-list{display:flex;flex-direction:column;gap:var(--sp-6)}
.fe-rs-list[hidden]{display:none}
.fe-rs-day>.sect{display:flex;align-items:center;gap:var(--sp-3);margin-bottom:var(--sp-2)}
.fe-md .fe-rs-day ul{margin:0;padding:0;list-style:none;overflow:hidden}
.fe-md li.fe-rs-row{display:flex;align-items:center;gap:var(--sp-4);margin:0;padding:var(--sp-3) var(--sp-4);list-style:none;line-height:1.35}
.fe-md li.fe-rs-row[hidden]{display:none}
.fe-rs-row+.fe-rs-row{border-top:1px solid color-mix(in srgb,var(--bd) 70%,transparent)}
.fe-rs-row:hover{background:var(--hover)}
.fe-rs-tx{flex:1;min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:0 var(--sp-3)}
.fe-rs-tx b{font-weight:600;color:var(--tx)}
.fe-rs-name{font:500 var(--fs-md) var(--mono);color:var(--mt)}
.fe-rs-tx>.fe-rs-name:first-child{font-weight:600;color:var(--tx)}
.fe-rs-sub{flex:1 0 100%;display:flex;gap:var(--sp-3);min-width:0;font-size:var(--fs-sm);color:var(--dm)}
.fe-rs-sub i{font-style:normal;color:var(--mt)}
.fe-md .fe-rs-sub a{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dm);text-decoration:none}
.fe-md .fe-rs-sub a:hover{color:var(--ac);text-decoration:underline}
.fe-rs-st{--chip:var(--nc-green);--dot:var(--chip);align-self:center}
.fe-rs-st[hidden]{display:none}
.fe-rs-st[data-st="gone"]{--chip:var(--nc-orange)}
.fe-rs-row.editing{align-items:flex-start}
.fe-rs-row.editing>:not(.fe-ptile,.fe-rs-edit){display:none}
.fe-rs-edit{flex:1;min-width:0;display:grid;grid-template-columns:1fr 1fr auto;align-items:end;gap:var(--sp-3)}
.fe-rs-f{min-width:0;display:grid;gap:var(--sp-1);font-size:var(--fs-sm);color:var(--dm)}
.fe-rs-f[data-f="path"]{grid-column:1/3}
.fe-rs-age{flex:none;font-size:var(--fs-sm);color:var(--dm);white-space:nowrap}
.fe-rs-acts{flex:none;display:flex;gap:var(--sp-1)}
.fe-rs-row.gone .fe-ptile{filter:grayscale(1);opacity:.6}
@media (max-width:760px){.fe-rs-edit{grid-template-columns:1fr}.fe-rs-f[data-f="path"]{grid-column:auto}.fe-md li.fe-rs-row{flex-wrap:wrap}.fe-rs-acts{flex:1 0 100%;justify-content:flex-end}}
[data-state="needs"]{--st:var(--nc-red)}
[data-state="waiting"]{--st:var(--nc-orange)}
[data-state="ready"]{--st:var(--nc-green)}
[data-state="parked"]{--st:var(--dm)}
[data-state="done"]{--st:var(--nc-teal)}
/* A decision page's items: as drafted is quiet, a changed answer gold, a note the accent. */
[data-state="drafted"]{--st:var(--bd2)}
[data-state="changed"]{--st:var(--gold)}
[data-state="noted"]{--st:var(--ac)}
/* One pinned row under the head: Doc or List, the state chips, Overview or Full, the filter box, then what is showing (directions.ts). */
.fe-dir-sum{position:sticky;top:var(--sp-2);z-index:4;display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-3) var(--sp-4);margin:var(--sp-3) 0 var(--sp-6);padding:var(--sp-3) var(--sp-4);
  background:color-mix(in srgb,var(--ac) 5%,var(--s1));border:1px solid color-mix(in srgb,var(--ac) 12%,var(--bd));border-radius:var(--r-full)}
/* What scrolls past above the bar blurs away instead of showing in slivers. */
.fe-dir-sum::before{content:'';position:absolute;z-index:-1;inset:auto calc(-1 * var(--sp-2)) 100%;height:var(--sp-4);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
/* The two switches read as pill groups beside the chips, icons only; their tooltips name each one. */
/* The doc's reading notes, folded into a legend at the bar's end. */
.fe-dir-legend{position:relative;flex:none}
.fe-dir-legend-b{list-style:none;display:inline-grid;place-items:center;width:var(--ctl-sm);height:var(--ctl-sm);border-radius:var(--r-full);border:1px solid var(--bd);color:var(--mt);cursor:pointer;background:var(--s1)}
.fe-dir-legend-b::-webkit-details-marker{display:none}
.fe-dir-legend-b svg{width:14px;height:14px}
.fe-dir-legend[open] .fe-dir-legend-b{color:var(--tx);border-color:var(--ac)}
.fe-dir-legend-body{position:absolute;right:0;top:calc(100% + var(--sp-3));width:min(520px,80vw);max-height:60vh;overflow:auto;padding:var(--sp-5) var(--sp-6);background:var(--card);border:1px solid var(--bd2);border-radius:var(--pop-r);box-shadow:var(--pop-sh);font-size:var(--fs-md);line-height:1.5;z-index:5}
.fe-dir-legend-body>*{margin:0 0 var(--sp-4)}
.fe-dir-legend-h{font-weight:600;color:var(--tx)}
.fe-dir-chips{display:flex;flex-wrap:wrap;gap:var(--sp-2)}
:is(.fe-dir-layout,.fe-dir-views,.fe-dir-q){display:flex}
.fe-dir-q input{width:170px}
.fe-dir-status{margin-left:auto;display:inline-flex;flex-wrap:wrap;align-items:center;gap:var(--sp-2) var(--sp-4);font-size:var(--fs-sm);color:var(--mt)}
.fe-dir-status[data-filtered="true"]{color:var(--tx);font-weight:500}
.fe-dir-clear{border:1px solid var(--bd);background:none;border-radius:var(--r-full);padding:1px var(--sp-4);font:inherit;font-weight:400;color:var(--ac);cursor:pointer}
.fe-dir-clear:hover{border-color:var(--ac)}
/* What each view folds away (directions-views.ts). */
.fe-md [data-view-hide]{display:none}
.fe-dir-unmarked{font-size:var(--fs-sm);color:var(--dm)}
/* What done means for a goal, under its heading: a list of the usual bars, ticked when a finished row says so, or the doc's own words (directions-done.ts). */
.fe-dir-done:has(.fe-dir-done-t){flex-wrap:nowrap;align-items:baseline;font-size:var(--fs-lg)}
.fe-dir-done{display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-2) var(--sp-3);margin:calc(-1 * var(--sp-2)) 0 var(--sp-5);font-size:var(--fs-sm);color:var(--mt)}
.fe-dir-done-k{flex:none;font-weight:600;color:var(--tx)}
.fe-dir-done-l[data-met]{color:var(--tone-ok)}
.fe-dir-done-src{display:none}
.fe-toc-n{margin-left:auto;padding-left:var(--sp-3);display:inline-flex;align-items:center;gap:var(--sp-2);font-size:var(--fs-sm);color:var(--mt);flex:none}
.fe-toc-n::before{content:'';width:6px;aspect-ratio:1;border-radius:50%;background:var(--st)}
/* What to do next: two short columns, each item whole with its details under it (directions-head.ts). */
.fe-dir-next{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:var(--sp-4) var(--sp-8);margin:var(--sp-5) 0 var(--sp-6)}
.fe-dir-next-g{min-width:0}
.fe-dir-next-g>.sect{display:flex;align-items:baseline;gap:var(--sp-3)}
.fe-dir-next-g[data-g="you"]>.sect{--st:var(--tone-danger)}
.fe-dir-next-g[data-g="ready"]>.sect{--st:var(--tone-ok)}
.fe-dir-next-g>.sect .fe-grp-n{margin-left:0}
.fe-dir-next-g>.sect::before{content:'';width:6px;aspect-ratio:1;border-radius:50%;background:var(--st);align-self:center}
.fe-dir-next ol{list-style:none;margin:var(--sp-2) 0 0;padding:0;display:flex;flex-direction:column}
.fe-dir-next li+li{margin:0}
.fe-dir-next li{min-width:0}
.fe-dir-next-i{border:0;background:none;padding:var(--sp-2) var(--sp-3);margin:0 calc(-1 * var(--sp-3));font:inherit;font-size:var(--fs-lg);text-align:left;cursor:pointer;display:grid;line-height:1.4;color:var(--tx);border-radius:var(--r-xs);min-width:0;overflow-wrap:anywhere}
.fe-dir-next-i:hover{background:var(--hover)}
.fe-dir-next-i:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.fe-dir-next-id{margin-right:var(--sp-1);font-family:var(--mono);font-size:var(--fs-sm);color:var(--mt)}
.fe-dir-next-sub{font-size:var(--fs-sm);color:var(--dm)}
:is(.fe-dir-next-sub,.fe-dl-sub) b{margin-right:var(--sp-1);font-weight:600;color:var(--mt)}
.fe-dl-link[data-waits]{--chip:var(--tone-danger)}
.fe-dl-link[data-waits]>i{--dot:var(--tone-danger)}
.fe-dir-next .fe-dl-link{max-width:220px;margin-bottom:var(--sp-2)}
#fe-page td>.fe-dl-link{margin-left:var(--sp-2);vertical-align:middle;text-decoration:none}
.fe-dir-next-none{margin:var(--sp-2) 0 0;color:var(--mt);font-size:var(--fs-lg)}
.fe-dir-next-more{margin-left:auto;border:0;background:none;padding:0;font:inherit;cursor:pointer;color:var(--ac);font-size:var(--fs-sm);text-transform:none;letter-spacing:0;font-weight:500}
.fe-dir-next-stale{color:var(--tone-warn);font-size:var(--fs-sm)}
.fe-dir-total .fe-dv-meter{margin-left:0}
/* Doc or List (directions-list.ts): the list replaces the doc body under the head and the bar. */
.fe-dir-layout{margin-right:var(--sp-3)}
.fe-md[data-dir-layout="list"] > .fe-dir-list ~ *{display:none!important}
.fe-dir-list[hidden]{display:none}
/* One bordered table: no line under each row, a soft band per group heading, and the row under the pointer lights up. */
.fe-dl{width:100%;border-collapse:separate;border-spacing:0;border:1px solid var(--bd);border-radius:var(--row-r);overflow:clip;font-size:var(--fs-lg);line-height:1.45}
.fe-dl tbody+tbody .fe-dl-g th{border-top:1px solid var(--bd)}
.fe-dl-g th{position:sticky;top:calc(var(--dir-bar-h,0px) + var(--sp-2));z-index:1;background:color-mix(in srgb,var(--tx) 4%,var(--s1));text-align:left;font-weight:400;padding:var(--sp-3) var(--sp-4)}
.fe-dl-gh{display:flex;align-items:center;gap:var(--sp-4);min-width:0}
.fe-dl-gh :is(.fe-dv-meter,.fe-dl-when){margin-left:0;width:auto}
.fe-dl-fold{display:inline-flex;align-items:center;gap:var(--sp-3);border:0;background:none;padding:0;font:inherit;font-weight:600;font-size:var(--fs-lg);color:var(--tx);cursor:pointer;text-align:left;min-width:0}
.fe-dl-fold::before{content:'';flex:none;width:6px;height:6px;border-right:1.5px solid var(--mt);border-bottom:1.5px solid var(--mt);transform:rotate(45deg);margin:0 var(--sp-1) 3px;transition:transform var(--t-fast) var(--ease)}
.fe-dl-fold[aria-expanded="false"]::before{transform:rotate(-45deg);margin-bottom:0}
.fe-dl-fold:focus-visible,.fe-dl-go:focus-visible{outline:2px solid var(--ac);outline-offset:2px;border-radius:var(--r-xs)}
.fe-dl-n{font-size:var(--fs-sm);color:var(--dm);white-space:nowrap}
.fe-dl-go{margin-left:auto;flex:none;border:1px solid var(--bd);background:none;border-radius:var(--r-full);padding:1px var(--sp-4);font:inherit;font-size:var(--fs-sm);color:var(--mt);cursor:pointer}
.fe-dl-go:hover{color:var(--tx);border-color:var(--bd2)}
.fe-dl-part th{padding:var(--sp-5) var(--sp-4) var(--sp-1);text-align:left;font-weight:600;font-size:var(--fs-sm);color:var(--mt)}
.fe-dl td{padding:var(--sp-3) var(--sp-4);vertical-align:baseline}
.fe-dl tr[data-row]:first-of-type td{padding-top:var(--sp-4)}
.fe-dl tbody > tr[data-row]:last-child td{padding-bottom:var(--sp-4)}
.fe-dl tr[data-row]{cursor:pointer}
.fe-dl tr[data-row]:hover td{background:color-mix(in srgb,var(--ac) 9%,transparent)}
.fe-dl-st,.fe-dl-id,.fe-dl-when{width:1%;white-space:nowrap}
.fe-dl-id{font:var(--fs-sm)/1.4 var(--mono);color:var(--mt)}
.fe-dl-tx{color:var(--tx)}
.fe-dl-sub{display:block;font-size:var(--fs-sm);color:var(--dm);margin-top:1px}
.fe-dl-when{font-size:var(--fs-sm);color:var(--mt)}
.fe-dl-links{width:16em;white-space:normal}
.fe-dir-list tbody[data-group]{scroll-margin-top:calc(var(--dir-bar-h,0px) + var(--sp-4))}
.fe-dc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:var(--sp-4);margin:0 0 var(--sp-5)}
.fe-dc{display:flex;flex-direction:column;gap:var(--sp-3);min-width:0;padding:var(--sp-4) var(--sp-5);border:1px solid var(--bd);border-radius:var(--row-r);background:var(--s1);color:var(--tx);font:inherit;text-align:left;cursor:pointer}
.fe-dc:hover{border-color:var(--bd2)}
.fe-dc:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
.fe-dc-hd{display:flex;align-items:center;gap:var(--sp-4);min-width:0}
.fe-dc-t{font-weight:600;font-size:var(--fs-lg);line-height:1.3;min-width:0}
.fe-dc-ring{flex:none;width:40px;height:40px}
.fe-dc-ring circle{fill:none;stroke:color-mix(in srgb,var(--tx) 10%,transparent);stroke-width:5}
.fe-dc-ring circle.on{stroke:var(--nc-green,var(--tone-ok));stroke-linecap:round}
.fe-dc-ring text{font-size:11px;fill:var(--tx);font-variant-numeric:tabular-nums}
.fe-dc-legend{display:flex;flex-wrap:wrap;gap:var(--sp-1) var(--sp-4);font-size:var(--fs-sm);color:var(--mt)}
.fe-dc-legend span{display:inline-flex;align-items:center;gap:var(--sp-2);min-width:0}
.fe-dc-row{display:flex;align-items:baseline;gap:var(--sp-2);min-width:0}
.fe-dc-legend i,.fe-dc-row i{flex:none;width:7px;height:7px;border-radius:50%;background:var(--st)}
.fe-dc-next{display:flex;flex-direction:column;gap:var(--sp-1);font-size:var(--fs-sm);min-width:0}
.fe-dc-row b{flex:none;font-weight:500;color:var(--mt);font-family:var(--mono,monospace);font-size:.92em}
.fe-dc-say{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden;font-size:var(--fs-sm);line-height:1.45;color:var(--mt)}
.fe-dc-hd .fe-dl-when{width:auto;flex:none;margin-left:auto}
.fe-dc-none{font-size:var(--fs-sm);color:var(--dm)}
.fe-dl-link{display:inline-flex;align-items:center;gap:var(--sp-1);margin:1px var(--sp-1) 1px 0;max-width:16em;font-size:var(--fs-sm);color:var(--tx);text-decoration:none;white-space:nowrap;vertical-align:middle}
.fe-dl-link span{overflow:hidden;text-overflow:ellipsis}
.fe-dl-link svg{width:12px;height:12px;flex:none;color:var(--mt)}
.fe-dl-link:hover{border-color:var(--ac);color:var(--ac)}
.fe-dl-none{font-size:var(--fs-sm);color:var(--dm)}
.fe-dl-empty{color:var(--mt)}
/* The doc-view kit: state pills, filter chips and meters share one tone per state (--st). */
.fe-stw[data-state]{font-weight:600;color:var(--st)}
.fe-fm-fold{margin-top:var(--sp-8)}
.fe-fm-fold>summary{cursor:pointer;list-style:none}
.fe-fm-fold>.fe-md-fm{margin-top:var(--sp-3)}
.fe-dv-pill{--chip:var(--st);--dot:var(--st);white-space:nowrap}
.fe-dv-chip{--dot:var(--st)}
.fe-dv-chip b{font-weight:600}
.fe-dv-chip[aria-pressed="true"]{border-color:var(--st);background:color-mix(in srgb,var(--st) 16%,transparent)}
.fe-dv-meter{display:inline-flex;align-items:center;gap:var(--sp-2);margin-left:var(--sp-4);vertical-align:middle;font-size:var(--fs-sm);font-weight:400;color:var(--mt)}
.fe-dv-bar{display:inline-flex;width:7em;height:.45em;border-radius:var(--r-full);overflow:hidden;background:var(--s2)}
.fe-dv-bar i{flex:1;background:var(--st)}
.fe-dv-meter-n:empty{display:none}
.fe-dv-clamp-in{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:var(--lines,3);overflow:hidden}
.fe-dv-clamp:is(.open,.whole)>.fe-dv-clamp-in{display:block}
.fe-dv-more{margin-top:var(--sp-1);color:var(--ac)}
.fe-md img{display:block;margin-left:auto;margin-right:auto;cursor:zoom-in;max-width:100%;border-radius:var(--r-sm)}
.fe-md blockquote{border-left:3px solid var(--bd2);padding:0 1em;color:var(--mt)}
.fe-md blockquote .fe-md{padding:0}
.fe-md a{color:var(--ac);text-decoration:none}
.fe-md a:hover{text-decoration:underline}
.fe-md hr{border:none;border-top:1px solid var(--bd);margin:1.6em 0}
.fe-md strong{font-weight:600}
.fe-md-table{border-collapse:separate;border-spacing:0;margin:0;font-size:.93em;overflow:hidden;border:1px solid var(--rule);border-radius:var(--r-md)}
.fe-md-table th,.fe-md-table td{border:0;border-bottom:1px solid var(--rule);padding:.55em .9em;text-align:left;vertical-align:top}
.fe-md-table tbody tr:last-child td{border-bottom:0}
.fe-md-table thead{position:static;background:none}
.fe-md-table thead th{font-size:inherit;letter-spacing:0;text-transform:none;color:var(--tx);
  white-space:normal;user-select:text;padding:.55em .9em;background:var(--wash);font-weight:600}
.fe-md-table tbody tr:hover td{background:color-mix(in srgb,var(--ac) 4%,transparent)}
#fe-ctx,.fe-ctx{position:fixed;min-width:180px}
.fe-ctx:not([data-layer]){display:none}
.fe-ctx-item{display:flex;align-items:center;color:var(--tx);cursor:pointer;white-space:nowrap}
.fe-ctx-key{margin-left:auto;color:var(--dm);font-size:var(--fs-xs);padding-left:var(--sp-6)}
.fe-tab-ico svg{width:15px;height:16px}
.fe-tab-x,.fe-tab-more{opacity:.6}
.fe-tab:focus-visible,.fe-tab-x:focus-visible,.fe-tab-more:focus-visible{outline:2px solid var(--mt);outline-offset:-2px}
@media (max-width:720px){
  #fe-side{width:clamp(200px,26vw,240px)}
  #fe-toc-rail{width:clamp(150px,22vw,190px)}
  #fe-ff-q{width:110px}
  #fe-page .fe-md{padding:28px 18px max(72px,16vh)}
}
@container fe-main (max-width:720px){
  #fe-toolbar{flex-wrap:wrap}
  #fe-count{flex-basis:100%}
  #fe-tb-right{width:100%;flex-wrap:wrap;justify-content:flex-start}
}
`;var la="cubic-bezier(.22,1,.36,1)";var yl=`/* The frame (design-system.md): the sidebar lies on the ground, and the work
   and a docked preview are sheets on it; rows have no lines, and selection is a
   wash with rounded ends, never a ring. The sidebar's resize handle is the gap
   before the sheet and shows a thin line on hover. */
#fe-body{display:flex;flex:1;overflow:hidden;padding:var(--sp-4);background:transparent}
/* The sheet is the lightest surface; the sidebar and the ground are one step below it. */
#fe-side{position:relative;width:272px;flex-shrink:0;display:flex;flex-direction:column;min-height:0;overflow:hidden;background:var(--bg);border:0;border-radius:0}
thead{background:var(--card)}
.fe-tab.on{min-width:140px;flex-shrink:0;color:var(--tx);font-weight:600;border-color:transparent;background:var(--raise);box-shadow:var(--lift)}
#fe-table{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0}
#fe-table tbody tr{border-bottom:0}
#fe-table tbody tr:hover{background:none}
#fe-table tbody tr:hover td{background:var(--hover)}
#fe-table tbody tr.selected td{background:var(--on)}
#fe-table tbody td{height:34px}
/* Row height per detail level; it wins over Compact, which only sets level 3. */
#fe[data-density="1"] #fe-table tbody td{height:52px}
#fe[data-density="2"] #fe-table tbody td{height:44px}
#fe[data-density="4"] #fe-table tbody td{height:var(--ctl-md)}
#fe[data-density="5"] #fe-table tbody td{height:23px}
#fe-table tbody td:first-child{border-radius:var(--r-md) 0 0 var(--r-md)}
#fe-table tbody td:last-child{border-radius:0 var(--row-r) var(--row-r) 0}
#fe-scroll{flex:1;overflow-y:auto;transform-origin:top left;padding:0 var(--sp-3);scroll-padding-top:var(--fe-th-h,0px)}
.fe-row.selected .fe-nm{color:var(--tx)}
.fe-tile.selected{background:var(--on);border-color:transparent}

/* One row and one floating surface. Every list row (Places, Saved, Notes,
   History, the path menu, context menus) shares a height, inset, corner,
   icon size, text size and hover wash; in the sidebar a row sits 6px in from
   the card edge, in a menu the menu's own 6px padding gives the same inset.
   Every popover, menu, tip and the Contents card share one surface. Notes
   rows grow to fit a tag line but keep the inset and corners. */
:root{--bg:oklch(0.172 0.016 255);--s1:oklch(0.2 0.016 255);--s2:oklch(0.268 0.016 255);--s3:oklch(0.34 0.016 255);--bd:oklch(0.325 0.016 255);--bd2:oklch(0.42 0.016 255);--tx:oklch(0.945 0.008 255);--mt:oklch(0.785 0.014 255);--dm:oklch(0.69 0.014 255);--ac:oklch(.80 .095 262);--tx-on-ac:oklch(0.19 0.016 255);--dir:oklch(.80 .060 250);--hover:color-mix(in srgb,var(--tx) 6%,transparent);--on:color-mix(in srgb,var(--ac) 18%,transparent);--card:color-mix(in srgb,var(--s1),var(--s2) 62%);--t-fast:${140}ms;--t-base:${240}ms;--t-slow:${360}ms;--ease:${la};--mono:'SF Mono',Menlo,Consolas,monospace;--font-text:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;--font-head:var(--font-text);--nc-red:oklch(.74 .12 22);--nc-orange:oklch(.78 .105 52);--nc-yellow:oklch(.84 .105 95);--nc-green:oklch(.78 .10 150);--nc-teal:oklch(.78 .085 188);--nc-blue:oklch(.77 .095 252);--nc-purple:oklch(.77 .095 300);--nc-pink:oklch(.78 .10 352);--fs-xs:calc(10.5px * var(--ui-text-scale,1));--fs-sm:calc(11.5px * var(--ui-text-scale,1));--fs-md:calc(12.5px * var(--ui-text-scale,1));--fs-lg:calc(13px * var(--ui-text-scale,1));--fs-xl:calc(15.5px * var(--ui-text-scale,1));--row-h:32px;--row-r:8px;--row-px:10px;--row-gap:var(--sp-4);--row-ic:16px;--row-fs:var(--fs-lg);--pop-r:14px;--pop-pad:6px;--pop-bd:transparent;--pop-blur:blur(16px) saturate(1.2)}
#fe[data-theme="light"],html:has(#fe[data-theme="light"]){
  /* Daylight: a hairline of shade and a longer shadow. */
  --lift:0 0 0 .5px rgb(var(--ink) / .16),0 1px 2px rgb(var(--ink) / .16),0 2px 5px -1px rgb(var(--ink) / .10);
  --sheet-sh:inset 0 .5px 0 rgb(var(--paper)),0 0 0 .5px rgb(var(--ink) / .09),0 20px 50px -24px rgb(var(--ink) / .35);
  --glass:rgb(var(--paper) / .74);--group:rgb(var(--paper) / .7);--foot-glass:rgb(var(--paper) / .42);--foot-line:rgb(var(--paper) / .8);--side:color-mix(in oklab,var(--ground) 88%,var(--g1));
  --field:rgb(var(--paper) / .82);--field-sh:inset 0 .5px 0 rgb(var(--paper)),0 0 0 .5px rgb(var(--ink) / .16),0 1px 3px rgb(var(--ink) / .10);
  --well:rgb(var(--ink) / .06);--raise:rgb(var(--paper) / .95);
  --tone-ok:oklch(.48 .12 145);--tone-warn:oklch(.47 .12 60);--tone-danger:oklch(.51 .18 27);--danger:oklch(.51 .18 27);
  --syn-kw:oklch(.47 .12 35);--syn-str:oklch(.46 .085 135);--syn-type:oklch(.46 .07 205);--syn-builtin:oklch(.48 .10 55);
  --syn-lit:oklch(.46 .10 255);--syn-num:oklch(.50 .10 75);--syn-var:oklch(.46 .11 300);--syn-deco:oklch(.50 .10 75);
  --syn-fn:oklch(.44 .12 264);--syn-regex:oklch(.46 .08 155);--syn-key:oklch(.44 .11 255);--syn-section:oklch(.46 .11 300);
  --syn-add:oklch(.47 .11 145);--syn-del:oklch(.50 .15 27);
  --pop-sh:0 0 0 .5px rgb(var(--ink) / .16),0 3px 8px rgb(var(--ink) / .10),0 28px 60px -14px rgb(var(--ink) / .42)}
/* The component system's scales (docs/plan/component-system.md, sections 4
   and 5). Declared on #fe too, so tokens built from palette colours pick up
   the light theme's values rather than the root's. */
:root,#fe{
  --sp-1:2px;--sp-2:4px;--sp-3:6px;--sp-4:8px;--sp-5:12px;--sp-6:16px;--sp-7:20px;--sp-8:24px;--sp-9:32px;
  --ctl-xs:18px;--ctl-sm:22px;--ctl-md:28px;--ctl-lg:32px;--bar-h:40px;
  /* Settings' live preview: its height in a window and when docked or narrow, and how far the parts a page is not about fade. */
  --pv-h:184px;--pv-h-sm:148px;--pv-dim:.35;
  /* Every bar: its controls start this far from its edge, sit --sp-2 apart, and carry icons this big. */
  --gut:var(--sp-4);--ic:16px;
  /* Corners nest: a sheet is 16, what sits 8 inside it is 8, a tray is 10 and the thumb in it 7. */
  --r-xs:5px;--r-in:7px;--r-sm:8px;--r-md:10px;--r-lg:12px;--r-sheet:16px;--r-full:999px;
  /* Tints of the accent: what is on or wants a press, a quiet wash behind quoted parts, and the line round them. */
  --soft:color-mix(in srgb,var(--ac) 13%,transparent);--soft2:color-mix(in srgb,var(--ac) 22%,transparent);
  --wash:color-mix(in srgb,var(--ac) 6%,transparent);--rule:color-mix(in srgb,var(--ac) 16%,var(--bd));
  /* The title row above the sheet and the foot below it. */
  --head-h:44px;--foot-h:34px;
  --z-sticky:5;--z-panel:30;--z-popover:300;--z-overlay:400;--z-command:500;--z-toast:600;--z-tip:700;--z-step:10;
  --t-arrive:${320}ms;--t-flash:1s;--t-pulse:1.6s;--t-off:1ms;
  /* Shadow and scrim ink, plain white, and a few fixed colours: the danger red, text on gold, the theme thumbnails. */
  --ink:4 5 9;--paper:255 255 255;--danger:oklch(.72 .16 27);--tx-on-gold:#0d1117;--thumb-dark:#1c2328;--thumb-dark-2:#131a1e;--thumb-light:#f4f6f8;--thumb-light-2:#e2e7eb;
  /* Syntax colours; the light theme sets its own below. */
  --syn-kw:oklch(.77 .095 38);--syn-str:oklch(.80 .075 128);--syn-type:oklch(.80 .06 200);--syn-builtin:oklch(.80 .08 62);
  --syn-lit:oklch(.80 .06 250);--syn-num:oklch(.84 .085 88);--syn-var:oklch(.80 .065 295);--syn-deco:oklch(.80 .08 80);
  --syn-fn:oklch(.82 .065 262);--syn-regex:oklch(.80 .07 150);--syn-key:oklch(.82 .06 250);--syn-section:oklch(.80 .065 295);
  --syn-add:oklch(.78 .10 142);--syn-del:oklch(.75 .12 27);
  /* Problems stay louder than the quiet colours round them. */
  --tone-ok:oklch(.76 .12 145);--tone-warn:oklch(.79 .13 70);--tone-danger:oklch(.72 .16 27);--tone-info:var(--nc-blue);
  --gold:oklch(.83 .115 80);--green:oklch(.78 .12 152);
  --shade:color-mix(in srgb,var(--tx) 7%,transparent);--shade2:color-mix(in srgb,var(--tx) 13%,transparent);
  /* The sky behind the window. The glows and the ground are in sky.ts; the grain is too faint to notice and keeps a
     slow fade from showing as bands. */
  --grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .05 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E");
  --sky-own:var(--grain),var(--glow1),var(--glow2),var(--glow3),var(--ground);
  --sky:var(--grain) fixed,var(--glow1) fixed,var(--glow2) fixed,var(--glow3) fixed,var(--ground);
  /* What you read lies on a pane of tinted glass. A bar that rows slide under paints pane, which is the same glass
     and the same sky with nothing showing through, so it has no band of its own. */
  --glass:color-mix(in oklab,color-mix(in oklab,var(--s1) 88%,var(--g2)) 50%,transparent);--pane:linear-gradient(var(--glass),var(--glass)),var(--sky);
  /* A group of rows lies on the pane; a switch that is off is a track pressed into whatever it is on. */
  --group:rgb(var(--paper) / .05);--track:color-mix(in srgb,var(--tx) 20%,transparent);
  --foot-glass:color-mix(in oklab,var(--glass) 52%,transparent);--foot-line:rgb(var(--paper) / .07);
  --side:color-mix(in oklab,var(--ground) 92%,var(--g1));--lit:color-mix(in oklab,var(--card) 84%,var(--g3));
  --veil:rgb(var(--ink) / .68);--desk-tx:var(--tx);--desk-mt:color-mix(in oklab,var(--mt) 85%,var(--tx));--desk-dm:color-mix(in oklab,var(--dm) 20%,var(--mt));
  /* What is raised catches light on its top edge: the pane, a chosen control, and a field you type in. A tray is a faint tint. */
  --lift:inset 0 .5px 0 rgb(var(--paper) / .16),0 0 0 .5px rgb(var(--paper) / .07),0 1px 3px rgb(var(--ink) / .3);
  --sheet-sh:inset 0 .5px 0 rgb(var(--paper) / .16),0 0 0 .5px rgb(var(--paper) / .06),0 18px 50px -20px rgb(var(--ink) / .55);
  /* A small sheet among others: the same edge, a shadow short enough to stay in its gap. */
  --card-sh:var(--lift),0 10px 20px -14px rgb(var(--ink) / .4);
  --field:rgb(var(--paper) / .085);--field-sh:var(--lift);--ring:0 0 0 1.5px var(--ac),0 0 0 5px color-mix(in oklab,var(--ac) 20%,transparent);
  --well:rgb(var(--paper) / .055);--raise:rgb(var(--paper) / .13);
  --pop-bg:color-mix(in srgb,var(--lit) 96%,transparent);
  --pop-sh:inset 0 .5px 0 rgb(var(--paper) / .18),0 0 0 .5px rgb(var(--ink) / .8),0 4px 10px rgb(var(--ink) / .3),0 24px 56px -12px rgb(var(--ink) / .8);
  --type-micro:var(--fs-sm);--type-small:var(--fs-md);--type-ui:var(--fs-lg);--type-ui-strong:var(--fs-lg);--type-title:var(--fs-xl)}
/* While a page boots nothing eases in: the first frames show it settled (main.ts drops data-booting two frames in). */
#fe[data-booting]{--t-fast:0ms;--t-base:0ms;--t-slow:0ms}
.fe-si,.fe-bm-item,.fe-dd-item,.fe-ctx-item{min-height:var(--row-h);margin:0 var(--gut);padding:0 var(--row-px);gap:var(--row-gap);
  border-radius:var(--row-r);font-size:var(--row-fs);transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.fe-dd-item,.fe-ctx-item{margin:0}
button.fe-si{border:0;background:none;font:inherit;text-align:left;cursor:pointer;width:auto;display:flex}
.fe-si > svg,.fe-si-link > svg,.fe-dd-item > svg,.fe-ctx-item > svg{width:var(--row-ic);height:var(--row-ic);flex:none}
.fe-sl{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1;font-size:var(--row-fs)}
.fe-si-link{display:flex;align-items:center;flex:1;color:inherit;text-decoration:none;min-width:0;transition:color var(--t-fast);padding:0;gap:var(--row-gap);min-height:var(--row-h)}
.fe-nt-item .fe-si-link{padding-left:var(--sp-5);padding:var(--sp-3) 0}
.fe-pl-item .fe-drag-h,.fe-nt-item .fe-drag-h{position:absolute;left:-7px;top:0;bottom:0;padding:0;width:8px;justify-content:center}

/* A note row's actions float over the end of the title, which fades out under
   them, so nothing moves under the pointer on hover. In a narrow sidebar only delete
   shows; colour and open-in-tab stay in the right-click menu. */
.fe-nt-item .fe-nt-acts{position:absolute;top:50%;transform:translateY(-50%);display:flex;align-items:center;opacity:0;pointer-events:none;transition:opacity var(--t-fast);right:4px;border-radius:0 var(--row-r) var(--row-r) 0;padding-left:var(--sp-5)}
.fe-nt-item:is(:hover,:focus-within):not(:has(.editing)) > .fe-si-link{mask-image:linear-gradient(to left,transparent var(--acts,72px),black calc(var(--acts,72px) + 16px))}
.fe-nt-item:has(.editing) .fe-nt-acts{display:none}

#fe-lenses{flex:1;min-width:0;overflow-y:auto;padding:var(--sp-4) 0;container:lens/inline-size}
@container lens (max-width:200px){.fe-nt-props,.fe-nt-tab{display:none}.fe-nt-item{--acts:24px}}
/* A tag group is a plain section: one header row (chevron, colour, name,
   count) at the row inset, and its rows exactly like every other row. */
.fe-grp{margin:var(--sp-3) 0 0;padding:0;background:none;border-radius:0}
.fe-grp:not([open]){padding-bottom:0;padding:0}
.fe-grp .fe-bm-item{margin:0 var(--gut)}
.fe-grp > summary{list-style:none;cursor:pointer;min-height:var(--ctl-md);margin:0 var(--gut);padding:0 var(--row-px);border-radius:var(--row-r);gap:var(--sp-4);font-size:var(--fs-sm);transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease);text-transform:none;letter-spacing:0}
.fe-grp > summary:hover{background:var(--hover);color:var(--tx)}
.fe-grp > summary svg{width:12px;height:12px;opacity:.8}
.fe-sh{padding:var(--sp-4) calc(var(--gut) + var(--row-px)) var(--sp-2);text-transform:none;letter-spacing:0}
.fe-hint{font-size:var(--fs-md);color:var(--dm);font-style:italic;line-height:1.7;padding:var(--sp-3) var(--sp-6)}
.fe-lens-tags{display:flex;flex-wrap:wrap;gap:var(--sp-2);padding:0 var(--gut) var(--sp-4)}
.fe-nt-marks{display:flex;flex-wrap:wrap;gap:var(--sp-2);margin-top:2px}.fe-nt-mark{display:inline-flex;align-items:center;gap:var(--sp-1);font-size:var(--fs-xs);color:var(--dm)}.fe-nt-mark svg{width:11px;height:11px;flex:none}.fe-nt-mark.rem.missed{color:var(--gold)}.fe-nt-mark.agent{color:var(--nc-purple)}
.fe-chip-rem.missed,.fe-chip-exp.expired{color:var(--gold)}.fe-chip-url-t{max-width:22ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-tc{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:var(--sp-1) var(--sp-5);padding:var(--sp-2) var(--sp-6) var(--sp-4)}.fe-tc-row{display:flex;align-items:center;gap:var(--sp-3);min-width:0}.fe-tc-row .tb{flex:1;min-width:0}.fe-tc-n{flex:none;width:56px;text-align:right;color:var(--dm);font-size:var(--fs-sm);white-space:nowrap}.fe-tc-sw{display:inline-flex;align-items:center;justify-content:center;width:var(--ctl-md);height:var(--ctl-md);padding:0;border:0;background:none;border-radius:var(--r-sm);cursor:pointer}.fe-tc-sw:hover{background:var(--hover)}.fe-tc-sw i{width:14px;height:14px;border-radius:50%;background:var(--dot);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--tx) 25%,transparent)}
.fe-exp-presets{display:flex;gap:var(--sp-2);flex-wrap:wrap}.fe-rem{min-width:240px}.fe-rem-form{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-2)}.fe-rem-acts{display:flex;gap:var(--sp-2);margin-top:var(--sp-2)}
.fe-hp-wait.faded{opacity:.55}.fe-hp-wait[data-kind="reminder"] .fe-hp-link-tags i{color:var(--gold)}
.fe-clash-btn{color:var(--gold);flex:none}.fe-pl-item.fe-clash .fe-pl-label{color:var(--gold)}.fe-clash-menu{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-2)}
.fe-where{padding:0 var(--gut) var(--sp-3) calc(var(--gut) + var(--row-px));font-size:var(--fs-sm);color:var(--dm);line-height:1.35}.fe-where[hidden]{display:none}.fe-where[data-state="unreachable"],.fe-where[data-state="trouble"]{color:var(--gold)}.fe-where .btn{margin-left:var(--sp-2)}
/* Saved and Notes: the lens's own buttons, icon only, left of one search
   box that carries a Names/Deep switch; the tag chips scroll in a row below. */
.fe-lens-tools{padding:0 var(--gut) var(--sp-4)}
.fe-lens-ib{flex:none}

a.fe-lens-ib:not([href]){opacity:.45;pointer-events:none}
.fe-lens-box{position:relative;flex:1;min-width:0}
.fe-lens-box #fe-lens-filter{width:100%;margin:0;padding-right:64px}
.fe-lens-depth{color:var(--tx);position:absolute;right:3px;top:50%;transform:translateY(-50%)}
.fe-docs-tags{display:contents}
#fe-lens-tags .fe-lens-tag,#fe-lens-colours .fe-lens-tag{flex:none;white-space:nowrap}
#fe-lens-colours[hidden]{display:none}/* A saved row is one quiet line: the name, then a tag count that gives way to
   the row's icon buttons on hover. Path and tags live in the hover card. */
.fe-pl-meta{display:inline-flex;align-items:center;gap:var(--sp-1);margin-left:auto;padding-right:var(--sp-1);flex:none;font-size:var(--fs-xs);color:var(--dm)}
.fe-pl-meta svg{width:11px;height:11px;opacity:1}
.fe-pl-item:hover .fe-pl-meta,.fe-pl-item:focus-within .fe-pl-meta{display:none}
.fe-pl-item .fe-tag-btn,.fe-pl-item .fe-rm-btn{opacity:1}
.fe-pl-item:not(:hover):not(:focus-within) .fe-tag-btn,.fe-pl-item:not(:hover):not(:focus-within) .fe-rm-btn{display:none}

.fe-pl-item:has(.fe-pl-hit){flex-wrap:wrap}
.fe-pl-hit{flex-basis:100%;padding:0 0 var(--sp-2) 29px;margin-top:-4px;font-size:var(--fs-sm);color:var(--dm);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#fe-sv-card{position:fixed;z-index:var(--z-popover);pointer-events:none;width:230px;padding:var(--sp-4) var(--sp-4);display:flex;flex-direction:column;gap:var(--sp-2);border:1px solid var(--pop-bd);border-radius:10px;
  background:var(--pop-bg);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur);font-size:var(--fs-sm);color:var(--mt);line-height:1.45}
#fe-sv-card[hidden]{display:none}
#fe-sv-card b{color:var(--tx);font-size:var(--fs-md);font-weight:600;overflow-wrap:anywhere}
.fe-svc-path{overflow-wrap:anywhere}
.fe-svc-tags{display:flex;flex-wrap:wrap;gap:var(--sp-2);padding-top:var(--sp-1)}
.fe-svc-hint{color:var(--dm);font-size:var(--fs-xs)}
/* A note row: a colour bar and tinted icon for a coloured note, the title with
   its tags as small chips beneath, and the pin in the end slot until hover. */
.fe-nt-item.coloured::before{content:'';position:absolute;left:0;top:7px;bottom:7px;width:3px;border-radius:2px;background:var(--c);display:none}
.fe-nt-item.coloured .fe-si-link > svg{color:var(--c);opacity:1}
.fe-nt-item.two .fe-si-link{align-items:center;padding:0}
.fe-nt-item.two .fe-si-link > svg{margin-top:0}
#fe-lens-notes.trashing .fe-lens-box,#fe-lens-notes.trashing #fe-lens-tags,#fe-lens-notes.trashing #fe-lens-colours{display:none}
.fe-nt-trashed .fe-si-link{padding:var(--sp-3) 0;align-items:flex-start;cursor:default}
.fe-nt-trashed .fe-si-link>svg{margin-top:var(--sp-1)}
.fe-nt-when{font-size:var(--fs-sm);color:var(--dm);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fe-nt-trashed .fe-nt-restore,.fe-nt-trashed .fe-nt-purge{flex:none}
.fe-nt-trashed .fe-nt-when{white-space:normal}
.fe-nt-main{display:flex;flex-direction:column;min-width:0;flex:1 1 0;gap:var(--sp-2)}
.fe-nt-tags{font-size:var(--fs-sm);color:var(--mt);display:flex;gap:var(--sp-2);flex-wrap:nowrap;overflow:hidden}
.fe-nt-tag{display:inline-flex;align-items:center;gap:var(--sp-2);height:16px;border-radius:var(--r-full);font-size:var(--fs-xs);color:var(--mt);white-space:nowrap;flex:none}
@container lens (max-width:480px){.fe-nt-tag b{display:none}.fe-nt-tag:nth-child(n+5){display:none}}
.fe-nt-tag i{width:7px;height:7px;border-radius:50%;flex:none;background:var(--dot)}
.fe-nt-tag b{font-weight:400}
.fe-nt-item .fe-nt-pin{display:inline-flex;margin-left:auto;padding-right:var(--sp-2);color:var(--gold);flex:none}
.fe-nt-item .fe-nt-pin svg{width:12px;height:12px;opacity:1}
.fe-nt-item:hover .fe-nt-pin,.fe-nt-item:focus-within .fe-nt-pin{visibility:hidden}

.fe-nt-grp{gap:var(--sp-4);width:calc(100% - 12px);height:26px;margin:var(--sp-4) var(--sp-3) var(--sp-1);padding:0 var(--row-px);border:0;border-radius:var(--row-r);background:none;cursor:pointer;text-align:left;font-family:var(--font-head);font-size:var(--fs-md);font-weight:600;color:var(--mt)}
.fe-nt-grp:first-child{margin-top:0}
.fe-nt-grp:hover{background:var(--hover);color:var(--tx)}
.fe-nt-grp .fe-grp-n{letter-spacing:0}
.fe-nt-grp-pin{display:inline-flex;color:var(--gold)}
.fe-nt-grp-pin svg{width:12px;height:12px}
/* Where a dragged note would land: a line above or below a row, a ring on a group header. Drawn as shadows so nothing moves. */
.fe-nt-item.drop-before{box-shadow:inset 0 2px 0 var(--ac)}
.fe-nt-item.drop-after{box-shadow:inset 0 -2px 0 var(--ac)}
.fe-nt-grp.drop-in,.fe-nt-pinzone.drop-in{box-shadow:inset 0 0 0 1px var(--ac);color:var(--tx)}
.fe-nt-pinzone{display:flex;align-items:center;gap:var(--sp-2);height:var(--ctl-md);margin:0 var(--gut) var(--sp-2);padding:0 var(--row-px);border:1px dashed var(--bd2);border-radius:var(--row-r);color:var(--dm);font-size:var(--fs-sm);animation:fe-rise var(--t-fast) var(--ease)}
#fe-crumb-menu,#fe-ctx,.fe-ctx,.fe-pmenu,#fe-tip,#fe-hint,#fe-allow,.fe-bug,#fe-toc-rail,#fe-toast{
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);
  backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur);color:var(--tx)}
#fe-crumb-menu,#fe-ctx,.fe-ctx,.fe-pmenu,#fe-tip,#fe-allow,.fe-bug,#fe-toc-rail{border-radius:var(--pop-r)}
#fe-crumb-menu,#fe-ctx,.fe-ctx{padding:var(--pop-pad)}
#fe-hint{position:fixed;top:0;left:0;z-index:var(--z-popover);max-width:320px;pointer-events:none;background:var(--s2);color:var(--tx);border:1px solid var(--bd);font-size:var(--fs-md);line-height:1.4;white-space:pre-line;opacity:0;transition:opacity var(--t-fast) ease-out;border-radius:var(--row-r);padding:var(--sp-2) var(--sp-4);border-color:transparent;box-shadow:var(--pop-sh)}
.fe-dd-search-wrap{border-bottom:1px solid var(--bd);padding:0 0 var(--sp-3);margin-bottom:var(--sp-2)}

.fe-dd-items{max-height:288px;overflow-y:auto;padding:0}
/* The icon buttons along a menu's top. */
.fe-ctx-bar{display:flex;align-items:center;gap:var(--sp-1);padding-bottom:var(--sp-2);margin-bottom:var(--sp-2);border-bottom:1px solid var(--bd)}
.fe-ctx-sep{height:1px;background:var(--bd);margin:var(--sp-2) var(--sp-2)}
.fe-toast-act{background:none;border:none;cursor:pointer;font:inherit;padding:0;text-decoration:underline;color:var(--ac)}
/* Contents is a quiet card, with a faint rail per heading level so the
   hierarchy reads at a glance. */
#fe-toc-rail{box-shadow:0 1px 2px rgb(var(--ink) / .05),0 4px 14px rgb(var(--ink) / .06)}
#fe-toc a{display:block;border-radius:var(--r-sm);color:var(--mt);text-decoration:none;padding:var(--sp-2) var(--sp-4) var(--sp-2) var(--sp-4);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;transition:color var(--t-fast) var(--ease),background var(--t-fast) var(--ease);margin:0 var(--sp-3);position:relative}
#fe-toc a.fe-toc-h2,#fe-toc a.fe-toc-h3,#fe-toc a.fe-toc-h4{--rail:color-mix(in srgb,var(--bd2) 55%,transparent)}
#fe-toc a.fe-toc-h2::before,#fe-toc a.fe-toc-h3::before,#fe-toc a.fe-toc-h4::before{content:'';position:absolute;inset:0 auto 0 0;width:44px;pointer-events:none;
  background:linear-gradient(var(--rail),var(--rail)) 13px 0/1px 100% no-repeat}
#fe-toc a.fe-toc-h3::before,#fe-toc a.fe-toc-h4::before{background:linear-gradient(var(--rail),var(--rail)) 13px 0/1px 100% no-repeat,linear-gradient(var(--rail),var(--rail)) 25px 0/1px 100% no-repeat}
#fe-toc a.fe-toc-h4::before{background:linear-gradient(var(--rail),var(--rail)) 13px 0/1px 100% no-repeat,linear-gradient(var(--rail),var(--rail)) 25px 0/1px 100% no-repeat,linear-gradient(var(--rail),var(--rail)) 37px 0/1px 100% no-repeat}

/* Motion. Things that appear fade and settle from a few pixels away; a
   folded group's body eases its height; the lens that takes over the
   sidebar slides in from the side it was picked on. One duration family
   (--t-fast, --t-base) and one ease. Reduced motion snaps everything. */
@keyframes fe-rise{from{opacity:0;transform:translateY(-4px) scale(.985)}to{opacity:1;transform:none}}
@keyframes fe-fade{from{opacity:0}to{opacity:1}}
@keyframes fe-lens-in{from{opacity:0;transform:translateX(calc(var(--way,-1) * 14px))}to{opacity:1;transform:none}}
@keyframes fe-dock-in{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}
.fe-lens.entering{animation:fe-lens-in var(--t-base) var(--ease)}
#fe-qlook.side{container:ql-docked / inline-size;overflow:hidden;position:relative;inset:auto;z-index:1;flex:none;width:420px;max-width:80vw;align-items:stretch;justify-content:stretch;margin-left:var(--sp-4);animation:fe-dock-in var(--t-base) var(--ease);border:0;border-radius:var(--r-sheet);box-shadow:var(--sheet-sh)}
.fe-sh-collapse svg{transition:transform var(--t-fast) var(--ease)}
/* Settings and Help read as a page: the title across the top, the sections
   listed on the left the way the sidebar lists lenses, the pane on the right.
   In Settings each row names the setting, says what it changes and keeps its
   control on the right; rows sit in cards by subject. */
.fe-set-h{justify-content:space-between;min-height:var(--bar-h);padding:var(--sp-4) var(--sp-6) var(--sp-2)}
.fe-set{display:flex;align-items:center;gap:var(--sp-6);min-height:52px;padding:var(--sp-4) var(--sp-6);border-top:1px solid var(--shade)}
.fe-set-h + .fe-set{border-top:0}
.fe-set-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--sp-1)}
.fe-set-l{font-size:var(--row-fs);color:var(--tx)}
.fe-set-key{display:inline-flex;align-items:center;margin-left:var(--sp-3);padding:0 var(--sp-2);border:1px solid var(--bd2);border-radius:var(--r-xs);font:500 var(--fs-xs) var(--mono);color:var(--dm);vertical-align:middle}
.fe-set-d{font-size:var(--fs-md);color:var(--dm);line-height:1.35}
.fe-set-c .fe-st-input{width:260px;max-width:100%}
.fe-set-note{padding:var(--sp-1) var(--sp-6) var(--sp-4);font-size:var(--fs-md);color:var(--dm);line-height:1.5}
.fe-set-note:empty{display:none}
.fe-set-card #fe-st-rules-list,.fe-set-card .fe-rule-try{margin:0 var(--sp-6)}
.fe-set-danger{color:var(--nc-red)}

.fe-switch{appearance:none;-webkit-appearance:none;position:relative;flex:none;width:34px;height:20px;margin:0;border-radius:10px;
  background:var(--track);cursor:pointer;transition:background var(--t-fast) var(--ease)}
.fe-switch::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:rgb(var(--paper));
  box-shadow:0 1px 2px rgb(var(--ink) / .3);transition:transform var(--t-fast) var(--ease),background var(--t-fast) var(--ease)}
.fe-switch:checked{background:var(--ac)}
.fe-switch:checked::after{transform:translateX(14px);background:var(--tx-on-ac)}
.fe-switch:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
.fe-set-sw:hover{background:var(--hover)}
.fe-set-sw:has(input:checked){background:var(--on);color:var(--tx)}
.fe-set-sw input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.fe-set-sw-chip{width:40px;height:26px;border-radius:7px;background:linear-gradient(135deg,var(--b) 55%,var(--a) 55%);box-shadow:inset 0 0 0 1px var(--bd2)}
/* Editing: the reading width applies to Raw and Rich; Split gives each side
   half the pane and its own scroll. Problems mark their row in the gutter. */
#fe-fe-col{margin:0 auto;padding:var(--sp-7) 28px 120px;max-width:none}
#fe.fe-column-xl #fe-fe-col{max-width:150ch}
#fe.fe-column-lg #fe-fe-col{max-width:130ch}
#fe.fe-column-md #fe-fe-col{max-width:80ch}
[data-mode="split"] #fe-fe-scroll{overflow:hidden}
#fe [data-mode="split"] #fe-fe-col{max-width:none;height:100%;display:grid;grid-template-columns:minmax(0,var(--split,60%)) 9px minmax(0,1fr);padding:0}
/* Spacing on the text side is border, not padding: the typing layer is placed
   against the padding box, so padding would shift it off the painted text. */
[data-mode="split"] #fe-fe-src{overflow:auto;padding:0 var(--sp-7) 120px 0;border-top:24px solid transparent;border-left:12px solid transparent}
/* Its own pane holds a line too long for it and scrolls, so the text never runs under the rendered side. */
#fe [data-mode="split"] #fe-fe-src{width:auto;min-width:0!important}
[data-mode="split"] #fe-fe-view{overflow:auto;padding:var(--sp-7) 28px 120px}
#fe-fe-rz{display:none}
/* A line at rest, so the two panes read as two and the place to drag is seen. */
:is(#fe-fe-rz,#fe-ed-rz):not(:hover,.drag,:focus-visible){background:linear-gradient(var(--bd2),var(--bd2)) center/1px 100% no-repeat}
[data-mode="split"] #fe-fe-rz{display:block}
#fe-fe-diag[hidden]{display:none}
.fe-fe-rich{padding:0}
[data-mode="rich"] #fe-fe-view,[data-mode="split"] #fe-fe-view{animation:fe-fade var(--t-base) var(--ease)}
.fe-html-frame{display:block;width:100%;height:calc(100vh - 210px);min-height:320px;border:1px solid var(--bd);border-radius:var(--row-r);background:rgb(var(--paper))}
.fe-yaml-sep{border:0;border-top:1px dashed var(--bd);margin:var(--sp-5) 0}
.fe-fe-row.err,.fe-cl.err{background:color-mix(in srgb,var(--nc-red) 8%,transparent)}
.fe-fe-row.warn,.fe-cl.warn{background:color-mix(in srgb,var(--nc-orange) 7%,transparent)}
.fe-fe-row.err .fe-fe-ln,.fe-cl.err .fe-cl-n{color:var(--nc-red);font-weight:600}
.fe-fe-row.warn .fe-fe-ln,.fe-cl.warn .fe-cl-n{color:var(--nc-orange);font-weight:600}
.fe-fe-row.err .fe-fe-code,.fe-cl.err .fe-cl-t{text-decoration:underline wavy color-mix(in srgb,var(--nc-red) 70%,transparent);text-underline-offset:3px}
.fe-cl.at{background:color-mix(in srgb,var(--gold) 13%,transparent)}
.fe-cl.at .fe-cl-n{background:color-mix(in srgb,var(--gold) 13%,var(--card));color:var(--tx)}
.fe-cl-n{cursor:pointer}
.fe-cl-n:hover{color:var(--tx)}
/* A name that can be looked up, under the pointer; and every use of the one being looked at. */
#fe-page.fe-sym-on{cursor:pointer}
::highlight(bfb-sym-hover){text-decoration:underline;text-decoration-color:var(--ac);text-underline-offset:3px}
::highlight(bfb-sym-uses){background-color:color-mix(in srgb,var(--ac) 22%,transparent)}
.fe-sym-k{flex:none;display:inline-grid;place-items:center;width:16px;height:16px;border-radius:var(--r-xs);font:600 10px/1 var(--mono);font-style:normal;color:color-mix(in srgb,var(--k,var(--mt)) 62%,var(--tx));background:color-mix(in srgb,var(--k,var(--mt)) 16%,transparent)}
.fe-sym-k:is([data-k="function"],[data-k="method"]){--k:var(--nc-purple)}
.fe-sym-k:is([data-k="class"],[data-k="enum"]){--k:var(--nc-orange)}
.fe-sym-k:is([data-k="interface"],[data-k="type"]){--k:var(--nc-blue)}
.fe-sym-k:is([data-k="const"],[data-k="local"]){--k:var(--nc-teal)}
#fe-toc a.fe-sym{display:flex;align-items:center;gap:var(--sp-3)}
#fe-toc a.fe-sym>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--mono);font-size:var(--fs-sm)}
#fe-toc a.fe-sym.in{padding-left:var(--sp-8)}
.fe-sym-card{width:min(560px,calc(100vw - 24px));max-height:min(460px,64vh);display:flex;flex-direction:column;overflow:hidden}
.fe-sym-head{display:flex;align-items:center;gap:var(--sp-3);flex:none;padding:var(--sp-3) var(--row-px)}
.fe-sym-head b{font-family:var(--mono);color:var(--tx);overflow:hidden;text-overflow:ellipsis}
.fe-sym-sub{color:var(--dm);font-size:var(--fs-sm);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-sym-card code{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:pre;font:var(--fs-sm)/1.5 var(--mono);color:var(--tx)}
.fe-sym-defs{flex:none}
.fe-sym-def{height:auto!important;padding-top:var(--sp-3)!important;padding-bottom:var(--sp-3)!important}
.fe-sym-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--sp-1)}
.fe-sym-where{display:flex;align-items:center;gap:var(--sp-2);color:var(--mt);font-size:var(--fs-sm)}
.fe-sym-where b{font-weight:500;color:var(--dm);margin-left:calc(-1 * var(--sp-2))}
.fe-sym-where svg{width:12px;height:12px}
.fe-sym-doc{color:var(--mt);font-size:var(--fs-sm);line-height:1.45;white-space:pre-line;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}
.fe-sym-doc.alone{padding:0 var(--row-px) var(--sp-3)}
.fe-sym-h{flex:none;margin-top:var(--sp-2);padding:var(--sp-3) var(--row-px) var(--sp-1);border-top:1px solid var(--pop-bd);color:var(--dm);font-size:var(--fs-xs)}
.fe-sym-uses{flex:1;min-height:0;overflow-y:auto}
.fe-sym-uses .row{min-height:24px}
.fe-sym-n{flex:none;min-width:4ch;text-align:right;color:var(--dm);font:var(--fs-sm) var(--mono)}
.fe-sym-uses [data-here] .fe-sym-n{color:var(--ac);font-weight:600}
.fe-cl.flash{background:var(--on);transition:background var(--t-flash) var(--ease)}
.fe-fe-diag.error{color:var(--nc-red)}
.fe-fe-diag.warn{color:var(--nc-orange)}
.fe-diag{margin:0 0 var(--sp-5);font-size:var(--fs-md)}
.fe-diag > summary{cursor:pointer;padding:var(--sp-4) var(--sp-5);font-weight:600;list-style:none}
.fe-diag.error > summary{color:var(--nc-red)}
.fe-diag.warn > summary{color:var(--nc-orange)}
.fe-diag-row{display:flex;gap:var(--sp-4);width:100%;padding:var(--sp-2) var(--sp-5);border:0;background:none;color:var(--mt);font:inherit;text-align:left;cursor:pointer;border-top:1px solid color-mix(in srgb,var(--bd) 70%,transparent)}
.fe-diag-row:hover{background:var(--hover);color:var(--tx)}
.fe-diag-ln{flex:none;min-width:3ch;text-align:right;font-family:var(--mono);color:var(--dm)}
.fe-diag-row.error .fe-diag-ln{color:var(--nc-red)}
.fe-diag-row.warn .fe-diag-ln{color:var(--nc-orange)}
.fe-diag-more{display:block;padding:var(--sp-2) var(--sp-5) var(--sp-4);color:var(--dm)}
#fe-page > .fe-diag{margin:var(--sp-6) 48px 0}
`;var kl=`/* Search and Ask lenses: a form at the row inset, results as ordinary rows. */
.fe-tl-form{display:flex;flex-direction:column;gap:var(--sp-3);margin:0 var(--gut) var(--sp-4)}
.fe-tl-input{width:100%;resize:vertical}

/* Search: the composer, then results grouped by file. The large window is the same panel beside a preview. */
.fe-sq{display:flex;flex-direction:column;gap:var(--sp-2);margin:0 var(--gut) var(--sp-3)}
.fe-sq-in{position:relative}
.fe-sq-in>input{padding-right:calc(var(--sp-9) * 3 - var(--sp-2))}
.fe-sq-in>input::-webkit-search-cancel-button{display:none}
.fe-sq-in>input[aria-invalid]{border-color:var(--tone-danger)}
.fe-sq-modes b{font-weight:500}
.fe-sq-modes{position:absolute;right:5px;top:50%;transform:translateY(-50%);display:flex;font-family:var(--mono)}
.fe-sq-fault{margin:0 var(--sp-2);font-size:var(--fs-sm);color:var(--tone-danger);overflow-wrap:anywhere}
.fe-sq-row{display:flex;align-items:center;gap:var(--sp-2)}
.fe-sq-scope{min-width:0;flex:0 1 auto}
.fe-sq :is(.fe-dd,.fe-dd-btn),.fe-sq-status :is(.fe-dd,.fe-dd-btn){width:auto;min-width:0;max-width:100%}
.fe-sq-row>.fe-dd{flex:none}
.fe-sq-status[hidden]{display:none}
.fe-sq-status .fe-dd-btn{background:none;box-shadow:none;border-color:transparent;font-size:var(--fs-sm)}
.fe-sq-row>[data-filter]{margin-left:auto}
.fe-sq-size{display:none}
.fe-srch-win .fe-sq-size{display:inline-flex}
.fe-srch-win .fe-sq-large{display:none}
.fe-sq-chips{display:flex;flex-wrap:wrap;gap:var(--sp-2)}
.fe-sq-chips[hidden],.fe-sq-sort[hidden],.fe-sq-fault[hidden]{display:none}
.fe-sq-status{display:flex;align-items:center;gap:var(--sp-2);min-height:var(--ctl-sm);margin:0 var(--gut) var(--sp-2);padding-left:var(--row-px);font-size:var(--fs-sm);color:var(--dm)}
.fe-sq-status>#fe-srch-status{flex:1;min-width:0;font-variant-numeric:tabular-nums}
.fe-sq-busy .fe-sq-in::after{content:'';position:absolute;left:8px;right:8px;bottom:0;height:var(--sp-1);background:linear-gradient(90deg,transparent,var(--ac),transparent) 0 0/40% 100% no-repeat;animation:fe-sq-run calc(var(--t-slow) * 4) var(--ease) infinite}
@keyframes fe-sq-run{from{background-position:-60% 0}to{background-position:160% 0}}
.fe-sq-sheet{width:min(320px,calc(100vw - 24px));display:flex;flex-direction:column;gap:var(--sp-5);padding:var(--sp-6)}
.fe-sq-f{display:grid;grid-template-columns:84px minmax(0,1fr);align-items:center;gap:var(--sp-4);font-size:var(--fs-md);color:var(--mt)}
.fe-sq-opts{display:flex;flex-wrap:wrap;gap:var(--sp-2)}
.fe-srch-sect{margin:var(--sp-4) var(--sp-3) var(--sp-1);padding:0 var(--row-px)}
.fe-srch-f+.fe-srch-f{margin-top:var(--sp-3)}
#fe-srch-list .row{width:auto;height:auto;margin:0 var(--gut);padding:var(--sp-2) var(--row-px);gap:var(--row-gap);border:0;border-radius:var(--row-r);background:none;color:var(--tx);font:inherit;font-size:var(--row-fs);text-align:left;text-decoration:none;cursor:pointer}
#fe-srch-list .row:hover{background:var(--hover)}
#fe-srch-list .row.on{background:var(--soft)}
#fe-srch-list .row:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.fe-srch-file{display:flex;align-items:flex-start;min-height:var(--ctl-md)}
.fe-srch-file>svg{flex:none}
.fe-srch-tx{display:flex;flex-direction:column;min-width:0;flex:1;line-height:1.35}
.fe-srch-file .fe-sl{white-space:normal;overflow-wrap:anywhere;font-weight:550}
.fe-srch-dir{font-size:var(--fs-sm);color:var(--dm);overflow-wrap:anywhere}
#fe-srch-list .fe-srch-line{display:grid;min-height:0;padding-block:var(--sp-1)}
.fe-srch-line{grid-template-columns:34px minmax(0,1fr);align-items:baseline}
.fe-srch-no{font:var(--fs-xs) var(--mono);color:var(--dm);text-align:right;font-variant-numeric:tabular-nums}
.fe-srch-snip{font:var(--fs-sm)/1.45 var(--mono);color:var(--mt);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
#fe-srch mark,.fe-srch-ctx mark,.fe-pf-list mark{background:color-mix(in oklab,var(--nc-yellow) 34%,transparent);color:var(--tx);border-radius:var(--r-xs)}
.fe-srch-more{margin:var(--sp-1) var(--sp-3) var(--sp-2) calc(var(--sp-9) + var(--sp-7))}
.fe-srch-none{display:flex;flex-wrap:wrap;gap:var(--sp-2);margin:var(--sp-2) var(--sp-5)}
.fe-srch-past{display:flex;align-items:center;padding-right:var(--sp-3)}
.fe-srch-past>.row{flex:1;min-width:0;display:flex;align-items:center}
.fe-srch-past .fe-sl{white-space:normal;overflow-wrap:anywhere}
.fe-srch-past:not(:hover,:focus-within)>.btn{opacity:0}
.fe-srch-ex>.row{display:grid;grid-template-columns:minmax(88px,auto) minmax(0,1fr);align-items:baseline}
.fe-srch-ex code{font:var(--fs-sm) var(--mono);color:var(--ac)}
.fe-srch-ex span{font-size:var(--fs-sm);color:var(--mt)}
.fe-srch-box{position:relative;z-index:1;width:min(1240px,calc(100vw - 48px));height:min(860px,calc(100vh - 48px));display:grid;grid-template-columns:minmax(360px,5fr) minmax(0,7fr);overflow:hidden;padding:0}
.fe-srch-box[data-size="lg"]{width:90vw;height:90vh}
.fe-srch-box[data-size="xl"]{width:calc(100vw - 32px);height:calc(100vh - 32px)}
.fe-srch-left{min-height:0;min-width:0;border-right:1px solid var(--bd)}
.fe-srch-left>#fe-srch{height:100%;display:flex;flex-direction:column;padding-top:var(--sp-5)}
.fe-srch-left #fe-srch-list{flex:1;min-height:0;overflow:auto;padding-bottom:var(--sp-6)}
.fe-srch-left .fe-sq{margin-inline:var(--sp-5)}
.fe-srch-pv{display:flex;flex-direction:column;min-width:0;min-height:0}
.fe-srch-pv-h{flex:none;gap:var(--sp-4);padding:var(--sp-5) var(--sp-5) var(--sp-4) var(--sp-6)}
.fe-srch-pv-h[hidden]{display:none}
.fe-srch-pv-n{font-weight:600;overflow-wrap:anywhere}
.fe-srch-pv-h>.fe-srch-dir{flex:1;min-width:0}
.fe-srch-pv-b{flex:1;min-height:0;overflow:auto;--dm:var(--mt)}
.fe-srch-ctx{margin:0;padding:var(--sp-3) 0 var(--sp-8);background:none;border:0;font:var(--fs-md)/1.65 var(--mono);color:var(--mt)}
.fe-srch-cl{display:grid;grid-template-columns:56px minmax(0,1fr);gap:var(--sp-5);padding-right:var(--sp-6);white-space:pre-wrap;overflow-wrap:anywhere}
.fe-srch-cl>i{font-style:normal;text-align:right;color:var(--dm);opacity:.8;user-select:none}
.fe-srch-cl.at{background:var(--soft);color:var(--tx)}
@container dlg (max-width:720px){.fe-srch-box,.fe-srch-box[data-size]{width:calc(100vw - 12px);height:calc(100dvh - 12px);grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,3fr) minmax(0,2fr)}.fe-srch-left{border-right:0;border-bottom:1px solid var(--bd)}.fe-srch-win [data-sizes]{display:none}}
@media (prefers-reduced-motion:reduce){.fe-sq-busy .fe-sq-in::after{animation:none;background-size:100% 100%}}
/* Ask: a top row (model chip, new chat, history), the chat, and a composer
   pinned to the bottom of the lens. */
#fe-lenses:has(> #fe-lens-ask:not([hidden])){overflow:hidden;padding-bottom:0}
#fe-lens-ask:not([hidden]){display:flex;flex-direction:column;height:100%}
#fe-ask{flex:1;min-height:0;display:flex;flex-direction:column}
.fe-ask-top{position:relative;display:flex;align-items:center;gap:var(--sp-2);margin:0 var(--gut) var(--sp-3)}
.fe-ask-id{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:1px}
:is(#fe-side,#fe-ql-ask-pane) .fe-ask-top{flex-wrap:wrap;row-gap:var(--sp-1)}
:is(#fe-side,#fe-ql-ask-pane) .fe-ask-id{display:contents}
:is(#fe-side,#fe-ql-ask-pane) :is(.fe-ask-title,.fe-ask-id > .fe-ask-rename){flex:1;min-width:0}
:is(#fe-side,#fe-ql-ask-pane) .fe-ask-model{order:9;flex:1 1 100%}
.fe-ask-title{max-width:100%;padding:0 var(--sp-4);border:0;background:none;color:var(--tx);font:inherit;font-size:var(--fs-md);font-weight:600;line-height:1.35;text-align:left;cursor:text;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ask-title:disabled{cursor:default;color:var(--mt);font-weight:500}
.fe-ask-title:not(:disabled):hover{color:var(--ac)}
.fe-ask-title[hidden]{display:none}
.fe-ask-rename{width:100%;min-width:0;height:var(--ctl-sm)}
/* The model under the title: a small grey line that is still the picker. */
.fe-ask-model{position:relative;display:flex;align-items:center;gap:var(--sp-2);min-width:0;max-width:100%}
.fe-ask-model > .fe-dd{min-width:0}
/* Its light sits in the picker's own padding, so the two are one control. */
.fe-ask-model > .dot{position:absolute;left:var(--sp-4);pointer-events:none;z-index:1}
.fe-ask-model .fe-dd[data-quiet]:not([data-value="off"]) .fe-dd-btn{max-width:100%;color:var(--mt);padding-left:calc(var(--sp-4) + 7px + var(--sp-3))}
.fe-ask-cloud{flex:none;margin-left:auto}
.fe-ask-cloud[hidden]{display:none}
.fe-ask-model .dot,.fe-ask-status .dot{width:7px;height:7px;border-radius:50%;flex:none;background:var(--dm)}
.dot.ready{background:var(--green)}
.dot.cold{background:var(--gold)}
.dot.down,.dot.unavailable{background:var(--nc-red)}
.fe-ask-ib{position:relative;flex:none}

/* A count stands beside its icon, never on it. */
.btn[data-icon]:has(> .badge:not(:empty)){width:auto;padding:0 var(--sp-3);gap:var(--sp-2)}
.fe-ask-status{display:flex;align-items:center;gap:var(--sp-3);margin:0 var(--sp-6) var(--sp-4);font-size:var(--fs-sm);line-height:1.4;color:var(--mt);min-width:0}
#fe-ask-state{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.fe-ask-status[hidden]{display:none}
#fe-ask-thread{position:relative;flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:var(--sp-5);padding:var(--sp-2) calc(var(--gut) + var(--sp-4)) var(--sp-5)}
#fe-ask-thread:not(:has(.fe-ask-turn)){display:none}
.fe-ask-turn{position:relative;flex:none;display:flex;flex-direction:column;gap:var(--sp-3)}
.fe-ask-q{align-self:flex-end;max-width:88%;padding:var(--sp-3) var(--sp-4);border-radius:var(--pop-r) var(--pop-r) var(--r-xs) var(--pop-r);background:color-mix(in srgb,var(--ac) 16%,transparent);color:var(--tx);font-size:var(--fs-md);line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}
.fe-ask-day{align-self:center;color:var(--dm);font-size:var(--fs-xs)}
.fe-ask-a.fe-md{padding:0;font-size:var(--fs-md);line-height:1.55;max-width:none}
/* renderMarkdown wraps its output in its own .fe-md, which must not pad again. */
.fe-ask-a .fe-md{padding:0;font-size:inherit;max-width:none}
.fe-ask-wait{color:var(--dm)}
.fe-ask-meta{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-xs);color:var(--dm)}
.fe-ask-meta:empty{display:none}.fe-ask-foot2{display:flex;align-items:center;gap:var(--sp-2);min-height:var(--btn-h)}
.fe-ask-foot2{position:relative}
.fe-ask-acts{position:absolute;right:0;display:flex;gap:var(--sp-1);padding-left:var(--sp-6);opacity:0;transition:opacity var(--t-fast) var(--ease)}
.fe-ask-turn:hover .fe-ask-acts,.fe-ask-turn:focus-within .fe-ask-acts{opacity:1}
.fe-ask-turn:is(:hover,:focus-within) .fe-ask-meta{mask-image:linear-gradient(to left,transparent 84px,black 100px)}
.fe-ask-blk{position:absolute;right:var(--sp-2);z-index:var(--z-sticky);display:flex;gap:var(--sp-1);padding:var(--sp-1);border:1px solid var(--pop-bd);border-radius:var(--r-sm);background:var(--pop-bg)}
.fe-ask-blk[hidden]{display:none}
.fe-ask-err{display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-3) var(--sp-4);border:1px solid var(--bd2);border-radius:var(--r-sm);color:var(--mt)}
.fe-ask-err > span{flex:1;min-width:0}
.fe-ask-err > svg{flex:none;width:var(--row-ic);height:var(--row-ic);color:var(--nc-red)}
.fe-ask-think{margin-bottom:var(--sp-4);border-left:2px solid var(--bd2);padding-left:var(--sp-4);color:var(--mt)}
.fe-ask-think summary{display:flex;align-items:center;gap:var(--sp-3);cursor:pointer;list-style:none;font-size:var(--fs-sm);color:var(--dm)}
.fe-ask-think summary::-webkit-details-marker{display:none}
.fe-ask-think summary svg{width:var(--row-ic);height:var(--row-ic)}
.fe-ask-think-n{margin-left:auto;font-variant-numeric:tabular-nums}
.fe-ask-think > .fe-md{max-height:30em;overflow:auto;margin-top:var(--sp-3);font-size:var(--fs-sm)}
.fe-ask-files{display:flex;flex-wrap:wrap;gap:var(--sp-2);padding-bottom:var(--sp-3)}
.fe-ask-files[hidden]{display:none}
.fe-ask-qfiles{display:flex;flex-wrap:wrap;gap:var(--sp-2);justify-content:flex-end}
.fe-ask-file{max-width:100%;min-width:0}
.fe-ask-file > span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ask-file svg{flex:none}
.fe-ask-box.drop{outline:2px dashed var(--ac);outline-offset:-2px}
.fe-ask-via{display:flex;align-items:center;gap:var(--sp-3);font-size:var(--fs-sm);color:var(--dm)}
.fe-ask-via svg,.fe-ask-step svg{flex:none;width:var(--row-ic);height:var(--row-ic)}
.fe-ask-step{display:flex;align-items:center;gap:var(--sp-3);color:var(--dm);font-size:var(--fs-sm)}
.fe-ref{color:inherit;text-decoration:none}
.fe-ref code,.tok-str>.fe-ref{text-decoration:underline dotted var(--dm);text-underline-offset:3px}
.fe-ref:hover code,.tok-str>.fe-ref:hover{color:var(--ac)}
.fe-ref-card{width:380px;padding:var(--sp-4) var(--sp-5);font-size:var(--fs-md);line-height:1.45}
.fe-ref-head{display:flex;align-items:center;gap:var(--sp-3);margin-bottom:var(--sp-3)}
.fe-ref-name{font-weight:600;color:var(--tx);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ref-do{display:inline-flex;gap:var(--sp-1);margin-left:auto;flex:none}
.fe-ref-lead{margin:0 0 var(--sp-3);color:var(--tx)}
.fe-ref-points{margin:0 0 var(--sp-3);padding-left:var(--sp-5);color:var(--mt)}
.fe-ref-points li + li{margin-top:var(--sp-1)}
.fe-ref-card code{padding:0 var(--sp-2);border-radius:var(--r-xs);background:var(--s2);font-family:var(--mono);font-size:.92em}
.fe-ref-lines{display:grid;grid-template-columns:auto minmax(0,1fr);gap:var(--sp-1) var(--sp-4);margin:0 0 var(--sp-3);padding-top:var(--sp-3);border-top:1px solid var(--bd);font-size:var(--fs-sm)}
.fe-ref-lines dt{color:var(--dm)}
.fe-ref-lines dd{margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--mt)}
.fe-ref-sec{display:block;max-width:100%;padding:0;border:0;background:none;color:var(--mt);font:inherit;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.fe-ref-sec:hover,.fe-ref-sec:focus-visible{color:var(--ac);text-decoration:underline}
.fe-ref-foot{font-size:var(--fs-xs);color:var(--dm)}
.fe-ask-qmenu{min-width:240px;max-width:320px;max-height:60vh;overflow:auto}
.fe-ask-qmenu-h{padding:var(--sp-2) var(--row-px);font-size:var(--fs-xs);color:var(--dm)}
.fe-ask-qmenu-t{display:flex;flex-direction:column;min-width:0}
.fe-ask-qmenu-s{font-size:var(--fs-xs);color:var(--dm);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ask-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--sp-4);padding:var(--sp-6);color:var(--dm);font-size:var(--fs-md);text-align:center}
.fe-ask-empty[hidden]{display:none}
.fe-ask-empty p{margin:0}
.fe-ask-mark{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:color-mix(in srgb,var(--ac) 14%,transparent);color:var(--ac)}
.fe-ask-mark svg{width:20px;height:20px}
.fe-ask-quick{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--sp-3)}
.fe-ask-form{flex:none;margin-top:auto;padding:var(--sp-4) var(--gut)}
.fe-ask-box{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-4) var(--sp-4) var(--sp-3) var(--sp-4);border-radius:var(--pop-r);background:var(--field);box-shadow:var(--field-sh);transition:box-shadow var(--t-fast) var(--ease)}
.fe-ask-box:focus-within{box-shadow:var(--ring)}
#fe-ask-q{width:100%;min-height:var(--ctl-sm);max-height:140px;padding:0;border:0;outline:0;resize:none;background:none;color:var(--tx);font:inherit;font-size:var(--fs-md);line-height:1.45}
#fe-ask-q::placeholder{color:var(--dm)}
.fe-ask-foot{display:flex;align-items:center;gap:var(--sp-2)}
.fe-ask-ctx{flex:1;min-width:0;display:inline-flex;align-items:center;gap:var(--sp-2);font-size:var(--fs-xs);color:var(--dm)}
.fe-ask-ctx span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ask-ctx svg{width:11px;height:11px;flex:none}
.fe-ask-send{flex:none}

.fe-ask-send.stop svg{display:none}
.fe-ask-send.stop::before{content:'';width:9px;height:9px;border-radius:2px;background:currentColor}
.fe-ask-hist{position:absolute;z-index:var(--z-popover);right:0;top:32px;width:min(320px,calc(100vw - 24px));max-height:min(440px,70vh);overflow:hidden;padding:var(--sp-3);border:1px solid var(--pop-bd,var(--bd2));border-radius:10px;background:var(--pop-bg,var(--s2));box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur)}
.fe-ask-hist[hidden]{display:none}
/* The list of chats, in the popover and down the side of the window. */
.fe-ask-list{display:flex;flex-direction:column;gap:var(--sp-3);min-height:0}
.fe-ask-list-top{display:flex;flex-direction:column;gap:var(--sp-3);flex:none}
.fe-ask-list-top .fe-seg{display:flex}
.fe-ask-list-top .fe-seg-b{flex:1;justify-content:center}
.fe-ask-find{width:100%}
.fe-ask-rows{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:1px}
.fe-ask-h{position:relative;display:flex;align-items:center;flex:none;padding:0;border-radius:var(--row-r)}
.fe-ask-h-open{flex:1;min-width:0;display:flex;flex-direction:column;align-items:stretch;gap:1px;padding:var(--sp-3) var(--sp-4);border:0;background:none;color:var(--tx);font:inherit;text-align:left;cursor:pointer}
.fe-ask-h-open[hidden]{display:none}
.fe-ask-h-t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-md);line-height:1.4}
.fe-ask-h-m{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-xs);color:var(--dm)}
.fe-ask-live{display:none;width:7px;height:7px;margin-right:var(--sp-2);border-radius:50%;background:var(--ac);vertical-align:1px;animation:fe-ask-live 1.2s ease-in-out infinite alternate}
.live .fe-ask-live{display:inline-block}
@keyframes fe-ask-live{to{opacity:.3}}
.fe-ask-h-acts{display:none;flex:none;gap:1px;padding-right:var(--sp-2)}
.fe-ask-h:hover .fe-ask-h-acts,.fe-ask-h:focus-within .fe-ask-h-acts{display:flex}
.fe-ask-h:has(.fe-ask-rename) .fe-ask-h-acts{display:none}
.fe-ask-h > .fe-ask-rename{margin:var(--sp-3)}
`;var Sl=`
.fe-aedit{display:flex;flex-direction:column;gap:var(--sp-3);margin:var(--sp-4) 0;min-width:0}
.fe-aedit.card{padding:var(--sp-3) var(--sp-4)}
:is(.fe-aedit-h,.fe-aedit-f){display:flex;align-items:center;gap:var(--sp-2);min-width:0}
:is(.fe-aedit-h,.fe-aedit-f) > :is(.btn,.chip,.fe-seg){flex:none}
.fe-aedit-h > svg{flex:none;width:var(--row-ic);height:var(--row-ic)}
.fe-aedit-h > b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-md);font-weight:600}
.fe-aedit-gap{flex:1}
.fe-aedit-f{justify-content:flex-end}
.fe-aedit-f .fe-dd{flex:1;min-width:0;max-width:220px;margin-right:auto}
.fe-aedit-f .fe-dd-btn{width:100%;min-width:0;height:var(--ctl-sm);font-size:var(--fs-sm)}
.fe-aedit-wait{color:var(--dm);font-size:var(--fs-sm)}
.fe-aedit-asked{align-self:flex-start;color:var(--mt)}
.fe-aedit-pv{max-height:min(38vh,20em);overflow:auto;border-radius:var(--r-sm);background:var(--lit)}
.fe-aedit-pv[data-view="diff"]{padding:var(--sp-3) var(--sp-4);font-family:var(--mono);font-size:var(--fs-sm);line-height:1.5}
.fe-aedit .fe-aedit-pv > .fe-md{padding:var(--sp-4) var(--sp-5)}
.fe-aedit .notice{padding-left:0}
/* The card large, over the page. */
.fe-aedit-box{position:relative;z-index:1;width:min(960px,calc(100vw - var(--sp-9)));height:min(80vh,820px);outline:none}
.fe-aedit-box > .fe-aedit{flex:1;min-height:0;margin:0;padding:var(--sp-5) var(--sp-6);gap:var(--sp-5)}
.fe-aedit-box .fe-aedit-h > b{font-size:var(--type-title)}
.fe-aedit-box .fe-aedit-pv{flex:1;max-height:none}
/* What the chat may change, in Settings. */
.fe-arule{display:flex;align-items:center;gap:var(--sp-4);min-height:var(--bar-h);padding:0 var(--sp-6);border-bottom:1px solid var(--shade)}
.fe-arule > svg{flex:none;width:var(--row-ic);height:var(--row-ic);color:var(--mt)}
.fe-arule > b{flex:none;max-width:40%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--row-fs);font-weight:550}
.fe-arule > i{font-style:normal;font-size:var(--fs-sm);color:var(--dm);white-space:nowrap}
`;var $l=`/* Review fixes: Settings follows the page order (panel a step below, cards
   on top), fields share one look, path chevrons show on hover only, and
   the palette swatch previews the theme in use. */

#fe-bar .fe-crumb-dd{background:none;border:none;cursor:pointer;font-size:var(--fs-xs);border-radius:3px;line-height:1;transition:opacity var(--t-fast),color var(--t-fast),background var(--t-fast);flex-shrink:0;min-width:0;opacity:1;color:var(--dm);padding:var(--sp-2) var(--sp-1)}
#fe-bar .fe-crumb-dd:hover{background:var(--hover);opacity:1;border:none;color:var(--tx)}
#fe-statusbar{min-width:0;overflow:hidden;white-space:nowrap;background:none;height:var(--foot-h);min-height:0;border:0;padding:0 var(--sp-4)}
#fe[data-theme="light"] .fe-set-sw:nth-child(1) .fe-set-sw-chip{--b:#eaf0f2;--a:#0e8f8a}
#fe[data-theme="light"] .fe-set-sw:nth-child(2) .fe-set-sw-chip{--b:#f0f0f5;--a:#6d4aff}
#fe[data-theme="light"] .fe-set-sw:nth-child(3) .fe-set-sw-chip{--b:#f2ece4;--a:#c2406b}
#fe[data-theme="light"] .fe-set-sw:nth-child(4) .fe-set-sw-chip{--b:#f0f0f0;--a:#141414}
/* Settings and Help as a desktop settings window: the title and the tabs
   down the left, each tab a coloured tile; each page opens with a header
   (large tile, title, what the page covers) that stays put while the page
   scrolls; sections are small headings over grouped cards. Hierarchy comes
   from weight, colour, case and space, inside the five-step type scale. */


.fe-set-group{display:flex;flex-direction:column;gap:var(--sp-4)}
.fe-set-group > .fe-set-h{min-height:var(--ctl-sm);padding:0 var(--sp-2) 0 var(--sp-3);gap:var(--sp-3)}
.fe-set-card{overflow:hidden;background:var(--group)}
.fe-set-card > .fe-set:first-child{border-top:0}
.fe-set-card > .fe-set-note:first-child{padding-top:var(--sp-5)}
.fe-set-card #fe-st-reset-rules{margin:var(--sp-4) var(--sp-6) var(--sp-5)}
/* Theme and palette pickers: a small window drawn in the colours each one
   picks. Palette windows follow the current mode; mode windows show both. */
.fe-set-sws{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:var(--sp-3);transition:opacity var(--t-base) var(--ease)}
.fe-set-sw{position:relative;display:flex;flex-direction:column;align-items:center;border-radius:10px;cursor:pointer;font-size:var(--fs-md);color:var(--mt);transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease);gap:var(--sp-3);padding:var(--sp-3)}
.fe-set-thumb{position:relative;display:block;width:68px;height:46px;border-radius:var(--row-r);overflow:hidden;background:var(--b);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--t) 14%,transparent),0 1px 3px rgb(var(--ink) / .18);
  --t:#fff;--c:color-mix(in oklab,var(--b) 62%,transparent);transition:box-shadow var(--t-fast) var(--ease)}
.fe-set-thumb i{position:absolute;display:block}
.fe-set-thumb .sb{inset:5px 4px 5px 14px;border-radius:var(--sp-2);background:var(--c)}
.fe-set-thumb .r1,.fe-set-thumb .r2{left:19px;height:3px;border-radius:2px;background:var(--t);opacity:.42}
.fe-set-thumb .r1{top:10px;width:38%}
.fe-set-thumb .r2{top:16px;width:26%;opacity:.26}
.fe-set-thumb .pill{left:19px;bottom:9px;width:24%;height:var(--sp-3);border-radius:var(--r-xs);background:var(--a)}
.fe-set-sw:has(input:checked) .fe-set-thumb{box-shadow:0 0 0 2px var(--ac),0 1px 3px rgb(var(--ink) / .18)}
.fe-set-sw:has(.fe-set-thumb):has(input:checked){background:none}
.fe-set-sw:has(.fe-set-thumb):hover{background:none}
.fe-set-sw:has(.fe-set-thumb):hover .fe-set-thumb{box-shadow:0 0 0 2px color-mix(in srgb,var(--ac) 45%,transparent),0 1px 3px rgb(var(--ink) / .18)}
.fe-set-sw:has(.fe-set-thumb):has(input:checked):hover .fe-set-thumb{box-shadow:0 0 0 2px var(--ac),0 1px 3px rgb(var(--ink) / .18)}
.fe-set-sw:has(input:focus-visible) .fe-set-thumb{outline:2px solid var(--ac);outline-offset:3px}
/* Every swatch is drawn on the sky you would get: a palette with the gradient that is on, a gradient with the palette
   that is on. A gradient's own swatch is the sky alone, with no window on it. */
.fe-set-thumb.fe-sky{background:var(--glow1),var(--glow2),var(--glow3),var(--ground)}
.fe-set-thumb[data-p]{--ac:var(--a);--bg:var(--b)}
/* A part switched off keeps its tiles, dimmed: picking one switches it back on. */
.fe-set-l:has(.fe-switch){display:flex;align-items:center;gap:var(--sp-4)}
.fe-set:has(.fe-set-l .fe-switch:not(:checked)) .fe-set-sws:not(:hover,:focus-within){opacity:.5}
/* The two main colours of a set, beside its name. */
.fe-set-dots{display:inline-flex;gap:2px;margin-left:var(--sp-2);vertical-align:middle}
.fe-set-dots i{width:8px;aspect-ratio:1;border-radius:50%;background:oklch(from var(--g1) .7 .14 h)}
.fe-set-dots i + i{background:oklch(from var(--g2) .7 .14 h)}
/* With no glows there is nothing to colour. */
#fe[data-sky="plain"] .fe-set:is([data-for="glow"],[data-for="motion"]){display:none}
.fe-set-thumb[data-random]{display:grid;place-items:center;color:var(--tx)}
.fe-die{width:50%;height:auto;fill:currentColor;filter:drop-shadow(0 1px 2px rgb(var(--ink) / .3))}
/* A movement's swatch is the sky in a hurry. */
.fe-set-thumb.fe-sky[data-motion]{background:var(--ground)}
.fe-set-thumb[data-motion] i{--g:var(--g1);left:-20%;top:-60%;width:90%;height:130%;background:radial-gradient(closest-side,var(--g),transparent);transform-origin:78% 85%}
.fe-set-thumb[data-motion] i:nth-child(2){--g:var(--g2);left:45%;top:-50%;transform-origin:6% 77%}
.fe-set-thumb[data-motion] i:nth-child(3){--g:var(--g3);left:15%;top:45%;transform-origin:39% 4%}
.fe-set-thumb[data-motion="drift"] i{animation:fe-mo-drift calc(var(--t-pulse) * 3) ease-in-out infinite alternate}
.fe-set-thumb[data-motion="drift"] i:nth-child(2){animation-direction:alternate-reverse;animation-duration:calc(var(--t-pulse) * 4)}
.fe-set-thumb[data-motion="breathe"] i{animation:fe-mo-breathe calc(var(--t-pulse) * 1.5) ease-in-out infinite alternate}
.fe-set-thumb[data-motion="breathe"] i:nth-child(2){animation-delay:calc(var(--t-pulse) * -1.5)}
.fe-set-thumb[data-motion="turn"] i{animation:fe-mo-turn calc(var(--t-pulse) * 8) linear infinite}
@keyframes fe-mo-drift{from{transform:translate(-14%,-6%)}to{transform:translate(18%,12%)}}
@keyframes fe-mo-breathe{from{scale:.7;opacity:.3}to{scale:1.15;opacity:1}}
.fe-set-thumb[data-motion="sway"] i{animation:fe-mo-sway calc(var(--t-pulse) * 3) ease-in-out infinite alternate}
.fe-set-thumb[data-motion="sway"] i:nth-child(2){animation-delay:calc(var(--t-pulse) * -1)}
.fe-set-thumb[data-motion="sway"] i:nth-child(3){animation-delay:calc(var(--t-pulse) * -2)}
.fe-set-thumb[data-motion="orbit"] i{animation:fe-mo-orbit calc(var(--t-pulse) * 4) linear infinite}
.fe-set-thumb[data-motion="orbit"] i:nth-child(2){animation-duration:calc(var(--t-pulse) * 5);animation-direction:reverse}
.fe-set-thumb[data-motion="glimmer"] i{animation:fe-mo-glimmer calc(var(--t-pulse) * 3) ease-in-out infinite}
.fe-set-thumb[data-motion="glimmer"] i:nth-child(2){animation-delay:calc(var(--t-pulse) * -1)}
.fe-set-thumb[data-motion="glimmer"] i:nth-child(3){animation-delay:calc(var(--t-pulse) * -2)}
@keyframes fe-mo-turn{to{transform:rotate(1turn)}}
@keyframes fe-mo-sway{from{transform:translateX(-22%)}to{transform:translateX(22%)}}
@keyframes fe-mo-orbit{from{transform:rotate(0) translateX(14%) rotate(0)}to{transform:rotate(1turn) translateX(14%) rotate(-1turn)}}
@keyframes fe-mo-glimmer{0%,100%{opacity:.25}33%{opacity:1}66%{opacity:.25}}
.fe-set-thumb[data-p="slate"]{--a:oklch(.80 .095 262);--b:oklch(.242 .016 255)}
.fe-set-thumb[data-p="violet"]{--a:#9d7cff;--b:#1f1f27}
.fe-set-thumb[data-p="sand"]{--a:#e8789a;--b:#24201c}
.fe-set-thumb[data-p="ink"]{--a:#f2f2f3;--b:#1b1b1d}
#fe[data-theme="light"] .fe-set-thumb[data-p]{--t:#000;--c:rgb(var(--paper) / .74)}
#fe[data-theme="light"] .fe-set-thumb[data-p="slate"]{--a:oklch(.43 .135 262);--b:oklch(.95 .008 255)}
#fe[data-theme="light"] .fe-set-thumb[data-p="violet"]{--a:#6d4aff;--b:#f3f3f8}
#fe[data-theme="light"] .fe-set-thumb[data-p="sand"]{--a:#c2406b;--b:#f5efe7}
#fe[data-theme="light"] .fe-set-thumb[data-p="ink"]{--a:#141414;--b:#f4f4f4}
/* Dark, Light and System wear the palette and the gradient that are on, each in its own light. */
.fe-set-modes{--m-ac:var(--ac);--m-bg:var(--bg);--m1:var(--g1);--m2:var(--g2);--m3:var(--g3)}
#fe .fe-set-modes .fe-sky[data-mode]{--a:oklch(from var(--m-ac) .8 min(c,.12) h);--t:#fff;--ground:oklch(from var(--m-bg) .2 min(c,.025) h);--c:rgb(var(--paper) / .09);
  --g1:oklch(from var(--m1) .5 c h);--g2:oklch(from var(--m2) .46 c h);--g3:oklch(from var(--m3) .42 c h)}
#fe .fe-set-modes .fe-sky[data-mode="light"]{--a:oklch(from var(--m-ac) .5 c h);--t:#000;--ground:oklch(from var(--m-bg) .95 min(c,.015) h);--c:rgb(var(--paper) / .74);
  --g1:oklch(from var(--m1) .86 c h);--g2:oklch(from var(--m2) .85 c h);--g3:oklch(from var(--m3) .86 c h)}
.fe-set-half{position:absolute;inset:0;background:var(--glow1),var(--glow2),var(--glow3),var(--ground);clip-path:polygon(100% 0,100% 100%,0 100%)}
/* Very narrow: the sidebar shrinks to its rail and a picked lens floats over
   the page; the path bar keeps its last folder in view. */
@media (max-width:520px){
  #fe #fe-side{width:54px!important;max-width:none;overflow:visible;position:relative;z-index:var(--z-panel);flex-direction:row}
  #fe-rail{flex-direction:column;padding:var(--sp-4) 0;border-bottom:0}
  .fe-rail-btn.on{flex-grow:0}
  .fe-rail-btn em{display:none}
  #fe-side-rz{display:none}
  #fe-lenses{display:none}
  #fe-side.open #fe-lenses{display:block;position:absolute;top:0;bottom:0;left:58px;width:min(260px,calc(100vw - 80px));
    background:var(--side);border:1px solid var(--pop-bd);border-radius:var(--pop-r);box-shadow:var(--pop-sh);animation:fe-lens-in var(--t-base) var(--ease)}
  #fe-rail{border-right:0}
  #fe-bc{justify-content:flex-end}
}
@container fe-main (max-width:480px){
  #fe-page .fe-md{padding:var(--sp-6) var(--sp-5) 48px}
  #fe-page .fe-md h1{font-size:1.45em}
  #fe-page > .fe-diag{margin:var(--sp-5) var(--sp-5) 0}
}
#fe-table tbody tr.fe-spacer td{padding:0;border:0;background:none;height:var(--h)}
.fe-st-ai-head.down .dot,.fe-st-ai-head.off .dot{background:var(--nc-red)}
/* A group heading carries its group's icon. */
.fe-set-group > .fe-set-h > svg,.fe-hstack-p > svg{flex:none;width:var(--row-ic);height:var(--row-ic);color:var(--ac)}
/* The groups scrolled past, stacked under the pane's heading (heading-stack.ts): the last three as
   plates on a band a step off the pane, older ones behind "+N more". The stack takes no room in the list. */
.fe-hstack{position:sticky;top:var(--hstack-top,0);z-index:2;height:0}
.fe-hstack-in{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column;border-radius:var(--r-md);overflow:hidden;box-shadow:var(--lift);backdrop-filter:var(--pop-blur)}
.fe-hstack-in:empty{display:none}
.fe-hstack-p,.fe-hstack-more{display:flex;align-items:center;justify-content:var(--hs-justify,flex-start);gap:var(--sp-3);height:var(--ctl-md);padding:0 var(--sp-5);border:0;background:color-mix(in srgb,var(--raise) 88%,transparent);color:var(--mt);font:inherit;font-size:var(--fs-sm);font-weight:600;text-align:left;cursor:pointer;transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.fe-hstack-p + .fe-hstack-p{box-shadow:inset 0 1px 0 rgb(var(--ink) / .08)}
.fe-hstack-p:hover,.fe-hstack-more:hover{background:color-mix(in srgb,var(--raise) 88%,var(--ac) 12%);color:var(--tx)}
.fe-hstack-in > .fe-hstack-more{--hs-justify:center;color:var(--ac);font-size:var(--fs-xs)}
.fe-hstack.open .fe-hstack-p{animation:fe-up var(--t-base) var(--ease) both}
`;var El=`/* A decision page takes the listing's place; Files brings the listing back. While the
   config is read, the listing stays out of sight so it never flashes first. */
#fe-dp{--dp-pad-y:var(--sp-8);flex:1;min-height:0;overflow:auto;padding:var(--dp-pad-y) var(--sp-9)}
#fe-dp[hidden]{display:none}
/* One column of cards; from 720 wide a rail of every item sits beside it and stays in view, wider from 1100. */
.fe-dp-layout{max-width:920px;margin:0 auto}
/* Long paths, links and code break rather than push past the column on a narrow window. */
.fe-dp-col{min-width:0;overflow-wrap:anywhere}
.fe-dp-side{display:none;position:sticky;top:0;align-self:start}
@container fe-main (min-width:720px){
  .fe-dp-layout{display:grid;grid-template-columns:minmax(0,920px) 200px;justify-content:center;gap:var(--sp-6);max-width:none}
  .fe-dp-side{display:block}
}
@container fe-main (min-width:1100px){
  .fe-dp-layout{grid-template-columns:minmax(0,920px) 240px;gap:var(--sp-8)}
}
.fe-dp-head{margin:0 0 var(--sp-6);display:flex;flex-direction:column;gap:var(--sp-3)}
.fe-dp-titlebar{display:flex;align-items:center;gap:var(--sp-5)}
.fe-dp-title{flex:1;min-width:0;margin:0;font-family:var(--font-head);font-weight:650;font-size:calc(var(--fs-xl) * 1.6);line-height:1.25;color:var(--tx)}
/* Each separator dot sits in the gap before its item; the line clips its left edge, so an
   item that wraps to the start of a line loses its dot instead of starting with one. */
.fe-dp-origin{display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-1) var(--sp-6);margin:0 0 0 calc(-1 * var(--sp-1));padding-left:var(--sp-1);overflow:hidden;font-size:var(--fs-sm);color:var(--dm)}
.fe-dp-origin>*{position:relative}
.fe-dp-origin>*+*::before{content:'\xB7';position:absolute;right:100%;width:var(--sp-6);text-align:center;color:var(--dm);pointer-events:none}
.fe-dp-topicline{margin:0 0 var(--sp-1)}
/* A topic is often a sentence, so it is a label that wraps, not a fixed-height badge. */
.fe-dp-topic{display:inline-block;max-width:100%;box-sizing:border-box;padding:var(--sp-1) var(--sp-3);border-radius:var(--r-xs);background:var(--s2);color:var(--tx);font-weight:600}
.fe-dp-olink{text-decoration:none}
.fe-dp-olink:hover{border-color:var(--ac)}
.fe-dp-fact{padding:0;border:0;background:none;font:inherit;color:inherit;cursor:copy}
.fe-dp-fact:hover{color:var(--tx);text-decoration:underline}
.fe-dp-fact:focus-visible{outline:2px solid var(--ac);outline-offset:2px;border-radius:var(--r-xs)}
.fe-dp-fact[data-done]{color:var(--tone-ok)}
/* The opening words read as a Markdown page does: its size, its line and its colour. */
.fe-dp-intro{max-width:80ch}
.fe-dp-intro .fe-md{padding:0;max-width:none;font-size:var(--fs-xl);line-height:var(--rd-lh,1.65)}
#fe-dp-back{margin-left:var(--sp-4)}
.fe-dp-bar{position:sticky;top:calc(var(--dp-pad-y) * -1);z-index:1;margin:0 0 var(--sp-6);flex-wrap:wrap;background:var(--pane);border:1px solid var(--bd);border-radius:var(--row-r);box-shadow:0 var(--sp-2) var(--sp-5) rgb(var(--ink) / .08)}
.fe-dp-bar .fe-dv-meter{margin-left:0}
/* One group, so a narrow bar moves the buttons to a new line together. */
.fe-dp-bar-tools{display:flex;align-items:center;gap:var(--sp-2)}
.fe-dp-bar-gap{flex:1}
.fe-dp-bar-end{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:var(--sp-2);margin-left:auto}
.fe-dp-answer{margin:calc(var(--sp-4) * -1) 0 var(--sp-6);padding:var(--sp-4) var(--sp-5)}
.fe-dp-answer .notice{padding:0 0 var(--sp-3)}
.fe-dp-answer-text{margin:0;max-height:40vh;overflow:auto;font-family:var(--mono);font-size:var(--fs-sm);line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--tx)}
.fe-dp-sent{margin:0 0 var(--sp-5);padding:var(--sp-4) var(--sp-5);border-color:var(--tone-ok)}
.fe-dp-sent[data-told="undelivered"],.fe-dp-sent[data-told="unknown"]{border-color:var(--tone-warn)}
.fe-dp-sent-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:var(--sp-3);margin:0 0 var(--sp-3)}
.fe-dp-sent-told{font-size:var(--fs-sm);color:var(--dm)}
.fe-dp-sent-ruling{font-size:var(--fs-sm);color:var(--tone-ok)}
.fe-dp-sent-ruling[data-tone="warn"]{color:var(--tone-warn)}
.fe-dp-sent-picks{display:flex;flex-wrap:wrap;gap:var(--sp-2);margin-bottom:var(--sp-3)}
.fe-dp-sent-lines{margin:0 0 var(--sp-3);padding-left:var(--sp-6);font-size:var(--fs-sm);color:var(--mt)}
.fe-dp-sent-full summary{cursor:pointer;font-size:var(--fs-sm);color:var(--dm)}
.fe-dp-sent-full pre{margin:var(--sp-3) 0 0;font-family:var(--mono);font-size:var(--fs-sm);white-space:pre-wrap;overflow-wrap:anywhere}
.fe-dp-progress{flex:1 1 auto;min-width:max-content;white-space:nowrap;font-size:var(--fs-sm);color:var(--mt)}
#fe-dp-body{display:flex;flex-direction:column;gap:var(--sp-6)}
/* The rail: one row per item, its dot in the item's state, its pick at the end. */
.fe-dv-outline{display:flex;flex-direction:column;max-height:calc(100vh - var(--sp-9) * 4);padding:var(--sp-3) 0;background:var(--card);border:1px solid var(--bd);border-radius:var(--row-r)}
.fe-dv-outline-h{padding:var(--sp-2) var(--sp-5) var(--sp-3);font-size:var(--fs-sm);font-weight:600;color:var(--mt)}
.fe-dv-outline ol{position:relative;margin:0;padding:0 var(--sp-2);list-style:none;overflow:auto}
.fe-dv-outline-grp{padding:var(--sp-4) var(--sp-3) var(--sp-1);font-size:var(--fs-xs);font-weight:650;letter-spacing:.06em;text-transform:uppercase;color:var(--dm)}
.fe-dv-outline-row{width:100%;padding-block:var(--sp-2);border:0;background:none;font-family:inherit;text-align:left;cursor:pointer}
.fe-dv-outline-row>i{flex:none;width:var(--sp-3);height:var(--sp-3);border-radius:var(--r-full);background:var(--st,var(--bd2))}
.fe-dv-outline-id{flex:none;font-family:var(--mono);font-size:var(--fs-sm);color:var(--dm)}
.fe-dv-outline-lbl{flex:1;min-width:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;line-height:1.3;overflow-wrap:anywhere}
.fe-dv-outline-val{flex:none;font-family:var(--mono);font-size:var(--fs-sm);color:var(--tx)}
.fe-dp-md>.fe-md{padding:0;max-width:none;color:inherit}
.fe-dp-grp{margin:0}
#fe-dp-body .fe-dp-grp>summary{margin:0 0 var(--sp-3);color:var(--grp,var(--mt))}
.fe-dp-grp>.fe-grp-body{display:flex;flex-direction:column;gap:var(--sp-4)}
.fe-dp-grp-ctx{margin:0 0 var(--sp-4);padding:0 var(--row-px);color:var(--mt)}
.fe-dp-card{display:flex;flex-direction:column;gap:var(--sp-4);padding:var(--sp-5) var(--sp-6);outline:none;transition:border-color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease)}
.fe-dp-card{scroll-margin-top:56px}
/* A card you touched is ringed all the way round, in the colour of what you did to it. */
.fe-dp-card[data-flag="changed"]{border-color:var(--gold)}
.fe-dp-card[data-flag="noted"]{border-color:var(--ac)}
.fe-dp-card.current{box-shadow:0 0 0 2px var(--ac)}
.fe-dp-card-head{display:flex;align-items:center;gap:var(--sp-3)}
.fe-dp-q{flex:1;min-width:0;margin:0;font-family:var(--font-head);font-size:var(--fs-xl);font-weight:600;line-height:1.35;color:var(--tx)}
.fe-dp-agree{display:inline-flex;align-items:center;gap:var(--sp-2);flex:none;font-size:var(--fs-sm);color:var(--mt);cursor:pointer}
.fe-dp-card.disagree .fe-dp-agree-lbl{color:var(--gold)}
.fe-dp-prio{flex:none}
#fe-dp-body .fe-dp-dgrp{flex:none;color:var(--grp,var(--mt))}
.fe-dp-opts{display:flex;flex-direction:column;gap:var(--sp-2)}
/* A tile is at least its share of a row of --cols and never under 220px, so the grid makes
   no empty columns; with plain auto-fit a full-row option (None) kept them open. */
.fe-dp-opts.gallery{--gap:var(--sp-4);display:grid;grid-template-columns:repeat(auto-fill,minmax(max(220px,calc((100% - (var(--cols,3) - 1) * var(--gap)) / var(--cols,3))),1fr));gap:var(--gap)}
.fe-dp-opts.gallery .fe-dp-opt:not(.tile){grid-column:1 / -1}
.fe-dp-opt{position:relative;display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-3) var(--sp-4);border:1px solid var(--bd);border-radius:var(--row-r);cursor:pointer;transition:border-color var(--t-fast) var(--ease),background var(--t-fast) var(--ease)}
.fe-dp-opt:hover{background:var(--hover)}
.fe-dp-opt:has(input:checked){border-color:var(--ac);background:color-mix(in srgb,var(--ac) 10%,transparent)}
.fe-dp-opt:has(input:focus-visible){outline:2px solid var(--ac);outline-offset:1px}
.fe-dp-opt.none{border-style:dashed}
.fe-dp-opt>input{position:absolute;opacity:0;pointer-events:none}
.fe-dp-opt-row{display:flex;align-items:baseline;gap:var(--sp-4)}
.fe-dp-opt-tx{flex:1;min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:0 var(--sp-4)}
.fe-dp-opt-lbl{font-size:var(--fs-lg);font-weight:500;color:var(--tx)}
/* What a choice is called stands out from what is said about it. */
.fe-dp-opt-lbl:has(>b){font-weight:400;color:var(--mt)}
.fe-dp-opt-lbl>b{font-weight:600;color:var(--tx)}
/* Under a picture the words take the whole width, and the mark goes below them. */
.fe-dp-opt.tile>.fe-dp-opt-row{flex-wrap:wrap;gap:var(--sp-2) var(--sp-4)}
.fe-dp-opt.tile .fe-dp-opt-tx{flex-basis:calc(100% - var(--ctl-md) - var(--sp-4))}
.fe-dp-opt.tile .fe-dp-rec{margin-left:auto}
/* The option's key: quiet until its card is the one the keys act on, filled when picked. */
.fe-dp-num{flex:none;min-width:var(--ctl-xs);padding:0 var(--sp-2);box-sizing:border-box;border:1px solid var(--bd2);border-radius:var(--r-xs);font:500 var(--fs-sm)/1.5 var(--mono);text-align:center;color:var(--dm)}
.fe-dp-card.current .fe-dp-num{color:var(--tx)}
.fe-dp-opt:has(input:checked) .fe-dp-num{border-color:var(--ac);background:var(--ac);color:var(--card)}
.fe-dp-why{font-size:var(--fs-md);line-height:1.5;color:var(--mt)}
.fe-dp-rec{flex:none}
.fe-dv-strip{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:var(--sp-3)}
.fe-dv-strip>.fe-dv-media.zoomed,.fe-dp-opts.gallery>.fe-dp-opt.zoomed{grid-column:1 / -1}
/* An option's first picture leads and the rest sit small beneath it, so one option never runs to several screens. */
.fe-dp-tile-img{display:grid;grid-template-columns:repeat(var(--rest,1),minmax(0,1fr));gap:var(--sp-2)}
.fe-dp-tile-img>[data-lead],.fe-dp-tile-img>.zoomed{grid-column:1 / -1}
/* Of a picture in light and dark, the one asked for shows. */
#fe-dp[data-tone="light"] .fe-dv-media[data-tone="dark"],#fe-dp[data-tone="dark"] .fe-dv-media[data-tone="light"]{display:none}
.fe-dv-tone{flex:none}
.fe-dv-media{position:relative;margin:0;border:1px solid var(--bd);border-radius:var(--row-r);overflow:hidden;background:var(--s2)}
.fe-dv-media img{display:block;width:100%;aspect-ratio:16 / 10;object-fit:contain;cursor:zoom-in}
.fe-dv-stage{display:flex;flex-direction:column;gap:var(--sp-3);min-width:0;min-height:0}
.fe-dv-stage-view{position:relative;min-height:0}
.fe-dv-stage-of{display:contents}
.fe-dv-stage-view .fe-dv-media{display:none}
.fe-dv-stage-view .fe-dv-media.on{display:block}
.fe-dv-stage-view .fe-dv-media img{aspect-ratio:auto;max-height:calc(var(--pic-h,62vh) * var(--pic,1))}
.fe-dv-stage [data-media="zoom"]{display:none}
.fe-dv-stage-cap{display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-2) var(--sp-3);flex:none}
.fe-dv-stage-choice{max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tx)}
.fe-dv-stage-name{font-weight:600;color:var(--tx)}
.fe-dv-stage-at{flex:1;color:var(--dm);font-size:var(--fs-sm)}
.fe-dv-stage-vars{display:inline-flex;gap:1px;padding:1px;border:1px solid var(--bd);border-radius:var(--row-r)}
.fe-dv-stage-vars[hidden]{display:none}
.fe-dv-stage-vars .btn[aria-pressed="true"]{background:var(--on);color:var(--tx)}
.fe-dv-stage-rail{display:flex;gap:var(--sp-3);flex:none;overflow-x:auto;padding:2px 2px var(--sp-2)}
.fe-dv-stage-pick{flex:none;width:132px;display:flex;flex-direction:column;gap:var(--sp-1);padding:0;border:0;background:none;color:var(--mt);font:inherit;font-size:var(--fs-sm);text-align:left;cursor:pointer}
.fe-dv-stage-pick :is(img,.fe-dv-thumb-mock){width:100%;height:78px;border:1px solid var(--bd);border-radius:var(--r-sm);background:var(--s2);object-fit:cover;object-position:top}
.fe-dv-stage-pick>span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-dv-stage-pick[hidden]{display:none}
.fe-dv-stage-pick:hover{color:var(--tx)}
.fe-dv-stage-pick[aria-current]{color:var(--tx);font-weight:600}
.fe-dv-stage-pick[aria-current] :is(img,.fe-dv-thumb-mock){border-color:var(--ac);box-shadow:0 0 0 1px var(--ac)}
/* One card at a time: the list of cards becomes tabs along the top, between Back and Next, and a card with pictures puts them beside its words and options. */
.fe-dp-step{display:none;flex:none}
#fe-dp.one .fe-dp-step{display:inline-flex;align-items:center}
#fe-dp-at{font-size:var(--fs-sm);color:var(--mt);font-variant-numeric:tabular-nums}
#fe-dp.one{--dp-pad-y:var(--sp-6);padding-left:var(--sp-8);padding-right:var(--sp-8)}
#fe-dp.one .fe-dp-layout{display:flex;flex-direction:column;gap:var(--sp-4);max-width:1720px;min-height:100%}
#fe-dp.one .fe-dp-col{flex:1;display:flex;flex-direction:column;min-height:0}
#fe-dp.one .fe-dp-head{margin-bottom:var(--sp-4);gap:var(--sp-1)}
#fe-dp.one :is(.fe-dp-topicline,.fe-dp-origin,.fe-dp-grp>summary,.fe-dp-grp-ctx){display:none}
#fe-dp.one .fe-dp-title{font-size:calc(var(--fs-xl) * 1.2)}
/* The pictures need the height here, so the opening words start folded shorter. */
#fe-dp.one .fe-dp-intro .fe-dv-clamp:not(.open){--lines:2!important}
#fe-dp.one .fe-dp-bar{position:relative;top:auto;margin-bottom:var(--sp-4)}
#fe-dp.one .fe-dp-side{display:flex;align-items:center;gap:var(--sp-3);align-self:stretch;order:-1;z-index:2;top:calc(var(--dp-pad-y) * -1);padding:var(--sp-2) var(--sp-3);background:var(--pane);border:1px solid var(--bd);border-radius:var(--row-r)}
/* What was sent keeps its picks here; its notes are in the full answer. */
#fe-dp.one .fe-dp-sent-lines{display:none}
#fe-dp.one .fe-dp-grp:not(:has(.fe-dp-card.current)),#fe-dp.one .fe-dp-card:not(.current),#fe-dp.one:not(.at-end) .fe-dp-end{display:none}
#fe-dp.one .fe-dp-card{box-shadow:none;outline:none}
#fe-dp.one #fe-dp-body{flex:1}
/* Words alone keep a line length that reads. */
#fe-dp.one :is(.fe-dp-card:not(:has(.fe-dv-media,.fe-dp-preview)),.fe-dp-end){width:100%;max-width:920px;margin-left:auto;margin-right:auto;box-sizing:border-box}
#fe-dp.one .fe-dv-outline{flex:1;min-width:0;max-height:none;padding:0;flex-direction:row;border:0;background:none}
#fe-dp.one :is(.fe-dv-outline-h,.fe-dv-outline-grp){display:none}
#fe-dp.one .fe-dv-outline ol{display:flex;gap:var(--sp-1);padding:0;min-width:0;overflow-x:auto}
#fe-dp.one .fe-dv-outline li{flex:1 1 0;min-width:64px;max-width:260px}
#fe-dp.one .fe-dv-outline-lbl{display:block;white-space:nowrap;text-overflow:ellipsis}
#fe-dp.one .fe-dv-outline-row{align-items:center}
/* Nine questions or more leave no room to read every title along the top, so only the open one keeps its words. */
#fe-dp.one .fe-dv-outline ol:has(li:nth-child(10)) .fe-dv-outline-row:not(.active) .fe-dv-outline-id+.fe-dv-outline-lbl{display:none}
#fe-dp.one .fe-dv-outline ol:has(li:nth-child(10)) li:has(.active){flex:none}
/* An item with no short id has only its words to go by, so its tab keeps room for some. */
#fe-dp.one .fe-dv-outline li:not(:has(.fe-dv-outline-id)){min-width:calc(var(--sp-9) * 5)}
#fe-dp.one .fe-dp-card .fe-dv-clamp-in{-webkit-line-clamp:none;display:block;max-height:none}
@container fe-main (max-width:720px){
  #fe-dp.one .fe-dv-outline{display:none}
  #fe-dp.one .fe-dp-side{justify-content:space-between}
}
@container fe-main (min-width:900px){
  #fe-dp.one .fe-dp-card.current:has(>.fe-dv-stage){display:grid;grid-template-columns:minmax(0,1fr) clamp(300px,27%,420px);grid-template-rows:repeat(4,auto) 1fr;gap:var(--sp-4) var(--sp-7);align-content:start}
  #fe-dp.one .fe-dp-card:has(>.fe-dv-stage)>*{grid-column:2}
  #fe-dp.one .fe-dp-card:has(>.fe-dv-stage)>.fe-dv-stage{grid-column:1;grid-row:1 / -1}
  #fe-dp.one .fe-dp-card-head{align-items:flex-start;flex-wrap:wrap}
  #fe-dp.one .fe-dp-card{--pic-h:calc(100vh - 350px)}
  #fe-dp.one .fe-dv-stage-view .fe-dv-media img{min-height:240px}
  #fe-dp.one .fe-dp-card.current[data-sized]:has(>.fe-dv-stage){grid-template-columns:minmax(0,calc((100% - var(--sp-7)) * .74 * min(1,var(--pic)))) minmax(300px,1fr)}
  #fe-dp.one .fe-dp-card[data-sized] .fe-dv-stage-view .fe-dv-media{width:auto}
  #fe-dp.one .fe-dp-card[data-sized] .fe-dv-stage-view .fe-dv-media img{min-height:0}
  #fe-dp.one .fe-dp-opt-tx{flex-direction:column}
}
.fe-dv-strip>.fe-dv-media img{aspect-ratio:auto;max-height:calc(var(--sp-9) * 8)}
.fe-dv-media.zoomed img{aspect-ratio:auto;cursor:zoom-out}
/* Size and Crop (dp-look.ts). --pic is a share of the size a page gives a picture by itself. A smaller one leaves its words the room beside it, or under it where that is too narrow. */
.fe-dp-card[data-sized="small"] .fe-dp-opt.tile:not(.zoomed){flex-flow:row wrap;align-items:flex-start;gap:var(--sp-3) var(--sp-5)}
.fe-dp-card[data-sized="small"] .fe-dp-opt.tile:not(.zoomed)>.fe-dp-tile-img{flex:0 0 calc(100% * var(--pic))}
.fe-dp-card[data-sized="small"] .fe-dp-opt.tile:not(.zoomed)>.fe-dp-opt-row{flex:1 1 190px;min-width:0;flex-wrap:wrap;row-gap:var(--sp-2)}
.fe-dp-card[data-sized="small"] .fe-dp-opt.tile:not(.zoomed) .fe-dp-opt-tx{flex-basis:calc(100% - var(--ctl-md) - var(--sp-4))}
.fe-dp-card[data-sized="big"] .fe-dp-opts.gallery{grid-template-columns:repeat(auto-fill,min(100%,calc((100% - (var(--cols,3) - 1) * var(--gap)) / var(--cols,3) * var(--pic) - .5px)))}
.fe-dp-card[data-sized] .fe-dv-strip{grid-template-columns:repeat(auto-fill,min(100%,calc(280px * var(--pic))))}
.fe-dp-card[data-sized] .fe-dv-strip>.fe-dv-media:not(.zoomed) img{max-height:calc(var(--sp-9) * 8 * var(--pic))}
.fe-dp-card[data-sized] .fe-dv-stage-view .fe-dv-media{width:min(100%,calc(100% * var(--pic)))}
#fe-dp[data-crop] .fe-dv-media:not(.zoomed) :is(img,.fe-dv-frame){aspect-ratio:var(--crop);object-fit:cover;object-position:top}
#fe-dp[data-crop] .fe-dv-stage-view .fe-dv-media:not(.zoomed) img{width:min(100%,calc(var(--pic-h,62vh) * var(--pic,1) * var(--crop)));min-height:0;margin:0 auto}
:is(.fe-dp-card-head,.fe-dp-opt-row,.fe-dp-md,.fe-dp-pre,.fe-dp-slots,.fe-dp-note){zoom:var(--dp-text,1)}
.fe-dp-edge{position:absolute;inset:calc(var(--ctl-md) + var(--sp-3)) 0 0 auto;width:10px;padding:0;border:0;background:none;cursor:col-resize}
.fe-dp-look{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:var(--sp-4) var(--sp-6);padding:var(--sp-5);font-size:var(--fs-md)}
.fe-dp-look>.btn{grid-column:1 / -1;justify-self:end}
.fe-dv-frame{position:relative;aspect-ratio:16 / 10;overflow:hidden;background:rgb(var(--paper))}
.fe-dv-frame iframe{position:absolute;inset:0 auto auto 0;width:var(--mock-w);height:calc(100% / var(--scale,1));border:0;transform:scale(var(--scale,1));transform-origin:0 0}
.fe-dv-media-acts{position:absolute;top:var(--sp-2);right:var(--sp-2);display:flex;gap:var(--sp-1);padding:var(--sp-1);background:var(--card);border:1px solid var(--bd);border-radius:var(--row-r);opacity:0;transition:opacity var(--t-fast) var(--ease)}
.fe-dv-media:hover>.fe-dv-media-acts,.fe-dv-media:focus-within>.fe-dv-media-acts,.fe-dv-media-acts:has([aria-pressed="true"]){opacity:1}
.fe-ask-large-box{position:relative;z-index:1;width:min(1180px,calc(100vw - var(--sp-9) * 2));height:min(900px,calc(100vh - var(--sp-9) * 2));display:flex;flex-direction:row;overflow:hidden}
.fe-ask-large-box[data-size="lg"]{width:88vw;height:90vh}
.fe-ask-large-box[data-size="xl"]{width:calc(100vw - 32px);height:calc(100vh - 32px)}
#fe-ask-side-btn,#fe-ask-size{display:none}
`;var Ml=`
.fe-recorder{position:fixed;right:0;bottom:0;width:var(--sp-1);height:var(--sp-1);border:0;opacity:0;pointer-events:none}
.fe-dp-card.dropping{box-shadow:0 0 0 2px var(--ac);background:color-mix(in srgb,var(--ac) 8%,var(--card))}
.fe-dp-cap-lines,.fe-dp-cap-kept{display:flex;flex-direction:column;gap:var(--sp-1);margin:0;padding:0;list-style:none}
.fe-dp-cap-kept[hidden],.fe-dp-cap-tally[hidden],.fe-dp-cap-mic[hidden],.fe-dp-cap-live[hidden],.fe-dp-card>.notice[hidden]{display:none}
/* The line to read next is the one that stands out; one already read goes quiet. */
.fe-dp-cap-line{display:flex;align-items:baseline;gap:var(--sp-4);padding:var(--sp-3) var(--sp-4);border:1px solid transparent;border-radius:var(--row-r);color:var(--mt);cursor:pointer}
.fe-dp-cap-line:hover{background:var(--hover)}
.fe-dp-cap-line[data-got]{color:var(--dm)}
.fe-dp-cap-line[aria-current]{border-color:var(--ac);background:color-mix(in srgb,var(--ac) 10%,transparent);color:var(--tx)}
.fe-dp-cap-line[aria-current] .fe-dp-num{border-color:var(--ac);background:var(--ac);color:var(--card)}
.fe-dp-cap-words{flex:1;min-width:0;font-size:var(--fs-lg);line-height:1.5}
.fe-dp-cap-acts{display:inline-flex;align-items:center;gap:var(--sp-1);flex:none;align-self:center;font-variant-numeric:tabular-nums}
.fe-dp-cap-tools{display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-3)}
.fe-dp-cap-tools [data-live]{color:var(--tone-danger)}
.fe-dp-cap-mic{margin-left:auto;min-width:0}
.fe-dp-cap-live{display:inline-flex;align-items:center;gap:var(--sp-3);font-size:var(--fs-sm);font-variant-numeric:tabular-nums;color:var(--mt)}
.fe-dp-cap-live>i{position:relative;width:calc(var(--sp-9) * 3);height:var(--sp-2);border-radius:var(--r-full);background:var(--s2);overflow:hidden}
.fe-dp-cap-live>i::after{content:'';position:absolute;inset:0;background:var(--tone-ok);transform-origin:left;transform:scaleX(var(--lv,0));transition:transform var(--t-fast) linear}
.fe-dp-card[data-kind="capture"]>.notice{margin:0;padding:0}
.fe-dp-cap-item{display:flex;align-items:center;gap:var(--sp-3);min-height:var(--row-h);padding:0 var(--sp-4);border-radius:var(--row-r);color:var(--mt)}
.fe-dp-cap-item:hover{background:var(--hover)}
.fe-dp-cap-item>:is(svg,img){flex:none;box-sizing:border-box;width:var(--ctl-sm);height:var(--ctl-sm)}
.fe-dp-cap-item>svg{padding:var(--sp-2)}
.fe-dp-cap-item>img{object-fit:cover;border-radius:var(--r-xs)}
.fe-dp-cap-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tx);text-decoration:none}
/* On a narrow page a line keeps its full width and its take sits under it. */
@container fe-main (max-width:720px){
  .fe-dp-cap-line{flex-wrap:wrap;row-gap:var(--sp-2)}
  .fe-dp-cap-line .fe-dp-cap-words{flex-basis:calc(100% - var(--ctl-md) - var(--sp-4))}
  .fe-dp-cap-line .fe-dp-cap-acts{margin-left:auto}
}
a.fe-dp-cap-name:hover{text-decoration:underline}
.fe-dp-cap-size{flex:none;font-size:var(--fs-sm);color:var(--dm)}
`;var Ll=`/* The export preview: the settings down the left, the page as it will be saved on the right. */
.fe-xp-box{position:relative;z-index:1;width:min(1180px,calc(100vw - var(--sp-9) * 2));height:min(900px,calc(100vh - var(--sp-9) * 2));display:flex;flex-direction:column;overflow:hidden}
.fe-xp-box[data-size="lg"]{width:88vw;height:90vh}
.fe-xp-box[data-size="xl"]{width:calc(100vw - 32px);height:calc(100vh - 32px)}
.fe-xp-head{flex:none;display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-4) var(--sp-4) var(--sp-4) var(--sp-6);border-bottom:1px solid var(--bd)}
.fe-xp-title{font-size:var(--fs-lg);font-weight:600;margin-right:var(--sp-3)}
.fe-xp-sp{flex:1}
.fe-xp-state{color:var(--mt);font-size:var(--fs-sm)}
.fe-xp-body{flex:1;min-height:0;display:flex}
.fe-xp-side{flex:none;width:220px;padding:var(--sp-5);border-right:1px solid var(--bd);display:flex;flex-direction:column;gap:var(--sp-3);overflow:auto}
.fe-xp-l{font-size:var(--fs-xs);font-weight:600;color:var(--mt)}
.fe-xp-opts{display:flex;flex-direction:column;gap:var(--sp-1)}
.fe-xp-opt{display:flex;align-items:center;justify-content:space-between;gap:var(--sp-4);min-height:var(--ctl-lg);cursor:pointer}
.fe-xp-none{color:var(--mt)}
.fe-xp-frame{flex:1;min-width:0;border:0;background:var(--bg)}
@container dlg (max-width:720px){.fe-xp-box,.fe-xp-box[data-size]{width:calc(100vw - 12px);height:calc(100dvh - 12px)}.fe-xp-body{flex-direction:column}.fe-xp-side{width:auto;border-right:0;border-bottom:1px solid var(--bd)}.fe-xp-title,#fe-xp-size{display:none}}
.fe-ask-large-box :is(#fe-ask-side-btn:not([hidden]),#fe-ask-size){display:inline-flex}
.fe-ask-large-box #fe-ask-hist-btn{display:none}
.fe-ask-side{position:relative;flex:none;min-width:220px;display:flex;flex-direction:column;border-right:1px solid var(--bd);background:var(--s2)}
.fe-ask-side[hidden]{display:none}
.fe-ask-side-top{display:flex;align-items:center;justify-content:space-between;gap:var(--sp-2);flex:none;padding:var(--sp-4) var(--gut)}
.fe-ask-side-chats{flex:1;padding:0 var(--sp-3) var(--sp-3)}
.fe-ask-side-file{flex:1;min-height:0;display:flex;flex-direction:column;border-top:1px solid var(--bd);background:var(--bg)}
.fe-ask-side[data-tab="chats"] .fe-ask-side-file,.fe-ask-side[data-tab="file"] .fe-ask-side-chats{display:none}
.fe-ask-file-bar{flex:none;border-bottom:1px solid var(--bd)}
.fe-ask-file-bar [hidden]{display:none}
.fe-ask-file-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tx);font-size:var(--fs-md);font-weight:600;text-decoration:none}
.fe-ask-file-name:hover{color:var(--ac);text-decoration:underline}
.fe-ask-file-facts{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dm);font-size:var(--fs-sm)}
.fe-ask-file-body{flex:1;min-height:0;overflow:auto;outline:none;font-size:var(--fs-md)}
.fe-ask-file-body .fe-md{font-size:var(--fs-lg)}
.fe-ask-files-in{display:flex;flex-direction:column;padding:var(--sp-3)}
.fe-ask-files-in .row{border:0;background:none;font:inherit;font-size:var(--fs-md);text-align:left;cursor:pointer}
.fe-ask-files-in .row:hover{background:var(--hover)}
.fe-ask-files-in .row > span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ask-side-rz{position:absolute;right:-4px;top:0;width:8px;height:100%;z-index:2}
/* The chat in the window: a bar, messages in a readable column that scrolls by itself, and the box at the foot. */
.fe-ask-large-box > #fe-ask{flex:1;min-width:0;min-height:0;overflow:hidden;--ask-in:max(var(--sp-6),calc((100% - 760px) / 2))}
.fe-ask-large-box .fe-ask-top{flex:none;gap:var(--sp-2);margin:0;padding:var(--sp-4) var(--sp-4) var(--sp-4) var(--sp-6);border-bottom:1px solid var(--bd)}
.fe-ask-large-box .fe-ask-top:has(#fe-ask-side-btn:not([hidden])){padding-left:var(--sp-4)}
.fe-ask-large-box .fe-ask-title{font-size:var(--fs-lg)}
.fe-ask-large-box .fe-ask-rename{max-width:420px}
.fe-ask-large-box #fe-ask-thread{gap:var(--sp-7);padding:var(--sp-6) var(--ask-in) var(--sp-7)}
.fe-ask-large-box .fe-ask-turn{gap:var(--sp-5)}
.fe-ask-large-box .fe-ask-q{max-width:80%;padding:var(--sp-4) var(--sp-6);border-radius:18px 18px 5px 18px;font-size:var(--fs-lg);line-height:1.5}
.fe-ask-large-box .fe-ask-a.fe-md{font-size:var(--fs-lg);line-height:1.65}
.fe-ask-large-box .fe-ask-empty{font-size:var(--fs-lg)}
.fe-ask-large-box .fe-ask-mark{width:60px;height:60px}
.fe-ask-large-box .fe-ask-mark svg{width:26px;height:26px}
.fe-ask-large-box .fe-ask-form{margin:0;padding:0 var(--ask-in) var(--sp-6)}
.fe-ask-large-box .fe-ask-box{padding:var(--sp-5) var(--sp-5) var(--sp-4) var(--sp-6);border-radius:18px;box-shadow:var(--pop-sh)}
.fe-ask-large-box #fe-ask-q{font-size:var(--fs-lg)}
@media (max-width:760px){
  .fe-ask-large-box,.fe-ask-large-box[data-size]{width:calc(100vw - 12px);height:calc(100dvh - 12px)}
  .fe-ask-large-box #fe-ask-size{display:none}
  .fe-ask-side{position:absolute;inset:0 auto 0 0;z-index:3;width:min(88%,360px)!important;box-shadow:var(--pop-sh)}
  .fe-ask-side[data-tab="file"]{width:100%!important}
}
.fe-dv-view-box{position:relative;z-index:1;width:calc(100vw - var(--sp-9) * 2);height:calc(100vh - var(--sp-9) * 2);display:flex;flex-direction:column;outline:none}
.fe-dv-view-head{display:flex;align-items:center;gap:var(--sp-2);padding:var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-5);border-bottom:1px solid var(--bd)}
.fe-dv-view-titles{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--sp-1)}
.fe-dv-view-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;color:var(--tx)}
.fe-dv-view-title:has(.fe-dv-view-name){display:flex;align-items:baseline;gap:var(--sp-2);white-space:normal}
.fe-dv-view-title>.badge{flex:none}
.fe-dv-view-name{min-width:0;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}
.fe-dv-view-sub{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-sm);color:var(--dm)}
.fe-dv-view-tools{display:flex;gap:var(--sp-1)}
.fe-dv-view-body{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column}
.fe-dv-view-row{flex:1;min-height:0;display:flex}
/* The set's rail: small copies under each choice's name, so a whole set fits to skim; more to a row as it is made wider. */
.fe-dv-rail-pane{position:relative;flex:none;display:flex;width:var(--pane-w,calc(var(--sp-9) * 6.5));max-width:50%;box-sizing:border-box;border-right:1px solid var(--bd);background:var(--s1)}
.fe-dv-rail{flex:1;min-width:0;box-sizing:border-box;overflow-y:auto;display:flex;flex-direction:column;gap:var(--sp-4);padding:var(--sp-3) var(--sp-4)}
/* Right of it: which choice this is, in full, then the picture, then the note. */
.fe-dv-view-main{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column}
.fe-dv-choice{flex:none;display:flex;align-items:baseline;gap:var(--sp-3);max-height:30%;overflow:auto;padding:var(--sp-3) var(--sp-5);border-bottom:1px solid var(--bd)}
.fe-dv-choice[hidden]{display:none}
.fe-dv-choice-tx{flex:1;min-width:0;margin:0;line-height:1.5;color:var(--mt);overflow-wrap:anywhere}
.fe-dv-choice-tx>b{font-weight:600;color:var(--tx)}
.fe-dv-choice-tx>b+span{margin-left:var(--sp-2)}
.fe-dv-choice-file{flex:none;max-width:40%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-sm);color:var(--dm)}
.fe-dv-view-note{flex:none;padding:var(--sp-3) var(--sp-5) var(--sp-2);border-top:1px solid var(--bd);background:var(--s1)}
.fe-dv-view-at{align-self:center;min-width:4.5em;text-align:center;font-size:var(--fs-sm);color:var(--mt);font-variant-numeric:tabular-nums}
.fe-dv-rail-grp{display:flex;flex-direction:column;gap:var(--sp-2)}
.fe-dv-rail-head{display:flex;align-items:baseline;gap:var(--sp-2);font-size:var(--fs-sm);color:var(--mt)}
.fe-dv-rail-name{min-width:0;flex:1 1 auto}
/* Pick an option from the large view, with the page's own choice shown live. */
.fe-dv-rail-pick{display:flex;align-items:center;gap:var(--sp-2);width:100%;min-width:0;padding:var(--sp-1) var(--sp-2);background:none;border:1px solid transparent;border-radius:var(--r-sm);color:inherit;font:inherit;text-align:left;cursor:pointer}
.fe-dv-rail-pick:hover{background:var(--hover)}
.fe-dv-rail-pick[aria-checked="true"]{border-color:var(--ac);background:color-mix(in srgb,var(--ac) 12%,transparent);color:var(--tx)}
.fe-dv-rail-pick[aria-checked="true"] .fe-dp-num{border-color:var(--ac);background:var(--ac);color:var(--card)}
.fe-dv-rail-grp:has([aria-current]) .fe-dv-rail-head{color:var(--tx)}
.fe-dv-rail-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:var(--sp-2)}
.fe-dv-thumb{display:block;padding:0;aspect-ratio:16 / 10;overflow:hidden;background:var(--s2);border:1px solid var(--bd);border-radius:var(--r-xs);cursor:pointer}
.fe-dv-thumb:hover{border-color:var(--bd2)}
.fe-dv-thumb[aria-current]{border-color:var(--ac);box-shadow:0 0 0 1px var(--ac)}
.fe-dv-thumb img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
.fe-dv-thumb-mock{display:block;padding:var(--sp-1);font-size:var(--fs-xs);color:var(--mt);text-align:left;overflow-wrap:anywhere}
.fe-ql-imgstage.can-pan{cursor:grab}
.fe-ql-imgstage.panning{cursor:grabbing;user-select:none}
@media (max-width:720px){
  .fe-dv-view-row{flex-direction:column-reverse}
  .fe-dv-rail-pane{width:auto;max-width:none;border-right:0;border-top:1px solid var(--bd)}
  .fe-dv-rail-pane>.fe-pane-rz,.fe-dv-choice-file{display:none}
  .fe-dv-rail{max-height:calc(var(--sp-9) * 3);flex-direction:row;overflow:auto hidden}
  .fe-dv-rail-grp{flex:none}
  .fe-dv-rail-name{max-width:calc(var(--sp-9) * 4)}
  .fe-dv-rail-thumbs{display:flex}
  .fe-dv-thumb{flex:none;width:calc(var(--sp-9) * 2)}
}
.fe-dv-view-frame{flex:1;width:100%;border:0;background:rgb(var(--paper))}
.fe-dv-compare{flex-direction:row}
.fe-dv-cmp-pane+.fe-dv-cmp-pane{border-left:1px solid var(--bd)}
.fe-dv-cmp-pane{flex:1;min-width:0;display:flex;flex-direction:column;background:var(--card)}
.fe-dv-cmp-label{padding:var(--sp-2) var(--sp-5);font-size:var(--fs-sm);color:var(--mt);border-bottom:1px solid var(--bd)}
.fe-dv-cmp-scroll{flex:1;min-height:0;overflow:auto}
.fe-dv-pic{position:relative;display:block;width:calc(100% * var(--zoom,1))}
.fe-dv-pic>img{display:block;width:100%;max-width:none}
/* Marks: numbered boxes that say "look here", laid over the picture's drawn area. */
.fe-dv-marks{position:absolute;inset:0;pointer-events:none}
.fe-dv-mark{position:absolute;left:calc(var(--x) * 100%);top:calc(var(--y) * 100%);width:calc(var(--w) * 100%);height:calc(var(--h) * 100%);box-sizing:border-box;border:2px solid var(--nc-orange);border-radius:var(--r-xs);box-shadow:0 0 0 1px rgb(var(--ink) / .45)}
.fe-dv-mark>b,.fe-dv-mark-key b{display:inline-grid;place-items:center;min-width:var(--ctl-xs);height:var(--ctl-xs);padding:0 var(--sp-1);box-sizing:border-box;border-radius:var(--r-xs);background:var(--nc-orange);color:rgb(var(--ink));font:700 var(--fs-xs)/1 var(--mono)}
.fe-dv-marks b{position:absolute;top:0;left:0}
/* Comments on a picture: the same box, in the accent, a pin for a point, and a crosshair while picking. */
.fe-cm-pic .fe-dv-mark{pointer-events:auto;cursor:pointer;border-color:var(--ac)}
.fe-cm-pic .fe-dv-mark>b{background:var(--ac);color:rgb(var(--ink))}
.fe-cm-pic .fe-dv-mark[data-look="on"]{border-width:3px;background:color-mix(in srgb,var(--ac) 14%,transparent)}
.fe-cm-pic .fe-dv-mark[data-look="done"]{border-style:dashed;opacity:.55}
.fe-cm-pic .fe-dv-mark.pin{border:none;box-shadow:none}
.fe-cm-pic .fe-dv-mark.pin>b{transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 0 2px rgb(var(--ink) / .45)}
.fe-ql-imgsizer.fe-cm-picking,.fe-ql-imgsizer.fe-cm-picking img{cursor:crosshair}
.fe-dv-mark-key{display:flex;flex-wrap:wrap;gap:var(--sp-2) var(--sp-5);padding:var(--sp-3) var(--sp-4);font-size:var(--fs-sm);color:var(--mt)}
.fe-dv-mark-key>span{display:inline-flex;align-items:center;gap:var(--sp-2)}
.fe-dv-caption{display:block;padding:var(--sp-3) var(--sp-4) 0;font-size:var(--fs-sm)}
.fe-dv-caption:last-child{padding-bottom:var(--sp-3)}
.marks-off .fe-dv-marks,.marks-off .fe-dv-mark-key,.fe-ql-imgwrap:is([data-rot="90"],[data-rot="180"],[data-rot="270"],[data-flip="1"]) .fe-dv-marks{display:none}
.fe-dv-cmp-scroll iframe{display:block;width:100%;height:var(--mock-tall);border:0;background:rgb(var(--paper))}
.fe-dp-preview{position:relative;padding:var(--sp-4) var(--sp-5);background:var(--s1);border:1px solid var(--bd);border-radius:var(--row-r)}
.fe-dp-preview[data-view="md"]>.fe-dp-pre,.fe-dp-preview[data-view="raw"]>.fe-dp-md{display:none}
.fe-dp-rawbtn{float:right;margin:0 0 var(--sp-2) var(--sp-4)}
.fe-dp-preview>.fe-dp-pre{padding:0;background:none}
.fe-dp-pre{margin:0;padding:var(--sp-4);overflow-x:auto;font-family:var(--mono);font-size:var(--fs-sm);white-space:pre;background:var(--s2);border-radius:var(--row-r)}
.fe-dp-slots{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:var(--sp-2) var(--sp-4);margin:0}
.fe-dp-slot{display:contents}
.fe-dp-slot dt{font-size:var(--fs-xs);font-weight:650;letter-spacing:.06em;color:var(--dm)}
.fe-dp-slot dd{min-width:0;margin:0;color:var(--tx)}
.fe-dp-notefoot{display:flex;justify-content:flex-end;margin-top:var(--sp-2)}
.fe-dp-addnote{flex:none}
.fe-dp-addnote svg:last-child{width:12px;height:12px;transition:transform var(--t-fast) var(--ease)}
.fe-dp-addnote[aria-expanded="true"] svg:last-child{transform:rotate(180deg)}
.fe-dp-card.has-note .fe-dp-addnote{color:var(--ac)}
.fe-dp-note{margin-top:var(--sp-4)}
.fe-dp-note textarea{min-height:calc(var(--sp-9) * 2);max-height:40vh}
.fe-dv-view-note textarea{max-height:30vh}
:is(.fe-dp-note,.fe-dv-view-note) textarea{field-sizing:content;padding:var(--sp-3) var(--sp-4);background:var(--s2);border:1px solid var(--bd);border-radius:var(--r-md);font-size:var(--fs-md);line-height:1.5;color:var(--tx)}
.fe-dp-note textarea:focus,.fe-dv-view-note textarea:focus{border-color:var(--ac)}
.fe-dp-end textarea,:is(.fe-dp-note,.fe-dv-view-note)>textarea{width:100%;box-sizing:border-box}
.fe-dp-end{display:flex;flex-direction:column;gap:var(--sp-3);padding:var(--sp-6)}
#fe-dp.flagged-only .fe-dp-card:not([data-flag]),#fe-dp.flagged-only .fe-dp-grp:not(:has(.fe-dp-card[data-flag])){display:none}
`;var Tl=`/* Each window carries its place in the stack in --peek-n, which src/peek-window.ts raises on a press. */
.fe-peek{position:fixed;z-index:calc(var(--z-overlay) + var(--peek-n,0));display:flex;flex-direction:column}
.fe-peek-head{display:flex;flex:none;align-items:center;gap:var(--sp-2);padding:var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-4);border-bottom:1px solid var(--bd);cursor:grab;user-select:none}
.fe-peek-ico{display:inline-flex;flex:none}
.fe-peek-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-md);font-weight:600}
.fe-peek-head [data-modes]{flex:none}
.fe-peek-body{flex:1;min-height:0;overflow:auto;outline:none;font-size:var(--fs-md)}
.fe-peek-body .fe-md{font-size:var(--fs-lg)}
/* The same file inside the page, under the line that names it: part of the flow, with its size grip along the foot. */
.fe-peek.inline{position:relative;z-index:auto;margin:var(--sp-3) 0 var(--sp-5);cursor:auto;box-shadow:none;border:1px solid var(--ac)}
.fe-peek.inline[hidden]{display:none}
.fe-peek.inline > .fe-peek-head{cursor:auto}
/* The card it came from has just said what the front matter says. */
.fe-peek.inline .fe-md-fm{display:none}
#fe .fe-peek.inline .fe-peek-body > .fe-md{padding:var(--sp-4) var(--sp-6);font-size:var(--fs-md)}
#fe .fe-peek.inline .fe-peek-body > .fe-md > .fe-md-fm + *{margin-top:0}
.fe-peek.inline > .fe-peek-rz{position:static;width:100%;height:var(--sp-4)}
.fe-peek-rz{position:absolute;right:0;bottom:0;width:var(--ctl-xs);height:var(--ctl-xs);z-index:2}
`;var Cl=`/* Parts that start hidden and are shown by clearing their hidden attribute. */
#fe-ed-hist[hidden],#fe-fe-banner[hidden],#fe-fe[hidden],.fe-dlg[hidden],#fe-rc-tabs-sec[hidden],
#fe-sg-panel[hidden],#fe-filter-bar[hidden],#fe-find-depth-wrap[hidden],#fe-st-term-custom-row[hidden],#fe-ed-file[hidden],#fe-st-import-file[hidden]{display:none}
/* Reduced motion, in one place: the motion tokens go to zero and anything left still settles at once. */
@media (prefers-reduced-motion:reduce){
  :root,#fe{--t-fast:0ms;--t-base:0ms;--t-slow:0ms;--t-arrive:0ms}
  #fe-hint{transition:none}
  #fe *,#fe *::before,#fe *::after{animation-duration:var(--t-off)!important;animation-iteration-count:1!important;transition-duration:var(--t-off)!important}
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
}
@container dlg (max-width:720px){
  .fe-dlg-box{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr)}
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
`;var Al=dl+cl+fl+pl+hl+ml+gl+ul+vl+bl+wl+xl+yl+kl+Sl+$l+El+Ml+Ll+Tl+Cl;var zl=`
/* Palettes beyond the first four: dark tokens, then light. */
#fe[data-palette="pine"],html:has(#fe[data-palette="pine"]){
  --bg:oklch(0.172 0.015 190);--s1:oklch(0.2 0.015 190);--s2:oklch(0.268 0.015 190);--s3:oklch(0.34 0.015 190);--bd:oklch(0.325 0.015 190);--bd2:oklch(0.42 0.015 190);--tx:oklch(0.945 0.007 190);--mt:oklch(0.785 0.013 190);--dm:oklch(0.69 0.013 190);--ac:oklch(.83 .095 170);--tx-on-ac:oklch(0.19 0.015 190);--dir:oklch(.80 .060 182)}
#fe[data-palette="pine"][data-theme="light"],html:has(#fe[data-palette="pine"][data-theme="light"]){
  --bg:oklch(0.905 0.012 190);--s1:oklch(0.99 0.003 190);--s2:oklch(0.955 0.007 190);--s3:oklch(0.91 0.012 190);--bd:oklch(0.89 0.011 190);--bd2:oklch(0.79 0.015 190);--tx:oklch(0.25 0.020 190);--mt:oklch(0.425 0.022 190);--dm:oklch(0.5 0.022 190);--ac:oklch(.43 .085 172);--tx-on-ac:#ffffff;--dir:oklch(.48 .065 186)}
#fe[data-palette="rose"],html:has(#fe[data-palette="rose"]){
  --bg:oklch(0.172 0.017 330);--s1:oklch(0.2 0.017 330);--s2:oklch(0.268 0.017 330);--s3:oklch(0.34 0.017 330);--bd:oklch(0.325 0.017 330);--bd2:oklch(0.42 0.017 330);--tx:oklch(0.945 0.009 330);--mt:oklch(0.785 0.015 330);--dm:oklch(0.69 0.015 330);--ac:oklch(.80 .100 350);--tx-on-ac:oklch(0.19 0.017 330);--dir:oklch(.79 .055 325)}
#fe[data-palette="rose"][data-theme="light"],html:has(#fe[data-palette="rose"][data-theme="light"]){
  --bg:oklch(0.905 0.011 330);--s1:oklch(0.99 0.002 330);--s2:oklch(0.955 0.006 330);--s3:oklch(0.91 0.011 330);--bd:oklch(0.89 0.010 330);--bd2:oklch(0.79 0.013 330);--tx:oklch(0.25 0.018 330);--mt:oklch(0.425 0.020 330);--dm:oklch(0.5 0.020 330);--ac:oklch(.46 .145 354);--tx-on-ac:#ffffff;--dir:oklch(.50 .070 328)}
#fe[data-palette="copper"],html:has(#fe[data-palette="copper"]){
  --bg:oklch(0.172 0.005 265);--s1:oklch(0.2 0.005 265);--s2:oklch(0.268 0.005 265);--s3:oklch(0.34 0.005 265);--bd:oklch(0.325 0.005 265);--bd2:oklch(0.42 0.005 265);--tx:oklch(0.945 0.003 265);--mt:oklch(0.785 0.005 265);--dm:oklch(0.69 0.005 265);--ac:oklch(.79 .110 48);--tx-on-ac:oklch(0.19 0.005 265);--dir:oklch(.77 .030 255)}
#fe[data-palette="copper"][data-theme="light"],html:has(#fe[data-palette="copper"][data-theme="light"]){
  --bg:oklch(0.905 0.004 265);--s1:oklch(0.99 0.001 265);--s2:oklch(0.955 0.002 265);--s3:oklch(0.91 0.004 265);--bd:oklch(0.89 0.003 265);--bd2:oklch(0.79 0.005 265);--tx:oklch(0.25 0.006 265);--mt:oklch(0.425 0.007 265);--dm:oklch(0.5 0.007 265);--ac:oklch(.54 .140 42);--tx-on-ac:#ffffff;--dir:oklch(.50 .030 255)}
#fe[data-palette="teal"],html:has(#fe[data-palette="teal"]){
  --bg:#0f1316;--s1:#151b1f;--s2:#1c2328;--s3:#253039;--bd:#243038;--bd2:#34434d;--tx:#e7eef1;--mt:#a3b2ba;--dm:#7f9099;--ac:#3cc6c0;--tx-on-ac:#0f1316;--dir:#a3b2ba}
#fe[data-palette="teal"][data-theme="light"],html:has(#fe[data-palette="teal"][data-theme="light"]){
  --bg:#eef3f5;--s1:#ffffff;--s2:#eaf0f2;--s3:#dde6ea;--bd:#dbe4e8;--bd2:#c5d2d8;--tx:#17232a;--mt:#4f6370;--dm:#6b7f8a;--ac:#0b7a76;--tx-on-ac:#ffffff;--dir:#5d717c}
#fe[data-palette="ocean"],html:has(#fe[data-palette="ocean"]){
  --bg:#0d1219;--s1:#131a24;--s2:#19222f;--s3:#222d3d;--bd:#222c3a;--bd2:#313e50;--tx:#e6edf5;--mt:#a1b0c2;--dm:#7d8ca0;--ac:#4da3ff;--tx-on-ac:#0d1219;--dir:#a1b0c2}
#fe[data-palette="ocean"][data-theme="light"],html:has(#fe[data-palette="ocean"][data-theme="light"]){
  --bg:#eef3f9;--s1:#ffffff;--s2:#e9eff7;--s3:#dbe5f1;--bd:#d9e2ee;--bd2:#c2cfdf;--tx:#152030;--mt:#4b5d75;--dm:#687a92;--ac:#1f6fd1;--tx-on-ac:#ffffff;--dir:#5b6d85}
#fe[data-palette="forest"],html:has(#fe[data-palette="forest"]){
  --bg:#0e1310;--s1:#141b16;--s2:#1a231d;--s3:#232e26;--bd:#232d26;--bd2:#334136;--tx:#e6efe8;--mt:#a3b3a7;--dm:#7f9184;--ac:#5fc77a;--tx-on-ac:#0e1310;--dir:#a3b3a7}
#fe[data-palette="forest"][data-theme="light"],html:has(#fe[data-palette="forest"][data-theme="light"]){
  --bg:#f0f4ef;--s1:#ffffff;--s2:#eaf0e9;--s3:#dde6dc;--bd:#dbe3d9;--bd2:#c3d0c1;--tx:#18241a;--mt:#4d6151;--dm:#697d6c;--ac:#247338;--tx-on-ac:#ffffff;--dir:#5a6e5d}
#fe[data-palette="ember"],html:has(#fe[data-palette="ember"]){
  --bg:#14100d;--s1:#1c1612;--s2:#251d17;--s3:#30261e;--bd:#30261f;--bd2:#45372b;--tx:#f2e9e1;--mt:#bba99a;--dm:#988676;--ac:#ff8a3d;--tx-on-ac:#14100d;--dir:#bba99a}
#fe[data-palette="ember"][data-theme="light"],html:has(#fe[data-palette="ember"][data-theme="light"]){
  --bg:#f8f2ec;--s1:#fffcf9;--s2:#f4ebe2;--s3:#eadccf;--bd:#e8dccf;--bd2:#d6c3b0;--tx:#2b1f15;--mt:#6c5847;--dm:#88725f;--ac:#a64a0e;--tx-on-ac:#ffffff;--dir:#7a6553}
#fe[data-palette="nord"],html:has(#fe[data-palette="nord"]){
  --bg:#1f232b;--s1:#262b34;--s2:#2c323c;--s3:#353c48;--bd:#353c47;--bd2:#444c59;--tx:#e5e9f0;--mt:#aeb6c4;--dm:#8a93a3;--ac:#88c0d0;--tx-on-ac:#1f232b;--dir:#aeb6c4}
#fe[data-palette="nord"][data-theme="light"],html:has(#fe[data-palette="nord"][data-theme="light"]){
  --bg:#eceff4;--s1:#ffffff;--s2:#e5e9f0;--s3:#d8dee9;--bd:#d8dee9;--bd2:#c2cad6;--tx:#2e3440;--mt:#4c566a;--dm:#67728a;--ac:#4b6c96;--tx-on-ac:#ffffff;--dir:#5c667a}
#fe[data-palette="mocha"],html:has(#fe[data-palette="mocha"]){
  --bg:#1e1e2e;--s1:#232334;--s2:#2a2a3c;--s3:#313244;--bd:#313244;--bd2:#45475a;--tx:#cdd6f4;--mt:#a6adc8;--dm:#8a8fa8;--ac:#cba6f7;--tx-on-ac:#1e1e2e;--dir:#a6adc8}
#fe[data-palette="mocha"][data-theme="light"],html:has(#fe[data-palette="mocha"][data-theme="light"]){
  --bg:#eff1f5;--s1:#ffffff;--s2:#e6e9ef;--s3:#dce0e8;--bd:#dce0e8;--bd2:#bcc0cc;--tx:#4c4f69;--mt:#5c5f77;--dm:#646880;--ac:#8839ef;--tx-on-ac:#ffffff;--dir:#6c6f85}
#fe[data-palette="solar"],html:has(#fe[data-palette="solar"]){
  --bg:#002b36;--s1:#05323e;--s2:#073642;--s3:#0d4250;--bd:#0d3f4b;--bd2:#1a5463;--tx:#eee8d5;--mt:#93a1a1;--dm:#849597;--ac:#e0a800;--tx-on-ac:#002b36;--dir:#93a1a1}
#fe[data-palette="solar"][data-theme="light"],html:has(#fe[data-palette="solar"][data-theme="light"]){
  --bg:#fdf6e3;--s1:#fffbef;--s2:#eee8d5;--s3:#e4dcc4;--bd:#e6dfc8;--bd2:#d3c9ab;--tx:#073642;--mt:#586e75;--dm:#5b7178;--ac:#8a6700;--tx-on-ac:#ffffff;--dir:#657b82}
#fe[data-palette="grove"],html:has(#fe[data-palette="grove"]){
  --bg:#1d2021;--s1:#242526;--s2:#2c2a29;--s3:#3c3836;--bd:#3c3836;--bd2:#504945;--tx:#ebdbb2;--mt:#bdae93;--dm:#a89984;--ac:#b8bb26;--tx-on-ac:#1d2021;--dir:#bdae93}
#fe[data-palette="grove"][data-theme="light"],html:has(#fe[data-palette="grove"][data-theme="light"]){
  --bg:#f9f5d7;--s1:#fffbe8;--s2:#f2e5bc;--s3:#ebdbb2;--bd:#e5d6aa;--bd2:#d5c4a1;--tx:#3c3836;--mt:#665c54;--dm:#74685d;--ac:#6e6a0c;--tx-on-ac:#ffffff;--dir:#7c6f64}
#fe[data-palette="velvet"],html:has(#fe[data-palette="velvet"]){
  --bg:#22212c;--s1:#282a36;--s2:#2f3140;--s3:#383a4c;--bd:#363849;--bd2:#4a4d63;--tx:#f8f8f2;--mt:#b9bccf;--dm:#9195b0;--ac:#ff79c6;--tx-on-ac:#22212c;--dir:#b9bccf}
#fe[data-palette="velvet"][data-theme="light"],html:has(#fe[data-palette="velvet"][data-theme="light"]){
  --bg:#f7f5fb;--s1:#ffffff;--s2:#efebf6;--s3:#e3ddef;--bd:#e2dcee;--bd2:#cdc4e0;--tx:#282a36;--mt:#565975;--dm:#6b6e8b;--ac:#b4237a;--tx-on-ac:#ffffff;--dir:#626582}
#fe[data-palette="coral"],html:has(#fe[data-palette="coral"]){
  --bg:#161211;--s1:#1e1817;--s2:#271f1d;--s3:#322826;--bd:#322826;--bd2:#483a37;--tx:#f4ebe8;--mt:#c2aca6;--dm:#9f8984;--ac:#ff7b6b;--tx-on-ac:#161211;--dir:#c2aca6}
#fe[data-palette="coral"][data-theme="light"],html:has(#fe[data-palette="coral"][data-theme="light"]){
  --bg:#fcf3f1;--s1:#ffffff;--s2:#f7e8e4;--s3:#eed8d2;--bd:#edd9d3;--bd2:#dfc2ba;--tx:#2d1b17;--mt:#6f524b;--dm:#84665f;--ac:#c13a29;--tx-on-ac:#ffffff;--dir:#7b5d56}
#fe[data-palette="neon"],html:has(#fe[data-palette="neon"]){
  --bg:#1a1b26;--s1:#1f2030;--s2:#24283b;--s3:#2c3047;--bd:#2a2e42;--bd2:#3b4261;--tx:#c0caf5;--mt:#9aa5ce;--dm:#7d86aa;--ac:#7dcfff;--tx-on-ac:#1a1b26;--dir:#9aa5ce}
#fe[data-palette="neon"][data-theme="light"],html:has(#fe[data-palette="neon"][data-theme="light"]){
  --bg:#e9ebf3;--s1:#ffffff;--s2:#e1e4ef;--s3:#d3d8e8;--bd:#d5d9e7;--bd2:#bcc2d8;--tx:#343b58;--mt:#4c5578;--dm:#5e6688;--ac:#0b6f8f;--tx-on-ac:#ffffff;--dir:#5a6385}
#fe[data-palette="matcha"],html:has(#fe[data-palette="matcha"]){
  --bg:#12140f;--s1:#191c15;--s2:#20241b;--s3:#2a2f23;--bd:#292e22;--bd2:#3c4331;--tx:#ecefe2;--mt:#b0b79d;--dm:#90977e;--ac:#b5d36b;--tx-on-ac:#12140f;--dir:#b0b79d}
#fe[data-palette="matcha"][data-theme="light"],html:has(#fe[data-palette="matcha"][data-theme="light"]){
  --bg:#f4f5ec;--s1:#fefff8;--s2:#ecefe0;--s3:#e0e5cf;--bd:#dfe3cf;--bd2:#c9d0b0;--tx:#22261a;--mt:#545c42;--dm:#687056;--ac:#557311;--tx-on-ac:#ffffff;--dir:#626a4e}
#fe[data-palette="plum"],html:has(#fe[data-palette="plum"]){
  --bg:#18121a;--s1:#1f1722;--s2:#281d2c;--s3:#332538;--bd:#322537;--bd2:#47354e;--tx:#f1e9f3;--mt:#bba7c1;--dm:#98859e;--ac:#f2c14e;--tx-on-ac:#18121a;--dir:#bba7c1}
#fe[data-palette="plum"][data-theme="light"],html:has(#fe[data-palette="plum"][data-theme="light"]){
  --bg:#f8f2f9;--s1:#ffffff;--s2:#f1e7f3;--s3:#e6d7e9;--bd:#e5d6e8;--bd2:#d2bdd6;--tx:#2a1a2e;--mt:#634f68;--dm:#7a657f;--ac:#865700;--tx-on-ac:#ffffff;--dir:#705a75}
.fe-set-thumb[data-p="pine"]{--a:oklch(.83 .095 170);--b:oklch(.242 0.015 190)}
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




/* Segmented: a row of buttons with one on (docs/system/segmented.md). The
   group is one control high, md 28 (the default) or lg 32 with data-size, or a
   pill of 22 with data-round;
   its items are 4px shorter, rounded squares inside it. An item with only
   an icon is square. */
.fe-seg{--seg-h:var(--ctl-md);display:inline-flex;align-items:stretch;gap:var(--sp-1);height:var(--seg-h);padding:var(--sp-1);box-sizing:border-box;border-radius:var(--r-md);background:var(--well)}
.fe-seg[data-size="lg"]{--seg-h:var(--ctl-lg)}
.fe-seg[data-round]{--seg-h:var(--ctl-sm);--r-in:var(--r-full);border-radius:var(--r-full)}
.fe-seg-b{display:inline-flex;align-items:center;justify-content:center;gap:var(--sp-3);min-width:calc(var(--seg-h) - 4px);padding:0 var(--sp-4);border:0;
  background:none;color:var(--mt);font:inherit;font-size:var(--type-ui);font-weight:500;cursor:pointer;white-space:nowrap;box-sizing:border-box;border-radius:var(--r-in);transition:background-color var(--t-fast) var(--ease),color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease),transform var(--t-fast) var(--ease),opacity var(--t-fast) var(--ease)}
.fe-seg-b.ico{width:calc(var(--seg-h) - 4px);padding:0}
.fe-seg-b svg{flex:none;width:var(--ic);height:var(--ic)}
.fe-seg-b:hover{color:var(--tx);background:var(--hover)}
.fe-seg-b.on,.fe-seg-b.on:hover{color:var(--ac);background:var(--on)}
.fe-seg-b:focus-visible{outline:2px solid var(--ac);outline-offset:1px}

/* A slider that steps through set values, with the value beside it. */
.fe-sld{display:inline-flex;align-items:center;gap:var(--sp-5);width:240px;--pct:50%}
.fe-sld input{flex:1;min-width:0;height:20px;margin:0;background:none;appearance:none;-webkit-appearance:none;cursor:pointer}
.fe-sld input::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:linear-gradient(90deg,var(--mt) var(--pct),var(--shade2) var(--pct))}
.fe-sld input::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-6px;border-radius:50%;background:rgb(var(--paper));transition:transform var(--t-fast) var(--ease);box-shadow:var(--lift)}
.fe-sld input:hover::-webkit-slider-thumb{transform:scale(1.12)}
.fe-sld input:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 3px color-mix(in srgb,var(--ac) 40%,transparent),0 1px 3px rgb(var(--ink) / .3)}
.fe-sld output{min-width:48px;padding:var(--sp-2) var(--sp-4);border-radius:var(--r-sm);background:color-mix(in srgb,var(--tx) 6%,transparent);font:500 var(--fs-md) var(--mono);color:var(--tx);text-align:center}

/* A dropdown button and its list. */
.fe-dd{--dd-h:var(--ctl-md);display:inline-flex}
.fe-dd[data-size="lg"]{--dd-h:var(--ctl-lg)}
.fe-dd[data-size="sm"]{--dd-h:var(--ctl-sm)}
.fe-dd[data-size="sm"] .fe-dd-btn{font-size:var(--type-small)}
.fe-dd-btn{display:inline-flex;align-items:center;gap:var(--sp-4);min-width:160px;height:var(--dd-h);padding:0 var(--sp-4);border:1px solid var(--bd2);border-radius:var(--row-r);background:var(--bg);
  color:var(--tx);font:inherit;font-size:var(--type-ui);cursor:pointer;border-color:transparent;background-color:var(--field);box-shadow:var(--field-sh);transition:background-color var(--t-fast) var(--ease),color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease),transform var(--t-fast) var(--ease),opacity var(--t-fast) var(--ease)}
/* The same surface and hairline as a TextBox: fields and dropdowns read as one family. */
.fe-dd-btn:hover{border-color:transparent}
.fe-dd-btn[aria-expanded="true"]{box-shadow:var(--ring)}
/* Quiet: in a bar of buttons it reads as one more of them, and is lit while it is set to something. */
.fe-dd[data-quiet] .fe-dd-btn{min-width:0;gap:var(--sp-2);padding:0 var(--sp-3);background:none;box-shadow:none;color:var(--mt)}
.fe-dd[data-quiet] .fe-dd-btn:hover{background:var(--hover);color:var(--tx)}
.fe-dd[data-quiet]:not([data-value="off"]) .fe-dd-btn{color:var(--ac)}
.fe-dd-btn:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
.fe-dd-cur{flex:1;display:flex;align-items:center;gap:var(--sp-4);min-width:0;text-align:left}
.fe-dd-cur span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-dd-cur svg{flex:none;width:14px;height:14px;color:var(--mt)}
.fe-dd-btn > svg{flex:none;color:var(--dm)}
.fe-dd-none{color:var(--dm)}
.fe-dd-list{position:fixed;z-index:var(--z-toast);max-height:min(360px,60vh);overflow-y:auto;padding:var(--sp-2);border-radius:var(--pop-r);
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur)}
.fe-dd-opt{display:flex;align-items:center;gap:var(--sp-4);min-height:var(--ctl-lg);padding:0 var(--sp-4);color:var(--tx);font-size:var(--row-fs);cursor:pointer;white-space:nowrap;border-radius:var(--r-sm)}
.fe-dd-opt svg{flex:none;width:14px;height:14px;color:var(--mt)}
.fe-dd-l{flex:1}
.fe-dd-h{color:var(--dm);font-size:var(--fs-sm);padding-left:var(--sp-5)}
.fe-dd-g{padding:var(--sp-4) var(--sp-5) var(--sp-2);color:var(--dm);font-size:var(--fs-sm);font-weight:600}
.fe-dd-g:first-child{padding-top:var(--sp-2)}
/* Chip: a short label in a pill (docs/system/chip.md). Class chip. Tags,
   filters and facts. --chip carries a tag's colour for the border, the dot
   and the fill. data-size: sm 18 for listing rows, md 22 (the default).
   data-fill: a soft fill instead of a border. data-tone: due, done, quiet.
   A button chip is a filter: on with .on or aria-pressed. A removable chip
   ends in an xs Button. */
.chip{--chip-h:var(--ctl-sm);display:inline-flex;align-items:center;gap:var(--sp-2);max-width:100%;height:var(--chip-h);padding:0 var(--sp-4);box-sizing:border-box;
  border:1px solid color-mix(in srgb,var(--chip,var(--bd2)) 55%,transparent);border-radius:var(--r-full);background:none;color:var(--mt);
  font:inherit;font-size:var(--type-small);line-height:1;white-space:nowrap;vertical-align:middle;transition:background-color var(--t-fast) var(--ease),color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease),transform var(--t-fast) var(--ease),opacity var(--t-fast) var(--ease)}
.chip[data-size="sm"]{--chip-h:var(--ctl-xs);padding:0 var(--sp-3);font-size:var(--fs-sm)}
.chip > svg{flex:none;width:12px;height:12px}
.chip > i{flex:none;width:6px;height:6px;border-radius:var(--r-full);background:var(--dot)}
.chip > span{min-width:0;line-height:1.35;overflow:hidden;text-overflow:ellipsis}
.chip:has(> .btn:last-child){padding-right:var(--sp-1)}
.chip[data-fill]{border-color:transparent;background:color-mix(in srgb,var(--chip,var(--ac)) 16%,transparent);color:var(--tx)}
.chip[data-tone="due"]{--chip:var(--nc-orange)}
.chip[data-tone="done"]{--chip:var(--nc-green)}
.chip[data-tone="quiet"]{background:var(--s2);color:var(--mt)}
.chip[data-mono]{font-family:var(--mono)}
.chip[data-add]{border-style:dashed}
.chip:not([data-add]){border-color:transparent;background:color-mix(in srgb,var(--chip,var(--mt)) 15%,transparent);color:var(--tx)}
button.chip{cursor:pointer;transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease),border-color var(--t-fast) var(--ease)}
button.chip:not(:disabled):hover{color:var(--tx);background:color-mix(in srgb,var(--chip,var(--mt)) 26%,transparent)}
button.chip[data-add]:not(:disabled):hover{border-style:solid;border-color:var(--ac)}
.chip.on,.chip[aria-pressed="true"],button.chip.on:hover{color:var(--tx);background:color-mix(in srgb,var(--chip,var(--ac)) 34%,transparent)}
button.chip:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
button.chip:disabled{opacity:.45;cursor:default}
/* Badge: a count in a small pill (docs/system/badge.md). Class badge.
   data-size: sm 14 on an icon's corner, md 18 (the default). data-tone:
   soft (the default), solid, quiet. Empty, it hides. */
.badge{--badge-h:18px;display:inline-flex;align-items:center;justify-content:center;gap:var(--sp-1);min-width:var(--badge-h);height:var(--badge-h);padding:0 var(--sp-2);
  box-sizing:border-box;border-radius:var(--r-full);background:color-mix(in srgb,var(--ac) 16%,transparent);color:var(--tx);
  font-size:var(--fs-xs);font-weight:500;line-height:1;white-space:nowrap;vertical-align:middle;font-variant-numeric:tabular-nums}
.badge[data-size="sm"]{--badge-h:14px;padding:0 var(--sp-2)}
.badge svg{flex:none;width:10px;height:10px}
.badge[data-tone="solid"]{background:var(--ac);color:var(--tx-on-ac)}
.badge[data-tone="quiet"]{background:var(--s2);color:var(--dm)}
.badge:empty{display:none}
/* Check: a box with a tick, and its label. Mixed shows a bar. */
.fe-check{display:inline-flex;align-items:center;gap:var(--sp-3);min-height:var(--ctl-sm);color:var(--mt);font-size:var(--type-small);cursor:pointer;user-select:none}
.fe-check:hover{color:var(--tx)}
.fe-check input{appearance:none;-webkit-appearance:none;display:grid;place-content:center;flex:none;width:14px;height:14px;margin:0;border:1px solid var(--bd2);border-radius:var(--r-xs);background:var(--card);cursor:pointer;
  transition:background var(--t-fast) var(--ease),border-color var(--t-fast) var(--ease)}
.fe-check:hover input{border-color:var(--mt)}
.fe-check input:checked,.fe-check input:indeterminate{background:var(--ac);border-color:var(--ac)}
.fe-check input:checked::after{content:'';width:7px;height:4px;margin-top:-2px;border:solid var(--tx-on-ac);border-width:0 0 2px 2px;transform:rotate(-45deg)}
.fe-check input:indeterminate::after{content:'';width:8px;height:2px;border-radius:1px;background:var(--tx-on-ac)}
.fe-check input:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
.fe-check input:disabled{opacity:.45;cursor:default}

/* A list edited as chips. */
.fe-chipin{display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-2);width:300px;max-width:100%;min-height:var(--ctl-lg);padding:var(--sp-1) var(--sp-3);box-sizing:border-box;border:1px solid var(--bd2);border-radius:var(--row-r);background:var(--bg);cursor:text;border-color:transparent;background-color:var(--field);box-shadow:var(--field-sh)}
.fe-set.wide .fe-chipin{width:100%}
.fe-chipin:focus-within{border-color:var(--ac);background-color:var(--card);box-shadow:0 0 0 3px color-mix(in srgb,var(--ac) 24%,transparent)}
.fe-chipin-in{flex:1;min-width:70px;height:24px;border:0;outline:0;background:none;color:var(--tx);font:var(--fs-md) var(--mono)}

/* App icons: a grid of 16 tiles. */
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
#fe-st-web-sites>.empty,#fe-st-web-marks>.empty{padding-inline:var(--sp-6)}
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
.fe-sr-flash{animation:fe-sr-flash 1.2s var(--ease)}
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
.fe-pal{max-height:min(560px,72vh);display:flex;flex-direction:column;overflow:hidden;background:var(--sky-own);border:0;border-radius:var(--r-sheet);box-shadow:var(--pop-sh);width:min(760px,calc(100vw - 32px));animation:fe-up var(--t-base) var(--ease)}
.fe-pal-q{display:flex;align-items:center;gap:var(--sp-4);padding:var(--sp-5) var(--sp-6);color:var(--dm);border:0}
.fe-pal-q input{flex:1;border:0;outline:0;background:none;color:var(--tx);font:inherit;font-family:var(--font-head);font-size:calc(var(--fs-xl) * 1.25);font-weight:550}
.fe-pal-list{flex:1;overflow-y:auto;padding:var(--sp-3)}
/* Palette tabs: one per kind of entry, each with its own colour, which the
   entries of that kind share. */
.fe-pal-tabs{flex:none;display:flex;flex-wrap:wrap;gap:var(--sp-1);padding:var(--sp-2) var(--sp-3);border:0}
.fe-pal-tab{display:inline-flex;align-items:center;gap:var(--sp-2);flex:none;height:var(--ctl-md);padding:0 var(--sp-3);border:0;border-radius:var(--r-full);background:none;color:var(--mt);font:inherit;font-size:var(--fs-sm);cursor:pointer;transition:background var(--t-fast),color var(--t-fast)}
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
.fe-pal-i kbd,.fe-pal kbd,.fe-chord kbd,.fe-hints kbd,#fe-hint kbd{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 var(--sp-3);border-radius:5px;
  background:color-mix(in srgb,var(--tx) 8%,transparent);box-shadow:inset 0 -1px 0 color-mix(in srgb,var(--tx) 14%,transparent);color:var(--mt);font:600 var(--fs-xs) var(--mono);white-space:nowrap}
.fe-pal-i kbd{margin-left:auto}
.fe-pal-foot{display:flex;gap:var(--sp-6);padding:var(--sp-4) var(--sp-5);font-size:var(--fs-sm);color:var(--dm);border:0;border-top:1px solid color-mix(in srgb,var(--bd) 55%,transparent)}
.fe-pal-foot span{display:inline-flex;align-items:center;gap:var(--sp-2)}

/* A key sequence waiting for its second key. */
.fe-chord{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:var(--z-tip);display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:var(--sp-4);max-width:min(720px,90vw);
  padding:var(--sp-4) var(--sp-5);border-radius:var(--pop-r);background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur);
  font-size:var(--fs-md);color:var(--mt);animation:fe-rise var(--t-fast) var(--ease)}
.fe-chord > kbd{background:var(--ac);color:var(--tx-on-ac);box-shadow:none}
.fe-chord-o{display:inline-flex;align-items:center;gap:var(--sp-2);color:var(--tx)}

/* Key badges while \u2325 is held. */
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
  background:color-mix(in srgb,var(--tx) 5%,transparent);box-shadow:inset 0 -2px 0 color-mix(in srgb,rgb(var(--ink)) 22%,transparent);transition:background var(--t-fast),color var(--t-fast),transform var(--t-fast)}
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
.fe-km-k kbd,.fe-hc-how kbd,.fe-km-legend kbd,.fe-key kbd{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:var(--ctl-sm);padding:0 var(--sp-3);border-radius:var(--r-sm);
  background:color-mix(in srgb,var(--tx) 8%,transparent);box-shadow:inset 0 -1.5px 0 color-mix(in srgb,var(--tx) 16%,transparent);color:var(--tx);font:600 var(--fs-xs) var(--mono)}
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
.fe-hc-how{flex:none;display:flex;align-items:center;gap:var(--sp-2)}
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
[data-k="new"]>.fe-df-t::before{content:"+"}[data-k="gone"]>.fe-df-t::before{content:"\u2212"}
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
`;var Wi=[["aurora","Aurora","95% 110% at 4% -12%","90% 115% at 98% -6%","120% 90% at 46% 118%"],["horizon","Horizon","95% 80% at 8% 114%","95% 80% at 94% 114%","150% 62% at 50% 122%"],["dawn","Dawn","85% 82% at 12% -16%","85% 82% at 90% -16%","160% 64% at 50% -22%"],["corner","Corner","78% 96% at 104% -10%","118% 140% at 104% -10%","70% 70% at -8% 112%"],["sweep","Sweep","84% 96% at -4% -8%","74% 74% at 52% 52%","84% 96% at 104% 108%"],["halo","Halo","46% 56% at 38% 36%","50% 60% at 74% 48%","90% 60% at 54% 112%"],["tide","Tide","62% 130% at -10% 46%","62% 130% at 110% 54%","90% 46% at 50% 118%"],["plain","Plain","0 0 at 0 0","0 0 at 0 0","0 0 at 0 0"]],Ol=[["palette","Palette",0,0,0],["northern","Northern",165,300,250],["lagoon","Lagoon",190,240,215],["ice","Ice",215,262,235],["dusk","Dusk",275,330,250],["iris","Iris",255,300,280],["orchid","Orchid",335,290,310],["berry","Berry",355,305,330],["sunset","Sunset",35,345,310],["ember","Ember",42,15,350],["peach","Peach",20,45,330],["twilight","Twilight",268,20,300],["mint","Mint",172,205,155],["meadow","Meadow",145,180,160],["reef","Reef",25,200,230],["opal","Opal",180,345,265]],wh={pine:[190,230,165],teal:[170,235,200],forest:[175,200,150],matcha:[155,185,145],solar:[205,240,190],grove:[30,165,45],copper:[345,20,40],ember:[350,25,40],coral:[340,25,10],sand:[300,15,340],plum:[325,285,310]},Vi=[["drift","Drift"],["breathe","Breathe"],["turn","Turn"],["sway","Sway"],["orbit","Orbit"],["glimmer","Glimmer"],["still","Still"]],ca={sky:"plain",glow:"palette",motion:"still"},Ui=Wi.map(e=>e[0]),Gi=Ol.map(e=>e[0]),xh=[[1,0],[.74,18],[.44,36],[.18,54],[.05,70]],yh=[62,66,52],kh=(e,t)=>`--glow${e}:radial-gradient(var(--at${e}) in oklab,${xh.map(([n,r])=>`color-mix(in oklab,var(--g${e}) ${Math.round(t*n)}%,transparent) ${r}%`).join(",")},transparent 84%)`,Nl={dark:[[.5,.08],[.46,.095],[.42,.08]],light:[[.86,.075],[.85,.075],[.86,.065]]},Sh=[-74,38,-8],da=e=>Nl[e].map(([t,n],r)=>`--g${r+1}:oklch(from var(--ac) ${t} min(${n},c) calc(h + ${Sh[r]}))`).join(";"),Ki=e=>Nl[e].map(([t,n],r)=>`--g${r+1}:oklch(${t} ${n} var(--h${r+1}))`).join(";"),Hl=`
:root,#fe{${Wi[0].slice(2).map((e,t)=>`--at${t+1}:${e}`).join(";")}}
:root,#fe,#fe .fe-sky[data-glow="palette"]{${da("dark")}}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky[data-glow="palette"]{${da("light")}}
#fe[data-glow="palette"] .fe-sky[data-p]{${da("dark")}}
#fe[data-theme="light"][data-glow="palette"] .fe-sky[data-p]{${da("light")}}
${Wi.map(([e,,...t])=>`:is(#fe,.fe-sky)[data-sky="${e}"]{${t.map((n,r)=>`--at${r+1}:${n}`).join(";")}}`).join(`
`)}
${Ol.slice(1).map(([e,,...t])=>`:is(#fe,.fe-sky)[data-glow="${e}"]{${t.map((n,r)=>`--h${r+1}:${n}`).join(";")}}`).join(`
`)}
${Object.entries(wh).map(([e,t])=>["",'[data-theme="light"]'].map(n=>`#fe[data-palette="${e}"]${n}[data-glow="palette"],#fe[data-palette="${e}"]${n} .fe-sky[data-glow="palette"],#fe${n}[data-glow="palette"] .fe-sky.fe-sky[data-p="${e}"]{${t.map((r,a)=>`--h${a+1}:${r}`).join(";")};${Ki(n?"light":"dark")}}`).join(`
`)).join(`
`)}
#fe[data-glow]:not([data-glow="palette"]),#fe .fe-sky[data-glow]:not([data-glow="palette"]){${Ki("dark")}}
#fe[data-theme="light"][data-glow]:not([data-glow="palette"]),#fe[data-theme="light"] .fe-sky[data-glow]:not([data-glow="palette"]){${Ki("light")}}
:root,#fe,#fe .fe-sky{${yh.map((e,t)=>kh(t+1,e)).join(";")};
  --ground:color-mix(in oklab,var(--bg) 90%,var(--g3))}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky{--ground:oklch(from var(--bg) max(l,.94) c h)}
`;var Dl=Hl+`
/* The sidebar and the path lie straight on the sky. */
#fe #fe-bar{border-color:transparent}
#fe #fe-side:not(.peek){background:transparent;border-color:transparent}
/* Words on the sky have colour behind them, so the quiet ones are a step brighter there. */
:is(#fe-side,#fe-tabbar,#fe-statusbar,.fe-dlg :is(.fe-dlg-tabs,.fe-dlg-title)){--tx:var(--desk-tx);--mt:var(--desk-mt);--dm:var(--desk-dm)}
/* The column names and the line numbers stay put while the rest slides under them. */
#fe-table thead,#fe-page .fe-cl-n{background:var(--pane)}
/* A field sits on the glass and catches the light. */
.fe-dp-note textarea{background-color:var(--field)}
/* A folder takes its palette's own colour. */
:is(.dir,.fe-tab-ico,.fe-pal-i,.fe-dd-item) svg[viewBox="0 0 18 15"] path{fill:color-mix(in srgb,var(--dir) 72%,transparent);stroke:var(--dir)}
/* Notes to the reader take the note inks, not browser blue. */
#fe .fe-md-alert,#fe[data-theme] .fe-md-alert{--al:var(--ac)}
#fe[data-theme] .fe-md-alert-tip{--al:var(--nc-green)}
#fe[data-theme] .fe-md-alert-important{--al:var(--nc-purple)}
#fe[data-theme] .fe-md-alert-warning{--al:var(--tone-warn)}
#fe[data-theme] .fe-md-alert-caution{--al:var(--tone-danger)}
/* Every bar in the sheet is the sheet: one height, one inset, no band of its own. */
#fe-fe .bar:not([data-inset]){min-height:var(--head-h)}
/* A tab is a chip; the one you are on is raised. */
.fe-tab.on:hover{background:var(--raise);color:var(--tx);box-shadow:var(--lift)}
/* Buttons rest flat. On is accent words on the faintest wash, so it never looks like the main action. */
:is(#fe-bar,#fe-toolbar,#fe-fp-bar,#fe-fe-bar,#fe-ql-hdr,.fe-lens-tools) .btn:is(.on,.active,[aria-pressed="true"],[aria-expanded="true"]):not(:hover){background:none;color:var(--ac)}
:is(#fe-bar,#fe-toolbar,#fe-fp-bar,#fe-ql-hdr,.fe-lens-tools) .btn:is(.on,.active,[aria-pressed="true"],[aria-expanded="true"]) svg{color:var(--ac)}
#fe-bar #fe-bm-btn.on svg{color:var(--gold)}
/* A group of choices is a tray sunk into its surface, the chosen one a raised thumb. */
.fe-seg-b:is(.on,[aria-checked="true"]),.fe-seg-b.on:hover{background:var(--raise);color:var(--tx);box-shadow:var(--lift)}
.fe-seg-b:is(.on,[aria-checked="true"]) svg{color:var(--ac)}
#fe[data-theme="light"] .scrim{background:rgb(var(--ink) / .3)}
/* Home: each group is its own small sheet. The head needs no box, because the day is not a control. */
/* In a document, what is quoted or tabled is pressed into the page, not fenced off. */
.fe-md-table :is(th,td){border-bottom-color:color-mix(in srgb,var(--bd) 60%,transparent)}
.fe-md-code code,.fe-md-pre code{background:none}
/* Where you are. */
.fe-crumb-file.cur{font-weight:600}
@media (max-width:520px){.fe-crumb{font-size:calc(12px * var(--ui-text-scale,1))}.fe-crumb-file.cur{max-width:62%}}
/* What you can open. Folders carry more weight than files, so they read first without a colour. */
.par .fe-nm{font-weight:450}
/* Prose in a preview keeps a line an eye can follow. A file's own page goes by Width in Settings. */
#fe-ql-body .fe-md > :is(p,ul,ol,blockquote,.fe-md-alert){max-width:46em}
.fe-md-table td{font-variant-numeric:tabular-nums}
/* Files. */
#fe-table tbody td:is(:last-child,.c-dt){border-radius:0 var(--r-md) var(--r-md) 0}
#fe.fe-has-find-hits #fe-table tbody td.c-dt{border-radius:0}
#fe-table tbody tr.fe-row:hover td{background:color-mix(in oklab,var(--ac) 7%,transparent)}
#fe-table tbody tr.fe-row.kb td{background:color-mix(in oklab,var(--ac) 14%,transparent)}
#fe-table tbody tr.selected:hover td{background:var(--on)}
#fe-table tbody tr:hover .fe-lnk .fe-nm{text-decoration:none;color:inherit}
#fe-table tbody tr .fe-lnk:hover .fe-nm{color:var(--ac)}
.fe-lnk svg[viewBox="0 0 18 15"],.fe-tile-ic svg[viewBox="0 0 18 15"]{filter:drop-shadow(0 1px 1px rgb(var(--ink) / .35))}
.par td:is(.c-sz,.c-dt){color:var(--dm)}
thead th[data-sort]:hover .si{opacity:1}
th.sorted{color:var(--tx)}
/* The note colours are nine dots in one line, the way Finder shows its tags; each still names itself on hover. */
#fe-lens-colours:not([hidden]){flex-wrap:nowrap;justify-content:space-between;gap:0;padding:0 var(--sp-4) var(--sp-4)}
#fe-lens-colours .fe-lens-colour{flex:1 1 0;min-width:18px;max-width:28px;justify-content:center;gap:0;padding:0;background:none;font-size:0}
#fe-lens-colours .fe-lens-colour>i{width:12px;height:12px;box-shadow:inset 0 0 0 .5px rgb(var(--ink) / .25);transition:transform var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease)}
#fe-lens-colours .fe-lens-colour[data-colour=""]>i{background:conic-gradient(var(--nc-red),var(--nc-yellow),var(--nc-green),var(--nc-blue),var(--nc-purple),var(--nc-red))}
#fe-lens-colours .fe-lens-colour:hover{background:none}
#fe-lens-colours .fe-lens-colour:hover>i{transform:scale(1.2)}
#fe-lens-colours .fe-lens-colour.on{background:none}
#fe-lens-colours .fe-lens-colour.on>i{box-shadow:0 0 0 2px var(--side),0 0 0 3.5px var(--tx)}
/* The sections: every icon in its own hue, the open one a tile with its name. */
.fe-rail-btn:not(.on):not(:hover) svg{opacity:.85}
.fe-rail-btn.on svg{color:var(--lens,var(--ac))}
/* Notes: the name takes the row; tags, a reminder and the pin are marks at its end. A coloured note says so with its icon alone. */
.fe-nt-item{min-height:32px;padding-block:var(--sp-1)}
.fe-pl-h{margin:var(--sp-4) var(--sp-3) var(--sp-1);padding:0 var(--row-px)}
.fe-pl-h:has(.fe-nd-add){display:flex;align-items:center}.fe-nd-add{margin-left:auto}
/* A network disk: its device named at the right, and a way off the list on hover. One that is off is dimmed. */
.fe-nd{position:relative}.fe-nd > .row{width:calc(100% - 2 * var(--gut))}
.fe-nd-on{flex:none;max-width:45%;overflow:hidden;text-overflow:ellipsis;font-size:var(--fs-sm);color:var(--dm)}
.fe-nd[data-state="off"] > .row{opacity:.55}
.fe-nd-rm{position:absolute;right:calc(var(--gut) + var(--sp-2));top:50%;translate:0 -50%;opacity:0}
.fe-nd:is(:hover,:focus-within) .fe-nd-rm{opacity:1}.fe-nd:is(:hover,:focus-within) .fe-nd-on{visibility:hidden}
#fe-nd-card{position:fixed;width:min(300px,calc(100vw - 16px));padding:var(--sp-5);display:flex;flex-direction:column;gap:var(--sp-4)}
.fe-nd-body{display:flex;flex-direction:column;gap:var(--sp-3)}.fe-nd-body > .row{margin:0;width:100%}.fe-nd-say{margin:0;color:var(--mt);font-size:var(--fs-md)}
.fe-nt-item .fe-nt-main{flex-direction:row;align-items:center;flex-wrap:nowrap;gap:var(--sp-3)}
.fe-nt-item .fe-nt-label{flex:1 1 auto;color:var(--tx)}
.fe-nt-item .fe-nt-tags{flex:none;max-width:45%;gap:var(--sp-1)}
.fe-nt-item .fe-nt-marks{flex:none;flex-wrap:nowrap;margin-top:0}
.fe-nt-item:not(.coloured) .fe-si-link > svg{color:var(--dm)}
/* Everywhere: the tabs lie on the ground and the sheet is drawn under them. Its foot is the same pane with more of the
   sky showing through, and one line of light where the two meet. */
#fe-main::before{content:'';position:absolute;z-index:-1;inset:var(--head-h) 0 0;
  background:linear-gradient(var(--glass),var(--glass)) 0 0 / 100% calc(100% - var(--foot-h)) no-repeat,
    linear-gradient(var(--foot-line),var(--foot-line)) 0 calc(100% - var(--foot-h) + .5px) / 100% 1px no-repeat,
    linear-gradient(var(--foot-glass),var(--foot-glass)) 0 100% / 100% var(--foot-h) no-repeat;
  border:0;border-radius:var(--r-sheet);box-shadow:var(--sheet-sh)}
#fe-statusbar .bar-sep{display:none}
/* Home has no sheet: its groups are the sheets, set out on the ground. */
#fe.fe-home-mode #fe-main::before{display:none}
#fe.fe-home-mode #fe-home-page{background:none}
@container fe-main (min-width:860px){
  .fe-hp{gap:var(--sp-5)}
  .fe-hp-body{grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:var(--sp-5)}
  .fe-hp-main,.fe-hp-pair{gap:var(--sp-5)}
  .fe-hp-pair{grid-template-columns:minmax(0,1fr)}
  .fe-hp-rail{display:block;columns:2;column-gap:var(--sp-5)}
  .fe-hp-rail>*{break-inside:avoid;margin-bottom:var(--sp-5)}
  /* A document's properties read across, three to a line. */
  .fe-md-fm{grid-template-columns:repeat(3,max-content fit-content(24em));column-gap:var(--sp-5)}
  .fe-md-fm dd{padding-right:var(--sp-6)}
  #fe-page .fe-md > .fe-md-fm + :is(h1,h2){margin-top:1.1em}
}
@media (min-width:900px){
  #fe{display:grid;grid-template-columns:auto auto minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr)}
  #fe-body{display:contents}
  #fe-conn{grid-column:1 / -1;grid-row:1}
  #fe-side:not(.peek){grid-column:1;grid-row:2;padding-left:var(--sp-2);border:0;border-right:0;border-radius:0}
  #fe-side-rz{grid-column:2;grid-row:2}
  #fe-main{grid-column:3;grid-row:2;min-height:0;margin:0 var(--sp-4) var(--sp-4) 0}
  :is(#fe-qlook.side,#fe-side-pane){grid-column:4;grid-row:2;margin:var(--sp-4) var(--sp-4) var(--sp-4) 0}
  /* With the sidebar away the sheet keeps its margin, so its edge is still seen. */
  #fe:has(#fe-side:is([style*="display: none"],.peek)) :is(#fe-main,#fe-bar){margin-left:var(--sp-4)}
  #fe-edge{top:0}
  #fe-side.peek{--peek-top:var(--sp-4)}

  /* The path bar is a frame around the sheet: its buttons in the title row, its path in the foot. */
  #fe-bar{grid-column:3;grid-row:2;margin-bottom:var(--sp-4);z-index:2;pointer-events:none;display:grid;background:none;border:0;min-height:0;
    grid-template-columns:auto minmax(0,1fr) repeat(10,auto);grid-template-rows:var(--head-h) minmax(0,1fr) var(--foot-h);gap:0 var(--sp-2);padding:0 calc(var(--sp-4) + var(--gut)) 0 0}
  #fe-bar > *{pointer-events:auto}
  #fe-bar > :is(.btn,.bar-sep){grid-row:1;align-self:center}
  #fe-side-toggle{grid-column:1}
  /* First what acts on the open file or folder, then, past the line, what belongs to bfb. */
  #fe-phone-btn{grid-column:3}#fe-path-btn{grid-column:4}#fe-open-with{grid-column:5}#fe-term-btn{grid-column:6}#fe-bm-btn{grid-column:7}#fe-bug-btn{grid-column:8}
  #fe-bar > .bar-sep{grid-column:9;background:color-mix(in srgb,var(--tx) 28%,transparent)}#fe-theme-btn{grid-column:10}#fe-help-btn{grid-column:11}#fe-settings-btn{grid-column:12}
  #fe-bc,#fe-bc-edit{grid-column:1 / -1;grid-row:3;width:58%;align-self:center;height:var(--ctl-md);padding-left:var(--sp-2)}
  #fe-tabbar{padding-left:var(--ctl-md);padding-right:calc(9 * (var(--ctl-md) + var(--sp-2)) + 4 * var(--sp-2) + var(--gut) + var(--sp-4))}

  /* The foot: path at the left, facts at the right, and the copy button shows as a button, since the path is already there. */
  #fe-statusbar{padding-left:58%;justify-content:flex-end}
  .fe-status-grow{display:none}
  #fe-status-text{min-width:0;overflow:hidden;text-overflow:ellipsis}
  #fe.fe-home-mode #fe-home-page{margin-bottom:var(--foot-h)}

  /* The sidebar's sections line up with the title row. */
  #fe-rail{height:var(--head-h);padding-block:0}
}
/* A short foot keeps the path and the first facts, so the two never meet. */
@container fe-main (max-width:1100px){#fe-status-meta > :nth-child(n+4){display:none}}
@container fe-main (max-width:720px){#fe-status-meta > :nth-child(n+3){display:none}}
/* The foot already says how much is here, so the bar gives its place to the controls. */
#fe-count[data-twice]{display:none}
#fe-toolbar .bar-sep{display:none}
/* Folder bar, left to right: how it looks, how much, what is here, then what to show of it. */
@container fe-main (min-width:721px){
  #fe-tb-right{display:contents}
  #fe-view-group{order:1}#fe-keep-view{order:2}
  :is(#fe-density-wrap,.fe-view-tools){order:3;margin-left:var(--sp-4)}
  #fe-count{order:4;flex:1;text-align:center;min-width:0;overflow:hidden;text-overflow:ellipsis}
  #fe-count[data-twice]{display:block;visibility:hidden}
  #fe-sg-btn{order:5}#fe-filter-btn{order:6}#fe-deep-btn{order:7}#fe-hidden-btn{order:8}
  .fe-tb-box{order:9;flex:0 1 200px;min-width:110px;margin-left:var(--sp-4)}
}
@container fe-main (min-width:860px){
  #fe-density-wrap{display:flex}
  #fe-fp-raw{margin-left:var(--sp-4)}
}
/* With less room the file bar keeps Edit's word and turns the rest into icons, so it stays one row. */
@container fe-main (max-width:1100px){
  #fe-fp-bar > .btn:not(#fe-fp-edit){width:var(--ctl-md);padding:0}
  #fe-fp-bar > .btn > span,#fe-fe-modes .fe-seg-b > span{display:none}
  .fe-bar-end{flex:1 1 230px;justify-content:flex-end}
  #fe-ff{min-width:0}
  #fe-fe-state{min-width:0;font-size:0;gap:0}
}
/* A phone-wide page: the file's buttons take one line as icons, Find the next. */
@container fe-main (max-width:480px){
  #fe-fp-bar{gap:var(--sp-2) 0;justify-content:space-between}
  .fe-bar-end{flex:1 1 100%}
  :is(#fe-ff,#fe-ff-q){flex:1}
  #fe-statusbar{gap:0;justify-content:space-between}
  #fe-status-meta{gap:var(--sp-4)}
  .fe-md [data-cm]::after{right:var(--sp-1);top:-9px}
}
/* Preview: the files lie on the tinted ground, the one you are reading is a sheet on top. */
#fe-qlook:not(.side,.gal) #fe-ql-dialog{background:var(--side)}
/* Docked, it is a second pane of glass beside the first. */
#fe-qlook.side:not(.gal) #fe-ql-dialog{background:var(--glass)}
#fe-qlook.side :is(#fe-ql-hdr,.fe-cl-n){background:none}
#fe-qlook.side:not(.gal) .fe-cl-n{background:var(--pane)}
#fe-qlook:not(.side,.gal) #fe-ql-hdr{border:0;min-height:var(--head-h);background:none}
#fe-qlook:not(.side,.gal) #fe-ql-files{border:0;background:none}
#fe-qlook:not(.side,.gal) #fe-ql-body{margin:0 var(--sp-4) var(--sp-4);border-radius:calc(var(--pop-r) - 4px);background:var(--lit);box-shadow:var(--sheet-sh)}
#fe-qlook:not(.side,.gal):has(#fe-ql-files:not([hidden])) #fe-ql-body{margin-left:0}
/* Too narrow for the folder's files and the file itself. */
@container ql (max-width:720px){
  #fe-ql-files,#fe-ql-list{display:none}
  #fe-qlook:not(.side,.gal):has(#fe-ql-files:not([hidden])) #fe-ql-body{margin-left:var(--sp-4)}
}
/* A control gives when pressed, and what opens comes up from the surface it belongs to. */
.btn:not(:disabled):active,.fe-seg-b:active,.fe-rail-btn:active,button.chip:active{transform:scale(.96)}
.fe-hp-stat:hover .fe-dlg-tile,.fe-hp-card-h:hover .fe-dlg-tile{transform:translateY(-1px)}
/* A change of look: the old sky, over the new one and under everything else, on its way out (motion.ts, softly). */
:has(> .fe-old-sky){isolation:isolate}
.fe-old-sky{position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none}
#fe > .fe-old-sky{position:fixed}
/* The sky when it moves (live-sky.ts): a small canvas stretched under everything, with the grain over it. */
#fe[data-live]{isolation:isolate;background:var(--ground)}
.fe-live{z-index:-1;pointer-events:none;overflow:hidden}
#fe-live{position:fixed;inset:0}
.fe-live canvas{display:block;width:100%;height:100%}
.fe-live::after{content:'';position:absolute;inset:0;background:var(--grain)}
/* What stays put while rows slide under it cannot wear a copy of a sky that moves, so it is given a piece of the real one. */
#fe[data-live] :is(#fe-table thead,.fe-dp-bar){background:none;isolation:isolate}
:is(th,.fe-dp-bar) > .fe-live{position:absolute;left:0;top:0;height:100%;border-radius:inherit}
/* Line numbers are many, so the page that scrolls sideways sets one colour for all of them. */
#fe[data-live] :is(#fe-page,#fe-ql-body){animation:fe-gutter linear both;animation-timeline:scroll(self inline);animation-range:0 6px}
@keyframes fe-gutter{from{--gutter:none}1%,to{--gutter:linear-gradient(var(--glass),var(--glass)),var(--ground)}}
#fe[data-live] :is(#fe-page,#fe-qlook.side) .fe-cl-n{background:var(--gutter,none)}
/* One motion set (docs/system/motion.md). What floats grows out of what opened it and fades when it goes (layer.ts). */
[data-layer]:is([data-layer="popover"],[data-layer="hovercard"]):where(:not(#fe-side)){animation:fe-drop var(--t-base) var(--ease);transform-origin:var(--from,50% 0)}
.fe-leaving{position:fixed;inset:0;width:auto;height:auto;margin:0;padding:0;border:0;overflow:visible;background:none;pointer-events:none}
/* The chosen part of a group is one thumb that slides to where it is wanted. */
@supports (anchor-scope:--thumb){
  :is(.fe-seg,.fe-dlg-tabs){position:relative;isolation:isolate;anchor-scope:--thumb}
  :is(.fe-seg .fe-seg-b:is(.on,[aria-checked="true"]),.fe-dlg-tabs .fe-dlg-tab.on):is(*,:hover){anchor-name:--thumb;background:none;box-shadow:none}
  .fe-seg:has(> :is(.on,[aria-checked="true"]))::before,.fe-dlg-tabs:has(> .on)::before{content:'';position:absolute;z-index:-1;position-anchor:--thumb;pointer-events:none;
    left:anchor(left);top:anchor(top);width:anchor-size(width);height:anchor-size(height);border-radius:var(--thumb-r,var(--r-in));background:var(--raise);box-shadow:var(--lift);
    transition:left var(--t-base) var(--ease),top var(--t-base) var(--ease),width var(--t-base) var(--ease),height var(--t-base) var(--ease)}
  .searching .fe-dlg-tabs::before,#fe-st-defview::before{display:none}
}
/* A page arrives: what you came to read comes up a little and settles, once. A view you switch to does the same. */
:is(#fe-tbody,#fe-tiles,#fe-tree,#fe-page,#fe-dp){animation:fe-arrive var(--t-arrive) var(--ease)}
#fe-home-page.arriving .fe-hp>*{animation:fe-arrive var(--t-arrive) var(--ease) backwards}
#fe-home-page.arriving .fe-hp>:nth-child(2){animation-delay:calc(var(--t-arrive) / 8)}
#fe-home-page.arriving .fe-hp>:nth-child(3){animation-delay:calc(var(--t-arrive) / 4)}
#fe-home-page.arriving .fe-hp>:nth-child(n+4){animation-delay:calc(var(--t-arrive) / 2.7)}
:is(#fe-sg-panel,#fe-filter-bar,#fe-fe-banner,.fe-ask-turn:last-child):not([hidden]){animation:fe-arrive var(--t-base) var(--ease)}
/* The sidebar on its way in or out: its contents hold their width and are uncovered. */
#fe-side.sliding{overflow:hidden}
#fe-side.sliding>*{width:calc(var(--full) - var(--sp-2));max-width:none;flex-shrink:0}
@keyframes fe-arrive{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes fe-up{from{opacity:0;transform:translateY(14px) scale(.975)}to{opacity:1;transform:none}}
@keyframes fe-drop{from{opacity:0;transform:translateY(var(--rise,-6px)) scale(.96)}to{opacity:1;transform:none}}
`;function w(e){return String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Yi="file://",wn=()=>Yi;var er=e=>e.startsWith(Yi+"/");function xn(e){return Yi+e.split("/").map(encodeURIComponent).join("/")}var fa=new Set(["zip","jar","war","apk","aab","ipa","crx","xpi","whl","vsix","nupkg","epub","docx","xlsx","pptx","docm","xlsm","odt","ods","odp","pages","numbers","key","tar","tgz","tbz","txz","gz","bz2","xz","pkg","xar","7z","rar","iso","deb","rpm","cpio"]),tr=new Set(["md","mdx","markdown"]),nr=e=>tr.has(e.toLowerCase()),jw=new Set(["yaml","yml","sql","csv","tsv","xml",...fa]);var $h=/&(?=L=\d|c=|ask=|comments$)/,Il=e=>{if(!e.startsWith("#view="))return["",e];let t=e.search($h);return t<0?[e,""]:[e.slice(0,t),e.slice(t+1)]},ql=e=>Il(e)[0].slice(6);function jl(e){let[t,n]=Il(e);return t?n&&"#"+n.replace(/^L=/,"L"):n}function Qe(e){return e<0||e===0?"\u2014":e<1024?e+" B":e<1048576?(e/1024).toFixed(1)+" KB":e<1073741824?(e/1048576).toFixed(1)+" MB":(e/1073741824).toFixed(2)+" GB"}var Eh=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1});function rr(e,t=new Date){let n=new Date(typeof e=="string"?Date.parse(e):e);if(isNaN(n.getTime()))return"";let r=Eh.format(n),a=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()).getTime(),i=Math.round((a(t)-a(n))/864e5);return i===0?`Today ${r}`:i===1?`Yesterday ${r}`:i>1&&i<7?`${Mh.format(n)} ${r}`:n.getFullYear()===t.getFullYear()?`${Pl.format(n)} ${r}`:`${Pl.format(n)} ${n.getFullYear()}`}var Mh=new Intl.DateTimeFormat("en-US",{weekday:"short"}),Pl=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}),Rl=e=>/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/.test(e.trim()),Rw={short:new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}),full:new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",year:"numeric"})},Lh={md:"Markdown",mdx:"MDX",txt:"Text",log:"Log",json:"JSON",jsonl:"JSON Lines",ndjson:"JSON Lines",jsonc:"JSON",yaml:"YAML",yml:"YAML",toml:"TOML",xml:"XML",csv:"CSV",tsv:"TSV",sql:"SQL",html:"HTML",htm:"HTML",css:"CSS",scss:"SCSS",js:"JavaScript",mjs:"JavaScript",cjs:"JavaScript",ts:"TypeScript",tsx:"TypeScript",jsx:"JavaScript",py:"Python",rb:"Ruby",go:"Go",rs:"Rust",java:"Java",kt:"Kotlin",swift:"Swift",c:"C",h:"C header",cpp:"C++",cs:"C#",php:"PHP",sh:"Shell",bash:"Shell",zsh:"Shell",fish:"Shell",env:"Env",ini:"INI",conf:"Config",diff:"Diff",patch:"Patch",svg:"SVG",proto:"Protobuf",graphql:"GraphQL",png:"PNG image",jpg:"JPEG image",jpeg:"JPEG image",gif:"GIF image",webp:"WebP image",heic:"HEIC image",ico:"Icon",pdf:"PDF",zip:"ZIP archive",gz:"Gzip archive",tar:"Tar archive",dmg:"Disk image",mp4:"Video",mov:"Video",mp3:"Audio",wav:"Audio",makefile:"Makefile",dockerfile:"Dockerfile",gitignore:"Git ignore"},_l=e=>Lh[e.toLowerCase()]??(e?`${e.toUpperCase()} file`:"File");var Th=new Set(["env","gitignore","dockerignore","npmrc","editorconfig"]);function Fl(e){if(e.isDir||e.isParent)return"";let t=e.name.split("/").pop().toLowerCase();if(["dockerfile","containerfile","makefile","gitignore"].includes(t))return t;if(t.startsWith(".")&&t.indexOf(".",1)===-1)return Th.has(t.slice(1))?t.slice(1):"";let n=t.includes(".")?t.split(".").pop():"";return n.length>10?"":n}function yn(e){return navigator.clipboard.writeText(e).then(()=>!0).catch(()=>{try{let t=document.createElement("textarea");t.value=e,document.body.appendChild(t),t.select();let n=document.execCommand("copy");return t.remove(),n}catch{return!1}})}function Ch(e,t=10){let n=Array.from(e);return n.length<=t+6?{head:e,tail:""}:{head:n.slice(0,n.length-t).join(""),tail:n.slice(n.length-t).join("")}}function Ji(e){let{head:t,tail:n}=Ch(e);return`<span class="fe-mid"><span class="fe-mid-h">${w(t)}</span>${n?`<span class="fe-mid-t">${w(n)}</span>`:""}</span>`}var Ah=()=>typeof matchMedia!="function"||matchMedia("(prefers-reduced-motion: reduce)").matches;var zh=2500;function Bl(e){let t=document.getElementById("fe");if(!(!t||Ah()||!e.showPopover||"booting"in t.dataset||document.documentElement.classList.contains("bfb-web")))try{Nh(e,t)}catch{document.querySelectorAll(".fe-leaving").forEach(n=>n.remove())}}var pa=null;function Oh(){return pa||(pa=new CSSStyleSheet,pa.replaceSync([...document.head.querySelectorAll("style")].map(e=>e.textContent??"").join(`
`)+"*,*::before,*::after{animation:none!important;transition:none!important}#fe{display:contents!important}")),pa}function Nh(e,t){let n=e.getBoundingClientRect();if(!n.width||!n.height)return;let r=[],a=f=>{if(r.length>=zh||/^(IFRAME|EMBED|CANVAS|VIDEO|AUDIO)$/.test(f.tagName))return null;let u=f.cloneNode(!1);if(r.push([f,u]),f.checkVisibility())for(let g of f.childNodes){let p=g.nodeType===1?a(g):g.cloneNode();if(!p)return null;u.append(p)}return u},i=a(e);if(!i)return;i.removeAttribute("popover"),Object.assign(i.style,{position:"fixed",inset:"auto",left:n.left+"px",top:n.top+"px",width:n.width+"px",height:n.height+"px",maxWidth:"none",maxHeight:"none",margin:"0"});let o=document.createElement("div");o.className="fe-leaving",o.inert=!0,o.setAttribute("aria-hidden","true"),o.setAttribute("popover","manual");let s=o.attachShadow({mode:"open"});s.adoptedStyleSheets=[Oh()];let l=t.cloneNode(!1);l.append(i),s.append(l),t.append(o),o.showPopover();for(let[f,u]of r)f.scrollTop&&(u.scrollTop=f.scrollTop),(f instanceof HTMLTextAreaElement||f instanceof HTMLInputElement&&f.type!=="file")&&(u.value=f.value,u.checked=f.checked);let d=()=>o.remove(),c=i.querySelector(".fe-dlg-box,.panel,.fe-pal"),h=getComputedStyle(e).getPropertyValue("--rise").trim()||"0px";(c??i).animate([{transform:"none"},{transform:c?"translateY(8px) scale(.985)":`translateY(${h}) scale(.97)`}],{duration:140,easing:"ease-in",fill:"forwards"}),i.animate([{opacity:1},{opacity:0}],{duration:140,easing:"ease-out",fill:"forwards"}).finished.then(d,d)}var kn={popover:{esc:!0,outside:!0,anchor:!0,scroll:!0,blur:!0},hovercard:{esc:!0,scroll:!0},transient:{},command:{esc:!0,outside:!0},dialog:{esc:!0},float:{esc:!0}},Kl={command:!0,dialog:!0,float:!0},ze=[],Zi=typeof HTMLElement<"u"&&typeof HTMLElement.prototype.showPopover=="function",Wl=!1,tn=null,Vl=null,Xi=!1,Gl=0,Hh='button:not([disabled]),[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';function He(e,t){if(qh(),t.anchor&&tn===t.anchor)return tn=null,{el:e,kind:t.kind,open:!1,close(){},place(){}};ze.find(d=>d.el===e)?.close("replaced"),t.group&&ze.filter(d=>d.opts.group===t.group).forEach(d=>d.close("replaced"));let r=document.getElementById("fe")??document.body,a=!e.isConnected;a&&r.appendChild(e),e.dataset.layer=t.kind,t.role&&e.setAttribute("role",t.role),t.label&&e.setAttribute("aria-label",t.label),Kl[t.kind]&&e.setAttribute("aria-modal","true"),Zi&&(e.setAttribute("popover","manual"),e.showPopover());let i=t.anchor??null;i?.setAttribute("aria-expanded","true"),i&&e.id&&i.setAttribute("aria-controls",e.id);let o=!0,s={el:e,kind:t.kind,opts:t,returnTo:document.activeElement,at:null,seq:0,get open(){return o},place:()=>Ul(e,t),close(d="api"){if(!o)return;o=!1,d!=="replaced"&&d!=="scroll"&&!(t.kind==="popover"&&t.place==="none")&&Bl(e);let c=ze.indexOf(s);c>=0&&ze.splice(c,1),i?.setAttribute("aria-expanded","false");let h=e.contains(document.activeElement);if(Zi&&e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),delete e.dataset.layer,delete e.dataset.sheet,a&&e.remove(),(h||document.activeElement===document.body)&&s.returnTo!==document.body){let f=i??s.returnTo;f?.isConnected&&f.focus({preventScroll:!0})}t.onClose?.(d)}};ze.push(s),s.seq=++Gl,Ul(e,t),s.at=(i??t.origin)?.getBoundingClientRect()??null;let l=t.focus??(Kl[t.kind]?"first":"none");return l==="first"?e.querySelector(Hh)?.focus({preventScroll:!0}):l instanceof HTMLElement&&l.focus({preventScroll:!0}),s}function nn(e){if(Zi){if(e.matches(":popover-open")){let t=Number(e.dataset.raised);if(!ze.some(n=>n.seq>t)||e.contains(document.activeElement))return}e.dataset.raised=String(Gl),e.hasAttribute("popover")||e.setAttribute("popover","manual"),e.matches(":popover-open")&&e.hidePopover(),e.showPopover(),e.offsetWidth}}var Dh=()=>!1;function Qi(){return ze.some(e=>kn[e.kind].esc)}var Ph=["position","margin","inset","left","top","max-height","overflow-y","--from","--rise"];function Ul(e,t){let n=Dh(e);if(n&&!("sheet"in e.dataset)&&Ph.forEach(u=>e.style.removeProperty(u)),e.toggleAttribute("data-sheet",n),n)return;let r=t.place??(t.point?"point":t.anchor?"below":"none");if(r==="none"||t.anchor&&!t.anchor.isConnected)return;e.style.position="fixed",e.style.margin="0",e.style.inset="auto";let a=t.offset??4,i=8;e.style.maxHeight="",e.offsetHeight>innerHeight-i*2&&(e.style.maxHeight=`${innerHeight-i*2}px`,e.style.overflowY="auto");let o=e.offsetWidth,s=e.offsetHeight,l,d,c=!1,h;if(r==="point"&&t.point)l=h=t.point.x,d=t.point.y;else{let u=(t.anchor??e).getBoundingClientRect();if(h=r==="right"?u.right:(u.left+u.right)/2,r==="right")l=u.right+a,d=u.top;else{l=t.align==="end"?u.right-o:u.left;let g=u.bottom+a,p=u.top-a-s;d=r==="above"?p>=i?p:g:g+s<=innerHeight-i||p<i?g:p,c=d===p}}let f=Math.max(i,Math.min(l,innerWidth-o-i));e.style.left=`${f}px`,e.style.top=`${Math.max(i,Math.min(d,innerHeight-s-i))}px`,e.style.setProperty("--from",`${Math.round(Math.max(0,Math.min(h-f,o)))}px ${c?"100%":"0"}`),e.style.setProperty("--rise",c?"6px":"-6px")}var Ih=[];function qh(){Wl||(Wl=!0,document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;ze.filter(n=>n.kind==="hovercard").forEach(n=>n.close("esc"));let t=[...ze].reverse().find(n=>kn[n.kind].esc&&!n.opts.keepOnEsc?.());t&&(e.preventDefault(),e.stopPropagation(),t.close("esc"))},!0),document.addEventListener("pointerdown",e=>{Vl=e.target;let t=e.target,n=ze[ze.length-1];if(!n){Ih.forEach(a=>{a.isOpen()&&!a.el.contains(t)&&a.close()});return}if(n.el.contains(t)){n.opts.role==="menu"&&n.opts.place==="point"&&(e.button===2||e.button===0&&e.ctrlKey)&&(n.close("replaced"),Xi=!0);return}let r=n.opts.anchor;if(r?.contains(t)){kn[n.kind].anchor&&(n.close("anchor"),tn=r);return}tn=null,kn[n.kind].outside&&n.close("outside")},!0),document.addEventListener("contextmenu",e=>{Xi&&(Xi=!1,e.stopImmediatePropagation())},!0),document.addEventListener("click",e=>{tn&&setTimeout(()=>{tn=null});let t=ze[ze.length-1],n=t?.opts.backdrop;n&&e.target===n&&Vl===n&&t.close("outside")},!0),document.addEventListener("keydown",()=>{tn=null},!0),document.addEventListener("scroll",e=>{let t=e.target;for(let n of[...ze]){if(!kn[n.kind].scroll||n.el.contains(t))continue;let r=n.opts.anchor??n.opts.origin;if(r&&n.at){let a=r.getBoundingClientRect();if(Math.abs(a.top-n.at.top)<2&&Math.abs(a.left-n.at.left)<2)continue}n.close("scroll")}},!0),document.addEventListener("focusin",e=>{let t=e.target;for(let n of[...ze])kn[n.kind].blur&&!n.el.contains(t)&&!n.opts.anchor?.contains(t)&&!ze.slice(ze.indexOf(n)+1).some(r=>r.el.contains(t))&&n.close("blur")}))}function ha(e,t,n={}){let r=n.axis??"vertical",a=i=>{if(i.defaultPrevented||i.altKey||i.metaKey||i.ctrlKey||i.shiftKey)return;let o=i.target;if(o.isContentEditable||o.matches("textarea, select, input:not([type=checkbox], [type=radio], [type=button], [type=submit])"))return;let s=[...e.querySelectorAll(t)].filter(f=>!f.hasAttribute("disabled")&&f.offsetParent!==null);if(!s.length)return;let l=s.indexOf(document.activeElement),d=r!=="horizontal"&&i.key==="ArrowDown"||r!=="vertical"&&i.key==="ArrowRight",c=r!=="horizontal"&&i.key==="ArrowUp"||r!=="vertical"&&i.key==="ArrowLeft",h=-1;i.key==="Home"?h=0:i.key==="End"?h=s.length-1:d?h=l<0?0:l+1>=s.length?n.wrap===!1?l:0:l+1:c&&(h=l<=0?n.wrap===!1?0:s.length-1:l-1),!(h<0)&&(i.preventDefault(),i.stopPropagation(),s[h].focus(),n.onMove?.(s[h]))};return e.addEventListener("keydown",a),()=>e.removeEventListener("keydown",a)}function ma(e,t,n="Cancel"){return new Promise(r=>{let a=document.createElement("div");a.className="fe-dlg fe-yesno",a.innerHTML=`<div class="fe-dlg-bg scrim"></div>
      <div class="panel fe-yesno-box" role="alertdialog" aria-label="${w(e)}" tabindex="-1">
        <p>${w(e)}</p>
        <div class="fe-yesno-acts">
          <button type="button" class="btn" data-a="no">${w(n)}</button>
          <button type="button" class="btn" data-variant="solid" data-tone="danger" data-a="yes">${w(t)}</button>
        </div>
      </div>`,(document.getElementById("fe")??document.body).append(a);let i=!1,o=He(a,{kind:"dialog",place:"none",backdrop:a.querySelector(".fe-dlg-bg"),focus:a.querySelector('[data-a="no"]'),onClose:()=>{a.remove(),r(i)}});a.addEventListener("click",s=>{let l=s.target.closest("[data-a]")?.dataset.a;l&&(i=l==="yes",o.close("pick"))})})}var ar=(e,t=14)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,D=e=>ar(e),Jl='<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/><path d="M20 3v4M22 5h-4"/>',eo='<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',Xl='<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',Yl=Xl+'<path d="M12 7v5l4 2"/>',Zl='<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',O={appearance:D('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),moon:D('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'),preview:D('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>'),files:D(Zl),exclusions:D('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M9 12h6"/>'),notes:D('<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>'),tab:D('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M12 13v5M9.5 15.5h5"/>'),phone:D('<rect width="12" height="20" x="6" y="2" rx="2.5"/><path d="M11 18h2"/>'),terminal:D('<path d="m7 11 2-2-2-2M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2"/>'),power:D('<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'),data:D('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>'),ai:D(Jl),keyboard:D('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>'),reset:D(Xl),history:D(Yl),add:D('<path d="M5 12h14M12 5v14"/>'),export:D('<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>'),import:D('<path d="M12 3v12M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/>'),warm:D('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),unload:D('<path d="M2 12h20M12 2v20m-8.5-15L20.5 17M20.5 7 3.5 17M9 4l3 2 3-2M9 20l3-2 3 2"/>'),close:D('<path d="M18 6 6 18M6 6l12 12"/>'),more:D('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),fmtBold:D('<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>'),fmtItalic:D('<path d="M19 4h-9M14 20H5M15 4 9 20"/>'),bug:D('<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>'),chevronDown:D('<path d="m6 9 6 6 6-6"/>'),train:D('<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l2-4M15 21l-2-4"/><path d="M9 14h.01M15 14h.01"/>'),areas:D('<circle cx="8.5" cy="9" r="5.5"/><circle cx="16" cy="15" r="5"/>'),fmtCode:D('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),fmtStrike:D('<path d="M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"/>'),fmtHeading:D('<path d="M6 12h12M6 20V4M18 20V4"/>'),fmtQuote:D('<path d="M17 6H3M21 12H8M21 18H8M3 12v6"/>'),fmtOlist:D('<path d="M10 12h11M10 18h11M10 6h11M4 10h2M4 6h1v4M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>'),list:D('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),task:D('<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>'),docTabs:D('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 3v6M15 3v6"/>'),table:D('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/>'),image:D('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>'),refresh:D('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),versions:D(Yl),external:D('<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),pin:D('<path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>'),tag:D('<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor"/>'),palette:D('<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/><circle cx="13.5" cy="6.5" r="1" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor"/>'),zoomIn:D('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>'),zoomOut:D('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M8 11h6"/>'),actualSize:D('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m7.5 9 1.5-1v8M15 9l1.5-1v8M12 10.5v.01M12 14.5v.01"/>'),rotate:D('<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'),flip:D('<path d="m3 7 5 5-5 5zM21 7l-5 5 5 5zM12 2v2M12 8v2M12 14v2M12 20v2"/>'),fit:D('<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'),size:D('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),rename:D('<path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"/><path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"/><path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"/><path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"/><path d="M9 6v12"/>'),edit:D('<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>'),trash:D('<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>'),prev:D('<path d="m15 18-6-6 6-6"/>'),next:D('<path d="m9 18 6-6-6-6"/>'),folderOpen:D('<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>'),copy:D(eo),copyPath:D(eo+'<path d="m13 18 5-5"/>'),attach:D('<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'),opinion:D('<path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><path d="M8 2v2M16 2v2"/>'),quote:D('<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>'),check:D('<path d="M20 6 9 17l-5-5"/>'),eye:D('<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>'),mic:D('<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>'),play:D('<path d="M6 3.5v17l14-8.5z"/>'),stop:D('<rect width="14" height="14" x="5" y="5" rx="2"/>'),lock:D('<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),clock:D('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),send:D('<path d="M12 19V5M5 12l7-7 7 7"/>'),plane:D('<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.63l-19 6.5a.5.5 0 0 0-.02.93l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>'),file:D('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>'),split:D('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>'),pickText:D('<path d="M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M21 19a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1M14 3h1M14 21h1M3 9v1M21 9v1M3 14v1M21 14v1M7 8h8M7 12h10M7 16h6"/>'),comment:D('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),contents:D('<path d="M15 12H3M17 18H3M21 6H3"/>'),info:D('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),circle:D('<circle cx="12" cy="12" r="9"/>'),dashboard:D('<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>'),archive:D('<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>'),expand:D('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),circleDashed:D('<path d="M10.1 2.18a9.93 9.93 0 0 1 3.8 0M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7M21.82 10.1a9.93 9.93 0 0 1 0 3.8M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69M13.9 21.82a9.94 9.94 0 0 1-3.8 0M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7M2.18 13.9a9.93 9.93 0 0 1 0-3.8M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69"/>'),circleCheck:D('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),at:D('<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>'),stack:D('<path d="m12.83 2.18 8.58 3.9a1 1 0 0 1 0 1.83l-8.58 3.9a2 2 0 0 1-1.66 0L2.6 7.91a1 1 0 0 1 0-1.83l8.58-3.9a2 2 0 0 1 1.66 0z"/><path d="m22 12.5-9.17 4.16a2 2 0 0 1-1.66 0L2 12.5"/>'),link:D('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),bot:D('<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>'),copyImage:D(eo)},Ql={home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',docs:Zl,recent:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',ask:Jl,desk:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',down:'<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',pics:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',apps:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',root:'<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM6 16h.01M10 16h.01"/>',scrnsh:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="m8 12 3 3 5-6"/>',bm:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',tabset:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65M22 12.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'};var no=(e,t)=>e.replace("<svg ",`<svg id="${t}" `),ir={column:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><rect x="1.5" y="1.5" width="10" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4 1.5v10M9 1.5v10" stroke="currentColor" stroke-width="1.1"/></svg>',edit:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M8.5 2.5l2 2L4.5 10.5H2.5v-2z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',wrap:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M1.5 3.5h10M1.5 6.5h8a2 2 0 0 1 0 4H7m1.5-1.5L7 10.5 8.5 12M1.5 9.5h3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',raw:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M4.5 3 1.5 6.5 4.5 10M8.5 3l3 3.5-3 3.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',copyPage:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2 9H1.5V2a.5.5 0 0 1 .5-.5h7V2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',find:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><circle cx="5.5" cy="5.5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8.4 8.4 11.5 11.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',prev:'<svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M2.5 7 5.5 4l3 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',next:'<svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M2.5 4l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',eye:'<svg width="12" height="12" viewBox="0 0 13 13"><path d="M1 6.5C2.5 3 4.8 1.5 6.5 1.5S10.5 3 12 6.5C10.5 10 8.2 11.5 6.5 11.5S2.5 10 1 6.5z" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="6.5" cy="6.5" r="2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',copySmall:'<svg width="11" height="12" viewBox="0 0 11 12"><rect x="3" y="3" width="7" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M1 1h6v1" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',lines:'<svg width="11" height="11" viewBox="0 0 11 11"><path d="M2 3h7M2 6h7M2 9h4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',filter:'<svg width="14" height="14" viewBox="0 0 14 14"><path d="M1.5 2h11l-4.2 5v4.5l-2.6-1.3V7z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',dock:'<svg width="13" height="13" viewBox="0 0 13 13"><rect x="1" y="1.5" width="11" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 1.5v10" stroke="currentColor" stroke-width="1.3"/></svg>',search:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'},ex=ar('<path d="m3 16 4 4 4-4M7 20V4M11 4h10M11 8h7M11 12h4"/>',14),tx=ar('<path d="M10 20a1 1 0 0 0 .55.9l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .52-1.34L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.74 1.67l7.22 7.99A2 2 0 0 1 10 14z"/>',14),jh={1:[[.5,.5]],3:[[.25,.25],[.5,.5],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]},Rh=([e,t])=>`M${e-.1} ${t}a.1 .1 0 1 0 .2 0a.1 .1 0 1 0 -.2 0z`,to=(e,t,n)=>`<path transform="matrix(${t})" opacity="${n}" fill-rule="evenodd" d="M.16 .04H.84Q.96 .04 .96 .16V.84Q.96 .96 .84 .96H.16Q.04 .96 .04 .84V.16Q.04 .04 .16 .04z${jh[e].map(Rh).join("")}"/>`,nx=`<svg class="fe-die" viewBox="0 0 48 48" aria-hidden="true">${to(5,"17 9.5 -17 9.5 24 5",.95)+to(3,"17 9.5 0 19 7 14.5",.6)+to(1,"17 -9.5 0 19 24 24",.78)}</svg>`;var _h=3e3,ro=new WeakMap;function ed(e,t){let n=e.querySelector("svg");if(!n)return;let r=document.createElement("template");r.innerHTML=t.trim();let a=r.content.firstElementChild;if(a){for(let i of["width","height","class"]){let o=n.getAttribute(i);o!==null&&a.setAttribute(i,o)}a.setAttribute("aria-hidden","true"),n.replaceWith(a)}}function or(e){if(!e)return;let t=ro.get(e);t||(t={icon:e.querySelector("svg")?.outerHTML??"",timer:0},ro.set(e,t),t.icon&&ed(e,O.check)),clearTimeout(t.timer),e.dataset.done="";let n=t;n.timer=window.setTimeout(()=>{delete e.dataset.done,n.icon&&ed(e,n.icon),ro.delete(e)},_h)}async function sr(e,t){let n=await yn(t);return n&&or(e),n}function ga(e,t,n,r,a=0){e.preventDefault();let i=e.clientX,o=e.clientY,s=e.target;try{s.setPointerCapture?.(e.pointerId)}catch{}let l=()=>{document.body.style.cursor=t,document.body.classList.add("fe-resizing")};a||l();let d=!1,c=f=>{let u=f.clientX-i,g=f.clientY-o;!d&&Math.hypot(u,g)<a||(!d&&a&&l(),d=!0,n(u,g))},h=()=>{if(d){let f=u=>{u.preventDefault(),u.stopImmediatePropagation()};window.addEventListener("click",f,{capture:!0,once:!0}),setTimeout(()=>window.removeEventListener("click",f,!0),0)}document.removeEventListener("pointermove",c),document.removeEventListener("pointerup",h),document.removeEventListener("pointercancel",h),document.body.style.cursor="",document.body.classList.remove("fe-resizing"),r()};document.addEventListener("pointermove",c),document.addEventListener("pointerup",h),document.addEventListener("pointercancel",h)}function Sn(e,t){let n=t.dir??1,r=t.axis==="y",a=r?n:1;e.classList.add("rz"),e.dataset.axis=t.axis,e.tabIndex=0,e.setAttribute("role","separator"),e.setAttribute("aria-orientation",r?"horizontal":"vertical"),e.setAttribute("aria-label",t.label);let i=t.axis==="xy"?"nwse-resize":r?"row-resize":"col-resize";e.addEventListener("pointerdown",o=>{if(o.button!==0)return;o.stopPropagation();let{w:s,h:l}=t.size();e.classList.add("drag"),ga(o,i,(d,c)=>t.apply(s+d*n,l+c*a),()=>{e.classList.remove("drag"),t.commit?.()})}),e.addEventListener("click",o=>o.stopPropagation()),e.addEventListener("dblclick",o=>{o.stopPropagation(),t.reset?.(),t.commit?.()}),e.addEventListener("keydown",o=>{let s=o.shiftKey?64:16,l=r?0:o.key==="ArrowRight"?s:o.key==="ArrowLeft"?-s:0,d=t.axis!=="x"?o.key==="ArrowDown"?s:o.key==="ArrowUp"?-s:0:0;if(!l&&!d)return;o.preventDefault(),o.stopPropagation();let{w:c,h}=t.size();t.apply(c+l*n,h+d*a),t.commit?.()})}var ua='<span class="fe-col-rz rz" data-axis="x" title="Drag to resize \xB7 double-click to reset"></span>';var td={plan:["map","blue","What will be done, in what order"],spec:["clipboard","blue","What a thing must do"],architecture:["layers","purple","How a system is put together"],design:["palette","pink","How a thing should look or work"],decision:["scale","orange","A choice and why"],proposal:["bulb","yellow","An idea put forward"],brief:["target","teal","The ask, handed to someone"],report:["chart","teal","What was done or found, for a reader"],review:["eye","purple","A look over someone's work"],audit:["shield","red","A check against rules or risks"],findings:["search","orange","What a search or check turned up"],research:["telescope","blue","What outside sources say"],checkpoint:["flag","green","Where a session stopped, to pick up again"],handoff:["handoff","green","Finished work passed back"],notes:["pen","yellow","Loose notes"],log:["clock","teal","What happened, in order"],todo:["list","orange","Things to do"],feedback:["chat","orange","Bugs and wishes"],bug:["bug","red","A fault and its cause"],guide:["book","green","How to do something"],readme:["home","blue","The front page of a project"],reference:["link","blue","Facts to look up"],release:["rocket","purple","What changed in a version"],status:["pulse","green","Where things stand"],test:["test","teal","What to check, and the results"],data:["db","teal","Numbers and tables"],prompt:["sparkle","purple","Words for a model"],agent:["bot","purple","Rules or a role for an agent"],meeting:["people","pink","A call or a meeting"],directions:["compass","blue","Where a project is going"]};var ao=["red","orange","yellow","green","teal","blue","purple","pink"];var va={red:"#e5484d",orange:"#e2701c",yellow:"#c99a06",green:"#2f9e5b",teal:"#12938c",blue:"#3b78e7",purple:"#8457d8",pink:"#d6479a"},nd={"#ff6b6b":"red","#f05133":"red","#f85149":"red","#f783ac":"pink","#f778ba":"pink","#da77f2":"pink","#d97757":"orange","#ffa94d":"orange","#f0883e":"orange","#a1887f":"orange","#e8b923":"yellow","#d29922":"yellow","#94d82d":"green","#40c057":"green","#3fb950":"green","#38d9a9":"teal","#3bc9db":"teal","#39c5cf":"teal","#4dabf7":"blue","#4a9eff":"blue","#58a6ff":"blue","#748ffc":"purple","#b197fc":"purple","#a371f7":"purple"};for(let[e,t]of Object.entries(va))nd[t]=e;var rd=e=>ao.includes(e),io=e=>e?rd(e)?e:nd[e.toLowerCase()]??null:null,ad=e=>rd(e)?`var(--nc-${e})`:e;var Bh=["blue","green","yellow","pink","purple","orange","teal","red"].map(e=>va[e]);function id(e,t){let n=(e??"").trim();if(n.startsWith("file://"))try{n=decodeURIComponent(new URL(n).pathname)}catch{return""}return t&&(n==="~"||n.startsWith("~/"))&&(n=t.replace(/\/+$/,"")+n.slice(1)),n.replace(/\/+$/,"")}var sd="bfb-kv-migrated",Kh="bfb-strip-v2:",lr=new Map,oo=new Map,$n=new Map,dr=null,Wh=[];function so(e){Wh.push(e),!dr&&typeof window<"u"&&window.addEventListener("storage",t=>{t.key&&Vh(t.key)&&e(t.key)})}var Vh=e=>e.startsWith("bfb-")&&!e.startsWith(Kh)&&e!==sd;function cr(e){if(!dr)try{return localStorage.getItem(e)}catch{return null}return lr.get(e)??null}function lo(e,t){if(!dr){try{localStorage.setItem(e,t)}catch{}return}lr.get(e)===t&&!$n.has(e)||(lr.set(e,t),$n.delete(e),Gh(),ld(e,t))}function ld(e,t){oo.set(e,[...oo.get(e)??[],t]);let n=()=>{oo.delete(e),(lr.get(e)===t||e===sd)&&$n.set(e,t)};try{dd(dr.set({[e]:t}).catch(n))}catch{n()}}function Uh(e){let t=()=>{lr.has(e)||$n.set(e,null)};try{dd(dr.remove(e).catch(t))}catch{t()}}function Gh(){let e=[...$n];$n.clear();for(let[t,n]of e)n===null?Uh(t):ld(t,n)}var od=new Set;function dd(e){od.add(e),e.finally(()=>od.delete(e))}var En="random",Yh=(e=new Date)=>Math.floor((e.getTime()-e.getTimezoneOffset()*6e4)/864e5),cd=(e,t)=>t?cd(t,e%t):e;function fd(e,t,n=Yh()){for(;cd(t,e.length)!==1;)t++;return e[n*t%e.length]}var Zh="bfb-view",hd="bfb-theme",Qh="bfb-palette",md=["slate","pine","rose","copper","teal","violet","sand","ink","ocean","forest","ember","nord","mocha","solar","grove","velvet","coral","neon","matcha","plum"],em="bfb-sky",tm="bfb-glow",nm="bfb-motion",rm="bfb-density",am="bfb-show-hidden";var im="bfb-settings-v1";var pd={showSidebar:!0,dateFormat:"short",terminalApp:"ghostty",terminalCmd:"",excludedFileExtensions:["pdf","html","htm"]};var om=new WeakMap,sm=e=>Object.fromEntries(Object.entries(e).map(([t,n])=>[t,JSON.stringify(n)]));function lm(){try{return{...pd,...JSON.parse(cr(im)??"{}")}}catch{return{...pd}}}var dm=new Set;function Rt(){let e=lm();return om.set(e,sm(e)),dm.add(new WeakRef(e)),e}var co="bfb-home-v1";function fo(e){let t=e.match(/^\/Users\/[^/]+/)?.[0];return t&&t!=="/Users/Shared"?(cr(co)!==t&&lo(co,t),t):cr(co)??""}var cm=(e=Rt())=>id(e.notesRoot,fo(""));function gd(e=Rt()){let t=cm(e);return t?`${t}/${(e.feedbackFile??"").trim().replace(/^\/+/,"")||"feedback.md"}`:""}var ba=(e,t,n)=>{let r=e.get();return r===En?fd(t,n):r},ud=()=>ba(hm,md,7),vd=()=>ba(mm,Ui.filter(e=>e!==ca.sky),3),bd=()=>ba(gm,Gi.filter(e=>e!==ca.glow),5),wd=()=>ba(um,Vi.map(e=>e[0]).filter(e=>e!==ca.motion),2);function fm(e){try{return sessionStorage.getItem(e)}catch{return null}}function pm(e,t){try{sessionStorage.setItem(e,t)}catch{}}function fr(e,t,n,r="profile"){let a=r==="tab";return{get:()=>t(a?fm(e):cr(e)),set:i=>{let o=n(i);a?pm(e,o):lo(e,o)},onChange:i=>{a||so(o=>{o===e&&i()})}}}var Oe=(e,t="",n)=>fr(e,r=>r??t,r=>r,n),_t=(e,t,n)=>fr(e,r=>t.includes(r??"")?r:n,r=>r),pr=(e,t,n="1",r="0")=>fr(e,a=>a===n?!0:a===r?!1:t,a=>a?n:r);function Te(e,t,n=()=>!0,r){let a=()=>JSON.parse(JSON.stringify(t));return fr(e,i=>{if(i===null)return a();try{let o=JSON.parse(i);return n(o)?o:a()}catch{return a()}},i=>JSON.stringify(i),r)}var hr=(e,t,n=Number.isFinite)=>fr(e,r=>{let a=parseInt(r??"");return n(a)?a:t},r=>String(r)),Wx=Oe(Zh,"details"),hm=_t(Qh,[En,...md],"slate"),mm=_t(em,[En,...Ui],"aurora"),gm=_t(tm,[En,...Gi],"palette"),um=_t(nm,[En,...Vi.map(e=>e[0])],"drift"),Vx={sky:Oe("bfb-sky-last","aurora"),glow:Oe("bfb-glow-last","northern"),motion:Oe("bfb-motion-last","drift")},Ux=hr(rm,3,e=>e>=1&&e<=5);var Gx=pr(am,!1,"true","false"),Yx=pr("bfb-dirs-first-v1",!1);var vm=["notesRoot","feedbackFile","editableFolders"],Jx=[...vm,"openWithCmds","openWith","fileMenu","terminalApp","terminalCmd","excludedFileExtensions"];var xd={stat:{args:{},reply:"stat",fields:{root:"string",count:"number"}},list:{args:{},reply:"list",fields:{notes:"array"}},read:{args:{},reply:"note",fields:{rel:"string",text:"string",mtime:"number"}},write:{args:{text:"string",expectMtime:"number?"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},create:{args:{text:"string?"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},writeBinary:{args:{base64:"string"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},rename:{args:{to:"string"},reply:"renamed",fields:{rel:"string",to:"string"},writes:!0},delete:{args:{notes:"boolean?"},reply:"deleted",fields:{rel:"string",trashed:"string"},writes:!0},trashList:{args:{},reply:"trash",fields:{notes:"array"}},restore:{args:{trashed:"string",to:"string?",notes:"boolean?"},reply:"restored",fields:{rel:"string",trashed:"string"},writes:!0},purge:{args:{trashed:"string"},reply:"purged",fields:{trashed:"string"},writes:!0},piShow:{args:{},reply:"pi",fields:{ok:"boolean",message:"string"}},history:{args:{},reply:"history",fields:{versions:"array",repo:"boolean"}},version:{args:{sha:"string"},reply:"version",fields:{sha:"string",text:"string"}},search:{args:{query:"string?"},reply:"search",fields:{hits:"array"}},fileRead:{args:{offset:"number?"},reply:"file",fields:{text:"string",mtime:"number"}},fileStat:{args:{},reply:"fstat",fields:{mtime:"number",size:"number"}},fileWrite:{args:{text:"string",expectMtime:"number"},reply:"written",fields:{mtime:"number",backup:"string"},writes:!0},fileCreate:{args:{text:"string"},reply:"written",fields:{mtime:"number"},writes:!0},commentsRead:{args:{},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?"}},commentsWrite:{args:{ops:"array"},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?"},writes:!0},suggestAccept:{args:{thread:"string",comment:"string",start:"number",end:"number",expectMtime:"number"},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?",text:"string",mtime:"number"},writes:!0},commentsSearch:{args:{query:"string?"},reply:"commentsSearch",fields:{hits:"array"}},docsIndex:{args:{},reply:"docsIndex",fields:{docs:"array"}},people:{args:{},reply:"people",fields:{peers:"array"}},sendThread:{args:{thread:"string",to:"string"},reply:"sent",fields:{to:"string",thread:"string"}},find:{args:{q:"object"},reply:"found",fields:{files:"array",names:"array",end:"object"}},around:{args:{path:"string",line:"number?"},reply:"around",fields:{from:"number",total:"number",lines:"array"}},archive:{args:{path:"string"},reply:"archive",fields:{kind:"string",bytes:"number",capped:"boolean",entries:"array"}},archiveFile:{args:{path:"string",name:"string"},reply:"archiveFile",fields:{size:"number",cut:"boolean",base64:"string"}},fileHead:{args:{path:"string"},reply:"fileHead",fields:{size:"number",base64:"string"}},unmapped:{args:{path:"string"},reply:"unmapped",fields:{kept:"boolean"},desk:!0},projectOf:{args:{path:"string?"},reply:"projectOf",fields:{project:"string?"}},lately:{args:{path:"string?",recent:"array?"},reply:"lately",fields:{project:"string?",files:"array"}},pdf:{args:{html:"string"},reply:"pdf",fields:{base64:"string"}},picture:{args:{html:"string"},reply:"picture",fields:{base64:"string"}},docIcons:{args:{path:"string"},reply:"docIcons",fields:{icons:"object"}},home:{args:{},reply:"home",fields:{home:"string"}},finderPlaces:{args:{},reply:"finderPlaces",fields:{favourites:"array",disks:"array"}},netDisk:{args:{action:"string?",device:"string?",address:"string?",share:"string?",shares:"array?"},reply:"netDisk",fields:{disks:"array"},desk:!0},terminalAsks:{args:{filed:"array?",localOnly:"boolean?"},reply:"terminalAsks",fields:{list:"array"},desk:!0},dpPages:{args:{},reply:"dpPages",fields:{pages:"array",goals:"array?"}},prStates:{args:{urls:"array"},reply:"prStates",fields:{prs:"object"}},directionsDocs:{args:{},reply:"directionsDocs",fields:{docs:"array"}},dp:{args:{verb:"string",slug:"string"},reply:"dp",fields:{result:"any"}},captures:{args:{},reply:"captures",fields:{takes:"array",texts:"object"}},captureSave:{args:{do:"string",id:"string",base64:"string?",text:"string?",n:"number?",line:"number?",seconds:"number?",replace:"number?"},reply:"captures",fields:{takes:"array",texts:"object"},writes:!0},syncState:{args:{},reply:"syncState",fields:{repo:"boolean",state:"object?"}},savedList:{args:{},reply:"saved",fields:{exists:"boolean",items:"array",tags:"object?"}},savedSync:{args:{writes:"array?",removes:"array?",tags:"object?",createOnly:"boolean?",expect:"object?"},reply:"savedSynced",fields:{written:"array",skipped:"array",removed:"array",changed:"array",stamps:"object"},writes:!0},services:{args:{},reply:"services",fields:{services:"array"}},service:{args:{name:"string",action:"string?"},reply:"service",fields:{name:"string",up:"boolean",url:"string"}},pick:{args:{start:"string?",kind:"string?"},reply:"picked",fields:{root:"string"},desk:!0},phone:{args:{action:"string?"},reply:"phone",fields:{on:"boolean",server:"boolean",served:"boolean",url:"string",why:"string"},desk:!0},phoneSeed:{args:{kv:"object"},reply:"seeded",fields:{},desk:!0},svc_seen:{args:{port:"any"},reply:"svc_seen",fields:{},desk:!0}};var Ke=class extends Error{constructor(n,r){super(r);this.code=n;this.name="NotesError"}};var wm="com.better_file_browser.notes",xm=e=>Array.isArray(e)?"array":typeof e;function ym(e,t){let n=xd[e],r=t;return!n||!r||typeof r!="object"||r.t!==n.reply?"kind":Object.entries(n.fields).find(([a,i])=>{let o=r[a];if(o==null)return!i.endsWith("?")&&(i!=="any"||o===void 0);let s=i.replace("?","");return s!=="any"&&xm(o)!==s})?.[0]??""}function W(e){return new Promise((t,n)=>{try{chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:wm,payload:e},r=>{let a=chrome.runtime.lastError;if(a||!r)return n(new Ke("unavailable",a?.message||"no answer from the extension worker"));if(!r.ok)return n(new Ke("unavailable",r.error||"notes host not installed"));let i=r.response;if(i?.t==="error")return n(new Ke(String(i.code),String(i.message)));let o=ym(e.op,i);if(o)return n(new Ke("notes_bad_reply",`the answer to ${e.op} came without its ${o}`));t(i)})}catch(r){n(new Ke("unavailable",String(r)))}})}var km=(e,t)=>W({op:"fileRead",root:e,rel:t}),Re={stat:e=>W({op:"stat",root:e}),list:e=>W({op:"list",root:e}).then(t=>t.notes),read:(e,t)=>W({op:"read",root:e,rel:t}),write:(e,t,n,r)=>W({op:"write",root:e,rel:t,text:n,expectMtime:r}),create:(e,t,n="")=>W({op:"create",root:e,rel:t,text:n}),rename:(e,t,n)=>W({op:"rename",root:e,rel:t,to:n}),writeBinary:(e,t,n)=>W({op:"writeBinary",root:e,rel:t,base64:n}),delete:(e,t)=>W({op:"delete",root:e,rel:t,notes:!0}),deleteFile:(e,t)=>W({op:"delete",root:e,rel:t}),trashList:e=>W({op:"trashList",root:e}).then(t=>t.notes),restore:(e,t,n)=>W({op:"restore",root:e,trashed:t,to:n,notes:!0}),restoreFile:(e,t,n)=>W({op:"restore",root:e,trashed:t,to:n}),purge:(e,t)=>W({op:"purge",root:e,trashed:t}),piShow:(e,t)=>W({op:"piShow",root:e,rel:t}),pick:(e,t)=>W({op:"pick",start:e,kind:t}).then(n=>n.root),home:()=>W({op:"home"}).then(e=>e.home),history:(e,t)=>W({op:"history",root:e,rel:t}),version:(e,t,n)=>W({op:"version",root:e,rel:t,sha:n}),search:(e,t)=>W({op:"search",root:e,query:t}).then(n=>n.hits),fileRead:km,fileStat:(e,t)=>W({op:"fileStat",root:e,rel:t}),commentsRead:(e,t)=>W({op:"commentsRead",root:e,rel:t}),commentsWrite:(e,t,n)=>W({op:"commentsWrite",root:e,rel:t,ops:n}),suggestAccept:(e,t,n)=>W({op:"suggestAccept",root:e,rel:t,...n}),finderPlaces:()=>W({op:"finderPlaces"}).then(({favourites:e,disks:t,network:n=[]})=>({favourites:e,disks:t,network:n})),netDisk:e=>W({op:"netDisk",...e}),prStates:e=>W({op:"prStates",urls:e}).then(t=>t.prs??{}),dpPages:()=>W({op:"dpPages"}).then(e=>e.pages??[]),dpWaiting:()=>W({op:"dpPages"}).then(e=>({pages:e.pages??[],goals:e.goals??[]})),directionsDocs:()=>W({op:"directionsDocs"}).then(e=>e.docs??[]),dp:(e,t,n)=>W({op:"dp",verb:e,slug:t,payload:n}).then(r=>r.result),captures:e=>W({op:"captures",root:e}),captureSave:(e,t)=>W({op:"captureSave",root:e,...t}),find:e=>W({op:"find",q:e}),around:(e,t)=>W({op:"around",path:e,line:t}),archive:e=>W({op:"archive",path:e,parts:!0}),archiveFile:(e,t)=>W({op:"archiveFile",path:e,name:t,parts:!0}),fileHead:e=>W({op:"fileHead",path:e}),unmapped:e=>W({op:"unmapped",path:e}).then(()=>{},()=>{}),projectOf:e=>W({op:"projectOf",path:e}).then(t=>t.project),lately:(e,t)=>W({op:"lately",path:e,recent:t}),pdf:e=>W({op:"pdf",html:e,parts:!0}).then(t=>t.base64),terminalAsks:e=>W({op:"terminalAsks",...e}).then(t=>t.list??[]),picture:e=>W({op:"picture",html:e,parts:!0}).then(t=>t.base64),docIcons:e=>W({op:"docIcons",path:e}).then(t=>t.icons??{}),docsIndex:()=>W({op:"docsIndex"}).then(e=>e.docs??[]),people:()=>W({op:"people"}).then(e=>e.peers??[]),sendThread:(e,t,n,r)=>W({op:"sendThread",root:e,rel:t,thread:n,to:r}),phone:(e="status")=>W({op:"phone",action:e}),commentsSearch:e=>W({op:"commentsSearch",query:e}).then(t=>t.hits??[]),syncState:e=>W({op:"syncState",root:e}),savedList:e=>W({op:"savedList",root:e}),savedSync:(e,t)=>W({op:"savedSync",root:e,...t}),services:()=>W({op:"services"}).then(e=>e.services??[]),service:(e,t)=>W({op:"service",name:e,action:t}),phoneSeed:e=>W({op:"phoneSeed",kv:e}),fileCreate:(e,t,n)=>W({op:"fileCreate",root:e,rel:t,text:n}),fileWrite:(e,t,n,r)=>W({op:"fileWrite",root:e,rel:t,text:n,expectMtime:r})};var yd=e=>/directions[^/]*\.md$/i.test(e);var kd=td;var Sd=Te("bfb-doc-icons-v1",{},e=>!!e&&typeof e=="object"),$d=null,Sm=()=>$d??={...Sd.get()};Sd.onChange(()=>{$d=null});var $m=/\/_(?:\d{8}-[^/]+|checkpoint|precompact-checkpoint)\.claude\.md$/;function Em(e){return yd(e)?"directions":e===gd()?"feedback":$m.test(e)?"checkpoint":""}function Ed(e){let t=Sm()[e];if(!t){let a=Em(e);return a?{icon:a,color:""}:null}let[n,r=""]=t.split(" ");return{icon:n==="-"?"":n,color:r}}var Md={js:"#f0db4f",mjs:"#f0db4f",cjs:"#f0db4f",ts:"#3178c6",tsx:"#61dafb",jsx:"#61dafb",html:"#e34c26",htm:"#e34c26",xml:"#e06c75",vue:"#42b883",svelte:"#ff3e00",css:"#264de4",scss:"#cc6699",less:"#1d365d",json:"#00b894",yaml:"#cc2936",yml:"#cc2936",toml:"#9c4221",md:"#a8b4c1",mdx:"#a8b4c1",txt:"#c0c8d0",rst:"#c0c8d0",py:"#3776ab",rb:"#cc342d",go:"#00add8",rs:"#dea584",java:"#ed8b00",kt:"#7f52ff",swift:"#f05138",dart:"#0175c2",sh:"#4eaa25",bash:"#4eaa25",zsh:"#4eaa25",fish:"#4eaa25",c:"#a8b9cc",cpp:"#00599c",h:"#a8b9cc",cs:"#239120",php:"#777bb4",r:"#276dc2",sql:"#e38d13",db:"#e38d13",sqlite:"#e38d13",pdf:"#e44c38",png:"#9b59b6",jpg:"#9b59b6",jpeg:"#9b59b6",gif:"#9b59b6",svg:"#ff9900",webp:"#9b59b6",ico:"#9b59b6",avif:"#9b59b6",mp4:"#e74c3c",mov:"#e74c3c",avi:"#e74c3c",mkv:"#e74c3c",webm:"#e74c3c",mp3:"#e67e22",wav:"#e67e22",flac:"#e67e22",ogg:"#e67e22",m4a:"#e67e22",zip:"#795548",tar:"#795548",gz:"#795548",rar:"#795548","7z":"#795548",env:"#ffd700",dockerfile:"#2496ed",lock:"#8b949e"},mr=new Set(["png","jpg","jpeg","gif","svg","webp","ico","avif","bmp"]);var bt='<svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',Ld='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',Mm=new Set(["Desktop","Documents","Downloads","Projects","Library","Movies","Music","Pictures","Applications","Code","Public","Sites"]);function Lm(e){let t=Md[e.toLowerCase()]??"#6e7681",n=e.length<=3?e.toUpperCase():e.slice(0,3).toUpperCase();return`<svg width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 0.5h8l5.5 5.5V17a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 2 0.5z" fill="${t}1a" stroke="${t}" stroke-width="1.1"/>
    <path d="M10 0.5v5.5h5.5" fill="none" stroke="${t}" stroke-width="1.1"/>
    <text x="8" y="14.5" text-anchor="middle" font-family="'SF Mono',Menlo,Consolas,monospace" font-size="4.5" font-weight="700" fill="${t}">${n}</text>
  </svg>`}function Td(e=""){let t=Mm.has(e);return`<svg width="18" height="15" viewBox="0 0 18 15" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.5 3.8A.8.8 0 0 1 1.3 3h3.9l1.7 2H17.2a.8.8 0 0 1 .8.8V13.2a.8.8 0 0 1-.8.8H1.3a.8.8 0 0 1-.8-.8z" fill="${t?"#e8a838":"#4a9eff"}"/>
    <path d="M0.5 3.8A.8.8 0 0 1 1.3 3h3.9l1.7 2H17.2a.8.8 0 0 1 .8.8V13.2a.8.8 0 0 1-.8.8H1.3a.8.8 0 0 1-.8-.8z" fill="none" stroke="${t?"#c4882a":"#2980d9"}" stroke-width=".6"/>
  </svg>`}function po(e){return io(e)===e?ad(e):/^(#[0-9a-fA-F]{3,8}|var\(--nc-[a-z]+\))$/.test(e)||/^[a-zA-Z]{1,20}$/.test(e)?e:"#6e7681"}var wa={image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3-3a2 2 0 0 0-3 0L6 21"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',test:'<path d="M9 2v6L4 18a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3L15 8V2M8 2h8M7 14h10"/>',box:'<path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9"/>',db:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',terminal:'<path d="m4 17 6-6-6-6M12 19h8"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',bug:'<rect width="8" height="14" x="8" y="6" rx="4"/><path d="M19 7l-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',video:'<rect width="14" height="12" x="2" y="6" rx="2"/><path d="m22 8-6 4 6 4z"/>',chart:'<path d="M3 3v18h18M7 16v-4M12 16V8M17 16v-7"/>',shield:'<path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',branch:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="8" r="3"/><path d="M6 9v6M18 11a6 6 0 0 1-6 6H9"/>',bot:'<rect width="16" height="12" x="4" y="8" rx="2"/><path d="M12 8V4H8M2 14h2M20 14h2M15 13v2M9 13v2"/>',sparkle:'<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',clipboard:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h6"/>',layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',palette:'<path d="M12 2a10 10 0 1 0 0 20c1.7 0 2-1.5 1.3-2.5-1-1.5 0-3.5 2-3.500H18a4 4 0 0 0 4-4c0-5.5-4.5-10-10-10z"/><path d="M8 8h.01M14 6.500h.01M17.5 10.500h.01M6.5 13h.01"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',bulb:'<path d="M9 18h6M10 22h4M15 14c.2-1 .7-1.7 1.5-2.500A5 5 0 0 0 18 8 6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',telescope:'<path d="m3 13 12-7 3 6-12 5zM15 6l3-2 3 7-3 1M9 16l-2 6M11 15l4 7M3 13l1.5 4"/>',flag:'<path d="M4 22V4c4-3 8 3 16 0v11c-8 3-12-3-16 0"/>',handoff:'<path d="M3 8h14M13 4l4 4-4 4M21 16H7M11 12l-4 4 4 4"/>',pen:'<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.500zM15 5l4 4"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',list:'<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',home:'<path d="m3 10 9-8 9 8v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/>',rocket:'<path d="M12 15 9 12c1-5 4-10 12-10 0 8-5 11-10 13zM9 12H4l3-5h5M12 15v5l5-3v-5M4 17c-1 1-1 4-1 4s3 0 4-1"/>',pulse:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',people:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.200a4 4 0 0 1 0 7.600M22 21v-2a4 4 0 0 0-3-3.9"/>',compass:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',wrench:'<path d="M14.5 6.500a4 4 0 0 1 5-5l-2.5 2.5 1 2 2 1 2.5-2.500a4 4 0 0 1-5 5L8 19a2.5 2.5 0 0 1-3.5-3.500z"/>',calendar:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>',money:'<path d="M12 2v20M17 6H9.500a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',cup:'<path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.500a3 3 0 0 1 0 6H17M8 2v2M12 2v2"/>',plane:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>'};function Tm(e,t,n){let r=po(t),a=`<path d="M2 0.5h8l5.5 5.5V17a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 2 0.5z" fill="${r}" fill-opacity="0.12" stroke="${r}" stroke-width="1.1"/>
    <path d="M10 0.5L15.5 6H10z" fill="${r}" fill-opacity="0.75"/>`;if(n&&wa[n])return`<svg width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">${a}
    <svg x="3" y="7" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="${r}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${wa[n]}</svg></svg>`;let o=String(e||"?").slice(0,4).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return`<svg width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">${a}
    <text x="8" y="14.5" text-anchor="middle" font-family="'SF Mono',Menlo,Consolas,monospace" font-size="4.5" font-weight="700" fill="${r}">${o}</text>
  </svg>`}var Cm=e=>{let t=kd[e.icon];return[t?.[0]??(wa[e.icon]?e.icon:""),e.color||(t?.[1]??"")]};function Am(e){let[t,n]=Cm(e),r=n?`var(--nc-${n})`:"var(--mt)";return t?`<svg data-mark width="16" height="18" viewBox="0 -1.5 24 27" fill="none" stroke="${r}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${wa[t]}</svg>`:Tm("MD",n?r:Md.md)}function xa(e){let t=Ed(e),n=e.slice(e.lastIndexOf("/")+1);return t?Am(t):Lm(n.includes(".")?n.split(".").pop().toLowerCase():"")}var et={...Object.fromEntries(Object.entries(Ql).map(([e,t])=>[e,ar(t)])),drag:'<svg width="10" height="14" viewBox="0 0 10 14"><circle cx="3" cy="3" r="1.2" fill="currentColor"/><circle cx="3" cy="7" r="1.2" fill="currentColor"/><circle cx="3" cy="11" r="1.2" fill="currentColor"/><circle cx="7" cy="3" r="1.2" fill="currentColor"/><circle cx="7" cy="7" r="1.2" fill="currentColor"/><circle cx="7" cy="11" r="1.2" fill="currentColor"/></svg>'};var zm={unavailable:"The notes host did not answer. If it is new, run native/install.sh, then reload.",notes_missing:"That file is not there any more; it may have been moved or deleted.",notes_conflict:"The file changed on disk since it was opened. Reload it, then try again.",notes_bad_reply:"The notes host and this page are different versions. Reload the extension and this page.",no_captures:"Open this page in bfb to add to it.",phone_folder:"Allow this folder on the Mac first: Settings, Editing.","read-failed":"The file could not be read.","write-failed":"The change could not be saved.","match-timeout":"The search took too long. Narrow it and try again."},Om=e=>e&&typeof e=="object"&&typeof e.code=="string"?e.code:"",Cd=e=>e instanceof Error?e.message:typeof e=="string"?e:e?.message??"",gr=e=>Cd(e);function Ce(e,t=""){let n=zm[Om(e)];if(n)return n;let r=Cd(e).trim(),a=t?`${t} failed`:"That did not work";return r?`${a}: ${r}`:`${a}.`}var mo=new Set(["sh","bash","zsh","fish","js","mjs","cjs","ts","tsx","jsx","py","rb","go","rs","java","kt","swift","c","cpp","h","cs","php","css","scss","less","html","htm","xml","svg","vue","svelte","yaml","yml","toml","ini","conf","env","sql",...tr,"txt","log","rst","lock","gitignore","csv","diff","patch","dockerfile","containerfile","makefile","jsonc","graphql","gql","proto"]),vr=new Set(["tsv","csv"]),Nd=new Set(["jsonl","ndjson"]),Ie={codeChars:2e6,tableRows:5e3,jsonlLines:2e3,treeNodes:2e4};function Ln(e){return e.trim()?Tn(e)?'<div class="notice fe-ql-note">Binary file, no text to show.</div>':"":'<div class="notice fe-ql-note">Empty file.</div>'}function Tn(e){let t=e.slice(0,1e3);if(t.includes("\0"))return!0;let n=0;for(let r of t){let a=r.charCodeAt(0);(a<9||a>13&&a<32||a===65533)&&n++}return t.length>0&&n/t.length>.1}var Q=e=>e.split(" ");function Nm(e){let t=new Map;for(let r of e.kw)t.set(r,"tok-kw");let n=e.kwCats;if(n){for(let r of n.ctrl??[])t.set(r,"tok-kw-ctrl");for(let r of n.type??[])t.set(r,"tok-type");for(let r of n.builtin??[])t.set(r,"tok-builtin");for(let r of n.lit??[])t.set(r,"tok-lit")}return t}var Hm="if then elif else fi for while until do done case esac in function select local export readonly declare unset return exit break continue shift eval exec source alias trap set echo printf read cd test true false",Ad="const let var function return if else for while do switch case break continue new class extends super this typeof instanceof in of import export from default async await yield try catch finally throw delete void null undefined true false interface type enum implements private public protected readonly static namespace declare as is keyof never unknown any string number boolean object symbol",Dm="def class return if elif else for while break continue pass import from as with lambda try except finally raise yield global nonlocal assert del in is not and or None True False async await match self",Pm="select from where insert into update delete join left right inner outer full cross on using group by order having limit offset create table drop alter add column index view as and or not null primary key foreign references distinct union all values set default check constraint unique case when then else end exists between like ilike in is with returning interval asc desc cascade if replace begin commit rollback grant",Im="func package import return if else for range switch case break continue defer go chan select map struct interface type var const nil true false make new len cap append",qm="fn let mut pub use mod struct enum impl trait return if else for while loop match break continue ref self Self crate super move async await dyn where unsafe true false Some None Ok Err",jm="query mutation subscription fragment on type interface union enum input scalar directive schema implements extend true false null",Rm="syntax package import message enum service rpc returns option repeated optional required oneof map reserved public weak true false",zd={ctrl:Q("return if else for while do switch case break continue new throw try catch finally yield await delete in of"),type:Q("interface type enum implements string number boolean object symbol any unknown never void keyof readonly as is namespace"),builtin:Q("this super console"),lit:Q("true false null undefined")},_m={ctrl:Q("return if elif else for while break continue pass raise yield try except finally with assert del in is not and or match async await"),builtin:Q("self print len range"),lit:Q("None True False")},Fm={ctrl:Q("return if else for range switch case break continue defer go select"),type:Q("chan map struct interface type"),builtin:Q("make new len cap append"),lit:Q("nil true false")},Bm={ctrl:Q("return if else for while loop match break continue move async await unsafe where"),type:Q("struct enum impl trait mod dyn"),lit:Q("true false Some None Ok Err self Self")},Km={ctrl:Q("select from where insert into update delete join on group by order having limit union with returning case when then else end"),type:Q("table view index text varchar char int integer bigint smallint serial bigserial boolean bool numeric decimal real float double precision date time timestamp timestamptz interval json jsonb uuid bytea"),builtin:Q("count sum avg min max coalesce now array_agg jsonb_build_object"),lit:Q("null true false")},Hd={shell:{line:["#"],strings:['"',"'"],vars:!0,kw:Hm.split(" "),kwCats:{ctrl:Q("if then elif else fi for while until do done case esac return exit break continue"),builtin:Q("echo printf read cd test eval exec source"),lit:Q("true false")}},js:{line:["//"],block:["/*","*/"],strings:['"',"'","`"],tickML:!0,deco:!0,regexLiterals:!0,namedTypes:!0,kw:Ad.split(" "),kwCats:zd},py:{line:["#"],strings:[],deco:!0,kw:Dm.split(" "),kwCats:_m,strRules:['[rbfuRBFU]{0,2}"""[\\s\\S]*?"""',"[rbfuRBFU]{0,2}'''[\\s\\S]*?'''",'[rbfuRBFU]{0,2}"(?:\\\\.|[^"\\\\\\n])*"',"[rbfuRBFU]{0,2}'(?:\\\\.|[^'\\\\\\n])*'"]},go:{line:["//"],block:["/*","*/"],strings:['"',"`"],tickML:!0,namedTypes:!0,kw:Im.split(" "),kwCats:Fm},rs:{line:["//"],block:["/*","*/"],strings:[],namedTypes:!0,kw:qm.split(" "),kwCats:Bm,strRules:['r#+"[\\s\\S]*?"#+','r"[^"\\n]*"','b?"(?:\\\\.|[^"\\\\\\n])*"']},sql:{line:["--"],block:["/*","*/"],strings:["'",'"'],caseless:!0,kw:Pm.split(" "),kwCats:Km,special:[{kind:"var",pattern:"(?<!:):[A-Za-z_]\\w*|\\$\\d+"}]},json:{strings:['"'],kw:[],kwCats:{lit:Q("true false null")},special:[{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},http:{line:["#"],strings:['"'],kw:Q("GET POST PUT PATCH DELETE HEAD OPTIONS HTTP"),kwCats:{lit:Q("true false null")},special:[{kind:"key",pattern:"^[A-Za-z][\\w-]*(?=:[ \\t])"},{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},md:{strings:[],kw:[],prose:!0,special:[{kind:"cmt",pattern:"<!--[\\s\\S]*?(?:-->|$)"},{kind:"meta",pattern:"^[ \\t]*(?:```|~~~)[^\\n]*"},{kind:"section",pattern:"^#{1,6}[ \\t][^\\n]*"},{kind:"cmt",pattern:"^>[^\\n]*"},{kind:"tag",pattern:"^[ \\t]*(?:[-*+]|\\d+[.)])(?=[ \\t])"},{kind:"str",pattern:"`[^`\\n]+`"},{kind:"key",pattern:"!?\\[[^\\]\\n]*\\]\\([^)\\n]*\\)"},{kind:"deco",pattern:"\\*\\*[^*\\n]+\\*\\*|__[^_\\n]+__"},{kind:"meta",pattern:"^[ \\t]*\\|?(?:[ \\t]*:?-{3,}:?[ \\t]*\\|)+[^\\n]*"}]},cfg:{line:["#",";"],strings:['"',"'"],vars:!0,kw:[]},cstyle:{line:["//"],block:["/*","*/"],strings:['"',"'"],deco:!0,namedTypes:!0,kw:Ad.split(" "),kwCats:zd},css:{block:["/*","*/"],strings:['"',"'"],deco:!0,kw:[],kwCats:{lit:Q("none auto inherit initial unset transparent important")},special:[{kind:"tag",pattern:"(?<=^[ \\t]*)(?![@/*])[^\\s{};:][^{};\\n]*(?=[ \\t]*\\{)|(?<=^[ \\t]*):[^{};\\n]*(?=[ \\t]*\\{)"},{kind:"key",pattern:"(?<=^[ \\t]*|[{;][ \\t]*)-{0,2}[A-Za-z][\\w-]*(?=[ \\t]*:)"},{kind:"num",pattern:"#[0-9a-fA-F]{3,8}\\b|-?(?:\\d*\\.)?\\d+(?:px|em|rem|vh|vw|vmin|vmax|ch|ex|fr|deg|ms|s|%)?(?![\\w-])"}]},jsonc:{line:["//"],block:["/*","*/"],strings:['"'],kw:[],kwCats:{lit:Q("true false null")}},graphql:{line:["#"],strings:['"'],kw:Q(jm),kwCats:{ctrl:Q("query mutation subscription fragment on"),type:Q("type interface union enum input scalar"),lit:Q("true false null")}},proto:{line:["//"],block:["/*","*/"],strings:['"'],kw:Q(Rm),namedTypes:!0,kwCats:{ctrl:Q("import rpc returns"),type:Q("message enum service oneof map"),lit:Q("true false")}},html:{block:["<!--","-->"],strings:[],kw:[],special:[{kind:"tag",pattern:"<\\/?[A-Za-z][^>]*>"}]},yaml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:Q("true false null yes no True False Null")},special:[{kind:"meta",pattern:"^(?:---|\\.\\.\\.)[ \\t]*$"},{kind:"key",pattern:"(?<=^[ \\t]*(?:-[ \\t]+)?)[A-Za-z_][\\w.-]*(?=[ \\t]*:(?:[ \\t]|$))"},{kind:"deco",pattern:"(?<=[:\\s-][ \\t]*)[&*][A-Za-z_][\\w-]*"},{kind:"str",pattern:`(?<=:[ \\t]+|^[ \\t]*-[ \\t]+)(?!['"#&*|>\\[{]|(?:true|false|null|yes|no|True|False|Null|~|[-+]?\\d[\\d_.]*)[ \\t]*(?:#|$))[^\\n#]*[^\\s#]`}]},toml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:Q("true false")},special:[{kind:"section",pattern:"^\\[[^\\]\\n]+\\]"},{kind:"key",pattern:"^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*=)"}]},diff:{strings:[],kw:[],special:[{kind:"meta",pattern:"^(?:@@|diff |index |\\+\\+\\+ |--- )[^\\n]*"},{kind:"add",pattern:"^\\+[^\\n]*"},{kind:"del",pattern:"^-[^\\n]*"}]},dockerfile:{line:["#"],strings:['"',"'"],vars:!0,kw:Q("FROM RUN CMD COPY ADD WORKDIR ENV ARG EXPOSE USER ENTRYPOINT VOLUME LABEL HEALTHCHECK SHELL STOPSIGNAL ONBUILD")},makefile:{line:["#"],strings:['"',"'"],vars:!0,kw:Q("include define endef ifeq ifneq ifdef ifndef else endif export override private"),special:[{kind:"key",pattern:"^[A-Za-z0-9_./%-]+(?=[ \\t]*:)"}]},plain:{strings:[],kw:[]}},Wm={ctrl:Q("if then else elif elsif elseif fi end endif for foreach while until do done loop repeat break continue return yield try catch except finally raise throw rescue ensure case switch when match with async await begin goto in is not and or where"),type:Q("function func fn fun def define defun defn defmodule defmacro proc sub procedure method lambda let var val const local global mut static public private protected internal export import include require use using module package namespace from as class struct enum interface trait impl type typedef record union object extends implements new inline extern pub"),lit:Q("true false nil null none undefined True False None NULL TRUE FALSE self this super")},Vm=[["//",/^\s*\/\//],["#",/^\s*#(?:\s|#|!|$)/],["--",/^\s*--(?:\s|$)/],[";",/^\s*;/],["%",/^\s*%/],["!",/^\s*!\s/],["'",/^\s*'\s/],['"',/^\s*"\s[^"]*$/]];function Um(e){let t=e.slice(0,6e4),n=t.split(`
`).filter(c=>c.trim());if(/^\s*<[?!A-Za-z]/.test(t)&&/<\/[A-Za-z]/.test(t))return Hd.html;let r=Vm.map(([c,h])=>({mark:c,n:n.filter(f=>h.test(f)).length})).filter(c=>c.n).sort((c,h)=>h.n-c.n),a=r.length?[r[0].mark]:[],i=[["/*","*/"],["{-","-}"],["(*","*)"],["<!--","-->"]].find(([c,h])=>t.includes(c)&&t.includes(h)),o=n.filter(c=>c.includes("'")),s=o.filter(c=>c.split("'").length%2===1).length,l=['"',...o.length&&s/o.length>.8?["'"]:[]].filter(c=>!a.includes(c)),d=n.filter(c=>/^\s*[\w.-]+\s*[:=](?![:=])/.test(c)).length>n.length*.4;return{line:a,block:i,strings:l,vars:/\$\{?\w/.test(t),deco:!0,namedTypes:!0,kw:[],kwCats:Wm,special:[...a.includes("#")?[]:[{kind:"meta",pattern:"^[ \\t]*#[A-Za-z]\\w*"}],...d?[{kind:"key",pattern:"^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*[:=](?![:=]))"}]:[],{kind:"section",pattern:"^\\[[^\\]\\n]+\\][ \\t]*$"}]}}var Dd={sh:"shell",bash:"shell",zsh:"shell",fish:"shell",js:"js",mjs:"js",cjs:"js",ts:"js",tsx:"js",jsx:"js",mts:"js",cts:"js",vue:"js",svelte:"js",py:"py",pyi:"py",rb:"py",go:"go",rs:"rs",java:"cstyle",kt:"cstyle",swift:"cstyle",c:"cstyle",cpp:"cstyle",h:"cstyle",cs:"cstyle",php:"cstyle",css:"css",scss:"css",less:"css",ini:"cfg",conf:"cfg",env:"cfg",gitignore:"cfg",sql:"sql",diff:"diff",patch:"diff",dockerfile:"dockerfile",containerfile:"dockerfile",makefile:"makefile",jsonc:"jsonc",graphql:"graphql",gql:"graphql",proto:"proto",html:"html",htm:"html",xml:"html",yaml:"yaml",yml:"yaml",toml:"toml",json:"json",json5:"json",geojson:"json",http:"http",md:"md",mdx:"md",markdown:"md"},Gm={javascript:"js",typescript:"ts",node:"js",python:"py",python3:"py",py3:"py",ruby:"rb",shell:"sh",shellscript:"sh",console:"sh",terminal:"sh",ps:"sh",golang:"go",rust:"rs",kotlin:"kt",csharp:"cs","c++":"cpp","c#":"cs",objc:"c",postgres:"sql",postgresql:"sql",psql:"sql",mysql:"sql",sqlite:"sql",plpgsql:"sql",https:"http",rest:"http",svg:"xml",docker:"dockerfile",make:"makefile",dotenv:"env",properties:"ini",cfg:"ini",patch:"diff"};function Mn(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var Od=e=>`\\$\\{(?:[^{}\`]|${e}|\\{(?:[^{}\`]|${e})*\\})*\\}`,Ym="`(?:\\\\[\\s\\S]|[^`\\\\])*`",Jm=`(?:\\\\[\\s\\S]|${Od("`(?:\\\\[\\s\\S]|"+Od(Ym)+"|[^`\\\\])*`")}|[^\`\\\\])*(?:\`|$)`;function Xm(e){let t=[];if(e.block&&t.push({kind:"cmt",pattern:`${Mn(e.block[0])}[\\s\\S]*?(?:${Mn(e.block[1])}|(?![\\s\\S]))`}),e.line?.length){let n=e.line.map(Mn).join("|");t.push({kind:"cmt",pattern:`(?:${n})[^\\n]*`})}e.regexLiterals&&t.push({kind:"regex",pattern:String.raw`(?:(?<=^)|(?<=[=(,:;!&|?{}\n][ \t]{0,16})|(?<==>[ \t]{0,16})|(?<=\breturn[ \t]{1,16}))/(?![/*])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n\[])+/[dgimsuvy]*`}),t.push(...e.special??[]);for(let n of e.strRules??[])t.push({kind:"str",pattern:n});for(let n of e.strings??[]){let r=n==="`"&&e.tickML?Jm:`(?:\\\\.|[^${Mn(n)}\\\\\\n])*(?:${Mn(n)}|\\n|$)`;t.push({kind:"str",pattern:`${Mn(n)}${r}`})}return e.vars&&t.push({kind:"var",pattern:"\\$\\{[^}\\n]*\\}?|\\$[\\w@#?!*-]+"}),e.deco&&t.push({kind:"deco",pattern:"@[A-Za-z_][\\w.]*"}),e.prose||t.push({kind:"num",pattern:"\\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\\d[\\d_]*(?:\\.\\d[\\d_]*)?(?:[eE][+-]?\\d+)?)\\b"}),t.push({kind:"word",pattern:"[A-Za-z_$][\\w$]*"}),t}function Zm(e){let t=[],n=e.map((r,a)=>(t[a]=r.kind,`(?<g${a}>${r.pattern})`));return{re:new RegExp(n.join("|"),"gm"),kinds:t}}var Qm={cmt:"tok-cmt",str:"tok-str",var:"tok-var",num:"tok-num",deco:"tok-deco",regex:"tok-regex",tag:"tok-type",key:"tok-key",section:"tok-section",add:"tok-add",del:"tok-del",meta:"tok-cmt"};function Cn(e,t){let n=t.toLowerCase(),r=Dd[Gm[n]??n]??"plain",a=Hd[r];if(r==="plain")return w(e);if(r==="html"){let i=/(<(style|script)\b[^>]*>)([\s\S]*?)(<\/\2\s*>)/gi;if(i.test(e)){i.lastIndex=0;let o="",s=0;for(let l of e.matchAll(i))o+=ur(e.slice(s,l.index)+l[1],a),o+=Cn(l[3],l[2].toLowerCase()==="style"?"css":"js"),o+=ur(l[4],a),s=l.index+l[0].length;return o+ur(e.slice(s),a)}}return ur(e,a)}function ur(e,t){let n=Nm(t),{re:r,kinds:a}=Zm(Xm(t)),i="",o=0,s;for(;(s=r.exec(e))!==null;){i+=w(e.slice(o,s.index)),o=s.index+s[0].length;let l=s.groups??{},d;for(let h=0;h<a.length;h++)if(l[`g${h}`]!==void 0){d=a[h];break}let c=w(s[0]);if(d==="word"){let h=e.slice(Math.max(0,s.index-32),s.index),f=/\b(?:function|def|func|fn)\s+$/.test(h),u=/^\s*\(/.test(e.slice(o,o+12)),g=t.namedTypes&&/^[A-Z]/.test(s[0])&&/(?:\bnew|\bextends|\bimplements|[:<,])\s*$/.test(h),p=n.get(t.caseless?s[0].toLowerCase():s[0])??(f||u?"tok-fn":g?"tok-type":void 0);i+=p?`<span class="${p}">${c}</span>`:c}else d?i+=`<span class="${Qm[d]}">${c}</span>`:i+=c;s[0].length===0&&r.lastIndex++}return i+=w(e.slice(o)),i}var ho=200;function Ue(e,t){let n="";e.length>Ie.codeChars&&(e=e.slice(0,Ie.codeChars),n=`<div class="notice fe-ql-note">Showing first ${Ie.codeChars.toLocaleString()} characters. Open the raw file for the rest.</div>`);let r=!t||mo.has(t)||t in Dd,a=br(r?Cn(e,t):ur(e,Um(e))),i=String(a.length).length+1,o=[];for(let s=0;s<a.length;s+=ho){let l=a.slice(s,s+ho).map((d,c)=>`<div class="fe-cl"><span class="fe-cl-n">${s+c+1}</span><span class="fe-cl-t">${d||" "}</span></div>`).join("");o.push(`<div class="fe-cl-blk" style="--n:${Math.min(ho,a.length-s)}">${l}</div>`)}return`${n}<div class="fe-code-wrap" style="--gut:${i}ch"><div class="fe-code">${o.join("")}</div></div>`}function br(e){let t=[],n=[],r="",a=/<span[^>]*>|<\/span>|\n|[^<\n]+|</g;for(let i of e.match(a)??[])i===`
`?(t.push(r+"</span>".repeat(n.length)),r=n.join("")):i.startsWith("<span")?(n.push(i),r+=i):(i==="</span>"&&n.pop(),r+=i);return t.push(r),t}function go(e,t){let n=[],r=[],a="",i=!1;for(let o=0;o<e.length;o++){let s=e[o];i?s==='"'?e[o+1]==='"'?(a+='"',o++):i=!1:a+=s:s==='"'&&a===""?i=!0:s===t?(r.push(a),a=""):s===`
`||s==="\r"?(s==="\r"&&e[o+1]===`
`&&o++,r.push(a),a="",n.push(r),r=[]):a+=s}return(a!==""||r.length)&&(r.push(a),n.push(r)),n.length&&n[n.length-1].every(o=>o==="")&&n.pop(),n}function eg(e){let t=new Set;if(e.length<2)return t;let n=e[0].length;for(let r=0;r<n;r++){let a=0,i=0;for(let o=1;o<Math.min(e.length,200);o++){let s=(e[o][r]??"").trim();s&&(a++,/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(s.replace(/,/g,""))&&i++)}a>0&&i/a>.8&&t.add(r)}return t}function ya(e,t){let n=go(e,t==="tsv"?"	":",");return n.length?{head:n[0],rows:n.slice(1),num:eg(n)}:null}function Pd(e,t,n,r){return[...e].sort((i,o)=>{let s=(i[t]??"").trim(),l=(o[t]??"").trim(),d=r?(parseFloat(s.replace(/,/g,""))||0)-(parseFloat(l.replace(/,/g,""))||0):s.localeCompare(l);return n==="asc"?d:-d})}function wr(e,t,n,r){let a="",i=t;i.length>Ie.tableRows&&(i=i.slice(0,Ie.tableRows),a=`<div class="notice fe-ql-note">Showing first ${Ie.tableRows.toLocaleString()} of ${t.length.toLocaleString()} rows.</div>`);let o=i.reduce((c,h)=>Math.max(c,h.length),e.length),s=Array.from({length:o},(c,h)=>e[h]??`(${h+1})`),l=s.map((c,h)=>{let f=r?.col===h?r.dir==="asc"?" \u2191":" \u2193":"";return`<th data-col="${h}" class="${n.has(h)?"num":""}${r?.col===h?" sorted":""}" title="Click to sort">${w(c)}${f}${ua}</th>`}).join(""),d=i.map(c=>`<tr>${s.map((h,f)=>`<td class="${n.has(f)?"num":""}">${w(c[f]??"")}</td>`).join("")}</tr>`).join("");return`${a}<table class="fe-ql-table fe-rz"><thead><tr>${l}</tr></thead><tbody>${d}</tbody></table>`}function tg(e){if(e===null)return'<span class="tok-lit">null</span>';switch(typeof e){case"string":{let t=e.length>500?e.slice(0,500)+"\u2026":e;return`<span class="tok-str">"${w(t)}"</span>`}case"number":return`<span class="tok-num">${e}</span>`;case"boolean":return`<span class="tok-lit">${e}</span>`;default:return w(String(e))}}function ka(e,t,n,r){if(r.n--<=0)return'<div class="fe-jt-row">\u2026</div>';let a=e!==null?`<span class="fe-jt-key">${w(e)}</span><span class="fe-jt-colon">: </span>`:"";if(t!==null&&typeof t=="object"){let i=Array.isArray(t),o=i?t.map((d,c)=>[String(c),d]):Object.entries(t),s=i?`[${o.length}]`:`{${o.length}}`;return o.length?`<details class="fe-jt"${n<2?" open":""}><summary>${bt}${a}<span class="fe-jt-badge">${s}</span></summary><div class="fe-jt-kids">${o.map(([d,c])=>ka(d,c,n+1,r)).join("")}</div></details>`:`<div class="fe-jt-row">${a}<span class="fe-jt-badge">${i?"[]":"{}"}</span></div>`}return`<div class="fe-jt-row">${a}${tg(t)}</div>`}function uo(e){let t;try{t=JSON.parse(e)}catch(n){return`<div class="notice fe-ql-note">Not strict JSON, shown as text: ${w(gr(n))}</div>${Ue(e,"jsonc")}`}return`<div class="fe-jt-root">${ka(null,t,0,{n:Ie.treeNodes})}</div>`}function Id(e){return`<div class="fe-jt-root">${ka(null,e,0,{n:Ie.treeNodes})}</div>`}function qd(e){let t=e.split(`
`).map((i,o)=>({l:i,n:o+1})).filter(i=>i.l.trim()!==""),n="",r=t;t.length>Ie.jsonlLines&&(r=t.slice(0,Ie.jsonlLines),n=`<div class="notice fe-ql-note">Showing first ${Ie.jsonlLines.toLocaleString()} of ${t.length.toLocaleString()} lines.</div>`);let a=r.map(({l:i,n:o})=>{try{let s=JSON.parse(i),l=JSON.stringify(s),d=l.length>140?l.slice(0,140)+"\u2026":l;return`<details class="fe-jl-line"><summary>${bt}<span class="fe-jl-n">${o}</span><span class="fe-jl-prev">${w(d)}</span></summary><div class="fe-jt-kids">${ka(null,s,1,{n:2e3})}</div></details>`}catch{return`<div class="fe-jl-line bad"><span class="fe-jl-n">${o}</span><span class="fe-jl-err">not JSON</span><span class="fe-jl-prev">${w(i.slice(0,200))}</span></div>`}}).join("");return`${n}<div class="fe-jl-root">${a}</div>`}var jd=`<button type="button" class="btn fe-blk-x" data-icon data-size="sm" title="Save as a picture (SVG or PNG)" aria-label="Save as a picture">${O.image}</button>`;function ng(e){let t=br(e);return t.map((n,r)=>`<span class="fe-md-l">${n}${r<t.length-1?`
`:""}</span>`).join("")}function vo(e){return/^\s*(javascript|data|vbscript):/i.test(e)}function _d(e){let t=e.replace(/:\d+(?::\d+)?$/,"");return xn(t)}var Ge="";function Fd(e){Ge=e.replace(/\/$/,"")}var Bd=e=>!!Ge&&(e===Ge||e.startsWith(Ge+"/")),Kd=e=>er(e)?Bd(decodeURIComponent(e.slice(wn().length))):/^https?:/i.test(e);function $a(e,t){if(Bd(t))return _d(t);if(!e||/^[a-z][a-z0-9+.-]*:/i.test(t)||t.startsWith("//")||t.startsWith("#"))return t;try{return new URL(t,e).href}catch{return t}}var Wd=new Set(["div","span","p","br","hr","img","a","strong","em","b","i","u","s","code","pre","center","sub","sup","details","summary","kbd","picture","source","h1","h2","h3","h4","h5","h6","ul","ol","li","table","thead","tbody","tr","th","td","blockquote"]),rg=new Set(["src","href","alt","title","width","height","align","colspan","rowspan","start"]),ag=new Set(["open","reversed"]),Vd=new Set(["br","hr","img","source"]);function Ud(e,t=""){let n=new DOMParser().parseFromString(e,"text/html"),r=a=>{if(a.nodeType===Node.TEXT_NODE)return w(a.textContent??"");if(a.nodeType!==Node.ELEMENT_NODE)return"";let i=a,o=i.tagName.toLowerCase(),s=Array.from(i.childNodes).map(r).join("");if(!Wd.has(o))return s;let l="";for(let d of Array.from(i.attributes)){if(ag.has(d.name)){l+=` ${d.name}`;continue}if(!rg.has(d.name))continue;let c=d.value;if(d.name==="src"||d.name==="href"){if(vo(c))continue;c=$a(t,c)}l+=` ${d.name}="${w(c)}"`}return o==="a"&&Kd($a(t,i.getAttribute("href")??""))&&(l+=' target="_blank" rel="noopener"'),Vd.has(o)?`<${o}${l}>`:`<${o}${l}>${s}</${o}>`};return Array.from(n.body.childNodes).map(r).join("")}function yr(e,t="",n={}){let r=[],a="",i=0;for(let s=0;s<e.length;s++){if(e[s]==="`"){let p=s;for(;e[p]==="`";)p++;let v=p-s;i?i===v&&(i=0):i=v,a+=e.slice(s,p),s=p-1;continue}let l=e.startsWith("<!--",s)&&!i&&n.html!==!1?e.indexOf("-->",s+4):-1;if(l>0){s=l+2;continue}if(e[s]!=="<"||i||n.html===!1||!/^<\/?[a-z][\w-]*\b/i.test(e.slice(s))){a+=e[s];continue}let d=s+1,c="";for(;d<e.length;d++)if(c)e[d]===c&&(c="");else if(e[d]==='"'||e[d]==="'")c=e[d];else if(e[d]===">")break;if(d===e.length){a+=e[s];continue}let h=e.slice(s,d+1),f=h.match(/^<\/?([a-z][\w-]*)/i)[1].toLowerCase();if(!Wd.has(f)){a+=h,s=d;continue}let u=Ud(h.startsWith("</")?`<${f}></${f}>`:`${h}${Vd.has(f)?"":`</${f}>`}`,t),g=h.startsWith("</")?`</${f}>`:u.slice(0,u.indexOf(">")+1);r.push(g),a+=`\uE000${r.length-1}\uE001`,s=d}let o=w(a);return o=o.replace(/`([^`]+)`/g,"<code>$1</code>"),o=o.replace(/!\[([^\]]*)\]\(([^)\s]+?)\)/g,(s,l,d)=>vo(d)?l:`<img src="${$a(t,d)}" alt="${l}" loading="lazy">`),o=o.replace(/\[([^\]]+)\]\(([^)\s]+?)\)/g,(s,l,d)=>{if(vo(d))return l;let c=$a(t,d);return`<a href="${c}"${Kd(c)?' target="_blank" rel="noopener"':""}>${l}</a>`}),o=o.replace(/&lt;((?:https?|file):\/\/[^\s<>]+?)&gt;/gi,"$1"),o=o.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),o=o.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,"$1<em>$2</em>"),o=o.split(/(<code>[\s\S]*?<\/code>|<[^>]+>|\b(?:https?|file):\/\/\S+)/).map((s,l)=>l%2?s:s.replace(/(^|[^\w])__([^_\s][^_]*?)__(?!\w)/g,"$1<strong>$2</strong>").replace(/(^|[^\w])_([^_\s][^_]*?)_(?!\w)/g,"$1<em>$2</em>")).join(""),o=o.replace(/~~([^~]+)~~/g,"<del>$1</del>"),o.replace(/\uE000(\d+)\uE001/g,(s,l)=>r[Number(l)])}var Sa=/\b(?:https?|file):\/\/[^\s<>"'`]+/gi;function ig(e){let t=e.replace(/[.,;:!?*_]+$/,"");for(let[n,r]of[["(",")"],["[","]"]])for(;t.endsWith(r)&&t.split(n).length<t.split(r).length;)t=t.slice(0,-1).replace(/[.,;:!?*_]+$/,"");return t}function og(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=[];for(;t.nextNode();)n.push(t.currentNode);for(let r of n){if(r.parentElement?.closest("a, pre, svg, style, script"))continue;let a=r.textContent||"";if(Sa.lastIndex=0,!Sa.test(a))continue;Sa.lastIndex=0;let i=document.createDocumentFragment(),o=0;for(let s of a.matchAll(Sa)){let l=ig(s[0]),d=s.index??0;i.append(a.slice(o,d));let c=document.createElement("a");c.href=l,c.target="_blank",c.rel="noopener",c.textContent=l,i.append(c),o=d+l.length}i.append(a.slice(o)),r.parentNode?.replaceChild(i,r)}}var kr=e=>Ge?e.replace(/(^|[\s("'`])~\/(?=[\w.])/g,(t,n)=>`${n}${Ge}/`):e,Sr=e=>Gd(w(kr(e)));function Gd(e){if(!(Ge&&e.includes(Ge))&&!/(?:https?|file):\/\//i.test(e))return e;let t=document.createElement("template");t.innerHTML=e,og(t.content);let n=document.createTreeWalker(t.content,NodeFilter.SHOW_TEXT),r=[];for(;n.nextNode();)r.push(n.currentNode);for(let a of r){if(a.parentElement?.closest("a, pre, svg, style, script"))continue;let i=a.textContent||"",o=document.createDocumentFragment(),s=0;for(;s<i.length;){let l=Ge?i.indexOf(Ge,s):-1;if(l<0)break;let d=i[l+Ge.length];if(l&&/[\w/:]/.test(i[l-1])||d&&d!=="/"&&!/\s|[),.;!?]/.test(d)){o.append(i.slice(s,l+1)),s=l+1;continue}let c=l+Ge.length,h=0,f=l?i[l-1]:"",u=f==='"'||f==="'"?f:f==="<"?">":"",g=a.parentElement?.tagName==="CODE"||!!u;for(;c<i.length;){let y=i[c];if(u&&y===u||!g&&/[\n\r<>"']/.test(y)||!g&&y===")"&&h===0||!g&&y==="]")break;if(y==="("&&h++,y===")"&&h--,!g&&/\s/.test(y)){let S=i.slice(l,c),x=/\/|\.[a-zA-Z0-9_-]{1,15}(?=:\d+|\s|$|[),;!?])/.test(i.slice(c+1,c+100));if(/\/$/.test(S)||/(?:\.[a-zA-Z0-9_-]{1,15}|:\d+(?::\d+)?)[.,;!?]*$/.test(S)||!x)break}c++}let p=i.slice(l,c);g||(p=p.replace(/[.,;!?]+$/,"")),o.append(i.slice(s,l));let v=document.createElement("a");v.href=_d(p),v.target="_blank",v.rel="noopener",v.textContent=p,o.append(v),s=l+p.length}s&&(o.append(i.slice(s)),a.parentNode?.replaceChild(o,a))}return t.innerHTML}function sg(e,t){let n=e.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,"").replace(/\s/g,"-")||"section",r=t.get(n)??0;return t.set(n,r+1),r&&(n+="-"+r),n}var lg={NOTE:"Note",TIP:"Tip",IMPORTANT:"Important",WARNING:"Warning",CAUTION:"Caution"},xr=/^(\s*)([-*+]|\d{1,9}[.)])(?:\s+(.*)|\s*)$/;function dg(e){let t=[],n=r=>r.trim().replace(/^(["'])(.*)\1$/,"$2");for(let r of e){let a=/^([\w.-]+)\s*:\s*(.*)$/.exec(r),i=/^\s+-\s+(.*)$/.exec(r),o=t[t.length-1];if(a){let s=a[2].trim(),l=/^\[(.*)\]$/.exec(s);t.push(l?{key:a[1],value:"",items:l[1].split(",").map(n).filter(Boolean)}:{key:a[1],value:n(s)})}else i&&o?(o.items??=[]).push(n(i[1])):/^\s+\S/.test(r)&&o&&!o.items&&(o.value=(/^[|>][-+]?$/.test(o.value)?"":o.value+" ")+r.trim())}return t}var cg=/^(~\/|\.{1,2}\/|\/)?[\w@.-]+(\/[\w@.-]+)*\/?$/,Yd=e=>cg.test(e)&&!/^\d/.test(e)&&(e.includes("/")||/\.[a-z][\w]{0,5}$/i.test(e));function Rd(e,t){return Rl(e)?`<time datetime="${w(e.trim())}">${w(rr(e.trim()))}</time>`:Yd(e)?`<span class="fe-fm-path" data-fm-path="${w(e)}">${w(e)}</span>`:yr(e,t)}function Ot(e,t="",n=!1,r=!1){let a=e.replace(/\r\n/g,`
`).split(`
`),i=[],o=[],s=new Map,l=new Map,d=a.map((y,S)=>S+1);if(!n){let y=!1,S=[];a=a.filter((x,k)=>{/^ {0,3}(`{3,}|~{3,})/.test(x)&&(y=!y);let E=!y&&x.match(/^\[\^([^\]\s]+)\]:\s*(.*)$/);return E?(l.set(E[1],E[2]),!1):(S.push(k+1),!0)}),d=S}let c=!n&&!r,h=(y,S)=>{if(!c)return;let x=d[y]??y+1,k=d[Math.max(y,f-1)]??f;for(let E=S;E<i.length;E++)/^<[^>]* data-sl=/.test(i[E])||(i[E]=i[E].replace(/^(<[a-z][a-z0-9]*\b[^>]*?)>/,`$1 data-sl="${x}-${k}">`))},f=0;if(!n&&a[0]==="---"){let y=a.slice(1,60).findIndex(S=>S==="---");if(y>=0){let S=dg(a.slice(1,y+1));S.length&&i.push(`<dl class="fe-md-fm" data-fm-base="${w(t)}">${S.map(x=>`<dt>${w(x.key)}</dt><dd>${x.items?`<span class="fe-fm-items">${x.items.map(k=>Yd(k)?`<span class="fe-fm-item">${Rd(k,t)}</span>`:`<span class="fe-fm-item chip" data-size="sm" data-tone="quiet"><span>${w(k)}</span></span>`).join("")}</span>`:Rd(x.value,t)}</dd>`).join("")}</dl>`),f=y+2}}let u=0,g=0,p=()=>{if(!o.length)return;let y=o.map((S,x)=>x<o.length-1&&/( {2,}|\\)$/.test(S)?S.replace(/( {2,}|\\)$/,"")+"\uE002":S.trim()).join(" ");i.push(`<p${c?` data-sl="${d[u]}-${d[g]}"`:""}>${yr(y,t).replace(/\uE002 ?/g,"<br>")}</p>`),o=[]};for(;f<a.length;){let y=a[f],S=f,x=i.length,k=y.match(/^( {0,3})(`{3,}|~{3,})([^\r\n]*)$/);if(k){p();let A=[];f++;let T=k[2][0],N=k[2].length,P=k[1].length,q=new RegExp(`^ {0,3}${T==="`"?"`":"~"}{${N},}\\s*$`);for(;f<a.length&&!q.test(a[f]);)A.push(a[f++].replace(new RegExp(`^ {0,${P}}`),""));f<a.length&&f++;let j=A.join(`
`),ne=k[3].trim().split(/\s+/)[0]||"";ne.toLowerCase()==="mermaid"?i.push(`<div class="fe-md-mermaid"><div class="fe-md-mermaid-view"></div><pre class="fe-md-mermaid-source" hidden>${w(j)}</pre></div>`):i.push(`<div class="fe-md-code"><div class="bar fe-md-code-bar" data-inset><span class="fe-md-lang">${w(ne||"text")}</span><span class="fe-md-code-acts">${jd}<button type="button" class="btn fe-md-copy" data-icon data-size="sm" title="Copy this block" aria-label="Copy this block">${O.copy}</button></span></div><pre class="fe-md-pre fe-md-lines">${ng(Cn(j,ne||"md"))}</pre></div>`),h(S,x);continue}let E=y.match(/^(#{1,6})\s+(.*)$/);if(E){p();let A=E[1].length,T=sg(E[2].replace(/[*_`]/g,""),s);i.push(`<h${A} id="${w(T)}">${yr(E[2],t)}<a class="fe-md-anchor" href="#${w(T)}" title="Link to this heading"></a></h${A}>`),f++,h(S,x);continue}if(/^\s*<[a-zA-Z!/]/.test(y)){p();let A=[];for(;f<a.length&&!/^\s*$/.test(a[f]);)A.push(a[f++]);i.push(`<div class="fe-md-html">${Ud(A.join(`
`),t)}</div>`),h(S,x);continue}if(o.length===0&&/^\s*(?:\*{3,}|-{3,}|_{3,})\s*$/.test(y)){p(),i.push("<hr>"),f++,h(S,x);continue}if(/^\s*>/.test(y)){p();let A=[];for(;f<a.length&&/^\s*>/.test(a[f]);)A.push(a[f++].replace(/^\s*>\s?/,""));let T=A[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i);if(T){let N=T[1].toUpperCase();i.push(`<div class="fe-md-alert fe-md-alert-${N.toLowerCase()}"><p class="fe-md-alert-title">${lg[N]}</p>${Ot(A.slice(1).join(`
`),t,!0)}</div>`)}else i.push(`<blockquote>${Ot(A.join(`
`),t,!1,!0)}</blockquote>`);h(S,x);continue}let M=y.match(xr);if(M&&(M[3]!==void 0||o.length===0)){p();let A=M[1].length,T=/\d/.test(M[2]),N=[],P=!1;for(;f<a.length;){let j=a[f].match(xr);if(!j||j[1].length!==A||/\d/.test(j[2])!==T)break;let ne=j[1].length+j[2].length+1,J=[j[3]??""];for(f++;f<a.length;){let de=a[f];if(/^\s*$/.test(de)){let te=a.slice(f+1).find(be=>!/^\s*$/.test(be));if(te!==void 0&&te.match(/^\s*/)[0].length>=ne){J.push(""),f++,P=!0;continue}break}let ce=de.match(/^\s*/)[0].length;if(ce>=ne||ce>A&&xr.test(de)){J.push(de.slice(Math.min(ce,ne))),f++;continue}if(!xr.test(de)&&J[J.length-1]!==""&&!/^\s*(#|>|```|~~~|\|)/.test(de)){J.push(de.trim()),f++;continue}break}let oe=J[0].match(/^\[( |x|X)\]\s+(.*)$/);oe&&(J[0]=oe[2]);let X=Ot(J.join(`
`),t,!0),se=X.match(/^<p>([\s\S]*?)<\/p>(\n?[\s\S]*)$/);se&&!P&&(X=se[1]+se[2]),N.push(oe?`<li class="fe-task"><input type="checkbox" disabled${oe[1]===" "?"":" checked"}> ${X}</li>`:`<li>${X}</li>`),f<a.length&&/^\s*$/.test(a[f])&&a[f+1]?.match(xr)?.[1].length===A&&(f++,P=!0)}let q=T?parseInt(M[2],10):1;i.push(T?`<ol${q!==1?` start="${q}"`:""}>${N.join("")}</ol>`:`<ul>${N.join("")}</ul>`),h(S,x);continue}if(y.includes("|")&&f+1<a.length&&/^\s*\|?[\s:|-]+\|[\s:|-]*\s*$/.test(a[f+1])){p();let A=P=>{let q=[],j="",ne=0;for(let J=0;J<P.length;J++){if(P[J]==="\\"&&P[J+1]==="|"){j+="|",J++;continue}if(P[J]==="`"){let oe=J;for(;P[oe]==="`";)oe++;let X=oe-J;ne?ne===X&&(ne=0):ne=X,j+=P.slice(J,oe),J=oe-1;continue}if(P[J]==="|"&&!ne){q.push(j),j="";continue}j+=P[J]}return q.push(j),/^\s*\|/.test(P)&&q.shift(),/\|\s*$/.test(P)&&!/\\\|\s*$/.test(P)&&q.pop(),q.map(J=>yr(J.trim(),t))},T=A(y);f+=2;let N=[];for(;f<a.length&&a[f].includes("|");)N.push(A(a[f++]));i.push(`<div class="fe-md-tablewrap">${jd}<table class="fe-md-table fe-rz"><thead><tr>${T.map(P=>`<th>${P}${ua}</th>`).join("")}</tr></thead><tbody>${N.map(P=>`<tr>${Array.from({length:T.length},(q,j)=>`<td>${P[j]??""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`),h(S,x);continue}if(/^\s*$/.test(y)){p(),f++;continue}o.length||(u=f),g=f,o.push(y.replace(/^\s+/,"")),f++}if(p(),n)return i.join(`
`);let v=i.join(`
`);if(l.size){let y=[];v=v.replace(/\[\^([^\]\s]+)\]/g,(x,k)=>{if(!l.has(k))return x;y.includes(k)||y.push(k);let E=y.indexOf(k)+1;return`<sup class="fe-md-fnref"><a href="#fn-${w(k)}" id="fnref-${w(k)}">${E}</a></sup>`});let S=[...y,...[...l.keys()].filter(x=>!y.includes(x))];v+=`<section class="fe-md-footnotes"><ol>${S.map(x=>`<li id="fn-${w(x)}">${yr(l.get(x),t)} <a href="#fnref-${w(x)}" class="fe-md-fnback" title="Back to the text">\u21A9</a></li>`).join("")}</ol></section>`}return Gd(`<div class="fe-md">${v}</div>`)}var Ft=class extends Error{constructor(n,r){super(r);this.code=n;this.name="FileFetchError"}};function Jd(e){return new Promise((t,n)=>{let r=new XMLHttpRequest;r.open("GET",e),r.onload=()=>t(r.responseText),r.onerror=()=>n(new Error("XHR error")),r.send()})}function Xd(e){return new Promise(t=>{chrome.runtime.sendMessage({type:"bfb-fetch",url:e},n=>{chrome.runtime.lastError||!n?t(null):t(n)})})}var Zd=e=>new Promise(t=>setTimeout(t,e));async function $r(e,t=3,n=150){let r=new URL(e,location.href).href;for(let a=0;a<t;a++){if(!chrome.runtime?.id)throw new Ft("context-invalidated","extension reloaded under this page");let i;try{i=await Xd(r)}catch(o){throw new Ft("context-invalidated",String(o))}if(i===null){await Zd(n*(a+1));continue}return i.ok?i.text:Jd(r).catch(()=>{throw new Ft("read-failed",i.error||"read failed")})}return Jd(r).catch(()=>{throw new Ft("read-failed","no reply from the extension worker")})}async function bo(e){let t=new URL(e,location.href).href;for(let n=0;n<2;n++){if(!chrome.runtime?.id)return!1;let r;try{r=await Xd(t)}catch{return!1}if(r)return r.ok;await Zd(150)}return!1}var Qd={text:e=>$r(e),exists:bo,dp:Re.dp,server:"http://127.0.0.1:5106",captures:({path:e})=>({list:()=>Re.captures(e),add:(t,n)=>Re.captureSave(e,{do:"add",id:t,...n}),drop:(t,n)=>Re.captureSave(e,{do:"drop",id:t,n}),text:(t,n)=>Re.captureSave(e,{do:"text",id:t,text:n})})},Ye=()=>Qd;function ec(e){Qd=e}var wt=[{id:"palette",group:"Anywhere",title:"Command palette",keys:["\u2318K"],own:!0,over:!0},{id:"keys",group:"Anywhere",title:"Keyboard map",keys:["?"],own:!0,over:!0,button:"#fe-help-btn",icon:"keyboard"},{id:"settings",group:"Anywhere",title:"Settings",keys:[","],own:!0,over:!0,button:"#fe-settings-btn",icon:"pi:gear"},{id:"hints",group:"Anywhere",title:"Show keys on screen",keys:["hold \u2325"],own:!0,over:!0,fixed:!0,icon:"keyboard"},{id:"area-next",group:"Anywhere",title:"Next area",keys:["F6","\u2303`"],own:!0,over:!0,icon:"stack"},{id:"area-prev",group:"Anywhere",title:"Previous area",keys:["\u21E7F6","\u2303\u21E7`"],own:!0,over:!0,icon:"stack"},{id:"sidebar",group:"Anywhere",title:"Sidebar on or off",keys:["\\"],own:!0,over:!0,button:"#fe-side-toggle",icon:"preview",setting:"#fe-st-sidebar"},{id:"theme",group:"Anywhere",title:"Dark or light",keys:["t"],own:!0,over:!0,button:"#fe-theme-btn",icon:"appearance",setting:'input[name="bfb-theme"]'},{id:"feedback",group:"Anywhere",title:"File feedback",keys:["\u21E7F"],own:!0,over:!0,button:"#fe-bug-btn",icon:"bug"},{id:"esc",group:"Anywhere",title:"Close, or step back",keys:["Esc"],fixed:!0,icon:"close"},{id:"up",group:"Go",title:"Parent folder",keys:["\u232B","\u2318\u2191","h"],own:!0,over:["\u2318\u2191"],icon:"prev"},{id:"home",group:"Go",title:"Home",keys:["g h","e 0"],own:!0,over:!0,icon:"pi:home"},{id:"path",group:"Go",title:"Type a path",keys:["l"],own:!0,button:"#fe-open-path",icon:"link"},{id:"goto-bg",group:"Go",title:"Open the typed path as a background tab",keys:["\u2325\u21A9"],scope:"goto",own:!0,field:!0,icon:"link"},{id:"open-pick",group:"Go",title:"Open a file or folder",keys:["o"],own:!0,button:"#fe-open-pick",icon:"folderOpen"},{id:"save",group:"Go",title:"Save or unsave folder",keys:["b"],own:!0,button:"#fe-bm-btn",icon:"pi:bm"},{id:"terminal",group:"Go",title:"Terminal here",keys:["`"],own:!0,button:"#fe-term-btn",icon:"terminal"},{id:"terminal-copy",group:"Go",title:"Copy terminal command",keys:["\u21E7`"],own:!0,icon:"copy"},{id:"to-listing",group:"Go",title:"Focus the listing",keys:["g l"],own:!0,icon:"list"},{id:"area-leave",group:"Go",title:"Close the sidebar over the page, or go back to the listing",keys:["Esc"],own:!0,over:!0,fixed:!0},{id:"crumb-menu",group:"Go",title:"Folder menu of a path crumb",keys:["\u2193"],scope:"bar",own:!0},{id:"to-sidebar",group:"Go",title:"Focus the sidebar",keys:["g s"],own:!0,icon:"preview"},{id:"to-tabs",group:"Go",title:"Focus the tabs",keys:["g t"],own:!0,icon:"tab"},{id:"to-toolbar",group:"Go",title:"Focus the toolbar",keys:["g b"],own:!0,icon:"stack"},{id:"to-path",group:"Go",title:"Focus the path bar",keys:["g p"],own:!0,icon:"link"},{id:"lens-home",group:"Go",title:"Home",keys:["g 0"],own:!0},{id:"lens-places",group:"Go",title:"Places",keys:["g 1"],own:!0,button:"#fe-rail-places",icon:"pi:home"},{id:"lens-saved",group:"Go",title:"Saved",keys:["g 2"],own:!0,button:"#fe-rail-saved",icon:"pi:bm"},{id:"lens-notes",group:"Go",title:"Notes",keys:["g 3"],own:!0,button:"#fe-rail-notes",icon:"notes"},{id:"lens-recent",group:"Go",title:"History",keys:["g 4"],own:!0,button:"#fe-rail-history",icon:"pi:recent"},{id:"lens-search",group:"Go",title:"Search",keys:["g 5"],own:!0,button:"#fe-rail-search",icon:"pi:search"},{id:"search-large",group:"Go",title:"Search in a large window",keys:["g f"],own:!0,icon:"pi:search"},{id:"lens-ask",group:"Go",title:"Ask",keys:["g 6"],own:!0,button:"#fe-rail-ask",icon:"ai"},{id:"lens-docs",group:"Go",title:"Comments",keys:["g 7"],own:!0,button:"#fe-rail-comments",icon:"comment"},{id:"lens-dp",group:"Go",title:"Decisions",keys:["g 8"],own:!0},{id:"move",group:"Listing",title:"Move",keys:["\u2191","\u2193","k","j"],scope:"listing",own:!0,slots:["Up","Down","Up","Down"]},{id:"extend-up",group:"Listing",title:"Select upward",keys:["\u21E7\u2191"],scope:"listing",own:!0},{id:"extend-down",group:"Listing",title:"Select downward",keys:["\u21E7\u2193"],scope:"listing",own:!0},{id:"first",group:"Listing",title:"First item",keys:["Home","g g"],scope:"listing",own:!0},{id:"last",group:"Listing",title:"Last item",keys:["End","\u21E7G"],scope:"listing",own:!0},{id:"page-up",group:"Listing",title:"Page up",keys:["PgUp"],scope:"listing",own:!0},{id:"list-rename",group:"Listing",title:"Rename the file",keys:["F2"],scope:"listing",own:!0},{id:"page-down",group:"Listing",title:"Page down",keys:["PgDn"],scope:"listing",own:!0},{id:"open",group:"Listing",title:"Open",keys:["\u21A9"],scope:"listing",own:!0},{id:"open-bg",group:"Listing",title:"Keep as a background tab",keys:["\u2325\u21A9"],scope:"listing",own:!0,icon:"tab"},{id:"open-chrome",group:"Listing",title:"Open in a Chrome tab",keys:["\u2318\u21A9"],scope:"listing",own:!0,icon:"external"},{id:"look",group:"Listing",title:"Preview",keys:["Space"],scope:"listing",own:!0},{id:"tree-open",group:"Listing",title:"Expand folder (Tree)",keys:["\u2192"],scope:"tree",own:!0,icon:"folderOpen"},{id:"tree-close",group:"Listing",title:"Collapse folder (Tree)",keys:["\u2190"],scope:"tree",own:!0,icon:"pi:folder"},{id:"tree-all",group:"Listing",title:"Expand all (Tree)",keys:["\u21E7\u2192"],scope:"tree",own:!0},{id:"tree-none",group:"Listing",title:"Collapse all (Tree)",keys:["\u21E7\u2190"],scope:"tree",own:!0},{id:"tree-levels",group:"Listing",title:"Expand 1 to 9 levels (Tree)",keys:["v 1\u20269"],scope:"tree",own:!0,slots:["Levels"]},{id:"tree-reach",group:"Listing",title:"Filter opens folders (Tree)",keys:["v f"],scope:"tree",own:!0},{id:"menu",group:"Listing",title:"Item menu",keys:["x","\u21E7F10"],scope:"listing",own:!0,icon:"list"},{id:"select-all",group:"Listing",title:"Select all",keys:["\u2318A"],scope:"listing",own:!0,icon:"task"},{id:"copy-paths",group:"Listing",title:"Copy selected paths",keys:["\u2318C"],scope:"listing",own:!0,icon:"copyPath"},{id:"copy-path",group:"Listing",title:"Copy path",keys:["y"],scope:"listing",own:!0,button:".fe-act-cp",icon:"copyPath"},{id:"copy-name",group:"Listing",title:"Copy name",keys:["\u21E7Y"],scope:"listing",own:!0,button:".fe-act-nm",icon:"copy"},{id:"filter",group:"Listing",title:"Filter",keys:["/","\u2318F"],own:!0,button:"#fe-search",icon:"pi:search"},{id:"new-note",group:"Listing",title:"New note",keys:["n"],own:!0,icon:"add"},{id:"new-note-path",group:"Listing",title:"New note and copy its path",keys:[],own:!0,icon:"add"},{id:"new-note-clip",group:"Listing",title:"New note from the clipboard",keys:[],own:!0,icon:"add"},{id:"view-details",group:"View",title:"Details",keys:["v d"],own:!0,button:'#fe-view-group [data-v="details"]',icon:"table"},{id:"view-list",group:"View",title:"List",keys:["v l"],own:!0,button:'#fe-view-group [data-v="list"]',icon:"list"},{id:"view-tree",group:"View",title:"Tree",keys:["v t"],own:!0,button:'#fe-view-group [data-v="tree"]',icon:"contents"},{id:"view-tiles",group:"View",title:"Tiles",keys:["v i"],own:!0,button:'#fe-view-group [data-v="tiles"]',icon:"pi:apps"},{id:"view-icons",group:"View",title:"Large icons",keys:["v g"],own:!0,button:'#fe-view-group [data-v="icons"]',icon:"image"},{id:"view-gallery",group:"View",title:"Gallery",keys:["v s"],own:!0,button:'#fe-view-group [data-v="gallery"]'},{id:"sort-name",group:"View",title:"Sort by name",keys:["s n"],own:!0,icon:"contents"},{id:"sort-date",group:"View",title:"Sort by modified",keys:["s m"],own:!0,icon:"clock"},{id:"sort-size",group:"View",title:"Sort by size",keys:["s z"],own:!0,icon:"data"},{id:"sort-type",group:"View",title:"Sort by type",keys:["s t"],own:!0,icon:"file"},{id:"sort-rev",group:"View",title:"Reverse the order",keys:["s r"],own:!0,icon:"rotate"},{id:"group",group:"View",title:"Next grouping",keys:["s g"],own:!0,icon:"stack"},{id:"filter-panel",group:"View",title:"Filter panel",keys:["f"],own:!0,button:"#fe-filter-btn",icon:"pi:search"},{id:"deep",group:"View",title:"Include subfolders",keys:["\u21E7D"],scope:"listing",own:!0,icon:"stack"},{id:"hidden",group:"View",title:"Hidden files",keys:["."],own:!0,button:"#fe-hidden-btn",icon:"eye",setting:"#fe-st-hidden"},{id:"zoom-in",group:"View",title:"Less detail, bigger items",keys:["="],own:!0,icon:"zoomIn",setting:"#fe-st-density"},{id:"zoom-out",group:"View",title:"More detail, smaller items",keys:["-"],own:!0,icon:"zoomOut",setting:"#fe-st-density"},{id:"zoom-reset",group:"View",title:"Standard detail",keys:["0"],own:!0,icon:"actualSize",setting:"#fe-st-density"},{id:"tab-keep",group:"Tabs",title:"Keep this place",keys:["m"],own:!0,icon:"tab"},{id:"tab-close",group:"Tabs",title:"Close",keys:["w"],own:!0,icon:"close"},{id:"tab-pin",group:"Tabs",title:"Pin",keys:["p"],own:!0,icon:"pin"},{id:"tab-step",group:"Tabs",title:"Previous or next",keys:["[","]"],own:!0,over:!0,slots:["Previous","Next"],icon:"next"},{id:"tab-jump",group:"Tabs",title:"Jump to tab 1 to 9",keys:["e 1\u20269"],own:!0,over:!0,slots:["Tab number"]},{id:"tab-reopen",group:"Tabs",title:"Reopen closed",keys:["\u21E7T"],own:!0,icon:"reset"},{id:"tab-left",group:"Tabs",title:"Move tab left",keys:["\u21E7["],own:!0,icon:"prev"},{id:"tab-right",group:"Tabs",title:"Move tab right",keys:["\u21E7]"],own:!0,icon:"next"},{id:"tab-list",group:"Tabs",title:"All tabs",keys:["g a"],own:!0,button:"#fe-tab-list",icon:"list"},{id:"tab-focus-move",group:"Tabs",title:"Move between tabs",keys:["\u2190","\u2192"],scope:"tabs",fixed:!0},{id:"tab-focus-shift",group:"Tabs",title:"Drag the focused tab",keys:["\u21E7\u2190","\u21E7\u2192"],scope:"tabs",own:!0,slots:["Left","Right"]},{id:"tab-focus-close",group:"Tabs",title:"Close the focused tab",keys:["\u232B"],scope:"tabs",own:!0},{id:"tab-focus-menu",group:"Tabs",title:"Menu of the focused tab",keys:["\u21E7F10"],scope:"tabs",own:!0},{id:"side-move",group:"Sidebar",title:"Move",keys:["\u2191","\u2193"],scope:"sidebar",fixed:!0},{id:"side-lens",group:"Sidebar",title:"Switch lens (on the bar)",keys:["\u2190","\u2192"],scope:"sidebar",fixed:!0},{id:"side-open",group:"Sidebar",title:"Open as a tab",keys:["\u21A9"],scope:"sidebar",fixed:!0},{id:"side-bg",group:"Sidebar",title:"Background tab",keys:["\u2325\u21A9"],scope:"sidebar",own:!0},{id:"side-rename",group:"Sidebar",title:"Rename",keys:["F2"],scope:"sidebar",own:!0},{id:"side-tags",group:"Sidebar",title:"Tags",keys:["#"],scope:"sidebar",fixed:!0},{id:"side-remove",group:"Sidebar",title:"Remove",keys:["\u232B"],scope:"sidebar",own:!0},{id:"side-reorder",group:"Sidebar",title:"Move a Saved or Notes row up or down (\u2325\u2193 on the bar goes into the lens)",keys:["\u2325\u2191","\u2325\u2193"],scope:"sidebar",own:!0,slots:["Up","Down"]},{id:"side-rail",group:"Sidebar",title:"To the lens bar",keys:["\u2190"],scope:"sidebar",own:!0},{id:"side-into",group:"Sidebar",title:"Into the open lens (on the bar)",keys:["\u2325\u2193"],scope:"sidebar",fixed:!0},{id:"side-fold",group:"Sidebar",title:"Fold a group",keys:["Space"],scope:"sidebar",fixed:!0},{id:"lens-filter",group:"Sidebar",title:"Filter this list",keys:["/"],scope:"sidebar",own:!0},{id:"ask-quote",group:"Sidebar",title:"Quote the selection or the part of a chat under the pointer into a chat",keys:["q"],own:!0},{id:"lens-tags",group:"Sidebar",title:"Tag chips",keys:["g #"],own:!0},{id:"side-look",group:"Sidebar",title:"Preview a file",keys:["Space"],scope:"sidebar",own:!0},{id:"side-chrome",group:"Sidebar",title:"Open in a Chrome tab",keys:["\u2318\u21A9"],scope:"sidebar",own:!0},{id:"side-props",group:"Sidebar",title:"Note colour, pin and tags",keys:["#"],scope:"sidebar",own:!0},{id:"pv-close",group:"Preview",title:"Close",keys:["Space","Esc"],scope:"preview",own:!0,button:"#fe-ql-close"},{id:"pv-step",group:"Preview",title:"Previous or next file",keys:["\u2191","\u2193","\u2190","\u2192","k","j"],scope:"preview",own:!0,slots:["Previous","Next","Previous","Next","Previous","Next"]},{id:"pv-open",group:"Preview",title:"Open the page",keys:["\u21A9"],scope:"preview",own:!0,button:"#fe-ql-go",icon:"external"},{id:"pv-tab",group:"Preview",title:"Keep as a tab",keys:["m"],scope:"preview",own:!0,button:"#fe-ql-tab",icon:"tab"},{id:"pv-list",group:"Preview",title:"Files in this folder",keys:["l"],scope:"preview",own:!0,icon:"list"},{id:"pv-find",group:"Preview",title:"Find in the file list",keys:["/"],scope:"preview",own:!0},{id:"pv-find-keys",group:"Preview",title:"In Find: move through the files, clear it",keys:["\u2191","\u2193","Esc"],scope:"list-find",own:!0,field:!0,fixed:!0},{id:"pv-dock",group:"Preview",title:"Dock or float",keys:["d"],scope:"preview",own:!0,button:"#fe-ql-dock",icon:"preview"},{id:"pv-copy",group:"Preview",title:"Copy contents",keys:["c"],scope:"preview",own:!0,button:"#fe-ql-copy",icon:"copy"},{id:"pv-comments",group:"Preview",title:"Comments on a web page",keys:["\u21E7C"],scope:"preview",own:!0,button:"#fe-ql-cm",icon:"comment"},{id:"pv-ask",group:"Preview",title:"Ask about it",keys:["a"],scope:"preview",own:!0,icon:"ai"},{id:"fp-raw",group:"File page",title:"Raw or rendered",keys:["r"],scope:"file",own:!0,button:"#fe-fp-raw",icon:"fmtCode"},{id:"fp-line",group:"File page",title:"Scroll a little",keys:["k","j"],scope:"file",own:!0,slots:["Up","Down"]},{id:"fp-ends",group:"File page",title:"Top or end of the file",keys:["g g","\u21E7G"],scope:"file",own:!0,slots:["Top","End"]},{id:"fp-edit",group:"File page",title:"Edit",keys:["e e"],scope:"file",own:!0,button:"#fe-fp-edit",icon:"edit"},{id:"fp-find",group:"File page",title:"Find in file",keys:["/"],scope:"file",own:!0,icon:"pi:search"},{id:"fp-comment",group:"File page",title:"Comment on the selection or paragraph",keys:["c"],scope:"file",own:!0,icon:"comment"},{id:"fp-cm-reply",group:"File page",title:"Reply to the comment",keys:["\u21E7R"],scope:"file",own:!0,icon:"comment"},{id:"fp-toc",group:"File page",title:"Contents, or the symbols of a code file",keys:["\u21E7O"],scope:"file",own:!0,button:"#fe-fp-toc",icon:"contents"},{id:"fp-width",group:"File page",title:"Reading width",keys:["\u21E7W"],scope:"file",own:!0,button:"#fe-fp-column",icon:"fit",setting:"#fe-st-rd-column"},{id:"fp-comments",group:"File page",title:"Comments panel",keys:["\u21E7C"],scope:"file",own:!0,button:"#fe-fp-cm",icon:"comment"},{id:"fp-icon",group:"File page",title:"Icon and colour",keys:["i"],scope:"file",own:!0,button:"#fe-fp-icon"},{id:"fp-wrap",group:"File page",title:"Wrap long lines",keys:["z"],scope:"file",own:!0,button:"#fe-fp-wrap"},{id:"fp-keep",group:"File page",title:"Keep this file",keys:["\u21E7M"],scope:"file",own:!0,button:"#fe-fp-keep"},{id:"fp-export",group:"File page",title:"Export",keys:["\u21E7E"],scope:"file",own:!0,button:"#fe-fp-export"},{id:"fp-heads",group:"File page",title:"Headings as tabs",keys:["\u21E7H"],scope:"file",own:!0,button:"#fe-fp-tabs-level .fe-dd-btn"},{id:"fp-copy",group:"File page",title:"Copy the file",keys:["y"],scope:"file",own:!0,button:"#fe-fp-copy"},{id:"fp-cm-link",group:"File page",title:"Copy a link to the comment",keys:["\u21E7K"],scope:"file",own:!0,button:'#fe-cm [data-a="link"]'},{id:"fp-cm-brief",group:"File page",title:"Copy the open comment, or else the comments shown, as a brief for an agent",keys:["\u21E7B"],scope:"file",own:!0,button:'#fe-cm [data-a="brief-all"], #fe-cm [data-a="brief"]'},{id:"fp-cm-send",group:"File page",title:"Send the comment to an agent",keys:["\u21E7S"],scope:"file",own:!0,button:'#fe-cm [data-a="send-agent"]'},{id:"fp-cm-due",group:"File page",title:"Set a due date on the comment",keys:["\u21E7U"],scope:"file",own:!0,button:'#fe-cm [data-a="due"]'},{id:"fp-cm-attach",group:"File page",title:"Change the words the comment sits on",keys:["\u21E7A"],scope:"file",own:!0,button:'#fe-cm [data-a="attach"]'},{id:"fp-tab",group:"File page",title:"Previous or next part of a file in tabs",keys:["\u2325\u2190","\u2325\u2192"],scope:"file",own:!0,slots:["Previous","Next"],icon:"contents"},{id:"fp-cm-step",group:"File page",title:"Previous or next comment",keys:["\u2325\u2191","\u2325\u2193"],scope:"file",own:!0,slots:["Previous","Next"],icon:"comment"},{id:"fp-cm-clear",group:"File page",title:"Let go of the comment being looked at or written, or close a floating Contents",keys:["Esc"],scope:"file",own:!0,fixed:!0},{id:"fp-cm-post",group:"File page",title:"Post or reply; with \u21E7, also mark the thread done or reopen it",keys:["\u2318\u21A9","\u2318\u21E7\u21A9"],scope:"comment",slots:["Post","Post and close"]},{id:"ed-save",group:"Editor",title:"Save",keys:["\u2318S"],scope:"editor"},{id:"ed-done",group:"Editor",title:"Save and close",keys:["\u2318\u21A9"],scope:"editor"},{id:"ed-bold",group:"Editor",title:"Bold, italic, code",keys:["\u2318B","\u2318I","\u2318E"],scope:"editor",slots:["Bold","Italic","Code"]},{id:"ed-move",group:"Editor",title:"Move line",keys:["\u2325\u2191","\u2325\u2193"],scope:"editor",slots:["Up","Down"]},{id:"ed-dup",group:"Editor",title:"Copy line",keys:["\u2325\u21E7\u2191","\u2325\u21E7\u2193"],scope:"editor",slots:["Up","Down"]},{id:"ed-indent",group:"Editor",title:"Indent",keys:["\u21E5","\u21E7\u21E5"],scope:"editor",fixed:!0},{id:"ed-undo",group:"Editor",title:"Undo, redo",keys:["\u2318Z","\u2318\u21E7Z"],scope:"editor",fixed:!0},{id:"ed-link",group:"Editor",title:"Link",keys:["\u2318K"],scope:"editor"},{id:"ed-more",group:"Editor",title:"Strike, heading, quote, numbered list",keys:["\u2318\u21E7X","\u2318\u21E7H","\u2318\u21E7.","\u2318\u21E77"],scope:"editor",slots:["Strike","Heading","Quote","Numbered list"]},{id:"ed-mode",group:"Editor",title:"Raw, split or rich",keys:["\u2318\u21E7P"],scope:"editor"},{id:"note-rename",group:"Editor",title:"Rename this note",keys:["F2"],scope:"editor",own:!0,field:!0,icon:"rename"},{id:"note-delete",group:"Editor",title:"Move this note to .trash",keys:["\u2318\u21E7\u232B"],scope:"editor",own:!0,field:!0,icon:"trash"},{id:"dp-next",group:"Decision page",title:"Next card",keys:["j","\u2193"],scope:"decision",own:!0},{id:"dp-prev",group:"Decision page",title:"Previous card",keys:["k","\u2191"],scope:"decision",own:!0},{id:"dp-one",group:"Decision page",title:"One card at a time, or all of them",keys:["o"],scope:"decision",own:!0,icon:"image"},{id:"dp-shot",group:"Decision page",title:"Previous or next screen of this card",keys:["\u2190","\u2192"],scope:"decision",own:!0,slots:["Previous","Next"],icon:"next"},{id:"dp-size",group:"Decision page",title:"Bigger or smaller pictures",keys:["=","-"],scope:"decision",own:!0,slots:["Bigger","Smaller"]},{id:"dp-first",group:"Decision page",title:"First card",keys:["g","Home"],scope:"decision",own:!0},{id:"dp-last",group:"Decision page",title:"Last card",keys:["\u21E7G","End"],scope:"decision",own:!0},{id:"dp-pick",group:"Decision page",title:"Pick an option of this decision",keys:["1\u20269"],scope:"decision",own:!0,fixed:!0},{id:"dp-agree",group:"Decision page",title:"Agree or disagree with this item",keys:["a"],scope:"decision",own:!0},{id:"dp-record",group:"Decision page",title:"Record in this box, or stop",keys:["r"],scope:"decision",own:!0},{id:"dp-note",group:"Decision page",title:"Note on this card",keys:["n"],scope:"decision",own:!0},{id:"dp-notes-all",group:"Decision page",title:"Note fields on every card",keys:["m"],scope:"decision",own:!0},{id:"dp-end-notes",group:"Decision page",title:"Notes for Claude at the end",keys:["\u21E7N"],scope:"decision",own:!0},{id:"dp-flagged",group:"Decision page",title:"Only the cards you changed",keys:["f"],scope:"decision",own:!0},{id:"dp-theme",group:"Decision page",title:"Dark or light",keys:["t"],scope:"decision",own:!0},{id:"dp-panel",group:"Decision page",title:"Show the answer as it will be sent",keys:["p"],scope:"decision",own:!0},{id:"dp-copy",group:"Decision page",title:"Copy the answer",keys:["c"],scope:"decision",own:!0},{id:"dp-submit",group:"Decision page",title:"Send the answer, or replace the one sent",keys:["s","\u2318\u21A9"],scope:"decision",own:!0},{id:"dp-esc",group:"Decision page",title:"Shrink grown pictures, or leave the note you are typing in",keys:["Esc"],scope:"decision",own:!0,field:!0,fixed:!0},{id:"dp-view-step",group:"Decision page",title:"Previous or next picture in the large view",keys:["\u2190","\u2192"],scope:"dialog",own:!0,slots:["Previous","Next"]},{id:"menu-move",group:"Menus and dialogs",title:"Move in a menu",keys:["\u2191","\u2193"],scope:"menu",own:!0,fixed:!0},{id:"menu-pick",group:"Menus and dialogs",title:"Pick",keys:["\u21A9"],scope:"menu",own:!0,fixed:!0},{id:"dlg-tabs",group:"Menus and dialogs",title:"Dialog pages",keys:["[","]"],scope:"dialog",own:!0,slots:["Previous","Next"]},{id:"dlg-fields",group:"Menus and dialogs",title:"Next control",keys:["\u21E5"],scope:"dialog",fixed:!0},{id:"dlg-choice",group:"Menus and dialogs",title:"Change a choice",keys:["\u2190","\u2192"],scope:"dialog",fixed:!0},{id:"tab-back",group:"Tabs",title:"Back to the tab it was opened from",keys:["Esc","\u232B"],scope:"child",own:!0}];var fg="bfb-keys-v1",pg=e=>!!e&&typeof e=="object"&&!Array.isArray(e)&&Object.values(e).every(t=>Array.isArray(t)&&t.every(n=>typeof n=="string")),J0=Te(fg,{},pg),hg="bfb-key-own-v1",mg=e=>Array.isArray(e)&&e.every(t=>!!t&&typeof t.id=="string"&&typeof t.sel=="string"&&typeof t.title=="string"),X0=Te(hg,[],mg),gg=new Map(wt.map(e=>[e.id,[...e.keys]])),ug=new Map(wt.map(e=>[e.id,[...e.keys]])),Z0=new Map(wt.map(e=>[e.id,e])),wo="1\u20269",xo=e=>gg.get(e)??[],Er=e=>ug.get(e)??[],vg=e=>Er(e).join(`
`)!==xo(e).join(`
`);var bg=[];function wg(e){bg.push(e)}var xg=(e,t)=>{let n=Er(e).find(Boolean)??"";return t&&n.endsWith(wo)?n.slice(0,-wo.length)+t:n};function yg(e=document){e.querySelectorAll("[data-key-of]").forEach(t=>{let n=xg(t.dataset.keyOf,Number(t.dataset.keyDigit)||void 0);t.textContent=n,t.hidden=!n})}typeof document<"u"&&wg(()=>yg());function xt(e,t){let n=Er(e.id),r=xo(e.id);for(let a=0;a<n.length;a++){let i=r[a]??r[0]??t;if(n[a].endsWith(wo)){let o=t.slice(-1);if(/[1-9]/.test(o)&&t===n[a].slice(0,-3)+o)return i.slice(0,-3)+o}else if(n[a]&&n[a]===t)return i}return""}var tc={"\u2318":"metaKey","\u21E7":"shiftKey","\u2325":"altKey","\u2303":"ctrlKey"},kg={"\u2191":"ArrowUp","\u2193":"ArrowDown","\u2190":"ArrowLeft","\u2192":"ArrowRight","\u21A9":"Enter","\u232B":"Backspace"},nc=new WeakSet,rc=e=>nc.has(e);function Sg(e){let t={bubbles:!0,cancelable:!0},n=e;for(;n.length>1&&tc[n[0]];)t[tc[n[0]]]=!0,n=n.slice(1);t.key=kg[n]??(/^[A-Z]$/.test(n)&&!t.shiftKey?n.toLowerCase():n),/^[a-z0-9]$/i.test(n)&&(t.code=/\d/.test(n)?`Digit${n}`:`Key${n.toUpperCase()}`);let r=new KeyboardEvent("keydown",t);return nc.add(r),r}function ac(e,t,n){let r=wt.filter(i=>!i.own&&!i.fixed&&vg(i.id)&&n(i)),a=r.map(i=>xt(i,t)).find(Boolean);return!a&&!r.some(i=>xo(i.id).includes(t))?!1:(e.preventDefault(),e.stopImmediatePropagation(),a&&(e.target??document).dispatchEvent(Sg(a)),!0)}function Nt(e,t,n={}){let r=n.hintHtml??(n.hint?w(n.hint):""),a=(n.actions??[]).map(i=>`<button type="button" class="btn" data-size="sm" data-variant="outline"${i.id?` id="${i.id}"`:""}${i.a?` data-a="${i.a}"`:""} title="${w(i.title)}">${i.icon??""}<span>${w(i.label)}</span></button>`).join("");return`<div class="empty" data-state="${e}"${n.inline?" data-inline":' role="status"'}${n.indent!==void 0?` data-indent style="--depth:${n.indent}"`:""}>`+(n.icon?`<span class="empty-ico">${n.icon}</span>`:"")+`<p class="empty-t">${w(t)}</p>`+(r?`<p class="empty-h">${r}</p>`:"")+(a?`<div class="empty-a">${a}</div>`:"")+"</div>"}var ic=Te("bfb-key-use-v1",{},e=>!!e&&typeof e=="object"&&!Array.isArray(e));function Ea(e,t,n){let r=ic.get(),a=r[e]??{};a[t]=(a[t]??0)+1,n&&Object.assign(a,n),r[e]=a,ic.set(r)}var So=new Map;function he(e,t,n){So.set(e,{run:t,when:n})}function zn(e){let t=So.get(e);return!!t&&(!t.when||t.when())}function Kt(e,t){return zn(e)?(So.get(e).run(t),!0):!1}var $g={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Enter:"\u21A9",Backspace:"\u232B",Delete:"\u232B",Escape:"Esc"," ":"Space",Tab:"\u21E5",PageUp:"PgUp",PageDown:"PgDn",Home:"Home",End:"End"},oc={"{":"[","}":"]","~":"`"},Eg=typeof navigator>"u"||/Mac|iPhone|iPad/.test(navigator.platform);function $o(e){let t=Eg?e:{key:e.key,code:e.code,shiftKey:e.shiftKey,altKey:e.altKey,metaKey:e.metaKey||e.ctrlKey,ctrlKey:!1},n=$g[t.key],r=n??t.key,a=t.shiftKey;return n||(oc[r]?(r=oc[r],a=!0):/^[a-z]$/i.test(r)?(/^[A-Z]$/.test(r)&&!t.metaKey&&(a=!0),r=a||t.metaKey?r.toUpperCase():r.toLowerCase()):r.length===1&&(a=!1)),t.altKey&&/^(Key[A-Z]|Digit\d)$/.test(t.code)&&(r=t.code.slice(-1)),(t.metaKey?"\u2318":"")+(t.ctrlKey?"\u2303":"")+(t.altKey?"\u2325":"")+(a?"\u21E7":"")+r}var dc=()=>({scopes:new Set(["any"]),typing:!1,blocked:!1});function cc(e){dc=e}var Mr=()=>wt.filter(e=>e.own),sc=new Set(["\u2191","\u2193","\u2190","\u2192","\u21A9","Space","\u232B","Home","End"]),Mg=e=>wt.some(t=>t.scope==="preview"&&!!xt(t,e)),lc=e=>e.replace(/^[⌘⌃⌥⇧]+/,""),Ma=(e,t,n="")=>{let r=e.scope??"any";return r==="preview"&&t.widget&&sc.has(lc(n))?!1:r!=="any"?t.scopes.has(r):!t.scopes.has("any")||t.widget&&sc.has(lc(n))?!1:!t.scopes.has("preview")||e.over===!0||n&&e.over?.includes(xt(e,n))?!0:!!t.docked&&!!n&&!Mg(n)},ko="",yo=null,Bt=null;function An(e){if(ko=e,yo&&clearTimeout(yo),!e){Bt?.remove(),Bt=null;return}yo=setTimeout(()=>An(""),1600),Bt||(Bt=document.createElement("div"),Bt.className="fe-chord",(document.getElementById("fe")??document.body).appendChild(Bt),nn(Bt));let t=Mr().filter(n=>zn(n.id)&&n.keys.some(r=>r.startsWith(e+" ")));Bt.innerHTML=`<kbd>${w(e)}</kbd><span>then</span>${t.slice(0,8).map(n=>`<span class="fe-chord-o"><kbd>${w(n.keys.find(r=>r.startsWith(e+" ")).slice(e.length+1))}</kbd>${w(n.title)}</span>`).join("")}`}function Lg(e){let t=dc(),n=$o(e),r=document.activeElement;if(Er("palette").includes(n)&&(/^[⌘⌃⌥]/.test(n)||!t.typing)&&!(r?.id==="fe-ed-src"||r?.isContentEditable))return e.preventDefault(),Kt("palette");if(t.blocked||n==="Esc"&&Qi())return An(""),!1;if(ac(e,n,s=>t.scopes.has(s.scope??"any")))return An(""),!0;if(t.typing){An("");let s=Mr().find(l=>l.field&&xt(l,n)&&Ma(l,t,n)&&zn(l.id));return s?(e.preventDefault(),e.stopImmediatePropagation(),Kt(s.id,xt(s,n))&&Ea(s.id,"key"),!0):!1}if(ko){let s=`${ko} ${n}`;An("");let l=Mr().filter(c=>xt(c,s)&&Ma(c,t,s)&&zn(c.id)),d=l.find(c=>(c.scope??"any")!=="any")??l[0];return d&&Kt(d.id,xt(d,s))?(Ea(d.id,"key"),e.preventDefault(),e.stopImmediatePropagation(),!0):!1}let i=Mr().filter(s=>xt(s,n)&&Ma(s,t,n)&&zn(s.id)),o=i.find(s=>(s.scope??"any")!=="any")??i[0];return o?(e.preventDefault(),e.stopImmediatePropagation(),Kt(o.id,xt(o,n))&&Ea(o.id,"key"),!0):Mr().some(s=>Ma(s,t,n+" ")&&zn(s.id)&&s.keys.some(l=>l.startsWith(n+" ")))?(e.preventDefault(),e.stopImmediatePropagation(),An(n),!0):!1}function fc(e){document.addEventListener("keydown",t=>{t.defaultPrevented||rc(t)||e?.(t)||Lg(t)},!0)}var hy=[{id:"all",label:"All",icon:et.apps},{id:"actions",label:"Actions",icon:O.keyboard},{id:"tabs",label:"Tabs",icon:et.tabset},{id:"saved",label:"Saved",icon:et.bm},{id:"recent",label:"Recent",icon:et.recent},{id:"notes",label:"Notes",icon:O.notes},{id:"here",label:"Here",icon:et.folder},{id:"comments",label:"Comments",icon:O.comment},{id:"chats",label:"Chats",icon:O.ai},{id:"settings",label:"Settings",icon:et.gear},{id:"help",label:"Help",icon:et.help}];function hc(e){let t;try{t=JSON.parse(e)}catch{return null}if(!t||typeof t!="object")return null;let n=t;return Array.isArray(n.decisions)||Array.isArray(n.sections)||Array.isArray(n.captures)?n:null}var La=e=>e.noneCode||"z";function Lr(e){let t={picks:{},agree:{},notes:{},endNotes:""};for(let n of e.decisions??[]){let r=n.options.find(a=>a.rec)??n.options[0];r&&(t.picks[n.id]=r.code),n.note&&(t.notes[n.id]=n.note)}for(let n of e.sections??[])t.agree[n.id]=!0,n.note&&(t.notes[n.id]=n.note);return t}function Eo(e,t){let n=Lr(e);if(!t)return n;for(let r of e.decisions??[]){let a=t.picks?.[r.id];a&&(r.options.some(i=>i.code===a)||r.none&&a===La(r))&&(n.picks[r.id]=a)}for(let r of e.sections??[])typeof t.agree?.[r.id]=="boolean"&&(n.agree[r.id]=t.agree[r.id]);for(let[r,a]of Object.entries(t.notes??{}))typeof a=="string"&&(n.picks[r]!==void 0||n.agree[r]!==void 0)&&(n.notes[r]=a);return typeof t.endNotes=="string"&&(n.endNotes=t.endNotes),n}function Ta(e,t,n){let r=Lr(e);if(n in t.picks&&t.picks[n]!==r.picks[n]||n in t.agree&&t.agree[n]!==r.agree[n])return"changed";let i=(t.notes[n]??"").trim();return i&&i!==(r.notes[n]??"").trim()?"noted":null}function Ca(e,t){let n=[...(e.decisions??[]).map(a=>a.id),...(e.sections??[]).map(a=>a.id)],r=n.filter(a=>Ta(e,t,a)).length;return{items:n.length,flagged:r,asDrafted:r===0&&!t.endNotes.trim()}}var Mo=e=>"bfb-dp-answers:"+(e.storageKey||e.title||"untitled");function mc(e,t,n={}){let r={d:{},dnotes:{},screens:{},endnotes:t.endNotes};for(let a of e.decisions??[])t.picks[a.id]&&(r.d[a.id]=t.picks[a.id]),r.dnotes[a.id]=t.notes[a.id]??"";for(let a of e.sections??[])r.screens[a.id]={agree:t.agree[a.id]!==!1,note:t.notes[a.id]??""};return Object.keys(n).length&&(r.captures=n),r}function gc(e,t){let n={picks:{...t.d??{}},agree:{},notes:{},endNotes:t.endnotes??""};for(let r of e.decisions??[])n.notes[r.id]=t.dnotes?.[r.id]??"";for(let r of e.sections??[]){let a=t.screens?.[r.id];n.agree[r.id]=a?.agree!==!1,n.notes[r.id]=a?.note??""}return Eo(e,n)}var pc=(e,t)=>e?`${e} ${t}${e===1?"":"s"}`:"",Tg=e=>[pc(e.takes,"take"),pc(e.files,"file"),e.text?"text":""].filter(Boolean).join(", ");function uc(e,t,n={}){let r=[],a=e.decisions??[];a.length&&r.push(a.map(o=>o.id+(t.picks[o.id]??"?")).join(" "));let i=[];for(let o of a)(t.notes[o.id]??"").trim()&&i.push(`${o.id}: ${t.notes[o.id].trim()}`);for(let o of e.sections??[]){let s=(t.notes[o.id]??"").trim();(t.agree[o.id]===!1||s)&&i.push(`${o.id}: ${t.agree[o.id]===!1?"DISAGREE":"agree"}${s?` (${s})`:""}`)}for(let[o,s]of Object.entries(n))i.push(`${o}: ${Tg(s)}`,...s.text?[`${o} text: ${s.text}`]:[]);return i.length&&r.push("notes (not composed, host down):",...i),t.endNotes.trim()&&r.push("notes:",t.endNotes.trim()),r.join(`
`)}function vc(e,t){let n=Lr(e),r=(e.decisions??[]).map(i=>{let o=t.picks[i.id]??"",s=i.options.find(l=>l.code===o)?.label??(i.none&&o===La(i)?i.noneLabel||"None of these":o);return{id:i.id,code:o,label:s,moved:o!==n.picks[i.id]}}),a=[];for(let i of e.decisions??[])(t.notes[i.id]??"").trim()&&a.push(`${i.id}: ${t.notes[i.id].trim()}`);for(let i of e.sections??[]){let o=(t.notes[i.id]??"").trim();t.agree[i.id]===!1?a.push(`${i.title||i.id}: disagreed${o?`, ${o}`:""}`):o&&a.push(`${i.title||i.id}: ${o}`)}return{picks:r,lines:a}}var bc=e=>e.font?` data-font="${w(e.font)}"`:"",wc=e=>e.querySelectorAll("[data-font]").forEach(t=>{t.style.fontFamily=t.dataset.font});function Nn(e,t,n,r="md"){return`<div class="fe-seg"${e?` id="${e}"`:""}${r==="md"?"":r==="round"?" data-round":` data-size="${r}"`} role="radiogroup" aria-label="${w(n)}" title="${w(n)}">${t.map(a=>`<button type="button" role="radio" class="fe-seg-b${a.label?"":" ico"}" data-v="${w(a.value)}" aria-checked="false" tabindex="-1" title="${w(a.hint??a.label??a.value)}"${a.label?"":` aria-label="${w(a.hint??a.value)}"`}>${a.icon??""}${a.label?`<span>${w(a.label)}</span>`:""}</button>`).join("")}</div>`}function Lo(e,t,n,r,a){return`<div class="fe-sld" id="${e}" data-values="${t.join(",")}" data-unit="${w(n)}"${a?` data-names="${w(a.join("|"))}"`:""} title="${w(r)}">
    <input type="range" min="0" max="${t.length-1}" step="1" aria-label="${w(r)}" title="${w(r)}">
    <output></output>
  </div>`}function za(e,t,n,r="md"){return`<div class="fe-dd" id="${e}"${r==="md"?"":r==="quiet"?" data-quiet":` data-size="${r}"`} data-opts="${w(JSON.stringify(t))}">
    <button type="button" class="fe-dd-btn" aria-haspopup="listbox" aria-expanded="false" title="${w(n)}"><span class="fe-dd-cur"></span>${Ld}</button>
  </div>`}function xc(e){return`<input type="checkbox" role="switch" class="fe-switch${e.small?" sm":""}${e.cls?" "+e.cls:""}"${e.id?` id="${e.id}"`:""} title="${w(e.title)}" aria-label="${w(e.label??e.title)}"${e.checked?" checked":""}${e.attrs?" "+e.attrs:""}>`}var On=e=>e.dispatchEvent(new Event("change",{bubbles:!0}));function Cg(e){let t=[...e.querySelectorAll(".fe-seg-b")],n="",r=()=>t.forEach(a=>{let i=a.dataset.v===n;a.classList.toggle("on",i),a.setAttribute("aria-checked",String(i)),a.tabIndex=i||!n&&a===t[0]?0:-1});Object.defineProperty(e,"value",{get:()=>n,set:a=>{n=String(a),r()}}),t.forEach(a=>a.addEventListener("click",()=>{n!==a.dataset.v&&(n=a.dataset.v,r(),On(e))})),ha(e,".fe-seg-b",{axis:"both",onMove:a=>a.click()}),r()}function Ag(e){let t=e.dataset.values.split(",").map(Number),n=e.dataset.unit??"",r=e.dataset.names?.split("|"),a=e.querySelector("input"),i=e.querySelector("output"),o=()=>{let s=t[Number(a.value)];i.textContent=r?.[Number(a.value)]??`${s}${n}`,r&&a.setAttribute("aria-valuetext",i.textContent),e.style.setProperty("--pct",`${Number(a.value)/(t.length-1)*100}%`)};Object.defineProperty(e,"value",{get:()=>String(t[Number(a.value)]),set:s=>{let l=Number(s),d=0;t.forEach((c,h)=>{Math.abs(c-l)<Math.abs(t[d]-l)&&(d=h)}),a.value=String(d),o()}}),a.addEventListener("input",()=>{o(),e.dispatchEvent(new Event("input",{bubbles:!0}))}),a.addEventListener("change",s=>{s.stopPropagation(),On(e)}),o()}var yt=null,Aa=null;function zg(e){let t=e.querySelector(".fe-dd-btn"),n=e.querySelector(".fe-dd-cur"),r=JSON.parse(e.dataset.opts||"[]"),a="",i=()=>{e.dataset.value=a;let l=r.find(d=>d.value===a);n.innerHTML=l?`${l.icon??""}<span${bc(l)}>${w(l.label??l.value)}</span>`:a?`<span>${w(a)}</span>`:'<span class="fe-dd-none">None</span>',wc(n)};Object.defineProperty(e,"value",{get:()=>a,set:l=>{a=String(l),i()}}),e.setOptions=l=>{r=l,e.dataset.opts=JSON.stringify(l),i()};let o=null;function s(){Aa?.(),yt=document.createElement("div"),yt.className="fe-dd-list";let l=y=>`<div role="option" class="row fe-dd-opt${y.value===a?" on":""}" data-v="${w(y.value)}" aria-selected="${y.value===a}">${y.icon??""}<span class="fe-dd-l"${bc(y)}>${w(y.label??y.value)}</span>${y.hint?`<span class="fe-dd-h">${w(y.hint)}</span>`:""}</div>`,d=[...new Set(r.map(y=>y.group??""))];yt.innerHTML=d.map(y=>{let S=r.filter(x=>(x.group??"")===y).map(l).join("");return y?`<div role="group" aria-label="${w(y)}"><div class="fe-dd-g" aria-hidden="true">${w(y)}</div>${S}</div>`:S}).join(""),wc(yt),yt.style.minWidth=`${t.getBoundingClientRect().width}px`;let c=He(yt,{kind:"popover",anchor:t,align:"end",role:"listbox",group:"menu",onClose:()=>{o=null,yt=null,Aa=null}});if(!c.open)return;let h=[...yt.querySelectorAll(".fe-dd-opt")],f=Math.max(0,h.findIndex(y=>y.dataset.v===a)),u=()=>{h.forEach((y,S)=>y.classList.toggle("kb",S===f)),h[f]?.scrollIntoView({block:"nearest"})};u();let g=y=>{let S=y!==a;a=y,i(),c.close("pick"),t.focus(),S&&On(e)};yt.addEventListener("click",y=>{let S=y.target.closest(".fe-dd-opt");S&&g(S.dataset.v)}),yt.addEventListener("mousemove",y=>{let S=y.target.closest(".fe-dd-opt");S&&(f=h.indexOf(S),u())});let p="",v=0;o=y=>{if(y.key==="ArrowDown"||y.key==="ArrowUp")f=(f+(y.key==="ArrowDown"?1:-1)+h.length)%h.length,u();else if(y.key==="Home"||y.key==="End")f=y.key==="Home"?0:h.length-1,u();else if(y.key==="Enter"||y.key===" "&&!(p&&Date.now()-v<700))h[f]&&g(h[f].dataset.v);else if(y.key==="Tab"){c.close("blur");return}else if(y.key.length===1&&!y.metaKey&&!y.ctrlKey){p=Date.now()-v>700?y.key.toLowerCase():p+y.key.toLowerCase(),v=Date.now();let S=h.findIndex(x=>(x.querySelector(".fe-dd-l")?.textContent??"").toLowerCase().startsWith(p));S>=0&&(f=S,u())}else return;y.preventDefault(),y.stopPropagation()},Aa=()=>c.close("api")}t.addEventListener("click",()=>{t.getAttribute("aria-expanded")==="true"?Aa?.():s()}),t.addEventListener("keydown",l=>{o?o(l):(l.key==="ArrowDown"||l.key==="ArrowUp")&&(l.preventDefault(),s())}),i()}function Og(e){let t=e.querySelector(".fe-chipin-in"),n=[],r=()=>{e.dataset.value=n.join(", "),e.querySelectorAll(".chip").forEach(i=>i.remove()),t.insertAdjacentHTML("beforebegin",n.map((i,o)=>`<span class="chip" data-fill data-mono><span>${w(i)}</span><button type="button" class="btn" data-icon data-size="xs" data-tone="danger" data-i="${o}" title="Remove ${w(i)}" aria-label="Remove ${w(i)}">${O.close}</button></span>`).join(""))},a=()=>{let i=t.value.split(e.hasAttribute("data-spaces")?/,/:/[,\s]+/).map(o=>o.trim()).filter(Boolean);t.value="",i.length&&(n=[...n,...i.filter(o=>!n.includes(o))],r(),On(e))};Object.defineProperty(e,"value",{get:()=>n.join(", "),set:i=>{n=String(i).split(",").map(o=>o.trim()).filter(Boolean),r()}}),t.addEventListener("keydown",i=>{i.key==="Enter"||i.key===","?(i.preventDefault(),a()):i.key==="Backspace"&&!t.value&&n.length&&(n.pop(),r(),On(e))}),t.addEventListener("blur",a),t.addEventListener("change",i=>i.stopPropagation()),e.addEventListener("click",i=>{let o=i.target.closest(".chip button");o?(n.splice(Number(o.dataset.i),1),r(),On(e),t.focus()):i.target===e&&t.focus()})}function rn(e=document){e.querySelectorAll(".fe-seg:not([data-up])").forEach(t=>{t.dataset.up="1",Cg(t)}),e.querySelectorAll(".fe-sld:not([data-up])").forEach(t=>{t.dataset.up="1",Ag(t)}),e.querySelectorAll(".fe-dd:not([data-up])").forEach(t=>{t.dataset.up="1",zg(t)}),e.querySelectorAll(".fe-chipin:not([data-up])").forEach(t=>{t.dataset.up="1",Og(t)})}var Ht='<span class="fe-grip" title="Drag for more room" aria-hidden="true"></span>',yc=e=>{let n=e?.closest?.(".fe-grip")?.previousElementSibling;return n instanceof HTMLTextAreaElement?n:null};function kc(e){e.addEventListener("pointerdown",t=>{let n=yc(t.target);if(!n||t.button)return;t.preventDefault();let r=t.target,a=t.clientY,i=n.offsetHeight;r.setPointerCapture(t.pointerId);let o=l=>{n.style.minHeight=`${Math.max(32,Math.min(i+l.clientY-a,innerHeight*.7))}px`},s=()=>{r.removeEventListener("pointermove",o),r.removeEventListener("pointerup",s),r.removeEventListener("pointercancel",s)};r.addEventListener("pointermove",o),r.addEventListener("pointerup",s),r.addEventListener("pointercancel",s)}),e.addEventListener("dblclick",t=>{let n=yc(t.target);n&&(n.style.minHeight="")})}function Sc(e,t){e.dataset.docview=t;let n=e.querySelector(":scope > .fe-md-fm");if(!n)return;let r=document.createElement("details");r.className="fe-fm-fold",r.innerHTML=`<summary class="sect" data-level="group">${bt}File details</summary>`,r.open=!!n.querySelector(".fe-md-fm-warn"),e.append(r),r.append(n)}var Oa=(e,t)=>e.addEventListener("keydown",n=>{n.isComposing||t(n)});var Ng=32;function $c(e,t){let n=t.slice(0,e.length).toLowerCase()===e.toLowerCase()?t.slice(e.length):"";return/^[.):]\s+\S/.test(n)?n.replace(/^[.):]\s+/,""):t}function Hn(e){let t=/^(.{2,}?)(?::\s+|;\s+|\s+[-–—]\s+|\.\s+(?=\S)|,\s+)(\S.*)$/s.exec(e);return t&&t[1].length<=Ng?{key:t[1],rest:t[2]}:{key:e,rest:""}}function Ec(e,t){let{key:n,rest:r}=Hn(e.label);return`<kbd class="fe-dp-num">${w(e.num)}</kbd>
    <p class="fe-dv-choice-tx"><b>${w(n)}</b>${r?` <span>${w(r)}</span>`:""}</p>
    ${e.rec?'<span class="badge fe-dp-rec" data-size="sm" data-tone="quiet">Recommended</span>':""}
    <span class="fe-dv-choice-file">${w(t)}</span>`}function Mc(e){let t=e.querySelector(".fe-dv-clamp-in .fe-md > :first-child")?.textContent??"";return{id:e.dataset.id??"",title:e.querySelector(".fe-dp-q")?.textContent?.trim()??"",sub:t.replace(/\s+/g," ").trim()}}function Lc(e,t,n){let r=[...n.querySelectorAll('input[type="radio"]')],a=()=>{let l=r.find(d=>d.checked)?.value;e.querySelectorAll("[data-pick]").forEach(d=>d.setAttribute("aria-checked",String(d.dataset.pick===l)))};e.addEventListener("click",l=>{let d=l.target.closest("[data-pick]");d&&(r.find(c=>c.value===d.dataset.pick)?.click(),a())}),n.addEventListener("change",a),a();let i=n.querySelector("textarea[data-note]");if(!i)return;let o=document.createElement("label");o.className="fe-dv-view-note",o.innerHTML=`<textarea class="tb" rows="1" placeholder="A note for Claude" aria-label="Note on this question"></textarea>${Ht}`,t.append(o);let s=o.querySelector("textarea");s.value=i.value,Oa(s,l=>{l.key!=="Escape"&&l.stopPropagation()}),s.addEventListener("input",()=>{i.value=s.value,s.value.trim()&&n.querySelector(".fe-dp-note")?.removeAttribute("hidden"),i.dispatchEvent(new Event("input",{bubbles:!0}))}),i.addEventListener("input",()=>{document.activeElement!==s&&(s.value=i.value)})}var Tc='<div class="fe-pane-rz"></div>';function Cc(e,t){let n=t.at==="right",r=i=>{i?e.style.setProperty("--pane-w",`${Math.round(Math.max(t.min,i))}px`):e.style.removeProperty("--pane-w")};r(t.width.get());let a=e.querySelector(".fe-pane-rz");a.toggleAttribute("data-left",n),Sn(a,{axis:"x",dir:n?-1:1,label:t.label,size:()=>({w:e.getBoundingClientRect().width,h:0}),apply:i=>r(Math.min(i,e.parentElement.clientWidth*(n?.6:.5))),commit:()=>t.width.set(e.style.getPropertyValue("--pane-w")?Math.round(e.getBoundingClientRect().width):0),reset:()=>r(0)})}var an=(e,t,n=t+"s")=>`${e.toLocaleString()} ${e===1?t:n}`;function Ac(e,t,n,r=new Blob([e]).size){let a=t.toLowerCase(),i=e?e.split(`
`).length-(e.endsWith(`
`)?1:0):0,o=(e.match(/\S+/g)||[]).length,s=[{key:"size",label:"Size",value:Qe(r)},{key:"lines",label:"Lines",value:an(i,"line")}];if((nr(a)||a==="txt")&&s.push({key:"words",label:"Words",value:an(o,"word")}),nr(a)){let l=!1,d=0;for(let c of e.split(`
`))/^\s*(```|~~~)/.test(c)?l=!l:!l&&/^#{1,6}\s/.test(c)&&d++;s.push({key:"headings",label:"Headings",value:an(d,"heading")})}if(a==="csv"||a==="tsv"){let l=go(e,a==="tsv"?"	":",").filter(c=>c.some(h=>h.trim())),d=l.reduce((c,h)=>Math.max(c,h.length),0);s.push({key:"rows",label:"Rows",value:an(Math.max(0,l.length-1),"row")},{key:"cols",label:"Columns",value:an(d,"column")})}if(a==="json"||a==="jsonc")try{let l=JSON.parse(e);Array.isArray(l)?s.push({key:"items",label:"Items",value:an(l.length,"item")}):l&&typeof l=="object"&&s.push({key:"keys",label:"Keys",value:an(Object.keys(l).length,"top-level key")})}catch{}return{kind:_l(a),path:n,items:s}}function zc(e){let t=n=>e.items.find(r=>r.key===n)?.value;return[e.kind,t("size"),t("lines")].filter(Boolean).join(" \xB7 ")}var Hg={fit:!0,zoom:1,rot:0,flip:!1};function Co(e,t,n){return n%180===0?{w:e,h:t}:{w:t,h:e}}function Dg(e,t,n,r,a){let i=Co(e,t,n);return!i.w||!i.h?1:Math.min(1,Math.max(r-32,1)/i.w,Math.max(a-32,1)/i.h)}var Oc=1.25,Nc=e=>Math.min(16,Math.max(.05,e));function Pg(e,t=!1){let n=t?e*16:e;return Math.exp(-Math.max(-30,Math.min(30,n))*.01)}function Ig(e){return`translate(-50%,-50%) scaleX(${e.flip?-1:1}) rotate(${e.rot}deg)`}var Wt=(e,t,n)=>`<button class="btn" data-icon data-img="${e}" title="${w(n)}" aria-label="${w(n)}">${t}</button>`,To='<span class="bar-sep" aria-hidden="true"></span>';function Na(e,t){let n=`
      ${Wt("in",O.zoomIn,"Zoom in")}
      ${Wt("out",O.zoomOut,"Zoom out")}
      ${Wt("fit",O.fit,"Fit the picture in the panel")}
      ${Wt("actual",O.actualSize,"Show at 100%")}
      ${t.bar?'<span class="fe-ql-dim" title="Zoom"></span>':""}
      ${To}
      ${Wt("rotate",O.rotate,"Turn a quarter clockwise")}
      ${Wt("flip",O.flip,"Mirror left to right")}
      ${To}
      ${Wt("copy",O.copyImage,"Copy the picture as shown")}`,r=t.openMore?Hc('data-img="open"','data-img="open-more"'):Wt("open",O.external,"Open in the default app");e.innerHTML=`${t.bar?"":`<div class="bar fe-ql-imgbar" role="toolbar" aria-label="Image tools">${n}${To}${r}</div>`}
    <div class="fe-ql-imgstage"><div class="fe-ql-imgsizer"><img class="fe-ql-img" src="${w(t.href)}" alt="${w(t.name)}" draggable="false"></div></div>
    ${t.bar?"":'<div class="fe-ql-dim"></div>'}`;let a=document.createElement("span");a.className="fe-ql-imgbar",a.setAttribute("role","toolbar"),a.setAttribute("aria-label","Image tools"),a.innerHTML=n,t.bar?.replaceChildren(a);let i=t.bar?a:e.querySelector(".fe-ql-imgbar"),o=e.querySelector(".fe-ql-imgstage"),s=e.querySelector(".fe-ql-imgsizer"),l=e.querySelector("img.fe-ql-img"),d=(t.bar?a:e).querySelector(".fe-ql-dim"),c={...t.start?.view??Hg},h=()=>({w:l.naturalWidth,h:l.naturalHeight}),f=()=>c.fit?Dg(h().w,h().h,c.rot,o.clientWidth,o.clientHeight):c.zoom,u=()=>{let x=h();if(!x.w)return;let k=f(),E=Co(x.w*k,x.h*k,c.rot);s.style.width=`${E.w}px`,s.style.height=`${E.h}px`,l.style.width=`${x.w*k}px`,l.style.height=`${x.h*k}px`,l.style.transform=Ig(c),d.textContent=`${t.bar?"":`${x.w} \xD7 ${x.h} \xB7 `}${Math.round(k*100)}%`,e.dataset.zoom=String(Math.round(k*100)),e.dataset.rot=String(c.rot),e.dataset.flip=c.flip?"1":"0",o.classList.toggle("can-pan",o.scrollWidth>o.clientWidth||o.scrollHeight>o.clientHeight)},g=()=>{u(),h().w&&t.onSize?.(`${h().w} \xD7 ${h().h}`),t.start&&(o.scrollLeft=t.start.left,o.scrollTop=t.start.top)};l.complete?g():l.addEventListener("load",g,{once:!0}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{c.fit&&u()}).observe(o);let p=(x,k,E)=>{let M=s.getBoundingClientRect(),A=M.width?(k-M.left)/M.width:.5,T=M.height?(E-M.top)/M.height:.5;c=x,u();let N=s.getBoundingClientRect();o.scrollLeft+=N.left+A*N.width-k,o.scrollTop+=N.top+T*N.height-E},v=()=>{let x=o.getBoundingClientRect();return[x.left+x.width/2,x.top+x.height/2]},y=async()=>{try{let x=await new Promise(j=>chrome.runtime.sendMessage({type:"bfb-fetch-image",url:new URL(t.href,location.href).href},ne=>j(ne??{ok:!1,error:"no reply"})));if(!x.ok||!x.base64)throw new Error(x.error||"could not read the image");let k=Uint8Array.from(atob(x.base64),j=>j.charCodeAt(0)),E=URL.createObjectURL(new Blob([k],{type:x.type||"image/png"})),M=new Image;await new Promise((j,ne)=>{M.onload=j,M.onerror=()=>ne(new Error("cannot decode the image")),M.src=E});let A={w:M.naturalWidth,h:M.naturalHeight},T=Co(A.w,A.h,c.rot),N=document.createElement("canvas");N.width=T.w,N.height=T.h;let P=N.getContext("2d");P.translate(T.w/2,T.h/2),P.scale(c.flip?-1:1,1),P.rotate(c.rot*Math.PI/180),P.drawImage(M,-A.w/2,-A.h/2),URL.revokeObjectURL(E);let q=await new Promise(j=>N.toBlob(j,"image/png"));if(!q)throw new Error("could not encode the image");await navigator.clipboard.write([new ClipboardItem({"image/png":q})]),or(i.querySelector('[data-img="copy"]'))}catch(x){t.notify(Ce(x,"Copying the image"))}},S=x=>{if(x==="in"||x==="out"){p({...c,zoom:Nc(f()*(x==="in"?Oc:1/Oc)),fit:!1},...v());return}else if(x==="fit")c={...c,fit:!0};else if(x==="actual"){p({...c,zoom:1,fit:!1},...v());return}else if(x==="rotate")c={...c,rot:(c.rot+90)%360};else if(x==="flip")c={...c,flip:!c.flip};else if(x==="copy"){y();return}else if(x==="open"){t.openNative(t.path).then(k=>{k||t.notify("Open in app needs the native host: run native/install.sh")});return}u()};return i.addEventListener("click",x=>{let k=x.target.closest("[data-img]");k?.dataset.img==="open-more"?t.openMore?.(k):k&&S(k.dataset.img)}),o.addEventListener("wheel",x=>{(x.ctrlKey||x.metaKey)&&(x.preventDefault(),p({...c,zoom:Nc(f()*Pg(x.deltaY,x.deltaMode===1)),fit:!1},x.clientX,x.clientY))},{passive:!1}),o.addEventListener("pointerdown",x=>{if(x.button!==0||!o.classList.contains("can-pan"))return;let k=x.clientX,E=x.clientY;o.setPointerCapture(x.pointerId),o.classList.add("panning");let M=T=>{o.scrollLeft-=T.clientX-k,o.scrollTop-=T.clientY-E,k=T.clientX,E=T.clientY},A=()=>{o.classList.remove("panning"),o.removeEventListener("pointermove",M),o.removeEventListener("pointerup",A),o.removeEventListener("pointercancel",A)};o.addEventListener("pointermove",M),o.addEventListener("pointerup",A),o.addEventListener("pointercancel",A)}),o.addEventListener("dblclick",x=>{if(!c.fit){c={...c,fit:!0},u();return}p({...c,fit:!1,zoom:f()<1?1:2},x.clientX,x.clientY)}),{state:()=>({view:{...c},left:o.scrollLeft,top:o.scrollTop})}}var Ha=Symbol.for("yaml.alias"),Da=Symbol.for("yaml.document"),tt=Symbol.for("yaml.map"),Ao=Symbol.for("yaml.pair"),We=Symbol.for("yaml.scalar"),Dt=Symbol.for("yaml.seq"),qe=Symbol.for("yaml.node.type"),nt=e=>!!e&&typeof e=="object"&&e[qe]===Ha,kt=e=>!!e&&typeof e=="object"&&e[qe]===Da,rt=e=>!!e&&typeof e=="object"&&e[qe]===tt,ae=e=>!!e&&typeof e=="object"&&e[qe]===Ao,ee=e=>!!e&&typeof e=="object"&&e[qe]===We,at=e=>!!e&&typeof e=="object"&&e[qe]===Dt;function le(e){if(e&&typeof e=="object")switch(e[qe]){case tt:case Dt:return!0}return!1}function ie(e){if(e&&typeof e=="object")switch(e[qe]){case Ha:case tt:case We:case Dt:return!0}return!1}var Dc=e=>(ee(e)||le(e))&&!!e.anchor;var _e=Symbol("break visit"),Pc=Symbol("skip children"),St=Symbol("remove node");function it(e,t){let n=Ic(t);kt(e)?Dn(null,e.contents,n,Object.freeze([e]))===St&&(e.contents=null):Dn(null,e,n,Object.freeze([]))}it.BREAK=_e;it.SKIP=Pc;it.REMOVE=St;function Dn(e,t,n,r){let a=qc(e,t,n,r);if(ie(a)||ae(a))return jc(e,r,a),Dn(e,a,n,r);if(typeof a!="symbol"){if(le(t)){r=Object.freeze(r.concat(t));for(let i=0;i<t.items.length;++i){let o=Dn(i,t.items[i],n,r);if(typeof o=="number")i=o-1;else{if(o===_e)return _e;o===St&&(t.items.splice(i,1),i-=1)}}}else if(ae(t)){r=Object.freeze(r.concat(t));let i=Dn("key",t.key,n,r);if(i===_e)return _e;i===St&&(t.key=null);let o=Dn("value",t.value,n,r);if(o===_e)return _e;o===St&&(t.value=null)}}return a}async function Pa(e,t){let n=Ic(t);kt(e)?await Pn(null,e.contents,n,Object.freeze([e]))===St&&(e.contents=null):await Pn(null,e,n,Object.freeze([]))}Pa.BREAK=_e;Pa.SKIP=Pc;Pa.REMOVE=St;async function Pn(e,t,n,r){let a=await qc(e,t,n,r);if(ie(a)||ae(a))return jc(e,r,a),Pn(e,a,n,r);if(typeof a!="symbol"){if(le(t)){r=Object.freeze(r.concat(t));for(let i=0;i<t.items.length;++i){let o=await Pn(i,t.items[i],n,r);if(typeof o=="number")i=o-1;else{if(o===_e)return _e;o===St&&(t.items.splice(i,1),i-=1)}}}else if(ae(t)){r=Object.freeze(r.concat(t));let i=await Pn("key",t.key,n,r);if(i===_e)return _e;i===St&&(t.key=null);let o=await Pn("value",t.value,n,r);if(o===_e)return _e;o===St&&(t.value=null)}}return a}function Ic(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function qc(e,t,n,r){if(typeof n=="function")return n(e,t,r);if(rt(t))return n.Map?.(e,t,r);if(at(t))return n.Seq?.(e,t,r);if(ae(t))return n.Pair?.(e,t,r);if(ee(t))return n.Scalar?.(e,t,r);if(nt(t))return n.Alias?.(e,t,r)}function jc(e,t,n){let r=t[t.length-1];if(le(r))r.items[e]=n;else if(ae(r))e==="key"?r.key=n:r.value=n;else if(kt(r))r.contents=n;else{let a=nt(r)?"alias":"scalar";throw new Error(`Cannot replace node with ${a} parent`)}}var qg={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},jg=e=>e.replace(/[!,[\]{}]/g,t=>qg[t]),$t=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let r=t.trim().split(/[ \t]+/),a=r.shift();switch(a){case"%TAG":{if(r.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),r.length<2))return!1;let[i,o]=r;return this.tags[i]=o,!0}case"%YAML":{if(this.yaml.explicit=!0,r.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[i]=r;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let o=/^\d+\.\d+$/.test(i);return n(6,`Unsupported YAML version ${i}`,o),!1}}default:return n(0,`Unknown directive ${a}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let o=t.slice(2,-1);return o==="!"||o==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),o)}let[,r,a]=t.match(/^(.*!)([^!]*)$/s);a||n(`The ${t} tag has no suffix`);let i=this.tags[r];if(i)try{return i+decodeURIComponent(a)}catch(o){return n(String(o)),null}return r==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,r]of Object.entries(this.tags))if(t.startsWith(r))return n+jg(t.substring(r.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],r=Object.entries(this.tags),a;if(t&&r.length>0&&ie(t.contents)){let i={};it(t.contents,(o,s)=>{ie(s)&&s.tag&&(i[s.tag]=!0)}),a=Object.keys(i)}else a=[];for(let[i,o]of r)i==="!!"&&o==="tag:yaml.org,2002:"||(!t||a.some(s=>s.startsWith(o)))&&n.push(`%TAG ${i} ${o}`);return n.join(`
`)}};$t.defaultYaml={explicit:!1,version:"1.2"};$t.defaultTags={"!!":"tag:yaml.org,2002:"};function Ia(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function zo(e){let t=new Set;return it(e,{Value(n,r){r.anchor&&t.add(r.anchor)}}),t}function Oo(e,t){for(let n=1;;++n){let r=`${e}${n}`;if(!t.has(r))return r}}function Rc(e,t){let n=[],r=new Map,a=null;return{onAnchor:i=>{n.push(i),a||(a=zo(e));let o=Oo(t,a);return a.add(o),o},setAnchors:()=>{for(let i of n){let o=r.get(i);if(typeof o=="object"&&o.anchor&&(ee(o.node)||le(o.node)))o.node.anchor=o.anchor;else{let s=new Error("Failed to resolve repeated object (this should not happen)");throw s.source=i,s}}},sourceObjects:r}}function Vt(e,t,n,r){if(r&&typeof r=="object")if(Array.isArray(r))for(let a=0,i=r.length;a<i;++a){let o=r[a],s=Vt(e,r,String(a),o);s===void 0?delete r[a]:s!==o&&(r[a]=s)}else if(r instanceof Map)for(let a of Array.from(r.keys())){let i=r.get(a),o=Vt(e,r,a,i);o===void 0?r.delete(a):o!==i&&r.set(a,o)}else if(r instanceof Set)for(let a of Array.from(r)){let i=Vt(e,r,a,a);i===void 0?r.delete(a):i!==a&&(r.delete(a),r.add(i))}else for(let[a,i]of Object.entries(r)){let o=Vt(e,r,a,i);o===void 0?delete r[a]:o!==i&&(r[a]=o)}return e.call(t,n,r)}function Me(e,t,n){if(Array.isArray(e))return e.map((r,a)=>Me(r,String(a),n));if(e&&typeof e.toJSON=="function"){if(!n||!Dc(e))return e.toJSON(t,n);let r={aliasCount:0,count:1,res:void 0};n.anchors.set(e,r),n.onCreate=i=>{r.res=i,delete n.onCreate};let a=e.toJSON(t,n);return n.onCreate&&n.onCreate(a),a}return typeof e=="bigint"&&!n?.keep?Number(e):e}var Ut=class{constructor(t){Object.defineProperty(this,qe,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:r,onAnchor:a,reviver:i}={}){if(!kt(t))throw new TypeError("A document argument is required");let o={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},s=Me(this,"",o);if(typeof a=="function")for(let{count:l,res:d}of o.anchors.values())a(d,l);return typeof i=="function"?Vt(i,{"":s},"",s):s}};var Pt=class extends Ut{constructor(t){super(Ha),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t){let n;return it(t,{Node:(r,a)=>{if(a===this)return it.BREAK;a.anchor===this.source&&(n=a)}}),n}toJSON(t,n){if(!n)return{source:this.source};let{anchors:r,doc:a,maxAliasCount:i}=n,o=this.resolve(a);if(!o){let l=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(l)}let s=r.get(o);if(s||(Me(o,null,n),s=r.get(o)),!s||s.res===void 0){let l="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(l)}if(i>=0&&(s.count+=1,s.aliasCount===0&&(s.aliasCount=qa(a,o,r)),s.count*s.aliasCount>i)){let l="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(l)}return s.res}toString(t,n,r){let a=`*${this.source}`;if(t){if(Ia(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(t.implicitKey)return`${a} `}return a}};function qa(e,t,n){if(nt(t)){let r=t.resolve(e),a=n&&r&&n.get(r);return a?a.count*a.aliasCount:0}else if(le(t)){let r=0;for(let a of t.items){let i=qa(e,a,n);i>r&&(r=i)}return r}else if(ae(t)){let r=qa(e,t.key,n),a=qa(e,t.value,n);return Math.max(r,a)}return 1}var ja=e=>!e||typeof e!="function"&&typeof e!="object",K=class extends Ut{constructor(t){super(We),this.value=t}toJSON(t,n){return n?.keep?this.value:Me(this.value,t,n)}toString(){return String(this.value)}};K.BLOCK_FOLDED="BLOCK_FOLDED";K.BLOCK_LITERAL="BLOCK_LITERAL";K.PLAIN="PLAIN";K.QUOTE_DOUBLE="QUOTE_DOUBLE";K.QUOTE_SINGLE="QUOTE_SINGLE";var Rg="tag:yaml.org,2002:";function _g(e,t,n){if(t){let r=n.filter(i=>i.tag===t),a=r.find(i=>!i.format)??r[0];if(!a)throw new Error(`Tag ${t} not found`);return a}return n.find(r=>r.identify?.(e)&&!r.format)}function It(e,t,n){if(kt(e)&&(e=e.contents),ie(e))return e;if(ae(e)){let h=n.schema[tt].createNode?.(n.schema,null,n);return h.items.push(e),h}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:a,onTagObj:i,schema:o,sourceObjects:s}=n,l;if(r&&e&&typeof e=="object"){if(l=s.get(e),l)return l.anchor||(l.anchor=a(e)),new Pt(l.anchor);l={anchor:null,node:null},s.set(e,l)}t?.startsWith("!!")&&(t=Rg+t.slice(2));let d=_g(e,t,o.tags);if(!d){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let h=new K(e);return l&&(l.node=h),h}d=e instanceof Map?o[tt]:Symbol.iterator in Object(e)?o[Dt]:o[tt]}i&&(i(d),delete n.onTagObj);let c=d?.createNode?d.createNode(n.schema,e,n):typeof d?.nodeClass?.from=="function"?d.nodeClass.from(n.schema,e,n):new K(e);return t?c.tag=t:d.default||(c.tag=d.tag),l&&(l.node=c),c}function Tr(e,t,n){let r=n;for(let a=t.length-1;a>=0;--a){let i=t[a];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let o=[];o[i]=r,r=o}else r=new Map([[i,r]])}return It(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var qn=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,In=class extends Ut{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(r=>ie(r)||ae(r)?r.clone(t):r),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(qn(t))this.add(n);else{let[r,...a]=t,i=this.get(r,!0);if(le(i))i.addIn(a,n);else if(i===void 0&&this.schema)this.set(r,Tr(this.schema,a,n));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${a}`)}}deleteIn(t){let[n,...r]=t;if(r.length===0)return this.delete(n);let a=this.get(n,!0);if(le(a))return a.deleteIn(r);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}getIn(t,n){let[r,...a]=t,i=this.get(r,!0);return a.length===0?!n&&ee(i)?i.value:i:le(i)?i.getIn(a,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!ae(n))return!1;let r=n.value;return r==null||t&&ee(r)&&r.value==null&&!r.commentBefore&&!r.comment&&!r.tag})}hasIn(t){let[n,...r]=t;if(r.length===0)return this.has(n);let a=this.get(n,!0);return le(a)?a.hasIn(r):!1}setIn(t,n){let[r,...a]=t;if(a.length===0)this.set(r,n);else{let i=this.get(r,!0);if(le(i))i.setIn(a,n);else if(i===void 0&&this.schema)this.set(r,Tr(this.schema,a,n));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${a}`)}}};var _c=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function Je(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Et=(e,t,n)=>e.endsWith(`
`)?Je(n,t):n.includes(`
`)?`
`+Je(n,t):(e.endsWith(" ")?"":" ")+n;var No="flow",Ra="block",Cr="quoted";function Ar(e,t,n="flow",{indentAtStart:r,lineWidth:a=80,minContentWidth:i=20,onFold:o,onOverflow:s}={}){if(!a||a<0)return e;a<i&&(i=0);let l=Math.max(1+i,1+a-t.length);if(e.length<=l)return e;let d=[],c={},h=a-t.length;typeof r=="number"&&(r>a-Math.max(2,i)?d.push(0):h=a-r);let f,u,g=!1,p=-1,v=-1,y=-1;n===Ra&&(p=Fc(e,p,t.length),p!==-1&&(h=p+l));for(let x;x=e[p+=1];){if(n===Cr&&x==="\\"){switch(v=p,e[p+1]){case"x":p+=3;break;case"u":p+=5;break;case"U":p+=9;break;default:p+=1}y=p}if(x===`
`)n===Ra&&(p=Fc(e,p,t.length)),h=p+t.length+l,f=void 0;else{if(x===" "&&u&&u!==" "&&u!==`
`&&u!=="	"){let k=e[p+1];k&&k!==" "&&k!==`
`&&k!=="	"&&(f=p)}if(p>=h)if(f)d.push(f),h=f+l,f=void 0;else if(n===Cr){for(;u===" "||u==="	";)u=x,x=e[p+=1],g=!0;let k=p>y+1?p-2:v-1;if(c[k])return e;d.push(k),c[k]=!0,h=k+l,f=void 0}else g=!0}u=x}if(g&&s&&s(),d.length===0)return e;o&&o();let S=e.slice(0,d[0]);for(let x=0;x<d.length;++x){let k=d[x],E=d[x+1]||e.length;k===0?S=`
${t}${e.slice(0,E)}`:(n===Cr&&c[k]&&(S+=`${e[k]}\\`),S+=`
${t}${e.slice(k+1,E)}`)}return S}function Fc(e,t,n){let r=t,a=t+1,i=e[a];for(;i===" "||i==="	";)if(t<a+n)i=e[++t];else{do i=e[++t];while(i&&i!==`
`);r=t,a=t+1,i=e[a]}return r}var Fa=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Ba=e=>/^(%|---|\.\.\.)/m.test(e);function Fg(e,t,n){if(!t||t<0)return!1;let r=t-n,a=e.length;if(a<=r)return!1;for(let i=0,o=0;i<a;++i)if(e[i]===`
`){if(i-o>r)return!0;if(o=i+1,a-o<=r)return!1}return!0}function zr(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:r}=t,a=t.options.doubleQuotedMinMultiLineLength,i=t.indent||(Ba(e)?"  ":""),o="",s=0;for(let l=0,d=n[l];d;d=n[++l])if(d===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(o+=n.slice(s,l)+"\\ ",l+=1,s=l,d="\\"),d==="\\")switch(n[l+1]){case"u":{o+=n.slice(s,l);let c=n.substr(l+2,4);switch(c){case"0000":o+="\\0";break;case"0007":o+="\\a";break;case"000b":o+="\\v";break;case"001b":o+="\\e";break;case"0085":o+="\\N";break;case"00a0":o+="\\_";break;case"2028":o+="\\L";break;case"2029":o+="\\P";break;default:c.substr(0,2)==="00"?o+="\\x"+c.substr(2):o+=n.substr(l,6)}l+=5,s=l+1}break;case"n":if(r||n[l+2]==='"'||n.length<a)l+=1;else{for(o+=n.slice(s,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)o+=`
`,l+=2;o+=i,n[l+2]===" "&&(o+="\\"),l+=1,s=l+1}break;default:l+=1}return o=s?o+n.slice(s):n,r?o:Ar(o,i,Cr,Fa(t,!1))}function Ho(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return zr(e,t);let n=t.indent||(Ba(e)?"  ":""),r="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?r:Ar(r,n,No,Fa(t,!1))}function jn(e,t){let{singleQuote:n}=t.options,r;if(n===!1)r=zr;else{let a=e.includes('"'),i=e.includes("'");a&&!i?r=Ho:i&&!a?r=zr:r=n?Ho:zr}return r(e,t)}var Do;try{Do=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{Do=/\n+(?!\n|$)/g}function _a({comment:e,type:t,value:n},r,a,i){let{blockQuote:o,commentString:s,lineWidth:l}=r.options;if(!o||/\n[\t ]+$/.test(n)||/^\s*$/.test(n))return jn(n,r);let d=r.indent||(r.forceBlockIndent||Ba(n)?"  ":""),c=o==="literal"?!0:o==="folded"||t===K.BLOCK_FOLDED?!1:t===K.BLOCK_LITERAL?!0:!Fg(n,l,d.length);if(!n)return c?`|
`:`>
`;let h,f;for(f=n.length;f>0;--f){let E=n[f-1];if(E!==`
`&&E!=="	"&&E!==" ")break}let u=n.substring(f),g=u.indexOf(`
`);g===-1?h="-":n===u||g!==u.length-1?(h="+",i&&i()):h="",u&&(n=n.slice(0,-u.length),u[u.length-1]===`
`&&(u=u.slice(0,-1)),u=u.replace(Do,`$&${d}`));let p=!1,v,y=-1;for(v=0;v<n.length;++v){let E=n[v];if(E===" ")p=!0;else if(E===`
`)y=v;else break}let S=n.substring(0,y<v?y+1:v);S&&(n=n.substring(S.length),S=S.replace(/\n+/g,`$&${d}`));let k=(p?d?"2":"1":"")+h;if(e&&(k+=" "+s(e.replace(/ ?[\r\n]+/g," ")),a&&a()),!c){let E=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${d}`),M=!1,A=Fa(r,!0);o!=="folded"&&t!==K.BLOCK_FOLDED&&(A.onOverflow=()=>{M=!0});let T=Ar(`${S}${E}${u}`,d,Ra,A);if(!M)return`>${k}
${d}${T}`}return n=n.replace(/\n+/g,`$&${d}`),`|${k}
${d}${S}${n}${u}`}function Bg(e,t,n,r){let{type:a,value:i}=e,{actualString:o,implicitKey:s,indent:l,indentStep:d,inFlow:c}=t;if(s&&i.includes(`
`)||c&&/[[\]{},]/.test(i))return jn(i,t);if(!i||/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return s||c||!i.includes(`
`)?jn(i,t):_a(e,t,n,r);if(!s&&!c&&a!==K.PLAIN&&i.includes(`
`))return _a(e,t,n,r);if(Ba(i)){if(l==="")return t.forceBlockIndent=!0,_a(e,t,n,r);if(s&&l===d)return jn(i,t)}let h=i.replace(/\n+/g,`$&
${l}`);if(o){let f=p=>p.default&&p.tag!=="tag:yaml.org,2002:str"&&p.test?.test(h),{compat:u,tags:g}=t.doc.schema;if(g.some(f)||u?.some(f))return jn(i,t)}return s?h:Ar(h,l,No,Fa(t,!1))}function on(e,t,n,r){let{implicitKey:a,inFlow:i}=t,o=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:s}=e;s!==K.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=K.QUOTE_DOUBLE);let l=c=>{switch(c){case K.BLOCK_FOLDED:case K.BLOCK_LITERAL:return a||i?jn(o.value,t):_a(o,t,n,r);case K.QUOTE_DOUBLE:return zr(o.value,t);case K.QUOTE_SINGLE:return Ho(o.value,t);case K.PLAIN:return Bg(o,t,n,r);default:return null}},d=l(s);if(d===null){let{defaultKeyType:c,defaultStringType:h}=t.options,f=a&&c||h;if(d=l(f),d===null)throw new Error(`Unsupported default string type ${f}`)}return d}function Ka(e,t){let n=Object.assign({blockQuote:!0,commentString:_c,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),r;switch(n.collectionStyle){case"block":r=!1;break;case"flow":r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:r,options:n}}function Kg(e,t){if(t.tag){let a=e.filter(i=>i.tag===t.tag);if(a.length>0)return a.find(i=>i.format===t.format)??a[0]}let n,r;if(ee(t)){r=t.value;let a=e.filter(i=>i.identify?.(r));if(a.length>1){let i=a.filter(o=>o.test);i.length>0&&(a=i)}n=a.find(i=>i.format===t.format)??a.find(i=>!i.format)}else r=t,n=e.find(a=>a.nodeClass&&r instanceof a.nodeClass);if(!n){let a=r?.constructor?.name??typeof r;throw new Error(`Tag not resolved for ${a} value`)}return n}function Wg(e,t,{anchors:n,doc:r}){if(!r.directives)return"";let a=[],i=(ee(e)||le(e))&&e.anchor;i&&Ia(i)&&(n.add(i),a.push(`&${i}`));let o=e.tag?e.tag:t.default?null:t.tag;return o&&a.push(r.directives.tagString(o)),a.join(" ")}function qt(e,t,n,r){if(ae(e))return e.toString(t,n,r);if(nt(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let a,i=ie(e)?e:t.doc.createNode(e,{onTagObj:l=>a=l});a||(a=Kg(t.doc.schema.tags,i));let o=Wg(i,a,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let s=typeof a.stringify=="function"?a.stringify(i,t,n,r):ee(i)?on(i,t,n,r):i.toString(t,n,r);return o?ee(i)||s[0]==="{"||s[0]==="["?`${o} ${s}`:`${o}
${t.indent}${s}`:s}function Bc({key:e,value:t},n,r,a){let{allNullValues:i,doc:o,indent:s,indentStep:l,options:{commentString:d,indentSeq:c,simpleKeys:h}}=n,f=ie(e)&&e.comment||null;if(h){if(f)throw new Error("With simple keys, key nodes cannot have comments");if(le(e)||!ie(e)&&typeof e=="object"){let A="With simple keys, collection cannot be used as a key value";throw new Error(A)}}let u=!h&&(!e||f&&t==null&&!n.inFlow||le(e)||(ee(e)?e.type===K.BLOCK_FOLDED||e.type===K.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!u&&(h||!i),indent:s+l});let g=!1,p=!1,v=qt(e,n,()=>g=!0,()=>p=!0);if(!u&&!n.inFlow&&v.length>1024){if(h)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");u=!0}if(n.inFlow){if(i||t==null)return g&&r&&r(),v===""?"?":u?`? ${v}`:v}else if(i&&!h||t==null&&u)return v=`? ${v}`,f&&!g?v+=Et(v,n.indent,d(f)):p&&a&&a(),v;g&&(f=null),u?(f&&(v+=Et(v,n.indent,d(f))),v=`? ${v}
${s}:`):(v=`${v}:`,f&&(v+=Et(v,n.indent,d(f))));let y,S,x;ie(t)?(y=!!t.spaceBefore,S=t.commentBefore,x=t.comment):(y=!1,S=null,x=null,t&&typeof t=="object"&&(t=o.createNode(t))),n.implicitKey=!1,!u&&!f&&ee(t)&&(n.indentAtStart=v.length+1),p=!1,!c&&l.length>=2&&!n.inFlow&&!u&&at(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let k=!1,E=qt(t,n,()=>k=!0,()=>p=!0),M=" ";if(f||y||S){if(M=y?`
`:"",S){let A=d(S);M+=`
${Je(A,n.indent)}`}E===""&&!n.inFlow?M===`
`&&(M=`

`):M+=`
${n.indent}`}else if(!u&&le(t)){let A=E[0],T=E.indexOf(`
`),N=T!==-1,P=n.inFlow??t.flow??t.items.length===0;if(N||!P){let q=!1;if(N&&(A==="&"||A==="!")){let j=E.indexOf(" ");A==="&"&&j!==-1&&j<T&&E[j+1]==="!"&&(j=E.indexOf(" ",j+1)),(j===-1||T<j)&&(q=!0)}q||(M=`
${n.indent}`)}}else(E===""||E[0]===`
`)&&(M="");return v+=M+E,n.inFlow?k&&r&&r():x&&!k?v+=Et(v,n.indent,d(x)):p&&a&&a(),v}function Po(e,t){(e==="debug"||e==="warn")&&(typeof process<"u"&&process.emitWarning?process.emitWarning(t):console.warn(t))}var Wa="<<",ot={identify:e=>e===Wa||typeof e=="symbol"&&e.description===Wa,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new K(Symbol(Wa)),{addToJSMap:qo}),stringify:()=>Wa},Kc=(e,t)=>(ot.identify(t)||ee(t)&&(!t.type||t.type===K.PLAIN)&&ot.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===ot.tag&&n.default);function qo(e,t,n){if(n=e&&nt(n)?n.resolve(e.doc):n,at(n))for(let r of n.items)Io(e,t,r);else if(Array.isArray(n))for(let r of n)Io(e,t,r);else Io(e,t,n)}function Io(e,t,n){let r=e&&nt(n)?n.resolve(e.doc):n;if(!rt(r))throw new Error("Merge sources must be maps or map aliases");let a=r.toJSON(null,e,Map);for(let[i,o]of a)t instanceof Map?t.has(i)||t.set(i,o):t instanceof Set?t.add(i):Object.prototype.hasOwnProperty.call(t,i)||Object.defineProperty(t,i,{value:o,writable:!0,enumerable:!0,configurable:!0});return t}function Va(e,t,{key:n,value:r}){if(ie(n)&&n.addToJSMap)n.addToJSMap(e,t,r);else if(Kc(e,n))qo(e,t,r);else{let a=Me(n,"",e);if(t instanceof Map)t.set(a,Me(r,a,e));else if(t instanceof Set)t.add(a);else{let i=Vg(n,a,e),o=Me(r,i,e);i in t?Object.defineProperty(t,i,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[i]=o}}return t}function Vg(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(ie(e)&&n?.doc){let r=Ka(n.doc,{});r.anchors=new Set;for(let i of n.anchors.keys())r.anchors.add(i.anchor);r.inFlow=!0,r.inStringifyKey=!0;let a=e.toString(r);if(!n.mapKeyWarned){let i=JSON.stringify(a);i.length>40&&(i=i.substring(0,36)+'..."'),Po(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return a}return JSON.stringify(t)}function Rn(e,t,n){let r=It(e,void 0,n),a=It(t,void 0,n);return new we(r,a)}var we=class e{constructor(t,n=null){Object.defineProperty(this,qe,{value:Ao}),this.key=t,this.value=n}clone(t){let{key:n,value:r}=this;return ie(n)&&(n=n.clone(t)),ie(r)&&(r=r.clone(t)),new e(n,r)}toJSON(t,n){let r=n?.mapAsMap?new Map:{};return Va(n,r,this)}toString(t,n,r){return t?.doc?Bc(this,t,n,r):JSON.stringify(this)}};function Ga(e,t,n){return(t.inFlow??e.flow?Gg:Ug)(e,t,n)}function Ug({comment:e,items:t},n,{blockItemPrefix:r,flowChars:a,itemIndent:i,onChompKeep:o,onComment:s}){let{indent:l,options:{commentString:d}}=n,c=Object.assign({},n,{indent:i,type:null}),h=!1,f=[];for(let g=0;g<t.length;++g){let p=t[g],v=null;if(ie(p))!h&&p.spaceBefore&&f.push(""),Ua(n,f,p.commentBefore,h),p.comment&&(v=p.comment);else if(ae(p)){let S=ie(p.key)?p.key:null;S&&(!h&&S.spaceBefore&&f.push(""),Ua(n,f,S.commentBefore,h))}h=!1;let y=qt(p,c,()=>v=null,()=>h=!0);v&&(y+=Et(y,i,d(v))),h&&v&&(h=!1),f.push(r+y)}let u;if(f.length===0)u=a.start+a.end;else{u=f[0];for(let g=1;g<f.length;++g){let p=f[g];u+=p?`
${l}${p}`:`
`}}return e?(u+=`
`+Je(d(e),l),s&&s()):h&&o&&o(),u}function Gg({items:e},t,{flowChars:n,itemIndent:r}){let{indent:a,indentStep:i,flowCollectionPadding:o,options:{commentString:s}}=t;r+=i;let l=Object.assign({},t,{indent:r,inFlow:!0,type:null}),d=!1,c=0,h=[];for(let g=0;g<e.length;++g){let p=e[g],v=null;if(ie(p))p.spaceBefore&&h.push(""),Ua(t,h,p.commentBefore,!1),p.comment&&(v=p.comment);else if(ae(p)){let S=ie(p.key)?p.key:null;S&&(S.spaceBefore&&h.push(""),Ua(t,h,S.commentBefore,!1),S.comment&&(d=!0));let x=ie(p.value)?p.value:null;x?(x.comment&&(v=x.comment),x.commentBefore&&(d=!0)):p.value==null&&S?.comment&&(v=S.comment)}v&&(d=!0);let y=qt(p,l,()=>v=null);g<e.length-1&&(y+=","),v&&(y+=Et(y,r,s(v))),!d&&(h.length>c||y.includes(`
`))&&(d=!0),h.push(y),c=h.length}let{start:f,end:u}=n;if(h.length===0)return f+u;if(!d){let g=h.reduce((p,v)=>p+v.length+2,2);d=t.options.lineWidth>0&&g>t.options.lineWidth}if(d){let g=f;for(let p of h)g+=p?`
${i}${a}${p}`:`
`;return`${g}
${a}${u}`}else return`${f}${o}${h.join(" ")}${o}${u}`}function Ua({indent:e,options:{commentString:t}},n,r,a){if(r&&a&&(r=r.replace(/^\n+/,"")),r){let i=Je(t(r),e);n.push(i.trimStart())}}function Gt(e,t){let n=ee(t)?t.value:t;for(let r of e)if(ae(r)&&(r.key===t||r.key===n||ee(r.key)&&r.key.value===n))return r}var Se=class extends In{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(tt,t),this.items=[]}static from(t,n,r){let{keepUndefined:a,replacer:i}=r,o=new this(t),s=(l,d)=>{if(typeof i=="function")d=i.call(n,l,d);else if(Array.isArray(i)&&!i.includes(l))return;(d!==void 0||a)&&o.items.push(Rn(l,d,r))};if(n instanceof Map)for(let[l,d]of n)s(l,d);else if(n&&typeof n=="object")for(let l of Object.keys(n))s(l,n[l]);return typeof t.sortMapEntries=="function"&&o.items.sort(t.sortMapEntries),o}add(t,n){let r;ae(t)?r=t:!t||typeof t!="object"||!("key"in t)?r=new we(t,t?.value):r=new we(t.key,t.value);let a=Gt(this.items,r.key),i=this.schema?.sortMapEntries;if(a){if(!n)throw new Error(`Key ${r.key} already set`);ee(a.value)&&ja(r.value)?a.value.value=r.value:a.value=r.value}else if(i){let o=this.items.findIndex(s=>i(r,s)<0);o===-1?this.items.push(r):this.items.splice(o,0,r)}else this.items.push(r)}delete(t){let n=Gt(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let a=Gt(this.items,t)?.value;return(!n&&ee(a)?a.value:a)??void 0}has(t){return!!Gt(this.items,t)}set(t,n){this.add(new we(t,n),!0)}toJSON(t,n,r){let a=r?new r:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(a);for(let i of this.items)Va(n,a,i);return a}toString(t,n,r){if(!t)return JSON.stringify(this);for(let a of this.items)if(!ae(a))throw new Error(`Map items must all be pairs; found ${JSON.stringify(a)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),Ga(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:r,onComment:n})}};var st={collection:"map",default:!0,nodeClass:Se,tag:"tag:yaml.org,2002:map",resolve(e,t){return rt(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>Se.from(e,t,n)};var De=class extends In{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(Dt,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=Ya(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let r=Ya(t);if(typeof r!="number")return;let a=this.items[r];return!n&&ee(a)?a.value:a}has(t){let n=Ya(t);return typeof n=="number"&&n<this.items.length}set(t,n){let r=Ya(t);if(typeof r!="number")throw new Error(`Expected a valid index, not ${t}.`);let a=this.items[r];ee(a)&&ja(n)?a.value=n:this.items[r]=n}toJSON(t,n){let r=[];n?.onCreate&&n.onCreate(r);let a=0;for(let i of this.items)r.push(Me(i,String(a++),n));return r}toString(t,n,r){return t?Ga(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:r,onComment:n}):JSON.stringify(this)}static from(t,n,r){let{replacer:a}=r,i=new this(t);if(n&&Symbol.iterator in Object(n)){let o=0;for(let s of n){if(typeof a=="function"){let l=n instanceof Set?s:String(o++);s=a.call(n,l,s)}i.items.push(It(s,void 0,r))}}return i}};function Ya(e){let t=ee(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var lt={collection:"seq",default:!0,nodeClass:De,tag:"tag:yaml.org,2002:seq",resolve(e,t){return at(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>De.from(e,t,n)};var Yt={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,r){return t=Object.assign({actualString:!0},t),on(e,t,n,r)}};var sn={identify:e=>e==null,createNode:()=>new K(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new K(null),stringify:({source:e},t)=>typeof e=="string"&&sn.test.test(e)?e:t.options.nullStr};var Or={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new K(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&Or.test.test(e)){let r=e[0]==="t"||e[0]==="T";if(t===r)return e}return t?n.options.trueStr:n.options.falseStr}};function Pe({format:e,minFractionDigits:t,tag:n,value:r}){if(typeof r=="bigint")return String(r);let a=typeof r=="number"?r:Number(r);if(!isFinite(a))return isNaN(a)?".nan":a<0?"-.inf":".inf";let i=JSON.stringify(r);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^\d/.test(i)){let o=i.indexOf(".");o<0&&(o=i.length,i+=".");let s=t-(i.length-o-1);for(;s-- >0;)i+="0"}return i}var Ja={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Pe},Xa={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Pe(e)}},Za={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new K(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:Pe};var Qa=e=>typeof e=="bigint"||Number.isInteger(e),jo=(e,t,n,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(t),n);function Wc(e,t,n){let{value:r}=e;return Qa(r)&&r>=0?n+r.toString(t):Pe(e)}var ei={identify:e=>Qa(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>jo(e,2,8,n),stringify:e=>Wc(e,8,"0o")},ti={identify:Qa,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>jo(e,0,10,n),stringify:Pe},ni={identify:e=>Qa(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>jo(e,2,16,n),stringify:e=>Wc(e,16,"0x")};var Vc=[st,lt,Yt,sn,Or,ei,ti,ni,Ja,Xa,Za];function Uc(e){return typeof e=="bigint"||Number.isInteger(e)}var ri=({value:e})=>JSON.stringify(e),Yg=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:ri},{identify:e=>e==null,createNode:()=>new K(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:ri},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:ri},{identify:Uc,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>Uc(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:ri}],Jg={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},Gc=[st,lt].concat(Yg,Jg);var Nr={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof Buffer=="function")return Buffer.from(e,"base64");if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),r=new Uint8Array(n.length);for(let a=0;a<n.length;++a)r[a]=n.charCodeAt(a);return r}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},r,a,i){let o=n,s;if(typeof Buffer=="function")s=o instanceof Buffer?o.toString("base64"):Buffer.from(o.buffer).toString("base64");else if(typeof btoa=="function"){let l="";for(let d=0;d<o.length;++d)l+=String.fromCharCode(o[d]);s=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t||(t=K.BLOCK_LITERAL),t!==K.QUOTE_DOUBLE){let l=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),d=Math.ceil(s.length/l),c=new Array(d);for(let h=0,f=0;h<d;++h,f+=l)c[h]=s.substr(f,l);s=c.join(t===K.BLOCK_LITERAL?`
`:" ")}return on({comment:e,type:t,value:s},r,a,i)}};function Ro(e,t){if(at(e))for(let n=0;n<e.items.length;++n){let r=e.items[n];if(!ae(r)){if(rt(r)){r.items.length>1&&t("Each pair must have its own sequence indicator");let a=r.items[0]||new we(new K(null));if(r.commentBefore&&(a.key.commentBefore=a.key.commentBefore?`${r.commentBefore}
${a.key.commentBefore}`:r.commentBefore),r.comment){let i=a.value??a.key;i.comment=i.comment?`${r.comment}
${i.comment}`:r.comment}r=a}e.items[n]=ae(r)?r:new we(r)}}else t("Expected a sequence for this tag");return e}function _o(e,t,n){let{replacer:r}=n,a=new De(e);a.tag="tag:yaml.org,2002:pairs";let i=0;if(t&&Symbol.iterator in Object(t))for(let o of t){typeof r=="function"&&(o=r.call(t,String(i++),o));let s,l;if(Array.isArray(o))if(o.length===2)s=o[0],l=o[1];else throw new TypeError(`Expected [key, value] tuple: ${o}`);else if(o&&o instanceof Object){let d=Object.keys(o);if(d.length===1)s=d[0],l=o[s];else throw new TypeError(`Expected tuple with one key, not ${d.length} keys`)}else s=o;a.items.push(Rn(s,l,n))}return a}var Hr={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Ro,createNode:_o};var _n=class e extends De{constructor(){super(),this.add=Se.prototype.add.bind(this),this.delete=Se.prototype.delete.bind(this),this.get=Se.prototype.get.bind(this),this.has=Se.prototype.has.bind(this),this.set=Se.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let r=new Map;n?.onCreate&&n.onCreate(r);for(let a of this.items){let i,o;if(ae(a)?(i=Me(a.key,"",n),o=Me(a.value,i,n)):i=Me(a,"",n),r.has(i))throw new Error("Ordered maps must not include duplicate keys");r.set(i,o)}return r}static from(t,n,r){let a=_o(t,n,r),i=new this;return i.items=a.items,i}};_n.tag="tag:yaml.org,2002:omap";var Dr={collection:"seq",identify:e=>e instanceof Map,nodeClass:_n,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=Ro(e,t),r=[];for(let{key:a}of n.items)ee(a)&&(r.includes(a.value)?t(`Ordered maps must not include duplicate keys: ${a.value}`):r.push(a.value));return Object.assign(new _n,n)},createNode:(e,t,n)=>_n.from(e,t,n)};function Yc({value:e,source:t},n){return t&&(e?Fo:Bo).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var Fo={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new K(!0),stringify:Yc},Bo={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new K(!1),stringify:Yc};var Jc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Pe},Xc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Pe(e)}},Zc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new K(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let r=e.substring(n+1).replace(/_/g,"");r[r.length-1]==="0"&&(t.minFractionDigits=r.length)}return t},stringify:Pe};var Pr=e=>typeof e=="bigint"||Number.isInteger(e);function ai(e,t,n,{intAsBigInt:r}){let a=e[0];if((a==="-"||a==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),r){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let o=BigInt(e);return a==="-"?BigInt(-1)*o:o}let i=parseInt(e,n);return a==="-"?-1*i:i}function Ko(e,t,n){let{value:r}=e;if(Pr(r)){let a=r.toString(t);return r<0?"-"+n+a.substr(1):n+a}return Pe(e)}var Qc={identify:Pr,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>ai(e,2,2,n),stringify:e=>Ko(e,2,"0b")},ef={identify:Pr,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>ai(e,1,8,n),stringify:e=>Ko(e,8,"0")},tf={identify:Pr,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>ai(e,0,10,n),stringify:Pe},nf={identify:Pr,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>ai(e,2,16,n),stringify:e=>Ko(e,16,"0x")};var Fn=class e extends Se{constructor(t){super(t),this.tag=e.tag}add(t){let n;ae(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new we(t.key,null):n=new we(t,null),Gt(this.items,n.key)||this.items.push(n)}get(t,n){let r=Gt(this.items,t);return!n&&ae(r)?ee(r.key)?r.key.value:r.key:r}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let r=Gt(this.items,t);r&&!n?this.items.splice(this.items.indexOf(r),1):!r&&n&&this.items.push(new we(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,r){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,r);throw new Error("Set items must all have null values")}static from(t,n,r){let{replacer:a}=r,i=new this(t);if(n&&Symbol.iterator in Object(n))for(let o of n)typeof a=="function"&&(o=a.call(n,o,o)),i.items.push(Rn(o,null,r));return i}};Fn.tag="tag:yaml.org,2002:set";var Ir={collection:"map",identify:e=>e instanceof Set,nodeClass:Fn,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>Fn.from(e,t,n),resolve(e,t){if(rt(e)){if(e.hasAllNullValues(!0))return Object.assign(new Fn,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function Wo(e,t){let n=e[0],r=n==="-"||n==="+"?e.substring(1):e,a=o=>t?BigInt(o):Number(o),i=r.replace(/_/g,"").split(":").reduce((o,s)=>o*a(60)+a(s),a(0));return n==="-"?a(-1)*i:i}function rf(e){let{value:t}=e,n=o=>o;if(typeof t=="bigint")n=o=>BigInt(o);else if(isNaN(t)||!isFinite(t))return Pe(e);let r="";t<0&&(r="-",t*=n(-1));let a=n(60),i=[t%a];return t<60?i.unshift(0):(t=(t-i[0])/a,i.unshift(t%a),t>=60&&(t=(t-i[0])/a,i.unshift(t))),r+i.map(o=>String(o).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var ii={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>Wo(e,n),stringify:rf},oi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>Wo(e,!1),stringify:rf},Bn={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(Bn.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,r,a,i,o,s]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,d=Date.UTC(n,r-1,a,i||0,o||0,s||0,l),c=t[8];if(c&&c!=="Z"){let h=Wo(c,!1);Math.abs(h)<30&&(h*=60),d-=6e4*h}return new Date(d)},stringify:({value:e})=>e.toISOString().replace(/(T00:00:00)?\.000Z$/,"")};var Vo=[st,lt,Yt,sn,Fo,Bo,Qc,ef,tf,nf,Jc,Xc,Zc,Nr,ot,Dr,Hr,Ir,ii,oi,Bn];var af=new Map([["core",Vc],["failsafe",[st,lt,Yt]],["json",Gc],["yaml11",Vo],["yaml-1.1",Vo]]),of={binary:Nr,bool:Or,float:Za,floatExp:Xa,floatNaN:Ja,floatTime:oi,int:ti,intHex:ni,intOct:ei,intTime:ii,map:st,merge:ot,null:sn,omap:Dr,pairs:Hr,seq:lt,set:Ir,timestamp:Bn},sf={"tag:yaml.org,2002:binary":Nr,"tag:yaml.org,2002:merge":ot,"tag:yaml.org,2002:omap":Dr,"tag:yaml.org,2002:pairs":Hr,"tag:yaml.org,2002:set":Ir,"tag:yaml.org,2002:timestamp":Bn};function si(e,t,n){let r=af.get(t);if(r&&!e)return n&&!r.includes(ot)?r.concat(ot):r.slice();let a=r;if(!a)if(Array.isArray(e))a=[];else{let i=Array.from(af.keys()).filter(o=>o!=="yaml11").map(o=>JSON.stringify(o)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)a=a.concat(i);else typeof e=="function"&&(a=e(a.slice()));return n&&(a=a.concat(ot)),a.reduce((i,o)=>{let s=typeof o=="string"?of[o]:o;if(!s){let l=JSON.stringify(o),d=Object.keys(of).map(c=>JSON.stringify(c)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${d}`)}return i.includes(s)||i.push(s),i},[])}var Xg=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,qr=class e{constructor({compat:t,customTags:n,merge:r,resolveKnownTags:a,schema:i,sortMapEntries:o,toStringDefaults:s}){this.compat=Array.isArray(t)?si(t,"compat"):t?si(null,t):null,this.name=typeof i=="string"&&i||"core",this.knownTags=a?sf:{},this.tags=si(n,this.name,r),this.toStringOptions=s??null,Object.defineProperty(this,tt,{value:st}),Object.defineProperty(this,We,{value:Yt}),Object.defineProperty(this,Dt,{value:lt}),this.sortMapEntries=typeof o=="function"?o:o===!0?Xg:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function lf(e,t){let n=[],r=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),r=!0):e.directives.docStart&&(r=!0)}r&&n.push("---");let a=Ka(e,t),{commentString:i}=a.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=i(e.commentBefore);n.unshift(Je(l,""))}let o=!1,s=null;if(e.contents){if(ie(e.contents)){if(e.contents.spaceBefore&&r&&n.push(""),e.contents.commentBefore){let c=i(e.contents.commentBefore);n.push(Je(c,""))}a.forceBlockIndent=!!e.comment,s=e.contents.comment}let l=s?void 0:()=>o=!0,d=qt(e.contents,a,()=>s=null,l);s&&(d+=Et(d,"",i(s))),(d[0]==="|"||d[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${d}`:n.push(d)}else n.push(qt(e.contents,a));if(e.directives?.docEnd)if(e.comment){let l=i(e.comment);l.includes(`
`)?(n.push("..."),n.push(Je(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&o&&(l=l.replace(/^\n+/,"")),l&&((!o||s)&&n[n.length-1]!==""&&n.push(""),n.push(Je(i(l),"")))}return n.join(`
`)+`
`}var Jt=class e{constructor(t,n,r){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,qe,{value:Da});let a=null;typeof n=="function"||Array.isArray(n)?a=n:r===void 0&&n&&(r=n,n=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},r);this.options=i;let{version:o}=i;r?._directives?(this.directives=r._directives.atDocument(),this.directives.yaml.explicit&&(o=this.directives.yaml.version)):this.directives=new $t({version:o}),this.setSchema(o,r),this.contents=t===void 0?null:this.createNode(t,a,r)}clone(){let t=Object.create(e.prototype,{[qe]:{value:Da}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=ie(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){Kn(this.contents)&&this.contents.add(t)}addIn(t,n){Kn(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let r=zo(this);t.anchor=!n||r.has(n)?Oo(n||"a",r):n}return new Pt(t.anchor)}createNode(t,n,r){let a;if(typeof n=="function")t=n.call({"":t},"",t),a=n;else if(Array.isArray(n)){let v=S=>typeof S=="number"||S instanceof String||S instanceof Number,y=n.filter(v).map(String);y.length>0&&(n=n.concat(y)),a=n}else r===void 0&&n&&(r=n,n=void 0);let{aliasDuplicateObjects:i,anchorPrefix:o,flow:s,keepUndefined:l,onTagObj:d,tag:c}=r??{},{onAnchor:h,setAnchors:f,sourceObjects:u}=Rc(this,o||"a"),g={aliasDuplicateObjects:i??!0,keepUndefined:l??!1,onAnchor:h,onTagObj:d,replacer:a,schema:this.schema,sourceObjects:u},p=It(t,c,g);return s&&le(p)&&(p.flow=!0),f(),p}createPair(t,n,r={}){let a=this.createNode(t,null,r),i=this.createNode(n,null,r);return new we(a,i)}delete(t){return Kn(this.contents)?this.contents.delete(t):!1}deleteIn(t){return qn(t)?this.contents==null?!1:(this.contents=null,!0):Kn(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return le(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return qn(t)?!n&&ee(this.contents)?this.contents.value:this.contents:le(this.contents)?this.contents.getIn(t,n):void 0}has(t){return le(this.contents)?this.contents.has(t):!1}hasIn(t){return qn(t)?this.contents!==void 0:le(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=Tr(this.schema,[t],n):Kn(this.contents)&&this.contents.set(t,n)}setIn(t,n){qn(t)?this.contents=n:this.contents==null?this.contents=Tr(this.schema,Array.from(t),n):Kn(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let r;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new $t({version:"1.1"}),r={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new $t({version:t}),r={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,r=null;break;default:{let a=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${a}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(r)this.schema=new qr(Object.assign(r,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:r,maxAliasCount:a,onAnchor:i,reviver:o}={}){let s={anchors:new Map,doc:this,keep:!t,mapAsMap:r===!0,mapKeyWarned:!1,maxAliasCount:typeof a=="number"?a:100},l=Me(this.contents,n??"",s);if(typeof i=="function")for(let{count:d,res:c}of s.anchors.values())i(c,d);return typeof o=="function"?Vt(o,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return lf(this,t)}};function Kn(e){if(le(e))return!0;throw new Error("Expected a YAML collection as document contents")}var jr=class extends Error{constructor(t,n,r,a){super(),this.name=t,this.code=r,this.message=a,this.pos=n}},Mt=class extends jr{constructor(t,n,r){super("YAMLParseError",t,n,r)}},Rr=class extends jr{constructor(t,n,r){super("YAMLWarning",t,n,r)}},Uo=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(s=>t.linePos(s));let{line:r,col:a}=n.linePos[0];n.message+=` at line ${r}, column ${a}`;let i=a-1,o=e.substring(t.lineStarts[r-1],t.lineStarts[r]).replace(/[\n\r]+$/,"");if(i>=60&&o.length>80){let s=Math.min(i-39,o.length-79);o="\u2026"+o.substring(s),i-=s-1}if(o.length>80&&(o=o.substring(0,79)+"\u2026"),r>1&&/^ *$/.test(o.substring(0,i))){let s=e.substring(t.lineStarts[r-2],t.lineStarts[r-1]);s.length>80&&(s=s.substring(0,79)+`\u2026
`),o=s+o}if(/[^ ]/.test(o)){let s=1,l=n.linePos[1];l&&l.line===r&&l.col>a&&(s=Math.max(1,Math.min(l.col-a,80-i)));let d=" ".repeat(i)+"^".repeat(s);n.message+=`:

${o}
${d}
`}};function Lt(e,{flow:t,indicator:n,next:r,offset:a,onError:i,parentIndent:o,startOnNewline:s}){let l=!1,d=s,c=s,h="",f="",u=!1,g=!1,p=null,v=null,y=null,S=null,x=null,k=null,E=null;for(let T of e)switch(g&&(T.type!=="space"&&T.type!=="newline"&&T.type!=="comma"&&i(T.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g=!1),p&&(d&&T.type!=="comment"&&T.type!=="newline"&&i(p,"TAB_AS_INDENT","Tabs are not allowed as indentation"),p=null),T.type){case"space":!t&&(n!=="doc-start"||r?.type!=="flow-collection")&&T.source.includes("	")&&(p=T),c=!0;break;case"comment":{c||i(T,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let N=T.source.substring(1)||" ";h?h+=f+N:h=N,f="",d=!1;break}case"newline":d?h?h+=T.source:l=!0:f+=T.source,d=!0,u=!0,(v||y)&&(S=T),c=!0;break;case"anchor":v&&i(T,"MULTIPLE_ANCHORS","A node can have at most one anchor"),T.source.endsWith(":")&&i(T.offset+T.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),v=T,E===null&&(E=T.offset),d=!1,c=!1,g=!0;break;case"tag":{y&&i(T,"MULTIPLE_TAGS","A node can have at most one tag"),y=T,E===null&&(E=T.offset),d=!1,c=!1,g=!0;break}case n:(v||y)&&i(T,"BAD_PROP_ORDER",`Anchors and tags must be after the ${T.source} indicator`),k&&i(T,"UNEXPECTED_TOKEN",`Unexpected ${T.source} in ${t??"collection"}`),k=T,d=n==="seq-item-ind"||n==="explicit-key-ind",c=!1;break;case"comma":if(t){x&&i(T,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),x=T,d=!1,c=!1;break}default:i(T,"UNEXPECTED_TOKEN",`Unexpected ${T.type} token`),d=!1,c=!1}let M=e[e.length-1],A=M?M.offset+M.source.length:a;return g&&r&&r.type!=="space"&&r.type!=="newline"&&r.type!=="comma"&&(r.type!=="scalar"||r.source!=="")&&i(r.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),p&&(d&&p.indent<=o||r?.type==="block-map"||r?.type==="block-seq")&&i(p,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:x,found:k,spaceBefore:l,comment:h,hasNewline:u,anchor:v,tag:y,newlineAfterProp:S,end:A,start:E??A}}function Xt(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(Xt(t.key)||Xt(t.value))return!0}return!1;default:return!0}}function _r(e,t,n){if(t?.type==="flow-collection"){let r=t.end[0];r.indent===e&&(r.source==="]"||r.source==="}")&&Xt(t)&&n(r,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function li(e,t,n){let{uniqueKeys:r}=e.options;if(r===!1)return!1;let a=typeof r=="function"?r:(i,o)=>i===o||ee(i)&&ee(o)&&i.value===o.value;return t.some(i=>a(i.key,n))}var df="All mapping items must start at the same column";function cf({composeNode:e,composeEmptyNode:t},n,r,a,i){let o=i?.nodeClass??Se,s=new o(n.schema);n.atRoot&&(n.atRoot=!1);let l=r.offset,d=null;for(let c of r.items){let{start:h,key:f,sep:u,value:g}=c,p=Lt(h,{indicator:"explicit-key-ind",next:f??u?.[0],offset:l,onError:a,parentIndent:r.indent,startOnNewline:!0}),v=!p.found;if(v){if(f&&(f.type==="block-seq"?a(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in f&&f.indent!==r.indent&&a(l,"BAD_INDENT",df)),!p.anchor&&!p.tag&&!u){d=p.end,p.comment&&(s.comment?s.comment+=`
`+p.comment:s.comment=p.comment);continue}(p.newlineAfterProp||Xt(f))&&a(f??h[h.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else p.found?.indent!==r.indent&&a(l,"BAD_INDENT",df);n.atKey=!0;let y=p.end,S=f?e(n,f,p,a):t(n,y,h,null,p,a);n.schema.compat&&_r(r.indent,f,a),n.atKey=!1,li(n,s.items,S)&&a(y,"DUPLICATE_KEY","Map keys must be unique");let x=Lt(u??[],{indicator:"map-value-ind",next:g,offset:S.range[2],onError:a,parentIndent:r.indent,startOnNewline:!f||f.type==="block-scalar"});if(l=x.end,x.found){v&&(g?.type==="block-map"&&!x.hasNewline&&a(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&p.start<x.found.offset-1024&&a(S.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let k=g?e(n,g,x,a):t(n,l,u,null,x,a);n.schema.compat&&_r(r.indent,g,a),l=k.range[2];let E=new we(S,k);n.options.keepSourceTokens&&(E.srcToken=c),s.items.push(E)}else{v&&a(S.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),x.comment&&(S.comment?S.comment+=`
`+x.comment:S.comment=x.comment);let k=new we(S);n.options.keepSourceTokens&&(k.srcToken=c),s.items.push(k)}}return d&&d<l&&a(d,"IMPOSSIBLE","Map comment with trailing content"),s.range=[r.offset,l,d??l],s}function ff({composeNode:e,composeEmptyNode:t},n,r,a,i){let o=i?.nodeClass??De,s=new o(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=r.offset,d=null;for(let{start:c,value:h}of r.items){let f=Lt(c,{indicator:"seq-item-ind",next:h,offset:l,onError:a,parentIndent:r.indent,startOnNewline:!0});if(!f.found)if(f.anchor||f.tag||h)h&&h.type==="block-seq"?a(f.end,"BAD_INDENT","All sequence items must start at the same column"):a(l,"MISSING_CHAR","Sequence item without - indicator");else{d=f.end,f.comment&&(s.comment=f.comment);continue}let u=h?e(n,h,f,a):t(n,f.end,c,null,f,a);n.schema.compat&&_r(r.indent,h,a),l=u.range[2],s.items.push(u)}return s.range=[r.offset,l,d??l],s}function Tt(e,t,n,r){let a="";if(e){let i=!1,o="";for(let s of e){let{source:l,type:d}=s;switch(d){case"space":i=!0;break;case"comment":{n&&!i&&r(s,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let c=l.substring(1)||" ";a?a+=o+c:a=c,o="";break}case"newline":a&&(o+=l),i=!0;break;default:r(s,"UNEXPECTED_TOKEN",`Unexpected ${d} at node end`)}t+=l.length}}return{comment:a,offset:t}}var Go="Block collections are not allowed within flow collections",Yo=e=>e&&(e.type==="block-map"||e.type==="block-seq");function pf({composeNode:e,composeEmptyNode:t},n,r,a,i){let o=r.start.source==="{",s=o?"flow map":"flow sequence",l=i?.nodeClass??(o?Se:De),d=new l(n.schema);d.flow=!0;let c=n.atRoot;c&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let h=r.offset+r.start.source.length;for(let v=0;v<r.items.length;++v){let y=r.items[v],{start:S,key:x,sep:k,value:E}=y,M=Lt(S,{flow:s,indicator:"explicit-key-ind",next:x??k?.[0],offset:h,onError:a,parentIndent:r.indent,startOnNewline:!1});if(!M.found){if(!M.anchor&&!M.tag&&!k&&!E){v===0&&M.comma?a(M.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${s}`):v<r.items.length-1&&a(M.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${s}`),M.comment&&(d.comment?d.comment+=`
`+M.comment:d.comment=M.comment),h=M.end;continue}!o&&n.options.strict&&Xt(x)&&a(x,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(v===0)M.comma&&a(M.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${s}`);else if(M.comma||a(M.start,"MISSING_CHAR",`Missing , between ${s} items`),M.comment){let A="";e:for(let T of S)switch(T.type){case"comma":case"space":break;case"comment":A=T.source.substring(1);break e;default:break e}if(A){let T=d.items[d.items.length-1];ae(T)&&(T=T.value??T.key),T.comment?T.comment+=`
`+A:T.comment=A,M.comment=M.comment.substring(A.length+1)}}if(!o&&!k&&!M.found){let A=E?e(n,E,M,a):t(n,M.end,k,null,M,a);d.items.push(A),h=A.range[2],Yo(E)&&a(A.range,"BLOCK_IN_FLOW",Go)}else{n.atKey=!0;let A=M.end,T=x?e(n,x,M,a):t(n,A,S,null,M,a);Yo(x)&&a(T.range,"BLOCK_IN_FLOW",Go),n.atKey=!1;let N=Lt(k??[],{flow:s,indicator:"map-value-ind",next:E,offset:T.range[2],onError:a,parentIndent:r.indent,startOnNewline:!1});if(N.found){if(!o&&!M.found&&n.options.strict){if(k)for(let j of k){if(j===N.found)break;if(j.type==="newline"){a(j,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}M.start<N.found.offset-1024&&a(N.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else E&&("source"in E&&E.source&&E.source[0]===":"?a(E,"MISSING_CHAR",`Missing space after : in ${s}`):a(N.start,"MISSING_CHAR",`Missing , or : between ${s} items`));let P=E?e(n,E,N,a):N.found?t(n,N.end,k,null,N,a):null;P?Yo(E)&&a(P.range,"BLOCK_IN_FLOW",Go):N.comment&&(T.comment?T.comment+=`
`+N.comment:T.comment=N.comment);let q=new we(T,P);if(n.options.keepSourceTokens&&(q.srcToken=y),o){let j=d;li(n,j.items,T)&&a(A,"DUPLICATE_KEY","Map keys must be unique"),j.items.push(q)}else{let j=new Se(n.schema);j.flow=!0,j.items.push(q);let ne=(P??T).range;j.range=[T.range[0],ne[1],ne[2]],d.items.push(j)}h=P?P.range[2]:N.end}}let f=o?"}":"]",[u,...g]=r.end,p=h;if(u&&u.source===f)p=u.offset+u.source.length;else{let v=s[0].toUpperCase()+s.substring(1),y=c?`${v} must end with a ${f}`:`${v} in block collection must be sufficiently indented and end with a ${f}`;a(h,c?"MISSING_CHAR":"BAD_INDENT",y),u&&u.source.length!==1&&g.unshift(u)}if(g.length>0){let v=Tt(g,p,n.options.strict,a);v.comment&&(d.comment?d.comment+=`
`+v.comment:d.comment=v.comment),d.range=[r.offset,p,v.offset]}else d.range=[r.offset,p,p];return d}function Jo(e,t,n,r,a,i){let o=n.type==="block-map"?cf(e,t,n,r,i):n.type==="block-seq"?ff(e,t,n,r,i):pf(e,t,n,r,i),s=o.constructor;return a==="!"||a===s.tagName?(o.tag=s.tagName,o):(a&&(o.tag=a),o)}function hf(e,t,n,r,a){let i=r.tag,o=i?t.directives.tagName(i.source,f=>a(i,"TAG_RESOLVE_FAILED",f)):null;if(n.type==="block-seq"){let{anchor:f,newlineAfterProp:u}=r,g=f&&i?f.offset>i.offset?f:i:f??i;g&&(!u||u.offset<g.offset)&&a(g,"MISSING_CHAR","Missing newline after block sequence props")}let s=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!i||!o||o==="!"||o===Se.tagName&&s==="map"||o===De.tagName&&s==="seq")return Jo(e,t,n,a,o);let l=t.schema.tags.find(f=>f.tag===o&&f.collection===s);if(!l){let f=t.schema.knownTags[o];if(f&&f.collection===s)t.schema.tags.push(Object.assign({},f,{default:!1})),l=f;else return f?.collection?a(i,"BAD_COLLECTION_TYPE",`${f.tag} used for ${s} collection, but expects ${f.collection}`,!0):a(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${o}`,!0),Jo(e,t,n,a,o)}let d=Jo(e,t,n,a,o,l),c=l.resolve?.(d,f=>a(i,"TAG_RESOLVE_FAILED",f),t.options)??d,h=ie(c)?c:new K(c);return h.range=d.range,h.tag=o,l?.format&&(h.format=l.format),h}function Xo(e,t,n){let r=t.offset,a=Zg(t,e.options.strict,n);if(!a)return{value:"",type:null,comment:"",range:[r,r,r]};let i=a.mode===">"?K.BLOCK_FOLDED:K.BLOCK_LITERAL,o=t.source?Qg(t.source):[],s=o.length;for(let p=o.length-1;p>=0;--p){let v=o[p][1];if(v===""||v==="\r")s=p;else break}if(s===0){let p=a.chomp==="+"&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):"",v=r+a.length;return t.source&&(v+=t.source.length),{value:p,type:i,comment:a.comment,range:[r,v,v]}}let l=t.indent+a.indent,d=t.offset+a.length,c=0;for(let p=0;p<s;++p){let[v,y]=o[p];if(y===""||y==="\r")a.indent===0&&v.length>l&&(l=v.length);else{v.length<l&&n(d+v.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),a.indent===0&&(l=v.length),c=p,l===0&&!e.atRoot&&n(d,"BAD_INDENT","Block scalar values in collections must be indented");break}d+=v.length+y.length+1}for(let p=o.length-1;p>=s;--p)o[p][0].length>l&&(s=p+1);let h="",f="",u=!1;for(let p=0;p<c;++p)h+=o[p][0].slice(l)+`
`;for(let p=c;p<s;++p){let[v,y]=o[p];d+=v.length+y.length+1;let S=y[y.length-1]==="\r";if(S&&(y=y.slice(0,-1)),y&&v.length<l){let k=`Block scalar lines must not be less indented than their ${a.indent?"explicit indentation indicator":"first line"}`;n(d-y.length-(S?2:1),"BAD_INDENT",k),v=""}i===K.BLOCK_LITERAL?(h+=f+v.slice(l)+y,f=`
`):v.length>l||y[0]==="	"?(f===" "?f=`
`:!u&&f===`
`&&(f=`

`),h+=f+v.slice(l)+y,f=`
`,u=!0):y===""?f===`
`?h+=`
`:f=`
`:(h+=f+y,f=" ",u=!1)}switch(a.chomp){case"-":break;case"+":for(let p=s;p<o.length;++p)h+=`
`+o[p][0].slice(l);h[h.length-1]!==`
`&&(h+=`
`);break;default:h+=`
`}let g=r+a.length+t.source.length;return{value:h,type:i,comment:a.comment,range:[r,g,g]}}function Zg({offset:e,props:t},n,r){if(t[0].type!=="block-scalar-header")return r(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:a}=t[0],i=a[0],o=0,s="",l=-1;for(let f=1;f<a.length;++f){let u=a[f];if(!s&&(u==="-"||u==="+"))s=u;else{let g=Number(u);!o&&g?o=g:l===-1&&(l=e+f)}}l!==-1&&r(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${a}`);let d=!1,c="",h=a.length;for(let f=1;f<t.length;++f){let u=t[f];switch(u.type){case"space":d=!0;case"newline":h+=u.source.length;break;case"comment":n&&!d&&r(u,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),h+=u.source.length,c=u.source.substring(1);break;case"error":r(u,"UNEXPECTED_TOKEN",u.message),h+=u.source.length;break;default:{let g=`Unexpected token in block scalar header: ${u.type}`;r(u,"UNEXPECTED_TOKEN",g);let p=u.source;p&&typeof p=="string"&&(h+=p.length)}}}return{mode:i,indent:o,chomp:s,comment:c,length:h}}function Qg(e){let t=e.split(/\n( *)/),n=t[0],r=n.match(/^( *)/),i=[r?.[1]?[r[1],n.slice(r[1].length)]:["",n]];for(let o=1;o<t.length;o+=2)i.push([t[o],t[o+1]]);return i}function Zo(e,t,n){let{offset:r,type:a,source:i,end:o}=e,s,l,d=(f,u,g)=>n(r+f,u,g);switch(a){case"scalar":s=K.PLAIN,l=eu(i,d);break;case"single-quoted-scalar":s=K.QUOTE_SINGLE,l=tu(i,d);break;case"double-quoted-scalar":s=K.QUOTE_DOUBLE,l=nu(i,d);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${a}`),{value:"",type:null,comment:"",range:[r,r+i.length,r+i.length]}}let c=r+i.length,h=Tt(o,c,t,n);return{value:l,type:s,comment:h.comment,range:[r,c,h.offset]}}function eu(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),mf(e)}function tu(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),mf(e.slice(1,-1)).replace(/''/g,"'")}function mf(e){let t,n;try{t=new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`,"sy"),n=new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`,"sy")}catch{t=/(.*?)[ \t]*\r?\n/sy,n=/[ \t]*(.*?)[ \t]*\r?\n/sy}let r=t.exec(e);if(!r)return e;let a=r[1],i=" ",o=t.lastIndex;for(n.lastIndex=o;r=n.exec(e);)r[1]===""?i===`
`?a+=i:i=`
`:(a+=i+r[1],i=" "),o=n.lastIndex;let s=/[ \t]*(.*)/sy;return s.lastIndex=o,r=s.exec(e),a+i+(r?.[1]??"")}function nu(e,t){let n="";for(let r=1;r<e.length-1;++r){let a=e[r];if(!(a==="\r"&&e[r+1]===`
`))if(a===`
`){let{fold:i,offset:o}=ru(e,r);n+=i,r=o}else if(a==="\\"){let i=e[++r],o=au[i];if(o)n+=o;else if(i===`
`)for(i=e[r+1];i===" "||i==="	";)i=e[++r+1];else if(i==="\r"&&e[r+1]===`
`)for(i=e[++r+1];i===" "||i==="	";)i=e[++r+1];else if(i==="x"||i==="u"||i==="U"){let s={x:2,u:4,U:8}[i];n+=iu(e,r+1,s,t),r+=s}else{let s=e.substr(r-1,2);t(r-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${s}`),n+=s}}else if(a===" "||a==="	"){let i=r,o=e[r+1];for(;o===" "||o==="	";)o=e[++r+1];o!==`
`&&!(o==="\r"&&e[r+2]===`
`)&&(n+=r>i?e.slice(i,r+1):a)}else n+=a}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function ru(e,t){let n="",r=e[t+1];for(;(r===" "||r==="	"||r===`
`||r==="\r")&&!(r==="\r"&&e[t+2]!==`
`);)r===`
`&&(n+=`
`),t+=1,r=e[t+1];return n||(n=" "),{fold:n,offset:t}}var au={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function iu(e,t,n,r){let a=e.substr(t,n),o=a.length===n&&/^[0-9a-fA-F]+$/.test(a)?parseInt(a,16):NaN;if(isNaN(o)){let s=e.substr(t-2,n+2);return r(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${s}`),s}return String.fromCodePoint(o)}function Qo(e,t,n,r){let{value:a,type:i,comment:o,range:s}=t.type==="block-scalar"?Xo(e,t,r):Zo(t,e.options.strict,r),l=n?e.directives.tagName(n.source,h=>r(n,"TAG_RESOLVE_FAILED",h)):null,d;e.options.stringKeys&&e.atKey?d=e.schema[We]:l?d=ou(e.schema,a,l,n,r):t.type==="scalar"?d=su(e,a,t,r):d=e.schema[We];let c;try{let h=d.resolve(a,f=>r(n??t,"TAG_RESOLVE_FAILED",f),e.options);c=ee(h)?h:new K(h)}catch(h){let f=h instanceof Error?h.message:String(h);r(n??t,"TAG_RESOLVE_FAILED",f),c=new K(a)}return c.range=s,c.source=a,i&&(c.type=i),l&&(c.tag=l),d.format&&(c.format=d.format),o&&(c.comment=o),c}function ou(e,t,n,r,a){if(n==="!")return e[We];let i=[];for(let s of e.tags)if(!s.collection&&s.tag===n)if(s.default&&s.test)i.push(s);else return s;for(let s of i)if(s.test?.test(t))return s;let o=e.knownTags[n];return o&&!o.collection?(e.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(a(r,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[We])}function su({atKey:e,directives:t,schema:n},r,a,i){let o=n.tags.find(s=>(s.default===!0||e&&s.default==="key")&&s.test?.test(r))||n[We];if(n.compat){let s=n.compat.find(l=>l.default&&l.test?.test(r))??n[We];if(o.tag!==s.tag){let l=t.tagString(o.tag),d=t.tagString(s.tag),c=`Value may be parsed as either ${l} or ${d}`;i(a,"TAG_RESOLVE_FAILED",c,!0)}}return o}function gf(e,t,n){if(t){n===null&&(n=t.length);for(let r=n-1;r>=0;--r){let a=t[r];switch(a.type){case"space":case"comment":case"newline":e-=a.source.length;continue}for(a=t[++r];a?.type==="space";)e+=a.source.length,a=t[++r];break}}return e}var lu={composeNode:es,composeEmptyNode:di};function es(e,t,n,r){let a=e.atKey,{spaceBefore:i,comment:o,anchor:s,tag:l}=n,d,c=!0;switch(t.type){case"alias":d=du(e,t,r),(s||l)&&r(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":d=Qo(e,t,l,r),s&&(d.anchor=s.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":d=hf(lu,e,t,n,r),s&&(d.anchor=s.source.substring(1));break;default:{let h=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;r(t,"UNEXPECTED_TOKEN",h),d=di(e,t.offset,void 0,null,n,r),c=!1}}return s&&d.anchor===""&&r(s,"BAD_ALIAS","Anchor cannot be an empty string"),a&&e.options.stringKeys&&(!ee(d)||typeof d.value!="string"||d.tag&&d.tag!=="tag:yaml.org,2002:str")&&r(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(d.spaceBefore=!0),o&&(t.type==="scalar"&&t.source===""?d.comment=o:d.commentBefore=o),e.options.keepSourceTokens&&c&&(d.srcToken=t),d}function di(e,t,n,r,{spaceBefore:a,comment:i,anchor:o,tag:s,end:l},d){let c={type:"scalar",offset:gf(t,n,r),indent:-1,source:""},h=Qo(e,c,s,d);return o&&(h.anchor=o.source.substring(1),h.anchor===""&&d(o,"BAD_ALIAS","Anchor cannot be an empty string")),a&&(h.spaceBefore=!0),i&&(h.comment=i,h.range[2]=l),h}function du({options:e},{offset:t,source:n,end:r},a){let i=new Pt(n.substring(1));i.source===""&&a(t,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&a(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let o=t+n.length,s=Tt(r,o,e.strict,a);return i.range=[t,o,s.offset],s.comment&&(i.comment=s.comment),i}function uf(e,t,{offset:n,start:r,value:a,end:i},o){let s=Object.assign({_directives:t},e),l=new Jt(void 0,s),d={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},c=Lt(r,{indicator:"doc-start",next:a??i?.[0],offset:n,onError:o,parentIndent:0,startOnNewline:!0});c.found&&(l.directives.docStart=!0,a&&(a.type==="block-map"||a.type==="block-seq")&&!c.hasNewline&&o(c.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=a?es(d,a,c,o):di(d,c.end,r,null,c,o);let h=l.contents.range[2],f=Tt(i,h,!1,o);return f.comment&&(l.comment=f.comment),l.range=[n,h,f.offset],l}function Fr(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function vf(e){let t="",n=!1,r=!1;for(let a=0;a<e.length;++a){let i=e[a];switch(i[0]){case"#":t+=(t===""?"":r?`

`:`
`)+(i.substring(1)||" "),n=!0,r=!1;break;case"%":e[a+1]?.[0]!=="#"&&(a+=1),n=!1;break;default:n||(r=!0),n=!1}}return{comment:t,afterEmptyLine:r}}var Br=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,r,a,i)=>{let o=Fr(n);i?this.warnings.push(new Rr(o,r,a)):this.errors.push(new Mt(o,r,a))},this.directives=new $t({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:r,afterEmptyLine:a}=vf(this.prelude);if(r){let i=t.contents;if(n)t.comment=t.comment?`${t.comment}
${r}`:r;else if(a||t.directives.docStart||!i)t.commentBefore=r;else if(le(i)&&!i.flow&&i.items.length>0){let o=i.items[0];ae(o)&&(o=o.key);let s=o.commentBefore;o.commentBefore=s?`${r}
${s}`:r}else{let o=i.commentBefore;i.commentBefore=o?`${r}
${o}`:r}}n?(Array.prototype.push.apply(t.errors,this.errors),Array.prototype.push.apply(t.warnings,this.warnings)):(t.errors=this.errors,t.warnings=this.warnings),this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:vf(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,r=-1){for(let a of t)yield*this.next(a);yield*this.end(n,r)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,r,a)=>{let i=Fr(t);i[0]+=n,this.onError(i,"BAD_DIRECTIVE",r,a)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=uf(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,r=new Mt(Fr(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(r):this.doc.errors.push(r);break}case"doc-end":{if(!this.doc){let r="Unexpected doc-end without preceding document";this.errors.push(new Mt(Fr(t),"UNEXPECTED_TOKEN",r));break}this.doc.directives.docEnd=!0;let n=Tt(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let r=this.doc.comment;this.doc.comment=r?`${r}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new Mt(Fr(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let r=Object.assign({_directives:this.directives},this.options),a=new Jt(void 0,r);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),a.range=[0,n,n],this.decorate(a,!1),yield a}}};var ts=Symbol("break visit"),cu=Symbol("skip children"),bf=Symbol("remove item");function ln(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),wf(Object.freeze([]),e,t)}ln.BREAK=ts;ln.SKIP=cu;ln.REMOVE=bf;ln.itemAtPath=(e,t)=>{let n=e;for(let[r,a]of t){let i=n?.[r];if(i&&"items"in i)n=i.items[a];else return}return n};ln.parentCollection=(e,t)=>{let n=ln.itemAtPath(e,t.slice(0,-1)),r=t[t.length-1][0],a=n?.[r];if(a&&"items"in a)return a;throw new Error("Parent collection not found")};function wf(e,t,n){let r=n(t,e);if(typeof r=="symbol")return r;for(let a of["key","value"]){let i=t[a];if(i&&"items"in i){for(let o=0;o<i.items.length;++o){let s=wf(Object.freeze(e.concat([[a,o]])),i.items[o],n);if(typeof s=="number")o=s-1;else{if(s===ts)return ts;s===bf&&(i.items.splice(o,1),o-=1)}}typeof r=="function"&&a==="key"&&(r=r(t,e))}}return typeof r=="function"?r(t,e):r}var ns="\uFEFF",rs="",as="",ci="";function xf(e){switch(e){case ns:return"byte-order-mark";case rs:return"doc-mode";case as:return"flow-error-end";case ci:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function dt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var yf=new Set("0123456789ABCDEFabcdef"),pu=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),fi=new Set(",[]{}"),hu=new Set(` ,[]{}
\r	`),is=e=>!e||hu.has(e),Kr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let r=this.next??"stream";for(;r&&(n||this.hasChars(1));)r=yield*this.parseNext(r)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let r=0;for(;n===" ";)n=this.buffer[++r+t];if(n==="\r"){let a=this.buffer[r+t+1];if(a===`
`||!a&&!this.atEnd)return t+r+1}return n===`
`||r>=this.indentNext||!n&&!this.atEnd?t+r:-1}if(n==="-"||n==="."){let r=this.buffer.substr(t,3);if((r==="---"||r==="...")&&dt(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===ns&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,r=t.indexOf("#");for(;r!==-1;){let i=t[r-1];if(i===" "||i==="	"){n=r-1;break}else r=t.indexOf("#",r+1)}for(;;){let i=t[n-1];if(i===" "||i==="	")n-=1;else break}let a=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-a),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield rs,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&dt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!dt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&dt(n)){let r=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=r,yield*this.parseBlockStart()}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(is),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,r=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=r=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let a=this.getLine();if(a===null)return this.setNext("flow");if((r!==-1&&r<this.indentNext&&a[0]!=="#"||r===0&&(a.startsWith("---")||a.startsWith("..."))&&dt(a[3]))&&!(r===this.indentNext-1&&this.flowLevel===1&&(a[0]==="]"||a[0]==="}")))return this.flowLevel=0,yield as,yield*this.parseLineStart();let i=0;for(;a[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),a[i]){case void 0:return"flow";case"#":return yield*this.pushCount(a.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(is),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let o=this.charAt(1);if(this.flowKey||dt(o)||o===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let i=0;for(;this.buffer[n-1-i]==="\\";)i+=1;if(i%2===0)break;n=this.buffer.indexOf('"',n+1)}let r=this.buffer.substring(0,n),a=r.indexOf(`
`,this.pos);if(a!==-1){for(;a!==-1;){let i=this.continueScalar(a+1);if(i===-1)break;a=r.indexOf(`
`,i)}a!==-1&&(n=a-(r[a-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>dt(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,r;e:for(let i=this.pos;r=this.buffer[i];++i)switch(r){case" ":n+=1;break;case`
`:t=i,n=0;break;case"\r":{let o=this.buffer[i+1];if(!o&&!this.atEnd)return this.setNext("block-scalar");if(o===`
`)break}default:break e}if(!r&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(t+1);if(i===-1)break;t=this.buffer.indexOf(`
`,i)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let a=t+1;for(r=this.buffer[a];r===" ";)r=this.buffer[++a];if(r==="	"){for(;r==="	"||r===" "||r==="\r"||r===`
`;)r=this.buffer[++a];t=a-1}else if(!this.blockScalarKeep)do{let i=t-1,o=this.buffer[i];o==="\r"&&(o=this.buffer[--i]);let s=i;for(;o===" ";)o=this.buffer[--i];if(o===`
`&&i>=this.pos&&i+1+n>s)t=i;else break}while(!0);return yield ci,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,r=this.pos-1,a;for(;a=this.buffer[++r];)if(a===":"){let i=this.buffer[r+1];if(dt(i)||t&&fi.has(i))break;n=r}else if(dt(a)){let i=this.buffer[r+1];if(a==="\r"&&(i===`
`?(r+=1,a=`
`,i=this.buffer[r+1]):n=r),i==="#"||t&&fi.has(i))break;if(a===`
`){let o=this.continueScalar(r+1);if(o===-1)break;r=Math.max(r,o-2)}}else{if(t&&fi.has(a))break;n=r}return!a&&!this.atEnd?this.setNext("plain-scalar"):(yield ci,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let r=this.buffer.slice(this.pos,t);return r?(yield r,this.pos+=r.length,r.length):(n&&(yield""),0)}*pushIndicators(){switch(this.charAt(0)){case"!":return(yield*this.pushTag())+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"&":return(yield*this.pushUntil(is))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"-":case"?":case":":{let t=this.flowLevel>0,n=this.charAt(1);if(dt(n)||t&&fi.has(n))return t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,(yield*this.pushCount(1))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators())}}return 0}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!dt(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(pu.has(n))n=this.buffer[++t];else if(n==="%"&&yf.has(this.buffer[t+1])&&yf.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,r;do r=this.buffer[++n];while(r===" "||t&&r==="	");let a=n-this.pos;return a>0&&(yield this.buffer.substr(this.pos,a),this.pos=n),a}*pushUntil(t){let n=this.pos,r=this.buffer[n];for(;!t(r);)r=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var dn=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,r=this.lineStarts.length;for(;n<r;){let i=n+r>>1;this.lineStarts[i]<t?n=i+1:r=i}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let a=this.lineStarts[n-1];return{line:n,col:t-a+1}}}};function cn(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function kf(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function $f(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function pi(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function Wn(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function Sf(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!cn(t.start,"explicit-key-ind")&&!cn(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,$f(t.value)?t.value.end?Array.prototype.push.apply(t.value.end,t.sep):t.value.end=t.sep:Array.prototype.push.apply(t.start,t.sep),delete t.sep)}var Wr=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new Kr,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let r of this.lexer.lex(t,n))yield*this.next(r);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=xf(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let r=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:r,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&(!t||t.type!=="doc-end")){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let r=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in r?r.indent:0:n.type==="flow-collection"&&r.type==="document"&&(n.indent=0),n.type==="flow-collection"&&Sf(n),r.type){case"document":r.value=n;break;case"block-scalar":r.props.push(n);break;case"block-map":{let a=r.items[r.items.length-1];if(a.value){r.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(a.sep)a.value=n;else{Object.assign(a,{key:n,sep:[]}),this.onKeyLine=!a.explicitKey;return}break}case"block-seq":{let a=r.items[r.items.length-1];a.value?r.items.push({start:[],value:n}):a.value=n;break}case"flow-collection":{let a=r.items[r.items.length-1];!a||a.value?r.items.push({start:[],key:n,sep:[]}):a.sep?a.value=n:Object.assign(a,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((r.type==="document"||r.type==="block-map"||r.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let a=n.items[n.items.length-1];a&&!a.sep&&!a.value&&a.start.length>0&&kf(a.start)===-1&&(n.indent===0||a.start.every(i=>i.type!=="comment"||i.indent<n.indent))&&(r.type==="document"?r.end=a.start:r.items.push({start:a.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{kf(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=pi(this.peek(2)),r=Wn(n),a;t.end?(a=t.end,a.push(this.sourceToken),delete t.end):a=[this.sourceToken];let i={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:r,key:t,sep:a}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let r="end"in n.value?n.value.end:void 0;(Array.isArray(r)?r[r.length-1]:void 0)?.type==="comment"?r?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let a=t.items[t.items.length-2]?.value?.end;if(Array.isArray(a)){Array.prototype.push.apply(a,n.start),a.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let r=!this.onKeyLine&&this.indent===t.indent,a=r&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",i=[];if(a&&n.sep&&!n.value){let o=[];for(let s=0;s<n.sep.length;++s){let l=n.sep[s];switch(l.type){case"newline":o.push(s);break;case"space":break;case"comment":l.indent>t.indent&&(o.length=0);break;default:o.length=0}}o.length>=2&&(i=n.sep.splice(o[1]))}switch(this.type){case"anchor":case"tag":a||n.value?(i.push(this.sourceToken),t.items.push({start:i}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):a||n.value?(i.push(this.sourceToken),t.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(cn(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if($f(n.key)&&!cn(n.sep,"newline")){let o=Wn(n.start),s=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:s,sep:l}]})}else i.length>0?n.sep=n.sep.concat(i,this.sourceToken):n.sep.push(this.sourceToken);else if(cn(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let o=Wn(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||a?t.items.push({start:i,key:null,sep:[this.sourceToken]}):cn(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let o=this.flowScalar(this.type);a||n.value?(t.items.push({start:i,key:o,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(o):(Object.assign(n,{key:o,sep:[]}),this.onKeyLine=!0);return}default:{let o=this.startBlockValue(t);if(o){r&&o.type!=="block-seq"&&t.items.push({start:i}),this.stack.push(o);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let r="end"in n.value?n.value.end:void 0;(Array.isArray(r)?r[r.length-1]:void 0)?.type==="comment"?r?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let a=t.items[t.items.length-2]?.value?.end;if(Array.isArray(a)){Array.prototype.push.apply(a,n.start),a.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||cn(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let r=this.startBlockValue(t);if(r){this.stack.push(r);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let r;do yield*this.pop(),r=this.peek(1);while(r&&r.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let a=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:a,sep:[]}):n.sep?this.stack.push(a):Object.assign(n,{key:a,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let r=this.startBlockValue(t);r?this.stack.push(r):(yield*this.pop(),yield*this.step())}else{let r=this.peek(2);if(r.type==="block-map"&&(this.type==="map-value-ind"&&r.indent===t.indent||this.type==="newline"&&!r.items[r.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&r.type!=="flow-collection"){let a=pi(r),i=Wn(a);Sf(t);let o=t.end.splice(1,t.end.length);o.push(this.sourceToken);let s={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:i,key:t,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=s}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=pi(t),r=Wn(n);return r.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=pi(t),r=Wn(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(r=>r.type==="newline"||r.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function mu(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new dn||null,prettyErrors:t}}function os(e,t={}){let{lineCounter:n,prettyErrors:r}=mu(t),a=new Wr(n?.addNewLine),i=new Br(t),o=Array.from(i.compose(a.parse(e)));if(r&&n)for(let s of o)s.errors.forEach(Uo(e,n)),s.warnings.forEach(Uo(e,n));return o.length>0?o:Object.assign([],{empty:!0},i.streamInfo())}var uu=4e6;function Ef(e,t){let n=e.split(`
`),r=t.split(`
`),a=0;for(;a<n.length&&a<r.length&&n[a]===r[a];)a++;let i=0;for(;i<n.length-a&&i<r.length-a&&n[n.length-1-i]===r[r.length-1-i];)i++;let o=n.slice(a,n.length-i),s=r.slice(a,r.length-i),l=[];for(let f=0;f<a;f++)l.push({kind:"same",text:n[f]});let d=0,c=0,h=(f,u)=>l.push({kind:f,text:u});if(o.length*s.length>uu){for(;d<o.length;d++)h("gone",o[d]);for(;c<s.length;c++)h("new",s[c])}else{let f=s.length+1,u=new Uint32Array((o.length+1)*f);for(let g=o.length-1;g>=0;g--)for(let p=s.length-1;p>=0;p--)u[g*f+p]=o[g]===s[p]?u[(g+1)*f+p+1]+1:Math.max(u[(g+1)*f+p],u[g*f+p+1]);for(;d<o.length&&c<s.length;)o[d]===s[c]?(h("same",s[c]),d++,c++):u[(d+1)*f+c]>=u[d*f+c+1]?(h("gone",o[d]),d++):(h("new",s[c]),c++);for(;d<o.length;d++)h("gone",o[d]);for(;c<s.length;c++)h("new",s[c])}for(let f=0;f<i;f++)l.push({kind:"same",text:n[n.length-i+f]});return l}var vu=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/,bu=/^@@ (?![-+]\d)(.+?) @@ ?(.*)$/,Vr=/\[-([\s\S]*?)-\]|\{\+([\s\S]*?)\+\}/g,wu=/^(?:Users|home|private|tmp|var|etc|opt|usr|Volumes|Library)\//;function ct(e){let t=e.replace(/\t.*$/,"").trim();return t.startsWith('"')&&t.endsWith('"')&&(t=xu(t.slice(1,-1))),t==="/dev/null"?"":(/^[abciwo]\//.test(t)&&(t=t.slice(2)),wu.test(t)?"/"+t:t)}function xu(e){let t=[],n=new TextEncoder;for(let r=0;r<e.length;r++){if(e[r]!=="\\"){t.push(...n.encode(e[r]));continue}let a=/^[0-3][0-7]{2}/.exec(e.slice(r+1));if(a){t.push(parseInt(a[0],8)),r+=3;continue}r++,t.push(...n.encode({n:`
`,t:"	"}[e[r]]??e[r]??""))}return new TextDecoder().decode(new Uint8Array(t))}function yu(e){let t=/^("(?:\\.|[^"\\])*"|\S+) ("(?:\\.|[^"\\])*"|\S+)$/.exec(e);if(t)return[ct(t[1]),ct(t[2])];for(let r=e.indexOf(" ");r>0;r=e.indexOf(" ",r+1)){let a=ct(e.slice(0,r)),i=ct(e.slice(r+1));if(a===i)return[a,i]}let n=e.indexOf(" b/");return n>0?[ct(e.slice(0,n)),ct(e.slice(n+1))]:[ct(e),ct(e)]}function hi(e){let t=e.replace(/\r\n/g,`
`).split(`
`);t[t.length-1]===""&&t.pop();let n=[],r=[],a=null,i=[],o=(s,l)=>(a={from:s,to:l,state:"changed",hunks:[],plus:0,minus:0,notes:[],lead:i.join(`
`).trim()},i=[],n.push(a),a);for(let s=0;s<t.length;s++){let l=t[s],d=/^diff --git (.+)$/.exec(l);if(d){o(...yu(d[1]));continue}if(l.startsWith("--- ")&&t[s+1]?.startsWith("+++ ")){let f=ct(l.slice(4)),u=ct(t[s+1].slice(4)),g=a&&!a.hunks.length?a:o(f,u);f?u||(g.state="deleted"):g.state="added",g.from=f||u,g.to=u||f,s++;continue}let c=vu.exec(l);if(c&&a){s=$u(t,s)?Eu(t,s,c,a):Su(t,s,c,a,r);continue}let h=a&&bu.exec(l);if(h){s=Mu(t,s,h,a);continue}a&&!a.hunks.length&&ku(l,a)||i.push(l)}return{files:n,problems:r}}function ku(e,t){let n;if(/^(index [0-9a-f]+\.\.|old mode |GIT binary patch|=+$)/.test(e))return e.startsWith("GIT binary")&&t.notes.push("Binary file"),!0;if(e.startsWith("new file"))t.state="added";else if(e.startsWith("deleted file"))t.state="deleted";else if(n=/^new mode (\d+)/.exec(e))t.notes.push(n[1].endsWith("755")?"Made executable":`Mode ${n[1].slice(-3)}`);else if(n=/^(rename|copy) (from|to) (.+)$/.exec(e))t.state=n[1]==="rename"?"renamed":"copied",t[n[2]]=ct(n[3]);else if(n=/^(?:dis)?similarity index (\d+)%/.exec(e))e[0]==="s"&&n[1]!=="100"&&t.notes.push(`${n[1]}% the same`);else if(/^Binary files .* differ$/.test(e))t.notes.push("Binary file");else return!1;return!0}function Su(e,t,n,r,a){let i=Number(n[1]),o=Number(n[3]),s=Number(n[2]??1),l=Number(n[4]??1),d=i+s,c=o+l,h={head:n[0].slice(0,n[0].indexOf("@@",2)+2),context:n[5],lines:[]};r.hunks.push(h);let f=t+1;for(;f<e.length&&(i<d||o<c||e[f].startsWith("\\"));f++){let u=e[f][0]??" ",g=e[f].slice(1);if(u===" ")h.lines.push({kind:"same",text:g,a:i++,b:o++});else if(u==="-")h.lines.push({kind:"gone",text:g,a:i++}),r.minus++;else if(u==="+")h.lines.push({kind:"new",text:g,b:o++}),r.plus++;else if(u==="\\"){let p=h.lines[h.lines.length-1];p&&(p.noEol=!0)}else break}if(i!==d||o!==c){let u=`${i-Number(n[1])} old and ${o-Number(n[3])} new`;a.push({line:t+1,message:`This hunk promises ${s} old and ${l} new lines but holds ${u}`})}return f-1}var ss=(e,t)=>/^(@@ |diff --git )/.test(e[t])||e[t].startsWith("--- ")&&!!e[t+1]?.startsWith("+++ ");function $u(e,t){let n=!1,r=!1;for(let a=t+1;a<e.length&&!ss(e,a);a++)if(/^[^ +\-\\]/.test(e[a])&&(n=!0),e[a].search(Vr)>=0&&(r=!0),n&&r)return!0;return!1}function Eu(e,t,n,r){let a=Number(n[1]),i=Number(n[3]),o=t+1,s=[],l=[],d=()=>{s.push(...l),l=[]};for(;o<e.length&&!ss(e,o);o++){let c=e[o];if(c.search(Vr)<0){d(),s.push({kind:"same",text:c,a:a++,b:i++});continue}let h=c.replace(Vr,(g,p)=>p??""),f=c.replace(Vr,(g,p,v)=>v??""),u=c.replace(Vr,"").trim();(u||/\[-/.test(c))&&(s.push({kind:"gone",text:h,a:a++}),r.minus++),(u||/\{\+/.test(c))&&(l.push({kind:"new",text:f,b:i++}),r.plus++)}return d(),r.hunks.push({head:n[0].slice(0,n[0].indexOf("@@",2)+2),context:n[5],lines:s}),o-1}function Mu(e,t,n,r){let a={head:"",context:n[1],lines:[]},i=t+1;for(;i<e.length&&!ss(e,i)&&/^([ +\-\\]|$)/.test(e[i]);i++){let o={"+":"new","-":"gone"}[e[i][0]]??"same";e[i][0]!=="\\"&&(o==="new"?r.plus++:o==="gone"&&r.minus++,a.lines.push({kind:o,text:e[i].slice(1)}))}return r.hunks.push(a),i-1}function ls(e){let t=[];for(let n=0;n<e.length;){if(e[n].kind==="same"){t.push({old:e[n],new:e[n]}),n++;continue}let r=[],a=[];for(;n<e.length&&e[n].kind!=="same";)(e[n].kind==="gone"?r:a).push(e[n]),n++;for(let i=0;i<Math.max(r.length,a.length);i++)t.push({old:r[i],new:a[i]})}return t}var Mf=4e3;function Lf(e,t){if(!e.trim()||!t.trim()||e.length>Mf||t.length>Mf)return null;let n=f=>f.match(/[\p{L}\p{N}_]+|\s+|[^\p{L}\p{N}_\s]/gu)??[],r=Ef(n(e).join(`
`),n(t).join(`
`)),a=[],i=[],o=0,s=0,l=0,d=(f,u,g,p)=>{let v=f[f.length-1];v&&!/[\p{L}\p{N}]/u.test(u.slice(v[1],g))?v[1]=p:f.push([g,p])};for(let f of r){let u=f.text.length;f.kind==="same"?(f.text.trim()&&(l+=u),o+=u,s+=u):f.kind==="gone"?(d(a,e,o,o+u),o+=u):(d(i,t,s,s+u),s+=u)}let c=(f,u)=>u.map(([g,p])=>[g+(/^\s*/.exec(f.slice(g,p))?.[0].length??0),p-(/\s*$/.exec(f.slice(g,p))?.[0].length??0)]).filter(([g,p])=>p>g),h=f=>f.replace(/\s/g,"").length;return l/Math.max(1,Math.min(h(e),h(t)))<.3?null:{a:c(e,a),b:c(t,i)}}function Tf(e,t,n){if(!t.length)return e;let r="",a=0,i=0,o=!1,s=`<span class="${n}">`;for(let l of e.match(/<[^>]*>|&(?:#\d+|#x[\da-f]+|\w+);|[\s\S]/giu)??[]){if(l[0]==="<"){r+=o?`</span>${l}${s}`:l;continue}o&&a>=t[i][1]&&(r+="</span>",o=!1,i++),!o&&i<t.length&&a>=t[i][0]&&a<t[i][1]&&(r+=s,o=!0),r+=l,a+=l[0]==="&"&&l.length>1?1:l.length}return(o?r+"</span>":r).split(`${s}</span>`).join("")}function Cf(e){window.open(e,"_blank","noopener")}function Af(){location.reload()}var Tu=_t("bfb-diff-layout",["one","two"],"one"),Cu=800,zf={added:"New",deleted:"Deleted",renamed:"Renamed",copied:"Copied"},ds=new Map,Of=0,Ur=e=>e.slice(e.lastIndexOf("/")+1),Au=e=>{let t=Ur(e).toLowerCase();return t.includes(".")?t.split(".").pop():t},fs=e=>`<span class="fe-df-n" title="${e.plus} added, ${e.minus} removed">${e.plus?`<b data-k="new">+${e.plus}</b>`:""}${e.minus?`<b data-k="gone">\u2212${e.minus}</b>`:""}</span>`;function Hf(e){let t=e.plus+e.minus;if(!t)return"";let n=e.plus?Math.max(1,Math.min(e.minus?4:5,Math.round(e.plus/t*5))):0;return`<span class="fe-df-sq" aria-hidden="true">${Array.from({length:5},(r,a)=>`<i data-k="${a<n?"new":"gone"}"></i>`).join("")}</span>`}function zu(e){let t=a=>{let i=a.slice(0,a.lastIndexOf("/")+1);return i&&`<span class="fe-df-dir">${w(i)}</span>`},n=e.from!==e.to&&e.from&&e.to,r=n?`<span class="fe-df-from">${w(Ur(e.from)===Ur(e.to)?e.from:Ur(e.from))}</span><span class="fe-df-arrow" aria-label="to">\u2192</span>`:"";return`<span class="fe-df-name" title="${w(n?`${e.from} \u2192 ${e.to}`:e.to)}">${r}<b>${w(Ur(e.to))}</b>${t(e.to)}</span>`}function Ou(e,t){let n=new Map;for(let r of["gone","new"]){let a=e.lines.filter(o=>o.kind===r||o.kind==="same"),i=br(Cn(a.map(o=>o.text).join(`
`),t));a.forEach((o,s)=>n.set(o,i[s]??w(o.text)))}for(let r of ls(e.lines)){if(!r.old||!r.new||r.old===r.new)continue;let a=Lf(r.old.text,r.new.text);if(!a)continue;let i=(o,s)=>n.set(o,Tf(n.get(o),s,"fe-df-w"));i(r.old,a.a),i(r.new,a.b)}return n}var cs=e=>`<span class="fe-df-ln"${e===void 0?"":` data-n="${e}"`}></span>`,Nf=(e,t)=>`<span class="fe-df-t">${t||" "}${e.noEol?'<i class="fe-df-eol" title="No line break at the end">no newline</i>':""}</span>`;function Nu(e,t,n){let r=Ou(e,t),a=`<div class="fe-df-h">${e.head?`<span>${w(e.head)}</span>`:""}${e.context?`<span class="fe-df-ctx">${w(e.context)}</span>`:""}</div>`;if(n==="one")return a+e.lines.map(o=>`<div class="fe-df-l" data-k="${o.kind}">${cs(o.a)}${cs(o.b)}${Nf(o,r.get(o))}</div>`).join("");let i=(o,s)=>o?`<div class="fe-df-c" data-side="${s}" data-k="${o.kind}">${cs(s==="old"?o.a:o.b)}${Nf(o,r.get(o))}</div>`:`<div class="fe-df-c none" data-side="${s}"></div>`;return a+ls(e.lines).map(o=>`<div class="fe-df-2">${i(o.old,"old")}${i(o.new,"new")}</div>`).join("")}function Hu(e,t){let n=[...e.notes,...!e.hunks.length&&!e.notes.length?[e.state==="renamed"?"Moved, nothing else changed":"No lines changed"]:[]],r=Au(e.to);return(n.length?`<div class="notice fe-df-note">${n.map(w).join(" \xB7 ")}</div>`:"")+e.hunks.map(a=>Nu(a,r,t)).join("")}function Du(e,t,n){let r=e.plus+e.minus>Cu,a=(i,o,s)=>`<button type="button" class="btn" data-icon data-size="sm" data-a="${i}" title="${s}" aria-label="${s}">${o}</button>`;return`${e.lead?`<details class="fe-df-lead"${t?"":" open"}><summary>${w(e.lead.split(`
`).find(i=>/^Subject:/.test(i))?.slice(9)??e.lead.split(`
`)[0])}</summary><pre>${w(e.lead)}</pre></details>`:""}
  <details class="fe-df-f card" data-i="${t}"${r?"":" open"}>
    <summary><span class="fe-df-fold">${O.chevronDown}</span>${zf[e.state]?`<span class="badge" data-state="${e.state}">${zf[e.state]}</span>`:""}${zu(e)}${fs(e)}${Hf(e)}<span class="fe-df-acts">${a("copy",O.copy,"Copy the path")}${e.state==="deleted"?"":a("open",O.external,"Open the file")}</span></summary>
    <div class="fe-df-b">${r?"":Hu(e,n)}</div>
  </details>`}function Df(e,t){let n=e.length>Ie.codeChars,{files:r}=hi(n?e.slice(0,e.lastIndexOf(`
`,Ie.codeChars)):e);if(!r.length)return Ue(e,"diff");let a=String(++Of),i=Tu.get();ds.set(a,{files:r,href:t});for(let l of ds.keys())Number(l)<Of-8&&!document.querySelector(`.fe-df[data-diff="${l}"]`)&&ds.delete(l);let o=r.reduce((l,d)=>({plus:l.plus+d.plus,minus:l.minus+d.minus}),{plus:0,minus:0}),s=r.length<2?"":`<details class="fe-df-list"${r.length<=12?" open":""}><summary>Files</summary>${r.map((l,d)=>`<button type="button" class="row" data-go="${d}" title="${w(l.to)}"><span class="fe-df-st" data-state="${l.state}" aria-hidden="true"></span><span class="fe-df-path">${w(l.to)}</span>${fs(l)}${Hf(l)}</button>`).join("")}</details>`;return`${n?`<div class="notice fe-ql-note">Showing first ${Ie.codeChars.toLocaleString()} characters. Open the raw file for the rest.</div>`:""}<div class="fe-df" data-diff="${a}" data-layout="${i}">
    <div class="fe-df-bar"><span class="fe-df-sum"><b>${r.length}</b> file${r.length===1?"":"s"}</span>${fs(o)}<span class="fe-df-sp"></span>
      ${r.length>1?`<button type="button" class="btn" data-size="sm" data-a="fold" title="Fold or open every file">${O.list}<span>Fold all</span></button>`:""}
      ${Nn(`fe-df-layout-${a}`,[{value:"one",label:"Unified",hint:"Old and new in one column"},{value:"two",label:"Split",hint:"Old beside new"}],"How the changes are laid out")}</div>
    ${s}${r.map((l,d)=>Du(l,d,i)).join("")}
  </div>`}function Gr(e,t){let n=1,r=-1;for(let a=e.indexOf(`
`);a!==-1&&a<t;a=e.indexOf(`
`,a+1))n++,r=a;return{line:n,col:t-r}}function Pu(e){let t=0,n=()=>{for(;t<e.length&&` 	
\r`.includes(e[t]);)t++},r=()=>{throw t},a=()=>{n();let o=e[t];if(o==="{"){if(t++,n(),e[t]==="}"){t++;return}for(;;){if(n(),e[t]!=='"'&&r(),i(),n(),e[t]!==":"&&r(),t++,a(),n(),e[t]===","){t++;continue}if(e[t]==="}"){t++;return}r()}}if(o==="["){if(t++,n(),e[t]==="]"){t++;return}for(;;){if(a(),n(),e[t]===","){t++;continue}if(e[t]==="]"){t++;return}r()}}if(o==='"')return i();let s=/^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(e.slice(t,t+64));s||r(),t+=s[0].length},i=()=>{for(t++;t<e.length&&e[t]!=='"';)e[t]==="\\"?t++:e[t]===`
`&&r(),t++;e[t]!=='"'&&r(),t++};try{return a(),n(),t<e.length&&r(),-1}catch(o){return typeof o=="number"?Math.min(o,e.length):0}}function Iu(e){let t=Pu(e);return t<0?{line:1}:Gr(e,t)}function qu(e){return e.replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,(t,n)=>n??t.replace(/[^\n]/g," ")).replace(/,(\s*[}\]])/g," $1")}function ju(e){if(!e.trim())return[];try{return JSON.parse(e),[]}catch(t){let n=Iu(e);try{return JSON.parse(qu(e)),[{...n,severity:"warn",message:"Comments or trailing commas: fine for tsconfig and editor settings, not for strict JSON"}]}catch{}let r=t.message.replace(/^JSON\.parse: /,"").replace(/,? ?(?:in JSON )?at position \d+.*$/,"").replace(/, "[\s\S]*" is not valid JSON$/,"");return[{...n,severity:"error",message:r}]}}function Ru(e){let t=[];return e.split(`
`).forEach((n,r)=>{if(n.trim())try{JSON.parse(n)}catch(a){t.push({line:r+1,severity:"error",message:`Not JSON: ${gr(a)}`})}}),t}function If(e){let t=new dn,n=os(e,{lineCounter:t,prettyErrors:!1,uniqueKeys:!0,logLevel:"silent"});return{docs:Array.isArray(n)?n:[],lineCounter:t}}function qf(e,t=0){if(!e.trim())return[];let{docs:n,lineCounter:r}=If(e),a=[];for(let o of n)for(let[s,l]of[[o.errors,"error"],[o.warnings,"warn"]])for(let d of s){let c=r.linePos(d.pos[0]);a.push({line:c.line+t,col:c.col,severity:l,message:d.message.split(`
`)[0]})}let i=/^\t+/m.exec(e);return i&&!a.some(o=>o.message.includes("Tab"))&&a.push({...Gr(e,i.index),severity:"error",message:"YAML cannot indent with tabs"}),a}function _u(e){let{docs:t}=If(e),n=t.map(r=>{try{return r.toJS({maxAliasCount:100})}catch{return}});return n.some(r=>r!==void 0)?n.map(r=>Id(r??null)).join('<hr class="fe-yaml-sep">'):Ue(e,"yaml")}function Fu(e){let t=[],n=e.split(`
`),r=0;if(n[0]?.trim()==="---"){let o=n.findIndex((s,l)=>l>0&&/^(---|\.\.\.)\s*$/.test(s));o===-1?t.push({line:1,severity:"error",message:"The front matter opened here is never closed with ---"}):(t.push(...qf(n.slice(1,o).join(`
`),1).map(s=>({...s,severity:"warn"}))),r=o+1)}let a=null,i=0;for(let o=r;o<n.length;o++){let s=n[o],l=/^\s{0,3}(`{3,}|~{3,})/.exec(s);if(l){a?l[1][0]===a.mark[0]&&l[1].length>=a.mark.length&&!s.slice(l[0].length).trim()&&(a=null):a={mark:l[1],line:o+1};continue}if(a)continue;let d=/^(#{1,6})\s/.exec(s);if(d){let c=d[1].length;i&&c>i+1&&t.push({line:o+1,severity:"warn",message:`Heading jumps from level ${i} to ${c}`}),i=c}}return a&&t.push({line:a.line,severity:"warn",message:"This code block is never closed, so the rest of the file reads as code"}),t}var Bu=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Pf=new Set(["p","li","td","th","tr","thead","tbody","tfoot","option","optgroup","dt","dd","html","head","body","colgroup","caption","rt","rp"]);function Ku(e){let t=[],n=[],r=/<!--[\s\S]*?(?:-->|$)|<(script|style|textarea|title)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)|<(\/?)([a-zA-Z][\w:-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*?(\/?)>/g;for(let a=r.exec(e);a;a=r.exec(e)){if(a[0].startsWith("<!--")){a[0].endsWith("-->")||t.push({...Gr(e,a.index),severity:"error",message:"This comment is never closed"});continue}if(a[1]){new RegExp(`</${a[1]}\\s*>$`,"i").test(a[0])||t.push({...Gr(e,a.index),severity:"error",message:`<${a[1].toLowerCase()}> is never closed`});continue}let i=a[3].toLowerCase();if(Bu.has(i)||a[4]==="/")continue;let o=Gr(e,a.index);if(!a[2]){n.push({name:i,line:o.line});continue}let s=n.map(l=>l.name).lastIndexOf(i);if(s===-1){t.push({...o,severity:"error",message:`</${i}> closes nothing that is open`});continue}for(let l of n.splice(s).slice(1))Pf.has(l.name)||t.push({line:l.line,severity:"warn",message:`<${l.name}> is closed implicitly by </${i}> on line ${o.line}`})}for(let a of n)Pf.has(a.name)||t.push({line:a.line,severity:"warn",message:`<${a.name}> is never closed`});return t}function Wu(e,t){let n=`<base href="${w(t)}">`,r=/<head[^>]*>/i.test(e)?e.replace(/<head([^>]*)>/i,`<head$1>${n}`):n+e;return`<iframe class="fe-html-frame" sandbox="allow-same-origin" title="Rendered page" srcdoc="${w(r)}"></iframe>`}var Vn=(e,t)=>(n,r)=>{try{return e(n,r)}catch(a){return`<div class="notice fe-ql-note">Could not render this file (${w(gr(a))}), so here is its text.</div>${Ue(n,t)}`}},Vu=[{id:"markdown",label:"Markdown",exts:[...tr],rich:Vn((e,t)=>Ot(e,t),"md"),check:Fu},{id:"json",label:"JSON",exts:["json","jsonc","json5"],rich:Vn(e=>{try{return JSON.parse(e),uo(e)}catch{return Ue(e,"jsonc")}},"json"),check:ju},{id:"jsonl",label:"JSON Lines",exts:["jsonl","ndjson"],rich:Vn(e=>qd(e),"json"),check:Ru},{id:"yaml",label:"YAML",exts:["yaml","yml"],rich:Vn(e=>_u(e),"yaml"),check:e=>qf(e)},{id:"html",label:"HTML",exts:["html","htm","xhtml"],rich:Vn(Wu,"html"),check:Ku},{id:"diff",label:"Diff",exts:["diff","patch"],rich:Vn(Df,"diff"),check:e=>hi(e).problems.map(t=>({...t,severity:"warn"}))}];function mi(e,t,n,r){let a=Ln(e);if(a)return a;if(vr.has(t)){let o=ya(e,t);return o?wr(o.head,o.rows,o.num):Ln("")}let i=ps(t);return i?.id==="html"&&r==="page"?Ue(e,t):i?.id==="json"&&r==="preview"?t==="json"?uo(e):Ue(e,t):i?i.rich(e,n):Ue(e,t)}function ps(e){let t=e.toLowerCase();return Vu.find(n=>n.exts.includes(t))??null}var Uu=[[/^docx|^docm/,"A zip of XML. The text is word/document.xml, pictures are in word/media."],[/^xlsx|^xlsm/,"A zip of XML. Each sheet is in xl/worksheets, shared text in xl/sharedStrings.xml."],[/^pptx/,"A zip of XML. Each slide is in ppt/slides, pictures in ppt/media."],[/^od[tsp]/,"A zip of XML. The text is content.xml."],[/^apk|^aab/,"A zip. classes.dex is the code, res the layouts and pictures, AndroidManifest.xml the permissions."],[/^ipa/,"A zip. The app is the folder in Payload."],[/^jar|^war/,"A zip of compiled Java classes. META-INF/MANIFEST.MF names the one that starts."],[/^crx|^xpi|^vsix/,"A zip. manifest.json or package.json says what it adds."],[/^epub/,"A zip of web pages. The .opf file lists them in order."],[/^whl/,"A zip of Python files. METADATA names what it needs."],[/^pkg|^xar/,"A macOS installer. Distribution says what it asks, each .pkg folder holds a Payload."],[/^deb/,"An ar file. control.tar is about the package, data.tar is what it installs."]],Gu=[/^word\/document\.xml$/,/^xl\/workbook\.xml$/,/^ppt\/presentation\.xml$/,/^content\.xml$/,/^AndroidManifest\.xml$/,/^META-INF\/MANIFEST\.MF$/,/^Distribution$/,/^(package|manifest)\.json$/,/\.opf$/,/^[^/]*\/?readme(\.\w+)?$/i],gi=2e3,Yu=300,Ju=64,jf=e=>/\.([^./]+)$/.exec(e)?.[1].toLowerCase()??"",hs=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0));function Xu(e){if(e.length>15e5||(e.match(/\n/g)?.length??0)>e.length/400)return e;let t=0;return e.replace(/>\s*</g,`>
<`).split(`
`).map(n=>{/^<\//.test(n)&&(t=Math.max(0,t-1));let r="  ".repeat(t)+n;return/^<[^!?/]/.test(n)&&!/\/>$/.test(n)&&!/<\/[^<>]+>$/.test(n)&&t++,r}).join(`
`)}function Zu(e,t=6){let n=new Set;for(let r of[1,2])for(let a=0;a<r;a++){let i="";for(let o=a;o<=e.length;o+=r){let s=e[o];if(s>=32&&s<127&&(r===1||e[o+1]===0)){i+=String.fromCharCode(s);continue}if(i.length>=t&&n.add(i),i="",n.size>=Yu)return[...n]}}return[...n]}function Qu(e,t=Ju){let n=[];for(let r=0;r<e.length&&n.length<t;r+=16){let a=[...e.subarray(r,r+16)];n.push(`${r.toString(16).padStart(6,"0")}  ${a.map(i=>i.toString(16).padStart(2,"0")).join(" ").padEnd(47)}  ${a.map(i=>i>=32&&i<127?String.fromCharCode(i):"\xB7").join("")}`)}return n.join(`
`)}function ms(e){let t=Zu(e);return`<div class="fe-hex">${t.length?`<div class="sect" data-level="group">Text inside</div><pre class="fe-hex-s">${w(t.join(`
`))}</pre>`:""}<div class="sect" data-level="group">First bytes</div><pre class="fe-hex-b">${w(Qu(e))}</pre></div>`}function ev(e){let t={name:"",path:"",kids:new Map,size:0,n:0};for(let n of e){let r=t,a=n.name.split("/");n.dir||(t.size+=n.size,t.n++),a.forEach((i,o)=>{let s=r.kids.get(i);s||r.kids.set(i,s={name:i,path:a.slice(0,o+1).join("/"),kids:new Map,size:0,n:0}),n.dir||(s.size+=n.size,s.n++),r=s}),n.dir||(r.file=n)}return t}async function Rf(e,t){e.innerHTML=Nt("loading","Reading\u2026");let n=()=>e.isConnected&&e.firstElementChild===r,r=document.createElement("div");r.className="fe-ar";let a,i=e.firstElementChild;try{a=await Re.archive(t)}catch(k){e.firstElementChild===i&&(e.innerHTML=Nt("failed",Ce(k,"Opening it")));return}if(e.firstElementChild!==i)return;let o=jf(t),s=Uu.find(([k])=>k.test(o))?.[1]??"",l=a.entries.filter(k=>!/(^|\/)(\._[^/]*|__MACOSX(\/.*)?)$/.test(k.name)),d=ev(l);r.innerHTML=`<div class="fe-ar-side">
      <div class="fe-ar-h"><b>${d.n.toLocaleString("en")} file${d.n===1?"":"s"}</b>${d.size?`<span>${Qe(d.size)} unpacked</span>`:""}${a.capped?"<span>first 20,000</span>":""}</div>
      ${d.n>12?'<input type="search" class="tb" data-size="sm" data-lead="search" placeholder="Filter" spellcheck="false" autocomplete="off" aria-label="Filter the files inside">':""}
      <div class="fe-ar-list"></div>
      ${s?`<p class="fe-ar-about">${w(s)}</p>`:""}
    </div><div class="fe-ar-main"></div>`,e.replaceChildren(r);let c=r.querySelector(".fe-ar-list"),h=r.querySelector(".fe-ar-main"),f=r.querySelector("input"),u=new Set,g=k=>{for(let E of k.kids.values())E.kids.size&&(u.add(E.path),g(E))},p=k=>{let E=[...k.kids.values()];E.length===1&&E[0].kids.size&&(u.add(E[0].path),p(E[0]))};d.n<=40?g(d):p(d);let v="",y=()=>{let k=(f?.value??"").trim().toLowerCase(),E=[],M=(T,N,P)=>`<button type="button" class="row fe-ar-row${T.path===v?" on":""}" data-file="${w(T.path)}" style="--depth:${N}" title="${w(T.path)}"><span class="fe-ar-chev"></span>${xa(T.path)}<span>${w(P)}</span><em>${T.size?Qe(T.size):""}</em></button>`,A=(T,N)=>{for(let P of[...T.kids.values()].sort((q,j)=>+!q.kids.size-+!j.kids.size||q.name.localeCompare(j.name))){if(E.length>gi)return;if(P.file){E.push(M(P,N,P.name));continue}let q=u.has(P.path);E.push(`<button type="button" class="row fe-ar-row" data-dir="${w(P.path)}" aria-expanded="${q}" style="--depth:${N}" title="${w(P.path)}"><span class="fe-ar-chev">${bt}</span>${Td(P.name)}<span>${w(P.name)}</span><em>${P.n||""}</em></button>`),q&&A(P,N+1)}};if(k){for(let T of l)if(!T.dir&&T.name.toLowerCase().includes(k)&&E.push(M({name:T.name,path:T.name,kids:new Map,size:T.size,n:1},0,T.name)),E.length>gi)break}else A(d,0);c.innerHTML=E.slice(0,gi).join("")+(E.length>gi?'<div class="fe-hint">More, with a filter</div>':"")||Nt("filtered","Nothing matches",{inline:!0})};async function S(k){v=k,c.querySelectorAll("[data-file]").forEach(T=>T.classList.toggle("on",T.dataset.file===k));let E=jf(k),M=`<div class="fe-ar-name"><b>${w(k.split("/").pop())}</b><span>${w(k)}</span></div>`;h.innerHTML=M+Nt("loading","Reading\u2026");let A;try{let T=await Re.archiveFile(t,k);if(v!==k||!n())return;let N=hs(T.base64),P=new TextDecoder().decode(N),q=T.cut?`<div class="notice fe-ql-note">The first ${Qe(N.length)} of ${Qe(T.size)}</div>`:"";mr.has(E)&&E!=="svg"&&!T.cut?A=`<div class="fe-ar-pic"><img alt="" src="data:image/${E==="jpg"?"jpeg":E==="ico"?"x-icon":E};base64,${T.base64}"></div>`:N.length&&Tn(P)?A=q+ms(N):A=q+mi(/^(xml|rels|opf|plist|xhtml|svg|vml|ncx)$/.test(E)||/^\s*<\?xml/.test(P)?Xu(P):P,/^(md|html?|xhtml)$/.test(E)||/^\s*<\?xml/.test(P)?"xml":E,"","preview")}catch(T){if(v!==k||!n())return;A=Nt("failed",Ce(T,"Reading it"))}h.innerHTML=M+A,h.scrollTop=0}c.addEventListener("click",k=>{let E=k.target.closest(".fe-ar-row");if(!E)return;if(E.dataset.file){S(E.dataset.file);return}let M=E.dataset.dir;u.delete(M)||u.add(M),y(),c.querySelector(`[data-dir="${CSS.escape(M)}"]`)?.focus({preventScroll:!0})}),ha(c,".fe-ar-row",{wrap:!1}),f?.addEventListener("input",y);let x=Gu.map(k=>l.find(E=>!E.dir&&k.test(E.name))).find(Boolean)??(d.n===1?l.find(k=>!k.dir):void 0);if(x)for(let k=x.name.indexOf("/");k>0;k=x.name.indexOf("/",k+1))u.add(x.name.slice(0,k));y(),x?S(x.name):h.innerHTML=Nt("empty","Pick a file")}var gs="bfb-frame-key";window!==top&&parent===top&&window.addEventListener("keydown",e=>{let t=e.target;if(e.key!=="Escape"&&t?.closest?.("a[href], button, input, select, textarea, summary, video, audio, [contenteditable]"))return;let{key:n,code:r,shiftKey:a,altKey:i,metaKey:o,ctrlKey:s}=e;setTimeout(()=>{e.defaultPrevented||parent.postMessage({type:gs,key:n,code:r,shiftKey:a,altKey:i,metaKey:o,ctrlKey:s},"*")})});var tv=8*1024*1024,Ff=new Set(["pdf"]),Bf=new Set(["mp4","m4v","webm","ogv","mov"]),Kf=new Set(["mp3","wav","ogg","m4a","aac","flac"]),Wf=new Set(["ttf","otf","woff","woff2"]),nv=e=>mr.has(e)||Ff.has(e)||Bf.has(e)||Kf.has(e)||Wf.has(e),rv=e=>nv(e)||fa.has(e)||mo.has(e)||vr.has(e)||Nd.has(e)||e==="json",av=e=>new Promise(t=>chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:"com.better_file_browser.ghostty",payload:{action:"open_file",path:e}},n=>t(!chrome.runtime.lastError&&!!n?.ok&&n.response?.success===!0)));function iv(e){let t="The quick brown fox jumps over the lazy dog 0123456789",n=[14,20,28,40,56];return`<style>@font-face{font-family:'bfb-spec';src:url("${w(e)}")}</style>
    <div class="fe-ql-font">
      ${n.map(r=>`<div style="--fs:${r}px">${t}</div>`).join("")}
      <div style="--fs:30px">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz</div>
    </div>`}var _f=new Map,us=!1;function Vf(e){let{body:t,modes:n}=e;n.innerHTML=Nn("",[{value:"page",icon:O.eye,hint:"Show the rendered page"},{value:"src",icon:O.fmtCode,hint:"Show the HTML source"}],"View"),rn(n);let r=n.firstElementChild,a=()=>{};r.addEventListener("change",()=>{us=r.value==="src",n.querySelector(":focus-visible")||document.activeElement?.blur(),a()});let i=null,o=0,s=null,l=null;t.classList.add("fe-fv"),t.addEventListener("scroll",()=>{i&&_f.set(i.href,t.scrollTop)}),t.addEventListener("click",S=>{let x=S.target.closest(".fe-ql-table th");if(!x||!s)return;let k=parseInt(x.dataset.col);l=l?.col===k?{col:k,dir:l.dir==="asc"?"desc":"asc"}:{col:k,dir:"asc"},t.innerHTML=wr(s.head,Pd(s.rows,k,l.dir,s.num.has(k)),s.num,l)}),d();function d(){t.tabIndex=-1,window.addEventListener("blur",()=>setTimeout(()=>{let S=document.activeElement;S?.matches(".fe-ql-pdf")&&t.contains(S)&&t.focus({preventScroll:!0})}),{signal:e.signal}),window.addEventListener("message",S=>{let x=t.querySelector("iframe.fe-ql-html");x&&S.source===x.contentWindow&&S.data?.type===gs&&e.onKey?.($o(S.data))},{signal:e.signal})}let c=(S,x={})=>(t.innerHTML=`<div class="fe-ql-center"><div class="notice fe-ql-note"${x.tone?` data-tone="${x.tone}"`:""}>${S}</div>${x.act?`<button type="button" class="btn fe-ql-${x.act}" title="${x.title}">${x.icon}${x.label}</button>`:""}</div>`,t.querySelector("button"));function h(){o++,i=null,s=null,l=null,n.hidden=!0,e.pic&&(e.pic.hidden=!0,e.pic.replaceChildren()),t.innerHTML=""}function f(S){h(),i=S;let x=o,k=Fl(S);if(mr.has(k)){let M=decodeURIComponent(new URL(S.href,location.href).pathname);t.innerHTML='<div class="fe-ql-imgwrap"></div>',Na(t.querySelector(".fe-ql-imgwrap"),{href:S.href,name:S.name,path:M,notify:e.notify,openNative:av,bar:e.pic,onSize:A=>{x===o&&e.onSize?.(A)},openMore:A=>vi(A,M,!1,ui(Rt()),e.notify)}),e.pic&&(e.pic.hidden=!1),e.onPicture?.();return}if(Ff.has(k)){t.innerHTML=`<embed class="fe-ql-pdf" src="${w(S.href)}" type="application/pdf">`;return}if(Bf.has(k)){t.innerHTML=`<div class="fe-ql-media-wrap"><video class="fe-ql-media" src="${w(S.href)}" controls autoplay muted></video></div>`;return}if(Kf.has(k)){t.innerHTML=`<div class="fe-ql-center"><audio src="${w(S.href)}" controls></audio></div>`;return}if(Wf.has(k)){t.innerHTML=iv(S.href);return}let E=decodeURIComponent(new URL(S.href,location.href).pathname);if(fa.has(k)){Rf(t,E);return}if(!rv(k)){u(S,k,E,x);return}g(S,k,x)}async function u(S,x,k,E){x&&Re.unmapped(k),c("Loading\u2026");let M=await Re.fileHead(k).catch(()=>null);if(E!==o)return;let A=M&&hs(M.base64);if(!A?.length||!Tn(new TextDecoder().decode(A))){g(S,x,E);return}e.onBinary?.(),t.innerHTML=ms(A)}function g(S,x,k){if(S.rawBytes>tv){c(`This file is ${Qe(S.rawBytes)}, so it may render slowly.`,{act:"force",title:"Render despite the size",icon:O.eye,label:"Load anyway"}).addEventListener("click",()=>void p(S,x,k));return}p(S,x,k)}async function p(S,x,k){c("Loading\u2026");try{let E=await $r(S.href);if(k!==o)return;e.onText?.(E,zc(Ac(E,x,S.href,S.rawBytes>=0?S.rawBytes:void 0))),v(S,E,x)}catch(E){if(k!==o)return;console.error("[BFB] preview failed:",S.href,E);let M=E instanceof Ft&&E.code==="context-invalidated";(M?c("The extension was reloaded; this page needs a refresh.",{tone:"danger",act:"retry",title:"Reload this page",icon:O.refresh,label:"Refresh page"}):c("Could not read file.",{tone:"danger",act:"retry",title:"Try reading the file again",icon:O.refresh,label:"Retry"})).addEventListener("click",()=>{M?Af():p(S,x,k)})}}function v(S,x,k){let E=Ln(x);if(E){Tn(x)&&e.onBinary?.(),t.innerHTML=`<div class="fe-ql-center">${E}</div>`;return}if(vr.has(k)&&(s=ya(x,k),!s)){t.innerHTML=`<div class="fe-ql-center">${Ln("")}</div>`;return}if(ps(k)?.id==="html"){y(S,x);return}t.innerHTML=s?wr(s.head,s.rows,s.num):mi(x,k,S.href,"preview"),t.querySelectorAll(".fe-md a[href]:not(.fe-md-anchor)").forEach(A=>{A.target="_blank",A.rel="noopener"});let M=_f.get(S.href);M&&(t.scrollTop=M)}function y(S,x){n.hidden=!1,r.value=us?"src":"page",t.innerHTML=us?Ue(x,"html"):'<iframe class="fe-ql-html" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe>';let k=t.querySelector("iframe.fe-ql-html");k&&(k.src=S.href),a=()=>y(S,x)}return{show:f,clear:h}}var ws={w:560,h:420},wi={w:280,h:160},vs=72,Uf=28,Gf=Te("bfb-peek-size-v1",ws,e=>{let t=e;return!!t&&Number.isFinite(t.w)&&Number.isFinite(t.h)&&t.w>=wi.w&&t.h>=wi.h}),xs={notify:()=>{},openTab:()=>{}};var bi=new Map,ov=0;function bs(e){e.style.setProperty("--peek-n",String(++ov)),e.contains(document.activeElement)||e.focus({preventScroll:!0})}function Yf(e,t,n){e.style.left=`${Math.round(Math.max(vs-e.offsetWidth,Math.min(t,innerWidth-vs)))}px`,e.style.top=`${Math.round(Math.max(0,Math.min(n,innerHeight-vs/2)))}px`}function Jf(e,t,n){e.style.width=`${Math.round(Math.max(wi.w,Math.min(t,innerWidth-e.offsetLeft-8)))}px`,e.style.height=`${Math.round(Math.max(wi.h,Math.min(n,innerHeight-e.offsetTop-8)))}px`}var sv=e=>({name:e.split("/").pop()??e,href:xn(e),isDir:!1,isParent:!1,isHidden:!1,rawBytes:-1,dateMs:NaN,dateStr:""});function lv(e,t){let n=e.split("/").filter(Boolean).pop()??e,r=document.activeElement,a=document.createElement("div");a.className="panel fe-peek",a.setAttribute("role","dialog"),a.setAttribute("aria-label",n),a.tabIndex=-1,a.dataset.path=e,a.innerHTML=`<header class="bar fe-peek-head"><span class="fe-peek-ico">${xa(e)}</span><b class="fe-peek-name" title="${w(e)}">${w(n)}</b><span data-modes hidden></span>${t.extra??""}<button type="button" class="btn" data-icon data-size="sm" data-act="tab" title="Open as tab" aria-label="Open as tab">${O.tab}</button><button type="button" class="btn" data-icon data-size="sm" data-act="close" title="Close (Esc)" aria-label="Close">${O.close}</button></header><div class="fe-peek-body"></div><div class="fe-peek-rz"></div>`;let i=new AbortController,o=()=>{let d=a.contains(document.activeElement);i.abort(),t.onGone?.(),a.remove(),d&&r?.isConnected&&r.focus({preventScroll:!0})},s=a.querySelector(".fe-peek-body");return Vf({body:s,modes:a.querySelector("[data-modes]"),notify:xs.notify,onText:()=>requestAnimationFrame(()=>t.onShown?.(s)),onKey:d=>{d==="Esc"&&o()},signal:i.signal}).show(sv(e)),a.addEventListener("click",d=>{let c=d.target.closest("[data-act]")?.dataset.act;c==="close"?o():c==="tab"&&xs.openTab(e)}),{el:a,close:o}}function Xf(e,t){xs.makeRoom?.();let n=bi.get(e);if(n?.isConnected)return bs(n),n;let{el:r}=lv(e,{onGone:()=>bi.delete(e)});(document.getElementById("fe")??document.body).append(r);let a=Gf.get(),i=bi.size;return r.style.width=`${Math.min(a.w,innerWidth-16)}px`,r.style.height=`${Math.min(a.h,innerHeight-16)}px`,Yf(r,t?.x??innerWidth-a.w-48-i*Uf,t?.y??72+i*Uf),bi.set(e,r),bs(r),r.addEventListener("pointerdown",()=>bs(r),!0),r.querySelector(".fe-peek-head").addEventListener("pointerdown",o=>{let s=o;if(s.button!==0||s.target.closest("button, a, [data-modes]"))return;let l=r.offsetLeft,d=r.offsetTop;ga(s,"grabbing",(c,h)=>Yf(r,l+c,d+h),()=>{})}),Sn(r.querySelector(".fe-peek-rz"),{axis:"xy",label:"Resize the preview",size:()=>({w:r.offsetWidth,h:r.offsetHeight}),apply:(o,s)=>Jf(r,o,s),commit:()=>Gf.set({w:r.offsetWidth,h:r.offsetHeight}),reset:()=>Jf(r,ws.w,ws.h)}),r}var C3=hr("bfb-peek-inline-h-v1",360,e=>e>=140);var dv=[{id:"zed",label:"Open in Zed"},{id:"vscode",label:"Open in VS Code"},{id:"finder",label:"Open in Finder"}],cv=`Run with bash (files): bash
Add to VS Code: & code --add`,fv=`Show contents: cat
Run with bash: bash
Add to VS Code: & code --add`,pv="Show contents (files): cat",hv=e=>e.name==="Show contents"&&e.cmd==="cat"&&e.terminal!==!1&&e.filesOnly===!0&&e.color===void 0;function mv(e){return(typeof e!="string"||e===fv?cv:e).split(`
`).map(t=>t.trim()).filter(t=>t&&t!==pv).flatMap(t=>{let n=t.indexOf(":");if(n<1)return[];let r=t.slice(0,n).trim(),a=/\s*\(files\)$/i.test(r),i=r.replace(/\s*\(files\)$/i,""),o=t.slice(n+1).trim(),s=!o.startsWith("&");return s||(o=o.slice(1).trim()),i&&o?[{name:i,cmd:o,terminal:s,...a?{filesOnly:a}:{}}]:[]})}function ui(e){if(!Array.isArray(e.openWith))return mv(e.openWithCmds);let t=new Set;return e.openWith.filter(n=>!!n&&typeof n.name=="string"&&typeof n.cmd=="string"&&!gv(n)).filter(n=>{let r=n.name.trim().toLowerCase();return!t.has(r)&&!!t.add(r)}).map(n=>({name:n.name,cmd:n.cmd,terminal:n.terminal!==!1,...n.filesOnly?{filesOnly:!0}:{},...typeof n.color=="string"?{color:n.color}:{}})).filter(n=>!hv(n))}function gv(e,t=[]){let n=e.name.trim(),r=e.cmd.trim();if(!n)return"Needs a name";if(!r)return"Needs a command";if(/[\n\r]/.test(e.cmd))return"Keep it to one line";if(r.startsWith("&"))return"Use the Window switch instead of &";if(t.some(o=>o.name.trim().toLowerCase()===n.toLowerCase()))return"Another command has this name";let a="",i=!1;for(let o=0;o<r.length;o++){let s=r[o];if(a)s===a[0]?a="":s==="\\"&&(a==='"'||a==="'$")&&o++;else if(s==="\\"){if(o===r.length-1)return"Ends in a backslash";o++}else if(s==="$"&&r[o+1]==="'")a="'$",o++;else if(s==='"'||s==="'")a=s;else if(s==="#"&&(o===0||/\s/.test(r[o-1]))){i=!0;break}}return a?"A quote is left open":i?"A # comment would hide the path":/[;|&]\s*$/.test(r)?"Ends in ; | or &, so the path is lost":""}var uv=e=>`<i class="fe-ow-dot" style="--c:${po(e)}" aria-hidden="true"></i>`;function vv(e,t=!1){return dv.map(n=>`<div class="row fe-ctx-item" data-act="ow:${n.id}">${O.external}<span>${n.label}</span></div>`).join("")+wv(e,t)}var Zf="Show contents",bv=(e,t)=>!t&&!e.some(n=>n.name.trim().toLowerCase()===Zf.toLowerCase());function wv(e,t=!1){return(bv(e,t)?`<div class="row fe-ctx-item" data-act="ow:peek">${O.eye}<span>${Zf}</span></div>`:"")+e.map((r,a)=>t&&r.filesOnly?"":`<div class="row fe-ctx-item" data-act="ow:#${a}" title="${w(r.cmd)} <path>${r.terminal?", in Ghostty":", in the background"}">${r.color?uv(r.color):O.terminal}<span>${w(r.name)}</span></div>`).join("")}function xv(e,t,n,r){let a=e.replace(/^ow:/,"");if(a==="peek"){Xf(t);return}let i=a.startsWith("#")?n[Number(a.slice(1))]:null,o=i?{action:"run_with",path:t,cmd:i.cmd,terminal:i.terminal}:{action:"open_with",path:t,target:a};chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:"com.better_file_browser.ghostty",payload:o},s=>{chrome.runtime.lastError||!s?.ok?r("Could not open it. Is the launcher installed (native/install.sh)?"):s.response?.success===!1&&r(`Could not open it: ${s.response.error}`)})}function Hc(e,t){return`<span class="fe-split"><button type="button" class="btn" data-icon ${e} title="Open in the default app">${O.external}</button><button type="button" class="btn fe-split-more" data-icon ${t} title="Other ways to open it" aria-label="Other ways to open it" aria-haspopup="menu">${O.chevronDown}</button></span>`}function vi(e,t,n,r,a){let i=document.createElement("div");i.className="fe-ctx fe-export-menu",i.innerHTML=vv(r,n);let o=He(i,{kind:"popover",anchor:e,align:"end",role:"menu",group:"menu",label:"Open with"});i.addEventListener("click",s=>{let l=s.target.closest("[data-act]")?.dataset.act;l&&(o.close("pick"),xv(l,t,r,a))})}(()=>{let e=p=>String(p).replace(/[&<>"]/g,v=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[v]),t=p=>e(p).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>"),n=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,r={find:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',out:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 8h9"/></svg>',in:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 8h9M8 3.5v9"/></svg>',width:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 3v10M14 3v10M4.5 8h7M6 6l-2 2 2 2M10 6l2 2-2 2"/></svg>',all:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg>',copy:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M3 10.5V3.8C3 3.4 3.4 3 3.8 3h6.7"/></svg>',save:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>',expand:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"/></svg>',reset:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.5-3.6M3 2.5v2.5h2.5"/></svg>'},a=p=>`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;Object.assign(r,{tidy:a('<rect x="1.5" y="2" width="5.5" height="3.5" rx="1"/><rect x="9" y="10.5" width="5.5" height="3.5" rx="1"/><path d="M4.25 5.5v2.75h7.5v2.25"/>'),packed:a('<rect x="5.25" y="2" width="5.5" height="3.5" rx="1"/><rect x="1.5" y="10.5" width="5" height="3.5" rx="1"/><rect x="9.5" y="10.5" width="5" height="3.5" rx="1"/><path d="M6.8 5.5 4.2 10.5M9.2 5.5l2.6 5"/>'),down:a('<path d="M8 2.5v11M4 9.5l4 4 4-4"/>'),right:a('<path d="M2.5 8h11M9.5 4l4 4-4 4"/>'),curved:a('<path d="M2.5 13.5C2.5 6.5 13.5 9.5 13.5 2.5"/>'),square:a('<path d="M2.5 13.5V10a2 2 0 0 1 2-2h7a2 2 0 0 0 2-2V2.5"/>'),navigate:a('<path d="M3.5 2.5 12.5 7l-4 1.2-1.7 4.3z"/>'),focus:a('<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2"/>'),walk:a('<path d="M3.5 3.5v9l6.5-4.5z"/><path d="M12.5 3.5v9"/>'),look:a('<path d="M8 2.5a5.5 5.5 0 1 0 0 11c.9 0 1.3-.6 1.3-1.2 0-.8-.6-1-.6-1.8 0-.6.5-1 1.1-1h1.4a2.3 2.3 0 0 0 2.3-2.3c0-2.6-2.5-4.7-5.5-4.7z"/><circle cx="5.3" cy="7.2" r=".7"/><circle cx="7.6" cy="5.1" r=".7"/><circle cx="10.4" cy="5.7" r=".7"/>'),panel:a('<rect x="2" y="2.5" width="12" height="11" rx="1.5"/><path d="M10 2.5v11"/>'),code:a('<path d="M6 4.5 2.5 8 6 11.5M10 4.5l3.5 3.5-3.5 3.5"/>'),caret:'<svg class="dl-caret" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6.5 8 9.5l3-3"/></svg>',close:a('<path d="M4 4l8 8M12 4l-8 8"/>'),diagram:a('<rect x="1.5" y="2" width="5.5" height="4" rx="1"/><rect x="9" y="10" width="5.5" height="4" rx="1"/><path d="M4.25 6v2.5a1.5 1.5 0 0 0 1.5 1.5H9"/>'),fsvg:a('<circle cx="3.5" cy="12.5" r="1.5"/><circle cx="12.5" cy="3.5" r="1.5"/><path d="M5 12.5c4 0 2-9 6-9"/>'),fpng:a('<rect x="2" y="3" width="12" height="10" rx="1.5"/><circle cx="6" cy="6.5" r="1.2"/><path d="m2.5 12 4-3.5 2.5 2 2-1.5 3 2.5"/>'),fpdf:a('<path d="M4 2h5.5L12.5 5v9H4z"/><path d="M9.5 2v3h3M6 9h4.5M6 11.5h3"/>'),fmd:a('<rect x="1.5" y="3.5" width="13" height="9" rx="1.5"/><path d="M4 10.5v-5l2 2.5 2-2.5v5M11.5 5.5v5M10 9l1.5 1.5L13 9"/>'),ftxt:a('<path d="M3 4h10M3 7h10M3 10h7M3 13h5"/>')});let i=p=>String(p??"").replace(/<br\s*\/?>/gi," \xB7 ").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim(),o=p=>String(p??"").split(/<br\s*\/?>/i).map(i).filter(Boolean),s=p=>p.replace(/^[^\p{L}\p{N}]+/u,""),l=0,d=null;function c(p){let v=(p??"").split(`
`),y=[],S=[],x="",k=null,E=[],M=q=>q.toLowerCase().replace(/[^\w\- ]+/g,"").trim().replace(/ /g,"-");for(let q=0;q<v.length;q++){let j=v[q];if(k!==null){j.startsWith("```")?(S.push({section:x,lang:k,lines:E}),k=null,E=[]):E.push(j);continue}if(j.startsWith("```")){k=j.slice(3).trim();continue}let ne=j.match(/^#{1,4}\s+(.*)/);if(ne){x=ne[1].trim();continue}if(j.startsWith("|")&&v[q+1]&&/^\|[\s:|-]+\|$/.test(v[q+1].trim())){let J=X=>X.trim().replace(/^\||\|$/g,"").split("|").map(se=>se.trim()),oe={section:x,anchor:M(x),headers:J(j),rows:[]};for(q+=2;q<v.length&&v[q].startsWith("|");q++)oe.rows.push(J(v[q]));q--,y.push(oe)}}let A=S.find(q=>!q.lang&&q.lines.some(j=>j.includes("\u25BC")))?.lines??[],T=y.find(q=>/legend/i.test(q.section)),N=new Map((T?.rows??[]).map(q=>[q[1]?.toLowerCase(),{mark:q[0],name:q[1],meaning:q[2]}])),P=q=>new RegExp(`(^|[^\\w])${q}([^\\w]|$)`);return{legend:N,rowsFor(q){if(!q)return[];let j=P(q);return y.filter(ne=>ne!==T).flatMap(ne=>ne.rows.filter(J=>J.some(oe=>j.test(oe))).map(J=>({t:ne,r:J})))},pathFor(q){if(!q)return[];let j=P(q),ne=A.findIndex(oe=>j.test(oe));if(ne<0)return[];let J=[];for(let oe=ne+1;oe<A.length&&/^\s+[│├]/.test(A[oe]);oe++){let X=A[oe].replace(/[│├└─]+/g," ").replace(/\s*▶\s*/g," \u2192 ").replace(/\s+/g," ").trim();X&&J.push(X)}return J}}}function h(p){if(p.length<3)return"M"+p.map(E=>`${E.x},${E.y}`).join("L");let v=`M${p[0].x},${p[0].y}`,y=p[0].x,S=p[0].y,x=p[1].x,k=p[1].y;v+=`L${(5*y+x)/6},${(5*S+k)/6}`;for(let E=2;E<p.length;E++){let{x:M,y:A}=p[E];v+=`C${(2*y+x)/3},${(2*S+k)/3} ${(y+2*x)/3},${(S+2*k)/3} ${(y+4*x+M)/6},${(S+4*k+A)/6}`,y=x,S=k,x=M,k=A}return v+=`C${(2*y+x)/3},${(2*S+k)/3} ${(y+2*x)/3},${(S+2*k)/3} ${x},${k}`,v}function f(p,v=12){let y=`M${p[0].x},${p[0].y}`;for(let x=1;x<p.length-1;x++){let k=p[x-1],E=p[x],M=p[x+1],A=Math.hypot(E.x-k.x,E.y-k.y),T=Math.hypot(M.x-E.x,M.y-E.y),N=Math.min(v,A/2,T/2);if(!N){y+=`L${E.x},${E.y}`;continue}y+=`L${E.x+(k.x-E.x)/A*N},${E.y+(k.y-E.y)/A*N}Q${E.x},${E.y} ${E.x+(M.x-E.x)/T*N},${E.y+(M.y-E.y)/T*N}`}let S=p[p.length-1];return y+`L${S.x},${S.y}`}let u=p=>{let v=5381;for(let y=0;y<p.length;y++)v=(v<<5)+v+p.charCodeAt(y)|0;return(v>>>0).toString(36)+p.length.toString(36)};function g(p,v){let y=++l,S="dl-"+(v.key??"lab")+"-",x=!!v.compact,k=v.store??{get(m,b){try{let $=localStorage.getItem(S+m);return $==null?b:JSON.parse($)}catch{return b}},set(m,b){try{localStorage.setItem(S+m,JSON.stringify(b))}catch{}}},E=typeof v.mermaid=="function"?null:v.mermaid??window.mermaid,M=async()=>(E||(E=await v.mermaid()),E.__dlInit||(E.initialize({startOnLoad:!1,securityLevel:"strict"}),E.__dlInit=!0),E.__dlPrimed||(await E.mermaidAPI.getDiagramFromText(v.src).catch(()=>{}),E.__dlPrimed=!0),E),A=u(v.src),T=(v.src.match(/^\s*(?:flowchart|graph)\s+(TB|TD|BT|RL|LR)\b/m)?.[1]??"TD").replace("TB","TD"),N={layout:k.get("layout","elk"),dir:k.get("dir",T),look:k.get("look","classic"),style:k.get("style","soft"),edges:k.get("edges","curved"),mode:x?"navigate":k.get("mode","navigate")},P=c(v.md),q=(m,b,$)=>`<div class="dl-seg" data-opt="${m}" role="group" aria-label="${b}">${$.map(([L,C,H])=>`<button type="button" data-v="${L}" title="${e(b+": "+H)}" aria-label="${e(H)}">${C}</button>`).join("")}</div>`,j=(m,b,$,L="",C="")=>`<button type="button" class="dl-act${L?"":" dl-icon"}" data-act="${m}" title="${e($)}" aria-label="${e($)}"${C}>${b}${L}</button>`,ne=(m,b,$,L)=>`<div class="dl-menu" data-menu="${m}"><button type="button" class="dl-act dl-menu-btn" aria-haspopup="menu" aria-expanded="false" title="${e($)}" aria-label="${e($)}">${b}${r.caret}</button><div class="dl-menu-list" role="menu" hidden>${L}</div></div>`,J=(m,b,$,L)=>`<button type="button" role="menuitem" ${m} title="${e(L)}">${b}<span><b>${e($)}</b><small>${e(L)}</small></span></button>`,oe=(m,b,$)=>`<div class="dl-menu-sec" data-opt="${m}" role="group" aria-label="${b}"><h4>${b}</h4>${$.map(([L,C,H])=>`<button type="button" role="menuitemradio" data-v="${L}" title="${e(H)}"><span><b>${e(C)}</b><small>${e(H)}</small></span></button>`).join("")}</div>`,X=[["svg",r.fsvg,"SVG","The picture, sharp at any size"],["png",r.fpng,"PNG","The picture as an image, twice the size"],["pdf",r.fpdf,"PDF","One page holding the picture"],["md",r.fmd,"Markdown","The mermaid in a fenced block, to paste in a doc"],["txt",r.ftxt,"Text","The mermaid source alone"]],se=v.themeHost??document.documentElement,de=()=>{p.dataset.tone=se.dataset.theme==="light"?"light":"dark"};de(),p.classList.add("dl"),p.classList.toggle("dl-compact",x),(v.panel===!1||x)&&p.classList.add("dl-nopanel"),v.height&&p.style.setProperty("--dl-height",v.height);let ce=(m,b,$,L)=>`<button type="button" role="tab" data-mode="${m}" title="${e($+": "+L)}">${b}<b>${$}</b></button>`;p.innerHTML=`
      <div class="dl-top">
        ${v.title?`<div class="dl-title"><span class="dl-title-icon">${v.icon??r.diagram}</span><div><b>${e(v.title)}</b><small class="dl-subtitle">${e(v.subtitle??"")}</small></div></div>`:""}
        ${x?"":`<div class="dl-modes" role="tablist" aria-label="How to read the diagram">
          ${ce("navigate",r.navigate,"Navigate","hover and click steps")}
          ${ce("focus",r.focus,"Focus","one step's part of the flow")}
          ${ce("walkthrough",r.walk,"Walk","step through the flow")}
        </div>`}
        <div class="dl-opts">
          ${q("layout","Layout",[["elk",r.tidy,"Tidy, fewer crossing lines and steps in clear lanes"],["dagre",r.packed,"Compact, mermaid's usual layout: tighter, more lines cross"]])}
          ${q("dir","Flow",[["TD",r.down,"Top to bottom"],["LR",r.right,"Left to right"]])}
          ${q("edges","Lines",[["curved",r.curved,"Curved"],["rounded",r.square,"Square, right angles with rounded corners"]])}
          ${x?"":ne("look",r.look,"Colour and shapes",oe("style","Colour",[["soft","Soft","A pale wash of each kind"],["outline","Outline","Plain cards, coloured lines"],["bold","Bold","Solid colours, like sticky notes"]])+oe("look","Shapes",[["classic","Classic","Mermaid's classic shapes"],["neo","Neo","Mermaid's newer, rounder shapes"]]))}
        </div>
        <div class="dl-acts">
          ${j("reset",r.reset,"Put moved boxes back",""," disabled")}
          ${(v.tools??[]).map(m=>j(m.act,m.icon,m.title,m.label??"",m.pressed!=null?` aria-pressed="${m.pressed}"`:"")).join("")}
          ${x||v.panel===!1?"":j("panel",r.panel,"Show or hide the side panel","",' aria-pressed="true"')}
          ${j("raw",r.code,"Show the mermaid text","",' aria-pressed="false"')}
          ${j("copy",r.copy,"Copy the mermaid source")}
          ${ne("export",r.save,"Download",X.map(([m,b,$,L])=>J(`data-export="${m}"`,b,$,L)).join(""))}
          ${v.expand?j("expand",r.expand,"Open large, with the side panel"):""}
          ${v.onClose?j("close",r.close,"Close (Esc)"):""}
        </div>
      </div>
      <div class="dl-main">
        <div class="dl-stage" aria-label="Diagram">
          <div class="dl-world"></div>
          <div class="dl-float dl-find">${r.find}<input type="search" placeholder="Find a step" aria-label="Find a step" autocomplete="off"><kbd>/</kbd><ul role="listbox"></ul></div>
          <div class="dl-float dl-zoom" role="group" aria-label="Zoom">
            <button type="button" data-z="out" title="Zoom out (-)" aria-label="Zoom out">${r.out}</button>
            <button type="button" data-z="one" class="dl-pct" title="Back to 100%">100%</button>
            <button type="button" data-z="in" title="Zoom in (+)" aria-label="Zoom in">${r.in}</button><i></i>
            <button type="button" data-z="width" title="Fit the width, text stays readable (w)" aria-label="Fit width">${r.width}</button>
            <button type="button" data-z="all" title="See it all (f)" aria-label="See it all">${r.all}</button>
          </div>
          <div class="dl-float dl-legend" aria-label="Kinds of step"></div>
          <div class="dl-float dl-mini" title="Minimap: click or drag to move"><div class="dl-mini-svg"></div><div class="dl-mini-view"></div></div>
          <div class="dl-hint" aria-live="polite"></div>
          <div class="dl-toast" aria-live="polite"></div>
        </div>
        <div class="dl-resize" role="separator" aria-orientation="vertical" title="Drag to resize the side panel"></div>
        <aside class="dl-panel" aria-live="polite"></aside>
      </div>
      <pre class="dl-raw" hidden></pre>`;let te=m=>p.querySelector(m),be=te(".dl-stage"),Ve=te(".dl-world"),ht=te(".dl-panel"),mt=te(".dl-hint");p.addEventListener("pointerenter",()=>{d=y}),p.addEventListener("focusin",()=>{d=y}),(!d||!x)&&(d=y);let ye,jt=(m,b=!1)=>{let $=te(".dl-toast");$.textContent=m,$.classList.toggle("dl-busy",b),clearTimeout(ye),b||(ye=setTimeout(()=>{$.textContent="",$.classList.remove("dl-busy")},2200))},V={nodes:new Map,edges:[],out:new Map,in:new Map,classes:{}},z=m=>s(o(V.nodes.get(m)?.text)[0]??m),I=m=>o(V.nodes.get(m)?.text).slice(1).join(" \xB7 "),G=m=>m.classes.find(b=>V.classes[b]);function pe(m,b=0){let $=i(V.nodes.get(m)?.text).match(/\b([A-Z]\d{1,2})\b/);if($)return{key:$[1],via:null};if(b>1)return{key:null,via:null};for(let L of V.in.get(m)??[]){let C=pe(L.start,b+1);if(C.key)return{key:C.key,via:L.start}}return{key:null,via:null}}let Le=m=>{let b=pe(m);return b.key&&!b.via?b.key:m};async function gt(){let m=await v.cache?.get("m:"+A).catch(()=>null);if(!m){let b=await(await M()).mermaidAPI.getDiagramFromText(v.src);if(m={flow:typeof b.db.getVertices=="function",nodes:[],edges:[],classes:{}},m.flow){let $=b.db.getVertices();for(let C of $ instanceof Map?$.values():Object.values($))m.nodes.push({id:C.id,text:C.text,type:C.type,classes:C.classes??[]});m.edges=b.db.getEdges().map(C=>({id:C.id,start:C.start,end:C.end,text:i(C.text)}));let L=b.db.getClasses();for(let[C,H]of L instanceof Map?L:Object.entries(L)){let B=(H.styles??[]).map(U=>U.match(/^stroke:\s*(#[0-9a-f]{3,8})/i)?.[1]).find(Boolean);B&&(m.classes[C]={name:C,hue:B})}}v.cache?.set("m:"+A,m)}V.flow=m.flow;for(let b of m.nodes)V.nodes.set(b.id,b);V.edges=m.edges,V.classes=m.classes;for(let b of V.edges)(V.out.get(b.start)??V.out.set(b.start,[]).get(b.start)).push(b),(V.in.get(b.end)??V.in.set(b.end,[]).get(b.end)).push(b);p.classList.toggle("dl-plain",!V.flow)}function Qt(m,b){let $=new Map([[m,0]]),L=[m],C=new Set;for(;L.length;){let H=L.shift();for(let B of(b==="out"?V.out:V.in).get(H)??[]){let U=b==="out"?B.end:B.start;C.add(B.id),$.has(U)||($.set(U,$.get(H)+1),L.push(U))}}return{nodes:$,edges:C}}let F={svg:null,nodes:new Map,edges:new Map,base:new Map,boxes0:new Map,boxes:new Map,W:0,H:0},nh=0,en={},Ai=()=>`pos-${N.layout}-${N.dir}-${N.look}`;async function zi(){let m=getComputedStyle(p).fontFamily,b=V.flow?{layout:N.layout,look:N.look,theme:"base",themeVariables:{fontFamily:m,fontSize:"13.5px"},flowchart:{padding:16,wrappingWidth:240,nodeSpacing:40,rankSpacing:56}}:{theme:p.dataset.tone==="light"?"default":"dark",themeVariables:{fontFamily:m}},L=`---
config:
`+Object.entries(b).map(([R,Y])=>`  ${R}: ${JSON.stringify(Y)}`).join(`
`)+`
---
`+(V.flow?v.src.replace(/^(\s*)(flowchart|graph)\s+\w+/m,`$1$2 ${N.dir}`):v.src),C=`s:${u(L)}`,H=R=>typeof R=="string"&&/viewBox="[-\d.]+ [-\d.]+ [1-9]/.test(R),B=await v.cache?.get(C).catch(()=>null);if(!H(B)){try{let R=await M();for(let Y=0;Y<2&&!H(B);Y++)({svg:B}=await R.render(`dl${y}r${++nh}`,L))}catch(R){return Ve.innerHTML="",_i(R),!1}if(!H(B))return Ve.innerHTML="",_i(new Error("mermaid drew nothing")),!1;v.cache?.set(C,B)}be.querySelector(".dl-msg")?.remove(),Ve.innerHTML=B;let U=Ve.querySelector("svg"),Z=U.viewBox.baseVal;if(U.removeAttribute("style"),U.setAttribute("width",Z.width),U.setAttribute("height",Z.height),Object.assign(F,{svg:U,W:Z.width,H:Z.height}),F.nodes.clear(),F.edges.clear(),F.base.clear(),!V.flow)return F.boxes0.clear(),F.boxes.clear(),oa(),!0;let ge="http://www.w3.org/2000/svg";for(let R of U.querySelectorAll("g.node")){let Y=R.id.match(/-flowchart-(.+)-\d+$/);if(!Y||!V.nodes.has(Y[1]))continue;let ve=Y[1],me=V.nodes.get(ve),Ze=G(me);R.dataset.node=ve,Ze&&(R.dataset.k=Ze,R.style.setProperty("--k",V.classes[Ze].hue));for(let Ne of R.querySelectorAll("[style]"))for(let bn of["fill","stroke","color"])Ne.style.removeProperty(bn);for(let Ne of Object.keys(V.classes))R.classList.remove(Ne);if(me.type==="stadium"&&N.look==="classic"){let Ne=R.querySelector(":scope > .label-container, :scope > path, :scope > g.basic");if(Ne){let bn=Ne.getBBox(),ll=document.createElementNS(ge,"rect");Object.entries({x:bn.x,y:bn.y,width:bn.width,height:bn.height,class:"dl-term"}).forEach(([uh,vh])=>ll.setAttribute(uh,vh)),Ne.replaceWith(ll)}}let Ae=R.querySelector(".nodeLabel p")??R.querySelector(".nodeLabel");if(Ae){let Ne=Ae.innerHTML.split(/<br\s*\/?>/i);Ae.innerHTML=`<span class="dl-t">${Ne[0]}</span>`+(Ne.length>1?`<span class="dl-s">${Ne.slice(1).join("<br>")}</span>`:"")}let Zn=(R.getAttribute("transform")??"").match(/translate\(\s*([-\d.e]+)[ ,]+([-\d.e]+)/);F.base.set(ve,Zn?{x:+Zn[1],y:+Zn[2]}:{x:0,y:0}),F.nodes.set(ve,R)}for(let R of U.querySelectorAll('path[data-edge="true"]')){let Y=null;try{Y=JSON.parse(atob(R.dataset.points))}catch{}R.removeAttribute("marker-end"),R.removeAttribute("marker-start");let ve=document.createElementNS(ge,"path");ve.setAttribute("class","dl-head"),ve.setAttribute("d","M0,0 L-8,-4 L-8,4 Z"),R.after(ve);let me=document.createElementNS(ge,"path");me.setAttribute("class","dl-ehit"),me.dataset.e=R.dataset.e=ve.dataset.e=R.dataset.id,R.before(me),F.edges.set(R.dataset.id,{path:R,head:ve,hit:me,pts:Y,label:null,lpos:null})}for(let R of U.querySelectorAll(".edgeLabel .label[data-id]")){let Y=F.edges.get(R.dataset.id);if(!Y)continue;Y.label=R.closest("g.edgeLabel"),Y.label.dataset.e=R.dataset.id;let ve=(Y.label.getAttribute("transform")??"").match(/translate\(\s*([-\d.e]+)[ ,]+([-\d.e]+)/);Y.lpos=ve?{x:+ve[1],y:+ve[2]}:null}let ue=document.createElementNS(ge,"g");ue.setAttribute("class","dl-guides"),U.append(ue),Ve.classList.remove("dl-anim"),Ve.style.transform="none";let ke=Ve.getBoundingClientRect();F.boxes0.clear();for(let[R,Y]of F.nodes){let ve=Y.getBoundingClientRect();F.boxes0.set(R,{x:ve.left-ke.left,y:ve.top-ke.top,w:ve.width,h:ve.height})}return en=k.get(Ai(),{}),Ni(),Ys(),!0}let aa=m=>en[m]??{dx:0,dy:0};function _s(m){let b=F.base.get(m),$=aa(m),L=F.boxes0.get(m);F.nodes.get(m).setAttribute("transform",`translate(${b.x+$.dx}, ${b.y+$.dy})`),F.boxes.set(m,{...L,x:L.x+$.dx,y:L.y+$.dy})}function Oi(m){let b=F.edges.get(m);if(!b?.pts)return;let $=V.edges.find(R=>R.id===m),L=aa($.start),C=aa($.end),H=b.pts,B=L.dx||L.dy||C.dx||C.dy;if(B){let R={x:H[0].x+L.dx,y:H[0].y+L.dy},Y={x:H.at(-1).x+C.dx,y:H.at(-1).y+C.dy};if(N.dir==="TD"?Y.y-R.y>24:Y.x-R.x>24)if(N.dir==="TD"){let me=(R.y+Y.y)/2;H=[R,{x:R.x,y:me},{x:Y.x,y:me},Y]}else{let me=(R.x+Y.x)/2;H=[R,{x:me,y:R.y},{x:me,y:Y.y},Y]}else{let me=0,Ze=[0];for(let Ae=1;Ae<H.length;Ae++)me+=Math.hypot(H[Ae].x-H[Ae-1].x,H[Ae].y-H[Ae-1].y),Ze.push(me);H=H.map((Ae,Zn)=>{let Ne=me?Ze[Zn]/me:0;return{x:Ae.x+L.dx*(1-Ne)+C.dx*Ne,y:Ae.y+L.dy*(1-Ne)+C.dy*Ne}})}}let U=H.at(-1),Z=H.findLast?.((R,Y)=>Y<H.length-1&&(R.x!==U.x||R.y!==U.y))??H.at(-2),ge=Math.atan2(U.y-Z.y,U.x-Z.x),ue=[...H.slice(0,-1),{x:U.x-Math.cos(ge)*6,y:U.y-Math.sin(ge)*6}],ke=N.edges==="curved"?h(ue):f(ue);if(b.path.setAttribute("d",ke),b.hit?.setAttribute("d",ke),b.head.setAttribute("transform",`translate(${U.x}, ${U.y}) rotate(${ge*180/Math.PI})`),b.label&&b.lpos)if(B){let R=b.path.getTotalLength(),Y=b.path.getPointAtLength(R/2);b.label.setAttribute("transform",`translate(${Y.x}, ${Y.y})`)}else b.label.setAttribute("transform",`translate(${b.lpos.x}, ${b.lpos.y})`)}function Ni(){for(let m of F.nodes.keys())_s(m);for(let m of F.edges.keys())Oi(m);te('[data-act="reset"]').disabled=!Object.keys(en).length,oa()}let _={x:0,y:0,k:1},hn=.85,ut=()=>({w:be.clientWidth,h:be.clientHeight});function Xe(m=!1){Ve.classList.toggle("dl-anim",m&&!n()),Ve.style.transform=`translate(${_.x}px, ${_.y}px) scale(${_.k})`,te(".dl-pct").textContent=Math.round(_.k*100)+"%",sa()}function Hi(m=!0){let{w:b}=ut();_.k=Math.max(hn,Math.min(1.15,(b-64)/F.W)),_.x=F.W*_.k<b?(b-F.W*_.k)/2:32,_.y=64,Xe(m)}function Fs(m=!0){let{w:b,h:$}=ut();_.k=Math.min(1.4,(b-64)/F.W,($-120)/F.H),_.x=(b-F.W*_.k)/2,_.y=56+($-120-F.H*_.k)/2,Xe(m)}function rh(m,b=1.2){let{w:$,h:L}=ut();_.k=Math.max(hn,Math.min(b,($-160)/m.w,(L-160)/m.h)),_.x=$/2-(m.x+m.w/2)*_.k,_.y=L/2-(m.y+m.h/2)*_.k,Xe(!0)}let ah=m=>{let b=[...m].map(C=>F.boxes.get(C)).filter(Boolean);if(!b.length)return null;let $=Math.min(...b.map(C=>C.x)),L=Math.min(...b.map(C=>C.y));return{x:$,y:L,w:Math.max(...b.map(C=>C.x+C.w))-$,h:Math.max(...b.map(C=>C.y+C.h))-L}};function Jn(m,b=Math.max(_.k,1)){let $=F.boxes.get(m);if(!$)return;let{w:L,h:C}=ut();_.k=b,_.x=L/2-($.x+$.w/2)*b,_.y=C/2-($.y+$.h/2)*b,Xe(!0)}function mn(m,b,$){let L=Math.min(3,Math.max(.15,_.k*$));_.x=m-(m-_.x)*(L/_.k),_.y=b-(b-_.y)*(L/_.k),_.k=L,Xe(!1)}be.addEventListener("wheel",m=>{if(x&&!(m.ctrlKey||m.metaKey))return;m.preventDefault();let b=be.getBoundingClientRect();m.ctrlKey||m.metaKey?mn(m.clientX-b.left,m.clientY-b.top,Math.exp(-m.deltaY*.01)):(_.x-=m.deltaX,_.y-=m.deltaY,Xe(!1))},{passive:!1});let Ee=null;be.addEventListener("pointerdown",m=>{if(m.button!==0||m.target.closest(".dl-float"))return;let b=m.target.closest("g.node")?.dataset.node;Ee={x:m.clientX,y:m.clientY,cx:_.x,cy:_.y,moved:!1,node:b,d0:b?{...aa(b)}:null}});let Bs=7;function Ks(m){let b=F.svg?.querySelector(".dl-guides");b&&(b.innerHTML=m.map(([$,L,C,H])=>`<line x1="${$}" y1="${L}" x2="${C}" y2="${H}"/>`).join(""))}window.addEventListener("pointermove",m=>{if(!p.isConnected||!Ee)return;let b=m.clientX-Ee.x,$=m.clientY-Ee.y;if(!Ee.moved&&Math.hypot(b,$)<4)return;if(Ee.moved||(Ee.moved=!0,be.classList.add(Ee.node?"dl-dragging":"dl-panning")),!Ee.node){_.x=Ee.cx+b,_.y=Ee.cy+$,Xe(!1);return}let L=Ee.node,C=F.boxes0.get(L),H=Ee.d0.dx+b/_.k,B=Ee.d0.dy+$/_.k,U=C.x+C.w/2+H,Z=C.y+C.h/2+B,ge=[],ue=Bs/_.k,ke=Bs/_.k,R=null,Y=null;for(let[ve,me]of F.boxes){if(ve===L)continue;let Ze=me.x+me.w/2,Ae=me.y+me.h/2;Math.abs(Ze-U)<ue&&(ue=Math.abs(Ze-U),R={v:Ze,b:me}),Math.abs(Ae-Z)<ke&&(ke=Math.abs(Ae-Z),Y={v:Ae,b:me})}R&&(H+=R.v-U,ge.push([R.v,Math.min(R.b.y,C.y+B),R.v,Math.max(R.b.y+R.b.h,C.y+B+C.h)])),Y&&(B+=Y.v-Z,ge.push([Math.min(Y.b.x,C.x+H),Y.v,Math.max(Y.b.x+Y.b.w,C.x+H+C.w),Y.v])),en[L]={dx:Math.round(H),dy:Math.round(B)},_s(L);for(let ve of[...V.out.get(L)??[],...V.in.get(L)??[]])Oi(ve.id);Ks(ge)}),window.addEventListener("pointerup",m=>{if(!p.isConnected||!Ee)return;let b=Ee;if(Ee=null,be.classList.remove("dl-panning","dl-dragging"),b.moved&&b.node){Ks([]),k.set(Ai(),en),Ni(),fe[N.mode].refresh();return}b.moved||(b.node?fe[N.mode].click(b.node,m):fe[N.mode].background())}),be.addEventListener("dblclick",m=>{m.target.closest("g.node, .dl-float")||Xn(!0)}),be.addEventListener("pointerover",m=>{if(Ee)return;let b=m.target.closest?.("g.node")?.dataset.node;if(b)return fe[N.mode].hover?.(b);let $=m.target.closest?.("[data-e]")?.dataset.e;$&&Ws($)}),be.addEventListener("pointerout",m=>{if(Ee)return;let b=m.target.closest?.("g.node");if(b&&!b.contains(m.relatedTarget))return fe[N.mode].hover?.(null);let $=m.target.closest?.("[data-e]");$&&!m.relatedTarget?.closest?.(`[data-e="${$.dataset.e}"]`)&&Ws(null)});let ia="";function Ws(m){F.svg?.querySelectorAll(".dl-ehov").forEach(L=>L.classList.remove("dl-ehov")),F.svg?.classList.toggle("dl-ehovering",!!m),mt.textContent===ia&&(mt.textContent=""),ia="";let b=m&&V.edges.find(L=>L.id===m);if(!b)return;let $=F.edges.get(m);for(let L of[$?.path,$?.head,$?.label,F.nodes.get(b.start),F.nodes.get(b.end)])L?.classList.add("dl-ehov");ia=`${z(b.start)} \u2192 ${z(b.end)}${b.text?`: ${b.text}`:""}`,mt.textContent=ia}let $e={el:te(".dl-mini"),s:1,dots:[]};function gn({nodes:m=[],edges:b=[],how:$="dim",sel:L=[],cur:C=null,trail:H=[]}={}){let B=F.svg;if(!B)return;let U=new Set(m),Z=new Set([...b,...H]),ge=new Set(H);B.classList.toggle("dl-dim",$==="dim"&&U.size>0),B.classList.toggle("dl-hide",$==="hide"&&U.size>0);for(let[ue,ke]of F.nodes)ke.classList.toggle("dl-on",U.has(ue)),ke.classList.toggle("dl-sel",L.includes(ue)),ke.classList.toggle("dl-cur",ue===C);for(let[ue,ke]of F.edges)for(let R of[ke.path,ke.head,ke.label].filter(Boolean))R.classList.toggle("dl-on",Z.has(ue)),R.classList.toggle("dl-trail",ge.has(ue));$e.dots=[...C?[C]:[],...L],sa()}let Vs=m=>{let b=[...V.out.get(m)??[],...V.in.get(m)??[]];return{nodes:[m,...b.map($=>$.start),...b.map($=>$.end)],edges:b.map($=>$.id)}};function oa(){if(!F.svg)return;$e.s=Math.min(180/F.W,200/F.H);let m=Math.round(F.W*$e.s),b=Math.round(F.H*$e.s);Object.assign($e.el.style,{width:m+"px",height:b+"px"});let $=F.svg.cloneNode(!0);$.setAttribute("width",m),$.setAttribute("height",b),$.querySelectorAll("[id]:not(svg)").forEach(L=>L.removeAttribute("id")),$e.el.querySelector(".dl-mini-svg").replaceChildren($),sa()}function sa(){if(!F.svg)return;let{w:m,h:b}=ut(),$=$e.s,L=$e.el.querySelector(".dl-mini-view"),C=-_.x/_.k,H=-_.y/_.k;$e.el.hidden=C<=1&&H<=1&&C+m/_.k>=F.W-1&&H+b/_.k>=F.H-1,Object.assign(L.style,{left:-_.x/_.k*$+"px",top:-_.y/_.k*$+"px",width:m/_.k*$+"px",height:b/_.k*$+"px"}),$e.el.querySelectorAll(".dl-mini-dot").forEach(B=>B.remove());for(let B of $e.dots){let U=F.boxes.get(B);if(!U)continue;let Z=document.createElement("span");Z.className="dl-mini-dot",Object.assign(Z.style,{left:(U.x+U.w/2)*$+"px",top:(U.y+U.h/2)*$+"px"}),$e.el.append(Z)}}let Us=m=>{let b=$e.el.getBoundingClientRect(),{w:$,h:L}=ut();_.x=$/2-(m.clientX-b.left)/$e.s*_.k,_.y=L/2-(m.clientY-b.top)/$e.s*_.k,Xe(!1)};$e.el.addEventListener("pointerdown",m=>{m.stopPropagation(),$e.el.setPointerCapture(m.pointerId),Us(m),$e.el.onpointermove=Us}),$e.el.addEventListener("pointerup",()=>{$e.el.onpointermove=null});let Ct=null,Gs=m=>{let $=P.legend.get(m)?.name??m;return $[0].toUpperCase()+$.slice(1).toLowerCase()};function Ys(){let m=te(".dl-legend"),b={};for(let L of V.nodes.values()){let C=G(L);C&&(b[C]=(b[C]??0)+1)}let $=Object.values(V.classes);m.hidden=!$.length,m.innerHTML=$.map(L=>`<button type="button" class="dl-chip" data-cls="${e(L.name)}" style="--k:${e(L.hue)}" aria-pressed="${Ct===L.name}" title="${e(P.legend.get(L.name)?.meaning??"")}"><i></i>${e(Gs(L.name))} <em>${b[L.name]??0}</em></button>`).join("")+'<div class="dl-legend-note"></div>',Ct&&Di(Ct)}function Di(m){if(Ct=m,p.querySelectorAll(".dl-chip").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.cls===m))),te(".dl-legend-note").textContent=m?P.legend.get(m)?.meaning??"":"",!m){fe[N.mode].refresh();return}gn({nodes:[...V.nodes.values()].filter(b=>G(b)===m).map(b=>b.id)})}te(".dl-legend").addEventListener("click",m=>{let b=m.target.closest(".dl-chip");b&&Di(Ct===b.dataset.cls?null:b.dataset.cls)});let At=te(".dl-find input"),Js=te(".dl-find ul"),zt=[],un=0;function Xs(){let m=At.value.trim().toLowerCase();zt=m?[...V.nodes.values()].filter(b=>(b.id+" "+i(b.text)).toLowerCase().includes(m)).slice(0,8):[],un=0,Pi(),zt.length?gn({nodes:zt.map(b=>b.id)}):fe[N.mode].refresh()}let Pi=()=>{Js.innerHTML=zt.map((m,b)=>`<li role="option" data-id="${e(m.id)}" aria-selected="${b===un}"><span class="dl-id">${e(Le(m.id))}</span>${e(z(m.id))}</li>`).join("")};function Zs(m){At.value="",zt=[],Pi(),At.blur(),fe[N.mode].go(m)}At.addEventListener("input",Xs),At.addEventListener("keydown",m=>{m.key==="ArrowDown"||m.key==="ArrowUp"?(m.preventDefault(),un=(un+(m.key==="ArrowDown"?1:-1)+zt.length)%Math.max(1,zt.length),Pi()):m.key==="Enter"&&zt[un]?Zs(zt[un].id):m.key==="Escape"&&(At.value="",Xs(),At.blur())}),Js.addEventListener("pointerdown",m=>{let b=m.target.closest("li");b&&(m.preventDefault(),Zs(b.dataset.id))});function Ii(m){let b=V.nodes.get(m),$=G(b),L=I(m),C=$&&P.legend.get($)?.meaning;return`<div class="dl-card" ${$?`style="--k:${e(V.classes[$].hue)}"`:""}><div class="dl-card-top">${$?`<i></i>${e(Gs($))}`:"Step"}<span class="dl-id">${e(Le(m))}</span></div><h2>${e(z(m))}</h2>${L?`<div class="dl-sub">${e(L)}</div>`:""}${C?`<div class="dl-mean">${e(C)}</div>`:""}</div>`}function Qs(m,b){return m.length?`<h3>${b==="out"?"Leads to":"Comes from"}</h3><ul class="dl-links">`+m.map($=>{let L=b==="out"?$.end:$.start;return`<li><button type="button" data-go="${e(L)}"><small title="${e($.text)}">${e($.text||(b==="out"?"then":"after"))}</small><span>${e(z(L))}</span></button></li>`}).join("")+"</ul>":""}function qi(m,b){if(!v.md)return"";let{key:$,via:L}=pe(m);if(!$)return"";let C=P.rowsFor($),H=P.pathFor($);if(!C.length&&!H.length)return"";let B=Z=>/^(#|mark)$/i.test(Z),U=({t:Z,r:ge})=>`<section><header><span>${e(Z.section.replace(/^[\dA-Z]+\.\s*/,""))}</span>${v.file?`<a href="${e(v.file)}#${e(Z.anchor)}" target="_blank" rel="noopener" title="Open this part of the doc">Open</a>`:""}</header><dl class="dl-kv">${ge.map((ue,ke)=>ue&&!B(Z.headers[ke]??"")?`<dt>${e(Z.headers[ke]??"")}</dt><dd>${t(ue)}</dd>`:"").join("")}</dl></section>`;return`<h3>From the doc${L?`, via ${e($)}`:""}</h3><div class="dl-src">`+(H.length?`<section><header><span>The path</span></header><ul class="dl-steps">${H.map(Z=>`<li>${t(Z)}</li>`).join("")}</ul></section>`:"")+C.slice(0,b).map(U).join("")+"</div>"+(C.length>b?`<button type="button" class="dl-more" data-more="1">Show ${C.length-b} more</button>`:"")}ht.addEventListener("click",m=>{let b=m.target.closest("[data-go]");if(b)return fe[N.mode].go(b.dataset.go);m.target.closest("[data-more]")&&(fe[N.mode].cap=99,fe[N.mode].panel())});let fe={},vt={sel:null,hov:null};fe.navigate={cap:3,refresh(){let m=vt.hov??vt.sel,b=[vt.sel,vt.hov].filter(Boolean);gn(m?{...Vs(m),sel:b}:{sel:b}),mt.textContent=""},hover(m){Ct||At.value||(vt.hov=m,this.refresh())},click(m){vt.sel=m,this.cap=3,this.refresh(),this.panel()},go(m){this.click(m),Jn(m)},background(){vt.sel=null,this.refresh(),this.panel()},panel(){let m=vt.sel;ht.innerHTML=m?Ii(m)+Qs(V.out.get(m)??[],"out")+Qs(V.in.get(m)??[],"in")+qi(m,this.cap):'<p class="dl-empty">Hover a step to see what it connects to. Click one to read about it here.</p><div class="dl-tip"><kbd>/</kbd> find \xB7 drag a box to move it \xB7 <kbd>w</kbd> fit width \xB7 <kbd>f</kbd> see it all</div>'},enter(){this.refresh(),this.panel()}};let je={sel:null,scope:k.get("scope","after")},ih=[["near","Next to it"],["after","After"],["before","Before"],["both","Both ways"]];function ji(){let m=je.sel;if(je.scope==="near"){let H=Vs(m);return{nodes:new Set(H.nodes),edges:H.edges,after:(V.out.get(m)??[]).map(B=>[B.end,1]),before:(V.in.get(m)??[]).map(B=>[B.start,1])}}let b={nodes:new Map,edges:new Set},$=je.scope!=="before"?Qt(m,"out"):b,L=je.scope!=="after"?Qt(m,"in"):b,C=H=>[...H].filter(([B])=>B!==m).sort((B,U)=>B[1]-U[1]);return{nodes:new Set([m,...$.nodes.keys(),...L.nodes.keys()]),edges:[...$.edges,...L.edges],after:C($.nodes),before:C(L.nodes)}}fe.focus={cap:3,refresh(){if(!je.sel){gn({}),mt.textContent="Click a step to focus on it";return}mt.textContent="";let m=ji();gn({nodes:[...m.nodes],edges:m.edges,how:"hide",sel:[je.sel]})},click(m){this.go(m)},go(m){je.sel=m,this.cap=3,this.refresh(),this.panel();let b=ah(ji().nodes),$=F.boxes.get(m),{w:L,h:C}=ut();b&&Math.min((L-160)/b.w,(C-160)/b.h)>=hn?rh(b):$&&(_.k=hn,_.x=L/2-($.x+$.w/2)*_.k,_.y=C*.22-($.y+$.h/2)*_.k,Xe(!0))},background(){je.sel=null,this.refresh(),this.panel()},panel(){let m=je.sel;if(!m){ht.innerHTML='<p class="dl-empty">Click a step. Everything that does not relate to it fades, so you read only its part of the flow.</p><div class="dl-tip"><kbd>Esc</kbd> lets go</div>';return}let b=ji(),$=(L,C)=>L.length?`<h3>${C} \xB7 ${L.length}</h3><ul class="dl-links">${L.map(([H,B])=>`<li><button type="button" data-go="${e(H)}"><small>${B===1?"next":B+" steps"}</small><span>${e(z(H))}</span></button></li>`).join("")}</ul>`:"";ht.innerHTML=Ii(m)+`<div class="dl-scope" role="group" aria-label="How far to follow">${ih.map(([L,C])=>`<button type="button" data-scope="${L}" aria-pressed="${je.scope===L}">${C}</button>`).join("")}</div>`+$(b.before,"Before it")+$(b.after,"After it")+qi(m,this.cap)},enter(){this.refresh(),this.panel()}},ht.addEventListener("click",m=>{let b=m.target.closest("[data-scope]");b&&(je.scope=b.dataset.scope,k.set("scope",je.scope),fe.focus.go(je.sel))});let re={at:null,hist:[]},oh=()=>[...V.nodes.keys()].find(m=>!(V.in.get(m)??[]).length)??[...V.nodes.keys()][0];function el(m){let b=V.out.get(m)??[];if(b.length<2)return 0;let $=new Set(re.hist),L=C=>($.has(C.end)?-1e6:0)+(C.text?0:1e3)+Qt(C.end,"out").nodes.size;return b.reduce((C,H,B)=>L(H)>L(b[C])?B:C,0)}let sh=()=>re.hist.map((m,b)=>(V.out.get(m)??[]).find($=>$.end===(re.hist[b+1]??re.at))?.id).filter(Boolean);fe.walkthrough={cap:2,refresh(){re.at??=oh();let m=V.out.get(re.at)??[];mt.textContent="",gn({nodes:[...re.hist,re.at,...m.map(b=>b.end)],edges:m.map(b=>b.id),trail:sh(),cur:re.at})},step(m,b=!0){b&&re.hist.push(re.at),re.at=m,this.cap=2,this.refresh(),this.panel(),Jn(m)},next(m=el(re.at)){let b=V.out.get(re.at)??[];b[m]&&this.step(b[m].end)},back(){re.hist.length&&(re.at=re.hist.pop(),this.refresh(),this.panel(),Jn(re.at))},toChoice(){for(;re.hist.length;)if(this.back(),(V.out.get(re.at)??[]).length>1)return},restart(){re.hist=[],re.at=null,this.refresh(),this.panel(),Jn(re.at,1)},click(m){if(m===re.at)return;let b=(V.out.get(re.at)??[]).findIndex($=>$.end===m);b>=0?this.next(b):this.step(m)},go(m){this.step(m)},background(){},panel(){let m=re.at,b=V.out.get(m)??[],$=el(m),L=b.length?`<h3>${b.length>1?"Choose what happens":"Then"}</h3><div class="dl-choices">${b.map((C,H)=>`<button type="button" class="dl-choice${b.length>1&&H===$?" dl-main-choice":""}" data-choice="${H}" ${b.length>1&&H===$?'title="The main path: \u2192 takes this one"':""}><kbd>${b.length>1?H+1:"\u2192"}</kbd><span>${e(C.text||z(C.end))}${C.text?`<small>to ${e(z(C.end))}</small>`:""}</span></button>`).join("")}</div>`:'<h3>End of this path</h3><p class="dl-empty">Nothing comes after this step.</p>';ht.innerHTML=`<h3 style="margin-top:0">Step ${re.hist.length+1}</h3>`+Ii(m)+L+`<div class="dl-nav"><button type="button" class="dl-btn" data-walk="back" ${re.hist.length?"":"disabled"}>\u2190 Back</button><button type="button" class="dl-btn" data-walk="choice" ${re.hist.length?"":"disabled"}>Last choice</button><button type="button" class="dl-btn" data-walk="restart">Start over</button></div>`+qi(m,this.cap)+`<h3>Path so far</h3><div class="dl-trailbar">${[...re.hist,m].map((C,H,B)=>`<button type="button" data-crumb="${H}" ${H===B.length-1?'aria-current="step"':""} title="${e(z(C))}">${e(Le(C))}</button>`).join("")}</div><div class="dl-tip"><kbd>\u2192</kbd> next on the main path \xB7 <kbd>\u2190</kbd> back \xB7 a number picks a branch</div>`},enter(){this.refresh(),this.panel(),re.at&&Jn(re.at)}},ht.addEventListener("click",m=>{let b=m.target.closest("[data-choice]");if(b)return fe.walkthrough.next(+b.dataset.choice);let $=m.target.closest("[data-walk]");if($)return{back:()=>fe.walkthrough.back(),choice:()=>fe.walkthrough.toChoice(),restart:()=>fe.walkthrough.restart()}[$.dataset.walk]();let L=m.target.closest("[data-crumb]");if(L&&+L.dataset.crumb<re.hist.length){let C=+L.dataset.crumb;re.at=re.hist[C],re.hist=re.hist.slice(0,C),fe.walkthrough.step(re.at,!1)}});function tl(){let m=F.svg,b=m.cloneNode(!0),$=m.querySelectorAll("*"),L=b.querySelectorAll("*"),C=["fill","stroke","stroke-width","opacity","color","font-family","font-size","font-weight","line-height","background-color","border-radius","box-shadow","rx","ry","display","margin-top"];$.forEach((U,Z)=>{let ge=getComputedStyle(U);L[Z].setAttribute("style",C.map(ue=>`${ue}:${ge.getPropertyValue(ue)}`).join(";"))}),b.querySelectorAll(".dl-guides, .dl-ehit").forEach(U=>U.remove()),b.classList.remove("dl-dim","dl-hide","dl-ehovering");let H=document.createElementNS("http://www.w3.org/2000/svg","rect"),B=m.viewBox.baseVal;return Object.entries({x:B.x,y:B.y,width:B.width,height:B.height,fill:getComputedStyle(be).backgroundColor}).forEach(([U,Z])=>H.setAttribute(U,Z)),b.prepend(H),b.setAttribute("xmlns","http://www.w3.org/2000/svg"),new XMLSerializer().serializeToString(b)}function lh(m,b){let $=document.createElement("a");$.href=URL.createObjectURL(m),$.download=b,$.click(),setTimeout(()=>URL.revokeObjectURL($.href),2e3)}let dh=()=>(v.name??"diagram").replace(/[^\w.-]+/g,"-");function nl(){return new Promise((m,b)=>{let $=new Image,L=2;$.onload=()=>{let C=document.createElement("canvas");C.width=Math.round(F.W*L),C.height=Math.round(F.H*L);let H=C.getContext("2d");H.scale(L,L),H.drawImage($,0,0,F.W,F.H),m(C)},$.onerror=()=>b(new Error("the picture would not draw")),$.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(tl())})}let rl=(m,b,$)=>new Promise((L,C)=>m.toBlob(H=>H?L(H):C(new Error("the browser made no image")),b,$));async function ch(m){let b=new Uint8Array(await(await rl(m,"image/jpeg",.92)).arrayBuffer()),$=+F.W.toFixed(2),L=+F.H.toFixed(2),C=new TextEncoder,H=[],B=[],U=0,Z=R=>{let Y=typeof R=="string"?C.encode(R):R;H.push(Y),U+=Y.length},ge=(R,Y)=>{B[R]=U,Z(`${R} 0 obj
`),Y(),Z(`
endobj
`)},ue=`q ${$} 0 0 ${L} 0 0 cm /Im0 Do Q`;Z(`%PDF-1.4
`),ge(1,()=>Z("<< /Type /Catalog /Pages 2 0 R >>")),ge(2,()=>Z("<< /Type /Pages /Kids [3 0 R] /Count 1 >>")),ge(3,()=>Z(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${$} ${L}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>`)),ge(4,()=>Z(`<< /Length ${ue.length} >>
stream
${ue}
endstream`)),ge(5,()=>{Z(`<< /Type /XObject /Subtype /Image /Width ${m.width} /Height ${m.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${b.length} >>
stream
`),Z(b),Z(`
endstream`)});let ke=U;return Z(`xref
0 6
0000000000 65535 f 
${[1,2,3,4,5].map(R=>String(B[R]).padStart(10,"0")+` 00000 n 
`).join("")}trailer
<< /Size 6 /Root 1 0 R >>
startxref
${ke}
%%EOF
`),new Blob(H,{type:"application/pdf"})}async function fh(m){let b=dh()+"."+m,$={svg:"SVG",png:"PNG",pdf:"PDF",md:"Markdown",txt:"text"}[m];jt(`Preparing ${$}\u2026`,!0),await new Promise(L=>requestAnimationFrame(()=>setTimeout(L)));try{let L;m==="svg"?L=new Blob([tl()],{type:"image/svg+xml"}):m==="png"?L=await rl(await nl(),"image/png"):m==="pdf"?L=await ch(await nl()):m==="md"?L=new Blob([`${v.name?`# ${v.name}

`:""}\`\`\`mermaid
${v.src.replace(/\n?$/,`
`)}\`\`\`
`],{type:"text/markdown"}):L=new Blob([v.src],{type:"text/plain"}),lh(L,b),jt(`Saved ${b}`)}catch(L){jt(`${$} failed: ${L.message}. SVG still works`)}}async function ph(m){if(m==="copy"){try{await navigator.clipboard.writeText(v.src),jt("Mermaid copied")}catch{jt("Copy was blocked by the browser")}return}if(m==="reset"){en={},k.set(Ai(),en),Ni(),fe[N.mode].refresh(),jt("Boxes back where the layout put them");return}if(m==="expand"){typeof v.expand=="function"?v.expand({...v,compact:!1,expand:!1}):mh();return}if(m==="panel")return al(p.classList.contains("dl-panel-off"));if(m==="raw")return hh(!p.classList.contains("dl-raw-on"));if(m==="close")return v.onClose?.();v.onTool?.(m,p.querySelector(`[data-act="${m}"]`))}te(".dl-acts").addEventListener("click",m=>{let b=m.target.closest("[data-export]");if(b){vn(),fh(b.dataset.export);return}let $=m.target.closest("[data-act]");$&&ph($.dataset.act)});function vn(m){p.querySelectorAll(".dl-menu").forEach(b=>{b!==m&&(b.querySelector(".dl-menu-list").hidden=!0,b.querySelector(".dl-menu-btn").setAttribute("aria-expanded","false"))})}p.addEventListener("click",m=>{let b=m.target.closest(".dl-menu-btn");if(b){let $=b.closest(".dl-menu"),L=$.querySelector(".dl-menu-list");if(vn($),L.hidden=!L.hidden,b.setAttribute("aria-expanded",String(!L.hidden)),!L.hidden){let C=b.getBoundingClientRect(),H=L.offsetWidth,B=innerHeight-C.bottom>L.offsetHeight+12;Object.assign(L.style,{position:"fixed",top:(B?C.bottom+6:Math.max(8,C.top-6-L.offsetHeight))+"px",left:Math.max(8,Math.min(innerWidth-H-8,$.closest(".dl-opts")?C.left:C.right-H))+"px",right:"auto"})}return}m.target.closest(".dl-menu-list [data-v]")&&vn()}),document.addEventListener("pointerdown",m=>{m.target.closest?.(".dl-menu")||vn()},!0),document.addEventListener("scroll",()=>vn(),!0);function al(m){p.classList.toggle("dl-panel-off",!m),te('[data-act="panel"]')?.setAttribute("aria-pressed",String(m)),k.set("panel",m)}let il=m=>{p.style.setProperty("--dl-panel",Math.round(m)+"px")};k.get("panelW",0)&&il(k.get("panelW",320)),!x&&k.get("panel",!0)===!1&&al(!1),te(".dl-resize").addEventListener("pointerdown",m=>{m.preventDefault();let b=te(".dl-main").getBoundingClientRect(),$=m.currentTarget;$.setPointerCapture(m.pointerId),p.classList.add("dl-resizing");let L=H=>il(Math.max(240,Math.min(b.width*.6,b.right-H.clientX))),C=()=>{$.removeEventListener("pointermove",L),$.removeEventListener("pointerup",C),p.classList.remove("dl-resizing"),k.set("panelW",parseInt(p.style.getPropertyValue("--dl-panel"),10))};$.addEventListener("pointermove",L),$.addEventListener("pointerup",C)});function hh(m){let b=te(".dl-raw");m&&(b.textContent=v.src),b.hidden=!m,p.classList.toggle("dl-raw-on",m);let $=te('[data-act="raw"]');$.setAttribute("aria-pressed",String(m)),$.title=$.ariaLabel=m?"Show the diagram":"Show the mermaid text"}function mh(){let m=document.createElement("div");m.className="dl-modal";let b=document.createElement("div");m.append(b),document.body.append(m);let $=()=>{m.remove(),document.removeEventListener("keydown",L,!0)},L=C=>{C.key==="Escape"&&!C.target.closest?.("input")&&(C.stopPropagation(),$())};document.addEventListener("keydown",L,!0),m.addEventListener("pointerdown",C=>{C.target===m&&$()}),g(b,{...v,compact:!1,expand:!1,height:"100%"})}function Ri(m){fe[m]||(m="navigate"),N.mode=m,k.set("mode",m),p.querySelectorAll(".dl-modes [data-mode]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.mode===m))),Ct=null,Ys(),vt.hov=null,fe[m].enter()}function ol(){be.dataset.style=N.style,p.querySelectorAll("[data-opt]").forEach(m=>m.querySelectorAll("button[data-v]").forEach(b=>b.setAttribute(b.role==="menuitemradio"?"aria-checked":"aria-pressed",String(N[m.dataset.opt]===b.dataset.v))))}async function sl(m,b){if(N[m]=b,k.set(m,b),ol(),m!=="style"){if(m==="edges"){for(let $ of F.edges.keys())Oi($);oa();return}await zi()&&(Xn(!1),fe[N.mode].enter())}}p.querySelector(".dl-modes")?.addEventListener("click",m=>{let b=m.target.closest("[data-mode]");b&&Ri(b.dataset.mode)}),p.querySelector(".dl-opts").addEventListener("click",m=>{let b=m.target.closest("[data-opt] button[data-v]");b&&sl(b.closest("[data-opt]").dataset.opt,b.dataset.v)}),te(".dl-zoom").addEventListener("click",m=>{let b=m.target.closest("[data-z]");if(!b)return;let{w:$,h:L}=ut();({in:()=>mn($/2,L/2,1.25),out:()=>mn($/2,L/2,.8),one:()=>mn($/2,L/2,1/_.k),width:()=>Hi(),all:()=>Fs()})[b.dataset.z]()});let gh=m=>{if(d!==y||!p.isConnected||m.target.closest?.("input, textarea, [contenteditable]")||m.metaKey||m.ctrlKey||m.altKey||x&&!p.contains(document.activeElement)||p.closest(".dl-modal")==null&&document.querySelector(".dl-modal"))return;let{w:b,h:$}=ut(),L=m.key,C=()=>{m.preventDefault(),m.stopPropagation()};if(L==="Escape"&&p.querySelector(".dl-menu-list:not([hidden])")){C(),vn();return}if(L==="/"&&!x){C(),At.focus();return}if(L==="Escape"&&(Ct||vt.sel||je.sel)){C(),Ct?Di(null):fe[N.mode].background();return}if(L==="f")return C(),Fs();if(L==="w")return C(),Hi();if(L==="+"||L==="=")return C(),mn(b/2,$/2,1.25);if(L==="-")return C(),mn(b/2,$/2,.8);N.mode==="walkthrough"&&(L==="ArrowRight"||L===" "?(C(),fe.walkthrough.next()):L==="ArrowLeft"||L==="Backspace"?(C(),fe.walkthrough.back()):/^[1-9]$/.test(L)&&(C(),fe.walkthrough.next(+L-1)))};document.addEventListener("keydown",gh,!0),new MutationObserver(()=>{if(!p.isConnected)return;let m=p.dataset.tone;de(),!V.flow&&m!==p.dataset.tone?zi().then(b=>b&&Xn(!1)):oa()}).observe(se,{attributes:!0,attributeFilter:["data-theme"]}),new ResizeObserver(()=>{F.svg&&sa()}).observe(be);function Xn(m){if(!x){let{w:C,h:H}=ut(),B=Math.min(1.15,(C-64)/F.W,(H-120)/F.H);return B<hn?Hi(m):(_.k=B,_.x=(C-F.W*B)/2,_.y=56+(H-120-F.H*B)/2,Xe(m))}let b=be.clientWidth,$=Math.max(hn,Math.min(1,(b-32)/F.W)),L=Math.min(Math.round(F.H*$+32),Math.round(innerHeight*.7));p.style.setProperty("--dl-height",`${L+te(".dl-top").offsetHeight+2}px`),_.k=$,_.x=Math.max(16,(b-F.W*$)/2),_.y=16,Xe(m)}function _i(m){be.querySelector(".dl-msg")?.remove(),be.insertAdjacentHTML("beforeend",`<div class="dl-msg">Could not render this diagram: ${e(m?.message??m)}</div>`),v.onError?.(m)}return(async()=>{try{await gt()}catch($){_i($);return}let m=te(".dl-subtitle"),b=($,L)=>`${$} ${L}${$===1?"":"s"}`;m&&(m.textContent=[v.subtitle,V.flow?`${b(V.nodes.size,"step")}, ${b(V.edges.length,"link")}`:"Mermaid diagram"].filter(Boolean).join(" \xB7 ")),ol(),await zi()&&(Xn(!1),Ri(N.mode)),p.dataset.ready="1",v.onReady?.(F.svg)})(),{root:p,setMode:Ri,setOpt:sl,view:N,fit:()=>Xn(!0)}}window.MermaidLab={mount:g}})();var Qf=1280,yv=2400,kv=12,Sv=e=>typeof e=="number"&&e>=0&&e<=1;function np(e){return Array.isArray(e)?e.filter(t=>!!t&&[t.x,t.y,t.w,t.h].every(Sv)&&t.x+t.w<=1.001&&t.y+t.h<=1.001).slice(0,kv).map(t=>({x:t.x,y:t.y,w:t.w,h:t.h,label:typeof t.label=="string"?t.label:void 0})):[]}function rp(e,t){let n=typeof t=="string"?t:t?.src;if(typeof n!="string")return null;let r=/\.html?$/i.test(n),a=typeof t=="object"&&!r?np(t.marks):[],i=typeof t=="object"&&typeof t.caption=="string"?t.caption.trim():"",o=s=>({...s,...a.length?{marks:a}:{},...i?{caption:i}:{}});return/^https?:\/\//.test(n)?r?null:o({src:n,name:n.split("/").pop()||n,kind:"img"}):!n||n.startsWith("/")||n.split(/[\\/]/).includes("..")||/^[a-z]+:/i.test(n)?null:o({src:e+n.split("/").map(encodeURIComponent).join("/"),name:n,kind:r?"html":"img"})}var Ss=e=>`<span class="fe-dv-marks" aria-hidden="true">${e.map((t,n)=>`<span class="fe-dv-mark" style="--x:${t.x};--y:${t.y};--w:${t.w};--h:${t.h}"${t.label?` title="${w(t.label)}"`:""}><b>${n+1}</b></span>`).join("")}</span>`,$v=e=>e.some(t=>t.label)?`<div class="fe-dv-mark-key">${e.map((t,n)=>`<span><b>${n+1}</b>${w(t.label??"")}</span>`).join("")}</div>`:"";function Ev(e){let t=(e.caption?`<span class="fe-dv-caption">${w(e.caption)}</span>`:"")+(e.marks?$v(e.marks):"");return t?`<figcaption>${t}</figcaption>`:""}function Mv(e,t){let n=t.offsetParent;if(!n||!e.naturalWidth)return;let r=e.getBoundingClientRect(),a=n.getBoundingClientRect(),i=getComputedStyle(e).objectFit,o=i==="cover",s=Math[o?"max":"min"](r.width/e.naturalWidth,r.height/e.naturalHeight,...i==="scale-down"?[1]:[]),l=e.naturalWidth*s,d=e.naturalHeight*s;t.style.left=`${r.left-a.left+n.scrollLeft+(r.width-l)/2}px`,t.style.top=`${r.top-a.top+n.scrollTop+(o?0:(r.height-d)/2)}px`,t.style.width=`${l}px`,t.style.height=`${d}px`}function Lv(e,t){let n=()=>Mv(e,t);e.complete?n():e.addEventListener("load",n,{once:!0}),new ResizeObserver(n).observe(e)}var ft=(e,t,n,r="")=>`<button type="button" class="btn" data-icon data-size="sm" data-media="${e}" title="${w(n)}" aria-label="${w(n)}"${r}>${t}</button>`;function Un(e,{compare:t=!1,tone:n="",lead:r=!1}={}){let a=e.kind==="html"?`<div class="fe-dv-frame"><iframe sandbox="allow-scripts" src="${w(e.src)}" title="${w(e.name)}" loading="lazy" tabindex="-1"></iframe></div>`:`<img src="${w(e.src)}" alt="${w(e.name)}" loading="lazy">${e.marks?Ss(e.marks):""}`;return`<figure class="fe-dv-media" data-kind="${e.kind}" data-src="${w(e.src)}" data-name="${w(e.name)}"${n?` data-tone="${n}"`:""}${r?" data-lead":""}${e.marks?` data-marks="${w(JSON.stringify(e.marks))}"`:""}>
    ${a}
    <span class="fe-dv-media-acts">
      ${e.marks?ft("marks",O.eye,"Show or hide the marks",' aria-pressed="true"'):""}
      ${e.kind==="img"?ft("zoom",O.zoomIn,"Grow to the full row, or shrink back"):""}
      ${ft("focus",O.size,"Open large; \u2190 \u2192 go to the next")}
      ${t?ft("compare",ir.column,"Compare with another side by side",' aria-pressed="false"'):""}
    </span>
    ${Ev(e)}
  </figure>`}function ap(e){return e.length?`<div class="fe-dv-strip" data-media-set>${e.map(t=>Un(t)).join("")}</div>`:""}var Tv=e=>[...e.querySelectorAll(".fe-dv-media")],ys=e=>{let t=e.dataset.marks?np(JSON.parse(e.dataset.marks)):[],n=e.closest("[data-media-choice]"),r=n?{code:n.dataset.mediaChoice,num:n.dataset.mediaNum??n.dataset.mediaChoice,label:$c(n.dataset.mediaChoice,n.dataset.mediaName??""),rec:"mediaRec"in n.dataset}:void 0;return{src:e.dataset.src,name:e.dataset.name,kind:e.dataset.kind,...t.length?{marks:t}:{},...r?{cat:r}:{}}},Cv=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";function Av(e){let t=!e.classList.contains("zoomed");e.classList.toggle("zoomed",t);let n=e.closest("[data-media-label]");n?.classList.toggle("zoomed",!!n.querySelector(".fe-dv-media.zoomed")),t&&requestAnimationFrame(()=>e.scrollIntoView({block:"nearest",behavior:Cv()}))}function ip(e){let t=[...e.querySelectorAll(".zoomed")];return t.forEach(n=>n.classList.remove("zoomed")),t.length>0}var fn=null,ks=!0;function op(e,t){ks=t,e.classList.toggle("marks-off",!t)}he("dp-view-step",e=>fn?.step?.(e==="\u2190"?-1:1),()=>!!fn?.layer.open);function sp(e,t){let n=document.createElement("div");return n.className="fe-dlg fe-dv-view",n.innerHTML=`<div class="fe-dlg-bg scrim"></div>
    <div class="panel fe-dv-view-box" role="dialog" aria-label="${w(t)}" tabindex="-1">
      <header class="bar fe-dv-view-head"><span class="fe-dv-view-titles"><b class="fe-dv-view-title">${w(e)}</b><span class="fe-dv-view-sub" hidden></span></span><span class="fe-dv-view-tools"></span>${ft("close",O.close,"Close (Esc)")}</header>
      <div class="fe-dv-view-body"></div>
    </div>`,(document.getElementById("fe")??document.body).append(n),{root:n,body:n.querySelector(".fe-dv-view-body"),head:n.querySelector(".fe-dv-view-head")}}function lp(e,t){let n=He(e,{kind:"dialog",place:"none",focus:e.querySelector(".fe-dv-view-box"),backdrop:e.querySelector(".fe-dlg-bg"),onClose:()=>{e.remove(),fn=null,t?.()}});return e.querySelector('[data-media="close"]').addEventListener("click",()=>n.close("api")),n}var zv=hr("bfb-dv-rail-w",0);function Ov(e,t=!1){let n=[];e.forEach((a,i)=>{let o=n[n.length-1];o&&o.cat?.code===a.cat?.code?o.at.push(i):n.push({cat:a.cat,at:[i]})});let r=a=>{let i=e[a];return`<button type="button" class="fe-dv-thumb" data-at="${a}" title="${w(i.name)}" aria-label="${w(`${i.cat?`${i.cat.label}: `:""}${i.name}`)}">${i.kind==="img"?`<img src="${w(i.src)}" alt="" loading="lazy" draggable="false">`:`<span class="fe-dv-thumb-mock">${w(i.name)}</span>`}</button>`};return n.map(a=>`<section class="fe-dv-rail-grp"${a.cat?` data-code="${w(a.cat.code)}"`:""}>
      ${a.cat?`<header class="fe-dv-rail-head" title="${w(a.cat.label)}">${t?`<button type="button" class="fe-dv-rail-pick" role="radio" aria-checked="false" data-pick="${w(a.cat.code)}" title="Choose ${w(a.cat.label)}"><kbd class="fe-dp-num">${w(a.cat.num)}</kbd><span class="fe-dv-rail-name">${Ji(Hn(a.cat.label).key)}</span></button>`:`<kbd class="fe-dp-num">${w(a.cat.num)}</kbd><span class="fe-dv-rail-name">${Ji(Hn(a.cat.label).key)}</span>`}</header>`:""}
      <div class="fe-dv-rail-thumbs">${a.at.map(r).join("")}</div>
    </section>`).join("")}function ep(e,t,n,r){fn?.layer.close("replaced");let{root:a,body:i,head:o}=sp("","Large view"),s=document.createElement("nav"),l=document.createElement("div"),d=document.createElement("div"),c=document.createElement("div");if(l.className="fe-dv-view-row",d.className="fe-dv-view-main",c.className="fe-dv-choice",i.replaceWith(l),e.length>1){let M=document.createElement("div");M.className="fe-dv-rail-pane",s.className="fe-dv-rail",s.setAttribute("aria-label","Everything in this set"),s.innerHTML=Ov(e,!!r?.querySelector('input[type="radio"]')),M.innerHTML=Tc,M.prepend(s),l.append(M),Cc(M,{width:zv,min:120,label:"Resize the pictures"})}d.append(c,i),l.append(d),r&&Lc(s,d,r);let h=r?Mc(r):null,f=o.querySelector(".fe-dv-view-title"),u=o.querySelector(".fe-dv-view-sub");h&&(f.innerHTML=`<span class="badge" data-size="sm" data-tone="quiet">${w(h.id)}</span> <span class="fe-dv-view-name">${w(h.title)}</span>`,f.title=h.title,u.textContent=u.title=h.sub,u.hidden=!h.sub);let g=null,p,v=e.some(M=>M.marks);o.querySelector(".fe-dv-view-tools").innerHTML=(v?ft("marks",O.eye,"Show or hide the marks",' aria-pressed="true"'):"")+(e.length>1?`${ft("prev",O.prev,"Previous (\u2190)")}<span class="fe-dv-view-at"></span>${ft("next",O.next,"Next (\u2192)")}`:"");let y=o.querySelector(".fe-dv-view-at"),S=o.querySelector('[data-media="marks"]');a.classList.toggle("marks-off",!ks),S?.setAttribute("aria-pressed",String(ks));let x=t,k=()=>{let M=e[x];y&&(y.textContent=`${x+1} of ${e.length}`),c.hidden=!M.cat&&!h,M.cat?c.innerHTML=Ec(M.cat,M.name):h?c.innerHTML=`<p class="fe-dv-choice-tx">${w(M.name)}</p>`:f.textContent=M.name,s.querySelectorAll(".fe-dv-thumb").forEach(A=>{A.dataset.at===String(x)?(A.setAttribute("aria-current","true"),A.scrollIntoView({block:"nearest"})):A.removeAttribute("aria-current")}),i.dataset.kind=M.kind,S&&(S.hidden=!M.marks),g&&(p=g.state()),g=null,M.kind==="html"?i.innerHTML=`<iframe class="fe-dv-view-frame" sandbox="allow-scripts" src="${w(M.src)}" title="${w(M.name)}"></iframe>`:(i.innerHTML='<div class="fe-ql-imgwrap"></div>',g=Na(i.firstElementChild,{href:M.src,name:M.name,path:decodeURIComponent(new URL(M.src,location.href).pathname),notify:n,start:p,openMore:typeof chrome>"u"||!chrome.runtime?.id?void 0:A=>vi(A,decodeURIComponent(new URL(M.src,location.href).pathname),!1,ui(Rt()),n),openNative:A=>typeof chrome>"u"||!chrome.runtime?.id?Promise.resolve(!1):new Promise(T=>chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:"com.better_file_browser.ghostty",payload:{action:"open_file",path:A}},N=>T(!chrome.runtime.lastError&&!!N?.ok&&N.response?.success===!0)))}),M.marks&&i.querySelector(".fe-ql-imgsizer")?.insertAdjacentHTML("beforeend",Ss(M.marks)))},E=M=>{e.length>1&&(x=(x+M+e.length)%e.length,k())};o.querySelector('[data-media="prev"]')?.addEventListener("click",()=>E(-1)),o.querySelector('[data-media="next"]')?.addEventListener("click",()=>E(1)),s.addEventListener("click",M=>{let A=M.target.closest(".fe-dv-thumb");A&&(x=Number(A.dataset.at),k())}),a.addEventListener("wheel",M=>{(M.ctrlKey||M.metaKey)&&M.preventDefault()},{passive:!1}),S?.addEventListener("click",()=>{let M=a.classList.toggle("marks-off");S.setAttribute("aria-pressed",String(!M))}),k(),fn={layer:lp(a),step:E}}function Nv(e,t,n,r){fn?.layer.close("replaced");let{root:a,body:i,head:o}=sp(`${n[0]}  \xB7  ${n[1]}`,"Compare two");o.querySelector(".fe-dv-view-tools").innerHTML=ft("out",O.zoomOut,"Zoom out both")+ft("fit",O.fit,"Fit both")+ft("in",O.zoomIn,"Zoom in both"),i.classList.add("fe-dv-compare"),i.innerHTML=[e,t].map((h,f)=>`<section class="fe-dv-cmp-pane" data-kind="${h.kind}">
      <div class="fe-dv-cmp-label">${w(n[f])}</div>
      <div class="fe-dv-cmp-scroll">${h.kind==="html"?`<iframe sandbox="allow-scripts" src="${w(h.src)}" title="${w(h.name)}"></iframe>`:`<span class="fe-dv-pic"><img src="${w(h.src)}" alt="${w(h.name)}">${h.marks?Ss(h.marks):""}</span>`}</div>
    </section>`).join("");let s=[...i.querySelectorAll(".fe-dv-cmp-scroll")],l=1,d=h=>{l=Math.min(8,Math.max(1,h)),s.forEach(f=>f.style.setProperty("--zoom",String(l)))};o.querySelector(".fe-dv-view-tools").addEventListener("click",h=>{let f=h.target.closest("[data-media]")?.dataset.media;f==="in"?d(l*1.5):f==="out"?d(l/1.5):f==="fit"&&d(1)});let c=!1;for(let h of s)h.addEventListener("scroll",()=>{if(c)return;c=!0;let f=h.scrollLeft/Math.max(1,h.scrollWidth-h.clientWidth),u=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);for(let g of s)g!==h&&(g.scrollLeft=f*(g.scrollWidth-g.clientWidth),g.scrollTop=u*(g.scrollHeight-g.clientHeight));requestAnimationFrame(()=>{c=!1})});i.style.setProperty("--mock-tall",`${yv}px`),fn={layer:lp(a,r)}}var tp=e=>[...e.querySelectorAll(".fe-md img")].filter(t=>!t.closest(".fe-dv-media, a"));function dp(e,t){let n=new ResizeObserver(o=>{for(let s of o)s.target.style.setProperty("--scale",String(s.contentRect.width/Qf))});e.querySelectorAll(".fe-dv-frame").forEach(o=>{o.style.setProperty("--mock-w",`${Qf}px`),n.observe(o)}),e.querySelectorAll(".fe-dv-media[data-marks]").forEach(o=>{let s=o.querySelector("img"),l=o.querySelector(".fe-dv-marks");s&&l&&Lv(s,l)});for(let o of tp(e))o.classList.add("fe-dv-prose-img"),o.title||="Open large";let r=[],a=()=>{r.splice(0).forEach(o=>o.querySelector('[data-media="compare"]')?.setAttribute("aria-pressed","false"))},i=o=>o.closest("[data-media-label]")?.dataset.mediaLabel||o.dataset.name;e.addEventListener("click",o=>{let s=o.target,l=s.closest("img.fe-dv-prose-img");if(l){o.preventDefault(),o.stopPropagation();let h=tp(e);ep(h.map(f=>({src:f.src,name:f.alt||decodeURIComponent(f.src.split("/").pop()||""),kind:"img"})),h.indexOf(l),t);return}let d=s.closest(".fe-dv-media");if(!d)return;let c=s.closest("[data-media]")?.dataset.media??(d.dataset.kind!=="img"?"":d.closest(".fe-dv-stage")?"focus":"zoom");if(o.preventDefault(),o.stopPropagation(),!!c){if(c==="marks"){let h=d.classList.toggle("marks-off");d.querySelector('[data-media="marks"]').setAttribute("aria-pressed",String(!h))}else if(c==="zoom")Av(d);else if(c==="focus"){let h=Tv(d.closest("[data-media-set]")??d);ep(h.map(ys),h.indexOf(d),t,d.closest(".fe-dp-card"))}else if(c==="compare"){let h=r.indexOf(d);if(h>=0){r.splice(h,1),d.querySelector('[data-media="compare"]').setAttribute("aria-pressed","false");return}if(r[0]&&r[0].closest("[data-media-set]")!==d.closest("[data-media-set]")&&a(),r.push(d),d.querySelector('[data-media="compare"]').setAttribute("aria-pressed","true"),r.length===2){let[f,u]=r;Nv(ys(f),ys(u),[i(f),i(u)],a)}}}},!0)}var cp=/^(light|dark)$/i,fp=/^(\d{3,4}|phone|mobile|tablet|desktop|narrow|wide)$/i,xi=e=>e.charAt(0).toUpperCase()+e.slice(1);function Gn(e){let t=e.map(o=>{let s=o.split("/").pop().replace(/\.\w+$/,"").split(/[-_ .]+/).filter(Boolean);return{theme:s.find(l=>cp.test(l))?.toLowerCase()??"",size:s.find(l=>fp.test(l))?.toLowerCase()??"",rest:s.filter(l=>!cp.test(l)&&!fp.test(l))}}),n=new Set(t.map(o=>o.rest.join(" "))).size,r=0;for(;n>1&&t.every(o=>o.rest.length>r+1&&o.rest[r]===t[0].rest[r]);)r++;let a=o=>t.map(s=>{let l=o||s.rest.length<=r+1||!/^[a-z]?\d{1,3}$/i.test(s.rest[r])?r:r+1;return{theme:s.theme,size:s.size,screen:xi(s.rest.slice(l).join(" ")||"Screen")}}),i=a(!1);return new Set(i.map(o=>JSON.stringify(o))).size===e.length?i:a(!0)}function $s(e){let t=Gn(e);return t.map(n=>n.theme&&t.some(r=>r.theme&&r.theme!==n.theme&&r.screen===n.screen&&r.size===n.size)?n.theme:"")}var Es=()=>`<span class="fe-dv-stage-vars fe-dv-tone" role="group" aria-label="Light or dark pictures">
    <button type="button" class="btn" data-icon data-size="sm" data-tone-set="light" aria-pressed="false" title="Light pictures" aria-label="Light pictures">${O.appearance}</button><button type="button" class="btn" data-icon data-size="sm" data-tone-set="dark" aria-pressed="false" title="Dark pictures" aria-label="Dark pictures">${O.moon}</button></span>`;function Yr(e,t){let n=e.map((o,s)=>({s:o,i:s})).filter(o=>o.s.of===t.of),r=n.filter(o=>o.s.screen===t.screen),a=r.length||!t.of?r:n,i=o=>(t.theme&&o.theme===t.theme?2:0)+(t.size&&o.size===t.size?1:0);return a.reduce((o,s)=>i(s.s)>i(o.s)?s:o,a[0])?.i??0}function yi(e){return e.length<2?ap(e):mp(e,Gn(e.map(t=>t.name)),e.map(t=>Un(t)).join(""))}function pp(e){let t=e.filter(r=>r.media.length).map(r=>Gn(r.media.map(a=>a.name))),n=t.map(r=>new Set(r.map(a=>a.screen)));return t.length>1&&t.every((r,a)=>r.length>2&&new Set(r.map(i=>JSON.stringify(i))).size===r.length&&[...n[a]].filter(i=>n[0].has(i)).length*2>=Math.min(n[a].size,n[0].size))}function hp(e){let t=e.filter(n=>n.media.length);return mp(t.flatMap(n=>n.media),t.flatMap(n=>Gn(n.media.map(r=>r.name)).map(r=>({...r,of:n.code}))),t.map(n=>`<div class="fe-dv-stage-of" data-media-label="${w(`${n.code} \xB7 ${n.label}`)}" data-media-choice="${w(n.code)}" data-media-name="${w(n.label)}" data-media-num="${e.indexOf(n)+1}"${n.rec?" data-media-rec":""}>${n.media.map(r=>Un(r,{compare:!0})).join("")}</div>`).join(""))}function mp(e,t,n){let r=[...new Set(t.map(a=>a.screen))];return`<div class="fe-dv-stage" data-media-set data-shots="${w(JSON.stringify(t))}">
    <div class="fe-dv-stage-view">${n}</div>
    <div class="fe-dv-stage-cap">
      ${t[0].of?'<span class="fe-dv-stage-choice"></span>':""}
      <b class="fe-dv-stage-name"></b><span class="fe-dv-stage-at"></span>
      <span class="fe-dv-stage-vars" data-var="size" role="group" aria-label="Width"></span>
      ${r.length>1?`<button type="button" class="btn" data-icon data-size="sm" data-stage="-1" title="Previous screen (\u2190)" aria-label="Previous screen">${O.prev}</button><button type="button" class="btn" data-icon data-size="sm" data-stage="1" title="Next screen (\u2192)" aria-label="Next screen">${O.next}</button>`:""}
    </div>
    ${r.length>1?`<div class="fe-dv-stage-rail">${r.map(a=>{let i=e[t.findIndex(o=>o.screen===a)];return`<button type="button" class="fe-dv-stage-pick" data-screen="${w(a)}" title="${w(a)}">${i.kind==="img"?`<img src="${w(i.src)}" alt="" loading="lazy" draggable="false">`:`<span class="fe-dv-thumb-mock">${O.file}</span>`}<span>${w(a)}</span></button>`}).join("")}</div>`:""}
  </div>`}function gp(e,t){let n=[...e.querySelectorAll(".fe-dv-stage")],r=new Map(n.map(f=>[f,JSON.parse(f.dataset.shots)])),a=new Map,i=new Map,o=()=>t.dataset.theme==="light"?"light":"dark",s=o();function l(f,u){let g=r.get(f),p=g[u];a.set(f,u);let v=[...f.querySelectorAll(".fe-dv-stage-view .fe-dv-media")];v.forEach((M,A)=>M.classList.toggle("on",A===u));let y=g.filter(M=>M.of===p.of),S=[...new Set(y.map(M=>M.screen))],x=f.querySelector(".fe-dv-stage-choice");x&&(x.textContent=x.title=v[u].closest("[data-media-name]").dataset.mediaName);for(let M of new Set(g.map(A=>A.of)))if(M!==p.of){let A=v[Yr(g,{...p,of:M})]?.querySelector("img");A&&(A.loading="eager")}f.querySelector(".fe-dv-stage-name").textContent=p.screen,f.querySelector(".fe-dv-stage-at").textContent=S.length>1?`${S.indexOf(p.screen)+1} of ${S.length}`:"";let k=f.querySelector('[data-var="size"]'),E=[...new Set(y.filter(M=>M.screen===p.screen).map(M=>M.size).filter(Boolean))];k.hidden=E.length<2,k.innerHTML=E.length<2?"":E.map(M=>{let A=y.some(T=>T.screen===p.screen&&T.size===M&&T.theme===p.theme);return`<button type="button" class="btn" data-size="sm" data-value="${w(M)}" aria-pressed="${M===p.size}" title="${A?xi(M):`${xi(M)}, in another theme`}">${xi(M)}</button>`}).join(""),f.querySelectorAll(".fe-dv-stage-pick").forEach(M=>{let A=M.dataset.screen===p.screen;M.hidden=!S.includes(M.dataset.screen);let T=M.querySelector("img"),N=v[Yr(g,{screen:M.dataset.screen,theme:s||p.theme,size:"",of:p.of})]?.dataset.src;T&&N&&T.getAttribute("src")!==N&&(T.src=N),A?M.setAttribute("aria-current","true"):M.removeAttribute("aria-current");let P=M.parentElement;A&&(M.offsetLeft<P.scrollLeft||M.offsetLeft+M.offsetWidth>P.scrollLeft+P.clientWidth)&&(P.scrollLeft=M.offsetLeft-P.clientWidth/2+M.offsetWidth/2)})}let d=(f,u)=>{let g=r.get(f),p=g[a.get(f)];i.set(f,u),l(f,Yr(g,{screen:u,theme:s||p.theme,size:p.size,of:p.of}))};function c(f,u){let g=r.get(f),p=g[a.get(f)],v=[...new Set(g.filter(S=>S.of===p.of).map(S=>S.screen))],y=v.indexOf(p.screen);d(f,v[(y+u+v.length)%v.length])}let h=f=>{s=f,e.dataset.tone=f,e.querySelectorAll("[data-tone-set]").forEach(u=>u.setAttribute("aria-pressed",String(u.dataset.toneSet===f)));for(let u of n)a.has(u)&&d(u,r.get(u)[a.get(u)].screen)};h(s),new MutationObserver(()=>{o()!==s&&h(o())}).observe(t,{attributes:!0,attributeFilter:["data-theme"]});for(let f of n){let u=r.get(f);l(f,Yr(u,{...u[0],theme:s}))}return e.addEventListener("click",f=>{let u=f.target,g=u.closest(".fe-dv-stage"),p=u.closest("[data-tone-set]");if(p){h(p.dataset.toneSet);return}if(!g)return;let v=u.closest("[data-stage]"),y=u.closest(".fe-dv-stage-pick"),S=u.closest(".fe-dv-stage-vars [data-value]");if(v)c(g,Number(v.dataset.stage));else if(y)d(g,y.dataset.screen);else if(S){let x=r.get(g),k=x[a.get(g)],E=S.dataset.value,M=x.findIndex(A=>A.of===k.of&&A.screen===k.screen&&A.size===E&&A.theme===k.theme);l(g,M>=0?M:x.findIndex(A=>A.of===k.of&&A.screen===k.screen&&A.size===E)),g.querySelector(`[data-var="size"] [data-value="${CSS.escape(E)}"]`)?.focus()}}),{step(f,u){let g=f.querySelector(".fe-dv-stage");return!g||!g.querySelector(".fe-dv-stage-rail")?!1:(c(g,u),!0)},choose(f,u){let g=f.querySelector(".fe-dv-stage"),p=g&&r.get(g);if(!g||!p?.some(y=>y.of===u))return;let v=p[a.get(g)];v.of!==u&&l(g,Yr(p,{screen:i.get(g)??v.screen,theme:s||v.theme,size:v.size,of:u}))}}}var up=2,pn=(e,t=3)=>`<div class="fe-dv-clamp" style="--lines:${t}"><div class="fe-dv-clamp-in">${e}</div><button type="button" class="btn fe-dv-more" data-size="sm" aria-expanded="false" hidden>${O.chevronDown}More</button></div>`;function vp(e){let t=r=>{if(r.classList.contains("open"))return;let a=r.querySelector(".fe-dv-clamp-in");if(r.classList.remove("whole"),!a.clientHeight)return;let i=a.scrollHeight-a.clientHeight,o=parseFloat(getComputedStyle(a.querySelector("p, li")??a).lineHeight)||20;r.classList.toggle("whole",i>1&&i<=o*(up+.5)),r.querySelector(".fe-dv-more").hidden=i<=o*(up+.5)},n=new ResizeObserver(r=>r.forEach(a=>t(a.target.parentElement)));e.querySelectorAll(".fe-dv-clamp-in").forEach(r=>n.observe(r)),e.addEventListener("click",r=>{let a=r.target.closest(".fe-dv-more");if(!a)return;r.stopPropagation();let o=a.closest(".fe-dv-clamp").classList.toggle("open");a.innerHTML=O.chevronDown+(o?"Less":"More"),a.setAttribute("aria-expanded",String(o))})}var ki=e=>e.group||"Your input",pt=(e,t)=>!e.accept?.length||e.accept.includes(t),Ls=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,bp=(e,t)=>t.kind==="audio"&&t.line!==void 0&&t.line<(e.prompts?.length??0),Ms=(e,t,n,r,a="")=>`<button type="button" class="btn" data-icon data-size="sm"${a?` data-tone="${a}"`:""} data-cap="${e}" data-n="${t}" title="${w(r)}" aria-label="${w(r)}">${n}</button>`,wp=(e,t,n)=>`<span class="fe-dp-cap-acts">
    <button type="button" class="btn" data-size="sm" data-cap="play" data-n="${e.n}" aria-pressed="${n}" title="${w(`${n?"Stop":"Play"} ${t}${e.mic?`. ${e.mic}`:""}`)}">${n?O.stop:O.play}<span>${e.seconds===void 0?"Play":Ls(Math.max(1,Math.round(e.seconds)))}</span></button>
    ${Ms("redo",e.n,O.reset,`Record ${t} again`)}${Ms("drop",e.n,O.trash,`Delete ${t}`,"danger")}</span>`;function Ts(e,t,n,r){return(e.prompts??[]).map((a,i)=>{let o=t.find(s=>s.line===i&&s.kind==="audio");return`<li class="fe-dp-cap-line" data-line="${i}"${i===n?' aria-current="step"':""}${o?" data-got":""}>
      <kbd class="fe-dp-num">${i+1}</kbd><span class="fe-dp-cap-words">${w(a)}</span>${o?wp(o,`line ${i+1}`,r===o.n):""}</li>`}).join("")}function xp(e,t,n,r){let a=0;return t.filter(i=>!bp(e,i)).map(i=>{let o=i.name||(i.kind==="audio"?`Take ${++a}`:i.file.split("/").pop()),s=w(n+i.file);return i.kind==="audio"?`<li class="fe-dp-cap-item">${O.mic}<span class="fe-dp-cap-name">${w(o)}</span>${wp(i,o,r===i.n)}</li>`:`<li class="fe-dp-cap-item">${i.kind==="image"?`<img src="${s}" alt="" loading="lazy">`:O.file}<a class="fe-dp-cap-name" href="${s}" target="_blank" rel="noopener">${w(o)}</a>
      <span class="fe-dp-cap-size">${w(Qe(i.bytes))}</span><span class="fe-dp-cap-acts">${Ms("drop",i.n,O.trash,`Delete ${o}`,"danger")}</span></li>`}).join("")}function yp(e,t){let n=t.takes.filter(i=>i.id===e.id),r=!!t.texts[e.id]?.trim();if(n.length&&!r&&n.every(i=>bp(e,i)))return`${new Set(n.map(i=>i.line)).size}/${e.prompts.length}`;let a=n.length+(r?1:0);return a?String(a):""}function kp(e,t){let n=pt(e,"audio"),r=n||pt(e,"image")||pt(e,"file"),a=pt(e,"file")?"":[pt(e,"image")?"image/*":"",n?"audio/*":""].filter(Boolean).join(",");return`<article class="card fe-dp-card" data-id="${w(e.id)}" data-kind="capture" tabindex="-1">
    <header class="fe-dp-card-head"><h3 class="fe-dp-q">${w(e.title||e.id)}</h3><span class="badge fe-dp-cap-tally" data-size="sm" data-tone="quiet"${e.optional?"":" hidden"}>${e.optional?"Optional":""}</span></header>
    ${t}
    ${e.prompts?.length?`<ol class="fe-dp-cap-lines">${Ts(e,[],0,null)}</ol>`:""}
    ${r?`<div class="fe-dp-cap-tools">
      ${n?`<button type="button" class="btn" data-variant="solid" data-cap="record" title="Record (r)">${O.mic}<span>Record</span></button>
      <span class="fe-dp-cap-live" hidden><i></i><span class="fe-dp-cap-time">0:00</span></span>`:""}
      <button type="button" class="btn" data-variant="outline" data-cap="attach" title="Pick files, or drop or paste them here">${O.attach}<span>Attach</span></button>
      <input type="file" multiple hidden data-cap-files${a?` accept="${a}"`:""}>
      ${n?`<input type="file" hidden data-cap-voice accept="audio/*" capture="user"><span class="fe-dp-cap-mic" hidden>${za(`fe-dp-mic-${w(e.id)}`,[],"Microphone","quiet")}</span>`:""}
    </div>`:""}
    <p class="notice" role="status" hidden></p>
    <ul class="fe-dp-cap-kept" hidden></ul>
    ${pt(e,"text")?`<div class="fe-dp-note"><textarea class="tb" data-cap-text rows="2" placeholder="${n?"Or type it":"Type here"}" aria-label="${w(e.title||e.id)}"></textarea>${Ht}</div>`:""}
  </article>`}function Sp(e){let t=new Map;for(let n of e.captures??[])t.set(ki(n),[...t.get(ki(n))??[],n]);return t}var Xr=(e,t)=>`<div class="fe-dp-md">${Ot(kr(e).replace(/([^\n])\n(?!\n)/g,`$1  
`),t)}</div>`,Hv=e=>/[─│┌┐└┘├┤═║╭╮╰╯]/.test(e)||/\S {3,}\S/.test(e),Dv=(e,t)=>{let n=Hv(e);return`<div class="fe-dp-preview" data-view="${n?"raw":"md"}">
    <button type="button" class="btn fe-dp-rawbtn" data-size="sm" aria-pressed="${n}" title="Show the text exactly as written, or rendered">${O.fmtCode}Raw</button>
    ${Xr(e,t)}
    <pre class="fe-dp-pre">${w(e)}</pre>
  </div>`},Jr=(e,t)=>(e??[]).map(n=>rp(t,n)).filter(n=>!!n),Ep=(e,t)=>t?`
  <div class="fe-dp-note" hidden>
    <textarea class="tb" data-note="${w(e)}" rows="2" placeholder="A note for Claude about ${w(e)}" aria-label="Note on ${w(e)}"></textarea>${Ht}
  </div>
  <div class="fe-dp-notefoot">
    <button type="button" class="btn fe-dp-addnote" data-size="sm" data-note-for="${w(e)}" aria-expanded="false" title="Add a note (n)" aria-label="Note on ${w(e)}">${O.comment}<span>Note</span>${O.chevronDown}</button>
  </div>`:"",Pv=e=>{let{key:t,rest:n}=Hn(e);return n?`<b>${w(t)}</b>${Sr(e.slice(t.length))}`:Sr(e)},Iv=(e,t)=>{let n=Gn(e.map(a=>a.name)),r=n[t];return n.findIndex(a=>a.theme&&a.theme!==r.theme&&a.screen===r.screen&&a.size===r.size)},Mp=(...e)=>e.some(t=>$s(t.map(n=>n.name)).some(Boolean));function $p(e,t,n,r,a=!1,i=!1){let o=i?[]:Jr(t.images,r),s=$s(o.map(c=>c.name)),l=o.length-s.filter(c=>c).length/2,d=s[0]?Iv(o,0):-1;return`<label class="fe-dp-opt${o.length?" tile":""}${a?" none":""}" data-code="${w(t.code)}" data-media-label="${w(`${t.code} \xB7 ${t.label}`)}" data-media-choice="${w(t.code)}" data-media-name="${w(t.label)}" data-media-num="${n}"${t.rec?" data-media-rec":""} title="Answer code ${w(t.code)}">
      <input type="radio" name="dp-${w(e.id)}" value="${w(t.code)}">
      ${o.length?`<span class="fe-dp-tile-img" style="--rest:${Math.min(3,Math.max(1,l-1))}">${o.map((c,h)=>Un(c,{compare:!0,tone:s[h],lead:h===0||h===d})).join("")}</span>`:""}
      <span class="fe-dp-opt-row">
        <kbd class="fe-dp-num">${n}</kbd>
        <span class="fe-dp-opt-tx"><span class="fe-dp-opt-lbl">${Pv(t.label)}</span>${t.why?`<span class="fe-dp-why">${Sr(t.why)}</span>`:""}</span>
        ${t.rec?'<span class="badge fe-dp-rec" data-size="sm" data-tone="quiet">Recommended</span>':""}
      </span>
    </label>`}var qv=e=>e<=3?e:e===4?2:3;function jv(e,t){if(!e.group)return"";let n=t.groups?.[e.group]?.color;return`<span class="badge fe-dp-dgrp" data-size="sm" data-tone="quiet"${n?` style="--grp:${w(n)}"`:""}>${w(e.group)}</span>`}function Rv(e,t,n,r){let a=Jr(e.images,n),i=e.options.map(d=>({code:d.code,label:d.label,rec:!!d.rec,media:Jr(d.images,n)})),o=!a.length&&pp(i),s=o?0:e.options.filter(d=>d.images?.length).length,l=e.none?{code:La(e),label:e.noneLabel||"None of these"}:null;return`<article class="card fe-dp-card" data-id="${w(e.id)}" data-kind="decision" tabindex="-1">
    <header class="fe-dp-card-head"><span class="badge fe-dp-id" data-tone="quiet">${w(e.id)}</span><h3 class="fe-dp-q">${w(e.question)}</h3>${jv(e,t)}${Mp(a,...i.map(d=>d.media))?Es():""}</header>
    ${e.context?pn(Xr(e.context,n),a.length>1||o?6:3):""}
    ${o?hp(i):yi(a)}
    <div class="fe-dp-opts${s?" gallery":""}"${s?` style="--cols:${qv(s)}"`:""} role="radiogroup" aria-label="${w(e.question)}" data-media-set>
      ${e.options.map((d,c)=>$p(e,d,c+1,n,!1,o)).join("")}
      ${l?$p(e,l,e.options.length+1,n,!0):""}
    </div>
    ${Ep(e.id,r)}
  </article>`}function _v(e,t,n){let r=Object.entries(e.slots??{}),a=Jr(e.images,t);return`<article class="card fe-dp-card" data-id="${w(e.id)}" data-kind="section" tabindex="-1">
    <header class="fe-dp-card-head">
      <span class="badge fe-dp-id" data-tone="quiet">${w(e.id)}</span>
      <h3 class="fe-dp-q">${w(e.title||e.id)}</h3>
      ${e.prio?`<span class="badge fe-dp-prio" data-prio="${w(e.prio.toLowerCase())}">${w(e.prio)}</span>`:""}
      ${Mp(a)?Es():""}
      <label class="fe-dp-agree"><span class="fe-dp-agree-lbl">Agree</span>${xc({title:"Agree with this as drafted (a)",label:`Agree with ${e.id}`,checked:!0,small:!0,cls:"fe-dp-agree-sw"})}</label>
    </header>
    ${e.read?pn(Xr(e.read,t),4):""}
    ${e.pre?Dv(e.pre,t):""}
    ${r.length?`<dl class="fe-dp-slots">${r.map(([i,o])=>`<div class="fe-dp-slot" data-slot="${w(i.toLowerCase())}"><dt>${w(i)}</dt><dd>${Sr(String(o))}</dd></div>`).join("")}</dl>`:""}
    ${yi(a)}
    ${Ep(e.id,n)}
  </article>`}function Cs(e,t,n,r,a){let i=r.groups?.[t];return`<details class="fe-grp fe-dp-grp" data-grp="${w(e)}" open${i?.color?` style="--grp:${w(i.color)}"`:""}>
    <summary class="sect" data-level="group">${bt}${w(t)}<span class="fe-grp-n">${n.length}</span></summary>
    ${i?.context?`<div class="fe-dp-grp-ctx">${pn(Xr(i.context,a),2)}</div>`:""}
    <div class="fe-grp-body">${n.join("")}</div>
  </details>`}var As=e=>e.group||"To review";function Lp(e,t){let n=e.notes!==!1,r=[];for(let[o,s]of Sp(e))r.push(Cs("c:"+o,o,s.map(l=>kp(l,(l.context?pn(Xr(l.context,t),4):"")+yi(Jr(l.images,t)))),e,t));let a=e.decisions??[];a.length&&r.push(Cs("Decisions","Decisions",a.map(o=>Rv(o,e,t,n)),e,t));let i=new Map;for(let o of e.sections??[]){let s=As(o);i.has(s)||i.set(s,[]),i.get(s).push(_v(o,t,n))}for(let[o,s]of i)r.push(Cs("s:"+o,o,s,e,t));return n&&r.push(`<section class="card fe-dp-end" id="fe-dp-end">
    <h3 class="fe-dp-q">Notes for Claude</h3>
    <textarea class="tb" id="fe-dp-endnotes" rows="3" placeholder="Anything else Claude should know" aria-label="Notes for Claude"></textarea>${Ht}
  </section>`),r.join("")}var zE=Te("bfb-dp-archived-v1",[],Array.isArray);function Zr(e,t=Date.now()/1e3){let n=Math.max(0,t-e);return n<60?"just now":n<3600?`${Math.floor(n/60)} min`:n<86400?`${Math.floor(n/3600)} h`:n<86400*14?`${Math.floor(n/86400)} d`:`${Math.floor(n/(86400*7))} w`}var Fv=String.raw`(?=\s*$|\s*[.,:;·(]|\s+(?:since|on|in|with|until|for|and|as|off|by|at|to|through)\b)`,HE=[["not (?:built|started|done|yet)|none yet|built|on staging|staging|open",null],["needs you|blocked on you|waiting on you|on you","needs"],["waiting|running|started|in progress|in review|under way|blocked","waiting"],["ready","ready"],["parked|paused|deferred","parked"],["done|complete|completed|shipped|merged|closed|live|on production|ruled|approved","done"]].map(([e,t])=>[new RegExp(`^(?:${e})${Fv}`,"i"),t]);function Tp(e,t,n=t){if(!e.some(a=>a.n))return"";let r=e.filter(a=>a.n).map(a=>`<i data-state="${w(a.state)}" title="${a.n} ${w(a.label)}"></i>`.repeat(a.n)).join("");return`<span class="fe-dv-meter" title="${w(n)}"><span class="fe-dv-bar">${r}</span><span class="fe-dv-meter-n">${w(t)}</span></span>`}var Bv=4,Kv=120;function Cp(e,t){let n,r=e.map(a=>{let i=a.group&&a.group!==n?`<li class="fe-dv-outline-grp">${w(a.group)}</li>`:"";n=a.group;let o=!a.quietId&&a.id.length<=Bv;return`${i}<li><button type="button" class="row fe-dv-outline-row" data-target="${w(a.id)}" data-state="${w(a.state??"")}" title="${w(o?a.label:`${a.id}: ${a.label}`)}">
      <i></i>${o?`<span class="fe-dv-outline-id">${w(a.id)}</span>`:""}<span class="fe-dv-outline-lbl">${w(a.label)}</span><span class="fe-dv-outline-val">${w(a.value??"")}</span>
    </button></li>`}).join("");return`<nav class="fe-dv-outline" aria-label="${w(t)}"><div class="fe-dv-outline-h">${w(t)}</div><ol>${r}</ol></nav>`}function Si(e,t,n){let r=e.querySelector(`.fe-dv-outline-row[data-target="${CSS.escape(t)}"]`);r&&(n.state!==void 0&&(r.dataset.state=n.state),n.value!==void 0&&(r.querySelector(".fe-dv-outline-val").textContent=n.value))}function Ap(e,t,n,r,a=()=>null,i=()=>0){e.addEventListener("click",c=>{let h=c.target.closest(".fe-dv-outline-row");h&&r(h.dataset.target)});let o=new Map,s=c=>{let h=c.getBoundingClientRect(),f=t.getBoundingClientRect();return h.bottom>f.top+i()+Math.min(Kv,h.height/2)&&h.top<f.bottom},l=()=>{let c=a(),h=c&&s(c)?c:n.find(g=>o.get(g)&&s(g))??n.find(g=>o.get(g));if(!h)return;e.querySelectorAll(".fe-dv-outline-row.active").forEach(g=>{g.classList.remove("active"),g.removeAttribute("aria-current")});let f=e.querySelector(`.fe-dv-outline-row[data-target="${CSS.escape(h.dataset.id??"")}"]`);if(!f)return;f.classList.add("active"),f.setAttribute("aria-current","location");let u=f.closest("ol");(f.offsetTop<u.scrollTop||f.offsetTop+f.offsetHeight>u.scrollTop+u.clientHeight)&&(u.scrollTop=f.offsetTop-u.clientHeight/2)},d=new IntersectionObserver(c=>{c.forEach(h=>o.set(h.target,h.isIntersecting)),l()},{root:t,rootMargin:"0px 0px -55% 0px",threshold:[0,.1,.25,.5,.75,1]});return n.forEach(c=>d.observe(c)),l}var Ns={pic:100,crop:"",text:100},Yn=[40,50,75,100,125,150,200],Wv=["Small","50%","75%","100%","125%","150%","Large"],Op=[90,100,110,125,150],Vv=[["","Whole picture"],["2.3333","21:9"],["1.7778","16:9"],["1.5","3:2"],["1.3333","4:3"],["1","Square"],["0.75","3:4"],["0.5625","9:16"]].map(([e,t])=>({value:e,label:t,hint:e?"from the top":""})),Hs=Te("bfb-decision-look-v1",Ns,e=>!!e&&typeof e=="object"),Qr=()=>({...Ns,...Hs.get()}),zs=()=>{},$i={open:()=>{}};function ea(e){Hs.set({...Qr(),...e}),zs()}var Uv=(e,t="md")=>({pic:Lo(`${e}-pic`,Yn,"","Picture size",Wv),crop:za(`${e}-crop`,Vv,"Cut every picture to one shape",t),text:Lo(`${e}-text`,Op,"%","Text size")}),Os=(e,t)=>e.reduce((n,r)=>Math.abs(r-t)<Math.abs(n-t)?r:n);function Gv(e){let t=r=>document.getElementById(`${e}-${r}`),n=()=>{let r=Qr();t("pic").value=String(Os(Yn,r.pic)),t("crop").value=r.crop,t("text").value=String(Os(Op,r.text))};return t("pic").addEventListener("change",()=>ea({pic:Number(t("pic").value)})),t("crop").addEventListener("change",()=>ea({crop:t("crop").value})),t("text").addEventListener("change",()=>ea({text:Number(t("text").value)})),n(),n}var zp=e=>Math.round(Math.min(250,Math.max(25,e)));function Np(e,t){let n=Te(`bfb-dp-pics:${t}`,{},h=>!!h&&typeof h=="object"),r={...n.get()},a=()=>{let h=Qr();e.style.setProperty("--dp-text",String(h.text/100)),e.style.setProperty("--crop",h.crop||"auto"),e.toggleAttribute("data-crop",!!h.crop);for(let f of e.querySelectorAll(".fe-dp-card")){let u=r[f.dataset.id]??h.pic;f.style.setProperty("--pic",String(u/100)),u===100?delete f.dataset.sized:f.dataset.sized=u<100?"small":"big"}};zs=()=>{e.isConnected&&a()},Hs.onChange(zs);let i=0,o=0,s=100,l=0;for(let h of e.querySelectorAll(".fe-dp-card")){let f=h.dataset.id;h.querySelectorAll(".fe-dv-media").forEach((u,g)=>{let p=document.createElement("button");p.type="button",p.className="fe-dp-edge",p.title="Drag to size this question\u2019s pictures",u.append(p),Sn(p,{axis:"x",label:"Size of this question\u2019s pictures",size:()=>{let v=u.getBoundingClientRect();return i=v.width,o=v.right,s=r[f]??Qr().pic,l=i/s,{w:i,h:0}},apply:v=>{if(l<=0)return;let y=E=>(r[f]=zp(E),a(),u.getBoundingClientRect().right-o),S=v-i,x=zp(v/l),k=y(x);Math.abs(k-S)>2&&k*S>0&&Math.abs(y(s+(x-s)*S/k)-S)>Math.abs(k-S)&&y(x)},commit:()=>n.set(r),reset:()=>{delete r[f],a()}}),g&&(p.tabIndex=-1)})}let d=e.querySelector("#fe-dp-look"),c=null;$i.open=(h,f)=>{if(c?.open){c.close();return}let u=document.createElement("div"),g=Uv("fe-dp-lk");u.className="fe-ctx fe-dp-look",u.innerHTML=`${f?.html??""}<span>Pictures</span>${g.pic}<span>Crop</span>${g.crop}<span>Text</span>${g.text}
      <button type="button" class="btn" data-size="sm" title="Everything back to 100%, dragged sizes too">${O.reset}Reset</button>`,c=He(u,{kind:"popover",anchor:h,place:"below",align:"end",label:"Picture and text size",onClose:()=>u.remove()}),rn(u),f?.wire(u);let p=Gv("fe-dp-lk");u.querySelector(".btn:last-child").addEventListener("click",()=>{r={},n.set(r),ea(Ns),p()})},d.addEventListener("click",()=>$i.open(d)),he("dp-size",h=>{let f=Yn.indexOf(Os(Yn,Qr().pic))+(h==="="?1:-1);Yn[f]&&ea({pic:Yn[f]})},()=>!e.hidden&&!!e.querySelector(".fe-dv-media")),a()}var Yv=["audio/webm;codecs=opus","audio/mp4","audio/ogg;codecs=opus"];var Ds=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(",")[1]??""),r.onerror=()=>n(r.error),r.readAsDataURL(e)}),Zt=class extends Error{constructor(n,r=""){super(r||n);this.code=n}},Jv=e=>new Zt(e?.name||"Error",e?.message),Hp=async()=>(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind==="audioinput"&&e.label).map(e=>({id:e.deviceId,name:e.label}));function Xv(e,t){let n=new AudioContext,r=n.createAnalyser();n.createMediaStreamSource(e).connect(r),n.resume().catch(()=>{});let a=new Float32Array(r.fftSize),i=setInterval(()=>{n.state==="running"&&(r.getFloatTimeDomainData(a),t(Math.min(1,a.reduce((o,s)=>Math.max(o,Math.abs(s)),0))))},100);return()=>{clearInterval(i),n.close().catch(()=>{})}}function Dp(){let e=null;return{list:Hp,async start(t,n){let r;try{r=await navigator.mediaDevices.getUserMedia({audio:t?{deviceId:{ideal:t}}:!0})}catch(l){throw Jv(l)}let a=r.getAudioTracks()[0],i=[],o=new MediaRecorder(r,{mimeType:Yv.find(l=>MediaRecorder.isTypeSupported(l)),audioBitsPerSecond:96e3});o.ondataavailable=l=>{l.data.size&&i.push(l.data)};let s=new Promise(l=>{o.onstart=()=>l()});return o.start(1e3),await s,e={rec:o,stream:r,parts:i,from:performance.now(),mic:a.label,quiet:Xv(r,n.level)},a.onended=()=>n.ended(),{mic:a.label,mics:await Hp()}},async stop(){let t=e;if(e=null,!t)throw new Zt("NotRecording");let n=(performance.now()-t.from)/1e3;t.rec.state!=="inactive"&&await new Promise(a=>{t.rec.onstop=()=>a(),t.rec.stop()}),t.quiet(),t.stream.getTracks().forEach(a=>a.stop());let r=new Blob(t.parts,{type:t.rec.mimeType});return{base64:await Ds(r),mime:t.rec.mimeType,bytes:r.size,seconds:n,mic:t.mic}}}}var Zv=5e3;function Pp(){let e=null,t=0,n=null,r=new Map,a=()=>n??=new Promise((o,s)=>{let l=crypto.randomUUID(),d=document.createElement("iframe"),h=setTimeout(()=>{n=null,d.remove(),s(new Zt("NoRecorder","the recorder did not open"))},Zv);d.src=`${chrome.runtime.getURL("recorder.html")}#${l}`,d.allow="microphone; autoplay",d.className="fe-recorder",d.tabIndex=-1,d.setAttribute("aria-hidden","true"),d.onload=()=>{let f=chrome.runtime.connect({name:`bfb-recorder:${l}`});f.onMessage.addListener(u=>{if(u.ready){clearTimeout(h),o(f);return}if(u.level!==void 0){e?.level(u.level);return}if(u.ended){e?.ended();return}let g=r.get(u.n);r.delete(u.n),u.code?g?.no(new Zt(u.code,u.message)):g?.ok(u.value)}),f.onDisconnect.addListener(()=>{n=null,d.remove();for(let u of r.values())u.no(new Zt("NoRecorder","the recorder closed"));r.clear()})},document.body.append(d)}),i=async o=>{let s=await a(),l=++t;return new Promise((d,c)=>{r.set(l,{ok:h=>d(h),no:c}),s.postMessage({n:l,...o})})};return{list:()=>i({ask:"list"}),start:(o,s)=>(e=s,i({ask:"start",device:o})),stop:()=>i({ask:"stop"}).finally(()=>{e=null})}}var Ip=45,Qv=.01,eb=500,Ei=Oe("bfb-dp-mic-v1",""),tb={NotAllowedError:"Microphone blocked. Allow it when Chrome asks, and for Chrome in macOS Settings, Privacy, Microphone.",NotFoundError:"No microphone found.",NotReadableError:"The microphone is in use by another app."},qp=e=>tb[e?.code??""]??Ce(e,"Recording"),nb=()=>location.protocol==="file:"?Pp():navigator.mediaDevices&&"MediaRecorder"in window?Dp():null,Fe=(e,t)=>e.el.querySelector(t),Mi=(e,t)=>t!==null&&e.line===t&&e.kind==="audio";function Be(e,t,n="danger",r=!1){let a=Fe(e,".notice");a.hidden=!t,a.dataset.tone=n,a.innerHTML=t?`<span>${w(t)}</span>${r?`<button type="button" class="btn" data-size="sm" data-variant="outline" data-cap="retry">${O.refresh}Try again</button>`:""}`:""}var Ps=class{constructor(t,n){this.store=t;this.drawn=n;this.list={takes:[],texts:{}};this.last=Promise.resolve()}of(t){return this.list.takes.filter(n=>n.id===t.cap.id)}text(t){return this.list.texts[t.cap.id]??""}change(t){let n=this.last.then(()=>t(this.store)).then(r=>{this.list=r,this.drawn()});return this.last=n.catch(()=>{}),n}async keep(t,n){try{return await this.change(r=>r.add(t.cap.id,n)),!0}catch(r){return t.unsaved.push(n),Be(t,Ce(r,"Saving"),"danger",!0),!1}}};function ta(e,t){if(!e.cap.prompts?.length)return null;if(e.line!==null)return e.line;let n=e.cap.prompts.findIndex((r,a)=>!t.of(e).some(i=>Mi(i,a)));return n<0?null:n}function rb(e,t){let n=new Audio,r=null,a=()=>{if(!r)return;n.pause();let{id:i}=r;r=null,t(i)};return n.addEventListener("ended",a),{stop:a,of:i=>r?.id===i.cap.id?r.n:null,toggle(i,o){let s=r?.id===o.id&&r.n===o.n;a(),!s&&(r={id:o.id,n:o.n},n.src=e+o.file,n.play().catch(l=>{l.name!=="AbortError"&&(a(),Be(i,"This recording cannot be played here."))}),t(o.id))}}}function ab(e,t,n){let r=nb(),a=[],i=!1,o=null,s=async()=>{let{box:c,tick:h,heard:f,peak:u}=o;o=null,clearInterval(h);let g=ta(c,e),p=c.redo??e.of(c).find(v=>Mi(v,g))?.n;n(c);try{let{base64:v,mime:y,seconds:S,mic:x}=await r.stop();c.line=c.redo=null,await e.keep(c,{kind:"audio",base64:v,mime:y,seconds:S,mic:x,...g===null?{}:{line:g,prompt:c.cap.prompts[g]},...p===void 0?{}:{replace:p}})&&f&&u<Qv&&Be(c,`No sound from ${x||"the microphone"}. Pick another and redo it.`,"warn")}catch(v){Be(c,qp(v))}n(c)},l=async c=>{if(c.cap.prompts?.length&&ta(c,e)===null)return;if(t(),Be(c,""),!r){Fe(c,"[data-cap-voice]").click();return}let h=Fe(c,".fe-dp-cap-time"),f=Fe(c,".fe-dp-cap-live");try{let u=await r.start(Ei.get(),{level:p=>{o&&(o.heard=!0,o.peak=Math.max(o.peak,p),f.style.setProperty("--lv",String(Math.sqrt(p))))},ended:()=>{o&&d(s)}});a=u.mics,h.textContent="0:00",o={box:c,from:Date.now(),peak:0,heard:!1,tick:setInterval(()=>{o&&(h.textContent=Ls((Date.now()-o.from)/1e3))},250)},n(c);let g=a.find(p=>p.name===u.mic);g&&(Fe(c,".fe-dp-cap-mic .fe-dd").value=g.id)}catch(u){Be(c,qp(u))}},d=async c=>{if(!i){i=!0;try{await c()}finally{i=!1}}};return{live:()=>o?.box??null,toggle:c=>d(async()=>{let h=o?.box;o&&await s(),h!==c&&await l(c)}),name:()=>r?.list().then(c=>{a=c,n()},()=>{}),paint(c){let h=Fe(c,'[data-cap="record"]');if(!h)return;let f=o?.box===c,u=ta(c,e),g=!f&&!!c.cap.prompts?.length&&u===null,p=c.redo!==null||e.of(c).some(y=>Mi(y,u));if(h.innerHTML=f?`${O.stop}<span>Stop</span>`:`${O.mic}<span>${p?"Redo":"Record"}${u===null?"":` line ${u+1}`}</span>`,h.toggleAttribute("data-live",f),h.disabled=g,h.title=g?"Every line has a take":f?"Stop and save (r)":"Record (r)",Fe(c,".fe-dp-cap-live").hidden=!f,Fe(c,".fe-dp-cap-mic").hidden=!a.length,!a.length)return;let v=Fe(c,".fe-dp-cap-mic .fe-dd");v.querySelector("button").disabled=!!o,v.setOptions(a.map(y=>({value:y.id,label:y.name,icon:O.mic}))),v.value=a.some(y=>y.id===Ei.get())?Ei.get():a[0].id}}}async function jp(e,t,n,r=!1){Be(e,"");for(let a of t){let i=a.type.startsWith("audio/")?"audio":a.type.startsWith("image/")?"image":"file";if(!pt(e.cap,i)&&!pt(e.cap,"file")){Be(e,`${a.name}: this box does not take that kind of file.`);continue}if(a.size>Ip*1024*1024){Be(e,`${a.name} is over ${Ip} MB.`);continue}let o=r?ta(e,n):null,s=r?e.redo??n.of(e).find(l=>Mi(l,o))?.n:void 0;r&&(e.line=e.redo=null),await n.keep(e,{kind:i,base64:await Ds(a),mime:a.type,name:a.name,...o===null?{}:{line:o,prompt:e.cap.prompts[o]},...s===void 0?{}:{replace:s}})}}function ib(e,t,n){let r=new Map,a=(o,s)=>{clearTimeout(r.get(o)),n.text(o)!==s&&n.change(l=>l.text(o.cap.id,s)).then(()=>{o.unsaved.length||Be(o,"")},l=>Be(o,Ce(l,"Saving")))},i=(o,s)=>{let l=o.target,d="capText"in l.dataset?t(l):void 0;d&&(clearTimeout(r.get(d)),s?r.set(d,setTimeout(()=>a(d,l.value),eb)):a(d,l.value))};e.addEventListener("input",o=>i(o,!0)),e.addEventListener("change",o=>i(o,!1))}function ob(e,t){let n=(r,a)=>{let i=[...a?.files??[]];e.el.classList.remove("dropping"),i.length&&(r.preventDefault(),r.stopPropagation(),jp(e,i,t))};e.el.addEventListener("dragover",r=>{r.dataTransfer?.types.includes("Files")&&(r.preventDefault(),r.stopPropagation(),e.el.classList.add("dropping"))}),e.el.addEventListener("dragleave",r=>{e.el.contains(r.relatedTarget)||e.el.classList.remove("dropping")}),e.el.addEventListener("drop",r=>n(r,r.dataTransfer)),e.el.addEventListener("paste",r=>n(r,r.clipboardData))}function Rp(e,t,n,r){let a={given:()=>({}),record:()=>{}},i=(e.captures??[]).map(g=>({cap:g,el:t.querySelector(`.fe-dp-card[data-kind="capture"][data-id="${CSS.escape(g.id)}"]`),line:null,redo:null,unsaved:[]}));if(!i.length)return a;rn(t);let o=g=>i.forEach(p=>{p.el.querySelectorAll(".fe-dp-cap-tools .btn, [data-cap-text]").forEach(v=>{v.disabled=!0}),Be(p,g,"warn")}),s=Ye().captures?.(n);if(!s)return o(Ce({code:"no_captures"})),a;let l=t.querySelector(".fe-dv-outline"),d=g=>i.find(p=>p.el===g.closest(".fe-dp-card")),c=g=>{let p=Fe(g,".fe-dp-cap-lines"),v=Fe(g,".fe-dp-cap-kept"),y=Fe(g,"[data-cap-text]");p&&(p.innerHTML=Ts(g.cap,h.of(g),ta(g,h),f.of(g))),v.innerHTML=xp(g.cap,h.of(g),n.base,f.of(g)),v.hidden=!v.children.length,y&&document.activeElement!==y&&(y.value=h.text(g));let S=yp(g.cap,h.list),x=Fe(g,".fe-dp-cap-tally");x.textContent=S||(g.cap.optional?"Optional":""),x.hidden=!x.textContent,S?g.el.dataset.flag="noted":delete g.el.dataset.flag,Si(l,g.cap.id,{state:S?"noted":"drafted",value:S}),u.paint(g)},h=new Ps(s,()=>{i.forEach(c),r()}),f=rb(n.base,g=>{let p=i.find(v=>v.cap.id===g);p&&c(p)}),u=ab(h,f.stop,g=>g?c(g):i.forEach(c));return t.addEventListener("click",g=>{let p=g.target,v=d(p);if(!v)return;let y=p.closest("[data-cap]"),S=h.of(v).find(k=>k.n===Number(y?.dataset.n)),x=y?.dataset.cap;if(x==="record")u.toggle(v);else if(x==="attach")Fe(v,"[data-cap-files]").click();else if(x==="retry"){let k=v.unsaved.splice(0);Be(v,""),k.reduce((E,M)=>E.then(()=>h.keep(v,M)),Promise.resolve(!0))}else if(S&&x==="drop")f.of(v)===S.n&&f.stop(),h.change(k=>k.drop(v.cap.id,S.n)).catch(k=>Be(v,Ce(k,"Deleting")));else{if(u.live())return;S&&x==="play"?f.toggle(v,S):S&&x==="redo"?(v.redo=S.n,v.line=S.line??null,u.toggle(v)):p.closest(".fe-dp-cap-line")&&(v.redo=null,v.line=Number(p.closest(".fe-dp-cap-line").dataset.line),c(v))}}),t.addEventListener("change",g=>{let p=g.target,v=d(p);v&&(p instanceof HTMLInputElement&&p.type==="file"?(jp(v,[...p.files??[]],h,"capVoice"in p.dataset),p.value=""):p.closest(".fe-dp-cap-mic")&&(Ei.set(p.value),i.forEach(c)))}),ib(t,d,h),i.forEach(g=>ob(g,h)),addEventListener("beforeunload",g=>{(u.live()||i.some(p=>p.unsaved.length))&&g.preventDefault()}),i.some(g=>pt(g.cap,"audio"))&&u.name(),h.change(g=>g.list()).catch(g=>o(Ce(g,"Reading what is here"))),{given:()=>Object.fromEntries(i.flatMap(g=>{let p=h.of(g),v=p.filter(S=>S.kind==="audio").length,y=h.text(g).trim();return p.length||y?[[g.cap.id,{takes:v,files:p.length-v,text:y}]]:[]})),record:g=>{let p=d(g);p&&pt(p.cap,"audio")&&u.toggle(p)}}}var sb={requested:"the agent was woken",queued:"the message waits for the agent",undelivered:"the agent was not told","no-origin":"the page names no agent to tell"},lb="Answered, but the agent was not told. It will see it next time it reads its pages.",db=e=>!e||e.state==="no-target"?"":e.state==="written"?`<span class="fe-dp-sent-ruling" title="${w(`Noted on ${e.target} in the goal record`)}">Ruling noted on ${w(e.target.replace(/^(\w{6})\w{6}/,"$1\u2026"))}</span>`:`<span class="fe-dp-sent-ruling" data-tone="warn" title="${w(e.reason)}">Ruling not noted on ${w(e.target.replace(/^(\w{6})\w{6}/,"$1\u2026"))}</span>`,cb="Not sent. Nothing was written; the picks line is on your clipboard instead.",fb="Not sent. Nothing was written; the answer is on your clipboard to paste to the agent.",pb=new Set(["unavailable","dp_unavailable"]),hb=e=>e?.code??"",_p=()=>`<span class="fe-dp-bar-end">
  <button type="button" class="btn" id="fe-dp-panel" aria-pressed="false" aria-controls="fe-dp-answer" title="Preview the answer (p)">${O.eye}Answer</button>
  <button type="button" class="btn" data-variant="outline" id="fe-dp-copy" title="Copy the answer (c)">${O.copy}<span>Copy</span></button>
  <button type="button" class="btn" data-variant="solid" id="fe-dp-submit" title="Send to the agent (s or \u2318\u21A9)">${O.send}Submit</button></span>`,Fp=()=>`
  <section class="card fe-dp-answer" id="fe-dp-answer" hidden aria-label="The answer as it will be sent">
    <p class="notice" id="fe-dp-answer-note" hidden></p>
    <pre class="fe-dp-answer-text" id="fe-dp-answer-text"></pre>
  </section>`,Bp=()=>'<section class="card fe-dp-sent" id="fe-dp-sent" hidden></section>';function Kp(e,t,n,r,a,i){let o=X=>t.querySelector(X),s=o("#fe-dp-answer"),l=o("#fe-dp-answer-text"),d=o("#fe-dp-answer-note"),c=o("#fe-dp-panel"),h=o("#fe-dp-copy"),f=o("#fe-dp-submit"),u=o("#fe-dp-sent"),g=n?"gcc":"outside",p="",v=null,y=0,S=!1,x=Promise.resolve(),k=(X,se,de="")=>{d.hidden=!X,d.textContent=X,d.title=de,se?d.dataset.tone=se:delete d.dataset.tone},E=()=>{let X=Ca(e,a.state());h.querySelector("span").textContent=X.flagged?`Copy (${X.flagged})`:"Copy",f.innerHTML=O.send+(v?"Replace answer":"Submit"),f.disabled=g!=="gcc"||S,f.title=g==="outside"?"This page is not in gcc's registry, so it cannot be sent; Copy gives the picks line":g==="down"?"gcc cannot be reached, so nothing can be sent; Copy gives the picks line":v?"Send a new answer in place of the one already sent (s or \u2318\u21A9)":"Send the answer to the agent that asked (s or \u2318\u21A9)"},M=()=>{let X=++y,se=a.state(),de=()=>{p=uc(e,se,a.given()),l.textContent=p,E()};return n?Ye().dp("compose",n,mc(e,se,a.given())).then(ce=>{X===y&&(g="gcc",p=ce.answer,l.textContent=p,k(""),E())}).catch(ce=>{X===y&&(g="down",de(),k("Answer path down: gcc could not compose the answer, so nothing can be sent. Copy the picks line and paste it to the agent.","danger",Ce(ce)))}):(de(),k("This page is not in gcc's registry, so it cannot be sent. Copy gives the picks line to paste to the agent."),Promise.resolve())},A=null,T=()=>{E(),A&&clearTimeout(A),A=setTimeout(()=>{x=M()},150)},N=async()=>{A&&(clearTimeout(A),A=null,x=M()),await x},P=X=>{s.hidden=!X,c.setAttribute("aria-pressed",String(X))},q=async()=>{if(await N(),!await yn(p)){P(!0),i("Copy was refused; the answer is in the panel to select by hand");return}or(h),g!=="gcc"&&i("Copied the picks line; gcc did not compose it")},j=(X,se)=>{if(!v){u.hidden=!0;return}let de=X?.state?sb[X.state]??X.state:"whether the agent was told is not recorded",ce=se?vc(e,se):null;u.hidden=!1,u.dataset.told=X?.state??"unknown",u.innerHTML=`<p class="fe-dp-sent-head"><strong>Answered ${w(Zr(v.submitted_at)==="just now"?"just now":`${Zr(v.submitted_at)} ago`)}</strong>
        <span class="fe-dp-sent-told" title="${w(v.via?`Sent from the ${v.via}`:"Sent")}">${w(de)}</span>${db(ne)}</p>
      ${ce?`<div class="fe-dp-sent-picks">${ce.picks.map(te=>`<span class="chip" data-size="sm" ${te.moved?'data-tone="due" data-fill':'data-tone="quiet"'} title="${w(`${te.id}${te.code} \xB7 ${te.moved?"moved off the recommendation":"as recommended"}`)}"><span>${w(te.id)} \xB7 ${w(te.label)}</span></span>`).join("")}</div>
        ${ce.lines.length?`<ul class="fe-dp-sent-lines">${ce.lines.map(te=>`<li>${w(te)}</li>`).join("")}</ul>`:""}`:""}
      <details class="fe-dp-sent-full"><summary>Full answer as sent</summary><pre>${w(v.answer)}</pre></details>`,E()},ne=null,J=async(X=!1)=>{let se=async te=>{if(!await Ye().exists(r+te))return null;try{return JSON.parse(await Ye().text(r+te))}catch{return null}};if(v=await se(".answer.json"),!v||typeof v.answer!="string"){v=null,j(null,null);return}let de=await se(".notify.json");ne=await se(".ruling.json");let ce=null;if(n)try{ce=gc(e,await Ye().dp("parse",n,{answer:v.answer}))}catch{ce=null}ce&&(X||a.editedAt()<v.submitted_at*1e3)&&a.replace(ce),j(de,ce),T()},oe=async()=>{if(S)return;if(await N(),g!=="gcc"||!n){let se=await yn(p);P(!0),i(se?cb:"Not sent. Nothing was written; copy the picks line from the panel.");return}let X=!!v;if(!(X&&!await ma("Replace the answer you already sent? The agent is told again.","Replace"))){S=!0,E();try{let de=(await Ye().dp("submit",n,{answer:p,replace:X}))?.notify?.state;i(de==="requested"?"Sent. The agent was woken.":de==="queued"?"Sent. The agent is idle; the message waits for it.":lb),document.dispatchEvent(new CustomEvent("bfb-dp-answered",{detail:n})),await J(!0)}catch(se){let de=hb(se);if(de==="dp_conflict")i("Answered somewhere else already. Use Replace answer to send yours instead."),await J();else if(pb.has(de)){let ce=await yn(p);P(!0),k("Not sent: gcc's page server is not answering, so nothing was written. Paste this answer to the agent, or Submit again once the server is back.","danger",Ce(se)),i(ce?fb:"Not sent. Nothing was written; copy the answer from the panel.")}else P(!0),k(`Not sent: ${Ce(se)}`,"danger",String(de||"")),i(`Not sent: ${Ce(se)}`)}finally{S=!1,E()}}};return c.addEventListener("click",()=>P(s.hidden)),h.addEventListener("click",()=>void q()),f.addEventListener("click",()=>void oe()),E(),x=M(),J(),{changed:T,togglePanel:()=>P(s.hidden),copy:q,submit:oe}}var Is=e=>`${e} ${e===1?"item":"items"}`;function mb(e,t=Date.now()){if(!e)return[];let r=[["Project",e.project,""],["Session",e.session,""],["Goal",e.goal,"goal "],["Row",e.goal&&e.row?String(e.row).replace(/^#/,""):void 0,"#"],["Milestone",e.milestone,""],["Card",e.board?void 0:e.card,"card "]].filter(a=>!!a[1]).map(([a,i,o])=>({label:a,value:o+i,copy:i}));if(e.created){let a=Date.parse(e.created);if(Number.isNaN(a))r.push({label:"Asked",value:`asked ${e.created}`,copy:e.created});else{let i=Zr(a/1e3,t/1e3);r.push({label:"Asked",value:i==="just now"?"asked just now":`asked ${i} ago`,copy:e.created,title:`Asked ${rr(a)}`,copyName:"the exact time"})}}return r}function gb(e){let t=Ye().server;if(!e?.board||t===null)return"";let n=`${t}/b/${encodeURIComponent(e.board)}${e.card?`?card=${encodeURIComponent(e.card)}`:""}`;return`<a class="chip fe-dp-olink" data-size="sm" data-fill href="${w(n)}" target="_blank" rel="noopener" title="${e.card?"The card this page rules on":"The board this page belongs to"}">${ir.column}<span>${w(e.card||e.board)}</span></a>`}function ub(e,t){let n=e.decisions?.length??0,r=e.sections?.length??0,a=e.captures?.length??0,i=[a?`${a} to fill in`:"",n?`${n} decision${n===1?"":"s"}`:"",r?`${r} to review`:""].filter(Boolean).join(", "),o=e.origin?.topic;return`<header class="fe-dp-head">
      <div class="fe-dp-titlebar">
        <h1 class="fe-dp-title">${w(e.title||"Decisions")}</h1>
        <button type="button" id="fe-dp-files" class="btn" data-variant="outline" data-size="sm" data-tone="accent" data-docview-files title="Show the files in this folder">${O.list}Files</button>
      </div>
      ${o?`<p class="fe-dp-topicline"><span class="fe-dp-topic" title="Topic">${w(o)}</span></p>`:""}
      <p class="fe-dp-origin">${gb(e.origin)}${mb(e.origin).map(s=>`<button type="button" class="fe-dp-fact" data-fact="${w(s.label.toLowerCase())}" data-copy="${w(s.copy)}"${s.copyName?` data-copy-name="${w(s.copyName)}"`:""} title="${w(`${s.title??s.label}. Click to copy ${s.copyName??s.copy}`)}">${w(s.value)}</button>`).join("")}<span class="fe-dp-count">${w(i)}</span></p>
      ${e.intro?`<div class="fe-dp-intro">${pn(Ot(kr(e.intro),t),6)}</div>`:""}
    </header>
    ${Bp()}
    <div class="bar fe-dp-bar" id="fe-dp-bar">
      <span id="fe-dp-meter"></span>
      <span class="fe-dp-progress" id="fe-dp-progress" aria-live="polite"></span>
      <span class="fe-dp-bar-tools"><button type="button" class="btn" data-icon id="fe-dp-one" aria-label="One by one" aria-pressed="false" title="One card at a time (o)">${O.docTabs}</button>
      ${e.notes!==!1?`<button type="button" class="btn" data-icon id="fe-dp-notes" aria-label="Notes" aria-pressed="false" title="Show a note field on every card (m)">${O.notes}</button>`:""}
      <button type="button" class="btn" data-icon id="fe-dp-look" aria-label="Size" title="Picture and text size (- =)">${O.size}</button>
      <button type="button" class="btn" data-icon id="fe-dp-marks" aria-label="Marks" aria-pressed="true" title="Show or hide the marks on every picture" hidden>${O.tag}</button>
      <button type="button" class="btn" data-icon id="fe-dp-flagged" aria-label="Flagged" aria-pressed="false" title="Only cards you changed or noted (f)">${O.pin}</button>
      <button type="button" class="btn" data-icon id="fe-dp-reset" aria-label="Reset" title="Put every answer back as drafted">${O.reset}</button></span>
      <span class="fe-dp-bar-gap"></span>${_p()}
    </div>
    ${Fp()}`}function vb(e){return[...(e.captures??[]).map(t=>({id:t.id,label:t.title||t.id,group:ki(t),quietId:!0})),...(e.decisions??[]).map(t=>({id:t.id,label:t.question,group:"Decisions"})),...(e.sections??[]).map(t=>({id:t.id,label:t.title||t.id,group:As(t)}))]}var qs={id:"decision-page",on:"folder",claims:(e,t)=>t.includes("config.json"),async mount({root:e,base:t,path:n,toast:r,slug:a}){let i=null;try{i=hc(await Ye().text(t+"config.json"))}catch{i=null}if(!i)return!1;let o=a??n.match(/\/decision-pages\/([^/]+)\/$/)?.[1];o&&Ye().dp("seen",o).catch(()=>{}),e.innerHTML=`<div class="fe-dp-layout">
        <div class="fe-dp-col">${ub(i,t)}<div id="fe-dp-body">${Lp(i,t)}</div></div>
        <aside class="fe-dp-side">
          <button type="button" class="btn fe-dp-step" data-size="sm" id="fe-dp-prev" title="Previous card (k)">${O.prev}Back</button>
          ${Cp(vb(i),"On this page")}
          <span class="fe-dp-step" id="fe-dp-at" aria-live="polite"></span>
          <button type="button" class="btn fe-dp-step" data-size="sm" data-variant="outline" id="fe-dp-next" title="Next card (j)"><span>Next</span>${O.next}</button>
        </aside>
      </div>`,i.accent&&e.style.setProperty("--ac",i.accent),bb(i,e,o,t,n,r),dp(e,r),Np(e,Mo(i).replace("bfb-dp-answers:","")),vp(e),e.querySelector(".fe-dp-origin")?.addEventListener("click",l=>{let d=l.target.closest(".fe-dp-fact");d&&sr(d,d.dataset.copy).then(c=>r(c?`Copied ${d.dataset.copyName??d.dataset.copy}`:"Copy failed"))});let s=e.querySelector("#fe-dp-marks");if(e.querySelector(".fe-dv-media[data-marks]")){let l=pr("bfb-dp-marks-off",!1),d=c=>{op(e,c),s.setAttribute("aria-pressed",String(c)),l.set(!c)};s.hidden=!1,s.addEventListener("click",()=>d(e.classList.contains("marks-off"))),d(!l.get())}return!0}};function bb(e,t,n,r,a,i){let o=Mo(e),s=Te(o,null,z=>z===null||typeof z=="object"),l=Te(o.replace("bfb-dp-answers:","bfb-dp-edited:"),0,z=>typeof z=="number"),d=Te(o.replace("bfb-dp-answers:","bfb-dp-folded:"),[],Array.isArray),c=pr("bfb-dp-notes-on",!1),h=e.notes!==!1,f=Eo(e,s.get()),u=t.querySelector(".fe-dv-outline"),g=()=>[...t.querySelectorAll(".fe-dp-card")],p=()=>g().filter(z=>z.dataset.kind!=="capture"),v=z=>g().find(I=>I.dataset.id===z),y=(z,I)=>{let G=z.querySelector(".fe-dp-note"),pe=z.querySelector(".fe-dp-addnote");!G||!pe||(G.hidden=!I,pe.setAttribute("aria-expanded",String(I)))},S=z=>{let I=z.dataset.id,G=Ta(e,f,I);G?z.dataset.flag=G:delete z.dataset.flag;let pe=z.querySelector("textarea[data-note]");pe&&z.classList.toggle("has-note",!!pe.value.trim());let Le=e.decisions?.find(Qt=>Qt.id===I)?.options.findIndex(Qt=>Qt.code===f.picks[I])??-1,gt=z.dataset.kind==="decision"?Le<0?"":String(Le+1):f.agree[I]===!1?"no":"";Si(u,I,{state:G??"drafted",value:gt})},x=()=>{let z=Ca(e,f),I=p().map(pe=>pe.dataset.id),G=pe=>I.filter(Le=>Ta(e,f,Le)===pe).length;t.querySelector("#fe-dp-meter").innerHTML=Tp([{state:"changed",n:G("changed"),label:"changed"},{state:"noted",n:G("noted"),label:"noted"},{state:"drafted",n:G(null),label:"as drafted"}],"",Is(z.items)),t.querySelector("#fe-dp-progress").textContent=z.asDrafted?`${Is(z.items)} \xB7 all as drafted`:`${Is(z.items)} \xB7 ${z.flagged} flagged`},k=()=>{for(let I of p()){let G=I.dataset.id;if(I.dataset.kind==="decision")for(let gt of I.querySelectorAll('input[type="radio"]'))gt.checked=gt.value===f.picks[G];I.dataset.kind==="decision"&&be.choose(I,f.picks[G]);let pe=I.querySelector(".fe-dp-agree-sw");pe&&(pe.checked=f.agree[G]!==!1,I.classList.toggle("disagree",!pe.checked));let Le=I.querySelector("textarea[data-note]");Le&&(Le.value=f.notes[G]??"",y(I,c.get()||!!Le.value.trim())),S(I)}let z=t.querySelector("#fe-dp-endnotes");z&&(z.value=f.endNotes),t.querySelector("#fe-dp-notes")?.setAttribute("aria-pressed",String(c.get())),x(),M?.changed()},E=()=>{s.set(f),l.set(Date.now()),x(),M?.changed()},M=null,A=new Set(d.get());for(let z of t.querySelectorAll(".fe-dp-grp"))A.has(z.dataset.grp)&&(z.open=!1),z.addEventListener("toggle",()=>{z.open?A.delete(z.dataset.grp):A.add(z.dataset.grp),d.set([...A])});t.addEventListener("change",z=>{let I=z.target,G=I.closest(".fe-dp-card");if(G){if(I.type==="radio")f.picks[G.dataset.id]=I.value,be.choose(G,I.value);else if(I.classList.contains("fe-dp-agree-sw"))f.agree[G.dataset.id]=I.checked,G.classList.toggle("disagree",!I.checked);else return;q(G,!1),S(G),E()}}),t.addEventListener("input",z=>{let I=z.target;if(I.id==="fe-dp-endnotes"){f.endNotes=I.value,E();return}let G=I.closest(".fe-dp-card");!G||!I.dataset.note||(f.notes[I.dataset.note]=I.value,S(G),E())}),t.addEventListener("click",z=>{let I=z.target,G=I.closest(".fe-dp-addnote"),pe=I.closest(".fe-dp-card");if(G&&pe){ne(pe);return}let Le=I.closest(".fe-dp-rawbtn");if(Le){let gt=Le.closest(".fe-dp-preview");gt.dataset.view=gt.dataset.view==="raw"?"md":"raw",Le.setAttribute("aria-pressed",String(gt.dataset.view==="raw"))}pe&&!I.closest("input, textarea, a, button, label")?q(pe,!1):pe&&P(pe)});let T=null,N=()=>{},P=z=>{T!==z&&(T?.classList.remove("current"),T=z,z.classList.add("current"),se(),N())},q=(z,I=!0)=>{if(P(z),z.focus({preventScroll:!0}),X()){I&&(t.scrollTop=0);return}I&&z.scrollIntoView({block:z.offsetHeight>t.clientHeight-160?"start":"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},j=z=>{h&&(y(z,!0),P(z),z.querySelector("textarea[data-note]")?.focus())},ne=z=>{let I=z.querySelector(".fe-dp-note");I&&!I.hidden?y(z,!1):j(z)};N=Ap(u,t,g(),z=>{let I=v(z);if(!I)return;let G=I.closest("details");G&&!G.open&&(G.open=!0),q(I)},()=>T,()=>t.querySelector(".fe-dp-bar")?.offsetHeight??0);let J=()=>g().filter(z=>X()?!t.classList.contains("flagged-only")||!!z.dataset.flag:z.offsetParent!==null),oe=z=>{let I=J();if(!I.length)return;let G=T?I.indexOf(T):-1;q(I[Math.max(0,Math.min(I.length-1,G<0?z>0?0:I.length-1:G+z))])},X=()=>t.classList.contains("one"),se=()=>{let z=J(),I=T?z.indexOf(T):-1;t.querySelector("#fe-dp-at").textContent=`${I+1} of ${z.length}`,t.querySelector("#fe-dp-prev").disabled=I<=0,t.querySelector("#fe-dp-next").disabled=I<0||I>=z.length-1,t.classList.toggle("at-end",I===z.length-1)},de=z=>{if(z&&!T){let pe=g().filter(Le=>Le.offsetParent!==null);(pe[0]??g()[0])&&P(pe[0]??g()[0])}t.classList.toggle("one",z);let I=t.querySelector("#fe-dp-one");I.setAttribute("aria-pressed",String(z)),I.title=z?"Every card in a list (o)":"One card at a time (o)";let G=T?.closest("details");z&&G&&!G.open&&(G.open=!0),se(),z?t.scrollTop=0:T?.scrollIntoView({block:"start"})},ce=Oe("bfb-dp-one-v1","auto"),te=()=>{de(!X()),ce.set(X()?"on":"off")};t.querySelector("#fe-dp-one").addEventListener("click",te),t.querySelector("#fe-dp-prev").addEventListener("click",()=>oe(-1)),t.querySelector("#fe-dp-next").addEventListener("click",()=>oe(1));let be=gp(t,t.closest("[data-theme]")??document.documentElement),Ve=z=>{if(t.classList.toggle("flagged-only",z),t.querySelector("#fe-dp-flagged").setAttribute("aria-pressed",String(z)),X()){let I=J();I.length&&!I.includes(T)&&q(I[0])}se()},ht=z=>{if(h){c.set(z);for(let I of g())y(I,z||!!I.querySelector("textarea[data-note]")?.value.trim());t.querySelector("#fe-dp-notes")?.setAttribute("aria-pressed",String(z))}};t.querySelector("#fe-dp-notes")?.addEventListener("click",()=>ht(!c.get())),t.querySelector("#fe-dp-flagged").addEventListener("click",()=>Ve(!t.classList.contains("flagged-only"))),t.querySelector("#fe-dp-reset").addEventListener("click",async()=>{await ma("Put every answer back as drafted? Your picks and notes on this page are cleared.","Clear my answers")&&(f=Lr(e),s.set(null),l.set(Date.now()),k())});let mt=Rp(e,t,{path:a,slug:n,base:r},()=>M?.changed());M=Kp(e,t,n,r,{state:()=>f,replace:z=>{f=z,s.set(f),k()},editedAt:()=>l.get(),given:()=>mt.given()},i);let ye=()=>!t.hidden;he("dp-next",()=>oe(1),ye),he("dp-prev",()=>oe(-1),ye),he("dp-one",te,ye),he("dp-shot",z=>{let I=T??g().find(G=>G.querySelector(".fe-dv-stage"));I&&be.step(I,z==="\u2190"?-1:1)},()=>ye()&&!!t.querySelector(".fe-dv-stage-rail")),he("dp-first",()=>{let z=J();z[0]&&q(z[0])},ye),he("dp-last",()=>{let z=J();z.length&&q(z[z.length-1])},ye),he("dp-pick",z=>{let I=Number(z?.slice(-1)),G=T?.dataset.kind==="decision"?T.querySelectorAll('input[type="radio"]')[I-1]:void 0;G&&!G.checked&&(G.checked=!0,G.dispatchEvent(new Event("change",{bubbles:!0})))},()=>ye()&&T?.dataset.kind==="decision"),he("dp-agree",()=>{let z=T?.querySelector(".fe-dp-agree-sw");z&&(z.checked=!z.checked,z.dispatchEvent(new Event("change",{bubbles:!0})))},()=>ye()&&T?.dataset.kind==="section"),he("dp-record",()=>mt.record(T),()=>ye()&&T?.dataset.kind==="capture"),he("dp-note",()=>T&&j(T),()=>ye()&&h&&!!T&&T.dataset.kind!=="capture"),he("dp-notes-all",()=>ht(!c.get()),()=>ye()&&h),he("dp-end-notes",()=>{let z=t.querySelector("#fe-dp-endnotes");z?.scrollIntoView({block:"center"}),z?.focus()},()=>ye()&&h),he("dp-flagged",()=>Ve(!t.classList.contains("flagged-only")),ye),he("dp-theme",()=>Kt("theme"),ye),he("dp-panel",()=>M?.togglePanel(),ye),he("dp-copy",()=>void M?.copy(),ye),he("dp-submit",()=>void M?.submit(),ye);let jt=()=>!!document.activeElement?.closest("#fe-dp textarea");he("dp-esc",()=>{if(ip(t))return;let z=document.activeElement?.closest(".fe-dp-card");document.activeElement?.blur(),z&&q(z,!1)},()=>ye()&&(jt()||!!t.querySelector(".zoomed"))),k();let V=[...t.querySelectorAll(".fe-dv-stage")].filter(z=>z.querySelectorAll(".fe-dv-media").length>2).length>1;de(ce.get()==="on"||ce.get()==="auto"&&V&&(t.parentElement?.clientWidth??0)>=1e3)}function Wp(e){let t;return(n,r=2400,a)=>{if(e.textContent=n,a){let i=document.createElement("button");i.className="fe-toast-act",i.textContent=a.label,i.title=a.label,i.addEventListener("click",()=>{a.run(),e.classList.remove("show")}),e.append(" \xB7 ",i),r=Math.max(r,6e3)}e.classList.toggle("act",!!a),nn(e),e.classList.add("show"),clearTimeout(t),t=setTimeout(()=>e.classList.remove("show"),r)}}var Up=_t(hd,["dark","light","system"],"dark");function Vp(){return Up.get()}var wb=()=>matchMedia("(prefers-color-scheme: dark)").matches;function js(e){return e==="system"?wb()?"dark":"light":e}function Li(e,t,n=!0){e.dataset.mode=t,e.dataset.theme=js(t),n&&Up.set(t)}function Gp(e){matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{e.dataset.mode==="system"&&(e.dataset.theme=js("system"))})}var q4=Oe("bfb-app-icon","classic");var Rs="-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",xe=(e,t,n,r=Rs)=>({id:e,name:t,stack:`${n},${r}`}),xb=[{id:"system",name:"System",stack:Rs},xe("inter","Inter","Inter"),xe("manrope","Manrope","Manrope"),xe("open-sans","Open Sans","'Open Sans'"),xe("avenir","Avenir Next","'Avenir Next',Avenir"),xe("helvetica","Helvetica Neue","'Helvetica Neue',Helvetica"),xe("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),xe("seravek","Seravek","Seravek"),xe("charter","Charter","Charter","Georgia,serif"),xe("iowan","Iowan Old Style","'Iowan Old Style'","Georgia,serif")],yb=[{id:"system",name:"System",stack:Rs},xe("inter","Inter","Inter"),xe("montserrat","Montserrat","Montserrat"),xe("avenir","Avenir Next","'Avenir Next',Avenir"),xe("futura","Futura","Futura"),xe("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),xe("gill","Gill Sans","'Gill Sans'"),xe("editorial","Editorial","'PP Editorial Old'","Georgia,serif"),xe("charter","Charter","Charter","Georgia,serif"),xe("baskerville","Baskerville","Baskerville","Georgia,serif")],na="Menlo,Consolas,monospace",kb=[{id:"system",name:"System mono",stack:`'SF Mono',${na}`},xe("jetbrains","JetBrains Mono","'JetBrains Mono'",na),xe("fira","Fira Code","'Fira Code'",na),xe("source","Source Code Pro","'Source Code Pro'",na),xe("google","Google Sans Code","'Google Sans Code'",na)],Sb={text:Oe("bfb-font-text","system"),head:Oe("bfb-font-head","rounded"),code:Oe("bfb-font-code","system")},$b={text:xb,head:yb,code:kb},Eb={text:"--font-text",head:"--font-head",code:"--mono"};function Mb(e){e.dataset.palette=ud(),e.dataset.sky=vd(),e.dataset.glow=bd(),e.dataset.motion=wd()}function Yp(e,t){document.documentElement.style.setProperty("--ui-text-scale",String((t.readerSize||15)/15)),e.style.setProperty("--rd-lh",String(t.readerLineHeight||1.65)),e.style.setProperty("--rd-code",`${t.readerCodeSize||13}px`),Lb(e),Mb(e),e.dataset.mode=Vp(),e.dataset.theme=js(Vp())}function Lb(e){for(let t of["text","head","code"]){let n=$b[t];e.style.setProperty(Eb[t],(n.find(r=>r.id===Sb[t].get())??n[0]).stack)}}var Tb=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Jp=e=>`${Tb[e.getMonth()]} ${String(e.getDate()).padStart(2,"0")}`;var Cb=()=>["127.0.0.1","localhost","[::1]"].includes(location.hostname),Xp=()=>`<div id="fe-bar" class="bar">
    <div id="fe-bc"><a id="fe-dp-web-all" class="btn" data-size="sm" href="/dp/" title="Every decision page, waiting ones first">${O.opinion}<span>All decisions</span></a>${O.next}<b></b></div>
    <button id="fe-phone-btn" class="btn" data-icon title="Copy this page\u2019s link" aria-label="Copy link">${O.link}</button>
    ${Cb()?`<button id="fe-bug-btn" class="btn" data-icon title="File feedback about bfb" aria-label="File feedback">${O.bug}</button>`:""}
    <span class="bar-sep" aria-hidden="true"></span>
    <button id="fe-theme-btn" class="btn" data-icon title="Switch between dark and light (t)" aria-label="Dark or light">${no(O.appearance,"fe-sun")}${no(O.moon,"fe-moon")}</button>
    <button id="fe-help-btn" class="btn" data-icon title="Keys on this page (?)" aria-label="Keys on this page">${et.help}</button>
    <button id="fe-settings-btn" class="btn" data-icon title="Settings for this page" aria-label="Settings">${et.gear}</button>
  </div>`,Ab=[{value:"system",label:"System"},{value:"light",label:"Light"},{value:"dark",label:"Dark"}];function Zp(e,t){let n=a=>document.getElementById(a);n("fe-bc").querySelector("b").textContent=t.title,n("fe-phone-btn").addEventListener("click",a=>void sr(a.currentTarget,location.href.split("#")[0]).then(i=>t.toast(i?"Copied the link":"Copy failed"))),n("fe-theme-btn").addEventListener("click",()=>Kt("theme")),n("fe-settings-btn").addEventListener("click",a=>$i.open(a.currentTarget,{html:`<span>Theme</span>${Nn("fe-dp-lk-theme",Ab,"Theme")}`,wire:()=>{let i=n("fe-dp-lk-theme");i.value=e.dataset.mode??"system",i.addEventListener("change",()=>t.theme(i.value))}}));let r=n("fe-bug-btn");r?.addEventListener("click",()=>zb(r,t))}var ra=null;function zb(e,t){if(ra?.open){ra.close("api");return}let n=document.createElement("div");n.className="fe-bug",n.innerHTML=`<div class="fe-bug-h"><span class="fe-bug-ico">${O.bug}</span><span class="fe-bug-tt"><b>Feedback</b><span>${w(Jp(new Date))}</span></span></div>
    <div class="fe-bug-body"><textarea class="tb" aria-label="Feedback" placeholder="What is wrong, or what would help" spellcheck="true"></textarea>${Ht}
    <div class="fe-bug-f"><span class="fe-bug-say" role="status"></span><button type="button" class="btn" data-size="sm" data-variant="solid" title="File it (\u2318\u21B5)">${O.check}File</button></div></div>`;let r=n.querySelector("textarea"),a=n.querySelector("button"),i=n.querySelector(".fe-bug-say"),o=async()=>{if(!r.value.trim()||a.disabled)return;a.disabled=!0,i.textContent="";let s=await fetch("/api/bfb-feedback",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({text:`${r.value.trim()} (${location.href.split("#")[0]})`})}).catch(()=>null),l=await s?.json().catch(()=>null);if(a.disabled=!1,!s?.ok){i.textContent=l?.error??"gcc's page server is not answering";return}ra?.close("pick"),t.toast("Filed in bfb\u2019s feedback")};a.addEventListener("click",()=>void o()),Oa(r,s=>{s.stopPropagation(),s.key==="Enter"&&(s.metaKey||s.ctrlKey)?(s.preventDefault(),o()):s.key==="Escape"&&ra?.close("api")}),ra=He(n,{kind:"popover",anchor:e,align:"end",offset:8,role:"dialog",label:"File feedback",focus:r,onClose:()=>n.remove()})}var Ob=350;function Nb(e,t=[]){let n=e;if(!t.length){let o=n.match(/\s*\(((?:[⌘⇧⌥⌃]+)?(?:↵|↩|Esc|Space|Tab|[A-Za-z0-9,./[\]`]))\)\s*$/);o&&(t=[o[1]],n=n.slice(0,o.index))}for(let o of t){let s=o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");n=n.replace(new RegExp(`\\s*\\((?:press\\s+)?${s}\\)`,"g"),"")}let r=n.indexOf(`
`);if(r>=0)return{title:n.slice(0,r).trim(),sub:n.slice(r+1).trim(),keys:t};let a=n.indexOf(" \xB7 ");if(a>=0)return{title:n.slice(0,a).trim(),sub:n.slice(a+3).trim(),keys:t};let i=n.indexOf(", ");return i>0&&n.slice(0,i).split(" ").length<=3?{title:n.slice(0,i).trim(),sub:n.slice(i+2).trim(),keys:t}:{title:n.trim(),sub:"",keys:t}}var Hb=()=>[];var Db=e=>e;var Pb=!0;function Qp(e){let t=document.createElement("div");t.id="fe-hint",t.setAttribute("role","tooltip"),e.appendChild(t);let n=null,r="",a=!1,i=0,o=0;function s(){clearTimeout(i),clearInterval(o),t.classList.remove("on"),n&&r&&!n.hasAttribute("title")&&n.setAttribute("title",r),n&&a&&n.removeAttribute("aria-label"),n=null,r="",a=!1}function l(){if(!n)return;let d=n.getBoundingClientRect(),c=t.getBoundingClientRect(),h=d.bottom+6;h+c.height>innerHeight-4&&(h=d.top-c.height-6);let f=n.closest(".fe-tab")||n.dataset.tip==="problem"?d.left:d.left+d.width/2-c.width/2,u=Math.min(Math.max(4,f),innerWidth-c.width-4);t.style.transform=`translate(${Math.round(u)}px, ${Math.round(h)}px)`}e.addEventListener("pointerover",d=>{if(d.pointerType==="touch")return;let c=d.target.closest("[title]");if(!c||c===n||!e.contains(c))return;s();let h=c.getAttribute("title")?.trim();h&&(h===c.textContent?.trim()&&c.scrollWidth<=c.clientWidth||(n=c,r=h,c.removeAttribute("title"),c.hasAttribute("aria-label")||(c.setAttribute("aria-label",h),a=!0),i=window.setTimeout(()=>{if(n!==c||!Pb)return;let f=()=>!c.getClientRects().length;if(f()){s();return}if(o=window.setInterval(()=>{f()&&s()},200),c.dataset.tip==="problem"){let p=c.classList.contains("err"),v=h.split(`
`).map(y=>y.replace(/^Line \d+:\s*/,""));t.className=`rich problem ${p?"err":"warn"}`,t.innerHTML=`<span class="fe-hint-h"><b>${p?"Error":"Warning"}</b>${c.dataset.line?`<span class="fe-hint-ln">line ${w(c.dataset.line)}</span>`:""}</span>`+v.map(y=>`<span class="fe-hint-s">${w(y)}</span>`).join(""),nn(t),t.classList.add("on"),l();return}let u=Hb(c),g=c.matches('button, a, [role="button"]')?c.querySelector("svg"):null;if(u.length||g){let p=Nb(h,u);u.length||(p.keys=p.keys.map(Db).filter(Boolean)),t.className="rich",t.innerHTML=`<span class="fe-hint-h">${g?g.outerHTML:""}<b>${w(p.title)}</b></span>`+(p.sub?`<span class="fe-hint-s">${w(p.sub)}</span>`:"")+(p.keys.length?`<span class="fe-hint-k">${p.keys.map(v=>v.split(" ").map(y=>`<kbd>${w(y)}</kbd>`).join("")).join("<i>or</i>")}</span>`:"")}else t.className="",t.textContent=h;nn(t),t.classList.add("on"),l()},Ob)))}),e.addEventListener("pointerout",d=>{n&&!n.contains(d.relatedTarget)&&s()}),e.addEventListener("pointerdown",s,!0),e.addEventListener("scroll",s,!0),document.addEventListener("keydown",s,!0)}var cM=Oe("bfb-goto-last-v1");function eh(e){if(!er(e))return null;let t=e.indexOf("#"),n=t<0?"":e.slice(t),r=(t<0?e:e.slice(0,t)).replace(/\?.*$/,"").slice(wn().length);try{return{path:decodeURIComponent(r+ql(n)),spot:jl(n)}}catch{return null}}var Ib=()=>wt.filter(e=>e.group==="Decision page"||e.id==="keys"),qb=`html,body{margin:0;height:100%;background:var(--bg)}#fe.fe-dp-web{container:web/inline-size;position:fixed;inset:0;display:flex;flex-direction:column}
.fe-dp-web #fe-main{flex:1;min-width:0;min-height:0;margin:0 var(--sp-4) var(--sp-4)}
.fe-dp-web #fe-main::before{inset:0;background:var(--glass)}
.fe-dp-web #fe-bar{display:flex;flex:none;margin:0;min-height:var(--head-h);padding:0 calc(var(--sp-4) + var(--gut));gap:var(--sp-2)}
.fe-dp-web #fe-bc{width:auto;height:auto;padding:0;gap:var(--sp-3);cursor:default}
.fe-dp-web #fe-bc>b{min-width:0;overflow:hidden;text-overflow:ellipsis;font-weight:600;color:var(--tx)}
@container web (max-width:720px){.fe-dp-web #fe-dp-web-all>span{display:none}.fe-dp-web #fe-main{margin:0}}
.fe-dp-web [data-docview-files],.fe-dp-web [data-img="open"],.fe-dp-web [data-img="copy"]{display:none}
.fe-dp-web-keys{min-width:300px;padding:var(--sp-4) var(--sp-5);font-size:var(--fs-sm)}
.fe-dp-web-keys-h{margin:0 0 var(--sp-3);font-weight:600;color:var(--tx)}
.fe-dp-web-key{display:flex;justify-content:space-between;gap:var(--sp-6);padding:var(--sp-1) 0;color:var(--mt)}
.fe-dp-web-key kbd{font-family:var(--mono);font-size:var(--fs-xs);padding:0 var(--sp-2);border:1px solid var(--bd);border-radius:var(--r-xs);color:var(--tx)}
.fe-dp-web-fail{max-width:640px;margin:15vh auto;padding:0 var(--sp-6);color:var(--mt)}`,jb=e=>/^\/dp\/([a-z0-9][a-z0-9._-]{0,80})\/?$/.exec(e)?.[1]??null,Rb=e=>e===409?"dp_conflict":"dp_failed";async function Ti(e,t){let n;try{n=await fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)})}catch{throw new Ke("dp_unavailable","gcc's page server is not answering; nothing was written")}let r=await n.json().catch(()=>({}));if(!n.ok)throw new Ke(Rb(n.status),typeof r.error=="string"?r.error:`the server answered ${n.status}`);return r}async function _b(e){for(let t=0;t<60;t++){try{let n=await fetch(".notify.json",{cache:"no-store"});if(n.ok){let r=await n.json();if(r.at&&Date.parse(r.at)>=e)return r}}catch{}await new Promise(n=>setTimeout(n,200))}return null}async function Fb(e,t,n){let r=encodeURIComponent(t),a=n??{};if(e==="compose")return{answer:(await Ti(`/api/dp-compose/${r}`,{state:n??null})).answer};if(e==="parse")return(await Ti(`/api/dp-parse/${r}`,{answer:a.answer??""})).state;if(e==="seen")return Ti(`/api/dp-seen/${r}`,{});let i=Date.now()-1e3;return{...await Ti(`/api/dp-submit/${r}`,{answer:a.answer??"",replace:a.replace===!0,via:"page"}),notify:await _b(i)}}async function Ci(e,t){let n=await fetch(`/api/dp-captures/${encodeURIComponent(e)}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)}).catch(()=>{throw new Ke("dp_unavailable","gcc's page server is not answering")}),r=await n.json().catch(()=>null);if(n.status===404)throw new Ke("no_captures","the page server has no boxes");if(!n.ok||!r?.takes)throw new Ke(r?.code??"dp_failed",r?.message??`the server answered ${n.status}`);return r}async function th(){document.head.insertAdjacentHTML("beforeend",'<meta name="viewport" content="width=device-width,initial-scale=1">');let e=document.createElement("style");e.textContent=Al+zl+Dl+qb,document.head.appendChild(e),document.body.innerHTML=`<div id="fe" class="fe-dp-page fe-dp-web">${Xp()}<main id="fe-main"><div id="fe-dp"></div></main><div id="fe-toast"></div></div>`;let t=document.getElementById("fe"),n=document.getElementById("fe-dp"),r=Oe("kanban-theme"),a=()=>{let g=r.get();return g==="dark"||g==="light"?g:null};Yp(t,Rt()),Qp(document.body),kc(t),Li(t,a()??"system",!1),Gp(t);let i=Wp(document.getElementById("fe-toast")),o=g=>{n.innerHTML=`<p class="fe-dp-web-fail">${w(g)}</p>`},s=jb(location.pathname);if(!s){o("This address is not a decision page. Pages live at /dp/<name>/.");return}let l=g=>(Fd(fo(g.match(/\/Users\/(?!Shared\b)[^/\s"'\\]+/)?.[0]??"")),g);ec({text:g=>fetch(g,{cache:"no-store"}).then(p=>{if(!p.ok)throw new Error(`${p.status}`);return p.text()}).then(l),exists:g=>fetch(g,{cache:"no-store"}).then(p=>p.ok,()=>!1),dp:Fb,server:["127.0.0.1","localhost","[::1]"].includes(location.hostname)?"":null,captures:()=>({list:()=>Ci(s,{do:"list"}),add:(g,p)=>Ci(s,{do:"add",id:g,...p}),drop:(g,p)=>Ci(s,{do:"drop",id:g,n:p}),text:(g,p)=>Ci(s,{do:"text",id:g,text:p})})}),cc(()=>{let g=document.activeElement;return{scopes:new Set(["any","decision"]),typing:!!g&&(g.tagName==="TEXTAREA"||g.tagName==="INPUT"&&g.type==="text"||g.isContentEditable),blocked:!1}}),fc(),he("theme",()=>{let g=t.dataset.theme==="dark"?"light":"dark";Li(t,g),r.set(g)});let d=new URL(".",location.href).href;if(!await Promise.resolve(qs.mount({root:n,base:d,path:location.pathname,toast:g=>i(g),slug:s})).catch(()=>!1)){o("This page could not be drawn: its config.json is missing or is not a decision page.");return}Sc(n,qs.id),document.title=n.querySelector(".fe-dp-title")?.textContent||"Decision page";let h=document.getElementById("fe-help-btn"),f=null,u=()=>{if(f?.open){f.close();return}let g=document.createElement("div");g.className="fe-ctx fe-dp-web-keys",g.innerHTML=`<p class="fe-dp-web-keys-h">Keys on this page</p>${Ib().map(p=>`<div class="fe-dp-web-key"><span>${p.keys.map(v=>`<kbd>${w(v)}</kbd>`).join(" ")}</span><span>${w(p.title)}</span></div>`).join("")}`,document.body.appendChild(g),f=He(g,{kind:"popover",anchor:h,place:"below",align:"end",label:"Keys on this page",onClose:()=>g.remove()})};h.addEventListener("click",u),he("keys",u),Zp(t,{title:document.title,toast:i,theme:g=>{Li(t,g),g==="system"?r.set(""):r.set(g)}}),n.addEventListener("click",g=>{let p=g.target.closest('a[href^="file:"]'),v=p&&!g.defaultPrevented?eh(p.href):null;if(!v)return;g.preventDefault();let y=/\/decision-pages\/([^/]+)\/?$/.exec(v.path)?.[1];y?Cf(`/dp/${y}/`):navigator.clipboard.writeText(v.path).then(()=>i("Copied the path. Open it in bfb."),()=>i("Copy failed"))})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>void th()):th();})();
