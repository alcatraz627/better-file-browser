"use strict";(()=>{var It="cubic-bezier(.22,1,.36,1)";var xr=`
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
/* Button, the one button part (docs/system/button.md). Class btn.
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
   sidebar's look everywhere. data-axis="xy" is a corner grip, which keeps
   two faint lines at rest so it can be found. */
.rz{flex-shrink:0;cursor:col-resize;user-select:none;touch-action:none;outline:0;
  background:linear-gradient(var(--ac),var(--ac)) center/0 100% no-repeat;transition:background-size var(--t-fast) var(--ease)}
.rz:hover,.rz.drag,.rz:focus-visible{background-size:2px 100%}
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

/* A long folder name (a hash, a generated id) shortens so the path around it stays readable. */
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
/* Every part of the listing sits in #fe-listing, which adds no box of its own. A page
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
/* A hidden sidebar peeks out over the page from the left edge (side-peek.ts). */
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
#fe-gal-rz{display:none;flex:none;height:9px;cursor:row-resize;position:relative;touch-action:none}
#fe[data-view="gallery"] #fe-gal-rz{display:block}
#fe-gal-rz::after{content:'';position:absolute;left:50%;top:3px;width:44px;height:3px;margin-left:-22px;border-radius:var(--r-full);background:var(--bd2);transition:background var(--t-fast)}
#fe-gal-rz:is(:hover,:focus-visible)::after,.fe-gal-dragging #fe-gal-rz::after{background:var(--ac)}
#fe-gal-rz:focus-visible{outline:none}
.fe-gal-dragging,.fe-gal-dragging *{cursor:row-resize!important;user-select:none}
#fe #fe-qlook.gal{flex:1;width:auto!important;max-width:none;margin:0;border:0;border-bottom:1px solid var(--bd);border-radius:0;animation:none}
#fe #fe-qlook.gal #fe-ql-body > .fe-md{margin:0 auto}
#fe #fe-qlook.gal :is(#fe-ql-close,#fe-ql-dock,#fe-ql-rz-side,#fe-ql-size){display:none}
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
/* The path reads as a link: pointer, accent and underline on hover; a click copies it. */
#fe-status-path{min-width:0;max-width:60%;overflow:hidden;text-overflow:ellipsis;direction:rtl;text-align:left;padding:0;border:0;color:var(--mt);font:inherit;cursor:pointer;
  text-decoration:underline transparent;text-underline-offset:3px;transition:color var(--t-fast) var(--ease),text-decoration-color var(--t-fast) var(--ease);flex:none;width:var(--ctl-md);height:var(--ctl-md);border-radius:var(--r-sm);font-size:0;background:none}
#fe-status-path:hover{color:var(--ac);text-decoration-color:currentColor;background:var(--hover)}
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
/* The label for anything with a title (tooltip.ts); same surface as the row card #fe-tip. */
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
#fe-hint.problem{border-left:3px solid var(--tone-warn)}
#fe-hint.problem.err{border-left-color:var(--tone-danger)}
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
/* In the sidebar: the same box fills a pane over the lenses. */
#fe-side-pane{position:absolute;inset:0;z-index:var(--z-sticky);display:flex;container:dlg/inline-size;background:var(--side-sky)}
#fe-side-pane[hidden]{display:none}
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
.fe-dlg-ph{position:sticky;top:0;z-index:3;margin:0 -24px;padding:22px 96px 18px var(--sp-8)}
/* Rows sliding under the page's name go behind frost, which comes in with the scroll: at rest there is no band. */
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
.fe-tab.drag-over{border-left:2px solid var(--ac)}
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
   hidden by the two buttons right of find. The text keeps clear of the card. */
#fe-fp{display:flex;flex:1;min-height:0;position:relative;overflow:clip}
/* While editing it hangs below the editor's bar (--ed-bar, its height), wherever it was put, so Done is never under it. */
#fe-toc-rail{position:absolute;top:12px;right:16px;z-index:4;width:240px;margin-top:var(--ed-bar,0px);max-height:calc(100% - 24px - var(--ed-bar,0px));display:flex;flex-direction:column;min-height:0;
  transition:width var(--t-base) var(--ease),border-radius var(--t-base) var(--ease)}
#fe-toc-rail[hidden]{display:none}
#fe-toc-rail.peek{box-shadow:var(--pop-sh)}
/* A floating rail takes room from the page rather than covering the ends of its lines. */
#fe-fp:has(#fe-toc-rail.peek:not([hidden])) #fe-page{padding-right:272px}
#fe-fp:has(#fe-toc-rail.peek[data-tab="cm"]:not([hidden])) #fe-page{padding-right:352px}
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
#fe-fp-bar .fe-fp-panes button[hidden]{display:none}
:is(#fe-fp-cm,#fe-ql-cm){position:relative}
:is(#fe-fp-cm-n,.fe-cm-btn-n):empty{display:none}
:is(.fe-cm-btn-n,#fe-fp-cm-n){position:absolute;top:-3px;right:-4px;min-width:14px;padding:0 var(--sp-2);border-radius:var(--r-full);background:var(--ac);color:var(--tx-on-ac);font-size:var(--fs-xs);line-height:14px;text-align:center}
/* Comment threads: a quote, then each comment with who and when, then chips. */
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
/* Find in file, at the right end of the file bar. */
#fe-ff{display:inline-flex;align-items:center;gap:var(--sp-2);height:var(--ctl-md);padding:0 var(--sp-2) 0 var(--sp-4);border:1px solid var(--bd);border-radius:var(--row-r);
  background:color-mix(in srgb,var(--tx) 3%,var(--card));color:var(--dm);transition:border-color var(--t-fast) var(--ease),background var(--t-fast) var(--ease);border-color:transparent;background-color:var(--field);box-shadow:var(--field-sh)}
#fe-ff:focus-within{box-shadow:var(--ring)}
#fe-ff[hidden]{display:none}
#fe-ff-q{width:150px;border:0;outline:0;background:none;color:var(--tx);font:inherit;font-size:var(--fs-md)}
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
#fe-fp-meta{font-size:var(--fs-sm);color:var(--dm);margin-right:auto;white-space:nowrap}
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
/* The end of an editor's bar: what is saved, the view, Done. The state keeps one width, so nothing beside it moves while saving. */
.fe-ed-end{display:inline-flex;align-items:center;gap:var(--sp-4);margin-left:auto}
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
.fe-ed-page{display:inline-flex;align-items:center;gap:var(--sp-2);margin-left:var(--sp-2);padding-left:var(--sp-4);border-left:1px solid var(--bd)}
.fe-ed-page>.btn>span{display:none}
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
@container ql-docked (max-width:600px){
  #fe-qlook.side #fe-ql-hdr{flex-wrap:wrap;row-gap:0}
  #fe-qlook.side #fe-ql-name{flex:0 1 auto;max-width:calc(100% - 104px);margin:0 var(--sp-2)}
  #fe-qlook.side #fe-ql-meta{flex:1 1 0}
  #fe-qlook.side #fe-ql-hdr > :is(#fe-ql-dock,#fe-ql-close){order:1}
  #fe-qlook.side #fe-ql-hdr::before{content:"";order:2;flex:0 0 100%}
  #fe-qlook.side #fe-ql-hdr > :is(#fe-ql-modes,#fe-ql-copy,#fe-ql-open,#fe-ql-go,#fe-ql-tab,#fe-ql-app-group,#fe-ql-rename,#fe-ql-save,#fe-ql-term,#fe-ql-ai-btn,.bar-sep){order:3}
  #fe-qlook.side #fe-ql-hdr > .bar-sep:has(+ #fe-ql-size){display:none}
}
#fe-qlook.side #fe-ed-bar > button > span{display:none}
#fe-qlook.side .fe-ed-hint{display:none}
#fe-ql-name:hover{color:var(--ac);text-decoration:underline}
#fe-ql-meta{font-size:var(--fs-sm);color:var(--dm);flex:1;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}
#fe-ql-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:inherit;text-decoration:none;min-width:0;flex-shrink:1;font-family:var(--font-head);font-size:calc(var(--fs-lg) * 1.08);font-weight:650}
#fe-ql-main{flex:1;min-height:0;display:flex}
#fe-ql-body{flex:1;min-width:0;overflow:auto;font-size:var(--fs-md);outline:none}
/* The folder's files beside a floating preview; docked or in the gallery, the folder is in view already. */
/* Comments on a web page stand beside it; in a docked preview, under it. */
#fe-ql-cm-pane{flex:none;display:flex;flex-direction:column;width:clamp(260px,32%,340px);min-height:0}
#fe-ql-cm-pane[hidden]{display:none}
#fe-ql-cm-pane>header,.fe-cm-page>header{flex:none;padding:var(--sp-3) var(--sp-4) var(--sp-3) var(--sp-5)}
#fe-qlook.side #fe-ql-main:has(#fe-ql-cm-pane:not([hidden])){flex-direction:column}
#fe-qlook.side #fe-ql-cm-pane{width:auto;height:46%}
/* The same panel over a web page opened on its own (page-comments.html). */
#fe.fe-cm-page{height:100vh}
#fe-cmp-say{flex:none;min-height:var(--ctl-sm);margin:0;padding:var(--sp-2) var(--sp-5);color:var(--mt);font-size:var(--fs-sm)}
#fe-cmp-say:empty{display:none}
#fe-ql-files{flex:none;width:clamp(170px,22%,250px);overflow-y:auto;padding:var(--sp-3);border-right:0;background:color-mix(in srgb,var(--bg) 60%,var(--card))}
#fe-ql-files[hidden],#fe-qlook:is(.side,.gal) #fe-ql-files,#fe-qlook:is(.side,.gal) #fe-ql-list,#fe-qlook:is(.side,.gal) #fe-ql-step,#fe-ql-step[hidden],#fe-ql-list[hidden]{display:none}
#fe-ql-files .row{width:100%;border:0;background:none;color:inherit;text-decoration:none;font:inherit;font-size:var(--fs-md);text-align:left;cursor:pointer;border-radius:var(--r-sm)}
#fe-ql-files .row:hover{background:var(--hover)}
#fe-ql-files .row.active{background:var(--on)}
#fe-ql-files .row>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ql-more{padding:var(--sp-2) var(--sp-4);color:var(--dm);font-size:var(--fs-sm)}
#fe-ql-step{display:inline-flex;align-items:center;gap:var(--sp-1);flex-shrink:0}
#fe-ql-at{color:var(--dm);font-size:var(--fs-sm);font-variant-numeric:tabular-nums;white-space:nowrap}
#fe-ql-body:has(> iframe.fe-ql-html),.fe-fv:has(> iframe.fe-ql-html){display:flex;flex-direction:column}
#fe-ql-modes[hidden],#fe-ql-app-group[hidden]{display:none}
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
.fe-ql-imgbar{background:var(--s2);flex-shrink:0;flex-wrap:wrap;border:0}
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
/* Wrap (Settings, and the file bar toggle): long lines fold inside the page. */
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
.fe-md li.fe-task input{accent-color:var(--ac);margin-right:var(--sp-3);vertical-align:-2px}
.fe-md-tablewrap{overflow-x:auto;position:relative}
/* Save-as-picture: in a code block's bar beside Copy; on a table, top right while the pointer is on it (doc-export.ts). */
.fe-md-code-acts{display:inline-flex;gap:var(--sp-1)}
.fe-md-code .fe-blk-x{opacity:0;transition:opacity var(--t-fast) var(--ease)}
.fe-md-code:is(:hover,:focus-within) .fe-blk-x{opacity:1}
.fe-md-tablewrap>.fe-blk-x{position:absolute;top:var(--sp-2);right:var(--sp-2);z-index:1;opacity:0;background:var(--card);border:1px solid var(--bd);transition:opacity var(--t-fast) var(--ease)}
.fe-md-tablewrap:is(:hover,:focus-within)>.fe-blk-x{opacity:1}
/* A directions doc: one tone per state mark, on the row's edge, the meters and the filter chips. */
/* A project's tile: two letters on its own colour, the same one frontdesk shows. */
.fe-ptile{flex:none;display:inline-grid;place-items:center;width:28px;height:28px;border-radius:var(--r-sm);background:oklch(.62 .13 var(--h) / .2);color:oklch(.82 .09 var(--h));font:600 var(--fs-sm) var(--mono)}
[data-theme="light"] .fe-ptile{background:oklch(.62 .13 var(--h) / .16);color:oklch(.42 .14 var(--h))}
/* Feedback doc: a tick, whose turn it is, the newest answer, done items shut. */
.fe-md ul:has(> .fe-fb){padding-left:0;display:flex;flex-direction:column;gap:var(--sp-2)}
.fe-md li.fe-fb{position:relative;list-style:none;margin:0;padding:var(--sp-3) var(--sp-8) var(--sp-3) calc(var(--sp-5) + 26px);border:1px solid var(--bd);border-left:2px solid var(--st);border-radius:var(--r-sm);background:color-mix(in srgb,var(--tx) 2%,transparent)}
.fe-md li.fe-fb[hidden]{display:none}
.fe-fb-tick{position:absolute;left:var(--sp-4);top:calc(var(--sp-3) + .42em);display:grid;place-items:center;width:18px;height:18px;padding:0;border:1.5px solid color-mix(in srgb,var(--tx) 35%,transparent);border-radius:5px;background:none;color:transparent;cursor:pointer;transition:background var(--t-fast) var(--ease),border-color var(--t-fast) var(--ease)}
.fe-fb-tick::after{content:"";position:absolute;inset:-8px}
.fe-fb-tick svg{width:12px;height:12px;stroke-width:3}
.fe-fb-tick:hover{border-color:var(--ac);color:var(--mt)}
.fe-fb-tick:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
.fe-fb-tick[aria-checked="true"]{border-color:var(--st);background:var(--st);color:var(--bg)}
.fe-md .fe-fb>ul{margin:var(--sp-2) 0 0}
.fe-md li.fe-fb-reply{list-style:none;margin:var(--sp-3) 0 0 calc(var(--sp-6) * -1);padding:var(--sp-2) 0 var(--sp-2) var(--sp-4);border-left:2px solid color-mix(in srgb,var(--ac) 45%,transparent);color:var(--mt)}
.fe-fb-sig{margin-right:var(--sp-2);font:500 var(--fs-sm) var(--mono);color:var(--ac)}
.fe-fb:not([data-all]) .fe-fb-reply.old{display:none}
.fe-fb-more{display:inline-flex;width:auto;margin:var(--sp-2) 0 0 calc(var(--sp-6) * -1);padding:0 var(--sp-3);color:var(--dm)}
.fe-fb-more::after{content:attr(data-n);font-size:var(--fs-sm);margin-left:var(--sp-2)}
.fe-fb-more svg,.fe-fb-fold svg{transition:transform var(--t-fast) var(--ease)}
.fe-fb-more[aria-expanded="true"] svg,.fe-fb-fold[aria-expanded="true"] svg{transform:rotate(180deg)}
.fe-fb-fold{position:absolute;right:var(--sp-2);top:var(--sp-2)}
.fe-md li.fe-fb[data-turn="done"]{background:none;color:var(--dm)}
.fe-md li.fe-fb[data-turn="done"]:not([data-open]){max-height:calc(1.65em + var(--sp-3) * 2);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.fe-md li.fe-fb[data-turn="done"]:not([data-open])>:is(ul,p:not(:first-of-type),pre,br){display:none}
.fe-fb-bar .fe-dir-status{margin-left:auto}
/* The box that files feedback. */
.fe-bug{position:fixed;display:flex;flex-direction:column;gap:var(--sp-3);width:min(460px,calc(100vw - 24px));padding:var(--sp-4)}
.fe-bug-h{display:flex;align-items:center;gap:var(--sp-3)}
.fe-bug-h span{flex:1;font-size:var(--fs-sm);color:var(--dm)}
.fe-bug textarea{width:100%;min-height:104px;max-height:50vh;padding:var(--sp-3) var(--sp-4);line-height:1.5;font-size:var(--fs-lg)}
.fe-bug-pics{display:flex;flex-wrap:wrap;gap:var(--sp-2)}
.fe-bug-pics[hidden]{display:none}
.fe-bug-pics img{height:56px;max-width:140px;object-fit:cover;border:1px solid var(--bd);border-radius:var(--r-sm)}
.fe-bug-f{display:flex;align-items:center;gap:var(--sp-2)}
.fe-bug-say{flex:1;min-width:0;font-size:var(--fs-sm);color:var(--nc-red)}
/* Sessions to resume. */
[data-docview="resumes"][data-rs-layout="list"]>:not(.fe-rs,h1,h2,h3:first-of-type,.fe-md-fm){display:none}
.fe-rs-bar{flex-wrap:wrap}
.fe-rs-add{display:flex;flex:1 1 280px;gap:var(--sp-2);justify-content:flex-end}
.fe-rs-add input{flex:0 1 300px;height:var(--ctl-sm)}
.fe-rs-list{display:flex;flex-direction:column;gap:var(--sp-6)}
.fe-rs-list[hidden]{display:none}
.fe-rs-day>.sect{margin-bottom:var(--sp-2)}
.fe-md .fe-rs-day ul{margin:0;padding:0;list-style:none;overflow:hidden}
.fe-md li.fe-rs-row{display:flex;align-items:center;gap:var(--sp-4);margin:0;padding:var(--sp-3) var(--sp-4);list-style:none;line-height:1.35}
.fe-md li.fe-rs-row[hidden]{display:none}
.fe-rs-row+.fe-rs-row{border-top:1px solid color-mix(in srgb,var(--bd) 70%,transparent)}
.fe-rs-row:hover{background:var(--hover)}
.fe-rs-tx{flex:1;min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:0 var(--sp-3)}
.fe-rs-tx b{font-weight:600;color:var(--tx)}
.fe-rs-name{font:500 var(--fs-md) var(--mono);color:var(--mt)}
.fe-rs-sub{flex:1 0 100%;display:flex;gap:var(--sp-3);min-width:0;font-size:var(--fs-sm);color:var(--dm)}
.fe-rs-sub i{font-style:normal;color:var(--mt)}
.fe-md .fe-rs-sub a{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dm);text-decoration:none}
.fe-md .fe-rs-sub a:hover{color:var(--ac);text-decoration:underline}
.fe-rs-live,.fe-rs-gone{font-size:var(--fs-sm);color:var(--nc-green)}
.fe-rs-gone{color:var(--nc-orange)}
.fe-rs-age{flex:none;font-size:var(--fs-sm);color:var(--dm);white-space:nowrap}
.fe-rs-acts{flex:none;display:flex;gap:var(--sp-1)}
.fe-rs-row.gone .fe-ptile{filter:grayscale(1);opacity:.6}
@media (max-width:760px){.fe-md li.fe-rs-row{flex-wrap:wrap}.fe-rs-acts{flex:1 0 100%;justify-content:flex-end}}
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
/* The two switches read as pill groups beside the chips, icons only; their tooltips name each one. */
.fe-dir-sum .fe-dir-q input{height:var(--ctl-sm);border-radius:var(--r-full)}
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
.fe-dir-q input{width:170px;height:var(--ctl-md);padding:0 var(--sp-4);border:1px solid var(--bd);border-radius:var(--r-sm);background:var(--bg);color:var(--tx);font:inherit;font-size:var(--fs-md)}
.fe-dir-q input:focus{outline:none;border-color:var(--ac)}
.fe-dir-status{margin-left:auto;display:inline-flex;flex-wrap:wrap;align-items:center;gap:var(--sp-2) var(--sp-4);font-size:var(--fs-sm);color:var(--mt)}
.fe-dir-status[data-filtered="true"]{color:var(--tx);font-weight:500}
.fe-dir-clear{border:1px solid var(--bd);background:none;border-radius:var(--r-full);padding:1px var(--sp-4);font:inherit;font-weight:400;color:var(--ac);cursor:pointer}
.fe-dir-clear:hover{border-color:var(--ac)}
/* What each view folds away (directions-views.ts). */
.fe-md [data-view-hide]{display:none}
.fe-dir-unmarked{font-size:var(--fs-sm);color:var(--dm)}
/* A goal's done-when line, terse: the bars it names, ticked when a finished row says so (directions-done.ts). */
.fe-dir-done{display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-2) var(--sp-3);margin:calc(-1 * var(--sp-2)) 0 var(--sp-5);font-size:var(--fs-sm);color:var(--mt)}
.fe-dir-done-k{font-weight:600;color:var(--tx)}
.fe-dir-done-l[data-met]{color:var(--tone-ok)}
.fe-dir-done-src{display:none}
.fe-toc-n{margin-left:auto;padding-left:var(--sp-3);display:inline-flex;align-items:center;gap:var(--sp-2);font-size:var(--fs-sm);color:var(--mt);flex:none}
.fe-toc-n::before{content:'';width:6px;aspect-ratio:1;border-radius:50%;background:var(--st)}
/* What to do next: two short columns, one line per item (directions-head.ts). */
.fe-dir-next{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:var(--sp-4) var(--sp-8);margin:var(--sp-5) 0 var(--sp-3)}
.fe-dir-next-g{min-width:0}
.fe-dir-next-g>.sect{display:flex;align-items:baseline;gap:var(--sp-3)}
.fe-dir-next-g[data-g="you"]>.sect{--st:var(--tone-danger)}
.fe-dir-next-g[data-g="ready"]>.sect{--st:var(--tone-ok)}
.fe-dir-next-g>.sect .fe-grp-n{margin-left:0}
.fe-dir-next-g>.sect::before{content:'';width:6px;aspect-ratio:1;border-radius:50%;background:var(--st);align-self:center}
.fe-dir-next ol{list-style:none;margin:var(--sp-2) 0 0;padding:0;display:flex;flex-direction:column}
.fe-dir-next li+li{margin:0}
.fe-dir-next-i{width:100%;border:0;background:none;padding:var(--sp-2) var(--sp-3);margin:0 calc(-1 * var(--sp-3));font:inherit;font-size:var(--fs-lg);text-align:left;cursor:pointer;display:flex;gap:var(--sp-3);align-items:baseline;color:var(--tx);border-radius:var(--r-xs);white-space:nowrap;min-width:0;box-sizing:content-box}
.fe-dir-next-i:hover{background:var(--hover)}
.fe-dir-next-i:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.fe-dir-next-id{font-family:var(--mono);font-size:var(--fs-sm);color:var(--mt);flex:none}
.fe-dir-next-t{flex:none;max-width:70%;overflow:hidden;text-overflow:ellipsis}
.fe-dir-next-sub{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:var(--fs-sm);color:var(--dm)}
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
.fe-dl-gh .fe-dv-meter{margin-left:0}
.fe-dl-fold{display:inline-flex;align-items:center;gap:var(--sp-3);border:0;background:none;padding:0;font:inherit;font-weight:600;font-size:var(--fs-lg);color:var(--tx);cursor:pointer;text-align:left;min-width:0}
.fe-dl-fold::before{content:'';flex:none;width:6px;height:6px;border-right:1.5px solid var(--mt);border-bottom:1.5px solid var(--mt);transform:rotate(45deg);margin:0 var(--sp-1) 3px;transition:transform var(--t-fast) var(--ease)}
.fe-dl-fold[aria-expanded="false"]::before{transform:rotate(-45deg);margin-bottom:0}
.fe-dl-fold:focus-visible,.fe-dl-go:focus-visible{outline:2px solid var(--ac);outline-offset:2px;border-radius:var(--r-xs)}
.fe-dl-n{font-size:var(--fs-sm);color:var(--dm);white-space:nowrap}
.fe-dl-go{margin-left:auto;flex:none;border:1px solid var(--bd);background:none;border-radius:var(--r-full);padding:1px var(--sp-4);font:inherit;font-size:var(--fs-sm);color:var(--mt);cursor:pointer}
.fe-dl-go:hover{color:var(--tx);border-color:var(--bd2)}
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
.fe-dc-legend span,.fe-dc-row{display:inline-flex;align-items:center;gap:var(--sp-2);min-width:0}
.fe-dc-legend i,.fe-dc-row i{flex:none;width:7px;height:7px;border-radius:50%;background:var(--st)}
.fe-dc-next{display:flex;flex-direction:column;gap:var(--sp-1);font-size:var(--fs-sm);min-width:0}
.fe-dc-row b{flex:none;font-weight:500;color:var(--mt);font-family:var(--mono,monospace);font-size:.92em}
.fe-dc-row span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-dc-none{font-size:var(--fs-sm);color:var(--dm)}
.fe-dl-link{display:inline-flex;align-items:center;gap:var(--sp-1);margin:1px var(--sp-1) 1px 0;max-width:16em;font-size:var(--fs-sm);color:var(--tx);text-decoration:none;white-space:nowrap;vertical-align:middle}
.fe-dl-link span{overflow:hidden;text-overflow:ellipsis}
.fe-dl-link svg{width:12px;height:12px;flex:none;color:var(--mt)}
.fe-dl-link:hover{border-color:var(--ac);color:var(--ac)}
.fe-dl-none{font-size:var(--fs-sm);color:var(--dm)}
.fe-dl-empty{color:var(--mt)}
/* The doc-view kit: state pills, filter chips and meters share one tone per state (--st). */
.fe-dv-pill{--chip:var(--st);--dot:var(--st);white-space:nowrap}
.fe-dv-chip{--dot:var(--st)}
.fe-dv-chip b{font-weight:600}
.fe-dv-chip[aria-pressed="true"]{border-color:var(--st);background:color-mix(in srgb,var(--st) 16%,transparent)}
.fe-dv-meter{display:inline-flex;align-items:center;gap:var(--sp-2);margin-left:var(--sp-4);vertical-align:middle;font-size:var(--fs-sm);font-weight:400;color:var(--mt)}
.fe-dv-bar{display:inline-flex;width:7em;height:.45em;border-radius:var(--r-full);overflow:hidden;background:var(--s2)}
.fe-dv-bar i{flex:1;background:var(--st)}
.fe-dv-meter-n:empty{display:none}
.fe-dv-clamp-in{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:var(--lines,3);overflow:hidden}
.fe-dv-clamp.open>.fe-dv-clamp-in{display:block}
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
/* The frame (design-system.md): the sidebar lies on the ground, and the work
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
:root{--bg:oklch(0.172 0.016 255);--s1:oklch(0.2 0.016 255);--s2:oklch(0.268 0.016 255);--s3:oklch(0.34 0.016 255);--bd:oklch(0.325 0.016 255);--bd2:oklch(0.42 0.016 255);--tx:oklch(0.945 0.008 255);--mt:oklch(0.785 0.014 255);--dm:oklch(0.69 0.014 255);--ac:oklch(.80 .095 262);--tx-on-ac:oklch(0.19 0.016 255);--dir:oklch(.80 .060 250);--hover:color-mix(in srgb,var(--tx) 6%,transparent);--on:color-mix(in srgb,var(--ac) 18%,transparent);--card:color-mix(in srgb,var(--s1),var(--s2) 62%);--t-fast:${140}ms;--t-base:${240}ms;--t-slow:${360}ms;--ease:${It};--mono:'SF Mono',Menlo,Consolas,monospace;--font-text:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;--font-head:var(--font-text);--nc-red:oklch(.74 .12 22);--nc-orange:oklch(.78 .105 52);--nc-yellow:oklch(.84 .105 95);--nc-green:oklch(.78 .10 150);--nc-teal:oklch(.78 .085 188);--nc-blue:oklch(.77 .095 252);--nc-purple:oklch(.77 .095 300);--nc-pink:oklch(.78 .10 352);--fs-xs:calc(10.5px * var(--ui-text-scale,1));--fs-sm:calc(11.5px * var(--ui-text-scale,1));--fs-md:calc(12.5px * var(--ui-text-scale,1));--fs-lg:calc(13px * var(--ui-text-scale,1));--fs-xl:calc(15.5px * var(--ui-text-scale,1));--row-h:32px;--row-r:8px;--row-px:10px;--row-gap:var(--sp-4);--row-ic:16px;--row-fs:var(--fs-lg);--pop-r:14px;--pop-pad:6px;--pop-bd:transparent;--pop-blur:blur(16px) saturate(1.2)}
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
.fe-sym-k{flex:none;display:inline-grid;place-items:center;width:16px;height:16px;border-radius:var(--r-xs);font:600 10px/1 var(--mono);font-style:normal;color:var(--k,var(--mt));background:color-mix(in srgb,var(--k,var(--mt)) 16%,transparent)}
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
/* Search and Ask lenses: a form at the row inset, results as ordinary rows. */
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
#fe-srch mark,.fe-srch-ctx mark{background:color-mix(in oklab,var(--nc-yellow) 34%,transparent);color:var(--tx);border-radius:var(--r-xs)}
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
#fe-side .fe-ask-top{flex-wrap:wrap;row-gap:var(--sp-1)}
#fe-side .fe-ask-id{display:contents}
#fe-side :is(.fe-ask-title,.fe-ask-id > .fe-ask-rename){flex:1;min-width:0}
#fe-side .fe-ask-model{order:9;flex:1 1 100%}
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
.fe-ref-card{width:320px;padding:var(--sp-4) var(--sp-5);font-size:var(--fs-md);line-height:1.45}
.fe-ref-head{display:flex;align-items:center;gap:var(--sp-3);margin-bottom:var(--sp-2)}
.fe-ref-name,.fe-ref-path{font-weight:600;color:var(--tx);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ref-about{margin:0 0 var(--sp-3);color:var(--mt)}
.fe-ref-hint{margin:0 0 var(--sp-3);font-family:var(--mono);font-size:var(--fs-sm);color:var(--dm)}
.fe-ref-chips{display:flex;flex-wrap:wrap;gap:var(--sp-2);margin-bottom:var(--sp-3)}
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
/* Review fixes: Settings follows the page order (panel a step below, cards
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
.fe-set-group > .fe-set-h{min-height:var(--ctl-sm);padding:0 var(--sp-2) 0 var(--sp-3)}
.fe-set-card{overflow:hidden;background:var(--group)}
.fe-set-card > .fe-set:first-child{border-top:0}
.fe-set-card > .fe-set-note:first-child{padding-top:var(--sp-5)}
.fe-set-card #fe-st-reset-rules{margin:var(--sp-4) var(--sp-6) var(--sp-5)}
/* Theme and palette pickers: a small window drawn in the colours each one
   picks. Palette windows follow the current mode; mode windows show both. */
.fe-set-sws{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:var(--sp-3)}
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
/* With no glows there is nothing to colour. */
#fe[data-sky="plain"] .fe-set[data-for="glow"]{display:none}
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
/* A decision page takes the listing's place; Files brings the listing back. While the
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
.fe-dp-intro{color:var(--mt)}
.fe-dp-intro .fe-md{padding:0;max-width:none;color:inherit}
#fe-dp-back{margin-left:var(--sp-4)}
.fe-dp-bar{position:sticky;top:calc(var(--dp-pad-y) * -1);z-index:1;margin:0 0 var(--sp-6);display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-2);padding:var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-5);background:var(--pane);border:1px solid var(--bd);border-radius:var(--row-r);box-shadow:0 var(--sp-2) var(--sp-5) rgb(var(--ink) / .08)}
.fe-dp-bar .fe-dv-meter{margin-left:0}
.fe-dp-bar-gap{flex:1}
.fe-dp-bar-end{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:var(--sp-2);margin-left:auto}
.fe-dp-answer{margin:calc(var(--sp-4) * -1) 0 var(--sp-6);padding:var(--sp-4) var(--sp-5)}
.fe-dp-answer .notice{padding:0 0 var(--sp-3)}
.fe-dp-answer-text{margin:0;max-height:40vh;overflow:auto;font-family:var(--mono);font-size:var(--fs-sm);line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--tx)}
.fe-dp-sent{margin:0 0 var(--sp-5);padding:var(--sp-4) var(--sp-5);border-left:3px solid var(--tone-ok)}
.fe-dp-sent[data-told="undelivered"],.fe-dp-sent[data-told="unknown"]{border-left-color:var(--tone-warn)}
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
.fe-dv-outline-row{width:100%;border:0;background:none;font-family:inherit;text-align:left;cursor:pointer}
.fe-dv-outline-row>i{flex:none;width:var(--sp-3);height:var(--sp-3);border-radius:var(--r-full);background:var(--st,var(--bd2))}
.fe-dv-outline-id{flex:none;font-family:var(--mono);font-size:var(--fs-sm);color:var(--dm)}
.fe-dv-outline-lbl{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-dv-outline-val{flex:none;font-family:var(--mono);font-size:var(--fs-sm);color:var(--tx)}
.fe-dp-md>.fe-md{padding:0;max-width:none;color:inherit}
.fe-dp-grp{margin:0}
#fe-dp-body .fe-dp-grp>summary{margin:0 0 var(--sp-3);color:var(--grp,var(--mt))}
.fe-dp-grp>.fe-grp-body{display:flex;flex-direction:column;gap:var(--sp-4)}
.fe-dp-grp-ctx{margin:0 0 var(--sp-4);padding:0 var(--row-px);color:var(--mt)}
.fe-dp-card{display:flex;flex-direction:column;gap:var(--sp-4);padding:var(--sp-5) var(--sp-6);border-left:3px solid transparent;outline:none;transition:border-color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease)}
.fe-dp-card{scroll-margin-top:56px}
.fe-dp-card[data-flag="changed"]{border-left-color:var(--gold)}
.fe-dp-card[data-flag="noted"]{border-left-color:var(--ac)}
.fe-dp-card.current{box-shadow:0 0 0 2px var(--ac)}
.fe-dp-card-head{display:flex;align-items:center;gap:var(--sp-3)}
.fe-dp-q{flex:1;min-width:0;margin:0;font-family:var(--font-head);font-size:var(--fs-lg);font-weight:600;line-height:1.35;color:var(--tx)}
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
.fe-dp-opt-lbl{color:var(--tx)}
/* The option's key: quiet until its card is the one the keys act on, filled when picked. */
.fe-dp-num{flex:none;min-width:var(--ctl-xs);padding:0 var(--sp-2);box-sizing:border-box;border:1px solid var(--bd2);border-radius:var(--r-xs);font:500 var(--fs-sm)/1.5 var(--mono);text-align:center;color:var(--dm)}
.fe-dp-card.current .fe-dp-num{color:var(--tx)}
.fe-dp-opt:has(input:checked) .fe-dp-num{border-color:var(--ac);background:var(--ac);color:var(--card)}
.fe-dp-why{font-size:var(--fs-sm);color:var(--mt)}
.fe-dp-rec{flex:none}
.fe-dv-strip{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:var(--sp-3)}
.fe-dv-strip>.fe-dv-media.zoomed,.fe-dp-opts.gallery>.fe-dp-opt.zoomed{grid-column:1 / -1}
/* An option's first picture leads and the rest sit small beneath it, so one option never runs to several screens. */
.fe-dp-tile-img{display:grid;grid-template-columns:repeat(var(--rest,1),minmax(0,1fr));gap:var(--sp-2)}
.fe-dp-tile-img>:first-child,.fe-dp-tile-img>.zoomed{grid-column:1 / -1}
.fe-dv-media{position:relative;margin:0;border:1px solid var(--bd);border-radius:var(--row-r);overflow:hidden;background:var(--s2)}
.fe-dv-media img{display:block;width:100%;aspect-ratio:16 / 10;object-fit:contain;cursor:zoom-in}
.fe-dv-stage{display:flex;flex-direction:column;gap:var(--sp-3);min-width:0;min-height:0}
.fe-dv-stage-view{position:relative;min-height:0}
.fe-dv-stage-of{display:contents}
.fe-dv-stage-view .fe-dv-media{display:none}
.fe-dv-stage-view .fe-dv-media.on{display:block}
.fe-dv-stage-view .fe-dv-media img{aspect-ratio:auto;max-height:62vh}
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
/* One card at a time: the list of cards runs along the top, and a card with pictures puts them beside its words and options. */
.fe-dp-steps{display:none;align-items:center;gap:var(--sp-1);font-size:var(--fs-sm);color:var(--mt);font-variant-numeric:tabular-nums}
#fe-dp.one .fe-dp-steps{display:inline-flex}
#fe-dp.one{--dp-pad-y:var(--sp-6);padding-left:var(--sp-8);padding-right:var(--sp-8)}
#fe-dp.one .fe-dp-layout{display:flex;flex-direction:column;gap:var(--sp-4);max-width:1720px;min-height:100%}
#fe-dp.one .fe-dp-col{flex:1;display:flex;flex-direction:column;min-height:0}
#fe-dp.one .fe-dp-head{margin-bottom:var(--sp-4);gap:var(--sp-1)}
#fe-dp.one :is(.fe-dp-topicline,.fe-dp-origin,.fe-dp-grp>summary,.fe-dp-grp-ctx){display:none}
#fe-dp.one .fe-dp-title{font-size:calc(var(--fs-xl) * 1.2)}
#fe-dp.one .fe-dp-intro .fe-dv-clamp:not(.open){--lines:1!important;display:flex;align-items:baseline;gap:var(--sp-3)}
#fe-dp.one .fe-dp-intro .fe-dv-clamp:not(.open)>.fe-dv-clamp-in{flex:1;min-width:0}
#fe-dp.one .fe-dp-bar{margin-bottom:var(--sp-4)}
#fe-dp.one .fe-dp-side{position:static;align-self:stretch;order:-1}
#fe-dp.one .fe-dp-grp:not(:has(.fe-dp-card.current)),#fe-dp.one .fe-dp-card:not(.current),#fe-dp.one:not(.at-end) .fe-dp-end{display:none}
#fe-dp.one .fe-dp-card{box-shadow:none;outline:none}
#fe-dp.one #fe-dp-body{flex:1}
/* Words alone keep a line length that reads. */
#fe-dp.one :is(.fe-dp-card:not(:has(.fe-dv-media,.fe-dp-preview)),.fe-dp-end){width:100%;max-width:920px;margin-left:auto;margin-right:auto;box-sizing:border-box}
#fe-dp.one .fe-dv-outline{max-height:none;padding:var(--sp-2);flex-direction:row}
#fe-dp.one :is(.fe-dv-outline-h,.fe-dv-outline-grp){display:none}
#fe-dp.one .fe-dv-outline ol{display:flex;gap:var(--sp-1);padding:0;min-width:0;overflow-x:auto}
#fe-dp.one .fe-dv-outline li{flex:0 1 auto;min-width:64px;max-width:260px}
/* Nine questions or more leave no room to read every title along the top, so only the open one keeps its words. */
#fe-dp.one .fe-dv-outline ol:has(li:nth-child(10)) .fe-dv-outline-row:not(.active) .fe-dv-outline-id+.fe-dv-outline-lbl{display:none}
#fe-dp.one .fe-dv-outline ol:has(li:nth-child(10)) li:has(.active){flex-shrink:0}
#fe-dp.one .fe-dp-card .fe-dv-clamp-in{-webkit-line-clamp:none;display:block;max-height:none}
@container fe-main (min-width:900px){
  #fe-dp.one .fe-dp-card.current:has(>.fe-dv-stage){display:grid;grid-template-columns:minmax(0,1fr) clamp(300px,27%,420px);grid-template-rows:repeat(4,auto) 1fr;gap:var(--sp-4) var(--sp-7);align-content:start}
  #fe-dp.one .fe-dp-card:has(>.fe-dv-stage)>*{grid-column:2}
  #fe-dp.one .fe-dp-card:has(>.fe-dv-stage)>.fe-dv-stage{grid-column:1;grid-row:1 / -1}
  #fe-dp.one .fe-dp-card-head{align-items:flex-start;flex-wrap:wrap}
  #fe-dp.one .fe-dv-stage-view .fe-dv-media img{max-height:calc(100vh - 350px);min-height:240px}
  #fe-dp.one .fe-dp-opt-tx{flex-direction:column}
}
.fe-dv-strip>.fe-dv-media img{aspect-ratio:auto;max-height:calc(var(--sp-9) * 8)}
.fe-dv-media.zoomed img{aspect-ratio:auto;cursor:zoom-out}
.fe-dv-frame{position:relative;aspect-ratio:16 / 10;overflow:hidden;background:rgb(var(--paper))}
.fe-dv-frame iframe{position:absolute;inset:0 auto auto 0;width:var(--mock-w);height:calc(100% / var(--scale,1));border:0;transform:scale(var(--scale,1));transform-origin:0 0}
.fe-dv-media-acts{position:absolute;top:var(--sp-2);right:var(--sp-2);display:flex;gap:var(--sp-1);padding:var(--sp-1);background:var(--card);border:1px solid var(--bd);border-radius:var(--row-r);opacity:0;transition:opacity var(--t-fast) var(--ease)}
.fe-dv-media:hover>.fe-dv-media-acts,.fe-dv-media:focus-within>.fe-dv-media-acts,.fe-dv-media-acts:has([aria-pressed="true"]){opacity:1}
.fe-ask-large-box{position:relative;z-index:1;width:min(1180px,calc(100vw - var(--sp-9) * 2));height:min(900px,calc(100vh - var(--sp-9) * 2));display:flex;flex-direction:row;overflow:hidden}
.fe-ask-large-box[data-size="lg"]{width:88vw;height:90vh}
.fe-ask-large-box[data-size="xl"]{width:calc(100vw - 32px);height:calc(100vh - 32px)}
#fe-ask-side-btn,#fe-ask-size{display:none}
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
/* The set's rail: two small copies a row under each choice's name, so a whole set fits to skim. */
.fe-dv-rail{flex:none;width:calc(var(--sp-9) * 6.5);box-sizing:border-box;overflow-y:auto;display:flex;flex-direction:column;gap:var(--sp-4);padding:var(--sp-3);border-right:1px solid var(--bd);background:var(--s1)}
.fe-dv-rail-grp{display:flex;flex-direction:column;gap:var(--sp-2)}
.fe-dv-rail-head{display:flex;align-items:baseline;gap:var(--sp-2);font-size:var(--fs-sm);color:var(--mt)}
.fe-dv-rail-name{min-width:0;flex:1 1 auto}
/* Pick an option from the large view, with the page's own choice shown live. */
.fe-dv-rail-pick{display:flex;align-items:center;gap:var(--sp-2);width:100%;min-width:0;padding:var(--sp-1) var(--sp-2);background:none;border:1px solid transparent;border-radius:var(--r-sm);color:inherit;font:inherit;text-align:left;cursor:pointer}
.fe-dv-rail-pick:hover{background:var(--hover)}
.fe-dv-rail-pick[aria-checked="true"]{border-color:var(--ac);background:color-mix(in srgb,var(--ac) 12%,transparent);color:var(--tx)}
.fe-dv-rail-pick i{flex:none;width:12px;height:12px;border:1.5px solid var(--dm);border-radius:50%;box-sizing:border-box}
.fe-dv-rail-pick[aria-checked="true"] i{border:4px solid var(--ac)}
.fe-dv-rail-note{position:sticky;bottom:calc(var(--sp-3) * -1);margin-top:auto;padding:var(--sp-3) 0;background:var(--s1)}
.fe-dv-rail-grp:has([aria-current]) .fe-dv-rail-head{color:var(--tx)}
.fe-dv-rail-thumbs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--sp-2)}
.fe-dv-thumb{display:block;padding:0;aspect-ratio:16 / 10;overflow:hidden;background:var(--s2);border:1px solid var(--bd);border-radius:var(--r-xs);cursor:pointer}
.fe-dv-thumb:hover{border-color:var(--bd2)}
.fe-dv-thumb[aria-current]{border-color:var(--ac);box-shadow:0 0 0 1px var(--ac)}
.fe-dv-thumb img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
.fe-dv-thumb-mock{display:block;padding:var(--sp-1);font-size:var(--fs-xs);color:var(--mt);text-align:left;overflow-wrap:anywhere}
.fe-ql-imgstage.can-pan{cursor:grab}
.fe-ql-imgstage.panning{cursor:grabbing;user-select:none}
@media (max-width:720px){
  .fe-dv-view-row{flex-direction:column-reverse}
  .fe-dv-rail{width:auto;max-height:calc(var(--sp-9) * 3);flex-direction:row;overflow:auto hidden;border-right:0;border-top:1px solid var(--bd)}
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
.fe-dv-mark-key{display:flex;flex-wrap:wrap;gap:var(--sp-2) var(--sp-5);padding:var(--sp-3) var(--sp-4);font-size:var(--fs-sm);color:var(--mt)}
.fe-dv-mark-key>span{display:inline-flex;align-items:center;gap:var(--sp-2)}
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
.fe-dp-note textarea,.fe-dv-rail-note textarea{field-sizing:content;min-height:calc(var(--sp-9) * 2);max-height:40vh;padding:var(--sp-3) var(--sp-4);background:var(--s2);border:1px solid var(--bd);border-radius:var(--r-md);font-size:var(--fs-md);line-height:1.5;color:var(--tx)}
.fe-dp-note textarea:focus,.fe-dv-rail-note textarea:focus{border-color:var(--ac)}
.fe-dp-note textarea,.fe-dp-end textarea,.fe-dv-rail-note textarea{width:100%;box-sizing:border-box}
.fe-dp-end{display:flex;flex-direction:column;gap:var(--sp-3);padding:var(--sp-6)}
#fe-dp.flagged-only .fe-dp-card:not([data-flag]),#fe-dp.flagged-only .fe-dp-grp:not(:has(.fe-dp-card[data-flag])){display:none}
/* Parts that start hidden and are shown by clearing their hidden attribute. */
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
@container dlg (max-width:420px){
  .fe-dlg-tabs{justify-content:space-between;gap:0;padding:var(--sp-2) var(--sp-2);overflow:hidden}
  /* The icons share the width equally, so a ninth tab still fits a narrow sidebar. */
  .fe-dlg-tab{flex:1 1 0;min-width:0;padding:var(--sp-2) 0;justify-content:center}
  .fe-dlg-tab b,.fe-dlg-tab i{display:none}
}
@container dlg (max-width:720px){
  .fe-dlg-box{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr)}
  .fe-dlg-tabs{grid-row:2;flex-direction:row}
  .fe-dlg-tab{flex:none}
  .fe-dlg-tab i{display:none}
  .fe-dlg-pane{grid-column:1;grid-row:3;margin:0 var(--sp-4) var(--sp-4)}
  /* Settings rows stack: the label, then the control the full width. Written
     one step more specific than the wide rules in styles-ui.ts, which come later. */
  .fe-set-card .fe-set{flex-direction:column;align-items:stretch;gap:var(--sp-4)}
  .fe-set > .fe-set-c{max-width:none;justify-content:flex-start}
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
`;var wr=`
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
.chip > span{min-width:0;overflow:hidden;text-overflow:ellipsis}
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
.fe-rp-sw{display:grid;grid-template-columns:repeat(8,1fr);gap:var(--sp-3);align-items:center}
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
.fe-ai-models{display:flex;flex-direction:column;padding:var(--sp-3)}
.fe-ai-m{display:flex;align-items:center;gap:var(--sp-4);min-height:38px;padding:0 var(--sp-4);border-radius:9px}
.fe-ai-m:hover{background:var(--hover)}
.fe-ai-m svg{flex:none;width:15px;height:15px;color:var(--mt)}
.fe-ai-m b{font-size:var(--row-fs);font-weight:550;color:var(--tx)}
.fe-ai-m-id{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:var(--fs-sm) var(--mono);color:var(--dm)}
.fe-ai-where{padding:var(--sp-1) var(--sp-4);border-radius:10px;font-size:var(--fs-sm);background:color-mix(in srgb,var(--nc-green) 16%,transparent);color:var(--nc-green)}
.fe-ai-where.cloud{background:color-mix(in srgb,var(--nc-blue) 16%,transparent);color:var(--nc-blue)}
.fe-ai-def{padding:var(--sp-1) var(--sp-4);border-radius:10px;font-size:var(--fs-sm);background:var(--on);color:var(--ac)}

/* The command palette. */
.fe-pal-wrap{position:fixed;inset:0;z-index:var(--z-tip);display:flex;justify-content:center;align-items:flex-start;padding-top:12vh;animation:fe-fade var(--t-fast) var(--ease);background:var(--veil)}
.fe-pal{max-height:min(560px,72vh);display:flex;flex-direction:column;overflow:hidden;background:var(--lit);border:0;border-radius:var(--r-sheet);box-shadow:var(--pop-sh);width:min(760px,calc(100vw - 32px));animation:fe-up var(--t-base) var(--ease)}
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
.fe-pal-tab.is-empty{opacity:.65}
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
`;var Sa=[["aurora","Aurora","95% 110% at 4% -12%","90% 115% at 98% -6%","120% 90% at 46% 118%"],["horizon","Horizon","95% 80% at 8% 114%","95% 80% at 94% 114%","150% 62% at 50% 122%"],["dawn","Dawn","85% 82% at 12% -16%","85% 82% at 90% -16%","160% 64% at 50% -22%"],["corner","Corner","78% 96% at 104% -10%","118% 140% at 104% -10%","70% 70% at -8% 112%"],["sweep","Sweep","84% 96% at -4% -8%","74% 74% at 52% 52%","84% 96% at 104% 108%"],["halo","Halo","46% 56% at 38% 36%","50% 60% at 74% 48%","90% 60% at 54% 112%"],["tide","Tide","62% 130% at -10% 46%","62% 130% at 110% 54%","90% 46% at 50% 118%"],["plain","Plain","0 0 at 0 0","0 0 at 0 0","0 0 at 0 0"]],yr=[["palette","Palette",0,0,0],["northern","Northern",165,300,250],["lagoon","Lagoon",190,240,215],["ice","Ice",215,262,235],["dusk","Dusk",275,330,250],["iris","Iris",255,300,280],["orchid","Orchid",335,290,310],["berry","Berry",355,305,330],["sunset","Sunset",35,345,310],["ember","Ember",42,15,350],["peach","Peach",20,45,330],["twilight","Twilight",268,20,300],["mint","Mint",172,205,155],["meadow","Meadow",145,180,160],["reef","Reef",25,200,230],["opal","Opal",180,345,265]],ni={pine:[190,230,165],teal:[170,235,200],forest:[175,200,150],matcha:[155,185,145],solar:[205,240,190],grove:[30,165,45],copper:[345,20,40],ember:[350,25,40],coral:[340,25,10],sand:[300,15,340],plum:[325,285,310]},kr=Sa.map(e=>e[0]),$r=yr.map(e=>e[0]),oi=[[1,0],[.74,18],[.44,36],[.18,54],[.05,70]],ka=(e,t)=>`--glow${e}:radial-gradient(var(--at${e}) in oklab,${oi.map(([a,r])=>`color-mix(in oklab,var(--g${e}) ${Math.round(t*a)}%,transparent) ${r}%`).join(",")},transparent 84%)`,Sr={dark:[[.5,.08],[.46,.095],[.42,.08]],light:[[.86,.075],[.85,.075],[.86,.065]]},ii=[-74,38,-8],_t=e=>Sr[e].map(([t,a],r)=>`--g${r+1}:oklch(from var(--ac) ${t} min(${a},c) calc(h + ${ii[r]}))`).join(";"),$a=e=>Sr[e].map(([t,a],r)=>`--g${r+1}:oklch(${t} ${a} var(--h${r+1}))`).join(";"),Mr=`
:root,#fe{${Sa[0].slice(2).map((e,t)=>`--at${t+1}:${e}`).join(";")}}
:root,#fe,#fe .fe-sky[data-glow="palette"]{${_t("dark")}}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky[data-glow="palette"]{${_t("light")}}
#fe[data-glow="palette"] .fe-sky[data-p]{${_t("dark")}}
#fe[data-theme="light"][data-glow="palette"] .fe-sky[data-p]{${_t("light")}}
${Sa.map(([e,,...t])=>`:is(#fe,.fe-sky)[data-sky="${e}"]{${t.map((a,r)=>`--at${r+1}:${a}`).join(";")}}`).join(`
`)}
${yr.slice(1).map(([e,,...t])=>`:is(#fe,.fe-sky)[data-glow="${e}"]{${t.map((a,r)=>`--h${r+1}:${a}`).join(";")}}`).join(`
`)}
${Object.entries(ni).map(([e,t])=>["",'[data-theme="light"]'].map(a=>`#fe[data-palette="${e}"]${a}[data-glow="palette"],#fe[data-palette="${e}"]${a} .fe-sky[data-glow="palette"],#fe${a}[data-glow="palette"] .fe-sky.fe-sky[data-p="${e}"]{${t.map((r,n)=>`--h${n+1}:${r}`).join(";")};${$a(a?"light":"dark")}}`).join(`
`)).join(`
`)}
#fe[data-glow]:not([data-glow="palette"]),#fe .fe-sky[data-glow]:not([data-glow="palette"]){${$a("dark")}}
#fe[data-theme="light"][data-glow]:not([data-glow="palette"]),#fe[data-theme="light"] .fe-sky[data-glow]:not([data-glow="palette"]){${$a("light")}}
:root,#fe,#fe .fe-sky{${ka(1,62)};${ka(2,66)};${ka(3,52)};
  --ground:color-mix(in oklab,var(--bg) 90%,var(--g3))}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky{--ground:oklch(from var(--bg) max(l,.94) c h)}
`;var Er=Mr+`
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
/* The path is already on screen, so the button that copies it shows as a copy button. */
#fe-statusbar .bar-sep{display:none}
#fe-status-path bdi{display:block;width:14px;height:14px;margin:auto;overflow:hidden;background:currentColor;
  -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='13' height='13' x='9' y='9' rx='2'/%3E%3Cpath d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1'/%3E%3C/svg%3E") center/contain no-repeat}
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
  #fe-qlook.side{grid-column:4;grid-row:2;margin:var(--sp-4) var(--sp-4) var(--sp-4) 0}
  /* With the sidebar away the sheet keeps its margin, so its edge is still seen. */
  #fe:has(#fe-side:is([style*="display: none"],.peek)) :is(#fe-main,#fe-bar){margin-left:var(--sp-4)}
  #fe-edge{top:0}
  #fe-side.peek{--peek-top:var(--sp-4)}

  /* The path bar is a frame around the sheet: its buttons in the title row, its path in the foot. */
  #fe-bar{grid-column:3;grid-row:2;margin-bottom:var(--sp-4);z-index:2;pointer-events:none;display:grid;background:none;border:0;min-height:0;
    grid-template-columns:auto minmax(0,1fr) repeat(7,auto);grid-template-rows:var(--head-h) minmax(0,1fr) var(--foot-h);gap:0 var(--sp-2);padding:0 calc(var(--sp-4) + var(--gut)) 0 0}
  #fe-bar > *{pointer-events:auto}
  #fe-bar > .btn{grid-row:1;align-self:center}
  #fe-side-toggle{grid-column:1}
  #fe-phone-btn{grid-column:3}#fe-bug-btn{grid-column:4}#fe-term-btn{grid-column:5}#fe-bm-btn{grid-column:6}
  #fe-theme-btn{grid-column:7}#fe-help-btn{grid-column:8}#fe-settings-btn{grid-column:9}
  #fe-bc,#fe-bc-edit{grid-column:1 / -1;grid-row:3;width:58%;align-self:center;height:var(--ctl-md);padding-left:var(--sp-2)}
  #fe-tabbar{padding-left:var(--ctl-md);padding-right:calc(7 * (var(--ctl-md) + var(--sp-2)) + var(--gut) + var(--sp-4))}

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
  #fe-density-wrap{order:3;margin-left:var(--sp-4)}
  #fe-count{order:4;flex:1;text-align:center;min-width:0;overflow:hidden;text-overflow:ellipsis}
  #fe-count[data-twice]{display:block;visibility:hidden}
  #fe-sg-btn{order:5}#fe-filter-btn{order:6}#fe-deep-btn{order:7}#fe-hidden-btn{order:8}
  .fe-tb-box{order:9;flex:0 1 200px;min-width:110px;margin-left:var(--sp-4)}
}
/* File bar: Edit leads, then how it reads, then what to do with it, then finding your way in it. With this much room
   the folder bar shows its size slider too. */
@container fe-main (min-width:860px){
  #fe-density-wrap{display:flex}
  #fe-fp-edit{order:1}
  #fe-fp-raw{order:2;margin-left:var(--sp-4)}
  #fe-fp-column,#fe-fp-tabs{order:3}#fe-fp-bar #fe-fp-wrap{order:4}
  #fe-fp-bar > .btn:is(#fe-fp-keep){order:5}
  #fe-fp-copy{order:6}#fe-fp-export{order:7}
  #fe-fp-meta{order:8;margin:0 var(--sp-4) 0 auto}
  #fe-ff{order:9}#fe-fp-bar .fe-fp-panes{order:10}
}
/* A phone-wide page: the file's buttons take one line as icons, Find the next. */
@container fe-main (max-width:480px){
  #fe-fp-bar{gap:var(--sp-2) 0;justify-content:space-between}
  #fe-fp-bar > .btn{width:32px;padding:0;gap:0;font-size:0}
  #fe-fp-bar > .btn > span{display:none}
  #fe-fp-bar > .btn svg{width:15px;height:15px}
  #fe-fp-meta{margin-right:0}
  #fe-ff{order:2;flex:1 1 100%}
  #fe-ff-q{flex:1}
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
`;function g(e){return String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Ma="file://",Tr=()=>Ma;var zr=e=>e.startsWith(Ma+"/");function Cr(e){return Ma+e.split("/").map(encodeURIComponent).join("/")}var si=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1});function We(e,t=new Date){let a=new Date(typeof e=="string"?Date.parse(e):e);if(isNaN(a.getTime()))return"";let r=si.format(a),n=s=>new Date(s.getFullYear(),s.getMonth(),s.getDate()).getTime(),i=Math.round((n(t)-n(a))/864e5);return i===0?`Today ${r}`:i===1?`Yesterday ${r}`:i>1&&i<7?`${li.format(a)} ${r}`:a.getFullYear()===t.getFullYear()?`${Lr.format(a)} ${r}`:`${Lr.format(a)} ${a.getFullYear()}`}var li=new Intl.DateTimeFormat("en-US",{weekday:"short"}),Lr=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}),Ar=e=>/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/.test(e.trim()),Zl={short:new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}),full:new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",year:"numeric"})};function it(e){return navigator.clipboard.writeText(e).then(()=>!0).catch(()=>{try{let t=document.createElement("textarea");t.value=e,document.body.appendChild(t),t.select();let a=document.execCommand("copy");return t.remove(),a}catch{return!1}})}function di(e,t=10){let a=Array.from(e);return a.length<=t+6?{head:e,tail:""}:{head:a.slice(0,a.length-t).join(""),tail:a.slice(a.length-t).join("")}}function Ea(e){let{head:t,tail:a}=di(e);return`<span class="fe-mid"><span class="fe-mid-h">${g(t)}</span>${a?`<span class="fe-mid-t">${g(a)}</span>`:""}</span>`}var ci=()=>typeof matchMedia!="function"||matchMedia("(prefers-reduced-motion: reduce)").matches;var pi=2500;function Hr(e){let t=document.getElementById("fe");if(!(!t||ci()||!e.showPopover||"booting"in t.dataset||document.documentElement.classList.contains("bfb-web")))try{gi(e,t)}catch{document.querySelectorAll(".fe-leaving").forEach(a=>a.remove())}}var Ft=null;function fi(){return Ft||(Ft=new CSSStyleSheet,Ft.replaceSync([...document.head.querySelectorAll("style")].map(e=>e.textContent??"").join(`
`)+"*,*::before,*::after{animation:none!important;transition:none!important}#fe{display:contents!important}")),Ft}function gi(e,t){let a=e.getBoundingClientRect();if(!a.width||!a.height)return;let r=[],n=v=>{if(r.length>=pi||/^(IFRAME|EMBED|CANVAS|VIDEO|AUDIO)$/.test(v.tagName))return null;let L=v.cloneNode(!1);if(r.push([v,L]),v.checkVisibility())for(let H of v.childNodes){let d=H.nodeType===1?n(H):H.cloneNode();if(!d)return null;L.append(d)}return L},i=n(e);if(!i)return;i.removeAttribute("popover"),Object.assign(i.style,{position:"fixed",inset:"auto",left:a.left+"px",top:a.top+"px",width:a.width+"px",height:a.height+"px",maxWidth:"none",maxHeight:"none",margin:"0"});let s=document.createElement("div");s.className="fe-leaving",s.inert=!0,s.setAttribute("aria-hidden","true"),s.setAttribute("popover","manual");let c=s.attachShadow({mode:"open"});c.adoptedStyleSheets=[fi()];let m=t.cloneNode(!1);m.append(i),c.append(m),t.append(s),s.showPopover();for(let[v,L]of r)v.scrollTop&&(L.scrollTop=v.scrollTop),(v instanceof HTMLTextAreaElement||v instanceof HTMLInputElement&&v.type!=="file")&&(L.value=v.value,L.checked=v.checked);let b=()=>s.remove(),k=i.querySelector(".fe-dlg-box,.panel,.fe-pal"),x=getComputedStyle(e).getPropertyValue("--rise").trim()||"0px";(k??i).animate([{transform:"none"},{transform:k?"translateY(8px) scale(.985)":`translateY(${x}) scale(.97)`}],{duration:140,easing:"ease-in",fill:"forwards"}),i.animate([{opacity:1},{opacity:0}],{duration:140,easing:"ease-out",fill:"forwards"}).finished.then(b,b)}var st={popover:{esc:!0,outside:!0,anchor:!0,scroll:!0,blur:!0},hovercard:{esc:!0,scroll:!0},transient:{},command:{esc:!0,outside:!0},dialog:{esc:!0},float:{esc:!0}},Or={command:!0,dialog:!0,float:!0},ke=[],La=typeof HTMLElement<"u"&&typeof HTMLElement.prototype.showPopover=="function",qr=!1,Je=null,Pr=null,jr=0,hi='button:not([disabled]),[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';function Ce(e,t){if(bi(),t.anchor&&Je===t.anchor)return Je=null,{el:e,kind:t.kind,open:!1,close(){},place(){}};ke.find(b=>b.el===e)?.close("replaced"),t.group&&ke.filter(b=>b.opts.group===t.group).forEach(b=>b.close("replaced"));let r=document.getElementById("fe")??document.body,n=!e.isConnected;n&&r.appendChild(e),e.dataset.layer=t.kind,t.role&&e.setAttribute("role",t.role),t.label&&e.setAttribute("aria-label",t.label),Or[t.kind]&&e.setAttribute("aria-modal","true"),La&&(e.setAttribute("popover","manual"),e.showPopover());let i=t.anchor??null;i?.setAttribute("aria-expanded","true"),i&&e.id&&i.setAttribute("aria-controls",e.id);let s=!0,c={el:e,kind:t.kind,opts:t,returnTo:document.activeElement,at:null,seq:0,get open(){return s},place:()=>Dr(e,t),close(b="api"){if(!s)return;s=!1,b!=="replaced"&&b!=="scroll"&&!(t.kind==="popover"&&t.place==="none")&&Hr(e);let k=ke.indexOf(c);k>=0&&ke.splice(k,1),i?.setAttribute("aria-expanded","false");let x=e.contains(document.activeElement);if(La&&e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),delete e.dataset.layer,delete e.dataset.sheet,n&&e.remove(),(x||document.activeElement===document.body)&&c.returnTo!==document.body){let v=i??c.returnTo;v?.isConnected&&v.focus({preventScroll:!0})}t.onClose?.(b)}};ke.push(c),c.seq=++jr,Dr(e,t),c.at=(i??t.origin)?.getBoundingClientRect()??null;let m=t.focus??(Or[t.kind]?"first":"none");return m==="first"?e.querySelector(hi)?.focus({preventScroll:!0}):m instanceof HTMLElement&&m.focus({preventScroll:!0}),c}function Bt(e){if(La){if(e.matches(":popover-open")){let t=Number(e.dataset.raised);if(!ke.some(a=>a.seq>t)||e.contains(document.activeElement))return}e.dataset.raised=String(jr),e.hasAttribute("popover")||e.setAttribute("popover","manual"),e.matches(":popover-open")&&e.hidePopover(),e.showPopover(),e.offsetWidth}}var mi=()=>!1;function Nr(){return ke.some(e=>st[e.kind].esc)}var ui=["position","margin","inset","left","top","max-height","overflow-y","--from","--rise"];function Dr(e,t){let a=mi(e);if(a&&!("sheet"in e.dataset)&&ui.forEach(L=>e.style.removeProperty(L)),e.toggleAttribute("data-sheet",a),a)return;let r=t.place??(t.point?"point":t.anchor?"below":"none");if(r==="none"||t.anchor&&!t.anchor.isConnected)return;e.style.position="fixed",e.style.margin="0",e.style.inset="auto";let n=t.offset??4,i=8;e.style.maxHeight="",e.offsetHeight>innerHeight-i*2&&(e.style.maxHeight=`${innerHeight-i*2}px`,e.style.overflowY="auto");let s=e.offsetWidth,c=e.offsetHeight,m,b,k=!1,x;if(r==="point"&&t.point)m=x=t.point.x,b=t.point.y;else{let L=(t.anchor??e).getBoundingClientRect();if(x=r==="right"?L.right:(L.left+L.right)/2,r==="right")m=L.right+n,b=L.top;else{m=t.align==="end"?L.right-s:L.left;let H=L.bottom+n,d=L.top-n-c;b=r==="above"?d>=i?d:H:H+c<=innerHeight-i||d<i?H:d,k=b===d}}let v=Math.max(i,Math.min(m,innerWidth-s-i));e.style.left=`${v}px`,e.style.top=`${Math.max(i,Math.min(b,innerHeight-c-i))}px`,e.style.setProperty("--from",`${Math.round(Math.max(0,Math.min(x-v,s)))}px ${k?"100%":"0"}`),e.style.setProperty("--rise",k?"6px":"-6px")}var vi=[];function bi(){qr||(qr=!0,document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;ke.filter(a=>a.kind==="hovercard").forEach(a=>a.close("esc"));let t=[...ke].reverse().find(a=>st[a.kind].esc&&!a.opts.keepOnEsc?.());t&&(e.preventDefault(),e.stopPropagation(),t.close("esc"))},!0),document.addEventListener("pointerdown",e=>{Pr=e.target;let t=e.target,a=ke[ke.length-1];if(!a){vi.forEach(n=>{n.isOpen()&&!n.el.contains(t)&&n.close()});return}if(a.el.contains(t))return;let r=a.opts.anchor;if(r?.contains(t)){st[a.kind].anchor&&(a.close("anchor"),Je=r);return}Je=null,st[a.kind].outside&&a.close("outside")},!0),document.addEventListener("click",e=>{Je&&setTimeout(()=>{Je=null});let t=ke[ke.length-1],a=t?.opts.backdrop;a&&e.target===a&&Pr===a&&t.close("outside")},!0),document.addEventListener("keydown",()=>{Je=null},!0),document.addEventListener("scroll",e=>{let t=e.target;for(let a of[...ke]){if(!st[a.kind].scroll||a.el.contains(t))continue;let r=a.opts.anchor??a.opts.origin;if(r&&a.at){let n=r.getBoundingClientRect();if(Math.abs(n.top-a.at.top)<2&&Math.abs(n.left-a.at.left)<2)continue}a.close("scroll")}},!0),document.addEventListener("focusin",e=>{let t=e.target;for(let a of[...ke])st[a.kind].blur&&!a.el.contains(t)&&!a.opts.anchor?.contains(t)&&a.close("blur")}))}function Wt(e,t,a="Cancel"){return new Promise(r=>{let n=document.createElement("div");n.className="fe-dlg fe-yesno",n.innerHTML=`<div class="fe-dlg-bg scrim"></div>
      <div class="panel fe-yesno-box" role="alertdialog" aria-label="${g(e)}" tabindex="-1">
        <p>${g(e)}</p>
        <div class="fe-yesno-acts">
          <button type="button" class="btn" data-a="no">${g(a)}</button>
          <button type="button" class="btn" data-variant="solid" data-tone="danger" data-a="yes">${g(t)}</button>
        </div>
      </div>`,(document.getElementById("fe")??document.body).append(n);let i=!1,s=Ce(n,{kind:"dialog",place:"none",backdrop:n.querySelector(".fe-dlg-bg"),focus:n.querySelector('[data-a="no"]'),onClose:()=>{n.remove(),r(i)}});n.addEventListener("click",c=>{let m=c.target.closest("[data-a]")?.dataset.a;m&&(i=m==="yes",s.close("pick"))})})}var wt=(e,t=14)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,O=e=>wt(e),_r='<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/><path d="M20 3v4M22 5h-4"/>',Rr='<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',Ir='<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',Fr='<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',y={appearance:O('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),preview:O('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>'),files:O(Fr),exclusions:O('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M9 12h6"/>'),notes:O('<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>'),tab:O('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M12 13v5M9.5 15.5h5"/>'),phone:O('<rect width="12" height="20" x="6" y="2" rx="2.5"/><path d="M11 18h2"/>'),terminal:O('<path d="m7 11 2-2-2-2M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2"/>'),power:O('<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'),data:O('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>'),ai:O(_r),keyboard:O('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>'),reset:O(Ir),add:O('<path d="M5 12h14M12 5v14"/>'),export:O('<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>'),import:O('<path d="M12 3v12M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/>'),warm:O('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),unload:O('<path d="M2 12h20M12 2v20m-8.5-15L20.5 17M20.5 7 3.5 17M9 4l3 2 3-2M9 20l3-2 3 2"/>'),close:O('<path d="M18 6 6 18M6 6l12 12"/>'),more:O('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),fmtBold:O('<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>'),fmtItalic:O('<path d="M19 4h-9M14 20H5M15 4 9 20"/>'),bug:O('<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>'),chevronDown:O('<path d="m6 9 6 6 6-6"/>'),fmtCode:O('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),fmtStrike:O('<path d="M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"/>'),fmtHeading:O('<path d="M6 12h12M6 20V4M18 20V4"/>'),fmtQuote:O('<path d="M17 6H3M21 12H8M21 18H8M3 12v6"/>'),fmtOlist:O('<path d="M10 12h11M10 18h11M10 6h11M4 10h2M4 6h1v4M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>'),list:O('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),task:O('<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>'),docTabs:O('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 3v6M15 3v6"/>'),table:O('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/>'),image:O('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>'),refresh:O('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),versions:O(Ir+'<path d="M12 7v5l4 2"/>'),external:O('<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),pin:O('<path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>'),tag:O('<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor"/>'),palette:O('<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/><circle cx="13.5" cy="6.5" r="1" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor"/>'),zoomIn:O('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>'),zoomOut:O('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M8 11h6"/>'),actualSize:O('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m7.5 9 1.5-1v8M15 9l1.5-1v8M12 10.5v.01M12 14.5v.01"/>'),rotate:O('<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'),flip:O('<path d="m3 7 5 5-5 5zM21 7l-5 5 5 5zM12 2v2M12 8v2M12 14v2M12 20v2"/>'),fit:O('<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'),size:O('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),rename:O('<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>'),trash:O('<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>'),prev:O('<path d="m15 18-6-6 6-6"/>'),next:O('<path d="m9 18 6-6-6-6"/>'),folderOpen:O('<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>'),copy:O(Rr),attach:O('<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'),opinion:O('<path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><path d="M8 2v2M16 2v2"/>'),quote:O('<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>'),check:O('<path d="M20 6 9 17l-5-5"/>'),eye:O('<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>'),lock:O('<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),clock:O('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),send:O('<path d="M12 19V5M5 12l7-7 7 7"/>'),plane:O('<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.63l-19 6.5a.5.5 0 0 0-.02.93l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>'),file:O('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>'),split:O('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>'),pickText:O('<path d="M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M21 19a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1M14 3h1M14 21h1M3 9v1M21 9v1M3 14v1M21 14v1M7 8h8M7 12h10M7 16h6"/>'),comment:O('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),contents:O('<path d="M15 12H3M17 18H3M21 6H3"/>'),info:O('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),circle:O('<circle cx="12" cy="12" r="9"/>'),dashboard:O('<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>'),archive:O('<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>'),expand:O('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),circleDashed:O('<path d="M10.1 2.18a9.93 9.93 0 0 1 3.8 0M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7M21.82 10.1a9.93 9.93 0 0 1 0 3.8M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69M13.9 21.82a9.94 9.94 0 0 1-3.8 0M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7M2.18 13.9a9.93 9.93 0 0 1 0-3.8M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69"/>'),circleCheck:O('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),at:O('<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>'),stack:O('<path d="m12.83 2.18 8.58 3.9a1 1 0 0 1 0 1.83l-8.58 3.9a2 2 0 0 1-1.66 0L2.6 7.91a1 1 0 0 1 0-1.83l8.58-3.9a2 2 0 0 1 1.66 0z"/><path d="m22 12.5-9.17 4.16a2 2 0 0 1-1.66 0L2 12.5"/>'),link:O('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),bot:O('<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>'),copyImage:O(Rr)},Br={home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',docs:Fr,recent:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',ask:_r,desk:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',down:'<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',pics:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',apps:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',root:'<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM6 16h.01M10 16h.01"/>',scrnsh:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="m8 12 3 3 5-6"/>',bm:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',tabset:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65M22 12.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'};var yt={column:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><rect x="1.5" y="1.5" width="10" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4 1.5v10M9 1.5v10" stroke="currentColor" stroke-width="1.1"/></svg>',edit:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M8.5 2.5l2 2L4.5 10.5H2.5v-2z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',wrap:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M1.5 3.5h10M1.5 6.5h8a2 2 0 0 1 0 4H7m1.5-1.5L7 10.5 8.5 12M1.5 9.5h3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',raw:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M4.5 3 1.5 6.5 4.5 10M8.5 3l3 3.5-3 3.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',copyPage:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2 9H1.5V2a.5.5 0 0 1 .5-.5h7V2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',find:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><circle cx="5.5" cy="5.5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8.4 8.4 11.5 11.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',prev:'<svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M2.5 7 5.5 4l3 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',next:'<svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M2.5 4l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',eye:'<svg width="12" height="12" viewBox="0 0 13 13"><path d="M1 6.5C2.5 3 4.8 1.5 6.5 1.5S10.5 3 12 6.5C10.5 10 8.2 11.5 6.5 11.5S2.5 10 1 6.5z" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="6.5" cy="6.5" r="2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',copySmall:'<svg width="11" height="12" viewBox="0 0 11 12"><rect x="3" y="3" width="7" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M1 1h6v1" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',lines:'<svg width="11" height="11" viewBox="0 0 11 11"><path d="M2 3h7M2 6h7M2 9h4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',filter:'<svg width="14" height="14" viewBox="0 0 14 14"><path d="M1.5 2h11l-4.2 5v4.5l-2.6-1.3V7z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',dock:'<svg width="13" height="13" viewBox="0 0 13 13"><rect x="1" y="1.5" width="11" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 1.5v10" stroke="currentColor" stroke-width="1.3"/></svg>',search:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'};var xi=3e3,Ta=new WeakMap;function Wr(e,t){let a=e.querySelector("svg");if(!a)return;let r=document.createElement("template");r.innerHTML=t.trim();let n=r.content.firstElementChild;if(n){for(let i of["width","height","class"]){let s=a.getAttribute(i);s!==null&&n.setAttribute(i,s)}n.setAttribute("aria-hidden","true"),a.replaceWith(n)}}function kt(e){if(!e)return;let t=Ta.get(e);t||(t={icon:e.querySelector("svg")?.outerHTML??"",timer:0},Ta.set(e,t),t.icon&&Wr(e,y.check)),clearTimeout(t.timer),e.dataset.done="";let a=t;a.timer=window.setTimeout(()=>{delete e.dataset.done,a.icon&&Wr(e,a.icon),Ta.delete(e)},xi)}async function Kr(e,t){let a=await it(t);return a&&kt(e),a}var $t='<svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';function Vr(e){return/^#[0-9a-fA-F]{3,8}$/.test(e)||/^[a-zA-Z]{1,20}$/.test(e)?e:"#6e7681"}var be={...Object.fromEntries(Object.entries(Br).map(([e,t])=>[e,wt(t)])),drag:'<svg width="10" height="14" viewBox="0 0 10 14"><circle cx="3" cy="3" r="1.2" fill="currentColor"/><circle cx="3" cy="7" r="1.2" fill="currentColor"/><circle cx="3" cy="11" r="1.2" fill="currentColor"/><circle cx="7" cy="3" r="1.2" fill="currentColor"/><circle cx="7" cy="7" r="1.2" fill="currentColor"/><circle cx="7" cy="11" r="1.2" fill="currentColor"/></svg>'};var Gr='<span class="fe-col-rz rz" data-axis="x" title="Drag to resize \xB7 double-click to reset"></span>';var wi={unavailable:"The notes host did not answer. If it is new, run native/install.sh, then reload.",notes_missing:"That file is not there any more; it may have been moved or deleted.",notes_conflict:"The file changed on disk since it was opened. Reload it, then try again.",notes_bad_reply:"The notes host and this page are different versions. Reload the extension and this page.",phone_folder:"Allow this folder on the Mac first: Settings, Editing.","read-failed":"The file could not be read.","write-failed":"The change could not be saved.","match-timeout":"The search took too long. Narrow it and try again."},yi=e=>e&&typeof e=="object"&&typeof e.code=="string"?e.code:"",ki=e=>e instanceof Error?e.message:typeof e=="string"?e:e?.message??"";function _e(e,t=""){let a=wi[yi(e)];if(a)return a;let r=ki(e).trim(),n=t?`${t} failed`:"That did not work";return r?`${n}: ${r}`:`${n}.`}var Ur=`<button type="button" class="btn fe-blk-x" data-icon data-size="sm" title="Save as a picture (SVG or PNG)" aria-label="Save as a picture">${y.image}</button>`;var Q=e=>e.split(" ");function $i(e){let t=new Map;for(let r of e.kw)t.set(r,"tok-kw");let a=e.kwCats;if(a){for(let r of a.ctrl??[])t.set(r,"tok-kw-ctrl");for(let r of a.type??[])t.set(r,"tok-type");for(let r of a.builtin??[])t.set(r,"tok-builtin");for(let r of a.lit??[])t.set(r,"tok-lit")}return t}var Si="if then elif else fi for while until do done case esac in function select local export readonly declare unset return exit break continue shift eval exec source alias trap set echo printf read cd test true false",Yr="const let var function return if else for while do switch case break continue new class extends super this typeof instanceof in of import export from default async await yield try catch finally throw delete void null undefined true false interface type enum implements private public protected readonly static namespace declare as is keyof never unknown any string number boolean object symbol",Mi="def class return if elif else for while break continue pass import from as with lambda try except finally raise yield global nonlocal assert del in is not and or None True False async await match self",Ei="select from where insert into update delete join left right inner outer full cross on using group by order having limit offset create table drop alter add column index view as and or not null primary key foreign references distinct union all values set default check constraint unique case when then else end exists between like ilike in is with returning interval asc desc cascade if replace begin commit rollback grant",Li="func package import return if else for range switch case break continue defer go chan select map struct interface type var const nil true false make new len cap append",Ti="fn let mut pub use mod struct enum impl trait return if else for while loop match break continue ref self Self crate super move async await dyn where unsafe true false Some None Ok Err",zi="query mutation subscription fragment on type interface union enum input scalar directive schema implements extend true false null",Ci="syntax package import message enum service rpc returns option repeated optional required oneof map reserved public weak true false",Jr={ctrl:Q("return if else for while do switch case break continue new throw try catch finally yield await delete in of"),type:Q("interface type enum implements string number boolean object symbol any unknown never void keyof readonly as is namespace"),builtin:Q("this super console"),lit:Q("true false null undefined")},Ai={ctrl:Q("return if elif else for while break continue pass raise yield try except finally with assert del in is not and or match async await"),builtin:Q("self print len range"),lit:Q("None True False")},Hi={ctrl:Q("return if else for range switch case break continue defer go select"),type:Q("chan map struct interface type"),builtin:Q("make new len cap append"),lit:Q("nil true false")},Oi={ctrl:Q("return if else for while loop match break continue move async await unsafe where"),type:Q("struct enum impl trait mod dyn"),lit:Q("true false Some None Ok Err self Self")},qi={ctrl:Q("select from where insert into update delete join on group by order having limit union with returning case when then else end"),type:Q("table view index text varchar char int integer bigint smallint serial bigserial boolean bool numeric decimal real float double precision date time timestamp timestamptz interval json jsonb uuid bytea"),builtin:Q("count sum avg min max coalesce now array_agg jsonb_build_object"),lit:Q("null true false")},Pi={shell:{line:["#"],strings:['"',"'"],vars:!0,kw:Si.split(" "),kwCats:{ctrl:Q("if then elif else fi for while until do done case esac return exit break continue"),builtin:Q("echo printf read cd test eval exec source"),lit:Q("true false")}},js:{line:["//"],block:["/*","*/"],strings:['"',"'","`"],tickML:!0,deco:!0,regexLiterals:!0,namedTypes:!0,kw:Yr.split(" "),kwCats:Jr},py:{line:["#"],strings:[],deco:!0,kw:Mi.split(" "),kwCats:Ai,strRules:['[rbfuRBFU]{0,2}"""[\\s\\S]*?"""',"[rbfuRBFU]{0,2}'''[\\s\\S]*?'''",'[rbfuRBFU]{0,2}"(?:\\\\.|[^"\\\\\\n])*"',"[rbfuRBFU]{0,2}'(?:\\\\.|[^'\\\\\\n])*'"]},go:{line:["//"],block:["/*","*/"],strings:['"',"`"],tickML:!0,namedTypes:!0,kw:Li.split(" "),kwCats:Hi},rs:{line:["//"],block:["/*","*/"],strings:[],namedTypes:!0,kw:Ti.split(" "),kwCats:Oi,strRules:['r#+"[\\s\\S]*?"#+','r"[^"\\n]*"','b?"(?:\\\\.|[^"\\\\\\n])*"']},sql:{line:["--"],block:["/*","*/"],strings:["'",'"'],caseless:!0,kw:Ei.split(" "),kwCats:qi,special:[{kind:"var",pattern:"(?<!:):[A-Za-z_]\\w*|\\$\\d+"}]},json:{strings:['"'],kw:[],kwCats:{lit:Q("true false null")},special:[{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},http:{line:["#"],strings:['"'],kw:Q("GET POST PUT PATCH DELETE HEAD OPTIONS HTTP"),kwCats:{lit:Q("true false null")},special:[{kind:"key",pattern:"^[A-Za-z][\\w-]*(?=:[ \\t])"},{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},md:{strings:[],kw:[],prose:!0,special:[{kind:"cmt",pattern:"<!--[\\s\\S]*?(?:-->|$)"},{kind:"meta",pattern:"^[ \\t]*(?:```|~~~)[^\\n]*"},{kind:"section",pattern:"^#{1,6}[ \\t][^\\n]*"},{kind:"cmt",pattern:"^>[^\\n]*"},{kind:"tag",pattern:"^[ \\t]*(?:[-*+]|\\d+[.)])(?=[ \\t])"},{kind:"str",pattern:"`[^`\\n]+`"},{kind:"key",pattern:"!?\\[[^\\]\\n]*\\]\\([^)\\n]*\\)"},{kind:"deco",pattern:"\\*\\*[^*\\n]+\\*\\*|__[^_\\n]+__"},{kind:"meta",pattern:"^[ \\t]*\\|?(?:[ \\t]*:?-{3,}:?[ \\t]*\\|)+[^\\n]*"}]},cfg:{line:["#",";"],strings:['"',"'"],vars:!0,kw:[]},cstyle:{line:["//"],block:["/*","*/"],strings:['"',"'"],deco:!0,namedTypes:!0,kw:Yr.split(" "),kwCats:Jr},css:{block:["/*","*/"],strings:['"',"'"],deco:!0,kw:[],kwCats:{lit:Q("none auto inherit initial unset transparent important")},special:[{kind:"tag",pattern:"(?<=^[ \\t]*)(?![@/*])[^\\s{};:][^{};\\n]*(?=[ \\t]*\\{)|(?<=^[ \\t]*):[^{};\\n]*(?=[ \\t]*\\{)"},{kind:"key",pattern:"(?<=^[ \\t]*|[{;][ \\t]*)-{0,2}[A-Za-z][\\w-]*(?=[ \\t]*:)"},{kind:"num",pattern:"#[0-9a-fA-F]{3,8}\\b|-?(?:\\d*\\.)?\\d+(?:px|em|rem|vh|vw|vmin|vmax|ch|ex|fr|deg|ms|s|%)?(?![\\w-])"}]},jsonc:{line:["//"],block:["/*","*/"],strings:['"'],kw:[],kwCats:{lit:Q("true false null")}},graphql:{line:["#"],strings:['"'],kw:Q(zi),kwCats:{ctrl:Q("query mutation subscription fragment on"),type:Q("type interface union enum input scalar"),lit:Q("true false null")}},proto:{line:["//"],block:["/*","*/"],strings:['"'],kw:Q(Ci),namedTypes:!0,kwCats:{ctrl:Q("import rpc returns"),type:Q("message enum service oneof map"),lit:Q("true false")}},html:{block:["<!--","-->"],strings:[],kw:[],special:[{kind:"tag",pattern:"<\\/?[A-Za-z][^>]*>"}]},yaml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:Q("true false null yes no True False Null")},special:[{kind:"meta",pattern:"^(?:---|\\.\\.\\.)[ \\t]*$"},{kind:"key",pattern:"(?<=^[ \\t]*(?:-[ \\t]+)?)[A-Za-z_][\\w.-]*(?=[ \\t]*:(?:[ \\t]|$))"},{kind:"deco",pattern:"(?<=[:\\s-][ \\t]*)[&*][A-Za-z_][\\w-]*"},{kind:"str",pattern:`(?<=:[ \\t]+|^[ \\t]*-[ \\t]+)(?!['"#&*|>\\[{]|(?:true|false|null|yes|no|True|False|Null|~|[-+]?\\d[\\d_.]*)[ \\t]*(?:#|$))[^\\n#]*[^\\s#]`}]},toml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:Q("true false")},special:[{kind:"section",pattern:"^\\[[^\\]\\n]+\\]"},{kind:"key",pattern:"^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*=)"}]},diff:{strings:[],kw:[],special:[{kind:"meta",pattern:"^(?:@@|diff |index |\\+\\+\\+ |--- )[^\\n]*"},{kind:"add",pattern:"^\\+[^\\n]*"},{kind:"del",pattern:"^-[^\\n]*"}]},dockerfile:{line:["#"],strings:['"',"'"],vars:!0,kw:Q("FROM RUN CMD COPY ADD WORKDIR ENV ARG EXPOSE USER ENTRYPOINT VOLUME LABEL HEALTHCHECK SHELL STOPSIGNAL ONBUILD")},makefile:{line:["#"],strings:['"',"'"],vars:!0,kw:Q("include define endef ifeq ifneq ifdef ifndef else endif export override private"),special:[{kind:"key",pattern:"^[A-Za-z0-9_./%-]+(?=[ \\t]*:)"}]},plain:{strings:[],kw:[]}},Di={sh:"shell",bash:"shell",zsh:"shell",fish:"shell",js:"js",mjs:"js",cjs:"js",ts:"js",tsx:"js",jsx:"js",mts:"js",cts:"js",vue:"js",svelte:"js",py:"py",pyi:"py",rb:"py",go:"go",rs:"rs",java:"cstyle",kt:"cstyle",swift:"cstyle",c:"cstyle",cpp:"cstyle",h:"cstyle",cs:"cstyle",php:"cstyle",css:"css",scss:"css",less:"css",ini:"cfg",conf:"cfg",env:"cfg",gitignore:"cfg",sql:"sql",diff:"diff",patch:"diff",dockerfile:"dockerfile",containerfile:"dockerfile",makefile:"makefile",jsonc:"jsonc",graphql:"graphql",gql:"graphql",proto:"proto",html:"html",htm:"html",xml:"html",yaml:"yaml",yml:"yaml",toml:"toml",json:"json",json5:"json",geojson:"json",http:"http",md:"md",mdx:"md",markdown:"md"},ji={javascript:"js",typescript:"ts",node:"js",python:"py",python3:"py",py3:"py",ruby:"rb",shell:"sh",shellscript:"sh",console:"sh",terminal:"sh",ps:"sh",golang:"go",rust:"rs",kotlin:"kt",csharp:"cs","c++":"cpp","c#":"cs",objc:"c",postgres:"sql",postgresql:"sql",psql:"sql",mysql:"sql",sqlite:"sql",plpgsql:"sql",https:"http",rest:"http",svg:"xml",docker:"dockerfile",make:"makefile",dotenv:"env",properties:"ini",cfg:"ini",patch:"diff"};function lt(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var Xr=e=>`\\$\\{(?:[^{}\`]|${e}|\\{(?:[^{}\`]|${e})*\\})*\\}`,Ni="`(?:\\\\[\\s\\S]|[^`\\\\])*`",Ri=`(?:\\\\[\\s\\S]|${Xr("`(?:\\\\[\\s\\S]|"+Xr(Ni)+"|[^`\\\\])*`")}|[^\`\\\\])*(?:\`|$)`;function Ii(e){let t=[];if(e.block&&t.push({kind:"cmt",pattern:`${lt(e.block[0])}[\\s\\S]*?(?:${lt(e.block[1])}|(?![\\s\\S]))`}),e.line?.length){let a=e.line.map(lt).join("|");t.push({kind:"cmt",pattern:`(?:${a})[^\\n]*`})}e.regexLiterals&&t.push({kind:"regex",pattern:String.raw`(?:(?<=^)|(?<=[=(,:;!&|?{}\n][ \t]{0,16})|(?<==>[ \t]{0,16})|(?<=\breturn[ \t]{1,16}))/(?![/*])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n\[])+/[dgimsuvy]*`}),t.push(...e.special??[]);for(let a of e.strRules??[])t.push({kind:"str",pattern:a});for(let a of e.strings??[]){let r=a==="`"&&e.tickML?Ri:`(?:\\\\.|[^${lt(a)}\\\\\\n])*(?:${lt(a)}|\\n|$)`;t.push({kind:"str",pattern:`${lt(a)}${r}`})}return e.vars&&t.push({kind:"var",pattern:"\\$\\{[^}\\n]*\\}?|\\$[\\w@#?!*-]+"}),e.deco&&t.push({kind:"deco",pattern:"@[A-Za-z_][\\w.]*"}),e.prose||t.push({kind:"num",pattern:"\\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\\d[\\d_]*(?:\\.\\d[\\d_]*)?(?:[eE][+-]?\\d+)?)\\b"}),t.push({kind:"word",pattern:"[A-Za-z_$][\\w$]*"}),t}function _i(e){let t=[],a=e.map((r,n)=>(t[n]=r.kind,`(?<g${n}>${r.pattern})`));return{re:new RegExp(a.join("|"),"gm"),kinds:t}}var Fi={cmt:"tok-cmt",str:"tok-str",var:"tok-var",num:"tok-num",deco:"tok-deco",regex:"tok-regex",tag:"tok-type",key:"tok-key",section:"tok-section",add:"tok-add",del:"tok-del",meta:"tok-cmt"};function Qr(e,t){let a=t.toLowerCase(),r=Di[ji[a]??a]??"plain",n=Pi[r];if(r==="plain")return g(e);if(r==="html"){let i=/(<(style|script)\b[^>]*>)([\s\S]*?)(<\/\2\s*>)/gi;if(i.test(e)){i.lastIndex=0;let s="",c=0;for(let m of e.matchAll(i))s+=Kt(e.slice(c,m.index)+m[1],n),s+=Qr(m[3],m[2].toLowerCase()==="style"?"css":"js"),s+=Kt(m[4],n),c=m.index+m[0].length;return s+Kt(e.slice(c),n)}}return Kt(e,n)}function Kt(e,t){let a=$i(t),{re:r,kinds:n}=_i(Ii(t)),i="",s=0,c;for(;(c=r.exec(e))!==null;){i+=g(e.slice(s,c.index)),s=c.index+c[0].length;let m=c.groups??{},b;for(let x=0;x<n.length;x++)if(m[`g${x}`]!==void 0){b=n[x];break}let k=g(c[0]);if(b==="word"){let x=e.slice(Math.max(0,c.index-32),c.index),v=/\b(?:function|def|func|fn)\s+$/.test(x),L=/^\s*\(/.test(e.slice(s,s+12)),H=t.namedTypes&&/^[A-Z]/.test(c[0])&&/(?:\bnew|\bextends|\bimplements|[:<,])\s*$/.test(x),d=a.get(t.caseless?c[0].toLowerCase():c[0])??(v||L?"tok-fn":H?"tok-type":void 0);i+=d?`<span class="${d}">${k}</span>`:k}else b?i+=`<span class="${Fi[b]}">${k}</span>`:i+=k;c[0].length===0&&r.lastIndex++}return i+=g(e.slice(s)),i}function Bi(e){let t=[],a=[],r="",n=/<span[^>]*>|<\/span>|\n|[^<\n]+|</g;for(let i of e.match(n)??[])i===`
