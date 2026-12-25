"use strict";(()=>{var _i=`
*{box-sizing:border-box;margin:0;padding:0}
/* Palettes: Slate is the default and the rest are picked in Settings. Each palette sets only the surface,
   text and accent colours below, so every rule reads the same tokens.
   Selection and hover are washes mixed from the accent, so they follow it. */
/* The html twin of each rule colours what is drawn outside #fe to match. theme.ts copies the look up there;
   html:has(#fe\u2026) would do it alone, but then every small change on the page re-checks all of it. */
#fe[data-theme="light"],html[data-bfb~="light"]{
  --bg:oklch(0.905 0.012 255);--s1:oklch(0.99 0.003 255);--s2:oklch(0.955 0.007 255);--s3:oklch(0.91 0.012 255);--bd:oklch(0.89 0.011 255);--bd2:oklch(0.79 0.015 255);--tx:oklch(0.25 0.020 255);--mt:oklch(0.425 0.022 255);--dm:oklch(0.5 0.022 255);--ac:oklch(.43 .135 262);--tx-on-ac:#ffffff;--dir:oklch(.50 .075 252);
  --hover:color-mix(in srgb,var(--tx) 5%,transparent);--on:color-mix(in srgb,var(--ac) 14%,transparent);
  --card:var(--s1);--lit:rgb(var(--paper));--ink:26 30 44;--veil:rgb(38 44 62 / .36);
  --gold:oklch(.60 .125 75);--green:oklch(.52 .12 152);
  --nc-red:oklch(.53 .16 24);--nc-orange:oklch(.57 .13 50);--nc-yellow:oklch(.59 .115 86);--nc-green:oklch(.52 .11 150);--nc-teal:oklch(.52 .085 190);--nc-blue:oklch(.51 .13 255);--nc-purple:oklch(.52 .13 300);--nc-pink:oklch(.54 .14 354);
}
#fe[data-palette="violet"],html[data-bfb~="violet"]{
  --bg:#101014;--s1:#17171d;--s2:#1f1f27;--s3:#292933;
  --bd:#2a2a33;--bd2:#3a3a46;--tx:#ececf1;--mt:#a9a9b8;--dm:#85859c;
  --ac:#9d7cff;--tx-on-ac:#101014;--dir:#a9a9b8;
}
#fe[data-palette="violet"][data-theme="light"],html[data-bfb~="violet"][data-bfb~="light"]{
  --bg:#f4f4f7;--s1:#ffffff;--s2:#f0f0f5;--s3:#e6e6ee;
  --bd:#e3e3ea;--bd2:#cfcfdb;--tx:#1c1c24;--mt:#5d5d70;--dm:#76768c;
  --ac:#6d4aff;--tx-on-ac:#ffffff;--dir:#6e6e84;
}
#fe[data-palette="sand"],html[data-bfb~="sand"]{
  --bg:#13110f;--s1:#1b1815;--s2:#24201c;--s3:#2f2a24;
  --bd:#2f2a25;--bd2:#433b33;--tx:#efe9e2;--mt:#b8ab9c;--dm:#958778;
  --ac:#e8789a;--tx-on-ac:#13110f;--dir:#b8ab9c;
}
#fe[data-palette="sand"][data-theme="light"],html[data-bfb~="sand"][data-bfb~="light"]{
  --bg:#f6f2ec;--s1:#fffdfa;--s2:#f2ece4;--s3:#e8e0d5;
  --bd:#e6ddd1;--bd2:#d3c6b6;--tx:#2a221b;--mt:#6b5d4f;--dm:#867767;
  --ac:#c2406b;--tx-on-ac:#ffffff;--dir:#7a6a5a;
}
#fe[data-palette="ink"],html[data-bfb~="ink"]{
  --bg:#0c0c0d;--s1:#141415;--s2:#1b1b1d;--s3:#252527;
  --bd:#242426;--bd2:#353538;--tx:#f2f2f3;--mt:#a8a8ad;--dm:#86868c;
  --ac:#f2f2f3;--tx-on-ac:#0c0c0d;--dir:#a8a8ad;
}
#fe[data-palette="ink"][data-theme="light"],html[data-bfb~="ink"][data-bfb~="light"]{
  --bg:#f5f5f5;--s1:#ffffff;--s2:#f0f0f0;--s3:#e5e5e5;
  --bd:#e4e4e4;--bd2:#cfcfcf;--tx:#141414;--mt:#5c5c5c;--dm:#777777;
  --ac:#141414;--tx-on-ac:#ffffff;--dir:#666666;
}
`;var Ri=`/* Button, the one button part (docs/system/button.md). Class btn.
   data-variant: plain (the default), shade, surface (a solid fill for a
   button floating over content), outline, solid (the main action: accent
   words on a tint of the accent, never a filled block), fill (send, once
   there is something to send: the one button that is a block of accent).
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
.btn[data-variant="fill"]{background:var(--ac);color:var(--tx-on-ac)}
.btn[data-tone="accent"]{color:var(--ac)}
.btn:not(:disabled):not([aria-disabled="true"]):hover{color:var(--tx);background:var(--hover)}
.btn:not(:disabled):not([aria-disabled="true"]):is([data-variant="shade"],[data-shade]):hover{background:var(--shade2)}
.btn:not(:disabled):not([aria-disabled="true"])[data-variant="surface"]:hover{background:var(--s3)}
.btn:not(:disabled):not([aria-disabled="true"])[data-variant="outline"]:hover{border-color:var(--mt)}
.btn:not(:disabled):not([aria-disabled="true"])[data-variant="solid"]:hover{background:var(--soft2);color:var(--ac)}
.btn:not(:disabled):not([aria-disabled="true"])[data-variant="fill"]:hover{background:color-mix(in srgb,var(--ac) 88%,var(--tx));color:var(--tx-on-ac)}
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
.btn[aria-busy="true"]::after{content:'';position:absolute;width:var(--btn-ic,var(--ic));height:var(--btn-ic,var(--ic));border:2px solid var(--mt);border-right-color:transparent;border-radius:var(--r-full);animation:fe-spin calc(var(--t-slow) * 2) linear infinite}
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
button.row{background:none}
.row:hover,.row.kb,.row:focus-visible{background:var(--hover);color:var(--tx)}
.row:is(.active,.on,.selected,[aria-selected="true"],[aria-current]),.row:has(> .active){color:var(--tx);background:var(--on)}
.row:is(.active,.on,.selected,[aria-selected="true"],[aria-current]) svg,.row:has(> .active) svg{color:var(--ac);opacity:1}
/* EmptyState: what a list shows in place of rows while it loads, when it is
   empty, when a filter hides everything, or when it could not be read. Inline
   sits among rows (menus, sidebar, a tree level); the default is centered in
   the space the list would fill (docs/system/empty-state.md). */
.empty{display:flex;flex-direction:column;align-items:center;gap:var(--sp-2);padding:var(--sp-8) var(--sp-5) var(--sp-7);
  text-align:center;color:var(--tx);font-size:var(--fs-md);line-height:1.5}
:is(#fe-ql-body,#fe-page) .empty:not([data-inline]){padding-top:16vh}
.empty p{margin:0}
.empty-h{color:var(--dm);font-size:var(--fs-sm);overflow-wrap:anywhere}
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
/* The title leads with what will happen, as an icon. Its line sits under the words, not under the icon. */
.fe-yesno-head{display:flex;gap:var(--sp-4)}
.fe-yesno-head>div{min-width:0;padding-top:var(--sp-1);overflow-wrap:anywhere;color:var(--tx)}
.fe-yesno-head b{font-weight:600}
.fe-yesno-head p{margin:var(--sp-1) 0 0;color:var(--mt)}
.fe-yesno-acts{display:flex;justify-content:flex-end;gap:var(--sp-3)}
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
html[data-bfb]{background:var(--bg)}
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

`;var Hi=`/* A long folder name (a hash, a generated id) shortens so the path around it stays readable. */
.fe-crumb{color:var(--mt);text-decoration:none;padding:var(--sp-1) var(--sp-2);border-radius:var(--r-xs);
  font-size:var(--fs-md);flex-shrink:0;transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease);
  max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.fe-cg{display:inline-flex;align-items:center;flex-shrink:0;min-width:0}
.fe-cg[hidden]{display:none}
.fe-crumb.cur{color:var(--tx);font-weight:600}
/* The current folder and a file name keep their full width while middle
   folders fold; past that they shorten, but never below a readable share. */
.fe-crumb.cur,.fe-crumb-file{flex-shrink:0;max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-cg:has(.cur){flex-shrink:0;max-width:45%}
.fe-cg:has(.cur) .fe-crumb.cur{flex-shrink:1;min-width:0;max-width:none}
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
.fe-rail-btn.on{flex:0 0 auto;max-width:none;margin:0 var(--sp-2);padding:0 var(--sp-3);gap:var(--sp-2)}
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
`;var Fi=`/* Every part of the listing sits in #fe-listing, which adds no box of its own. A page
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
`;var Bi=`/* A hidden sidebar peeks out over the page from the left edge (side-peek.ts). */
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
/* The box dragged over rows to pick them. */
html[data-banding] *{user-select:none}
.fe-band{position:fixed;z-index:var(--z-tip);pointer-events:none;border:1px solid var(--ac);border-radius:var(--r-sm);background:var(--on)}
#fe-edge.near::after{opacity:.55}
#fe-edge[hidden]{display:none}
#fe-edge[data-size="thin"]{width:var(--sp-3)}#fe-edge[data-size="wide"]{width:calc(var(--sp-9) + var(--sp-6))}
.fe-sh-collapse{min-height:24px;min-width:0;display:flex;align-items:center;gap:var(--sp-3);padding:0;border:0;background:none;color:inherit;cursor:pointer;font:inherit;letter-spacing:inherit;text-transform:inherit;text-align:left}
.fe-sh-collapse:hover{color:var(--tx)}
.fe-si{display:flex;align-items:center;color:var(--mt);text-decoration:none}
.fe-rc-ago{font-size:var(--fs-sm);color:var(--dm);flex-shrink:0}
.fe-si svg{flex-shrink:0;opacity:.7;width:19px;height:19px}
.fe-bm-item{display:flex;align-items:center;position:relative;user-select:none}
.fe-drag-h{padding:var(--sp-4) var(--sp-2) var(--sp-4) var(--sp-4);color:var(--dm);cursor:grab;opacity:0;transition:opacity var(--t-fast) var(--ease);flex-shrink:0;display:flex;align-items:center}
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
.fe-in-name input[type="text"]{padding-right:40px}
.fe-in-name,.fe-in-text{width:300px}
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
th.c-sz .si{position:absolute}
th.sorted .si{color:var(--ac);opacity:1}
/* Shares of the pane, each with an end: on a very wide screen the columns stay beside the names, and the last one takes the rest. */
.c-nm{width:min(40cqw,900px)}.c-tp{width:min(14cqw,180px)}.c-tg{width:min(14cqw,200px)}.c-sz{width:min(11cqw,120px);text-align:right}
td.c-tg{white-space:nowrap;overflow:hidden}
/* With nothing in the folder tagged, the Tags column would only be an empty stripe. */
#fe.fe-no-tags[data-view="details"] .c-tg{display:none}
/* Named chips give up width (ending in \u2026) before the +N count does. */
.fe-chips{display:flex;gap:var(--sp-2);min-width:0;overflow:hidden}
.fe-chips .chip{flex:0 1 auto;min-width:28px}
.fe-chips .fe-chip-more{flex:none;min-width:0}
.c-match{display:none;text-align:right;width:72px;color:var(--dm)}
#fe.fe-has-find-hits[data-view="details"] .c-match{display:table-cell}
#fe.fe-has-find-hits[data-view="details"] .c-nm{width:min(42cqw,900px)}
.fe-find-snippet{display:block;color:var(--dm);font-size:var(--fs-sm);margin:var(--sp-2) 0 var(--sp-1) 22px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-find-snippet mark{background:var(--ac);color:var(--bg);border-radius:2px;padding:0 var(--sp-1)}
.fe-find-badge{margin-left:22px}
#fe-find-error{color:var(--tone-danger);font-size:var(--type-small)}
#fe[data-view="details"] .fe-row .fe-find-badge{display:none}
tbody tr{border-bottom:1px solid var(--bg);transition:background var(--t-fast) var(--ease)}
tbody tr:hover{background:var(--hover)}
tbody td{padding:var(--sp-2) var(--sp-5);vertical-align:middle}
td.c-sz{text-align:right;white-space:nowrap;font-size:var(--fs-md);font-variant-numeric:tabular-nums;color:var(--mt)}
td.c-dt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:var(--fs-md);font-variant-numeric:tabular-nums;color:var(--mt)}
td.c-tp{font-size:var(--fs-md);color:var(--mt)}
.fe-lnk{display:flex;align-items:center;gap:var(--sp-4);text-decoration:none;color:var(--tx)}
.fe-lnk svg{flex-shrink:0}
.fe-lnk:hover .fe-nm{color:var(--ac);text-decoration:underline}
.fe-nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:450}
:is(.fe-nm,.fe-tile-nm,.fe-pal-t) mark{background:color-mix(in oklab,var(--nc-yellow) 34%,transparent);color:inherit;border-radius:var(--r-xs)}
.dir .fe-nm{color:var(--dir);font-weight:600}
:is(.par td.c-nm,.fe-tree-row.par) .fe-nm{color:var(--dm)}
.par:hover .fe-nm{color:var(--mt)}
.dotfile{opacity:.65}
.fe-group-hdr td{padding:var(--sp-2) var(--sp-5);font-size:var(--fs-sm);font-weight:600;text-transform:none;letter-spacing:0;background:none;border:0;color:var(--mt);white-space:nowrap;overflow:visible}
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
  color:var(--tx);border:1px solid transparent;transition:background-color var(--t-fast) var(--ease),border-color var(--t-fast) var(--ease);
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
#fe #fe-qlook.gal :is(#fe-ql-close,#fe-ql-dock,#fe-ql-rz-side,#fe-ql-size,.bar-sep:has(+ #fe-ql-size),#fe-ql-cm[hidden] + #fe-ql-ai-btn[hidden],.bar-sep:has(+ #fe-ql-cm[hidden] + #fe-ql-ai-btn[hidden])){display:none}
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
#fe[data-density="2"][data-view="details"] .c-nm{width:min(60cqw,900px)}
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
  opacity:0;transition:opacity var(--t-fast) var(--ease);pointer-events:none}
.fe-row:hover .fe-acts{opacity:1;pointer-events:auto}
.fe-act-more{display:none}
.fe-tile .fe-acts{
  display:flex;justify-content:center;gap:var(--sp-2);
  position:absolute;bottom:0;left:0;right:0;
  padding:var(--sp-2) var(--sp-2) var(--sp-2);
  background:linear-gradient(transparent,var(--s1)cc 40%,var(--s1) 100%);
  border-radius:0 0 var(--r-sm) var(--r-sm);
  opacity:0;transition:opacity var(--t-fast) var(--ease);pointer-events:none}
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
  transition:opacity var(--t-fast) ease-in;
  border-color:transparent;
}
#fe-tip.show{opacity:1;transition:opacity var(--t-base) var(--ease) calc(var(--t-fast) / 2)}
.tip-header{display:flex;align-items:center;gap:var(--sp-4);margin-bottom:var(--sp-2)}
.tip-icon{flex-shrink:0;display:flex;align-items:center}
.tip-icon svg{display:block}
.tip-name{font-weight:600;font-size:var(--fs-md);word-break:break-all;color:var(--tx)}
.tip-line{color:var(--mt);font-size:var(--fs-sm);line-height:1.6}
.tip-warn{color:var(--dm);font-size:var(--fs-sm);margin-top:var(--sp-2);border-top:1px solid var(--bd);padding-top:var(--sp-2)}
#fe-toast{
  position:fixed;bottom:32px;left:50%;transform:translateX(-50%) translateY(6px);
  padding:var(--sp-4) 18px;border-radius:20px;
  font-size:var(--fs-md);opacity:0;transition:opacity var(--t-fast) ease-in,transform var(--t-fast) ease-in;pointer-events:none;
  box-sizing:border-box;width:max-content;max-width:min(560px,calc(100vw - var(--sp-8)));text-align:center;text-wrap:balance;overflow-wrap:anywhere;
  z-index:var(--z-toast)
}
#fe-toast.show{opacity:1;transform:translateX(-50%) translateY(0);transition:opacity var(--t-base) var(--ease),transform var(--t-base) var(--ease)}
`;var Ki=`/* The label for anything with a title (tooltip.ts); same surface as the row card #fe-tip. */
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
.fe-dlg-tab{display:flex;flex-direction:column;gap:0;padding:var(--sp-3) var(--sp-4);border:0;border-radius:var(--row-r);background:none;color:var(--mt);
  cursor:pointer;text-align:left;line-height:1;transition:background var(--t-base) var(--ease),color var(--t-base) var(--ease),box-shadow var(--t-base) var(--ease)}
.fe-dlg-tab:hover{background:var(--hover);color:var(--tx)}
.fe-dlg-tab.on{background:var(--raise);color:var(--tx);box-shadow:var(--lift)}
.fe-dlg-tab-main{display:flex;align-items:center;gap:var(--row-gap);min-width:0}
.fe-dlg-tab b{font-size:var(--row-fs);font-weight:500;color:inherit}
.fe-dlg-tab i{margin-top:calc(var(--sp-1) * -1);padding-left:calc(24px + var(--row-gap));font-size:var(--fs-sm);font-style:normal;line-height:1.3;color:var(--dm);opacity:.85}
.fe-dlg-tab.on i{opacity:1}
.fe-dlg-tile{flex:none;display:inline-grid;place-items:center;color:var(--tone);
  background:color-mix(in oklab,var(--tone) 18%,transparent);width:24px;height:24px;border-radius:var(--r-in);transition:transform var(--t-base) var(--ease)}
.fe-dlg-tile svg{width:13px;height:13px}
.fe-dlg-tile.lg{width:40px;height:var(--bar-h);border-radius:var(--r-lg)}
.fe-dlg-tile.lg svg{width:22px;height:var(--ctl-sm)}
.fe-dlg-pane{grid-column:2;grid-row:1/span 2;display:none;min-height:0;padding:var(--sp-7) var(--sp-8) var(--sp-8);overflow:auto;scroll-padding-top:calc(var(--sp-9) * 3);margin:var(--sp-4) var(--sp-4) var(--sp-4) 0;border-radius:var(--r-lg);background:var(--glass);box-shadow:var(--sheet-sh)}
.fe-dlg-pane.on{display:flex;flex-direction:column;gap:var(--sp-7);animation:fe-fade var(--t-slow) var(--ease)}
.fe-dlg-pane:has(> .fe-dlg-ph){padding-top:0}
`;var Wi=`/* Settings' live preview: four bfb windows in blocks over the open page of Look, Browse or Reading.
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
`;var Ui=`/* Rows sliding under the page's name go behind frost, which comes in with the scroll: at rest there is no band. */
.fe-dlg-ph::before{content:'';position:absolute;inset:0;z-index:-1;background:color-mix(in srgb,var(--lit) 88%,transparent);backdrop-filter:blur(22px);mask-image:linear-gradient(black 78%,transparent);opacity:0;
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
`;var Vi=`/* Comment threads: a quote, then each comment with who and when, then chips. */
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
.fe-cm-tx img{display:block;max-width:100%;max-height:28vh;margin:var(--sp-2) 0;border:1px solid var(--bd);border-radius:var(--row-r);cursor:zoom-in}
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
`;var Gi=`/* Find in file, at the right end of the file bar. */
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
#fe-page .fe-md{overflow-wrap:break-word;max-width:1800px;margin:0 auto;padding:40px 48px max(96px,22vh);font-size:var(--fs-xl);line-height:var(--rd-lh,1.65)}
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
#fe-fe-bar .fe-ed-tools > .btn[data-icon] > span{display:none}
/* The buttons between the bar's two ends: in line with them here, a row of their own on a phone. */
.fe-ed-tools{display:contents}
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
/* A divider with nothing on one side of it is not drawn. */
#fe-ql-modes[hidden] + #fe-ql-pic[hidden] + .bar-sep,#fe-ql-cm[hidden] + #fe-ql-ai-btn[hidden] + .bar-sep{display:none}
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
#fe-qlook.side #fe-ed-bar .fe-ed-tools > button > span{display:none}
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
#fe-qf-rows .row{width:100%;border:0;padding-left:calc(var(--row-px) + var(--depth,0) * var(--sp-6));text-decoration:none;font:inherit;font-size:var(--fs-md);text-align:left;cursor:pointer}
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
#fe-ql-body > .fe-md{margin-inline:auto}
:is(#fe-ql-body,.fe-fv) .fe-md{font-size:var(--fs-xl);line-height:var(--rd-lh,1.65)}


.fe-ql-center{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:var(--sp-4)}
.fe-ql-imgwrap{display:flex;flex-direction:column;height:100%}
.bar.fe-ql-imgbar{background:var(--s2);flex-shrink:0;flex-wrap:wrap;border:0}
.fe-ql-imgstage{flex:1;min-height:0;overflow:auto;display:flex;touch-action:pan-x pan-y}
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
.fe-cl-n{position:sticky;left:0;padding:0 var(--sp-4) 0 var(--sp-5);text-align:right;color:var(--dm);user-select:none;background:var(--code-ground,var(--card))}
.fe-cl-t{white-space:pre;padding-left:var(--sp-4)}
`;var Yi=`/* Wrap (Settings, and the file bar toggle): long lines fold inside the page. */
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
/* As wide as its columns need: a wide window must not push them a screen apart. */
.fe-ql-table{border-collapse:collapse;font:var(--fs-md) var(--mono)}
.fe-ql-table th{position:sticky;top:0;background:var(--s2);padding:var(--sp-3) var(--sp-4);text-align:left;
  border-bottom:1px solid var(--bd);cursor:pointer;white-space:nowrap;color:var(--mt);font-weight:600;z-index:1}
.fe-ql-table th:hover{color:var(--tx)}
.fe-ql-table th.sorted{color:var(--ac)}
.fe-ql-table td{padding:var(--sp-2) var(--sp-4);border-bottom:1px solid var(--s2);white-space:pre;
  max-width:max(340px,24vw);overflow:hidden;text-overflow:ellipsis}
/* Several lines in one cell stay on one, so a row is as tall as the others until the cell is clicked. */
.fe-ql-table td[data-lines]{white-space:nowrap}
.fe-ql-table td[data-cut]{cursor:pointer}
.fe-ql-table td[data-whole]{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--hover)}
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
.fe-jt-row{padding-left:calc(var(--sp-5) + var(--sp-2))}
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
/* A long document opens a screen at a time (long-doc.ts): blocks off screen hold their place at a guessed height until
   they are drawn. Headings are always drawn, and the margin lets a comment's count sit outside its block. */
.fe-md[data-long="part"]>:is(p,ul,ol,blockquote,.fe-md-alert,.fe-md-code,.fe-md-tablewrap){content-visibility:auto;contain-intrinsic-block-size:auto 5em;overflow-clip-margin:48px}
.fe-md>:last-child,.fe-md-alert>:last-child,.fe-md blockquote>:last-child{margin-bottom:0}
.fe-md h1,.fe-md h2,.fe-md h3,.fe-md h4,.fe-md h5,.fe-md h6{font-family:var(--font-head);font-weight:600;line-height:1.3;margin:1.6em 0 .5em;color:var(--tx)}
.fe-md>h1:first-child,.fe-md>h2:first-child,.fe-md>h3:first-child{margin-top:0}
.fe-md>.fe-md-fm+:is(h1,h2){margin-top:.8em}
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
.fe-md-anchor{margin-left:var(--sp-4);color:var(--dm);font-weight:400;text-decoration:none;opacity:0;transition:opacity var(--t-fast) var(--ease)}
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
.fe-md li.fe-task input{appearance:none;position:relative;display:inline-block;width:1em;height:1em;margin:0 var(--sp-3) 0 0;vertical-align:-.14em;border:1.5px solid var(--dm);border-radius:.22em}
.fe-md li.fe-task input:checked{border-color:var(--ac);background:var(--ac)}
.fe-md li.fe-task input:checked::before{content:'';position:absolute;inset:.16em auto auto .12em;width:.52em;height:.26em;box-sizing:content-box;border:solid var(--tx-on-ac);border-width:0 0 2px 2px;transform:rotate(-45deg)}
.fe-md-tablewrap{overflow-x:auto;position:relative}
/* Save-as-picture: in a code block's bar beside Copy; on a table, top right while the pointer is on it (doc-export.ts). */
.fe-md-code-acts{display:inline-flex;gap:var(--sp-1)}
.fe-md-code .fe-blk-x{opacity:0;transition:opacity var(--t-fast) var(--ease)}
.fe-md-code:is(:hover,:focus-within) .fe-blk-x{opacity:1}
.fe-md-tablewrap>.fe-blk-x{position:absolute;top:var(--sp-2);right:var(--sp-2);z-index:1;opacity:0;background:var(--card);border:1px solid var(--bd);transition:opacity var(--t-fast) var(--ease)}
.fe-md-tablewrap:is(:hover,:focus-within)>.fe-blk-x{opacity:1}
`;var Ji=`/* A directions doc: one tone per state mark, on the row's edge, the meters and the filter chips. */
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
.fe-md .fe-fb li.fe-task input{border-color:var(--nc-orange);cursor:pointer}
.fe-md .fe-fb li.fe-task input:checked{border-color:var(--nc-teal);background:var(--nc-teal)}
.fe-md .fe-fb li.fe-task input:checked::before{border-color:var(--bg)}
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
:is(.fe-bug-pics,.fe-dp-pics){display:flex;flex-wrap:wrap;gap:var(--sp-2)}
:is(.fe-bug-pics,.fe-dp-pics)[hidden]{display:none}
.fe-dp-pics{margin-top:var(--sp-3)}
:is(.fe-bug-body .fe-bug-pics,.fe-dp-pics) img{margin:0;height:56px;max-width:140px;object-fit:cover;border:1px solid var(--bd);border-radius:var(--r-sm)}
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
/* An Office file: its sheets and the switch to its parts over the table or the page. */
.fe-of{display:flex;flex-direction:column;height:100%;min-height:0}
.fe-of-bar{flex:none;display:flex;align-items:center;gap:var(--sp-4);min-width:0;padding:var(--sp-3) var(--sp-5);border-bottom:1px solid var(--bd)}
.fe-of-bar[hidden]{display:none}
.fe-of-sheets{min-width:0;overflow-x:auto;scrollbar-width:none}
.fe-of-sheets:empty{display:none}
.fe-of-n{flex:1;font-size:var(--fs-sm);color:var(--mt);white-space:nowrap}
.fe-of-main{flex:1;min-height:0;overflow:auto}
/* Inside an archive: what it holds at the left, the file picked at the right; one above the other where it is narrow. */
:is(.fe-fv,#fe-page):has(>.fe-ar){container:fe-ar / inline-size}
.fe-ar{display:grid;grid-template-columns:clamp(200px,34%,480px) minmax(0,1fr);height:100%;min-height:0}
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
.fe-md img{display:block;margin-left:auto;margin-right:auto;cursor:zoom-in;max-width:min(100%,1200px);border-radius:var(--r-sm)}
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
  .fe-md [data-cm]::after{right:-14px}
  #fe-tb-right{width:100%;flex-wrap:wrap;justify-content:flex-start}
  .fe-tb-box{flex:1 1 170px}
}
`;var Wr="cubic-bezier(.22,1,.36,1)";var Qi=`/* The frame (design-system.md): the sidebar lies on the ground, and the work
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
:root{--bg:oklch(0.172 0.016 255);--s1:oklch(0.2 0.016 255);--s2:oklch(0.268 0.016 255);--s3:oklch(0.34 0.016 255);--bd:oklch(0.325 0.016 255);--bd2:oklch(0.42 0.016 255);--tx:oklch(0.945 0.008 255);--mt:oklch(0.785 0.014 255);--dm:oklch(0.69 0.014 255);--ac:oklch(.80 .095 262);--tx-on-ac:oklch(0.19 0.016 255);--dir:oklch(.80 .060 250);--hover:color-mix(in srgb,var(--tx) 6%,transparent);--on:color-mix(in srgb,var(--ac) 18%,transparent);--card:color-mix(in srgb,var(--s1),var(--s2) 62%);--t-fast:${140}ms;--t-base:${240}ms;--t-slow:${360}ms;--ease:${Wr};--mono:'SF Mono',Menlo,Consolas,monospace;--font-text:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;--font-head:var(--font-text);--nc-red:oklch(.74 .12 22);--nc-orange:oklch(.78 .105 52);--nc-yellow:oklch(.84 .105 95);--nc-green:oklch(.78 .10 150);--nc-teal:oklch(.78 .085 188);--nc-blue:oklch(.77 .095 252);--nc-purple:oklch(.77 .095 300);--nc-pink:oklch(.78 .10 352);--fs-xs:calc(10.5px * var(--ui-text-scale,1));--fs-sm:calc(11.5px * var(--ui-text-scale,1));--fs-md:calc(12.5px * var(--ui-text-scale,1));--fs-lg:calc(13px * var(--ui-text-scale,1));--fs-xl:calc(15.5px * var(--ui-text-scale,1));--row-h:32px;--row-r:8px;--row-px:10px;--row-gap:var(--sp-4);--row-ic:16px;--row-fs:var(--fs-lg);--pop-r:14px;--pop-pad:6px;--pop-bd:transparent;--pop-blur:blur(16px) saturate(1.2)}
#fe[data-theme="light"],html[data-bfb~="light"]{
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
  --t-arrive:${320}ms;--t-flash:${1e3}ms;--t-pulse:1.6s;--t-off:1ms;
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
.fe-si-link{display:flex;align-items:center;flex:1;color:inherit;text-decoration:none;min-width:0;transition:color var(--t-fast) var(--ease);padding:0;gap:var(--row-gap);min-height:var(--row-h)}
.fe-nt-item .fe-si-link{padding-left:var(--sp-5);padding:var(--sp-3) 0}
.fe-pl-item .fe-drag-h,.fe-nt-item .fe-drag-h{position:absolute;left:-7px;top:0;bottom:0;padding:0;width:8px;justify-content:center}

/* A note row's actions float over the end of the title, which fades out under
   them, so nothing moves under the pointer on hover. In a narrow sidebar only delete
   shows; colour and open-in-tab stay in the right-click menu. */
.fe-nt-item .fe-nt-acts{position:absolute;top:50%;transform:translateY(-50%);display:flex;align-items:center;opacity:0;pointer-events:none;transition:opacity var(--t-fast) var(--ease);right:4px;border-radius:0 var(--row-r) var(--row-r) 0;padding-left:var(--sp-5)}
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
.fe-where{display:flex;flex-wrap:wrap;align-items:center;padding:0 var(--gut) var(--sp-3) calc(var(--gut) + var(--row-px));font-size:var(--fs-sm);color:var(--dm);line-height:1.35}.fe-where[hidden]{display:none}.fe-where[data-state="unreachable"],.fe-where[data-state="trouble"]{color:var(--gold)}.fe-where .btn{margin-left:var(--sp-2)}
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
.fe-pl-item:not(:hover):not(:focus-within) .fe-tag-btn,.fe-pl-item:not(:hover):not(:focus-within) .fe-rm-btn,.fe-pl-item:not(:hover):not(:focus-within) .fe-phone-row-btn{display:none}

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
#fe-hint{position:fixed;top:0;left:0;z-index:var(--z-popover);max-width:320px;pointer-events:none;background:var(--s2);color:var(--tx);border:1px solid var(--bd);font-size:var(--fs-md);line-height:1.4;white-space:pre-line;opacity:0;transition:opacity var(--t-fast) var(--ease);border-radius:var(--row-r);padding:var(--sp-2) var(--sp-4);border-color:transparent;box-shadow:var(--pop-sh)}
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
#fe-qlook.side{container:ql-docked / inline-size;overflow:hidden;position:relative;inset:auto;z-index:1;flex:none;width:clamp(420px,32vw,960px);max-width:80vw;align-items:stretch;justify-content:stretch;margin-left:var(--sp-4);animation:fe-dock-in var(--t-base) var(--ease);border:0;border-radius:var(--r-sheet);box-shadow:var(--sheet-sh)}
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
#fe-fe-col{margin:0 auto;padding:var(--sp-7) 28px 120px;max-width:1800px}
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
.fe-cl.at .fe-cl-n{background:color-mix(in srgb,var(--gold) 13%,var(--code-ground,var(--card)));color:var(--tx)}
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
.fe-cl.flash{animation:fe-sr-flash calc(var(--t-flash) + var(--t-base)) ease-in both}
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
`;var Zi=`
.fe-srch-file{display:flex;align-items:flex-start;min-height:var(--ctl-md)}
.fe-srch-file>svg{flex:none}
.fe-srch-tx{display:flex;flex-direction:column;min-width:0;flex:1;line-height:1.35}
.fe-srch-file .fe-sl{white-space:normal;overflow-wrap:anywhere;font-weight:550}
.fe-srch-dir{font-size:var(--fs-sm);color:var(--dm);overflow-wrap:anywhere}
.fe-srch-snip{font:var(--fs-sm)/1.45 var(--mono);color:var(--mt);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
#fe-srch mark,.fe-srch-ctx mark,.fe-pf-list mark{background:color-mix(in oklab,var(--nc-yellow) 34%,transparent);color:var(--tx);border-radius:var(--r-xs)}
`;var eo=`/* Search and Ask lenses: a form at the row inset, results as ordinary rows. */
.fe-tl-form{display:flex;flex-direction:column;gap:var(--sp-3);margin:0 var(--gut) var(--sp-4)}
.fe-tl-input{width:100%;resize:vertical}

/* Search: the composer, then results grouped by file. The large window is the same panel beside a preview. */
.fe-sq{display:flex;flex-direction:column;gap:var(--sp-4);margin:0 var(--gut) var(--sp-3)}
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
.fe-sq-in::after{content:'';position:absolute;left:8px;right:8px;bottom:0;height:var(--sp-1);background:linear-gradient(90deg,transparent,var(--ac),transparent) 0 0/40% 100% no-repeat;animation:fe-sq-run calc(var(--t-slow) * 4) linear infinite paused;opacity:0;transition:opacity var(--t-base) var(--ease)}
.fe-sq-busy .fe-sq-in::after{opacity:1;animation-play-state:running}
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
#fe-srch-list .fe-srch-line{display:grid;min-height:0;padding-block:var(--sp-1)}
.fe-srch-line{grid-template-columns:34px minmax(0,1fr);align-items:baseline}
.fe-srch-no{font:var(--fs-xs) var(--mono);color:var(--dm);text-align:right;font-variant-numeric:tabular-nums}
.fe-srch-more{margin:var(--sp-1) var(--sp-3) var(--sp-2) calc(var(--sp-9) + var(--sp-7))}
.fe-srch-none{display:flex;flex-wrap:wrap;gap:var(--sp-2);margin:var(--sp-2) var(--sp-5)}
.fe-srch-past{display:flex;align-items:center;padding-right:var(--sp-3)}
.fe-srch-past>.row{flex:1;min-width:0;display:flex;align-items:center}
.fe-srch-past .fe-sl{white-space:normal;overflow-wrap:anywhere}
.fe-srch-past:not(:hover,:focus-within)>.btn{opacity:0}
.fe-srch-ex>.row{display:grid;grid-template-columns:96px minmax(0,1fr);align-items:baseline}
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
@media (prefers-reduced-motion:reduce){.fe-sq-in::after{animation:none;background-size:100% 100%}}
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
:is(#fe-side,#fe-ql-ask-pane) .fe-ask-model{order:9;flex:1 1 0}
/* In a narrow place the header is two rows: the title with what acts on the chat, then the model with where the chat stands. */
:is(#fe-side,#fe-ql-ask-pane) .fe-ask-top::after{content:'';order:8;flex:0 0 100%;height:0}
:is(#fe-side,#fe-ql-ask-pane) :is(#fe-ask-dock-btn,#fe-ask-large,#fe-ask-shut){order:10}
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
.fe-ask-cloud[hidden],:is(#fe-side,#fe-ql-ask-pane) .fe-ask-cloud-to{display:none}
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
/* What the model is doing, in one line; once it is done, the line opens to what went into the answer. */
.fe-ask-work{color:var(--dm);font-size:var(--fs-sm)}
.fe-ask-work[hidden]{display:none}
.fe-ask-work > summary{display:inline-flex;align-items:center;gap:var(--sp-2);min-height:var(--ctl-xs);cursor:pointer;list-style:none;font-variant-numeric:tabular-nums}
.fe-ask-work > summary::-webkit-details-marker{display:none}
.fe-ask-work > summary:hover{color:var(--mt)}
.fe-ask-work > summary svg{width:var(--sp-5);height:var(--sp-5);transition:transform var(--t-fast) var(--ease)}
.fe-ask-work[open] > summary svg{transform:rotate(90deg)}
.fe-ask-work[data-empty] > summary{pointer-events:none}
.fe-ask-work[data-empty] > summary svg{display:none}
.fe-ask-work-in{margin:var(--sp-3) 0 var(--sp-3);padding-left:var(--sp-5);border-left:2px solid var(--bd2)}
.fe-ask-work-in ul{margin:0;padding:0;list-style:none;line-height:1.7;overflow-wrap:anywhere}
.fe-ask-think{max-height:30em;overflow:auto;color:var(--mt);white-space:pre-wrap;line-height:1.5}
.fe-ask-think:has(.fe-md){white-space:normal}
.fe-ask-think .fe-md{padding:0;font-size:inherit}
ul + .fe-ask-think,.fe-ask-think + ul{margin-top:var(--sp-4)}
.fe-ask-meta{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-xs);color:var(--dm)}
.fe-ask-meta:empty{display:none}.fe-ask-foot2{display:flex;align-items:center;gap:var(--sp-2);min-height:var(--btn-h)}
.fe-ask-foot2{position:relative}
.fe-ask-acts{position:absolute;right:0;display:flex;gap:var(--sp-1);padding-left:var(--sp-6);opacity:0;transition:opacity var(--t-fast) var(--ease)}
.fe-ask-turn:hover .fe-ask-acts,.fe-ask-turn:focus-within .fe-ask-acts{opacity:1}
.fe-ask-turn:is(:hover,:focus-within) .fe-ask-meta{mask-image:linear-gradient(to left,transparent 104px,black 120px)}
.fe-ask-blk{position:absolute;right:var(--sp-2);z-index:var(--z-sticky);display:flex;gap:var(--sp-1);padding:var(--sp-1);border:1px solid var(--pop-bd);border-radius:var(--r-sm);background:var(--pop-bg)}
.fe-ask-blk[hidden]{display:none}
.fe-ask-err{display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-3);padding:var(--sp-3) var(--sp-4);border:1px solid var(--bd2);border-radius:var(--r-sm);color:var(--mt)}
.fe-ask-err > span{flex:1 1 calc(100% - var(--row-ic) - var(--sp-5));min-width:0}
.fe-ask-err > svg{flex:none;width:var(--row-ic);height:var(--row-ic);color:var(--nc-red)}
.fe-ask-files{display:flex;flex-wrap:wrap;gap:var(--sp-2);padding-bottom:var(--sp-3)}
.fe-ask-files[hidden]{display:none}
.fe-ask-qfiles{display:flex;flex-wrap:wrap;align-items:flex-end;gap:var(--sp-2);justify-content:flex-end}
.fe-ask-file{max-width:100%;min-width:0}
.fe-ask-file > a{display:flex;align-items:center;gap:var(--sp-2);min-width:0;color:inherit;text-decoration:none}
.fe-ask-file > a > span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ask-file > a:hover > span{text-decoration:underline}
.fe-ask-file > a > svg{flex:none;width:var(--sp-5);height:var(--sp-5)}
/* A picture shows itself: small with its name in the box, and on its own in the question it went with. */
.fe-ask-file[data-pic]{height:auto;padding:var(--sp-1);border-radius:var(--r-sm)}
.fe-ask-file img{flex:none;display:block;width:var(--bar-h);height:var(--bar-h);border-radius:var(--r-xs);object-fit:cover}
.fe-ask-qfiles .fe-ask-file[data-pic]{padding:0;background:none;border:0}
.fe-ask-qfiles .fe-ask-file[data-pic] > a > span{display:none}
.fe-ask-qfiles .fe-ask-file img{width:auto;height:auto;min-width:var(--ctl-lg);min-height:var(--ctl-lg);max-width:min(240px,100%);max-height:min(160px,30vh);border-radius:var(--r-md);box-shadow:var(--card-sh);object-fit:contain}
.fe-ask-qfiles .fe-ask-file:not(:only-child) img{height:calc(var(--bar-h) * 2);max-width:calc(var(--bar-h) * 3);object-fit:cover}
/* Edit stands beside the question and shows with the pointer or the keyboard on it. */
.fe-ask-qrow{display:flex;align-items:center;justify-content:flex-end;gap:var(--sp-2);max-width:100%}
.fe-ask-qrow > .btn{opacity:0}
.fe-ask-turn:hover .fe-ask-qrow > .btn,.fe-ask-qrow > .btn:focus-visible{opacity:1}
.fe-ask-qrow:has(.fe-ask-edit) > .btn,.fe-ask-q[hidden]{display:none}
.fe-ask-edit{flex:1;display:flex;flex-direction:column;gap:var(--sp-3);min-width:0}
.fe-ask-edit textarea{width:100%;height:auto;padding:var(--sp-3) var(--sp-4);resize:none;line-height:1.45}
.fe-ask-edit-b{display:flex;justify-content:flex-end;gap:var(--sp-2)}
/* Only the last answer can go on. */
.fe-ask-goon{align-self:flex-start}
.fe-ask-turn:not(:last-child) .fe-ask-goon,.fe-ask-goon[hidden]{display:none}
.fe-ask-box.drop{outline:2px dashed var(--ac);outline-offset:-2px}
.fe-ask-via{display:flex;align-items:center;gap:var(--sp-3);font-size:var(--fs-sm);color:var(--dm)}
.fe-ask-via svg{flex:none;width:var(--row-ic);height:var(--row-ic)}
.fe-ref{color:inherit;text-decoration:none}
.fe-ref code,.tok-str>.fe-ref{text-decoration:underline dotted var(--dm);text-underline-offset:3px}
.fe-ref:hover code,.tok-str>.fe-ref:hover{color:var(--ac)}
.fe-ref-card{width:380px;padding:var(--sp-4) var(--sp-5);font-size:var(--fs-md);line-height:1.45}
.fe-ref-head{display:flex;align-items:center;gap:var(--sp-3);margin-bottom:var(--sp-3)}
.fe-ref-kind{flex:none;display:grid;justify-items:center;min-width:24px}
.fe-ref-kind svg{width:var(--ctl-xs);height:var(--ctl-xs)}
.fe-ref-kind small{font-size:calc(var(--fs-xs) * .84);line-height:1.2;color:var(--dm)}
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
.fe-ref-pic{display:block;max-width:100%;max-height:20vh;margin:0 auto var(--sp-3);border-radius:var(--r-sm)}
.fe-ref-list{margin:0 0 var(--sp-3)}
.fe-ref-list>.row{color:var(--tx);text-decoration:none}
.fe-ref-list>.row>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ref-list small{color:var(--dm)}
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
.fe-ask-form{position:relative;flex:none;margin-top:auto;padding:var(--sp-4) var(--gut)}
.fe-ask-latest{position:absolute;left:0;right:0;bottom:100%;z-index:var(--z-sticky);display:grid;justify-items:center;pointer-events:none}
.fe-ask-latest[hidden]{display:none}
.fe-ask-latest > span{pointer-events:auto;border-radius:var(--r-full);background:var(--pop-bg);box-shadow:var(--pop-sh)}
.fe-ask-box{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-4) var(--sp-4) var(--sp-3) var(--sp-4);border-radius:var(--pop-r);background:var(--field);box-shadow:var(--field-sh);transition:box-shadow var(--t-fast) var(--ease)}
.fe-ask-box:focus-within{box-shadow:var(--ring)}
#fe-ask-q{width:100%;min-height:var(--ctl-sm);max-height:140px;padding:0;border:0;outline:0;resize:none;background:none;color:var(--tx);font:inherit;font-size:var(--fs-md);line-height:1.45}
#fe-ask-q::placeholder{color:var(--dm)}
.fe-ask-foot{display:flex;align-items:center;gap:var(--sp-2)}
.fe-ask-ctx{flex:1;min-width:0;display:inline-flex;align-items:center;gap:var(--sp-2);font-size:var(--fs-xs);color:var(--dm)}
.fe-ask-ctx span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ask-ctx svg{width:11px;height:11px;flex:none}
.fe-ask-send{flex:none}
/* The keys that send stand beside the button once there is something to send. */
.fe-ask-keys{display:none;flex:none;color:var(--dm);font-size:var(--fs-xs)}
.fe-ask-keys:has(+ .fe-ask-send[data-variant="fill"]){display:inline}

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
.fe-ask-rows > .sect{padding:var(--sp-4) var(--sp-4) var(--sp-2)}
.fe-ask-h{position:relative;display:flex;align-items:center;flex:none;padding:0;border-radius:var(--row-r)}
.fe-ask-h-open{flex:1;min-width:0;display:flex;flex-direction:column;align-items:stretch;gap:1px;padding:var(--sp-3) var(--sp-4);border:0;background:none;color:var(--tx);font:inherit;text-align:left;cursor:pointer}
.fe-ask-h-open[hidden]{display:none}
.fe-ask-h-t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-md);line-height:1.4}
.fe-ask-h-m{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-xs);color:var(--dm)}
.fe-ask-live{display:none;width:7px;height:7px;margin-right:var(--sp-2);border-radius:50%;background:var(--ac);vertical-align:1px;animation:fe-ask-live calc(var(--t-slow) * 3) ease-in-out infinite alternate}
.live .fe-ask-live{display:inline-block;flex:none}
@keyframes fe-ask-live{to{opacity:.3}}
.fe-ask-h-acts{display:none;flex:none;gap:1px;padding-right:var(--sp-2)}
.fe-ask-h:hover .fe-ask-h-acts,.fe-ask-h:focus-within .fe-ask-h-acts,.fe-ask-h[data-star] .fe-ask-h-acts{display:flex}
.fe-ask-h[data-star]:not(:hover,:focus-within) .fe-ask-h-acts > :not(.fe-ask-h-star){display:none}
.fe-ask-h[data-star] .fe-ask-h-star svg{fill:currentColor;color:var(--gold)}
.fe-ask-h:has(.fe-ask-rename) .fe-ask-h-acts{display:none}
.fe-ask-h > .fe-ask-rename{margin:var(--sp-3)}
`;var to=`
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
`;var ro=`/* Review fixes: Settings follows the page order (panel a step below, cards
   on top), fields share one look, path chevrons show on hover only, and
   the palette swatch previews the theme in use. */

#fe-bar .fe-crumb-dd{background:none;border:none;cursor:pointer;font-size:var(--fs-xs);border-radius:3px;line-height:1;transition:opacity var(--t-fast) var(--ease),color var(--t-fast) var(--ease),background var(--t-fast) var(--ease);flex-shrink:0;min-width:0;opacity:1;color:var(--dm);padding:var(--sp-2) var(--sp-1)}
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
.fe-set-group[hidden]{display:none}
.fe-set-group > .fe-set-h{min-height:var(--ctl-sm);padding:0 var(--sp-2) 0 var(--sp-3);gap:var(--sp-3)}
.fe-set-card{overflow:hidden;background:var(--group)}
.fe-set-card > .fe-set:first-child{border-top:0}
.fe-set-group > .fe-set-h > svg + span{flex:1}
:is(.fe-set-card,.fe-ai-models) > .fe-set-note:first-child{padding-top:var(--sp-5)}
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
/* A swatch rests until it is pointed at or focused. */
.fe-set-sw .fe-set-thumb[data-motion] i{animation-play-state:paused}
.fe-set-sw:is(:hover,:focus-within) .fe-set-thumb[data-motion] i{animation-play-state:running}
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
`;var ao=`/* A decision page takes the listing's place; Files brings the listing back. While the
   config is read, the listing stays out of sight so it never flashes first. */
#fe-dp{--dp-pad-y:var(--sp-8);flex:1;min-height:0;overflow:auto;padding:var(--dp-pad-y) var(--sp-9) 25vh}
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
  /* Only a card with pictures is a grid, so this needs no :has(), which here would restyle the whole page on any change. */
  #fe-dp.one .fe-dp-card>*{grid-column:2}
  #fe-dp.one .fe-dp-card>.fe-dv-stage{grid-column:1;grid-row:1 / -1}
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
.fe-ask-large-box{position:relative;z-index:1;width:min(1180px,calc(100vw - var(--sp-9) * 2));height:min(900px,calc(100vh - var(--sp-9) * 2));display:flex;flex-direction:row;overflow:hidden;background:var(--sky-own)}
.fe-ask-large-box[data-size="lg"]{width:88vw;height:90vh}
.fe-ask-large-box[data-size="xl"]{width:calc(100vw - 32px);height:calc(100vh - 32px)}
#fe-ask-side-btn,#fe-ask-size{display:none}
`;var no=`
#fe.fe-dp-web[data-fit]{bottom:auto;height:var(--seen-h)}
:is(.fe-desk-top,.fe-desk-stage,.fe-desk-foot,.fe-desk-tiles,.fe-desk-more,.fe-desk-jump){display:none}
#fe-dp[data-desk]{--tap:44px;--words:16px;--small:14px;--ctl-md:var(--tap);--type-ui:var(--small);display:flex;flex-direction:column;overflow:hidden;padding:0;font-size:var(--words)}
#fe-dp[data-desk][hidden]{display:none}
#fe-dp[data-desk] .fe-desk-row{display:flex;align-items:center;gap:var(--sp-3)}
#fe-dp[data-desk] [hidden]{display:none}
#fe-dp[data-desk]>.fe-dp-layout{display:block;flex:1 1 0;min-height:0;width:100%;max-width:none;margin:0;overflow:auto;overscroll-behavior:contain;box-sizing:border-box;padding:var(--sp-5) var(--sp-6) 25vh}
#fe-dp[data-desk] .fe-dp-side{display:none}
#fe-dp[data-desk="card"] .fe-dp-col>:not(#fe-dp-body){display:none}
#fe-dp[data-desk="card"] .fe-dp-grp:not(:has(.fe-dp-card.current)),#fe-dp[data-desk="card"] .fe-dp-card:not(.current),#fe-dp[data-desk="card"] :is(.fe-dp-end,.fe-dp-grp>summary,.fe-dp-grp-ctx){display:none}
/* The list: what the page is, then every question with its answers. */
#fe-dp[data-desk="home"]>.fe-dp-layout{padding:var(--sp-2) var(--sp-4) 25vh}
#fe-dp[data-desk="home"] .fe-dp-head{padding:0 var(--sp-3)}
#fe-dp[data-desk="home"] .fe-desk-jump{display:flex;min-width:0;margin-right:auto;overflow-x:auto;scrollbar-width:none}
.fe-desk-jump>.btn{position:relative;flex:1 1 0;max-width:var(--tap)}
.fe-desk-jump>[data-chosen]{color:var(--ac);font-weight:600}
.fe-desk-jump>[data-chosen]::after{content:'';position:absolute;bottom:var(--sp-2);width:var(--sp-5);height:var(--sp-1);border-radius:var(--r-full);background:var(--ac)}
#fe-dp[data-desk="home"] .fe-dp-titlebar{align-items:flex-start;gap:var(--sp-2);margin-right:calc(var(--sp-4) * -1)}
#fe-dp[data-desk="home"] .fe-desk-more{display:inline-flex;flex:none}
#fe-dp[data-desk] .fe-dp-title{padding-top:var(--sp-4);font-size:calc(var(--words) * 1.3)}
/* The page's facts are one short line; the project, the topic and the ids stay on the Mac. */
#fe-dp[data-desk] :is(.fe-dp-topicline,.fe-dp-fact:not([data-fact="asked"])){display:none}
#fe-dp[data-desk] .fe-dp-origin{font-size:var(--small)}
#fe-dp[data-desk="home"] .fe-dp-intro .fe-dv-clamp:not(.open){--lines:2!important}
#fe-dp[data-desk] .fe-dp-intro .fe-md{font-size:var(--words);line-height:1.5}
#fe-dp[data-desk] .fe-dp-bar{display:none}
#fe-dp[data-desk="home"] .fe-dp-grp:only-of-type>summary{display:none}
#fe-dp[data-desk="home"] .fe-dp-card{--ctl-sm:var(--tap);--type-small:var(--small);padding:var(--sp-5)}
#fe-dp[data-desk="home"] .fe-dp-card.current{box-shadow:none}
#fe-dp[data-desk="home"] .fe-dp-card :is(.fe-dp-note,.fe-dv-stage-rail,.fe-dv-media-acts,.fe-dp-edge,[data-note-pic]),#fe-dp[data-desk="home"] .fe-dp-end{display:none}
#fe-dp[data-desk="home"] .fe-dp-card :is(.fe-dv-stage,.fe-dv-strip,.fe-dv-tone),#fe-dp[data-desk="home"] .fe-dp-card[data-tiled] .fe-dp-opts{display:none}
#fe-dp[data-desk="home"] .fe-dp-card .fe-dv-clamp:not(.open){--lines:2!important}
/* An option is one tile: its picture, what it is, and the choice. The next one shows at the edge. */
#fe-dp[data-desk="home"] .fe-desk-tiles{display:flex;gap:var(--sp-3);margin:0 calc(var(--sp-5) * -1);padding:0 var(--sp-5);overflow-x:auto;scroll-snap-type:x proximity;scroll-padding:0 var(--sp-5);scrollbar-width:none}
.fe-desk-tile{flex:0 0 82%;min-width:0;display:flex;flex-direction:column;scroll-snap-align:start;border:1px solid var(--bd);border-radius:var(--row-r);overflow:hidden}
.fe-desk-tile[data-only]{flex-basis:100%}
.fe-desk-tile:has([aria-checked="true"]){border-color:var(--ac);background:color-mix(in srgb,var(--ac) 10%,transparent)}
.fe-desk-thumb{display:block;width:100%;padding:0;border:0;background:var(--s2);cursor:zoom-in}
.fe-desk-thumb>img{display:block;width:100%;max-height:36vh;object-fit:cover;object-position:top}
.fe-desk-thumb>.fe-desk-mock{height:30vh;border-radius:0}
.fe-desk-named{padding:var(--sp-3) var(--sp-4);font-size:var(--small);color:var(--mt)}
.fe-desk-pick{flex:1;display:flex;align-items:flex-start;gap:var(--sp-3);min-height:var(--tap);padding:var(--sp-4);border:0;background:none;color:var(--tx);font:inherit;line-height:1.4;text-align:left}
.fe-desk-take{margin:0 var(--sp-4) var(--sp-4)}
.fe-desk-about{display:block;font-size:var(--small);color:var(--mt)}
#fe-dp[data-desk="home"] .fe-dp-agree{min-height:var(--tap);font-size:var(--small)}
/* The questions along the top. */
#fe-dp[data-desk] .fe-desk-top{flex:none;padding:0 var(--sp-3)}
#fe-dp[data-desk="card"] .fe-desk-top{display:flex}
#fe-dp[data-desk="home"] .fe-desk-top{display:none}
.fe-desk-tabs{flex:1;min-width:0;display:flex;gap:var(--sp-1);overflow-x:auto;scrollbar-width:none}
.fe-desk-tabs .btn{position:relative;flex:0 0 var(--tap)}
.fe-desk-tabs .btn[data-flag]::after{content:'';position:absolute;top:var(--sp-3);right:var(--sp-3);width:var(--sp-3);aspect-ratio:1;border-radius:var(--r-full);background:var(--ac)}
.fe-desk-tabs .btn[data-flag="changed"]::after{background:var(--gold)}
/* The question itself, without its box: the page is the card here. */
#fe-dp[data-desk="card"] .fe-dp-card{padding:0;border:0;background:none;box-shadow:none;gap:var(--sp-3)}
#fe-dp[data-desk] .fe-dp-q{font-size:calc(var(--words) * 1.15)}
#fe-dp[data-desk="card"] .fe-dp-card :is(.fe-dp-id,.fe-dv-tone,.fe-dp-agree,.fe-dp-note,.fe-dp-notefoot){display:none}
#fe-dp[data-desk] .fe-dp-md>.fe-md{font-size:var(--words);line-height:1.5}
#fe-dp[data-desk] .fe-dp-opt{min-height:calc(var(--tap) * 1.25);justify-content:center;padding:var(--sp-4) var(--sp-5)}
#fe-dp[data-desk] .fe-dp-opt-lbl{font-size:var(--words)}
#fe-dp[data-desk] .fe-dp-why{font-size:var(--small)}
/* With pictures, the words keep to a few lines and the pictures take the rest. */
#fe-dp[data-desk="card"][data-pics]>.fe-dp-layout{flex:0 1 auto;max-height:42%;padding:var(--sp-2) var(--sp-6) var(--sp-3)}
#fe-dp[data-desk][data-pics] .fe-dp-card :is(.fe-dp-opts,.fe-dv-stage,.fe-dv-strip){display:none}
#fe-dp[data-desk][data-pics] .fe-dp-card .fe-dv-clamp:not(.open){--lines:2!important}
#fe-dp[data-desk="card"] .fe-desk-stage:not([hidden]){display:flex;flex-direction:column;flex:1 1 0;min-height:0}
.fe-desk-strip{flex:1;min-height:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;touch-action:pan-x}
/* Looked at closely, the finger moves the picture and not the row. */
.fe-desk-strip[data-close]{touch-action:none}
.fe-desk-slide{container-type:size;flex:0 0 100%;min-width:0;height:100%;box-sizing:border-box;padding:0 var(--sp-6);scroll-snap-align:center;scroll-snap-stop:always;display:grid;place-items:center;overflow:hidden}
.fe-desk-pic{position:relative;display:block}
.fe-desk-pic>img{display:block;max-width:100cqw;max-height:100cqh;border-radius:var(--r-sm);box-shadow:var(--card-sh)}
.fe-desk-mock{display:block;width:100%;height:100%;overflow:hidden;border-radius:var(--r-sm);background:rgb(var(--paper))}
.fe-desk-mock>iframe{width:1280px;height:calc(100% / var(--mock,.3));border:0;transform:scale(var(--mock,.3));transform-origin:0 0;pointer-events:none}
.fe-desk-cap{flex:none;padding:0 var(--sp-3) 0 var(--sp-6)}
.fe-desk-screens{position:relative;flex:1;min-width:0;display:flex;overflow-x:auto;scrollbar-width:none}
.fe-desk-screen{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--mt);font-size:var(--small)}
.fe-desk-vars{flex:none;display:flex}
/* A tap fills the page with the picture, and the options are still there to flip. */
#fe-dp[data-full]>.fe-dp-layout,#fe-dp[data-full] :is(.fe-desk-say,.fe-desk-bar){display:none}
/* Options, what the open one says, the notes, and the way on. */
#fe-dp[data-desk] .fe-desk-foot{flex:none;display:flex;flex-direction:column;gap:var(--sp-3);min-height:0;padding:var(--sp-3) var(--sp-5) calc(var(--sp-4) + env(safe-area-inset-bottom));border-top:1px solid var(--bd);background:var(--pane)}
.fe-desk-opts{position:relative;display:flex;gap:var(--sp-3);overflow-x:auto;scrollbar-width:none}
.fe-desk-opts .btn{flex:1 0 auto;max-width:70%}
:is(.fe-desk-opts .btn,.fe-desk-choose)>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-desk-opts svg{flex:none;color:var(--ac)}
.fe-desk-say{margin:0;height:2.8em;overflow:auto;font-size:var(--small);line-height:1.4;color:var(--mt)}
.fe-desk-note{flex:1 1 0;justify-content:flex-start}
.fe-desk-bar:has(>.fe-desk-choose:not([hidden]))>.fe-desk-note{flex:none}
.fe-desk-choose{flex:1 1 0;min-width:0}
#fe-dp[data-desk="card"] [data-desk="study"]{display:none}
/* Notes open under the pictures, which stay; the words above make room. */
#fe-dp[data-desk="card"][data-noting]>.fe-dp-layout,#fe-dp[data-noting] :is(.fe-desk-say,.fe-desk-bar,.fe-desk-opts),[data-typing] #fe-dp[data-desk][data-noting] :is(.fe-desk-top,.fe-desk-cap){display:none}
#fe-dp[data-desk="card"][data-noting]:not([data-pics])>.fe-dp-layout{display:block}
.fe-desk-notes{display:flex;flex-direction:column;gap:var(--sp-2);min-height:0}
.fe-desk-scopes{position:relative;flex:1;min-width:0;display:flex;overflow-x:auto;scrollbar-width:none}
.fe-desk-scopes .btn{flex:none;max-width:70%}
.fe-desk-scopes .btn>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-desk-points{margin:0;padding:0;list-style:none;height:24vh;overflow:auto}
/* The sheet keeps one height with the keyboard up and one with it down, so its buttons stay put. */
[data-typing] #fe-dp .fe-desk-points{height:calc(var(--tap) * 2)}
/* One note is changed at a time, so the box for the next one waits. */
.fe-desk-notes:has(li textarea)>.fe-desk-write{display:none}
.fe-desk-points>li{display:flex;align-items:center;gap:var(--sp-2);border-bottom:1px solid var(--bd)}
.fe-desk-points>li.moving{background:var(--on);border-radius:var(--row-r)}
.fe-desk-grab{touch-action:none;color:var(--dm)}
.fe-desk-point{flex:1;min-width:0;margin:var(--sp-3) 0;line-height:1.4;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.fe-desk-point:has(img){display:block}
.fe-desk-point>b:first-child{color:var(--ac);font-weight:600}
.fe-desk-point img{display:block;max-height:16vh;max-width:70%;margin:var(--sp-2) 0;border-radius:var(--r-sm)}
.fe-desk-write{display:flex;align-items:flex-end;gap:var(--sp-2)}
#fe-dp[data-desk] .fe-desk-notes textarea{flex:1;min-width:0;min-height:var(--tap);max-height:22vh;box-sizing:border-box;field-sizing:content;resize:none;padding:var(--sp-4) var(--sp-5);font-size:var(--words);line-height:1.4}
/* On its side: the pictures at the left, and the question with its controls at the right. */
#fe-dp[data-aside][data-desk="card"][data-pics]{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,40%);grid-template-rows:auto minmax(0,1fr) auto}
#fe-dp[data-aside][data-desk="card"][data-pics] .fe-desk-stage:not([hidden]){grid-area:1 / 1 / 4 / 2}
#fe-dp[data-aside][data-desk="card"][data-pics]>:is(.fe-desk-top,.fe-dp-layout,.fe-desk-foot){grid-column:2;max-height:none}
/* That side is short: one line of the question's words and one of the option's, never half a line. */
#fe-dp[data-aside][data-desk][data-pics] .fe-dp-card .fe-dv-clamp:not(.open){--lines:1!important}
#fe-dp[data-aside] .fe-desk-say{height:1.4em}
#fe-dp[data-aside][data-desk="card"][data-full] .fe-desk-stage:not([hidden]){grid-column:1 / 3}
#fe-dp[data-aside][data-desk="card"][data-full]>:is(.fe-desk-top,.fe-desk-foot),#fe-dp[data-aside][data-full] .fe-desk-cap{display:none}
/* On its side with the keyboard up there is room for one row: the box, then what it is about. The pictures come back after. */
[data-typing] #fe-dp[data-aside][data-noting]{display:flex}
[data-typing] #fe-dp[data-aside][data-noting] .fe-desk-stage,[data-typing] #fe-dp[data-aside] .fe-desk-notes:not(:has(li textarea))>.fe-desk-points,[data-typing] #fe-dp[data-aside] .fe-desk-points:has(textarea)>li:not(:has(textarea)){display:none}
[data-typing] #fe-dp[data-aside][data-noting] .fe-desk-foot{flex:1;justify-content:center;padding:0 var(--sp-5);border:0}
[data-typing] #fe-dp[data-aside] .fe-desk-notes{flex-direction:row-reverse;align-items:center}
[data-typing] #fe-dp[data-aside] .fe-desk-notes>header{flex:0 1 45%;min-width:0}
[data-typing] #fe-dp[data-aside] .fe-desk-notes>:is(.fe-desk-write,.fe-desk-points){flex:1;height:auto}
[data-typing] #fe-dp[data-aside] .fe-desk-notes textarea{max-height:var(--tap)}
#fe:has(#fe-dp[data-desk="card"]:not([hidden]))>#fe-bar{display:none}
/* Over http the title and its "\u2026" say all the top bar did. Its buttons stay in place for the "\u2026" to press. */
#fe.fe-dp-web:has(#fe-dp[data-desk="home"])>#fe-bar{position:absolute;inset:0 0 auto;visibility:hidden}
.fe-ctx[data-hand]{--row-h:44px;font-size:calc(var(--fs-lg) * 1.2)}
`;var io=`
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
/* What was said, under its take and in line with the words read. */
.fe-dp-cap-line:has(.fe-dp-cap-heard),.fe-dp-cap-item:has(.fe-dp-cap-heard){flex-wrap:wrap;row-gap:0}
.fe-dp-cap-heard{flex-basis:100%;padding:0 0 var(--sp-2) calc(var(--ctl-xs) + var(--sp-4));font-size:var(--fs-sm);line-height:1.45;color:var(--dm)}
.fe-dp-cap-line:has(.fe-dp-cap-heard) .fe-dp-cap-words{flex-basis:0}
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
`;var oo=`
/* Inside the box's corner. Quiet until the pointer or a voice is on it. */
.fe-voice{position:absolute;z-index:1;color:var(--dm)}
.fe-voice[data-anchored]{position-anchor:--fe-voice-box;right:anchor(right);bottom:anchor(bottom)}
.fe-voice:is(:hover,[data-state="starting"]){color:var(--tx)}
.fe-voice[data-state="off"]>span{display:none}
.fe-voice>span{font-variant-numeric:tabular-nums}
/* While it listens, a ring swells with the voice: proof that it hears, not decoration. */
.fe-voice[data-state="listening"]{color:var(--tone-danger);background:var(--card);box-shadow:0 0 0 1px var(--tone-danger),0 0 0 calc(1px + var(--sp-3) * var(--lv,0)) color-mix(in srgb,var(--tone-danger) 25%,transparent);transition:box-shadow var(--t-fast) linear}
/* A box keeps room for it, so words never run under it. */
.tb:is(textarea):not([data-voice="off"]){padding-right:calc(var(--ctl-sm) + var(--sp-3))}
.fe-talk{position:fixed;display:flex;flex-direction:column;gap:var(--sp-4);width:min(480px,calc(100vw - 24px));padding:var(--sp-5)}
.fe-talk-top{display:flex;align-items:center;gap:var(--sp-4)}
.fe-talk[data-state="listening"] [data-talk="mic"]{color:var(--tone-danger)}
.fe-talk-live{position:relative;flex:1;height:var(--sp-2);border-radius:var(--r-full);background:var(--s2);overflow:hidden}
.fe-talk-live>i{position:absolute;inset:0;background:var(--tone-ok);transform-origin:left;transform:scaleX(var(--lv,0));transition:transform var(--t-fast) linear}
.fe-talk:not([data-state="listening"]) .fe-talk-live{visibility:hidden}
.fe-talk-say{font-size:var(--fs-sm);font-variant-numeric:tabular-nums;color:var(--mt)}
.fe-talk-when[hidden]{display:none}
/* What was said to a decision page, and what it filled in. */
.fe-dp-said{margin:calc(var(--sp-4) * -1) 0 var(--sp-6);padding:var(--sp-4) var(--sp-5)}
.fe-dp-said-head{display:flex;align-items:center;gap:var(--sp-3);margin:0}
.fe-dp-said-head>strong{margin-right:auto}
.fe-dp-said-head>.fe-talk-live{max-width:240px}
.fe-dp-said-time{min-width:4ch;font-size:var(--fs-sm);font-variant-numeric:tabular-nums;color:var(--mt)}
.fe-dp-said-list{margin:var(--sp-3) calc(var(--row-px) * -1) 0;padding:0;list-style:none}
.fe-dp-said-list .row{width:100%;border:0;font:inherit;text-align:left;cursor:pointer}
.fe-dp-said-item{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-dp-said-now{max-width:60%;color:var(--tx)}
.fe-dp-said-now s{color:var(--dm)}
/* Heads the words below it that found no field. */
.fe-said-spare{margin:var(--sp-3) 0 calc(var(--sp-2) * -1);font-size:var(--fs-sm);color:var(--mt)}
.fe-dp-said-words{display:block;margin-top:var(--sp-3);font-size:var(--fs-sm);line-height:1.45;color:var(--dm)}
/* Under a row of chips, a heading or an answer it sits in the flow; in Settings it floats at the foot of the page. */
.fe-dp-said[data-under]{margin:var(--sp-3) var(--sp-4);flex:none}
.fe-dp-said[data-under="answer"]{margin-inline:0}
#fe .fe-dp-said[data-under="answer"]>.fe-dp-said-list{padding:0;margin:var(--sp-3) calc(var(--row-px) * -1) 0}
#fe .fe-dp-said[data-under="answer"] li{margin:0}
:is([data-under],#fe-st-said)>.fe-dp-said-list{max-height:calc(var(--row-h) * 7);overflow:auto}
#fe-st-said{position:absolute;left:216px;right:var(--sp-4);bottom:var(--sp-4);border-radius:0 0 var(--r-lg) var(--r-lg);z-index:var(--z-sticky);margin:0;box-shadow:var(--sheet-sh)}
:is(#fe-dp-speak,#fe-st-speak,[data-m="speak"])[data-state="listening"]{color:var(--tone-danger)}
.fe-talk-to{display:flex;flex-wrap:wrap;gap:var(--sp-2)}
.fe-talk-to>button{flex:1 0 auto}
`;var so=`/* The export preview: the settings down the left, the page as it will be saved on the right. */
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
.fe-ask-side{position:relative;flex:none;min-width:220px;display:flex;flex-direction:column}
.fe-ask-side[hidden]{display:none}
.fe-ask-side-top{display:flex;align-items:center;justify-content:space-between;gap:var(--sp-2);flex:none;padding:var(--sp-4) var(--gut)}
.fe-ask-side-chats{flex:1;padding:0 var(--sp-3) var(--sp-3)}
.fe-ask-side-file{flex:1;min-height:0;display:flex;flex-direction:column;margin:0 0 var(--sp-4) var(--sp-4);border-radius:var(--r-lg);background:var(--glass);box-shadow:var(--sheet-sh);overflow:hidden}
.fe-ask-side[data-tab="chats"] .fe-ask-side-file,.fe-ask-side[data-tab="file"] .fe-ask-side-chats{display:none}
.fe-ask-file-bar{flex:none;border-bottom:1px solid var(--bd)}
.fe-ask-file-bar [hidden]{display:none}
.fe-ask-file-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tx);font-size:var(--fs-md);font-weight:600;text-decoration:none}
.fe-ask-file-name:hover{color:var(--ac);text-decoration:underline}
.fe-ask-file-facts{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dm);font-size:var(--fs-sm)}
.fe-ask-file-body{flex:1;min-height:0;overflow:auto;outline:none;font-size:var(--fs-md)}
.fe-ask-file-body .fe-md{font-size:var(--fs-lg)}
.fe-ask-files-in{display:flex;flex-direction:column;padding:var(--sp-3)}
.fe-ask-files-in .row{border:0;font:inherit;font-size:var(--fs-md);text-align:left;cursor:pointer}
.fe-ask-files-in .row > span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ask-side-rz{position:absolute;right:-4px;top:0;width:8px;height:100%;z-index:2}
/* The chat in the window: a bar, messages in a readable column that scrolls by itself, and the box at the foot. */
/* Docked: a pane at the right of the page, full height, with the page live beside it. Where room is
   short, a docked Settings, Help or preview takes its place while it is open, and the chat waits under it. */
#fe-ask-dock{position:relative;flex:none;display:flex;flex-direction:column;width:var(--pane-w,clamp(400px,26vw,760px));max-width:50vw;min-height:0;margin-left:var(--sp-4);border-radius:var(--r-sheet);background:var(--glass);box-shadow:var(--sheet-sh);overflow:hidden}
#fe-ask-dock[hidden],#fe-ask-dock:has(> .fe-ask-away){display:none}
#fe-ask-dock.arriving{animation:fe-dock-in var(--t-base) var(--ease)}
#fe-ask-dock .fe-ask-top{margin:0;padding:var(--sp-4) var(--sp-4) var(--sp-4) var(--sp-5);border-bottom:1px solid var(--bd)}
#fe-ask-dock .fe-ask-title{font-size:var(--fs-lg)}
#fe-ask-dock #fe-ask-thread{gap:var(--sp-6);padding:var(--sp-6) var(--sp-6) var(--sp-7)}
#fe-ask-dock :is(.fe-ask-q,.fe-ask-a.fe-md,#fe-ask-q){font-size:var(--fs-lg)}
#fe-ask-dock .fe-ask-form{padding:var(--sp-4) var(--sp-5) var(--sp-5)}
:is(.fe-ask-large-box,#fe-ql-ask-pane) #fe-ask-dock-btn{display:none}
#fe-body:has(> #fe-side-pane:not([hidden])) > #fe-ask-dock[data-tight],#fe[data-pv-docked] #fe-ask-dock[data-tight]{position:fixed;visibility:hidden}
/* One sheet of glass on the window's own sky, as in Settings; the side lies on the sky. */
.fe-ask-large-box > #fe-ask{flex:1;min-width:0;min-height:0;overflow:hidden;margin:var(--sp-4);border-radius:var(--r-lg);background:var(--glass);box-shadow:var(--sheet-sh);--ask-in:max(var(--sp-6),calc((100% - 760px) / 2))}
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
  .fe-ask-side{position:absolute;inset:0 auto 0 0;z-index:3;width:min(88%,360px)!important;background:var(--sky-own);box-shadow:var(--pop-sh)}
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
.fe-dp-notefoot{display:flex;justify-content:flex-end;align-items:center;gap:var(--sp-2);margin-top:var(--sp-2)}
.fe-dp-addnote{flex:none}
.fe-dp-addnote svg:last-child{width:12px;height:12px;transition:transform var(--t-fast) var(--ease)}
.fe-dp-addnote[aria-expanded="true"] svg:last-child{transform:rotate(180deg)}
.fe-dp-card.has-note .fe-dp-addnote{color:var(--ac)}
.fe-dp-note{margin-top:var(--sp-4)}
.fe-dp-note textarea{min-height:calc(var(--sp-9) * 2);max-height:40vh}
.fe-dv-view-note textarea{max-height:30vh}
.fe-dv-view-note [data-note-pic]{display:flex;margin:var(--sp-1) 0 0 auto}
.fe-dv-view-note [data-note-pic][hidden]{display:none}
:is(.fe-dp-note,.fe-dv-view-note) textarea{field-sizing:content;padding:var(--sp-3) var(--sp-4);background:var(--s2);border:1px solid var(--bd);border-radius:var(--r-md);font-size:var(--fs-md);line-height:1.5;color:var(--tx)}
.fe-dp-note textarea:focus,.fe-dv-view-note textarea:focus{border-color:var(--ac)}
.fe-dp-end textarea,:is(.fe-dp-note,.fe-dv-view-note)>textarea{width:100%;box-sizing:border-box}
.fe-dp-end{display:flex;flex-direction:column;gap:var(--sp-3);padding:var(--sp-6)}
#fe-dp.flagged-only .fe-dp-card:not([data-flag]),#fe-dp.flagged-only .fe-dp-grp:not(:has(.fe-dp-card[data-flag])){display:none}
`;var lo=`/* Each window carries its place in the stack in --peek-n, which src/peek-window.ts raises on a press. */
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
`;var co=`/* Parts that start hidden and are shown by clearing their hidden attribute. */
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
`;var fo=_i+Ri+Hi+Fi+Bi+Ki+Wi+Ui+Vi+Gi+Yi+Ji+Qi+Zi+eo+to+ro+ao+io+oo+so+lo+co+no;var po=`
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

/* A key, small in a tooltip or the palette and larger in a list of keys. */
.fe-pal-i kbd,.fe-pal kbd,.fe-chord kbd,.fe-hints kbd,#fe-hint kbd{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 var(--sp-3);border-radius:5px;
  background:color-mix(in srgb,var(--tx) 8%,transparent);box-shadow:inset 0 -1px 0 color-mix(in srgb,var(--tx) 14%,transparent);color:var(--mt);font:600 var(--fs-xs) var(--mono);white-space:nowrap}
.fe-km-k kbd,.fe-hc-how kbd,.fe-km-legend kbd,.fe-key kbd{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:var(--ctl-sm);padding:0 var(--sp-3);border-radius:var(--r-sm);
  background:color-mix(in srgb,var(--tx) 8%,transparent);box-shadow:inset 0 -1.5px 0 color-mix(in srgb,var(--tx) 16%,transparent);color:var(--tx);font:600 var(--fs-xs) var(--mono)}
.fe-hc-how{flex:none;display:flex;align-items:center;gap:var(--sp-2)}
`;var ho=`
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
`;var mo=`
${ho}.fe-set-thumb[data-p="pine"]{--a:oklch(.83 .095 170);--b:oklch(.242 0.015 190)}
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




${po}/* App icons: a grid of 16 tiles. */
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
.fe-pal-tab i{font-style:normal;font-size:var(--fs-xs)}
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
`;var ln=[["aurora","Aurora","95% 110% at 4% -12%","90% 115% at 98% -6%","120% 90% at 46% 118%"],["horizon","Horizon","95% 80% at 8% 114%","95% 80% at 94% 114%","150% 62% at 50% 122%"],["dawn","Dawn","85% 82% at 12% -16%","85% 82% at 90% -16%","160% 64% at 50% -22%"],["corner","Corner","78% 96% at 104% -10%","118% 140% at 104% -10%","70% 70% at -8% 112%"],["sweep","Sweep","84% 96% at -4% -8%","74% 74% at 52% 52%","84% 96% at 104% 108%"],["halo","Halo","46% 56% at 38% 36%","50% 60% at 74% 48%","90% 60% at 54% 112%"],["tide","Tide","62% 130% at -10% 46%","62% 130% at 110% 54%","90% 46% at 50% 118%"],["plain","Plain","0 0 at 0 0","0 0 at 0 0","0 0 at 0 0"]],go=[["palette","Palette",0,0,0],["northern","Northern",165,300,250],["lagoon","Lagoon",190,240,215],["ice","Ice",215,262,235],["dusk","Dusk",275,330,250],["iris","Iris",255,300,280],["orchid","Orchid",335,290,310],["berry","Berry",355,305,330],["sunset","Sunset",35,345,310],["ember","Ember",42,15,350],["peach","Peach",20,45,330],["twilight","Twilight",268,20,300],["mint","Mint",172,205,155],["meadow","Meadow",145,180,160],["reef","Reef",25,200,230],["opal","Opal",180,345,265]],vd={pine:[190,230,165],teal:[170,235,200],forest:[175,200,150],matcha:[155,185,145],solar:[205,240,190],grove:[30,165,45],copper:[345,20,40],ember:[350,25,40],coral:[340,25,10],sand:[300,15,340],plum:[325,285,310]},dn=[["drift","Drift"],["breathe","Breathe"],["turn","Turn"],["sway","Sway"],["orbit","Orbit"],["glimmer","Glimmer"],["still","Still"]],Vr={sky:"plain",glow:"palette",motion:"still"},cn=ln.map(t=>t[0]),fn=go.map(t=>t[0]),bd=[[1,0],[.74,18],[.44,36],[.18,54],[.05,70]],xd=[62,66,52],wd=(t,e)=>`--glow${t}:radial-gradient(var(--at${t}) in oklab,${bd.map(([r,a])=>`color-mix(in oklab,var(--g${t}) ${Math.round(e*r)}%,transparent) ${a}%`).join(",")},transparent 84%)`,uo={dark:[[.5,.08],[.46,.095],[.42,.08]],light:[[.86,.075],[.85,.075],[.86,.065]]},yd=[-74,38,-8],Ur=t=>uo[t].map(([e,r],a)=>`--g${a+1}:oklch(from var(--ac) ${e} min(${r},c) calc(h + ${yd[a]}))`).join(";"),sn=t=>uo[t].map(([e,r],a)=>`--g${a+1}:oklch(${e} ${r} var(--h${a+1}))`).join(";"),vo=`
:root,#fe{${ln[0].slice(2).map((t,e)=>`--at${e+1}:${t}`).join(";")}}
:root,#fe,#fe .fe-sky[data-glow="palette"]{${Ur("dark")}}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky[data-glow="palette"]{${Ur("light")}}
#fe[data-glow="palette"] .fe-sky[data-p]{${Ur("dark")}}
#fe[data-theme="light"][data-glow="palette"] .fe-sky[data-p]{${Ur("light")}}
${ln.map(([t,,...e])=>`:is(#fe,.fe-sky)[data-sky="${t}"]{${e.map((r,a)=>`--at${a+1}:${r}`).join(";")}}`).join(`
`)}
${go.slice(1).map(([t,,...e])=>`:is(#fe,.fe-sky)[data-glow="${t}"]{${e.map((r,a)=>`--h${a+1}:${r}`).join(";")}}`).join(`
`)}
${Object.entries(vd).map(([t,e])=>["",'[data-theme="light"]'].map(r=>`#fe[data-palette="${t}"]${r}[data-glow="palette"],#fe[data-palette="${t}"]${r} .fe-sky[data-glow="palette"],#fe${r}[data-glow="palette"] .fe-sky.fe-sky[data-p="${t}"]{${e.map((a,n)=>`--h${n+1}:${a}`).join(";")};${sn(r?"light":"dark")}}`).join(`
`)).join(`
`)}
#fe[data-glow]:not([data-glow="palette"]),#fe .fe-sky[data-glow]:not([data-glow="palette"]){${sn("dark")}}
#fe[data-theme="light"][data-glow]:not([data-glow="palette"]),#fe[data-theme="light"] .fe-sky[data-glow]:not([data-glow="palette"]){${sn("light")}}
:root,#fe,#fe .fe-sky{${xd.map((t,e)=>wd(e+1,t)).join(";")};
  --ground:color-mix(in oklab,var(--bg) 90%,var(--g3))}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky{--ground:oklch(from var(--bg) max(l,.94) c h)}
`;var bo=vo+`
/* The sidebar and the path lie straight on the sky. */
#fe #fe-bar{border-color:transparent}
#fe #fe-side:not(.peek){background:transparent;border-color:transparent}
/* Words on the sky have colour behind them, so the quiet ones are a step brighter there. */
:is(#fe-side,#fe-tabbar,#fe-statusbar,.fe-ask-side-top,.fe-ask-side-chats,.fe-dlg :is(.fe-dlg-tabs,.fe-dlg-title)){--tx:var(--desk-tx);--mt:var(--desk-mt);--dm:var(--desk-dm)}
/* The column names and the line numbers stay put while the rest slides under them. */
#fe-table thead,#fe-page .fe-cl-n{background:var(--pane)}
/* A field sits on the glass and catches the light. */
.fe-dp-note textarea{background-color:var(--field)}
/* A file's icon takes the shade of its type that stands out on this theme. */
svg[data-fi]{--fi:var(--fi-d)}
[data-theme="light"] svg[data-fi]{--fi:var(--fi-l)}
/* A folder takes its palette's own colour. */
#fe svg[viewBox="0 0 18 15"] path{fill:color-mix(in srgb,var(--dir) 72%,transparent);stroke:var(--dir)}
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
:is(#fe-bar,#fe-toolbar,#fe-fp-bar,#fe-ql-hdr,.fe-lens-tools,#fe-ql-cm-pane>header,.fe-cm-page>header) .btn:is(.on,.active,[aria-pressed="true"],[aria-expanded="true"]) svg{color:var(--ac)}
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
  #fe{display:grid;grid-template-columns:auto auto minmax(0,1fr) auto auto;grid-template-rows:auto minmax(0,1fr)}
  #fe-body{display:contents}
  #fe-conn{grid-column:1 / -1;grid-row:1}
  #fe-side:not(.peek){grid-column:1;grid-row:2;padding-left:var(--sp-2);border:0;border-right:0;border-radius:0}
  #fe-side-rz{grid-column:2;grid-row:2}
  #fe-main{grid-column:3;grid-row:2;min-height:0;margin:0 var(--sp-4) var(--sp-4) 0}
  :is(#fe-qlook.side,#fe-side-pane){grid-column:4;grid-row:2;margin:var(--sp-4) var(--sp-4) var(--sp-4) 0}
  #fe-ask-dock{grid-column:5;grid-row:2;margin:var(--sp-4) var(--sp-4) var(--sp-4) 0}
  /* With the sidebar away the sheet keeps its margin, so its edge is still seen. */
  #fe:has(#fe-side:is([style*="display: none"],.peek)) :is(#fe-main,#fe-bar){margin-left:var(--sp-4)}
  #fe-edge{top:0}
  #fe-side.peek{--peek-top:var(--sp-4)}

  /* The path bar is a frame around the sheet: its buttons in the title row, its path in the foot. */
  #fe-bar{grid-column:3;grid-row:2;margin-bottom:var(--sp-4);z-index:2;pointer-events:none;display:grid;background:none;border:0;min-height:0;
    grid-template-columns:auto minmax(0,1fr) repeat(11,auto);grid-template-rows:var(--head-h) minmax(0,1fr) var(--foot-h);gap:0 var(--sp-2);padding:0 calc(var(--sp-4) + var(--gut)) 0 0}
  #fe-bar > *{pointer-events:auto}
  #fe-bar > :is(.btn,.bar-sep){grid-row:1;align-self:center}
  #fe-side-toggle{grid-column:1}
  /* First what acts on the open file or folder, then, past the line, what belongs to bfb. */
  #fe-phone-btn{grid-column:3}#fe-path-btn{grid-column:4}#fe-open-with{grid-column:5}#fe-term-btn{grid-column:6}#fe-bm-btn{grid-column:7}#fe-talk-btn{grid-column:8}#fe-bug-btn{grid-column:9}
  #fe-bar > .bar-sep{grid-column:10;background:color-mix(in srgb,var(--tx) 28%,transparent)}#fe-theme-btn{grid-column:11}#fe-help-btn{grid-column:12}#fe-settings-btn{grid-column:13}
  #fe-bc,#fe-bc-edit{grid-column:1 / -1;grid-row:3;width:58%;align-self:center;height:var(--ctl-md);padding-left:var(--sp-2)}
  #fe-tabbar{padding-left:var(--ctl-md);padding-right:calc(10 * (var(--ctl-md) + var(--sp-2)) + 4 * var(--sp-2) + var(--gut) + var(--sp-4))}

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
#fe-qlook:not(.side,.gal) #fe-ql-body{margin:0 var(--sp-4) var(--sp-4);border-radius:calc(var(--pop-r) - 4px);--code-ground:var(--lit);background:var(--lit);box-shadow:var(--sheet-sh)}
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
:is(#fe-fe-banner,.fe-ask-turn:last-child):not([hidden]){animation:fe-arrive var(--t-base) var(--ease)}
/* The sidebar on its way in or out: its contents hold their width and are uncovered. */
#fe-side.sliding{overflow:hidden}
#fe-side.sliding>*{width:calc(var(--full) - var(--sp-2));max-width:none;flex-shrink:0}
@keyframes fe-arrive{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes fe-up{from{opacity:0;transform:translateY(14px) scale(.975)}to{opacity:1;transform:none}}
@keyframes fe-drop{from{opacity:0;transform:translateY(var(--rise,-6px)) scale(.96)}to{opacity:1;transform:none}}
`;var Gr=Symbol.for("yaml.alias"),Yr=Symbol.for("yaml.document"),Ae=Symbol.for("yaml.map"),pn=Symbol.for("yaml.pair"),Me=Symbol.for("yaml.scalar"),at=Symbol.for("yaml.seq"),ye=Symbol.for("yaml.node.type"),Ce=t=>!!t&&typeof t=="object"&&t[ye]===Gr,Be=t=>!!t&&typeof t=="object"&&t[ye]===Yr,Oe=t=>!!t&&typeof t=="object"&&t[ye]===Ae,Y=t=>!!t&&typeof t=="object"&&t[ye]===pn,W=t=>!!t&&typeof t=="object"&&t[ye]===Me,Ne=t=>!!t&&typeof t=="object"&&t[ye]===at;function Z(t){if(t&&typeof t=="object")switch(t[ye]){case Ae:case at:return!0}return!1}function X(t){if(t&&typeof t=="object")switch(t[ye]){case Gr:case Ae:case Me:case at:return!0}return!1}var xo=t=>(W(t)||Z(t))&&!!t.anchor;var Ee=Symbol("break visit"),wo=Symbol("skip children"),Ke=Symbol("remove node");function Pe(t,e){let r=yo(e);Be(t)?qt(null,t.contents,r,Object.freeze([t]))===Ke&&(t.contents=null):qt(null,t,r,Object.freeze([]))}Pe.BREAK=Ee;Pe.SKIP=wo;Pe.REMOVE=Ke;function qt(t,e,r,a){let n=ko(t,e,r,a);if(X(n)||Y(n))return So(t,a,n),qt(t,n,r,a);if(typeof n!="symbol"){if(Z(e)){a=Object.freeze(a.concat(e));for(let i=0;i<e.items.length;++i){let o=qt(i,e.items[i],r,a);if(typeof o=="number")i=o-1;else{if(o===Ee)return Ee;o===Ke&&(e.items.splice(i,1),i-=1)}}}else if(Y(e)){a=Object.freeze(a.concat(e));let i=qt("key",e.key,r,a);if(i===Ee)return Ee;i===Ke&&(e.key=null);let o=qt("value",e.value,r,a);if(o===Ee)return Ee;o===Ke&&(e.value=null)}}return n}async function Jr(t,e){let r=yo(e);Be(t)?await It(null,t.contents,r,Object.freeze([t]))===Ke&&(t.contents=null):await It(null,t,r,Object.freeze([]))}Jr.BREAK=Ee;Jr.SKIP=wo;Jr.REMOVE=Ke;async function It(t,e,r,a){let n=await ko(t,e,r,a);if(X(n)||Y(n))return So(t,a,n),It(t,n,r,a);if(typeof n!="symbol"){if(Z(e)){a=Object.freeze(a.concat(e));for(let i=0;i<e.items.length;++i){let o=await It(i,e.items[i],r,a);if(typeof o=="number")i=o-1;else{if(o===Ee)return Ee;o===Ke&&(e.items.splice(i,1),i-=1)}}}else if(Y(e)){a=Object.freeze(a.concat(e));let i=await It("key",e.key,r,a);if(i===Ee)return Ee;i===Ke&&(e.key=null);let o=await It("value",e.value,r,a);if(o===Ee)return Ee;o===Ke&&(e.value=null)}}return n}function yo(t){return typeof t=="object"&&(t.Collection||t.Node||t.Value)?Object.assign({Alias:t.Node,Map:t.Node,Scalar:t.Node,Seq:t.Node},t.Value&&{Map:t.Value,Scalar:t.Value,Seq:t.Value},t.Collection&&{Map:t.Collection,Seq:t.Collection},t):t}function ko(t,e,r,a){if(typeof r=="function")return r(t,e,a);if(Oe(e))return r.Map?.(t,e,a);if(Ne(e))return r.Seq?.(t,e,a);if(Y(e))return r.Pair?.(t,e,a);if(W(e))return r.Scalar?.(t,e,a);if(Ce(e))return r.Alias?.(t,e,a)}function So(t,e,r){let a=e[e.length-1];if(Z(a))a.items[t]=r;else if(Y(a))t==="key"?a.key=r:a.value=r;else if(Be(a))a.contents=r;else{let n=Ce(a)?"alias":"scalar";throw new Error(`Cannot replace node with ${n} parent`)}}var kd={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Sd=t=>t.replace(/[!,[\]{}]/g,e=>kd[e]),We=class t{constructor(e,r){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},t.defaultYaml,e),this.tags=Object.assign({},t.defaultTags,r)}clone(){let e=new t(this.yaml,this.tags);return e.docStart=this.docStart,e}atDocument(){let e=new t(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:t.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},t.defaultTags);break}return e}add(e,r){this.atNextDocument&&(this.yaml={explicit:t.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},t.defaultTags),this.atNextDocument=!1);let a=e.trim().split(/[ \t]+/),n=a.shift();switch(n){case"%TAG":{if(a.length!==2&&(r(0,"%TAG directive should contain exactly two parts"),a.length<2))return!1;let[i,o]=a;return this.tags[i]=o,!0}case"%YAML":{if(this.yaml.explicit=!0,a.length!==1)return r(0,"%YAML directive should contain exactly one part"),!1;let[i]=a;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let o=/^\d+\.\d+$/.test(i);return r(6,`Unsupported YAML version ${i}`,o),!1}}default:return r(0,`Unknown directive ${n}`,!0),!1}}tagName(e,r){if(e==="!")return"!";if(e[0]!=="!")return r(`Not a valid tag: ${e}`),null;if(e[1]==="<"){let o=e.slice(2,-1);return o==="!"||o==="!!"?(r(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==">"&&r("Verbatim tags must end with a >"),o)}let[,a,n]=e.match(/^(.*!)([^!]*)$/s);n||r(`The ${e} tag has no suffix`);let i=this.tags[a];if(i)try{return i+decodeURIComponent(n)}catch(o){return r(String(o)),null}return a==="!"?e:(r(`Could not resolve tag: ${e}`),null)}tagString(e){for(let[r,a]of Object.entries(this.tags))if(e.startsWith(a))return r+Sd(e.substring(a.length));return e[0]==="!"?e:`!<${e}>`}toString(e){let r=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],a=Object.entries(this.tags),n;if(e&&a.length>0&&X(e.contents)){let i={};Pe(e.contents,(o,s)=>{X(s)&&s.tag&&(i[s.tag]=!0)}),n=Object.keys(i)}else n=[];for(let[i,o]of a)i==="!!"&&o==="tag:yaml.org,2002:"||(!e||n.some(s=>s.startsWith(o)))&&r.push(`%TAG ${i} ${o}`);return r.join(`
`)}};We.defaultYaml={explicit:!1,version:"1.2"};We.defaultTags={"!!":"tag:yaml.org,2002:"};function Xr(t){if(/[\x00-\x19\s,[\]{}]/.test(t)){let r=`Anchor must not contain whitespace or control characters: ${JSON.stringify(t)}`;throw new Error(r)}return!0}function hn(t){let e=new Set;return Pe(t,{Value(r,a){a.anchor&&e.add(a.anchor)}}),e}function mn(t,e){for(let r=1;;++r){let a=`${t}${r}`;if(!e.has(a))return a}}function Eo(t,e){let r=[],a=new Map,n=null;return{onAnchor:i=>{r.push(i),n||(n=hn(t));let o=mn(e,n);return n.add(o),o},setAnchors:()=>{for(let i of r){let o=a.get(i);if(typeof o=="object"&&o.anchor&&(W(o.node)||Z(o.node)))o.node.anchor=o.anchor;else{let s=new Error("Failed to resolve repeated object (this should not happen)");throw s.source=i,s}}},sourceObjects:a}}function lt(t,e,r,a){if(a&&typeof a=="object")if(Array.isArray(a))for(let n=0,i=a.length;n<i;++n){let o=a[n],s=lt(t,a,String(n),o);s===void 0?delete a[n]:s!==o&&(a[n]=s)}else if(a instanceof Map)for(let n of Array.from(a.keys())){let i=a.get(n),o=lt(t,a,n,i);o===void 0?a.delete(n):o!==i&&a.set(n,o)}else if(a instanceof Set)for(let n of Array.from(a)){let i=lt(t,a,n,n);i===void 0?a.delete(n):i!==n&&(a.delete(n),a.add(i))}else for(let[n,i]of Object.entries(a)){let o=lt(t,a,n,i);o===void 0?delete a[n]:o!==i&&(a[n]=o)}return t.call(e,r,a)}function me(t,e,r){if(Array.isArray(t))return t.map((a,n)=>me(a,String(n),r));if(t&&typeof t.toJSON=="function"){if(!r||!xo(t))return t.toJSON(e,r);let a={aliasCount:0,count:1,res:void 0};r.anchors.set(t,a),r.onCreate=i=>{a.res=i,delete r.onCreate};let n=t.toJSON(e,r);return r.onCreate&&r.onCreate(n),n}return typeof t=="bigint"&&!r?.keep?Number(t):t}var dt=class{constructor(e){Object.defineProperty(this,ye,{value:e})}clone(){let e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:r,maxAliasCount:a,onAnchor:n,reviver:i}={}){if(!Be(e))throw new TypeError("A document argument is required");let o={anchors:new Map,doc:e,keep:!0,mapAsMap:r===!0,mapKeyWarned:!1,maxAliasCount:typeof a=="number"?a:100},s=me(this,"",o);if(typeof n=="function")for(let{count:l,res:c}of o.anchors.values())n(c,l);return typeof i=="function"?lt(i,{"":s},"",s):s}};var nt=class extends dt{constructor(e){super(Gr),this.source=e,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(e){let r;return Pe(e,{Node:(a,n)=>{if(n===this)return Pe.BREAK;n.anchor===this.source&&(r=n)}}),r}toJSON(e,r){if(!r)return{source:this.source};let{anchors:a,doc:n,maxAliasCount:i}=r,o=this.resolve(n);if(!o){let l=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(l)}let s=a.get(o);if(s||(me(o,null,r),s=a.get(o)),!s||s.res===void 0){let l="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(l)}if(i>=0&&(s.count+=1,s.aliasCount===0&&(s.aliasCount=Qr(n,o,a)),s.count*s.aliasCount>i)){let l="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(l)}return s.res}toString(e,r,a){let n=`*${this.source}`;if(e){if(Xr(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(e.implicitKey)return`${n} `}return n}};function Qr(t,e,r){if(Ce(e)){let a=e.resolve(t),n=r&&a&&r.get(a);return n?n.count*n.aliasCount:0}else if(Z(e)){let a=0;for(let n of e.items){let i=Qr(t,n,r);i>a&&(a=i)}return a}else if(Y(e)){let a=Qr(t,e.key,r),n=Qr(t,e.value,r);return Math.max(a,n)}return 1}var Zr=t=>!t||typeof t!="function"&&typeof t!="object",D=class extends dt{constructor(e){super(Me),this.value=e}toJSON(e,r){return r?.keep?this.value:me(this.value,e,r)}toString(){return String(this.value)}};D.BLOCK_FOLDED="BLOCK_FOLDED";D.BLOCK_LITERAL="BLOCK_LITERAL";D.PLAIN="PLAIN";D.QUOTE_DOUBLE="QUOTE_DOUBLE";D.QUOTE_SINGLE="QUOTE_SINGLE";var Ed="tag:yaml.org,2002:";function Md(t,e,r){if(e){let a=r.filter(i=>i.tag===e),n=a.find(i=>!i.format)??a[0];if(!n)throw new Error(`Tag ${e} not found`);return n}return r.find(a=>a.identify?.(t)&&!a.format)}function it(t,e,r){if(Be(t)&&(t=t.contents),X(t))return t;if(Y(t)){let m=r.schema[Ae].createNode?.(r.schema,null,r);return m.items.push(t),m}(t instanceof String||t instanceof Number||t instanceof Boolean||typeof BigInt<"u"&&t instanceof BigInt)&&(t=t.valueOf());let{aliasDuplicateObjects:a,onAnchor:n,onTagObj:i,schema:o,sourceObjects:s}=r,l;if(a&&t&&typeof t=="object"){if(l=s.get(t),l)return l.anchor||(l.anchor=n(t)),new nt(l.anchor);l={anchor:null,node:null},s.set(t,l)}e?.startsWith("!!")&&(e=Ed+e.slice(2));let c=Md(t,e,o.tags);if(!c){if(t&&typeof t.toJSON=="function"&&(t=t.toJSON()),!t||typeof t!="object"){let m=new D(t);return l&&(l.node=m),m}c=t instanceof Map?o[Ae]:Symbol.iterator in Object(t)?o[at]:o[Ae]}i&&(i(c),delete r.onTagObj);let h=c?.createNode?c.createNode(r.schema,t,r):typeof c?.nodeClass?.from=="function"?c.nodeClass.from(r.schema,t,r):new D(t);return e?h.tag=e:c.default||(h.tag=c.tag),l&&(l.node=h),h}function ir(t,e,r){let a=r;for(let n=e.length-1;n>=0;--n){let i=e[n];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let o=[];o[i]=a,a=o}else a=new Map([[i,a]])}return it(a,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:t,sourceObjects:new Map})}var jt=t=>t==null||typeof t=="object"&&!!t[Symbol.iterator]().next().done,Dt=class extends dt{constructor(e,r){super(e),Object.defineProperty(this,"schema",{value:r,configurable:!0,enumerable:!1,writable:!0})}clone(e){let r=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(r.schema=e),r.items=r.items.map(a=>X(a)||Y(a)?a.clone(e):a),this.range&&(r.range=this.range.slice()),r}addIn(e,r){if(jt(e))this.add(r);else{let[a,...n]=e,i=this.get(a,!0);if(Z(i))i.addIn(n,r);else if(i===void 0&&this.schema)this.set(a,ir(this.schema,n,r));else throw new Error(`Expected YAML collection at ${a}. Remaining path: ${n}`)}}deleteIn(e){let[r,...a]=e;if(a.length===0)return this.delete(r);let n=this.get(r,!0);if(Z(n))return n.deleteIn(a);throw new Error(`Expected YAML collection at ${r}. Remaining path: ${a}`)}getIn(e,r){let[a,...n]=e,i=this.get(a,!0);return n.length===0?!r&&W(i)?i.value:i:Z(i)?i.getIn(n,r):void 0}hasAllNullValues(e){return this.items.every(r=>{if(!Y(r))return!1;let a=r.value;return a==null||e&&W(a)&&a.value==null&&!a.commentBefore&&!a.comment&&!a.tag})}hasIn(e){let[r,...a]=e;if(a.length===0)return this.has(r);let n=this.get(r,!0);return Z(n)?n.hasIn(a):!1}setIn(e,r){let[a,...n]=e;if(n.length===0)this.set(a,r);else{let i=this.get(a,!0);if(Z(i))i.setIn(n,r);else if(i===void 0&&this.schema)this.set(a,ir(this.schema,n,r));else throw new Error(`Expected YAML collection at ${a}. Remaining path: ${n}`)}}};var Mo=t=>t.replace(/^(?!$)(?: $)?/gm,"#");function Te(t,e){return/^\n+$/.test(t)?t.substring(1):e?t.replace(/^(?! *$)/gm,e):t}var Ue=(t,e,r)=>t.endsWith(`
`)?Te(r,e):r.includes(`
`)?`
`+Te(r,e):(t.endsWith(" ")?"":" ")+r;var gn="flow",ea="block",or="quoted";function sr(t,e,r="flow",{indentAtStart:a,lineWidth:n=80,minContentWidth:i=20,onFold:o,onOverflow:s}={}){if(!n||n<0)return t;n<i&&(i=0);let l=Math.max(1+i,1+n-e.length);if(t.length<=l)return t;let c=[],h={},m=n-e.length;typeof a=="number"&&(a>n-Math.max(2,i)?c.push(0):m=n-a);let f,v,k=!1,b=-1,u=-1,w=-1;r===ea&&(b=$o(t,b,e.length),b!==-1&&(m=b+l));for(let $;$=t[b+=1];){if(r===or&&$==="\\"){switch(u=b,t[b+1]){case"x":b+=3;break;case"u":b+=5;break;case"U":b+=9;break;default:b+=1}w=b}if($===`
`)r===ea&&(b=$o(t,b,e.length)),m=b+e.length+l,f=void 0;else{if($===" "&&v&&v!==" "&&v!==`
`&&v!=="	"){let E=t[b+1];E&&E!==" "&&E!==`
`&&E!=="	"&&(f=b)}if(b>=m)if(f)c.push(f),m=f+l,f=void 0;else if(r===or){for(;v===" "||v==="	";)v=$,$=t[b+=1],k=!0;let E=b>w+1?b-2:u-1;if(h[E])return t;c.push(E),h[E]=!0,m=E+l,f=void 0}else k=!0}v=$}if(k&&s&&s(),c.length===0)return t;o&&o();let S=t.slice(0,c[0]);for(let $=0;$<c.length;++$){let E=c[$],M=c[$+1]||t.length;E===0?S=`
${e}${t.slice(0,M)}`:(r===or&&h[E]&&(S+=`${t[E]}\\`),S+=`
${e}${t.slice(E+1,M)}`)}return S}function $o(t,e,r){let a=e,n=e+1,i=t[n];for(;i===" "||i==="	";)if(e<n+r)i=t[++e];else{do i=t[++e];while(i&&i!==`
`);a=e,n=e+1,i=t[n]}return a}var ra=(t,e)=>({indentAtStart:e?t.indent.length:t.indentAtStart,lineWidth:t.options.lineWidth,minContentWidth:t.options.minContentWidth}),aa=t=>/^(%|---|\.\.\.)/m.test(t);function $d(t,e,r){if(!e||e<0)return!1;let a=e-r,n=t.length;if(n<=a)return!1;for(let i=0,o=0;i<n;++i)if(t[i]===`
`){if(i-o>a)return!0;if(o=i+1,n-o<=a)return!1}return!0}function lr(t,e){let r=JSON.stringify(t);if(e.options.doubleQuotedAsJSON)return r;let{implicitKey:a}=e,n=e.options.doubleQuotedMinMultiLineLength,i=e.indent||(aa(t)?"  ":""),o="",s=0;for(let l=0,c=r[l];c;c=r[++l])if(c===" "&&r[l+1]==="\\"&&r[l+2]==="n"&&(o+=r.slice(s,l)+"\\ ",l+=1,s=l,c="\\"),c==="\\")switch(r[l+1]){case"u":{o+=r.slice(s,l);let h=r.substr(l+2,4);switch(h){case"0000":o+="\\0";break;case"0007":o+="\\a";break;case"000b":o+="\\v";break;case"001b":o+="\\e";break;case"0085":o+="\\N";break;case"00a0":o+="\\_";break;case"2028":o+="\\L";break;case"2029":o+="\\P";break;default:h.substr(0,2)==="00"?o+="\\x"+h.substr(2):o+=r.substr(l,6)}l+=5,s=l+1}break;case"n":if(a||r[l+2]==='"'||r.length<n)l+=1;else{for(o+=r.slice(s,l)+`

`;r[l+2]==="\\"&&r[l+3]==="n"&&r[l+4]!=='"';)o+=`
`,l+=2;o+=i,r[l+2]===" "&&(o+="\\"),l+=1,s=l+1}break;default:l+=1}return o=s?o+r.slice(s):r,a?o:sr(o,i,or,ra(e,!1))}function un(t,e){if(e.options.singleQuote===!1||e.implicitKey&&t.includes(`
`)||/[ \t]\n|\n[ \t]/.test(t))return lr(t,e);let r=e.indent||(aa(t)?"  ":""),a="'"+t.replace(/'/g,"''").replace(/\n+/g,`$&
${r}`)+"'";return e.implicitKey?a:sr(a,r,gn,ra(e,!1))}function _t(t,e){let{singleQuote:r}=e.options,a;if(r===!1)a=lr;else{let n=t.includes('"'),i=t.includes("'");n&&!i?a=un:i&&!n?a=lr:a=r?un:lr}return a(t,e)}var vn;try{vn=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{vn=/\n+(?!\n|$)/g}function ta({comment:t,type:e,value:r},a,n,i){let{blockQuote:o,commentString:s,lineWidth:l}=a.options;if(!o||/\n[\t ]+$/.test(r)||/^\s*$/.test(r))return _t(r,a);let c=a.indent||(a.forceBlockIndent||aa(r)?"  ":""),h=o==="literal"?!0:o==="folded"||e===D.BLOCK_FOLDED?!1:e===D.BLOCK_LITERAL?!0:!$d(r,l,c.length);if(!r)return h?`|
`:`>
`;let m,f;for(f=r.length;f>0;--f){let M=r[f-1];if(M!==`
`&&M!=="	"&&M!==" ")break}let v=r.substring(f),k=v.indexOf(`
`);k===-1?m="-":r===v||k!==v.length-1?(m="+",i&&i()):m="",v&&(r=r.slice(0,-v.length),v[v.length-1]===`
`&&(v=v.slice(0,-1)),v=v.replace(vn,`$&${c}`));let b=!1,u,w=-1;for(u=0;u<r.length;++u){let M=r[u];if(M===" ")b=!0;else if(M===`
`)w=u;else break}let S=r.substring(0,w<u?w+1:u);S&&(r=r.substring(S.length),S=S.replace(/\n+/g,`$&${c}`));let E=(b?c?"2":"1":"")+m;if(t&&(E+=" "+s(t.replace(/ ?[\r\n]+/g," ")),n&&n()),!h){let M=r.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`),A=!1,j=ra(a,!0);o!=="folded"&&e!==D.BLOCK_FOLDED&&(j.onOverflow=()=>{A=!0});let T=sr(`${S}${M}${v}`,c,ea,j);if(!A)return`>${E}
${c}${T}`}return r=r.replace(/\n+/g,`$&${c}`),`|${E}
${c}${S}${r}${v}`}function Td(t,e,r,a){let{type:n,value:i}=t,{actualString:o,implicitKey:s,indent:l,indentStep:c,inFlow:h}=e;if(s&&i.includes(`
`)||h&&/[[\]{},]/.test(i))return _t(i,e);if(!i||/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return s||h||!i.includes(`
`)?_t(i,e):ta(t,e,r,a);if(!s&&!h&&n!==D.PLAIN&&i.includes(`
`))return ta(t,e,r,a);if(aa(i)){if(l==="")return e.forceBlockIndent=!0,ta(t,e,r,a);if(s&&l===c)return _t(i,e)}let m=i.replace(/\n+/g,`$&
${l}`);if(o){let f=b=>b.default&&b.tag!=="tag:yaml.org,2002:str"&&b.test?.test(m),{compat:v,tags:k}=e.doc.schema;if(k.some(f)||v?.some(f))return _t(i,e)}return s?m:sr(m,l,gn,ra(e,!1))}function xt(t,e,r,a){let{implicitKey:n,inFlow:i}=e,o=typeof t.value=="string"?t:Object.assign({},t,{value:String(t.value)}),{type:s}=t;s!==D.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=D.QUOTE_DOUBLE);let l=h=>{switch(h){case D.BLOCK_FOLDED:case D.BLOCK_LITERAL:return n||i?_t(o.value,e):ta(o,e,r,a);case D.QUOTE_DOUBLE:return lr(o.value,e);case D.QUOTE_SINGLE:return un(o.value,e);case D.PLAIN:return Td(o,e,r,a);default:return null}},c=l(s);if(c===null){let{defaultKeyType:h,defaultStringType:m}=e.options,f=n&&h||m;if(c=l(f),c===null)throw new Error(`Unsupported default string type ${f}`)}return c}function na(t,e){let r=Object.assign({blockQuote:!0,commentString:Mo,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trueStr:"true",verifyAliasOrder:!0},t.schema.toStringOptions,e),a;switch(r.collectionStyle){case"block":a=!1;break;case"flow":a=!0;break;default:a=null}return{anchors:new Set,doc:t,flowCollectionPadding:r.flowCollectionPadding?" ":"",indent:"",indentStep:typeof r.indent=="number"?" ".repeat(r.indent):"  ",inFlow:a,options:r}}function Ld(t,e){if(e.tag){let n=t.filter(i=>i.tag===e.tag);if(n.length>0)return n.find(i=>i.format===e.format)??n[0]}let r,a;if(W(e)){a=e.value;let n=t.filter(i=>i.identify?.(a));if(n.length>1){let i=n.filter(o=>o.test);i.length>0&&(n=i)}r=n.find(i=>i.format===e.format)??n.find(i=>!i.format)}else a=e,r=t.find(n=>n.nodeClass&&a instanceof n.nodeClass);if(!r){let n=a?.constructor?.name??typeof a;throw new Error(`Tag not resolved for ${n} value`)}return r}function zd(t,e,{anchors:r,doc:a}){if(!a.directives)return"";let n=[],i=(W(t)||Z(t))&&t.anchor;i&&Xr(i)&&(r.add(i),n.push(`&${i}`));let o=t.tag?t.tag:e.default?null:e.tag;return o&&n.push(a.directives.tagString(o)),n.join(" ")}function ot(t,e,r,a){if(Y(t))return t.toString(e,r,a);if(Ce(t)){if(e.doc.directives)return t.toString(e);if(e.resolvedAliases?.has(t))throw new TypeError("Cannot stringify circular structure without alias nodes");e.resolvedAliases?e.resolvedAliases.add(t):e.resolvedAliases=new Set([t]),t=t.resolve(e.doc)}let n,i=X(t)?t:e.doc.createNode(t,{onTagObj:l=>n=l});n||(n=Ld(e.doc.schema.tags,i));let o=zd(i,n,e);o.length>0&&(e.indentAtStart=(e.indentAtStart??0)+o.length+1);let s=typeof n.stringify=="function"?n.stringify(i,e,r,a):W(i)?xt(i,e,r,a):i.toString(e,r,a);return o?W(i)||s[0]==="{"||s[0]==="["?`${o} ${s}`:`${o}
${e.indent}${s}`:s}function To({key:t,value:e},r,a,n){let{allNullValues:i,doc:o,indent:s,indentStep:l,options:{commentString:c,indentSeq:h,simpleKeys:m}}=r,f=X(t)&&t.comment||null;if(m){if(f)throw new Error("With simple keys, key nodes cannot have comments");if(Z(t)||!X(t)&&typeof t=="object"){let j="With simple keys, collection cannot be used as a key value";throw new Error(j)}}let v=!m&&(!t||f&&e==null&&!r.inFlow||Z(t)||(W(t)?t.type===D.BLOCK_FOLDED||t.type===D.BLOCK_LITERAL:typeof t=="object"));r=Object.assign({},r,{allNullValues:!1,implicitKey:!v&&(m||!i),indent:s+l});let k=!1,b=!1,u=ot(t,r,()=>k=!0,()=>b=!0);if(!v&&!r.inFlow&&u.length>1024){if(m)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");v=!0}if(r.inFlow){if(i||e==null)return k&&a&&a(),u===""?"?":v?`? ${u}`:u}else if(i&&!m||e==null&&v)return u=`? ${u}`,f&&!k?u+=Ue(u,r.indent,c(f)):b&&n&&n(),u;k&&(f=null),v?(f&&(u+=Ue(u,r.indent,c(f))),u=`? ${u}
${s}:`):(u=`${u}:`,f&&(u+=Ue(u,r.indent,c(f))));let w,S,$;X(e)?(w=!!e.spaceBefore,S=e.commentBefore,$=e.comment):(w=!1,S=null,$=null,e&&typeof e=="object"&&(e=o.createNode(e))),r.implicitKey=!1,!v&&!f&&W(e)&&(r.indentAtStart=u.length+1),b=!1,!h&&l.length>=2&&!r.inFlow&&!v&&Ne(e)&&!e.flow&&!e.tag&&!e.anchor&&(r.indent=r.indent.substring(2));let E=!1,M=ot(e,r,()=>E=!0,()=>b=!0),A=" ";if(f||w||S){if(A=w?`
`:"",S){let j=c(S);A+=`
${Te(j,r.indent)}`}M===""&&!r.inFlow?A===`
`&&(A=`

`):A+=`
${r.indent}`}else if(!v&&Z(e)){let j=M[0],T=M.indexOf(`
`),B=T!==-1,C=r.inFlow??e.flow??e.items.length===0;if(B||!C){let Q=!1;if(B&&(j==="&"||j==="!")){let O=M.indexOf(" ");j==="&"&&O!==-1&&O<T&&M[O+1]==="!"&&(O=M.indexOf(" ",O+1)),(O===-1||T<O)&&(Q=!0)}Q||(A=`
${r.indent}`)}}else(M===""||M[0]===`
`)&&(A="");return u+=A+M,r.inFlow?E&&a&&a():$&&!E?u+=Ue(u,r.indent,c($)):b&&n&&n(),u}function bn(t,e){(t==="debug"||t==="warn")&&(typeof process<"u"&&process.emitWarning?process.emitWarning(e):console.warn(e))}var ia="<<",qe={identify:t=>t===ia||typeof t=="symbol"&&t.description===ia,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new D(Symbol(ia)),{addToJSMap:wn}),stringify:()=>ia},Lo=(t,e)=>(qe.identify(e)||W(e)&&(!e.type||e.type===D.PLAIN)&&qe.identify(e.value))&&t?.doc.schema.tags.some(r=>r.tag===qe.tag&&r.default);function wn(t,e,r){if(r=t&&Ce(r)?r.resolve(t.doc):r,Ne(r))for(let a of r.items)xn(t,e,a);else if(Array.isArray(r))for(let a of r)xn(t,e,a);else xn(t,e,r)}function xn(t,e,r){let a=t&&Ce(r)?r.resolve(t.doc):r;if(!Oe(a))throw new Error("Merge sources must be maps or map aliases");let n=a.toJSON(null,t,Map);for(let[i,o]of n)e instanceof Map?e.has(i)||e.set(i,o):e instanceof Set?e.add(i):Object.prototype.hasOwnProperty.call(e,i)||Object.defineProperty(e,i,{value:o,writable:!0,enumerable:!0,configurable:!0});return e}function oa(t,e,{key:r,value:a}){if(X(r)&&r.addToJSMap)r.addToJSMap(t,e,a);else if(Lo(t,r))wn(t,e,a);else{let n=me(r,"",t);if(e instanceof Map)e.set(n,me(a,n,t));else if(e instanceof Set)e.add(n);else{let i=Ad(r,n,t),o=me(a,i,t);i in e?Object.defineProperty(e,i,{value:o,writable:!0,enumerable:!0,configurable:!0}):e[i]=o}}return e}function Ad(t,e,r){if(e===null)return"";if(typeof e!="object")return String(e);if(X(t)&&r?.doc){let a=na(r.doc,{});a.anchors=new Set;for(let i of r.anchors.keys())a.anchors.add(i.anchor);a.inFlow=!0,a.inStringifyKey=!0;let n=t.toString(a);if(!r.mapKeyWarned){let i=JSON.stringify(n);i.length>40&&(i=i.substring(0,36)+'..."'),bn(r.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),r.mapKeyWarned=!0}return n}return JSON.stringify(e)}function Rt(t,e,r){let a=it(t,void 0,r),n=it(e,void 0,r);return new le(a,n)}var le=class t{constructor(e,r=null){Object.defineProperty(this,ye,{value:pn}),this.key=e,this.value=r}clone(e){let{key:r,value:a}=this;return X(r)&&(r=r.clone(e)),X(a)&&(a=a.clone(e)),new t(r,a)}toJSON(e,r){let a=r?.mapAsMap?new Map:{};return oa(r,a,this)}toString(e,r,a){return e?.doc?To(this,e,r,a):JSON.stringify(this)}};function la(t,e,r){return(e.inFlow??t.flow?Od:Cd)(t,e,r)}function Cd({comment:t,items:e},r,{blockItemPrefix:a,flowChars:n,itemIndent:i,onChompKeep:o,onComment:s}){let{indent:l,options:{commentString:c}}=r,h=Object.assign({},r,{indent:i,type:null}),m=!1,f=[];for(let k=0;k<e.length;++k){let b=e[k],u=null;if(X(b))!m&&b.spaceBefore&&f.push(""),sa(r,f,b.commentBefore,m),b.comment&&(u=b.comment);else if(Y(b)){let S=X(b.key)?b.key:null;S&&(!m&&S.spaceBefore&&f.push(""),sa(r,f,S.commentBefore,m))}m=!1;let w=ot(b,h,()=>u=null,()=>m=!0);u&&(w+=Ue(w,i,c(u))),m&&u&&(m=!1),f.push(a+w)}let v;if(f.length===0)v=n.start+n.end;else{v=f[0];for(let k=1;k<f.length;++k){let b=f[k];v+=b?`
${l}${b}`:`
`}}return t?(v+=`
`+Te(c(t),l),s&&s()):m&&o&&o(),v}function Od({items:t},e,{flowChars:r,itemIndent:a}){let{indent:n,indentStep:i,flowCollectionPadding:o,options:{commentString:s}}=e;a+=i;let l=Object.assign({},e,{indent:a,inFlow:!0,type:null}),c=!1,h=0,m=[];for(let k=0;k<t.length;++k){let b=t[k],u=null;if(X(b))b.spaceBefore&&m.push(""),sa(e,m,b.commentBefore,!1),b.comment&&(u=b.comment);else if(Y(b)){let S=X(b.key)?b.key:null;S&&(S.spaceBefore&&m.push(""),sa(e,m,S.commentBefore,!1),S.comment&&(c=!0));let $=X(b.value)?b.value:null;$?($.comment&&(u=$.comment),$.commentBefore&&(c=!0)):b.value==null&&S?.comment&&(u=S.comment)}u&&(c=!0);let w=ot(b,l,()=>u=null);k<t.length-1&&(w+=","),u&&(w+=Ue(w,a,s(u))),!c&&(m.length>h||w.includes(`
`))&&(c=!0),m.push(w),h=m.length}let{start:f,end:v}=r;if(m.length===0)return f+v;if(!c){let k=m.reduce((b,u)=>b+u.length+2,2);c=e.options.lineWidth>0&&k>e.options.lineWidth}if(c){let k=f;for(let b of m)k+=b?`
${i}${n}${b}`:`
`;return`${k}
${n}${v}`}else return`${f}${o}${m.join(" ")}${o}${v}`}function sa({indent:t,options:{commentString:e}},r,a,n){if(a&&n&&(a=a.replace(/^\n+/,"")),a){let i=Te(e(a),t);r.push(i.trimStart())}}function ct(t,e){let r=W(e)?e.value:e;for(let a of t)if(Y(a)&&(a.key===e||a.key===r||W(a.key)&&a.key.value===r))return a}var fe=class extends Dt{static get tagName(){return"tag:yaml.org,2002:map"}constructor(e){super(Ae,e),this.items=[]}static from(e,r,a){let{keepUndefined:n,replacer:i}=a,o=new this(e),s=(l,c)=>{if(typeof i=="function")c=i.call(r,l,c);else if(Array.isArray(i)&&!i.includes(l))return;(c!==void 0||n)&&o.items.push(Rt(l,c,a))};if(r instanceof Map)for(let[l,c]of r)s(l,c);else if(r&&typeof r=="object")for(let l of Object.keys(r))s(l,r[l]);return typeof e.sortMapEntries=="function"&&o.items.sort(e.sortMapEntries),o}add(e,r){let a;Y(e)?a=e:!e||typeof e!="object"||!("key"in e)?a=new le(e,e?.value):a=new le(e.key,e.value);let n=ct(this.items,a.key),i=this.schema?.sortMapEntries;if(n){if(!r)throw new Error(`Key ${a.key} already set`);W(n.value)&&Zr(a.value)?n.value.value=a.value:n.value=a.value}else if(i){let o=this.items.findIndex(s=>i(a,s)<0);o===-1?this.items.push(a):this.items.splice(o,0,a)}else this.items.push(a)}delete(e){let r=ct(this.items,e);return r?this.items.splice(this.items.indexOf(r),1).length>0:!1}get(e,r){let n=ct(this.items,e)?.value;return(!r&&W(n)?n.value:n)??void 0}has(e){return!!ct(this.items,e)}set(e,r){this.add(new le(e,r),!0)}toJSON(e,r,a){let n=a?new a:r?.mapAsMap?new Map:{};r?.onCreate&&r.onCreate(n);for(let i of this.items)oa(r,n,i);return n}toString(e,r,a){if(!e)return JSON.stringify(this);for(let n of this.items)if(!Y(n))throw new Error(`Map items must all be pairs; found ${JSON.stringify(n)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),la(this,e,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:e.indent||"",onChompKeep:a,onComment:r})}};var Ie={collection:"map",default:!0,nodeClass:fe,tag:"tag:yaml.org,2002:map",resolve(t,e){return Oe(t)||e("Expected a mapping for this tag"),t},createNode:(t,e,r)=>fe.from(t,e,r)};var xe=class extends Dt{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(e){super(at,e),this.items=[]}add(e){this.items.push(e)}delete(e){let r=da(e);return typeof r!="number"?!1:this.items.splice(r,1).length>0}get(e,r){let a=da(e);if(typeof a!="number")return;let n=this.items[a];return!r&&W(n)?n.value:n}has(e){let r=da(e);return typeof r=="number"&&r<this.items.length}set(e,r){let a=da(e);if(typeof a!="number")throw new Error(`Expected a valid index, not ${e}.`);let n=this.items[a];W(n)&&Zr(r)?n.value=r:this.items[a]=r}toJSON(e,r){let a=[];r?.onCreate&&r.onCreate(a);let n=0;for(let i of this.items)a.push(me(i,String(n++),r));return a}toString(e,r,a){return e?la(this,e,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(e.indent||"")+"  ",onChompKeep:a,onComment:r}):JSON.stringify(this)}static from(e,r,a){let{replacer:n}=a,i=new this(e);if(r&&Symbol.iterator in Object(r)){let o=0;for(let s of r){if(typeof n=="function"){let l=r instanceof Set?s:String(o++);s=n.call(r,l,s)}i.items.push(it(s,void 0,a))}}return i}};function da(t){let e=W(t)?t.value:t;return e&&typeof e=="string"&&(e=Number(e)),typeof e=="number"&&Number.isInteger(e)&&e>=0?e:null}var De={collection:"seq",default:!0,nodeClass:xe,tag:"tag:yaml.org,2002:seq",resolve(t,e){return Ne(t)||e("Expected a sequence for this tag"),t},createNode:(t,e,r)=>xe.from(t,e,r)};var ft={identify:t=>typeof t=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:t=>t,stringify(t,e,r,a){return e=Object.assign({actualString:!0},e),xt(t,e,r,a)}};var wt={identify:t=>t==null,createNode:()=>new D(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new D(null),stringify:({source:t},e)=>typeof t=="string"&&wt.test.test(t)?t:e.options.nullStr};var dr={identify:t=>typeof t=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:t=>new D(t[0]==="t"||t[0]==="T"),stringify({source:t,value:e},r){if(t&&dr.test.test(t)){let a=t[0]==="t"||t[0]==="T";if(e===a)return t}return e?r.options.trueStr:r.options.falseStr}};function we({format:t,minFractionDigits:e,tag:r,value:a}){if(typeof a=="bigint")return String(a);let n=typeof a=="number"?a:Number(a);if(!isFinite(n))return isNaN(n)?".nan":n<0?"-.inf":".inf";let i=JSON.stringify(a);if(!t&&e&&(!r||r==="tag:yaml.org,2002:float")&&/^\d/.test(i)){let o=i.indexOf(".");o<0&&(o=i.length,i+=".");let s=e-(i.length-o-1);for(;s-- >0;)i+="0"}return i}var ca={identify:t=>typeof t=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:t=>t.slice(-3).toLowerCase()==="nan"?NaN:t[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:we},fa={identify:t=>typeof t=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:t=>parseFloat(t),stringify(t){let e=Number(t.value);return isFinite(e)?e.toExponential():we(t)}},pa={identify:t=>typeof t=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(t){let e=new D(parseFloat(t)),r=t.indexOf(".");return r!==-1&&t[t.length-1]==="0"&&(e.minFractionDigits=t.length-r-1),e},stringify:we};var ha=t=>typeof t=="bigint"||Number.isInteger(t),yn=(t,e,r,{intAsBigInt:a})=>a?BigInt(t):parseInt(t.substring(e),r);function zo(t,e,r){let{value:a}=t;return ha(a)&&a>=0?r+a.toString(e):we(t)}var ma={identify:t=>ha(t)&&t>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(t,e,r)=>yn(t,2,8,r),stringify:t=>zo(t,8,"0o")},ga={identify:ha,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(t,e,r)=>yn(t,0,10,r),stringify:we},ua={identify:t=>ha(t)&&t>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(t,e,r)=>yn(t,2,16,r),stringify:t=>zo(t,16,"0x")};var Ao=[Ie,De,ft,wt,dr,ma,ga,ua,ca,fa,pa];function Co(t){return typeof t=="bigint"||Number.isInteger(t)}var va=({value:t})=>JSON.stringify(t),Nd=[{identify:t=>typeof t=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:t=>t,stringify:va},{identify:t=>t==null,createNode:()=>new D(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:va},{identify:t=>typeof t=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:t=>t==="true",stringify:va},{identify:Co,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(t,e,{intAsBigInt:r})=>r?BigInt(t):parseInt(t,10),stringify:({value:t})=>Co(t)?t.toString():JSON.stringify(t)},{identify:t=>typeof t=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:t=>parseFloat(t),stringify:va}],Pd={default:!0,tag:"",test:/^/,resolve(t,e){return e(`Unresolved plain scalar ${JSON.stringify(t)}`),t}},Oo=[Ie,De].concat(Nd,Pd);var cr={identify:t=>t instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(t,e){if(typeof Buffer=="function")return Buffer.from(t,"base64");if(typeof atob=="function"){let r=atob(t.replace(/[\n\r]/g,"")),a=new Uint8Array(r.length);for(let n=0;n<r.length;++n)a[n]=r.charCodeAt(n);return a}else return e("This environment does not support reading binary tags; either Buffer or atob is required"),t},stringify({comment:t,type:e,value:r},a,n,i){let o=r,s;if(typeof Buffer=="function")s=o instanceof Buffer?o.toString("base64"):Buffer.from(o.buffer).toString("base64");else if(typeof btoa=="function"){let l="";for(let c=0;c<o.length;++c)l+=String.fromCharCode(o[c]);s=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(e||(e=D.BLOCK_LITERAL),e!==D.QUOTE_DOUBLE){let l=Math.max(a.options.lineWidth-a.indent.length,a.options.minContentWidth),c=Math.ceil(s.length/l),h=new Array(c);for(let m=0,f=0;m<c;++m,f+=l)h[m]=s.substr(f,l);s=h.join(e===D.BLOCK_LITERAL?`
`:" ")}return xt({comment:t,type:e,value:s},a,n,i)}};function kn(t,e){if(Ne(t))for(let r=0;r<t.items.length;++r){let a=t.items[r];if(!Y(a)){if(Oe(a)){a.items.length>1&&e("Each pair must have its own sequence indicator");let n=a.items[0]||new le(new D(null));if(a.commentBefore&&(n.key.commentBefore=n.key.commentBefore?`${a.commentBefore}
${n.key.commentBefore}`:a.commentBefore),a.comment){let i=n.value??n.key;i.comment=i.comment?`${a.comment}
${i.comment}`:a.comment}a=n}t.items[r]=Y(a)?a:new le(a)}}else e("Expected a sequence for this tag");return t}function Sn(t,e,r){let{replacer:a}=r,n=new xe(t);n.tag="tag:yaml.org,2002:pairs";let i=0;if(e&&Symbol.iterator in Object(e))for(let o of e){typeof a=="function"&&(o=a.call(e,String(i++),o));let s,l;if(Array.isArray(o))if(o.length===2)s=o[0],l=o[1];else throw new TypeError(`Expected [key, value] tuple: ${o}`);else if(o&&o instanceof Object){let c=Object.keys(o);if(c.length===1)s=c[0],l=o[s];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else s=o;n.items.push(Rt(s,l,r))}return n}var fr={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:kn,createNode:Sn};var Ht=class t extends xe{constructor(){super(),this.add=fe.prototype.add.bind(this),this.delete=fe.prototype.delete.bind(this),this.get=fe.prototype.get.bind(this),this.has=fe.prototype.has.bind(this),this.set=fe.prototype.set.bind(this),this.tag=t.tag}toJSON(e,r){if(!r)return super.toJSON(e);let a=new Map;r?.onCreate&&r.onCreate(a);for(let n of this.items){let i,o;if(Y(n)?(i=me(n.key,"",r),o=me(n.value,i,r)):i=me(n,"",r),a.has(i))throw new Error("Ordered maps must not include duplicate keys");a.set(i,o)}return a}static from(e,r,a){let n=Sn(e,r,a),i=new this;return i.items=n.items,i}};Ht.tag="tag:yaml.org,2002:omap";var pr={collection:"seq",identify:t=>t instanceof Map,nodeClass:Ht,default:!1,tag:"tag:yaml.org,2002:omap",resolve(t,e){let r=kn(t,e),a=[];for(let{key:n}of r.items)W(n)&&(a.includes(n.value)?e(`Ordered maps must not include duplicate keys: ${n.value}`):a.push(n.value));return Object.assign(new Ht,r)},createNode:(t,e,r)=>Ht.from(t,e,r)};function No({value:t,source:e},r){return e&&(t?En:Mn).test.test(e)?e:t?r.options.trueStr:r.options.falseStr}var En={identify:t=>t===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new D(!0),stringify:No},Mn={identify:t=>t===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new D(!1),stringify:No};var Po={identify:t=>typeof t=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:t=>t.slice(-3).toLowerCase()==="nan"?NaN:t[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:we},qo={identify:t=>typeof t=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:t=>parseFloat(t.replace(/_/g,"")),stringify(t){let e=Number(t.value);return isFinite(e)?e.toExponential():we(t)}},Io={identify:t=>typeof t=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(t){let e=new D(parseFloat(t.replace(/_/g,""))),r=t.indexOf(".");if(r!==-1){let a=t.substring(r+1).replace(/_/g,"");a[a.length-1]==="0"&&(e.minFractionDigits=a.length)}return e},stringify:we};var hr=t=>typeof t=="bigint"||Number.isInteger(t);function ba(t,e,r,{intAsBigInt:a}){let n=t[0];if((n==="-"||n==="+")&&(e+=1),t=t.substring(e).replace(/_/g,""),a){switch(r){case 2:t=`0b${t}`;break;case 8:t=`0o${t}`;break;case 16:t=`0x${t}`;break}let o=BigInt(t);return n==="-"?BigInt(-1)*o:o}let i=parseInt(t,r);return n==="-"?-1*i:i}function $n(t,e,r){let{value:a}=t;if(hr(a)){let n=a.toString(e);return a<0?"-"+r+n.substr(1):r+n}return we(t)}var Do={identify:hr,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(t,e,r)=>ba(t,2,2,r),stringify:t=>$n(t,2,"0b")},jo={identify:hr,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(t,e,r)=>ba(t,1,8,r),stringify:t=>$n(t,8,"0")},_o={identify:hr,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(t,e,r)=>ba(t,0,10,r),stringify:we},Ro={identify:hr,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(t,e,r)=>ba(t,2,16,r),stringify:t=>$n(t,16,"0x")};var Ft=class t extends fe{constructor(e){super(e),this.tag=t.tag}add(e){let r;Y(e)?r=e:e&&typeof e=="object"&&"key"in e&&"value"in e&&e.value===null?r=new le(e.key,null):r=new le(e,null),ct(this.items,r.key)||this.items.push(r)}get(e,r){let a=ct(this.items,e);return!r&&Y(a)?W(a.key)?a.key.value:a.key:a}set(e,r){if(typeof r!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof r}`);let a=ct(this.items,e);a&&!r?this.items.splice(this.items.indexOf(a),1):!a&&r&&this.items.push(new le(e))}toJSON(e,r){return super.toJSON(e,r,Set)}toString(e,r,a){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),r,a);throw new Error("Set items must all have null values")}static from(e,r,a){let{replacer:n}=a,i=new this(e);if(r&&Symbol.iterator in Object(r))for(let o of r)typeof n=="function"&&(o=n.call(r,o,o)),i.items.push(Rt(o,null,a));return i}};Ft.tag="tag:yaml.org,2002:set";var mr={collection:"map",identify:t=>t instanceof Set,nodeClass:Ft,default:!1,tag:"tag:yaml.org,2002:set",createNode:(t,e,r)=>Ft.from(t,e,r),resolve(t,e){if(Oe(t)){if(t.hasAllNullValues(!0))return Object.assign(new Ft,t);e("Set items must all have null values")}else e("Expected a mapping for this tag");return t}};function Tn(t,e){let r=t[0],a=r==="-"||r==="+"?t.substring(1):t,n=o=>e?BigInt(o):Number(o),i=a.replace(/_/g,"").split(":").reduce((o,s)=>o*n(60)+n(s),n(0));return r==="-"?n(-1)*i:i}function Ho(t){let{value:e}=t,r=o=>o;if(typeof e=="bigint")r=o=>BigInt(o);else if(isNaN(e)||!isFinite(e))return we(t);let a="";e<0&&(a="-",e*=r(-1));let n=r(60),i=[e%n];return e<60?i.unshift(0):(e=(e-i[0])/n,i.unshift(e%n),e>=60&&(e=(e-i[0])/n,i.unshift(e))),a+i.map(o=>String(o).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var xa={identify:t=>typeof t=="bigint"||Number.isInteger(t),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(t,e,{intAsBigInt:r})=>Tn(t,r),stringify:Ho},wa={identify:t=>typeof t=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:t=>Tn(t,!1),stringify:Ho},Bt={identify:t=>t instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(t){let e=t.match(Bt.test);if(!e)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,r,a,n,i,o,s]=e.map(Number),l=e[7]?Number((e[7]+"00").substr(1,3)):0,c=Date.UTC(r,a-1,n,i||0,o||0,s||0,l),h=e[8];if(h&&h!=="Z"){let m=Tn(h,!1);Math.abs(m)<30&&(m*=60),c-=6e4*m}return new Date(c)},stringify:({value:t})=>t.toISOString().replace(/(T00:00:00)?\.000Z$/,"")};var Ln=[Ie,De,ft,wt,En,Mn,Do,jo,_o,Ro,Po,qo,Io,cr,qe,pr,fr,mr,xa,wa,Bt];var Fo=new Map([["core",Ao],["failsafe",[Ie,De,ft]],["json",Oo],["yaml11",Ln],["yaml-1.1",Ln]]),Bo={binary:cr,bool:dr,float:pa,floatExp:fa,floatNaN:ca,floatTime:wa,int:ga,intHex:ua,intOct:ma,intTime:xa,map:Ie,merge:qe,null:wt,omap:pr,pairs:fr,seq:De,set:mr,timestamp:Bt},Ko={"tag:yaml.org,2002:binary":cr,"tag:yaml.org,2002:merge":qe,"tag:yaml.org,2002:omap":pr,"tag:yaml.org,2002:pairs":fr,"tag:yaml.org,2002:set":mr,"tag:yaml.org,2002:timestamp":Bt};function ya(t,e,r){let a=Fo.get(e);if(a&&!t)return r&&!a.includes(qe)?a.concat(qe):a.slice();let n=a;if(!n)if(Array.isArray(t))n=[];else{let i=Array.from(Fo.keys()).filter(o=>o!=="yaml11").map(o=>JSON.stringify(o)).join(", ");throw new Error(`Unknown schema "${e}"; use one of ${i} or define customTags array`)}if(Array.isArray(t))for(let i of t)n=n.concat(i);else typeof t=="function"&&(n=t(n.slice()));return r&&(n=n.concat(qe)),n.reduce((i,o)=>{let s=typeof o=="string"?Bo[o]:o;if(!s){let l=JSON.stringify(o),c=Object.keys(Bo).map(h=>JSON.stringify(h)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return i.includes(s)||i.push(s),i},[])}var qd=(t,e)=>t.key<e.key?-1:t.key>e.key?1:0,gr=class t{constructor({compat:e,customTags:r,merge:a,resolveKnownTags:n,schema:i,sortMapEntries:o,toStringDefaults:s}){this.compat=Array.isArray(e)?ya(e,"compat"):e?ya(null,e):null,this.name=typeof i=="string"&&i||"core",this.knownTags=n?Ko:{},this.tags=ya(r,this.name,a),this.toStringOptions=s??null,Object.defineProperty(this,Ae,{value:Ie}),Object.defineProperty(this,Me,{value:ft}),Object.defineProperty(this,at,{value:De}),this.sortMapEntries=typeof o=="function"?o:o===!0?qd:null}clone(){let e=Object.create(t.prototype,Object.getOwnPropertyDescriptors(this));return e.tags=this.tags.slice(),e}};function Wo(t,e){let r=[],a=e.directives===!0;if(e.directives!==!1&&t.directives){let l=t.directives.toString(t);l?(r.push(l),a=!0):t.directives.docStart&&(a=!0)}a&&r.push("---");let n=na(t,e),{commentString:i}=n.options;if(t.commentBefore){r.length!==1&&r.unshift("");let l=i(t.commentBefore);r.unshift(Te(l,""))}let o=!1,s=null;if(t.contents){if(X(t.contents)){if(t.contents.spaceBefore&&a&&r.push(""),t.contents.commentBefore){let h=i(t.contents.commentBefore);r.push(Te(h,""))}n.forceBlockIndent=!!t.comment,s=t.contents.comment}let l=s?void 0:()=>o=!0,c=ot(t.contents,n,()=>s=null,l);s&&(c+=Ue(c,"",i(s))),(c[0]==="|"||c[0]===">")&&r[r.length-1]==="---"?r[r.length-1]=`--- ${c}`:r.push(c)}else r.push(ot(t.contents,n));if(t.directives?.docEnd)if(t.comment){let l=i(t.comment);l.includes(`
`)?(r.push("..."),r.push(Te(l,""))):r.push(`... ${l}`)}else r.push("...");else{let l=t.comment;l&&o&&(l=l.replace(/^\n+/,"")),l&&((!o||s)&&r[r.length-1]!==""&&r.push(""),r.push(Te(i(l),"")))}return r.join(`
`)+`
`}var pt=class t{constructor(e,r,a){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,ye,{value:Yr});let n=null;typeof r=="function"||Array.isArray(r)?n=r:a===void 0&&r&&(a=r,r=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},a);this.options=i;let{version:o}=i;a?._directives?(this.directives=a._directives.atDocument(),this.directives.yaml.explicit&&(o=this.directives.yaml.version)):this.directives=new We({version:o}),this.setSchema(o,a),this.contents=e===void 0?null:this.createNode(e,n,a)}clone(){let e=Object.create(t.prototype,{[ye]:{value:Yr}});return e.commentBefore=this.commentBefore,e.comment=this.comment,e.errors=this.errors.slice(),e.warnings=this.warnings.slice(),e.options=Object.assign({},this.options),this.directives&&(e.directives=this.directives.clone()),e.schema=this.schema.clone(),e.contents=X(this.contents)?this.contents.clone(e.schema):this.contents,this.range&&(e.range=this.range.slice()),e}add(e){Kt(this.contents)&&this.contents.add(e)}addIn(e,r){Kt(this.contents)&&this.contents.addIn(e,r)}createAlias(e,r){if(!e.anchor){let a=hn(this);e.anchor=!r||a.has(r)?mn(r||"a",a):r}return new nt(e.anchor)}createNode(e,r,a){let n;if(typeof r=="function")e=r.call({"":e},"",e),n=r;else if(Array.isArray(r)){let u=S=>typeof S=="number"||S instanceof String||S instanceof Number,w=r.filter(u).map(String);w.length>0&&(r=r.concat(w)),n=r}else a===void 0&&r&&(a=r,r=void 0);let{aliasDuplicateObjects:i,anchorPrefix:o,flow:s,keepUndefined:l,onTagObj:c,tag:h}=a??{},{onAnchor:m,setAnchors:f,sourceObjects:v}=Eo(this,o||"a"),k={aliasDuplicateObjects:i??!0,keepUndefined:l??!1,onAnchor:m,onTagObj:c,replacer:n,schema:this.schema,sourceObjects:v},b=it(e,h,k);return s&&Z(b)&&(b.flow=!0),f(),b}createPair(e,r,a={}){let n=this.createNode(e,null,a),i=this.createNode(r,null,a);return new le(n,i)}delete(e){return Kt(this.contents)?this.contents.delete(e):!1}deleteIn(e){return jt(e)?this.contents==null?!1:(this.contents=null,!0):Kt(this.contents)?this.contents.deleteIn(e):!1}get(e,r){return Z(this.contents)?this.contents.get(e,r):void 0}getIn(e,r){return jt(e)?!r&&W(this.contents)?this.contents.value:this.contents:Z(this.contents)?this.contents.getIn(e,r):void 0}has(e){return Z(this.contents)?this.contents.has(e):!1}hasIn(e){return jt(e)?this.contents!==void 0:Z(this.contents)?this.contents.hasIn(e):!1}set(e,r){this.contents==null?this.contents=ir(this.schema,[e],r):Kt(this.contents)&&this.contents.set(e,r)}setIn(e,r){jt(e)?this.contents=r:this.contents==null?this.contents=ir(this.schema,Array.from(e),r):Kt(this.contents)&&this.contents.setIn(e,r)}setSchema(e,r={}){typeof e=="number"&&(e=String(e));let a;switch(e){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new We({version:"1.1"}),a={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=e:this.directives=new We({version:e}),a={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,a=null;break;default:{let n=JSON.stringify(e);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${n}`)}}if(r.schema instanceof Object)this.schema=r.schema;else if(a)this.schema=new gr(Object.assign(a,r));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:e,jsonArg:r,mapAsMap:a,maxAliasCount:n,onAnchor:i,reviver:o}={}){let s={anchors:new Map,doc:this,keep:!e,mapAsMap:a===!0,mapKeyWarned:!1,maxAliasCount:typeof n=="number"?n:100},l=me(this.contents,r??"",s);if(typeof i=="function")for(let{count:c,res:h}of s.anchors.values())i(h,c);return typeof o=="function"?lt(o,{"":l},"",l):l}toJSON(e,r){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:r})}toString(e={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){let r=JSON.stringify(e.indent);throw new Error(`"indent" option must be a positive integer, not ${r}`)}return Wo(this,e)}};function Kt(t){if(Z(t))return!0;throw new Error("Expected a YAML collection as document contents")}var ur=class extends Error{constructor(e,r,a,n){super(),this.name=e,this.code=a,this.message=n,this.pos=r}},Ve=class extends ur{constructor(e,r,a){super("YAMLParseError",e,r,a)}},vr=class extends ur{constructor(e,r,a){super("YAMLWarning",e,r,a)}},zn=(t,e)=>r=>{if(r.pos[0]===-1)return;r.linePos=r.pos.map(s=>e.linePos(s));let{line:a,col:n}=r.linePos[0];r.message+=` at line ${a}, column ${n}`;let i=n-1,o=t.substring(e.lineStarts[a-1],e.lineStarts[a]).replace(/[\n\r]+$/,"");if(i>=60&&o.length>80){let s=Math.min(i-39,o.length-79);o="\u2026"+o.substring(s),i-=s-1}if(o.length>80&&(o=o.substring(0,79)+"\u2026"),a>1&&/^ *$/.test(o.substring(0,i))){let s=t.substring(e.lineStarts[a-2],e.lineStarts[a-1]);s.length>80&&(s=s.substring(0,79)+`\u2026
`),o=s+o}if(/[^ ]/.test(o)){let s=1,l=r.linePos[1];l&&l.line===a&&l.col>n&&(s=Math.max(1,Math.min(l.col-n,80-i)));let c=" ".repeat(i)+"^".repeat(s);r.message+=`:

${o}
${c}
`}};function Ge(t,{flow:e,indicator:r,next:a,offset:n,onError:i,parentIndent:o,startOnNewline:s}){let l=!1,c=s,h=s,m="",f="",v=!1,k=!1,b=null,u=null,w=null,S=null,$=null,E=null,M=null;for(let T of t)switch(k&&(T.type!=="space"&&T.type!=="newline"&&T.type!=="comma"&&i(T.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),k=!1),b&&(c&&T.type!=="comment"&&T.type!=="newline"&&i(b,"TAB_AS_INDENT","Tabs are not allowed as indentation"),b=null),T.type){case"space":!e&&(r!=="doc-start"||a?.type!=="flow-collection")&&T.source.includes("	")&&(b=T),h=!0;break;case"comment":{h||i(T,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let B=T.source.substring(1)||" ";m?m+=f+B:m=B,f="",c=!1;break}case"newline":c?m?m+=T.source:l=!0:f+=T.source,c=!0,v=!0,(u||w)&&(S=T),h=!0;break;case"anchor":u&&i(T,"MULTIPLE_ANCHORS","A node can have at most one anchor"),T.source.endsWith(":")&&i(T.offset+T.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),u=T,M===null&&(M=T.offset),c=!1,h=!1,k=!0;break;case"tag":{w&&i(T,"MULTIPLE_TAGS","A node can have at most one tag"),w=T,M===null&&(M=T.offset),c=!1,h=!1,k=!0;break}case r:(u||w)&&i(T,"BAD_PROP_ORDER",`Anchors and tags must be after the ${T.source} indicator`),E&&i(T,"UNEXPECTED_TOKEN",`Unexpected ${T.source} in ${e??"collection"}`),E=T,c=r==="seq-item-ind"||r==="explicit-key-ind",h=!1;break;case"comma":if(e){$&&i(T,"UNEXPECTED_TOKEN",`Unexpected , in ${e}`),$=T,c=!1,h=!1;break}default:i(T,"UNEXPECTED_TOKEN",`Unexpected ${T.type} token`),c=!1,h=!1}let A=t[t.length-1],j=A?A.offset+A.source.length:n;return k&&a&&a.type!=="space"&&a.type!=="newline"&&a.type!=="comma"&&(a.type!=="scalar"||a.source!=="")&&i(a.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),b&&(c&&b.indent<=o||a?.type==="block-map"||a?.type==="block-seq")&&i(b,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:$,found:E,spaceBefore:l,comment:m,hasNewline:v,anchor:u,tag:w,newlineAfterProp:S,end:j,start:M??j}}function ht(t){if(!t)return null;switch(t.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(t.source.includes(`
`))return!0;if(t.end){for(let e of t.end)if(e.type==="newline")return!0}return!1;case"flow-collection":for(let e of t.items){for(let r of e.start)if(r.type==="newline")return!0;if(e.sep){for(let r of e.sep)if(r.type==="newline")return!0}if(ht(e.key)||ht(e.value))return!0}return!1;default:return!0}}function br(t,e,r){if(e?.type==="flow-collection"){let a=e.end[0];a.indent===t&&(a.source==="]"||a.source==="}")&&ht(e)&&r(a,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function ka(t,e,r){let{uniqueKeys:a}=t.options;if(a===!1)return!1;let n=typeof a=="function"?a:(i,o)=>i===o||W(i)&&W(o)&&i.value===o.value;return e.some(i=>n(i.key,r))}var Uo="All mapping items must start at the same column";function Vo({composeNode:t,composeEmptyNode:e},r,a,n,i){let o=i?.nodeClass??fe,s=new o(r.schema);r.atRoot&&(r.atRoot=!1);let l=a.offset,c=null;for(let h of a.items){let{start:m,key:f,sep:v,value:k}=h,b=Ge(m,{indicator:"explicit-key-ind",next:f??v?.[0],offset:l,onError:n,parentIndent:a.indent,startOnNewline:!0}),u=!b.found;if(u){if(f&&(f.type==="block-seq"?n(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in f&&f.indent!==a.indent&&n(l,"BAD_INDENT",Uo)),!b.anchor&&!b.tag&&!v){c=b.end,b.comment&&(s.comment?s.comment+=`
`+b.comment:s.comment=b.comment);continue}(b.newlineAfterProp||ht(f))&&n(f??m[m.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else b.found?.indent!==a.indent&&n(l,"BAD_INDENT",Uo);r.atKey=!0;let w=b.end,S=f?t(r,f,b,n):e(r,w,m,null,b,n);r.schema.compat&&br(a.indent,f,n),r.atKey=!1,ka(r,s.items,S)&&n(w,"DUPLICATE_KEY","Map keys must be unique");let $=Ge(v??[],{indicator:"map-value-ind",next:k,offset:S.range[2],onError:n,parentIndent:a.indent,startOnNewline:!f||f.type==="block-scalar"});if(l=$.end,$.found){u&&(k?.type==="block-map"&&!$.hasNewline&&n(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),r.options.strict&&b.start<$.found.offset-1024&&n(S.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let E=k?t(r,k,$,n):e(r,l,v,null,$,n);r.schema.compat&&br(a.indent,k,n),l=E.range[2];let M=new le(S,E);r.options.keepSourceTokens&&(M.srcToken=h),s.items.push(M)}else{u&&n(S.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),$.comment&&(S.comment?S.comment+=`
`+$.comment:S.comment=$.comment);let E=new le(S);r.options.keepSourceTokens&&(E.srcToken=h),s.items.push(E)}}return c&&c<l&&n(c,"IMPOSSIBLE","Map comment with trailing content"),s.range=[a.offset,l,c??l],s}function Go({composeNode:t,composeEmptyNode:e},r,a,n,i){let o=i?.nodeClass??xe,s=new o(r.schema);r.atRoot&&(r.atRoot=!1),r.atKey&&(r.atKey=!1);let l=a.offset,c=null;for(let{start:h,value:m}of a.items){let f=Ge(h,{indicator:"seq-item-ind",next:m,offset:l,onError:n,parentIndent:a.indent,startOnNewline:!0});if(!f.found)if(f.anchor||f.tag||m)m&&m.type==="block-seq"?n(f.end,"BAD_INDENT","All sequence items must start at the same column"):n(l,"MISSING_CHAR","Sequence item without - indicator");else{c=f.end,f.comment&&(s.comment=f.comment);continue}let v=m?t(r,m,f,n):e(r,f.end,h,null,f,n);r.schema.compat&&br(a.indent,m,n),l=v.range[2],s.items.push(v)}return s.range=[a.offset,l,c??l],s}function Ye(t,e,r,a){let n="";if(t){let i=!1,o="";for(let s of t){let{source:l,type:c}=s;switch(c){case"space":i=!0;break;case"comment":{r&&!i&&a(s,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let h=l.substring(1)||" ";n?n+=o+h:n=h,o="";break}case"newline":n&&(o+=l),i=!0;break;default:a(s,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}e+=l.length}}return{comment:n,offset:e}}var An="Block collections are not allowed within flow collections",Cn=t=>t&&(t.type==="block-map"||t.type==="block-seq");function Yo({composeNode:t,composeEmptyNode:e},r,a,n,i){let o=a.start.source==="{",s=o?"flow map":"flow sequence",l=i?.nodeClass??(o?fe:xe),c=new l(r.schema);c.flow=!0;let h=r.atRoot;h&&(r.atRoot=!1),r.atKey&&(r.atKey=!1);let m=a.offset+a.start.source.length;for(let u=0;u<a.items.length;++u){let w=a.items[u],{start:S,key:$,sep:E,value:M}=w,A=Ge(S,{flow:s,indicator:"explicit-key-ind",next:$??E?.[0],offset:m,onError:n,parentIndent:a.indent,startOnNewline:!1});if(!A.found){if(!A.anchor&&!A.tag&&!E&&!M){u===0&&A.comma?n(A.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${s}`):u<a.items.length-1&&n(A.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${s}`),A.comment&&(c.comment?c.comment+=`
`+A.comment:c.comment=A.comment),m=A.end;continue}!o&&r.options.strict&&ht($)&&n($,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(u===0)A.comma&&n(A.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${s}`);else if(A.comma||n(A.start,"MISSING_CHAR",`Missing , between ${s} items`),A.comment){let j="";e:for(let T of S)switch(T.type){case"comma":case"space":break;case"comment":j=T.source.substring(1);break e;default:break e}if(j){let T=c.items[c.items.length-1];Y(T)&&(T=T.value??T.key),T.comment?T.comment+=`
`+j:T.comment=j,A.comment=A.comment.substring(j.length+1)}}if(!o&&!E&&!A.found){let j=M?t(r,M,A,n):e(r,A.end,E,null,A,n);c.items.push(j),m=j.range[2],Cn(M)&&n(j.range,"BLOCK_IN_FLOW",An)}else{r.atKey=!0;let j=A.end,T=$?t(r,$,A,n):e(r,j,S,null,A,n);Cn($)&&n(T.range,"BLOCK_IN_FLOW",An),r.atKey=!1;let B=Ge(E??[],{flow:s,indicator:"map-value-ind",next:M,offset:T.range[2],onError:n,parentIndent:a.indent,startOnNewline:!1});if(B.found){if(!o&&!A.found&&r.options.strict){if(E)for(let O of E){if(O===B.found)break;if(O.type==="newline"){n(O,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}A.start<B.found.offset-1024&&n(B.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else M&&("source"in M&&M.source&&M.source[0]===":"?n(M,"MISSING_CHAR",`Missing space after : in ${s}`):n(B.start,"MISSING_CHAR",`Missing , or : between ${s} items`));let C=M?t(r,M,B,n):B.found?e(r,B.end,E,null,B,n):null;C?Cn(M)&&n(C.range,"BLOCK_IN_FLOW",An):B.comment&&(T.comment?T.comment+=`
`+B.comment:T.comment=B.comment);let Q=new le(T,C);if(r.options.keepSourceTokens&&(Q.srcToken=w),o){let O=c;ka(r,O.items,T)&&n(j,"DUPLICATE_KEY","Map keys must be unique"),O.items.push(Q)}else{let O=new fe(r.schema);O.flow=!0,O.items.push(Q);let J=(C??T).range;O.range=[T.range[0],J[1],J[2]],c.items.push(O)}m=C?C.range[2]:B.end}}let f=o?"}":"]",[v,...k]=a.end,b=m;if(v&&v.source===f)b=v.offset+v.source.length;else{let u=s[0].toUpperCase()+s.substring(1),w=h?`${u} must end with a ${f}`:`${u} in block collection must be sufficiently indented and end with a ${f}`;n(m,h?"MISSING_CHAR":"BAD_INDENT",w),v&&v.source.length!==1&&k.unshift(v)}if(k.length>0){let u=Ye(k,b,r.options.strict,n);u.comment&&(c.comment?c.comment+=`
`+u.comment:c.comment=u.comment),c.range=[a.offset,b,u.offset]}else c.range=[a.offset,b,b];return c}function On(t,e,r,a,n,i){let o=r.type==="block-map"?Vo(t,e,r,a,i):r.type==="block-seq"?Go(t,e,r,a,i):Yo(t,e,r,a,i),s=o.constructor;return n==="!"||n===s.tagName?(o.tag=s.tagName,o):(n&&(o.tag=n),o)}function Jo(t,e,r,a,n){let i=a.tag,o=i?e.directives.tagName(i.source,f=>n(i,"TAG_RESOLVE_FAILED",f)):null;if(r.type==="block-seq"){let{anchor:f,newlineAfterProp:v}=a,k=f&&i?f.offset>i.offset?f:i:f??i;k&&(!v||v.offset<k.offset)&&n(k,"MISSING_CHAR","Missing newline after block sequence props")}let s=r.type==="block-map"?"map":r.type==="block-seq"?"seq":r.start.source==="{"?"map":"seq";if(!i||!o||o==="!"||o===fe.tagName&&s==="map"||o===xe.tagName&&s==="seq")return On(t,e,r,n,o);let l=e.schema.tags.find(f=>f.tag===o&&f.collection===s);if(!l){let f=e.schema.knownTags[o];if(f&&f.collection===s)e.schema.tags.push(Object.assign({},f,{default:!1})),l=f;else return f?.collection?n(i,"BAD_COLLECTION_TYPE",`${f.tag} used for ${s} collection, but expects ${f.collection}`,!0):n(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${o}`,!0),On(t,e,r,n,o)}let c=On(t,e,r,n,o,l),h=l.resolve?.(c,f=>n(i,"TAG_RESOLVE_FAILED",f),e.options)??c,m=X(h)?h:new D(h);return m.range=c.range,m.tag=o,l?.format&&(m.format=l.format),m}function Nn(t,e,r){let a=e.offset,n=Id(e,t.options.strict,r);if(!n)return{value:"",type:null,comment:"",range:[a,a,a]};let i=n.mode===">"?D.BLOCK_FOLDED:D.BLOCK_LITERAL,o=e.source?Dd(e.source):[],s=o.length;for(let b=o.length-1;b>=0;--b){let u=o[b][1];if(u===""||u==="\r")s=b;else break}if(s===0){let b=n.chomp==="+"&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):"",u=a+n.length;return e.source&&(u+=e.source.length),{value:b,type:i,comment:n.comment,range:[a,u,u]}}let l=e.indent+n.indent,c=e.offset+n.length,h=0;for(let b=0;b<s;++b){let[u,w]=o[b];if(w===""||w==="\r")n.indent===0&&u.length>l&&(l=u.length);else{u.length<l&&r(c+u.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),n.indent===0&&(l=u.length),h=b,l===0&&!t.atRoot&&r(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=u.length+w.length+1}for(let b=o.length-1;b>=s;--b)o[b][0].length>l&&(s=b+1);let m="",f="",v=!1;for(let b=0;b<h;++b)m+=o[b][0].slice(l)+`
`;for(let b=h;b<s;++b){let[u,w]=o[b];c+=u.length+w.length+1;let S=w[w.length-1]==="\r";if(S&&(w=w.slice(0,-1)),w&&u.length<l){let E=`Block scalar lines must not be less indented than their ${n.indent?"explicit indentation indicator":"first line"}`;r(c-w.length-(S?2:1),"BAD_INDENT",E),u=""}i===D.BLOCK_LITERAL?(m+=f+u.slice(l)+w,f=`
`):u.length>l||w[0]==="	"?(f===" "?f=`
`:!v&&f===`
`&&(f=`

`),m+=f+u.slice(l)+w,f=`
`,v=!0):w===""?f===`
`?m+=`
`:f=`
`:(m+=f+w,f=" ",v=!1)}switch(n.chomp){case"-":break;case"+":for(let b=s;b<o.length;++b)m+=`
`+o[b][0].slice(l);m[m.length-1]!==`
`&&(m+=`
`);break;default:m+=`
`}let k=a+n.length+e.source.length;return{value:m,type:i,comment:n.comment,range:[a,k,k]}}function Id({offset:t,props:e},r,a){if(e[0].type!=="block-scalar-header")return a(e[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:n}=e[0],i=n[0],o=0,s="",l=-1;for(let f=1;f<n.length;++f){let v=n[f];if(!s&&(v==="-"||v==="+"))s=v;else{let k=Number(v);!o&&k?o=k:l===-1&&(l=t+f)}}l!==-1&&a(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${n}`);let c=!1,h="",m=n.length;for(let f=1;f<e.length;++f){let v=e[f];switch(v.type){case"space":c=!0;case"newline":m+=v.source.length;break;case"comment":r&&!c&&a(v,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),m+=v.source.length,h=v.source.substring(1);break;case"error":a(v,"UNEXPECTED_TOKEN",v.message),m+=v.source.length;break;default:{let k=`Unexpected token in block scalar header: ${v.type}`;a(v,"UNEXPECTED_TOKEN",k);let b=v.source;b&&typeof b=="string"&&(m+=b.length)}}}return{mode:i,indent:o,chomp:s,comment:h,length:m}}function Dd(t){let e=t.split(/\n( *)/),r=e[0],a=r.match(/^( *)/),i=[a?.[1]?[a[1],r.slice(a[1].length)]:["",r]];for(let o=1;o<e.length;o+=2)i.push([e[o],e[o+1]]);return i}function Pn(t,e,r){let{offset:a,type:n,source:i,end:o}=t,s,l,c=(f,v,k)=>r(a+f,v,k);switch(n){case"scalar":s=D.PLAIN,l=jd(i,c);break;case"single-quoted-scalar":s=D.QUOTE_SINGLE,l=_d(i,c);break;case"double-quoted-scalar":s=D.QUOTE_DOUBLE,l=Rd(i,c);break;default:return r(t,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${n}`),{value:"",type:null,comment:"",range:[a,a+i.length,a+i.length]}}let h=a+i.length,m=Ye(o,h,e,r);return{value:l,type:s,comment:m.comment,range:[a,h,m.offset]}}function jd(t,e){let r="";switch(t[0]){case"	":r="a tab character";break;case",":r="flow indicator character ,";break;case"%":r="directive indicator character %";break;case"|":case">":{r=`block scalar indicator ${t[0]}`;break}case"@":case"`":{r=`reserved character ${t[0]}`;break}}return r&&e(0,"BAD_SCALAR_START",`Plain value cannot start with ${r}`),Xo(t)}function _d(t,e){return(t[t.length-1]!=="'"||t.length===1)&&e(t.length,"MISSING_CHAR","Missing closing 'quote"),Xo(t.slice(1,-1)).replace(/''/g,"'")}function Xo(t){let e,r;try{e=new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`,"sy"),r=new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`,"sy")}catch{e=/(.*?)[ \t]*\r?\n/sy,r=/[ \t]*(.*?)[ \t]*\r?\n/sy}let a=e.exec(t);if(!a)return t;let n=a[1],i=" ",o=e.lastIndex;for(r.lastIndex=o;a=r.exec(t);)a[1]===""?i===`
`?n+=i:i=`
`:(n+=i+a[1],i=" "),o=r.lastIndex;let s=/[ \t]*(.*)/sy;return s.lastIndex=o,a=s.exec(t),n+i+(a?.[1]??"")}function Rd(t,e){let r="";for(let a=1;a<t.length-1;++a){let n=t[a];if(!(n==="\r"&&t[a+1]===`
`))if(n===`
`){let{fold:i,offset:o}=Hd(t,a);r+=i,a=o}else if(n==="\\"){let i=t[++a],o=Fd[i];if(o)r+=o;else if(i===`
`)for(i=t[a+1];i===" "||i==="	";)i=t[++a+1];else if(i==="\r"&&t[a+1]===`
`)for(i=t[++a+1];i===" "||i==="	";)i=t[++a+1];else if(i==="x"||i==="u"||i==="U"){let s={x:2,u:4,U:8}[i];r+=Bd(t,a+1,s,e),a+=s}else{let s=t.substr(a-1,2);e(a-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${s}`),r+=s}}else if(n===" "||n==="	"){let i=a,o=t[a+1];for(;o===" "||o==="	";)o=t[++a+1];o!==`
`&&!(o==="\r"&&t[a+2]===`
`)&&(r+=a>i?t.slice(i,a+1):n)}else r+=n}return(t[t.length-1]!=='"'||t.length===1)&&e(t.length,"MISSING_CHAR",'Missing closing "quote'),r}function Hd(t,e){let r="",a=t[e+1];for(;(a===" "||a==="	"||a===`
`||a==="\r")&&!(a==="\r"&&t[e+2]!==`
`);)a===`
`&&(r+=`
`),e+=1,a=t[e+1];return r||(r=" "),{fold:r,offset:e}}var Fd={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Bd(t,e,r,a){let n=t.substr(e,r),o=n.length===r&&/^[0-9a-fA-F]+$/.test(n)?parseInt(n,16):NaN;if(isNaN(o)){let s=t.substr(e-2,r+2);return a(e-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${s}`),s}return String.fromCodePoint(o)}function qn(t,e,r,a){let{value:n,type:i,comment:o,range:s}=e.type==="block-scalar"?Nn(t,e,a):Pn(e,t.options.strict,a),l=r?t.directives.tagName(r.source,m=>a(r,"TAG_RESOLVE_FAILED",m)):null,c;t.options.stringKeys&&t.atKey?c=t.schema[Me]:l?c=Kd(t.schema,n,l,r,a):e.type==="scalar"?c=Wd(t,n,e,a):c=t.schema[Me];let h;try{let m=c.resolve(n,f=>a(r??e,"TAG_RESOLVE_FAILED",f),t.options);h=W(m)?m:new D(m)}catch(m){let f=m instanceof Error?m.message:String(m);a(r??e,"TAG_RESOLVE_FAILED",f),h=new D(n)}return h.range=s,h.source=n,i&&(h.type=i),l&&(h.tag=l),c.format&&(h.format=c.format),o&&(h.comment=o),h}function Kd(t,e,r,a,n){if(r==="!")return t[Me];let i=[];for(let s of t.tags)if(!s.collection&&s.tag===r)if(s.default&&s.test)i.push(s);else return s;for(let s of i)if(s.test?.test(e))return s;let o=t.knownTags[r];return o&&!o.collection?(t.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(n(a,"TAG_RESOLVE_FAILED",`Unresolved tag: ${r}`,r!=="tag:yaml.org,2002:str"),t[Me])}function Wd({atKey:t,directives:e,schema:r},a,n,i){let o=r.tags.find(s=>(s.default===!0||t&&s.default==="key")&&s.test?.test(a))||r[Me];if(r.compat){let s=r.compat.find(l=>l.default&&l.test?.test(a))??r[Me];if(o.tag!==s.tag){let l=e.tagString(o.tag),c=e.tagString(s.tag),h=`Value may be parsed as either ${l} or ${c}`;i(n,"TAG_RESOLVE_FAILED",h,!0)}}return o}function Qo(t,e,r){if(e){r===null&&(r=e.length);for(let a=r-1;a>=0;--a){let n=e[a];switch(n.type){case"space":case"comment":case"newline":t-=n.source.length;continue}for(n=e[++a];n?.type==="space";)t+=n.source.length,n=e[++a];break}}return t}var Ud={composeNode:In,composeEmptyNode:Sa};function In(t,e,r,a){let n=t.atKey,{spaceBefore:i,comment:o,anchor:s,tag:l}=r,c,h=!0;switch(e.type){case"alias":c=Vd(t,e,a),(s||l)&&a(e,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=qn(t,e,l,a),s&&(c.anchor=s.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":c=Jo(Ud,t,e,r,a),s&&(c.anchor=s.source.substring(1));break;default:{let m=e.type==="error"?e.message:`Unsupported token (type: ${e.type})`;a(e,"UNEXPECTED_TOKEN",m),c=Sa(t,e.offset,void 0,null,r,a),h=!1}}return s&&c.anchor===""&&a(s,"BAD_ALIAS","Anchor cannot be an empty string"),n&&t.options.stringKeys&&(!W(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&a(l??e,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(c.spaceBefore=!0),o&&(e.type==="scalar"&&e.source===""?c.comment=o:c.commentBefore=o),t.options.keepSourceTokens&&h&&(c.srcToken=e),c}function Sa(t,e,r,a,{spaceBefore:n,comment:i,anchor:o,tag:s,end:l},c){let h={type:"scalar",offset:Qo(e,r,a),indent:-1,source:""},m=qn(t,h,s,c);return o&&(m.anchor=o.source.substring(1),m.anchor===""&&c(o,"BAD_ALIAS","Anchor cannot be an empty string")),n&&(m.spaceBefore=!0),i&&(m.comment=i,m.range[2]=l),m}function Vd({options:t},{offset:e,source:r,end:a},n){let i=new nt(r.substring(1));i.source===""&&n(e,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&n(e+r.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let o=e+r.length,s=Ye(a,o,t.strict,n);return i.range=[e,o,s.offset],s.comment&&(i.comment=s.comment),i}function Zo(t,e,{offset:r,start:a,value:n,end:i},o){let s=Object.assign({_directives:e},t),l=new pt(void 0,s),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},h=Ge(a,{indicator:"doc-start",next:n??i?.[0],offset:r,onError:o,parentIndent:0,startOnNewline:!0});h.found&&(l.directives.docStart=!0,n&&(n.type==="block-map"||n.type==="block-seq")&&!h.hasNewline&&o(h.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=n?In(c,n,h,o):Sa(c,h.end,a,null,h,o);let m=l.contents.range[2],f=Ye(i,m,!1,o);return f.comment&&(l.comment=f.comment),l.range=[r,m,f.offset],l}function xr(t){if(typeof t=="number")return[t,t+1];if(Array.isArray(t))return t.length===2?t:[t[0],t[1]];let{offset:e,source:r}=t;return[e,e+(typeof r=="string"?r.length:1)]}function es(t){let e="",r=!1,a=!1;for(let n=0;n<t.length;++n){let i=t[n];switch(i[0]){case"#":e+=(e===""?"":a?`

`:`
`)+(i.substring(1)||" "),r=!0,a=!1;break;case"%":t[n+1]?.[0]!=="#"&&(n+=1),r=!1;break;default:r||(a=!0),r=!1}}return{comment:e,afterEmptyLine:a}}var wr=class{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(r,a,n,i)=>{let o=xr(r);i?this.warnings.push(new vr(o,a,n)):this.errors.push(new Ve(o,a,n))},this.directives=new We({version:e.version||"1.2"}),this.options=e}decorate(e,r){let{comment:a,afterEmptyLine:n}=es(this.prelude);if(a){let i=e.contents;if(r)e.comment=e.comment?`${e.comment}
${a}`:a;else if(n||e.directives.docStart||!i)e.commentBefore=a;else if(Z(i)&&!i.flow&&i.items.length>0){let o=i.items[0];Y(o)&&(o=o.key);let s=o.commentBefore;o.commentBefore=s?`${a}
${s}`:a}else{let o=i.commentBefore;i.commentBefore=o?`${a}
${o}`:a}}r?(Array.prototype.push.apply(e.errors,this.errors),Array.prototype.push.apply(e.warnings,this.warnings)):(e.errors=this.errors,e.warnings=this.warnings),this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:es(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,r=!1,a=-1){for(let n of e)yield*this.next(n);yield*this.end(r,a)}*next(e){switch(e.type){case"directive":this.directives.add(e.source,(r,a,n)=>{let i=xr(e);i[0]+=r,this.onError(i,"BAD_DIRECTIVE",a,n)}),this.prelude.push(e.source),this.atDirectives=!0;break;case"document":{let r=Zo(this.options,this.directives,e,this.onError);this.atDirectives&&!r.directives.docStart&&this.onError(e,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(r,!1),this.doc&&(yield this.doc),this.doc=r,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(e.source);break;case"error":{let r=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,a=new Ve(xr(e),"UNEXPECTED_TOKEN",r);this.atDirectives||!this.doc?this.errors.push(a):this.doc.errors.push(a);break}case"doc-end":{if(!this.doc){let a="Unexpected doc-end without preceding document";this.errors.push(new Ve(xr(e),"UNEXPECTED_TOKEN",a));break}this.doc.directives.docEnd=!0;let r=Ye(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),r.comment){let a=this.doc.comment;this.doc.comment=a?`${a}
${r.comment}`:r.comment}this.doc.range[2]=r.offset;break}default:this.errors.push(new Ve(xr(e),"UNEXPECTED_TOKEN",`Unsupported token ${e.type}`))}}*end(e=!1,r=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){let a=Object.assign({_directives:this.directives},this.options),n=new pt(void 0,a);this.atDirectives&&this.onError(r,"MISSING_CHAR","Missing directives-end indicator line"),n.range=[0,r,r],this.decorate(n,!1),yield n}}};var Dn=Symbol("break visit"),Gd=Symbol("skip children"),ts=Symbol("remove item");function yt(t,e){"type"in t&&t.type==="document"&&(t={start:t.start,value:t.value}),rs(Object.freeze([]),t,e)}yt.BREAK=Dn;yt.SKIP=Gd;yt.REMOVE=ts;yt.itemAtPath=(t,e)=>{let r=t;for(let[a,n]of e){let i=r?.[a];if(i&&"items"in i)r=i.items[n];else return}return r};yt.parentCollection=(t,e)=>{let r=yt.itemAtPath(t,e.slice(0,-1)),a=e[e.length-1][0],n=r?.[a];if(n&&"items"in n)return n;throw new Error("Parent collection not found")};function rs(t,e,r){let a=r(e,t);if(typeof a=="symbol")return a;for(let n of["key","value"]){let i=e[n];if(i&&"items"in i){for(let o=0;o<i.items.length;++o){let s=rs(Object.freeze(t.concat([[n,o]])),i.items[o],r);if(typeof s=="number")o=s-1;else{if(s===Dn)return Dn;s===ts&&(i.items.splice(o,1),o-=1)}}typeof a=="function"&&n==="key"&&(a=a(e,t))}}return typeof a=="function"?a(e,t):a}var jn="\uFEFF",_n="",Rn="",Ea="";function as(t){switch(t){case jn:return"byte-order-mark";case _n:return"doc-mode";case Rn:return"flow-error-end";case Ea:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(t[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function je(t){switch(t){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var ns=new Set("0123456789ABCDEFabcdef"),Jd=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Ma=new Set(",[]{}"),Xd=new Set(` ,[]{}
\r	`),Hn=t=>!t||Xd.has(t),yr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,r=!1){if(e){if(typeof e!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!r;let a=this.next??"stream";for(;a&&(r||this.hasChars(1));)a=yield*this.parseNext(a)}atLineEnd(){let e=this.pos,r=this.buffer[e];for(;r===" "||r==="	";)r=this.buffer[++e];return!r||r==="#"||r===`
`?!0:r==="\r"?this.buffer[e+1]===`
`:!1}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let r=this.buffer[e];if(this.indentNext>0){let a=0;for(;r===" ";)r=this.buffer[++a+e];if(r==="\r"){let n=this.buffer[a+e+1];if(n===`
`||!n&&!this.atEnd)return e+a+1}return r===`
`||a>=this.indentNext||!r&&!this.atEnd?e+a:-1}if(r==="-"||r==="."){let a=this.buffer.substr(e,3);if((a==="---"||a==="...")&&je(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!="number"||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]==="\r"&&(e-=1),this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext("stream");if(e[0]===jn&&(yield*this.pushCount(1),e=e.substring(1)),e[0]==="%"){let r=e.length,a=e.indexOf("#");for(;a!==-1;){let i=e[a-1];if(i===" "||i==="	"){r=a-1;break}else a=e.indexOf("#",a+1)}for(;;){let i=e[r-1];if(i===" "||i==="	")r-=1;else break}let n=(yield*this.pushCount(r))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-n),this.pushNewline(),"stream"}if(this.atLineEnd()){let r=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-r),yield*this.pushNewline(),"stream"}return yield _n,yield*this.parseLineStart()}*parseLineStart(){let e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext("line-start");if(e==="-"||e==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let r=this.peek(3);if((r==="---"||r==="...")&&je(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,r==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!je(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[e,r]=this.peek(2);if(!r&&!this.atEnd)return this.setNext("block-start");if((e==="-"||e==="?"||e===":")&&je(r)){let a=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=a,yield*this.parseBlockStart()}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let e=this.getLine();if(e===null)return this.setNext("doc");let r=yield*this.pushIndicators();switch(e[r]){case"#":yield*this.pushCount(e.length-r);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Hn),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return r+=yield*this.parseBlockScalarHeader(),r+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-r),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,r,a=-1;do e=yield*this.pushNewline(),e>0?(r=yield*this.pushSpaces(!1),this.indentValue=a=r):r=0,r+=yield*this.pushSpaces(!0);while(e+r>0);let n=this.getLine();if(n===null)return this.setNext("flow");if((a!==-1&&a<this.indentNext&&n[0]!=="#"||a===0&&(n.startsWith("---")||n.startsWith("..."))&&je(n[3]))&&!(a===this.indentNext-1&&this.flowLevel===1&&(n[0]==="]"||n[0]==="}")))return this.flowLevel=0,yield Rn,yield*this.parseLineStart();let i=0;for(;n[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),n[i]){case void 0:return"flow";case"#":return yield*this.pushCount(n.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Hn),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let o=this.charAt(1);if(this.flowKey||je(o)||o===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let e=this.charAt(0),r=this.buffer.indexOf(e,this.pos+1);if(e==="'")for(;r!==-1&&this.buffer[r+1]==="'";)r=this.buffer.indexOf("'",r+2);else for(;r!==-1;){let i=0;for(;this.buffer[r-1-i]==="\\";)i+=1;if(i%2===0)break;r=this.buffer.indexOf('"',r+1)}let a=this.buffer.substring(0,r),n=a.indexOf(`
`,this.pos);if(n!==-1){for(;n!==-1;){let i=this.continueScalar(n+1);if(i===-1)break;n=a.indexOf(`
`,i)}n!==-1&&(r=n-(a[n-1]==="\r"?2:1))}if(r===-1){if(!this.atEnd)return this.setNext("quoted-scalar");r=this.buffer.length}return yield*this.pushToIndex(r+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){let r=this.buffer[++e];if(r==="+")this.blockScalarKeep=!0;else if(r>"0"&&r<="9")this.blockScalarIndent=Number(r)-1;else if(r!=="-")break}return yield*this.pushUntil(r=>je(r)||r==="#")}*parseBlockScalar(){let e=this.pos-1,r=0,a;e:for(let i=this.pos;a=this.buffer[i];++i)switch(a){case" ":r+=1;break;case`
`:e=i,r=0;break;case"\r":{let o=this.buffer[i+1];if(!o&&!this.atEnd)return this.setNext("block-scalar");if(o===`
`)break}default:break e}if(!a&&!this.atEnd)return this.setNext("block-scalar");if(r>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=r:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(e+1);if(i===-1)break;e=this.buffer.indexOf(`
`,i)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext("block-scalar");e=this.buffer.length}}let n=e+1;for(a=this.buffer[n];a===" ";)a=this.buffer[++n];if(a==="	"){for(;a==="	"||a===" "||a==="\r"||a===`
`;)a=this.buffer[++n];e=n-1}else if(!this.blockScalarKeep)do{let i=e-1,o=this.buffer[i];o==="\r"&&(o=this.buffer[--i]);let s=i;for(;o===" ";)o=this.buffer[--i];if(o===`
`&&i>=this.pos&&i+1+r>s)e=i;else break}while(!0);return yield Ea,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let e=this.flowLevel>0,r=this.pos-1,a=this.pos-1,n;for(;n=this.buffer[++a];)if(n===":"){let i=this.buffer[a+1];if(je(i)||e&&Ma.has(i))break;r=a}else if(je(n)){let i=this.buffer[a+1];if(n==="\r"&&(i===`
`?(a+=1,n=`
`,i=this.buffer[a+1]):r=a),i==="#"||e&&Ma.has(i))break;if(n===`
`){let o=this.continueScalar(a+1);if(o===-1)break;a=Math.max(a,o-2)}}else{if(e&&Ma.has(n))break;r=a}return!n&&!this.atEnd?this.setNext("plain-scalar"):(yield Ea,yield*this.pushToIndex(r+1,!0),e?"flow":"doc")}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,r){let a=this.buffer.slice(this.pos,e);return a?(yield a,this.pos+=a.length,a.length):(r&&(yield""),0)}*pushIndicators(){switch(this.charAt(0)){case"!":return(yield*this.pushTag())+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"&":return(yield*this.pushUntil(Hn))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"-":case"?":case":":{let e=this.flowLevel>0,r=this.charAt(1);if(je(r)||e&&Ma.has(r))return e?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,(yield*this.pushCount(1))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators())}}return 0}*pushTag(){if(this.charAt(1)==="<"){let e=this.pos+2,r=this.buffer[e];for(;!je(r)&&r!==">";)r=this.buffer[++e];return yield*this.pushToIndex(r===">"?e+1:e,!1)}else{let e=this.pos+1,r=this.buffer[e];for(;r;)if(Jd.has(r))r=this.buffer[++e];else if(r==="%"&&ns.has(this.buffer[e+1])&&ns.has(this.buffer[e+2]))r=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){let e=this.buffer[this.pos];return e===`
`?yield*this.pushCount(1):e==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(e){let r=this.pos-1,a;do a=this.buffer[++r];while(a===" "||e&&a==="	");let n=r-this.pos;return n>0&&(yield this.buffer.substr(this.pos,n),this.pos=r),n}*pushUntil(e){let r=this.pos,a=this.buffer[r];for(;!e(a);)a=this.buffer[++r];return yield*this.pushToIndex(r,!1)}};var kt=class{constructor(){this.lineStarts=[],this.addNewLine=e=>this.lineStarts.push(e),this.linePos=e=>{let r=0,a=this.lineStarts.length;for(;r<a;){let i=r+a>>1;this.lineStarts[i]<e?r=i+1:a=i}if(this.lineStarts[r]===e)return{line:r+1,col:1};if(r===0)return{line:0,col:e};let n=this.lineStarts[r-1];return{line:r,col:e-n+1}}}};function St(t,e){for(let r=0;r<t.length;++r)if(t[r].type===e)return!0;return!1}function is(t){for(let e=0;e<t.length;++e)switch(t[e].type){case"space":case"comment":case"newline":break;default:return e}return-1}function ss(t){switch(t?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function $a(t){switch(t.type){case"document":return t.start;case"block-map":{let e=t.items[t.items.length-1];return e.sep??e.start}case"block-seq":return t.items[t.items.length-1].start;default:return[]}}function Wt(t){if(t.length===0)return[];let e=t.length;e:for(;--e>=0;)switch(t[e].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;t[++e]?.type==="space";);return t.splice(e,t.length)}function os(t){if(t.start.type==="flow-seq-start")for(let e of t.items)e.sep&&!e.value&&!St(e.start,"explicit-key-ind")&&!St(e.sep,"map-value-ind")&&(e.key&&(e.value=e.key),delete e.key,ss(e.value)?e.value.end?Array.prototype.push.apply(e.value.end,e.sep):e.value.end=e.sep:Array.prototype.push.apply(e.start,e.sep),delete e.sep)}var kr=class{constructor(e){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new yr,this.onNewLine=e}*parse(e,r=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let a of this.lexer.lex(e,r))yield*this.next(a);r||(yield*this.end())}*next(e){if(this.source=e,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=e.length;return}let r=as(e);if(r)if(r==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=r,yield*this.step(),r){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+e.length);break;case"space":this.atNewLine&&e[0]===" "&&(this.indent+=e.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=e.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=e.length}else{let a=`Not a YAML token: ${e}`;yield*this.pop({type:"error",offset:this.offset,message:a,source:e}),this.offset+=e.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let e=this.peek(1);if(this.type==="doc-end"&&(!e||e.type!=="doc-end")){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!e)return yield*this.stream();switch(e.type){case"document":return yield*this.document(e);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(e);case"block-scalar":return yield*this.blockScalar(e);case"block-map":return yield*this.blockMap(e);case"block-seq":return yield*this.blockSequence(e);case"flow-collection":return yield*this.flowCollection(e);case"doc-end":return yield*this.documentEnd(e)}yield*this.pop()}peek(e){return this.stack[this.stack.length-e]}*pop(e){let r=e??this.stack.pop();if(!r)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield r;else{let a=this.peek(1);switch(r.type==="block-scalar"?r.indent="indent"in a?a.indent:0:r.type==="flow-collection"&&a.type==="document"&&(r.indent=0),r.type==="flow-collection"&&os(r),a.type){case"document":a.value=r;break;case"block-scalar":a.props.push(r);break;case"block-map":{let n=a.items[a.items.length-1];if(n.value){a.items.push({start:[],key:r,sep:[]}),this.onKeyLine=!0;return}else if(n.sep)n.value=r;else{Object.assign(n,{key:r,sep:[]}),this.onKeyLine=!n.explicitKey;return}break}case"block-seq":{let n=a.items[a.items.length-1];n.value?a.items.push({start:[],value:r}):n.value=r;break}case"flow-collection":{let n=a.items[a.items.length-1];!n||n.value?a.items.push({start:[],key:r,sep:[]}):n.sep?n.value=r:Object.assign(n,{key:r,sep:[]});return}default:yield*this.pop(),yield*this.pop(r)}if((a.type==="document"||a.type==="block-map"||a.type==="block-seq")&&(r.type==="block-map"||r.type==="block-seq")){let n=r.items[r.items.length-1];n&&!n.sep&&!n.value&&n.start.length>0&&is(n.start)===-1&&(r.indent===0||n.start.every(i=>i.type!=="comment"||i.indent<r.indent))&&(a.type==="document"?a.end=n.start:a.items.push({start:n.start}),r.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let e={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&e.start.push(this.sourceToken),this.stack.push(e);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(e){if(e.value)return yield*this.lineEnd(e);switch(this.type){case"doc-start":{is(e.start)!==-1?(yield*this.pop(),yield*this.step()):e.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":e.start.push(this.sourceToken);return}let r=this.startBlockValue(e);r?this.stack.push(r):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(e){if(this.type==="map-value-ind"){let r=$a(this.peek(2)),a=Wt(r),n;e.end?(n=e.end,n.push(this.sourceToken),delete e.end):n=[this.sourceToken];let i={type:"block-map",offset:e.offset,indent:e.indent,items:[{start:a,key:e,sep:n}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(e)}*blockScalar(e){switch(this.type){case"space":case"comment":case"newline":e.props.push(this.sourceToken);return;case"scalar":if(e.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let r=this.source.indexOf(`
`)+1;for(;r!==0;)this.onNewLine(this.offset+r),r=this.source.indexOf(`
`,r)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(e){let r=e.items[e.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,r.value){let a="end"in r.value?r.value.end:void 0;(Array.isArray(a)?a[a.length-1]:void 0)?.type==="comment"?a?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else r.sep?r.sep.push(this.sourceToken):r.start.push(this.sourceToken);return;case"space":case"comment":if(r.value)e.items.push({start:[this.sourceToken]});else if(r.sep)r.sep.push(this.sourceToken);else{if(this.atIndentedComment(r.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){Array.prototype.push.apply(n,r.start),n.push(this.sourceToken),e.items.pop();return}}r.start.push(this.sourceToken)}return}if(this.indent>=e.indent){let a=!this.onKeyLine&&this.indent===e.indent,n=a&&(r.sep||r.explicitKey)&&this.type!=="seq-item-ind",i=[];if(n&&r.sep&&!r.value){let o=[];for(let s=0;s<r.sep.length;++s){let l=r.sep[s];switch(l.type){case"newline":o.push(s);break;case"space":break;case"comment":l.indent>e.indent&&(o.length=0);break;default:o.length=0}}o.length>=2&&(i=r.sep.splice(o[1]))}switch(this.type){case"anchor":case"tag":n||r.value?(i.push(this.sourceToken),e.items.push({start:i}),this.onKeyLine=!0):r.sep?r.sep.push(this.sourceToken):r.start.push(this.sourceToken);return;case"explicit-key-ind":!r.sep&&!r.explicitKey?(r.start.push(this.sourceToken),r.explicitKey=!0):n||r.value?(i.push(this.sourceToken),e.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(r.explicitKey)if(r.sep)if(r.value)e.items.push({start:[],key:null,sep:[this.sourceToken]});else if(St(r.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(ss(r.key)&&!St(r.sep,"newline")){let o=Wt(r.start),s=r.key,l=r.sep;l.push(this.sourceToken),delete r.key,delete r.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:s,sep:l}]})}else i.length>0?r.sep=r.sep.concat(i,this.sourceToken):r.sep.push(this.sourceToken);else if(St(r.start,"newline"))Object.assign(r,{key:null,sep:[this.sourceToken]});else{let o=Wt(r.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]})}else r.sep?r.value||n?e.items.push({start:i,key:null,sep:[this.sourceToken]}):St(r.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):r.sep.push(this.sourceToken):Object.assign(r,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let o=this.flowScalar(this.type);n||r.value?(e.items.push({start:i,key:o,sep:[]}),this.onKeyLine=!0):r.sep?this.stack.push(o):(Object.assign(r,{key:o,sep:[]}),this.onKeyLine=!0);return}default:{let o=this.startBlockValue(e);if(o){a&&o.type!=="block-seq"&&e.items.push({start:i}),this.stack.push(o);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(e){let r=e.items[e.items.length-1];switch(this.type){case"newline":if(r.value){let a="end"in r.value?r.value.end:void 0;(Array.isArray(a)?a[a.length-1]:void 0)?.type==="comment"?a?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else r.start.push(this.sourceToken);return;case"space":case"comment":if(r.value)e.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(r.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){Array.prototype.push.apply(n,r.start),n.push(this.sourceToken),e.items.pop();return}}r.start.push(this.sourceToken)}return;case"anchor":case"tag":if(r.value||this.indent<=e.indent)break;r.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==e.indent)break;r.value||St(r.start,"seq-item-ind")?e.items.push({start:[this.sourceToken]}):r.start.push(this.sourceToken);return}if(this.indent>e.indent){let a=this.startBlockValue(e);if(a){this.stack.push(a);return}}yield*this.pop(),yield*this.step()}*flowCollection(e){let r=e.items[e.items.length-1];if(this.type==="flow-error-end"){let a;do yield*this.pop(),a=this.peek(1);while(a&&a.type==="flow-collection")}else if(e.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!r||r.sep?e.items.push({start:[this.sourceToken]}):r.start.push(this.sourceToken);return;case"map-value-ind":!r||r.value?e.items.push({start:[],key:null,sep:[this.sourceToken]}):r.sep?r.sep.push(this.sourceToken):Object.assign(r,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!r||r.value?e.items.push({start:[this.sourceToken]}):r.sep?r.sep.push(this.sourceToken):r.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let n=this.flowScalar(this.type);!r||r.value?e.items.push({start:[],key:n,sep:[]}):r.sep?this.stack.push(n):Object.assign(r,{key:n,sep:[]});return}case"flow-map-end":case"flow-seq-end":e.end.push(this.sourceToken);return}let a=this.startBlockValue(e);a?this.stack.push(a):(yield*this.pop(),yield*this.step())}else{let a=this.peek(2);if(a.type==="block-map"&&(this.type==="map-value-ind"&&a.indent===e.indent||this.type==="newline"&&!a.items[a.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&a.type!=="flow-collection"){let n=$a(a),i=Wt(n);os(e);let o=e.end.splice(1,e.end.length);o.push(this.sourceToken);let s={type:"block-map",offset:e.offset,indent:e.indent,items:[{start:i,key:e,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=s}else yield*this.lineEnd(e)}}flowScalar(e){if(this.onNewLine){let r=this.source.indexOf(`
`)+1;for(;r!==0;)this.onNewLine(this.offset+r),r=this.source.indexOf(`
`,r)+1}return{type:e,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(e){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let r=$a(e),a=Wt(r);return a.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:a,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let r=$a(e),a=Wt(r);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:a,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(e,r){return this.type!=="comment"||this.indent<=r?!1:e.every(a=>a.type==="newline"||a.type==="space")}*documentEnd(e){this.type!=="doc-mode"&&(e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(e){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Qd(t){let e=t.prettyErrors!==!1;return{lineCounter:t.lineCounter||e&&new kt||null,prettyErrors:e}}function Fn(t,e={}){let{lineCounter:r,prettyErrors:a}=Qd(e),n=new kr(r?.addNewLine),i=new wr(e),o=Array.from(i.compose(n.parse(t)));if(a&&r)for(let s of o)s.errors.forEach(zn(t,r)),s.warnings.forEach(zn(t,r));return o.length>0?o:Object.assign([],{empty:!0},i.streamInfo())}function I(t){return String(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Bn="file://",Ta=()=>Bn;var ds=t=>t.startsWith(Bn+"/");function Kn(t){return Bn+t.split("/").map(encodeURIComponent).join("/")}var ec=new Set(["docx","xlsx","pptx","docm","xlsm","odt","ods","odp","pages","numbers","key"]),tc=new Set([...ec,"xls","doc","ppt","rtf"]),rc=new Set([...tc,"zip","jar","war","apk","aab","ipa","crx","xpi","whl","vsix","nupkg","epub","tar","tgz","tbz","txz","gz","bz2","xz","pkg","xar","7z","rar","iso","deb","rpm","cpio"]),La=new Set(["md","mdx","markdown"]);var Fx=new Set(["yaml","yml","sql","csv","tsv","xml",...rc]);var ac=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1});function cs(t,e=new Date){let r=new Date(typeof t=="string"?Date.parse(t):t);if(isNaN(r.getTime()))return"";let a=ac.format(r),n=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()).getTime(),i=Math.round((n(e)-n(r))/864e5);return i===0?`Today ${a}`:i===1?`Yesterday ${a}`:i>1&&i<7?`${nc.format(r)} ${a}`:r.getFullYear()===e.getFullYear()?`${ls.format(r)} ${a}`:`${ls.format(r)} ${r.getFullYear()}`}var nc=new Intl.DateTimeFormat("en-US",{weekday:"short"}),ls=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}),fs=t=>/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/.test(t.trim()),Bx={short:new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}),full:new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",year:"numeric"})};var Sr=(t,e=14)=>`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,L=t=>Sr(t),hs='<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/><path d="M20 3v4M22 5h-4"/>',za='<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',ms='<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',ps=ms+'<path d="M12 7v5l4 2"/>',gs='<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',ue={appearance:L('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),moon:L('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'),preview:L('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>'),files:L(gs),exclusions:L('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M9 12h6"/>'),notes:L('<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>'),tab:L('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M12 13v5M9.5 15.5h5"/>'),phone:L('<rect width="12" height="20" x="6" y="2" rx="2.5"/><path d="M11 18h2"/>'),terminal:L('<path d="m7 11 2-2-2-2M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2"/>'),power:L('<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'),data:L('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>'),ai:L(hs),keyboard:L('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>'),reset:L(ms),history:L(ps),add:L('<path d="M5 12h14M12 5v14"/>'),export:L('<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>'),import:L('<path d="M12 3v12M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/>'),warm:L('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),unload:L('<path d="M2 12h20M12 2v20m-8.5-15L20.5 17M20.5 7 3.5 17M9 4l3 2 3-2M9 20l3-2 3 2"/>'),close:L('<path d="M18 6 6 18M6 6l12 12"/>'),more:L('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),fmtBold:L('<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>'),fmtItalic:L('<path d="M19 4h-9M14 20H5M15 4 9 20"/>'),bug:L('<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>'),chevronDown:L('<path d="m6 9 6 6 6-6"/>'),train:L('<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l2-4M15 21l-2-4"/><path d="M9 14h.01M15 14h.01"/>'),areas:L('<circle cx="8.5" cy="9" r="5.5"/><circle cx="16" cy="15" r="5"/>'),fmtCode:L('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),fmtStrike:L('<path d="M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"/>'),fmtHeading:L('<path d="M6 12h12M6 20V4M18 20V4"/>'),fmtQuote:L('<path d="M17 6H3M21 12H8M21 18H8M3 12v6"/>'),fmtOlist:L('<path d="M10 12h11M10 18h11M10 6h11M4 10h2M4 6h1v4M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>'),list:L('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),task:L('<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>'),docTabs:L('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 3v6M15 3v6"/>'),table:L('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/>'),image:L('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>'),refresh:L('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),versions:L(ps),external:L('<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),pin:L('<path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>'),star:L('<path d="M11.53 2.3a.53.53 0 0 1 .95 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.02a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .29-.9l5.17-.76a2.12 2.12 0 0 0 1.6-1.16z"/>'),tag:L('<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor"/>'),palette:L('<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/><circle cx="13.5" cy="6.5" r="1" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor"/>'),zoomIn:L('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>'),zoomOut:L('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M8 11h6"/>'),actualSize:L('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m7.5 9 1.5-1v8M15 9l1.5-1v8M12 10.5v.01M12 14.5v.01"/>'),rotate:L('<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'),flip:L('<path d="m3 7 5 5-5 5zM21 7l-5 5 5 5zM12 2v2M12 8v2M12 14v2M12 20v2"/>'),fit:L('<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'),size:L('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),rename:L('<path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"/><path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"/><path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"/><path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"/><path d="M9 6v12"/>'),edit:L('<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>'),trash:L('<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>'),prev:L('<path d="m15 18-6-6 6-6"/>'),next:L('<path d="m9 18 6-6-6-6"/>'),folderOpen:L('<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>'),copy:L(za),copyPath:L(za+'<path d="m13 18 5-5"/>'),copyName:L(za+'<path d="M12 12.5h6M15 12.5V18"/>'),attach:L('<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'),opinion:L('<path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><path d="M8 2v2M16 2v2"/>'),quote:L('<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>'),check:L('<path d="M20 6 9 17l-5-5"/>'),eye:L('<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>'),mic:L('<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>'),play:L('<path d="M6 3.5v17l14-8.5z"/>'),stop:L('<rect width="14" height="14" x="5" y="5" rx="2"/>'),lock:L('<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),clock:L('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),send:L('<path d="M12 19V5M5 12l7-7 7 7"/>'),plane:L('<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.63l-19 6.5a.5.5 0 0 0-.02.93l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>'),file:L('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>'),split:L('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>'),pickText:L('<path d="M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M21 19a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1M14 3h1M14 21h1M3 9v1M21 9v1M3 14v1M21 14v1M7 8h8M7 12h10M7 16h6"/>'),comment:L('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),contents:L('<path d="M15 12H3M17 18H3M21 6H3"/>'),info:L('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),circle:L('<circle cx="12" cy="12" r="9"/>'),disk:L('<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M6 16h.01M10 16h.01"/>'),dashboard:L('<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>'),archive:L('<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>'),expand:L('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),circleDashed:L('<path d="M10.1 2.18a9.93 9.93 0 0 1 3.8 0M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7M21.82 10.1a9.93 9.93 0 0 1 0 3.8M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69M13.9 21.82a9.94 9.94 0 0 1-3.8 0M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7M2.18 13.9a9.93 9.93 0 0 1 0-3.8M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69"/>'),circleCheck:L('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),at:L('<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>'),stack:L('<path d="m12.83 2.18 8.58 3.9a1 1 0 0 1 0 1.83l-8.58 3.9a2 2 0 0 1-1.66 0L2.6 7.91a1 1 0 0 1 0-1.83l8.58-3.9a2 2 0 0 1 1.66 0z"/><path d="m22 12.5-9.17 4.16a2 2 0 0 1-1.66 0L2 12.5"/>'),link:L('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),bot:L('<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>'),copyImage:L(za)},us={home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',docs:gs,recent:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',ask:hs,desk:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',down:'<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',pics:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',apps:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',root:'<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM6 16h.01M10 16h.01"/>',scrnsh:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="m8 12 3 3 5-6"/>',bm:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',tabset:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65M22 12.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'};var Wx=Sr('<path d="m3 16 4 4 4-4M7 20V4M11 4h10M11 8h7M11 12h4"/>',14),Ux=Sr('<path d="M10 20a1 1 0 0 0 .55.9l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .52-1.34L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.74 1.67l7.22 7.99A2 2 0 0 1 10 14z"/>',14),ic={1:[[.5,.5]],3:[[.25,.25],[.5,.5],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]},oc=([t,e])=>`M${t-.1} ${e}a.1 .1 0 1 0 .2 0a.1 .1 0 1 0 -.2 0z`,Wn=(t,e,r)=>`<path transform="matrix(${e})" opacity="${r}" fill-rule="evenodd" d="M.16 .04H.84Q.96 .04 .96 .16V.84Q.96 .96 .84 .96H.16Q.04 .96 .04 .84V.16Q.04 .04 .16 .04z${ic[t].map(oc).join("")}"/>`,Vx=`<svg class="fe-die" viewBox="0 0 48 48" aria-hidden="true">${Wn(5,"17 9.5 -17 9.5 24 5",.95)+Wn(3,"17 9.5 0 19 7 14.5",.6)+Wn(1,"17 -9.5 0 19 24 24",.78)}</svg>`;var vs={plan:["map","blue","What will be done, in what order"],spec:["clipboard","blue","What a thing must do"],architecture:["layers","purple","How a system is put together"],design:["palette","pink","How a thing should look or work"],decision:["scale","orange","A choice and why"],proposal:["bulb","yellow","An idea put forward"],brief:["target","teal","The ask, handed to someone"],report:["chart","teal","What was done or found, for a reader"],review:["eye","purple","A look over someone's work"],audit:["shield","red","A check against rules or risks"],findings:["search","orange","What a search or check turned up"],research:["telescope","blue","What outside sources say"],checkpoint:["flag","green","Where a session stopped, to pick up again"],handoff:["handoff","green","Finished work passed back"],notes:["pen","yellow","Loose notes"],log:["clock","teal","What happened, in order"],todo:["list","orange","Things to do"],feedback:["chat","orange","Bugs and wishes"],bug:["bug","red","A fault and its cause"],guide:["book","green","How to do something"],readme:["home","blue","The front page of a project"],reference:["link","blue","Facts to look up"],release:["rocket","purple","What changed in a version"],status:["pulse","green","Where things stand"],test:["test","teal","What to check, and the results"],data:["db","teal","Numbers and tables"],prompt:["sparkle","purple","Words for a model"],agent:["bot","purple","Rules or a role for an agent"],meeting:["people","pink","A call or a meeting"],directions:["compass","blue","Where a project is going"]};var Un=["red","orange","yellow","green","teal","blue","purple","pink"];var Vn="bfb-saved-v1",Gn="bfb-tags-v1";var Yn="bfb-saved-dirty-v1";var bs="bfb-saved-premigration-v1",xs="bfb-tags-premigration-v1";var Er={red:"#e5484d",orange:"#e2701c",yellow:"#c99a06",green:"#2f9e5b",teal:"#12938c",blue:"#3b78e7",purple:"#8457d8",pink:"#d6479a"},lc={"#ff6b6b":"red","#f05133":"red","#f85149":"red","#f783ac":"pink","#f778ba":"pink","#da77f2":"pink","#d97757":"orange","#ffa94d":"orange","#f0883e":"orange","#a1887f":"orange","#e8b923":"yellow","#d29922":"yellow","#94d82d":"green","#40c057":"green","#3fb950":"green","#38d9a9":"teal","#3bc9db":"teal","#39c5cf":"teal","#4dabf7":"blue","#4a9eff":"blue","#58a6ff":"blue","#748ffc":"purple","#b197fc":"purple","#a371f7":"purple"};for(let[t,e]of Object.entries(Er))lc[e]=t;var cc=["blue","green","yellow","pink","purple","orange","teal","red"].map(t=>Er[t]);var ys="bfb-kv-migrated",fc="bfb-strip-v2:",Et=new Map,Jn=new Map,mt=new Map,Ut=null,pc=[];function ks(t){pc.push(t),!Ut&&typeof window<"u"&&window.addEventListener("storage",e=>{e.key&&hc(e.key)&&t(e.key)})}var hc=t=>t.startsWith("bfb-")&&!t.startsWith(fc)&&t!==ys;function Vt(t){if(!Ut)try{return localStorage.getItem(t)}catch{return null}return Et.get(t)??null}function Mr(t,e){if(!Ut){try{localStorage.setItem(t,e)}catch{}return}Et.get(t)===e&&!mt.has(t)||(Et.set(t,e),mt.delete(t),Ms(),Ss(t,e))}function Ss(t,e){Jn.set(t,[...Jn.get(t)??[],e]);let r=()=>{Jn.delete(t),(Et.get(t)===e||t===ys)&&mt.set(t,e)};try{$s(Ut.set({[t]:e}).catch(r))}catch{r()}}function Es(t){let e=()=>{Et.has(t)||mt.set(t,null)};try{$s(Ut.remove(t).catch(e))}catch{e()}}function Ms(){let t=[...mt];mt.clear();for(let[e,r]of t)r===null?Es(e):Ss(e,r)}var ws=new Set;function $s(t){ws.add(t),t.finally(()=>ws.delete(t))}function Ts(t){if(!Ut){try{localStorage.removeItem(t)}catch{}return}!Et.has(t)&&!mt.has(t)||(Et.delete(t),mt.delete(t),Ms(),Es(t))}var Gt="random",mc=(t=new Date)=>Math.floor((t.getTime()-t.getTimezoneOffset()*6e4)/864e5),Ls=(t,e)=>e?Ls(e,t%e):t;function zs(t,e,r=mc()){for(;Ls(e,t.length)!==1;)e++;return t[r*e%t.length]}var uc="bfb-view",Cs="bfb-theme",vc="bfb-palette",Os=["slate","pine","rose","copper","teal","violet","sand","ink","ocean","forest","ember","nord","mocha","solar","grove","velvet","coral","neon","matcha","plum"],bc="bfb-sky",xc="bfb-glow",wc="bfb-motion",yc="bfb-density",kc="bfb-show-hidden";var Xn="bfb-settings-v1";var As={showSidebar:!0,dateFormat:"short",terminalApp:"ghostty",terminalCmd:"",excludedFileExtensions:["pdf","html","htm"]};var Sc=new WeakMap,Ec=t=>Object.fromEntries(Object.entries(t).map(([e,r])=>[e,JSON.stringify(r)]));function Mc(){try{return{...As,...JSON.parse(Vt(Xn)??"{}")}}catch{return{...As}}}var $c=new Set;function Ns(){let t=Mc();return Sc.set(t,Ec(t)),$c.add(new WeakRef(t)),t}var Tc=null;var Aa=(t,e,r)=>{let a=t.get();return a===Gt?zs(e,r):a},Ps=()=>Aa(Cc,Os,7),qs=()=>Aa(Oc,cn.filter(t=>t!==Vr.sky),3),Is=()=>Aa(Nc,fn.filter(t=>t!==Vr.glow),5),Ds=()=>Aa(Pc,dn.map(t=>t[0]).filter(t=>t!==Vr.motion),2);function Lc(t){try{return sessionStorage.getItem(t)}catch{return null}}function zc(t,e){try{sessionStorage.setItem(t,e)}catch{}}function $r(t,e,r,a="profile"){let n=a==="tab";return{get:()=>e(n?Lc(t):Vt(t)),set:i=>{let o=r(i);n?zc(t,o):Mr(t,o)},onChange:i=>{n||ks(o=>{o===t&&i()})}}}var st=(t,e="",r)=>$r(t,a=>a??e,a=>a,r),gt=(t,e,r)=>$r(t,a=>e.includes(a??"")?a:r,a=>a),js=(t,e,r="1",a="0")=>$r(t,n=>n===r?!0:n===a?!1:e,n=>n?r:a);function Yt(t,e,r=()=>!0,a){let n=()=>JSON.parse(JSON.stringify(e));return $r(t,i=>{if(i===null)return n();try{let o=JSON.parse(i);return r(o)?o:n()}catch{return n()}},i=>JSON.stringify(i),a)}var Ac=(t,e,r=Number.isFinite)=>$r(t,a=>{let n=parseInt(a??"");return r(n)?n:e},a=>String(a)),Tw=Yt("bfb-cm-pictures",[],Array.isArray,"tab"),Lw=Yt("bfb-fan-v1",{},t=>!!t&&typeof t=="object"),zw=st(uc,"details"),Cc=gt(vc,[Gt,...Os],"slate"),Oc=gt(bc,[Gt,...cn],"aurora"),Nc=gt(xc,[Gt,...fn],"palette"),Pc=gt(wc,[Gt,...dn.map(t=>t[0])],"drift"),Aw={sky:st("bfb-sky-last","aurora"),glow:st("bfb-glow-last","northern"),motion:st("bfb-motion-last","drift")},Cw=Ac(yc,3,t=>t>=1&&t<=5);var Ow=js(kc,!1,"true","false"),Nw=js("bfb-dirs-first-v1",!1);var qc=["bfb-dialog-tab:","bfb-dp-","bfb-lead:","bfb-scroll:","bfb-page-scroll-v1","bfb-goto-last-v1","bfb-lens-v1","bfb-comments-filter-v1","bfb-ask-quote-v1","bfb-feedback-draft-v1","bfb-reset-undo-v1","bfb-doc-icons-v1",Yn,bs,xs],Ic=t=>qc.some(e=>t===e||(e.endsWith(":")||e.endsWith("-"))&&t.startsWith(e));var _s=["notesRoot","feedbackFile","editableFolders"],Pw=[..._s,"openWithCmds","openWith","fileMenu","terminalApp","terminalCmd","excludedFileExtensions"];var Dc=t=>typeof t=="string"?t:JSON.stringify(t),jc=(t,e)=>{try{return JSON.stringify(JSON.parse(t))===JSON.stringify(JSON.parse(e))}catch{return!1}};function _c(t){let e={},r=t;try{e=JSON.parse(Vt(Xn)??"{}"),typeof t=="string"&&(r=JSON.parse(t))}catch{return t}if(!r||typeof r!="object"||!e)return t;let a={...r};for(let n of _s){let i=e[n];(Array.isArray(i)?i.length:i)&&(a[n]=i)}return a}function Rs(t){let e={changed:[],added:[],same:0,skipped:0,writes:{}};for(let[r,a]of Object.entries(t)){if(!r.startsWith("bfb-")||Ic(r)){e.skipped++;continue}let n=Dc(r===Xn?_c(a):a),i=Vt(r);if(i===null)e.added.push(r);else if(i===n||jc(i,n)){e.same++;continue}else e.changed.push(r);e.writes[r]=n}return e}var Rc="bfb-reset-undo-v1";function Hc(t,e){let r={};for(let n of Object.keys(e))r[n]=Vt(n);let a=Object.keys(e).length;return Mr(Rc,JSON.stringify({at:Date.now(),label:t,count:a,before:r})),Fc(e),a}function Fc(t){for(let[e,r]of Object.entries(t))r===null?Ts(e):Mr(e,r);(Vn in t||Gn in t)&&(Mr(Yn,"1"),Tc?.())}function Hs(t){return Hc("Imported",t.writes)}var Ca=null;function Qn(t){if(!Ca){Ca=new Uint32Array(256);for(let r=0;r<256;r++){let a=r;for(let n=0;n<8;n++)a=a&1?3988292384^a>>>1:a>>>1;Ca[r]=a>>>0}}let e=4294967295;for(let r=0;r<t.length;r++)e=Ca[(e^t[r])&255]^e>>>8;return(e^4294967295)>>>0}function Tr(t,e){if(!/^---\r?\n/.test(t))return"";let r=t.search(/\r?\n---[ \t]*(\r?\n|$)/);if(r<0)return"";let a=new RegExp(`^${e}:[ \\t]*(.*)$`,"m").exec(t.slice(0,r));return a?a[1].trim().replace(/^(["'])(.*)\1$/,"$2"):""}var Bs=vs,Fs=t=>Un.includes(t);var Kc=Yt("bfb-doc-icons-v1",{},t=>!!t&&typeof t=="object"),Wc=null;Kc.onChange(()=>{Wc=null});function Ks(t){let e=Tr(t,"bfb-icon").toLowerCase(),r=Tr(t,"bfb-color").toLowerCase(),a=Fs(r)?r:e&&Fs(Tr(t,"color"))?Tr(t,"color"):"";return e||a?{icon:e,color:a}:null}var Zn='<svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';var Ws=t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)),Us=t=>t.map(e=>e/255).map(e=>e<=.03928?e/12.92:((e+.055)/1.055)**2.4).reduce((e,r,a)=>e+r*[.2126,.7152,.0722][a],0),m0=Us(Ws("#fafbfe")),g0=Us(Ws("#1b222c"));var Vs={image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3-3a2 2 0 0 0-3 0L6 21"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',test:'<path d="M9 2v6L4 18a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3L15 8V2M8 2h8M7 14h10"/>',box:'<path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9"/>',db:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',terminal:'<path d="m4 17 6-6-6-6M12 19h8"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',bug:'<rect width="8" height="14" x="8" y="6" rx="4"/><path d="M19 7l-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',video:'<rect width="14" height="12" x="2" y="6" rx="2"/><path d="m22 8-6 4 6 4z"/>',chart:'<path d="M3 3v18h18M7 16v-4M12 16V8M17 16v-7"/>',shield:'<path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',branch:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="8" r="3"/><path d="M6 9v6M18 11a6 6 0 0 1-6 6H9"/>',bot:'<rect width="16" height="12" x="4" y="8" rx="2"/><path d="M12 8V4H8M2 14h2M20 14h2M15 13v2M9 13v2"/>',sparkle:'<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',clipboard:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h6"/>',layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',palette:'<path d="M12 2a10 10 0 1 0 0 20c1.7 0 2-1.5 1.3-2.5-1-1.5 0-3.5 2-3.500H18a4 4 0 0 0 4-4c0-5.5-4.5-10-10-10z"/><path d="M8 8h.01M14 6.500h.01M17.5 10.500h.01M6.5 13h.01"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',bulb:'<path d="M9 18h6M10 22h4M15 14c.2-1 .7-1.7 1.5-2.500A5 5 0 0 0 18 8 6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',telescope:'<path d="m3 13 12-7 3 6-12 5zM15 6l3-2 3 7-3 1M9 16l-2 6M11 15l4 7M3 13l1.5 4"/>',flag:'<path d="M4 22V4c4-3 8 3 16 0v11c-8 3-12-3-16 0"/>',handoff:'<path d="M3 8h14M13 4l4 4-4 4M21 16H7M11 12l-4 4 4 4"/>',pen:'<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.500zM15 5l4 4"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',list:'<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',home:'<path d="m3 10 9-8 9 8v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/>',rocket:'<path d="M12 15 9 12c1-5 4-10 12-10 0 8-5 11-10 13zM9 12H4l3-5h5M12 15v5l5-3v-5M4 17c-1 1-1 4-1 4s3 0 4-1"/>',pulse:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',people:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.200a4 4 0 0 1 0 7.600M22 21v-2a4 4 0 0 0-3-3.9"/>',compass:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',wrench:'<path d="M14.5 6.500a4 4 0 0 1 5-5l-2.5 2.5 1 2 2 1 2.5-2.500a4 4 0 0 1-5 5L8 19a2.5 2.5 0 0 1-3.5-3.500z"/>',calendar:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>',money:'<path d="M12 2v20M17 6H9.500a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',cup:'<path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.500a3 3 0 0 1 0 6H17M8 2v2M12 2v2"/>',plane:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>'};var Uc=t=>{let e=Bs[t.icon];return[e?.[0]??(Vs[t.icon]?t.icon:""),t.color||(e?.[1]??"")]};var Vc=Er;function Gs(t){let[e,r]=Uc(t);return e?"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${Vc[r]??"#6e7681"}"/><g transform="translate(5 5) scale(.917)" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${Vs[e]}</g></svg>`):""}var u0={...Object.fromEntries(Object.entries(us).map(([t,e])=>[t,Sr(e)])),drag:'<svg width="10" height="14" viewBox="0 0 10 14"><circle cx="3" cy="3" r="1.2" fill="currentColor"/><circle cx="3" cy="7" r="1.2" fill="currentColor"/><circle cx="3" cy="11" r="1.2" fill="currentColor"/><circle cx="7" cy="3" r="1.2" fill="currentColor"/><circle cx="7" cy="7" r="1.2" fill="currentColor"/><circle cx="7" cy="11" r="1.2" fill="currentColor"/></svg>'};var Oa='<span class="fe-col-rz rz" data-axis="x" title="Drag to resize \xB7 double-click to reset"></span>';var Gc=t=>t instanceof Error?t.message:typeof t=="string"?t:t?.message??"",Lr=t=>Gc(t);var Yc=new Set(["sh","bash","zsh","fish","js","mjs","cjs","ts","tsx","jsx","py","rb","go","rs","java","kt","swift","c","cpp","h","cs","php","css","scss","less","html","htm","xml","svg","vue","svelte","yaml","yml","toml","ini","conf","env","sql",...La,"txt","log","rst","lock","gitignore","csv","diff","patch","dockerfile","containerfile","makefile","jsonc","graphql","gql","proto","ipynb"]),Qs=new Set(["tsv","csv"]);var ke={codeChars:2e6,tableRows:5e3,jsonlLines:2e3,treeNodes:2e4};function ti(t){return t.trim()?Jc(t)?'<div class="notice fe-ql-note">Binary file, no text to show.</div>':"":'<div class="notice fe-ql-note">Empty file.</div>'}function Jc(t){let e=t.slice(0,1e3);if(e.includes("\0"))return!0;let r=0;for(let a of e){let n=a.charCodeAt(0);(n<9||n>13&&n<32||n===65533)&&r++}return e.length>0&&r/e.length>.1}var U=t=>t.split(" ");function Xc(t){let e=new Map;for(let a of t.kw)e.set(a,"tok-kw");let r=t.kwCats;if(r){for(let a of r.ctrl??[])e.set(a,"tok-kw-ctrl");for(let a of r.type??[])e.set(a,"tok-type");for(let a of r.builtin??[])e.set(a,"tok-builtin");for(let a of r.lit??[])e.set(a,"tok-lit")}return e}var Qc="if then elif else fi for while until do done case esac in function select local export readonly declare unset return exit break continue shift eval exec source alias trap set echo printf read cd test true false",Ys="const let var function return if else for while do switch case break continue new class extends super this typeof instanceof in of import export from default async await yield try catch finally throw delete void null undefined true false interface type enum implements private public protected readonly static namespace declare as is keyof never unknown any string number boolean object symbol",Zc="def class return if elif else for while break continue pass import from as with lambda try except finally raise yield global nonlocal assert del in is not and or None True False async await match self",ef="select from where insert into update delete join left right inner outer full cross on using group by order having limit offset create table drop alter add column index view as and or not null primary key foreign references distinct union all values set default check constraint unique case when then else end exists between like ilike in is with returning interval asc desc cascade if replace begin commit rollback grant",tf="func package import return if else for range switch case break continue defer go chan select map struct interface type var const nil true false make new len cap append",rf="fn let mut pub use mod struct enum impl trait return if else for while loop match break continue ref self Self crate super move async await dyn where unsafe true false Some None Ok Err",af="query mutation subscription fragment on type interface union enum input scalar directive schema implements extend true false null",nf="syntax package import message enum service rpc returns option repeated optional required oneof map reserved public weak true false",Js={ctrl:U("return if else for while do switch case break continue new throw try catch finally yield await delete in of"),type:U("interface type enum implements string number boolean object symbol any unknown never void keyof readonly as is namespace"),builtin:U("this super console"),lit:U("true false null undefined")},of={ctrl:U("return if elif else for while break continue pass raise yield try except finally with assert del in is not and or match async await"),builtin:U("self print len range"),lit:U("None True False")},sf={ctrl:U("return if else for range switch case break continue defer go select"),type:U("chan map struct interface type"),builtin:U("make new len cap append"),lit:U("nil true false")},lf={ctrl:U("return if else for while loop match break continue move async await unsafe where"),type:U("struct enum impl trait mod dyn"),lit:U("true false Some None Ok Err self Self")},df={ctrl:U("select from where insert into update delete join on group by order having limit union with returning case when then else end"),type:U("table view index text varchar char int integer bigint smallint serial bigserial boolean bool numeric decimal real float double precision date time timestamp timestamptz interval json jsonb uuid bytea"),builtin:U("count sum avg min max coalesce now array_agg jsonb_build_object"),lit:U("null true false")},Zs={shell:{line:["#"],strings:['"',"'"],vars:!0,kw:Qc.split(" "),kwCats:{ctrl:U("if then elif else fi for while until do done case esac return exit break continue"),builtin:U("echo printf read cd test eval exec source"),lit:U("true false")}},js:{line:["//"],block:["/*","*/"],strings:['"',"'","`"],tickML:!0,deco:!0,regexLiterals:!0,namedTypes:!0,kw:Ys.split(" "),kwCats:Js},py:{line:["#"],strings:[],deco:!0,kw:Zc.split(" "),kwCats:of,strRules:['[rbfuRBFU]{0,2}"""[\\s\\S]*?"""',"[rbfuRBFU]{0,2}'''[\\s\\S]*?'''",'[rbfuRBFU]{0,2}"(?:\\\\.|[^"\\\\\\n])*"',"[rbfuRBFU]{0,2}'(?:\\\\.|[^'\\\\\\n])*'"]},go:{line:["//"],block:["/*","*/"],strings:['"',"`"],tickML:!0,namedTypes:!0,kw:tf.split(" "),kwCats:sf},rs:{line:["//"],block:["/*","*/"],strings:[],namedTypes:!0,kw:rf.split(" "),kwCats:lf,strRules:['r#+"[\\s\\S]*?"#+','r"[^"\\n]*"','b?"(?:\\\\.|[^"\\\\\\n])*"']},sql:{line:["--"],block:["/*","*/"],strings:["'",'"'],caseless:!0,kw:ef.split(" "),kwCats:df,special:[{kind:"var",pattern:"(?<!:):[A-Za-z_]\\w*|\\$\\d+"}]},json:{strings:['"'],kw:[],kwCats:{lit:U("true false null")},special:[{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},http:{line:["#"],strings:['"'],kw:U("GET POST PUT PATCH DELETE HEAD OPTIONS HTTP"),kwCats:{lit:U("true false null")},special:[{kind:"key",pattern:"^[A-Za-z][\\w-]*(?=:[ \\t])"},{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},md:{strings:[],kw:[],prose:!0,special:[{kind:"cmt",pattern:"<!--[\\s\\S]*?(?:-->|$)"},{kind:"meta",pattern:"^[ \\t]*(?:```|~~~)[^\\n]*"},{kind:"section",pattern:"^#{1,6}[ \\t][^\\n]*"},{kind:"cmt",pattern:"^>[^\\n]*"},{kind:"tag",pattern:"^[ \\t]*(?:[-*+]|\\d+[.)])(?=[ \\t])"},{kind:"str",pattern:"`[^`\\n]+`"},{kind:"key",pattern:"!?\\[[^\\]\\n]*\\]\\([^)\\n]*\\)"},{kind:"deco",pattern:"\\*\\*[^*\\n]+\\*\\*|__[^_\\n]+__"},{kind:"meta",pattern:"^[ \\t]*\\|?(?:[ \\t]*:?-{3,}:?[ \\t]*\\|)+[^\\n]*"}]},cfg:{line:["#",";"],strings:['"',"'"],vars:!0,kw:[]},cstyle:{line:["//"],block:["/*","*/"],strings:['"',"'"],deco:!0,namedTypes:!0,kw:Ys.split(" "),kwCats:Js},css:{block:["/*","*/"],strings:['"',"'"],deco:!0,kw:[],kwCats:{lit:U("none auto inherit initial unset transparent important")},special:[{kind:"tag",pattern:"(?<=^[ \\t]*)(?![@/*])[^\\s{};:][^{};\\n]*(?=[ \\t]*\\{)|(?<=^[ \\t]*):[^{};\\n]*(?=[ \\t]*\\{)"},{kind:"key",pattern:"(?<=^[ \\t]*|[{;][ \\t]*)-{0,2}[A-Za-z][\\w-]*(?=[ \\t]*:)"},{kind:"num",pattern:"#[0-9a-fA-F]{3,8}\\b|-?(?:\\d*\\.)?\\d+(?:px|em|rem|vh|vw|vmin|vmax|ch|ex|fr|deg|ms|s|%)?(?![\\w-])"}]},jsonc:{line:["//"],block:["/*","*/"],strings:['"'],kw:[],kwCats:{lit:U("true false null")}},graphql:{line:["#"],strings:['"'],kw:U(af),kwCats:{ctrl:U("query mutation subscription fragment on"),type:U("type interface union enum input scalar"),lit:U("true false null")}},proto:{line:["//"],block:["/*","*/"],strings:['"'],kw:U(nf),namedTypes:!0,kwCats:{ctrl:U("import rpc returns"),type:U("message enum service oneof map"),lit:U("true false")}},html:{block:["<!--","-->"],strings:[],kw:[],special:[{kind:"tag",pattern:"<\\/?[A-Za-z][^>]*>"}]},yaml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:U("true false null yes no True False Null")},special:[{kind:"meta",pattern:"^(?:---|\\.\\.\\.)[ \\t]*$"},{kind:"key",pattern:"(?<=^[ \\t]*(?:-[ \\t]+)?)[A-Za-z_][\\w.-]*(?=[ \\t]*:(?:[ \\t]|$))"},{kind:"deco",pattern:"(?<=[:\\s-][ \\t]*)[&*][A-Za-z_][\\w-]*"},{kind:"str",pattern:`(?<=:[ \\t]+|^[ \\t]*-[ \\t]+)(?!['"#&*|>\\[{]|(?:true|false|null|yes|no|True|False|Null|~|[-+]?\\d[\\d_.]*)[ \\t]*(?:#|$))[^\\n#]*[^\\s#]`}]},toml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:U("true false")},special:[{kind:"section",pattern:"^\\[[^\\]\\n]+\\]"},{kind:"key",pattern:"^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*=)"}]},diff:{strings:[],kw:[],special:[{kind:"meta",pattern:"^(?:@@|diff |index |\\+\\+\\+ |--- )[^\\n]*"},{kind:"add",pattern:"^\\+[^\\n]*"},{kind:"del",pattern:"^-[^\\n]*"}]},dockerfile:{line:["#"],strings:['"',"'"],vars:!0,kw:U("FROM RUN CMD COPY ADD WORKDIR ENV ARG EXPOSE USER ENTRYPOINT VOLUME LABEL HEALTHCHECK SHELL STOPSIGNAL ONBUILD")},makefile:{line:["#"],strings:['"',"'"],vars:!0,kw:U("include define endef ifeq ifneq ifdef ifndef else endif export override private"),special:[{kind:"key",pattern:"^[A-Za-z0-9_./%-]+(?=[ \\t]*:)"}]},plain:{strings:[],kw:[]}},cf={ctrl:U("if then else elif elsif elseif fi end endif for foreach while until do done loop repeat break continue return yield try catch except finally raise throw rescue ensure case switch when match with async await begin goto in is not and or where"),type:U("function func fn fun def define defun defn defmodule defmacro proc sub procedure method lambda let var val const local global mut static public private protected internal export import include require use using module package namespace from as class struct enum interface trait impl type typedef record union object extends implements new inline extern pub"),lit:U("true false nil null none undefined True False None NULL TRUE FALSE self this super")},ff=[["//",/^\s*\/\//],["#",/^\s*#(?:\s|#|!|$)/],["--",/^\s*--(?:\s|$)/],[";",/^\s*;/],["%",/^\s*%/],["!",/^\s*!\s/],["'",/^\s*'\s/],['"',/^\s*"\s[^"]*$/]];function pf(t){let e=t.slice(0,6e4),r=e.split(`
`).filter(h=>h.trim());if(/^\s*<[?!A-Za-z]/.test(e)&&/<\/[A-Za-z]/.test(e))return Zs.html;let a=ff.map(([h,m])=>({mark:h,n:r.filter(f=>m.test(f)).length})).filter(h=>h.n).sort((h,m)=>m.n-h.n),n=a.length?[a[0].mark]:[],i=[["/*","*/"],["{-","-}"],["(*","*)"],["<!--","-->"]].find(([h,m])=>e.includes(h)&&e.includes(m)),o=r.filter(h=>h.includes("'")),s=o.filter(h=>h.split("'").length%2===1).length,l=['"',...o.length&&s/o.length>.8?["'"]:[]].filter(h=>!n.includes(h)),c=r.filter(h=>/^\s*[\w.-]+\s*[:=](?![:=])/.test(h)).length>r.length*.4;return{line:n,block:i,strings:l,vars:/\$\{?\w/.test(e),deco:!0,namedTypes:!0,kw:[],kwCats:cf,special:[...n.includes("#")?[]:[{kind:"meta",pattern:"^[ \\t]*#[A-Za-z]\\w*"}],...c?[{kind:"key",pattern:"^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*[:=](?![:=]))"}]:[],{kind:"section",pattern:"^\\[[^\\]\\n]+\\][ \\t]*$"}]}}var el={sh:"shell",bash:"shell",zsh:"shell",fish:"shell",js:"js",mjs:"js",cjs:"js",ts:"js",tsx:"js",jsx:"js",mts:"js",cts:"js",vue:"js",svelte:"js",py:"py",pyi:"py",rb:"py",go:"go",rs:"rs",java:"cstyle",kt:"cstyle",swift:"cstyle",c:"cstyle",cpp:"cstyle",h:"cstyle",cs:"cstyle",php:"cstyle",css:"css",scss:"css",less:"css",ini:"cfg",conf:"cfg",env:"cfg",gitignore:"cfg",sql:"sql",diff:"diff",patch:"diff",dockerfile:"dockerfile",containerfile:"dockerfile",makefile:"makefile",jsonc:"jsonc",graphql:"graphql",gql:"graphql",proto:"proto",html:"html",htm:"html",xml:"html",yaml:"yaml",yml:"yaml",toml:"toml",json:"json",json5:"json",geojson:"json",http:"http",md:"md",mdx:"md",markdown:"md"},hf={javascript:"js",typescript:"ts",node:"js",python:"py",python3:"py",py3:"py",ruby:"rb",shell:"sh",shellscript:"sh",console:"sh",terminal:"sh",ps:"sh",golang:"go",rust:"rs",kotlin:"kt",csharp:"cs","c++":"cpp","c#":"cs",objc:"c",postgres:"sql",postgresql:"sql",psql:"sql",mysql:"sql",sqlite:"sql",plpgsql:"sql",https:"http",rest:"http",svg:"xml",docker:"dockerfile",make:"makefile",dotenv:"env",properties:"ini",cfg:"ini",patch:"diff"};function Jt(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var Xs=t=>`\\$\\{(?:[^{}\`]|${t}|\\{(?:[^{}\`]|${t})*\\})*\\}`,mf="`(?:\\\\[\\s\\S]|[^`\\\\])*`",gf=`(?:\\\\[\\s\\S]|${Xs("`(?:\\\\[\\s\\S]|"+Xs(mf)+"|[^`\\\\])*`")}|[^\`\\\\])*(?:\`|$)`;function uf(t){let e=[];if(t.block&&e.push({kind:"cmt",pattern:`${Jt(t.block[0])}[\\s\\S]*?(?:${Jt(t.block[1])}|(?![\\s\\S]))`}),t.line?.length){let r=t.line.map(Jt).join("|");e.push({kind:"cmt",pattern:`(?:${r})[^\\n]*`})}t.regexLiterals&&e.push({kind:"regex",pattern:String.raw`(?:(?<=^)|(?<=[=(,:;!&|?{}\n][ \t]{0,16})|(?<==>[ \t]{0,16})|(?<=\breturn[ \t]{1,16}))/(?![/*])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n\[])+/[dgimsuvy]*`}),e.push(...t.special??[]);for(let r of t.strRules??[])e.push({kind:"str",pattern:r});for(let r of t.strings??[]){let a=r==="`"&&t.tickML?gf:`(?:\\\\.|[^${Jt(r)}\\\\\\n])*(?:${Jt(r)}|\\n|$)`;e.push({kind:"str",pattern:`${Jt(r)}${a}`})}return t.vars&&e.push({kind:"var",pattern:"\\$\\{[^}\\n]*\\}?|\\$[\\w@#?!*-]+"}),t.deco&&e.push({kind:"deco",pattern:"@[A-Za-z_][\\w.]*"}),t.prose||e.push({kind:"num",pattern:"\\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\\d[\\d_]*(?:\\.\\d[\\d_]*)?(?:[eE][+-]?\\d+)?)\\b"}),e.push({kind:"word",pattern:"[A-Za-z_$][\\w$]*"}),e}function vf(t){let e=[],r=t.map((a,n)=>(e[n]=a.kind,`(?<g${n}>${a.pattern})`));return{re:new RegExp(r.join("|"),"gm"),kinds:e}}var bf={cmt:"tok-cmt",str:"tok-str",var:"tok-var",num:"tok-num",deco:"tok-deco",regex:"tok-regex",tag:"tok-type",key:"tok-key",section:"tok-section",add:"tok-add",del:"tok-del",meta:"tok-cmt"};function Xt(t,e){let r=e.toLowerCase(),a=el[hf[r]??r]??"plain",n=Zs[a];if(a==="plain")return I(t);if(a==="html"){let i=/(<(style|script)\b[^>]*>)([\s\S]*?)(<\/\2\s*>)/gi;if(i.test(t)){i.lastIndex=0;let o="",s=0;for(let l of t.matchAll(i))o+=zr(t.slice(s,l.index)+l[1],n),o+=Xt(l[3],l[2].toLowerCase()==="style"?"css":"js"),o+=zr(l[4],n),s=l.index+l[0].length;return o+zr(t.slice(s),n)}}return zr(t,n)}function zr(t,e){let r=Xc(e),{re:a,kinds:n}=vf(uf(e)),i="",o=0,s;for(;(s=a.exec(t))!==null;){i+=I(t.slice(o,s.index)),o=s.index+s[0].length;let l=s.groups??{},c;for(let m=0;m<n.length;m++)if(l[`g${m}`]!==void 0){c=n[m];break}let h=I(s[0]);if(c==="word"){let m=t.slice(Math.max(0,s.index-32),s.index),f=/\b(?:function|def|func|fn)\s+$/.test(m),v=/^\s*\(/.test(t.slice(o,o+12)),k=e.namedTypes&&/^[A-Z]/.test(s[0])&&/(?:\bnew|\bextends|\bimplements|[:<,])\s*$/.test(m),b=r.get(e.caseless?s[0].toLowerCase():s[0])??(f||v?"tok-fn":k?"tok-type":void 0);i+=b?`<span class="${b}">${h}</span>`:h}else c?i+=`<span class="${bf[c]}">${h}</span>`:i+=h;s[0].length===0&&a.lastIndex++}return i+=I(t.slice(o)),i}var ei=200;function Je(t,e){let r="";t.length>ke.codeChars&&(t=t.slice(0,ke.codeChars),r=`<div class="notice fe-ql-note">Showing first ${ke.codeChars.toLocaleString()} characters. Open the raw file for the rest.</div>`);let a=!e||Yc.has(e)||e in el,n=Ar(a?Xt(t,e):zr(t,pf(t))),i=String(n.length).length+1,o=[];for(let s=0;s<n.length;s+=ei){let l=n.slice(s,s+ei).map((c,h)=>`<div class="fe-cl"><span class="fe-cl-n">${s+h+1}</span><span class="fe-cl-t">${c||" "}</span></div>`).join("");o.push(`<div class="fe-cl-blk" style="--n:${Math.min(ei,n.length-s)}">${l}</div>`)}return`${r}<div class="fe-code-wrap" style="--gut:${i}ch"><div class="fe-code">${o.join("")}</div></div>`}function Ar(t){let e=[],r=[],a="",n=/<span[^>]*>|<\/span>|\n|[^<\n]+|</g;for(let i of t.match(n)??[])i===`
`?(e.push(a+"</span>".repeat(r.length)),a=r.join("")):i.startsWith("<span")?(r.push(i),a+=i):(i==="</span>"&&r.pop(),a+=i);return e.push(a),e}function xf(t,e){let r=[],a=[],n="",i=!1;for(let o=0;o<t.length;o++){let s=t[o];i?s==='"'?t[o+1]==='"'?(n+='"',o++):i=!1:n+=s:s==='"'&&n===""?i=!0:s===e?(a.push(n),n=""):s===`
`||s==="\r"?(s==="\r"&&t[o+1]===`
`&&o++,a.push(n),n="",r.push(a),a=[]):n+=s}return(n!==""||a.length)&&(a.push(n),r.push(a)),r.length&&r[r.length-1].every(o=>o==="")&&r.pop(),r}function wf(t){let e=new Set;if(t.length<2)return e;let r=t[0].length;for(let a=0;a<r;a++){let n=0,i=0;for(let o=1;o<Math.min(t.length,200);o++){let s=(t[o][a]??"").trim();s&&(n++,/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(s.replace(/,/g,""))&&i++)}n>0&&i/n>.8&&e.add(a)}return e}function tl(t,e){let r=xf(t,e==="tsv"?"	":",");return r.length?{head:r[0],rows:r.slice(1),num:wf(r)}:null}function rl(t,e,r,a){let n="",i=e;i.length>ke.tableRows&&(i=i.slice(0,ke.tableRows),n=`<div class="notice fe-ql-note">Showing first ${ke.tableRows.toLocaleString()} of ${e.length.toLocaleString()} rows.</div>`);let o=i.reduce((h,m)=>Math.max(h,m.length),t.length),s=Array.from({length:o},(h,m)=>t[m]??`(${m+1})`),l=s.map((h,m)=>{let f=a?.col===m?a.dir==="asc"?" \u2191":" \u2193":"";return`<th data-col="${m}" class="${r.has(m)?"num":""}${a?.col===m?" sorted":""}" title="Click to sort">${I(h)}${f}${Oa}</th>`}).join(""),c=i.map(h=>`<tr>${s.map((m,f)=>`<td class="${r.has(f)?"num":""}"${/\n./.test(h[f]??"")?" data-lines":""}>${I(h[f]??"")}</td>`).join("")}</tr>`).join("");return`${n}<table class="fe-ql-table fe-rz"><thead><tr>${l}</tr></thead><tbody>${c}</tbody></table>`}function yf(t){if(t===null)return'<span class="tok-lit">null</span>';switch(typeof t){case"string":{let e=t.length>500?t.slice(0,500)+"\u2026":t;return`<span class="tok-str">"${I(e)}"</span>`}case"number":return`<span class="tok-num">${t}</span>`;case"boolean":return`<span class="tok-lit">${t}</span>`;default:return I(String(t))}}function Na(t,e,r,a){if(a.n--<=0)return'<div class="fe-jt-row">\u2026</div>';let n=t!==null?`<span class="fe-jt-key">${I(t)}</span><span class="fe-jt-colon">: </span>`:"";if(e!==null&&typeof e=="object"){let i=Array.isArray(e),o=i?e.map((c,h)=>[String(h),c]):Object.entries(e),s=i?`[${o.length}]`:`{${o.length}}`;return o.length?`<details class="fe-jt"${r<2?" open":""}><summary>${Zn}${n}<span class="fe-jt-badge">${s}</span></summary><div class="fe-jt-kids">${o.map(([c,h])=>Na(c,h,r+1,a)).join("")}</div></details>`:`<div class="fe-jt-row">${n}<span class="fe-jt-badge">${i?"[]":"{}"}</span></div>`}return`<div class="fe-jt-row">${n}${yf(e)}</div>`}function ri(t){let e;try{e=JSON.parse(t)}catch(r){return`<div class="notice fe-ql-note">Not strict JSON, shown as text: ${I(Lr(r))}</div>${Je(t,"jsonc")}`}return`<div class="fe-jt-root">${Na(null,e,0,{n:ke.treeNodes})}</div>`}function al(t){return`<div class="fe-jt-root">${Na(null,t,0,{n:ke.treeNodes})}</div>`}function nl(t){let e=t.split(`
`).map((i,o)=>({l:i,n:o+1})).filter(i=>i.l.trim()!==""),r="",a=e;e.length>ke.jsonlLines&&(a=e.slice(0,ke.jsonlLines),r=`<div class="notice fe-ql-note">Showing first ${ke.jsonlLines.toLocaleString()} of ${e.length.toLocaleString()} lines.</div>`);let n=a.map(({l:i,n:o})=>{try{let s=JSON.parse(i),l=JSON.stringify(s),c=l.length>140?l.slice(0,140)+"\u2026":l;return`<details class="fe-jl-line"><summary>${Zn}<span class="fe-jl-n">${o}</span><span class="fe-jl-prev">${I(c)}</span></summary><div class="fe-jt-kids">${Na(null,s,1,{n:2e3})}</div></details>`}catch{return`<div class="fe-jl-line bad"><span class="fe-jl-n">${o}</span><span class="fe-jl-err">not JSON</span><span class="fe-jl-prev">${I(i.slice(0,200))}</span></div>`}}).join("");return`${r}<div class="fe-jl-root">${n}</div>`}var il=`<button type="button" class="btn fe-blk-x" data-icon data-size="sm" title="Save as a picture (SVG or PNG)" aria-label="Save as a picture">${ue.image}</button>`;function kf(t){let e=Ar(t);return e.map((r,a)=>`<span class="fe-md-l">${r}${a<e.length-1?`
`:""}</span>`).join("")}function ai(t){return/^\s*(javascript|data|vbscript):/i.test(t)}var Sf=t=>/^data:image\/(png|jpeg|gif|webp);base64,[a-z0-9+/=]+$/i.test(t);function sl(t){let e=t.replace(/:\d+(?::\d+)?$/,"");return Kn(e)}var Xe="";function ll(t){Xe=t.replace(/\/$/,"")}var dl=t=>!!Xe&&(t===Xe||t.startsWith(Xe+"/")),cl=t=>ds(t)?dl(decodeURIComponent(t.slice(Ta().length))):/^https?:/i.test(t);function Mt(t,e){if(dl(e))return sl(e);if(!t||/^[a-z][a-z0-9+.-]*:/i.test(e)||e.startsWith("//")||e.startsWith("#"))return e;try{return new URL(e,t).href}catch{return e}}var fl=new Set(["div","span","p","br","hr","img","a","strong","em","b","i","u","s","code","pre","center","sub","sup","details","summary","kbd","picture","source","h1","h2","h3","h4","h5","h6","ul","ol","li","table","thead","tbody","tr","th","td","blockquote"]),Ef=new Set(["src","href","alt","title","width","height","align","colspan","rowspan","start"]),Mf=new Set(["open","reversed"]),pl=new Set(["br","hr","img","source"]);function hl(t,e=""){let r=new DOMParser().parseFromString(t,"text/html"),a=n=>{if(n.nodeType===Node.TEXT_NODE)return I(n.textContent??"");if(n.nodeType!==Node.ELEMENT_NODE)return"";let i=n,o=i.tagName.toLowerCase(),s=Array.from(i.childNodes).map(a).join("");if(!fl.has(o))return s;let l="";for(let c of Array.from(i.attributes)){if(Mf.has(c.name)){l+=` ${c.name}`;continue}if(!Ef.has(c.name))continue;let h=c.value;if(c.name==="src"||c.name==="href"){if(ai(h))continue;h=Mt(e,h)}l+=` ${c.name}="${I(h)}"`}return o==="a"&&cl(Mt(e,i.getAttribute("href")??""))&&(l+=' target="_blank" rel="noopener"'),pl.has(o)?`<${o}${l}>`:`<${o}${l}>${s}</${o}>`};return Array.from(r.body.childNodes).map(a).join("")}function Or(t,e="",r={}){let a=[],n="",i=0;for(let s=0;s<t.length;s++){if(t[s]==="`"){let b=s;for(;t[b]==="`";)b++;let u=b-s;i?i===u&&(i=0):i=u,n+=t.slice(s,b),s=b-1;continue}let l=t.startsWith("<!--",s)&&!i&&r.html!==!1?t.indexOf("-->",s+4):-1;if(l>0){s=l+2;continue}if(t[s]!=="<"||i||r.html===!1||!/^<\/?[a-z][\w-]*\b/i.test(t.slice(s))){n+=t[s];continue}let c=s+1,h="";for(;c<t.length;c++)if(h)t[c]===h&&(h="");else if(t[c]==='"'||t[c]==="'")h=t[c];else if(t[c]===">")break;if(c===t.length){n+=t[s];continue}let m=t.slice(s,c+1),f=m.match(/^<\/?([a-z][\w-]*)/i)[1].toLowerCase();if(!fl.has(f)){n+=m,s=c;continue}let v=hl(m.startsWith("</")?`<${f}></${f}>`:`${m}${pl.has(f)?"":`</${f}>`}`,e),k=m.startsWith("</")?`</${f}>`:v.slice(0,v.indexOf(">")+1);a.push(k),n+=`\uE000${a.length-1}\uE001`,s=c}let o=I(n);return o=o.replace(/`([^`]+)`/g,"<code>$1</code>"),o=o.replace(/!\[([^\]]*)\]\(([^)\s]+?)\)/g,(s,l,c)=>ai(c)&&!Sf(c)?l:`<img src="${Mt(e,c)}" alt="${l}" loading="lazy">`),o=o.replace(/\[([^\]]+)\]\(([^)\s]+?)\)/g,(s,l,c)=>{if(ai(c))return l;let h=Mt(e,c);return`<a href="${h}"${cl(h)?' target="_blank" rel="noopener"':""}>${l}</a>`}),o=o.replace(/&lt;((?:https?|file):\/\/[^\s<>]+?)&gt;/gi,"$1"),o=o.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),o=o.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,"$1<em>$2</em>"),o=o.split(/(<code>[\s\S]*?<\/code>|<[^>]+>|\b(?:https?|file):\/\/\S+)/).map((s,l)=>l%2?s:s.replace(/(^|[^\w])__([^_\s][^_]*?)__(?!\w)/g,"$1<strong>$2</strong>").replace(/(^|[^\w])_([^_\s][^_]*?)_(?!\w)/g,"$1<em>$2</em>")).join(""),o=o.replace(/~~([^~]+)~~/g,"<del>$1</del>"),o.replace(/\uE000(\d+)\uE001/g,(s,l)=>a[Number(l)])}var Pa=/\b(?:https?|file):\/\/[^\s<>"'`]+/gi;function $f(t){let e=t.replace(/[.,;:!?*_]+$/,"");for(let[r,a]of[["(",")"],["[","]"]])for(;e.endsWith(a)&&e.split(r).length<e.split(a).length;)e=e.slice(0,-1).replace(/[.,;:!?*_]+$/,"");return e}function Tf(t){let e=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),r=[];for(;e.nextNode();)r.push(e.currentNode);for(let a of r){if(a.parentElement?.closest("a, pre, svg, style, script"))continue;let n=a.textContent||"";if(Pa.lastIndex=0,!Pa.test(n))continue;Pa.lastIndex=0;let i=document.createDocumentFragment(),o=0;for(let s of n.matchAll(Pa)){let l=$f(s[0]),c=s.index??0;i.append(n.slice(o,c));let h=document.createElement("a");h.href=l,h.target="_blank",h.rel="noopener",h.textContent=l,i.append(h),o=c+l.length}i.append(n.slice(o)),a.parentNode?.replaceChild(i,a)}}function Lf(t){if(!(Xe&&t.includes(Xe))&&!/(?:https?|file):\/\//i.test(t))return t;let e=document.createElement("template");e.innerHTML=t,Tf(e.content);let r=document.createTreeWalker(e.content,NodeFilter.SHOW_TEXT),a=[];for(;r.nextNode();)a.push(r.currentNode);for(let n of a){if(n.parentElement?.closest("a, pre, svg, style, script"))continue;let i=n.textContent||"",o=document.createDocumentFragment(),s=0;for(;s<i.length;){let l=Xe?i.indexOf(Xe,s):-1;if(l<0)break;let c=i[l+Xe.length];if(l&&/[\w/:]/.test(i[l-1])||c&&c!=="/"&&!/\s|[),.;!?]/.test(c)){o.append(i.slice(s,l+1)),s=l+1;continue}let h=l+Xe.length,m=0,f=l?i[l-1]:"",v=f==='"'||f==="'"?f:f==="<"?">":"",k=n.parentElement?.tagName==="CODE"||!!v;for(;h<i.length;){let w=i[h];if(v&&w===v||!k&&/[\n\r<>"']/.test(w)||!k&&w===")"&&m===0||!k&&w==="]")break;if(w==="("&&m++,w===")"&&m--,!k&&/\s/.test(w)){let S=i.slice(l,h),$=/\/|\.[a-zA-Z0-9_-]{1,15}(?=:\d+|\s|$|[),;!?])/.test(i.slice(h+1,h+100));if(/\/$/.test(S)||/(?:\.[a-zA-Z0-9_-]{1,15}|:\d+(?::\d+)?)[.,;!?]*$/.test(S)||!$)break}h++}let b=i.slice(l,h);k||(b=b.replace(/[.,;!?]+$/,"")),o.append(i.slice(s,l));let u=document.createElement("a");u.href=sl(b),u.target="_blank",u.rel="noopener",u.textContent=b,o.append(u),s=l+b.length}s&&(o.append(i.slice(s)),n.parentNode?.replaceChild(o,n))}return e.innerHTML}function zf(t,e){let r=t.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,"").replace(/\s/g,"-")||"section",a=e.get(r)??0;return e.set(r,a+1),a&&(r+="-"+a),r}var Af={NOTE:"Note",TIP:"Tip",IMPORTANT:"Important",WARNING:"Warning",CAUTION:"Caution"},Cr=/^(\s*)([-*+]|\d{1,9}[.)])(?:\s+(.*)|\s*)$/;function Cf(t){let e=[],r=a=>a.trim().replace(/^(["'])(.*)\1$/,"$2");for(let a of t){let n=/^([\w.-]+)\s*:\s*(.*)$/.exec(a),i=/^\s+-\s+(.*)$/.exec(a),o=e[e.length-1];if(n){let s=n[2].trim(),l=/^\[(.*)\]$/.exec(s);e.push(l?{key:n[1],value:"",items:l[1].split(",").map(r).filter(Boolean)}:{key:n[1],value:r(s)})}else i&&o?(o.items??=[]).push(r(i[1])):/^\s+\S/.test(a)&&o&&!o.items&&(o.value=(/^[|>][-+]?$/.test(o.value)?"":o.value+" ")+a.trim())}return e}var Of=/^(~\/|\.{1,2}\/|\/)?[\w@.-]+(\/[\w@.-]+)*\/?$/,ml=t=>Of.test(t)&&!/^\d/.test(t)&&(t.includes("/")||/\.[a-z][\w]{0,5}$/i.test(t));function ol(t,e){return fs(t)?`<time datetime="${I(t.trim())}">${I(cs(t.trim()))}</time>`:ml(t)?`<span class="fe-fm-path" data-fm-path="${I(t)}">${I(t)}</span>`:Or(t,e)}function Qt(t,e="",r=!1,a=!1){let n=t.replace(/\r\n/g,`
`).split(`
`),i=[],o=[],s=new Map,l=new Map,c=n.map((w,S)=>S+1);if(!r){let w=!1,S=[];n=n.filter(($,E)=>{/^ {0,3}(`{3,}|~{3,})/.test($)&&(w=!w);let M=!w&&$.match(/^\[\^([^\]\s]+)\]:\s*(.*)$/);return M?(l.set(M[1],M[2]),!1):(S.push(E+1),!0)}),c=S}let h=!r&&!a,m=(w,S)=>{if(!h)return;let $=c[w]??w+1,E=c[Math.max(w,f-1)]??f;for(let M=S;M<i.length;M++)/^<[^>]* data-sl=/.test(i[M])||(i[M]=i[M].replace(/^(<[a-z][a-z0-9]*\b[^>]*?)>/,`$1 data-sl="${$}-${E}">`))},f=0;if(!r&&n[0]==="---"){let w=n.slice(1,60).findIndex(S=>S==="---");if(w>=0){let S=Cf(n.slice(1,w+1));S.length&&i.push(`<dl class="fe-md-fm" data-fm-base="${I(e)}">${S.map($=>`<dt>${I($.key)}</dt><dd>${$.items?`<span class="fe-fm-items">${$.items.map(E=>ml(E)?`<span class="fe-fm-item">${ol(E,e)}</span>`:`<span class="fe-fm-item chip" data-size="sm" data-tone="quiet"><span>${I(E)}</span></span>`).join("")}</span>`:ol($.value,e)}</dd>`).join("")}</dl>`),f=w+2}}let v=0,k=0,b=()=>{if(!o.length)return;let w=o.map((S,$)=>$<o.length-1&&/( {2,}|\\)$/.test(S)?S.replace(/( {2,}|\\)$/,"")+"\uE002":S.trim()).join(" ");i.push(`<p${h?` data-sl="${c[v]}-${c[k]}"`:""}>${Or(w,e).replace(/\uE002 ?/g,"<br>")}</p>`),o=[]};for(;f<n.length;){let w=n[f],S=f,$=i.length,E=w.match(/^( {0,3})(`{3,}|~{3,})([^\r\n]*)$/);if(E){b();let j=[];f++;let T=E[2][0],B=E[2].length,C=E[1].length,Q=new RegExp(`^ {0,3}${T==="`"?"`":"~"}{${B},}\\s*$`);for(;f<n.length&&!Q.test(n[f]);)j.push(n[f++].replace(new RegExp(`^ {0,${C}}`),""));f<n.length&&f++;let O=j.join(`
`),J=E[3].trim().split(/\s+/)[0]||"";J.toLowerCase()==="mermaid"?i.push(`<div class="fe-md-mermaid"><div class="fe-md-mermaid-view"></div><pre class="fe-md-mermaid-source" hidden>${I(O)}</pre></div>`):i.push(`<div class="fe-md-code"><div class="bar fe-md-code-bar" data-inset><span class="fe-md-lang">${I(J||"text")}</span><span class="fe-md-code-acts">${il}<button type="button" class="btn fe-md-copy" data-icon data-size="sm" title="Copy this block" aria-label="Copy this block">${ue.copy}</button></span></div><pre class="fe-md-pre fe-md-lines">${kf(Xt(O,J||"md"))}</pre></div>`),m(S,$);continue}let M=w.match(/^(#{1,6})\s+(.*)$/);if(M){b();let j=M[1].length,T=zf(M[2].replace(/[*_`]/g,""),s);i.push(`<h${j} id="${I(T)}">${Or(M[2],e)}<a class="fe-md-anchor" href="#${I(T)}" title="Link to this heading"></a></h${j}>`),f++,m(S,$);continue}if(/^\s*<[a-zA-Z!/]/.test(w)){b();let j=[],T=/^\s*<!--/.test(w)?n.findIndex((C,Q)=>Q>=f&&(Q>f?C:C.slice(C.indexOf("<!--")+4)).includes("-->")):-1;if(T>=0)for(;f<=T;)j.push(n[f++]);else for(;f<n.length&&!/^\s*$/.test(n[f]);)j.push(n[f++]);let B=hl(j.join(`
`),e);B.trim()&&i.push(`<div class="fe-md-html">${B}</div>`),m(S,$);continue}if(o.length===0&&/^\s*(?:\*{3,}|-{3,}|_{3,})\s*$/.test(w)){b(),i.push("<hr>"),f++,m(S,$);continue}if(/^\s*>/.test(w)){b();let j=[];for(;f<n.length&&/^\s*>/.test(n[f]);)j.push(n[f++].replace(/^\s*>\s?/,""));let T=j[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i);if(T){let B=T[1].toUpperCase();i.push(`<div class="fe-md-alert fe-md-alert-${B.toLowerCase()}"><p class="fe-md-alert-title">${Af[B]}</p>${Qt(j.slice(1).join(`
`),e,!0)}</div>`)}else i.push(`<blockquote>${Qt(j.join(`
`),e,!1,!0)}</blockquote>`);m(S,$);continue}let A=w.match(Cr);if(A&&(A[3]!==void 0||o.length===0)){b();let j=A[1].length,T=/\d/.test(A[2]),B=[],C=!1;for(;f<n.length;){let O=n[f].match(Cr);if(!O||O[1].length!==j||/\d/.test(O[2])!==T)break;let J=O[1].length+O[2].length+1,V=[O[3]??""];for(f++;f<n.length;){let $e=n[f];if(/^\s*$/.test($e)){let tr=n.slice(f+1).find(_r=>!/^\s*$/.test(_r));if(tr!==void 0&&tr.match(/^\s*/)[0].length>=J){V.push(""),f++,C=!0;continue}break}let er=$e.match(/^\s*/)[0].length;if(er>=J||er>j&&Cr.test($e)){V.push($e.slice(Math.min(er,J))),f++;continue}if(!Cr.test($e)&&V[V.length-1]!==""&&!/^\s*(#|>|```|~~~|\|)/.test($e)){V.push($e.trim()),f++;continue}break}let ee=V[0].match(/^\[( |x|X)\]\s+(.*)$/);ee&&(V[0]=ee[2]);let oe=Qt(V.join(`
`),e,!0),Re=oe.match(/^<p>([\s\S]*?)<\/p>(\n?[\s\S]*)$/);Re&&!C&&(oe=Re[1]+Re[2]),B.push(ee?`<li class="fe-task"><input type="checkbox" disabled${ee[1]===" "?"":" checked"}> ${oe}</li>`:`<li>${oe}</li>`),f<n.length&&/^\s*$/.test(n[f])&&n[f+1]?.match(Cr)?.[1].length===j&&(f++,C=!0)}let Q=T?parseInt(A[2],10):1;i.push(T?`<ol${Q!==1?` start="${Q}"`:""}>${B.join("")}</ol>`:`<ul>${B.join("")}</ul>`),m(S,$);continue}if(w.includes("|")&&f+1<n.length&&/^\s*\|?[\s:|-]+\|[\s:|-]*\s*$/.test(n[f+1])){b();let j=C=>{let Q=[],O="",J=0;for(let V=0;V<C.length;V++){if(C[V]==="\\"&&C[V+1]==="|"){O+="|",V++;continue}if(C[V]==="`"){let ee=V;for(;C[ee]==="`";)ee++;let oe=ee-V;J?J===oe&&(J=0):J=oe,O+=C.slice(V,ee),V=ee-1;continue}if(C[V]==="|"&&!J){Q.push(O),O="";continue}O+=C[V]}return Q.push(O),/^\s*\|/.test(C)&&Q.shift(),/\|\s*$/.test(C)&&!/\\\|\s*$/.test(C)&&Q.pop(),Q.map(V=>Or(V.trim(),e))},T=j(w);f+=2;let B=[];for(;f<n.length&&n[f].includes("|");)B.push(j(n[f++]));i.push(`<div class="fe-md-tablewrap">${il}<table class="fe-md-table fe-rz"><thead><tr>${T.map(C=>`<th>${C}${Oa}</th>`).join("")}</tr></thead><tbody>${B.map(C=>`<tr>${Array.from({length:T.length},(Q,O)=>`<td>${C[O]??""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`),m(S,$);continue}if(/^\s*$/.test(w)){b(),f++;continue}o.length||(v=f),k=f,o.push(w.replace(/^\s+/,"")),f++}if(b(),r)return i.join(`
`);let u=i.join(`
`);if(l.size){let w=[];u=u.replace(/\[\^([^\]\s]+)\]/g,($,E)=>{if(!l.has(E))return $;w.includes(E)||w.push(E);let M=w.indexOf(E)+1;return`<sup class="fe-md-fnref"><a href="#fn-${I(E)}" id="fnref-${I(E)}">${M}</a></sup>`});let S=[...w,...[...l.keys()].filter($=>!w.includes($))];u+=`<section class="fe-md-footnotes"><ol>${S.map($=>`<li id="fn-${I($)}">${Or(l.get($),e)} <a href="#fnref-${I($)}" class="fe-md-fnback" title="Back to the text">\u21A9</a></li>`).join("")}</ol></section>`}return Lf(`<div class="fe-md"${e&&!a?` data-md-base="${I(e)}"`:""}>${u}</div>`)}var qa=t=>Array.isArray(t)?t.join(""):t??"";function Ia(t,e){let r=Math.max(2,...(t.match(/`{3,}/g)??[]).map(n=>n.length)),a="`".repeat(r+1);return`${a}${e}
${t.replace(/\n$/,"")}
${a}`}function Nf(t){if(t.ename)return Ia(`${t.ename}: ${t.evalue??""}`,"text");for(let r of["image/png","image/jpeg"]){let a=qa(t.data?.[r]).replace(/\s/g,"");if(a)return`![Output](data:${r};base64,${a})`}if(t.data?.["text/markdown"])return qa(t.data["text/markdown"]);let e=qa(t.text??t.data?.["text/plain"]);return e.trim()?Ia(e.length>2e4?e.slice(0,2e4)+`
\u2026`:e,"text"):""}function gl(t){let e=JSON.parse(t);if(!Array.isArray(e.cells))throw new Error("it has no cells");let r=e.metadata?.language_info?.name??e.metadata?.kernelspec?.language??"python";return e.cells.flatMap(a=>{let n=qa(a.source);return a.cell_type!=="code"?[a.cell_type==="raw"?Ia(n,"text"):n]:[n.trim()?Ia(n,r):"",...(a.outputs??[]).map(Nf)]}).filter(Boolean).join(`

`)}var Pf=4e6;function ul(t,e){let r=t.split(`
`),a=e.split(`
`),n=0;for(;n<r.length&&n<a.length&&r[n]===a[n];)n++;let i=0;for(;i<r.length-n&&i<a.length-n&&r[r.length-1-i]===a[a.length-1-i];)i++;let o=r.slice(n,r.length-i),s=a.slice(n,a.length-i),l=[];for(let f=0;f<n;f++)l.push({kind:"same",text:r[f]});let c=0,h=0,m=(f,v)=>l.push({kind:f,text:v});if(o.length*s.length>Pf){for(;c<o.length;c++)m("gone",o[c]);for(;h<s.length;h++)m("new",s[h])}else{let f=s.length+1,v=new Uint32Array((o.length+1)*f);for(let k=o.length-1;k>=0;k--)for(let b=s.length-1;b>=0;b--)v[k*f+b]=o[k]===s[b]?v[(k+1)*f+b+1]+1:Math.max(v[(k+1)*f+b],v[k*f+b+1]);for(;c<o.length&&h<s.length;)o[c]===s[h]?(m("same",s[h]),c++,h++):v[(c+1)*f+h]>=v[c*f+h+1]?(m("gone",o[c]),c++):(m("new",s[h]),h++);for(;c<o.length;c++)m("gone",o[c]);for(;h<s.length;h++)m("new",s[h])}for(let f=0;f<i;f++)l.push({kind:"same",text:r[r.length-i+f]});return l}var qf=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/,If=/^@@ (?![-+]\d)(.+?) @@ ?(.*)$/,Nr=/\[-([\s\S]*?)-\]|\{\+([\s\S]*?)\+\}/g,Df=/^(?:Users|home|private|tmp|var|etc|opt|usr|Volumes|Library)\//;function _e(t){let e=t.replace(/\t.*$/,"").trim();return e.startsWith('"')&&e.endsWith('"')&&(e=jf(e.slice(1,-1))),e==="/dev/null"?"":(/^[abciwo]\//.test(e)&&(e=e.slice(2)),Df.test(e)?"/"+e:e)}function jf(t){let e=[],r=new TextEncoder;for(let a=0;a<t.length;a++){if(t[a]!=="\\"){e.push(...r.encode(t[a]));continue}let n=/^[0-3][0-7]{2}/.exec(t.slice(a+1));if(n){e.push(parseInt(n[0],8)),a+=3;continue}a++,e.push(...r.encode({n:`
`,t:"	"}[t[a]]??t[a]??""))}return new TextDecoder().decode(new Uint8Array(e))}function _f(t){let e=/^("(?:\\.|[^"\\])*"|\S+) ("(?:\\.|[^"\\])*"|\S+)$/.exec(t);if(e)return[_e(e[1]),_e(e[2])];for(let a=t.indexOf(" ");a>0;a=t.indexOf(" ",a+1)){let n=_e(t.slice(0,a)),i=_e(t.slice(a+1));if(n===i)return[n,i]}let r=t.indexOf(" b/");return r>0?[_e(t.slice(0,r)),_e(t.slice(r+1))]:[_e(t),_e(t)]}function Da(t){let e=t.replace(/\r\n/g,`
`).split(`
`);e[e.length-1]===""&&e.pop();let r=[],a=[],n=null,i=[],o=(s,l)=>(n={from:s,to:l,state:"changed",hunks:[],plus:0,minus:0,notes:[],lead:i.join(`
`).trim()},i=[],r.push(n),n);for(let s=0;s<e.length;s++){let l=e[s],c=/^diff --git (.+)$/.exec(l);if(c){o(..._f(c[1]));continue}if(l.startsWith("--- ")&&e[s+1]?.startsWith("+++ ")){let f=_e(l.slice(4)),v=_e(e[s+1].slice(4)),k=n&&!n.hunks.length?n:o(f,v);f?v||(k.state="deleted"):k.state="added",k.from=f||v,k.to=v||f,s++;continue}let h=qf.exec(l);if(h&&n){s=Ff(e,s)?Bf(e,s,h,n):Hf(e,s,h,n,a);continue}let m=n&&If.exec(l);if(m){s=Kf(e,s,m,n);continue}n&&!n.hunks.length&&Rf(l,n)||i.push(l)}return{files:r,problems:a}}function Rf(t,e){let r;if(/^(index [0-9a-f]+\.\.|old mode |GIT binary patch|=+$)/.test(t))return t.startsWith("GIT binary")&&e.notes.push("Binary file"),!0;if(t.startsWith("new file"))e.state="added";else if(t.startsWith("deleted file"))e.state="deleted";else if(r=/^new mode (\d+)/.exec(t))e.notes.push(r[1].endsWith("755")?"Made executable":`Mode ${r[1].slice(-3)}`);else if(r=/^(rename|copy) (from|to) (.+)$/.exec(t))e.state=r[1]==="rename"?"renamed":"copied",e[r[2]]=_e(r[3]);else if(r=/^(?:dis)?similarity index (\d+)%/.exec(t))t[0]==="s"&&r[1]!=="100"&&e.notes.push(`${r[1]}% the same`);else if(/^Binary files .* differ$/.test(t))e.notes.push("Binary file");else return!1;return!0}function Hf(t,e,r,a,n){let i=Number(r[1]),o=Number(r[3]),s=Number(r[2]??1),l=Number(r[4]??1),c=i+s,h=o+l,m={head:r[0].slice(0,r[0].indexOf("@@",2)+2),context:r[5],lines:[]};a.hunks.push(m);let f=e+1;for(;f<t.length&&(i<c||o<h||t[f].startsWith("\\"));f++){let v=t[f][0]??" ",k=t[f].slice(1);if(v===" ")m.lines.push({kind:"same",text:k,a:i++,b:o++});else if(v==="-")m.lines.push({kind:"gone",text:k,a:i++}),a.minus++;else if(v==="+")m.lines.push({kind:"new",text:k,b:o++}),a.plus++;else if(v==="\\"){let b=m.lines[m.lines.length-1];b&&(b.noEol=!0)}else break}if(i!==c||o!==h){let v=`${i-Number(r[1])} old and ${o-Number(r[3])} new`;n.push({line:e+1,message:`This hunk promises ${s} old and ${l} new lines but holds ${v}`})}return f-1}var ni=(t,e)=>/^(@@ |diff --git )/.test(t[e])||t[e].startsWith("--- ")&&!!t[e+1]?.startsWith("+++ ");function Ff(t,e){let r=!1,a=!1;for(let n=e+1;n<t.length&&!ni(t,n);n++)if(/^[^ +\-\\]/.test(t[n])&&(r=!0),t[n].search(Nr)>=0&&(a=!0),r&&a)return!0;return!1}function Bf(t,e,r,a){let n=Number(r[1]),i=Number(r[3]),o=e+1,s=[],l=[],c=()=>{s.push(...l),l=[]};for(;o<t.length&&!ni(t,o);o++){let h=t[o];if(h.search(Nr)<0){c(),s.push({kind:"same",text:h,a:n++,b:i++});continue}let m=h.replace(Nr,(k,b)=>b??""),f=h.replace(Nr,(k,b,u)=>u??""),v=h.replace(Nr,"").trim();(v||/\[-/.test(h))&&(s.push({kind:"gone",text:m,a:n++}),a.minus++),(v||/\{\+/.test(h))&&(l.push({kind:"new",text:f,b:i++}),a.plus++)}return c(),a.hunks.push({head:r[0].slice(0,r[0].indexOf("@@",2)+2),context:r[5],lines:s}),o-1}function Kf(t,e,r,a){let n={head:"",context:r[1],lines:[]},i=e+1;for(;i<t.length&&!ni(t,i)&&/^([ +\-\\]|$)/.test(t[i]);i++){let o={"+":"new","-":"gone"}[t[i][0]]??"same";t[i][0]!=="\\"&&(o==="new"?a.plus++:o==="gone"&&a.minus++,n.lines.push({kind:o,text:t[i].slice(1)}))}return a.hunks.push(n),i-1}function ii(t){let e=[];for(let r=0;r<t.length;){if(t[r].kind==="same"){e.push({old:t[r],new:t[r]}),r++;continue}let a=[],n=[];for(;r<t.length&&t[r].kind!=="same";)(t[r].kind==="gone"?a:n).push(t[r]),r++;for(let i=0;i<Math.max(a.length,n.length);i++)e.push({old:a[i],new:n[i]})}return e}var vl=4e3;function bl(t,e){if(!t.trim()||!e.trim()||t.length>vl||e.length>vl)return null;let r=f=>f.match(/[\p{L}\p{N}_]+|\s+|[^\p{L}\p{N}_\s]/gu)??[],a=ul(r(t).join(`
`),r(e).join(`
`)),n=[],i=[],o=0,s=0,l=0,c=(f,v,k,b)=>{let u=f[f.length-1];u&&!/[\p{L}\p{N}]/u.test(v.slice(u[1],k))?u[1]=b:f.push([k,b])};for(let f of a){let v=f.text.length;f.kind==="same"?(f.text.trim()&&(l+=v),o+=v,s+=v):f.kind==="gone"?(c(n,t,o,o+v),o+=v):(c(i,e,s,s+v),s+=v)}let h=(f,v)=>v.map(([k,b])=>[k+(/^\s*/.exec(f.slice(k,b))?.[0].length??0),b-(/\s*$/.exec(f.slice(k,b))?.[0].length??0)]).filter(([k,b])=>b>k),m=f=>f.replace(/\s/g,"").length;return l/Math.max(1,Math.min(m(t),m(e)))<.3?null:{a:h(t,n),b:h(e,i)}}function xl(t,e,r){if(!e.length)return t;let a="",n=0,i=0,o=!1,s=`<span class="${r}">`;for(let l of t.match(/<[^>]*>|&(?:#\d+|#x[\da-f]+|\w+);|[\s\S]/giu)??[]){if(l[0]==="<"){a+=o?`</span>${l}${s}`:l;continue}o&&n>=e[i][1]&&(a+="</span>",o=!1,i++),!o&&i<e.length&&n>=e[i][0]&&n<e[i][1]&&(a+=s,o=!0),a+=l,n+=l[0]==="&"&&l.length>1?1:l.length}return(o?a+"</span>":a).split(`${s}</span>`).join("")}var V0=typeof HTMLElement<"u"&&typeof HTMLElement.prototype.showPopover=="function";function wl(t,e,r,a="md"){return`<div class="fe-seg"${t?` id="${t}"`:""}${a==="md"?"":a==="round"?" data-round":` data-size="${a}"`} role="radiogroup" aria-label="${I(r)}" title="${I(r)}">${e.map(n=>`<button type="button" role="radio" class="fe-seg-b${n.label?"":" ico"}" data-v="${I(n.value)}" aria-checked="false" tabindex="-1" title="${I(n.hint??n.label??n.value)}"${n.label?"":` aria-label="${I(n.hint??n.value)}"`}>${n.icon??""}${n.label?`<span>${I(n.label)}</span>`:""}</button>`).join("")}</div>`}var Vf=gt("bfb-diff-layout",["one","two"],"one"),Gf=800,yl={added:"New",deleted:"Deleted",renamed:"Renamed",copied:"Copied"},oi=new Map,kl=0,Pr=t=>t.slice(t.lastIndexOf("/")+1),Yf=t=>{let e=Pr(t).toLowerCase();return e.includes(".")?e.split(".").pop():e},li=t=>`<span class="fe-df-n" title="${t.plus} added, ${t.minus} removed">${t.plus?`<b data-k="new">+${t.plus}</b>`:""}${t.minus?`<b data-k="gone">\u2212${t.minus}</b>`:""}</span>`;function El(t){let e=t.plus+t.minus;if(!e)return"";let r=t.plus?Math.max(1,Math.min(t.minus?4:5,Math.round(t.plus/e*5))):0;return`<span class="fe-df-sq" aria-hidden="true">${Array.from({length:5},(a,n)=>`<i data-k="${n<r?"new":"gone"}"></i>`).join("")}</span>`}function Jf(t){let e=n=>{let i=n.slice(0,n.lastIndexOf("/")+1);return i&&`<span class="fe-df-dir">${I(i)}</span>`},r=t.from!==t.to&&t.from&&t.to,a=r?`<span class="fe-df-from">${I(Pr(t.from)===Pr(t.to)?t.from:Pr(t.from))}</span><span class="fe-df-arrow" aria-label="to">\u2192</span>`:"";return`<span class="fe-df-name" title="${I(r?`${t.from} \u2192 ${t.to}`:t.to)}">${a}<b>${I(Pr(t.to))}</b>${e(t.to)}</span>`}function Xf(t,e){let r=new Map;for(let a of["gone","new"]){let n=t.lines.filter(o=>o.kind===a||o.kind==="same"),i=Ar(Xt(n.map(o=>o.text).join(`
`),e));n.forEach((o,s)=>r.set(o,i[s]??I(o.text)))}for(let a of ii(t.lines)){if(!a.old||!a.new||a.old===a.new)continue;let n=bl(a.old.text,a.new.text);if(!n)continue;let i=(o,s)=>r.set(o,xl(r.get(o),s,"fe-df-w"));i(a.old,n.a),i(a.new,n.b)}return r}var si=t=>`<span class="fe-df-ln"${t===void 0?"":` data-n="${t}"`}></span>`,Sl=(t,e)=>`<span class="fe-df-t">${e||" "}${t.noEol?'<i class="fe-df-eol" title="No line break at the end">no newline</i>':""}</span>`;function Qf(t,e,r){let a=Xf(t,e),n=`<div class="fe-df-h">${t.head?`<span>${I(t.head)}</span>`:""}${t.context?`<span class="fe-df-ctx">${I(t.context)}</span>`:""}</div>`;if(r==="one")return n+t.lines.map(o=>`<div class="fe-df-l" data-k="${o.kind}">${si(o.a)}${si(o.b)}${Sl(o,a.get(o))}</div>`).join("");let i=(o,s)=>o?`<div class="fe-df-c" data-side="${s}" data-k="${o.kind}">${si(s==="old"?o.a:o.b)}${Sl(o,a.get(o))}</div>`:`<div class="fe-df-c none" data-side="${s}"></div>`;return n+ii(t.lines).map(o=>`<div class="fe-df-2">${i(o.old,"old")}${i(o.new,"new")}</div>`).join("")}function Zf(t,e){let r=[...t.notes,...!t.hunks.length&&!t.notes.length?[t.state==="renamed"?"Moved, nothing else changed":"No lines changed"]:[]],a=Yf(t.to);return(r.length?`<div class="notice fe-df-note">${r.map(I).join(" \xB7 ")}</div>`:"")+t.hunks.map(n=>Qf(n,a,e)).join("")}function ep(t,e,r){let a=t.plus+t.minus>Gf,n=(i,o,s)=>`<button type="button" class="btn" data-icon data-size="sm" data-a="${i}" title="${s}" aria-label="${s}">${o}</button>`;return`${t.lead?`<details class="fe-df-lead"${e?"":" open"}><summary>${I(t.lead.split(`
`).find(i=>/^Subject:/.test(i))?.slice(9)??t.lead.split(`
`)[0])}</summary><pre>${I(t.lead)}</pre></details>`:""}
  <details class="fe-df-f card" data-i="${e}"${a?"":" open"}>
    <summary><span class="fe-df-fold">${ue.chevronDown}</span>${yl[t.state]?`<span class="badge" data-state="${t.state}">${yl[t.state]}</span>`:""}${Jf(t)}${li(t)}${El(t)}<span class="fe-df-acts">${n("copy",ue.copy,"Copy the path")}${t.state==="deleted"?"":n("open",ue.external,"Open the file")}</span></summary>
    <div class="fe-df-b">${a?"":Zf(t,r)}</div>
  </details>`}function Ml(t,e){let r=t.length>ke.codeChars,{files:a}=Da(r?t.slice(0,t.lastIndexOf(`
`,ke.codeChars)):t);if(!a.length)return Je(t,"diff");let n=String(++kl),i=Vf.get();oi.set(n,{files:a,href:e});for(let l of oi.keys())Number(l)<kl-8&&!document.querySelector(`.fe-df[data-diff="${l}"]`)&&oi.delete(l);let o=a.reduce((l,c)=>({plus:l.plus+c.plus,minus:l.minus+c.minus}),{plus:0,minus:0}),s=a.length<2?"":`<details class="fe-df-list"${a.length<=12?" open":""}><summary>Files</summary>${a.map((l,c)=>`<button type="button" class="row" data-go="${c}" title="${I(l.to)}"><span class="fe-df-st" data-state="${l.state}" aria-hidden="true"></span><span class="fe-df-path">${I(l.to)}</span>${li(l)}${El(l)}</button>`).join("")}</details>`;return`${r?`<div class="notice fe-ql-note">Showing first ${ke.codeChars.toLocaleString()} characters. Open the raw file for the rest.</div>`:""}<div class="fe-df" data-diff="${n}" data-layout="${i}">
    <div class="fe-df-bar"><span class="fe-df-sum"><b>${a.length}</b> file${a.length===1?"":"s"}</span>${li(o)}<span class="fe-df-sp"></span>
      ${a.length>1?`<button type="button" class="btn" data-size="sm" data-a="fold" title="Fold or open every file">${ue.list}<span>Fold all</span></button>`:""}
      ${wl(`fe-df-layout-${n}`,[{value:"one",label:"Unified",hint:"Old and new in one column"},{value:"two",label:"Split",hint:"Old beside new"}],"How the changes are laid out")}</div>
    ${s}${a.map((l,c)=>ep(l,c,i)).join("")}
  </div>`}function qr(t,e){let r=1,a=-1;for(let n=t.indexOf(`
`);n!==-1&&n<e;n=t.indexOf(`
`,n+1))r++,a=n;return{line:r,col:e-a}}function tp(t){let e=0,r=()=>{for(;e<t.length&&` 	
\r`.includes(t[e]);)e++},a=()=>{throw e},n=()=>{r();let o=t[e];if(o==="{"){if(e++,r(),t[e]==="}"){e++;return}for(;;){if(r(),t[e]!=='"'&&a(),i(),r(),t[e]!==":"&&a(),e++,n(),r(),t[e]===","){e++;continue}if(t[e]==="}"){e++;return}a()}}if(o==="["){if(e++,r(),t[e]==="]"){e++;return}for(;;){if(n(),r(),t[e]===","){e++;continue}if(t[e]==="]"){e++;return}a()}}if(o==='"')return i();let s=/^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(t.slice(e,e+64));s||a(),e+=s[0].length},i=()=>{for(e++;e<t.length&&t[e]!=='"';)t[e]==="\\"?e++:t[e]===`
`&&a(),e++;t[e]!=='"'&&a(),e++};try{return n(),r(),e<t.length&&a(),-1}catch(o){return typeof o=="number"?Math.min(o,t.length):0}}function rp(t){let e=tp(t);return e<0?{line:1}:qr(t,e)}function ap(t){return t.replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,(e,r)=>r??e.replace(/[^\n]/g," ")).replace(/,(\s*[}\]])/g," $1")}function $l(t){if(!t.trim())return[];try{return JSON.parse(t),[]}catch(e){let r=rp(t);try{return JSON.parse(ap(t)),[{...r,severity:"warn",message:"Comments or trailing commas: fine for tsconfig and editor settings, not for strict JSON"}]}catch{}let a=e.message.replace(/^JSON\.parse: /,"").replace(/,? ?(?:in JSON )?at position \d+.*$/,"").replace(/, "[\s\S]*" is not valid JSON$/,"");return[{...r,severity:"error",message:a}]}}function np(t){let e=[];return t.split(`
`).forEach((r,a)=>{if(r.trim())try{JSON.parse(r)}catch(n){e.push({line:a+1,severity:"error",message:`Not JSON: ${Lr(n)}`})}}),e}function Ll(t){let e=new kt,r=Fn(t,{lineCounter:e,prettyErrors:!1,uniqueKeys:!0,logLevel:"silent"});return{docs:Array.isArray(r)?r:[],lineCounter:e}}function zl(t,e=0){if(!t.trim())return[];let{docs:r,lineCounter:a}=Ll(t),n=[];for(let o of r)for(let[s,l]of[[o.errors,"error"],[o.warnings,"warn"]])for(let c of s){let h=a.linePos(c.pos[0]);n.push({line:h.line+e,col:h.col,severity:l,message:c.message.split(`
`)[0]})}let i=/^\t+/m.exec(t);return i&&!n.some(o=>o.message.includes("Tab"))&&n.push({...qr(t,i.index),severity:"error",message:"YAML cannot indent with tabs"}),n}function ip(t){let{docs:e}=Ll(t),r=e.map(a=>{try{return a.toJS({maxAliasCount:100})}catch{return}});return r.some(a=>a!==void 0)?r.map(a=>al(a??null)).join('<hr class="fe-yaml-sep">'):Je(t,"yaml")}function op(t){let e=[],r=t.split(`
`),a=0;if(r[0]?.trim()==="---"){let o=r.findIndex((s,l)=>l>0&&/^(---|\.\.\.)\s*$/.test(s));o===-1?e.push({line:1,severity:"error",message:"The front matter opened here is never closed with ---"}):(e.push(...zl(r.slice(1,o).join(`
`),1).map(s=>({...s,severity:"warn"}))),a=o+1)}let n=null,i=0;for(let o=a;o<r.length;o++){let s=r[o],l=/^\s{0,3}(`{3,}|~{3,})/.exec(s);if(l){n?l[1][0]===n.mark[0]&&l[1].length>=n.mark.length&&!s.slice(l[0].length).trim()&&(n=null):n={mark:l[1],line:o+1};continue}if(n)continue;let c=/^(#{1,6})\s/.exec(s);if(c){let h=c[1].length;i&&h>i+1&&e.push({line:o+1,severity:"warn",message:`Heading jumps from level ${i} to ${h}`}),i=h}}return n&&e.push({line:n.line,severity:"warn",message:"This code block is never closed, so the rest of the file reads as code"}),e}var sp=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Tl=new Set(["p","li","td","th","tr","thead","tbody","tfoot","option","optgroup","dt","dd","html","head","body","colgroup","caption","rt","rp"]);function lp(t){let e=[],r=[],a=/<!--[\s\S]*?(?:-->|$)|<(script|style|textarea|title)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)|<(\/?)([a-zA-Z][\w:-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*?(\/?)>/g;for(let n=a.exec(t);n;n=a.exec(t)){if(n[0].startsWith("<!--")){n[0].endsWith("-->")||e.push({...qr(t,n.index),severity:"error",message:"This comment is never closed"});continue}if(n[1]){new RegExp(`</${n[1]}\\s*>$`,"i").test(n[0])||e.push({...qr(t,n.index),severity:"error",message:`<${n[1].toLowerCase()}> is never closed`});continue}let i=n[3].toLowerCase();if(sp.has(i)||n[4]==="/")continue;let o=qr(t,n.index);if(!n[2]){r.push({name:i,line:o.line});continue}let s=r.map(l=>l.name).lastIndexOf(i);if(s===-1){e.push({...o,severity:"error",message:`</${i}> closes nothing that is open`});continue}for(let l of r.splice(s).slice(1))Tl.has(l.name)||e.push({line:l.line,severity:"warn",message:`<${l.name}> is closed implicitly by </${i}> on line ${o.line}`})}for(let n of r)Tl.has(n.name)||e.push({line:n.line,severity:"warn",message:`<${n.name}> is never closed`});return e}function dp(t,e){let r=`<base href="${I(e)}">`,a=/<head[^>]*>/i.test(t)?t.replace(/<head([^>]*)>/i,`<head$1>${r}`):r+t;return`<iframe class="fe-html-frame" sandbox="allow-same-origin" title="Rendered page" srcdoc="${I(a)}"></iframe>`}var $t=(t,e)=>(r,a)=>{try{return t(r,a)}catch(n){return`<div class="notice fe-ql-note">Could not render this file (${I(Lr(n))}), so here is its text.</div>${Je(r,e)}`}},cp=[{id:"markdown",label:"Markdown",exts:[...La],rich:$t((t,e)=>Qt(t,e),"md"),check:op},{id:"json",label:"JSON",exts:["json","jsonc","json5"],rich:$t(t=>{try{return JSON.parse(t),ri(t)}catch{return Je(t,"jsonc")}},"json"),check:$l},{id:"jsonl",label:"JSON Lines",exts:["jsonl","ndjson"],rich:$t(t=>nl(t),"json"),check:np},{id:"yaml",label:"YAML",exts:["yaml","yml"],rich:$t(t=>ip(t),"yaml"),check:t=>zl(t)},{id:"html",label:"HTML",exts:["html","htm","xhtml"],rich:$t(dp,"html"),check:lp},{id:"notebook",label:"Notebook",exts:["ipynb"],rich:$t((t,e)=>Qt(gl(t),e),"json"),check:$l},{id:"diff",label:"Diff",exts:["diff","patch"],rich:$t(Ml,"diff"),check:t=>Da(t).problems.map(e=>({...e,severity:"warn"}))}];function Zt(t,e,r,a){let n=ti(t);if(n)return n;if(Qs.has(e)){let o=tl(t,e);return o?rl(o.head,o.rows,o.num):ti("")}let i=fp(e);return i?.id==="html"&&a==="page"?Je(t,e):i?.id==="json"&&a==="preview"?e==="json"?ri(t):Je(t,e):i?i.rich(t,r):Je(t,e)}function fp(t){let e=t.toLowerCase();return cp.find(r=>r.exts.includes(e))??null}(()=>{let t=u=>String(u).replace(/[&<>"]/g,w=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[w]),e=u=>t(u).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>"),r=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,a={find:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',out:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 8h9"/></svg>',in:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 8h9M8 3.5v9"/></svg>',width:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 3v10M14 3v10M4.5 8h7M6 6l-2 2 2 2M10 6l2 2-2 2"/></svg>',all:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg>',copy:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M3 10.5V3.8C3 3.4 3.4 3 3.8 3h6.7"/></svg>',save:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>',expand:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"/></svg>',reset:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.5-3.6M3 2.5v2.5h2.5"/></svg>'},n=u=>`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${u}</svg>`;Object.assign(a,{tidy:n('<rect x="1.5" y="2" width="5.5" height="3.5" rx="1"/><rect x="9" y="10.5" width="5.5" height="3.5" rx="1"/><path d="M4.25 5.5v2.75h7.5v2.25"/>'),packed:n('<rect x="5.25" y="2" width="5.5" height="3.5" rx="1"/><rect x="1.5" y="10.5" width="5" height="3.5" rx="1"/><rect x="9.5" y="10.5" width="5" height="3.5" rx="1"/><path d="M6.8 5.5 4.2 10.5M9.2 5.5l2.6 5"/>'),down:n('<path d="M8 2.5v11M4 9.5l4 4 4-4"/>'),right:n('<path d="M2.5 8h11M9.5 4l4 4-4 4"/>'),curved:n('<path d="M2.5 13.5C2.5 6.5 13.5 9.5 13.5 2.5"/>'),square:n('<path d="M2.5 13.5V10a2 2 0 0 1 2-2h7a2 2 0 0 0 2-2V2.5"/>'),navigate:n('<path d="M3.5 2.5 12.5 7l-4 1.2-1.7 4.3z"/>'),focus:n('<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2"/>'),walk:n('<path d="M3.5 3.5v9l6.5-4.5z"/><path d="M12.5 3.5v9"/>'),look:n('<path d="M8 2.5a5.5 5.5 0 1 0 0 11c.9 0 1.3-.6 1.3-1.2 0-.8-.6-1-.6-1.8 0-.6.5-1 1.1-1h1.4a2.3 2.3 0 0 0 2.3-2.3c0-2.6-2.5-4.7-5.5-4.7z"/><circle cx="5.3" cy="7.2" r=".7"/><circle cx="7.6" cy="5.1" r=".7"/><circle cx="10.4" cy="5.7" r=".7"/>'),panel:n('<rect x="2" y="2.5" width="12" height="11" rx="1.5"/><path d="M10 2.5v11"/>'),code:n('<path d="M6 4.5 2.5 8 6 11.5M10 4.5l3.5 3.5-3.5 3.5"/>'),caret:'<svg class="dl-caret" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6.5 8 9.5l3-3"/></svg>',close:n('<path d="M4 4l8 8M12 4l-8 8"/>'),diagram:n('<rect x="1.5" y="2" width="5.5" height="4" rx="1"/><rect x="9" y="10" width="5.5" height="4" rx="1"/><path d="M4.25 6v2.5a1.5 1.5 0 0 0 1.5 1.5H9"/>'),fsvg:n('<circle cx="3.5" cy="12.5" r="1.5"/><circle cx="12.5" cy="3.5" r="1.5"/><path d="M5 12.5c4 0 2-9 6-9"/>'),fpng:n('<rect x="2" y="3" width="12" height="10" rx="1.5"/><circle cx="6" cy="6.5" r="1.2"/><path d="m2.5 12 4-3.5 2.5 2 2-1.5 3 2.5"/>'),fpdf:n('<path d="M4 2h5.5L12.5 5v9H4z"/><path d="M9.5 2v3h3M6 9h4.5M6 11.5h3"/>'),fmd:n('<rect x="1.5" y="3.5" width="13" height="9" rx="1.5"/><path d="M4 10.5v-5l2 2.5 2-2.5v5M11.5 5.5v5M10 9l1.5 1.5L13 9"/>'),ftxt:n('<path d="M3 4h10M3 7h10M3 10h7M3 13h5"/>')});let i=u=>String(u??"").replace(/<br\s*\/?>/gi," \xB7 ").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim(),o=u=>String(u??"").split(/<br\s*\/?>/i).map(i).filter(Boolean),s=u=>u.replace(/^[^\p{L}\p{N}]+/u,""),l=0,c=null,h={out:"-",in:"+",width:"w",all:"f",find:"/"};function m(u){let w=(u??"").split(`
`),S=[],$=[],E="",M=null,A=[],j=O=>O.toLowerCase().replace(/[^\w\- ]+/g,"").trim().replace(/ /g,"-");for(let O=0;O<w.length;O++){let J=w[O];if(M!==null){J.startsWith("```")?($.push({section:E,lang:M,lines:A}),M=null,A=[]):A.push(J);continue}if(J.startsWith("```")){M=J.slice(3).trim();continue}let V=J.match(/^#{1,4}\s+(.*)/);if(V){E=V[1].trim();continue}if(J.startsWith("|")&&w[O+1]&&/^\|[\s:|-]+\|$/.test(w[O+1].trim())){let ee=Re=>Re.trim().replace(/^\||\|$/g,"").split("|").map($e=>$e.trim()),oe={section:E,anchor:j(E),headers:ee(J),rows:[]};for(O+=2;O<w.length&&w[O].startsWith("|");O++)oe.rows.push(ee(w[O]));O--,S.push(oe)}}let T=$.find(O=>!O.lang&&O.lines.some(J=>J.includes("\u25BC")))?.lines??[],B=S.find(O=>/legend/i.test(O.section)),C=new Map((B?.rows??[]).map(O=>[O[1]?.toLowerCase(),{mark:O[0],name:O[1],meaning:O[2]}])),Q=O=>new RegExp(`(^|[^\\w])${O}([^\\w]|$)`);return{legend:C,rowsFor(O){if(!O)return[];let J=Q(O);return S.filter(V=>V!==B).flatMap(V=>V.rows.filter(ee=>ee.some(oe=>J.test(oe))).map(ee=>({t:V,r:ee})))},pathFor(O){if(!O)return[];let J=Q(O),V=T.findIndex(oe=>J.test(oe));if(V<0)return[];let ee=[];for(let oe=V+1;oe<T.length&&/^\s+[│├]/.test(T[oe]);oe++){let Re=T[oe].replace(/[│├└─]+/g," ").replace(/\s*▶\s*/g," \u2192 ").replace(/\s+/g," ").trim();Re&&ee.push(Re)}return ee}}}function f(u){if(u.length<3)return"M"+u.map(A=>`${A.x},${A.y}`).join("L");let w=`M${u[0].x},${u[0].y}`,S=u[0].x,$=u[0].y,E=u[1].x,M=u[1].y;w+=`L${(5*S+E)/6},${(5*$+M)/6}`;for(let A=2;A<u.length;A++){let{x:j,y:T}=u[A];w+=`C${(2*S+E)/3},${(2*$+M)/3} ${(S+2*E)/3},${($+2*M)/3} ${(S+4*E+j)/6},${($+4*M+T)/6}`,S=E,$=M,E=j,M=T}return w+=`C${(2*S+E)/3},${(2*$+M)/3} ${(S+2*E)/3},${($+2*M)/3} ${E},${M}`,w}function v(u,w=12){let S=`M${u[0].x},${u[0].y}`;for(let E=1;E<u.length-1;E++){let M=u[E-1],A=u[E],j=u[E+1],T=Math.hypot(A.x-M.x,A.y-M.y),B=Math.hypot(j.x-A.x,j.y-A.y),C=Math.min(w,T/2,B/2);if(!C){S+=`L${A.x},${A.y}`;continue}S+=`L${A.x+(M.x-A.x)/T*C},${A.y+(M.y-A.y)/T*C}Q${A.x},${A.y} ${A.x+(j.x-A.x)/B*C},${A.y+(j.y-A.y)/B*C}`}let $=u[u.length-1];return S+`L${$.x},${$.y}`}let k=u=>{let w=5381;for(let S=0;S<u.length;S++)w=(w<<5)+w+u.charCodeAt(S)|0;return(w>>>0).toString(36)+u.length.toString(36)};function b(u,w){let S=++l,$="dl-"+(w.key??"lab")+"-",E=!!w.compact,M=w.store??{get(d,p){try{let g=localStorage.getItem($+d);return g==null?p:JSON.parse(g)}catch{return p}},set(d,p){try{localStorage.setItem($+d,JSON.stringify(p))}catch{}}},A=typeof w.mermaid=="function"?null:w.mermaid??window.mermaid,j=async()=>(A||(A=await w.mermaid()),A.__dlInit||(A.initialize({startOnLoad:!1,securityLevel:"strict"}),A.__dlInit=!0),A.__dlPrimed||(await A.mermaidAPI.getDiagramFromText(w.src).catch(()=>{}),A.__dlPrimed=!0),A),T=k(w.src),B=(w.src.match(/^\s*(?:flowchart|graph)\s+(TB|TD|BT|RL|LR)\b/m)?.[1]??"TD").replace("TB","TD"),C={layout:M.get("layout","elk"),dir:M.get("dir",B),look:M.get("look","classic"),style:M.get("style","soft"),edges:M.get("edges","curved"),mode:E?"navigate":M.get("mode","navigate")},Q=m(w.md),O=d=>d.split(" \xB7 ")[0],J=d=>E?"":` data-key="${t(h[d])}"`,V=(d,p,g)=>`<div class="dl-seg" data-opt="${d}" role="group" aria-label="${p}">${g.map(([x,y,z])=>`<button type="button" data-v="${x}" title="${t(z)}" aria-label="${t(O(z))}">${y}</button>`).join("")}</div>`,ee=(d,p,g,x="",y="")=>`<button type="button" class="dl-act${x?"":" dl-icon"}" data-act="${d}" title="${t(g)}" aria-label="${t(O(g))}"${y}>${p}${x}</button>`,oe=(d,p,g,x)=>`<div class="dl-menu" data-menu="${d}"><button type="button" class="dl-act dl-menu-btn" aria-haspopup="menu" aria-expanded="false" title="${t(g)}" aria-label="${t(g)}">${p}${a.caret}</button><div class="dl-menu-list" role="menu" hidden>${x}</div></div>`,Re=(d,p,g,x)=>`<button type="button" role="menuitem" ${d}>${p}<span><b>${t(g)}</b><small>${t(x)}</small></span></button>`,$e=(d,p,g)=>`<div class="dl-menu-sec" data-opt="${d}" role="group" aria-label="${p}"><h4>${p}</h4>${g.map(([x,y,z])=>`<button type="button" role="menuitemradio" data-v="${x}"><span><b>${t(y)}</b><small>${t(z)}</small></span></button>`).join("")}</div>`,er=[["svg",a.fsvg,"SVG","The picture, sharp at any size"],["png",a.fpng,"PNG","The picture as an image, twice the size"],["pdf",a.fpdf,"PDF","One page holding the picture"],["md",a.fmd,"Markdown","The mermaid in a fenced block, to paste in a doc"],["txt",a.ftxt,"Text","The mermaid source alone"]],tr=w.themeHost??document.documentElement,_r=()=>{u.dataset.tone=tr.dataset.theme==="light"?"light":"dark"};_r(),u.classList.add("dl"),u.classList.toggle("dl-compact",E),(w.panel===!1||E)&&u.classList.add("dl-nopanel"),w.height&&u.style.setProperty("--dl-height",w.height);let Ha=(d,p,g,x)=>`<button type="button" role="tab" data-mode="${d}" title="${t(x)}">${p}<b>${g}</b></button>`;u.innerHTML=`
      <div class="dl-top">
        ${w.title?`<div class="dl-title"><span class="dl-title-icon">${w.icon??a.diagram}</span><div><b>${t(w.title)}</b><small class="dl-subtitle">${t(w.subtitle??"")}</small></div></div>`:""}
        ${E?"":`<div class="dl-modes" role="tablist" aria-label="How to read the diagram">
          ${Ha("navigate",a.navigate,"Navigate","Hover and click steps")}
          ${Ha("focus",a.focus,"Focus","One step's part of the flow")}
          ${Ha("walkthrough",a.walk,"Walk","Step through the flow")}
        </div>`}
        <div class="dl-opts">
          ${V("layout","Layout",[["elk",a.tidy,"Tidy layout \xB7 fewer lines cross"],["dagre",a.packed,"Compact layout \xB7 more lines cross"]])}
          ${V("dir","Flow",[["TD",a.down,"Top to bottom"],["LR",a.right,"Left to right"]])}
          ${V("edges","Lines",[["curved",a.curved,"Curved lines"],["rounded",a.square,"Square lines"]])}
          ${E?"":oe("look",a.look,"Colour and shapes",$e("style","Colour",[["soft","Soft","A pale wash of each kind"],["outline","Outline","Plain cards, coloured lines"],["bold","Bold","Solid colours, like sticky notes"]])+$e("look","Shapes",[["classic","Classic","Mermaid's classic shapes"],["neo","Neo","Mermaid's newer, rounder shapes"]]))}
        </div>
        <div class="dl-acts">
          ${ee("reset",a.reset,"Put moved boxes back",""," disabled")}
          ${(w.tools??[]).map(d=>ee(d.act,d.icon,d.title,d.label??"",d.pressed!=null?` aria-pressed="${d.pressed}"`:"")).join("")}
          ${E||w.panel===!1?"":ee("panel",a.panel,"Side panel","",' aria-pressed="true"')}
          ${ee("raw",a.code,"Show the mermaid text","",' aria-pressed="false"')}
          ${ee("copy",a.copy,"Copy the mermaid source")}
          ${oe("export",a.save,"Download",er.map(([d,p,g,x])=>Re(`data-export="${d}"`,p,g,x)).join(""))}
          ${w.expand?ee("expand",a.expand,"Open large \xB7 adds the side panel"):""}
          ${w.onClose?ee("close",a.close,"Close (Esc)"):""}
        </div>
      </div>
      <div class="dl-main">
        <div class="dl-stage" aria-label="Diagram">
          <div class="dl-world"></div>
          <div class="dl-float dl-find">${a.find}<input type="search" placeholder="Find a step" aria-label="Find a step" autocomplete="off"><kbd>/</kbd><ul role="listbox"></ul></div>
          <div class="dl-float dl-zoom" role="group" aria-label="Zoom">
            <button type="button" data-z="out" title="Zoom out"${J("out")} aria-label="Zoom out">${a.out}</button>
            <button type="button" data-z="one" class="dl-pct" title="Back to 100%">100%</button>
            <button type="button" data-z="in" title="Zoom in"${J("in")} aria-label="Zoom in">${a.in}</button><i></i>
            <button type="button" data-z="width" title="Fit width \xB7 text stays readable"${J("width")} aria-label="Fit width">${a.width}</button>
            <button type="button" data-z="all" title="See it all"${J("all")} aria-label="See it all">${a.all}</button>
          </div>
          <div class="dl-float dl-legend" aria-label="Kinds of step"></div>
          <div class="dl-float dl-mini" title="Minimap \xB7 click or drag to move"><div class="dl-mini-svg"></div><div class="dl-mini-view"></div></div>
          <div class="dl-hint" aria-live="polite"></div>
          <div class="dl-toast" aria-live="polite"></div>
        </div>
        <div class="dl-resize" role="separator" aria-orientation="vertical" title="Drag to resize"></div>
        <aside class="dl-panel" aria-live="polite"></aside>
      </div>
      <pre class="dl-raw" hidden></pre>`;let se=d=>u.querySelector(d),ge=se(".dl-stage"),Qe=se(".dl-world"),ut=se(".dl-panel"),vt=se(".dl-hint");u.addEventListener("pointerenter",()=>{c=S}),u.addEventListener("focusin",()=>{c=S}),(!c||!E)&&(c=S);let ui,Lt=(d,p=!1)=>{let g=se(".dl-toast");g.textContent=d,g.classList.toggle("dl-busy",p),clearTimeout(ui),p||(ui=setTimeout(()=>{g.textContent="",g.classList.remove("dl-busy")},2200))},H={nodes:new Map,edges:[],out:new Map,in:new Map,classes:{}},Ze=d=>s(o(H.nodes.get(d)?.text)[0]??d),Ql=d=>o(H.nodes.get(d)?.text).slice(1).join(" \xB7 "),Rr=d=>d.classes.find(p=>H.classes[p]);function Fa(d,p=0){let g=i(H.nodes.get(d)?.text).match(/\b([A-Z]\d{1,2})\b/);if(g)return{key:g[1],via:null};if(p>1)return{key:null,via:null};for(let x of H.in.get(d)??[]){let y=Fa(x.start,p+1);if(y.key)return{key:y.key,via:x.start}}return{key:null,via:null}}let Ba=d=>{let p=Fa(d);return p.key&&!p.via?p.key:d};async function Zl(){let d=await w.cache?.get("m:"+T).catch(()=>null);if(!d){let p=await(await j()).mermaidAPI.getDiagramFromText(w.src);if(d={flow:typeof p.db.getVertices=="function",nodes:[],edges:[],classes:{}},d.flow){let g=p.db.getVertices();for(let y of g instanceof Map?g.values():Object.values(g))d.nodes.push({id:y.id,text:y.text,type:y.type,classes:y.classes??[]});d.edges=p.db.getEdges().map(y=>({id:y.id,start:y.start,end:y.end,text:i(y.text)}));let x=p.db.getClasses();for(let[y,z]of x instanceof Map?x:Object.entries(x)){let _=(z.styles??[]).map(R=>R.match(/^stroke:\s*(#[0-9a-f]{3,8})/i)?.[1]).find(Boolean);_&&(d.classes[y]={name:y,hue:_})}}w.cache?.set("m:"+T,d)}H.flow=d.flow;for(let p of d.nodes)H.nodes.set(p.id,p);H.edges=d.edges,H.classes=d.classes;for(let p of H.edges)(H.out.get(p.start)??H.out.set(p.start,[]).get(p.start)).push(p),(H.in.get(p.end)??H.in.set(p.end,[]).get(p.end)).push(p);u.classList.toggle("dl-plain",!H.flow)}function Ka(d,p){let g=new Map([[d,0]]),x=[d],y=new Set;for(;x.length;){let z=x.shift();for(let _ of(p==="out"?H.out:H.in).get(z)??[]){let R=p==="out"?_.end:_.start;y.add(_.id),g.has(R)||(g.set(R,g.get(z)+1),x.push(R))}}return{nodes:g,edges:y}}let q={svg:null,nodes:new Map,edges:new Map,base:new Map,boxes0:new Map,boxes:new Map,W:0,H:0},ed=0,bt={},Wa=()=>`pos-${C.layout}-${C.dir}-${C.look}`;async function Ua(){let d=getComputedStyle(u).fontFamily,p=H.flow?{layout:C.layout,look:C.look,theme:"base",themeVariables:{fontFamily:d,fontSize:"13.5px"},flowchart:{padding:16,wrappingWidth:240,nodeSpacing:40,rankSpacing:56}}:{theme:u.dataset.tone==="light"?"default":"dark",themeVariables:{fontFamily:d}},x=`---
config:
`+Object.entries(p).map(([N,F])=>`  ${N}: ${JSON.stringify(F)}`).join(`
`)+`
---
`+(H.flow?w.src.replace(/^(\s*)(flowchart|graph)\s+\w+/m,`$1$2 ${C.dir}`):w.src),y=`s:${k(x)}`,z=N=>typeof N=="string"&&/viewBox="[-\d.]+ [-\d.]+ [1-9]/.test(N),_=await w.cache?.get(y).catch(()=>null);if(!z(_)){try{let N=await j();for(let F=0;F<2&&!z(_);F++)({svg:_}=await N.render(`dl${S}r${++ed}`,x))}catch(N){return Qe.innerHTML="",rn(N),!1}if(!z(_))return Qe.innerHTML="",rn(new Error("mermaid drew nothing")),!1;w.cache?.set(y,_)}ge.querySelector(".dl-msg")?.remove(),Qe.innerHTML=_;let R=Qe.querySelector("svg"),K=R.viewBox.baseVal;if(R.removeAttribute("style"),R.setAttribute("width",K.width),R.setAttribute("height",K.height),Object.assign(q,{svg:R,W:K.width,H:K.height}),q.nodes.clear(),q.edges.clear(),q.base.clear(),!H.flow)return q.boxes0.clear(),q.boxes.clear(),Br(),!0;let ae="http://www.w3.org/2000/svg";for(let N of R.querySelectorAll("g.node")){let F=N.id.match(/-flowchart-(.+)-\d+$/);if(!F||!H.nodes.has(F[1]))continue;let ie=F[1],re=H.nodes.get(ie),ze=Rr(re);N.dataset.node=ie,ze&&(N.dataset.k=ze,N.style.setProperty("--k",H.classes[ze].hue));for(let be of N.querySelectorAll("[style]"))for(let Pt of["fill","stroke","color"])be.style.removeProperty(Pt);for(let be of Object.keys(H.classes))N.classList.remove(be);if(re.type==="stadium"&&C.look==="classic"){let be=N.querySelector(":scope > .label-container, :scope > path, :scope > g.basic");if(be){let Pt=be.getBBox(),ji=document.createElementNS(ae,"rect");Object.entries({x:Pt.x,y:Pt.y,width:Pt.width,height:Pt.height,class:"dl-term"}).forEach(([md,gd])=>ji.setAttribute(md,gd)),be.replaceWith(ji)}}let ve=N.querySelector(".nodeLabel p")??N.querySelector(".nodeLabel");if(ve){let be=ve.innerHTML.split(/<br\s*\/?>/i);ve.innerHTML=`<span class="dl-t">${be[0]}</span>`+(be.length>1?`<span class="dl-s">${be.slice(1).join("<br>")}</span>`:"")}let nr=(N.getAttribute("transform")??"").match(/translate\(\s*([-\d.e]+)[ ,]+([-\d.e]+)/);q.base.set(ie,nr?{x:+nr[1],y:+nr[2]}:{x:0,y:0}),q.nodes.set(ie,N)}for(let N of R.querySelectorAll('path[data-edge="true"]')){let F=null;try{F=JSON.parse(atob(N.dataset.points))}catch{}N.removeAttribute("marker-end"),N.removeAttribute("marker-start");let ie=document.createElementNS(ae,"path");ie.setAttribute("class","dl-head"),ie.setAttribute("d","M0,0 L-8,-4 L-8,4 Z"),N.after(ie);let re=document.createElementNS(ae,"path");re.setAttribute("class","dl-ehit"),re.dataset.e=N.dataset.e=ie.dataset.e=N.dataset.id,N.before(re),q.edges.set(N.dataset.id,{path:N,head:ie,hit:re,pts:F,label:null,lpos:null})}for(let N of R.querySelectorAll(".edgeLabel .label[data-id]")){let F=q.edges.get(N.dataset.id);if(!F)continue;F.label=N.closest("g.edgeLabel"),F.label.dataset.e=N.dataset.id;let ie=(F.label.getAttribute("transform")??"").match(/translate\(\s*([-\d.e]+)[ ,]+([-\d.e]+)/);F.lpos=ie?{x:+ie[1],y:+ie[2]}:null}let ne=document.createElementNS(ae,"g");ne.setAttribute("class","dl-guides"),R.append(ne),Qe.classList.remove("dl-anim"),Qe.style.transform="none";let ce=Qe.getBoundingClientRect();q.boxes0.clear();for(let[N,F]of q.nodes){let ie=F.getBoundingClientRect();q.boxes0.set(N,{x:ie.left-ce.left,y:ie.top-ce.top,w:ie.width,h:ie.height})}return bt=M.get(Wa(),{}),Ga(),Mi(),!0}let Hr=d=>bt[d]??{dx:0,dy:0};function vi(d){let p=q.base.get(d),g=Hr(d),x=q.boxes0.get(d);q.nodes.get(d).setAttribute("transform",`translate(${p.x+g.dx}, ${p.y+g.dy})`),q.boxes.set(d,{...x,x:x.x+g.dx,y:x.y+g.dy})}function Va(d){let p=q.edges.get(d);if(!p?.pts)return;let g=H.edges.find(N=>N.id===d),x=Hr(g.start),y=Hr(g.end),z=p.pts,_=x.dx||x.dy||y.dx||y.dy;if(_){let N={x:z[0].x+x.dx,y:z[0].y+x.dy},F={x:z.at(-1).x+y.dx,y:z.at(-1).y+y.dy};if(C.dir==="TD"?F.y-N.y>24:F.x-N.x>24)if(C.dir==="TD"){let re=(N.y+F.y)/2;z=[N,{x:N.x,y:re},{x:F.x,y:re},F]}else{let re=(N.x+F.x)/2;z=[N,{x:re,y:N.y},{x:re,y:F.y},F]}else{let re=0,ze=[0];for(let ve=1;ve<z.length;ve++)re+=Math.hypot(z[ve].x-z[ve-1].x,z[ve].y-z[ve-1].y),ze.push(re);z=z.map((ve,nr)=>{let be=re?ze[nr]/re:0;return{x:ve.x+x.dx*(1-be)+y.dx*be,y:ve.y+x.dy*(1-be)+y.dy*be}})}}let R=z.at(-1),K=z.findLast?.((N,F)=>F<z.length-1&&(N.x!==R.x||N.y!==R.y))??z.at(-2),ae=Math.atan2(R.y-K.y,R.x-K.x),ne=[...z.slice(0,-1),{x:R.x-Math.cos(ae)*6,y:R.y-Math.sin(ae)*6}],ce=C.edges==="curved"?f(ne):v(ne);if(p.path.setAttribute("d",ce),p.hit?.setAttribute("d",ce),p.head.setAttribute("transform",`translate(${R.x}, ${R.y}) rotate(${ae*180/Math.PI})`),p.label&&p.lpos)if(_){let N=p.path.getTotalLength(),F=p.path.getPointAtLength(N/2);p.label.setAttribute("transform",`translate(${F.x}, ${F.y})`)}else p.label.setAttribute("transform",`translate(${p.lpos.x}, ${p.lpos.y})`)}function Ga(){for(let d of q.nodes.keys())vi(d);for(let d of q.edges.keys())Va(d);se('[data-act="reset"]').disabled=!Object.keys(bt).length,Br()}let P={x:0,y:0,k:1},zt=.85,He=()=>({w:ge.clientWidth,h:ge.clientHeight});function Le(d=!1){Qe.classList.toggle("dl-anim",d&&!r()),Qe.style.transform=`translate(${P.x}px, ${P.y}px) scale(${P.k})`,se(".dl-pct").textContent=Math.round(P.k*100)+"%",Kr()}function Ya(d=!0){let{w:p}=He();P.k=Math.max(zt,Math.min(1.15,(p-64)/q.W)),P.x=q.W*P.k<p?(p-q.W*P.k)/2:32,P.y=64,Le(d)}function bi(d=!0){let{w:p,h:g}=He();P.k=Math.min(1.4,(p-64)/q.W,(g-120)/q.H),P.x=(p-q.W*P.k)/2,P.y=56+(g-120-q.H*P.k)/2,Le(d)}function td(d,p=1.2){let{w:g,h:x}=He();P.k=Math.max(zt,Math.min(p,(g-160)/d.w,(x-160)/d.h)),P.x=g/2-(d.x+d.w/2)*P.k,P.y=x/2-(d.y+d.h/2)*P.k,Le(!0)}let rd=d=>{let p=[...d].map(y=>q.boxes.get(y)).filter(Boolean);if(!p.length)return null;let g=Math.min(...p.map(y=>y.x)),x=Math.min(...p.map(y=>y.y));return{x:g,y:x,w:Math.max(...p.map(y=>y.x+y.w))-g,h:Math.max(...p.map(y=>y.y+y.h))-x}};function rr(d,p=Math.max(P.k,1)){let g=q.boxes.get(d);if(!g)return;let{w:x,h:y}=He();P.k=p,P.x=x/2-(g.x+g.w/2)*p,P.y=y/2-(g.y+g.h/2)*p,Le(!0)}function At(d,p,g){let x=Math.min(3,Math.max(.15,P.k*g));P.x=d-(d-P.x)*(x/P.k),P.y=p-(p-P.y)*(x/P.k),P.k=x,Le(!1)}ge.addEventListener("wheel",d=>{if(E&&!(d.ctrlKey||d.metaKey))return;d.preventDefault();let p=ge.getBoundingClientRect();d.ctrlKey||d.metaKey?At(d.clientX-p.left,d.clientY-p.top,Math.exp(-d.deltaY*.01)):(P.x-=d.deltaX,P.y-=d.deltaY,Le(!1))},{passive:!1});let pe=null;ge.addEventListener("pointerdown",d=>{if(d.button!==0||d.target.closest(".dl-float"))return;let p=d.target.closest("g.node")?.dataset.node;pe={x:d.clientX,y:d.clientY,cx:P.x,cy:P.y,moved:!1,node:p,pan:!p||E&&d.pointerType==="touch",d0:p?{...Hr(p)}:null}});let xi=7;function wi(d){let p=q.svg?.querySelector(".dl-guides");p&&(p.innerHTML=d.map(([g,x,y,z])=>`<line x1="${g}" y1="${x}" x2="${y}" y2="${z}"/>`).join(""))}window.addEventListener("pointermove",d=>{if(!u.isConnected||!pe)return;let p=d.clientX-pe.x,g=d.clientY-pe.y;if(!pe.moved&&Math.hypot(p,g)<4)return;if(pe.moved||(pe.moved=!0,ge.classList.add(pe.pan?"dl-panning":"dl-dragging")),pe.pan){P.x=pe.cx+p,P.y=pe.cy+g,Le(!1);return}let x=pe.node,y=q.boxes0.get(x),z=pe.d0.dx+p/P.k,_=pe.d0.dy+g/P.k,R=y.x+y.w/2+z,K=y.y+y.h/2+_,ae=[],ne=xi/P.k,ce=xi/P.k,N=null,F=null;for(let[ie,re]of q.boxes){if(ie===x)continue;let ze=re.x+re.w/2,ve=re.y+re.h/2;Math.abs(ze-R)<ne&&(ne=Math.abs(ze-R),N={v:ze,b:re}),Math.abs(ve-K)<ce&&(ce=Math.abs(ve-K),F={v:ve,b:re})}N&&(z+=N.v-R,ae.push([N.v,Math.min(N.b.y,y.y+_),N.v,Math.max(N.b.y+N.b.h,y.y+_+y.h)])),F&&(_+=F.v-K,ae.push([Math.min(F.b.x,y.x+z),F.v,Math.max(F.b.x+F.b.w,y.x+z+y.w),F.v])),bt[x]={dx:Math.round(z),dy:Math.round(_)},vi(x);for(let ie of[...H.out.get(x)??[],...H.in.get(x)??[]])Va(ie.id);wi(ae)}),window.addEventListener("pointerup",d=>{if(!u.isConnected||!pe)return;let p=pe;if(pe=null,ge.classList.remove("dl-panning","dl-dragging"),p.moved&&!p.pan){wi([]),M.set(Wa(),bt),Ga(),te[C.mode].refresh();return}p.moved||(p.node?te[C.mode].click(p.node,d):te[C.mode].background())}),window.addEventListener("pointercancel",()=>{pe=null,ge.classList.remove("dl-panning","dl-dragging")}),ge.addEventListener("dblclick",d=>{d.target.closest("g.node, .dl-float")||ar(!0)}),ge.addEventListener("pointerover",d=>{if(pe)return;let p=d.target.closest?.("g.node")?.dataset.node;if(p)return te[C.mode].hover?.(p);let g=d.target.closest?.("[data-e]")?.dataset.e;g&&yi(g)}),ge.addEventListener("pointerout",d=>{if(pe)return;let p=d.target.closest?.("g.node");if(p&&!p.contains(d.relatedTarget))return te[C.mode].hover?.(null);let g=d.target.closest?.("[data-e]");g&&!d.relatedTarget?.closest?.(`[data-e="${g.dataset.e}"]`)&&yi(null)});let Fr="";function yi(d){q.svg?.querySelectorAll(".dl-ehov").forEach(x=>x.classList.remove("dl-ehov")),q.svg?.classList.toggle("dl-ehovering",!!d),vt.textContent===Fr&&(vt.textContent=""),Fr="";let p=d&&H.edges.find(x=>x.id===d);if(!p)return;let g=q.edges.get(d);for(let x of[g?.path,g?.head,g?.label,q.nodes.get(p.start),q.nodes.get(p.end)])x?.classList.add("dl-ehov");Fr=`${Ze(p.start)} \u2192 ${Ze(p.end)}${p.text?`: ${p.text}`:""}`,vt.textContent=Fr}let he={el:se(".dl-mini"),s:1,dots:[]};function Ct({nodes:d=[],edges:p=[],how:g="dim",sel:x=[],cur:y=null,trail:z=[]}={}){let _=q.svg;if(!_)return;let R=new Set(d),K=new Set([...p,...z]),ae=new Set(z);_.classList.toggle("dl-dim",g==="dim"&&R.size>0),_.classList.toggle("dl-hide",g==="hide"&&R.size>0);for(let[ne,ce]of q.nodes)ce.classList.toggle("dl-on",R.has(ne)),ce.classList.toggle("dl-sel",x.includes(ne)),ce.classList.toggle("dl-cur",ne===y);for(let[ne,ce]of q.edges)for(let N of[ce.path,ce.head,ce.label].filter(Boolean))N.classList.toggle("dl-on",K.has(ne)),N.classList.toggle("dl-trail",ae.has(ne));he.dots=[...y?[y]:[],...x],Kr()}let ki=d=>{let p=[...H.out.get(d)??[],...H.in.get(d)??[]];return{nodes:[d,...p.map(g=>g.start),...p.map(g=>g.end)],edges:p.map(g=>g.id)}};function Br(){if(!q.svg)return;he.s=Math.min(180/q.W,200/q.H);let d=Math.round(q.W*he.s),p=Math.round(q.H*he.s);Object.assign(he.el.style,{width:d+"px",height:p+"px"});let g=q.svg.cloneNode(!0);g.setAttribute("width",d),g.setAttribute("height",p),g.querySelectorAll("[id]:not(svg)").forEach(x=>x.removeAttribute("id")),he.el.querySelector(".dl-mini-svg").replaceChildren(g),Kr()}function Kr(){if(!q.svg)return;let{w:d,h:p}=He(),g=he.s,x=he.el.querySelector(".dl-mini-view"),y=-P.x/P.k,z=-P.y/P.k;he.el.hidden=y<=1&&z<=1&&y+d/P.k>=q.W-1&&z+p/P.k>=q.H-1,Object.assign(x.style,{left:-P.x/P.k*g+"px",top:-P.y/P.k*g+"px",width:d/P.k*g+"px",height:p/P.k*g+"px"}),he.el.querySelectorAll(".dl-mini-dot").forEach(_=>_.remove());for(let _ of he.dots){let R=q.boxes.get(_);if(!R)continue;let K=document.createElement("span");K.className="dl-mini-dot",Object.assign(K.style,{left:(R.x+R.w/2)*g+"px",top:(R.y+R.h/2)*g+"px"}),he.el.append(K)}}let Si=d=>{let p=he.el.getBoundingClientRect(),{w:g,h:x}=He();P.x=g/2-(d.clientX-p.left)/he.s*P.k,P.y=x/2-(d.clientY-p.top)/he.s*P.k,Le(!1)};he.el.addEventListener("pointerdown",d=>{d.stopPropagation(),he.el.setPointerCapture(d.pointerId),Si(d),he.el.onpointermove=Si}),he.el.addEventListener("pointerup",()=>{he.el.onpointermove=null});let et=null,Ei=d=>{let g=Q.legend.get(d)?.name??d;return g[0].toUpperCase()+g.slice(1).toLowerCase()};function Mi(){let d=se(".dl-legend"),p={};for(let x of H.nodes.values()){let y=Rr(x);y&&(p[y]=(p[y]??0)+1)}let g=Object.values(H.classes);d.hidden=!g.length,d.innerHTML=g.map(x=>`<button type="button" class="dl-chip" data-cls="${t(x.name)}" style="--k:${t(x.hue)}" aria-pressed="${et===x.name}" title="${t(Q.legend.get(x.name)?.meaning??"")}"><i></i>${t(Ei(x.name))} <em>${p[x.name]??0}</em></button>`).join("")+'<div class="dl-legend-note"></div>',et&&Ja(et)}function Ja(d){if(et=d,u.querySelectorAll(".dl-chip").forEach(p=>p.setAttribute("aria-pressed",String(p.dataset.cls===d))),se(".dl-legend-note").textContent=d?Q.legend.get(d)?.meaning??"":"",!d){te[C.mode].refresh();return}Ct({nodes:[...H.nodes.values()].filter(p=>Rr(p)===d).map(p=>p.id)})}se(".dl-legend").addEventListener("click",d=>{let p=d.target.closest(".dl-chip");p&&Ja(et===p.dataset.cls?null:p.dataset.cls)});let tt=se(".dl-find input"),$i=se(".dl-find ul"),rt=[],Ot=0;function Ti(){let d=tt.value.trim().toLowerCase();rt=d?[...H.nodes.values()].filter(p=>(p.id+" "+i(p.text)).toLowerCase().includes(d)).slice(0,8):[],Ot=0,Xa(),rt.length?Ct({nodes:rt.map(p=>p.id)}):te[C.mode].refresh()}let Xa=()=>{$i.innerHTML=rt.map((d,p)=>`<li role="option" data-id="${t(d.id)}" aria-selected="${p===Ot}"><span class="dl-id">${t(Ba(d.id))}</span>${t(Ze(d.id))}</li>`).join("")};function Li(d){tt.value="",rt=[],Xa(),tt.blur(),te[C.mode].go(d)}tt.addEventListener("input",Ti),tt.addEventListener("keydown",d=>{d.key==="ArrowDown"||d.key==="ArrowUp"?(d.preventDefault(),Ot=(Ot+(d.key==="ArrowDown"?1:-1)+rt.length)%Math.max(1,rt.length),Xa()):d.key==="Enter"&&rt[Ot]?Li(rt[Ot].id):d.key==="Escape"&&(tt.value="",Ti(),tt.blur())}),$i.addEventListener("pointerdown",d=>{let p=d.target.closest("li");p&&(d.preventDefault(),Li(p.dataset.id))});function Qa(d){let p=H.nodes.get(d),g=Rr(p),x=Ql(d),y=g&&Q.legend.get(g)?.meaning;return`<div class="dl-card" ${g?`style="--k:${t(H.classes[g].hue)}"`:""}><div class="dl-card-top">${g?`<i></i>${t(Ei(g))}`:"Step"}<span class="dl-id">${t(Ba(d))}</span></div><h2>${t(Ze(d))}</h2>${x?`<div class="dl-sub">${t(x)}</div>`:""}${y?`<div class="dl-mean">${t(y)}</div>`:""}</div>`}function zi(d,p){return d.length?`<h3>${p==="out"?"Leads to":"Comes from"}</h3><ul class="dl-links">`+d.map(g=>{let x=p==="out"?g.end:g.start;return`<li><button type="button" data-go="${t(x)}"><small title="${t(g.text)}">${t(g.text||(p==="out"?"then":"after"))}</small><span>${t(Ze(x))}</span></button></li>`}).join("")+"</ul>":""}function Za(d,p){if(!w.md)return"";let{key:g,via:x}=Fa(d);if(!g)return"";let y=Q.rowsFor(g),z=Q.pathFor(g);if(!y.length&&!z.length)return"";let _=K=>/^(#|mark)$/i.test(K),R=({t:K,r:ae})=>`<section><header><span>${t(K.section.replace(/^[\dA-Z]+\.\s*/,""))}</span>${w.file?`<a href="${t(w.file)}#${t(K.anchor)}" target="_blank" rel="noopener" title="Open this part of the doc">Open</a>`:""}</header><dl class="dl-kv">${ae.map((ne,ce)=>ne&&!_(K.headers[ce]??"")?`<dt>${t(K.headers[ce]??"")}</dt><dd>${e(ne)}</dd>`:"").join("")}</dl></section>`;return`<h3>From the doc${x?`, via ${t(g)}`:""}</h3><div class="dl-src">`+(z.length?`<section><header><span>The path</span></header><ul class="dl-steps">${z.map(K=>`<li>${e(K)}</li>`).join("")}</ul></section>`:"")+y.slice(0,p).map(R).join("")+"</div>"+(y.length>p?`<button type="button" class="dl-more" data-more="1">Show ${y.length-p} more</button>`:"")}ut.addEventListener("click",d=>{let p=d.target.closest("[data-go]");if(p)return te[C.mode].go(p.dataset.go);d.target.closest("[data-more]")&&(te[C.mode].cap=99,te[C.mode].panel())});let te={},Fe={sel:null,hov:null};te.navigate={cap:3,refresh(){let d=Fe.hov??Fe.sel,p=[Fe.sel,Fe.hov].filter(Boolean);Ct(d?{...ki(d),sel:p}:{sel:p}),vt.textContent=""},hover(d){et||tt.value||(Fe.hov=d,this.refresh())},click(d){Fe.sel=d,this.cap=3,this.refresh(),this.panel()},go(d){this.click(d),rr(d)},background(){Fe.sel=null,this.refresh(),this.panel()},panel(){let d=Fe.sel;ut.innerHTML=d?Qa(d)+zi(H.out.get(d)??[],"out")+zi(H.in.get(d)??[],"in")+Za(d,this.cap):'<p class="dl-empty">Hover a step to see what it connects to. Click one to read about it here.</p><div class="dl-tip"><kbd>/</kbd> find \xB7 drag a box to move it \xB7 <kbd>w</kbd> fit width \xB7 <kbd>f</kbd> see it all</div>'},enter(){this.refresh(),this.panel()}};let Se={sel:null,scope:M.get("scope","after")},ad=[["near","Next to it"],["after","After"],["before","Before"],["both","Both ways"]];function en(){let d=Se.sel;if(Se.scope==="near"){let z=ki(d);return{nodes:new Set(z.nodes),edges:z.edges,after:(H.out.get(d)??[]).map(_=>[_.end,1]),before:(H.in.get(d)??[]).map(_=>[_.start,1])}}let p={nodes:new Map,edges:new Set},g=Se.scope!=="before"?Ka(d,"out"):p,x=Se.scope!=="after"?Ka(d,"in"):p,y=z=>[...z].filter(([_])=>_!==d).sort((_,R)=>_[1]-R[1]);return{nodes:new Set([d,...g.nodes.keys(),...x.nodes.keys()]),edges:[...g.edges,...x.edges],after:y(g.nodes),before:y(x.nodes)}}te.focus={cap:3,refresh(){if(!Se.sel){Ct({}),vt.textContent="Click a step to focus on it";return}vt.textContent="";let d=en();Ct({nodes:[...d.nodes],edges:d.edges,how:"hide",sel:[Se.sel]})},click(d){this.go(d)},go(d){Se.sel=d,this.cap=3,this.refresh(),this.panel();let p=rd(en().nodes),g=q.boxes.get(d),{w:x,h:y}=He();p&&Math.min((x-160)/p.w,(y-160)/p.h)>=zt?td(p):g&&(P.k=zt,P.x=x/2-(g.x+g.w/2)*P.k,P.y=y*.22-(g.y+g.h/2)*P.k,Le(!0))},background(){Se.sel=null,this.refresh(),this.panel()},panel(){let d=Se.sel;if(!d){ut.innerHTML='<p class="dl-empty">Click a step. Everything that does not relate to it fades, so you read only its part of the flow.</p><div class="dl-tip"><kbd>Esc</kbd> lets go</div>';return}let p=en(),g=(x,y)=>x.length?`<h3>${y} \xB7 ${x.length}</h3><ul class="dl-links">${x.map(([z,_])=>`<li><button type="button" data-go="${t(z)}"><small>${_===1?"next":_+" steps"}</small><span>${t(Ze(z))}</span></button></li>`).join("")}</ul>`:"";ut.innerHTML=Qa(d)+`<div class="dl-scope" role="group" aria-label="How far to follow">${ad.map(([x,y])=>`<button type="button" data-scope="${x}" aria-pressed="${Se.scope===x}">${y}</button>`).join("")}</div>`+g(p.before,"Before it")+g(p.after,"After it")+Za(d,this.cap)},enter(){this.refresh(),this.panel()}},ut.addEventListener("click",d=>{let p=d.target.closest("[data-scope]");p&&(Se.scope=p.dataset.scope,M.set("scope",Se.scope),te.focus.go(Se.sel))});let G={at:null,hist:[]},nd=()=>[...H.nodes.keys()].find(d=>!(H.in.get(d)??[]).length)??[...H.nodes.keys()][0];function Ai(d){let p=H.out.get(d)??[];if(p.length<2)return 0;let g=new Set(G.hist),x=y=>(g.has(y.end)?-1e6:0)+(y.text?0:1e3)+Ka(y.end,"out").nodes.size;return p.reduce((y,z,_)=>x(z)>x(p[y])?_:y,0)}let id=()=>G.hist.map((d,p)=>(H.out.get(d)??[]).find(g=>g.end===(G.hist[p+1]??G.at))?.id).filter(Boolean);te.walkthrough={cap:2,refresh(){G.at??=nd();let d=H.out.get(G.at)??[];vt.textContent="",Ct({nodes:[...G.hist,G.at,...d.map(p=>p.end)],edges:d.map(p=>p.id),trail:id(),cur:G.at})},step(d,p=!0){p&&G.hist.push(G.at),G.at=d,this.cap=2,this.refresh(),this.panel(),rr(d)},next(d=Ai(G.at)){let p=H.out.get(G.at)??[];p[d]&&this.step(p[d].end)},back(){G.hist.length&&(G.at=G.hist.pop(),this.refresh(),this.panel(),rr(G.at))},toChoice(){for(;G.hist.length;)if(this.back(),(H.out.get(G.at)??[]).length>1)return},restart(){G.hist=[],G.at=null,this.refresh(),this.panel(),rr(G.at,1)},click(d){if(d===G.at)return;let p=(H.out.get(G.at)??[]).findIndex(g=>g.end===d);p>=0?this.next(p):this.step(d)},go(d){this.step(d)},background(){},panel(){let d=G.at,p=H.out.get(d)??[],g=Ai(d),x=p.length?`<h3>${p.length>1?"Choose what happens":"Then"}</h3><div class="dl-choices">${p.map((y,z)=>`<button type="button" class="dl-choice${p.length>1&&z===g?" dl-main-choice":""}" data-choice="${z}" ${p.length>1&&z===g?'title="The main path" data-key="\u2192"':""}><kbd>${p.length>1?z+1:"\u2192"}</kbd><span>${t(y.text||Ze(y.end))}${y.text?`<small>to ${t(Ze(y.end))}</small>`:""}</span></button>`).join("")}</div>`:'<h3>End of this path</h3><p class="dl-empty">Nothing comes after this step.</p>';ut.innerHTML=`<h3 style="margin-top:0">Step ${G.hist.length+1}</h3>`+Qa(d)+x+`<div class="dl-nav"><button type="button" class="dl-btn" data-walk="back" ${G.hist.length?"":"disabled"}>\u2190 Back</button><button type="button" class="dl-btn" data-walk="choice" ${G.hist.length?"":"disabled"}>Last choice</button><button type="button" class="dl-btn" data-walk="restart">Start over</button></div>`+Za(d,this.cap)+`<h3>Path so far</h3><div class="dl-trailbar">${[...G.hist,d].map((y,z,_)=>`<button type="button" data-crumb="${z}" ${z===_.length-1?'aria-current="step"':""} title="${t(Ze(y))}">${t(Ba(y))}</button>`).join("")}</div><div class="dl-tip"><kbd>\u2192</kbd> next on the main path \xB7 <kbd>\u2190</kbd> back \xB7 a number picks a branch</div>`},enter(){this.refresh(),this.panel(),G.at&&rr(G.at)}},ut.addEventListener("click",d=>{let p=d.target.closest("[data-choice]");if(p)return te.walkthrough.next(+p.dataset.choice);let g=d.target.closest("[data-walk]");if(g)return{back:()=>te.walkthrough.back(),choice:()=>te.walkthrough.toChoice(),restart:()=>te.walkthrough.restart()}[g.dataset.walk]();let x=d.target.closest("[data-crumb]");if(x&&+x.dataset.crumb<G.hist.length){let y=+x.dataset.crumb;G.at=G.hist[y],G.hist=G.hist.slice(0,y),te.walkthrough.step(G.at,!1)}});function Ci(){let d=q.svg,p=d.cloneNode(!0),g=d.querySelectorAll("*"),x=p.querySelectorAll("*"),y=["fill","stroke","stroke-width","opacity","color","font-family","font-size","font-weight","line-height","background-color","border-radius","box-shadow","rx","ry","display","margin-top"];g.forEach((R,K)=>{let ae=getComputedStyle(R);x[K].setAttribute("style",y.map(ne=>`${ne}:${ae.getPropertyValue(ne)}`).join(";"))}),p.querySelectorAll(".dl-guides, .dl-ehit").forEach(R=>R.remove()),p.classList.remove("dl-dim","dl-hide","dl-ehovering");let z=document.createElementNS("http://www.w3.org/2000/svg","rect"),_=d.viewBox.baseVal;return Object.entries({x:_.x,y:_.y,width:_.width,height:_.height,fill:getComputedStyle(ge).backgroundColor}).forEach(([R,K])=>z.setAttribute(R,K)),p.prepend(z),p.setAttribute("xmlns","http://www.w3.org/2000/svg"),new XMLSerializer().serializeToString(p)}function od(d,p){let g=document.createElement("a");g.href=URL.createObjectURL(d),g.download=p,g.click(),setTimeout(()=>URL.revokeObjectURL(g.href),2e3)}let sd=()=>(w.name??"diagram").replace(/[^\w.-]+/g,"-");function Oi(){return new Promise((d,p)=>{let g=new Image,x=2;g.onload=()=>{let y=document.createElement("canvas");y.width=Math.round(q.W*x),y.height=Math.round(q.H*x);let z=y.getContext("2d");z.scale(x,x),z.drawImage(g,0,0,q.W,q.H),d(y)},g.onerror=()=>p(new Error("the picture would not draw")),g.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Ci())})}let Ni=(d,p,g)=>new Promise((x,y)=>d.toBlob(z=>z?x(z):y(new Error("the browser made no image")),p,g));async function ld(d){let p=new Uint8Array(await(await Ni(d,"image/jpeg",.92)).arrayBuffer()),g=+q.W.toFixed(2),x=+q.H.toFixed(2),y=new TextEncoder,z=[],_=[],R=0,K=N=>{let F=typeof N=="string"?y.encode(N):N;z.push(F),R+=F.length},ae=(N,F)=>{_[N]=R,K(`${N} 0 obj
`),F(),K(`
endobj
`)},ne=`q ${g} 0 0 ${x} 0 0 cm /Im0 Do Q`;K(`%PDF-1.4
`),ae(1,()=>K("<< /Type /Catalog /Pages 2 0 R >>")),ae(2,()=>K("<< /Type /Pages /Kids [3 0 R] /Count 1 >>")),ae(3,()=>K(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${g} ${x}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>`)),ae(4,()=>K(`<< /Length ${ne.length} >>
stream
${ne}
endstream`)),ae(5,()=>{K(`<< /Type /XObject /Subtype /Image /Width ${d.width} /Height ${d.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.length} >>
stream
`),K(p),K(`
endstream`)});let ce=R;return K(`xref
0 6
0000000000 65535 f 
${[1,2,3,4,5].map(N=>String(_[N]).padStart(10,"0")+` 00000 n 
`).join("")}trailer
<< /Size 6 /Root 1 0 R >>
startxref
${ce}
%%EOF
`),new Blob(z,{type:"application/pdf"})}async function dd(d){let p=sd()+"."+d,g={svg:"SVG",png:"PNG",pdf:"PDF",md:"Markdown",txt:"text"}[d];Lt(`Preparing ${g}\u2026`,!0),await new Promise(x=>requestAnimationFrame(()=>setTimeout(x)));try{let x;d==="svg"?x=new Blob([Ci()],{type:"image/svg+xml"}):d==="png"?x=await Ni(await Oi(),"image/png"):d==="pdf"?x=await ld(await Oi()):d==="md"?x=new Blob([`${w.name?`# ${w.name}

`:""}\`\`\`mermaid
${w.src.replace(/\n?$/,`
`)}\`\`\`
`],{type:"text/markdown"}):x=new Blob([w.src],{type:"text/plain"}),od(x,p),Lt(`Saved ${p}`)}catch(x){Lt(`${g} failed: ${x.message}. SVG still works`)}}async function cd(d){if(d==="copy"){try{await navigator.clipboard.writeText(w.src),Lt("Mermaid copied")}catch{Lt("Copy was blocked by the browser")}return}if(d==="reset"){bt={},M.set(Wa(),bt),Ga(),te[C.mode].refresh(),Lt("Boxes back where the layout put them");return}if(d==="expand"){typeof w.expand=="function"?w.expand({...w,compact:!1,expand:!1}):pd();return}if(d==="panel")return Pi(u.classList.contains("dl-panel-off"));if(d==="raw")return fd(!u.classList.contains("dl-raw-on"));if(d==="close")return w.onClose?.();w.onTool?.(d,u.querySelector(`[data-act="${d}"]`))}se(".dl-acts").addEventListener("click",d=>{let p=d.target.closest("[data-export]");if(p){Nt(),dd(p.dataset.export);return}let g=d.target.closest("[data-act]");g&&cd(g.dataset.act)});function Nt(d){u.querySelectorAll(".dl-menu").forEach(p=>{p!==d&&(p.querySelector(".dl-menu-list").hidden=!0,p.querySelector(".dl-menu-btn").setAttribute("aria-expanded","false"))})}u.addEventListener("click",d=>{let p=d.target.closest(".dl-menu-btn");if(p){let g=p.closest(".dl-menu"),x=g.querySelector(".dl-menu-list");if(Nt(g),x.hidden=!x.hidden,p.setAttribute("aria-expanded",String(!x.hidden)),!x.hidden){let y=p.getBoundingClientRect(),z=x.offsetWidth,_=innerHeight-y.bottom>x.offsetHeight+12;Object.assign(x.style,{position:"fixed",top:(_?y.bottom+6:Math.max(8,y.top-6-x.offsetHeight))+"px",left:Math.max(8,Math.min(innerWidth-z-8,g.closest(".dl-opts")?y.left:y.right-z))+"px",right:"auto"})}return}d.target.closest(".dl-menu-list [data-v]")&&Nt()}),document.addEventListener("pointerdown",d=>{d.target.closest?.(".dl-menu")||Nt()},!0),document.addEventListener("scroll",()=>Nt(),!0);function Pi(d){u.classList.toggle("dl-panel-off",!d),se('[data-act="panel"]')?.setAttribute("aria-pressed",String(d)),M.set("panel",d)}let qi=d=>{u.style.setProperty("--dl-panel",Math.round(d)+"px")};M.get("panelW",0)&&qi(M.get("panelW",320)),!E&&M.get("panel",!0)===!1&&Pi(!1),se(".dl-resize").addEventListener("pointerdown",d=>{d.preventDefault();let p=se(".dl-main").getBoundingClientRect(),g=d.currentTarget;g.setPointerCapture(d.pointerId),u.classList.add("dl-resizing");let x=z=>qi(Math.max(240,Math.min(p.width*.6,p.right-z.clientX))),y=()=>{g.removeEventListener("pointermove",x),g.removeEventListener("pointerup",y),u.classList.remove("dl-resizing"),M.set("panelW",parseInt(u.style.getPropertyValue("--dl-panel"),10))};g.addEventListener("pointermove",x),g.addEventListener("pointerup",y)});function fd(d){let p=se(".dl-raw");d&&(p.textContent=w.src),p.hidden=!d,u.classList.toggle("dl-raw-on",d);let g=se('[data-act="raw"]');g.setAttribute("aria-pressed",String(d)),g.title=g.ariaLabel=d?"Show the diagram":"Show the mermaid text"}function pd(){let d=document.createElement("div");d.className="dl-modal";let p=document.createElement("div");d.append(p),document.body.append(d);let g=()=>{d.remove(),document.removeEventListener("keydown",x,!0)},x=y=>{y.key==="Escape"&&!y.target.closest?.("input")&&(y.stopPropagation(),g())};document.addEventListener("keydown",x,!0),d.addEventListener("pointerdown",y=>{y.target===d&&g()}),b(p,{...w,compact:!1,expand:!1,height:"100%"})}function tn(d){te[d]||(d="navigate"),C.mode=d,M.set("mode",d),u.querySelectorAll(".dl-modes [data-mode]").forEach(p=>p.setAttribute("aria-selected",String(p.dataset.mode===d))),et=null,Mi(),Fe.hov=null,te[d].enter()}function Ii(){ge.dataset.style=C.style,u.querySelectorAll("[data-opt]").forEach(d=>d.querySelectorAll("button[data-v]").forEach(p=>p.setAttribute(p.role==="menuitemradio"?"aria-checked":"aria-pressed",String(C[d.dataset.opt]===p.dataset.v))))}async function Di(d,p){if(C[d]=p,M.set(d,p),Ii(),d!=="style"){if(d==="edges"){for(let g of q.edges.keys())Va(g);Br();return}await Ua()&&(ar(!1),te[C.mode].enter())}}u.querySelector(".dl-modes")?.addEventListener("click",d=>{let p=d.target.closest("[data-mode]");p&&tn(p.dataset.mode)}),u.querySelector(".dl-opts").addEventListener("click",d=>{let p=d.target.closest("[data-opt] button[data-v]");p&&Di(p.closest("[data-opt]").dataset.opt,p.dataset.v)}),se(".dl-zoom").addEventListener("click",d=>{let p=d.target.closest("[data-z]");if(!p)return;let{w:g,h:x}=He();({in:()=>At(g/2,x/2,1.25),out:()=>At(g/2,x/2,.8),one:()=>At(g/2,x/2,1/P.k),width:()=>Ya(),all:()=>bi()})[p.dataset.z]()});let hd=d=>{if(c!==S||!u.isConnected||d.target.closest?.("input, textarea, [contenteditable]")||d.metaKey||d.ctrlKey||d.altKey||E&&!u.contains(document.activeElement)||u.closest(".dl-modal")==null&&document.querySelector(".dl-modal"))return;let{w:p,h:g}=He(),x=d.key,y=()=>{d.preventDefault(),d.stopPropagation()};if(x==="Escape"&&u.querySelector(".dl-menu-list:not([hidden])")){y(),Nt();return}if(x===h.find&&!E){y(),tt.focus();return}if(x==="Escape"&&(et||Fe.sel||Se.sel)){y(),et?Ja(null):te[C.mode].background();return}if(x===h.all)return y(),bi();if(x===h.width)return y(),Ya();if(x===h.in||x==="=")return y(),At(p/2,g/2,1.25);if(x===h.out)return y(),At(p/2,g/2,.8);C.mode==="walkthrough"&&(x==="ArrowRight"||x===" "?(y(),te.walkthrough.next()):x==="ArrowLeft"||x==="Backspace"?(y(),te.walkthrough.back()):/^[1-9]$/.test(x)&&(y(),te.walkthrough.next(+x-1)))};document.addEventListener("keydown",hd,!0),new MutationObserver(()=>{if(!u.isConnected)return;let d=u.dataset.tone;_r(),!H.flow&&d!==u.dataset.tone?Ua().then(p=>p&&ar(!1)):Br()}).observe(tr,{attributes:!0,attributeFilter:["data-theme"]}),new ResizeObserver(()=>{q.svg&&Kr()}).observe(ge);function ar(d){if(!E){let{w:z,h:_}=He(),R=Math.min(1.15,(z-64)/q.W,(_-120)/q.H);return R<zt?Ya(d):(P.k=R,P.x=(z-q.W*R)/2,P.y=56+(_-120-q.H*R)/2,Le(d))}let p=ge.clientWidth,g=Math.max(zt,Math.min(1,(p-32)/q.W)),x=matchMedia("(pointer: coarse)").matches?68:16,y=Math.min(Math.round(q.H*g+x+16),Math.round(innerHeight*.7));u.style.setProperty("--dl-height",`${y+se(".dl-top").offsetHeight+2}px`),P.k=g,P.x=Math.max(16,(p-q.W*g)/2),P.y=x,Le(d)}function rn(d){ge.querySelector(".dl-msg")?.remove(),ge.insertAdjacentHTML("beforeend",`<div class="dl-msg">Could not render this diagram: ${t(d?.message??d)}</div>`),w.onError?.(d)}return(async()=>{try{await Zl()}catch(g){rn(g);return}let d=se(".dl-subtitle"),p=(g,x)=>`${g} ${x}${g===1?"":"s"}`;d&&(d.textContent=[w.subtitle,H.flow?`${p(H.nodes.size,"step")}, ${p(H.edges.length,"link")}`:"Mermaid diagram"].filter(Boolean).join(" \xB7 ")),Ii(),await Ua()&&(ar(!1),tn(C.mode)),u.dataset.ready="1",w.onReady?.(q.svg)})(),{root:u,setMode:tn,setOpt:Di,view:C,fit:()=>ar(!0)}}window.MermaidLab={mount:b}})();var Al=`/* Mermaid lab: an interactive mermaid diagram viewer for pages on the kit.
   Colours come only from the kit's variables (colors.css); each step kind
   keeps its author's hue (--k) and gets fill, line and ink from the theme.
   Guide: conventions/pages.md, section "Diagrams". */
.dl { --dl-panel: 320px; --dl-gap: 8px; display: flex; flex-direction: column; height: var(--dl-height, 80vh); min-height: 420px; font-family: var(--kit-sans, system-ui, sans-serif); color: var(--text); background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-md); overflow: hidden; }
.dl.dl-full { border: 0; border-radius: 0; }

/* One bar: what it is, how to read it, how it is drawn, what to do with it. */
.dl-top { display: flex; align-items: center; gap: 8px 14px; flex-wrap: wrap; padding: 7px 10px; border-bottom: 1px solid var(--border); background: var(--surface); }
.dl-title { display: flex; align-items: center; gap: 9px; min-width: 0; margin-right: 4px; }
.dl-title-icon { display: grid; place-items: center; flex: none; width: 30px; height: 30px; border-radius: var(--radius-sm); background: color-mix(in oklab, var(--brand) 14%, var(--surface)); color: var(--brand); }
.dl-title-icon svg { width: 17px; height: 17px; }
.dl-title b { display: block; font: 600 13.5px/1.25 var(--kit-sans, inherit); color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 260px; }
.dl-title small { display: block; font-size: 11.5px; color: var(--dim); white-space: nowrap; }
.dl-modes { display: flex; gap: 2px; padding: 2px; border-radius: var(--radius-md); background: var(--surface-2); }
.dl-modes button { display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 10px; border: 0; border-radius: var(--radius-sm); background: none; color: var(--text-2); cursor: pointer; font: inherit; }
.dl-modes b { font: 500 12.5px var(--kit-sans, inherit); }
.dl-modes svg { width: 14px; height: 14px; }
.dl-modes button:hover { color: var(--text); }
.dl-modes button[aria-selected="true"] { background: var(--surface); color: var(--brand); box-shadow: var(--shadow-sm); }
.dl-opts { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dl-acts { display: flex; align-items: center; gap: 4px; margin-left: auto; }
.dl-seg { display: flex; align-items: center; }
.dl-seg button, .dl-act { display: inline-flex; align-items: center; justify-content: center; gap: 5px; height: 28px; min-width: 28px; padding: 0 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text-2); font: 500 12px var(--kit-sans, inherit); cursor: pointer; }
.dl-seg button { width: 30px; padding: 0; }
.dl-seg button:first-of-type { border-radius: var(--radius-sm) 0 0 var(--radius-sm); }
.dl-seg button:last-of-type { border-radius: 0 var(--radius-sm) var(--radius-sm) 0; }
.dl-seg button + button { border-left: 0; }
.dl-seg button[aria-pressed="true"], .dl-act[aria-pressed="true"] { background: color-mix(in oklab, var(--brand) 16%, var(--bg)); border-color: color-mix(in oklab, var(--brand) 50%, var(--border)); color: var(--brand); }
.dl-seg button + button[aria-pressed="true"] { box-shadow: -1px 0 0 color-mix(in oklab, var(--brand) 50%, var(--border)); }
.dl-act { border-radius: var(--radius-sm); }
.dl-act.dl-icon { width: 28px; padding: 0; }
.dl-act:hover, .dl-seg button:not([aria-pressed="true"]):hover { color: var(--text); background: var(--surface-2); }
.dl-seg svg, .dl-act svg { width: 15px; height: 15px; }
.dl-act[hidden] { display: none; }
.dl-act:disabled { opacity: .4; cursor: default; pointer-events: none; }
.dl button:focus-visible, .dl input:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }
.dl-act[data-act="close"] { border-color: transparent; background: none; margin-left: 4px; }

/* Menus: Colour and shapes, Download. */
.dl-menu { position: relative; }
.dl-menu-btn { gap: 2px; padding: 0 4px 0 7px; }
.dl-menu-btn .dl-caret { width: 12px; height: 12px; color: var(--dim); }
.dl-menu-btn[aria-expanded="true"] { background: var(--surface-2); color: var(--text); }
.dl-menu-list { position: absolute; z-index: 1000; top: calc(100% + 6px); right: 0; min-width: 250px; padding: 5px; border: 1px solid var(--border); border-radius: var(--radius-md); background: var(--surface); box-shadow: var(--shadow-md); }
.dl-opts .dl-menu-list { left: 0; right: auto; }
.dl-menu-list[hidden] { display: none; }
.dl-menu-list button { display: flex; align-items: center; gap: 10px; width: 100%; padding: 6px 8px; border: 0; border-radius: var(--radius-sm); background: none; color: var(--text); text-align: left; cursor: pointer; font: inherit; }
.dl-menu-list button:hover { background: var(--surface-2); }
.dl-menu-list button > svg { flex: none; width: 16px; height: 16px; color: var(--text-2); }
.dl-menu-list b { display: block; font: 500 13px/1.3 var(--kit-sans, inherit); }
.dl-menu-list small { display: block; font-size: 11.5px; color: var(--dim); }
.dl-menu-sec + .dl-menu-sec { margin-top: 4px; padding-top: 4px; border-top: 1px solid var(--border); }
.dl-menu-sec h4 { margin: 4px 8px 2px; font: 600 10.5px var(--kit-sans, inherit); letter-spacing: .06em; text-transform: uppercase; color: var(--dim); }
.dl-menu-sec button::before { content: ''; flex: none; width: 7px; height: 7px; border-radius: 50%; border: 1.5px solid var(--border); }
.dl-menu-sec button[aria-checked="true"]::before { background: var(--brand); border-color: var(--brand); }

.dl-main { position: relative; flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) var(--dl-panel); }
.dl.dl-nopanel .dl-main, .dl.dl-panel-off .dl-main { grid-template-columns: minmax(0, 1fr); }
.dl.dl-nopanel :is(.dl-panel, .dl-resize), .dl.dl-panel-off :is(.dl-panel, .dl-resize) { display: none; }
/* The panel's left edge drags to resize it. */
.dl-resize { position: absolute; z-index: 3; top: 0; bottom: 0; right: calc(var(--dl-panel) - 3px); width: 6px; cursor: col-resize; }
.dl-resize:hover, .dl-resizing .dl-resize { background: color-mix(in oklab, var(--brand) 40%, transparent); }
.dl-resizing { user-select: none; cursor: col-resize; }
/* The mermaid text, in place of the picture. */
.dl-raw { flex: 1; min-height: 0; overflow: auto; margin: 0; padding: 14px 16px; background: var(--bg); color: var(--text); font: 12.5px/1.55 var(--kit-mono, monospace); white-space: pre; tab-size: 2; }
.dl-raw[hidden] { display: none; }
.dl-raw-on .dl-main, .dl-raw-on :is(.dl-modes, .dl-opts, [data-act="reset"], [data-act="panel"]) { display: none; }
.dl-compact.dl-raw-on { height: auto; }
.dl-compact .dl-raw { max-height: 70vh; }


/* Stage: the diagram moves inside it; controls float over its corners. */
.dl-stage { position: relative; overflow: hidden; user-select: none; -webkit-user-select: none; background: var(--bg); background-image: radial-gradient(color-mix(in oklab, var(--text-3) 20%, transparent) 1px, transparent 1px); background-size: 22px 22px; cursor: grab; touch-action: none; outline: none; }
.dl-compact .dl-stage { touch-action: pan-y; }
.dl-stage.dl-panning { cursor: grabbing; }
.dl-stage.dl-dragging, .dl-stage.dl-dragging g.node { cursor: move !important; }
.dl-world { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform; }
.dl-world.dl-anim { transition: transform .38s cubic-bezier(.2, .7, .2, 1); }
.dl-world svg { display: block; overflow: visible; }
.dl-msg { position: absolute; inset: 0; display: grid; place-items: center; padding: 24px; color: var(--dim); font-size: 13px; text-align: center; }

.dl-float { position: absolute; z-index: 2; background: color-mix(in oklab, var(--surface) 94%, transparent); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-md); backdrop-filter: blur(6px); }
.dl-find { left: 12px; top: 12px; width: 240px; }
.dl-find input { width: 100%; box-sizing: border-box; height: 32px; padding: 0 30px 0 30px; border: 0; border-radius: var(--radius-md); background: transparent; color: var(--text); font: 13px var(--kit-sans, inherit); }
.dl-find > svg { position: absolute; left: 10px; top: 9px; width: 14px; height: 14px; color: var(--dim); }
.dl-find > kbd { position: absolute; right: 8px; top: 7px; }
.dl-find ul { list-style: none; margin: 0; padding: 4px; border-top: 1px solid var(--border); max-height: 280px; overflow: auto; }
.dl-find ul:empty { display: none; }
.dl-find li { display: flex; gap: 8px; align-items: baseline; padding: 5px 8px; border-radius: var(--radius-sm); cursor: pointer; font-size: 13px; color: var(--text-2); }
.dl-find li[aria-selected="true"], .dl-find li:hover { background: var(--surface-2); color: var(--text); }
.dl kbd { font: 500 10.5px var(--kit-mono, monospace); color: var(--dim); border: 1px solid var(--border); border-bottom-width: 2px; border-radius: 4px; padding: 0 4px; background: var(--bg); }
.dl-id { flex: none; font: 600 10.5px var(--kit-mono, monospace); color: var(--dim); background: var(--surface-2); border-radius: 4px; padding: 1px 5px; }

.dl-zoom { right: 12px; top: 12px; display: flex; align-items: center; padding: 3px; gap: 2px; }
.dl-zoom button { display: grid; place-items: center; height: 26px; min-width: 26px; padding: 0 6px; border: 0; border-radius: var(--radius-sm); background: none; color: var(--text-2); cursor: pointer; font: 500 12px var(--kit-sans, inherit); }
.dl-zoom button:hover { background: var(--surface-2); color: var(--text); }
.dl-zoom svg { width: 14px; height: 14px; }
.dl-zoom .dl-pct { min-width: 46px; font-variant-numeric: tabular-nums; }
.dl-zoom i { width: 1px; height: 16px; background: var(--border); margin: 0 3px; }

.dl-legend { left: 12px; bottom: 12px; padding: 4px; display: flex; flex-wrap: wrap; gap: 2px; max-width: calc(100% - 250px); }
.dl-chip { display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 9px 0 8px; border: 1px solid transparent; border-radius: 999px; background: none; color: var(--text-2); font: 500 12px var(--kit-sans, inherit); cursor: pointer; }
.dl-chip i { width: 10px; height: 10px; border-radius: 3px; background: color-mix(in oklab, var(--k) 22%, var(--surface)); border: 1.5px solid color-mix(in oklab, var(--k) 70%, var(--surface)); }
.dl-chip em { font-style: normal; color: var(--dim); font-variant-numeric: tabular-nums; }
.dl-chip:hover { background: var(--surface-2); }
.dl-chip[aria-pressed="true"] { border-color: color-mix(in oklab, var(--k) 60%, var(--surface)); background: color-mix(in oklab, var(--k) 12%, var(--surface)); color: var(--text); }
.dl-legend-note { flex-basis: 100%; padding: 2px 9px 4px; font-size: 12px; color: var(--text-2); }
.dl-legend-note:empty { display: none; }

.dl-mini { right: 12px; bottom: 12px; overflow: hidden; cursor: pointer; }
.dl-mini-svg svg { display: block; width: 100%; height: 100%; }
.dl-mini-svg :is(foreignObject, .edgeLabels, marker, .dl-guides) { display: none; }
.dl-mini-svg path[data-edge] { fill: none !important; }
.dl-mini-view { position: absolute; border: 1.5px solid var(--brand); background: color-mix(in oklab, var(--brand) 10%, transparent); border-radius: 3px; pointer-events: none; }
.dl-mini-dot { position: absolute; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 2px var(--surface); pointer-events: none; }
.dl-hint { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); z-index: 2; padding: 5px 12px; border-radius: 999px; background: var(--surface-2); color: var(--text-2); font-size: 12px; box-shadow: var(--shadow-sm); white-space: nowrap; pointer-events: none; }
.dl-hint:empty { display: none; }
.dl-toast { position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%); z-index: 3; padding: 6px 14px; border-radius: 999px; background: var(--text); color: var(--bg); font-size: 12.5px; box-shadow: var(--shadow-md); pointer-events: none; }
.dl-toast:empty { display: none; }
.dl-toast.dl-busy { display: flex; align-items: center; gap: 8px; }
.dl-toast.dl-busy::before { content: ''; width: 11px; height: 11px; border-radius: 50%; border: 2px solid color-mix(in oklab, var(--bg) 35%, transparent); border-top-color: var(--bg); animation: dl-spin .7s linear infinite; }
@keyframes dl-spin { to { transform: rotate(360deg); } }

/* ---- The diagram. Three styles share one set of slots. */
.dl-stage { --n-fill: var(--surface); --n-line: color-mix(in oklab, var(--text-3) 55%, var(--surface)); --n-ink: var(--text); --n-sub: var(--text-2); --n-w: 1px; --n-r: 10px; --n-rt: 16px;
  --n-shadow: drop-shadow(0 1px 1px color-mix(in oklab, var(--p-neutral-950) 6%, transparent)) drop-shadow(0 3px 8px color-mix(in oklab, var(--p-neutral-950) 7%, transparent));
  --e-line: color-mix(in oklab, var(--text-3) 75%, var(--surface)); }
.dl[data-tone="dark"] .dl-stage { --n-shadow: drop-shadow(0 2px 6px color-mix(in oklab, var(--p-neutral-950) 45%, transparent)); }
/* Soft: a pale wash of the kind's colour, a quiet line in the same hue. */
.dl-stage[data-style="soft"] g.node[data-k] { --n-fill: color-mix(in oklab, var(--k) 9%, var(--surface)); --n-line: color-mix(in oklab, var(--k) 48%, var(--surface)); }
.dl[data-tone="dark"] .dl-stage[data-style="soft"] g.node[data-k] { --n-fill: color-mix(in oklab, var(--k) 13%, var(--surface)); --n-line: color-mix(in oklab, var(--k) 42%, var(--surface)); }
/* Outline: plain cards, the kind shown only as its line. */
.dl-stage[data-style="outline"] { --n-r: 6px; --n-rt: 12px; }
.dl-stage[data-style="outline"] g.node[data-k] { --n-line: color-mix(in oklab, var(--k) 80%, var(--surface)); --n-w: 1.5px; }
/* Bold: solid kind colours with dark ink, like a sticky-note board. */
.dl-stage[data-style="bold"] { --n-w: 0px; --n-r: 12px; }
.dl-stage[data-style="bold"] g.node[data-k] { --n-fill: color-mix(in oklab, var(--k) 72%, var(--p-neutral-50)); --n-ink: var(--p-neutral-950); --n-sub: var(--p-neutral-800); }
.dl-stage[data-style="bold"] g.node:not([data-k]) { --n-fill: var(--surface-2); }

:is(.dl-world, .dl-mini-svg) g.node :is(rect, path, polygon, circle, ellipse) { fill: var(--n-fill) !important; stroke: var(--n-line) !important; stroke-width: var(--n-w) !important; stroke-linejoin: round; filter: none !important; }
:is(.dl-world, .dl-mini-svg) g.node rect { rx: var(--n-r); ry: var(--n-r); }
:is(.dl-world, .dl-mini-svg) g.node rect.dl-term { rx: var(--n-rt); ry: var(--n-rt); }
.dl-world g.node { filter: var(--n-shadow); cursor: pointer; }
/* Label: title line, then smaller detail lines, centred in the box. */
.dl-world g.node foreignObject > div { display: flex !important; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 100%; white-space: normal !important; }
.dl-world g.node :is(.nodeLabel, .nodeLabel *, span, p) { color: var(--n-ink) !important; fill: var(--n-ink) !important; }
.dl-world g.node .nodeLabel p { margin: 0; line-height: 1.35; }
.dl-world g.node .dl-t { display: block; font-weight: 600; font-size: 13.5px; line-height: 1.3; }
.dl-world g.node .dl-s { display: block; margin-top: 3px; font-size: 12px; line-height: 1.35; color: var(--n-sub) !important; }
/* Arrows: thin lines, small rounded heads that take the line's colour. */
:is(.dl-world, .dl-mini-svg) path[data-edge] { fill: none !important; stroke: var(--e-line) !important; stroke-width: 1.25px !important; stroke-dasharray: none !important; stroke-linejoin: round; stroke-linecap: round; }
.dl-world .dl-head { fill: var(--e-line); stroke: var(--e-line); stroke-width: 1; stroke-linejoin: round; }
.dl-world .dl-head.dl-on { fill: var(--brand); stroke: var(--brand); }
.dl-world .dl-head.dl-trail { fill: var(--accent); stroke: var(--accent); }
/* Edge labels are words on the line, not boxes: no border, the canvas colour behind them. */
.dl-world .edgeLabel :is(.labelBkg, span, p) { background: var(--bg) !important; color: var(--dim) !important; }
.dl-world .edgeLabel .labelBkg { font-size: 11.5px; font-weight: 500; border-radius: 4px; box-shadow: 0 0 0 2px var(--bg); }
.dl-world foreignObject { overflow: visible; }
.dl-world :is(g.node, path[data-edge], g.edgeLabel, .dl-head) { transition: opacity .18s ease; }
.dl-guides line { stroke: var(--accent); stroke-width: 1; stroke-dasharray: 4 3; }
/* A line under the pointer: its wide invisible twin catches the pointer; the line,
   its words and the two steps it joins light up over whatever else is shown. */
.dl-world .dl-ehit { fill: none; stroke: transparent; stroke-width: 14px; pointer-events: stroke; cursor: pointer; }
.dl-mini-svg .dl-ehit { display: none; }
.dl-world g.edgeLabel { cursor: pointer; }
.dl-world svg.dl-ehovering .dl-ehov { opacity: 1 !important; }
.dl-world path[data-edge].dl-ehov { stroke: var(--brand) !important; stroke-width: 2.25px !important; }
.dl-world .dl-head.dl-ehov { fill: var(--brand); stroke: var(--brand); }
.dl-world .edgeLabel.dl-ehov :is(.labelBkg, span, p) { color: var(--brand) !important; font-weight: 600; }
.dl-world g.node.dl-ehov :is(rect, path, polygon, circle, ellipse) { stroke: var(--brand) !important; stroke-width: 1.75px !important; }

/* Highlight: hover, focus, legend picks and the walkthrough share these. */
.dl-world svg.dl-dim :is(g.node, path[data-edge], g.edgeLabel, .dl-head):not(.dl-on) { opacity: .42; }
.dl-world svg.dl-hide :is(g.node, path[data-edge], g.edgeLabel, .dl-head):not(.dl-on) { opacity: .1; }
.dl-world svg.dl-hide g.node:not(.dl-on) { pointer-events: none; }
.dl-world path[data-edge].dl-on { stroke: var(--brand) !important; stroke-width: 1.75px !important; }
.dl-world path[data-edge].dl-trail { stroke: var(--accent) !important; stroke-width: 2px !important; }
.dl-world .edgeLabel.dl-on :is(.labelBkg, span, p) { color: var(--text) !important; }
.dl-world g.node.dl-sel :is(rect, path, polygon, circle, ellipse) { stroke: var(--brand) !important; stroke-width: 1.75px !important; }
.dl-world g.node.dl-cur :is(rect, path, polygon, circle, ellipse) { stroke: var(--accent) !important; stroke-width: 2px !important; }
.dl-world g.node.dl-hit :is(rect, path, polygon, circle, ellipse) { stroke: var(--brand) !important; stroke-width: 2px !important; }

/* Side panel: the picked step, where it goes, and what the doc says about it. */
.dl-panel { overflow: auto; border-left: 1px solid var(--border); background: var(--surface); padding: 14px 14px 32px; font-size: 13px; line-height: 1.45; color: var(--text-2); }
.dl-panel h3 { font: 600 10.5px var(--kit-sans, inherit); letter-spacing: .07em; text-transform: uppercase; color: var(--dim); margin: 18px 0 6px; }
.dl-panel p { margin: 0 0 8px; }
.dl-card { padding: 10px 12px; border-radius: var(--radius-md); border: 1px solid color-mix(in oklab, var(--k, var(--text-3)) 40%, var(--border)); background: color-mix(in oklab, var(--k, var(--text-3)) 7%, var(--surface)); }
.dl-card-top { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--dim); }
.dl-card-top i { width: 8px; height: 8px; border-radius: 2px; background: var(--k, var(--text-3)); }
.dl-card h2 { font: 600 15px/1.3 var(--kit-sans, inherit); color: var(--text); margin: 6px 0 2px; }
.dl-card .dl-sub { color: var(--text-2); font-size: 12.5px; }
.dl-card .dl-mean { margin-top: 6px; font-size: 12px; color: var(--dim); }
.dl-links { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 1px; }
.dl-links button { display: grid; grid-template-columns: 92px 1fr; gap: 8px; width: 100%; align-items: baseline; text-align: left; padding: 5px 6px; border: 0; border-radius: var(--radius-sm); background: none; color: var(--text); font: 13px var(--kit-sans, inherit); cursor: pointer; }
.dl-links button:hover { background: var(--surface-2); }
.dl-links small { color: var(--dim); font-size: 11.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dl-src { display: flex; flex-direction: column; gap: 8px; }
.dl-src section { border: 1px solid var(--border); border-radius: var(--radius-md); overflow: hidden; }
.dl-src header { display: flex; justify-content: space-between; gap: 8px; padding: 6px 10px; background: var(--surface-2); font-size: 11.5px; color: var(--text-2); }
.dl-src header a { color: var(--dim); text-decoration: none; }
.dl-src header a:hover { color: var(--brand); }
.dl-kv { display: grid; grid-template-columns: 92px 1fr; gap: 4px 10px; padding: 8px 10px; margin: 0; }
.dl-kv dt { color: var(--dim); font-size: 11.5px; padding-top: 1px; }
.dl-kv dd { margin: 0; color: var(--text); font-size: 12.5px; }
.dl-kv code, .dl-steps code { font: 11.5px var(--kit-mono, monospace); background: var(--surface-2); padding: 0 4px; border-radius: 3px; }
.dl-steps { list-style: none; margin: 0; padding: 8px 10px; display: flex; flex-direction: column; gap: 4px; font-size: 12.5px; color: var(--text); }
.dl-steps li { display: flex; gap: 6px; }
.dl-steps li::before { content: ''; flex: none; width: 4px; height: 4px; margin-top: 8px; border-radius: 50%; background: var(--text-3); }
.dl-more { border: 0; background: none; color: var(--brand); font: 500 12px var(--kit-sans, inherit); cursor: pointer; padding: 2px 0; }
.dl-scope { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 10px; }
.dl-scope button { height: 26px; padding: 0 10px; border: 1px solid var(--border); border-radius: 999px; background: none; color: var(--text-2); font: 500 12px var(--kit-sans, inherit); cursor: pointer; }
.dl-scope button[aria-pressed="true"] { background: var(--brand); border-color: var(--brand); color: var(--brand-content); }
.dl-choices { display: flex; flex-direction: column; gap: 6px; }
.dl-choice { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border: 1px solid var(--border); border-radius: var(--radius-md); background: var(--bg); color: var(--text); font: 500 13px var(--kit-sans, inherit); text-align: left; cursor: pointer; }
.dl-choice:hover { border-color: var(--brand); }
.dl-choice span { flex: 1; }
.dl-choice small { display: block; color: var(--dim); font-weight: 400; font-size: 11.5px; }
.dl-choice.dl-main-choice { border-color: color-mix(in oklab, var(--accent) 55%, var(--border)); }
.dl-nav { display: flex; gap: 6px; margin-top: 10px; }
.dl-btn { height: 28px; padding: 0 10px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg); color: var(--text-2); font: 500 12px var(--kit-sans, inherit); cursor: pointer; }
.dl-btn:hover { color: var(--text); }
.dl-btn:disabled { opacity: .45; cursor: default; }
.dl-trailbar { display: flex; flex-wrap: wrap; gap: 4px; }
.dl-trailbar button { padding: 1px 7px; border: 1px solid var(--border); border-radius: 999px; background: none; color: var(--text-2); font: 500 11px var(--kit-mono, monospace); cursor: pointer; }
.dl-trailbar button[aria-current="step"] { border-color: var(--accent); color: var(--text); }
.dl-empty { color: var(--dim); font-size: 12.5px; }
.dl-tip { margin-top: 18px; padding-top: 10px; border-top: 1px solid var(--border); font-size: 11.5px; color: var(--dim); }

/* A modal: the same viewer, filling the window. */
.dl-modal { position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; background: color-mix(in oklab, var(--p-neutral-950) 55%, transparent); }
.dl-modal > .dl { width: min(1600px, calc(100vw - 32px)); height: calc(100vh - 32px); box-shadow: var(--shadow-lg); }

/* Compact: a diagram inside a document. One slim toolbar, the drawing sized to fit. */
.dl.dl-compact { height: var(--dl-height, 240px); min-height: 0; }
.dl-compact .dl-top { padding: 6px 8px; }
.dl-compact .dl-modes, .dl-compact .dl-find, .dl-compact .dl-legend, .dl-compact .dl-mini { display: none; }
.dl-compact .dl-opts { gap: 6px; }
.dl-compact .dl-stage { cursor: default; }
.dl-compact :is(.dl-seg button, .dl-act) { height: 24px; font-size: 11.5px; }
.dl-compact .dl-act.dl-icon, .dl-compact .dl-seg button { width: 26px; }
.dl-compact .dl-menu-btn { width: auto; }
.dl-compact .dl-zoom { top: 8px; right: 8px; }
/* Under a finger every button is a fingertip. */
@media (pointer: coarse) {
  .dl-compact :is(.dl-seg button, .dl-act, .dl-zoom button) { width: auto; min-width: 44px; height: 44px; }
}
.dl-float[hidden] { display: none; }
/* Not a flowchart: mermaid draws it as it is, so the flowchart controls go. */
.dl-plain :is(.dl-opts, .dl-modes, .dl-find, .dl-legend, [data-act="reset"]) { display: none; }

@media (max-width: 900px) {
  .dl-main { grid-template-columns: 1fr; grid-template-rows: 1fr auto; }
  .dl-panel { border-left: 0; border-top: 1px solid var(--border); max-height: 40vh; }
  .dl-legend { max-width: calc(100% - 24px); bottom: auto; top: 54px; }
  .dl-find { width: calc(100% - 210px); }
}
@media (prefers-reduced-motion: reduce) { .dl-world.dl-anim { transition: none; } }
`;var hp=()=>window.MermaidLab,mp=`.dl{--bg:var(--s1);--surface:var(--s2);--surface-2:var(--s3);--border:var(--bd);
  --text:var(--tx);--text-2:var(--mt);--text-3:var(--dm);--dim:var(--dm);--brand:var(--ac);--brand-content:var(--tx-on-ac);
  --accent:var(--nc-orange);--radius-sm:var(--r-sm);--radius-md:10px;--shadow-sm:0 1px 2px rgb(var(--ink) / .14);
  --shadow-md:var(--pop-sh);--shadow-lg:var(--pop-sh);--p-neutral-950:#0b0d0f;--p-neutral-800:#2b3035;--p-neutral-50:#f7f8f9;
  --kit-sans:var(--font-text);--kit-mono:var(--mono)}
/* The card is the page's glass and its bar is one of bfb's: groups sit in a well, single buttons have no box. */
.dl,.dl-stage{background-color:transparent}
.dl-top{background:none;border-bottom-color:color-mix(in srgb,var(--bd) 55%,transparent)}
.dl-seg{gap:var(--sp-1);padding:var(--sp-1);border-radius:var(--r-md);background:var(--well)}
.dl-seg button,.dl-act{border:0;background:none}
.dl-seg button:is(:first-of-type,:last-of-type){border-radius:var(--r-sm)}
.dl-seg button[aria-pressed="true"],.dl-seg button + button[aria-pressed="true"],.dl-act[aria-pressed="true"]{background:var(--on);color:var(--ac);box-shadow:none}
.dl-act:hover,.dl-seg button:not([aria-pressed="true"]):hover{background:var(--hover);color:var(--tx)}`,Cl=!1;function gp(){if(Cl)return;Cl=!0;let t=document.createElement("style");t.id="fe-diagram-lab-css",t.textContent=Al+mp,document.head.append(t)}var di="diagram-view-v1",Tt=null,Ol=null;function up(){return Ol??=chrome.storage.local.get(di).then(t=>{Tt=t[di]??{}}).catch(()=>{Tt={}}),Ol}var Nl=t=>t.startsWith("pos-")||t==="dir",vp=t=>({get:(e,r)=>(Nl(e)?Tt?.[`${t}:${e}`]:Tt?.[e])??r,set:(e,r)=>{Tt&&(Tt[Nl(e)?`${t}:${e}`:e]=r,chrome.storage.local.set({[di]:Tt}).catch(()=>{}))}}),Ir="diagram-cache-v2",bp={async get(t){try{return((await chrome.storage.local.get(Ir))[Ir]??{})[t]??null}catch{return null}},set(t,e){typeof e=="string"&&e.length>3e5||chrome.storage.local.get(Ir).then(r=>{let a=r[Ir]??{};delete a[t],a[t]=e;let n=Object.keys(a);for(let i of n.slice(0,Math.max(0,n.length-60)))delete a[i];return chrome.storage.local.set({[Ir]:a})}).catch(()=>{})}},xp=async()=>(await import(chrome.runtime.getURL("vendor-mermaid.js"))).default,wp=t=>{let e=5381;for(let r=0;r<t.length;r++)e=(e<<5)+e+t.charCodeAt(r)|0;return(e>>>0).toString(36)+t.length.toString(36)};async function Pl(t,e){if(gp(),await up(),!t.isConnected)return;let r=wp(e.src);hp().mount(t,{...e,key:r,store:vp(r),cache:bp,mermaid:xp,themeHost:document.getElementById("fe")??document.documentElement})}var yp=gt(Cs,["dark","light","system"],"dark");function ql(){return yp.get()}var kp=()=>matchMedia("(prefers-color-scheme: dark)").matches;function Sp(t){return t==="system"?kp()?"dark":"light":t}var j1=st("bfb-app-icon","classic");var ci="-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",de=(t,e,r,a=ci)=>({id:t,name:e,stack:`${r},${a}`}),Ep=[{id:"system",name:"System",stack:ci},de("inter","Inter","Inter"),de("manrope","Manrope","Manrope"),de("open-sans","Open Sans","'Open Sans'"),de("avenir","Avenir Next","'Avenir Next',Avenir"),de("helvetica","Helvetica Neue","'Helvetica Neue',Helvetica"),de("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),de("seravek","Seravek","Seravek"),de("charter","Charter","Charter","Georgia,serif"),de("iowan","Iowan Old Style","'Iowan Old Style'","Georgia,serif")],Mp=[{id:"system",name:"System",stack:ci},de("inter","Inter","Inter"),de("montserrat","Montserrat","Montserrat"),de("avenir","Avenir Next","'Avenir Next',Avenir"),de("futura","Futura","Futura"),de("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),de("gill","Gill Sans","'Gill Sans'"),de("editorial","Editorial","'PP Editorial Old'","Georgia,serif"),de("charter","Charter","Charter","Georgia,serif"),de("baskerville","Baskerville","Baskerville","Georgia,serif")],Dr="Menlo,Consolas,monospace",$p=[{id:"system",name:"System mono",stack:`'SF Mono',${Dr}`},de("jetbrains","JetBrains Mono","'JetBrains Mono'",Dr),de("fira","Fira Code","'Fira Code'",Dr),de("source","Source Code Pro","'Source Code Pro'",Dr),de("google","Google Sans Code","'Google Sans Code'",Dr)],Tp={text:st("bfb-font-text","system"),head:st("bfb-font-head","rounded"),code:st("bfb-font-code","system")},Lp={text:Ep,head:Mp,code:$p},zp={text:"--font-text",head:"--font-head",code:"--mono"};function Ap(t){t.dataset.palette=Ps(),t.dataset.sky=qs(),t.dataset.glow=Is(),t.dataset.motion=Ds()}function Il(t,e){document.documentElement.style.setProperty("--ui-text-scale",String((e.readerSize||15)/15)),t.style.setProperty("--rd-lh",String(e.readerLineHeight||1.65)),t.style.setProperty("--rd-code",`${e.readerCodeSize||13}px`),Cp(t),Ap(t),t.dataset.mode=ql(),t.dataset.theme=Sp(ql())}function Cp(t){for(let e of["text","head","code"]){let r=Lp[e];t.style.setProperty(zp[e],(r.find(a=>a.id===Tp[e].get())??r[0]).stack)}}function ja(t,e="application/zip"){let r=new TextEncoder,a=[],n=[],i=0;for(let l of t){let c=r.encode(l.name),h=typeof l.data=="string"?r.encode(l.data):l.data,m=Qn(h),f=new DataView(new ArrayBuffer(30));f.setUint32(0,67324752,!0),f.setUint16(4,20,!0),f.setUint16(8,0,!0),f.setUint32(14,m,!0),f.setUint32(18,h.length,!0),f.setUint32(22,h.length,!0),f.setUint16(26,c.length,!0);let v=new DataView(new ArrayBuffer(46));v.setUint32(0,33639248,!0),v.setUint16(4,20,!0),v.setUint16(6,20,!0),v.setUint32(16,m,!0),v.setUint32(20,h.length,!0),v.setUint32(24,h.length,!0),v.setUint16(28,c.length,!0),v.setUint32(42,i,!0),a.push(new Uint8Array(f.buffer),c,h),n.push(new Uint8Array(v.buffer),c),i+=30+c.length+h.length}let o=n.reduce((l,c)=>l+c.length,0),s=new DataView(new ArrayBuffer(22));return s.setUint32(0,101010256,!0),s.setUint16(8,t.length,!0),s.setUint16(10,t.length,!0),s.setUint32(12,o,!0),s.setUint32(16,i,!0),new Blob([...a,...n,new Uint8Array(s.buffer)],{type:e})}var hi="http://schemas.openxmlformats.org/wordprocessingml/2006/main",jr="http://schemas.openxmlformats.org/officeDocument/2006/relationships",_a=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,""),Dl={"tok-str":"0A7D33","tok-kw":"CF222E","tok-type":"1B7C83","tok-builtin":"953800","tok-lit":"8250DF","tok-num":"9A6700","tok-var":"8250DF","tok-deco":"9A6700","tok-fn":"8250DF","tok-regex":"116329","tok-key":"0550AE","tok-section":"8250DF","tok-add":"1A7F37","tok-del":"CF222E","tok-cmt":"57606A"},pi=class{constructor(){this.body=[];this.rels=[];this.media=[];this.relN=0;this.picN=0}rel(e,r,a=!1){let n=`rId${100+ ++this.relN}`;return this.rels.push(`<Relationship Id="${n}" Type="${jr}/${e}" Target="${_a(r)}"${a?' TargetMode="External"':""}/>`),n}runs(e,r={}){let a="";for(let n of e.childNodes){if(n.nodeType===Node.TEXT_NODE){a+=this.run(n.textContent??"",r);continue}if(!(n instanceof HTMLElement)||n.hidden)continue;let i=n.tagName;if(i==="BR"){a+="<w:r><w:br/></w:r>";continue}if(i==="IMG"){a+=this.picture(n);continue}if(i==="INPUT"&&n.type==="checkbox"){a+=this.run(n.checked?"\u2611 ":"\u2610 ",r);continue}let o=[...n.classList].find(l=>Dl[l]),s={...r,b:r.b||i==="STRONG"||i==="B",i:r.i||i==="EM"||i==="I"||n.classList.contains("tok-cmt"),s:r.s||i==="DEL"||i==="S",code:r.code||i==="CODE",color:o?Dl[o]:r.color};if(i==="A"&&n.href&&!r.link){let l=n.getAttribute("href")??"";if(l.startsWith("#")){a+=this.runs(n,s);continue}let c=this.rel("hyperlink",n.href,!0);a+=`<w:hyperlink r:id="${c}">${this.runs(n,{...s,link:l})}</w:hyperlink>`;continue}a+=this.runs(n,s)}return a}run(e,r){if(!e)return"";let a=[r.b&&"<w:b/>",r.i&&"<w:i/>",r.s&&"<w:strike/>",r.code&&'<w:rFonts w:ascii="Menlo" w:hAnsi="Menlo" w:cs="Menlo"/>',r.code&&!r.color&&!r.link&&'<w:shd w:val="clear" w:color="auto" w:fill="F0F2F4"/>',r.link?'<w:color w:val="0B5F5C"/><w:u w:val="single"/>':r.color&&`<w:color w:val="${r.color}"/>`,r.code&&'<w:sz w:val="19"/>'].filter(Boolean).join("");return e.split(`
`).map((n,i)=>(i?"<w:r><w:br/></w:r>":"")+`<w:r>${a?`<w:rPr>${a}</w:rPr>`:""}<w:t xml:space="preserve">${_a(n)}</w:t></w:r>`).join("")}para(e,r=""){this.body.push(`<w:p>${r?`<w:pPr>${r}</w:pPr>`:""}${e}</w:p>`)}picture(e){let r=/^data:image\/(png|jpeg);base64,(.*)$/.exec(e.getAttribute("src")??"");if(!r)return this.run(e.alt?`[${e.alt}]`:"",{i:!0});let a=r[1]==="jpeg"?"jpg":"png",n=`image${++this.picN}.${a}`;this.media.push({name:n,data:Uint8Array.from(atob(r[2]),f=>f.charCodeAt(0))});let i=this.rel("image",`media/${n}`),o=Number(e.getAttribute("width"))||600,s=Number(e.getAttribute("height"))||400,l=Math.min(1,fi/15/o),c=Math.round(o*l*9525),h=Math.round(s*l*9525),m=this.picN;return`<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${c}" cy="${h}"/><wp:docPr id="${m}" name="Picture ${m}" descr="${_a(e.alt||"")}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${m}" name="${n}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${i}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${c}" cy="${h}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`}blocks(e,r={}){let a=r.quote?'<w:pStyle w:val="Quote"/>':"",n="",i=()=>{n.trim()&&this.para(n,a),n=""};for(let o of e.childNodes){if(o.nodeType===Node.TEXT_NODE){o.textContent?.trim()&&(n+=this.run(o.textContent,{}));continue}if(!(o instanceof HTMLElement)||o.hidden)continue;let s=o.tagName;if(/^H[1-6]$/.test(s)){i(),this.para(this.runs(o),`<w:pStyle w:val="Heading${s[1]}"/>`);continue}if(s==="P"){i(),this.para(this.runs(o),a);continue}if(s==="UL"||s==="OL"){i(),this.list(o,s==="OL",(r.list?.level??-1)+1,r.quote);continue}if(s==="BLOCKQUOTE"){i(),this.blocks(o,{quote:!0});continue}if(s==="HR"){i(),this.para("",'<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="C5D2D8"/></w:pBdr>');continue}if(s==="TABLE"){i(),this.table(o);continue}if(s==="PRE"){i(),this.code(o);continue}if(s==="IMG"){i(),this.para(this.picture(o),'<w:jc w:val="center"/>');continue}if(/^(STRONG|EM|B|I|CODE|A|SPAN|DEL|S|BR|INPUT)$/.test(s)){let l=document.createElement("span");l.append(o.cloneNode(!0)),n+=this.runs(l);continue}i(),this.blocks(o,r)}i()}list(e,r,a,n){let i=r?2:1;for(let o of e.children){if(o.tagName!=="LI"||o.hidden)continue;let s=document.createElement("div"),l=[];for(let h of[...o.childNodes])h instanceof HTMLElement&&/^(UL|OL|PRE|TABLE|BLOCKQUOTE|DIV)$/.test(h.tagName)||h instanceof HTMLElement&&h.tagName==="P"&&s.childNodes.length?l.push(h):s.append(h.cloneNode(!0));let c=s.querySelector(":scope > p");this.para(this.runs(c??s),`<w:pStyle w:val="ListParagraph"/><w:numPr><w:ilvl w:val="${Math.min(a,8)}"/><w:numId w:val="${i}"/></w:numPr>`);for(let h of l)if(h.tagName==="UL"||h.tagName==="OL")this.list(h,h.tagName==="OL",a+1,n);else{let m=document.createElement("div");m.append(h.cloneNode(!0)),this.blocks(m,{list:{ordered:r,level:a},quote:n})}}}code(e){let r=e.querySelectorAll(":scope > .fe-md-l"),a=r.length?[...r]:[e];for(let n of a){let i=n.cloneNode(!0),o=i.lastChild;o?.nodeType===Node.TEXT_NODE&&(o.textContent=o.textContent.replace(/\n$/,"")),this.para(this.runs(i)||"<w:r><w:t></w:t></w:r>",'<w:pStyle w:val="Code"/>')}}table(e){let r=[...e.rows].filter(l=>!l.hidden),a=Math.max(1,...r.map(l=>l.cells.length)),n=Array.from({length:a},(l,c)=>Math.min(60,Math.max(4,...r.map(h=>(h.cells[c]?.textContent??"").trim().length)))),i=n.reduce((l,c)=>l+c,0),o=n.map(l=>Math.floor(fi*l/i)),s=[`<w:tbl><w:tblPr><w:tblStyle w:val="Grid"/><w:tblW w:w="${fi}" w:type="dxa"/>${_l}<w:tblLayout w:type="fixed"/><w:tblLook w:val="04A0" w:firstRow="1"/></w:tblPr><w:tblGrid>${o.map(l=>`<w:gridCol w:w="${l}"/>`).join("")}</w:tblGrid>`];r.forEach(l=>{let c=l.parentElement?.tagName==="THEAD";s.push(`<w:tr>${c?"<w:trPr><w:tblHeader/></w:trPr>":""}`);for(let[h,m]of[...l.cells].entries())s.push(`<w:tc><w:tcPr><w:tcW w:w="${o[h]}" w:type="dxa"/>${c?'<w:shd w:val="clear" w:color="auto" w:fill="EEF2F4"/>':""}</w:tcPr><w:p>${this.runs(m,{b:c})}</w:p></w:tc>`);for(let h=l.cells.length;h<a;h++)s.push("<w:tc><w:p/></w:tc>");s.push("</w:tr>")}),s.push("</w:tbl>"),this.body.push(s.join("")),this.para("")}},fi=12240-2*864,_l=`<w:tblBorders>${["top","left","bottom","right","insideH","insideV"].map(t=>`<w:${t} w:val="single" w:sz="4" w:space="0" w:color="D6DDE2"/>`).join("")}</w:tblBorders>`,Op=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="${hi}">
<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="22"/><w:color w:val="1A1A1A"/></w:rPr></w:rPrDefault>
<w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/></w:rPr></w:style>
${[[1,36],[2,30],[3,26],[4,23],[5,22],[6,22]].map(([t,e])=>`<w:style w:type="paragraph" w:styleId="Heading${t}"><w:name w:val="heading ${t}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="${t<=2?360:240}" w:after="120"/><w:outlineLvl w:val="${t-1}"/></w:pPr><w:rPr><w:b/><w:sz w:val="${e}"/>${t>=5?'<w:color w:val="4A5A64"/>':""}</w:rPr></w:style>`).join(`
`)}
<w:style w:type="paragraph" w:styleId="ListParagraph"><w:name w:val="List Paragraph"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="60"/><w:contextualSpacing/></w:pPr></w:style>
<w:style w:type="paragraph" w:styleId="Quote"><w:name w:val="Quote"/><w:basedOn w:val="Normal"/><w:pPr><w:pBdr><w:left w:val="single" w:sz="18" w:space="8" w:color="C5D2D8"/></w:pBdr><w:ind w:left="240"/></w:pPr><w:rPr><w:color w:val="4A5A64"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Code"><w:name w:val="Code"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/><w:shd w:val="clear" w:color="auto" w:fill="F3F5F7"/><w:ind w:left="120" w:right="120"/></w:pPr><w:rPr><w:rFonts w:ascii="Menlo" w:hAnsi="Menlo" w:cs="Menlo"/><w:sz w:val="19"/></w:rPr></w:style>
<w:style w:type="table" w:styleId="Grid"><w:name w:val="Table Grid"/><w:tblPr>${_l}<w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:pPr><w:spacing w:after="0"/></w:pPr></w:style>
</w:styles>`,jl=(t,e)=>{let r=["\u2022","\u25E6","\u25AA"],a=t?["decimal","lowerLetter","lowerRoman"][e%3]:"bullet",n=t?`%${e+1}.`:r[e%3];return`<w:lvl w:ilvl="${e}"><w:start w:val="1"/><w:numFmt w:val="${a}"/><w:lvlText w:val="${n}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="${360*(e+1)+360}" w:hanging="360"/></w:pPr></w:lvl>`},Np=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:numbering xmlns:w="${hi}">
<w:abstractNum w:abstractNumId="0">${Array.from({length:9},(t,e)=>jl(!1,e)).join("")}</w:abstractNum>
<w:abstractNum w:abstractNumId="1">${Array.from({length:9},(t,e)=>jl(!0,e)).join("")}</w:abstractNum>
<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>
<w:num w:numId="2"><w:abstractNumId w:val="1"/></w:num>
</w:numbering>`;function Rl(t,e){let r=new pi;r.blocks(t);let a=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="${hi}" xmlns:r="${jr}" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><w:body>${r.body.join("")}<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="864" w:right="864" w:bottom="864" w:left="864" w:header="432" w:footer="432" w:gutter="0"/></w:sectPr></w:body></w:document>`,n="http://schemas.openxmlformats.org/package/2006",i=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="${n}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpg" ContentType="image/jpeg"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>
<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`,o=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${n}/relationships"><Relationship Id="rId1" Type="${jr}/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="${n}/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`,s=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${n}/relationships"><Relationship Id="rId1" Type="${jr}/styles" Target="styles.xml"/><Relationship Id="rId2" Type="${jr}/numbering" Target="numbering.xml"/>${r.rels.join("")}</Relationships>`,l=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="${n}/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${_a(e)}</dc:title><dcterms:created xsi:type="dcterms:W3CDTF">${new Date().toISOString().replace(/\.\d+Z$/,"Z")}</dcterms:created></cp:coreProperties>`;return ja([{name:"[Content_Types].xml",data:i},{name:"_rels/.rels",data:o},{name:"word/document.xml",data:a},{name:"word/styles.xml",data:Op},{name:"word/numbering.xml",data:Np},{name:"word/_rels/document.xml.rels",data:s},{name:"docProps/core.xml",data:l},...r.media.map(c=>({name:`word/media/${c.name}`,data:c.data}))],"application/vnd.openxmlformats-officedocument.wordprocessingml.document")}var Ra=`--bg:#fff;--s1:#fff;--s2:#f3f5f7;--s3:#e7ebee;--bd:#d6dde2;--bd2:#bcc7ce;--tx:#111;--mt:#4a5a64;--dm:#66757e;
    --ac:#0b5f5c;--tx-on-ac:#fff;--card:#fff;--side:#fff;
    --nc-red:#c92a2a;--nc-orange:#c25e00;--nc-yellow:#9c7400;--nc-green:#237032;--nc-teal:#0a7563;--nc-blue:#1864ab;--nc-purple:#5f3dc4;--nc-pink:#a61e4d;
    --syn-str:#0a7d33;--syn-kw:#cf222e;--syn-type:#1b7c83;--syn-builtin:#953800;--syn-lit:#8250df;--syn-num:#9a6700;--syn-var:#8250df;
    --syn-deco:#9a6700;--syn-fn:#8250df;--syn-regex:#116329;--syn-key:#0550ae;--syn-section:#8250df;--syn-add:#1a7f37;--syn-del:#cf222e`,W1=`
.fe-ink-light,.fe-ink-light *{${Ra}}
@media print{
  @page{margin:16mm 14mm}
  /* Every rule below reads these tokens. */
  html:has(#fe.fe-file-page),#fe.fe-file-page,#fe.fe-file-page *{${Ra}}
  html:has(#fe.fe-file-page),html:has(#fe.fe-file-page) body{background:#fff!important;height:auto!important;overflow:visible!important}
  /* The glass, its edge and its shadow belong to the screen. */
  #fe.fe-file-page::before,#fe.fe-file-page::after,#fe.fe-file-page :has(#fe-page)::before,#fe.fe-file-page :has(#fe-page)::after,#fe-page::before,#fe-page::after{display:none!important}
  #fe.fe-file-page :is(.node,rect,svg){filter:none!important;box-shadow:none!important}
  /* Only the chain of boxes that holds the page stays, laid out as plain blocks so it runs onto as many sheets as it needs. */
  html:has(#fe.fe-file-page) body > :not(:has(#fe-page)),
  #fe.fe-file-page :not(:has(#fe-page)):not(#fe-page):not(#fe-page *){display:none!important}
  #fe.fe-file-page,#fe.fe-file-page :has(#fe-page),#fe.fe-file-page #fe-page{
    display:block!important;position:static!important;height:auto!important;min-height:0!important;max-height:none!important;
    width:auto!important;max-width:none!important;overflow:visible!important;margin:0!important;padding:0!important;
    border:0!important;border-radius:0!important;box-shadow:none!important;background:none!important;container-type:normal!important;transform:none!important}
  #fe-page .fe-md{max-width:none!important;margin:0!important;padding:0!important;font-size:11pt;line-height:1.5;color:#111}
  #fe-page .fe-md a{color:var(--ac);text-decoration:underline}
  /* Blocks keep together where they can; headings stay with what follows. */
  #fe-page .fe-md :is(h1,h2,h3,h4,h5,h6){break-after:avoid}
  #fe-page .fe-md :is(.fe-md-code,.fe-md-mermaid,blockquote,img,figure,tr){break-inside:avoid}
  #fe-page .fe-md :is(.fe-md-tablewrap,.fe-md-code pre){overflow:visible!important;max-height:none!important}
  #fe-page .fe-md .fe-md-code pre,#fe-page .fe-md-l,#fe-page .fe-cl-t{white-space:pre-wrap!important;overflow-wrap:anywhere}
  #fe-page .fe-md-code pre{width:auto!important}
  #fe-page .fe-md table{width:100%!important}
  /* Controls on the page have no use on paper. */
  #fe-page :is(.btn,.fe-md-copy,.fe-md-anchor,.fe-blk-x,.fe-dv-more,.fe-dir-views,.fe-dir-next-more){display:none!important}
  /* State pills, meters and row edges are colour; keep it even with background graphics off. */
  #fe-page,#fe-page *{print-color-adjust:exact;-webkit-print-color-adjust:exact}
  #fe-page .fe-dv-clamp-in{max-height:none!important;-webkit-line-clamp:unset!important;display:block!important;overflow:visible!important}
  /* A diagram prints as its picture alone, at its own size up to the page width. */
  #fe-page .fe-md-mermaid :is(.dl-top,.dl-float,.dl-hint,.dl-toast,.dl-resize,.dl-panel,.dl-raw,.dl-msg){display:none!important}
  #fe-page .fe-md-mermaid :is(.dl,.dl-main,.dl-stage){height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;position:static!important;border:0!important;background:none!important;box-shadow:none!important}
  #fe-page .fe-md-mermaid .dl-world{position:static!important;transform:none!important}
  #fe-page .fe-md-mermaid .dl-world > svg{display:block;max-width:100%!important;height:auto!important;margin:0 auto}
  /* A doc read in tabs prints whole. */
  #fe-page [data-tab-off]{display:revert!important}
  #fe-page .fe-tabs-foot{display:none!important}
  #fe-page .fe-md-fm .fe-fm-ico{display:none!important}
  /* Comment marks and hover washes are screen-only. */
  #fe-page [data-cm]::after{display:none!important}
}`;function Pp(t){let e=[],r=0,a="",n=0;for(let i=0;i<t.length;i++){let o=t[i];if(a){o===a&&(a="");continue}o==='"'||o==="'"?a=o:o==="("||o==="["?r++:o===")"||o==="]"?r--:o===","&&!r&&(e.push(t.slice(n,i).trim()),n=i+1)}return[...e,t.slice(n).trim()].filter(Boolean)}var qp=new Set(["color","font","font-family","font-size","font-weight","line-height","letter-spacing","text-rendering","-webkit-font-smoothing"]),Ip=/:(?:hover|focus-visible|focus-within|focus|active|visited|target)(?![\w-])/g;function Dp(t,e=document.styleSheets){let r=t.querySelector(".fe-md"),a=o=>{try{let s=t.querySelectorAll(o.replace(/::[\w-]+(?:\([^)]*\))?/g,"").replace(Ip,"")||"*");if(!s.length)return"";for(let l of s)if(r.contains(l))return"doc";return"frame"}catch{return""}},n=o=>{let s="";for(let l of o)if(l instanceof CSSStyleRule){let c=[],h=[];for(let v of Pp(l.selectorText)){let k=a(v);k==="doc"?c.push(v):k&&h.push(v)}let m=l.cssText.slice(l.cssText.indexOf("{"));c.length&&(s+=`${c.join(",")}${m}
`);let f=h.length?[...l.style].filter(v=>v.startsWith("--")||qp.has(v)).map(v=>`${v}:${l.style.getPropertyValue(v)}`):[];f.length&&(s+=`${h.join(",")}{${f.join(";")}}
`)}else if(l instanceof CSSMediaRule||l instanceof CSSSupportsRule||l instanceof CSSContainerRule){if(l instanceof CSSMediaRule&&/print/.test(l.conditionText))continue;let c=n(l.cssRules);c&&(s+=`${l.cssText.slice(0,l.cssText.indexOf("{"))}{
${c}}
`)}return s},i="";for(let o of e)try{i+=n(o.cssRules)}catch{}return i}function mi(t,e){let r=new URL(t),a=new URL(e,t);if(r.protocol!==a.protocol||r.host!==a.host)return a.href;if(r.pathname===a.pathname)return a.hash||"#";let n=r.pathname.split("/").slice(0,-1),i=a.pathname.split("/");for(;n.length&&i.length>1&&n[0]===i[0];)n.shift(),i.shift();let o="../".repeat(n.length)+i.join("/");return(!o||/^[^/]*:/.test(o)?"./":"")+o+a.search+a.hash}var jp=()=>{try{return new Intl.Locale(navigator.language).region}catch{return""}},_p=t=>`"${t.replace(/[\\"]/g,"\\$&").replace(/\s+/g," ")}"`,Rp=t=>`
@page{size:${/^(US|CA|MX)$/.test(jp()??"")?"letter":"A4"};margin:17mm 17mm 19mm;
  @bottom-left{content:${_p(t.length>80?t.slice(0,79)+"\u2026":t)};font:8pt -apple-system,system-ui,sans-serif;color:#66757e}
  @bottom-right{content:counter(page) " / " counter(pages);font:8pt -apple-system,system-ui,sans-serif;color:#66757e}}
@media print{
  html,body,#fe,#fe-page{background:#fff!important;box-shadow:none!important}
  #fe{${Ra};color-scheme:light;padding:0;min-height:0}
  #fe *{print-color-adjust:exact;-webkit-print-color-adjust:exact}
  .bfb-toc{display:none}
  .bfb-wrap.bfb-wrap{display:block;max-width:none}
  #fe-page{border-radius:0}
  #fe-page#fe-page > .fe-md{max-width:none;padding:0;font-size:10.5pt;line-height:1.5}
  #fe-page :is(h1,h2,h3,h4,h5,h6){break-after:avoid}
  #fe-page .fe-md > h1:first-child{margin-top:0}
  #fe-page .fe-md > .fe-md-fm + h1{margin-top:.8em}
  #fe-page :is(p,li){orphans:3;widows:3}
  #fe-page :is(.bfb-fig,.fe-md-alert,.fe-md-fm,blockquote,img,tr){break-inside:avoid}
  #fe-page .fe-md-pre{font-size:8.5pt;line-height:1.5;white-space:pre-wrap!important;overflow:visible!important;overflow-wrap:anywhere;max-height:none!important;width:auto!important;min-width:0!important}
  #fe-page .fe-md-l{white-space:pre-wrap!important;width:auto!important;min-width:0!important}
  #fe-page .fe-md-l{padding-left:3.2em;text-indent:-3.2em}
  #fe-page .fe-md-l::before{text-indent:0}
  #fe-page .bfb-fig{padding:8px;background:#fff}
  #fe-page .fe-md-tablewrap{display:block;overflow:visible!important;width:auto!important;max-width:none!important;border:0!important;border-radius:0!important;box-shadow:none!important}
  #fe-page .fe-md-table{width:100%!important;font-size:9.5pt;border:0!important;border-collapse:collapse}
  #fe-page .fe-md-table thead{display:table-header-group}
  #fe-page .fe-md-table :is(th,td){white-space:normal;position:static;border:0;border-bottom:.5pt solid var(--bd)}
  #fe-page a{color:var(--ac)}
  .fe-md-anchor{display:none}
}`,Hp=`
#fe{min-height:0;background-attachment:scroll}
.bfb-toc{display:none}
.bfb-wrap.bfb-wrap{display:block}
#fe-page :is(.fe-md-pre,.fe-md-l){white-space:pre-wrap!important;overflow:visible!important;overflow-wrap:anywhere;max-height:none!important;width:auto!important;min-width:0!important}
#fe-page .fe-md-l{padding-left:3.2em;text-indent:-3.2em}#fe-page .fe-md-l::before{text-indent:0}
#fe-page .fe-md-tablewrap{overflow:visible!important}
#fe-page .fe-md-table{width:100%!important}
#fe-page .fe-md-table :is(th,td){white-space:normal;position:static;overflow-wrap:anywhere}`,Fp=(t,e,r)=>`
*{box-sizing:border-box}
html{color-scheme:${t};background:${e};-webkit-text-size-adjust:100%;scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0}
#fe{min-height:100vh;padding:clamp(0px,2vw,24px);background:${r};background-attachment:fixed}
.bfb-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;max-width:1120px;margin:0 auto}
#fe-page{min-width:0;border-radius:14px;background:var(--glass);box-shadow:var(--sheet-sh);container:fe-main/inline-size}
#fe-page > .fe-md{padding-bottom:64px}
#fe-page img{cursor:auto}
.bfb-fig{margin:0 0 .9em;padding:16px;text-align:center;border:1px solid var(--bd);border-radius:10px;background:var(--card);overflow-x:auto}
.bfb-fig svg{max-width:100%;height:auto}
.fe-md-code-bar{min-height:28px}
.bfb-toc{padding:16px 18px 0;font-size:13px;line-height:1.4}
.bfb-toc summary{cursor:pointer;font-weight:600;color:var(--mt)}
.bfb-toc a{display:block;padding:4px 0 4px calc(var(--in,0)*14px);color:var(--mt);text-decoration:none;overflow-wrap:anywhere}
.bfb-toc a:hover{color:var(--tx)}
@media (min-width:1100px){.bfb-wrap.toc{grid-template-columns:200px minmax(0,1fr);max-width:1340px}
  .bfb-toc{position:sticky;top:24px;align-self:start;max-height:calc(100vh - 48px);overflow:auto}}`;function Hl(t,e,r="web",a=!0){let n=r==="paper",i=document.implementation.createHTMLDocument(t.title),o=i.importNode(e.app.cloneNode(!1)),s=i.importNode(e.page.cloneNode(!1)),l=n?"light":e.app.dataset.theme??"dark";o.dataset.theme=l,s.removeAttribute("style"),s.append(i.importNode(t.root,!0));let c=i.createElement("div");c.className="bfb-wrap";let h=[...s.querySelectorAll(".fe-md > :is(h2,h3)[id]")];if(a&&h.length>=3){c.classList.add("toc");let u=i.createElement("nav");u.className="bfb-toc",u.setAttribute("aria-label","Contents"),u.innerHTML=`<details open><summary>Contents</summary>${h.map(w=>`<a href="#${I(w.id)}" style="--in:${w.tagName==="H3"?1:0}">${I(w.textContent?.trim()??"")}</a>`).join("")}</details>`,c.append(u)}c.append(s),o.append(c),i.body.append(o);let m=getComputedStyle(e.app),f=Object.assign(document.createElement("i"),{hidden:!0});f.style.background="var(--sky)",e.app.append(f);let v=getComputedStyle(f).backgroundImage;f.remove();let k=n?"#fff":`${v==="none"?"":v+" "}${m.backgroundColor}`,b=Dp(i)+Fp(l,n?"#fff":m.backgroundColor,k)+(r==="picture"?Hp:Rp(t.title));return`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data: https: http: file:; media-src https: http: file:">
<title>${I(t.title)}</title>${t.icon?`
<link rel="icon" href="${I(t.icon)}">`:""}
<meta name="description" content="${I(t.description)}">
<meta name="generator" content="Better File Browser">
<meta property="og:type" content="article">
<meta property="og:title" content="${I(t.title)}">
<meta property="og:description" content="${I(t.description)}">
<style>${b.replace(/<\//g,"<\\/")}</style>
</head>
<body>
${o.outerHTML}
</body></html>
`}var Fl=/(!\[[^\]]*\]\()([^)\s]+)(?=\))|(<img\b[^>]*?\ssrc=["'])([^"']+)/gi,Bl=t=>t.split("/").pop();async function Kl(t,e,r,a){let n=e.slice(0,e.lastIndexOf("/")+1),i=new Map,o=new Set;for(let c of t.matchAll(Fl)){let h=Mt(e,c[2]??c[4]);if(i.has(h)||!r.has(h)||new URL(h).origin!==new URL(e).origin||/^data:/.test(h))continue;let m=await a(h);if(!m){i.set(h,null);continue}let f=h.replace(/[?#].*$/,""),v=f.startsWith(n)?decodeURIComponent(f.slice(n.length)):`pictures/${decodeURIComponent(Bl(f))}`;for(let k=2;o.has(v);k++)v=v.replace(/( \d+)?(\.[^./]+)?$/,` ${k}$2`);o.add(v),i.set(h,{data:m,path:v})}let s=t.replace(Fl,(c,h,m,f,v)=>{let k=i.get(Mt(e,m??v));return k?(h??f)+k.path.split("/").map(encodeURIComponent).join("/"):c}),l=[...i.values()];return{files:[{name:decodeURIComponent(Bl(e)),data:s},...l.flatMap(c=>c?[{name:c.path,data:c.data}]:[])],missing:l.filter(c=>!c).length}}var Wl={frontMatter:!0,contents:!0,icon:!0};var Bp=Yt("bfb-export-opts-v1",{},t=>!!t&&typeof t=="object"&&!Array.isArray(t));function Ul(){let t=Bp.get(),e={...Wl};for(let r of Object.keys(Wl))typeof t[r]=="boolean"&&(e[r]=t[r]);return e}var uy=[{id:"copy",label:"Copy formatted",hint:"Paste it into a mail, a chat or a document",icon:ue.copy},{id:"gdoc",label:"Google Doc",hint:"Copies the doc and opens a new Google Doc to paste it into",icon:ue.external},{id:"docx",label:"Word document",hint:"A .docx with real headings, lists and tables",icon:ue.file},{id:"pdf",label:"PDF",hint:"Light pages with page numbers and an outline",icon:ue.export},{id:"html",label:"Web page",hint:"One .html file that looks like this page",icon:ue.fmtCode},{id:"png",label:"Long picture",hint:"The whole doc as one PNG",icon:ue.image},{id:"zip",label:"Zip with pictures",hint:"The Markdown file and every picture it shows",icon:ue.archive}];var Kp=["fill","stroke","stroke-width","stroke-dasharray","opacity","color","font-family","font-size","font-weight","font-style","line-height","background-color","border-radius","text-anchor","dominant-baseline","display","marker-end","marker-start","rx","ry","text-align","align-items","justify-content","flex-direction","box-sizing","padding","margin","white-space","letter-spacing"];function Vl(t,e=!0){let r=t.closest(".dl")??t.parentElement;e&&r.classList.add("fe-ink-light");try{let a=t.cloneNode(!0),n=t.querySelectorAll("*"),i=a.querySelectorAll("*");n.forEach((h,m)=>{let f=getComputedStyle(h);i[m].setAttribute("style",Kp.map(v=>`${v}:${f.getPropertyValue(v)}`).join(";"))}),a.querySelectorAll(".dl-guides, .dl-ehit").forEach(h=>h.remove());let o=t.viewBox.baseVal,s=Math.round(o?.width||t.getBoundingClientRect().width),l=Math.round(o?.height||t.getBoundingClientRect().height);if(a.setAttribute("xmlns","http://www.w3.org/2000/svg"),a.setAttribute("width",String(s)),a.setAttribute("height",String(l)),a.removeAttribute("class"),!e)return a.removeAttribute("style"),{svg:new XMLSerializer().serializeToString(a),w:s,h:l};a.style.cssText="background:#fff";let c=document.createElementNS("http://www.w3.org/2000/svg","rect");return Object.entries({x:o?.x??0,y:o?.y??0,width:s,height:l,fill:"#fff"}).forEach(([h,m])=>c.setAttribute(h,String(m))),a.prepend(c),{svg:new XMLSerializer().serializeToString(a),w:s,h:l}}finally{r.classList.remove("fe-ink-light")}}function Wp(t,e,r,a=2){return new Promise((n,i)=>{let o=new Image;o.onload=()=>{let s=document.createElement("canvas");s.width=Math.round(e*a),s.height=Math.round(r*a);let l=s.getContext("2d");l.scale(a,a),l.drawImage(o,0,0,e,r);try{n(s.toDataURL("image/png"))}catch(c){i(c)}},o.onerror=()=>i(new Error("the picture would not draw")),o.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(t)})}function Up(t){if(!t.complete||!t.naturalWidth)return null;try{let e=document.createElement("canvas");return e.width=t.naturalWidth,e.height=t.naturalHeight,e.getContext("2d").drawImage(t,0,0),e.toDataURL("image/png")}catch{return null}}function Vp(t,e,r){let a=document.createElement("div");a.innerHTML=Zt(t,"md",e,"page");let n=a.querySelector(".fe-md")??a,i=[...n.querySelectorAll(".fe-md-fm dt")].map(h=>[h.textContent?.trim()??"",h.nextElementSibling?.textContent?.trim()??""]);n.querySelectorAll(".fe-md-fm, .fe-md-anchor, .fe-md-code-bar, .fe-col-rz, .fe-md-mermaid-source, button").forEach(h=>h.remove());let o=[...r.querySelectorAll(".fe-md-mermaid")],s=[];n.querySelectorAll(".fe-md-mermaid").forEach((h,m)=>{let f=o[m]?.querySelector(".dl-world > svg");f?s.push({el:h,...Vl(f)}):h.remove()});let l=new Map([...r.querySelectorAll(".fe-md img")].map(h=>[h.src,h]));n.querySelectorAll("img").forEach(h=>{let m=h.src,f=l.get(m)&&Up(l.get(m));f?(h.src=f,h.setAttribute("width",String(l.get(m).naturalWidth)),h.setAttribute("height",String(l.get(m).naturalHeight))):h.src=m});let c=n.querySelector("h1")?.textContent?.trim()||decodeURIComponent(e.split("/").pop()||"Document").replace(/\.\w+$/,"");return{root:n,title:c,meta:i,diagrams:s}}function Gl(t){return new Promise(e=>{try{chrome.runtime.sendMessage({type:"bfb-fetch-image",url:t},r=>e(!chrome.runtime.lastError&&r?.ok&&r.base64?`data:${r.type||"image/png"};base64,${r.base64}`:null))}catch{e(null)}})}async function Gp(t,e,r,a,n){let i=document.createElement("div");i.innerHTML=Zt(t,"md",e,"page");let o=i.querySelector(".fe-md")??i;o.querySelectorAll("button, .fe-col-rz, .fe-md-mermaid-source, .fe-fm-ico").forEach(f=>f.remove());let s=a==="web"&&n.icon?Ks(t):null;o.querySelectorAll(".fe-md-fm dt").forEach(f=>{if(/^bfb-/.test(f.textContent?.trim()??"")){let v=f.parentElement;v.matches(".fe-md-fm")?(f.nextElementSibling?.remove(),f.remove()):v.remove()}});let l=[...r.querySelectorAll(".fe-md-mermaid")];o.querySelectorAll(".fe-md-mermaid").forEach((f,v)=>{let k=l[v]?.querySelector(".dl-world > svg");k?f.outerHTML=`<figure class="bfb-fig">${Vl(k,a==="paper").svg}</figure>`:f.remove()}),await Promise.all([...o.querySelectorAll("img")].map(async f=>{/^(data|https?):/.test(f.src)&&new URL(f.src).origin!==new URL(e).origin||(f.setAttribute("src",await Gl(f.src)??mi(e,f.src)),f.removeAttribute("loading"))})),o.querySelectorAll("a[href]").forEach(f=>{f.setAttribute("href",mi(e,f.href)),f.getAttribute("href").startsWith("#")&&f.removeAttribute("target")});for(let f of[o,...o.querySelectorAll("*")])for(let v of[...f.attributes])(v.name==="data-sl"||v.name.startsWith("data-")&&v.value.includes("file:"))&&f.removeAttribute(v.name);a!=="web"&&o.querySelectorAll("details").forEach(f=>{f.open=!0});let c=new Map([...o.querySelectorAll(".fe-md-fm dt")].map(f=>[f.textContent?.trim().toLowerCase(),f.nextElementSibling?.textContent?.trim()??""])),h=o.querySelector("h1")?.textContent?.trim()||c.get("title")||Yp(e,"x").slice(0,-2),m=(o.querySelector(":scope > p")?.textContent??"").replace(/\s+/g," ").trim();return n.frontMatter||o.querySelectorAll(".fe-md-fm").forEach(f=>f.remove()),{root:o,title:h,description:(c.get("description")||c.get("summary")||m).slice(0,160),icon:s&&Gs(s)||void 0}}var Yp=(t,e)=>decodeURIComponent(t.split("/").pop()||"document").replace(/\.[^.]+$/,"")+"."+e,Jp=t=>Uint8Array.from(atob(t),e=>e.charCodeAt(0));async function Yl(t,e,r,a,n=Ul()){return Hl(await Gp(t,e,r,a,n),{app:document.getElementById("fe"),page:r},a,n.contents)}async function Jl(t,e){let r=document.createElement("div");r.innerHTML=Zt(t,"md",e,"page");let a=new Set([...r.querySelectorAll("img")].map(o=>o.src)),{files:n,missing:i}=await Kl(t,e,a,async o=>{let s=await Gl(o);return s===null?null:Jp(s.slice(s.indexOf(",")+1))});return{blob:ja(n),missing:i}}async function Xl(t,e,r){let a=await Xp(Vp(t,e,r));return Rl(a.root,a.title)}async function Xp(t){for(let e of t.diagrams){let r=document.createElement("img");r.src=await Wp(e.svg,e.w,e.h),r.alt="Diagram",r.setAttribute("width",String(e.w)),r.setAttribute("height",String(e.h)),e.el.replaceWith(r)}return t}var gi=async t=>{let e=await new Promise((r,a)=>{let n=new FileReader;n.onload=()=>r(n.result),n.onerror=()=>a(n.error),n.readAsDataURL(t)});return e.slice(e.indexOf(",")+1)};function Qp(t){let e=globalThis;e.chrome={...e.chrome??{},runtime:{getURL:r=>t+r,sendMessage:(r,a)=>{if(r.type!=="bfb-fetch-image"){a({ok:!1});return}fetch(r.url).then(n=>n.blob()).then(async n=>a({ok:!0,base64:await gi(n),type:n.type}),()=>a({ok:!1}))}},storage:{local:{get:async()=>({}),set:async()=>{}}}}}async function Zp(t){if(Qp(t.home),ll(t.user),Hs(Rs(t.look)),t.fmt==="zip"){let n=await Jl(t.text,t.href);return{base64:await gi(n.blob),missing:n.missing}}let e=document.createElement("style");e.textContent=fo+mo+bo,document.head.append(e),document.body.innerHTML='<div id="fe" class="fe-file-page"><div id="fe-main"><div id="fe-page"></div></div></div>';let r=document.getElementById("fe"),a=document.getElementById("fe-page");return Il(r,Ns()),t.theme&&(r.dataset.theme=t.theme),a.innerHTML=Zt(t.text,"md",t.href,"page"),await Promise.all([...a.querySelectorAll(".fe-md-mermaid")].map((n,i)=>new Promise(o=>{let s=n.querySelector(".fe-md-mermaid-source")?.textContent??"";setTimeout(o,15e3),Pl(n.querySelector(".fe-md-mermaid-view"),{src:s,name:`diagram-${i}`,compact:!0,onReady:()=>o(),onError:()=>o()})}))),a.querySelectorAll("img").forEach(n=>{n.loading="eager"}),await Promise.all([...a.querySelectorAll("img")].map(n=>n.decode().catch(()=>{}))),await document.fonts.ready,t.fmt==="docx"?{base64:await gi(await Xl(t.text,t.href,a))}:{html:await Yl(t.text,t.href,a,t.fmt==="html"?"web":t.fmt==="pdf"?"paper":"picture")}}globalThis.bfbMake=Zp;})();