`?(t.push(r+"</span>".repeat(a.length)),r=a.join("")):i.startsWith("<span")?(a.push(i),r+=i):(i==="</span>"&&a.pop(),r+=i);return t.push(r),t}function Wi(e){let t=Bi(e);return t.map((a,r)=>`<span class="fe-md-l">${a}${r<t.length-1?`
`:""}</span>`).join("")}function za(e){return/^\s*(javascript|data|vbscript):/i.test(e)}function en(e){let t=e.replace(/:\d+(?::\d+)?$/,"");return Cr(t)}var Fe="";var tn=e=>!!Fe&&(e===Fe||e.startsWith(Fe+"/")),an=e=>zr(e)?tn(decodeURIComponent(e.slice(Tr().length))):/^https?:/i.test(e);function Gt(e,t){if(tn(t))return en(t);if(!e||/^[a-z][a-z0-9+.-]*:/i.test(t)||t.startsWith("//")||t.startsWith("#"))return t;try{return new URL(t,e).href}catch{return t}}var rn=new Set(["div","span","p","br","hr","img","a","strong","em","b","i","u","s","code","pre","center","sub","sup","details","summary","kbd","picture","source","h1","h2","h3","h4","h5","h6","ul","ol","li","table","thead","tbody","tr","th","td","blockquote"]),Ki=new Set(["src","href","alt","title","width","height","align","colspan","rowspan","start"]),Vi=new Set(["open","reversed"]),nn=new Set(["br","hr","img","source"]);function on(e,t=""){let a=new DOMParser().parseFromString(e,"text/html"),r=n=>{if(n.nodeType===Node.TEXT_NODE)return g(n.textContent??"");if(n.nodeType!==Node.ELEMENT_NODE)return"";let i=n,s=i.tagName.toLowerCase(),c=Array.from(i.childNodes).map(r).join("");if(!rn.has(s))return c;let m="";for(let b of Array.from(i.attributes)){if(Vi.has(b.name)){m+=` ${b.name}`;continue}if(!Ki.has(b.name))continue;let k=b.value;if(b.name==="src"||b.name==="href"){if(za(k))continue;k=Gt(t,k)}m+=` ${b.name}="${g(k)}"`}return s==="a"&&an(Gt(t,i.getAttribute("href")??""))&&(m+=' target="_blank" rel="noopener"'),nn.has(s)?`<${s}${m}>`:`<${s}${m}>${c}</${s}>`};return Array.from(a.body.childNodes).map(r).join("")}function Mt(e,t="",a={}){let r=[],n="",i=0;for(let c=0;c<e.length;c++){if(e[c]==="`"){let H=c;for(;e[H]==="`";)H++;let d=H-c;i?i===d&&(i=0):i=d,n+=e.slice(c,H),c=H-1;continue}if(e[c]!=="<"||i||a.html===!1||!/^<\/?[a-z][\w-]*\b/i.test(e.slice(c))){n+=e[c];continue}let m=c+1,b="";for(;m<e.length;m++)if(b)e[m]===b&&(b="");else if(e[m]==='"'||e[m]==="'")b=e[m];else if(e[m]===">")break;if(m===e.length){n+=e[c];continue}let k=e.slice(c,m+1),x=k.match(/^<\/?([a-z][\w-]*)/i)[1].toLowerCase();if(!rn.has(x)){n+=k,c=m;continue}let v=on(k.startsWith("</")?`<${x}></${x}>`:`${k}${nn.has(x)?"":`</${x}>`}`,t),L=k.startsWith("</")?`</${x}>`:v.slice(0,v.indexOf(">")+1);r.push(L),n+=`\uE000${r.length-1}\uE001`,c=m}let s=g(n);return s=s.replace(/`([^`]+)`/g,"<code>$1</code>"),s=s.replace(/!\[([^\]]*)\]\(([^)\s]+?)\)/g,(c,m,b)=>za(b)?m:`<img src="${Gt(t,b)}" alt="${m}" loading="lazy">`),s=s.replace(/\[([^\]]+)\]\(([^)\s]+?)\)/g,(c,m,b)=>{if(za(b))return m;let k=Gt(t,b);return`<a href="${k}"${an(k)?' target="_blank" rel="noopener"':""}>${m}</a>`}),s=s.replace(/&lt;((?:https?|file):\/\/[^\s<>]+?)&gt;/gi,"$1"),s=s.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,"$1<em>$2</em>"),s=s.split(/(<code>[\s\S]*?<\/code>|<[^>]+>|\b(?:https?|file):\/\/\S+)/).map((c,m)=>m%2?c:c.replace(/(^|[^\w])__([^_\s][^_]*?)__(?!\w)/g,"$1<strong>$2</strong>").replace(/(^|[^\w])_([^_\s][^_]*?)_(?!\w)/g,"$1<em>$2</em>")).join(""),s=s.replace(/~~([^~]+)~~/g,"<del>$1</del>"),s.replace(/\uE000(\d+)\uE001/g,(c,m)=>r[Number(m)])}var Vt=/\b(?:https?|file):\/\/[^\s<>"'`]+/gi;function Gi(e){let t=e.replace(/[.,;:!?*_]+$/,"");for(let[a,r]of[["(",")"],["[","]"]])for(;t.endsWith(r)&&t.split(a).length<t.split(r).length;)t=t.slice(0,-1).replace(/[.,;:!?*_]+$/,"");return t}function Ui(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),a=[];for(;t.nextNode();)a.push(t.currentNode);for(let r of a){if(r.parentElement?.closest("a, pre, svg, style, script"))continue;let n=r.textContent||"";if(Vt.lastIndex=0,!Vt.test(n))continue;Vt.lastIndex=0;let i=document.createDocumentFragment(),s=0;for(let c of n.matchAll(Vt)){let m=Gi(c[0]),b=c.index??0;i.append(n.slice(s,b));let k=document.createElement("a");k.href=m,k.target="_blank",k.rel="noopener",k.textContent=m,i.append(k),s=b+m.length}i.append(n.slice(s)),r.parentNode?.replaceChild(i,r)}}function Yi(e){if(!(Fe&&e.includes(Fe))&&!/(?:https?|file):\/\//i.test(e))return e;let t=document.createElement("template");t.innerHTML=e,Ui(t.content);let a=document.createTreeWalker(t.content,NodeFilter.SHOW_TEXT),r=[];for(;a.nextNode();)r.push(a.currentNode);for(let n of r){if(n.parentElement?.closest("a, pre, svg, style, script"))continue;let i=n.textContent||"",s=document.createDocumentFragment(),c=0;for(;c<i.length;){let m=Fe?i.indexOf(Fe,c):-1;if(m<0)break;let b=i[m+Fe.length];if(m&&/[\w/:]/.test(i[m-1])||b&&b!=="/"&&!/\s|[),.;!?]/.test(b)){s.append(i.slice(c,m+1)),c=m+1;continue}let k=m+Fe.length,x=0,v=m?i[m-1]:"",L=v==='"'||v==="'"?v:v==="<"?">":"",H=n.parentElement?.tagName==="CODE"||!!L;for(;k<i.length;){let u=i[k];if(L&&u===L||!H&&/[\n\r<>"']/.test(u)||!H&&u===")"&&x===0||!H&&u==="]")break;if(u==="("&&x++,u===")"&&x--,!H&&/\s/.test(u)){let S=i.slice(m,k),$=/\/|\.[a-zA-Z0-9_-]{1,15}(?=:\d+|\s|$|[),;!?])/.test(i.slice(k+1,k+100));if(/\/$/.test(S)||/(?:\.[a-zA-Z0-9_-]{1,15}|:\d+(?::\d+)?)$/.test(S)||!$)break}k++}let d=i.slice(m,k);H||(d=d.replace(/[.,;!?]+$/,"")),s.append(i.slice(c,m));let f=document.createElement("a");f.href=en(d),f.target="_blank",f.rel="noopener",f.textContent=d,s.append(f),c=m+d.length}c&&(s.append(i.slice(c)),n.parentNode?.replaceChild(s,n))}return t.innerHTML}function Ji(e,t){let a=e.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,"").replace(/\s/g,"-")||"section",r=t.get(a)??0;return t.set(a,r+1),r&&(a+="-"+r),a}var Xi={NOTE:"Note",TIP:"Tip",IMPORTANT:"Important",WARNING:"Warning",CAUTION:"Caution"},St=/^(\s*)([-*+]|\d{1,9}[.)])(?:\s+(.*)|\s*)$/;function Zi(e){let t=[],a=r=>r.trim().replace(/^(["'])(.*)\1$/,"$2");for(let r of e){let n=/^([\w.-]+)\s*:\s*(.*)$/.exec(r),i=/^\s+-\s+(.*)$/.exec(r),s=t[t.length-1];if(n){let c=n[2].trim(),m=/^\[(.*)\]$/.exec(c);t.push(m?{key:n[1],value:"",items:m[1].split(",").map(a).filter(Boolean)}:{key:n[1],value:a(c)})}else i&&s?(s.items??=[]).push(a(i[1])):/^\s+\S/.test(r)&&s&&!s.items&&(s.value=(/^[|>][-+]?$/.test(s.value)?"":s.value+" ")+r.trim())}return t}var Qi=/^(~\/|\.{1,2}\/|\/)?[\w@.-]+(\/[\w@.-]+)*\/?$/,sn=e=>Qi.test(e)&&!/^\d/.test(e)&&(e.includes("/")||/\.[a-z][\w]{0,5}$/i.test(e));function Zr(e,t){return Ar(e)?`<time datetime="${g(e.trim())}">${g(We(e.trim()))}</time>`:sn(e)?`<span class="fe-fm-path" data-fm-path="${g(e)}">${g(e)}</span>`:Mt(e,t)}function Xe(e,t="",a=!1,r=!1){let n=e.replace(/\r\n/g,`
`).split(`
`),i=[],s=[],c=new Map,m=new Map,b=n.map((u,S)=>S+1);if(!a){let u=!1,S=[];n=n.filter(($,M)=>{/^ {0,3}(`{3,}|~{3,})/.test($)&&(u=!u);let T=!u&&$.match(/^\[\^([^\]\s]+)\]:\s*(.*)$/);return T?(m.set(T[1],T[2]),!1):(S.push(M+1),!0)}),b=S}let k=!a&&!r,x=(u,S)=>{if(!k)return;let $=b[u]??u+1,M=b[Math.max(u,v-1)]??v;for(let T=S;T<i.length;T++)/^<[^>]* data-sl=/.test(i[T])||(i[T]=i[T].replace(/^(<[a-z][a-z0-9]*\b[^>]*?)>/,`$1 data-sl="${$}-${M}">`))},v=0;if(!a&&n[0]==="---"){let u=n.slice(1,60).findIndex(S=>S==="---");if(u>=0){let S=Zi(n.slice(1,u+1));S.length&&i.push(`<dl class="fe-md-fm" data-fm-base="${g(t)}">${S.map($=>`<dt>${g($.key)}</dt><dd>${$.items?`<span class="fe-fm-items">${$.items.map(M=>sn(M)?`<span class="fe-fm-item">${Zr(M,t)}</span>`:`<span class="fe-fm-item chip" data-size="sm" data-tone="quiet"><span>${g(M)}</span></span>`).join("")}</span>`:Zr($.value,t)}</dd>`).join("")}</dl>`),v=u+2}}let L=0,H=0,d=()=>{if(!s.length)return;let u=s.map((S,$)=>$<s.length-1&&/( {2,}|\\)$/.test(S)?S.replace(/( {2,}|\\)$/,"")+"\uE002":S.trim()).join(" ");i.push(`<p${k?` data-sl="${b[L]}-${b[H]}"`:""}>${Mt(u,t).replace(/\uE002 ?/g,"<br>")}</p>`),s=[]};for(;v<n.length;){let u=n[v],S=v,$=i.length,M=u.match(/^( {0,3})(`{3,}|~{3,})([^\r\n]*)$/);if(M){d();let I=[];v++;let K=M[2][0],j=M[2].length,U=M[1].length,_=new RegExp(`^ {0,3}${K==="`"?"`":"~"}{${j},}\\s*$`);for(;v<n.length&&!_.test(n[v]);)I.push(n[v++].replace(new RegExp(`^ {0,${U}}`),""));v<n.length&&v++;let B=I.join(`
`),ee=M[3].trim().split(/\s+/)[0]||"";ee.toLowerCase()==="mermaid"?i.push(`<div class="fe-md-mermaid"><div class="fe-md-mermaid-view"></div><pre class="fe-md-mermaid-source" hidden>${g(B)}</pre></div>`):i.push(`<div class="fe-md-code"><div class="bar fe-md-code-bar" data-inset><span class="fe-md-lang">${g(ee||"text")}</span><span class="fe-md-code-acts">${Ur}<button type="button" class="btn fe-md-copy" data-icon data-size="sm" title="Copy this block" aria-label="Copy this block">${y.copy}</button></span></div><pre class="fe-md-pre fe-md-lines">${Wi(Qr(B,ee||"md"))}</pre></div>`),x(S,$);continue}let T=u.match(/^(#{1,6})\s+(.*)$/);if(T){d();let I=T[1].length,K=Ji(T[2].replace(/[*_`]/g,""),c);i.push(`<h${I} id="${g(K)}">${Mt(T[2],t)}<a class="fe-md-anchor" href="#${g(K)}" title="Link to this heading"></a></h${I}>`),v++,x(S,$);continue}if(/^\s*<[a-zA-Z!/]/.test(u)){d();let I=[];for(;v<n.length&&!/^\s*$/.test(n[v]);)I.push(n[v++]);i.push(`<div class="fe-md-html">${on(I.join(`
`),t)}</div>`),x(S,$);continue}if(s.length===0&&/^\s*(?:\*{3,}|-{3,}|_{3,})\s*$/.test(u)){d(),i.push("<hr>"),v++,x(S,$);continue}if(/^\s*>/.test(u)){d();let I=[];for(;v<n.length&&/^\s*>/.test(n[v]);)I.push(n[v++].replace(/^\s*>\s?/,""));let K=I[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i);if(K){let j=K[1].toUpperCase();i.push(`<div class="fe-md-alert fe-md-alert-${j.toLowerCase()}"><p class="fe-md-alert-title">${Xi[j]}</p>${Xe(I.slice(1).join(`
`),t,!0)}</div>`)}else i.push(`<blockquote>${Xe(I.join(`
`),t,!1,!0)}</blockquote>`);x(S,$);continue}let q=u.match(St);if(q&&(q[3]!==void 0||s.length===0)){d();let I=q[1].length,K=/\d/.test(q[2]),j=[],U=!1;for(;v<n.length;){let B=n[v].match(St);if(!B||B[1].length!==I||/\d/.test(B[2])!==K)break;let ee=B[1].length+B[2].length+1,V=[B[3]??""];for(v++;v<n.length;){let ne=n[v];if(/^\s*$/.test(ne)){let X=n.slice(v+1).find(ge=>!/^\s*$/.test(ge));if(X!==void 0&&X.match(/^\s*/)[0].length>=ee){V.push(""),v++,U=!0;continue}break}let oe=ne.match(/^\s*/)[0].length;if(oe>=ee||oe>I&&St.test(ne)){V.push(ne.slice(Math.min(oe,ee))),v++;continue}if(!St.test(ne)&&V[V.length-1]!==""&&!/^\s*(#|>|```|~~~|\|)/.test(ne)){V.push(ne.trim()),v++;continue}break}let re=V[0].match(/^\[( |x|X)\]\s+(.*)$/);re&&(V[0]=re[2]);let Y=Xe(V.join(`
`),t,!0),te=Y.match(/^<p>([\s\S]*?)<\/p>(\n?[\s\S]*)$/);te&&!U&&(Y=te[1]+te[2]),j.push(re?`<li class="fe-task"><input type="checkbox" disabled${re[1]===" "?"":" checked"}> ${Y}</li>`:`<li>${Y}</li>`),v<n.length&&/^\s*$/.test(n[v])&&n[v+1]?.match(St)?.[1].length===I&&(v++,U=!0)}let _=K?parseInt(q[2],10):1;i.push(K?`<ol${_!==1?` start="${_}"`:""}>${j.join("")}</ol>`:`<ul>${j.join("")}</ul>`),x(S,$);continue}if(u.includes("|")&&v+1<n.length&&/^\s*\|?[\s:|-]+\|[\s:|-]*\s*$/.test(n[v+1])){d();let I=U=>{let _=[],B="",ee=0;for(let V=0;V<U.length;V++){if(U[V]==="\\"&&U[V+1]==="|"){B+="|",V++;continue}if(U[V]==="`"){let re=V;for(;U[re]==="`";)re++;let Y=re-V;ee?ee===Y&&(ee=0):ee=Y,B+=U.slice(V,re),V=re-1;continue}if(U[V]==="|"&&!ee){_.push(B),B="";continue}B+=U[V]}return _.push(B),/^\s*\|/.test(U)&&_.shift(),/\|\s*$/.test(U)&&!/\\\|\s*$/.test(U)&&_.pop(),_.map(V=>Mt(V.trim(),t))},K=I(u);v+=2;let j=[];for(;v<n.length&&n[v].includes("|");)j.push(I(n[v++]));i.push(`<div class="fe-md-tablewrap">${Ur}<table class="fe-md-table fe-rz"><thead><tr>${K.map(U=>`<th>${U}${Gr}</th>`).join("")}</tr></thead><tbody>${j.map(U=>`<tr>${Array.from({length:K.length},(_,B)=>`<td>${U[B]??""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`),x(S,$);continue}if(/^\s*$/.test(u)){d(),v++;continue}s.length||(L=v),H=v,s.push(u.replace(/^\s+/,"")),v++}if(d(),a)return i.join(`
`);let f=i.join(`
`);if(m.size){let u=[];f=f.replace(/\[\^([^\]\s]+)\]/g,($,M)=>{if(!m.has(M))return $;u.includes(M)||u.push(M);let T=u.indexOf(M)+1;return`<sup class="fe-md-fnref"><a href="#fn-${g(M)}" id="fnref-${g(M)}">${T}</a></sup>`});let S=[...u,...[...m.keys()].filter($=>!u.includes($))];f+=`<section class="fe-md-footnotes"><ol>${S.map($=>`<li id="fn-${g($)}">${Mt(m.get($),t)} <a href="#fnref-${g($)}" class="fe-md-fnback" title="Back to the text">\u21A9</a></li>`).join("")}</ol></section>`}return Yi(`<div class="fe-md">${f}</div>`)}var dn="bfb-kv-migrated",es="bfb-strip-v2:",Et=new Map,Ca=new Map,dt=new Map,Lt=null,ts=[];function Aa(e){ts.push(e),Lt||window.addEventListener("storage",t=>{t.key&&as(t.key)&&e(t.key)})}var as=e=>e.startsWith("bfb-")&&!e.startsWith(es)&&e!==dn;function Ha(e){if(!Lt)try{return localStorage.getItem(e)}catch{return null}return Et.get(e)??null}function cn(e,t){if(!Lt){try{localStorage.setItem(e,t)}catch{}return}Et.get(e)===t&&!dt.has(e)||(Et.set(e,t),dt.delete(e),ns(),pn(e,t))}function pn(e,t){Ca.set(e,[...Ca.get(e)??[],t]);let a=()=>{Ca.delete(e),(Et.get(e)===t||e===dn)&&dt.set(e,t)};try{fn(Lt.set({[e]:t}).catch(a))}catch{a()}}function rs(e){let t=()=>{Et.has(e)||dt.set(e,null)};try{fn(Lt.remove(e).catch(t))}catch{t()}}function ns(){let e=[...dt];dt.clear();for(let[t,a]of e)a===null?rs(t):pn(t,a)}var ln=new Set;function fn(e){ln.add(e),e.finally(()=>ln.delete(e))}var ss="bfb-view",hn="bfb-theme",ls="bfb-palette",ds=["slate","pine","rose","copper","teal","violet","sand","ink","ocean","forest","ember","nord","mocha","solar","grove","velvet","coral","neon","matcha","plum"],cs="bfb-sky",ps="bfb-glow",fs="bfb-density",gs="bfb-show-hidden";var hs="bfb-settings-v1";var gn={showSidebar:!0,dateFormat:"short",terminalApp:"ghostty",terminalCmd:"",excludedFileExtensions:["pdf","html","htm"]};var ms=new WeakMap,us=e=>Object.fromEntries(Object.entries(e).map(([t,a])=>[t,JSON.stringify(a)]));function vs(){try{return{...gn,...JSON.parse(Ha(hs)??"{}")}}catch{return{...gn}}}var bs=new Set;function mn(){let e=vs();return ms.set(e,us(e)),bs.add(new WeakRef(e)),e}function xs(e){try{return sessionStorage.getItem(e)}catch{return null}}function ws(e,t){try{sessionStorage.setItem(e,t)}catch{}}function Tt(e,t,a,r="profile"){let n=r==="tab";return{get:()=>t(n?xs(e):Ha(e)),set:i=>{let s=a(i);n?ws(e,s):cn(e,s)},onChange:i=>{n||Aa(s=>{s===e&&i()})}}}var Ae=(e,t="",a)=>Tt(e,r=>r??t,r=>r,a),zt=(e,t,a)=>Tt(e,r=>t.includes(r??"")?r:a,r=>r),Ct=(e,t,a="1",r="0")=>Tt(e,n=>n===a?!0:n===r?!1:t,n=>n?a:r);function Ke(e,t,a=()=>!0,r){let n=()=>JSON.parse(JSON.stringify(t));return Tt(e,i=>{if(i===null)return n();try{let s=JSON.parse(i);return a(s)?s:n()}catch{return n()}},i=>JSON.stringify(i),r)}var ys=(e,t,a=Number.isFinite)=>Tt(e,r=>{let n=parseInt(r??"");return a(n)?n:t},r=>String(r)),ic=Ae(ss,"details"),sc=zt(ls,ds,"slate"),lc=zt(cs,kr,"aurora"),dc=zt(ps,$r,"palette"),cc=ys(fs,3,e=>e>=1&&e<=5);var pc=Ct(gs,!1,"true","false"),fc=Ct("bfb-dirs-first-v1",!1);var ks=["notesRoot","feedbackFile","editableFolders"],gc=[...ks,"openWithCmds","openWith","terminalApp","terminalCmd","excludedFileExtensions"];var ct=class extends Error{constructor(a,r){super(r);this.code=a;this.name="FileFetchError"}};function un(e){return new Promise((t,a)=>{let r=new XMLHttpRequest;r.open("GET",e),r.onload=()=>t(r.responseText),r.onerror=()=>a(new Error("XHR error")),r.send()})}function vn(e){return new Promise(t=>{chrome.runtime.sendMessage({type:"bfb-fetch",url:e},a=>{chrome.runtime.lastError||!a?t(null):t(a)})})}var bn=e=>new Promise(t=>setTimeout(t,e));async function xn(e,t=3,a=150){let r=new URL(e,location.href).href;for(let n=0;n<t;n++){if(!chrome.runtime?.id)throw new ct("context-invalidated","extension reloaded under this page");let i;try{i=await vn(r)}catch(s){throw new ct("context-invalidated",String(s))}if(i===null){await bn(a*(n+1));continue}return i.ok?i.text:un(r).catch(()=>{throw new ct("read-failed",i.error||"read failed")})}return un(r).catch(()=>{throw new ct("read-failed","no reply from the extension worker")})}async function wn(e){let t=new URL(e,location.href).href;for(let a=0;a<2;a++){if(!chrome.runtime?.id)return!1;let r;try{r=await vn(t)}catch{return!1}if(r)return r.ok;await bn(150)}return!1}var yn={stat:{args:{},reply:"stat",fields:{root:"string",count:"number"}},list:{args:{},reply:"list",fields:{notes:"array"}},read:{args:{},reply:"note",fields:{rel:"string",text:"string",mtime:"number"}},write:{args:{text:"string",expectMtime:"number?"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},create:{args:{text:"string?"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},writeBinary:{args:{base64:"string"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},rename:{args:{to:"string"},reply:"renamed",fields:{rel:"string",to:"string"},writes:!0},delete:{args:{notes:"boolean?"},reply:"deleted",fields:{rel:"string",trashed:"string"},writes:!0},trashList:{args:{},reply:"trash",fields:{notes:"array"}},restore:{args:{trashed:"string",to:"string?",notes:"boolean?"},reply:"restored",fields:{rel:"string",trashed:"string"},writes:!0},purge:{args:{trashed:"string"},reply:"purged",fields:{trashed:"string"},writes:!0},piShow:{args:{},reply:"pi",fields:{ok:"boolean",message:"string"}},history:{args:{},reply:"history",fields:{versions:"array",repo:"boolean"}},version:{args:{sha:"string"},reply:"version",fields:{sha:"string",text:"string"}},search:{args:{query:"string?"},reply:"search",fields:{hits:"array"}},fileRead:{args:{offset:"number?"},reply:"file",fields:{text:"string",mtime:"number"}},fileStat:{args:{},reply:"fstat",fields:{mtime:"number",size:"number"}},fileWrite:{args:{text:"string",expectMtime:"number"},reply:"written",fields:{mtime:"number",backup:"string"},writes:!0},fileCreate:{args:{text:"string"},reply:"written",fields:{mtime:"number"},writes:!0},commentsRead:{args:{},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?"}},commentsWrite:{args:{ops:"array"},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?"},writes:!0},suggestAccept:{args:{thread:"string",comment:"string",start:"number",end:"number",expectMtime:"number"},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?",text:"string",mtime:"number"},writes:!0},commentsSearch:{args:{query:"string?"},reply:"commentsSearch",fields:{hits:"array"}},docsIndex:{args:{},reply:"docsIndex",fields:{docs:"array"}},people:{args:{},reply:"people",fields:{peers:"array"}},sendThread:{args:{thread:"string",to:"string"},reply:"sent",fields:{to:"string",thread:"string"}},find:{args:{q:"object"},reply:"found",fields:{files:"array",names:"array",end:"object"}},around:{args:{path:"string",line:"number?"},reply:"around",fields:{from:"number",total:"number",lines:"array"}},projectOf:{args:{path:"string?"},reply:"projectOf",fields:{project:"string?"}},lately:{args:{path:"string?",recent:"array?"},reply:"lately",fields:{project:"string?",files:"array"}},home:{args:{},reply:"home",fields:{home:"string"}},finderPlaces:{args:{},reply:"finderPlaces",fields:{favourites:"array",disks:"array"}},dpPages:{args:{},reply:"dpPages",fields:{pages:"array"}},directionsDocs:{args:{},reply:"directionsDocs",fields:{docs:"array"}},dp:{args:{verb:"string",slug:"string"},reply:"dp",fields:{result:"any"}},syncState:{args:{},reply:"syncState",fields:{repo:"boolean",state:"object?"}},savedList:{args:{},reply:"saved",fields:{exists:"boolean",items:"array",tags:"object?"}},savedSync:{args:{writes:"array?",removes:"array?",tags:"object?",createOnly:"boolean?",expect:"object?"},reply:"savedSynced",fields:{written:"array",skipped:"array",removed:"array",changed:"array",stamps:"object"},writes:!0},services:{args:{},reply:"services",fields:{services:"array"}},service:{args:{name:"string",action:"string?"},reply:"service",fields:{name:"string",up:"boolean",url:"string"}},pick:{args:{start:"string?",kind:"string?"},reply:"picked",fields:{root:"string"},desk:!0},phone:{args:{action:"string?"},reply:"phone",fields:{on:"boolean",server:"boolean",served:"boolean",url:"string",why:"string"},desk:!0},phoneSeed:{args:{kv:"object"},reply:"seeded",fields:{},desk:!0},svc_seen:{args:{port:"any"},reply:"svc_seen",fields:{},desk:!0}};var He=class extends Error{constructor(a,r){super(r);this.code=a;this.name="NotesError"}};var Ss="com.better_file_browser.notes",Ms=e=>Array.isArray(e)?"array":typeof e;function Es(e,t){let a=yn[e],r=t;return!a||!r||typeof r!="object"||r.t!==a.reply?"kind":Object.entries(a.fields).find(([n,i])=>{let s=r[n];if(s==null)return!i.endsWith("?")&&(i!=="any"||s===void 0);let c=i.replace("?","");return c!=="any"&&Ms(s)!==c})?.[0]??""}function G(e){return new Promise((t,a)=>{try{chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:Ss,payload:e},r=>{let n=chrome.runtime.lastError;if(n||!r)return a(new He("unavailable",n?.message||"no answer from the extension worker"));if(!r.ok)return a(new He("unavailable",r.error||"notes host not installed"));let i=r.response;if(i?.t==="error")return a(new He(String(i.code),String(i.message)));let s=Es(e.op,i);if(s)return a(new He("notes_bad_reply",`the answer to ${e.op} came without its ${s}`));t(i)})}catch(r){a(new He("unavailable",String(r)))}})}var Ls=(e,t)=>G({op:"fileRead",root:e,rel:t}),Ut={stat:e=>G({op:"stat",root:e}),list:e=>G({op:"list",root:e}).then(t=>t.notes),read:(e,t)=>G({op:"read",root:e,rel:t}),write:(e,t,a,r)=>G({op:"write",root:e,rel:t,text:a,expectMtime:r}),create:(e,t,a="")=>G({op:"create",root:e,rel:t,text:a}),rename:(e,t,a)=>G({op:"rename",root:e,rel:t,to:a}),writeBinary:(e,t,a)=>G({op:"writeBinary",root:e,rel:t,base64:a}),delete:(e,t)=>G({op:"delete",root:e,rel:t,notes:!0}),deleteFile:(e,t)=>G({op:"delete",root:e,rel:t}),trashList:e=>G({op:"trashList",root:e}).then(t=>t.notes),restore:(e,t,a)=>G({op:"restore",root:e,trashed:t,to:a,notes:!0}),restoreFile:(e,t,a)=>G({op:"restore",root:e,trashed:t,to:a}),purge:(e,t)=>G({op:"purge",root:e,trashed:t}),piShow:(e,t)=>G({op:"piShow",root:e,rel:t}),pick:(e,t)=>G({op:"pick",start:e,kind:t}).then(a=>a.root),home:()=>G({op:"home"}).then(e=>e.home),history:(e,t)=>G({op:"history",root:e,rel:t}),version:(e,t,a)=>G({op:"version",root:e,rel:t,sha:a}),search:(e,t)=>G({op:"search",root:e,query:t}).then(a=>a.hits),fileRead:Ls,fileStat:(e,t)=>G({op:"fileStat",root:e,rel:t}),commentsRead:(e,t)=>G({op:"commentsRead",root:e,rel:t}),commentsWrite:(e,t,a)=>G({op:"commentsWrite",root:e,rel:t,ops:a}),suggestAccept:(e,t,a)=>G({op:"suggestAccept",root:e,rel:t,...a}),finderPlaces:()=>G({op:"finderPlaces"}).then(({favourites:e,disks:t})=>({favourites:e,disks:t})),dpPages:()=>G({op:"dpPages"}).then(e=>e.pages??[]),directionsDocs:()=>G({op:"directionsDocs"}).then(e=>e.docs??[]),dp:(e,t,a)=>G({op:"dp",verb:e,slug:t,payload:a}).then(r=>r.result),find:e=>G({op:"find",q:e}),around:(e,t)=>G({op:"around",path:e,line:t}),projectOf:e=>G({op:"projectOf",path:e}).then(t=>t.project),lately:(e,t)=>G({op:"lately",path:e,recent:t}),docsIndex:()=>G({op:"docsIndex"}).then(e=>e.docs??[]),people:()=>G({op:"people"}).then(e=>e.peers??[]),sendThread:(e,t,a,r)=>G({op:"sendThread",root:e,rel:t,thread:a,to:r}),phone:(e="status")=>G({op:"phone",action:e}),commentsSearch:e=>G({op:"commentsSearch",query:e}).then(t=>t.hits??[]),syncState:e=>G({op:"syncState",root:e}),savedList:e=>G({op:"savedList",root:e}),savedSync:(e,t)=>G({op:"savedSync",root:e,...t}),services:()=>G({op:"services"}).then(e=>e.services??[]),service:(e,t)=>G({op:"service",name:e,action:t}),phoneSeed:e=>G({op:"phoneSeed",kv:e}),fileCreate:(e,t,a)=>G({op:"fileCreate",root:e,rel:t,text:a}),fileWrite:(e,t,a,r)=>G({op:"fileWrite",root:e,rel:t,text:a,expectMtime:r})};var kn={text:e=>xn(e),exists:wn,dp:Ut.dp,server:"http://127.0.0.1:5106"},Oe=()=>kn;function $n(e){kn=e}var qe=[{id:"palette",group:"Anywhere",title:"Command palette",keys:["\u2318K"],own:!0,over:!0},{id:"keys",group:"Anywhere",title:"Keyboard map",keys:["?"],own:!0,over:!0},{id:"settings",group:"Anywhere",title:"Settings",keys:[","],own:!0,over:!0},{id:"hints",group:"Anywhere",title:"Show keys on screen",keys:["hold \u2325"],own:!0,over:!0,fixed:!0},{id:"area-next",group:"Anywhere",title:"Next area",keys:["F6","\u2303`"],own:!0,over:!0},{id:"area-prev",group:"Anywhere",title:"Previous area",keys:["\u21E7F6","\u2303\u21E7`"],own:!0,over:!0},{id:"sidebar",group:"Anywhere",title:"Sidebar on or off",keys:["\\"],own:!0,over:!0},{id:"theme",group:"Anywhere",title:"Dark or light",keys:["\u21E7L"],own:!0,over:!0},{id:"feedback",group:"Anywhere",title:"File feedback",keys:["\u21E7F"],own:!0,over:!0},{id:"esc",group:"Anywhere",title:"Close, or step back",keys:["Esc"],fixed:!0},{id:"up",group:"Go",title:"Parent folder",keys:["\u232B","\u2318\u2191","h"],own:!0,over:["\u2318\u2191"]},{id:"home",group:"Go",title:"Home",keys:["g h","e 0"],own:!0,over:!0},{id:"path",group:"Go",title:"Type a path",keys:["l"],own:!0},{id:"goto-bg",group:"Go",title:"Open the typed path as a background tab",keys:["\u2325\u21A9"],scope:"goto",own:!0,field:!0},{id:"open-pick",group:"Go",title:"Open a file or folder",keys:["o"],own:!0},{id:"save",group:"Go",title:"Save or unsave folder",keys:["b"],own:!0},{id:"terminal",group:"Go",title:"Terminal here",keys:["`"],own:!0},{id:"terminal-copy",group:"Go",title:"Copy terminal command",keys:["\u21E7`"],own:!0},{id:"to-listing",group:"Go",title:"Focus the listing",keys:["g l"],own:!0},{id:"area-leave",group:"Go",title:"Close the sidebar over the page, or go back to the listing",keys:["Esc"],own:!0,over:!0,fixed:!0},{id:"crumb-menu",group:"Go",title:"Folder menu of a path crumb",keys:["\u2193"],scope:"bar",own:!0},{id:"to-sidebar",group:"Go",title:"Focus the sidebar",keys:["g s"],own:!0},{id:"to-tabs",group:"Go",title:"Focus the tabs",keys:["g t"],own:!0},{id:"to-toolbar",group:"Go",title:"Focus the toolbar",keys:["g b"],own:!0},{id:"to-path",group:"Go",title:"Focus the path bar",keys:["g p"],own:!0},{id:"lens-home",group:"Go",title:"Home",keys:["g 0"],own:!0},{id:"lens-places",group:"Go",title:"Places",keys:["g 1"],own:!0},{id:"lens-saved",group:"Go",title:"Saved",keys:["g 2"],own:!0},{id:"lens-notes",group:"Go",title:"Notes",keys:["g 3"],own:!0},{id:"lens-recent",group:"Go",title:"History",keys:["g 4"],own:!0},{id:"lens-search",group:"Go",title:"Search",keys:["g 5"],own:!0},{id:"search-large",group:"Go",title:"Search in a large window",keys:["g f"],own:!0},{id:"lens-ask",group:"Go",title:"Ask",keys:["g 6"],own:!0},{id:"lens-docs",group:"Go",title:"Comments",keys:["g 7"],own:!0},{id:"lens-dp",group:"Go",title:"Decisions",keys:["g 8"],own:!0},{id:"move",group:"Listing",title:"Move",keys:["\u2191","\u2193","k","j"],scope:"listing",own:!0,slots:["Up","Down","Up","Down"]},{id:"extend-up",group:"Listing",title:"Select upward",keys:["\u21E7\u2191"],scope:"listing",own:!0},{id:"extend-down",group:"Listing",title:"Select downward",keys:["\u21E7\u2193"],scope:"listing",own:!0},{id:"first",group:"Listing",title:"First item",keys:["Home","g g"],scope:"listing",own:!0},{id:"last",group:"Listing",title:"Last item",keys:["End","\u21E7G"],scope:"listing",own:!0},{id:"page-up",group:"Listing",title:"Page up",keys:["PgUp"],scope:"listing",own:!0},{id:"list-rename",group:"Listing",title:"Rename the file",keys:["F2"],scope:"listing",own:!0},{id:"page-down",group:"Listing",title:"Page down",keys:["PgDn"],scope:"listing",own:!0},{id:"open",group:"Listing",title:"Open",keys:["\u21A9"],scope:"listing",own:!0},{id:"open-bg",group:"Listing",title:"Keep as a background tab",keys:["\u2325\u21A9"],scope:"listing",own:!0},{id:"open-chrome",group:"Listing",title:"Open in a Chrome tab",keys:["\u2318\u21A9"],scope:"listing",own:!0},{id:"look",group:"Listing",title:"Preview",keys:["Space"],scope:"listing",own:!0},{id:"tree-open",group:"Listing",title:"Expand folder (Tree)",keys:["\u2192"],scope:"tree",own:!0},{id:"tree-close",group:"Listing",title:"Collapse folder (Tree)",keys:["\u2190"],scope:"tree",own:!0},{id:"menu",group:"Listing",title:"Item menu",keys:["x","\u21E7F10"],scope:"listing",own:!0},{id:"select-all",group:"Listing",title:"Select all",keys:["\u2318A"],scope:"listing",own:!0},{id:"copy-paths",group:"Listing",title:"Copy selected paths",keys:["\u2318C"],scope:"listing",own:!0},{id:"copy-path",group:"Listing",title:"Copy path",keys:["y"],scope:"listing",own:!0},{id:"copy-name",group:"Listing",title:"Copy name",keys:["\u21E7Y"],scope:"listing",own:!0},{id:"filter",group:"Listing",title:"Filter",keys:["/","\u2318F"],own:!0},{id:"new-note",group:"Listing",title:"New note",keys:["n"],own:!0},{id:"new-note-path",group:"Listing",title:"New note and copy its path",keys:[],own:!0},{id:"new-note-clip",group:"Listing",title:"New note from the clipboard",keys:[],own:!0},{id:"view-details",group:"View",title:"Details",keys:["v d"],own:!0},{id:"view-list",group:"View",title:"List",keys:["v l"],own:!0},{id:"view-tree",group:"View",title:"Tree",keys:["v t"],own:!0},{id:"view-tiles",group:"View",title:"Tiles",keys:["v i"],own:!0},{id:"view-icons",group:"View",title:"Large icons",keys:["v g"],own:!0},{id:"view-gallery",group:"View",title:"Gallery",keys:["v s"],own:!0},{id:"sort-name",group:"View",title:"Sort by name",keys:["s n"],own:!0},{id:"sort-date",group:"View",title:"Sort by modified",keys:["s m"],own:!0},{id:"sort-size",group:"View",title:"Sort by size",keys:["s z"],own:!0},{id:"sort-type",group:"View",title:"Sort by type",keys:["s t"],own:!0},{id:"sort-rev",group:"View",title:"Reverse the order",keys:["s r"],own:!0},{id:"group",group:"View",title:"Next grouping",keys:["s g"],own:!0},{id:"filter-panel",group:"View",title:"Filter panel",keys:["f"],own:!0},{id:"deep",group:"View",title:"Include subfolders",keys:["\u21E7D"],scope:"listing",own:!0},{id:"hidden",group:"View",title:"Hidden files",keys:["."],own:!0},{id:"zoom-in",group:"View",title:"Less detail, bigger items",keys:["="],own:!0},{id:"zoom-out",group:"View",title:"More detail, smaller items",keys:["-"],own:!0},{id:"zoom-reset",group:"View",title:"Standard detail",keys:["0"],own:!0},{id:"tab-keep",group:"Tabs",title:"Keep this place",keys:["t"],own:!0},{id:"tab-close",group:"Tabs",title:"Close",keys:["w"],own:!0},{id:"tab-pin",group:"Tabs",title:"Pin",keys:["p"],own:!0},{id:"tab-step",group:"Tabs",title:"Previous or next",keys:["[","]"],own:!0,over:!0,slots:["Previous","Next"]},{id:"tab-jump",group:"Tabs",title:"Jump to tab 1 to 9",keys:["e 1\u20269"],own:!0,over:!0,slots:["Tab number"]},{id:"tab-reopen",group:"Tabs",title:"Reopen closed",keys:["\u21E7T"],own:!0},{id:"tab-left",group:"Tabs",title:"Move tab left",keys:["\u21E7["],own:!0},{id:"tab-right",group:"Tabs",title:"Move tab right",keys:["\u21E7]"],own:!0},{id:"tab-list",group:"Tabs",title:"All tabs",keys:["g a"],own:!0},{id:"tab-focus-move",group:"Tabs",title:"Move between tabs",keys:["\u2190","\u2192"],scope:"tabs",fixed:!0},{id:"tab-focus-shift",group:"Tabs",title:"Drag the focused tab",keys:["\u21E7\u2190","\u21E7\u2192"],scope:"tabs",own:!0,slots:["Left","Right"]},{id:"tab-focus-close",group:"Tabs",title:"Close the focused tab",keys:["\u232B"],scope:"tabs",own:!0},{id:"tab-focus-menu",group:"Tabs",title:"Menu of the focused tab",keys:["\u21E7F10"],scope:"tabs",own:!0},{id:"side-move",group:"Sidebar",title:"Move",keys:["\u2191","\u2193"],scope:"sidebar",fixed:!0},{id:"side-lens",group:"Sidebar",title:"Switch lens (on the bar)",keys:["\u2190","\u2192"],scope:"sidebar",fixed:!0},{id:"side-open",group:"Sidebar",title:"Open as a tab",keys:["\u21A9"],scope:"sidebar",fixed:!0},{id:"side-bg",group:"Sidebar",title:"Background tab",keys:["\u2325\u21A9"],scope:"sidebar",own:!0},{id:"side-rename",group:"Sidebar",title:"Rename",keys:["F2"],scope:"sidebar",own:!0},{id:"side-tags",group:"Sidebar",title:"Tags",keys:["#"],scope:"sidebar",fixed:!0},{id:"side-remove",group:"Sidebar",title:"Remove",keys:["\u232B"],scope:"sidebar",own:!0},{id:"side-reorder",group:"Sidebar",title:"Move a Saved or Notes row up or down (\u2325\u2193 on the bar goes into the lens)",keys:["\u2325\u2191","\u2325\u2193"],scope:"sidebar",own:!0,slots:["Up","Down"]},{id:"side-rail",group:"Sidebar",title:"To the lens bar",keys:["\u2190"],scope:"sidebar",own:!0},{id:"side-into",group:"Sidebar",title:"Into the open lens (on the bar)",keys:["\u2325\u2193"],scope:"sidebar",fixed:!0},{id:"side-fold",group:"Sidebar",title:"Fold a group",keys:["Space"],scope:"sidebar",fixed:!0},{id:"lens-filter",group:"Sidebar",title:"Filter this list",keys:["/"],scope:"sidebar",own:!0},{id:"ask-quote",group:"Sidebar",title:"Quote the selection or the part of a chat under the pointer into a chat",keys:["q"],own:!0},{id:"lens-tags",group:"Sidebar",title:"Tag chips",keys:["g #"],own:!0},{id:"side-look",group:"Sidebar",title:"Preview a file",keys:["Space"],scope:"sidebar",own:!0},{id:"side-chrome",group:"Sidebar",title:"Open in a Chrome tab",keys:["\u2318\u21A9"],scope:"sidebar",own:!0},{id:"side-props",group:"Sidebar",title:"Note colour, pin and tags",keys:["#"],scope:"sidebar",own:!0},{id:"pv-close",group:"Preview",title:"Close",keys:["Space","Esc"],scope:"preview",own:!0},{id:"pv-step",group:"Preview",title:"Previous or next file",keys:["\u2191","\u2193","\u2190","\u2192","k","j"],scope:"preview",own:!0,slots:["Previous","Next","Previous","Next","Previous","Next"]},{id:"pv-open",group:"Preview",title:"Open the page",keys:["\u21A9"],scope:"preview",own:!0},{id:"pv-tab",group:"Preview",title:"Keep as a tab",keys:["t"],scope:"preview",own:!0},{id:"pv-list",group:"Preview",title:"Files in this folder",keys:["l"],scope:"preview",own:!0},{id:"pv-dock",group:"Preview",title:"Dock or float",keys:["d"],scope:"preview",own:!0},{id:"pv-copy",group:"Preview",title:"Copy contents",keys:["c"],scope:"preview",own:!0},{id:"pv-comments",group:"Preview",title:"Comments on a web page",keys:["\u21E7C"],scope:"preview",own:!0},{id:"pv-ask",group:"Preview",title:"Ask about it",keys:["a"],scope:"preview",own:!0},{id:"fp-raw",group:"File page",title:"Raw or rendered",keys:["r"],scope:"file",own:!0},{id:"fp-line",group:"File page",title:"Scroll a little",keys:["k","j"],scope:"file",own:!0,slots:["Up","Down"]},{id:"fp-ends",group:"File page",title:"Top or end of the file",keys:["g g","\u21E7G"],scope:"file",own:!0,slots:["Top","End"]},{id:"fp-edit",group:"File page",title:"Edit",keys:["e e"],scope:"file",own:!0},{id:"fp-find",group:"File page",title:"Find in file",keys:["/"],scope:"file",own:!0},{id:"fp-comment",group:"File page",title:"Comment on the selection or paragraph",keys:["c"],scope:"file",own:!0},{id:"fp-cm-reply",group:"File page",title:"Reply to the comment",keys:["\u21E7R"],scope:"file",own:!0},{id:"fp-toc",group:"File page",title:"Contents, or the symbols of a code file",keys:["\u21E7O"],scope:"file",own:!0},{id:"fp-width",group:"File page",title:"Reading width",keys:["\u21E7W"],scope:"file",own:!0},{id:"fp-comments",group:"File page",title:"Comments panel",keys:["\u21E7C"],scope:"file",own:!0},{id:"fp-copy",group:"File page",title:"Copy the file",keys:["y"],scope:"file",own:!0},{id:"fp-cm-link",group:"File page",title:"Copy a link to the comment",keys:["\u21E7K"],scope:"file",own:!0},{id:"fp-cm-brief",group:"File page",title:"Copy the open comment, or else the comments shown, as a brief for an agent",keys:["\u21E7B"],scope:"file",own:!0},{id:"fp-cm-send",group:"File page",title:"Send the comment to an agent",keys:["\u21E7S"],scope:"file",own:!0},{id:"fp-cm-due",group:"File page",title:"Set a due date on the comment",keys:["\u21E7U"],scope:"file",own:!0},{id:"fp-cm-attach",group:"File page",title:"Change the words the comment sits on",keys:["\u21E7A"],scope:"file",own:!0},{id:"fp-tab",group:"File page",title:"Previous or next part of a file in tabs",keys:["\u2325\u2190","\u2325\u2192"],scope:"file",own:!0,slots:["Previous","Next"]},{id:"fp-cm-step",group:"File page",title:"Previous or next comment",keys:["\u2325\u2191","\u2325\u2193"],scope:"file",own:!0,slots:["Previous","Next"]},{id:"fp-cm-clear",group:"File page",title:"Let go of the comment being looked at or written, or close a floating Contents",keys:["Esc"],scope:"file",own:!0,fixed:!0},{id:"fp-cm-post",group:"File page",title:"Post or reply; with \u21E7, also mark the thread done or reopen it",keys:["\u2318\u21A9","\u2318\u21E7\u21A9"],scope:"comment",slots:["Post","Post and close"]},{id:"ed-save",group:"Editor",title:"Save",keys:["\u2318S"],scope:"editor"},{id:"ed-done",group:"Editor",title:"Save and close",keys:["\u2318\u21A9"],scope:"editor"},{id:"ed-bold",group:"Editor",title:"Bold, italic, code",keys:["\u2318B","\u2318I","\u2318E"],scope:"editor",slots:["Bold","Italic","Code"]},{id:"ed-move",group:"Editor",title:"Move line",keys:["\u2325\u2191","\u2325\u2193"],scope:"editor",slots:["Up","Down"]},{id:"ed-dup",group:"Editor",title:"Copy line",keys:["\u2325\u21E7\u2191","\u2325\u21E7\u2193"],scope:"editor",slots:["Up","Down"]},{id:"ed-indent",group:"Editor",title:"Indent",keys:["\u21E5","\u21E7\u21E5"],scope:"editor",fixed:!0},{id:"ed-undo",group:"Editor",title:"Undo, redo",keys:["\u2318Z","\u2318\u21E7Z"],scope:"editor",fixed:!0},{id:"ed-link",group:"Editor",title:"Link",keys:["\u2318K"],scope:"editor"},{id:"ed-more",group:"Editor",title:"Strike, heading, quote, numbered list",keys:["\u2318\u21E7X","\u2318\u21E7H","\u2318\u21E7.","\u2318\u21E77"],scope:"editor",slots:["Strike","Heading","Quote","Numbered list"]},{id:"ed-mode",group:"Editor",title:"Raw, split or rich",keys:["\u2318\u21E7P"],scope:"editor"},{id:"note-rename",group:"Editor",title:"Rename this note",keys:["F2"],scope:"editor",own:!0,field:!0},{id:"note-delete",group:"Editor",title:"Move this note to .trash",keys:["\u2318\u21E7\u232B"],scope:"editor",own:!0,field:!0},{id:"dp-next",group:"Decision page",title:"Next card",keys:["j","\u2193"],scope:"decision",own:!0},{id:"dp-prev",group:"Decision page",title:"Previous card",keys:["k","\u2191"],scope:"decision",own:!0},{id:"dp-one",group:"Decision page",title:"One card at a time, or all of them",keys:["o"],scope:"decision",own:!0},{id:"dp-shot",group:"Decision page",title:"Previous or next screen of this card",keys:["\u2190","\u2192"],scope:"decision",own:!0,slots:["Previous","Next"]},{id:"dp-first",group:"Decision page",title:"First card",keys:["g","Home"],scope:"decision",own:!0},{id:"dp-last",group:"Decision page",title:"Last card",keys:["\u21E7G","End"],scope:"decision",own:!0},{id:"dp-pick",group:"Decision page",title:"Pick an option of this decision",keys:["1\u20269"],scope:"decision",own:!0,fixed:!0},{id:"dp-agree",group:"Decision page",title:"Agree or disagree with this item",keys:["a"],scope:"decision",own:!0},{id:"dp-note",group:"Decision page",title:"Note on this card",keys:["n"],scope:"decision",own:!0},{id:"dp-notes-all",group:"Decision page",title:"Note fields on every card",keys:["m"],scope:"decision",own:!0},{id:"dp-end-notes",group:"Decision page",title:"Notes for Claude at the end",keys:["\u21E7N"],scope:"decision",own:!0},{id:"dp-flagged",group:"Decision page",title:"Only the cards you changed",keys:["f"],scope:"decision",own:!0},{id:"dp-theme",group:"Decision page",title:"Dark or light",keys:["t"],scope:"decision",own:!0},{id:"dp-panel",group:"Decision page",title:"Show the answer as it will be sent",keys:["p"],scope:"decision",own:!0},{id:"dp-copy",group:"Decision page",title:"Copy the answer",keys:["c"],scope:"decision",own:!0},{id:"dp-submit",group:"Decision page",title:"Send the answer, or replace the one sent",keys:["s","\u2318\u21A9"],scope:"decision",own:!0},{id:"dp-esc",group:"Decision page",title:"Shrink grown pictures, or leave the note you are typing in",keys:["Esc"],scope:"decision",own:!0,field:!0,fixed:!0},{id:"dp-view-step",group:"Decision page",title:"Previous or next picture in the large view",keys:["\u2190","\u2192"],scope:"dialog",own:!0,slots:["Previous","Next"]},{id:"menu-move",group:"Menus and dialogs",title:"Move in a menu",keys:["\u2191","\u2193"],scope:"menu",own:!0,fixed:!0},{id:"menu-pick",group:"Menus and dialogs",title:"Pick",keys:["\u21A9"],scope:"menu",own:!0,fixed:!0},{id:"dlg-tabs",group:"Menus and dialogs",title:"Dialog pages",keys:["[","]"],scope:"dialog",own:!0,slots:["Previous","Next"]},{id:"dlg-fields",group:"Menus and dialogs",title:"Next control",keys:["\u21E5"],scope:"dialog",fixed:!0},{id:"dlg-choice",group:"Menus and dialogs",title:"Change a choice",keys:["\u2190","\u2192"],scope:"dialog",fixed:!0}];var Ts="bfb-keys-v1",zs=e=>!!e&&typeof e=="object"&&!Array.isArray(e)&&Object.values(e).every(t=>Array.isArray(t)&&t.every(a=>typeof a=="string")),Ic=Ke(Ts,{},zs),Cs=new Map(qe.map(e=>[e.id,[...e.keys]])),As=new Map(qe.map(e=>[e.id,[...e.keys]])),_c=new Map(qe.map(e=>[e.id,e])),Hs="1\u20269",Oa=e=>Cs.get(e)??[],Yt=e=>As.get(e)??[],Os=e=>Yt(e).join(`
`)!==Oa(e).join(`
`);function Pe(e,t){let a=Yt(e.id),r=Oa(e.id);for(let n=0;n<a.length;n++){let i=r[n]??r[0]??t;if(a[n].endsWith(Hs)){let s=t.slice(-1);if(/[1-9]/.test(s)&&t===a[n].slice(0,-3)+s)return i.slice(0,-3)+s}else if(a[n]&&a[n]===t)return i}return""}var Sn={"\u2318":"metaKey","\u21E7":"shiftKey","\u2325":"altKey","\u2303":"ctrlKey"},qs={"\u2191":"ArrowUp","\u2193":"ArrowDown","\u2190":"ArrowLeft","\u2192":"ArrowRight","\u21A9":"Enter","\u232B":"Backspace"},Mn=new WeakSet,En=e=>Mn.has(e);function Ps(e){let t={bubbles:!0,cancelable:!0},a=e;for(;a.length>1&&Sn[a[0]];)t[Sn[a[0]]]=!0,a=a.slice(1);t.key=qs[a]??(/^[A-Z]$/.test(a)&&!t.shiftKey?a.toLowerCase():a),/^[a-z0-9]$/i.test(a)&&(t.code=/\d/.test(a)?`Digit${a}`:`Key${a.toUpperCase()}`);let r=new KeyboardEvent("keydown",t);return Mn.add(r),r}function Ln(e,t,a){let r=qe.filter(i=>!i.own&&!i.fixed&&Os(i.id)&&a(i)),n=r.map(i=>Pe(i,t)).find(Boolean);return!n&&!r.some(i=>Oa(i.id).includes(t))?!1:(e.preventDefault(),e.stopImmediatePropagation(),n&&(e.target??document).dispatchEvent(Ps(n)),!0)}function Ze(e,t,a={}){let r=a.hintHtml??(a.hint?g(a.hint):""),n=(a.actions??[]).map(i=>`<button type="button" class="btn" data-size="sm" data-variant="outline"${i.id?` id="${i.id}"`:""}${i.a?` data-a="${i.a}"`:""} title="${g(i.title)}">${i.icon??""}<span>${g(i.label)}</span></button>`).join("");return`<div class="empty" data-state="${e}"${a.inline?" data-inline":' role="status"'}${a.indent!==void 0?` data-indent style="--depth:${a.indent}"`:""}>`+(a.icon?`<span class="empty-ico">${a.icon}</span>`:"")+`<p class="empty-t">${g(t)}</p>`+(r?`<p class="empty-h">${r}</p>`:"")+(n?`<div class="empty-a">${n}</div>`:"")+"</div>"}var Tn={a:"clear",label:"Clear filter",title:"Show everything again"};var Da=new Map;function fe(e,t,a){Da.set(e,{run:t,when:a})}function ft(e){let t=Da.get(e);return!!t&&(!t.when||t.when())}function Ge(e,t){return ft(e)?(Da.get(e).run(t),!0):!1}var Ds={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Enter:"\u21A9",Backspace:"\u232B",Delete:"\u232B",Escape:"Esc"," ":"Space",Tab:"\u21E5",PageUp:"PgUp",PageDown:"PgDn",Home:"Home",End:"End"},zn={"{":"[","}":"]","~":"`"},js=typeof navigator>"u"||/Mac|iPhone|iPad/.test(navigator.platform);function Ns(e){let t=js?e:{key:e.key,code:e.code,shiftKey:e.shiftKey,altKey:e.altKey,metaKey:e.metaKey||e.ctrlKey,ctrlKey:!1},a=Ds[t.key],r=a??t.key,n=t.shiftKey;return a||(zn[r]?(r=zn[r],n=!0):/^[a-z]$/i.test(r)?(/^[A-Z]$/.test(r)&&!t.metaKey&&(n=!0),r=n||t.metaKey?r.toUpperCase():r.toLowerCase()):r.length===1&&(n=!1)),t.altKey&&/^(Key[A-Z]|Digit\d)$/.test(t.code)&&(r=t.code.slice(-1)),(t.metaKey?"\u2318":"")+(t.ctrlKey?"\u2303":"")+(t.altKey?"\u2325":"")+(n?"\u21E7":"")+r}var Hn=()=>({scopes:new Set(["any"]),typing:!1,blocked:!1});function On(e){Hn=e}var At=qe.filter(e=>e.own),Cn=new Set(["\u2191","\u2193","\u2190","\u2192","\u21A9","Space","\u232B","Home","End"]),Rs=e=>qe.some(t=>t.scope==="preview"&&!!Pe(t,e)),An=e=>e.replace(/^[⌘⌃⌥⇧]+/,""),Jt=(e,t,a="")=>{let r=e.scope??"any";return r==="preview"&&t.widget&&Cn.has(An(a))?!1:r!=="any"?t.scopes.has(r):!t.scopes.has("any")||t.widget&&Cn.has(An(a))?!1:!t.scopes.has("preview")||e.over===!0||a&&e.over?.includes(Pe(e,a))?!0:!!t.docked&&!!a&&!Rs(a)},Pa="",qa=null,Ve=null;function pt(e){if(Pa=e,qa&&clearTimeout(qa),!e){Ve?.remove(),Ve=null;return}qa=setTimeout(()=>pt(""),1600),Ve||(Ve=document.createElement("div"),Ve.className="fe-chord",(document.getElementById("fe")??document.body).appendChild(Ve),Bt(Ve));let t=At.filter(a=>ft(a.id)&&a.keys.some(r=>r.startsWith(e+" ")));Ve.innerHTML=`<kbd>${g(e)}</kbd><span>then</span>${t.slice(0,8).map(a=>`<span class="fe-chord-o"><kbd>${g(a.keys.find(r=>r.startsWith(e+" ")).slice(e.length+1))}</kbd>${g(a.title)}</span>`).join("")}`}function Is(e){let t=Hn(),a=Ns(e),r=document.activeElement;if(Yt("palette").includes(a)&&(/^[⌘⌃⌥]/.test(a)||!t.typing)&&!(r?.id==="fe-ed-src"||r?.isContentEditable))return e.preventDefault(),Ge("palette");if(t.blocked||a==="Esc"&&Nr())return pt(""),!1;if(Ln(e,a,c=>t.scopes.has(c.scope??"any")))return pt(""),!0;if(t.typing){pt("");let c=At.find(m=>m.field&&Pe(m,a)&&Jt(m,t,a)&&ft(m.id));return c?(e.preventDefault(),e.stopImmediatePropagation(),Ge(c.id,Pe(c,a)),!0):!1}if(Pa){let c=`${Pa} ${a}`;pt("");let m=At.filter(k=>Pe(k,c)&&Jt(k,t,c)&&ft(k.id)),b=m.find(k=>(k.scope??"any")!=="any")??m[0];return b&&Ge(b.id,Pe(b,c))?(e.preventDefault(),e.stopImmediatePropagation(),!0):!1}let i=At.filter(c=>Pe(c,a)&&Jt(c,t,a)&&ft(c.id)),s=i.find(c=>(c.scope??"any")!=="any")??i[0];return s?(e.preventDefault(),e.stopImmediatePropagation(),Ge(s.id,Pe(s,a)),!0):At.some(c=>Jt(c,t,a+" ")&&ft(c.id)&&c.keys.some(m=>m.startsWith(a+" ")))?(e.preventDefault(),e.stopImmediatePropagation(),pt(a),!0):!1}function ja(e){document.addEventListener("keydown",t=>{t.defaultPrevented||En(t)||e?.(t)||Is(t)},!0)}var _s=[];function qn(e){_s.push(e)}var Qc=[{id:"all",label:"All",icon:be.apps},{id:"actions",label:"Actions",icon:y.keyboard},{id:"tabs",label:"Tabs",icon:be.tabset},{id:"saved",label:"Saved",icon:be.bm},{id:"recent",label:"Recent",icon:be.recent},{id:"notes",label:"Notes",icon:y.notes},{id:"here",label:"Here",icon:be.folder},{id:"comments",label:"Comments",icon:y.comment},{id:"chats",label:"Chats",icon:y.ai}];var ep={feedback:y.bug,keys:y.keyboard,settings:be.gear,hints:y.keyboard,sidebar:y.preview,theme:y.appearance,esc:y.close,up:y.prev,home:be.home,path:y.link,"goto-bg":y.link,"note-rename":y.rename,"note-delete":y.trash,"open-pick":y.folderOpen,save:be.bm,terminal:y.terminal,"terminal-copy":y.copy,"area-next":y.stack,"area-prev":y.stack,"to-listing":y.list,"to-sidebar":y.preview,"to-tabs":y.tab,"to-toolbar":y.stack,"to-path":y.link,"lens-places":be.home,"lens-saved":be.bm,"lens-notes":y.notes,"lens-recent":be.recent,"lens-search":be.search,"search-large":be.search,"lens-ask":y.ai,"lens-docs":y.comment,"open-bg":y.tab,"open-chrome":y.external,menu:y.list,"select-all":y.task,"copy-paths":y.copy,"copy-path":y.copy,"copy-name":y.copy,filter:be.search,"new-note":y.add,"new-note-clip":y.add,"new-note-path":y.add,"tree-open":y.folderOpen,"tree-close":be.folder,deep:y.stack,"view-details":y.table,"view-list":y.list,"view-tree":y.contents,"view-tiles":be.apps,"view-icons":y.image,"sort-name":y.contents,"sort-date":y.clock,"sort-size":y.data,"sort-type":y.file,"sort-rev":y.rotate,group:y.stack,"filter-panel":be.search,hidden:y.eye,"zoom-in":y.zoomIn,"zoom-out":y.zoomOut,"zoom-reset":y.actualSize,"tab-keep":y.tab,"tab-close":y.close,"tab-pin":y.pin,"tab-step":y.next,"tab-reopen":y.reset,"tab-left":y.prev,"tab-right":y.next,"tab-list":y.list,"pv-dock":y.preview,"pv-list":y.list,"dp-one":y.image,"dp-shot":y.next,"pv-copy":y.copy,"pv-comments":y.comment,"pv-ask":y.ai,"pv-tab":y.tab,"pv-open":y.external,"fp-raw":y.fmtCode,"fp-edit":y.rename,"fp-find":be.search,"fp-toc":y.contents,"fp-tab":y.contents,"fp-width":y.fit,"fp-comments":y.comment,"fp-comment":y.comment,"fp-cm-reply":y.comment,"fp-cm-step":y.comment};function Pn(e){let t;try{t=JSON.parse(e)}catch{return null}if(!t||typeof t!="object")return null;let a=t;return Array.isArray(a.decisions)||Array.isArray(a.sections)?a:null}var Xt=e=>e.noneCode||"z";function Ht(e){let t={picks:{},agree:{},notes:{},endNotes:""};for(let a of e.decisions??[]){let r=a.options.find(n=>n.rec)??a.options[0];r&&(t.picks[a.id]=r.code),a.note&&(t.notes[a.id]=a.note)}for(let a of e.sections??[])t.agree[a.id]=!0,a.note&&(t.notes[a.id]=a.note);return t}function Na(e,t){let a=Ht(e);if(!t)return a;for(let r of e.decisions??[]){let n=t.picks?.[r.id];n&&(r.options.some(i=>i.code===n)||r.none&&n===Xt(r))&&(a.picks[r.id]=n)}for(let r of e.sections??[])typeof t.agree?.[r.id]=="boolean"&&(a.agree[r.id]=t.agree[r.id]);for(let[r,n]of Object.entries(t.notes??{}))typeof n=="string"&&(a.picks[r]!==void 0||a.agree[r]!==void 0)&&(a.notes[r]=n);return typeof t.endNotes=="string"&&(a.endNotes=t.endNotes),a}function Zt(e,t,a){let r=Ht(e);if(a in t.picks&&t.picks[a]!==r.picks[a]||a in t.agree&&t.agree[a]!==r.agree[a])return"changed";let i=(t.notes[a]??"").trim();return i&&i!==(r.notes[a]??"").trim()?"noted":null}function Qt(e,t){let a=[...(e.decisions??[]).map(n=>n.id),...(e.sections??[]).map(n=>n.id)],r=a.filter(n=>Zt(e,t,n)).length;return{items:a.length,flagged:r,asDrafted:r===0&&!t.endNotes.trim()}}var Dn=e=>"bfb-dp-answers:"+(e.storageKey||e.title||"untitled");function jn(e,t){let a={d:{},dnotes:{},screens:{},endnotes:t.endNotes};for(let r of e.decisions??[])t.picks[r.id]&&(a.d[r.id]=t.picks[r.id]),a.dnotes[r.id]=t.notes[r.id]??"";for(let r of e.sections??[])a.screens[r.id]={agree:t.agree[r.id]!==!1,note:t.notes[r.id]??""};return a}function Nn(e,t){let a={picks:{...t.d??{}},agree:{},notes:{},endNotes:t.endnotes??""};for(let r of e.decisions??[])a.notes[r.id]=t.dnotes?.[r.id]??"";for(let r of e.sections??[]){let n=t.screens?.[r.id];a.agree[r.id]=n?.agree!==!1,a.notes[r.id]=n?.note??""}return Na(e,a)}function Rn(e,t){let a=[],r=e.decisions??[];r.length&&a.push(r.map(i=>i.id+(t.picks[i.id]??"?")).join(" "));let n=[];for(let i of r)(t.notes[i.id]??"").trim()&&n.push(`${i.id}: ${t.notes[i.id].trim()}`);for(let i of e.sections??[]){let s=(t.notes[i.id]??"").trim();(t.agree[i.id]===!1||s)&&n.push(`${i.id}: ${t.agree[i.id]===!1?"DISAGREE":"agree"}${s?` (${s})`:""}`)}return n.length&&a.push("notes (not composed, host down):",...n),t.endNotes.trim()&&a.push("notes:",t.endNotes.trim()),a.join(`
`)}function In(e,t){let a=Ht(e),r=(e.decisions??[]).map(i=>{let s=t.picks[i.id]??"",c=i.options.find(m=>m.code===s)?.label??(i.none&&s===Xt(i)?i.noneLabel||"None of these":s);return{id:i.id,code:s,label:c,moved:s!==a.picks[i.id]}}),n=[];for(let i of e.decisions??[])(t.notes[i.id]??"").trim()&&n.push(`${i.id}: ${t.notes[i.id].trim()}`);for(let i of e.sections??[]){let s=(t.notes[i.id]??"").trim();t.agree[i.id]===!1?n.push(`${i.title||i.id}: disagreed${s?`, ${s}`:""}`):s&&n.push(`${i.title||i.id}: ${s}`)}return{picks:r,lines:n}}function _n(e){return`<input type="checkbox" role="switch" class="fe-switch${e.small?" sm":""}${e.cls?" "+e.cls:""}"${e.id?` id="${e.id}"`:""} title="${g(e.title)}" aria-label="${g(e.label??e.title)}"${e.checked?" checked":""}>`}var Ot='<span class="fe-grip" title="Drag for more room" aria-hidden="true"></span>';var Fs=[{id:"zed",label:"Open in Zed"},{id:"vscode",label:"Open in VS Code"},{id:"cursor",label:"Open in Cursor"},{id:"finder",label:"Show in Finder"}],Bs=`Show contents (files): cat
Run with bash (files): bash
Add to VS Code: & code --add`,Ws=`Show contents: cat
Run with bash: bash
Add to VS Code: & code --add`;function Ks(e){return(typeof e!="string"||e===Ws?Bs:e).split(`
`).map(t=>t.trim()).filter(Boolean).flatMap(t=>{let a=t.indexOf(":");if(a<1)return[];let r=t.slice(0,a).trim(),n=/\s*\(files\)$/i.test(r),i=r.replace(/\s*\(files\)$/i,""),s=t.slice(a+1).trim(),c=!s.startsWith("&");return c||(s=s.slice(1).trim()),i&&s?[{name:i,cmd:s,terminal:c,...n?{filesOnly:n}:{}}]:[]})}function Fn(e){if(!Array.isArray(e.openWith))return Ks(e.openWithCmds);let t=new Set;return e.openWith.filter(a=>!!a&&typeof a.name=="string"&&typeof a.cmd=="string"&&!Vs(a)).filter(a=>{let r=a.name.trim().toLowerCase();return!t.has(r)&&!!t.add(r)}).map(a=>({name:a.name,cmd:a.cmd,terminal:a.terminal!==!1,...a.filesOnly?{filesOnly:!0}:{},...typeof a.color=="string"?{color:a.color}:{}}))}function Vs(e,t=[]){let a=e.name.trim(),r=e.cmd.trim();if(!a)return"Needs a name";if(!r)return"Needs a command";if(/[\n\r]/.test(e.cmd))return"Keep it to one line";if(r.startsWith("&"))return"Use the Window switch instead of &";if(t.some(s=>s.name.trim().toLowerCase()===a.toLowerCase()))return"Another command has this name";let n="",i=!1;for(let s=0;s<r.length;s++){let c=r[s];if(n)c===n[0]?n="":c==="\\"&&(n==='"'||n==="'$")&&s++;else if(c==="\\"){if(s===r.length-1)return"Ends in a backslash";s++}else if(c==="$"&&r[s+1]==="'")n="'$",s++;else if(c==='"'||c==="'")n=c;else if(c==="#"&&(s===0||/\s/.test(r[s-1]))){i=!0;break}}return n?"A quote is left open":i?"A # comment would hide the path":/[;|&]\s*$/.test(r)?"Ends in ; | or &, so the path is lost":""}var Gs=e=>`<i class="fe-ow-dot" style="--c:${Vr(e)}" aria-hidden="true"></i>`;function Us(e,t=!1){return Fs.map(a=>`<div class="row fe-ctx-item" data-act="ow:${a.id}">${y.external}<span>${a.label}</span></div>`).join("")+e.map((a,r)=>t&&a.filesOnly?"":`<div class="row fe-ctx-item" data-act="ow:#${r}" title="${g(a.cmd)} <path>${a.terminal?", in Ghostty":", in the background"}">${a.color?Gs(a.color):y.terminal}<span>${g(a.name)}</span></div>`).join("")}function Ys(e,t,a,r){let n=e.replace(/^ow:/,""),i=n.startsWith("#")?a[Number(n.slice(1))]:null,s=i?{action:"run_with",path:t,cmd:i.cmd,terminal:i.terminal}:{action:"open_with",path:t,target:n};chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:"com.better_file_browser.ghostty",payload:s},c=>{chrome.runtime.lastError||!c?.ok?r("Could not open it. Is the launcher installed (native/install.sh)?"):c.response?.success===!1&&r(`Could not open it: ${c.response.error}`)})}function Bn(e,t){return`<span class="fe-split"><button type="button" class="btn" data-icon ${e} title="Open in the default app">${y.external}</button><button type="button" class="btn fe-split-more" data-icon ${t} title="Other ways to open it" aria-label="Other ways to open it" aria-haspopup="menu">${y.chevronDown}</button></span>`}function Wn(e,t,a,r,n){let i=document.createElement("div");i.className="fe-ctx fe-export-menu",i.innerHTML=Us(r,a);let s=Ce(i,{kind:"popover",anchor:e,align:"end",role:"menu",group:"menu",label:"Open with"});i.addEventListener("click",c=>{let m=c.target.closest("[data-act]")?.dataset.act;m&&(s.close("pick"),Ys(m,t,r,n))})}var Js={fit:!0,zoom:1,rot:0,flip:!1};function Ia(e,t,a){return a%180===0?{w:e,h:t}:{w:t,h:e}}function Xs(e,t,a,r,n){let i=Ia(e,t,a);return!i.w||!i.h?1:Math.min(1,Math.max(r-32,1)/i.w,Math.max(n-32,1)/i.h)}var Kn=1.25,Vn=e=>Math.min(16,Math.max(.05,e));function Zs(e,t=!1){let a=t?e*16:e;return Math.exp(-Math.max(-30,Math.min(30,a))*.01)}function Qs(e){return`translate(-50%,-50%) scaleX(${e.flip?-1:1}) rotate(${e.rot}deg)`}var Ue=(e,t,a)=>`<button class="btn" data-icon data-img="${e}" title="${g(a)}" aria-label="${g(a)}">${t}</button>`,Ra='<span class="bar-sep" aria-hidden="true"></span>';function Gn(e,t){e.innerHTML=`
    <div class="bar fe-ql-imgbar" role="toolbar" aria-label="Image tools">
      ${Ue("in",y.zoomIn,"Zoom in")}
      ${Ue("out",y.zoomOut,"Zoom out")}
      ${Ue("fit",y.fit,"Fit the picture in the panel")}
      ${Ue("actual",y.actualSize,"Show at 100%")}
      ${Ra}
      ${Ue("rotate",y.rotate,"Turn a quarter clockwise")}
      ${Ue("flip",y.flip,"Mirror left to right")}
      ${Ra}
      ${Ue("copy",y.copyImage,"Copy the picture as shown")}
      ${Ra}
      ${t.openMore?Bn('data-img="open"','data-img="open-more"'):Ue("open",y.external,"Open in the default app")}
    </div>
    <div class="fe-ql-imgstage"><div class="fe-ql-imgsizer"><img class="fe-ql-img" src="${g(t.href)}" alt="${g(t.name)}" draggable="false"></div></div>
    <div class="fe-ql-dim"></div>`;let a=e.querySelector(".fe-ql-imgstage"),r=e.querySelector(".fe-ql-imgsizer"),n=e.querySelector("img.fe-ql-img"),i=e.querySelector(".fe-ql-dim"),s={...t.start?.view??Js},c=()=>({w:n.naturalWidth,h:n.naturalHeight}),m=()=>s.fit?Xs(c().w,c().h,s.rot,a.clientWidth,a.clientHeight):s.zoom,b=()=>{let d=c();if(!d.w)return;let f=m(),u=Ia(d.w*f,d.h*f,s.rot);r.style.width=`${u.w}px`,r.style.height=`${u.h}px`,n.style.width=`${d.w*f}px`,n.style.height=`${d.h*f}px`,n.style.transform=Qs(s),i.textContent=`${d.w} \xD7 ${d.h} \xB7 ${Math.round(f*100)}%`,e.dataset.zoom=String(Math.round(f*100)),e.dataset.rot=String(s.rot),e.dataset.flip=s.flip?"1":"0",a.classList.toggle("can-pan",a.scrollWidth>a.clientWidth||a.scrollHeight>a.clientHeight)},k=()=>{b(),t.start&&(a.scrollLeft=t.start.left,a.scrollTop=t.start.top)};n.complete?k():n.addEventListener("load",k,{once:!0}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{s.fit&&b()}).observe(a);let x=(d,f,u)=>{let S=r.getBoundingClientRect(),$=S.width?(f-S.left)/S.width:.5,M=S.height?(u-S.top)/S.height:.5;s=d,b();let T=r.getBoundingClientRect();a.scrollLeft+=T.left+$*T.width-f,a.scrollTop+=T.top+M*T.height-u},v=()=>{let d=a.getBoundingClientRect();return[d.left+d.width/2,d.top+d.height/2]},L=async()=>{try{let d=await new Promise(K=>chrome.runtime.sendMessage({type:"bfb-fetch-image",url:new URL(t.href,location.href).href},j=>K(j??{ok:!1,error:"no reply"})));if(!d.ok||!d.base64)throw new Error(d.error||"could not read the image");let f=Uint8Array.from(atob(d.base64),K=>K.charCodeAt(0)),u=URL.createObjectURL(new Blob([f],{type:d.type||"image/png"})),S=new Image;await new Promise((K,j)=>{S.onload=K,S.onerror=()=>j(new Error("cannot decode the image")),S.src=u});let $={w:S.naturalWidth,h:S.naturalHeight},M=Ia($.w,$.h,s.rot),T=document.createElement("canvas");T.width=M.w,T.height=M.h;let q=T.getContext("2d");q.translate(M.w/2,M.h/2),q.scale(s.flip?-1:1,1),q.rotate(s.rot*Math.PI/180),q.drawImage(S,-$.w/2,-$.h/2),URL.revokeObjectURL(u);let I=await new Promise(K=>T.toBlob(K,"image/png"));if(!I)throw new Error("could not encode the image");await navigator.clipboard.write([new ClipboardItem({"image/png":I})]),kt(e.querySelector('[data-img="copy"]'))}catch(d){t.notify(_e(d,"Copying the image"))}},H=d=>{if(d==="in"||d==="out"){x({...s,zoom:Vn(m()*(d==="in"?Kn:1/Kn)),fit:!1},...v());return}else if(d==="fit")s={...s,fit:!0};else if(d==="actual"){x({...s,zoom:1,fit:!1},...v());return}else if(d==="rotate")s={...s,rot:(s.rot+90)%360};else if(d==="flip")s={...s,flip:!s.flip};else if(d==="copy"){L();return}else if(d==="open"){t.openNative(t.path).then(f=>{f||t.notify("Open in app needs the native host: run native/install.sh")});return}b()};return e.querySelector(".fe-ql-imgbar").addEventListener("click",d=>{let f=d.target.closest("[data-img]");f?.dataset.img==="open-more"?t.openMore?.(f):f&&H(f.dataset.img)}),a.addEventListener("wheel",d=>{(d.ctrlKey||d.metaKey)&&(d.preventDefault(),x({...s,zoom:Vn(m()*Zs(d.deltaY,d.deltaMode===1)),fit:!1},d.clientX,d.clientY))},{passive:!1}),a.addEventListener("pointerdown",d=>{if(d.button!==0||!a.classList.contains("can-pan"))return;let f=d.clientX,u=d.clientY;a.setPointerCapture(d.pointerId),a.classList.add("panning");let S=M=>{a.scrollLeft-=M.clientX-f,a.scrollTop-=M.clientY-u,f=M.clientX,u=M.clientY},$=()=>{a.classList.remove("panning"),a.removeEventListener("pointermove",S),a.removeEventListener("pointerup",$),a.removeEventListener("pointercancel",$)};a.addEventListener("pointermove",S),a.addEventListener("pointerup",$),a.addEventListener("pointercancel",$)}),a.addEventListener("dblclick",d=>{if(!s.fit){s={...s,fit:!0},b();return}x({...s,fit:!1,zoom:m()<1?1:2},d.clientX,d.clientY)}),{state:()=>({view:{...s},left:a.scrollLeft,top:a.scrollTop})}}(()=>{let e=d=>String(d).replace(/[&<>"]/g,f=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[f]),t=d=>e(d).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>"),a=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,r={find:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',out:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 8h9"/></svg>',in:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 8h9M8 3.5v9"/></svg>',width:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 3v10M14 3v10M4.5 8h7M6 6l-2 2 2 2M10 6l2 2-2 2"/></svg>',all:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg>',copy:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M3 10.5V3.8C3 3.4 3.4 3 3.8 3h6.7"/></svg>',save:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>',expand:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"/></svg>',reset:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.5-3.6M3 2.5v2.5h2.5"/></svg>'},n=d=>`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;Object.assign(r,{tidy:n('<rect x="1.5" y="2" width="5.5" height="3.5" rx="1"/><rect x="9" y="10.5" width="5.5" height="3.5" rx="1"/><path d="M4.25 5.5v2.75h7.5v2.25"/>'),packed:n('<rect x="5.25" y="2" width="5.5" height="3.5" rx="1"/><rect x="1.5" y="10.5" width="5" height="3.5" rx="1"/><rect x="9.5" y="10.5" width="5" height="3.5" rx="1"/><path d="M6.8 5.5 4.2 10.5M9.2 5.5l2.6 5"/>'),down:n('<path d="M8 2.5v11M4 9.5l4 4 4-4"/>'),right:n('<path d="M2.5 8h11M9.5 4l4 4-4 4"/>'),curved:n('<path d="M2.5 13.5C2.5 6.5 13.5 9.5 13.5 2.5"/>'),square:n('<path d="M2.5 13.5V10a2 2 0 0 1 2-2h7a2 2 0 0 0 2-2V2.5"/>'),navigate:n('<path d="M3.5 2.5 12.5 7l-4 1.2-1.7 4.3z"/>'),focus:n('<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2"/>'),walk:n('<path d="M3.5 3.5v9l6.5-4.5z"/><path d="M12.5 3.5v9"/>'),look:n('<path d="M8 2.5a5.5 5.5 0 1 0 0 11c.9 0 1.3-.6 1.3-1.2 0-.8-.6-1-.6-1.8 0-.6.5-1 1.1-1h1.4a2.3 2.3 0 0 0 2.3-2.3c0-2.6-2.5-4.7-5.5-4.7z"/><circle cx="5.3" cy="7.2" r=".7"/><circle cx="7.6" cy="5.1" r=".7"/><circle cx="10.4" cy="5.7" r=".7"/>'),panel:n('<rect x="2" y="2.5" width="12" height="11" rx="1.5"/><path d="M10 2.5v11"/>'),code:n('<path d="M6 4.5 2.5 8 6 11.5M10 4.5l3.5 3.5-3.5 3.5"/>'),caret:'<svg class="dl-caret" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6.5 8 9.5l3-3"/></svg>',close:n('<path d="M4 4l8 8M12 4l-8 8"/>'),diagram:n('<rect x="1.5" y="2" width="5.5" height="4" rx="1"/><rect x="9" y="10" width="5.5" height="4" rx="1"/><path d="M4.25 6v2.5a1.5 1.5 0 0 0 1.5 1.5H9"/>'),fsvg:n('<circle cx="3.5" cy="12.5" r="1.5"/><circle cx="12.5" cy="3.5" r="1.5"/><path d="M5 12.5c4 0 2-9 6-9"/>'),fpng:n('<rect x="2" y="3" width="12" height="10" rx="1.5"/><circle cx="6" cy="6.5" r="1.2"/><path d="m2.5 12 4-3.5 2.5 2 2-1.5 3 2.5"/>'),fpdf:n('<path d="M4 2h5.5L12.5 5v9H4z"/><path d="M9.5 2v3h3M6 9h4.5M6 11.5h3"/>'),fmd:n('<rect x="1.5" y="3.5" width="13" height="9" rx="1.5"/><path d="M4 10.5v-5l2 2.5 2-2.5v5M11.5 5.5v5M10 9l1.5 1.5L13 9"/>'),ftxt:n('<path d="M3 4h10M3 7h10M3 10h7M3 13h5"/>')});let i=d=>String(d??"").replace(/<br\s*\/?>/gi," \xB7 ").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim(),s=d=>String(d??"").split(/<br\s*\/?>/i).map(i).filter(Boolean),c=d=>d.replace(/^[^\p{L}\p{N}]+/u,""),m=0,b=null;function k(d){let f=(d??"").split(`
`),u=[],S=[],$="",M=null,T=[],q=_=>_.toLowerCase().replace(/[^\w\- ]+/g,"").trim().replace(/ /g,"-");for(let _=0;_<f.length;_++){let B=f[_];if(M!==null){B.startsWith("```")?(S.push({section:$,lang:M,lines:T}),M=null,T=[]):T.push(B);continue}if(B.startsWith("```")){M=B.slice(3).trim();continue}let ee=B.match(/^#{1,4}\s+(.*)/);if(ee){$=ee[1].trim();continue}if(B.startsWith("|")&&f[_+1]&&/^\|[\s:|-]+\|$/.test(f[_+1].trim())){let V=Y=>Y.trim().replace(/^\||\|$/g,"").split("|").map(te=>te.trim()),re={section:$,anchor:q($),headers:V(B),rows:[]};for(_+=2;_<f.length&&f[_].startsWith("|");_++)re.rows.push(V(f[_]));_--,u.push(re)}}let I=S.find(_=>!_.lang&&_.lines.some(B=>B.includes("\u25BC")))?.lines??[],K=u.find(_=>/legend/i.test(_.section)),j=new Map((K?.rows??[]).map(_=>[_[1]?.toLowerCase(),{mark:_[0],name:_[1],meaning:_[2]}])),U=_=>new RegExp(`(^|[^\\w])${_}([^\\w]|$)`);return{legend:j,rowsFor(_){if(!_)return[];let B=U(_);return u.filter(ee=>ee!==K).flatMap(ee=>ee.rows.filter(V=>V.some(re=>B.test(re))).map(V=>({t:ee,r:V})))},pathFor(_){if(!_)return[];let B=U(_),ee=I.findIndex(re=>B.test(re));if(ee<0)return[];let V=[];for(let re=ee+1;re<I.length&&/^\s+[│├]/.test(I[re]);re++){let Y=I[re].replace(/[│├└─]+/g," ").replace(/\s*▶\s*/g," \u2192 ").replace(/\s+/g," ").trim();Y&&V.push(Y)}return V}}}function x(d){if(d.length<3)return"M"+d.map(T=>`${T.x},${T.y}`).join("L");let f=`M${d[0].x},${d[0].y}`,u=d[0].x,S=d[0].y,$=d[1].x,M=d[1].y;f+=`L${(5*u+$)/6},${(5*S+M)/6}`;for(let T=2;T<d.length;T++){let{x:q,y:I}=d[T];f+=`C${(2*u+$)/3},${(2*S+M)/3} ${(u+2*$)/3},${(S+2*M)/3} ${(u+4*$+q)/6},${(S+4*M+I)/6}`,u=$,S=M,$=q,M=I}return f+=`C${(2*u+$)/3},${(2*S+M)/3} ${(u+2*$)/3},${(S+2*M)/3} ${$},${M}`,f}function v(d,f=12){let u=`M${d[0].x},${d[0].y}`;for(let $=1;$<d.length-1;$++){let M=d[$-1],T=d[$],q=d[$+1],I=Math.hypot(T.x-M.x,T.y-M.y),K=Math.hypot(q.x-T.x,q.y-T.y),j=Math.min(f,I/2,K/2);if(!j){u+=`L${T.x},${T.y}`;continue}u+=`L${T.x+(M.x-T.x)/I*j},${T.y+(M.y-T.y)/I*j}Q${T.x},${T.y} ${T.x+(q.x-T.x)/K*j},${T.y+(q.y-T.y)/K*j}`}let S=d[d.length-1];return u+`L${S.x},${S.y}`}let L=d=>{let f=5381;for(let u=0;u<d.length;u++)f=(f<<5)+f+d.charCodeAt(u)|0;return(f>>>0).toString(36)+d.length.toString(36)};function H(d,f){let u=++m,S="dl-"+(f.key??"lab")+"-",$=!!f.compact,M=f.store??{get(o,l){try{let p=localStorage.getItem(S+o);return p==null?l:JSON.parse(p)}catch{return l}},set(o,l){try{localStorage.setItem(S+o,JSON.stringify(l))}catch{}}},T=typeof f.mermaid=="function"?null:f.mermaid??window.mermaid,q=async()=>(T||(T=await f.mermaid()),T.__dlInit||(T.initialize({startOnLoad:!1,securityLevel:"strict"}),T.__dlInit=!0),T.__dlPrimed||(await T.mermaidAPI.getDiagramFromText(f.src).catch(()=>{}),T.__dlPrimed=!0),T),I=L(f.src),K=(f.src.match(/^\s*(?:flowchart|graph)\s+(TB|TD|BT|RL|LR)\b/m)?.[1]??"TD").replace("TB","TD"),j={layout:M.get("layout","elk"),dir:M.get("dir",K),look:M.get("look","classic"),style:M.get("style","soft"),edges:M.get("edges","curved"),mode:$?"navigate":M.get("mode","navigate")},U=k(f.md),_=(o,l,p)=>`<div class="dl-seg" data-opt="${o}" role="group" aria-label="${l}">${p.map(([h,w,C])=>`<button type="button" data-v="${h}" title="${e(l+": "+C)}" aria-label="${e(C)}">${w}</button>`).join("")}</div>`,B=(o,l,p,h="",w="")=>`<button type="button" class="dl-act${h?"":" dl-icon"}" data-act="${o}" title="${e(p)}" aria-label="${e(p)}"${w}>${l}${h}</button>`,ee=(o,l,p,h)=>`<div class="dl-menu" data-menu="${o}"><button type="button" class="dl-act dl-menu-btn" aria-haspopup="menu" aria-expanded="false" title="${e(p)}" aria-label="${e(p)}">${l}${r.caret}</button><div class="dl-menu-list" role="menu" hidden>${h}</div></div>`,V=(o,l,p,h)=>`<button type="button" role="menuitem" ${o} title="${e(h)}">${l}<span><b>${e(p)}</b><small>${e(h)}</small></span></button>`,re=(o,l,p)=>`<div class="dl-menu-sec" data-opt="${o}" role="group" aria-label="${l}"><h4>${l}</h4>${p.map(([h,w,C])=>`<button type="button" role="menuitemradio" data-v="${h}" title="${e(C)}"><span><b>${e(w)}</b><small>${e(C)}</small></span></button>`).join("")}</div>`,Y=[["svg",r.fsvg,"SVG","The picture, sharp at any size"],["png",r.fpng,"PNG","The picture as an image, twice the size"],["pdf",r.fpdf,"PDF","One page holding the picture"],["md",r.fmd,"Markdown","The mermaid in a fenced block, to paste in a doc"],["txt",r.ftxt,"Text","The mermaid source alone"]],te=f.themeHost??document.documentElement,ne=()=>{d.dataset.tone=te.dataset.theme==="light"?"light":"dark"};ne(),d.classList.add("dl"),d.classList.toggle("dl-compact",$),(f.panel===!1||$)&&d.classList.add("dl-nopanel"),f.height&&d.style.setProperty("--dl-height",f.height);let oe=(o,l,p,h)=>`<button type="button" role="tab" data-mode="${o}" title="${e(p+": "+h)}">${l}<b>${p}</b></button>`;d.innerHTML=`
      <div class="dl-top">
        ${f.title?`<div class="dl-title"><span class="dl-title-icon">${f.icon??r.diagram}</span><div><b>${e(f.title)}</b><small class="dl-subtitle">${e(f.subtitle??"")}</small></div></div>`:""}
        ${$?"":`<div class="dl-modes" role="tablist" aria-label="How to read the diagram">
          ${oe("navigate",r.navigate,"Navigate","hover and click steps")}
          ${oe("focus",r.focus,"Focus","one step's part of the flow")}
          ${oe("walkthrough",r.walk,"Walk","step through the flow")}
        </div>`}
        <div class="dl-opts">
          ${_("layout","Layout",[["elk",r.tidy,"Tidy, fewer crossing lines and steps in clear lanes"],["dagre",r.packed,"Compact, mermaid's usual layout: tighter, more lines cross"]])}
          ${_("dir","Flow",[["TD",r.down,"Top to bottom"],["LR",r.right,"Left to right"]])}
          ${_("edges","Lines",[["curved",r.curved,"Curved"],["rounded",r.square,"Square, right angles with rounded corners"]])}
          ${$?"":ee("look",r.look,"Colour and shapes",re("style","Colour",[["soft","Soft","A pale wash of each kind"],["outline","Outline","Plain cards, coloured lines"],["bold","Bold","Solid colours, like sticky notes"]])+re("look","Shapes",[["classic","Classic","Mermaid's classic shapes"],["neo","Neo","Mermaid's newer, rounder shapes"]]))}
        </div>
        <div class="dl-acts">
          ${B("reset",r.reset,"Put moved boxes back",""," disabled")}
          ${(f.tools??[]).map(o=>B(o.act,o.icon,o.title,o.label??"",o.pressed!=null?` aria-pressed="${o.pressed}"`:"")).join("")}
          ${$||f.panel===!1?"":B("panel",r.panel,"Show or hide the side panel","",' aria-pressed="true"')}
          ${B("raw",r.code,"Show the mermaid text","",' aria-pressed="false"')}
          ${B("copy",r.copy,"Copy the mermaid source")}
          ${ee("export",r.save,"Download",Y.map(([o,l,p,h])=>V(`data-export="${o}"`,l,p,h)).join(""))}
          ${f.expand?B("expand",r.expand,"Open large, with the side panel"):""}
          ${f.onClose?B("close",r.close,"Close (Esc)"):""}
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
      <pre class="dl-raw" hidden></pre>`;let X=o=>d.querySelector(o),ge=X(".dl-stage"),se=X(".dl-world"),De=X(".dl-panel"),je=X(".dl-hint");d.addEventListener("pointerenter",()=>{b=u}),d.addEventListener("focusin",()=>{b=u}),(!b||!$)&&(b=u);let E,A=(o,l=!1)=>{let p=X(".dl-toast");p.textContent=o,p.classList.toggle("dl-busy",l),clearTimeout(E),l||(E=setTimeout(()=>{p.textContent="",p.classList.remove("dl-busy")},2200))},z={nodes:new Map,edges:[],out:new Map,in:new Map,classes:{}},ae=o=>c(s(z.nodes.get(o)?.text)[0]??o),ye=o=>s(z.nodes.get(o)?.text).slice(1).join(" \xB7 "),Se=o=>o.classes.find(l=>z.classes[l]);function oa(o,l=0){let p=i(z.nodes.get(o)?.text).match(/\b([A-Z]\d{1,2})\b/);if(p)return{key:p[1],via:null};if(l>1)return{key:null,via:null};for(let h of z.in.get(o)??[]){let w=oa(h.start,l+1);if(w.key)return{key:w.key,via:h.start}}return{key:null,via:null}}let ia=o=>{let l=oa(o);return l.key&&!l.via?l.key:o};async function Io(){let o=await f.cache?.get("m:"+I).catch(()=>null);if(!o){let l=await(await q()).mermaidAPI.getDiagramFromText(f.src);if(o={flow:typeof l.db.getVertices=="function",nodes:[],edges:[],classes:{}},o.flow){let p=l.db.getVertices();for(let w of p instanceof Map?p.values():Object.values(p))o.nodes.push({id:w.id,text:w.text,type:w.type,classes:w.classes??[]});o.edges=l.db.getEdges().map(w=>({id:w.id,start:w.start,end:w.end,text:i(w.text)}));let h=l.db.getClasses();for(let[w,C]of h instanceof Map?h:Object.entries(h)){let R=(C.styles??[]).map(F=>F.match(/^stroke:\s*(#[0-9a-f]{3,8})/i)?.[1]).find(Boolean);R&&(o.classes[w]={name:w,hue:R})}}f.cache?.set("m:"+I,o)}z.flow=o.flow;for(let l of o.nodes)z.nodes.set(l.id,l);z.edges=o.edges,z.classes=o.classes;for(let l of z.edges)(z.out.get(l.start)??z.out.set(l.start,[]).get(l.start)).push(l),(z.in.get(l.end)??z.in.set(l.end,[]).get(l.end)).push(l);d.classList.toggle("dl-plain",!z.flow)}function sa(o,l){let p=new Map([[o,0]]),h=[o],w=new Set;for(;h.length;){let C=h.shift();for(let R of(l==="out"?z.out:z.in).get(C)??[]){let F=l==="out"?R.end:R.start;w.add(R.id),p.has(F)||(p.set(F,p.get(C)+1),h.push(F))}}return{nodes:p,edges:w}}let N={svg:null,nodes:new Map,edges:new Map,base:new Map,boxes0:new Map,boxes:new Map,W:0,H:0},_o=0,Ye={},la=()=>`pos-${j.layout}-${j.dir}-${j.look}`;async function da(){let o=getComputedStyle(d).fontFamily,l=z.flow?{layout:j.layout,look:j.look,theme:"base",themeVariables:{fontFamily:o,fontSize:"13.5px"},flowchart:{padding:16,wrappingWidth:240,nodeSpacing:40,rankSpacing:56}}:{theme:d.dataset.tone==="light"?"default":"dark",themeVariables:{fontFamily:o}},h=`---
config:
`+Object.entries(l).map(([P,W])=>`  ${P}: ${JSON.stringify(W)}`).join(`
`)+`
---
`+(z.flow?f.src.replace(/^(\s*)(flowchart|graph)\s+\w+/m,`$1$2 ${j.dir}`):f.src),w=`s:${L(h)}`,C=P=>typeof P=="string"&&/viewBox="[-\d.]+ [-\d.]+ [1-9]/.test(P),R=await f.cache?.get(w).catch(()=>null);if(!C(R)){try{let P=await q();for(let W=0;W<2&&!C(R);W++)({svg:R}=await P.render(`dl${u}r${++_o}`,h))}catch(P){return se.innerHTML="",xa(P),!1}if(!C(R))return se.innerHTML="",xa(new Error("mermaid drew nothing")),!1;f.cache?.set(w,R)}ge.querySelector(".dl-msg")?.remove(),se.innerHTML=R;let F=se.querySelector("svg"),J=F.viewBox.baseVal;if(F.removeAttribute("style"),F.setAttribute("width",J.width),F.setAttribute("height",J.height),Object.assign(N,{svg:F,W:J.width,H:J.height}),N.nodes.clear(),N.edges.clear(),N.base.clear(),!z.flow)return N.boxes0.clear(),N.boxes.clear(),Nt(),!0;let de="http://www.w3.org/2000/svg";for(let P of F.querySelectorAll("g.node")){let W=P.id.match(/-flowchart-(.+)-\d+$/);if(!W||!z.nodes.has(W[1]))continue;let pe=W[1],le=z.nodes.get(pe),Ee=Se(le);P.dataset.node=pe,Ee&&(P.dataset.k=Ee,P.style.setProperty("--k",z.classes[Ee].hue));for(let we of P.querySelectorAll("[style]"))for(let ot of["fill","stroke","color"])we.style.removeProperty(ot);for(let we of Object.keys(z.classes))P.classList.remove(we);if(le.type==="stadium"&&j.look==="classic"){let we=P.querySelector(":scope > .label-container, :scope > path, :scope > g.basic");if(we){let ot=we.getBBox(),br=document.createElementNS(de,"rect");Object.entries({x:ot.x,y:ot.y,width:ot.width,height:ot.height,class:"dl-term"}).forEach(([ti,ai])=>br.setAttribute(ti,ai)),we.replaceWith(br)}}let xe=P.querySelector(".nodeLabel p")??P.querySelector(".nodeLabel");if(xe){let we=xe.innerHTML.split(/<br\s*\/?>/i);xe.innerHTML=`<span class="dl-t">${we[0]}</span>`+(we.length>1?`<span class="dl-s">${we.slice(1).join("<br>")}</span>`:"")}let bt=(P.getAttribute("transform")??"").match(/translate\(\s*([-\d.e]+)[ ,]+([-\d.e]+)/);N.base.set(pe,bt?{x:+bt[1],y:+bt[2]}:{x:0,y:0}),N.nodes.set(pe,P)}for(let P of F.querySelectorAll('path[data-edge="true"]')){let W=null;try{W=JSON.parse(atob(P.dataset.points))}catch{}P.removeAttribute("marker-end"),P.removeAttribute("marker-start");let pe=document.createElementNS(de,"path");pe.setAttribute("class","dl-head"),pe.setAttribute("d","M0,0 L-8,-4 L-8,4 Z"),P.after(pe);let le=document.createElementNS(de,"path");le.setAttribute("class","dl-ehit"),le.dataset.e=P.dataset.e=pe.dataset.e=P.dataset.id,P.before(le),N.edges.set(P.dataset.id,{path:P,head:pe,hit:le,pts:W,label:null,lpos:null})}for(let P of F.querySelectorAll(".edgeLabel .label[data-id]")){let W=N.edges.get(P.dataset.id);if(!W)continue;W.label=P.closest("g.edgeLabel"),W.label.dataset.e=P.dataset.id;let pe=(W.label.getAttribute("transform")??"").match(/translate\(\s*([-\d.e]+)[ ,]+([-\d.e]+)/);W.lpos=pe?{x:+pe[1],y:+pe[2]}:null}let ce=document.createElementNS(de,"g");ce.setAttribute("class","dl-guides"),F.append(ce),se.classList.remove("dl-anim"),se.style.transform="none";let me=se.getBoundingClientRect();N.boxes0.clear();for(let[P,W]of N.nodes){let pe=W.getBoundingClientRect();N.boxes0.set(P,{x:pe.left-me.left,y:pe.top-me.top,w:pe.width,h:pe.height})}return Ye=M.get(la(),{}),pa(),or(),!0}let Dt=o=>Ye[o]??{dx:0,dy:0};function Xa(o){let l=N.base.get(o),p=Dt(o),h=N.boxes0.get(o);N.nodes.get(o).setAttribute("transform",`translate(${l.x+p.dx}, ${l.y+p.dy})`),N.boxes.set(o,{...h,x:h.x+p.dx,y:h.y+p.dy})}function ca(o){let l=N.edges.get(o);if(!l?.pts)return;let p=z.edges.find(P=>P.id===o),h=Dt(p.start),w=Dt(p.end),C=l.pts,R=h.dx||h.dy||w.dx||w.dy;if(R){let P={x:C[0].x+h.dx,y:C[0].y+h.dy},W={x:C.at(-1).x+w.dx,y:C.at(-1).y+w.dy};if(j.dir==="TD"?W.y-P.y>24:W.x-P.x>24)if(j.dir==="TD"){let le=(P.y+W.y)/2;C=[P,{x:P.x,y:le},{x:W.x,y:le},W]}else{let le=(P.x+W.x)/2;C=[P,{x:le,y:P.y},{x:le,y:W.y},W]}else{let le=0,Ee=[0];for(let xe=1;xe<C.length;xe++)le+=Math.hypot(C[xe].x-C[xe-1].x,C[xe].y-C[xe-1].y),Ee.push(le);C=C.map((xe,bt)=>{let we=le?Ee[bt]/le:0;return{x:xe.x+h.dx*(1-we)+w.dx*we,y:xe.y+h.dy*(1-we)+w.dy*we}})}}let F=C.at(-1),J=C.findLast?.((P,W)=>W<C.length-1&&(P.x!==F.x||P.y!==F.y))??C.at(-2),de=Math.atan2(F.y-J.y,F.x-J.x),ce=[...C.slice(0,-1),{x:F.x-Math.cos(de)*6,y:F.y-Math.sin(de)*6}],me=j.edges==="curved"?x(ce):v(ce);if(l.path.setAttribute("d",me),l.hit?.setAttribute("d",me),l.head.setAttribute("transform",`translate(${F.x}, ${F.y}) rotate(${de*180/Math.PI})`),l.label&&l.lpos)if(R){let P=l.path.getTotalLength(),W=l.path.getPointAtLength(P/2);l.label.setAttribute("transform",`translate(${W.x}, ${W.y})`)}else l.label.setAttribute("transform",`translate(${l.lpos.x}, ${l.lpos.y})`)}function pa(){for(let o of N.nodes.keys())Xa(o);for(let o of N.edges.keys())ca(o);X('[data-act="reset"]').disabled=!Object.keys(Ye).length,Nt()}let D={x:0,y:0,k:1},et=.85,Te=()=>({w:ge.clientWidth,h:ge.clientHeight});function Me(o=!1){se.classList.toggle("dl-anim",o&&!a()),se.style.transform=`translate(${D.x}px, ${D.y}px) scale(${D.k})`,X(".dl-pct").textContent=Math.round(D.k*100)+"%",Rt()}function fa(o=!0){let{w:l}=Te();D.k=Math.max(et,Math.min(1.15,(l-64)/N.W)),D.x=N.W*D.k<l?(l-N.W*D.k)/2:32,D.y=64,Me(o)}function Za(o=!0){let{w:l,h:p}=Te();D.k=Math.min(1.4,(l-64)/N.W,(p-120)/N.H),D.x=(l-N.W*D.k)/2,D.y=56+(p-120-N.H*D.k)/2,Me(o)}function Fo(o,l=1.2){let{w:p,h}=Te();D.k=Math.max(et,Math.min(l,(p-160)/o.w,(h-160)/o.h)),D.x=p/2-(o.x+o.w/2)*D.k,D.y=h/2-(o.y+o.h/2)*D.k,Me(!0)}let Bo=o=>{let l=[...o].map(w=>N.boxes.get(w)).filter(Boolean);if(!l.length)return null;let p=Math.min(...l.map(w=>w.x)),h=Math.min(...l.map(w=>w.y));return{x:p,y:h,w:Math.max(...l.map(w=>w.x+w.w))-p,h:Math.max(...l.map(w=>w.y+w.h))-h}};function ut(o,l=Math.max(D.k,1)){let p=N.boxes.get(o);if(!p)return;let{w:h,h:w}=Te();D.k=l,D.x=h/2-(p.x+p.w/2)*l,D.y=w/2-(p.y+p.h/2)*l,Me(!0)}function tt(o,l,p){let h=Math.min(3,Math.max(.15,D.k*p));D.x=o-(o-D.x)*(h/D.k),D.y=l-(l-D.y)*(h/D.k),D.k=h,Me(!1)}ge.addEventListener("wheel",o=>{if($&&!(o.ctrlKey||o.metaKey))return;o.preventDefault();let l=ge.getBoundingClientRect();o.ctrlKey||o.metaKey?tt(o.clientX-l.left,o.clientY-l.top,Math.exp(-o.deltaY*.01)):(D.x-=o.deltaX,D.y-=o.deltaY,Me(!1))},{passive:!1});let ve=null;ge.addEventListener("pointerdown",o=>{if(o.button!==0||o.target.closest(".dl-float"))return;let l=o.target.closest("g.node")?.dataset.node;ve={x:o.clientX,y:o.clientY,cx:D.x,cy:D.y,moved:!1,node:l,d0:l?{...Dt(l)}:null}});let Qa=7;function er(o){let l=N.svg?.querySelector(".dl-guides");l&&(l.innerHTML=o.map(([p,h,w,C])=>`<line x1="${p}" y1="${h}" x2="${w}" y2="${C}"/>`).join(""))}window.addEventListener("pointermove",o=>{if(!d.isConnected||!ve)return;let l=o.clientX-ve.x,p=o.clientY-ve.y;if(!ve.moved&&Math.hypot(l,p)<4)return;if(ve.moved||(ve.moved=!0,ge.classList.add(ve.node?"dl-dragging":"dl-panning")),!ve.node){D.x=ve.cx+l,D.y=ve.cy+p,Me(!1);return}let h=ve.node,w=N.boxes0.get(h),C=ve.d0.dx+l/D.k,R=ve.d0.dy+p/D.k,F=w.x+w.w/2+C,J=w.y+w.h/2+R,de=[],ce=Qa/D.k,me=Qa/D.k,P=null,W=null;for(let[pe,le]of N.boxes){if(pe===h)continue;let Ee=le.x+le.w/2,xe=le.y+le.h/2;Math.abs(Ee-F)<ce&&(ce=Math.abs(Ee-F),P={v:Ee,b:le}),Math.abs(xe-J)<me&&(me=Math.abs(xe-J),W={v:xe,b:le})}P&&(C+=P.v-F,de.push([P.v,Math.min(P.b.y,w.y+R),P.v,Math.max(P.b.y+P.b.h,w.y+R+w.h)])),W&&(R+=W.v-J,de.push([Math.min(W.b.x,w.x+C),W.v,Math.max(W.b.x+W.b.w,w.x+C+w.w),W.v])),Ye[h]={dx:Math.round(C),dy:Math.round(R)},Xa(h);for(let pe of[...z.out.get(h)??[],...z.in.get(h)??[]])ca(pe.id);er(de)}),window.addEventListener("pointerup",o=>{if(!d.isConnected||!ve)return;let l=ve;if(ve=null,ge.classList.remove("dl-panning","dl-dragging"),l.moved&&l.node){er([]),M.set(la(),Ye),pa(),ie[j.mode].refresh();return}l.moved||(l.node?ie[j.mode].click(l.node,o):ie[j.mode].background())}),ge.addEventListener("dblclick",o=>{o.target.closest("g.node, .dl-float")||vt(!0)}),ge.addEventListener("pointerover",o=>{if(ve)return;let l=o.target.closest?.("g.node")?.dataset.node;if(l)return ie[j.mode].hover?.(l);let p=o.target.closest?.("[data-e]")?.dataset.e;p&&tr(p)}),ge.addEventListener("pointerout",o=>{if(ve)return;let l=o.target.closest?.("g.node");if(l&&!l.contains(o.relatedTarget))return ie[j.mode].hover?.(null);let p=o.target.closest?.("[data-e]");p&&!o.relatedTarget?.closest?.(`[data-e="${p.dataset.e}"]`)&&tr(null)});let jt="";function tr(o){N.svg?.querySelectorAll(".dl-ehov").forEach(h=>h.classList.remove("dl-ehov")),N.svg?.classList.toggle("dl-ehovering",!!o),je.textContent===jt&&(je.textContent=""),jt="";let l=o&&z.edges.find(h=>h.id===o);if(!l)return;let p=N.edges.get(o);for(let h of[p?.path,p?.head,p?.label,N.nodes.get(l.start),N.nodes.get(l.end)])h?.classList.add("dl-ehov");jt=`${ae(l.start)} \u2192 ${ae(l.end)}${l.text?`: ${l.text}`:""}`,je.textContent=jt}let ue={el:X(".dl-mini"),s:1,dots:[]};function at({nodes:o=[],edges:l=[],how:p="dim",sel:h=[],cur:w=null,trail:C=[]}={}){let R=N.svg;if(!R)return;let F=new Set(o),J=new Set([...l,...C]),de=new Set(C);R.classList.toggle("dl-dim",p==="dim"&&F.size>0),R.classList.toggle("dl-hide",p==="hide"&&F.size>0);for(let[ce,me]of N.nodes)me.classList.toggle("dl-on",F.has(ce)),me.classList.toggle("dl-sel",h.includes(ce)),me.classList.toggle("dl-cur",ce===w);for(let[ce,me]of N.edges)for(let P of[me.path,me.head,me.label].filter(Boolean))P.classList.toggle("dl-on",J.has(ce)),P.classList.toggle("dl-trail",de.has(ce));ue.dots=[...w?[w]:[],...h],Rt()}let ar=o=>{let l=[...z.out.get(o)??[],...z.in.get(o)??[]];return{nodes:[o,...l.map(p=>p.start),...l.map(p=>p.end)],edges:l.map(p=>p.id)}};function Nt(){if(!N.svg)return;ue.s=Math.min(180/N.W,200/N.H);let o=Math.round(N.W*ue.s),l=Math.round(N.H*ue.s);Object.assign(ue.el.style,{width:o+"px",height:l+"px"});let p=N.svg.cloneNode(!0);p.setAttribute("width",o),p.setAttribute("height",l),p.querySelectorAll("[id]:not(svg)").forEach(h=>h.removeAttribute("id")),ue.el.querySelector(".dl-mini-svg").replaceChildren(p),Rt()}function Rt(){if(!N.svg)return;let{w:o,h:l}=Te(),p=ue.s,h=ue.el.querySelector(".dl-mini-view"),w=-D.x/D.k,C=-D.y/D.k;ue.el.hidden=w<=1&&C<=1&&w+o/D.k>=N.W-1&&C+l/D.k>=N.H-1,Object.assign(h.style,{left:-D.x/D.k*p+"px",top:-D.y/D.k*p+"px",width:o/D.k*p+"px",height:l/D.k*p+"px"}),ue.el.querySelectorAll(".dl-mini-dot").forEach(R=>R.remove());for(let R of ue.dots){let F=N.boxes.get(R);if(!F)continue;let J=document.createElement("span");J.className="dl-mini-dot",Object.assign(J.style,{left:(F.x+F.w/2)*p+"px",top:(F.y+F.h/2)*p+"px"}),ue.el.append(J)}}let rr=o=>{let l=ue.el.getBoundingClientRect(),{w:p,h}=Te();D.x=p/2-(o.clientX-l.left)/ue.s*D.k,D.y=h/2-(o.clientY-l.top)/ue.s*D.k,Me(!1)};ue.el.addEventListener("pointerdown",o=>{o.stopPropagation(),ue.el.setPointerCapture(o.pointerId),rr(o),ue.el.onpointermove=rr}),ue.el.addEventListener("pointerup",()=>{ue.el.onpointermove=null});let Ne=null,nr=o=>{let p=U.legend.get(o)?.name??o;return p[0].toUpperCase()+p.slice(1).toLowerCase()};function or(){let o=X(".dl-legend"),l={};for(let h of z.nodes.values()){let w=Se(h);w&&(l[w]=(l[w]??0)+1)}let p=Object.values(z.classes);o.hidden=!p.length,o.innerHTML=p.map(h=>`<button type="button" class="dl-chip" data-cls="${e(h.name)}" style="--k:${e(h.hue)}" aria-pressed="${Ne===h.name}" title="${e(U.legend.get(h.name)?.meaning??"")}"><i></i>${e(nr(h.name))} <em>${l[h.name]??0}</em></button>`).join("")+'<div class="dl-legend-note"></div>',Ne&&ga(Ne)}function ga(o){if(Ne=o,d.querySelectorAll(".dl-chip").forEach(l=>l.setAttribute("aria-pressed",String(l.dataset.cls===o))),X(".dl-legend-note").textContent=o?U.legend.get(o)?.meaning??"":"",!o){ie[j.mode].refresh();return}at({nodes:[...z.nodes.values()].filter(l=>Se(l)===o).map(l=>l.id)})}X(".dl-legend").addEventListener("click",o=>{let l=o.target.closest(".dl-chip");l&&ga(Ne===l.dataset.cls?null:l.dataset.cls)});let Re=X(".dl-find input"),ir=X(".dl-find ul"),Ie=[],rt=0;function sr(){let o=Re.value.trim().toLowerCase();Ie=o?[...z.nodes.values()].filter(l=>(l.id+" "+i(l.text)).toLowerCase().includes(o)).slice(0,8):[],rt=0,ha(),Ie.length?at({nodes:Ie.map(l=>l.id)}):ie[j.mode].refresh()}let ha=()=>{ir.innerHTML=Ie.map((o,l)=>`<li role="option" data-id="${e(o.id)}" aria-selected="${l===rt}"><span class="dl-id">${e(ia(o.id))}</span>${e(ae(o.id))}</li>`).join("")};function lr(o){Re.value="",Ie=[],ha(),Re.blur(),ie[j.mode].go(o)}Re.addEventListener("input",sr),Re.addEventListener("keydown",o=>{o.key==="ArrowDown"||o.key==="ArrowUp"?(o.preventDefault(),rt=(rt+(o.key==="ArrowDown"?1:-1)+Ie.length)%Math.max(1,Ie.length),ha()):o.key==="Enter"&&Ie[rt]?lr(Ie[rt].id):o.key==="Escape"&&(Re.value="",sr(),Re.blur())}),ir.addEventListener("pointerdown",o=>{let l=o.target.closest("li");l&&(o.preventDefault(),lr(l.dataset.id))});function ma(o){let l=z.nodes.get(o),p=Se(l),h=ye(o),w=p&&U.legend.get(p)?.meaning;return`<div class="dl-card" ${p?`style="--k:${e(z.classes[p].hue)}"`:""}><div class="dl-card-top">${p?`<i></i>${e(nr(p))}`:"Step"}<span class="dl-id">${e(ia(o))}</span></div><h2>${e(ae(o))}</h2>${h?`<div class="dl-sub">${e(h)}</div>`:""}${w?`<div class="dl-mean">${e(w)}</div>`:""}</div>`}function dr(o,l){return o.length?`<h3>${l==="out"?"Leads to":"Comes from"}</h3><ul class="dl-links">`+o.map(p=>{let h=l==="out"?p.end:p.start;return`<li><button type="button" data-go="${e(h)}"><small title="${e(p.text)}">${e(p.text||(l==="out"?"then":"after"))}</small><span>${e(ae(h))}</span></button></li>`}).join("")+"</ul>":""}function ua(o,l){if(!f.md)return"";let{key:p,via:h}=oa(o);if(!p)return"";let w=U.rowsFor(p),C=U.pathFor(p);if(!w.length&&!C.length)return"";let R=J=>/^(#|mark)$/i.test(J),F=({t:J,r:de})=>`<section><header><span>${e(J.section.replace(/^[\dA-Z]+\.\s*/,""))}</span>${f.file?`<a href="${e(f.file)}#${e(J.anchor)}" target="_blank" rel="noopener" title="Open this part of the doc">Open</a>`:""}</header><dl class="dl-kv">${de.map((ce,me)=>ce&&!R(J.headers[me]??"")?`<dt>${e(J.headers[me]??"")}</dt><dd>${t(ce)}</dd>`:"").join("")}</dl></section>`;return`<h3>From the doc${h?`, via ${e(p)}`:""}</h3><div class="dl-src">`+(C.length?`<section><header><span>The path</span></header><ul class="dl-steps">${C.map(J=>`<li>${t(J)}</li>`).join("")}</ul></section>`:"")+w.slice(0,l).map(F).join("")+"</div>"+(w.length>l?`<button type="button" class="dl-more" data-more="1">Show ${w.length-l} more</button>`:"")}De.addEventListener("click",o=>{let l=o.target.closest("[data-go]");if(l)return ie[j.mode].go(l.dataset.go);o.target.closest("[data-more]")&&(ie[j.mode].cap=99,ie[j.mode].panel())});let ie={},ze={sel:null,hov:null};ie.navigate={cap:3,refresh(){let o=ze.hov??ze.sel,l=[ze.sel,ze.hov].filter(Boolean);at(o?{...ar(o),sel:l}:{sel:l}),je.textContent=""},hover(o){Ne||Re.value||(ze.hov=o,this.refresh())},click(o){ze.sel=o,this.cap=3,this.refresh(),this.panel()},go(o){this.click(o),ut(o)},background(){ze.sel=null,this.refresh(),this.panel()},panel(){let o=ze.sel;De.innerHTML=o?ma(o)+dr(z.out.get(o)??[],"out")+dr(z.in.get(o)??[],"in")+ua(o,this.cap):'<p class="dl-empty">Hover a step to see what it connects to. Click one to read about it here.</p><div class="dl-tip"><kbd>/</kbd> find \xB7 drag a box to move it \xB7 <kbd>w</kbd> fit width \xB7 <kbd>f</kbd> see it all</div>'},enter(){this.refresh(),this.panel()}};let $e={sel:null,scope:M.get("scope","after")},Wo=[["near","Next to it"],["after","After"],["before","Before"],["both","Both ways"]];function va(){let o=$e.sel;if($e.scope==="near"){let C=ar(o);return{nodes:new Set(C.nodes),edges:C.edges,after:(z.out.get(o)??[]).map(R=>[R.end,1]),before:(z.in.get(o)??[]).map(R=>[R.start,1])}}let l={nodes:new Map,edges:new Set},p=$e.scope!=="before"?sa(o,"out"):l,h=$e.scope!=="after"?sa(o,"in"):l,w=C=>[...C].filter(([R])=>R!==o).sort((R,F)=>R[1]-F[1]);return{nodes:new Set([o,...p.nodes.keys(),...h.nodes.keys()]),edges:[...p.edges,...h.edges],after:w(p.nodes),before:w(h.nodes)}}ie.focus={cap:3,refresh(){if(!$e.sel){at({}),je.textContent="Click a step to focus on it";return}je.textContent="";let o=va();at({nodes:[...o.nodes],edges:o.edges,how:"hide",sel:[$e.sel]})},click(o){this.go(o)},go(o){$e.sel=o,this.cap=3,this.refresh(),this.panel();let l=Bo(va().nodes),p=N.boxes.get(o),{w:h,h:w}=Te();l&&Math.min((h-160)/l.w,(w-160)/l.h)>=et?Fo(l):p&&(D.k=et,D.x=h/2-(p.x+p.w/2)*D.k,D.y=w*.22-(p.y+p.h/2)*D.k,Me(!0))},background(){$e.sel=null,this.refresh(),this.panel()},panel(){let o=$e.sel;if(!o){De.innerHTML='<p class="dl-empty">Click a step. Everything that does not relate to it fades, so you read only its part of the flow.</p><div class="dl-tip"><kbd>Esc</kbd> lets go</div>';return}let l=va(),p=(h,w)=>h.length?`<h3>${w} \xB7 ${h.length}</h3><ul class="dl-links">${h.map(([C,R])=>`<li><button type="button" data-go="${e(C)}"><small>${R===1?"next":R+" steps"}</small><span>${e(ae(C))}</span></button></li>`).join("")}</ul>`:"";De.innerHTML=ma(o)+`<div class="dl-scope" role="group" aria-label="How far to follow">${Wo.map(([h,w])=>`<button type="button" data-scope="${h}" aria-pressed="${$e.scope===h}">${w}</button>`).join("")}</div>`+p(l.before,"Before it")+p(l.after,"After it")+ua(o,this.cap)},enter(){this.refresh(),this.panel()}},De.addEventListener("click",o=>{let l=o.target.closest("[data-scope]");l&&($e.scope=l.dataset.scope,M.set("scope",$e.scope),ie.focus.go($e.sel))});let Z={at:null,hist:[]},Ko=()=>[...z.nodes.keys()].find(o=>!(z.in.get(o)??[]).length)??[...z.nodes.keys()][0];function cr(o){let l=z.out.get(o)??[];if(l.length<2)return 0;let p=new Set(Z.hist),h=w=>(p.has(w.end)?-1e6:0)+(w.text?0:1e3)+sa(w.end,"out").nodes.size;return l.reduce((w,C,R)=>h(C)>h(l[w])?R:w,0)}let Vo=()=>Z.hist.map((o,l)=>(z.out.get(o)??[]).find(p=>p.end===(Z.hist[l+1]??Z.at))?.id).filter(Boolean);ie.walkthrough={cap:2,refresh(){Z.at??=Ko();let o=z.out.get(Z.at)??[];je.textContent="",at({nodes:[...Z.hist,Z.at,...o.map(l=>l.end)],edges:o.map(l=>l.id),trail:Vo(),cur:Z.at})},step(o,l=!0){l&&Z.hist.push(Z.at),Z.at=o,this.cap=2,this.refresh(),this.panel(),ut(o)},next(o=cr(Z.at)){let l=z.out.get(Z.at)??[];l[o]&&this.step(l[o].end)},back(){Z.hist.length&&(Z.at=Z.hist.pop(),this.refresh(),this.panel(),ut(Z.at))},toChoice(){for(;Z.hist.length;)if(this.back(),(z.out.get(Z.at)??[]).length>1)return},restart(){Z.hist=[],Z.at=null,this.refresh(),this.panel(),ut(Z.at,1)},click(o){if(o===Z.at)return;let l=(z.out.get(Z.at)??[]).findIndex(p=>p.end===o);l>=0?this.next(l):this.step(o)},go(o){this.step(o)},background(){},panel(){let o=Z.at,l=z.out.get(o)??[],p=cr(o),h=l.length?`<h3>${l.length>1?"Choose what happens":"Then"}</h3><div class="dl-choices">${l.map((w,C)=>`<button type="button" class="dl-choice${l.length>1&&C===p?" dl-main-choice":""}" data-choice="${C}" ${l.length>1&&C===p?'title="The main path: \u2192 takes this one"':""}><kbd>${l.length>1?C+1:"\u2192"}</kbd><span>${e(w.text||ae(w.end))}${w.text?`<small>to ${e(ae(w.end))}</small>`:""}</span></button>`).join("")}</div>`:'<h3>End of this path</h3><p class="dl-empty">Nothing comes after this step.</p>';De.innerHTML=`<h3 style="margin-top:0">Step ${Z.hist.length+1}</h3>`+ma(o)+h+`<div class="dl-nav"><button type="button" class="dl-btn" data-walk="back" ${Z.hist.length?"":"disabled"}>\u2190 Back</button><button type="button" class="dl-btn" data-walk="choice" ${Z.hist.length?"":"disabled"}>Last choice</button><button type="button" class="dl-btn" data-walk="restart">Start over</button></div>`+ua(o,this.cap)+`<h3>Path so far</h3><div class="dl-trailbar">${[...Z.hist,o].map((w,C,R)=>`<button type="button" data-crumb="${C}" ${C===R.length-1?'aria-current="step"':""} title="${e(ae(w))}">${e(ia(w))}</button>`).join("")}</div><div class="dl-tip"><kbd>\u2192</kbd> next on the main path \xB7 <kbd>\u2190</kbd> back \xB7 a number picks a branch</div>`},enter(){this.refresh(),this.panel(),Z.at&&ut(Z.at)}},De.addEventListener("click",o=>{let l=o.target.closest("[data-choice]");if(l)return ie.walkthrough.next(+l.dataset.choice);let p=o.target.closest("[data-walk]");if(p)return{back:()=>ie.walkthrough.back(),choice:()=>ie.walkthrough.toChoice(),restart:()=>ie.walkthrough.restart()}[p.dataset.walk]();let h=o.target.closest("[data-crumb]");if(h&&+h.dataset.crumb<Z.hist.length){let w=+h.dataset.crumb;Z.at=Z.hist[w],Z.hist=Z.hist.slice(0,w),ie.walkthrough.step(Z.at,!1)}});function pr(){let o=N.svg,l=o.cloneNode(!0),p=o.querySelectorAll("*"),h=l.querySelectorAll("*"),w=["fill","stroke","stroke-width","opacity","color","font-family","font-size","font-weight","line-height","background-color","border-radius","box-shadow","rx","ry","display","margin-top"];p.forEach((F,J)=>{let de=getComputedStyle(F);h[J].setAttribute("style",w.map(ce=>`${ce}:${de.getPropertyValue(ce)}`).join(";"))}),l.querySelectorAll(".dl-guides, .dl-ehit").forEach(F=>F.remove()),l.classList.remove("dl-dim","dl-hide","dl-ehovering");let C=document.createElementNS("http://www.w3.org/2000/svg","rect"),R=o.viewBox.baseVal;return Object.entries({x:R.x,y:R.y,width:R.width,height:R.height,fill:getComputedStyle(ge).backgroundColor}).forEach(([F,J])=>C.setAttribute(F,J)),l.prepend(C),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),new XMLSerializer().serializeToString(l)}function Go(o,l){let p=document.createElement("a");p.href=URL.createObjectURL(o),p.download=l,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),2e3)}let Uo=()=>(f.name??"diagram").replace(/[^\w.-]+/g,"-");function fr(){return new Promise((o,l)=>{let p=new Image,h=2;p.onload=()=>{let w=document.createElement("canvas");w.width=Math.round(N.W*h),w.height=Math.round(N.H*h);let C=w.getContext("2d");C.scale(h,h),C.drawImage(p,0,0,N.W,N.H),o(w)},p.onerror=()=>l(new Error("the picture would not draw")),p.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(pr())})}let gr=(o,l,p)=>new Promise((h,w)=>o.toBlob(C=>C?h(C):w(new Error("the browser made no image")),l,p));async function Yo(o){let l=new Uint8Array(await(await gr(o,"image/jpeg",.92)).arrayBuffer()),p=+N.W.toFixed(2),h=+N.H.toFixed(2),w=new TextEncoder,C=[],R=[],F=0,J=P=>{let W=typeof P=="string"?w.encode(P):P;C.push(W),F+=W.length},de=(P,W)=>{R[P]=F,J(`${P} 0 obj
`),W(),J(`
endobj
`)},ce=`q ${p} 0 0 ${h} 0 0 cm /Im0 Do Q`;J(`%PDF-1.4
`),de(1,()=>J("<< /Type /Catalog /Pages 2 0 R >>")),de(2,()=>J("<< /Type /Pages /Kids [3 0 R] /Count 1 >>")),de(3,()=>J(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p} ${h}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>`)),de(4,()=>J(`<< /Length ${ce.length} >>
stream
${ce}
endstream`)),de(5,()=>{J(`<< /Type /XObject /Subtype /Image /Width ${o.width} /Height ${o.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${l.length} >>
stream
`),J(l),J(`
endstream`)});let me=F;return J(`xref
0 6
0000000000 65535 f 
${[1,2,3,4,5].map(P=>String(R[P]).padStart(10,"0")+` 00000 n 
`).join("")}trailer
<< /Size 6 /Root 1 0 R >>
startxref
${me}
%%EOF
`),new Blob(C,{type:"application/pdf"})}async function Jo(o){let l=Uo()+"."+o,p={svg:"SVG",png:"PNG",pdf:"PDF",md:"Markdown",txt:"text"}[o];A(`Preparing ${p}\u2026`,!0),await new Promise(h=>requestAnimationFrame(()=>setTimeout(h)));try{let h;o==="svg"?h=new Blob([pr()],{type:"image/svg+xml"}):o==="png"?h=await gr(await fr(),"image/png"):o==="pdf"?h=await Yo(await fr()):o==="md"?h=new Blob([`${f.name?`# ${f.name}

`:""}\`\`\`mermaid
${f.src.replace(/\n?$/,`
`)}\`\`\`
`],{type:"text/markdown"}):h=new Blob([f.src],{type:"text/plain"}),Go(h,l),A(`Saved ${l}`)}catch(h){A(`${p} failed: ${h.message}. SVG still works`)}}async function Xo(o){if(o==="copy"){try{await navigator.clipboard.writeText(f.src),A("Mermaid copied")}catch{A("Copy was blocked by the browser")}return}if(o==="reset"){Ye={},M.set(la(),Ye),pa(),ie[j.mode].refresh(),A("Boxes back where the layout put them");return}if(o==="expand"){typeof f.expand=="function"?f.expand({...f,compact:!1,expand:!1}):Qo();return}if(o==="panel")return hr(d.classList.contains("dl-panel-off"));if(o==="raw")return Zo(!d.classList.contains("dl-raw-on"));if(o==="close")return f.onClose?.();f.onTool?.(o,d.querySelector(`[data-act="${o}"]`))}X(".dl-acts").addEventListener("click",o=>{let l=o.target.closest("[data-export]");if(l){nt(),Jo(l.dataset.export);return}let p=o.target.closest("[data-act]");p&&Xo(p.dataset.act)});function nt(o){d.querySelectorAll(".dl-menu").forEach(l=>{l!==o&&(l.querySelector(".dl-menu-list").hidden=!0,l.querySelector(".dl-menu-btn").setAttribute("aria-expanded","false"))})}d.addEventListener("click",o=>{let l=o.target.closest(".dl-menu-btn");if(l){let p=l.closest(".dl-menu"),h=p.querySelector(".dl-menu-list");if(nt(p),h.hidden=!h.hidden,l.setAttribute("aria-expanded",String(!h.hidden)),!h.hidden){let w=l.getBoundingClientRect(),C=h.offsetWidth,R=innerHeight-w.bottom>h.offsetHeight+12;Object.assign(h.style,{position:"fixed",top:(R?w.bottom+6:Math.max(8,w.top-6-h.offsetHeight))+"px",left:Math.max(8,Math.min(innerWidth-C-8,p.closest(".dl-opts")?w.left:w.right-C))+"px",right:"auto"})}return}o.target.closest(".dl-menu-list [data-v]")&&nt()}),document.addEventListener("pointerdown",o=>{o.target.closest?.(".dl-menu")||nt()},!0),document.addEventListener("scroll",()=>nt(),!0);function hr(o){d.classList.toggle("dl-panel-off",!o),X('[data-act="panel"]')?.setAttribute("aria-pressed",String(o)),M.set("panel",o)}let mr=o=>{d.style.setProperty("--dl-panel",Math.round(o)+"px")};M.get("panelW",0)&&mr(M.get("panelW",320)),!$&&M.get("panel",!0)===!1&&hr(!1),X(".dl-resize").addEventListener("pointerdown",o=>{o.preventDefault();let l=X(".dl-main").getBoundingClientRect(),p=o.currentTarget;p.setPointerCapture(o.pointerId),d.classList.add("dl-resizing");let h=C=>mr(Math.max(240,Math.min(l.width*.6,l.right-C.clientX))),w=()=>{p.removeEventListener("pointermove",h),p.removeEventListener("pointerup",w),d.classList.remove("dl-resizing"),M.set("panelW",parseInt(d.style.getPropertyValue("--dl-panel"),10))};p.addEventListener("pointermove",h),p.addEventListener("pointerup",w)});function Zo(o){let l=X(".dl-raw");o&&(l.textContent=f.src),l.hidden=!o,d.classList.toggle("dl-raw-on",o);let p=X('[data-act="raw"]');p.setAttribute("aria-pressed",String(o)),p.title=p.ariaLabel=o?"Show the diagram":"Show the mermaid text"}function Qo(){let o=document.createElement("div");o.className="dl-modal";let l=document.createElement("div");o.append(l),document.body.append(o);let p=()=>{o.remove(),document.removeEventListener("keydown",h,!0)},h=w=>{w.key==="Escape"&&!w.target.closest?.("input")&&(w.stopPropagation(),p())};document.addEventListener("keydown",h,!0),o.addEventListener("pointerdown",w=>{w.target===o&&p()}),H(l,{...f,compact:!1,expand:!1,height:"100%"})}function ba(o){ie[o]||(o="navigate"),j.mode=o,M.set("mode",o),d.querySelectorAll(".dl-modes [data-mode]").forEach(l=>l.setAttribute("aria-selected",String(l.dataset.mode===o))),Ne=null,or(),ze.hov=null,ie[o].enter()}function ur(){ge.dataset.style=j.style,d.querySelectorAll("[data-opt]").forEach(o=>o.querySelectorAll("button[data-v]").forEach(l=>l.setAttribute(l.role==="menuitemradio"?"aria-checked":"aria-pressed",String(j[o.dataset.opt]===l.dataset.v))))}async function vr(o,l){if(j[o]=l,M.set(o,l),ur(),o!=="style"){if(o==="edges"){for(let p of N.edges.keys())ca(p);Nt();return}await da()&&(vt(!1),ie[j.mode].enter())}}d.querySelector(".dl-modes")?.addEventListener("click",o=>{let l=o.target.closest("[data-mode]");l&&ba(l.dataset.mode)}),d.querySelector(".dl-opts").addEventListener("click",o=>{let l=o.target.closest("[data-opt] button[data-v]");l&&vr(l.closest("[data-opt]").dataset.opt,l.dataset.v)}),X(".dl-zoom").addEventListener("click",o=>{let l=o.target.closest("[data-z]");if(!l)return;let{w:p,h}=Te();({in:()=>tt(p/2,h/2,1.25),out:()=>tt(p/2,h/2,.8),one:()=>tt(p/2,h/2,1/D.k),width:()=>fa(),all:()=>Za()})[l.dataset.z]()});let ei=o=>{if(b!==u||!d.isConnected||o.target.closest?.("input, textarea, [contenteditable]")||o.metaKey||o.ctrlKey||o.altKey||$&&!d.contains(document.activeElement)||d.closest(".dl-modal")==null&&document.querySelector(".dl-modal"))return;let{w:l,h:p}=Te(),h=o.key,w=()=>{o.preventDefault(),o.stopPropagation()};if(h==="Escape"&&d.querySelector(".dl-menu-list:not([hidden])")){w(),nt();return}if(h==="/"&&!$){w(),Re.focus();return}if(h==="Escape"&&(Ne||ze.sel||$e.sel)){w(),Ne?ga(null):ie[j.mode].background();return}if(h==="f")return w(),Za();if(h==="w")return w(),fa();if(h==="+"||h==="=")return w(),tt(l/2,p/2,1.25);if(h==="-")return w(),tt(l/2,p/2,.8);j.mode==="walkthrough"&&(h==="ArrowRight"||h===" "?(w(),ie.walkthrough.next()):h==="ArrowLeft"||h==="Backspace"?(w(),ie.walkthrough.back()):/^[1-9]$/.test(h)&&(w(),ie.walkthrough.next(+h-1)))};document.addEventListener("keydown",ei,!0),new MutationObserver(()=>{if(!d.isConnected)return;let o=d.dataset.tone;ne(),!z.flow&&o!==d.dataset.tone?da().then(l=>l&&vt(!1)):Nt()}).observe(te,{attributes:!0,attributeFilter:["data-theme"]}),new ResizeObserver(()=>{N.svg&&Rt()}).observe(ge);function vt(o){if(!$){let{w,h:C}=Te(),R=Math.min(1.15,(w-64)/N.W,(C-120)/N.H);return R<et?fa(o):(D.k=R,D.x=(w-N.W*R)/2,D.y=56+(C-120-N.H*R)/2,Me(o))}let l=ge.clientWidth,p=Math.max(et,Math.min(1,(l-32)/N.W)),h=Math.min(Math.round(N.H*p+32),Math.round(innerHeight*.7));d.style.setProperty("--dl-height",`${h+X(".dl-top").offsetHeight+2}px`),D.k=p,D.x=Math.max(16,(l-N.W*p)/2),D.y=16,Me(o)}function xa(o){ge.querySelector(".dl-msg")?.remove(),ge.insertAdjacentHTML("beforeend",`<div class="dl-msg">Could not render this diagram: ${e(o?.message??o)}</div>`),f.onError?.(o)}return(async()=>{try{await Io()}catch(p){xa(p);return}let o=X(".dl-subtitle"),l=(p,h)=>`${p} ${h}${p===1?"":"s"}`;o&&(o.textContent=[f.subtitle,z.flow?`${l(z.nodes.size,"step")}, ${l(z.edges.length,"link")}`:"Mermaid diagram"].filter(Boolean).join(" \xB7 ")),ur(),await da()&&(vt(!1),ba(j.mode)),d.dataset.ready="1",f.onReady?.(N.svg)})(),{root:d,setMode:ba,setOpt:vr,view:j,fit:()=>vt(!0)}}window.MermaidLab={mount:H}})();var Un=1280,el=2400,tl=12,al=e=>typeof e=="number"&&e>=0&&e<=1;function Xn(e){return Array.isArray(e)?e.filter(t=>!!t&&[t.x,t.y,t.w,t.h].every(al)&&t.x+t.w<=1.001&&t.y+t.h<=1.001).slice(0,tl).map(t=>({x:t.x,y:t.y,w:t.w,h:t.h,label:typeof t.label=="string"?t.label:void 0})):[]}function Zn(e,t){let a=typeof t=="string"?t:t?.src;if(typeof a!="string")return null;let r=/\.html?$/i.test(a),n=typeof t=="object"&&!r?Xn(t.marks):[],i=s=>n.length?{...s,marks:n}:s;return/^https?:\/\//.test(a)?r?null:i({src:a,name:a.split("/").pop()||a,kind:"img"}):!a||a.startsWith("/")||a.split(/[\\/]/).includes("..")||/^[a-z]+:/i.test(a)?null:i({src:e+a.split("/").map(encodeURIComponent).join("/"),name:a,kind:r?"html":"img"})}var Ba=e=>`<span class="fe-dv-marks" aria-hidden="true">${e.map((t,a)=>`<span class="fe-dv-mark" style="--x:${t.x};--y:${t.y};--w:${t.w};--h:${t.h}"${t.label?` title="${g(t.label)}"`:""}><b>${a+1}</b></span>`).join("")}</span>`,rl=e=>e.some(t=>t.label)?`<figcaption class="fe-dv-mark-key">${e.map((t,a)=>`<span><b>${a+1}</b>${g(t.label??"")}</span>`).join("")}</figcaption>`:"";function nl(e,t){let a=t.offsetParent;if(!a||!e.naturalWidth)return;let r=e.getBoundingClientRect(),n=a.getBoundingClientRect(),i=Math.min(r.width/e.naturalWidth,r.height/e.naturalHeight),s=e.naturalWidth*i,c=e.naturalHeight*i;t.style.left=`${r.left-n.left+a.scrollLeft+(r.width-s)/2}px`,t.style.top=`${r.top-n.top+a.scrollTop+(r.height-c)/2}px`,t.style.width=`${s}px`,t.style.height=`${c}px`}function ol(e,t){let a=()=>nl(e,t);e.complete?a():e.addEventListener("load",a,{once:!0}),new ResizeObserver(a).observe(e)}var Le=(e,t,a,r="")=>`<button type="button" class="btn" data-icon data-size="sm" data-media="${e}" title="${g(a)}" aria-label="${g(a)}"${r}>${t}</button>`;function gt(e,t=!1){let a=e.kind==="html"?`<div class="fe-dv-frame"><iframe sandbox="allow-scripts" src="${g(e.src)}" title="${g(e.name)}" loading="lazy" tabindex="-1"></iframe></div>`:`<img src="${g(e.src)}" alt="${g(e.name)}" loading="lazy">${e.marks?Ba(e.marks):""}`;return`<figure class="fe-dv-media" data-kind="${e.kind}" data-src="${g(e.src)}" data-name="${g(e.name)}"${e.marks?` data-marks="${g(JSON.stringify(e.marks))}"`:""}>
    ${a}
    <span class="fe-dv-media-acts">
      ${e.marks?Le("marks",y.eye,"Show or hide the marks",' aria-pressed="true"'):""}
      ${e.kind==="img"?Le("zoom",y.zoomIn,"Grow to the full row, or shrink back"):""}
      ${Le("focus",y.size,"Open large; \u2190 \u2192 go to the next")}
      ${t?Le("compare",yt.column,"Compare with another side by side",' aria-pressed="false"'):""}
    </span>
    ${e.marks?rl(e.marks):""}
  </figure>`}function Qn(e){return e.length?`<div class="fe-dv-strip" data-media-set>${e.map(t=>gt(t)).join("")}</div>`:""}var il=e=>[...e.querySelectorAll(".fe-dv-media")];function sl(e,t){let a=t.slice(0,e.length).toLowerCase()===e.toLowerCase()?t.slice(e.length):"";return/^[.):]\s+\S/.test(a)?a.replace(/^[.):]\s+/,""):t}var _a=e=>{let t=e.dataset.marks?Xn(JSON.parse(e.dataset.marks)):[],a=e.closest("[data-media-choice]"),r=a?{code:a.dataset.mediaChoice,label:sl(a.dataset.mediaChoice,a.dataset.mediaName??""),rec:"mediaRec"in a.dataset}:void 0;return{src:e.dataset.src,name:e.dataset.name,kind:e.dataset.kind,...t.length?{marks:t}:{},...r?{cat:r}:{}}},ll=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";function dl(e){let t=!e.classList.contains("zoomed");e.classList.toggle("zoomed",t);let a=e.closest("[data-media-label]");a?.classList.toggle("zoomed",!!a.querySelector(".fe-dv-media.zoomed")),t&&requestAnimationFrame(()=>e.scrollIntoView({block:"nearest",behavior:ll()}))}function eo(e){let t=[...e.querySelectorAll(".zoomed")];return t.forEach(a=>a.classList.remove("zoomed")),t.length>0}var Qe=null,Fa=!0;function to(e,t){Fa=t,e.classList.toggle("marks-off",!t)}fe("dp-view-step",e=>Qe?.step?.(e==="\u2190"?-1:1),()=>!!Qe?.layer.open);function ao(e,t){let a=document.createElement("div");return a.className="fe-dlg fe-dv-view",a.innerHTML=`<div class="fe-dlg-bg scrim"></div>
    <div class="panel fe-dv-view-box" role="dialog" aria-label="${g(t)}" tabindex="-1">
      <header class="bar fe-dv-view-head"><span class="fe-dv-view-titles"><b class="fe-dv-view-title">${g(e)}</b><span class="fe-dv-view-sub" hidden></span></span><span class="fe-dv-view-tools"></span>${Le("close",y.close,"Close (Esc)")}</header>
      <div class="fe-dv-view-body"></div>
    </div>`,(document.getElementById("fe")??document.body).append(a),{root:a,body:a.querySelector(".fe-dv-view-body"),head:a.querySelector(".fe-dv-view-head")}}function ro(e,t){let a=Ce(e,{kind:"dialog",place:"none",focus:e.querySelector(".fe-dv-view-box"),backdrop:e.querySelector(".fe-dlg-bg"),onClose:()=>{e.remove(),Qe=null,t?.()}});return e.querySelector('[data-media="close"]').addEventListener("click",()=>a.close("api")),a}function cl(e,t=!1){let a=[];e.forEach((n,i)=>{let s=a[a.length-1];s&&s.cat?.code===n.cat?.code?s.at.push(i):a.push({cat:n.cat,at:[i]})});let r=n=>{let i=e[n];return`<button type="button" class="fe-dv-thumb" data-at="${n}" title="${g(i.name)}" aria-label="${g(`${i.cat?`${i.cat.label}: `:""}${i.name}`)}">${i.kind==="img"?`<img src="${g(i.src)}" alt="" loading="lazy" draggable="false">`:`<span class="fe-dv-thumb-mock">${g(i.name)}</span>`}</button>`};return a.map(n=>`<section class="fe-dv-rail-grp"${n.cat?` data-code="${g(n.cat.code)}"`:""}>
      ${n.cat?`<header class="fe-dv-rail-head" title="${g(n.cat.label)}">${t?`<button type="button" class="fe-dv-rail-pick" role="radio" aria-checked="false" data-pick="${g(n.cat.code)}" title="Choose ${g(n.cat.label)}"><i></i><span class="badge" data-size="sm" data-tone="quiet">${g(n.cat.code)}</span><span class="fe-dv-rail-name">${Ea(n.cat.label)}</span></button>`:`<span class="badge" data-size="sm" data-tone="quiet">${g(n.cat.code)}</span><span class="fe-dv-rail-name">${Ea(n.cat.label)}</span>`}</header>`:""}
      <div class="fe-dv-rail-thumbs">${n.at.map(r).join("")}</div>
    </section>`).join("")}function pl(e,t){let a=[...t.querySelectorAll('input[type="radio"]')],r=()=>{let c=a.find(m=>m.checked)?.value;e.querySelectorAll("[data-pick]").forEach(m=>m.setAttribute("aria-checked",String(m.dataset.pick===c)))};e.addEventListener("click",c=>{let m=c.target.closest("[data-pick]");m&&(a.find(b=>b.value===m.dataset.pick)?.click(),r())}),t.addEventListener("change",r),r();let n=t.querySelector("textarea[data-note]");if(!n)return;let i=document.createElement("label");i.className="fe-dv-rail-note",i.innerHTML=`<textarea class="tb" rows="2" placeholder="A note for Claude" aria-label="Note on this question"></textarea>${Ot}`,e.append(i);let s=i.querySelector("textarea");s.value=n.value,s.addEventListener("keydown",c=>{c.key!=="Escape"&&c.stopPropagation()}),s.addEventListener("input",()=>{n.value=s.value,s.value.trim()&&t.querySelector(".fe-dp-note")?.removeAttribute("hidden"),n.dispatchEvent(new Event("input",{bubbles:!0}))}),n.addEventListener("input",()=>{document.activeElement!==s&&(s.value=n.value)})}function Yn(e,t,a,r){Qe?.layer.close("replaced");let{root:n,body:i,head:s}=ao("","Large view"),c=document.createElement("nav");if(e.length>1){let u=document.createElement("div");u.className="fe-dv-view-row",c.className="fe-dv-rail",c.setAttribute("aria-label","Everything in this set"),c.innerHTML=cl(e,!!r?.querySelector('input[type="radio"]')),i.replaceWith(u),u.append(c,i),r&&pl(c,r)}let m=s.querySelector(".fe-dv-view-title"),b=s.querySelector(".fe-dv-view-sub"),k=null,x,v=e.some(u=>u.marks);s.querySelector(".fe-dv-view-tools").innerHTML=(v?Le("marks",y.eye,"Show or hide the marks",' aria-pressed="true"'):"")+(e.length>1?Le("prev",y.prev,"Previous (\u2190)")+Le("next",y.next,"Next (\u2192)"):"");let L=s.querySelector('[data-media="marks"]');n.classList.toggle("marks-off",!Fa),L?.setAttribute("aria-pressed",String(Fa));let H=t,d=()=>{let u=e[H],S=e.length>1?`${H+1} of ${e.length}`:"";if(u.cat){let $=e.filter(M=>M.cat?.code===u.cat.code);m.innerHTML=`<span class="badge" data-size="sm" data-tone="quiet">${g(u.cat.code)}</span> <span class="fe-dv-view-name">${g(u.cat.label)}</span>${u.cat.rec?' <span class="badge fe-dp-rec" data-size="sm" data-tone="quiet">Recommended</span>':""}`,m.title=u.cat.label,b.textContent=[u.name,$.length>1?`${$.indexOf(u)+1} of ${$.length} in this choice`:"",S].filter(Boolean).join(" \xB7 "),b.hidden=!1}else m.textContent=S?`${u.name} \xB7 ${S}`:u.name;c.querySelectorAll(".fe-dv-thumb").forEach($=>{$.dataset.at===String(H)?($.setAttribute("aria-current","true"),$.scrollIntoView({block:"nearest"})):$.removeAttribute("aria-current")}),i.dataset.kind=u.kind,L&&(L.hidden=!u.marks),k&&(x=k.state()),k=null,u.kind==="html"?i.innerHTML=`<iframe class="fe-dv-view-frame" sandbox="allow-scripts" src="${g(u.src)}" title="${g(u.name)}"></iframe>`:(i.innerHTML='<div class="fe-ql-imgwrap"></div>',k=Gn(i.firstElementChild,{href:u.src,name:u.name,path:decodeURIComponent(new URL(u.src,location.href).pathname),notify:a,start:x,openMore:typeof chrome>"u"||!chrome.runtime?.id?void 0:$=>Wn($,decodeURIComponent(new URL(u.src,location.href).pathname),!1,Fn(mn()),a),openNative:$=>typeof chrome>"u"||!chrome.runtime?.id?Promise.resolve(!1):new Promise(M=>chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:"com.better_file_browser.ghostty",payload:{action:"open_file",path:$}},T=>M(!chrome.runtime.lastError&&!!T?.ok&&T.response?.success===!0)))}),u.marks&&i.querySelector(".fe-ql-imgsizer")?.insertAdjacentHTML("beforeend",Ba(u.marks)))},f=u=>{e.length>1&&(H=(H+u+e.length)%e.length,d())};s.querySelector('[data-media="prev"]')?.addEventListener("click",()=>f(-1)),s.querySelector('[data-media="next"]')?.addEventListener("click",()=>f(1)),c.addEventListener("click",u=>{let S=u.target.closest(".fe-dv-thumb");S&&(H=Number(S.dataset.at),d())}),n.addEventListener("wheel",u=>{(u.ctrlKey||u.metaKey)&&u.preventDefault()},{passive:!1}),L?.addEventListener("click",()=>{let u=n.classList.toggle("marks-off");L.setAttribute("aria-pressed",String(!u))}),d(),Qe={layer:ro(n),step:f}}function fl(e,t,a,r){Qe?.layer.close("replaced");let{root:n,body:i,head:s}=ao(`${a[0]}  \xB7  ${a[1]}`,"Compare two");s.querySelector(".fe-dv-view-tools").innerHTML=Le("out",y.zoomOut,"Zoom out both")+Le("fit",y.fit,"Fit both")+Le("in",y.zoomIn,"Zoom in both"),i.classList.add("fe-dv-compare"),i.innerHTML=[e,t].map((x,v)=>`<section class="fe-dv-cmp-pane" data-kind="${x.kind}">
      <div class="fe-dv-cmp-label">${g(a[v])}</div>
      <div class="fe-dv-cmp-scroll">${x.kind==="html"?`<iframe sandbox="allow-scripts" src="${g(x.src)}" title="${g(x.name)}"></iframe>`:`<span class="fe-dv-pic"><img src="${g(x.src)}" alt="${g(x.name)}">${x.marks?Ba(x.marks):""}</span>`}</div>
    </section>`).join("");let c=[...i.querySelectorAll(".fe-dv-cmp-scroll")],m=1,b=x=>{m=Math.min(8,Math.max(1,x)),c.forEach(v=>v.style.setProperty("--zoom",String(m)))};s.querySelector(".fe-dv-view-tools").addEventListener("click",x=>{let v=x.target.closest("[data-media]")?.dataset.media;v==="in"?b(m*1.5):v==="out"?b(m/1.5):v==="fit"&&b(1)});let k=!1;for(let x of c)x.addEventListener("scroll",()=>{if(k)return;k=!0;let v=x.scrollLeft/Math.max(1,x.scrollWidth-x.clientWidth),L=x.scrollTop/Math.max(1,x.scrollHeight-x.clientHeight);for(let H of c)H!==x&&(H.scrollLeft=v*(H.scrollWidth-H.clientWidth),H.scrollTop=L*(H.scrollHeight-H.clientHeight));requestAnimationFrame(()=>{k=!1})});i.style.setProperty("--mock-tall",`${el}px`),Qe={layer:ro(n,r)}}var Jn=e=>[...e.querySelectorAll(".fe-md img")].filter(t=>!t.closest(".fe-dv-media, a"));function no(e,t){let a=new ResizeObserver(s=>{for(let c of s)c.target.style.setProperty("--scale",String(c.contentRect.width/Un))});e.querySelectorAll(".fe-dv-frame").forEach(s=>{s.style.setProperty("--mock-w",`${Un}px`),a.observe(s)}),e.querySelectorAll(".fe-dv-media[data-marks]").forEach(s=>{let c=s.querySelector("img"),m=s.querySelector(".fe-dv-marks");c&&m&&ol(c,m)});for(let s of Jn(e))s.classList.add("fe-dv-prose-img"),s.title||="Open large";let r=[],n=()=>{r.splice(0).forEach(s=>s.querySelector('[data-media="compare"]')?.setAttribute("aria-pressed","false"))},i=s=>s.closest("[data-media-label]")?.dataset.mediaLabel||s.dataset.name;e.addEventListener("click",s=>{let c=s.target,m=c.closest("img.fe-dv-prose-img");if(m){s.preventDefault(),s.stopPropagation();let x=Jn(e);Yn(x.map(v=>({src:v.src,name:v.alt||decodeURIComponent(v.src.split("/").pop()||""),kind:"img"})),x.indexOf(m),t);return}let b=c.closest(".fe-dv-media");if(!b)return;let k=c.closest("[data-media]")?.dataset.media??(b.dataset.kind!=="img"?"":b.closest(".fe-dv-stage")?"focus":"zoom");if(s.preventDefault(),s.stopPropagation(),!!k){if(k==="marks"){let x=b.classList.toggle("marks-off");b.querySelector('[data-media="marks"]').setAttribute("aria-pressed",String(!x))}else if(k==="zoom")dl(b);else if(k==="focus"){let x=il(b.closest("[data-media-set]")??b);Yn(x.map(_a),x.indexOf(b),t,b.closest(".fe-dp-card"))}else if(k==="compare"){let x=r.indexOf(b);if(x>=0){r.splice(x,1),b.querySelector('[data-media="compare"]').setAttribute("aria-pressed","false");return}if(r[0]&&r[0].closest("[data-media-set]")!==b.closest("[data-media-set]")&&n(),r.push(b),b.querySelector('[data-media="compare"]').setAttribute("aria-pressed","true"),r.length===2){let[v,L]=r;fl(_a(v),_a(L),[i(v),i(L)],n)}}}},!0)}var oo=/^(light|dark)$/i,io=/^(\d{3,4}|phone|mobile|tablet|desktop|narrow|wide)$/i,ea=e=>e.charAt(0).toUpperCase()+e.slice(1);function Wa(e){let t=e.map(s=>{let c=s.split("/").pop().replace(/\.\w+$/,"").split(/[-_ .]+/).filter(Boolean);return{theme:c.find(m=>oo.test(m))?.toLowerCase()??"",size:c.find(m=>io.test(m))?.toLowerCase()??"",rest:c.filter(m=>!oo.test(m)&&!io.test(m))}}),a=new Set(t.map(s=>s.rest.join(" "))).size,r=0;for(;a>1&&t.every(s=>s.rest.length>r+1&&s.rest[r]===t[0].rest[r]);)r++;let n=s=>t.map(c=>{let m=s||c.rest.length<=r+1||!/^[a-z]?\d{1,3}$/i.test(c.rest[r])?r:r+1;return{theme:c.theme,size:c.size,screen:ea(c.rest.slice(m).join(" ")||"Screen")}}),i=n(!1);return new Set(i.map(s=>JSON.stringify(s))).size===e.length?i:n(!0)}function ht(e,t){let a=e.map((s,c)=>({s,i:c})).filter(s=>s.s.of===t.of),r=a.filter(s=>s.s.screen===t.screen),n=r.length||!t.of?r:a,i=s=>(t.theme&&s.theme===t.theme?2:0)+(t.size&&s.size===t.size?1:0);return n.reduce((s,c)=>i(c.s)>i(s.s)?c:s,n[0])?.i??0}function Ka(e){return e.length<2?Qn(e):co(e,Wa(e.map(t=>t.name)),e.map(t=>gt(t)).join(""))}function so(e){let t=e.filter(r=>r.media.length).map(r=>Wa(r.media.map(n=>n.name))),a=t.map(r=>new Set(r.map(n=>n.screen)));return t.length>1&&t.every((r,n)=>r.length>2&&new Set(r.map(i=>JSON.stringify(i))).size===r.length&&[...a[n]].filter(i=>a[0].has(i)).length*2>=Math.min(a[n].size,a[0].size))}function lo(e){let t=e.filter(a=>a.media.length);return co(t.flatMap(a=>a.media),t.flatMap(a=>Wa(a.media.map(r=>r.name)).map(r=>({...r,of:a.code}))),t.map(a=>`<div class="fe-dv-stage-of" data-media-label="${g(`${a.code} \xB7 ${a.label}`)}" data-media-choice="${g(a.code)}" data-media-name="${g(a.label)}"${a.rec?" data-media-rec":""}>${a.media.map(r=>gt(r,!0)).join("")}</div>`).join(""))}function co(e,t,a){let r=[...new Set(t.map(n=>n.screen))];return`<div class="fe-dv-stage" data-media-set data-shots="${g(JSON.stringify(t))}">
    <div class="fe-dv-stage-view">${a}</div>
    <div class="fe-dv-stage-cap">
      ${t[0].of?'<span class="fe-dv-stage-choice"></span>':""}
      <b class="fe-dv-stage-name"></b><span class="fe-dv-stage-at"></span>
      <span class="fe-dv-stage-vars" data-var="theme" role="group" aria-label="Light or dark"></span>
      <span class="fe-dv-stage-vars" data-var="size" role="group" aria-label="Width"></span>
      ${r.length>1?`<button type="button" class="btn" data-icon data-size="sm" data-stage="-1" title="Previous screen (\u2190)" aria-label="Previous screen">${y.prev}</button><button type="button" class="btn" data-icon data-size="sm" data-stage="1" title="Next screen (\u2192)" aria-label="Next screen">${y.next}</button>`:""}
    </div>
    ${r.length>1?`<div class="fe-dv-stage-rail">${r.map(n=>{let i=e[t.findIndex(s=>s.screen===n)];return`<button type="button" class="fe-dv-stage-pick" data-screen="${g(n)}" title="${g(n)}">${i.kind==="img"?`<img src="${g(i.src)}" alt="" loading="lazy" draggable="false">`:`<span class="fe-dv-thumb-mock">${y.file}</span>`}<span>${g(n)}</span></button>`}).join("")}</div>`:""}
  </div>`}function po(e,t){let a=[...e.querySelectorAll(".fe-dv-stage")],r=new Map(a.map(k=>[k,JSON.parse(k.dataset.shots)])),n=new Map,i=new Map,s=t()?"dark":"light";function c(k,x){let v=r.get(k),L=v[x];n.set(k,x);let H=[...k.querySelectorAll(".fe-dv-stage-view .fe-dv-media")];H.forEach((S,$)=>S.classList.toggle("on",$===x));let d=v.filter(S=>S.of===L.of),f=[...new Set(d.map(S=>S.screen))],u=k.querySelector(".fe-dv-stage-choice");u&&(u.textContent=u.title=H[x].closest("[data-media-name]").dataset.mediaName);for(let S of new Set(v.map($=>$.of)))if(S!==L.of){let $=H[ht(v,{...L,of:S})]?.querySelector("img");$&&($.loading="eager")}k.querySelector(".fe-dv-stage-name").textContent=L.screen,k.querySelector(".fe-dv-stage-at").textContent=f.length>1?`${f.indexOf(L.screen)+1} of ${f.length}`:"";for(let S of["theme","size"]){let $=k.querySelector(`[data-var="${S}"]`),M=S==="theme"?"size":"theme",T=[...new Set(d.filter(q=>q.screen===L.screen).map(q=>q[S]).filter(Boolean))];$.hidden=T.length<2,$.innerHTML=T.length<2?"":T.map(q=>{let I=d.some(K=>K.screen===L.screen&&K[S]===q&&K[M]===L[M]);return`<button type="button" class="btn" data-size="sm" data-value="${g(q)}" aria-pressed="${q===L[S]}" title="${I?ea(q):`${ea(q)}, in another ${M==="size"?"width":"theme"}`}">${ea(q)}</button>`}).join("")}k.querySelectorAll(".fe-dv-stage-pick").forEach(S=>{let $=S.dataset.screen===L.screen;S.hidden=!f.includes(S.dataset.screen);let M=S.querySelector("img"),T=H[ht(v,{screen:S.dataset.screen,theme:s||L.theme,size:"",of:L.of})]?.dataset.src;M&&T&&M.getAttribute("src")!==T&&(M.src=T),$?S.setAttribute("aria-current","true"):S.removeAttribute("aria-current");let q=S.parentElement;$&&(S.offsetLeft<q.scrollLeft||S.offsetLeft+S.offsetWidth>q.scrollLeft+q.clientWidth)&&(q.scrollLeft=S.offsetLeft-q.clientWidth/2+S.offsetWidth/2)})}let m=(k,x)=>{let v=r.get(k),L=v[n.get(k)];i.set(k,x),c(k,ht(v,{screen:x,theme:s||L.theme,size:L.size,of:L.of}))};function b(k,x){let v=r.get(k),L=v[n.get(k)],H=[...new Set(v.filter(f=>f.of===L.of).map(f=>f.screen))],d=H.indexOf(L.screen);m(k,H[(d+x+H.length)%H.length])}for(let k of a){let x=r.get(k);c(k,ht(x,{...x[0],theme:s}))}return e.addEventListener("click",k=>{let x=k.target,v=x.closest(".fe-dv-stage");if(!v)return;let L=x.closest("[data-stage]"),H=x.closest(".fe-dv-stage-pick"),d=x.closest(".fe-dv-stage-vars [data-value]");if(L)b(v,Number(L.dataset.stage));else if(H)m(v,H.dataset.screen);else if(d){let f=r.get(v),u=f[n.get(v)],S=d.parentElement.dataset.var,$=d.dataset.value;if(S==="theme"){s=$,c(v,ht(f,{...u,theme:s}));for(let M of a)M!==v&&m(M,r.get(M)[n.get(M)].screen)}else{let M=f.findIndex(T=>T.of===u.of&&T.screen===u.screen&&T.size===$&&T.theme===u.theme);c(v,M>=0?M:f.findIndex(T=>T.of===u.of&&T.screen===u.screen&&T.size===$))}v.querySelector(`[data-var="${S}"] [data-value="${CSS.escape($)}"]`)?.focus()}}),{step(k,x){let v=k.querySelector(".fe-dv-stage");return!v||!v.querySelector(".fe-dv-stage-rail")?!1:(b(v,x),!0)},choose(k,x){let v=k.querySelector(".fe-dv-stage"),L=v&&r.get(v);if(!v||!L?.some(d=>d.of===x))return;let H=L[n.get(v)];H.of!==x&&c(v,ht(L,{screen:i.get(v)??H.screen,theme:s||H.theme,size:H.size,of:x}))}}}var mt=(e,t=3)=>`<div class="fe-dv-clamp" style="--lines:${t}"><div class="fe-dv-clamp-in">${e}</div><button type="button" class="btn fe-dv-more" data-size="sm" aria-expanded="false" hidden>${y.chevronDown}More</button></div>`;function fo(e){let t=r=>{if(r.classList.contains("open"))return;let n=r.querySelector(".fe-dv-clamp-in");n.clientHeight&&(r.querySelector(".fe-dv-more").hidden=n.scrollHeight<=n.clientHeight+1)},a=new ResizeObserver(r=>r.forEach(n=>t(n.target.parentElement)));e.querySelectorAll(".fe-dv-clamp-in").forEach(r=>a.observe(r)),e.addEventListener("click",r=>{let n=r.target.closest(".fe-dv-more");if(!n)return;r.stopPropagation();let s=n.closest(".fe-dv-clamp").classList.toggle("open");n.innerHTML=y.chevronDown+(s?"Less":"More"),n.setAttribute("aria-expanded",String(s))})}var aa=(e,t)=>`<div class="fe-dp-md">${Xe(e.replace(/([^\n])\n(?!\n)/g,`$1  
`),t)}</div>`,gl=e=>/[─│┌┐└┘├┤═║╭╮╰╯]/.test(e)||/\S {3,}\S/.test(e),hl=(e,t)=>{let a=gl(e);return`<div class="fe-dp-preview" data-view="${a?"raw":"md"}">
    <button type="button" class="btn fe-dp-rawbtn" data-size="sm" aria-pressed="${a}" title="Show the text exactly as written, or rendered">${y.fmtCode}Raw</button>
    ${aa(e,t)}
    <pre class="fe-dp-pre">${g(e)}</pre>
  </div>`},ta=(e,t)=>(e??[]).map(a=>Zn(t,a)).filter(a=>!!a),mo=(e,t)=>t?`
  <div class="fe-dp-note" hidden>
    <textarea class="tb" data-note="${g(e)}" rows="2" placeholder="A note for Claude about ${g(e)}" aria-label="Note on ${g(e)}"></textarea>${Ot}
  </div>
  <div class="fe-dp-notefoot">
    <button type="button" class="btn fe-dp-addnote" data-size="sm" data-note-for="${g(e)}" aria-expanded="false" title="Add a note (n)" aria-label="Note on ${g(e)}">${y.comment}<span>Note</span>${y.chevronDown}</button>
  </div>`:"";function go(e,t,a,r,n=!1,i=!1){let s=i?[]:ta(t.images,r);return`<label class="fe-dp-opt${s.length?" tile":""}${n?" none":""}" data-code="${g(t.code)}" data-media-label="${g(`${t.code} \xB7 ${t.label}`)}" data-media-choice="${g(t.code)}" data-media-name="${g(t.label)}"${t.rec?" data-media-rec":""} title="Answer code ${g(t.code)}">
      <input type="radio" name="dp-${g(e.id)}" value="${g(t.code)}">
      ${s.length?`<span class="fe-dp-tile-img" style="--rest:${Math.min(3,Math.max(1,s.length-1))}">${s.map(c=>gt(c,!0)).join("")}</span>`:""}
      <span class="fe-dp-opt-row">
        <kbd class="fe-dp-num">${a}</kbd>
        <span class="fe-dp-opt-tx"><span class="fe-dp-opt-lbl">${g(t.label)}</span>${t.why?`<span class="fe-dp-why">${g(t.why)}</span>`:""}</span>
        ${t.rec?'<span class="badge fe-dp-rec" data-size="sm" data-tone="quiet">Recommended</span>':""}
      </span>
    </label>`}var ml=e=>e<=3?e:e===4?2:3;function ul(e,t){if(!e.group)return"";let a=t.groups?.[e.group]?.color;return`<span class="badge fe-dp-dgrp" data-size="sm" data-tone="quiet"${a?` style="--grp:${g(a)}"`:""}>${g(e.group)}</span>`}function vl(e,t,a,r){let n=ta(e.images,a),i=e.options.map(b=>({code:b.code,label:b.label,rec:!!b.rec,media:ta(b.images,a)})),s=!n.length&&so(i),c=s?0:e.options.filter(b=>b.images?.length).length,m=e.none?{code:Xt(e),label:e.noneLabel||"None of these"}:null;return`<article class="card fe-dp-card" data-id="${g(e.id)}" data-kind="decision" tabindex="-1">
    <header class="fe-dp-card-head"><span class="badge fe-dp-id" data-tone="quiet">${g(e.id)}</span><h3 class="fe-dp-q">${g(e.question)}</h3>${ul(e,t)}</header>
    ${e.context?mt(aa(e.context,a),n.length>1||s?6:3):""}
    ${s?lo(i):Ka(n)}
    <div class="fe-dp-opts${c?" gallery":""}"${c?` style="--cols:${ml(c)}"`:""} role="radiogroup" aria-label="${g(e.question)}" data-media-set>
      ${e.options.map((b,k)=>go(e,b,k+1,a,!1,s)).join("")}
      ${m?go(e,m,e.options.length+1,a,!0):""}
    </div>
    ${mo(e.id,r)}
  </article>`}function bl(e,t,a){let r=Object.entries(e.slots??{});return`<article class="card fe-dp-card" data-id="${g(e.id)}" data-kind="section" tabindex="-1">
    <header class="fe-dp-card-head">
      <span class="badge fe-dp-id" data-tone="quiet">${g(e.id)}</span>
      <h3 class="fe-dp-q">${g(e.title||e.id)}</h3>
      ${e.prio?`<span class="badge fe-dp-prio" data-prio="${g(e.prio.toLowerCase())}">${g(e.prio)}</span>`:""}
      <label class="fe-dp-agree"><span class="fe-dp-agree-lbl">Agree</span>${_n({title:"Agree with this as drafted (a)",label:`Agree with ${e.id}`,checked:!0,small:!0,cls:"fe-dp-agree-sw"})}</label>
    </header>
    ${e.read?mt(aa(e.read,t),4):""}
    ${e.pre?hl(e.pre,t):""}
    ${r.length?`<dl class="fe-dp-slots">${r.map(([n,i])=>`<div class="fe-dp-slot" data-slot="${g(n.toLowerCase())}"><dt>${g(n)}</dt><dd>${g(i)}</dd></div>`).join("")}</dl>`:""}
    ${Ka(ta(e.images,t))}
    ${mo(e.id,a)}
  </article>`}function ho(e,t,a,r,n){let i=r.groups?.[t];return`<details class="fe-grp fe-dp-grp" data-grp="${g(e)}" open${i?.color?` style="--grp:${g(i.color)}"`:""}>
    <summary class="sect" data-level="group">${$t}${g(t)}<span class="fe-grp-n">${a.length}</span></summary>
    ${i?.context?`<div class="fe-dp-grp-ctx">${mt(aa(i.context,n),2)}</div>`:""}
    <div class="fe-grp-body">${a.join("")}</div>
  </details>`}var Va=e=>e.group||"To review";function uo(e,t){let a=e.notes!==!1,r=[],n=e.decisions??[];n.length&&r.push(ho("Decisions","Decisions",n.map(s=>vl(s,e,t,a)),e,t));let i=new Map;for(let s of e.sections??[]){let c=Va(s);i.has(c)||i.set(c,[]),i.get(c).push(bl(s,t,a))}for(let[s,c]of i)r.push(ho("s:"+s,s,c,e,t));return a&&r.push(`<section class="card fe-dp-end" id="fe-dp-end">
    <h3 class="fe-dp-q">Notes for Claude</h3>
    <textarea class="tb" id="fe-dp-endnotes" rows="3" placeholder="Anything else Claude should know" aria-label="Notes for Claude"></textarea>${Ot}
  </section>`),r.join("")}var xo={hot:{label:"agent live",tip:"The agent that asked is running and sees your answer at once",rank:0},cold:{label:"agent idle",tip:"The agent that asked is idle; it sees your answer when it next runs",rank:1},unknown:{label:"agent unknown",tip:"Could not tell whether the agent that asked is running",rank:1},absent:{label:"agent gone",tip:"The session that asked has ended; your answer is kept for whoever picks this up",rank:2}},vo=e=>e.reach?xo[e.reach].rank:1,wo=[{state:"waiting",label:"Waiting on you"},{state:"never",label:"Never answered"},{state:"broken",label:"Cannot be read"},{state:"archived",label:"Archived"}],yo=(e,t=new Set)=>t.has(e.slug)||e.state==="answered"||e.state==="cleared"?"archived":e.state;function bo(e,t="",a=new Set){let r=t.trim().toLowerCase(),n=i=>!r||[i.title,i.slug,i.origin?.project,i.origin?.topic].some(s=>s?.toLowerCase().includes(r));return wo.map(i=>({...i,rows:e.filter(s=>yo(s,a)===i.state&&n(s)).sort((s,c)=>vo(s)-vo(c)||c.mtime-s.mtime)})).filter(i=>i.rows.length)}var Ga=Ke("bfb-dp-archived-v1",[],Array.isArray);function Be(e,t=Date.now()/1e3){let a=Math.max(0,t-e);return a<60?"just now":a<3600?`${Math.floor(a/60)} min`:a<86400?`${Math.floor(a/3600)} h`:a<86400*14?`${Math.floor(a/86400)} d`:`${Math.floor(a/(86400*7))} w`}var xl=e=>[e?.project,e?.topic,e?.goal&&`goal ${e.goal}`,e?.milestone,e?.card&&`card ${e.card}`].filter(Boolean).join(" \xB7 ");function ko(e,t,a=Ut.dpPages){let r=[],n="",i=!1,s=null,c=new Set(["never","archived"]),m=()=>new Set(Ga.get());e.innerHTML=`<div class="bar fe-lens-tools" data-inset hidden>
      <label class="fe-lens-box"><input id="fe-dpl-q" class="tb" data-lead="search" type="search" placeholder="Filter" spellcheck="false" autocomplete="off" title="Title, name, project and topic. Esc clears."></label>
    </div><div class="fe-dpl-rows"></div>`;let b=e.querySelector(".fe-lens-tools"),k=e.querySelector(".fe-dpl-rows"),x=e.querySelector("#fe-dpl-q"),v=f=>{let u=f.state==="waiting"&&!f.seen,S=f.state==="answered"&&f.answered?f.answered:f.mtime,$=m().has(f.slug),M=f.state==="answered"||f.state==="cleared"?"":`<span class="btn fe-dpl-arch" role="button" tabindex="-1" data-icon data-size="xs" data-arch="${g(f.slug)}" title="${$?"Put back":"Archive"}" aria-label="${$?"Put back":"Archive"} ${g(f.title??f.slug)}">${$?y.reset:y.archive}</span>`,T=xl(f.origin),q=f.reach&&xo[f.reach],I=q?`<span class="fe-dpl-reach" data-reach="${f.reach}" title="${g(q.tip)}">${g(q.label)}</span>`:"",K=f.state==="answered"&&f.told==="undelivered",U=[K?'<span class="fe-dpl-told" data-told="undelivered" title="Saved, but the agent was not told">agent not told</span>':"",I,T&&g(T)].filter(Boolean).join(" \xB7 ");return`<button type="button" class="row fe-dpl-row${u?" unseen":""}"${K?' data-told="undelivered"':""} data-path="${g(f.path)}" data-slug="${g(f.slug)}"${f.reach?` data-reach="${f.reach}"`:""} title="${g(f.title??f.slug)}${u?" \xB7 you have not opened this one yet":""}${q?` \xB7 ${g(q.tip)}`:""}">
        <span class="fe-row-ico">${y.opinion}${u?'<i class="fe-dpl-dot" aria-label="Not opened yet"></i>':""}</span>
        <span class="fe-dpl-tx"><span class="fe-dpl-title">${g(f.title??f.slug)}</span>${U?`<span class="fe-dpl-origin">${U}</span>`:""}</span>
        <span class="fe-dpl-age" title="${g(We(S*1e3))}">${g(Be(S))}</span>
        ${M}${f.items?`<span class="badge fe-dpl-n" data-tone="${f.state==="waiting"?"solid":"quiet"}" title="${f.items} item${f.items===1?"":"s"}">${f.items}</span>`:""}
      </button>`},L=()=>{if(b.hidden=!r.length,!r.length){k.innerHTML=Ze("empty","No decision pages yet",{icon:y.opinion,hintHtml:"Pages an agent asks you<br>to answer show up here"});return}let f=bo(r,n,m());if(!f.length){k.innerHTML=Ze("filtered","No page matches",{actions:[Tn]});return}k.innerHTML=f.map(u=>`<details class="fe-grp fe-dpl-band" data-band="${u.state}"${n||!c.has(u.state)?" open":""}>
        <summary class="sect" data-level="group">${$t}${g(u.label)}<span class="fe-grp-n">${u.rows.length}</span></summary>
        <div class="fe-grp-body">${u.rows.map(v).join("")}</div>
      </details>`).join("")},H=0,d=()=>{let f=++H;return a().then(u=>{f===H&&(r=u,L())}).catch(u=>{f===H&&(b.hidden=!0,k.innerHTML=Ze("failed","Decision pages could not be listed",{hint:_e(u),actions:[{a:"retry",label:"Try again",title:"List the decision pages again"}]}))})};x.addEventListener("input",()=>{n=x.value,L()}),k.addEventListener("toggle",f=>{let u=f.target;!u.dataset?.band||n||(u.open?c.delete(u.dataset.band):c.add(u.dataset.band))},!0),k.addEventListener("click",f=>{let u=f.target.closest("[data-arch]");if(u){f.stopPropagation();let M=u.dataset.arch,T=Ga.get();Ga.set(T.includes(M)?T.filter(q=>q!==M):[...T,M]),L();return}let S=f.target.closest(".fe-dpl-row");if(S){t(S.dataset.path+"/");return}let $=f.target.closest(".empty [data-a]")?.dataset.a;$==="clear"?(x.value="",n="",L(),x.focus()):$==="retry"&&(k.innerHTML=Ze("loading","Loading\u2026"),d())}),qn(()=>(i?Promise.resolve(r):(i=!0,d().then(()=>r))).then(f=>bo(f).flatMap(u=>u.rows).map(u=>({title:u.title??u.slug,sub:`${wo.find(S=>S.state===yo(u,m())).label} \xB7 ${Be(u.mtime)}`,group:"Decisions",icon:y.opinion,run:()=>t(u.path+"/")})))),document.addEventListener("bfb-dp-answered",f=>{let u=f.detail,S=r.find($=>$.slug===u);S&&(H++,S.state="answered",S.answered=Date.now()/1e3,S.seen=!0,L(),s&&d())}),document.addEventListener("bfb-lens",f=>{let u=f.detail==="decisions";s&&(clearInterval(s),s=null),u&&(i||(k.innerHTML=Ze("loading","Loading\u2026")),i=!0,d(),s=setInterval(()=>{document.hidden||d()},1e4))})}function $o(e,t,a=t){if(!e.some(n=>n.n))return"";let r=e.filter(n=>n.n).map(n=>`<i data-state="${g(n.state)}" title="${n.n} ${g(n.label)}"></i>`.repeat(n.n)).join("");return`<span class="fe-dv-meter" title="${g(a)}"><span class="fe-dv-bar">${r}</span><span class="fe-dv-meter-n">${g(t)}</span></span>`}var wl=4;function So(e,t){let a,r=e.map(n=>{let i=n.group&&n.group!==a?`<li class="fe-dv-outline-grp">${g(n.group)}</li>`:"";a=n.group;let s=n.id.length<=wl;return`${i}<li><button type="button" class="row fe-dv-outline-row" data-target="${g(n.id)}" data-state="${g(n.state??"")}" title="${g(s?n.label:`${n.id}: ${n.label}`)}">
      <i></i>${s?`<span class="fe-dv-outline-id">${g(n.id)}</span>`:""}<span class="fe-dv-outline-lbl">${g(n.label)}</span><span class="fe-dv-outline-val">${g(n.value??"")}</span>
    </button></li>`}).join("");return`<nav class="fe-dv-outline" aria-label="${g(t)}"><div class="fe-dv-outline-h">${g(t)}</div><ol>${r}</ol></nav>`}function Mo(e,t,a){let r=e.querySelector(`.fe-dv-outline-row[data-target="${CSS.escape(t)}"]`);r&&(a.state!==void 0&&(r.dataset.state=a.state),a.value!==void 0&&(r.querySelector(".fe-dv-outline-val").textContent=a.value))}function Eo(e,t,a,r,n=()=>null){e.addEventListener("click",b=>{let k=b.target.closest(".fe-dv-outline-row");k&&r(k.dataset.target)});let i=new Map,s=b=>{let k=b.getBoundingClientRect(),x=t.getBoundingClientRect();return k.bottom>x.top&&k.top<x.bottom},c=()=>{let b=n(),k=b&&s(b)?b:a.find(L=>i.get(L));if(!k)return;e.querySelectorAll(".fe-dv-outline-row.active").forEach(L=>{L.classList.remove("active"),L.removeAttribute("aria-current")});let x=e.querySelector(`.fe-dv-outline-row[data-target="${CSS.escape(k.dataset.id??"")}"]`);if(!x)return;x.classList.add("active"),x.setAttribute("aria-current","location");let v=x.closest("ol");(x.offsetTop<v.scrollTop||x.offsetTop+x.offsetHeight>v.scrollTop+v.clientHeight)&&(v.scrollTop=x.offsetTop-v.clientHeight/2)},m=new IntersectionObserver(b=>{b.forEach(k=>i.set(k.target,k.isIntersecting)),c()},{root:t,rootMargin:"0px 0px -55% 0px"});return a.forEach(b=>m.observe(b)),c}var yl={requested:"the agent was woken",queued:"the message waits for the agent",undelivered:"the agent was not told","no-origin":"the page names no agent to tell"},kl="Answered, but the agent was not told. It will see it next time it reads its pages.",$l=e=>!e||e.state==="no-target"?"":e.state==="written"?`<span class="fe-dp-sent-ruling" title="${g(`Noted on ${e.target} in the goal record`)}">Ruling noted on ${g(e.target.replace(/^(\w{6})\w{6}/,"$1\u2026"))}</span>`:`<span class="fe-dp-sent-ruling" data-tone="warn" title="${g(e.reason)}">Ruling not noted on ${g(e.target.replace(/^(\w{6})\w{6}/,"$1\u2026"))}</span>`,Sl="Not sent. Nothing was written; the picks line is on your clipboard instead.",Ml="Not sent. Nothing was written; the answer is on your clipboard to paste to the agent.",El=new Set(["unavailable","dp_unavailable"]),Ll=e=>e?.code??"",Lo=()=>`<span class="fe-dp-bar-end">
  <button type="button" class="btn" data-size="sm" id="fe-dp-panel" aria-pressed="false" aria-controls="fe-dp-answer" title="Preview the answer (p)">${y.eye}Answer</button>
  <button type="button" class="btn" data-variant="outline" data-size="sm" id="fe-dp-copy" title="Copy the answer (c)">${y.copy}<span>Copy</span></button>
  <button type="button" class="btn" data-variant="solid" data-size="sm" id="fe-dp-submit" title="Send to the agent (s or \u2318\u21A9)">${y.send}Submit</button></span>`,To=()=>`
  <section class="card fe-dp-answer" id="fe-dp-answer" hidden aria-label="The answer as it will be sent">
    <p class="notice" id="fe-dp-answer-note" hidden></p>
    <pre class="fe-dp-answer-text" id="fe-dp-answer-text"></pre>
  </section>`,zo=()=>'<section class="card fe-dp-sent" id="fe-dp-sent" hidden></section>';function Co(e,t,a,r,n,i){let s=Y=>t.querySelector(Y),c=s("#fe-dp-answer"),m=s("#fe-dp-answer-text"),b=s("#fe-dp-answer-note"),k=s("#fe-dp-panel"),x=s("#fe-dp-copy"),v=s("#fe-dp-submit"),L=s("#fe-dp-sent"),H=a?"gcc":"outside",d="",f=null,u=0,S=!1,$=Promise.resolve(),M=(Y,te,ne="")=>{b.hidden=!Y,b.textContent=Y,b.title=ne,te?b.dataset.tone=te:delete b.dataset.tone},T=()=>{let Y=Qt(e,n.state());x.querySelector("span").textContent=Y.flagged?`Copy (${Y.flagged})`:"Copy",v.innerHTML=y.send+(f?"Replace answer":"Submit"),v.disabled=H!=="gcc"||S,v.title=H==="outside"?"This page is not in gcc's registry, so it cannot be sent; Copy gives the picks line":H==="down"?"gcc cannot be reached, so nothing can be sent; Copy gives the picks line":f?"Send a new answer in place of the one already sent (s or \u2318\u21A9)":"Send the answer to the agent that asked (s or \u2318\u21A9)"},q=()=>{let Y=++u,te=n.state(),ne=()=>{d=Rn(e,te),m.textContent=d,T()};return a?Oe().dp("compose",a,jn(e,te)).then(oe=>{Y===u&&(H="gcc",d=oe.answer,m.textContent=d,M(""),T())}).catch(oe=>{Y===u&&(H="down",ne(),M("Answer path down: gcc could not compose the answer, so nothing can be sent. Copy the picks line and paste it to the agent.","danger",_e(oe)))}):(ne(),M("This page is not in gcc's registry, so it cannot be sent. Copy gives the picks line to paste to the agent."),Promise.resolve())},I=null,K=()=>{T(),I&&clearTimeout(I),I=setTimeout(()=>{$=q()},150)},j=async()=>{I&&(clearTimeout(I),I=null,$=q()),await $},U=Y=>{c.hidden=!Y,k.setAttribute("aria-pressed",String(Y))},_=async()=>{if(await j(),!await it(d)){U(!0),i("Copy was refused; the answer is in the panel to select by hand");return}kt(x),H!=="gcc"&&i("Copied the picks line; gcc did not compose it")},B=(Y,te)=>{if(!f){L.hidden=!0;return}let ne=Y?.state?yl[Y.state]??Y.state:"whether the agent was told is not recorded",oe=te?In(e,te):null;L.hidden=!1,L.dataset.told=Y?.state??"unknown",L.innerHTML=`<p class="fe-dp-sent-head"><strong>Answered ${g(Be(f.submitted_at)==="just now"?"just now":`${Be(f.submitted_at)} ago`)}</strong>
        <span class="fe-dp-sent-told" title="${g(f.via?`Sent from the ${f.via}`:"Sent")}">${g(ne)}</span>${$l(ee)}</p>
      ${oe?`<div class="fe-dp-sent-picks">${oe.picks.map(X=>`<span class="chip" data-size="sm" ${X.moved?'data-tone="due" data-fill':'data-tone="quiet"'} title="${g(`${X.id}${X.code} \xB7 ${X.moved?"moved off the recommendation":"as recommended"}`)}"><span>${g(X.id)} \xB7 ${g(X.label)}</span></span>`).join("")}</div>
        ${oe.lines.length?`<ul class="fe-dp-sent-lines">${oe.lines.map(X=>`<li>${g(X)}</li>`).join("")}</ul>`:""}`:""}
      <details class="fe-dp-sent-full"><summary>Full answer as sent</summary><pre>${g(f.answer)}</pre></details>`,T()},ee=null,V=async(Y=!1)=>{let te=async X=>{if(!await Oe().exists(r+X))return null;try{return JSON.parse(await Oe().text(r+X))}catch{return null}};if(f=await te(".answer.json"),!f||typeof f.answer!="string"){f=null,B(null,null);return}let ne=await te(".notify.json");ee=await te(".ruling.json");let oe=null;if(a)try{oe=Nn(e,await Oe().dp("parse",a,{answer:f.answer}))}catch{oe=null}oe&&(Y||n.editedAt()<f.submitted_at*1e3)&&n.replace(oe),B(ne,oe),K()},re=async()=>{if(S)return;if(await j(),H!=="gcc"||!a){let te=await it(d);U(!0),i(te?Sl:"Not sent. Nothing was written; copy the picks line from the panel.");return}let Y=!!f;if(!(Y&&!await Wt("Replace the answer you already sent? The agent is told again.","Replace"))){S=!0,T();try{let ne=(await Oe().dp("submit",a,{answer:d,replace:Y}))?.notify?.state;i(ne==="requested"?"Sent. The agent was woken.":ne==="queued"?"Sent. The agent is idle; the message waits for it.":kl),document.dispatchEvent(new CustomEvent("bfb-dp-answered",{detail:a})),await V(!0)}catch(te){let ne=Ll(te);if(ne==="dp_conflict")i("Answered somewhere else already. Use Replace answer to send yours instead."),await V();else if(El.has(ne)){let oe=await it(d);U(!0),M("Not sent: gcc's page server is not answering, so nothing was written. Paste this answer to the agent, or Submit again once the server is back.","danger",_e(te)),i(oe?Ml:"Not sent. Nothing was written; copy the answer from the panel.")}else U(!0),M(`Not sent: ${_e(te)}`,"danger",String(ne||"")),i(`Not sent: ${_e(te)}`)}finally{S=!1,T()}}};return k.addEventListener("click",()=>U(c.hidden)),x.addEventListener("click",()=>void _()),v.addEventListener("click",()=>void re()),T(),$=q(),V(),{changed:K,togglePanel:()=>U(c.hidden),copy:_,submit:re}}var Ua=e=>`${e} ${e===1?"item":"items"}`;function Tl(e,t=Date.now()){if(!e)return[];let r=[["Project",e.project,""],["Session",e.session,""],["Goal",e.goal,"goal "],["Row",e.goal&&e.row?String(e.row).replace(/^#/,""):void 0,"#"],["Milestone",e.milestone,""],["Card",e.board?void 0:e.card,"card "]].filter(n=>!!n[1]).map(([n,i,s])=>({label:n,value:s+i,copy:i}));if(e.created){let n=Date.parse(e.created);if(Number.isNaN(n))r.push({label:"Asked",value:`asked ${e.created}`,copy:e.created});else{let i=Be(n/1e3,t/1e3);r.push({label:"Asked",value:i==="just now"?"asked just now":`asked ${i} ago`,copy:e.created,title:`Asked ${We(n)}`,copyName:"the exact time"})}}return r}function zl(e){let t=Oe().server;if(!e?.board||t===null)return"";let a=`${t}/b/${encodeURIComponent(e.board)}${e.card?`?card=${encodeURIComponent(e.card)}`:""}`;return`<a class="chip fe-dp-olink" data-size="sm" data-fill href="${g(a)}" target="_blank" rel="noopener" title="${e.card?"The card this page rules on":"The board this page belongs to"}">${yt.column}<span>${g(e.card||e.board)}</span></a>`}function Cl(e,t){let a=e.decisions?.length??0,r=e.sections?.length??0,n=[a?`${a} decision${a===1?"":"s"}`:"",r?`${r} to review`:""].filter(Boolean).join(", "),i=e.origin?.topic;return`<header class="fe-dp-head">
      <div class="fe-dp-titlebar">
        <h1 class="fe-dp-title">${g(e.title||"Decisions")}</h1>
        <button type="button" id="fe-dp-files" class="btn" data-variant="outline" data-size="sm" data-tone="accent" data-docview-files title="Show the files in this folder">${y.list}Files</button>
      </div>
      ${i?`<p class="fe-dp-topicline"><span class="fe-dp-topic" title="Topic">${g(i)}</span></p>`:""}
      <p class="fe-dp-origin">${zl(e.origin)}${Tl(e.origin).map(s=>`<button type="button" class="fe-dp-fact" data-fact="${g(s.label.toLowerCase())}" data-copy="${g(s.copy)}"${s.copyName?` data-copy-name="${g(s.copyName)}"`:""} title="${g(`${s.title??s.label}. Click to copy ${s.copyName??s.copy}`)}">${g(s.value)}</button>`).join("")}<span class="fe-dp-count">${g(n)}</span></p>
      ${e.intro?`<div class="fe-dp-intro">${mt(Xe(e.intro,t),2)}</div>`:""}
    </header>
    ${zo()}
    <div class="fe-dp-bar" id="fe-dp-bar">
      <span id="fe-dp-meter"></span>
      <span class="fe-dp-progress" id="fe-dp-progress" aria-live="polite"></span>
      <span class="fe-dp-steps" role="group" aria-label="Cards">
        <button type="button" class="btn" data-icon data-size="sm" id="fe-dp-prev" title="Previous card (k)" aria-label="Previous card">${y.prev}</button>
        <span id="fe-dp-at"></span>
        <button type="button" class="btn" data-icon data-size="sm" id="fe-dp-next" title="Next card (j)" aria-label="Next card">${y.next}</button>
      </span>
      <button type="button" class="btn" data-size="sm" id="fe-dp-one" aria-pressed="false" title="One card at a time (o)">${y.image}One by one</button>
      ${e.notes!==!1?`<button type="button" class="btn" data-size="sm" id="fe-dp-notes" aria-pressed="false" title="Show a note field on every card (m)">${y.notes}Notes</button>`:""}
      <button type="button" class="btn" data-size="sm" id="fe-dp-marks" aria-pressed="true" title="Show or hide the marks on every picture" hidden>${y.tag}Marks</button>
      <button type="button" class="btn" data-size="sm" id="fe-dp-flagged" aria-pressed="false" title="Only cards you changed or noted (f)">${y.pin}Flagged only</button>
      <button type="button" class="btn" data-size="sm" id="fe-dp-reset" title="Put every answer back as drafted">${y.reset}Reset</button>
      <span class="fe-dp-bar-gap"></span>${Lo()}
    </div>
    ${To()}`}function Al(e){return[...(e.decisions??[]).map(t=>({id:t.id,label:t.question,group:"Decisions"})),...(e.sections??[]).map(t=>({id:t.id,label:t.title||t.id,group:Va(t)}))]}var Ya={id:"decision-page",on:"folder",claims:(e,t)=>t.includes("config.json"),async mount({root:e,base:t,path:a,toast:r,slug:n}){let i=null;try{i=Pn(await Oe().text(t+"config.json"))}catch{i=null}if(!i)return!1;let s=n??a.match(/\/decision-pages\/([^/]+)\/$/)?.[1];s&&Oe().dp("seen",s).catch(()=>{}),e.innerHTML=`<div class="fe-dp-layout">
        <div class="fe-dp-col">${Cl(i,t)}<div id="fe-dp-body">${uo(i,t)}</div></div>
        <aside class="fe-dp-side">${So(Al(i),"On this page")}</aside>
      </div>`,i.accent&&e.style.setProperty("--ac",i.accent),Hl(i,e,s,t,r),no(e,r),fo(e),e.querySelector(".fe-dp-origin")?.addEventListener("click",m=>{let b=m.target.closest(".fe-dp-fact");b&&Kr(b,b.dataset.copy).then(k=>r(k?`Copied ${b.dataset.copyName??b.dataset.copy}`:"Copy failed"))});let c=e.querySelector("#fe-dp-marks");if(e.querySelector(".fe-dv-media[data-marks]")){let m=Ct("bfb-dp-marks-off",!1),b=k=>{to(e,k),c.setAttribute("aria-pressed",String(k)),m.set(!k)};c.hidden=!1,c.addEventListener("click",()=>b(e.classList.contains("marks-off"))),b(!m.get())}return!0}};function Hl(e,t,a,r,n){let i=Dn(e),s=Ke(i,null,E=>E===null||typeof E=="object"),c=Ke(i.replace("bfb-dp-answers:","bfb-dp-edited:"),0,E=>typeof E=="number"),m=Ke(i.replace("bfb-dp-answers:","bfb-dp-folded:"),[],Array.isArray),b=Ct("bfb-dp-notes-on",!1),k=e.notes!==!1,x=Na(e,s.get()),v=t.querySelector(".fe-dv-outline"),L=()=>[...t.querySelectorAll(".fe-dp-card")],H=E=>L().find(A=>A.dataset.id===E),d=(E,A)=>{let z=E.querySelector(".fe-dp-note"),ae=E.querySelector(".fe-dp-addnote");!z||!ae||(z.hidden=!A,ae.setAttribute("aria-expanded",String(A)))},f=E=>{let A=E.dataset.id,z=Zt(e,x,A);z?E.dataset.flag=z:delete E.dataset.flag;let ae=E.querySelector("textarea[data-note]");ae&&E.classList.toggle("has-note",!!ae.value.trim());let ye=E.dataset.kind==="decision"?x.picks[A]??"":x.agree[A]===!1?"no":"";Mo(v,A,{state:z??"drafted",value:ye})},u=()=>{let E=Qt(e,x),A=L().map(ae=>ae.dataset.id),z=ae=>A.filter(ye=>Zt(e,x,ye)===ae).length;t.querySelector("#fe-dp-meter").innerHTML=$o([{state:"changed",n:z("changed"),label:"changed"},{state:"noted",n:z("noted"),label:"noted"},{state:"drafted",n:z(null),label:"as drafted"}],"",Ua(E.items)),t.querySelector("#fe-dp-progress").textContent=E.asDrafted?`${Ua(E.items)} \xB7 all as drafted`:`${Ua(E.items)} \xB7 ${E.flagged} flagged`},S=()=>{for(let A of L()){let z=A.dataset.id;if(A.dataset.kind==="decision")for(let Se of A.querySelectorAll('input[type="radio"]'))Se.checked=Se.value===x.picks[z];A.dataset.kind==="decision"&&oe.choose(A,x.picks[z]);let ae=A.querySelector(".fe-dp-agree-sw");ae&&(ae.checked=x.agree[z]!==!1,A.classList.toggle("disagree",!ae.checked));let ye=A.querySelector("textarea[data-note]");ye&&(ye.value=x.notes[z]??"",d(A,b.get()||!!ye.value.trim())),f(A)}let E=t.querySelector("#fe-dp-endnotes");E&&(E.value=x.endNotes),t.querySelector("#fe-dp-notes")?.setAttribute("aria-pressed",String(b.get())),u(),M?.changed()},$=()=>{s.set(x),c.set(Date.now()),u(),M?.changed()},M=null,T=new Set(m.get());for(let E of t.querySelectorAll(".fe-dp-grp"))T.has(E.dataset.grp)&&(E.open=!1),E.addEventListener("toggle",()=>{E.open?T.delete(E.dataset.grp):T.add(E.dataset.grp),m.set([...T])});t.addEventListener("change",E=>{let A=E.target,z=A.closest(".fe-dp-card");if(z){if(A.type==="radio")x.picks[z.dataset.id]=A.value,oe.choose(z,A.value);else if(A.classList.contains("fe-dp-agree-sw"))x.agree[z.dataset.id]=A.checked,z.classList.toggle("disagree",!A.checked);else return;j(z,!1),f(z),$()}}),t.addEventListener("input",E=>{let A=E.target;if(A.id==="fe-dp-endnotes"){x.endNotes=A.value,$();return}let z=A.closest(".fe-dp-card");!z||!A.dataset.note||(x.notes[A.dataset.note]=A.value,f(z),$())}),t.addEventListener("click",E=>{let A=E.target,z=A.closest(".fe-dp-addnote"),ae=A.closest(".fe-dp-card");if(z&&ae){_(ae);return}let ye=A.closest(".fe-dp-rawbtn");if(ye){let Se=ye.closest(".fe-dp-preview");Se.dataset.view=Se.dataset.view==="raw"?"md":"raw",ye.setAttribute("aria-pressed",String(Se.dataset.view==="raw"))}ae&&!A.closest("input, textarea, a, button, label")?j(ae,!1):ae&&K(ae)});let q=null,I=()=>{},K=E=>{q!==E&&(q?.classList.remove("current"),q=E,E.classList.add("current"),re(),I())},j=(E,A=!0)=>{if(K(E),E.focus({preventScroll:!0}),V()){A&&(t.scrollTop=0);return}A&&E.scrollIntoView({block:E.offsetHeight>t.clientHeight-160?"start":"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},U=E=>{k&&(d(E,!0),K(E),E.querySelector("textarea[data-note]")?.focus())},_=E=>{let A=E.querySelector(".fe-dp-note");A&&!A.hidden?d(E,!1):U(E)};I=Eo(v,t,L(),E=>{let A=H(E);if(!A)return;let z=A.closest("details");z&&!z.open&&(z.open=!0),j(A)},()=>q);let B=()=>L().filter(E=>V()?!t.classList.contains("flagged-only")||!!E.dataset.flag:E.offsetParent!==null),ee=E=>{let A=B();if(!A.length)return;let z=q?A.indexOf(q):-1;j(A[Math.max(0,Math.min(A.length-1,z<0?E>0?0:A.length-1:z+E))])},V=()=>t.classList.contains("one"),re=()=>{let E=B(),A=q?E.indexOf(q):-1;t.querySelector("#fe-dp-at").textContent=`${A+1} of ${E.length}`,t.querySelector("#fe-dp-prev").disabled=A<=0,t.querySelector("#fe-dp-next").disabled=A<0||A>=E.length-1,t.classList.toggle("at-end",A===E.length-1)},Y=E=>{if(E&&!q){let ae=L().filter(ye=>ye.offsetParent!==null);(ae[0]??L()[0])&&K(ae[0]??L()[0])}t.classList.toggle("one",E);let A=t.querySelector("#fe-dp-one");A.setAttribute("aria-pressed",String(E)),A.title=E?"Every card in a list (o)":"One card at a time (o)";let z=q?.closest("details");E&&z&&!z.open&&(z.open=!0),re(),E?t.scrollTop=0:q?.scrollIntoView({block:"start"})},te=Ae("bfb-dp-one-v1","auto"),ne=()=>{Y(!V()),te.set(V()?"on":"off")};t.querySelector("#fe-dp-one").addEventListener("click",ne),t.querySelector("#fe-dp-prev").addEventListener("click",()=>ee(-1)),t.querySelector("#fe-dp-next").addEventListener("click",()=>ee(1));let oe=po(t,()=>(t.closest("[data-theme]")??document.documentElement).dataset.theme!=="light"),X=E=>{if(t.classList.toggle("flagged-only",E),t.querySelector("#fe-dp-flagged").setAttribute("aria-pressed",String(E)),V()){let A=B();A.length&&!A.includes(q)&&j(A[0])}re()},ge=E=>{if(k){b.set(E);for(let A of L())d(A,E||!!A.querySelector("textarea[data-note]")?.value.trim());t.querySelector("#fe-dp-notes")?.setAttribute("aria-pressed",String(E))}};t.querySelector("#fe-dp-notes")?.addEventListener("click",()=>ge(!b.get())),t.querySelector("#fe-dp-flagged").addEventListener("click",()=>X(!t.classList.contains("flagged-only"))),t.querySelector("#fe-dp-reset").addEventListener("click",async()=>{await Wt("Put every answer back as drafted? Your picks and notes on this page are cleared.","Clear my answers")&&(x=Ht(e),s.set(null),c.set(Date.now()),S())}),M=Co(e,t,a,r,{state:()=>x,replace:E=>{x=E,s.set(x),S()},editedAt:()=>c.get()},n);let se=()=>!t.hidden;fe("dp-next",()=>ee(1),se),fe("dp-prev",()=>ee(-1),se),fe("dp-one",ne,se),fe("dp-shot",E=>{let A=q??L().find(z=>z.querySelector(".fe-dv-stage"));A&&oe.step(A,E==="\u2190"?-1:1)},()=>se()&&!!t.querySelector(".fe-dv-stage-rail")),fe("dp-first",()=>{let E=B();E[0]&&j(E[0])},se),fe("dp-last",()=>{let E=B();E.length&&j(E[E.length-1])},se),fe("dp-pick",E=>{let A=Number(E?.slice(-1)),z=q?.dataset.kind==="decision"?q.querySelectorAll('input[type="radio"]')[A-1]:void 0;z&&!z.checked&&(z.checked=!0,z.dispatchEvent(new Event("change",{bubbles:!0})))},()=>se()&&q?.dataset.kind==="decision"),fe("dp-agree",()=>{let E=q?.querySelector(".fe-dp-agree-sw");E&&(E.checked=!E.checked,E.dispatchEvent(new Event("change",{bubbles:!0})))},()=>se()&&q?.dataset.kind==="section"),fe("dp-note",()=>q&&U(q),()=>se()&&k&&!!q),fe("dp-notes-all",()=>ge(!b.get()),()=>se()&&k),fe("dp-end-notes",()=>{let E=t.querySelector("#fe-dp-endnotes");E?.scrollIntoView({block:"center"}),E?.focus()},()=>se()&&k),fe("dp-flagged",()=>X(!t.classList.contains("flagged-only")),se),fe("dp-theme",()=>Ge("theme"),se),fe("dp-panel",()=>M?.togglePanel(),se),fe("dp-copy",()=>void M?.copy(),se),fe("dp-submit",()=>void M?.submit(),se);let De=()=>!!document.activeElement?.closest("#fe-dp textarea");fe("dp-esc",()=>{if(eo(t))return;let E=document.activeElement?.closest(".fe-dp-card");document.activeElement?.blur(),E&&j(E,!1)},()=>se()&&(De()||!!t.querySelector(".zoomed"))),S();let je=[...t.querySelectorAll(".fe-dv-stage")].filter(E=>E.querySelectorAll(".fe-dv-media").length>2).length>1;Y(te.get()==="on"||te.get()==="auto"&&je&&(t.parentElement?.clientWidth??0)>=1e3)}function Ao(e){let t;return(a,r=2400,n)=>{if(e.textContent=a,n){let i=document.createElement("button");i.className="fe-toast-act",i.textContent=n.label,i.title=n.label,i.addEventListener("click",()=>{n.run(),e.classList.remove("show")}),e.append(" \xB7 ",i),r=Math.max(r,6e3)}e.classList.toggle("act",!!n),Bt(e),e.classList.add("show"),clearTimeout(t),t=setTimeout(()=>e.classList.remove("show"),r)}}var Ol=zt(hn,["dark","light","system"],"dark");var ql=()=>matchMedia("(prefers-color-scheme: dark)").matches;function Ho(e){return e==="system"?ql()?"dark":"light":e}function ra(e,t,a=!0){e.dataset.mode=t,e.dataset.theme=Ho(t),a&&Ol.set(t)}function Oo(e){matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{e.dataset.mode==="system"&&(e.dataset.theme=Ho("system"))})}var Ff=Ae("bfb-app-icon","classic");var Ja="-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",he=(e,t,a,r=Ja)=>({id:e,name:t,stack:`${a},${r}`}),Bf=[{id:"system",name:"System",stack:Ja},he("inter","Inter","Inter"),he("manrope","Manrope","Manrope"),he("open-sans","Open Sans","'Open Sans'"),he("avenir","Avenir Next","'Avenir Next',Avenir"),he("helvetica","Helvetica Neue","'Helvetica Neue',Helvetica"),he("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),he("seravek","Seravek","Seravek"),he("charter","Charter","Charter","Georgia,serif"),he("iowan","Iowan Old Style","'Iowan Old Style'","Georgia,serif")],Wf=[{id:"system",name:"System",stack:Ja},he("inter","Inter","Inter"),he("montserrat","Montserrat","Montserrat"),he("avenir","Avenir Next","'Avenir Next',Avenir"),he("futura","Futura","Futura"),he("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),he("gill","Gill Sans","'Gill Sans'"),he("editorial","Editorial","'PP Editorial Old'","Georgia,serif"),he("charter","Charter","Charter","Georgia,serif"),he("baskerville","Baskerville","Baskerville","Georgia,serif")],qt="Menlo,Consolas,monospace",Kf=[{id:"system",name:"System mono",stack:`'SF Mono',${qt}`},he("jetbrains","JetBrains Mono","'JetBrains Mono'",qt),he("fira","Fira Code","'Fira Code'",qt),he("source","Source Code Pro","'Source Code Pro'",qt),he("google","Google Sans Code","'Google Sans Code'",qt)],Vf={text:Ae("bfb-font-text","system"),head:Ae("bfb-font-head","rounded"),code:Ae("bfb-font-code","system")};function qo(e,t){e.dataset.docview=t}var Do=`.fe-dp-list{max-width:1180px;margin:0 auto}
.fe-dp-list .fe-lens-tools[hidden]{display:none}
.fe-dp-list .fe-dp-titlebar{padding:0 calc(var(--gut) + var(--row-px))}
.fe-dp-list-cols:has(>.fe-dp-list-goals:empty){grid-template-columns:minmax(0,820px);justify-content:center}
.fe-dp-list-cols{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:var(--sp-8);margin-top:var(--sp-6);align-items:start}
.fe-dp-list-cols .fe-dpl-title{white-space:normal}
.fe-dp-list-goals-h{margin:0 0 var(--sp-4)}
.fe-dp-goal{margin:0 0 var(--sp-6)}
.fe-dp-goal-name{margin:0 0 var(--sp-3);color:var(--dm);font-size:var(--fs-sm);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.fe-dp-goal-row{padding:var(--sp-4) 0;border-top:1px solid var(--bd)}
.fe-dp-goal-top{display:flex;align-items:baseline;gap:var(--sp-5)}
.fe-dp-goal-ask{flex:1;min-width:0;margin:0;color:var(--tx);font-size:var(--row-fs);line-height:1.45;overflow-wrap:anywhere}
.fe-dp-goal-age{flex:none;color:var(--dm);font-size:var(--fs-sm)}
.fe-dp-goal-sub{margin:var(--sp-1) 0 0;color:var(--dm);font-size:var(--fs-sm);line-height:1.4;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
@media (max-width:820px){#fe-dp:has(.fe-dp-list){padding:var(--sp-6) var(--sp-3)}.fe-dp-list-goals{padding:0 calc(var(--gut) + var(--row-px))}.fe-dp-list-cols{grid-template-columns:minmax(0,1fr)}.fe-dp-list .fe-dpl-arch{opacity:1}}`,Pt=e=>Date.parse(e.at??"")||0,Pl=e=>e.filter(t=>t.rows.length).map(t=>({...t,rows:[...t.rows].sort((a,r)=>Pt(r)-Pt(a))})).sort((t,a)=>Pt(a.rows[0])-Pt(t.rows[0]));function Dl(e){let t=Pl(e),a=t.reduce((r,n)=>r+n.rows.length,0);return a?`<h2 class="sect fe-dp-list-goals-h" data-level="group">Goals waiting on you<span class="fe-grp-n">${a}</span></h2>`+t.map(r=>`<section class="fe-dp-goal">
    <p class="fe-dp-goal-name" title="${g(r.outcome)}">${g(r.outcome)}</p>
    ${r.rows.map(n=>{let i=Pt(n),s=i?`<span class="fe-dp-goal-age" title="${g(We(i))}">${g(Be(i/1e3))}</span>`:"";return`<div class="fe-dp-goal-row"${n.subject?` title="${g(n.subject)}"`:""}><div class="fe-dp-goal-top"><p class="fe-dp-goal-ask">${g((n.ask??"").replace(/^USER:\s*/,"")||n.subject||"")}</p>${s}</div>${n.do?`<p class="fe-dp-goal-sub" title="${g(n.do)}">${g(n.do)}</p>`:""}</div>`}).join("")}
  </section>`).join(""):""}var Po=async e=>{let t=await fetch(e,{cache:"no-store"});if(!t.ok)throw new Error(`the page server answered ${t.status}`);return t.json()};function jo(e,t){document.title="Decisions",e.innerHTML=`<div class="fe-dp-list">
    <div class="fe-dp-titlebar"><h1 class="fe-dp-title">Decisions</h1></div>
    <div class="fe-dp-list-cols"><div class="fe-dp-list-pages"></div><aside class="fe-dp-list-goals"></aside></div>
  </div>`,e.querySelector(".fe-dp-titlebar").append(t);let a=e.querySelector(".fe-dp-list-pages"),r=e.querySelector(".fe-dp-list-goals"),n=m=>`/dp/${encodeURIComponent(m.split("/").filter(Boolean).pop())}/`,i=m=>{let b=m.target.closest(".fe-dpl-row");!b||m.target.closest("[data-arch]")||!(m.button===1||m.metaKey||m.ctrlKey)||(m.preventDefault(),m.stopPropagation(),window.open(n(b.dataset.path),"_blank"))};a.addEventListener("click",i,!0),a.addEventListener("auxclick",i,!0);let s="",c=()=>Po("/api/waiting").then(m=>{let b=Dl(m.goals??[]);b!==s&&(s=b,r.innerHTML=b)}).catch(()=>{});ko(a,m=>{location.href=n(m)},()=>(c(),Po("/api/dp-list").then(m=>m.pages))),document.dispatchEvent(new CustomEvent("bfb-lens",{detail:"decisions"}))}var jl=wt('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'),Nl=()=>qe.filter(e=>e.group==="Decision page"||e.id==="keys"),Rl=`html,body{margin:0;height:100%;background:var(--bg)}/* No toolbar and no foot out here, so the sheet takes the whole window. */
#fe.fe-dp-web{position:fixed;inset:0;display:flex;--head-h:0px;--foot-h:0px}
#fe.fe-dp-web #fe-main{margin:0}#fe.fe-dp-web #fe-main::before{border-radius:0}
.fe-dp-web #fe-main{flex:1;min-width:0}
.fe-dp-web [data-docview-files],.fe-dp-web [data-img="open"],.fe-dp-web [data-img="copy"]{display:none}
.fe-dp-web .fe-dp-titlebar .fe-dp-title{flex:1}
.fe-dp-web-keys{min-width:300px;padding:var(--sp-4) var(--sp-5);font-size:var(--fs-sm)}
.fe-dp-web-keys-h{margin:0 0 var(--sp-3);font-weight:600;color:var(--tx)}
.fe-dp-web-key{display:flex;justify-content:space-between;gap:var(--sp-6);padding:var(--sp-1) 0;color:var(--mt)}
.fe-dp-web-key kbd{font-family:var(--mono);font-size:var(--fs-xs);padding:0 var(--sp-2);border:1px solid var(--bd);border-radius:var(--r-xs);color:var(--tx)}
.fe-dp-web-fail{max-width:640px;margin:15vh auto;padding:0 var(--sp-6);color:var(--mt)}`;function No(e){let t=document.createElement("button");t.type="button",t.id="fe-dp-web-theme",t.className="btn",Object.assign(t.dataset,{size:"sm",icon:""});let a=()=>{let r=e.dataset.theme==="dark";t.innerHTML=r?y.appearance:jl,t.title=t.ariaLabel=`Switch to ${r?"light":"dark"} (t)`};return t.addEventListener("click",()=>{Ge("theme"),a()}),new MutationObserver(a).observe(e,{attributes:!0,attributeFilter:["data-theme"]}),a(),t}var Il=e=>/^\/dp\/([a-z0-9][a-z0-9._-]{0,80})\/?$/.exec(e)?.[1]??null,_l=e=>e===409?"dp_conflict":"dp_failed";async function na(e,t){let a;try{a=await fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)})}catch{throw new He("dp_unavailable","gcc's page server is not answering; nothing was written")}let r=await a.json().catch(()=>({}));if(!a.ok)throw new He(_l(a.status),typeof r.error=="string"?r.error:`the server answered ${a.status}`);return r}async function Fl(e){for(let t=0;t<60;t++){try{let a=await fetch(".notify.json",{cache:"no-store"});if(a.ok){let r=await a.json();if(r.at&&Date.parse(r.at)>=e)return r}}catch{}await new Promise(a=>setTimeout(a,200))}return null}async function Bl(e,t,a){let r=encodeURIComponent(t),n=a??{};if(e==="compose")return{answer:(await na(`/api/dp-compose/${r}`,{state:a??null})).answer};if(e==="parse")return(await na(`/api/dp-parse/${r}`,{answer:n.answer??""})).state;if(e==="seen")return na(`/api/dp-seen/${r}`,{});let i=Date.now()-1e3;return{...await na(`/api/dp-submit/${r}`,{answer:n.answer??"",replace:n.replace===!0,via:"page"}),notify:await Fl(i)}}async function Ro(){document.head.insertAdjacentHTML("beforeend",'<meta name="viewport" content="width=device-width,initial-scale=1">');let e=document.createElement("style");e.textContent=xr+wr+Er+Rl+Do,document.head.appendChild(e),document.body.innerHTML='<div id="fe" class="fe-dp-page fe-dp-web"><main id="fe-main"><div id="fe-dp"></div></main><div id="fe-toast"></div></div>';let t=document.getElementById("fe"),a=document.getElementById("fe-dp"),r=Ae("kanban-theme");ra(t,(()=>{let d=r.get();return d==="dark"||d==="light"?d:null})()??"system",!1),Oo(t);let i=Ao(document.getElementById("fe-toast")),s=d=>{a.innerHTML=`<p class="fe-dp-web-fail">${g(d)}</p>`};if(/^\/dp\/?$/.test(location.pathname)){ja(),fe("theme",()=>{let d=t.dataset.theme==="dark"?"light":"dark";ra(t,d),r.set(d)}),jo(a,No(t));return}let c=Il(location.pathname);if(!c){s("This address is not a decision page. Pages live at /dp/<name>/.");return}$n({text:d=>fetch(d,{cache:"no-store"}).then(f=>{if(!f.ok)throw new Error(`${f.status}`);return f.text()}),exists:d=>fetch(d,{cache:"no-store"}).then(f=>f.ok,()=>!1),dp:Bl,server:["127.0.0.1","localhost","[::1]"].includes(location.hostname)?"":null}),On(()=>{let d=document.activeElement;return{scopes:new Set(["any","decision"]),typing:!!d&&(d.tagName==="TEXTAREA"||d.tagName==="INPUT"&&d.type==="text"||d.isContentEditable),blocked:!1}}),ja(),fe("theme",()=>{let d=t.dataset.theme==="dark"?"light":"dark";ra(t,d),r.set(d)});let m=new URL(".",location.href).href;if(!await Promise.resolve(Ya.mount({root:a,base:m,path:location.pathname,toast:d=>i(d),slug:c})).catch(()=>!1)){s("This page could not be drawn: its config.json is missing or is not a decision page.");return}qo(a,Ya.id),document.title=a.querySelector(".fe-dp-title")?.textContent||"Decision page";let k=No(t),x=document.createElement("a");x.id="fe-dp-web-all",x.className="btn",x.href="/dp/",Object.assign(x.dataset,{size:"sm"}),x.title="Every decision page, waiting ones first",x.innerHTML=`${y.opinion}All decisions`;let v=document.createElement("button");v.type="button",v.id="fe-dp-web-help",v.className="btn",Object.assign(v.dataset,{size:"sm",icon:""}),v.textContent="?",v.title=v.ariaLabel="Keys on this page (?)";let L=null,H=()=>{if(L?.open){L.close();return}let d=document.createElement("div");d.className="fe-ctx fe-dp-web-keys",d.innerHTML=`<p class="fe-dp-web-keys-h">Keys on this page</p>${Nl().map(f=>`<div class="fe-dp-web-key"><span>${f.keys.map(u=>`<kbd>${g(u)}</kbd>`).join(" ")}</span><span>${g(f.title)}</span></div>`).join("")}`,document.body.appendChild(d),L=Ce(d,{kind:"popover",anchor:v,place:"below",align:"end",label:"Keys on this page",onClose:()=>d.remove()})};v.addEventListener("click",H),fe("keys",H),a.querySelector(".fe-dp-titlebar")?.append(x,v,k)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>void Ro()):Ro();})();
