"use strict";(()=>{var Ul=`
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
`;var Vl=`/* Button, the one button part (docs/system/button.md). Class btn.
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

`;var Gl=`/* A long folder name (a hash, a generated id) shortens so the path around it stays readable. */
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
`;var Yl=`/* Every part of the listing sits in #fe-listing, which adds no box of its own. A page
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
`;var Jl=`/* A hidden sidebar peeks out over the page from the left edge (side-peek.ts). */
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
`;var Xl=`/* The label for anything with a title (tooltip.ts); same surface as the row card #fe-tip. */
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
`;var Zl=`/* Settings' live preview: four bfb windows in blocks over the open page of Look, Browse or Reading.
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
`;var Ql=`/* Rows sliding under the page's name go behind frost, which comes in with the scroll: at rest there is no band. */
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
`;var ed=`/* Comment threads: a quote, then each comment with who and when, then chips. */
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
`;var td=`/* Find in file, at the right end of the file bar. */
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
.fe-cl-n{position:sticky;left:0;padding:0 var(--sp-4) 0 var(--sp-5);text-align:right;color:var(--dm);user-select:none;background:var(--code-ground,var(--card))}
.fe-cl-t{white-space:pre;padding-left:var(--sp-4)}
`;var nd=`/* Wrap (Settings, and the file bar toggle): long lines fold inside the page. */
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
`;var rd=`/* A directions doc: one tone per state mark, on the row's edge, the meters and the filter chips. */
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
`;var gr="cubic-bezier(.22,1,.36,1)";var id=`/* The frame (design-system.md): the sidebar lies on the ground, and the work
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
:root{--bg:oklch(0.172 0.016 255);--s1:oklch(0.2 0.016 255);--s2:oklch(0.268 0.016 255);--s3:oklch(0.34 0.016 255);--bd:oklch(0.325 0.016 255);--bd2:oklch(0.42 0.016 255);--tx:oklch(0.945 0.008 255);--mt:oklch(0.785 0.014 255);--dm:oklch(0.69 0.014 255);--ac:oklch(.80 .095 262);--tx-on-ac:oklch(0.19 0.016 255);--dir:oklch(.80 .060 250);--hover:color-mix(in srgb,var(--tx) 6%,transparent);--on:color-mix(in srgb,var(--ac) 18%,transparent);--card:color-mix(in srgb,var(--s1),var(--s2) 62%);--t-fast:${140}ms;--t-base:${240}ms;--t-slow:${360}ms;--ease:${gr};--mono:'SF Mono',Menlo,Consolas,monospace;--font-text:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;--font-head:var(--font-text);--nc-red:oklch(.74 .12 22);--nc-orange:oklch(.78 .105 52);--nc-yellow:oklch(.84 .105 95);--nc-green:oklch(.78 .10 150);--nc-teal:oklch(.78 .085 188);--nc-blue:oklch(.77 .095 252);--nc-purple:oklch(.77 .095 300);--nc-pink:oklch(.78 .10 352);--fs-xs:calc(10.5px * var(--ui-text-scale,1));--fs-sm:calc(11.5px * var(--ui-text-scale,1));--fs-md:calc(12.5px * var(--ui-text-scale,1));--fs-lg:calc(13px * var(--ui-text-scale,1));--fs-xl:calc(15.5px * var(--ui-text-scale,1));--row-h:32px;--row-r:8px;--row-px:10px;--row-gap:var(--sp-4);--row-ic:16px;--row-fs:var(--fs-lg);--pop-r:14px;--pop-pad:6px;--pop-bd:transparent;--pop-blur:blur(16px) saturate(1.2)}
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
`;var od=`
.fe-srch-file{display:flex;align-items:flex-start;min-height:var(--ctl-md)}
.fe-srch-file>svg{flex:none}
.fe-srch-tx{display:flex;flex-direction:column;min-width:0;flex:1;line-height:1.35}
.fe-srch-file .fe-sl{white-space:normal;overflow-wrap:anywhere;font-weight:550}
.fe-srch-dir{font-size:var(--fs-sm);color:var(--dm);overflow-wrap:anywhere}
.fe-srch-snip{font:var(--fs-sm)/1.45 var(--mono);color:var(--mt);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
#fe-srch mark,.fe-srch-ctx mark,.fe-pf-list mark{background:color-mix(in oklab,var(--nc-yellow) 34%,transparent);color:var(--tx);border-radius:var(--r-xs)}
`;var sd=`/* Search and Ask lenses: a form at the row inset, results as ordinary rows. */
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
`;var ld=`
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
`;var dd=`/* Review fixes: Settings follows the page order (panel a step below, cards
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
`;var cd=`/* A decision page takes the listing's place; Files brings the listing back. While the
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
`;var fd=`
#fe.fe-dp-web[data-fit]{bottom:auto;height:var(--seen-h)}
:is(.fe-desk-top,.fe-desk-stage,.fe-desk-foot){display:none}
#fe-dp[data-desk]{--tap:44px;--words:16px;--small:14px;--ctl-md:var(--tap);--type-ui:var(--small);display:flex;flex-direction:column;overflow:hidden;padding:0;font-size:var(--words)}
#fe-dp[data-desk][hidden]{display:none}
#fe-dp[data-desk] .fe-desk-row{display:flex;align-items:center;gap:var(--sp-3)}
#fe-dp[data-desk] [hidden]{display:none}
#fe-dp[data-desk]>.fe-dp-layout{display:block;flex:1 1 0;min-height:0;width:100%;max-width:none;margin:0;overflow:auto;overscroll-behavior:contain;box-sizing:border-box;padding:var(--sp-5) var(--sp-6) 25vh}
#fe-dp[data-desk] .fe-dp-side{display:none}
#fe-dp[data-desk="card"] .fe-dp-col>:not(#fe-dp-body){display:none}
#fe-dp[data-desk="card"] .fe-dp-grp:not(:has(.fe-dp-card.current)),#fe-dp[data-desk="card"] .fe-dp-card:not(.current),#fe-dp[data-desk="card"] :is(.fe-dp-end,.fe-dp-grp>summary,.fe-dp-grp-ctx){display:none}
/* The list: what the page is, then every question with its answers. */
#fe-dp[data-desk] .fe-dp-title{font-size:calc(var(--words) * 1.5)}
#fe-dp[data-desk] .fe-dp-intro .fe-md{font-size:var(--words);line-height:1.5}
#fe-dp[data-desk] .fe-dp-bar{position:static;margin:0 0 var(--sp-5);padding:0;border:0;background:none;box-shadow:none;overflow:visible}
#fe-dp[data-desk] .fe-dp-bar :is(#fe-dp-one,#fe-dp-notes,#fe-dp-look,#fe-dp-marks,#fe-dp-flagged,#fe-dp-submit,.fe-dp-bar-gap){display:none}
#fe-dp[data-desk="home"] .fe-dp-card{--ctl-sm:var(--tap);--type-small:var(--small);padding:var(--sp-5)}
#fe-dp[data-desk="home"] .fe-dp-card.current{box-shadow:none}
#fe-dp[data-desk="home"] .fe-dp-card :is(.fe-dp-note,.fe-dv-stage-rail,.fe-dv-media-acts,.fe-dp-edge,[data-note-pic]),#fe-dp[data-desk="home"] .fe-dp-end{display:none}
#fe-dp[data-desk="home"] .fe-dv-stage-view .fe-dv-media img{max-height:38vh}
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
.fe-desk-strip{flex:1;min-height:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none}
.fe-desk-slide{flex:0 0 100%;min-width:0;height:100%;box-sizing:border-box;padding:0 var(--sp-6);scroll-snap-align:center;scroll-snap-stop:always;display:grid;place-items:center;overflow:hidden}
.fe-desk-pic{position:relative;max-width:100%;height:100%;display:grid;place-items:center;min-height:0}
.fe-desk-pic>img{display:block;max-width:100%;max-height:100%;min-height:0;border-radius:var(--r-sm);box-shadow:var(--card-sh)}
.fe-desk-mock{display:block;width:100%;height:100%;overflow:hidden;border-radius:var(--r-sm);background:rgb(var(--paper))}
.fe-desk-mock>iframe{width:1280px;height:calc(100% / var(--mock,.3));border:0;transform:scale(var(--mock,.3));transform-origin:0 0;pointer-events:none}
.fe-desk-cap{flex:none;padding:0 var(--sp-3) 0 var(--sp-6)}
.fe-desk-screens{flex:1;min-width:0;display:flex;overflow-x:auto;scrollbar-width:none}
.fe-desk-screen{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--mt);font-size:var(--small)}
.fe-desk-vars{flex:none;display:flex}
/* A tap fills the page: the picture at the full width, read by scrolling, with the options still there to flip. Writing a note does the same, since the keyboard leaves too little height for a whole picture. */
#fe-dp[data-full]>.fe-dp-layout,#fe-dp[data-full] :is(.fe-desk-say,.fe-desk-bar){display:none}
#fe-dp:is([data-full],[data-noting]) .fe-desk-slide{display:block;padding:0;overflow-y:auto}
#fe-dp:is([data-full],[data-noting]) .fe-desk-pic{height:auto;display:block}
#fe-dp:is([data-full],[data-noting]) .fe-desk-pic>img{width:100%;max-height:none;border-radius:0}
#fe-dp[data-full] .fe-desk-mock>iframe{pointer-events:auto}
/* Options, what the open one says, the notes, and the way on. */
#fe-dp[data-desk] .fe-desk-foot{flex:none;display:flex;flex-direction:column;gap:var(--sp-3);min-height:0;padding:var(--sp-3) var(--sp-5) calc(var(--sp-4) + env(safe-area-inset-bottom));border-top:1px solid var(--bd);background:var(--pane)}
.fe-desk-opts{display:flex;gap:var(--sp-3);overflow-x:auto;scrollbar-width:none}
.fe-desk-opts .btn{flex:1 0 auto;max-width:70%}
:is(.fe-desk-opts .btn,.fe-desk-choose)>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-desk-opts svg{flex:none;color:var(--ac)}
.fe-desk-say{margin:0;max-height:2.8em;overflow:auto;font-size:var(--small);line-height:1.4;color:var(--mt)}
.fe-desk-note{flex:1 1 0;justify-content:flex-start}
.fe-desk-bar:has(>.fe-desk-choose:not([hidden]))>.fe-desk-note{flex:none}
.fe-desk-choose{flex:1 1 0;min-width:0}
#fe-dp[data-desk="card"] [data-desk="study"]{display:none}
/* Notes open under the pictures, which stay; the words above make room. */
#fe-dp[data-desk="card"][data-noting]>.fe-dp-layout,#fe-dp[data-noting] :is(.fe-desk-say,.fe-desk-bar){display:none}
#fe-dp[data-desk="card"][data-noting]:not([data-pics])>.fe-dp-layout{display:block}
.fe-desk-notes{display:flex;flex-direction:column;gap:var(--sp-2);min-height:0}
.fe-desk-scopes{flex:1;min-width:0;display:flex;overflow-x:auto;scrollbar-width:none}
.fe-desk-scopes .btn{flex:0 1 auto}
.fe-desk-scopes .btn>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-desk-points{margin:0;padding:0;list-style:none;max-height:24vh;overflow:auto}
.fe-desk-points>li{display:flex;align-items:center;gap:var(--sp-2);border-bottom:1px solid var(--bd)}
.fe-desk-points>li.moving{background:var(--on);border-radius:var(--row-r)}
.fe-desk-grab{touch-action:none;color:var(--dm)}
.fe-desk-point{flex:1;min-width:0;padding:var(--sp-3) 0;line-height:1.4;overflow-wrap:anywhere}
.fe-desk-point>b:first-child{color:var(--ac);font-weight:600}
.fe-desk-point img{display:block;max-height:16vh;max-width:70%;margin:var(--sp-2) 0;border-radius:var(--r-sm)}
.fe-desk-write{display:flex;align-items:flex-end;gap:var(--sp-2)}
#fe-dp[data-desk] .fe-desk-notes textarea{flex:1;min-width:0;min-height:var(--tap);max-height:22vh;box-sizing:border-box;field-sizing:content;resize:none;padding:var(--sp-4) var(--sp-5);font-size:var(--words);line-height:1.4}
/* On its side: the pictures at the left, and the question with its controls at the right. */
#fe-dp[data-aside][data-desk="card"][data-pics]{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,40%);grid-template-rows:auto minmax(0,1fr) auto}
#fe-dp[data-aside][data-desk="card"][data-pics] .fe-desk-stage:not([hidden]){grid-area:1 / 1 / 4 / 2}
#fe-dp[data-aside][data-desk="card"][data-pics]>:is(.fe-desk-top,.fe-dp-layout,.fe-desk-foot){grid-column:2;max-height:none}
#fe-dp[data-aside][data-desk="card"][data-full] .fe-desk-stage:not([hidden]){grid-column:1 / 3}
#fe-dp[data-aside][data-desk="card"][data-full]>:is(.fe-desk-top,.fe-desk-foot){display:none}
#fe:has(#fe-dp[data-desk="card"]:not([hidden]))>#fe-bar{display:none}
`;var pd=`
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
`;var hd=`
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
`;var md=`/* The export preview: the settings down the left, the page as it will be saved on the right. */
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
`;var ud=`/* Each window carries its place in the stack in --peek-n, which src/peek-window.ts raises on a press. */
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
`;var gd=`/* Parts that start hidden and are shown by clearing their hidden attribute. */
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
`;var vd=Ul+Vl+Gl+Yl+Jl+Xl+Zl+Ql+ed+td+nd+rd+id+od+sd+ld+dd+cd+pd+hd+md+ud+gd+fd;var bd=`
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
`;var wd=`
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
`;var xd=`
${wd}.fe-set-thumb[data-p="pine"]{--a:oklch(.83 .095 170);--b:oklch(.242 0.015 190)}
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




${bd}/* App icons: a grid of 16 tiles. */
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
`;var mo=[["aurora","Aurora","95% 110% at 4% -12%","90% 115% at 98% -6%","120% 90% at 46% 118%"],["horizon","Horizon","95% 80% at 8% 114%","95% 80% at 94% 114%","150% 62% at 50% 122%"],["dawn","Dawn","85% 82% at 12% -16%","85% 82% at 90% -16%","160% 64% at 50% -22%"],["corner","Corner","78% 96% at 104% -10%","118% 140% at 104% -10%","70% 70% at -8% 112%"],["sweep","Sweep","84% 96% at -4% -8%","74% 74% at 52% 52%","84% 96% at 104% 108%"],["halo","Halo","46% 56% at 38% 36%","50% 60% at 74% 48%","90% 60% at 54% 112%"],["tide","Tide","62% 130% at -10% 46%","62% 130% at 110% 54%","90% 46% at 50% 118%"],["plain","Plain","0 0 at 0 0","0 0 at 0 0","0 0 at 0 0"]],yd=[["palette","Palette",0,0,0],["northern","Northern",165,300,250],["lagoon","Lagoon",190,240,215],["ice","Ice",215,262,235],["dusk","Dusk",275,330,250],["iris","Iris",255,300,280],["orchid","Orchid",335,290,310],["berry","Berry",355,305,330],["sunset","Sunset",35,345,310],["ember","Ember",42,15,350],["peach","Peach",20,45,330],["twilight","Twilight",268,20,300],["mint","Mint",172,205,155],["meadow","Meadow",145,180,160],["reef","Reef",25,200,230],["opal","Opal",180,345,265]],Km={pine:[190,230,165],teal:[170,235,200],forest:[175,200,150],matcha:[155,185,145],solar:[205,240,190],grove:[30,165,45],copper:[345,20,40],ember:[350,25,40],coral:[340,25,10],sand:[300,15,340],plum:[325,285,310]},uo=[["drift","Drift"],["breathe","Breathe"],["turn","Turn"],["sway","Sway"],["orbit","Orbit"],["glimmer","Glimmer"],["still","Still"]],za={sky:"plain",glow:"palette",motion:"still"},go=mo.map(e=>e[0]),vo=yd.map(e=>e[0]),Wm=[[1,0],[.74,18],[.44,36],[.18,54],[.05,70]],Um=[62,66,52],Vm=(e,t)=>`--glow${e}:radial-gradient(var(--at${e}) in oklab,${Wm.map(([n,r])=>`color-mix(in oklab,var(--g${e}) ${Math.round(t*n)}%,transparent) ${r}%`).join(",")},transparent 84%)`,kd={dark:[[.5,.08],[.46,.095],[.42,.08]],light:[[.86,.075],[.85,.075],[.86,.065]]},Gm=[-74,38,-8],Aa=e=>kd[e].map(([t,n],r)=>`--g${r+1}:oklch(from var(--ac) ${t} min(${n},c) calc(h + ${Gm[r]}))`).join(";"),ho=e=>kd[e].map(([t,n],r)=>`--g${r+1}:oklch(${t} ${n} var(--h${r+1}))`).join(";"),Sd=`
:root,#fe{${mo[0].slice(2).map((e,t)=>`--at${t+1}:${e}`).join(";")}}
:root,#fe,#fe .fe-sky[data-glow="palette"]{${Aa("dark")}}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky[data-glow="palette"]{${Aa("light")}}
#fe[data-glow="palette"] .fe-sky[data-p]{${Aa("dark")}}
#fe[data-theme="light"][data-glow="palette"] .fe-sky[data-p]{${Aa("light")}}
${mo.map(([e,,...t])=>`:is(#fe,.fe-sky)[data-sky="${e}"]{${t.map((n,r)=>`--at${r+1}:${n}`).join(";")}}`).join(`
`)}
${yd.slice(1).map(([e,,...t])=>`:is(#fe,.fe-sky)[data-glow="${e}"]{${t.map((n,r)=>`--h${r+1}:${n}`).join(";")}}`).join(`
`)}
${Object.entries(Km).map(([e,t])=>["",'[data-theme="light"]'].map(n=>`#fe[data-palette="${e}"]${n}[data-glow="palette"],#fe[data-palette="${e}"]${n} .fe-sky[data-glow="palette"],#fe${n}[data-glow="palette"] .fe-sky.fe-sky[data-p="${e}"]{${t.map((r,a)=>`--h${a+1}:${r}`).join(";")};${ho(n?"light":"dark")}}`).join(`
`)).join(`
`)}
#fe[data-glow]:not([data-glow="palette"]),#fe .fe-sky[data-glow]:not([data-glow="palette"]){${ho("dark")}}
#fe[data-theme="light"][data-glow]:not([data-glow="palette"]),#fe[data-theme="light"] .fe-sky[data-glow]:not([data-glow="palette"]){${ho("light")}}
:root,#fe,#fe .fe-sky{${Um.map((e,t)=>Vm(t+1,e)).join(";")};
  --ground:color-mix(in oklab,var(--bg) 90%,var(--g3))}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky{--ground:oklch(from var(--bg) max(l,.94) c h)}
`;var Ed=Sd+`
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
`;function y(e){return String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var bo="file://",On=()=>bo;var vr=e=>e.startsWith(bo+"/");function Hn(e){return bo+e.split("/").map(encodeURIComponent).join("/")}var wo=new Set(["docx","xlsx","pptx","docm","xlsm","odt","ods","odp","pages","numbers","key"]),xo=new Set([...wo,"xls","doc","ppt","rtf"]),Oa=new Set([...xo,"zip","jar","war","apk","aab","ipa","crx","xpi","whl","vsix","nupkg","epub","tar","tgz","tbz","txz","gz","bz2","xz","pkg","xar","7z","rar","iso","deb","rpm","cpio"]),br=new Set(["md","mdx","markdown"]),wr=e=>br.has(e.toLowerCase()),By=new Set(["yaml","yml","sql","csv","tsv","xml",...Oa]);var Ym=/&(?=L=\d|c=|ask=|comments$)/,Md=e=>{if(!e.startsWith("#view="))return["",e];let t=e.search(Ym);return t<0?[e,""]:[e.slice(0,t),e.slice(t+1)]},Td=e=>Md(e)[0].slice(6);function Ld(e){let[t,n]=Md(e);return t?n&&"#"+n.replace(/^L=/,"L"):n}function ot(e){return e<0||e===0?"\u2014":e<1024?e+" B":e<1048576?(e/1024).toFixed(1)+" KB":e<1073741824?(e/1048576).toFixed(1)+" MB":(e/1073741824).toFixed(2)+" GB"}var Jm=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1});function xr(e,t=new Date){let n=new Date(typeof e=="string"?Date.parse(e):e);if(isNaN(n.getTime()))return"";let r=Jm.format(n),a=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()).getTime(),i=Math.round((a(t)-a(n))/864e5);return i===0?`Today ${r}`:i===1?`Yesterday ${r}`:i>1&&i<7?`${Xm.format(n)} ${r}`:n.getFullYear()===t.getFullYear()?`${$d.format(n)} ${r}`:`${$d.format(n)} ${n.getFullYear()}`}var Xm=new Intl.DateTimeFormat("en-US",{weekday:"short"}),$d=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}),Cd=e=>/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/.test(e.trim()),Ky={short:new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}),full:new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",year:"numeric"})},Zm={md:"Markdown",mdx:"MDX",txt:"Text",log:"Log",json:"JSON",jsonl:"JSON Lines",ndjson:"JSON Lines",jsonc:"JSON",yaml:"YAML",yml:"YAML",toml:"TOML",xml:"XML",csv:"CSV",tsv:"TSV",sql:"SQL",html:"HTML",htm:"HTML",css:"CSS",scss:"SCSS",js:"JavaScript",mjs:"JavaScript",cjs:"JavaScript",ts:"TypeScript",tsx:"TypeScript",jsx:"JavaScript",py:"Python",rb:"Ruby",go:"Go",rs:"Rust",java:"Java",kt:"Kotlin",swift:"Swift",c:"C",h:"C header",cpp:"C++",cs:"C#",php:"PHP",sh:"Shell",bash:"Shell",zsh:"Shell",fish:"Shell",env:"Env",ini:"INI",conf:"Config",diff:"Diff",patch:"Patch",svg:"SVG",proto:"Protobuf",graphql:"GraphQL",png:"PNG image",jpg:"JPEG image",jpeg:"JPEG image",gif:"GIF image",webp:"WebP image",heic:"HEIC image",ico:"Icon",pdf:"PDF",zip:"ZIP archive",gz:"Gzip archive",tar:"Tar archive",dmg:"Disk image",docx:"Word",doc:"Word",xlsx:"Excel",xls:"Excel",pptx:"PowerPoint",ppt:"PowerPoint",pages:"Pages",numbers:"Numbers",key:"Keynote",rtf:"Rich text",ipynb:"Notebook",mp4:"Video",mov:"Video",mp3:"Audio",wav:"Audio",makefile:"Makefile",dockerfile:"Dockerfile",gitignore:"Git ignore"},Ad=e=>Zm[e.toLowerCase()]??(e?`${e.toUpperCase()} file`:"File");var Qm=new Set(["env","gitignore","dockerignore","npmrc","editorconfig"]);function zd(e){if(e.isDir||e.isParent)return"";let t=e.name.split("/").pop().toLowerCase();if(["dockerfile","containerfile","makefile","gitignore"].includes(t))return t;if(t.startsWith(".")&&t.indexOf(".",1)===-1)return Qm.has(t.slice(1))?t.slice(1):"";let n=t.includes(".")?t.split(".").pop():"";return n.length>10?"":n}async function Xe(e){try{return await navigator.clipboard.writeText(e),!0}catch{return eu(e)}}function eu(e){let t=document.activeElement,n=document.createElement("textarea");n.value=e,n.style.cssText="position:fixed;top:0;left:0;opacity:0",(document.querySelector("dialog:modal")??document.body).append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove(),t?.focus?.({preventScroll:!0})}}function tu(e,t=10){let n=Array.from(e);return n.length<=t+6?{head:e,tail:""}:{head:n.slice(0,n.length-t).join(""),tail:n.slice(n.length-t).join("")}}function yo(e){let{head:t,tail:n}=tu(e);return`<span class="fe-mid"><span class="fe-mid-h">${y(t)}</span>${n?`<span class="fe-mid-t">${y(n)}</span>`:""}</span>`}var yr=(e,t=14)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,I=e=>yr(e),Hd='<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/><path d="M20 3v4M22 5h-4"/>',ko='<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',Nd='<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',Od=Nd+'<path d="M12 7v5l4 2"/>',Pd='<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',A={appearance:I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),moon:I('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'),preview:I('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>'),files:I(Pd),exclusions:I('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M9 12h6"/>'),notes:I('<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>'),tab:I('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M12 13v5M9.5 15.5h5"/>'),phone:I('<rect width="12" height="20" x="6" y="2" rx="2.5"/><path d="M11 18h2"/>'),terminal:I('<path d="m7 11 2-2-2-2M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2"/>'),power:I('<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'),data:I('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>'),ai:I(Hd),keyboard:I('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>'),reset:I(Nd),history:I(Od),add:I('<path d="M5 12h14M12 5v14"/>'),export:I('<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>'),import:I('<path d="M12 3v12M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/>'),warm:I('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),unload:I('<path d="M2 12h20M12 2v20m-8.5-15L20.5 17M20.5 7 3.5 17M9 4l3 2 3-2M9 20l3-2 3 2"/>'),close:I('<path d="M18 6 6 18M6 6l12 12"/>'),more:I('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),fmtBold:I('<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>'),fmtItalic:I('<path d="M19 4h-9M14 20H5M15 4 9 20"/>'),bug:I('<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>'),chevronDown:I('<path d="m6 9 6 6 6-6"/>'),train:I('<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l2-4M15 21l-2-4"/><path d="M9 14h.01M15 14h.01"/>'),areas:I('<circle cx="8.5" cy="9" r="5.5"/><circle cx="16" cy="15" r="5"/>'),fmtCode:I('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),fmtStrike:I('<path d="M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"/>'),fmtHeading:I('<path d="M6 12h12M6 20V4M18 20V4"/>'),fmtQuote:I('<path d="M17 6H3M21 12H8M21 18H8M3 12v6"/>'),fmtOlist:I('<path d="M10 12h11M10 18h11M10 6h11M4 10h2M4 6h1v4M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>'),list:I('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),task:I('<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>'),docTabs:I('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 3v6M15 3v6"/>'),table:I('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/>'),image:I('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>'),refresh:I('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),versions:I(Od),external:I('<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),pin:I('<path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>'),star:I('<path d="M11.53 2.3a.53.53 0 0 1 .95 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.02a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .29-.9l5.17-.76a2.12 2.12 0 0 0 1.6-1.16z"/>'),tag:I('<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor"/>'),palette:I('<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/><circle cx="13.5" cy="6.5" r="1" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor"/>'),zoomIn:I('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>'),zoomOut:I('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M8 11h6"/>'),actualSize:I('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m7.5 9 1.5-1v8M15 9l1.5-1v8M12 10.5v.01M12 14.5v.01"/>'),rotate:I('<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'),flip:I('<path d="m3 7 5 5-5 5zM21 7l-5 5 5 5zM12 2v2M12 8v2M12 14v2M12 20v2"/>'),fit:I('<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'),size:I('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),rename:I('<path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"/><path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"/><path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"/><path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"/><path d="M9 6v12"/>'),edit:I('<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>'),trash:I('<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>'),prev:I('<path d="m15 18-6-6 6-6"/>'),next:I('<path d="m9 18 6-6-6-6"/>'),folderOpen:I('<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>'),copy:I(ko),copyPath:I(ko+'<path d="m13 18 5-5"/>'),attach:I('<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'),opinion:I('<path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><path d="M8 2v2M16 2v2"/>'),quote:I('<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>'),check:I('<path d="M20 6 9 17l-5-5"/>'),eye:I('<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>'),mic:I('<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>'),play:I('<path d="M6 3.5v17l14-8.5z"/>'),stop:I('<rect width="14" height="14" x="5" y="5" rx="2"/>'),lock:I('<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),clock:I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),send:I('<path d="M12 19V5M5 12l7-7 7 7"/>'),plane:I('<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.63l-19 6.5a.5.5 0 0 0-.02.93l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>'),file:I('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>'),split:I('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>'),pickText:I('<path d="M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M21 19a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1M14 3h1M14 21h1M3 9v1M21 9v1M3 14v1M21 14v1M7 8h8M7 12h10M7 16h6"/>'),comment:I('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),contents:I('<path d="M15 12H3M17 18H3M21 6H3"/>'),info:I('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),circle:I('<circle cx="12" cy="12" r="9"/>'),disk:I('<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M6 16h.01M10 16h.01"/>'),dashboard:I('<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>'),archive:I('<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>'),expand:I('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),circleDashed:I('<path d="M10.1 2.18a9.93 9.93 0 0 1 3.8 0M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7M21.82 10.1a9.93 9.93 0 0 1 0 3.8M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69M13.9 21.82a9.94 9.94 0 0 1-3.8 0M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7M2.18 13.9a9.93 9.93 0 0 1 0-3.8M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69"/>'),circleCheck:I('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),at:I('<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>'),stack:I('<path d="m12.83 2.18 8.58 3.9a1 1 0 0 1 0 1.83l-8.58 3.9a2 2 0 0 1-1.66 0L2.6 7.91a1 1 0 0 1 0-1.83l8.58-3.9a2 2 0 0 1 1.66 0z"/><path d="m22 12.5-9.17 4.16a2 2 0 0 1-1.66 0L2 12.5"/>'),link:I('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),bot:I('<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>'),copyImage:I(ko)},Dd={home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',docs:Pd,recent:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',ask:Hd,desk:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',down:'<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',pics:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',apps:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',root:'<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM6 16h.01M10 16h.01"/>',scrnsh:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="m8 12 3 3 5-6"/>',bm:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',tabset:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65M22 12.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'};var Eo=(e,t)=>e.replace("<svg ",`<svg id="${t}" `),kr={column:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><rect x="1.5" y="1.5" width="10" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4 1.5v10M9 1.5v10" stroke="currentColor" stroke-width="1.1"/></svg>',edit:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M8.5 2.5l2 2L4.5 10.5H2.5v-2z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',wrap:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M1.5 3.5h10M1.5 6.5h8a2 2 0 0 1 0 4H7m1.5-1.5L7 10.5 8.5 12M1.5 9.5h3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',raw:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M4.5 3 1.5 6.5 4.5 10M8.5 3l3 3.5-3 3.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',copyPage:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2 9H1.5V2a.5.5 0 0 1 .5-.5h7V2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',find:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><circle cx="5.5" cy="5.5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8.4 8.4 11.5 11.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',prev:'<svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M2.5 7 5.5 4l3 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',next:'<svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M2.5 4l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',eye:'<svg width="12" height="12" viewBox="0 0 13 13"><path d="M1 6.5C2.5 3 4.8 1.5 6.5 1.5S10.5 3 12 6.5C10.5 10 8.2 11.5 6.5 11.5S2.5 10 1 6.5z" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="6.5" cy="6.5" r="2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',copySmall:'<svg width="11" height="12" viewBox="0 0 11 12"><rect x="3" y="3" width="7" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M1 1h6v1" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',lines:'<svg width="11" height="11" viewBox="0 0 11 11"><path d="M2 3h7M2 6h7M2 9h4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',filter:'<svg width="14" height="14" viewBox="0 0 14 14"><path d="M1.5 2h11l-4.2 5v4.5l-2.6-1.3V7z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',dock:'<svg width="13" height="13" viewBox="0 0 13 13"><rect x="1" y="1.5" width="11" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 1.5v10" stroke="currentColor" stroke-width="1.3"/></svg>',search:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'},Uy=yr('<path d="m3 16 4 4 4-4M7 20V4M11 4h10M11 8h7M11 12h4"/>',14),Vy=yr('<path d="M10 20a1 1 0 0 0 .55.9l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .52-1.34L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.74 1.67l7.22 7.99A2 2 0 0 1 10 14z"/>',14),nu={1:[[.5,.5]],3:[[.25,.25],[.5,.5],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]},ru=([e,t])=>`M${e-.1} ${t}a.1 .1 0 1 0 .2 0a.1 .1 0 1 0 -.2 0z`,So=(e,t,n)=>`<path transform="matrix(${t})" opacity="${n}" fill-rule="evenodd" d="M.16 .04H.84Q.96 .04 .96 .16V.84Q.96 .96 .84 .96H.16Q.04 .96 .04 .84V.16Q.04 .04 .16 .04z${nu[e].map(ru).join("")}"/>`,Gy=`<svg class="fe-die" viewBox="0 0 48 48" aria-hidden="true">${So(5,"17 9.5 -17 9.5 24 5",.95)+So(3,"17 9.5 0 19 7 14.5",.6)+So(1,"17 -9.5 0 19 24 24",.78)}</svg>`;var qd=()=>typeof matchMedia!="function"||matchMedia("(prefers-reduced-motion: reduce)").matches;function Id(e){qd()||e.animate?.([{transform:"translateX(-50%) translateY(6px)"},{transform:"translateX(-50%)"}],{duration:140,easing:gr})}var au=2500;function jd(e){let t=document.getElementById("fe");if(!(!t||qd()||!e.showPopover||"booting"in t.dataset||document.documentElement.classList.contains("bfb-web")))try{ou(e,t)}catch{document.querySelectorAll(".fe-leaving").forEach(n=>n.remove())}}var Ha=null;function iu(){return Ha||(Ha=new CSSStyleSheet,Ha.replaceSync([...document.head.querySelectorAll("style")].map(e=>e.textContent??"").join(`
`)+"*,*::before,*::after{animation:none!important;transition:none!important}#fe{display:contents!important}")),Ha}function ou(e,t){let n=e.getBoundingClientRect();if(!n.width||!n.height)return;let r=[],a=f=>{if(r.length>=au||/^(IFRAME|EMBED|CANVAS|VIDEO|AUDIO)$/.test(f.tagName))return null;let v=f.cloneNode(!1);if(r.push([f,v]),f.checkVisibility())for(let x of f.childNodes){let b=x.nodeType===1?a(x):x.cloneNode();if(!b)return null;v.append(b)}return v},i=a(e);if(!i)return;i.removeAttribute("popover"),Object.assign(i.style,{position:"fixed",inset:"auto",left:n.left+"px",top:n.top+"px",width:n.width+"px",height:n.height+"px",maxWidth:"none",maxHeight:"none",margin:"0"});let o=document.createElement("div");o.className="fe-leaving",o.inert=!0,o.setAttribute("aria-hidden","true"),o.setAttribute("popover","manual");let s=o.attachShadow({mode:"open"});s.adoptedStyleSheets=[iu()];let l=t.cloneNode(!1);l.append(i),s.append(l),t.append(o),o.showPopover();for(let[f,v]of r)f.scrollTop&&(v.scrollTop=f.scrollTop),(f instanceof HTMLTextAreaElement||f instanceof HTMLInputElement&&f.type!=="file")&&(v.value=f.value,v.checked=f.checked);let d=()=>o.remove(),p=i.querySelector(".fe-dlg-box,.panel,.fe-pal"),c=getComputedStyle(e).getPropertyValue("--rise").trim()||"0px";(p??i).animate([{transform:"none"},{transform:p?"translateY(8px) scale(.985)":`translateY(${c}) scale(.97)`}],{duration:140,easing:"ease-in",fill:"forwards"}),i.animate([{opacity:1},{opacity:0}],{duration:140,easing:"ease-out",fill:"forwards"}).finished.then(d,d)}var Nn={popover:{esc:!0,outside:!0,anchor:!0,scroll:!0,blur:!0},hovercard:{esc:!0,scroll:!0},transient:{},command:{esc:!0,outside:!0},dialog:{esc:!0},float:{esc:!0}},Rd={command:!0,dialog:!0,float:!0},He=[],Mo=typeof HTMLElement<"u"&&typeof HTMLElement.prototype.showPopover=="function",_d=!1,cn=null,Fd=null,$o=!1,Kd=0,su='button:not([disabled]),[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';function Pe(e,t){if(fu(),t.anchor&&cn===t.anchor)return cn=null,{el:e,kind:t.kind,open:!1,close(){},place(){}};He.find(d=>d.el===e)?.close("replaced"),t.group&&He.filter(d=>d.opts.group===t.group).forEach(d=>d.close("replaced"));let r=document.getElementById("fe")??document.body,a=!e.isConnected;a&&r.appendChild(e),e.dataset.layer=t.kind,t.role&&e.setAttribute("role",t.role),t.label&&e.setAttribute("aria-label",t.label),Rd[t.kind]&&e.setAttribute("aria-modal","true"),Mo&&(e.setAttribute("popover","manual"),e.showPopover());let i=t.anchor??null;i?.setAttribute("aria-expanded","true"),i&&e.id&&i.setAttribute("aria-controls",e.id);let o=!0,s={el:e,kind:t.kind,opts:t,returnTo:document.activeElement,at:null,seq:0,get open(){return o},place:()=>Bd(e,t),close(d="api"){if(!o)return;o=!1,d!=="replaced"&&d!=="scroll"&&!(t.kind==="popover"&&t.place==="none")&&jd(e);let p=He.indexOf(s);p>=0&&He.splice(p,1),i?.setAttribute("aria-expanded","false");let c=e.contains(document.activeElement);if(Mo&&e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),delete e.dataset.layer,delete e.dataset.sheet,a&&e.remove(),(c||document.activeElement===document.body)&&s.returnTo!==document.body){let f=i??s.returnTo;f?.isConnected&&f.focus({preventScroll:!0})}t.onClose?.(d)}};He.push(s),s.seq=++Kd,Bd(e,t),s.at=(i??t.origin)?.getBoundingClientRect()??null;let l=t.focus??(Rd[t.kind]?"first":"none");return l==="first"?e.querySelector(su)?.focus({preventScroll:!0}):l instanceof HTMLElement&&l.focus({preventScroll:!0}),s}function fn(e){if(Mo){if(e.matches(":popover-open")){let t=Number(e.dataset.raised);if(!He.some(n=>n.seq>t)||e.contains(document.activeElement))return}e.dataset.raised=String(Kd),e.hasAttribute("popover")||e.setAttribute("popover","manual"),e.matches(":popover-open")&&e.hidePopover(),e.showPopover(),e.offsetWidth}}var lu=()=>!1;function To(){return He.some(e=>Nn[e.kind].esc)}var du=["position","margin","inset","left","top","max-height","overflow-y","--from","--rise"];function Bd(e,t){let n=lu(e);if(n&&!("sheet"in e.dataset)&&du.forEach(v=>e.style.removeProperty(v)),e.toggleAttribute("data-sheet",n),n)return;let r=t.place??(t.point?"point":t.anchor?"below":"none");if(r==="none"||t.anchor&&!t.anchor.isConnected)return;e.style.position="fixed",e.style.margin="0",e.style.inset="auto";let a=t.offset??4,i=8;e.style.maxHeight="",e.offsetHeight>innerHeight-i*2&&(e.style.maxHeight=`${innerHeight-i*2}px`,e.style.overflowY="auto");let o=e.offsetWidth,s=e.offsetHeight,l,d,p=!1,c;if(r==="point"&&t.point)l=c=t.point.x,d=t.point.y;else{let v=(t.anchor??e).getBoundingClientRect();if(c=r==="right"?v.right:(v.left+v.right)/2,r==="right")l=v.right+a,d=v.top;else{l=t.align==="end"?v.right-o:v.left;let x=v.bottom+a,b=v.top-a-s;d=r==="above"?b>=i?b:x:x+s<=innerHeight-i||b<i?x:b,p=d===b}}let f=Math.max(i,Math.min(l,innerWidth-o-i));e.style.left=`${f}px`,e.style.top=`${Math.max(i,Math.min(d,innerHeight-s-i))}px`,e.style.setProperty("--from",`${Math.round(Math.max(0,Math.min(c-f,o)))}px ${p?"100%":"0"}`),e.style.setProperty("--rise",p?"6px":"-6px")}var cu=[];function fu(){_d||(_d=!0,document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;He.filter(n=>n.kind==="hovercard").forEach(n=>n.close("esc"));let t=[...He].reverse().find(n=>Nn[n.kind].esc);!t||t.opts.keepOnEsc?.()||(e.preventDefault(),e.stopPropagation(),t.close("esc"))},!0),document.addEventListener("pointerdown",e=>{Fd=e.target;let t=e.target,n=He[He.length-1];if(!n){cu.forEach(a=>{a.isOpen()&&!a.el.contains(t)&&a.close()});return}if(n.el.contains(t)){n.opts.role==="menu"&&n.opts.place==="point"&&(e.button===2||e.button===0&&e.ctrlKey)&&(n.close("replaced"),$o=!0);return}let r=n.opts.anchor;if(r?.contains(t)){Nn[n.kind].anchor&&(n.close("anchor"),cn=r);return}cn=null,Nn[n.kind].outside&&n.close("outside")},!0),document.addEventListener("contextmenu",e=>{$o&&($o=!1,e.stopImmediatePropagation())},!0),document.addEventListener("click",e=>{cn&&setTimeout(()=>{cn=null});let t=He[He.length-1],n=t?.opts.backdrop;n&&e.target===n&&Fd===n&&t.close("outside")},!0),document.addEventListener("keydown",()=>{cn=null},!0),document.addEventListener("scroll",e=>{let t=e.target;for(let n of[...He]){if(!Nn[n.kind].scroll||n.el.contains(t))continue;let r=n.opts.anchor??n.opts.origin;if(r&&n.at){let a=r.getBoundingClientRect();if(Math.abs(a.top-n.at.top)<2&&Math.abs(a.left-n.at.left)<2)continue}n.close("scroll")}},!0),document.addEventListener("focusin",e=>{let t=e.target;for(let n of[...He])Nn[n.kind].blur&&!n.el.contains(t)&&!n.opts.anchor?.contains(t)&&!He.slice(He.indexOf(n)+1).some(r=>r.el.contains(t))&&n.close("blur")}))}function Na(e,t,n={}){let r=n.axis??"vertical",a=i=>{if(i.defaultPrevented||i.altKey||i.metaKey||i.ctrlKey||i.shiftKey)return;let o=i.target;if(o.isContentEditable||o.matches("textarea, select, input:not([type=checkbox], [type=radio], [type=button], [type=submit])"))return;let s=[...e.querySelectorAll(t)].filter(f=>!f.hasAttribute("disabled")&&f.offsetParent!==null);if(!s.length)return;let l=s.indexOf(document.activeElement),d=r!=="horizontal"&&i.key==="ArrowDown"||r!=="vertical"&&i.key==="ArrowRight",p=r!=="horizontal"&&i.key==="ArrowUp"||r!=="vertical"&&i.key==="ArrowLeft",c=-1;i.key==="Home"?c=0:i.key==="End"?c=s.length-1:d?c=l<0?0:l+1>=s.length?n.wrap===!1?l:0:l+1:p&&(c=l<=0?n.wrap===!1?0:s.length-1:l-1),!(c<0)&&(i.preventDefault(),i.stopPropagation(),s[c].focus(),n.onMove?.(s[c]))};return e.addEventListener("keydown",a),()=>e.removeEventListener("keydown",a)}function Sr({title:e,yes:t,icon:n,note:r="",danger:a=!1,lasting:i=!1}){return new Promise(o=>{let s=document.createElement("div");s.className="fe-dlg fe-yesno";let l=[r,i?"This cannot be undone.":""].filter(Boolean).join(" ");s.innerHTML=`<div class="fe-dlg-bg scrim"></div>
      <div class="panel fe-yesno-box" role="alertdialog" aria-labelledby="fe-yesno-t"${l?' aria-describedby="fe-yesno-n"':""} tabindex="-1">
        <div class="fe-yesno-head"><span class="fe-dlg-tile" style="--tone:var(${a?"--tone-danger":"--ac"})" aria-hidden="true">${n}</span>
          <div><b id="fe-yesno-t">${y(e)}</b>${l?`<p id="fe-yesno-n">${y(l)}</p>`:""}</div></div>
        <div class="fe-yesno-acts">
          <button type="button" class="btn" data-a="no">${A.close}Cancel</button>
          <button type="button" class="btn" data-variant="solid"${a?' data-tone="danger"':""} data-a="yes">${n}${y(t)}</button>
        </div>
      </div>`,(document.getElementById("fe")??document.body).append(s);let d=!1,p=Pe(s,{kind:"dialog",place:"none",backdrop:s.querySelector(".fe-dlg-bg"),focus:s.querySelector('[data-a="no"]'),onClose:()=>{s.remove(),o(d)}});s.addEventListener("click",c=>{let f=c.target.closest("[data-a]")?.dataset.a;f&&(d=f==="yes",p.close("pick"))})})}var pu=3e3,Lo=new WeakMap;function Wd(e,t){let n=e.querySelector("svg");if(!n)return;let r=document.createElement("template");r.innerHTML=t.trim();let a=r.content.firstElementChild;if(a){for(let i of["width","height","class"]){let o=n.getAttribute(i);o!==null&&a.setAttribute(i,o)}a.setAttribute("aria-hidden","true"),n.replaceWith(a)}}function Er(e){if(!e)return;let t=Lo.get(e);t||(t={icon:e.querySelector("svg")?.outerHTML??"",timer:0},Lo.set(e,t),t.icon&&Wd(e,A.check)),clearTimeout(t.timer),e.dataset.done="";let n=t;n.timer=window.setTimeout(()=>{delete e.dataset.done,n.icon&&Wd(e,n.icon),Lo.delete(e)},pu)}async function $r(e,t){let n=await Xe(t);return n&&Er(e),n}function Pa(e,t,n,r,a=0){e.preventDefault();let i=e.clientX,o=e.clientY,s=e.target;try{s.setPointerCapture?.(e.pointerId)}catch{}let l=()=>{document.body.style.cursor=t,document.body.classList.add("fe-resizing")};a||l();let d=!1,p=f=>{let v=f.clientX-i,x=f.clientY-o;!d&&Math.hypot(v,x)<a||(!d&&a&&l(),d=!0,n(v,x))},c=()=>{if(d){let f=v=>{v.preventDefault(),v.stopImmediatePropagation()};window.addEventListener("click",f,{capture:!0,once:!0}),setTimeout(()=>window.removeEventListener("click",f,!0),0)}document.removeEventListener("pointermove",p),document.removeEventListener("pointerup",c),document.removeEventListener("pointercancel",c),document.body.style.cursor="",document.body.classList.remove("fe-resizing"),r()};document.addEventListener("pointermove",p),document.addEventListener("pointerup",c),document.addEventListener("pointercancel",c)}function Pn(e,t){let n=t.dir??1,r=t.axis==="y",a=r?n:1;e.classList.add("rz"),e.dataset.axis=t.axis,e.tabIndex=0,e.setAttribute("role","separator"),e.setAttribute("aria-orientation",r?"horizontal":"vertical"),e.setAttribute("aria-label",t.label);let i=t.axis==="xy"?"nwse-resize":r?"row-resize":"col-resize";e.addEventListener("pointerdown",o=>{if(o.button!==0)return;o.stopPropagation();let{w:s,h:l}=t.size();e.classList.add("drag"),Pa(o,i,(d,p)=>t.apply(s+d*n,l+p*a),()=>{e.classList.remove("drag"),t.commit?.()})}),e.addEventListener("click",o=>o.stopPropagation()),e.addEventListener("dblclick",o=>{o.stopPropagation(),t.reset?.(),t.commit?.()}),e.addEventListener("keydown",o=>{let s=o.shiftKey?64:16,l=r?0:o.key==="ArrowRight"?s:o.key==="ArrowLeft"?-s:0,d=t.axis!=="x"?o.key==="ArrowDown"?s:o.key==="ArrowUp"?-s:0:0;if(!l&&!d)return;o.preventDefault(),o.stopPropagation();let{w:p,h:c}=t.size();t.apply(p+l*n,c+d*a),t.commit?.()})}var Da='<span class="fe-col-rz rz" data-axis="x" title="Drag to resize \xB7 double-click to reset"></span>';var Ud={plan:["map","blue","What will be done, in what order"],spec:["clipboard","blue","What a thing must do"],architecture:["layers","purple","How a system is put together"],design:["palette","pink","How a thing should look or work"],decision:["scale","orange","A choice and why"],proposal:["bulb","yellow","An idea put forward"],brief:["target","teal","The ask, handed to someone"],report:["chart","teal","What was done or found, for a reader"],review:["eye","purple","A look over someone's work"],audit:["shield","red","A check against rules or risks"],findings:["search","orange","What a search or check turned up"],research:["telescope","blue","What outside sources say"],checkpoint:["flag","green","Where a session stopped, to pick up again"],handoff:["handoff","green","Finished work passed back"],notes:["pen","yellow","Loose notes"],log:["clock","teal","What happened, in order"],todo:["list","orange","Things to do"],feedback:["chat","orange","Bugs and wishes"],bug:["bug","red","A fault and its cause"],guide:["book","green","How to do something"],readme:["home","blue","The front page of a project"],reference:["link","blue","Facts to look up"],release:["rocket","purple","What changed in a version"],status:["pulse","green","Where things stand"],test:["test","teal","What to check, and the results"],data:["db","teal","Numbers and tables"],prompt:["sparkle","purple","Words for a model"],agent:["bot","purple","Rules or a role for an agent"],meeting:["people","pink","A call or a meeting"],directions:["compass","blue","Where a project is going"]};var Co=["red","orange","yellow","green","teal","blue","purple","pink"];var qa={red:"#e5484d",orange:"#e2701c",yellow:"#c99a06",green:"#2f9e5b",teal:"#12938c",blue:"#3b78e7",purple:"#8457d8",pink:"#d6479a"},Vd={"#ff6b6b":"red","#f05133":"red","#f85149":"red","#f783ac":"pink","#f778ba":"pink","#da77f2":"pink","#d97757":"orange","#ffa94d":"orange","#f0883e":"orange","#a1887f":"orange","#e8b923":"yellow","#d29922":"yellow","#94d82d":"green","#40c057":"green","#3fb950":"green","#38d9a9":"teal","#3bc9db":"teal","#39c5cf":"teal","#4dabf7":"blue","#4a9eff":"blue","#58a6ff":"blue","#748ffc":"purple","#b197fc":"purple","#a371f7":"purple"};for(let[e,t]of Object.entries(qa))Vd[t]=e;var Gd=e=>Co.includes(e),Ao=e=>e?Gd(e)?e:Vd[e.toLowerCase()]??null:null,Yd=e=>Gd(e)?`var(--nc-${e})`:e;var mu=["blue","green","yellow","pink","purple","orange","teal","red"].map(e=>qa[e]);function Jd(e,t){let n=(e??"").trim();if(n.startsWith("file://"))try{n=decodeURIComponent(new URL(n).pathname)}catch{return""}return t&&(n==="~"||n.startsWith("~/"))&&(n=t.replace(/\/+$/,"")+n.slice(1)),n.replace(/\/+$/,"")}var Zd="bfb-kv-migrated",uu="bfb-strip-v2:",Mr=new Map,zo=new Map,Dn=new Map,Tr=null,gu=[];function Ia(e){gu.push(e),!Tr&&typeof window<"u"&&window.addEventListener("storage",t=>{t.key&&vu(t.key)&&e(t.key)})}var vu=e=>e.startsWith("bfb-")&&!e.startsWith(uu)&&e!==Zd;function qn(e){if(!Tr)try{return localStorage.getItem(e)}catch{return null}return Mr.get(e)??null}function Oo(e,t){if(!Tr){try{localStorage.setItem(e,t)}catch{}return}Mr.get(e)===t&&!Dn.has(e)||(Mr.set(e,t),Dn.delete(e),wu(),Qd(e,t))}function Qd(e,t){zo.set(e,[...zo.get(e)??[],t]);let n=()=>{zo.delete(e),(Mr.get(e)===t||e===Zd)&&Dn.set(e,t)};try{ec(Tr.set({[e]:t}).catch(n))}catch{n()}}function bu(e){let t=()=>{Mr.has(e)||Dn.set(e,null)};try{ec(Tr.remove(e).catch(t))}catch{t()}}function wu(){let e=[...Dn];Dn.clear();for(let[t,n]of e)n===null?bu(t):Qd(t,n)}var Xd=new Set;function ec(e){Xd.add(e),e.finally(()=>Xd.delete(e))}var In="random",xu=(e=new Date)=>Math.floor((e.getTime()-e.getTimezoneOffset()*6e4)/864e5),tc=(e,t)=>t?tc(t,e%t):e;function nc(e,t,n=xu()){for(;tc(t,e.length)!==1;)t++;return e[n*t%e.length]}var Eu="bfb-view",ac="bfb-theme",$u="bfb-palette",ic=["slate","pine","rose","copper","teal","violet","sand","ink","ocean","forest","ember","nord","mocha","solar","grove","velvet","coral","neon","matcha","plum"],Mu="bfb-sky",Tu="bfb-glow",Lu="bfb-motion",Cu="bfb-density",Au="bfb-show-hidden";var zu="bfb-settings-v1";var rc={showSidebar:!0,dateFormat:"short",terminalApp:"ghostty",terminalCmd:"",excludedFileExtensions:["pdf","html","htm"]};var Ou=new WeakMap,Hu=e=>Object.fromEntries(Object.entries(e).map(([t,n])=>[t,JSON.stringify(n)]));function Nu(){try{return{...rc,...JSON.parse(qn(zu)??"{}")}}catch{return{...rc}}}var Pu=new Set;function Gt(){let e=Nu();return Ou.set(e,Hu(e)),Pu.add(new WeakRef(e)),e}var Ho="bfb-home-v1";function No(e){let t=e.match(/^\/Users\/[^/]+/)?.[0];return t&&t!=="/Users/Shared"?(qn(Ho)!==t&&Oo(Ho,t),t):qn(Ho)??""}var Du=(e=Gt())=>Jd(e.notesRoot,No(""));function oc(e=Gt()){let t=Du(e);return t?`${t}/${(e.feedbackFile??"").trim().replace(/^\/+/,"")||"feedback.md"}`:""}var ja=(e,t,n)=>{let r=e.get();return r===In?nc(t,n):r},sc=()=>ja(ju,ic,7),lc=()=>ja(Ru,go.filter(e=>e!==za.sky),3),dc=()=>ja(_u,vo.filter(e=>e!==za.glow),5),cc=()=>ja(Fu,uo.map(e=>e[0]).filter(e=>e!==za.motion),2);function qu(e){try{return sessionStorage.getItem(e)}catch{return null}}function Iu(e,t){try{sessionStorage.setItem(e,t)}catch{}}function Lr(e,t,n,r="profile"){let a=r==="tab";return{get:()=>t(a?qu(e):qn(e)),set:i=>{let o=n(i);a?Iu(e,o):Oo(e,o)},onChange:i=>{a||Ia(o=>{o===e&&i()})}}}var Ae=(e,t="",n)=>Lr(e,r=>r??t,r=>r,n),Yt=(e,t,n)=>Lr(e,r=>t.includes(r??"")?r:n,r=>r),pn=(e,t,n="1",r="0")=>Lr(e,a=>a===n?!0:a===r?!1:t,a=>a?n:r);function Le(e,t,n=()=>!0,r){let a=()=>JSON.parse(JSON.stringify(t));return Lr(e,i=>{if(i===null)return a();try{let o=JSON.parse(i);return n(o)?o:a()}catch{return a()}},i=>JSON.stringify(i),r)}var hn=(e,t,n=Number.isFinite)=>Lr(e,r=>{let a=parseInt(r??"");return n(a)?a:t},r=>String(r)),Y0=Le("bfb-cm-pictures",[],Array.isArray,"tab"),J0=Le("bfb-fan-v1",{},e=>!!e&&typeof e=="object"),X0=Ae(Eu,"details"),ju=Yt($u,[In,...ic],"slate"),Ru=Yt(Mu,[In,...go],"aurora"),_u=Yt(Tu,[In,...vo],"palette"),Fu=Yt(Lu,[In,...uo.map(e=>e[0])],"drift"),Z0={sky:Ae("bfb-sky-last","aurora"),glow:Ae("bfb-glow-last","northern"),motion:Ae("bfb-motion-last","drift")},Q0=hn(Cu,3,e=>e>=1&&e<=5);var e1=pn(Au,!1,"true","false"),t1=pn("bfb-dirs-first-v1",!1);var Bu=["notesRoot","feedbackFile","editableFolders"],n1=[...Bu,"openWithCmds","openWith","fileMenu","terminalApp","terminalCmd","excludedFileExtensions"];var fc={stat:{args:{},reply:"stat",fields:{root:"string",count:"number"}},list:{args:{},reply:"list",fields:{notes:"array"}},read:{args:{},reply:"note",fields:{rel:"string",text:"string",mtime:"number"}},write:{args:{text:"string",expectMtime:"number?"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},create:{args:{text:"string?"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},writeBinary:{args:{base64:"string"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},rename:{args:{to:"string"},reply:"renamed",fields:{rel:"string",to:"string"},writes:!0},delete:{args:{notes:"boolean?"},reply:"deleted",fields:{rel:"string",trashed:"string"},writes:!0},trashList:{args:{},reply:"trash",fields:{notes:"array"}},restore:{args:{trashed:"string",to:"string?",notes:"boolean?"},reply:"restored",fields:{rel:"string",trashed:"string"},writes:!0},purge:{args:{trashed:"string"},reply:"purged",fields:{trashed:"string"},writes:!0},piShow:{args:{},reply:"pi",fields:{ok:"boolean",message:"string"}},history:{args:{},reply:"history",fields:{versions:"array",repo:"boolean"}},version:{args:{sha:"string"},reply:"version",fields:{sha:"string",text:"string"}},search:{args:{query:"string?"},reply:"search",fields:{hits:"array"}},fileRead:{args:{offset:"number?"},reply:"file",fields:{text:"string",mtime:"number"}},fileStat:{args:{},reply:"fstat",fields:{mtime:"number",size:"number"}},fileWrite:{args:{text:"string",expectMtime:"number"},reply:"written",fields:{mtime:"number",backup:"string"},writes:!0},fileCreate:{args:{text:"string"},reply:"written",fields:{mtime:"number"},writes:!0},fileTrash:{args:{rels:"array"},reply:"fileTrashed",fields:{moved:"array",left:"number"},writes:!0,own:!0},fileUntrash:{args:{moved:"array"},reply:"fileBack",fields:{paths:"array",left:"number"},writes:!0,own:!0},commentsRead:{args:{},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?"}},commentsWrite:{args:{ops:"array"},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?"},writes:!0},suggestAccept:{args:{thread:"string",comment:"string",start:"number",end:"number",expectMtime:"number"},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?",text:"string",mtime:"number"},writes:!0},commentsSearch:{args:{query:"string?"},reply:"commentsSearch",fields:{hits:"array"}},docsIndex:{args:{},reply:"docsIndex",fields:{docs:"array"}},people:{args:{},reply:"people",fields:{peers:"array"}},sendThread:{args:{thread:"string",to:"string"},reply:"sent",fields:{to:"string",thread:"string"}},find:{args:{q:"object"},reply:"found",fields:{files:"array",names:"array",end:"object"}},around:{args:{path:"string",line:"number?"},reply:"around",fields:{from:"number",total:"number",lines:"array"}},archive:{args:{path:"string"},reply:"archive",fields:{kind:"string",bytes:"number",capped:"boolean",entries:"array"}},archiveFile:{args:{path:"string",name:"string"},reply:"archiveFile",fields:{size:"number",cut:"boolean",base64:"string"}},office:{args:{path:"string",sheet:"number?"},reply:"office",fields:{kind:"string",names:"array",at:"number"}},fileHead:{args:{path:"string"},reply:"fileHead",fields:{size:"number",base64:"string"}},keepFile:{args:{name:"string",base64:"string"},reply:"keptFile",fields:{path:"string"},own:!0},unmapped:{args:{path:"string"},reply:"unmapped",fields:{kept:"boolean"},desk:!0},projectOf:{args:{path:"string?"},reply:"projectOf",fields:{project:"string?"}},lately:{args:{path:"string?",recent:"array?"},reply:"lately",fields:{project:"string?",files:"array"}},pdf:{args:{html:"string"},reply:"pdf",fields:{base64:"string"}},picture:{args:{html:"string"},reply:"picture",fields:{base64:"string"}},docIcons:{args:{path:"string"},reply:"docIcons",fields:{icons:"object"}},home:{args:{},reply:"home",fields:{home:"string"}},finderPlaces:{args:{},reply:"finderPlaces",fields:{favourites:"array",disks:"array"}},netDisk:{args:{action:"string?",device:"string?",address:"string?",share:"string?",shares:"array?"},reply:"netDisk",fields:{disks:"array"},own:!0},terminalAsks:{args:{filed:"array?",localOnly:"boolean?"},reply:"terminalAsks",fields:{list:"array"},desk:!0},dpPages:{args:{},reply:"dpPages",fields:{pages:"array",goals:"array?"}},prStates:{args:{urls:"array"},reply:"prStates",fields:{prs:"object"}},directionsDocs:{args:{},reply:"directionsDocs",fields:{docs:"array"}},dp:{args:{verb:"string",slug:"string"},reply:"dp",fields:{result:"any"}},captures:{args:{},reply:"captures",fields:{takes:"array",texts:"object"}},captureSave:{args:{do:"string",id:"string",base64:"string?",text:"string?",was:"string?",n:"number?",line:"number?",seconds:"number?",replace:"number?"},reply:"captures",fields:{takes:"array",texts:"object"},writes:!0},captureWords:{args:{id:"string",n:"number"},reply:"captures",fields:{takes:"array",texts:"object"}},hear:{args:{base64:"string",mime:"string?"},reply:"heard",fields:{text:"string"}},hearWarm:{args:{form:"boolean?"},reply:"warmed",fields:{ok:"boolean"}},hearMeant:{args:{text:"string"},reply:"meant",fields:{to:"string",text:"string",when:"string"}},hearForm:{args:{fields:"array",text:"string"},reply:"formFilled",fields:{fills:"array",left:"string"}},syncState:{args:{},reply:"syncState",fields:{repo:"boolean",state:"object?"}},savedList:{args:{},reply:"saved",fields:{exists:"boolean",items:"array",tags:"object?"}},savedSync:{args:{writes:"array?",removes:"array?",tags:"object?",createOnly:"boolean?",expect:"object?"},reply:"savedSynced",fields:{written:"array",skipped:"array",removed:"array",changed:"array",stamps:"object"},writes:!0},services:{args:{},reply:"services",fields:{services:"array"}},service:{args:{name:"string",action:"string?"},reply:"service",fields:{name:"string",up:"boolean",url:"string"}},pick:{args:{start:"string?",kind:"string?"},reply:"picked",fields:{root:"string"},desk:!0},phone:{args:{action:"string?"},reply:"phone",fields:{on:"boolean",server:"boolean",served:"boolean",url:"string",why:"string"},desk:!0},phoneSeed:{args:{kv:"object"},reply:"seeded",fields:{},desk:!0},svc_seen:{args:{port:"any"},reply:"svc_seen",fields:{},desk:!0}};var De=class extends Error{constructor(n,r){super(r);this.code=n;this.name="NotesError"}};var Wu="com.better_file_browser.notes",Uu=e=>Array.isArray(e)?"array":typeof e;function Vu(e,t){let n=fc[e],r=t;return!n||!r||typeof r!="object"||r.t!==n.reply?"kind":Object.entries(n.fields).find(([a,i])=>{let o=r[a];if(o==null)return!i.endsWith("?")&&(i!=="any"||o===void 0);let s=i.replace("?","");return s!=="any"&&Uu(o)!==s})?.[0]??""}function K(e){return new Promise((t,n)=>{try{chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:Wu,payload:e},r=>{let a=chrome.runtime.lastError;if(a||!r)return n(new De("unavailable",a?.message||"no answer from the extension worker"));if(!r.ok)return n(new De("unavailable",r.error||"notes host not installed"));let i=r.response;if(i?.t==="error")return n(new De(String(i.code),String(i.message)));let o=Vu(e.op,i);if(o)return n(new De("notes_bad_reply",`the answer to ${e.op} came without its ${o}`));t(i)})}catch(r){n(new De("unavailable",String(r)))}})}var Gu=(e,t)=>K({op:"fileRead",root:e,rel:t}),ke={stat:e=>K({op:"stat",root:e}),list:e=>K({op:"list",root:e}).then(t=>t.notes),read:(e,t)=>K({op:"read",root:e,rel:t}),write:(e,t,n,r)=>K({op:"write",root:e,rel:t,text:n,expectMtime:r}),create:(e,t,n="")=>K({op:"create",root:e,rel:t,text:n}),rename:(e,t,n)=>K({op:"rename",root:e,rel:t,to:n}),writeBinary:(e,t,n)=>K({op:"writeBinary",root:e,rel:t,base64:n}),delete:(e,t)=>K({op:"delete",root:e,rel:t,notes:!0}),deleteFile:(e,t)=>K({op:"delete",root:e,rel:t}),trashList:e=>K({op:"trashList",root:e}).then(t=>t.notes),restore:(e,t,n)=>K({op:"restore",root:e,trashed:t,to:n,notes:!0}),restoreFile:(e,t,n)=>K({op:"restore",root:e,trashed:t,to:n}),purge:(e,t)=>K({op:"purge",root:e,trashed:t}),piShow:(e,t)=>K({op:"piShow",root:e,rel:t}),pick:(e,t)=>K({op:"pick",start:e,kind:t}).then(n=>n.root),home:()=>K({op:"home"}).then(e=>e.home),history:(e,t)=>K({op:"history",root:e,rel:t}),version:(e,t,n)=>K({op:"version",root:e,rel:t,sha:n}),search:(e,t)=>K({op:"search",root:e,query:t}).then(n=>n.hits),fileRead:Gu,fileStat:(e,t)=>K({op:"fileStat",root:e,rel:t}),fileTrash:(e,t)=>K({op:"fileTrash",root:e,rels:t}),fileUntrash:e=>K({op:"fileUntrash",moved:e}),commentsRead:(e,t)=>K({op:"commentsRead",root:e,rel:t}),commentsWrite:(e,t,n)=>K({op:"commentsWrite",root:e,rel:t,ops:n}),suggestAccept:(e,t,n)=>K({op:"suggestAccept",root:e,rel:t,...n}),finderPlaces:()=>K({op:"finderPlaces"}).then(({favourites:e,disks:t,network:n=[]})=>({favourites:e,disks:t,network:n})),netDisk:e=>K({op:"netDisk",...e}),prStates:e=>K({op:"prStates",urls:e}).then(t=>t.prs??{}),dpPages:()=>K({op:"dpPages"}).then(e=>e.pages??[]),dpWaiting:()=>K({op:"dpPages"}).then(e=>({pages:e.pages??[],goals:e.goals??[]})),directionsDocs:()=>K({op:"directionsDocs"}).then(e=>e.docs??[]),dp:(e,t,n)=>K({op:"dp",verb:e,slug:t,payload:n}).then(r=>r.result),captures:e=>K({op:"captures",root:e}),captureSave:(e,t)=>K({op:"captureSave",root:e,...t}),captureWords:(e,t,n)=>K({op:"captureWords",root:e,id:t,n}),hear:(e,t)=>K({op:"hear",base64:e,mime:t}).then(n=>n.text),hearWarm:(e=!1)=>K({op:"hearWarm",form:e}).then(t=>t.ok),hearMeant:e=>K({op:"hearMeant",text:e}),hearForm:(e,t)=>K({op:"hearForm",fields:e,text:t}),find:e=>K({op:"find",q:e}),around:(e,t)=>K({op:"around",path:e,line:t}),archive:e=>K({op:"archive",path:e,parts:!0}),office:(e,t=0)=>K({op:"office",path:e,sheet:t,parts:!0}),keepFile:(e,t)=>K({op:"keepFile",name:e,base64:t}).then(n=>n.path),archiveFile:(e,t)=>K({op:"archiveFile",path:e,name:t,parts:!0}),fileHead:e=>K({op:"fileHead",path:e}),unmapped:e=>K({op:"unmapped",path:e}).then(()=>{},()=>{}),projectOf:e=>K({op:"projectOf",path:e}).then(t=>t.project),lately:(e,t)=>K({op:"lately",path:e,recent:t}),pdf:e=>K({op:"pdf",html:e,parts:!0}).then(t=>t.base64),terminalAsks:e=>K({op:"terminalAsks",...e}).then(t=>t.list??[]),picture:e=>K({op:"picture",html:e,parts:!0}).then(t=>t.base64),docIcons:e=>K({op:"docIcons",path:e}).then(t=>t.icons??{}),docsIndex:()=>K({op:"docsIndex"}).then(e=>e.docs??[]),people:()=>K({op:"people"}).then(e=>e.peers??[]),sendThread:(e,t,n,r)=>K({op:"sendThread",root:e,rel:t,thread:n,to:r}),phone:(e="status")=>K({op:"phone",action:e}),commentsSearch:e=>K({op:"commentsSearch",query:e}).then(t=>t.hits??[]),syncState:e=>K({op:"syncState",root:e}),savedList:e=>K({op:"savedList",root:e}),savedSync:(e,t)=>K({op:"savedSync",root:e,...t}),services:()=>K({op:"services"}).then(e=>e.services??[]),service:(e,t)=>K({op:"service",name:e,action:t}),phoneSeed:e=>K({op:"phoneSeed",kv:e}),fileCreate:(e,t,n)=>K({op:"fileCreate",root:e,rel:t,text:n}),fileWrite:(e,t,n,r)=>K({op:"fileWrite",root:e,rel:t,text:n,expectMtime:r})};var pc=e=>/directions[^/]*\.md$/i.test(e);var hc=Ud;var mc=Le("bfb-doc-icons-v1",{},e=>!!e&&typeof e=="object"),uc=null,Yu=()=>uc??={...mc.get()};mc.onChange(()=>{uc=null});var Ju=/\/_(?:\d{8}-[^/]+|checkpoint|precompact-checkpoint)\.claude\.md$/;function Xu(e){return pc(e)?"directions":e===oc()?"feedback":Ju.test(e)?"checkpoint":""}function gc(e){let t=Yu()[e];if(!t){let a=Xu(e);return a?{icon:a,color:""}:null}let[n,r=""]=t.split(" ");return{icon:n==="-"?"":n,color:r}}var wc={js:"#f0db4f",mjs:"#f0db4f",cjs:"#f0db4f",ts:"#3178c6",tsx:"#61dafb",jsx:"#61dafb",html:"#e34c26",htm:"#e34c26",xml:"#e06c75",vue:"#42b883",svelte:"#ff3e00",css:"#264de4",scss:"#cc6699",less:"#1d365d",json:"#00b894",yaml:"#cc2936",yml:"#cc2936",toml:"#9c4221",md:"#a8b4c1",mdx:"#a8b4c1",txt:"#c0c8d0",rst:"#c0c8d0",py:"#3776ab",rb:"#cc342d",go:"#00add8",rs:"#dea584",java:"#ed8b00",kt:"#7f52ff",swift:"#f05138",dart:"#0175c2",sh:"#4eaa25",bash:"#4eaa25",zsh:"#4eaa25",fish:"#4eaa25",c:"#a8b9cc",cpp:"#00599c",h:"#a8b9cc",cs:"#239120",php:"#777bb4",r:"#276dc2",sql:"#e38d13",db:"#e38d13",sqlite:"#e38d13",pdf:"#e44c38",png:"#9b59b6",jpg:"#9b59b6",jpeg:"#9b59b6",gif:"#9b59b6",svg:"#ff9900",webp:"#9b59b6",ico:"#9b59b6",avif:"#9b59b6",mp4:"#e74c3c",mov:"#e74c3c",avi:"#e74c3c",mkv:"#e74c3c",webm:"#e74c3c",mp3:"#e67e22",wav:"#e67e22",flac:"#e67e22",ogg:"#e67e22",m4a:"#e67e22",zip:"#795548",tar:"#795548",gz:"#795548",rar:"#795548","7z":"#795548",env:"#ffd700",dockerfile:"#2496ed",lock:"#8b949e"},Cr=new Set(["png","jpg","jpeg","gif","svg","webp","ico","avif","bmp"]);var Et='<svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',xc='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',Zu=new Set(["Desktop","Documents","Downloads","Projects","Library","Movies","Music","Pictures","Applications","Code","Public","Sites"]),Po=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Do=e=>e.map(t=>t/255).map(t=>t<=.03928?t/12.92:((t+.055)/1.055)**2.4).reduce((t,n,r)=>t+n*[.2126,.7152,.0722][r],0),Qu=Do(Po("#fafbfe")),eg=Do(Po("#1b222c")),tg=3;function vc(e,t){let n=Po(e),r=t?255:0,a=t?eg:Qu,i=n;for(let o=0;o<=1;o+=.05){i=n.map(l=>Math.round(l+(r-l)*o));let s=Do(i);if((Math.max(s,a)+.05)/(Math.min(s,a)+.05)>=tg)break}return"#"+i.map(o=>o.toString(16).padStart(2,"0")).join("")}var bc=new Map,ng=e=>bc.get(e)??bc.set(e,[vc(e,!1),vc(e,!0)]).get(e);function rg(e){let t=wc[e.toLowerCase()]??"#6e7681",n=`var(--fi,${t})`,[r,a]=ng(t),i=e.length<=3?e.toUpperCase():e.slice(0,3).toUpperCase();return`<svg data-fi style="--fi-l:${r};--fi-d:${a}" width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 0.5h8l5.5 5.5V17a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 2 0.5z" fill="${n}" fill-opacity=".1" stroke="${n}" stroke-width="1.1"/>
    <path d="M10 0.5v5.5h5.5" fill="none" stroke="${n}" stroke-width="1.1"/>
    <text x="8" y="14.5" text-anchor="middle" font-family="'SF Mono',Menlo,Consolas,monospace" font-size="4.5" font-weight="700" fill="${n}">${i}</text>
  </svg>`}function yc(e=""){let t=Zu.has(e);return`<svg width="18" height="15" viewBox="0 0 18 15" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.5 3.8A.8.8 0 0 1 1.3 3h3.9l1.7 2H17.2a.8.8 0 0 1 .8.8V13.2a.8.8 0 0 1-.8.8H1.3a.8.8 0 0 1-.8-.8z" fill="${t?"#e8a838":"#4a9eff"}"/>
    <path d="M0.5 3.8A.8.8 0 0 1 1.3 3h3.9l1.7 2H17.2a.8.8 0 0 1 .8.8V13.2a.8.8 0 0 1-.8.8H1.3a.8.8 0 0 1-.8-.8z" fill="none" stroke="${t?"#c4882a":"#2980d9"}" stroke-width=".6"/>
  </svg>`}function qo(e){return Ao(e)===e?Yd(e):/^(#[0-9a-fA-F]{3,8}|var\(--nc-[a-z]+\))$/.test(e)||/^[a-zA-Z]{1,20}$/.test(e)?e:"#6e7681"}var Ra={image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3-3a2 2 0 0 0-3 0L6 21"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',test:'<path d="M9 2v6L4 18a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3L15 8V2M8 2h8M7 14h10"/>',box:'<path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9"/>',db:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',terminal:'<path d="m4 17 6-6-6-6M12 19h8"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',bug:'<rect width="8" height="14" x="8" y="6" rx="4"/><path d="M19 7l-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',video:'<rect width="14" height="12" x="2" y="6" rx="2"/><path d="m22 8-6 4 6 4z"/>',chart:'<path d="M3 3v18h18M7 16v-4M12 16V8M17 16v-7"/>',shield:'<path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',branch:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="8" r="3"/><path d="M6 9v6M18 11a6 6 0 0 1-6 6H9"/>',bot:'<rect width="16" height="12" x="4" y="8" rx="2"/><path d="M12 8V4H8M2 14h2M20 14h2M15 13v2M9 13v2"/>',sparkle:'<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',clipboard:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h6"/>',layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',palette:'<path d="M12 2a10 10 0 1 0 0 20c1.7 0 2-1.5 1.3-2.5-1-1.5 0-3.5 2-3.500H18a4 4 0 0 0 4-4c0-5.5-4.5-10-10-10z"/><path d="M8 8h.01M14 6.500h.01M17.5 10.500h.01M6.5 13h.01"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',bulb:'<path d="M9 18h6M10 22h4M15 14c.2-1 .7-1.7 1.5-2.500A5 5 0 0 0 18 8 6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',telescope:'<path d="m3 13 12-7 3 6-12 5zM15 6l3-2 3 7-3 1M9 16l-2 6M11 15l4 7M3 13l1.5 4"/>',flag:'<path d="M4 22V4c4-3 8 3 16 0v11c-8 3-12-3-16 0"/>',handoff:'<path d="M3 8h14M13 4l4 4-4 4M21 16H7M11 12l-4 4 4 4"/>',pen:'<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.500zM15 5l4 4"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',list:'<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',home:'<path d="m3 10 9-8 9 8v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/>',rocket:'<path d="M12 15 9 12c1-5 4-10 12-10 0 8-5 11-10 13zM9 12H4l3-5h5M12 15v5l5-3v-5M4 17c-1 1-1 4-1 4s3 0 4-1"/>',pulse:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',people:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.200a4 4 0 0 1 0 7.600M22 21v-2a4 4 0 0 0-3-3.9"/>',compass:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',wrench:'<path d="M14.5 6.500a4 4 0 0 1 5-5l-2.5 2.5 1 2 2 1 2.5-2.500a4 4 0 0 1-5 5L8 19a2.5 2.5 0 0 1-3.5-3.500z"/>',calendar:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>',money:'<path d="M12 2v20M17 6H9.500a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',cup:'<path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.500a3 3 0 0 1 0 6H17M8 2v2M12 2v2"/>',plane:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>'};function ag(e,t,n){let r=qo(t),a=`<path d="M2 0.5h8l5.5 5.5V17a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 2 0.5z" fill="${r}" fill-opacity="0.12" stroke="${r}" stroke-width="1.1"/>
    <path d="M10 0.5L15.5 6H10z" fill="${r}" fill-opacity="0.75"/>`;if(n&&Ra[n])return`<svg width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">${a}
    <svg x="3" y="7" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="${r}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${Ra[n]}</svg></svg>`;let o=String(e||"?").slice(0,4).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return`<svg width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">${a}
    <text x="8" y="14.5" text-anchor="middle" font-family="'SF Mono',Menlo,Consolas,monospace" font-size="4.5" font-weight="700" fill="${r}">${o}</text>
  </svg>`}var ig=e=>{let t=hc[e.icon];return[t?.[0]??(Ra[e.icon]?e.icon:""),e.color||(t?.[1]??"")]};function og(e){let[t,n]=ig(e),r=n?`var(--nc-${n})`:"var(--mt)";return t?`<svg data-mark width="16" height="18" viewBox="0 -1.5 24 27" fill="none" stroke="${r}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${Ra[t]}</svg>`:ag("MD",n?r:wc.md)}function _a(e){let t=gc(e),n=e.slice(e.lastIndexOf("/")+1);return t?og(t):rg(n.includes(".")?n.split(".").pop().toLowerCase():"")}var st={...Object.fromEntries(Object.entries(Dd).map(([e,t])=>[e,yr(t)])),drag:'<svg width="10" height="14" viewBox="0 0 10 14"><circle cx="3" cy="3" r="1.2" fill="currentColor"/><circle cx="3" cy="7" r="1.2" fill="currentColor"/><circle cx="3" cy="11" r="1.2" fill="currentColor"/><circle cx="7" cy="3" r="1.2" fill="currentColor"/><circle cx="7" cy="7" r="1.2" fill="currentColor"/><circle cx="7" cy="11" r="1.2" fill="currentColor"/></svg>'};var sg={unavailable:"Notes helper not answering",notes_missing:"That file is not there any more; it may have been moved or deleted.",notes_conflict:"The file changed on disk since it was opened. Reload it, then try again.",notes_bad_reply:"The notes host and this page are different versions. Reload the extension and this page.",no_captures:"Open this page in bfb to add to it.",phone_refused:"Open bfb at its tailnet address to do this.",phone_folder:"Allow this folder on the Mac first: Settings, Editing.","read-failed":"The file could not be read.","write-failed":"The change could not be saved.","match-timeout":"The search took too long. Narrow it and try again."},lg=e=>e&&typeof e=="object"&&typeof e.code=="string"?e.code:"",kc=e=>e instanceof Error?e.message:typeof e=="string"?e:e?.message??"",Ar=e=>kc(e);function we(e,t=""){let n=sg[lg(e)];if(n)return n;let r=kc(e).trim(),a=t?`${t} failed`:"That did not work";return r?`${a}: ${r}`:`${a}.`}var jo=new Set(["sh","bash","zsh","fish","js","mjs","cjs","ts","tsx","jsx","py","rb","go","rs","java","kt","swift","c","cpp","h","cs","php","css","scss","less","html","htm","xml","svg","vue","svelte","yaml","yml","toml","ini","conf","env","sql",...br,"txt","log","rst","lock","gitignore","csv","diff","patch","dockerfile","containerfile","makefile","jsonc","graphql","gql","proto","ipynb"]),Or=new Set(["tsv","csv"]),Mc=new Set(["jsonl","ndjson"]),Re={codeChars:2e6,tableRows:5e3,jsonlLines:2e3,treeNodes:2e4};function Rn(e){return e.trim()?_n(e)?'<div class="notice fe-ql-note">Binary file, no text to show.</div>':"":'<div class="notice fe-ql-note">Empty file.</div>'}function _n(e){let t=e.slice(0,1e3);if(t.includes("\0"))return!0;let n=0;for(let r of t){let a=r.charCodeAt(0);(a<9||a>13&&a<32||a===65533)&&n++}return t.length>0&&n/t.length>.1}var ae=e=>e.split(" ");function dg(e){let t=new Map;for(let r of e.kw)t.set(r,"tok-kw");let n=e.kwCats;if(n){for(let r of n.ctrl??[])t.set(r,"tok-kw-ctrl");for(let r of n.type??[])t.set(r,"tok-type");for(let r of n.builtin??[])t.set(r,"tok-builtin");for(let r of n.lit??[])t.set(r,"tok-lit")}return t}var cg="if then elif else fi for while until do done case esac in function select local export readonly declare unset return exit break continue shift eval exec source alias trap set echo printf read cd test true false",Sc="const let var function return if else for while do switch case break continue new class extends super this typeof instanceof in of import export from default async await yield try catch finally throw delete void null undefined true false interface type enum implements private public protected readonly static namespace declare as is keyof never unknown any string number boolean object symbol",fg="def class return if elif else for while break continue pass import from as with lambda try except finally raise yield global nonlocal assert del in is not and or None True False async await match self",pg="select from where insert into update delete join left right inner outer full cross on using group by order having limit offset create table drop alter add column index view as and or not null primary key foreign references distinct union all values set default check constraint unique case when then else end exists between like ilike in is with returning interval asc desc cascade if replace begin commit rollback grant",hg="func package import return if else for range switch case break continue defer go chan select map struct interface type var const nil true false make new len cap append",mg="fn let mut pub use mod struct enum impl trait return if else for while loop match break continue ref self Self crate super move async await dyn where unsafe true false Some None Ok Err",ug="query mutation subscription fragment on type interface union enum input scalar directive schema implements extend true false null",gg="syntax package import message enum service rpc returns option repeated optional required oneof map reserved public weak true false",Ec={ctrl:ae("return if else for while do switch case break continue new throw try catch finally yield await delete in of"),type:ae("interface type enum implements string number boolean object symbol any unknown never void keyof readonly as is namespace"),builtin:ae("this super console"),lit:ae("true false null undefined")},vg={ctrl:ae("return if elif else for while break continue pass raise yield try except finally with assert del in is not and or match async await"),builtin:ae("self print len range"),lit:ae("None True False")},bg={ctrl:ae("return if else for range switch case break continue defer go select"),type:ae("chan map struct interface type"),builtin:ae("make new len cap append"),lit:ae("nil true false")},wg={ctrl:ae("return if else for while loop match break continue move async await unsafe where"),type:ae("struct enum impl trait mod dyn"),lit:ae("true false Some None Ok Err self Self")},xg={ctrl:ae("select from where insert into update delete join on group by order having limit union with returning case when then else end"),type:ae("table view index text varchar char int integer bigint smallint serial bigserial boolean bool numeric decimal real float double precision date time timestamp timestamptz interval json jsonb uuid bytea"),builtin:ae("count sum avg min max coalesce now array_agg jsonb_build_object"),lit:ae("null true false")},Tc={shell:{line:["#"],strings:['"',"'"],vars:!0,kw:cg.split(" "),kwCats:{ctrl:ae("if then elif else fi for while until do done case esac return exit break continue"),builtin:ae("echo printf read cd test eval exec source"),lit:ae("true false")}},js:{line:["//"],block:["/*","*/"],strings:['"',"'","`"],tickML:!0,deco:!0,regexLiterals:!0,namedTypes:!0,kw:Sc.split(" "),kwCats:Ec},py:{line:["#"],strings:[],deco:!0,kw:fg.split(" "),kwCats:vg,strRules:['[rbfuRBFU]{0,2}"""[\\s\\S]*?"""',"[rbfuRBFU]{0,2}'''[\\s\\S]*?'''",'[rbfuRBFU]{0,2}"(?:\\\\.|[^"\\\\\\n])*"',"[rbfuRBFU]{0,2}'(?:\\\\.|[^'\\\\\\n])*'"]},go:{line:["//"],block:["/*","*/"],strings:['"',"`"],tickML:!0,namedTypes:!0,kw:hg.split(" "),kwCats:bg},rs:{line:["//"],block:["/*","*/"],strings:[],namedTypes:!0,kw:mg.split(" "),kwCats:wg,strRules:['r#+"[\\s\\S]*?"#+','r"[^"\\n]*"','b?"(?:\\\\.|[^"\\\\\\n])*"']},sql:{line:["--"],block:["/*","*/"],strings:["'",'"'],caseless:!0,kw:pg.split(" "),kwCats:xg,special:[{kind:"var",pattern:"(?<!:):[A-Za-z_]\\w*|\\$\\d+"}]},json:{strings:['"'],kw:[],kwCats:{lit:ae("true false null")},special:[{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},http:{line:["#"],strings:['"'],kw:ae("GET POST PUT PATCH DELETE HEAD OPTIONS HTTP"),kwCats:{lit:ae("true false null")},special:[{kind:"key",pattern:"^[A-Za-z][\\w-]*(?=:[ \\t])"},{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},md:{strings:[],kw:[],prose:!0,special:[{kind:"cmt",pattern:"<!--[\\s\\S]*?(?:-->|$)"},{kind:"meta",pattern:"^[ \\t]*(?:```|~~~)[^\\n]*"},{kind:"section",pattern:"^#{1,6}[ \\t][^\\n]*"},{kind:"cmt",pattern:"^>[^\\n]*"},{kind:"tag",pattern:"^[ \\t]*(?:[-*+]|\\d+[.)])(?=[ \\t])"},{kind:"str",pattern:"`[^`\\n]+`"},{kind:"key",pattern:"!?\\[[^\\]\\n]*\\]\\([^)\\n]*\\)"},{kind:"deco",pattern:"\\*\\*[^*\\n]+\\*\\*|__[^_\\n]+__"},{kind:"meta",pattern:"^[ \\t]*\\|?(?:[ \\t]*:?-{3,}:?[ \\t]*\\|)+[^\\n]*"}]},cfg:{line:["#",";"],strings:['"',"'"],vars:!0,kw:[]},cstyle:{line:["//"],block:["/*","*/"],strings:['"',"'"],deco:!0,namedTypes:!0,kw:Sc.split(" "),kwCats:Ec},css:{block:["/*","*/"],strings:['"',"'"],deco:!0,kw:[],kwCats:{lit:ae("none auto inherit initial unset transparent important")},special:[{kind:"tag",pattern:"(?<=^[ \\t]*)(?![@/*])[^\\s{};:][^{};\\n]*(?=[ \\t]*\\{)|(?<=^[ \\t]*):[^{};\\n]*(?=[ \\t]*\\{)"},{kind:"key",pattern:"(?<=^[ \\t]*|[{;][ \\t]*)-{0,2}[A-Za-z][\\w-]*(?=[ \\t]*:)"},{kind:"num",pattern:"#[0-9a-fA-F]{3,8}\\b|-?(?:\\d*\\.)?\\d+(?:px|em|rem|vh|vw|vmin|vmax|ch|ex|fr|deg|ms|s|%)?(?![\\w-])"}]},jsonc:{line:["//"],block:["/*","*/"],strings:['"'],kw:[],kwCats:{lit:ae("true false null")}},graphql:{line:["#"],strings:['"'],kw:ae(ug),kwCats:{ctrl:ae("query mutation subscription fragment on"),type:ae("type interface union enum input scalar"),lit:ae("true false null")}},proto:{line:["//"],block:["/*","*/"],strings:['"'],kw:ae(gg),namedTypes:!0,kwCats:{ctrl:ae("import rpc returns"),type:ae("message enum service oneof map"),lit:ae("true false")}},html:{block:["<!--","-->"],strings:[],kw:[],special:[{kind:"tag",pattern:"<\\/?[A-Za-z][^>]*>"}]},yaml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:ae("true false null yes no True False Null")},special:[{kind:"meta",pattern:"^(?:---|\\.\\.\\.)[ \\t]*$"},{kind:"key",pattern:"(?<=^[ \\t]*(?:-[ \\t]+)?)[A-Za-z_][\\w.-]*(?=[ \\t]*:(?:[ \\t]|$))"},{kind:"deco",pattern:"(?<=[:\\s-][ \\t]*)[&*][A-Za-z_][\\w-]*"},{kind:"str",pattern:`(?<=:[ \\t]+|^[ \\t]*-[ \\t]+)(?!['"#&*|>\\[{]|(?:true|false|null|yes|no|True|False|Null|~|[-+]?\\d[\\d_.]*)[ \\t]*(?:#|$))[^\\n#]*[^\\s#]`}]},toml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:ae("true false")},special:[{kind:"section",pattern:"^\\[[^\\]\\n]+\\]"},{kind:"key",pattern:"^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*=)"}]},diff:{strings:[],kw:[],special:[{kind:"meta",pattern:"^(?:@@|diff |index |\\+\\+\\+ |--- )[^\\n]*"},{kind:"add",pattern:"^\\+[^\\n]*"},{kind:"del",pattern:"^-[^\\n]*"}]},dockerfile:{line:["#"],strings:['"',"'"],vars:!0,kw:ae("FROM RUN CMD COPY ADD WORKDIR ENV ARG EXPOSE USER ENTRYPOINT VOLUME LABEL HEALTHCHECK SHELL STOPSIGNAL ONBUILD")},makefile:{line:["#"],strings:['"',"'"],vars:!0,kw:ae("include define endef ifeq ifneq ifdef ifndef else endif export override private"),special:[{kind:"key",pattern:"^[A-Za-z0-9_./%-]+(?=[ \\t]*:)"}]},plain:{strings:[],kw:[]}},yg={ctrl:ae("if then else elif elsif elseif fi end endif for foreach while until do done loop repeat break continue return yield try catch except finally raise throw rescue ensure case switch when match with async await begin goto in is not and or where"),type:ae("function func fn fun def define defun defn defmodule defmacro proc sub procedure method lambda let var val const local global mut static public private protected internal export import include require use using module package namespace from as class struct enum interface trait impl type typedef record union object extends implements new inline extern pub"),lit:ae("true false nil null none undefined True False None NULL TRUE FALSE self this super")},kg=[["//",/^\s*\/\//],["#",/^\s*#(?:\s|#|!|$)/],["--",/^\s*--(?:\s|$)/],[";",/^\s*;/],["%",/^\s*%/],["!",/^\s*!\s/],["'",/^\s*'\s/],['"',/^\s*"\s[^"]*$/]];function Sg(e){let t=e.slice(0,6e4),n=t.split(`
`).filter(p=>p.trim());if(/^\s*<[?!A-Za-z]/.test(t)&&/<\/[A-Za-z]/.test(t))return Tc.html;let r=kg.map(([p,c])=>({mark:p,n:n.filter(f=>c.test(f)).length})).filter(p=>p.n).sort((p,c)=>c.n-p.n),a=r.length?[r[0].mark]:[],i=[["/*","*/"],["{-","-}"],["(*","*)"],["<!--","-->"]].find(([p,c])=>t.includes(p)&&t.includes(c)),o=n.filter(p=>p.includes("'")),s=o.filter(p=>p.split("'").length%2===1).length,l=['"',...o.length&&s/o.length>.8?["'"]:[]].filter(p=>!a.includes(p)),d=n.filter(p=>/^\s*[\w.-]+\s*[:=](?![:=])/.test(p)).length>n.length*.4;return{line:a,block:i,strings:l,vars:/\$\{?\w/.test(t),deco:!0,namedTypes:!0,kw:[],kwCats:yg,special:[...a.includes("#")?[]:[{kind:"meta",pattern:"^[ \\t]*#[A-Za-z]\\w*"}],...d?[{kind:"key",pattern:"^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*[:=](?![:=]))"}]:[],{kind:"section",pattern:"^\\[[^\\]\\n]+\\][ \\t]*$"}]}}var Lc={sh:"shell",bash:"shell",zsh:"shell",fish:"shell",js:"js",mjs:"js",cjs:"js",ts:"js",tsx:"js",jsx:"js",mts:"js",cts:"js",vue:"js",svelte:"js",py:"py",pyi:"py",rb:"py",go:"go",rs:"rs",java:"cstyle",kt:"cstyle",swift:"cstyle",c:"cstyle",cpp:"cstyle",h:"cstyle",cs:"cstyle",php:"cstyle",css:"css",scss:"css",less:"css",ini:"cfg",conf:"cfg",env:"cfg",gitignore:"cfg",sql:"sql",diff:"diff",patch:"diff",dockerfile:"dockerfile",containerfile:"dockerfile",makefile:"makefile",jsonc:"jsonc",graphql:"graphql",gql:"graphql",proto:"proto",html:"html",htm:"html",xml:"html",yaml:"yaml",yml:"yaml",toml:"toml",json:"json",json5:"json",geojson:"json",http:"http",md:"md",mdx:"md",markdown:"md"},Eg={javascript:"js",typescript:"ts",node:"js",python:"py",python3:"py",py3:"py",ruby:"rb",shell:"sh",shellscript:"sh",console:"sh",terminal:"sh",ps:"sh",golang:"go",rust:"rs",kotlin:"kt",csharp:"cs","c++":"cpp","c#":"cs",objc:"c",postgres:"sql",postgresql:"sql",psql:"sql",mysql:"sql",sqlite:"sql",plpgsql:"sql",https:"http",rest:"http",svg:"xml",docker:"dockerfile",make:"makefile",dotenv:"env",properties:"ini",cfg:"ini",patch:"diff"};function jn(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var $c=e=>`\\$\\{(?:[^{}\`]|${e}|\\{(?:[^{}\`]|${e})*\\})*\\}`,$g="`(?:\\\\[\\s\\S]|[^`\\\\])*`",Mg=`(?:\\\\[\\s\\S]|${$c("`(?:\\\\[\\s\\S]|"+$c($g)+"|[^`\\\\])*`")}|[^\`\\\\])*(?:\`|$)`;function Tg(e){let t=[];if(e.block&&t.push({kind:"cmt",pattern:`${jn(e.block[0])}[\\s\\S]*?(?:${jn(e.block[1])}|(?![\\s\\S]))`}),e.line?.length){let n=e.line.map(jn).join("|");t.push({kind:"cmt",pattern:`(?:${n})[^\\n]*`})}e.regexLiterals&&t.push({kind:"regex",pattern:String.raw`(?:(?<=^)|(?<=[=(,:;!&|?{}\n][ \t]{0,16})|(?<==>[ \t]{0,16})|(?<=\breturn[ \t]{1,16}))/(?![/*])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n\[])+/[dgimsuvy]*`}),t.push(...e.special??[]);for(let n of e.strRules??[])t.push({kind:"str",pattern:n});for(let n of e.strings??[]){let r=n==="`"&&e.tickML?Mg:`(?:\\\\.|[^${jn(n)}\\\\\\n])*(?:${jn(n)}|\\n|$)`;t.push({kind:"str",pattern:`${jn(n)}${r}`})}return e.vars&&t.push({kind:"var",pattern:"\\$\\{[^}\\n]*\\}?|\\$[\\w@#?!*-]+"}),e.deco&&t.push({kind:"deco",pattern:"@[A-Za-z_][\\w.]*"}),e.prose||t.push({kind:"num",pattern:"\\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\\d[\\d_]*(?:\\.\\d[\\d_]*)?(?:[eE][+-]?\\d+)?)\\b"}),t.push({kind:"word",pattern:"[A-Za-z_$][\\w$]*"}),t}function Lg(e){let t=[],n=e.map((r,a)=>(t[a]=r.kind,`(?<g${a}>${r.pattern})`));return{re:new RegExp(n.join("|"),"gm"),kinds:t}}var Cg={cmt:"tok-cmt",str:"tok-str",var:"tok-var",num:"tok-num",deco:"tok-deco",regex:"tok-regex",tag:"tok-type",key:"tok-key",section:"tok-section",add:"tok-add",del:"tok-del",meta:"tok-cmt"};function Fn(e,t){let n=t.toLowerCase(),r=Lc[Eg[n]??n]??"plain",a=Tc[r];if(r==="plain")return y(e);if(r==="html"){let i=/(<(style|script)\b[^>]*>)([\s\S]*?)(<\/\2\s*>)/gi;if(i.test(e)){i.lastIndex=0;let o="",s=0;for(let l of e.matchAll(i))o+=zr(e.slice(s,l.index)+l[1],a),o+=Fn(l[3],l[2].toLowerCase()==="style"?"css":"js"),o+=zr(l[4],a),s=l.index+l[0].length;return o+zr(e.slice(s),a)}}return zr(e,a)}function zr(e,t){let n=dg(t),{re:r,kinds:a}=Lg(Tg(t)),i="",o=0,s;for(;(s=r.exec(e))!==null;){i+=y(e.slice(o,s.index)),o=s.index+s[0].length;let l=s.groups??{},d;for(let c=0;c<a.length;c++)if(l[`g${c}`]!==void 0){d=a[c];break}let p=y(s[0]);if(d==="word"){let c=e.slice(Math.max(0,s.index-32),s.index),f=/\b(?:function|def|func|fn)\s+$/.test(c),v=/^\s*\(/.test(e.slice(o,o+12)),x=t.namedTypes&&/^[A-Z]/.test(s[0])&&/(?:\bnew|\bextends|\bimplements|[:<,])\s*$/.test(c),b=n.get(t.caseless?s[0].toLowerCase():s[0])??(f||v?"tok-fn":x?"tok-type":void 0);i+=b?`<span class="${b}">${p}</span>`:p}else d?i+=`<span class="${Cg[d]}">${p}</span>`:i+=p;s[0].length===0&&r.lastIndex++}return i+=y(e.slice(o)),i}var Io=200;function Ze(e,t){let n="";e.length>Re.codeChars&&(e=e.slice(0,Re.codeChars),n=`<div class="notice fe-ql-note">Showing first ${Re.codeChars.toLocaleString()} characters. Open the raw file for the rest.</div>`);let r=!t||jo.has(t)||t in Lc,a=Hr(r?Fn(e,t):zr(e,Sg(e))),i=String(a.length).length+1,o=[];for(let s=0;s<a.length;s+=Io){let l=a.slice(s,s+Io).map((d,p)=>`<div class="fe-cl"><span class="fe-cl-n">${s+p+1}</span><span class="fe-cl-t">${d||" "}</span></div>`).join("");o.push(`<div class="fe-cl-blk" style="--n:${Math.min(Io,a.length-s)}">${l}</div>`)}return`${n}<div class="fe-code-wrap" style="--gut:${i}ch"><div class="fe-code">${o.join("")}</div></div>`}function Hr(e){let t=[],n=[],r="",a=/<span[^>]*>|<\/span>|\n|[^<\n]+|</g;for(let i of e.match(a)??[])i===`
`?(t.push(r+"</span>".repeat(n.length)),r=n.join("")):i.startsWith("<span")?(n.push(i),r+=i):(i==="</span>"&&n.pop(),r+=i);return t.push(r),t}function Ro(e,t){let n=[],r=[],a="",i=!1;for(let o=0;o<e.length;o++){let s=e[o];i?s==='"'?e[o+1]==='"'?(a+='"',o++):i=!1:a+=s:s==='"'&&a===""?i=!0:s===t?(r.push(a),a=""):s===`
`||s==="\r"?(s==="\r"&&e[o+1]===`
`&&o++,r.push(a),a="",n.push(r),r=[]):a+=s}return(a!==""||r.length)&&(r.push(a),n.push(r)),n.length&&n[n.length-1].every(o=>o==="")&&n.pop(),n}function _o(e){let t=new Set;if(e.length<2)return t;let n=e[0].length;for(let r=0;r<n;r++){let a=0,i=0;for(let o=1;o<Math.min(e.length,200);o++){let s=(e[o][r]??"").trim();s&&(a++,/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(s.replace(/,/g,""))&&i++)}a>0&&i/a>.8&&t.add(r)}return t}function Fa(e,t){let n=Ro(e,t==="tsv"?"	":",");return n.length?{head:n[0],rows:n.slice(1),num:_o(n)}:null}function Cc(e,t,n,r){return[...e].sort((i,o)=>{let s=(i[t]??"").trim(),l=(o[t]??"").trim(),d=r?(parseFloat(s.replace(/,/g,""))||0)-(parseFloat(l.replace(/,/g,""))||0):s.localeCompare(l);return n==="asc"?d:-d})}function Jt(e,t,n,r){let a="",i=t;i.length>Re.tableRows&&(i=i.slice(0,Re.tableRows),a=`<div class="notice fe-ql-note">Showing first ${Re.tableRows.toLocaleString()} of ${t.length.toLocaleString()} rows.</div>`);let o=i.reduce((p,c)=>Math.max(p,c.length),e.length),s=Array.from({length:o},(p,c)=>e[c]??`(${c+1})`),l=s.map((p,c)=>{let f=r?.col===c?r.dir==="asc"?" \u2191":" \u2193":"";return`<th data-col="${c}" class="${n.has(c)?"num":""}${r?.col===c?" sorted":""}" title="Click to sort">${y(p)}${f}${Da}</th>`}).join(""),d=i.map(p=>`<tr>${s.map((c,f)=>`<td class="${n.has(f)?"num":""}"${/\n./.test(p[f]??"")?" data-lines":""}>${y(p[f]??"")}</td>`).join("")}</tr>`).join("");return`${a}<table class="fe-ql-table fe-rz"><thead><tr>${l}</tr></thead><tbody>${d}</tbody></table>`}function Ag(e){if(e===null)return'<span class="tok-lit">null</span>';switch(typeof e){case"string":{let t=e.length>500?e.slice(0,500)+"\u2026":e;return`<span class="tok-str">"${y(t)}"</span>`}case"number":return`<span class="tok-num">${e}</span>`;case"boolean":return`<span class="tok-lit">${e}</span>`;default:return y(String(e))}}function Ba(e,t,n,r){if(r.n--<=0)return'<div class="fe-jt-row">\u2026</div>';let a=e!==null?`<span class="fe-jt-key">${y(e)}</span><span class="fe-jt-colon">: </span>`:"";if(t!==null&&typeof t=="object"){let i=Array.isArray(t),o=i?t.map((d,p)=>[String(p),d]):Object.entries(t),s=i?`[${o.length}]`:`{${o.length}}`;return o.length?`<details class="fe-jt"${n<2?" open":""}><summary>${Et}${a}<span class="fe-jt-badge">${s}</span></summary><div class="fe-jt-kids">${o.map(([d,p])=>Ba(d,p,n+1,r)).join("")}</div></details>`:`<div class="fe-jt-row">${a}<span class="fe-jt-badge">${i?"[]":"{}"}</span></div>`}return`<div class="fe-jt-row">${a}${Ag(t)}</div>`}function Fo(e){let t;try{t=JSON.parse(e)}catch(n){return`<div class="notice fe-ql-note">Not strict JSON, shown as text: ${y(Ar(n))}</div>${Ze(e,"jsonc")}`}return`<div class="fe-jt-root">${Ba(null,t,0,{n:Re.treeNodes})}</div>`}function Ac(e){return`<div class="fe-jt-root">${Ba(null,e,0,{n:Re.treeNodes})}</div>`}function zc(e){let t=e.split(`
`).map((i,o)=>({l:i,n:o+1})).filter(i=>i.l.trim()!==""),n="",r=t;t.length>Re.jsonlLines&&(r=t.slice(0,Re.jsonlLines),n=`<div class="notice fe-ql-note">Showing first ${Re.jsonlLines.toLocaleString()} of ${t.length.toLocaleString()} lines.</div>`);let a=r.map(({l:i,n:o})=>{try{let s=JSON.parse(i),l=JSON.stringify(s),d=l.length>140?l.slice(0,140)+"\u2026":l;return`<details class="fe-jl-line"><summary>${Et}<span class="fe-jl-n">${o}</span><span class="fe-jl-prev">${y(d)}</span></summary><div class="fe-jt-kids">${Ba(null,s,1,{n:2e3})}</div></details>`}catch{return`<div class="fe-jl-line bad"><span class="fe-jl-n">${o}</span><span class="fe-jl-err">not JSON</span><span class="fe-jl-prev">${y(i.slice(0,200))}</span></div>`}}).join("");return`${n}<div class="fe-jl-root">${a}</div>`}var Oc=`<button type="button" class="btn fe-blk-x" data-icon data-size="sm" title="Save as a picture (SVG or PNG)" aria-label="Save as a picture">${A.image}</button>`;function zg(e){let t=Hr(e);return t.map((n,r)=>`<span class="fe-md-l">${n}${r<t.length-1?`
`:""}</span>`).join("")}function Bo(e){return/^\s*(javascript|data|vbscript):/i.test(e)}var Og=e=>/^data:image\/(png|jpeg|gif|webp);base64,[a-z0-9+/=]+$/i.test(e);function Nc(e){let t=e.replace(/:\d+(?::\d+)?$/,"");return Hn(t)}var Qe="";function Pc(e){Qe=e.replace(/\/$/,"")}var Dc=e=>!!Qe&&(e===Qe||e.startsWith(Qe+"/")),qc=e=>vr(e)?Dc(decodeURIComponent(e.slice(On().length))):/^https?:/i.test(e);function Wa(e,t){if(Dc(t))return Nc(t);if(!e||/^[a-z][a-z0-9+.-]*:/i.test(t)||t.startsWith("//")||t.startsWith("#"))return t;try{return new URL(t,e).href}catch{return t}}var Ic=new Set(["div","span","p","br","hr","img","a","strong","em","b","i","u","s","code","pre","center","sub","sup","details","summary","kbd","picture","source","h1","h2","h3","h4","h5","h6","ul","ol","li","table","thead","tbody","tr","th","td","blockquote"]),Hg=new Set(["src","href","alt","title","width","height","align","colspan","rowspan","start"]),Ng=new Set(["open","reversed"]),jc=new Set(["br","hr","img","source"]);function Rc(e,t=""){let n=new DOMParser().parseFromString(e,"text/html"),r=a=>{if(a.nodeType===Node.TEXT_NODE)return y(a.textContent??"");if(a.nodeType!==Node.ELEMENT_NODE)return"";let i=a,o=i.tagName.toLowerCase(),s=Array.from(i.childNodes).map(r).join("");if(!Ic.has(o))return s;let l="";for(let d of Array.from(i.attributes)){if(Ng.has(d.name)){l+=` ${d.name}`;continue}if(!Hg.has(d.name))continue;let p=d.value;if(d.name==="src"||d.name==="href"){if(Bo(p))continue;p=Wa(t,p)}l+=` ${d.name}="${y(p)}"`}return o==="a"&&qc(Wa(t,i.getAttribute("href")??""))&&(l+=' target="_blank" rel="noopener"'),jc.has(o)?`<${o}${l}>`:`<${o}${l}>${s}</${o}>`};return Array.from(n.body.childNodes).map(r).join("")}function mn(e,t="",n={}){let r=[],a="",i=0;for(let s=0;s<e.length;s++){if(e[s]==="`"){let b=s;for(;e[b]==="`";)b++;let h=b-s;i?i===h&&(i=0):i=h,a+=e.slice(s,b),s=b-1;continue}let l=e.startsWith("<!--",s)&&!i&&n.html!==!1?e.indexOf("-->",s+4):-1;if(l>0){s=l+2;continue}if(e[s]!=="<"||i||n.html===!1||!/^<\/?[a-z][\w-]*\b/i.test(e.slice(s))){a+=e[s];continue}let d=s+1,p="";for(;d<e.length;d++)if(p)e[d]===p&&(p="");else if(e[d]==='"'||e[d]==="'")p=e[d];else if(e[d]===">")break;if(d===e.length){a+=e[s];continue}let c=e.slice(s,d+1),f=c.match(/^<\/?([a-z][\w-]*)/i)[1].toLowerCase();if(!Ic.has(f)){a+=c,s=d;continue}let v=Rc(c.startsWith("</")?`<${f}></${f}>`:`${c}${jc.has(f)?"":`</${f}>`}`,t),x=c.startsWith("</")?`</${f}>`:v.slice(0,v.indexOf(">")+1);r.push(x),a+=`\uE000${r.length-1}\uE001`,s=d}let o=y(a);return o=o.replace(/`([^`]+)`/g,"<code>$1</code>"),o=o.replace(/!\[([^\]]*)\]\(([^)\s]+?)\)/g,(s,l,d)=>Bo(d)&&!Og(d)?l:`<img src="${Wa(t,d)}" alt="${l}" loading="lazy">`),o=o.replace(/\[([^\]]+)\]\(([^)\s]+?)\)/g,(s,l,d)=>{if(Bo(d))return l;let p=Wa(t,d);return`<a href="${p}"${qc(p)?' target="_blank" rel="noopener"':""}>${l}</a>`}),o=o.replace(/&lt;((?:https?|file):\/\/[^\s<>]+?)&gt;/gi,"$1"),o=o.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),o=o.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,"$1<em>$2</em>"),o=o.split(/(<code>[\s\S]*?<\/code>|<[^>]+>|\b(?:https?|file):\/\/\S+)/).map((s,l)=>l%2?s:s.replace(/(^|[^\w])__([^_\s][^_]*?)__(?!\w)/g,"$1<strong>$2</strong>").replace(/(^|[^\w])_([^_\s][^_]*?)_(?!\w)/g,"$1<em>$2</em>")).join(""),o=o.replace(/~~([^~]+)~~/g,"<del>$1</del>"),o.replace(/\uE000(\d+)\uE001/g,(s,l)=>r[Number(l)])}var Ka=/\b(?:https?|file):\/\/[^\s<>"'`]+/gi;function Pg(e){let t=e.replace(/[.,;:!?*_]+$/,"");for(let[n,r]of[["(",")"],["[","]"]])for(;t.endsWith(r)&&t.split(n).length<t.split(r).length;)t=t.slice(0,-1).replace(/[.,;:!?*_]+$/,"");return t}function Dg(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=[];for(;t.nextNode();)n.push(t.currentNode);for(let r of n){if(r.parentElement?.closest("a, pre, svg, style, script"))continue;let a=r.textContent||"";if(Ka.lastIndex=0,!Ka.test(a))continue;Ka.lastIndex=0;let i=document.createDocumentFragment(),o=0;for(let s of a.matchAll(Ka)){let l=Pg(s[0]),d=s.index??0;i.append(a.slice(o,d));let p=document.createElement("a");p.href=l,p.target="_blank",p.rel="noopener",p.textContent=l,i.append(p),o=d+l.length}i.append(a.slice(o)),r.parentNode?.replaceChild(i,r)}}var Pr=e=>Qe?e.replace(/(^|[\s("'`])~\/(?=[\w.])/g,(t,n)=>`${n}${Qe}/`):e,Dr=e=>_c(y(Pr(e)));function _c(e){if(!(Qe&&e.includes(Qe))&&!/(?:https?|file):\/\//i.test(e))return e;let t=document.createElement("template");t.innerHTML=e,Dg(t.content);let n=document.createTreeWalker(t.content,NodeFilter.SHOW_TEXT),r=[];for(;n.nextNode();)r.push(n.currentNode);for(let a of r){if(a.parentElement?.closest("a, pre, svg, style, script"))continue;let i=a.textContent||"",o=document.createDocumentFragment(),s=0;for(;s<i.length;){let l=Qe?i.indexOf(Qe,s):-1;if(l<0)break;let d=i[l+Qe.length];if(l&&/[\w/:]/.test(i[l-1])||d&&d!=="/"&&!/\s|[),.;!?]/.test(d)){o.append(i.slice(s,l+1)),s=l+1;continue}let p=l+Qe.length,c=0,f=l?i[l-1]:"",v=f==='"'||f==="'"?f:f==="<"?">":"",x=a.parentElement?.tagName==="CODE"||!!v;for(;p<i.length;){let u=i[p];if(v&&u===v||!x&&/[\n\r<>"']/.test(u)||!x&&u===")"&&c===0||!x&&u==="]")break;if(u==="("&&c++,u===")"&&c--,!x&&/\s/.test(u)){let m=i.slice(l,p),w=/\/|\.[a-zA-Z0-9_-]{1,15}(?=:\d+|\s|$|[),;!?])/.test(i.slice(p+1,p+100));if(/\/$/.test(m)||/(?:\.[a-zA-Z0-9_-]{1,15}|:\d+(?::\d+)?)[.,;!?]*$/.test(m)||!w)break}p++}let b=i.slice(l,p);x||(b=b.replace(/[.,;!?]+$/,"")),o.append(i.slice(s,l));let h=document.createElement("a");h.href=Nc(b),h.target="_blank",h.rel="noopener",h.textContent=b,o.append(h),s=l+b.length}s&&(o.append(i.slice(s)),a.parentNode?.replaceChild(o,a))}return t.innerHTML}function qg(e,t){let n=e.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,"").replace(/\s/g,"-")||"section",r=t.get(n)??0;return t.set(n,r+1),r&&(n+="-"+r),n}var Ig={NOTE:"Note",TIP:"Tip",IMPORTANT:"Important",WARNING:"Warning",CAUTION:"Caution"},Nr=/^(\s*)([-*+]|\d{1,9}[.)])(?:\s+(.*)|\s*)$/;function jg(e){let t=[],n=r=>r.trim().replace(/^(["'])(.*)\1$/,"$2");for(let r of e){let a=/^([\w.-]+)\s*:\s*(.*)$/.exec(r),i=/^\s+-\s+(.*)$/.exec(r),o=t[t.length-1];if(a){let s=a[2].trim(),l=/^\[(.*)\]$/.exec(s);t.push(l?{key:a[1],value:"",items:l[1].split(",").map(n).filter(Boolean)}:{key:a[1],value:n(s)})}else i&&o?(o.items??=[]).push(n(i[1])):/^\s+\S/.test(r)&&o&&!o.items&&(o.value=(/^[|>][-+]?$/.test(o.value)?"":o.value+" ")+r.trim())}return t}var Rg=/^(~\/|\.{1,2}\/|\/)?[\w@.-]+(\/[\w@.-]+)*\/?$/,Fc=e=>Rg.test(e)&&!/^\d/.test(e)&&(e.includes("/")||/\.[a-z][\w]{0,5}$/i.test(e));function Hc(e,t){return Cd(e)?`<time datetime="${y(e.trim())}">${y(xr(e.trim()))}</time>`:Fc(e)?`<span class="fe-fm-path" data-fm-path="${y(e)}">${y(e)}</span>`:mn(e,t)}function $t(e,t="",n=!1,r=!1){let a=e.replace(/\r\n/g,`
`).split(`
`),i=[],o=[],s=new Map,l=new Map,d=a.map((u,m)=>m+1);if(!n){let u=!1,m=[];a=a.filter((w,S)=>{/^ {0,3}(`{3,}|~{3,})/.test(w)&&(u=!u);let $=!u&&w.match(/^\[\^([^\]\s]+)\]:\s*(.*)$/);return $?(l.set($[1],$[2]),!1):(m.push(S+1),!0)}),d=m}let p=!n&&!r,c=(u,m)=>{if(!p)return;let w=d[u]??u+1,S=d[Math.max(u,f-1)]??f;for(let $=m;$<i.length;$++)/^<[^>]* data-sl=/.test(i[$])||(i[$]=i[$].replace(/^(<[a-z][a-z0-9]*\b[^>]*?)>/,`$1 data-sl="${w}-${S}">`))},f=0;if(!n&&a[0]==="---"){let u=a.slice(1,60).findIndex(m=>m==="---");if(u>=0){let m=jg(a.slice(1,u+1));m.length&&i.push(`<dl class="fe-md-fm" data-fm-base="${y(t)}">${m.map(w=>`<dt>${y(w.key)}</dt><dd>${w.items?`<span class="fe-fm-items">${w.items.map(S=>Fc(S)?`<span class="fe-fm-item">${Hc(S,t)}</span>`:`<span class="fe-fm-item chip" data-size="sm" data-tone="quiet"><span>${y(S)}</span></span>`).join("")}</span>`:Hc(w.value,t)}</dd>`).join("")}</dl>`),f=u+2}}let v=0,x=0,b=()=>{if(!o.length)return;let u=o.map((m,w)=>w<o.length-1&&/( {2,}|\\)$/.test(m)?m.replace(/( {2,}|\\)$/,"")+"\uE002":m.trim()).join(" ");i.push(`<p${p?` data-sl="${d[v]}-${d[x]}"`:""}>${mn(u,t).replace(/\uE002 ?/g,"<br>")}</p>`),o=[]};for(;f<a.length;){let u=a[f],m=f,w=i.length,S=u.match(/^( {0,3})(`{3,}|~{3,})([^\r\n]*)$/);if(S){b();let L=[];f++;let C=S[2][0],N=S[2].length,z=S[1].length,Z=new RegExp(`^ {0,3}${C==="`"?"`":"~"}{${N},}\\s*$`);for(;f<a.length&&!Z.test(a[f]);)L.push(a[f++].replace(new RegExp(`^ {0,${z}}`),""));f<a.length&&f++;let D=L.join(`
`),Y=S[3].trim().split(/\s+/)[0]||"";Y.toLowerCase()==="mermaid"?i.push(`<div class="fe-md-mermaid"><div class="fe-md-mermaid-view"></div><pre class="fe-md-mermaid-source" hidden>${y(D)}</pre></div>`):i.push(`<div class="fe-md-code"><div class="bar fe-md-code-bar" data-inset><span class="fe-md-lang">${y(Y||"text")}</span><span class="fe-md-code-acts">${Oc}<button type="button" class="btn fe-md-copy" data-icon data-size="sm" title="Copy this block" aria-label="Copy this block">${A.copy}</button></span></div><pre class="fe-md-pre fe-md-lines">${zg(Fn(D,Y||"md"))}</pre></div>`),c(m,w);continue}let $=u.match(/^(#{1,6})\s+(.*)$/);if($){b();let L=$[1].length,C=qg($[2].replace(/[*_`]/g,""),s);i.push(`<h${L} id="${y(C)}">${mn($[2],t)}<a class="fe-md-anchor" href="#${y(C)}" title="Link to this heading"></a></h${L}>`),f++,c(m,w);continue}if(/^\s*<[a-zA-Z!/]/.test(u)){b();let L=[],C=/^\s*<!--/.test(u)?a.findIndex((z,Z)=>Z>=f&&(Z>f?z:z.slice(z.indexOf("<!--")+4)).includes("-->")):-1;if(C>=0)for(;f<=C;)L.push(a[f++]);else for(;f<a.length&&!/^\s*$/.test(a[f]);)L.push(a[f++]);let N=Rc(L.join(`
`),t);N.trim()&&i.push(`<div class="fe-md-html">${N}</div>`),c(m,w);continue}if(o.length===0&&/^\s*(?:\*{3,}|-{3,}|_{3,})\s*$/.test(u)){b(),i.push("<hr>"),f++,c(m,w);continue}if(/^\s*>/.test(u)){b();let L=[];for(;f<a.length&&/^\s*>/.test(a[f]);)L.push(a[f++].replace(/^\s*>\s?/,""));let C=L[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i);if(C){let N=C[1].toUpperCase();i.push(`<div class="fe-md-alert fe-md-alert-${N.toLowerCase()}"><p class="fe-md-alert-title">${Ig[N]}</p>${$t(L.slice(1).join(`
`),t,!0)}</div>`)}else i.push(`<blockquote>${$t(L.join(`
`),t,!1,!0)}</blockquote>`);c(m,w);continue}let E=u.match(Nr);if(E&&(E[3]!==void 0||o.length===0)){b();let L=E[1].length,C=/\d/.test(E[2]),N=[],z=!1;for(;f<a.length;){let D=a[f].match(Nr);if(!D||D[1].length!==L||/\d/.test(D[2])!==C)break;let Y=D[1].length+D[2].length+1,q=[D[3]??""];for(f++;f<a.length;){let J=a[f];if(/^\s*$/.test(J)){let de=a.slice(f+1).find(tt=>!/^\s*$/.test(tt));if(de!==void 0&&de.match(/^\s*/)[0].length>=Y){q.push(""),f++,z=!0;continue}break}let ee=J.match(/^\s*/)[0].length;if(ee>=Y||ee>L&&Nr.test(J)){q.push(J.slice(Math.min(ee,Y))),f++;continue}if(!Nr.test(J)&&q[q.length-1]!==""&&!/^\s*(#|>|```|~~~|\|)/.test(J)){q.push(J.trim()),f++;continue}break}let V=q[0].match(/^\[( |x|X)\]\s+(.*)$/);V&&(q[0]=V[2]);let B=$t(q.join(`
`),t,!0),X=B.match(/^<p>([\s\S]*?)<\/p>(\n?[\s\S]*)$/);X&&!z&&(B=X[1]+X[2]),N.push(V?`<li class="fe-task"><input type="checkbox" disabled${V[1]===" "?"":" checked"}> ${B}</li>`:`<li>${B}</li>`),f<a.length&&/^\s*$/.test(a[f])&&a[f+1]?.match(Nr)?.[1].length===L&&(f++,z=!0)}let Z=C?parseInt(E[2],10):1;i.push(C?`<ol${Z!==1?` start="${Z}"`:""}>${N.join("")}</ol>`:`<ul>${N.join("")}</ul>`),c(m,w);continue}if(u.includes("|")&&f+1<a.length&&/^\s*\|?[\s:|-]+\|[\s:|-]*\s*$/.test(a[f+1])){b();let L=z=>{let Z=[],D="",Y=0;for(let q=0;q<z.length;q++){if(z[q]==="\\"&&z[q+1]==="|"){D+="|",q++;continue}if(z[q]==="`"){let V=q;for(;z[V]==="`";)V++;let B=V-q;Y?Y===B&&(Y=0):Y=B,D+=z.slice(q,V),q=V-1;continue}if(z[q]==="|"&&!Y){Z.push(D),D="";continue}D+=z[q]}return Z.push(D),/^\s*\|/.test(z)&&Z.shift(),/\|\s*$/.test(z)&&!/\\\|\s*$/.test(z)&&Z.pop(),Z.map(q=>mn(q.trim(),t))},C=L(u);f+=2;let N=[];for(;f<a.length&&a[f].includes("|");)N.push(L(a[f++]));i.push(`<div class="fe-md-tablewrap">${Oc}<table class="fe-md-table fe-rz"><thead><tr>${C.map(z=>`<th>${z}${Da}</th>`).join("")}</tr></thead><tbody>${N.map(z=>`<tr>${Array.from({length:C.length},(Z,D)=>`<td>${z[D]??""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`),c(m,w);continue}if(/^\s*$/.test(u)){b(),f++;continue}o.length||(v=f),x=f,o.push(u.replace(/^\s+/,"")),f++}if(b(),n)return i.join(`
`);let h=i.join(`
`);if(l.size){let u=[];h=h.replace(/\[\^([^\]\s]+)\]/g,(w,S)=>{if(!l.has(S))return w;u.includes(S)||u.push(S);let $=u.indexOf(S)+1;return`<sup class="fe-md-fnref"><a href="#fn-${y(S)}" id="fnref-${y(S)}">${$}</a></sup>`});let m=[...u,...[...l.keys()].filter(w=>!u.includes(w))];h+=`<section class="fe-md-footnotes"><ol>${m.map(w=>`<li id="fn-${y(w)}">${mn(l.get(w),t)} <a href="#fnref-${y(w)}" class="fe-md-fnback" title="Back to the text">\u21A9</a></li>`).join("")}</ol></section>`}return _c(`<div class="fe-md"${t&&!r?` data-md-base="${y(t)}"`:""}>${h}</div>`)}var Xt=class extends Error{constructor(n,r){super(r);this.code=n;this.name="FileFetchError"}};function Bc(e){return new Promise((t,n)=>{let r=new XMLHttpRequest;r.open("GET",e),r.onload=()=>t(r.responseText),r.onerror=()=>n(new Error("XHR error")),r.send()})}function Kc(e){return new Promise(t=>{chrome.runtime.sendMessage({type:"bfb-fetch",url:e},n=>{chrome.runtime.lastError||!n?t(null):t(n)})})}var Wc=e=>new Promise(t=>setTimeout(t,e));async function qr(e,t=3,n=150){let r=new URL(e,location.href).href;for(let a=0;a<t;a++){if(!chrome.runtime?.id)throw new Xt("context-invalidated","extension reloaded under this page");let i;try{i=await Kc(r)}catch(o){throw new Xt("context-invalidated",String(o))}if(i===null){await Wc(n*(a+1));continue}return i.ok?i.text:Bc(r).catch(()=>{throw new Xt("read-failed",i.error||"read failed")})}return Bc(r).catch(()=>{throw new Xt("read-failed","no reply from the extension worker")})}async function Ko(e){let t=new URL(e,location.href).href;for(let n=0;n<2;n++){if(!chrome.runtime?.id)return!1;let r;try{r=await Kc(t)}catch{return!1}if(r)return r.ok;await Wc(150)}return!1}var Uc=60,Ua={hear:ke.hear,warm:ke.hearWarm,fill:ke.hearForm};var Vc={text:e=>qr(e),exists:Ko,dp:ke.dp,server:"http://127.0.0.1:5106",ears:Ua,captures:({path:e})=>({list:()=>ke.captures(e),add:(t,n)=>ke.captureSave(e,{do:"add",id:t,...n}),drop:(t,n)=>ke.captureSave(e,{do:"drop",id:t,n}),text:(t,n,r)=>ke.captureSave(e,{do:"text",id:t,text:n,was:r}),words:(t,n)=>ke.captureWords(e,t,n)})},qe=()=>Vc;function Gc(e){Vc=e}var lt=[{id:"palette",group:"Anywhere",title:"Command palette",keys:["\u2318K"],own:!0,over:!0,named:'[data-hp-act="palette"]'},{id:"keys",group:"Anywhere",title:"Keyboard map",keys:["?"],own:!0,over:!0,button:"#fe-help-btn",icon:"keyboard",named:'[data-hp-act="keys"]'},{id:"keys-any",group:"Anywhere",title:"Keyboard map, while typing too",keys:["\u2318/"],own:!0,over:!0,field:!0,icon:"keyboard"},{id:"undo-shown",group:"Anywhere",title:"Undo, while a message offers it",keys:["\u2318Z"],own:!0,over:!0,icon:"reset"},{id:"settings",group:"Anywhere",title:"Settings",keys:[","],own:!0,over:!0,button:"#fe-settings-btn",icon:"pi:gear",named:'[data-hp-act="settings"]'},{id:"hints",group:"Anywhere",title:"Show keys on screen",keys:["hold \u2325"],own:!0,over:!0,fixed:!0,icon:"keyboard"},{id:"area-next",group:"Anywhere",title:"Next area",keys:["F6","\u2303`"],own:!0,over:!0,icon:"stack"},{id:"area-prev",group:"Anywhere",title:"Previous area",keys:["\u21E7F6","\u2303\u21E7`"],own:!0,over:!0,icon:"stack"},{id:"sidebar",group:"Anywhere",title:"Sidebar on or off",keys:["\\"],own:!0,over:!0,button:"#fe-side-toggle",icon:"preview",setting:"#fe-st-sidebar"},{id:"theme",group:"Anywhere",title:"Dark or light",keys:["t"],own:!0,over:!0,button:"#fe-theme-btn",icon:"appearance",setting:'input[name="bfb-theme"]'},{id:"feedback",group:"Anywhere",title:"File feedback",keys:["\u21E7F"],own:!0,over:!0,button:"#fe-bug-btn",icon:"bug",named:".fe-fb-new"},{id:"talk",group:"Anywhere",title:"Talk: into this text box, or choose where it goes",keys:["\u2325M"],own:!0,over:!0,field:!0,button:"#fe-talk-btn",icon:"mic",named:".fe-voice, .fe-talk [data-talk]"},{id:"esc",group:"Anywhere",title:"Close, or step back",keys:["Esc"],fixed:!0,icon:"close"},{id:"up",group:"Go",title:"Parent folder",keys:["\u232B","\u2318\u2191","h"],own:!0,over:["\u2318\u2191"],icon:"prev"},{id:"home",group:"Go",title:"Home",keys:["g h","e 0"],own:!0,over:!0,icon:"pi:home",named:"#fe-tab-home"},{id:"path",group:"Go",title:"Type a path",keys:["l"],own:!0,button:"#fe-open-path",icon:"link"},{id:"goto-bg",group:"Go",title:"Open the typed path as a background tab",keys:["\u2325\u21A9"],scope:"goto",own:!0,field:!0,icon:"link"},{id:"open-pick",group:"Go",title:"Open a file or folder",keys:["o"],own:!0,button:"#fe-open-pick",icon:"folderOpen",named:'[data-hp-act="pick"]'},{id:"save",group:"Go",title:"Save or unsave folder",keys:["b"],own:!0,button:"#fe-bm-btn",icon:"pi:bm"},{id:"here-link",group:"Go",title:"Copy a link to this page",keys:["\u21E7L"],own:!0,button:"#fe-phone-btn",icon:"phone"},{id:"here-path",group:"Go",title:"Copy the path of this page",keys:["\u21E7P"],own:!0,button:"#fe-path-btn",icon:"copyPath"},{id:"here-with",group:"Go",title:"Open this page with another app",keys:["\u21E7X"],own:!0,button:"#fe-open-with",icon:"external"},{id:"terminal",group:"Go",title:"Terminal here",keys:["`"],own:!0,button:"#fe-term-btn",icon:"terminal"},{id:"terminal-copy",group:"Go",title:"Copy terminal command",keys:["\u21E7`"],own:!0,icon:"copy"},{id:"to-listing",group:"Go",title:"Focus the listing",keys:["g l"],own:!0,icon:"list"},{id:"area-leave",group:"Go",title:"Close the sidebar over the page, or go back to the listing",keys:["Esc"],own:!0,over:!0,fixed:!0},{id:"crumb-menu",group:"Go",title:"Folder menu of a path crumb",keys:["\u2193"],scope:"bar",own:!0},{id:"to-sidebar",group:"Go",title:"Focus the sidebar",keys:["g s"],own:!0,icon:"preview"},{id:"to-tabs",group:"Go",title:"Focus the tabs",keys:["g t"],own:!0,icon:"tab"},{id:"to-toolbar",group:"Go",title:"Focus the toolbar",keys:["g b"],own:!0,icon:"stack"},{id:"to-path",group:"Go",title:"Focus the path bar",keys:["g p"],own:!0,icon:"link"},{id:"lens-home",group:"Go",title:"Home",keys:["g 0"],own:!0},{id:"lens-places",group:"Go",title:"Places",keys:["g 1"],own:!0,button:"#fe-rail-places",icon:"disk"},{id:"lens-saved",group:"Go",title:"Saved",keys:["g 2"],own:!0,button:"#fe-rail-saved",icon:"pi:bm"},{id:"lens-notes",group:"Go",title:"Notes",keys:["g 3"],own:!0,button:"#fe-rail-notes",icon:"notes"},{id:"lens-recent",group:"Go",title:"History",keys:["g 4"],own:!0,button:"#fe-rail-history",icon:"pi:recent"},{id:"lens-search",group:"Go",title:"Search",keys:["g 5"],own:!0,button:"#fe-rail-search",icon:"pi:search"},{id:"search-large",group:"Go",title:"Search in a large window",keys:["g f"],own:!0,icon:"pi:search"},{id:"lens-ask",group:"Go",title:"Ask",keys:["g 6"],own:!0,button:"#fe-rail-ask",icon:"ai"},{id:"ask-dock",group:"Go",title:"Dock the chat at the right, or put it back",keys:["g d"],own:!0,button:"#fe-ask-dock-btn",icon:"preview"},{id:"lens-docs",group:"Go",title:"Comments",keys:["g 7"],own:!0,button:"#fe-rail-comments",icon:"comment"},{id:"lens-dp",group:"Go",title:"Decisions",keys:["g 8"],own:!0},{id:"move",group:"Listing",title:"Move",keys:["\u2191","\u2193","k","j"],scope:"listing",own:!0,slots:["Up","Down","Up","Down"]},{id:"extend-up",group:"Listing",title:"Select upward",keys:["\u21E7\u2191"],scope:"listing",own:!0},{id:"extend-down",group:"Listing",title:"Select downward",keys:["\u21E7\u2193"],scope:"listing",own:!0},{id:"first",group:"Listing",title:"First item",keys:["Home","g g"],scope:"listing",own:!0},{id:"last",group:"Listing",title:"Last item",keys:["End","\u21E7G"],scope:"listing",own:!0},{id:"page-up",group:"Listing",title:"Page up",keys:["PgUp"],scope:"listing",own:!0},{id:"list-rename",group:"Listing",title:"Rename the file",keys:["F2"],scope:"listing",own:!0},{id:"list-trash",group:"Listing",title:"Move the selected to the Trash",keys:["\u2318\u232B"],scope:"listing",own:!0,once:!0,icon:"trash"},{id:"page-down",group:"Listing",title:"Page down",keys:["PgDn"],scope:"listing",own:!0},{id:"open",group:"Listing",title:"Open",keys:["\u21A9","\u2318\u2193"],scope:"listing",own:!0},{id:"open-bg",group:"Listing",title:"Keep as a background tab",keys:["\u2325\u21A9"],scope:"listing",own:!0,icon:"tab"},{id:"open-chrome",group:"Listing",title:"Open in a Chrome tab",keys:["\u2318\u21A9"],scope:"listing",own:!0,icon:"external"},{id:"look",group:"Listing",title:"Preview",keys:["Space"],scope:"listing",own:!0,named:".fe-act-pv"},{id:"tree-open",group:"Listing",title:"Expand folder (Tree)",keys:["\u2192"],scope:"tree",own:!0,icon:"folderOpen"},{id:"tree-close",group:"Listing",title:"Collapse folder (Tree)",keys:["\u2190"],scope:"tree",own:!0,icon:"pi:folder"},{id:"tree-all",group:"Listing",title:"Expand all (Tree)",keys:["\u21E7\u2192"],scope:"tree",own:!0},{id:"tree-none",group:"Listing",title:"Collapse all (Tree)",keys:["\u21E7\u2190"],scope:"tree",own:!0},{id:"tree-levels",group:"Listing",title:"Expand 1 to 9 levels (Tree)",keys:["v 1\u20269"],scope:"tree",own:!0,slots:["Levels"]},{id:"tree-reach",group:"Listing",title:"Filter opens folders (Tree)",keys:["v f"],scope:"tree",own:!0},{id:"menu",group:"Listing",title:"Item menu",keys:["x","\u21E7F10"],scope:"listing",own:!0,icon:"list"},{id:"select-all",group:"Listing",title:"Select all",keys:["\u2318A"],scope:"listing",own:!0,icon:"task"},{id:"list-clear",group:"Listing",title:"Keep only the last one selected",keys:["Esc"],scope:"listing",own:!0,fixed:!0},{id:"copy-paths",group:"Listing",title:"Copy selected paths",keys:["\u2318C"],scope:"listing",own:!0,icon:"copyPath"},{id:"copy-path",group:"Listing",title:"Copy path",keys:["y"],scope:"listing",own:!0,button:".fe-act-cp",icon:"copyPath"},{id:"copy-name",group:"Listing",title:"Copy name",keys:["\u21E7Y"],scope:"listing",own:!0,button:".fe-act-nm",icon:"copy"},{id:"filter",group:"Listing",title:"Filter",keys:["/","\u2318F"],own:!0,button:"#fe-search",icon:"pi:search"},{id:"new-note",group:"Listing",title:"New note",keys:["n"],own:!0,icon:"add",button:"#fe-nt-add",named:'[data-hp-act="note"]'},{id:"new-note-path",group:"Listing",title:"New note and copy its path",keys:[],own:!0,icon:"add"},{id:"new-note-clip",group:"Listing",title:"New note from the clipboard",keys:[],own:!0,icon:"add"},{id:"view-details",group:"View",title:"Details",keys:["v d"],own:!0,button:'#fe-view-group [data-v="details"]',icon:"table"},{id:"view-list",group:"View",title:"List",keys:["v l"],own:!0,button:'#fe-view-group [data-v="list"]',icon:"list"},{id:"view-tree",group:"View",title:"Tree",keys:["v t"],own:!0,button:'#fe-view-group [data-v="tree"]',icon:"contents"},{id:"view-tiles",group:"View",title:"Tiles",keys:["v i"],own:!0,button:'#fe-view-group [data-v="tiles"]',icon:"pi:apps"},{id:"view-icons",group:"View",title:"Large icons",keys:["v g"],own:!0,button:'#fe-view-group [data-v="icons"]',icon:"image"},{id:"view-gallery",group:"View",title:"Gallery",keys:["v s"],own:!0,button:'#fe-view-group [data-v="gallery"]'},{id:"sort-name",group:"View",title:"Sort by name",keys:["s n"],own:!0,icon:"contents"},{id:"sort-date",group:"View",title:"Sort by modified",keys:["s m"],own:!0,icon:"clock"},{id:"sort-size",group:"View",title:"Sort by size",keys:["s z"],own:!0,icon:"data"},{id:"sort-type",group:"View",title:"Sort by type",keys:["s t"],own:!0,icon:"file"},{id:"sort-rev",group:"View",title:"Reverse the order",keys:["s r"],own:!0,icon:"rotate"},{id:"group",group:"View",title:"Next grouping",keys:["s g"],own:!0,icon:"stack"},{id:"filter-panel",group:"View",title:"Filter panel",keys:["f"],own:!0,button:"#fe-filter-btn",icon:"pi:search"},{id:"deep",group:"View",title:"Include subfolders",keys:["\u21E7D"],scope:"listing",own:!0,icon:"stack"},{id:"hidden",group:"View",title:"Hidden files",keys:["."],own:!0,button:"#fe-hidden-btn",icon:"eye",setting:"#fe-st-hidden"},{id:"zoom-in",group:"View",title:"Less detail, bigger items",keys:["="],own:!0,icon:"zoomIn",setting:"#fe-st-density",named:"#fe-density-wrap"},{id:"zoom-out",group:"View",title:"More detail, smaller items",keys:["-"],own:!0,icon:"zoomOut",setting:"#fe-st-density",named:"#fe-density-wrap"},{id:"zoom-reset",group:"View",title:"Standard detail",keys:["0"],own:!0,icon:"actualSize",setting:"#fe-st-density"},{id:"tab-keep",group:"Tabs",title:"Keep this place",keys:["m"],own:!0,icon:"tab"},{id:"tab-close",group:"Tabs",title:"Close",keys:["w"],own:!0,icon:"close",named:".fe-tab-x"},{id:"tab-pin",group:"Tabs",title:"Pin",keys:["p"],own:!0,icon:"pin"},{id:"tab-step",group:"Tabs",title:"Previous or next",keys:["[","]"],own:!0,over:!0,slots:["Previous","Next"],icon:"next"},{id:"tab-jump",group:"Tabs",title:"Jump to tab 1 to 9",keys:["e 1\u20269"],own:!0,over:!0,slots:["Tab number"]},{id:"tab-reopen",group:"Tabs",title:"Reopen closed",keys:["\u21E7T"],own:!0,icon:"reset"},{id:"tab-left",group:"Tabs",title:"Move tab left",keys:["\u21E7["],own:!0,icon:"prev"},{id:"tab-right",group:"Tabs",title:"Move tab right",keys:["\u21E7]"],own:!0,icon:"next"},{id:"tab-list",group:"Tabs",title:"All tabs",keys:["g a"],own:!0,button:"#fe-tab-list",icon:"list"},{id:"tab-focus-move",group:"Tabs",title:"Move between tabs",keys:["\u2190","\u2192"],scope:"tabs",fixed:!0},{id:"tab-focus-shift",group:"Tabs",title:"Drag the focused tab",keys:["\u21E7\u2190","\u21E7\u2192"],scope:"tabs",own:!0,slots:["Left","Right"]},{id:"tab-focus-close",group:"Tabs",title:"Close the focused tab",keys:["\u232B"],scope:"tabs",own:!0},{id:"tab-focus-menu",group:"Tabs",title:"Menu of the focused tab",keys:["\u21E7F10"],scope:"tabs",own:!0},{id:"side-move",group:"Sidebar",title:"Move",keys:["\u2191","\u2193"],scope:"sidebar",fixed:!0},{id:"side-lens",group:"Sidebar",title:"Switch lens (on the bar)",keys:["\u2190","\u2192"],scope:"sidebar",fixed:!0},{id:"side-open",group:"Sidebar",title:"Open as a tab",keys:["\u21A9"],scope:"sidebar",fixed:!0},{id:"side-bg",group:"Sidebar",title:"Background tab",keys:["\u2325\u21A9"],scope:"sidebar",own:!0},{id:"side-rename",group:"Sidebar",title:"Rename",keys:["F2"],scope:"sidebar",own:!0,named:".fe-nt-label"},{id:"side-tags",group:"Sidebar",title:"Tags",keys:["#"],scope:"sidebar",fixed:!0},{id:"side-remove",group:"Sidebar",title:"Remove",keys:["\u232B"],scope:"sidebar",own:!0},{id:"side-reorder",group:"Sidebar",title:"Move a Saved or Notes row",keys:["\u2325\u2191","\u2325\u2193"],scope:"sidebar",own:!0,slots:["Up","Down"]},{id:"side-rail",group:"Sidebar",title:"To the lens bar",keys:["\u2190"],scope:"sidebar",own:!0},{id:"side-into",group:"Sidebar",title:"Into the open lens (on the bar)",keys:["\u2325\u2193"],scope:"sidebar",fixed:!0},{id:"side-fold",group:"Sidebar",title:"Fold a group",keys:["Space"],scope:"sidebar",fixed:!0},{id:"lens-filter",group:"Sidebar",title:"Filter this list",keys:["/"],scope:"sidebar",own:!0},{id:"ask-quote",group:"Sidebar",title:"Quote the selection or the part of a chat under the pointer into a chat",keys:["q"],own:!0,named:'[data-act="quote"]'},{id:"lens-tags",group:"Sidebar",title:"Tag chips",keys:["g #"],own:!0},{id:"side-look",group:"Sidebar",title:"Preview a file",keys:["Space"],scope:"sidebar",own:!0},{id:"side-chrome",group:"Sidebar",title:"Open in a Chrome tab",keys:["\u2318\u21A9"],scope:"sidebar",own:!0},{id:"side-props",group:"Sidebar",title:"Note colour, pin and tags",keys:["#"],scope:"sidebar",own:!0},{id:"pv-close",group:"Preview",title:"Close",keys:["Space","Esc"],scope:"preview",own:!0,button:"#fe-ql-close"},{id:"pv-step",group:"Preview",title:"Previous or next file",keys:["\u2191","\u2193","\u2190","\u2192","k","j"],scope:"preview",own:!0,slots:["Previous","Next","Previous","Next","Previous","Next"]},{id:"pv-open",group:"Preview",title:"Open the page",keys:["\u21A9"],scope:"preview",own:!0,button:"#fe-ql-go",icon:"external"},{id:"pv-tab",group:"Preview",title:"Keep as a tab",keys:["m"],scope:"preview",own:!0,button:"#fe-ql-tab",icon:"tab"},{id:"pv-list",group:"Preview",title:"Files in this folder",keys:["l"],scope:"preview",own:!0,icon:"list",button:"#fe-ql-list"},{id:"pv-find",group:"Preview",title:"Find in the file list",keys:["/"],scope:"preview",own:!0,named:"#fe-qf-q"},{id:"pv-find-keys",group:"Preview",title:"In Find: move through the files, clear it",keys:["\u2191","\u2193","Esc"],scope:"list-find",own:!0,field:!0,fixed:!0},{id:"pv-dock",group:"Preview",title:"Dock or float",keys:["d"],scope:"preview",own:!0,button:"#fe-ql-dock",icon:"preview"},{id:"pv-copy",group:"Preview",title:"Copy contents",keys:["c"],scope:"preview",own:!0,button:"#fe-ql-copy",icon:"copy"},{id:"pv-comments",group:"Preview",title:"Comments on a web page",keys:["\u21E7C"],scope:"preview",own:!0,button:"#fe-ql-cm",icon:"comment",named:'[data-cm-do="hide"]'},{id:"pv-ask",group:"Preview",title:"Ask about it",keys:["a"],scope:"preview",own:!0,icon:"ai",button:"#fe-ql-ai-btn"},{id:"fp-raw",group:"File page",title:"Raw or rendered",keys:["r"],scope:"file",own:!0,button:"#fe-fp-raw",icon:"fmtCode"},{id:"fp-line",group:"File page",title:"Scroll a little",keys:["k","j"],scope:"file",own:!0,slots:["Up","Down"]},{id:"fp-ends",group:"File page",title:"Top or end of the file",keys:["g g","\u21E7G"],scope:"file",own:!0,slots:["Top","End"]},{id:"fp-edit",group:"File page",title:"Edit",keys:["e e"],scope:"file",own:!0,button:"#fe-fp-edit",icon:"edit"},{id:"fp-find",group:"File page",title:"Find in file",keys:["/"],scope:"file",own:!0,icon:"pi:search",named:"#fe-ff, #fe-ff-q"},{id:"fp-comment",group:"File page",title:"Comment on the selection or paragraph",keys:["c"],scope:"file",own:!0,icon:"comment",named:"#fe-cm-add:not([data-picking])"},{id:"fp-cm-reply",group:"File page",title:"Reply to the comment",keys:["\u21E7R"],scope:"file",own:!0,icon:"comment"},{id:"fp-toc",group:"File page",title:"Contents, or the symbols of a code file",keys:["\u21E7O"],scope:"file",own:!0,button:"#fe-fp-toc",icon:"contents"},{id:"fp-width",group:"File page",title:"Reading width",keys:["\u21E7W"],scope:"file",own:!0,button:"#fe-fp-column",icon:"fit",setting:"#fe-st-rd-column"},{id:"fp-comments",group:"File page",title:"Comments panel",keys:["\u21E7C"],scope:"file",own:!0,button:"#fe-fp-cm",icon:"comment"},{id:"fp-icon",group:"File page",title:"Icon and colour",keys:["i"],scope:"file",own:!0,button:"#fe-fp-icon"},{id:"fp-wrap",group:"File page",title:"Wrap long lines",keys:["z"],scope:"file",own:!0,button:"#fe-fp-wrap"},{id:"fp-keep",group:"File page",title:"Keep this file",keys:["\u21E7M"],scope:"file",own:!0,button:"#fe-fp-keep"},{id:"fp-export",group:"File page",title:"Export",keys:["\u21E7E"],scope:"file",own:!0,button:"#fe-fp-export"},{id:"fp-heads",group:"File page",title:"Headings as tabs",keys:["\u21E7H"],scope:"file",own:!0,button:"#fe-fp-tabs-level .fe-dd-btn"},{id:"fp-copy",group:"File page",title:"Copy the file",keys:["y"],scope:"file",own:!0,button:"#fe-fp-copy"},{id:"fp-cm-link",group:"File page",title:"Copy a link to the comment",keys:["\u21E7K"],scope:"file",own:!0,button:'#fe-cm [data-a="link"]'},{id:"fp-cm-brief",group:"File page",title:"Copy the open comment, or else the comments shown, as a brief for an agent",keys:["\u21E7B"],scope:"file",own:!0,button:'#fe-cm [data-a="brief-all"], #fe-cm [data-a="brief"]'},{id:"fp-cm-send",group:"File page",title:"Send the comment to an agent",keys:["\u21E7S"],scope:"file",own:!0,button:'#fe-cm [data-a="send-agent"]'},{id:"fp-cm-due",group:"File page",title:"Set a due date on the comment",keys:["\u21E7U"],scope:"file",own:!0,button:'#fe-cm [data-a="due"]'},{id:"fp-cm-attach",group:"File page",title:"Change the words the comment sits on",keys:["\u21E7A"],scope:"file",own:!0,button:'#fe-cm [data-a="attach"]'},{id:"fp-tab",group:"File page",title:"Previous or next part of a file in tabs",keys:["\u2325\u2190","\u2325\u2192"],scope:"file",own:!0,slots:["Previous","Next"],icon:"contents"},{id:"fp-cm-step",group:"File page",title:"Previous or next comment",keys:["\u2325\u2191","\u2325\u2193"],scope:"file",own:!0,slots:["Previous","Next"],icon:"comment"},{id:"fp-cm-clear",group:"File page",title:"Let go of the comment being looked at or written, or close a floating Contents",keys:["Esc"],scope:"file",own:!0,fixed:!0},{id:"fp-cm-post",group:"File page",title:"Post or reply; with \u21E7, also mark the thread done or reopen it",keys:["\u2318\u21A9","\u2318\u21E7\u21A9"],scope:"comment",slots:["Post","Post and close"]},{id:"ed-save",group:"Editor",title:"Save",keys:["\u2318S"],scope:"editor"},{id:"ed-done",group:"Editor",title:"Save and close",keys:["\u2318\u21A9"],scope:"editor"},{id:"ed-bold",group:"Editor",title:"Bold, italic, code",keys:["\u2318B","\u2318I","\u2318E"],scope:"editor",slots:["Bold","Italic","Code"]},{id:"ed-move",group:"Editor",title:"Move line",keys:["\u2325\u2191","\u2325\u2193"],scope:"editor",slots:["Up","Down"]},{id:"ed-dup",group:"Editor",title:"Copy line",keys:["\u2325\u21E7\u2191","\u2325\u21E7\u2193"],scope:"editor",slots:["Up","Down"]},{id:"ed-indent",group:"Editor",title:"Indent",keys:["\u21E5","\u21E7\u21E5"],scope:"editor",fixed:!0},{id:"ed-undo",group:"Editor",title:"Undo, redo",keys:["\u2318Z","\u2318\u21E7Z"],scope:"editor",fixed:!0},{id:"ed-link",group:"Editor",title:"Link",keys:["\u2318K"],scope:"editor"},{id:"ed-more",group:"Editor",title:"Strike, heading, quote, numbered list",keys:["\u2318\u21E7X","\u2318\u21E7H","\u2318\u21E7.","\u2318\u21E77"],scope:"editor",slots:["Strike","Heading","Quote","Numbered list"]},{id:"ed-mode",group:"Editor",title:"Raw, split or rich",keys:["\u2318\u21E7P"],scope:"editor"},{id:"note-rename",group:"Editor",title:"Rename this note",keys:["F2"],scope:"editor",own:!0,field:!0,icon:"rename"},{id:"note-delete",group:"Editor",title:"Move this note to Trash",keys:["\u2318\u21E7\u232B"],scope:"editor",own:!0,field:!0,icon:"trash"},{id:"dp-next",group:"Decision page",title:"Next card",keys:["j","\u2193"],scope:"decision",own:!0,button:"#fe-dp-next"},{id:"dp-prev",group:"Decision page",title:"Previous card",keys:["k","\u2191"],scope:"decision",own:!0,button:"#fe-dp-prev"},{id:"dp-one",group:"Decision page",title:"One card at a time, or all of them",keys:["o"],scope:"decision",own:!0,icon:"image",button:"#fe-dp-one"},{id:"dp-shot",group:"Decision page",title:"Previous or next screen of this card",keys:["\u2190","\u2192"],scope:"decision",own:!0,slots:["Previous","Next"],icon:"next"},{id:"dp-size",group:"Decision page",title:"Bigger or smaller pictures",keys:["=","-"],scope:"decision",own:!0,slots:["Bigger","Smaller"],named:"#fe-dp-look"},{id:"dp-first",group:"Decision page",title:"First card",keys:["g","Home"],scope:"decision",own:!0},{id:"dp-last",group:"Decision page",title:"Last card",keys:["\u21E7G","End"],scope:"decision",own:!0},{id:"dp-pick",group:"Decision page",title:"Pick an option of this decision",keys:["1\u20269"],scope:"decision",own:!0,fixed:!0},{id:"dp-agree",group:"Decision page",title:"Agree or disagree with this item",keys:["a"],scope:"decision",own:!0,named:".fe-dp-agree-sw"},{id:"dp-record",group:"Decision page",title:"Record in this box, or stop",keys:["r"],scope:"decision",own:!0,named:'[data-cap="record"]'},{id:"dp-speak",group:"Decision page",title:"Say your answers, and have them filled in",keys:["v"],scope:"decision",own:!0,button:"#fe-dp-speak",icon:"mic"},{id:"dp-note",group:"Decision page",title:"Note on this card",keys:["n"],scope:"decision",own:!0,named:".fe-dp-addnote"},{id:"dp-notes-all",group:"Decision page",title:"Note fields on every card",keys:["m"],scope:"decision",own:!0,button:"#fe-dp-notes"},{id:"dp-end-notes",group:"Decision page",title:"Notes for Claude at the end",keys:["\u21E7N"],scope:"decision",own:!0},{id:"dp-flagged",group:"Decision page",title:"Only the cards you changed",keys:["f"],scope:"decision",own:!0,button:"#fe-dp-flagged"},{id:"dp-theme",group:"Decision page",title:"Dark or light",keys:["t"],scope:"decision",own:!0},{id:"dp-panel",group:"Decision page",title:"Show the answer as it will be sent",keys:["p"],scope:"decision",own:!0,button:"#fe-dp-panel"},{id:"dp-copy",group:"Decision page",title:"Copy the answer",keys:["c"],scope:"decision",own:!0,button:"#fe-dp-copy"},{id:"dp-submit",group:"Decision page",title:"Send the answer, or replace the one sent",keys:["s","\u2318\u21A9"],scope:"decision",own:!0,button:"#fe-dp-submit"},{id:"dp-esc",group:"Decision page",title:"Shrink grown pictures, or leave the note you are typing in",keys:["Esc"],scope:"decision",own:!0,field:!0,fixed:!0},{id:"dp-view-step",group:"Decision page",title:"Previous or next picture in the large view",keys:["\u2190","\u2192"],scope:"dialog",own:!0,slots:["Previous","Next"]},{id:"menu-move",group:"Menus and dialogs",title:"Move in a menu",keys:["\u2191","\u2193"],scope:"menu",own:!0,fixed:!0},{id:"menu-pick",group:"Menus and dialogs",title:"Pick",keys:["\u21A9"],scope:"menu",own:!0,fixed:!0},{id:"dlg-tabs",group:"Menus and dialogs",title:"Dialog pages",keys:["[","]"],scope:"dialog",own:!0,slots:["Previous","Next"]},{id:"st-speak",group:"Menus and dialogs",title:"Say what to change in Settings",keys:["v"],scope:"dialog",own:!0,button:"#fe-st-speak",icon:"mic"},{id:"dlg-fields",group:"Menus and dialogs",title:"Next control",keys:["\u21E5"],scope:"dialog",fixed:!0},{id:"dlg-choice",group:"Menus and dialogs",title:"Change a choice",keys:["\u2190","\u2192"],scope:"dialog",fixed:!0},{id:"tab-back",group:"Tabs",title:"Back to the tab it was opened from",keys:["Esc","\u232B"],scope:"child",own:!0}];var _g="bfb-keys-v1",Fg=e=>!!e&&typeof e=="object"&&!Array.isArray(e)&&Object.values(e).every(t=>Array.isArray(t)&&t.every(n=>typeof n=="string")),ik=Le(_g,{},Fg),Bg="bfb-key-own-v1",Kg=e=>Array.isArray(e)&&e.every(t=>!!t&&typeof t.id=="string"&&typeof t.sel=="string"&&typeof t.title=="string"),ok=Le(Bg,[],Kg),Wg=new Map(lt.map(e=>[e.id,[...e.keys]])),Ug=new Map(lt.map(e=>[e.id,[...e.keys]])),sk=new Map(lt.map(e=>[e.id,e])),Wo="1\u20269",Uo=e=>Wg.get(e)??[],Ir=e=>Ug.get(e)??[],Vg=e=>Ir(e).join(`
`)!==Uo(e).join(`
`);var Gg=[];function Yg(e){Gg.push(e)}var Jg=(e,t)=>{let n=Ir(e).find(Boolean)??"";return t&&n.endsWith(Wo)?n.slice(0,-Wo.length)+t:n};function Xg(e=document){e.querySelectorAll("[data-key-of]").forEach(t=>{let n=Jg(t.dataset.keyOf,Number(t.dataset.keyDigit)||void 0);t.textContent=n,t.hidden=!n})}typeof document<"u"&&Yg(()=>Xg());function Mt(e,t){let n=Ir(e.id),r=Uo(e.id);for(let a=0;a<n.length;a++){let i=r[a]??r[0]??t;if(n[a].endsWith(Wo)){let o=t.slice(-1);if(/[1-9]/.test(o)&&t===n[a].slice(0,-3)+o)return i.slice(0,-3)+o}else if(n[a]&&n[a]===t)return i}return""}var Yc={"\u2318":"metaKey","\u21E7":"shiftKey","\u2325":"altKey","\u2303":"ctrlKey"},Zg={"\u2191":"ArrowUp","\u2193":"ArrowDown","\u2190":"ArrowLeft","\u2192":"ArrowRight","\u21A9":"Enter","\u232B":"Backspace"},Jc=new WeakSet,Xc=e=>Jc.has(e);function Qg(e){let t={bubbles:!0,cancelable:!0},n=e;for(;n.length>1&&Yc[n[0]];)t[Yc[n[0]]]=!0,n=n.slice(1);t.key=Zg[n]??(/^[A-Z]$/.test(n)&&!t.shiftKey?n.toLowerCase():n),/^[a-z0-9]$/i.test(n)&&(t.code=/\d/.test(n)?`Digit${n}`:`Key${n.toUpperCase()}`);let r=new KeyboardEvent("keydown",t);return Jc.add(r),r}function Zc(e,t,n){let r=lt.filter(i=>!i.own&&!i.fixed&&Vg(i.id)&&n(i)),a=r.map(i=>Mt(i,t)).find(Boolean);return!a&&!r.some(i=>Uo(i.id).includes(t))?!1:(e.preventDefault(),e.stopImmediatePropagation(),a&&(e.target??document).dispatchEvent(Qg(a)),!0)}function _e(e,t,n={}){let r=n.hintHtml??(n.hint?y(n.hint):""),a=(n.actions??[]).map(i=>`<button type="button" class="btn" data-size="sm" data-variant="outline"${i.id?` id="${i.id}"`:""}${i.a?` data-a="${i.a}"`:""} title="${y(i.title)}">${i.icon??""}<span>${y(i.label)}</span></button>`).join("");return`<div class="empty" data-state="${e}"${n.inline?" data-inline":' role="status"'}${n.indent!==void 0?` data-indent style="--depth:${n.indent}"`:""}>`+(n.icon?`<span class="empty-ico">${n.icon}</span>`:"")+`<p class="empty-t">${y(t)}</p>`+(r?`<p class="empty-h">${r}</p>`:"")+(a?`<div class="empty-a">${a}</div>`:"")+"</div>"}var Vo={a:"clear",label:"Clear filter",title:"Show everything again"};var Qc=Le("bfb-key-use-v1",{},e=>!!e&&typeof e=="object"&&!Array.isArray(e));function Va(e,t,n){let r=Qc.get(),a=r[e]??{};a[t]=(a[t]??0)+1,n&&Object.assign(a,n),r[e]=a,Qc.set(r)}var ev=350;function tv(e,t=[]){let n=e;if(!t.length){let o=n.match(/\s*\(((?:[⌘⇧⌥⌃]+)?(?:↵|↩|Enter|Esc|Space|Tab|[A-Za-z0-9,./[\]`]))\)\s*$/);o&&(t=[o[1].replace(/↵|Enter/,"\u21A9")],n=n.slice(0,o.index))}for(let o of t){let s=o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");n=n.replace(new RegExp(`\\s*\\((?:press\\s+)?${s}\\)`,"g"),"")}let r=n.indexOf(`
`);if(r>=0)return{title:n.slice(0,r).trim(),sub:n.slice(r+1).trim(),keys:t};let a=n.indexOf(" \xB7 ");if(a>=0)return{title:n.slice(0,a).trim(),sub:n.slice(a+3).trim(),keys:t};let i=n.indexOf(": ");return i>0&&n.slice(0,i).split(" ").length<=3?{title:n.slice(0,i).trim(),sub:n.slice(i+2).trim(),keys:t}:{title:n.trim(),sub:"",keys:t}}var ef=()=>[];function tf(e){ef=e}var nv=e=>e;var rv=!0;function nf(e){let t=document.createElement("div");t.id="fe-hint",t.setAttribute("role","tooltip"),e.appendChild(t);let n=null,r="",a=!1,i=0,o=0;function s(){clearTimeout(i),clearInterval(o),t.classList.remove("on"),n&&r&&!n.hasAttribute("title")&&n.setAttribute("title",r),n&&a&&n.removeAttribute("aria-label"),n=null,r="",a=!1}function l(){if(!n)return;let p=n.getBoundingClientRect(),c=t.getBoundingClientRect(),f=p.bottom+6;f+c.height>innerHeight-4&&(f=p.top-c.height-6);let v=n.closest(".fe-tab")||n.dataset.tip==="problem"?p.left:p.left+p.width/2-c.width/2,x=Math.min(Math.max(4,v),innerWidth-c.width-4);t.style.transform=`translate(${Math.round(x)}px, ${Math.round(f)}px)`}let d=p=>{if(!p||p===n||!e.contains(p))return;s();let c=p.getAttribute("title")?.trim();c&&(c===p.textContent?.trim()&&p.scrollWidth<=p.clientWidth||(n=p,r=c,p.removeAttribute("title"),p.hasAttribute("aria-label")||(p.setAttribute("aria-label",c),a=!0),i=window.setTimeout(()=>{if(n!==p||!rv)return;let f=()=>!p.getClientRects().length;if(f()){s();return}if(o=window.setInterval(()=>{f()&&s()},200),p.dataset.tip==="problem"){let h=p.classList.contains("err"),u=c.split(`
`).map(m=>m.replace(/^Line \d+:\s*/,""));t.className=`rich problem ${h?"err":"warn"}`,t.innerHTML=`<span class="fe-hint-h"><b>${h?"Error":"Warning"}</b>${p.dataset.line?`<span class="fe-hint-ln">line ${y(p.dataset.line)}</span>`:""}</span>`+u.map(m=>`<span class="fe-hint-s">${y(m)}</span>`).join(""),fn(t),t.classList.add("on"),l();return}let v=p.closest(".dl")?p.dataset.key:"",x=v?[v]:ef(p),b=p.matches('button, a, [role="button"]')?p.querySelector("svg"):null;if(x.length||b){let h=tv(c,x);x.length||(h.keys=h.keys.map(u=>nv(u,p)).filter(Boolean)),t.className="rich",t.innerHTML=`<span class="fe-hint-h">${b?b.outerHTML:""}<b>${y(h.title)}</b></span>`+(h.sub?`<span class="fe-hint-s">${y(h.sub)}</span>`:"")+(h.keys.length?`<span class="fe-hint-k">${h.keys.map(u=>u.split(" ").map(m=>`<kbd>${y(m)}</kbd>`).join("")).join("<i>or</i>")}</span>`:"")}else t.className="",t.textContent=c;fn(t),t.classList.add("on"),l()},ev)))};e.addEventListener("pointerover",p=>{p.pointerType!=="touch"&&d(p.target.closest("[title]"))}),e.addEventListener("focusin",p=>{let c=p.target;c.matches('button[title]:not(.row),[role="button"][title],input[type=checkbox][title]')&&c.matches(":focus-visible")&&d(c)}),e.addEventListener("focusout",p=>{p.target===n&&s()}),e.addEventListener("pointerout",p=>{n&&!n.contains(p.relatedTarget)&&s()}),e.addEventListener("pointerdown",s,!0),e.addEventListener("scroll",s,!0),document.addEventListener("keydown",s,!0)}var Ya=new Map;function pe(e,t,n){Ya.set(e,{run:t,when:n})}function Kn(e){let t=Ya.get(e);return!!t&&(!t.when||t.when())}function Qt(e,t){return Kn(e)?(Ya.get(e).run(t),!0):!1}var av=e=>lt.filter(n=>n.button&&e.matches(n.button)||n.named&&e.matches(n.named)).filter(n=>!n.own||Ya.has(n.id)).flatMap(n=>n.keys);var iv={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Enter:"\u21A9",Backspace:"\u232B",Delete:"\u232B",Escape:"Esc"," ":"Space",Tab:"\u21E5",PageUp:"PgUp",PageDown:"PgDn",Home:"Home",End:"End"},rf={"{":"[","}":"]","~":"`"},ov=typeof navigator>"u"||/Mac|iPhone|iPad/.test(navigator.platform);function Xo(e){let t=ov?e:{key:e.key,code:e.code,shiftKey:e.shiftKey,altKey:e.altKey,metaKey:e.metaKey||e.ctrlKey,ctrlKey:!1},n=iv[t.key],r=n??t.key,a=t.shiftKey;return n||(rf[r]?(r=rf[r],a=!0):/^[a-z]$/i.test(r)?(/^[A-Z]$/.test(r)&&!t.metaKey&&(a=!0),r=a||t.metaKey?r.toUpperCase():r.toLowerCase()):r.length===1&&(a=!1)),t.altKey&&/^(Key[A-Z]|Digit\d)$/.test(t.code)&&(r=t.code.slice(-1)),(t.metaKey?"\u2318":"")+(t.ctrlKey?"\u2303":"")+(t.altKey?"\u2325":"")+(a?"\u21E7":"")+r}var sf=()=>({scopes:new Set(["any"]),typing:!1,blocked:!1});function lf(e){sf=e}var jr=()=>lt.filter(e=>e.own),af=new Set(["\u2191","\u2193","\u2190","\u2192","\u21A9","Space","\u232B","Home","End"]),sv=e=>lt.some(t=>t.scope==="preview"&&!!Mt(t,e)),of=e=>e.replace(/^[⌘⌃⌥⇧]+/,""),Ga=(e,t,n="")=>{let r=e.scope??"any";return r==="preview"&&t.widget&&af.has(of(n))?!1:r!=="any"?t.scopes.has(r):!t.scopes.has("any")||t.widget&&af.has(of(n))?!1:!t.scopes.has("preview")||e.over===!0||n&&e.over?.includes(Mt(e,n))?!0:!!t.docked&&!!n&&!sv(n)},Yo="",Go=null,Zt=null;function Bn(e){if(Yo=e,Go&&clearTimeout(Go),!e){Zt?.remove(),Zt=null;return}Go=setTimeout(()=>Bn(""),1600),Zt||(Zt=document.createElement("div"),Zt.className="fe-chord",(document.getElementById("fe")??document.body).appendChild(Zt),fn(Zt));let t=jr().filter(n=>Kn(n.id)&&n.keys.some(r=>r.startsWith(e+" ")));Zt.innerHTML=`<kbd>${y(e)}</kbd><span>then</span>${t.slice(0,8).map(n=>`<span class="fe-chord-o"><kbd>${y(n.keys.find(r=>r.startsWith(e+" ")).slice(e.length+1))}</kbd>${y(n.title)}</span>`).join("")}`}function lv(e){let t=sf(),n=Xo(e),r=document.activeElement;if(Ir("palette").includes(n)&&(/^[⌘⌃⌥]/.test(n)||!t.typing)&&!(r?.id==="fe-ed-src"||r?.isContentEditable))return e.preventDefault(),Qt("palette");if(t.blocked||n==="Esc"&&To())return Bn(""),!1;if(Zc(e,n,s=>t.scopes.has(s.scope??"any")))return Bn(""),!0;if(t.typing){Bn("");let s=jr().find(l=>l.field&&Mt(l,n)&&Ga(l,t,n)&&Kn(l.id));return s?(e.preventDefault(),e.stopImmediatePropagation(),Qt(s.id,Mt(s,n))&&Va(s.id,"key"),!0):!1}if(Yo){let s=`${Yo} ${n}`;Bn("");let l=jr().filter(p=>Mt(p,s)&&Ga(p,t,s)&&Kn(p.id)),d=l.find(p=>(p.scope??"any")!=="any")??l[0];return d&&Qt(d.id,Mt(d,s))?(Va(d.id,"key"),e.preventDefault(),e.stopImmediatePropagation(),!0):!1}let i=jr().filter(s=>Mt(s,n)&&Ga(s,t,n)&&Kn(s.id)),o=i.find(s=>(s.scope??"any")!=="any")??i[0];return o?(e.preventDefault(),e.stopImmediatePropagation(),!(o.once&&e.repeat)&&Qt(o.id,Mt(o,n))&&Va(o.id,"key"),!0):jr().some(s=>Ga(s,t,n+" ")&&Kn(s.id)&&s.keys.some(l=>l.startsWith(n+" ")))?(e.preventDefault(),e.stopImmediatePropagation(),Bn(n),!0):!1}var Jo=new Set;function df(e){return Jo.add(e),()=>{Jo.delete(e)}}function cf(e){tf(av),document.addEventListener("keydown",t=>{if(!(t.defaultPrevented||Xc(t))){if([...Jo].some(n=>n(t))){t.preventDefault(),t.stopImmediatePropagation();return}e?.(t)||lv(t)}},!0)}var zk=[{id:"all",label:"All",icon:st.apps},{id:"actions",label:"Actions",icon:A.keyboard},{id:"tabs",label:"Tabs",icon:st.tabset},{id:"saved",label:"Saved",icon:st.bm},{id:"recent",label:"Recent",icon:st.recent},{id:"notes",label:"Notes",icon:A.notes},{id:"here",label:"Here",icon:st.folder},{id:"comments",label:"Comments",icon:A.comment},{id:"chats",label:"Chats",icon:A.ai},{id:"settings",label:"Settings",icon:st.gear},{id:"help",label:"Help",icon:st.help}];function ff(e,t){let n=e.selectionStart??e.value.length,r=e.selectionEnd??n;e.value=e.value.slice(0,n)+t+e.value.slice(r);let a=n+t.length;e.setSelectionRange(a,a),e.dispatchEvent(new Event("input",{bubbles:!0})),e.focus()}var dv=["audio/webm;codecs=opus","audio/mp4","audio/ogg;codecs=opus"];var Rr=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(",")[1]??""),r.onerror=()=>n(r.error),r.readAsDataURL(e)}),_t=class extends Error{constructor(n,r=""){super(r||n);this.code=n}},cv=e=>new _t(e?.name||"Error",e?.message),pf=async()=>(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind==="audioinput"&&e.label).map(e=>({id:e.deviceId,name:e.label}));function fv(e,t){let n=new AudioContext,r=n.createAnalyser();n.createMediaStreamSource(e).connect(r),n.resume().catch(()=>{});let a=new Float32Array(r.fftSize),i=setInterval(()=>{n.state==="running"&&(r.getFloatTimeDomainData(a),t(Math.min(1,a.reduce((o,s)=>Math.max(o,Math.abs(s)),0))))},100);return()=>{clearInterval(i),n.close().catch(()=>{})}}function hf(){let e=null;return{list:pf,async start(t,n){if(e)throw new _t("Busy");let r;try{r=await navigator.mediaDevices.getUserMedia({audio:t?{deviceId:{ideal:t}}:!0})}catch(l){throw cv(l)}let a=r.getAudioTracks()[0],i=[],o=new MediaRecorder(r,{mimeType:dv.find(l=>MediaRecorder.isTypeSupported(l)),audioBitsPerSecond:96e3});o.ondataavailable=l=>{l.data.size&&i.push(l.data)};let s=new Promise(l=>{o.onstart=()=>l()});return o.start(1e3),await s,e={rec:o,stream:r,parts:i,from:performance.now(),mic:a.label,quiet:fv(r,n.level)},a.onended=()=>n.ended(),{mic:a.label,mics:await pf()}},async stop(){let t=e;if(e=null,!t)throw new _t("NotRecording");let n=(performance.now()-t.from)/1e3;t.rec.state!=="inactive"&&await new Promise(a=>{t.rec.onstop=()=>a(),t.rec.stop()}),t.quiet(),t.stream.getTracks().forEach(a=>a.stop());let r=new Blob(t.parts,{type:t.rec.mimeType});return{base64:await Rr(r),mime:t.rec.mimeType,bytes:r.size,seconds:n,mic:t.mic}}}}var mf=45,uf=e=>e===null?"notes-end":`note-${e}`,Zo=e=>/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(uf(e)),pv=/!\[[^\]]*\]\((captures\/note[\w-]*\/[\w.-]+)\)/g,hv=e=>[...e.matchAll(pv)].map(t=>t[1]),_r=e=>Zo(e)?`<button type="button" class="btn" data-icon data-size="sm" data-note-pic title="Add a picture" aria-label="Add a picture">${A.image}</button>`:"",Qo='<div class="fe-dp-pics" hidden></div>';function gf(e,t,n,r,a){let i=e.notes===!1?void 0:qe().captures?.(n),o=new Set,s="textarea[data-note], #fe-dp-endnotes",l=m=>m.closest(".fe-dp-card, .fe-dp-end"),d=m=>m?.querySelector(s)??null,p=Object.assign(document.createElement("input"),{type:"file",accept:"image/*",multiple:!0,hidden:!0}),c=null;t.append(p),i||t.querySelectorAll("[data-note-pic]").forEach(m=>{m.hidden=!0});let f=m=>{let w=l(m)?.querySelector(".fe-dp-pics"),S=hv(m.value);!w||w.dataset.refs===S.join("|")||(w.dataset.refs=S.join("|"),w.hidden=!S.length,w.innerHTML=S.map($=>`<img src="${y(n.base+$)}" alt="">`).join(""))},v=async(m,w,S)=>{let $=uf(m);for(let E of w){if(E.size>mf*1024*1024){a(`${E.name} is over ${mf} MB`);continue}try{let L=(await i.add($,{kind:"image",base64:await Rr(E),mime:E.type,name:E.name})).takes.filter(C=>C.id===$).pop();S(`![picture](${L.file})`)}catch(L){a(we(L,"Adding the picture"))}}},x=m=>{let w=m.finally(()=>o.delete(w));return o.add(w),w},b=(m,w)=>void x(v(m.dataset.note??null,w,S=>ff(m,(/\S$/.test(m.value.slice(0,m.selectionStart))?" ":"")+S))),h=m=>[...m?.files??[]].filter(w=>w.type.startsWith("image/"));t.addEventListener("click",m=>{let w=m.target.closest("[data-note-pic]")&&l(m.target);w&&(w.matches(".fe-dp-card")&&r(w),c=d(w),p.click())}),p.addEventListener("change",()=>{c&&b(c,[...p.files??[]]),p.value=""}),t.addEventListener("input",m=>{m.target.matches(s)&&f(m.target)});let u=(m,w)=>{let S=m.target,$=S.matches(s)?S:null,E=h(w);!i||!$||!E.length||!Zo($.dataset.note??null)||m.type==="paste"&&w.types.includes("text/plain")||(m.preventDefault(),b($,E))};return t.addEventListener("paste",m=>u(m,m.clipboardData)),t.addEventListener("drop",m=>u(m,m.dataTransfer)),t.addEventListener("dragover",m=>{m.target.matches(s)&&m.dataTransfer?.types.includes("Files")&&m.preventDefault()}),{settle:async()=>{for(;o.size;)await Promise.allSettled(o)},async keep(m,w){let S=[];return!i||!Zo(m)?a("Pictures cannot be kept on this page"):await x(v(m,w,$=>S.push($))),S},paint:()=>t.querySelectorAll(s).forEach(f)}}function bf(e){let t;try{t=JSON.parse(e)}catch{return null}if(!t||typeof t!="object")return null;let n=t;return Array.isArray(n.decisions)||Array.isArray(n.sections)||Array.isArray(n.captures)?n:null}var Wn=e=>e.noneCode||"z";function Fr(e){let t={picks:{},agree:{},notes:{},endNotes:""};for(let n of e.decisions??[]){let r=n.options.find(a=>a.rec)??n.options[0];r&&(t.picks[n.id]=r.code),n.note&&(t.notes[n.id]=n.note)}for(let n of e.sections??[])t.agree[n.id]=!0,n.note&&(t.notes[n.id]=n.note);return t}function es(e,t){let n=Fr(e);if(!t)return n;for(let r of e.decisions??[]){let a=t.picks?.[r.id];a&&(r.options.some(i=>i.code===a)||r.none&&a===Wn(r))&&(n.picks[r.id]=a)}for(let r of e.sections??[])typeof t.agree?.[r.id]=="boolean"&&(n.agree[r.id]=t.agree[r.id]);for(let[r,a]of Object.entries(t.notes??{}))typeof a=="string"&&(n.picks[r]!==void 0||n.agree[r]!==void 0)&&(n.notes[r]=a);return typeof t.endNotes=="string"&&(n.endNotes=t.endNotes),n}function Br(e,t,n){let r=Fr(e);if(n in t.picks&&t.picks[n]!==r.picks[n]||n in t.agree&&t.agree[n]!==r.agree[n])return"changed";let i=(t.notes[n]??"").trim();return i&&i!==(r.notes[n]??"").trim()?"noted":null}function Ja(e,t){let n=[...(e.decisions??[]).map(a=>a.id),...(e.sections??[]).map(a=>a.id)],r=n.filter(a=>Br(e,t,a)).length;return{items:n.length,flagged:r,asDrafted:r===0&&!t.endNotes.trim()}}var ts=e=>"bfb-dp-answers:"+(e.storageKey||e.title||"untitled");function wf(e,t,n={}){let r={d:{},dnotes:{},screens:{},endnotes:t.endNotes};for(let a of e.decisions??[])t.picks[a.id]&&(r.d[a.id]=t.picks[a.id]),r.dnotes[a.id]=t.notes[a.id]??"";for(let a of e.sections??[])r.screens[a.id]={agree:t.agree[a.id]!==!1,note:t.notes[a.id]??""};return Object.keys(n).length&&(r.captures=n),r}function xf(e,t){let n={picks:{...t.d??{}},agree:{},notes:{},endNotes:t.endnotes??""};for(let r of e.decisions??[])n.notes[r.id]=t.dnotes?.[r.id]??"";for(let r of e.sections??[]){let a=t.screens?.[r.id];n.agree[r.id]=a?.agree!==!1,n.notes[r.id]=a?.note??""}return es(e,n)}var vf=(e,t)=>e?`${e} ${t}${e===1?"":"s"}`:"",mv=e=>[vf(e.takes,"take"),vf(e.files,"file"),e.text?"text":""].filter(Boolean).join(", ");function yf(e,t,n={}){let r=[],a=e.decisions??[];a.length&&r.push(a.map(o=>o.id+(t.picks[o.id]??"?")).join(" "));let i=[];for(let o of a)(t.notes[o.id]??"").trim()&&i.push(`${o.id}: ${t.notes[o.id].trim()}`);for(let o of e.sections??[]){let s=(t.notes[o.id]??"").trim();(t.agree[o.id]===!1||s)&&i.push(`${o.id}: ${t.agree[o.id]===!1?"DISAGREE":"agree"}${s?` (${s})`:""}`)}for(let[o,s]of Object.entries(n))i.push(`${o}: ${mv(s)}`,...s.text?[`${o} text: ${s.text}`]:[]);return i.length&&r.push("notes (not composed, host down):",...i),t.endNotes.trim()&&r.push("notes:",t.endNotes.trim()),r.join(`
`)}function kf(e,t){let n=Fr(e),r=(e.decisions??[]).map(i=>{let o=t.picks[i.id]??"",s=i.options.find(l=>l.code===o)?.label??(i.none&&o===Wn(i)?i.noneLabel||"None of these":o);return{id:i.id,code:o,label:s,moved:o!==n.picks[i.id]}}),a=[];for(let i of e.decisions??[])(t.notes[i.id]??"").trim()&&a.push(`${i.id}: ${t.notes[i.id].trim()}`);for(let i of e.sections??[]){let o=(t.notes[i.id]??"").trim();t.agree[i.id]===!1?a.push(`${i.title||i.id}: disagreed${o?`, ${o}`:""}`):o&&a.push(`${i.title||i.id}: ${o}`)}return{picks:r,lines:a}}var Sf=e=>e.font?` data-font="${y(e.font)}"`:"",Ef=e=>e.querySelectorAll("[data-font]").forEach(t=>{t.style.fontFamily=t.dataset.font});function Ft(e,t,n,r="md"){return`<div class="fe-seg"${e?` id="${e}"`:""}${r==="md"?"":r==="round"?" data-round":` data-size="${r}"`} role="radiogroup" aria-label="${y(n)}" title="${y(n)}">${t.map(a=>`<button type="button" role="radio" class="fe-seg-b${a.label?"":" ico"}" data-v="${y(a.value)}" aria-checked="false" tabindex="-1" title="${y(a.hint??a.label??a.value)}"${a.label?"":` aria-label="${y(a.hint??a.value)}"`}>${a.icon??""}${a.label?`<span>${y(a.label)}</span>`:""}</button>`).join("")}</div>`}function ns(e,t,n,r,a){return`<div class="fe-sld" id="${e}" data-values="${t.join(",")}" data-unit="${y(n)}"${a?` data-names="${y(a.join("|"))}"`:""} title="${y(r)}">
    <input type="range" min="0" max="${t.length-1}" step="1" aria-label="${y(r)}" title="${y(r)}">
    <output></output>
  </div>`}function Vn(e,t,n,r="md"){return`<div class="fe-dd" id="${e}"${r==="md"?"":r==="quiet"?" data-quiet":` data-size="${r}"`} data-opts="${y(JSON.stringify(t))}">
    <button type="button" class="fe-dd-btn" aria-haspopup="listbox" aria-expanded="false" title="${y(n)}"><span class="fe-dd-cur"></span>${xc}</button>
  </div>`}function $f(e){return`<input type="checkbox" role="switch" class="fe-switch${e.small?" sm":""}${e.cls?" "+e.cls:""}"${e.id?` id="${e.id}"`:""} title="${y(e.title)}" aria-label="${y(e.label??e.title)}"${e.checked?" checked":""}${e.attrs?" "+e.attrs:""}>`}var Un=e=>e.dispatchEvent(new Event("change",{bubbles:!0}));function uv(e){let t=[...e.querySelectorAll(".fe-seg-b")],n="",r=()=>t.forEach(a=>{let i=a.dataset.v===n;a.classList.toggle("on",i),a.setAttribute("aria-checked",String(i)),a.tabIndex=i||!n&&a===t[0]?0:-1});Object.defineProperty(e,"value",{get:()=>n,set:a=>{n=String(a),r()}}),t.forEach(a=>a.addEventListener("click",()=>{n!==a.dataset.v&&(n=a.dataset.v,r(),Un(e))})),Na(e,".fe-seg-b",{axis:"both",onMove:a=>a.click()}),r()}function gv(e){let t=e.dataset.values.split(",").map(Number),n=e.dataset.unit??"",r=e.dataset.names?.split("|"),a=e.querySelector("input"),i=e.querySelector("output"),o=()=>{let s=t[Number(a.value)];i.textContent=r?.[Number(a.value)]??`${s}${n}`,r&&a.setAttribute("aria-valuetext",i.textContent),e.style.setProperty("--pct",`${Number(a.value)/(t.length-1)*100}%`)};Object.defineProperty(e,"value",{get:()=>String(t[Number(a.value)]),set:s=>{let l=Number(s),d=0;t.forEach((p,c)=>{Math.abs(p-l)<Math.abs(t[d]-l)&&(d=c)}),a.value=String(d),o()}}),a.addEventListener("input",()=>{o(),e.dispatchEvent(new Event("input",{bubbles:!0}))}),a.addEventListener("change",s=>{s.stopPropagation(),Un(e)}),o()}var Tt=null,Xa=null;function vv(e){let t=e.querySelector(".fe-dd-btn"),n=e.querySelector(".fe-dd-cur"),r=JSON.parse(e.dataset.opts||"[]"),a="",i=()=>{e.dataset.value=a;let l=r.find(d=>d.value===a);n.innerHTML=l?`${l.icon??""}<span${Sf(l)}>${y(l.label??l.value)}</span>`:a?`<span>${y(a)}</span>`:'<span class="fe-dd-none">None</span>',Ef(n)};Object.defineProperty(e,"value",{get:()=>a,set:l=>{a=String(l),i()}}),e.setOptions=l=>{r=l,e.dataset.opts=JSON.stringify(l),i()};let o=null;function s(){Xa?.(),Tt=document.createElement("div"),Tt.className="fe-dd-list";let l=u=>`<div role="option" class="row fe-dd-opt${u.value===a?" on":""}" data-v="${y(u.value)}" aria-selected="${u.value===a}">${u.icon??""}<span class="fe-dd-l"${Sf(u)}>${y(u.label??u.value)}</span>${u.hint?`<span class="fe-dd-h">${y(u.hint)}</span>`:""}</div>`,d=[...new Set(r.map(u=>u.group??""))];Tt.innerHTML=d.map(u=>{let m=r.filter(w=>(w.group??"")===u).map(l).join("");return u?`<div role="group" aria-label="${y(u)}"><div class="fe-dd-g" aria-hidden="true">${y(u)}</div>${m}</div>`:m}).join(""),Ef(Tt),Tt.style.minWidth=`${t.getBoundingClientRect().width}px`;let p=Pe(Tt,{kind:"popover",anchor:t,align:"end",role:"listbox",group:"menu",onClose:()=>{o=null,Tt=null,Xa=null}});if(!p.open)return;let c=[...Tt.querySelectorAll(".fe-dd-opt")],f=Math.max(0,c.findIndex(u=>u.dataset.v===a)),v=()=>{c.forEach((u,m)=>u.classList.toggle("kb",m===f)),c[f]?.scrollIntoView({block:"nearest"})};v();let x=u=>{let m=u!==a;a=u,i(),p.close("pick"),t.focus(),m&&Un(e)};Tt.addEventListener("click",u=>{let m=u.target.closest(".fe-dd-opt");m&&x(m.dataset.v)}),Tt.addEventListener("mousemove",u=>{let m=u.target.closest(".fe-dd-opt");m&&(f=c.indexOf(m),v())});let b="",h=0;o=u=>{if(u.key==="ArrowDown"||u.key==="ArrowUp")f=(f+(u.key==="ArrowDown"?1:-1)+c.length)%c.length,v();else if(u.key==="Home"||u.key==="End")f=u.key==="Home"?0:c.length-1,v();else if(u.key==="Enter"||u.key===" "&&!(b&&Date.now()-h<700))c[f]&&x(c[f].dataset.v);else if(u.key==="Tab"){p.close("blur");return}else if(u.key.length===1&&!u.metaKey&&!u.ctrlKey){b=Date.now()-h>700?u.key.toLowerCase():b+u.key.toLowerCase(),h=Date.now();let m=c.findIndex(w=>(w.querySelector(".fe-dd-l")?.textContent??"").toLowerCase().startsWith(b));m>=0&&(f=m,v())}else return;u.preventDefault(),u.stopPropagation()},Xa=()=>p.close("api")}t.addEventListener("click",()=>{t.getAttribute("aria-expanded")==="true"?Xa?.():s()}),t.addEventListener("keydown",l=>{o?o(l):(l.key==="ArrowDown"||l.key==="ArrowUp")&&(l.preventDefault(),s())}),i()}function bv(e){let t=e.querySelector(".fe-chipin-in"),n=[],r=()=>{e.dataset.value=n.join(", "),e.querySelectorAll(".chip").forEach(i=>i.remove()),t.insertAdjacentHTML("beforebegin",n.map((i,o)=>`<span class="chip" data-fill data-mono><span>${y(i)}</span><button type="button" class="btn" data-icon data-size="xs" data-tone="danger" data-i="${o}" title="Remove ${y(i)}" aria-label="Remove ${y(i)}">${A.close}</button></span>`).join(""))},a=()=>{let i=t.value.split(e.hasAttribute("data-spaces")?/,/:/[,\s]+/).map(o=>o.trim()).filter(Boolean);t.value="",i.length&&(n=[...n,...i.filter(o=>!n.includes(o))],r(),Un(e))};Object.defineProperty(e,"value",{get:()=>n.join(", "),set:i=>{n=String(i).split(",").map(o=>o.trim()).filter(Boolean),r()}}),t.addEventListener("keydown",i=>{i.key==="Enter"||i.key===","?(i.preventDefault(),a()):i.key==="Backspace"&&!t.value&&n.length&&(n.pop(),r(),Un(e))}),t.addEventListener("blur",a),t.addEventListener("change",i=>i.stopPropagation()),e.addEventListener("click",i=>{let o=i.target.closest(".chip button");o?(n.splice(Number(o.dataset.i),1),r(),Un(e),t.focus()):i.target===e&&t.focus()})}function Lt(e=document){e.querySelectorAll(".fe-seg:not([data-up])").forEach(t=>{t.dataset.up="1",uv(t)}),e.querySelectorAll(".fe-sld:not([data-up])").forEach(t=>{t.dataset.up="1",gv(t)}),e.querySelectorAll(".fe-dd:not([data-up])").forEach(t=>{t.dataset.up="1",vv(t)}),e.querySelectorAll(".fe-chipin:not([data-up])").forEach(t=>{t.dataset.up="1",bv(t)})}var Bt='<span class="fe-grip" title="Drag for more room" aria-hidden="true"></span>',Mf=e=>{let n=e?.closest?.(".fe-grip")?.previousElementSibling;return n instanceof HTMLTextAreaElement?n:null};function Tf(e){e.addEventListener("pointerdown",t=>{let n=Mf(t.target);if(!n||t.button)return;t.preventDefault();let r=t.target,a=t.clientY,i=n.offsetHeight;r.setPointerCapture(t.pointerId);let o=l=>{n.style.minHeight=`${Math.max(32,Math.min(i+l.clientY-a,innerHeight*.7))}px`},s=()=>{r.removeEventListener("pointermove",o),r.removeEventListener("pointerup",s),r.removeEventListener("pointercancel",s)};r.addEventListener("pointermove",o),r.addEventListener("pointerup",s),r.addEventListener("pointercancel",s)}),e.addEventListener("dblclick",t=>{let n=Mf(t.target);n&&(n.style.minHeight="")})}function Lf(e,t){e.dataset.docview=t;let n=e.querySelector(":scope > .fe-md-fm");if(!n)return;let r=document.createElement("details");r.className="fe-fm-fold",r.innerHTML=`<summary class="sect" data-level="group">${Et}File details</summary>`,r.open=!!n.querySelector(".fe-md-fm-warn"),e.append(r),r.append(n)}var Gn=(e,t)=>e.addEventListener("keydown",n=>{n.isComposing||t(n)});var wv=32;function Cf(e,t){let n=t.slice(0,e.length).toLowerCase()===e.toLowerCase()?t.slice(e.length):"";return/^[.):]\s+\S/.test(n)?n.replace(/^[.):]\s+/,""):t}function Ct(e){let t=/^(.{2,}?)(?::\s+|;\s+|\s+[-–—]\s+|\.\s+(?=\S)|,\s+)(\S.*)$/s.exec(e);return t&&t[1].length<=wv?{key:t[1],rest:t[2]}:{key:e,rest:""}}function Af(e,t){let{key:n,rest:r}=Ct(e.label);return`<kbd class="fe-dp-num">${y(e.num)}</kbd>
    <p class="fe-dv-choice-tx"><b>${y(n)}</b>${r?` <span>${y(r)}</span>`:""}</p>
    ${e.rec?'<span class="badge fe-dp-rec" data-size="sm" data-tone="quiet">Recommended</span>':""}
    <span class="fe-dv-choice-file">${y(t)}</span>`}function zf(e){let t=e.querySelector(".fe-dv-clamp-in .fe-md > :first-child")?.textContent??"";return{id:e.dataset.id??"",title:e.querySelector(".fe-dp-q")?.textContent?.trim()??"",sub:t.replace(/\s+/g," ").trim()}}function Of(e,t,n){let r=[...n.querySelectorAll('input[type="radio"]')],a=()=>{let l=r.find(d=>d.checked)?.value;e.querySelectorAll("[data-pick]").forEach(d=>d.setAttribute("aria-checked",String(d.dataset.pick===l)))};e.addEventListener("click",l=>{let d=l.target.closest("[data-pick]");d&&(r.find(p=>p.value===d.dataset.pick)?.click(),a())}),n.addEventListener("change",a),a();let i=n.querySelector("textarea[data-note]");if(!i)return;let o=document.createElement("label");o.className="fe-dv-view-note",o.innerHTML=`<textarea class="tb" rows="1" placeholder="A note for Claude" aria-label="Note on this question"></textarea>${Bt}${_r(i.dataset.note)}`,t.append(o);let s=o.querySelector("textarea");s.value=i.value,Gn(s,l=>{l.key!=="Escape"&&l.stopPropagation()}),s.addEventListener("input",()=>{i.value=s.value,s.value.trim()&&n.querySelector(".fe-dp-note")?.removeAttribute("hidden"),i.dispatchEvent(new Event("input",{bubbles:!0}))}),i.addEventListener("input",()=>{s.value!==i.value&&(s.value=i.value,s.setSelectionRange(i.selectionStart,i.selectionEnd))}),xv(o,s,i,n)}function xv(e,t,n,r){let a=()=>n.setSelectionRange(t.selectionStart,t.selectionEnd),i=r.querySelector("[data-note-pic]"),o=e.querySelector("[data-note-pic]");o&&(o.hidden=!i||i.hidden),o?.addEventListener("click",l=>{l.preventDefault(),a(),i?.click()});let s=(l,d,p)=>{d?.files.length&&(a(),n.dispatchEvent(p)||l.preventDefault())};t.addEventListener("paste",l=>s(l,l.clipboardData,new ClipboardEvent("paste",{clipboardData:l.clipboardData,bubbles:!0,cancelable:!0}))),t.addEventListener("dragover",l=>{i&&!i.hidden&&l.dataTransfer?.types.includes("Files")&&l.preventDefault()}),t.addEventListener("drop",l=>s(l,l.dataTransfer,new DragEvent("drop",{dataTransfer:l.dataTransfer,bubbles:!0,cancelable:!0}))),n.addEventListener("focus",()=>{t.isConnected&&t.focus()})}var Hf='<div class="fe-pane-rz"></div>';function Nf(e,t){let n=t.at==="right",r=i=>{i?e.style.setProperty("--pane-w",`${Math.round(Math.max(t.min,i))}px`):e.style.removeProperty("--pane-w")};r(t.width.get());let a=e.querySelector(".fe-pane-rz");a.toggleAttribute("data-left",n),Pn(a,{axis:"x",dir:n?-1:1,label:t.label,size:()=>({w:e.getBoundingClientRect().width,h:0}),apply:i=>r(Math.min(i,e.parentElement.clientWidth*(n?.6:.5))),commit:()=>t.width.set(e.style.getPropertyValue("--pane-w")?Math.round(e.getBoundingClientRect().width):0),reset:()=>r(0)})}var un=(e,t,n=t+"s")=>`${e.toLocaleString()} ${e===1?t:n}`;function Pf(e,t,n,r=new Blob([e]).size){let a=t.toLowerCase(),i=e?e.split(`
`).length-(e.endsWith(`
`)?1:0):0,o=(e.match(/\S+/g)||[]).length,s=[{key:"size",label:"Size",value:ot(r)},{key:"lines",label:"Lines",value:un(i,"line")}];if((wr(a)||a==="txt")&&s.push({key:"words",label:"Words",value:un(o,"word")}),wr(a)){let l=!1,d=0;for(let p of e.split(`
`))/^\s*(```|~~~)/.test(p)?l=!l:!l&&/^#{1,6}\s/.test(p)&&d++;s.push({key:"headings",label:"Headings",value:un(d,"heading")})}if(a==="csv"||a==="tsv"){let l=Ro(e,a==="tsv"?"	":",").filter(p=>p.some(c=>c.trim())),d=l.reduce((p,c)=>Math.max(p,c.length),0);s.push({key:"rows",label:"Rows",value:un(Math.max(0,l.length-1),"row")},{key:"cols",label:"Columns",value:un(d,"column")})}if(a==="json"||a==="jsonc")try{let l=JSON.parse(e);Array.isArray(l)?s.push({key:"items",label:"Items",value:un(l.length,"item")}):l&&typeof l=="object"&&s.push({key:"keys",label:"Keys",value:un(Object.keys(l).length,"top-level key")})}catch{}return{kind:Ad(a),path:n,items:s}}function Df(e){let t=n=>e.items.find(r=>r.key===n)?.value;return[e.kind,t("size"),t("lines")].filter(Boolean).join(" \xB7 ")}var yv={fit:!0,zoom:1,rot:0,flip:!1};function as(e,t,n){return n%180===0?{w:e,h:t}:{w:t,h:e}}function kv(e,t,n,r,a){let i=as(e,t,n);return!i.w||!i.h?1:Math.min(1,Math.max(r-32,1)/i.w,Math.max(a-32,1)/i.h)}var qf=1.25,If=e=>Math.min(16,Math.max(.05,e));function Sv(e,t=!1){let n=t?e*16:e;return Math.exp(-Math.max(-30,Math.min(30,n))*.01)}function Ev(e){return`translate(-50%,-50%) scaleX(${e.flip?-1:1}) rotate(${e.rot}deg)`}var en=(e,t,n)=>`<button class="btn" data-icon data-img="${e}" title="${y(n)}" aria-label="${y(n)}">${t}</button>`,rs='<span class="bar-sep" aria-hidden="true"></span>';function Za(e,t){let n=`
      ${en("in",A.zoomIn,"Zoom in")}
      ${en("out",A.zoomOut,"Zoom out")}
      ${en("fit",A.fit,"Fit the picture in the panel")}
      ${en("actual",A.actualSize,"Show at 100%")}
      ${t.bar?'<span class="fe-ql-dim" title="Zoom"></span>':""}
      ${rs}
      ${en("rotate",A.rotate,"Turn a quarter clockwise")}
      ${en("flip",A.flip,"Mirror left to right")}
      ${rs}
      ${en("copy",A.copyImage,"Copy the picture as shown")}`,r=t.openMore?jf('data-img="open"','data-img="open-more"'):en("open",A.external,"Open in the default app");e.innerHTML=`${t.bar?"":`<div class="bar fe-ql-imgbar" role="toolbar" aria-label="Image tools">${n}${rs}${r}</div>`}
    <div class="fe-ql-imgstage"><div class="fe-ql-imgsizer"><img class="fe-ql-img" src="${y(t.href)}" alt="${y(t.name)}" draggable="false"></div></div>
    ${t.bar?"":'<div class="fe-ql-dim"></div>'}`;let a=document.createElement("span");a.className="fe-ql-imgbar",a.setAttribute("role","toolbar"),a.setAttribute("aria-label","Image tools"),a.innerHTML=n,t.bar?.replaceChildren(a);let i=t.bar?a:e.querySelector(".fe-ql-imgbar"),o=e.querySelector(".fe-ql-imgstage"),s=e.querySelector(".fe-ql-imgsizer"),l=e.querySelector("img.fe-ql-img"),d=(t.bar?a:e).querySelector(".fe-ql-dim"),p={...t.start?.view??yv},c=()=>({w:l.naturalWidth,h:l.naturalHeight}),f=()=>p.fit?kv(c().w,c().h,p.rot,o.clientWidth,o.clientHeight):p.zoom,v=()=>{let w=c();if(!w.w)return;let S=f(),$=as(w.w*S,w.h*S,p.rot);s.style.width=`${$.w}px`,s.style.height=`${$.h}px`,l.style.width=`${w.w*S}px`,l.style.height=`${w.h*S}px`,l.style.transform=Ev(p),d.textContent=`${t.bar?"":`${w.w} \xD7 ${w.h} \xB7 `}${Math.round(S*100)}%`,e.dataset.zoom=String(Math.round(S*100)),e.dataset.rot=String(p.rot),e.dataset.flip=p.flip?"1":"0",o.classList.toggle("can-pan",o.scrollWidth>o.clientWidth||o.scrollHeight>o.clientHeight)},x=()=>{v(),c().w&&t.onSize?.(`${c().w} \xD7 ${c().h}`),t.start&&(o.scrollLeft=t.start.left,o.scrollTop=t.start.top)};l.complete?x():l.addEventListener("load",x,{once:!0}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{p.fit&&v()}).observe(o);let b=(w,S,$)=>{let E=s.getBoundingClientRect(),L=E.width?(S-E.left)/E.width:.5,C=E.height?($-E.top)/E.height:.5;p=w,v();let N=s.getBoundingClientRect();o.scrollLeft+=N.left+L*N.width-S,o.scrollTop+=N.top+C*N.height-$},h=()=>{let w=o.getBoundingClientRect();return[w.left+w.width/2,w.top+w.height/2]},u=async()=>{try{let w=await new Promise(D=>chrome.runtime.sendMessage({type:"bfb-fetch-image",url:new URL(t.href,location.href).href},Y=>D(Y??{ok:!1,error:"no reply"})));if(!w.ok||!w.base64)throw new Error(w.error||"could not read the image");let S=Uint8Array.from(atob(w.base64),D=>D.charCodeAt(0)),$=URL.createObjectURL(new Blob([S],{type:w.type||"image/png"})),E=new Image;await new Promise((D,Y)=>{E.onload=D,E.onerror=()=>Y(new Error("cannot decode the image")),E.src=$});let L={w:E.naturalWidth,h:E.naturalHeight},C=as(L.w,L.h,p.rot),N=document.createElement("canvas");N.width=C.w,N.height=C.h;let z=N.getContext("2d");z.translate(C.w/2,C.h/2),z.scale(p.flip?-1:1,1),z.rotate(p.rot*Math.PI/180),z.drawImage(E,-L.w/2,-L.h/2),URL.revokeObjectURL($);let Z=await new Promise(D=>N.toBlob(D,"image/png"));if(!Z)throw new Error("could not encode the image");await navigator.clipboard.write([new ClipboardItem({"image/png":Z})]),Er(i.querySelector('[data-img="copy"]'))}catch(w){t.notify(we(w,"Copying the image"))}},m=w=>{if(w==="in"||w==="out"){b({...p,zoom:If(f()*(w==="in"?qf:1/qf)),fit:!1},...h());return}else if(w==="fit")p={...p,fit:!0};else if(w==="actual"){b({...p,zoom:1,fit:!1},...h());return}else if(w==="rotate")p={...p,rot:(p.rot+90)%360};else if(w==="flip")p={...p,flip:!p.flip};else if(w==="copy"){u();return}else if(w==="open"){t.openNative(t.path).then(S=>{S||t.notify("Could not open it")});return}v()};return i.addEventListener("click",w=>{let S=w.target.closest("[data-img]");S?.dataset.img==="open-more"?t.openMore?.(S):S&&m(S.dataset.img)}),o.addEventListener("wheel",w=>{(w.ctrlKey||w.metaKey)&&(w.preventDefault(),b({...p,zoom:If(f()*Sv(w.deltaY,w.deltaMode===1)),fit:!1},w.clientX,w.clientY))},{passive:!1}),o.addEventListener("pointerdown",w=>{if(w.button!==0||!o.classList.contains("can-pan"))return;let S=w.clientX,$=w.clientY;o.setPointerCapture(w.pointerId),o.classList.add("panning");let E=C=>{o.scrollLeft-=C.clientX-S,o.scrollTop-=C.clientY-$,S=C.clientX,$=C.clientY},L=()=>{o.classList.remove("panning"),o.removeEventListener("pointermove",E),o.removeEventListener("pointerup",L),o.removeEventListener("pointercancel",L)};o.addEventListener("pointermove",E),o.addEventListener("pointerup",L),o.addEventListener("pointercancel",L)}),o.addEventListener("dblclick",w=>{if(!p.fit){p={...p,fit:!0},v();return}b({...p,fit:!1,zoom:f()<1?1:2},w.clientX,w.clientY)}),{state:()=>({view:{...p},left:o.scrollLeft,top:o.scrollTop})}}var Qa=Symbol.for("yaml.alias"),ei=Symbol.for("yaml.document"),dt=Symbol.for("yaml.map"),is=Symbol.for("yaml.pair"),Ve=Symbol.for("yaml.scalar"),Kt=Symbol.for("yaml.seq"),Fe=Symbol.for("yaml.node.type"),ct=e=>!!e&&typeof e=="object"&&e[Fe]===Qa,At=e=>!!e&&typeof e=="object"&&e[Fe]===ei,ft=e=>!!e&&typeof e=="object"&&e[Fe]===dt,se=e=>!!e&&typeof e=="object"&&e[Fe]===is,ie=e=>!!e&&typeof e=="object"&&e[Fe]===Ve,pt=e=>!!e&&typeof e=="object"&&e[Fe]===Kt;function ce(e){if(e&&typeof e=="object")switch(e[Fe]){case dt:case Kt:return!0}return!1}function le(e){if(e&&typeof e=="object")switch(e[Fe]){case Qa:case dt:case Ve:case Kt:return!0}return!1}var Rf=e=>(ie(e)||ce(e))&&!!e.anchor;var Ue=Symbol("break visit"),_f=Symbol("skip children"),zt=Symbol("remove node");function ht(e,t){let n=Ff(t);At(e)?Yn(null,e.contents,n,Object.freeze([e]))===zt&&(e.contents=null):Yn(null,e,n,Object.freeze([]))}ht.BREAK=Ue;ht.SKIP=_f;ht.REMOVE=zt;function Yn(e,t,n,r){let a=Bf(e,t,n,r);if(le(a)||se(a))return Kf(e,r,a),Yn(e,a,n,r);if(typeof a!="symbol"){if(ce(t)){r=Object.freeze(r.concat(t));for(let i=0;i<t.items.length;++i){let o=Yn(i,t.items[i],n,r);if(typeof o=="number")i=o-1;else{if(o===Ue)return Ue;o===zt&&(t.items.splice(i,1),i-=1)}}}else if(se(t)){r=Object.freeze(r.concat(t));let i=Yn("key",t.key,n,r);if(i===Ue)return Ue;i===zt&&(t.key=null);let o=Yn("value",t.value,n,r);if(o===Ue)return Ue;o===zt&&(t.value=null)}}return a}async function ti(e,t){let n=Ff(t);At(e)?await Jn(null,e.contents,n,Object.freeze([e]))===zt&&(e.contents=null):await Jn(null,e,n,Object.freeze([]))}ti.BREAK=Ue;ti.SKIP=_f;ti.REMOVE=zt;async function Jn(e,t,n,r){let a=await Bf(e,t,n,r);if(le(a)||se(a))return Kf(e,r,a),Jn(e,a,n,r);if(typeof a!="symbol"){if(ce(t)){r=Object.freeze(r.concat(t));for(let i=0;i<t.items.length;++i){let o=await Jn(i,t.items[i],n,r);if(typeof o=="number")i=o-1;else{if(o===Ue)return Ue;o===zt&&(t.items.splice(i,1),i-=1)}}}else if(se(t)){r=Object.freeze(r.concat(t));let i=await Jn("key",t.key,n,r);if(i===Ue)return Ue;i===zt&&(t.key=null);let o=await Jn("value",t.value,n,r);if(o===Ue)return Ue;o===zt&&(t.value=null)}}return a}function Ff(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function Bf(e,t,n,r){if(typeof n=="function")return n(e,t,r);if(ft(t))return n.Map?.(e,t,r);if(pt(t))return n.Seq?.(e,t,r);if(se(t))return n.Pair?.(e,t,r);if(ie(t))return n.Scalar?.(e,t,r);if(ct(t))return n.Alias?.(e,t,r)}function Kf(e,t,n){let r=t[t.length-1];if(ce(r))r.items[e]=n;else if(se(r))e==="key"?r.key=n:r.value=n;else if(At(r))r.contents=n;else{let a=ct(r)?"alias":"scalar";throw new Error(`Cannot replace node with ${a} parent`)}}var $v={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Mv=e=>e.replace(/[!,[\]{}]/g,t=>$v[t]),Ot=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let r=t.trim().split(/[ \t]+/),a=r.shift();switch(a){case"%TAG":{if(r.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),r.length<2))return!1;let[i,o]=r;return this.tags[i]=o,!0}case"%YAML":{if(this.yaml.explicit=!0,r.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[i]=r;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let o=/^\d+\.\d+$/.test(i);return n(6,`Unsupported YAML version ${i}`,o),!1}}default:return n(0,`Unknown directive ${a}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let o=t.slice(2,-1);return o==="!"||o==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),o)}let[,r,a]=t.match(/^(.*!)([^!]*)$/s);a||n(`The ${t} tag has no suffix`);let i=this.tags[r];if(i)try{return i+decodeURIComponent(a)}catch(o){return n(String(o)),null}return r==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,r]of Object.entries(this.tags))if(t.startsWith(r))return n+Mv(t.substring(r.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],r=Object.entries(this.tags),a;if(t&&r.length>0&&le(t.contents)){let i={};ht(t.contents,(o,s)=>{le(s)&&s.tag&&(i[s.tag]=!0)}),a=Object.keys(i)}else a=[];for(let[i,o]of r)i==="!!"&&o==="tag:yaml.org,2002:"||(!t||a.some(s=>s.startsWith(o)))&&n.push(`%TAG ${i} ${o}`);return n.join(`
`)}};Ot.defaultYaml={explicit:!1,version:"1.2"};Ot.defaultTags={"!!":"tag:yaml.org,2002:"};function ni(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function os(e){let t=new Set;return ht(e,{Value(n,r){r.anchor&&t.add(r.anchor)}}),t}function ss(e,t){for(let n=1;;++n){let r=`${e}${n}`;if(!t.has(r))return r}}function Wf(e,t){let n=[],r=new Map,a=null;return{onAnchor:i=>{n.push(i),a||(a=os(e));let o=ss(t,a);return a.add(o),o},setAnchors:()=>{for(let i of n){let o=r.get(i);if(typeof o=="object"&&o.anchor&&(ie(o.node)||ce(o.node)))o.node.anchor=o.anchor;else{let s=new Error("Failed to resolve repeated object (this should not happen)");throw s.source=i,s}}},sourceObjects:r}}function tn(e,t,n,r){if(r&&typeof r=="object")if(Array.isArray(r))for(let a=0,i=r.length;a<i;++a){let o=r[a],s=tn(e,r,String(a),o);s===void 0?delete r[a]:s!==o&&(r[a]=s)}else if(r instanceof Map)for(let a of Array.from(r.keys())){let i=r.get(a),o=tn(e,r,a,i);o===void 0?r.delete(a):o!==i&&r.set(a,o)}else if(r instanceof Set)for(let a of Array.from(r)){let i=tn(e,r,a,a);i===void 0?r.delete(a):i!==a&&(r.delete(a),r.add(i))}else for(let[a,i]of Object.entries(r)){let o=tn(e,r,a,i);o===void 0?delete r[a]:o!==i&&(r[a]=o)}return e.call(t,n,r)}function ze(e,t,n){if(Array.isArray(e))return e.map((r,a)=>ze(r,String(a),n));if(e&&typeof e.toJSON=="function"){if(!n||!Rf(e))return e.toJSON(t,n);let r={aliasCount:0,count:1,res:void 0};n.anchors.set(e,r),n.onCreate=i=>{r.res=i,delete n.onCreate};let a=e.toJSON(t,n);return n.onCreate&&n.onCreate(a),a}return typeof e=="bigint"&&!n?.keep?Number(e):e}var nn=class{constructor(t){Object.defineProperty(this,Fe,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:r,onAnchor:a,reviver:i}={}){if(!At(t))throw new TypeError("A document argument is required");let o={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},s=ze(this,"",o);if(typeof a=="function")for(let{count:l,res:d}of o.anchors.values())a(d,l);return typeof i=="function"?tn(i,{"":s},"",s):s}};var Wt=class extends nn{constructor(t){super(Qa),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t){let n;return ht(t,{Node:(r,a)=>{if(a===this)return ht.BREAK;a.anchor===this.source&&(n=a)}}),n}toJSON(t,n){if(!n)return{source:this.source};let{anchors:r,doc:a,maxAliasCount:i}=n,o=this.resolve(a);if(!o){let l=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(l)}let s=r.get(o);if(s||(ze(o,null,n),s=r.get(o)),!s||s.res===void 0){let l="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(l)}if(i>=0&&(s.count+=1,s.aliasCount===0&&(s.aliasCount=ri(a,o,r)),s.count*s.aliasCount>i)){let l="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(l)}return s.res}toString(t,n,r){let a=`*${this.source}`;if(t){if(ni(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(t.implicitKey)return`${a} `}return a}};function ri(e,t,n){if(ct(t)){let r=t.resolve(e),a=n&&r&&n.get(r);return a?a.count*a.aliasCount:0}else if(ce(t)){let r=0;for(let a of t.items){let i=ri(e,a,n);i>r&&(r=i)}return r}else if(se(t)){let r=ri(e,t.key,n),a=ri(e,t.value,n);return Math.max(r,a)}return 1}var ai=e=>!e||typeof e!="function"&&typeof e!="object",U=class extends nn{constructor(t){super(Ve),this.value=t}toJSON(t,n){return n?.keep?this.value:ze(this.value,t,n)}toString(){return String(this.value)}};U.BLOCK_FOLDED="BLOCK_FOLDED";U.BLOCK_LITERAL="BLOCK_LITERAL";U.PLAIN="PLAIN";U.QUOTE_DOUBLE="QUOTE_DOUBLE";U.QUOTE_SINGLE="QUOTE_SINGLE";var Tv="tag:yaml.org,2002:";function Lv(e,t,n){if(t){let r=n.filter(i=>i.tag===t),a=r.find(i=>!i.format)??r[0];if(!a)throw new Error(`Tag ${t} not found`);return a}return n.find(r=>r.identify?.(e)&&!r.format)}function Ut(e,t,n){if(At(e)&&(e=e.contents),le(e))return e;if(se(e)){let c=n.schema[dt].createNode?.(n.schema,null,n);return c.items.push(e),c}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:a,onTagObj:i,schema:o,sourceObjects:s}=n,l;if(r&&e&&typeof e=="object"){if(l=s.get(e),l)return l.anchor||(l.anchor=a(e)),new Wt(l.anchor);l={anchor:null,node:null},s.set(e,l)}t?.startsWith("!!")&&(t=Tv+t.slice(2));let d=Lv(e,t,o.tags);if(!d){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let c=new U(e);return l&&(l.node=c),c}d=e instanceof Map?o[dt]:Symbol.iterator in Object(e)?o[Kt]:o[dt]}i&&(i(d),delete n.onTagObj);let p=d?.createNode?d.createNode(n.schema,e,n):typeof d?.nodeClass?.from=="function"?d.nodeClass.from(n.schema,e,n):new U(e);return t?p.tag=t:d.default||(p.tag=d.tag),l&&(l.node=p),p}function Kr(e,t,n){let r=n;for(let a=t.length-1;a>=0;--a){let i=t[a];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let o=[];o[i]=r,r=o}else r=new Map([[i,r]])}return Ut(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var Zn=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,Xn=class extends nn{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(r=>le(r)||se(r)?r.clone(t):r),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(Zn(t))this.add(n);else{let[r,...a]=t,i=this.get(r,!0);if(ce(i))i.addIn(a,n);else if(i===void 0&&this.schema)this.set(r,Kr(this.schema,a,n));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${a}`)}}deleteIn(t){let[n,...r]=t;if(r.length===0)return this.delete(n);let a=this.get(n,!0);if(ce(a))return a.deleteIn(r);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}getIn(t,n){let[r,...a]=t,i=this.get(r,!0);return a.length===0?!n&&ie(i)?i.value:i:ce(i)?i.getIn(a,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!se(n))return!1;let r=n.value;return r==null||t&&ie(r)&&r.value==null&&!r.commentBefore&&!r.comment&&!r.tag})}hasIn(t){let[n,...r]=t;if(r.length===0)return this.has(n);let a=this.get(n,!0);return ce(a)?a.hasIn(r):!1}setIn(t,n){let[r,...a]=t;if(a.length===0)this.set(r,n);else{let i=this.get(r,!0);if(ce(i))i.setIn(a,n);else if(i===void 0&&this.schema)this.set(r,Kr(this.schema,a,n));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${a}`)}}};var Uf=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function et(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Ht=(e,t,n)=>e.endsWith(`
`)?et(n,t):n.includes(`
`)?`
`+et(n,t):(e.endsWith(" ")?"":" ")+n;var ls="flow",ii="block",Wr="quoted";function Ur(e,t,n="flow",{indentAtStart:r,lineWidth:a=80,minContentWidth:i=20,onFold:o,onOverflow:s}={}){if(!a||a<0)return e;a<i&&(i=0);let l=Math.max(1+i,1+a-t.length);if(e.length<=l)return e;let d=[],p={},c=a-t.length;typeof r=="number"&&(r>a-Math.max(2,i)?d.push(0):c=a-r);let f,v,x=!1,b=-1,h=-1,u=-1;n===ii&&(b=Vf(e,b,t.length),b!==-1&&(c=b+l));for(let w;w=e[b+=1];){if(n===Wr&&w==="\\"){switch(h=b,e[b+1]){case"x":b+=3;break;case"u":b+=5;break;case"U":b+=9;break;default:b+=1}u=b}if(w===`
`)n===ii&&(b=Vf(e,b,t.length)),c=b+t.length+l,f=void 0;else{if(w===" "&&v&&v!==" "&&v!==`
`&&v!=="	"){let S=e[b+1];S&&S!==" "&&S!==`
`&&S!=="	"&&(f=b)}if(b>=c)if(f)d.push(f),c=f+l,f=void 0;else if(n===Wr){for(;v===" "||v==="	";)v=w,w=e[b+=1],x=!0;let S=b>u+1?b-2:h-1;if(p[S])return e;d.push(S),p[S]=!0,c=S+l,f=void 0}else x=!0}v=w}if(x&&s&&s(),d.length===0)return e;o&&o();let m=e.slice(0,d[0]);for(let w=0;w<d.length;++w){let S=d[w],$=d[w+1]||e.length;S===0?m=`
${t}${e.slice(0,$)}`:(n===Wr&&p[S]&&(m+=`${e[S]}\\`),m+=`
${t}${e.slice(S+1,$)}`)}return m}function Vf(e,t,n){let r=t,a=t+1,i=e[a];for(;i===" "||i==="	";)if(t<a+n)i=e[++t];else{do i=e[++t];while(i&&i!==`
`);r=t,a=t+1,i=e[a]}return r}var si=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),li=e=>/^(%|---|\.\.\.)/m.test(e);function Cv(e,t,n){if(!t||t<0)return!1;let r=t-n,a=e.length;if(a<=r)return!1;for(let i=0,o=0;i<a;++i)if(e[i]===`
`){if(i-o>r)return!0;if(o=i+1,a-o<=r)return!1}return!0}function Vr(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:r}=t,a=t.options.doubleQuotedMinMultiLineLength,i=t.indent||(li(e)?"  ":""),o="",s=0;for(let l=0,d=n[l];d;d=n[++l])if(d===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(o+=n.slice(s,l)+"\\ ",l+=1,s=l,d="\\"),d==="\\")switch(n[l+1]){case"u":{o+=n.slice(s,l);let p=n.substr(l+2,4);switch(p){case"0000":o+="\\0";break;case"0007":o+="\\a";break;case"000b":o+="\\v";break;case"001b":o+="\\e";break;case"0085":o+="\\N";break;case"00a0":o+="\\_";break;case"2028":o+="\\L";break;case"2029":o+="\\P";break;default:p.substr(0,2)==="00"?o+="\\x"+p.substr(2):o+=n.substr(l,6)}l+=5,s=l+1}break;case"n":if(r||n[l+2]==='"'||n.length<a)l+=1;else{for(o+=n.slice(s,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)o+=`
`,l+=2;o+=i,n[l+2]===" "&&(o+="\\"),l+=1,s=l+1}break;default:l+=1}return o=s?o+n.slice(s):n,r?o:Ur(o,i,Wr,si(t,!1))}function ds(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return Vr(e,t);let n=t.indent||(li(e)?"  ":""),r="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?r:Ur(r,n,ls,si(t,!1))}function Qn(e,t){let{singleQuote:n}=t.options,r;if(n===!1)r=Vr;else{let a=e.includes('"'),i=e.includes("'");a&&!i?r=ds:i&&!a?r=Vr:r=n?ds:Vr}return r(e,t)}var cs;try{cs=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{cs=/\n+(?!\n|$)/g}function oi({comment:e,type:t,value:n},r,a,i){let{blockQuote:o,commentString:s,lineWidth:l}=r.options;if(!o||/\n[\t ]+$/.test(n)||/^\s*$/.test(n))return Qn(n,r);let d=r.indent||(r.forceBlockIndent||li(n)?"  ":""),p=o==="literal"?!0:o==="folded"||t===U.BLOCK_FOLDED?!1:t===U.BLOCK_LITERAL?!0:!Cv(n,l,d.length);if(!n)return p?`|
`:`>
`;let c,f;for(f=n.length;f>0;--f){let $=n[f-1];if($!==`
`&&$!=="	"&&$!==" ")break}let v=n.substring(f),x=v.indexOf(`
`);x===-1?c="-":n===v||x!==v.length-1?(c="+",i&&i()):c="",v&&(n=n.slice(0,-v.length),v[v.length-1]===`
`&&(v=v.slice(0,-1)),v=v.replace(cs,`$&${d}`));let b=!1,h,u=-1;for(h=0;h<n.length;++h){let $=n[h];if($===" ")b=!0;else if($===`
`)u=h;else break}let m=n.substring(0,u<h?u+1:h);m&&(n=n.substring(m.length),m=m.replace(/\n+/g,`$&${d}`));let S=(b?d?"2":"1":"")+c;if(e&&(S+=" "+s(e.replace(/ ?[\r\n]+/g," ")),a&&a()),!p){let $=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${d}`),E=!1,L=si(r,!0);o!=="folded"&&t!==U.BLOCK_FOLDED&&(L.onOverflow=()=>{E=!0});let C=Ur(`${m}${$}${v}`,d,ii,L);if(!E)return`>${S}
${d}${C}`}return n=n.replace(/\n+/g,`$&${d}`),`|${S}
${d}${m}${n}${v}`}function Av(e,t,n,r){let{type:a,value:i}=e,{actualString:o,implicitKey:s,indent:l,indentStep:d,inFlow:p}=t;if(s&&i.includes(`
`)||p&&/[[\]{},]/.test(i))return Qn(i,t);if(!i||/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return s||p||!i.includes(`
`)?Qn(i,t):oi(e,t,n,r);if(!s&&!p&&a!==U.PLAIN&&i.includes(`
`))return oi(e,t,n,r);if(li(i)){if(l==="")return t.forceBlockIndent=!0,oi(e,t,n,r);if(s&&l===d)return Qn(i,t)}let c=i.replace(/\n+/g,`$&
${l}`);if(o){let f=b=>b.default&&b.tag!=="tag:yaml.org,2002:str"&&b.test?.test(c),{compat:v,tags:x}=t.doc.schema;if(x.some(f)||v?.some(f))return Qn(i,t)}return s?c:Ur(c,l,ls,si(t,!1))}function gn(e,t,n,r){let{implicitKey:a,inFlow:i}=t,o=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:s}=e;s!==U.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=U.QUOTE_DOUBLE);let l=p=>{switch(p){case U.BLOCK_FOLDED:case U.BLOCK_LITERAL:return a||i?Qn(o.value,t):oi(o,t,n,r);case U.QUOTE_DOUBLE:return Vr(o.value,t);case U.QUOTE_SINGLE:return ds(o.value,t);case U.PLAIN:return Av(o,t,n,r);default:return null}},d=l(s);if(d===null){let{defaultKeyType:p,defaultStringType:c}=t.options,f=a&&p||c;if(d=l(f),d===null)throw new Error(`Unsupported default string type ${f}`)}return d}function di(e,t){let n=Object.assign({blockQuote:!0,commentString:Uf,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),r;switch(n.collectionStyle){case"block":r=!1;break;case"flow":r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:r,options:n}}function zv(e,t){if(t.tag){let a=e.filter(i=>i.tag===t.tag);if(a.length>0)return a.find(i=>i.format===t.format)??a[0]}let n,r;if(ie(t)){r=t.value;let a=e.filter(i=>i.identify?.(r));if(a.length>1){let i=a.filter(o=>o.test);i.length>0&&(a=i)}n=a.find(i=>i.format===t.format)??a.find(i=>!i.format)}else r=t,n=e.find(a=>a.nodeClass&&r instanceof a.nodeClass);if(!n){let a=r?.constructor?.name??typeof r;throw new Error(`Tag not resolved for ${a} value`)}return n}function Ov(e,t,{anchors:n,doc:r}){if(!r.directives)return"";let a=[],i=(ie(e)||ce(e))&&e.anchor;i&&ni(i)&&(n.add(i),a.push(`&${i}`));let o=e.tag?e.tag:t.default?null:t.tag;return o&&a.push(r.directives.tagString(o)),a.join(" ")}function Vt(e,t,n,r){if(se(e))return e.toString(t,n,r);if(ct(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let a,i=le(e)?e:t.doc.createNode(e,{onTagObj:l=>a=l});a||(a=zv(t.doc.schema.tags,i));let o=Ov(i,a,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let s=typeof a.stringify=="function"?a.stringify(i,t,n,r):ie(i)?gn(i,t,n,r):i.toString(t,n,r);return o?ie(i)||s[0]==="{"||s[0]==="["?`${o} ${s}`:`${o}
${t.indent}${s}`:s}function Gf({key:e,value:t},n,r,a){let{allNullValues:i,doc:o,indent:s,indentStep:l,options:{commentString:d,indentSeq:p,simpleKeys:c}}=n,f=le(e)&&e.comment||null;if(c){if(f)throw new Error("With simple keys, key nodes cannot have comments");if(ce(e)||!le(e)&&typeof e=="object"){let L="With simple keys, collection cannot be used as a key value";throw new Error(L)}}let v=!c&&(!e||f&&t==null&&!n.inFlow||ce(e)||(ie(e)?e.type===U.BLOCK_FOLDED||e.type===U.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!v&&(c||!i),indent:s+l});let x=!1,b=!1,h=Vt(e,n,()=>x=!0,()=>b=!0);if(!v&&!n.inFlow&&h.length>1024){if(c)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");v=!0}if(n.inFlow){if(i||t==null)return x&&r&&r(),h===""?"?":v?`? ${h}`:h}else if(i&&!c||t==null&&v)return h=`? ${h}`,f&&!x?h+=Ht(h,n.indent,d(f)):b&&a&&a(),h;x&&(f=null),v?(f&&(h+=Ht(h,n.indent,d(f))),h=`? ${h}
${s}:`):(h=`${h}:`,f&&(h+=Ht(h,n.indent,d(f))));let u,m,w;le(t)?(u=!!t.spaceBefore,m=t.commentBefore,w=t.comment):(u=!1,m=null,w=null,t&&typeof t=="object"&&(t=o.createNode(t))),n.implicitKey=!1,!v&&!f&&ie(t)&&(n.indentAtStart=h.length+1),b=!1,!p&&l.length>=2&&!n.inFlow&&!v&&pt(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let S=!1,$=Vt(t,n,()=>S=!0,()=>b=!0),E=" ";if(f||u||m){if(E=u?`
`:"",m){let L=d(m);E+=`
${et(L,n.indent)}`}$===""&&!n.inFlow?E===`
`&&(E=`

`):E+=`
${n.indent}`}else if(!v&&ce(t)){let L=$[0],C=$.indexOf(`
`),N=C!==-1,z=n.inFlow??t.flow??t.items.length===0;if(N||!z){let Z=!1;if(N&&(L==="&"||L==="!")){let D=$.indexOf(" ");L==="&"&&D!==-1&&D<C&&$[D+1]==="!"&&(D=$.indexOf(" ",D+1)),(D===-1||C<D)&&(Z=!0)}Z||(E=`
${n.indent}`)}}else($===""||$[0]===`
`)&&(E="");return h+=E+$,n.inFlow?S&&r&&r():w&&!S?h+=Ht(h,n.indent,d(w)):b&&a&&a(),h}function fs(e,t){(e==="debug"||e==="warn")&&(typeof process<"u"&&process.emitWarning?process.emitWarning(t):console.warn(t))}var ci="<<",mt={identify:e=>e===ci||typeof e=="symbol"&&e.description===ci,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new U(Symbol(ci)),{addToJSMap:hs}),stringify:()=>ci},Yf=(e,t)=>(mt.identify(t)||ie(t)&&(!t.type||t.type===U.PLAIN)&&mt.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===mt.tag&&n.default);function hs(e,t,n){if(n=e&&ct(n)?n.resolve(e.doc):n,pt(n))for(let r of n.items)ps(e,t,r);else if(Array.isArray(n))for(let r of n)ps(e,t,r);else ps(e,t,n)}function ps(e,t,n){let r=e&&ct(n)?n.resolve(e.doc):n;if(!ft(r))throw new Error("Merge sources must be maps or map aliases");let a=r.toJSON(null,e,Map);for(let[i,o]of a)t instanceof Map?t.has(i)||t.set(i,o):t instanceof Set?t.add(i):Object.prototype.hasOwnProperty.call(t,i)||Object.defineProperty(t,i,{value:o,writable:!0,enumerable:!0,configurable:!0});return t}function fi(e,t,{key:n,value:r}){if(le(n)&&n.addToJSMap)n.addToJSMap(e,t,r);else if(Yf(e,n))hs(e,t,r);else{let a=ze(n,"",e);if(t instanceof Map)t.set(a,ze(r,a,e));else if(t instanceof Set)t.add(a);else{let i=Hv(n,a,e),o=ze(r,i,e);i in t?Object.defineProperty(t,i,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[i]=o}}return t}function Hv(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(le(e)&&n?.doc){let r=di(n.doc,{});r.anchors=new Set;for(let i of n.anchors.keys())r.anchors.add(i.anchor);r.inFlow=!0,r.inStringifyKey=!0;let a=e.toString(r);if(!n.mapKeyWarned){let i=JSON.stringify(a);i.length>40&&(i=i.substring(0,36)+'..."'),fs(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return a}return JSON.stringify(t)}function er(e,t,n){let r=Ut(e,void 0,n),a=Ut(t,void 0,n);return new Se(r,a)}var Se=class e{constructor(t,n=null){Object.defineProperty(this,Fe,{value:is}),this.key=t,this.value=n}clone(t){let{key:n,value:r}=this;return le(n)&&(n=n.clone(t)),le(r)&&(r=r.clone(t)),new e(n,r)}toJSON(t,n){let r=n?.mapAsMap?new Map:{};return fi(n,r,this)}toString(t,n,r){return t?.doc?Gf(this,t,n,r):JSON.stringify(this)}};function hi(e,t,n){return(t.inFlow??e.flow?Pv:Nv)(e,t,n)}function Nv({comment:e,items:t},n,{blockItemPrefix:r,flowChars:a,itemIndent:i,onChompKeep:o,onComment:s}){let{indent:l,options:{commentString:d}}=n,p=Object.assign({},n,{indent:i,type:null}),c=!1,f=[];for(let x=0;x<t.length;++x){let b=t[x],h=null;if(le(b))!c&&b.spaceBefore&&f.push(""),pi(n,f,b.commentBefore,c),b.comment&&(h=b.comment);else if(se(b)){let m=le(b.key)?b.key:null;m&&(!c&&m.spaceBefore&&f.push(""),pi(n,f,m.commentBefore,c))}c=!1;let u=Vt(b,p,()=>h=null,()=>c=!0);h&&(u+=Ht(u,i,d(h))),c&&h&&(c=!1),f.push(r+u)}let v;if(f.length===0)v=a.start+a.end;else{v=f[0];for(let x=1;x<f.length;++x){let b=f[x];v+=b?`
${l}${b}`:`
`}}return e?(v+=`
`+et(d(e),l),s&&s()):c&&o&&o(),v}function Pv({items:e},t,{flowChars:n,itemIndent:r}){let{indent:a,indentStep:i,flowCollectionPadding:o,options:{commentString:s}}=t;r+=i;let l=Object.assign({},t,{indent:r,inFlow:!0,type:null}),d=!1,p=0,c=[];for(let x=0;x<e.length;++x){let b=e[x],h=null;if(le(b))b.spaceBefore&&c.push(""),pi(t,c,b.commentBefore,!1),b.comment&&(h=b.comment);else if(se(b)){let m=le(b.key)?b.key:null;m&&(m.spaceBefore&&c.push(""),pi(t,c,m.commentBefore,!1),m.comment&&(d=!0));let w=le(b.value)?b.value:null;w?(w.comment&&(h=w.comment),w.commentBefore&&(d=!0)):b.value==null&&m?.comment&&(h=m.comment)}h&&(d=!0);let u=Vt(b,l,()=>h=null);x<e.length-1&&(u+=","),h&&(u+=Ht(u,r,s(h))),!d&&(c.length>p||u.includes(`
`))&&(d=!0),c.push(u),p=c.length}let{start:f,end:v}=n;if(c.length===0)return f+v;if(!d){let x=c.reduce((b,h)=>b+h.length+2,2);d=t.options.lineWidth>0&&x>t.options.lineWidth}if(d){let x=f;for(let b of c)x+=b?`
${i}${a}${b}`:`
`;return`${x}
${a}${v}`}else return`${f}${o}${c.join(" ")}${o}${v}`}function pi({indent:e,options:{commentString:t}},n,r,a){if(r&&a&&(r=r.replace(/^\n+/,"")),r){let i=et(t(r),e);n.push(i.trimStart())}}function rn(e,t){let n=ie(t)?t.value:t;for(let r of e)if(se(r)&&(r.key===t||r.key===n||ie(r.key)&&r.key.value===n))return r}var Me=class extends Xn{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(dt,t),this.items=[]}static from(t,n,r){let{keepUndefined:a,replacer:i}=r,o=new this(t),s=(l,d)=>{if(typeof i=="function")d=i.call(n,l,d);else if(Array.isArray(i)&&!i.includes(l))return;(d!==void 0||a)&&o.items.push(er(l,d,r))};if(n instanceof Map)for(let[l,d]of n)s(l,d);else if(n&&typeof n=="object")for(let l of Object.keys(n))s(l,n[l]);return typeof t.sortMapEntries=="function"&&o.items.sort(t.sortMapEntries),o}add(t,n){let r;se(t)?r=t:!t||typeof t!="object"||!("key"in t)?r=new Se(t,t?.value):r=new Se(t.key,t.value);let a=rn(this.items,r.key),i=this.schema?.sortMapEntries;if(a){if(!n)throw new Error(`Key ${r.key} already set`);ie(a.value)&&ai(r.value)?a.value.value=r.value:a.value=r.value}else if(i){let o=this.items.findIndex(s=>i(r,s)<0);o===-1?this.items.push(r):this.items.splice(o,0,r)}else this.items.push(r)}delete(t){let n=rn(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let a=rn(this.items,t)?.value;return(!n&&ie(a)?a.value:a)??void 0}has(t){return!!rn(this.items,t)}set(t,n){this.add(new Se(t,n),!0)}toJSON(t,n,r){let a=r?new r:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(a);for(let i of this.items)fi(n,a,i);return a}toString(t,n,r){if(!t)return JSON.stringify(this);for(let a of this.items)if(!se(a))throw new Error(`Map items must all be pairs; found ${JSON.stringify(a)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),hi(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:r,onComment:n})}};var ut={collection:"map",default:!0,nodeClass:Me,tag:"tag:yaml.org,2002:map",resolve(e,t){return ft(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>Me.from(e,t,n)};var Ie=class extends Xn{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(Kt,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=mi(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let r=mi(t);if(typeof r!="number")return;let a=this.items[r];return!n&&ie(a)?a.value:a}has(t){let n=mi(t);return typeof n=="number"&&n<this.items.length}set(t,n){let r=mi(t);if(typeof r!="number")throw new Error(`Expected a valid index, not ${t}.`);let a=this.items[r];ie(a)&&ai(n)?a.value=n:this.items[r]=n}toJSON(t,n){let r=[];n?.onCreate&&n.onCreate(r);let a=0;for(let i of this.items)r.push(ze(i,String(a++),n));return r}toString(t,n,r){return t?hi(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:r,onComment:n}):JSON.stringify(this)}static from(t,n,r){let{replacer:a}=r,i=new this(t);if(n&&Symbol.iterator in Object(n)){let o=0;for(let s of n){if(typeof a=="function"){let l=n instanceof Set?s:String(o++);s=a.call(n,l,s)}i.items.push(Ut(s,void 0,r))}}return i}};function mi(e){let t=ie(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var gt={collection:"seq",default:!0,nodeClass:Ie,tag:"tag:yaml.org,2002:seq",resolve(e,t){return pt(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>Ie.from(e,t,n)};var an={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,r){return t=Object.assign({actualString:!0},t),gn(e,t,n,r)}};var vn={identify:e=>e==null,createNode:()=>new U(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new U(null),stringify:({source:e},t)=>typeof e=="string"&&vn.test.test(e)?e:t.options.nullStr};var Gr={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new U(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&Gr.test.test(e)){let r=e[0]==="t"||e[0]==="T";if(t===r)return e}return t?n.options.trueStr:n.options.falseStr}};function je({format:e,minFractionDigits:t,tag:n,value:r}){if(typeof r=="bigint")return String(r);let a=typeof r=="number"?r:Number(r);if(!isFinite(a))return isNaN(a)?".nan":a<0?"-.inf":".inf";let i=JSON.stringify(r);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^\d/.test(i)){let o=i.indexOf(".");o<0&&(o=i.length,i+=".");let s=t-(i.length-o-1);for(;s-- >0;)i+="0"}return i}var ui={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:je},gi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():je(e)}},vi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new U(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:je};var bi=e=>typeof e=="bigint"||Number.isInteger(e),ms=(e,t,n,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(t),n);function Jf(e,t,n){let{value:r}=e;return bi(r)&&r>=0?n+r.toString(t):je(e)}var wi={identify:e=>bi(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>ms(e,2,8,n),stringify:e=>Jf(e,8,"0o")},xi={identify:bi,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>ms(e,0,10,n),stringify:je},yi={identify:e=>bi(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>ms(e,2,16,n),stringify:e=>Jf(e,16,"0x")};var Xf=[ut,gt,an,vn,Gr,wi,xi,yi,ui,gi,vi];function Zf(e){return typeof e=="bigint"||Number.isInteger(e)}var ki=({value:e})=>JSON.stringify(e),Dv=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:ki},{identify:e=>e==null,createNode:()=>new U(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:ki},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:ki},{identify:Zf,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>Zf(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:ki}],qv={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},Qf=[ut,gt].concat(Dv,qv);var Yr={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof Buffer=="function")return Buffer.from(e,"base64");if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),r=new Uint8Array(n.length);for(let a=0;a<n.length;++a)r[a]=n.charCodeAt(a);return r}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},r,a,i){let o=n,s;if(typeof Buffer=="function")s=o instanceof Buffer?o.toString("base64"):Buffer.from(o.buffer).toString("base64");else if(typeof btoa=="function"){let l="";for(let d=0;d<o.length;++d)l+=String.fromCharCode(o[d]);s=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t||(t=U.BLOCK_LITERAL),t!==U.QUOTE_DOUBLE){let l=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),d=Math.ceil(s.length/l),p=new Array(d);for(let c=0,f=0;c<d;++c,f+=l)p[c]=s.substr(f,l);s=p.join(t===U.BLOCK_LITERAL?`
`:" ")}return gn({comment:e,type:t,value:s},r,a,i)}};function us(e,t){if(pt(e))for(let n=0;n<e.items.length;++n){let r=e.items[n];if(!se(r)){if(ft(r)){r.items.length>1&&t("Each pair must have its own sequence indicator");let a=r.items[0]||new Se(new U(null));if(r.commentBefore&&(a.key.commentBefore=a.key.commentBefore?`${r.commentBefore}
${a.key.commentBefore}`:r.commentBefore),r.comment){let i=a.value??a.key;i.comment=i.comment?`${r.comment}
${i.comment}`:r.comment}r=a}e.items[n]=se(r)?r:new Se(r)}}else t("Expected a sequence for this tag");return e}function gs(e,t,n){let{replacer:r}=n,a=new Ie(e);a.tag="tag:yaml.org,2002:pairs";let i=0;if(t&&Symbol.iterator in Object(t))for(let o of t){typeof r=="function"&&(o=r.call(t,String(i++),o));let s,l;if(Array.isArray(o))if(o.length===2)s=o[0],l=o[1];else throw new TypeError(`Expected [key, value] tuple: ${o}`);else if(o&&o instanceof Object){let d=Object.keys(o);if(d.length===1)s=d[0],l=o[s];else throw new TypeError(`Expected tuple with one key, not ${d.length} keys`)}else s=o;a.items.push(er(s,l,n))}return a}var Jr={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:us,createNode:gs};var tr=class e extends Ie{constructor(){super(),this.add=Me.prototype.add.bind(this),this.delete=Me.prototype.delete.bind(this),this.get=Me.prototype.get.bind(this),this.has=Me.prototype.has.bind(this),this.set=Me.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let r=new Map;n?.onCreate&&n.onCreate(r);for(let a of this.items){let i,o;if(se(a)?(i=ze(a.key,"",n),o=ze(a.value,i,n)):i=ze(a,"",n),r.has(i))throw new Error("Ordered maps must not include duplicate keys");r.set(i,o)}return r}static from(t,n,r){let a=gs(t,n,r),i=new this;return i.items=a.items,i}};tr.tag="tag:yaml.org,2002:omap";var Xr={collection:"seq",identify:e=>e instanceof Map,nodeClass:tr,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=us(e,t),r=[];for(let{key:a}of n.items)ie(a)&&(r.includes(a.value)?t(`Ordered maps must not include duplicate keys: ${a.value}`):r.push(a.value));return Object.assign(new tr,n)},createNode:(e,t,n)=>tr.from(e,t,n)};function ep({value:e,source:t},n){return t&&(e?vs:bs).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var vs={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new U(!0),stringify:ep},bs={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new U(!1),stringify:ep};var tp={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:je},np={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():je(e)}},rp={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new U(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let r=e.substring(n+1).replace(/_/g,"");r[r.length-1]==="0"&&(t.minFractionDigits=r.length)}return t},stringify:je};var Zr=e=>typeof e=="bigint"||Number.isInteger(e);function Si(e,t,n,{intAsBigInt:r}){let a=e[0];if((a==="-"||a==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),r){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let o=BigInt(e);return a==="-"?BigInt(-1)*o:o}let i=parseInt(e,n);return a==="-"?-1*i:i}function ws(e,t,n){let{value:r}=e;if(Zr(r)){let a=r.toString(t);return r<0?"-"+n+a.substr(1):n+a}return je(e)}var ap={identify:Zr,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>Si(e,2,2,n),stringify:e=>ws(e,2,"0b")},ip={identify:Zr,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>Si(e,1,8,n),stringify:e=>ws(e,8,"0")},op={identify:Zr,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>Si(e,0,10,n),stringify:je},sp={identify:Zr,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>Si(e,2,16,n),stringify:e=>ws(e,16,"0x")};var nr=class e extends Me{constructor(t){super(t),this.tag=e.tag}add(t){let n;se(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new Se(t.key,null):n=new Se(t,null),rn(this.items,n.key)||this.items.push(n)}get(t,n){let r=rn(this.items,t);return!n&&se(r)?ie(r.key)?r.key.value:r.key:r}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let r=rn(this.items,t);r&&!n?this.items.splice(this.items.indexOf(r),1):!r&&n&&this.items.push(new Se(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,r){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,r);throw new Error("Set items must all have null values")}static from(t,n,r){let{replacer:a}=r,i=new this(t);if(n&&Symbol.iterator in Object(n))for(let o of n)typeof a=="function"&&(o=a.call(n,o,o)),i.items.push(er(o,null,r));return i}};nr.tag="tag:yaml.org,2002:set";var Qr={collection:"map",identify:e=>e instanceof Set,nodeClass:nr,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>nr.from(e,t,n),resolve(e,t){if(ft(e)){if(e.hasAllNullValues(!0))return Object.assign(new nr,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function xs(e,t){let n=e[0],r=n==="-"||n==="+"?e.substring(1):e,a=o=>t?BigInt(o):Number(o),i=r.replace(/_/g,"").split(":").reduce((o,s)=>o*a(60)+a(s),a(0));return n==="-"?a(-1)*i:i}function lp(e){let{value:t}=e,n=o=>o;if(typeof t=="bigint")n=o=>BigInt(o);else if(isNaN(t)||!isFinite(t))return je(e);let r="";t<0&&(r="-",t*=n(-1));let a=n(60),i=[t%a];return t<60?i.unshift(0):(t=(t-i[0])/a,i.unshift(t%a),t>=60&&(t=(t-i[0])/a,i.unshift(t))),r+i.map(o=>String(o).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var Ei={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>xs(e,n),stringify:lp},$i={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>xs(e,!1),stringify:lp},rr={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(rr.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,r,a,i,o,s]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,d=Date.UTC(n,r-1,a,i||0,o||0,s||0,l),p=t[8];if(p&&p!=="Z"){let c=xs(p,!1);Math.abs(c)<30&&(c*=60),d-=6e4*c}return new Date(d)},stringify:({value:e})=>e.toISOString().replace(/(T00:00:00)?\.000Z$/,"")};var ys=[ut,gt,an,vn,vs,bs,ap,ip,op,sp,tp,np,rp,Yr,mt,Xr,Jr,Qr,Ei,$i,rr];var dp=new Map([["core",Xf],["failsafe",[ut,gt,an]],["json",Qf],["yaml11",ys],["yaml-1.1",ys]]),cp={binary:Yr,bool:Gr,float:vi,floatExp:gi,floatNaN:ui,floatTime:$i,int:xi,intHex:yi,intOct:wi,intTime:Ei,map:ut,merge:mt,null:vn,omap:Xr,pairs:Jr,seq:gt,set:Qr,timestamp:rr},fp={"tag:yaml.org,2002:binary":Yr,"tag:yaml.org,2002:merge":mt,"tag:yaml.org,2002:omap":Xr,"tag:yaml.org,2002:pairs":Jr,"tag:yaml.org,2002:set":Qr,"tag:yaml.org,2002:timestamp":rr};function Mi(e,t,n){let r=dp.get(t);if(r&&!e)return n&&!r.includes(mt)?r.concat(mt):r.slice();let a=r;if(!a)if(Array.isArray(e))a=[];else{let i=Array.from(dp.keys()).filter(o=>o!=="yaml11").map(o=>JSON.stringify(o)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)a=a.concat(i);else typeof e=="function"&&(a=e(a.slice()));return n&&(a=a.concat(mt)),a.reduce((i,o)=>{let s=typeof o=="string"?cp[o]:o;if(!s){let l=JSON.stringify(o),d=Object.keys(cp).map(p=>JSON.stringify(p)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${d}`)}return i.includes(s)||i.push(s),i},[])}var Iv=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,ea=class e{constructor({compat:t,customTags:n,merge:r,resolveKnownTags:a,schema:i,sortMapEntries:o,toStringDefaults:s}){this.compat=Array.isArray(t)?Mi(t,"compat"):t?Mi(null,t):null,this.name=typeof i=="string"&&i||"core",this.knownTags=a?fp:{},this.tags=Mi(n,this.name,r),this.toStringOptions=s??null,Object.defineProperty(this,dt,{value:ut}),Object.defineProperty(this,Ve,{value:an}),Object.defineProperty(this,Kt,{value:gt}),this.sortMapEntries=typeof o=="function"?o:o===!0?Iv:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function pp(e,t){let n=[],r=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),r=!0):e.directives.docStart&&(r=!0)}r&&n.push("---");let a=di(e,t),{commentString:i}=a.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=i(e.commentBefore);n.unshift(et(l,""))}let o=!1,s=null;if(e.contents){if(le(e.contents)){if(e.contents.spaceBefore&&r&&n.push(""),e.contents.commentBefore){let p=i(e.contents.commentBefore);n.push(et(p,""))}a.forceBlockIndent=!!e.comment,s=e.contents.comment}let l=s?void 0:()=>o=!0,d=Vt(e.contents,a,()=>s=null,l);s&&(d+=Ht(d,"",i(s))),(d[0]==="|"||d[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${d}`:n.push(d)}else n.push(Vt(e.contents,a));if(e.directives?.docEnd)if(e.comment){let l=i(e.comment);l.includes(`
`)?(n.push("..."),n.push(et(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&o&&(l=l.replace(/^\n+/,"")),l&&((!o||s)&&n[n.length-1]!==""&&n.push(""),n.push(et(i(l),"")))}return n.join(`
`)+`
`}var on=class e{constructor(t,n,r){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,Fe,{value:ei});let a=null;typeof n=="function"||Array.isArray(n)?a=n:r===void 0&&n&&(r=n,n=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},r);this.options=i;let{version:o}=i;r?._directives?(this.directives=r._directives.atDocument(),this.directives.yaml.explicit&&(o=this.directives.yaml.version)):this.directives=new Ot({version:o}),this.setSchema(o,r),this.contents=t===void 0?null:this.createNode(t,a,r)}clone(){let t=Object.create(e.prototype,{[Fe]:{value:ei}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=le(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){ar(this.contents)&&this.contents.add(t)}addIn(t,n){ar(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let r=os(this);t.anchor=!n||r.has(n)?ss(n||"a",r):n}return new Wt(t.anchor)}createNode(t,n,r){let a;if(typeof n=="function")t=n.call({"":t},"",t),a=n;else if(Array.isArray(n)){let h=m=>typeof m=="number"||m instanceof String||m instanceof Number,u=n.filter(h).map(String);u.length>0&&(n=n.concat(u)),a=n}else r===void 0&&n&&(r=n,n=void 0);let{aliasDuplicateObjects:i,anchorPrefix:o,flow:s,keepUndefined:l,onTagObj:d,tag:p}=r??{},{onAnchor:c,setAnchors:f,sourceObjects:v}=Wf(this,o||"a"),x={aliasDuplicateObjects:i??!0,keepUndefined:l??!1,onAnchor:c,onTagObj:d,replacer:a,schema:this.schema,sourceObjects:v},b=Ut(t,p,x);return s&&ce(b)&&(b.flow=!0),f(),b}createPair(t,n,r={}){let a=this.createNode(t,null,r),i=this.createNode(n,null,r);return new Se(a,i)}delete(t){return ar(this.contents)?this.contents.delete(t):!1}deleteIn(t){return Zn(t)?this.contents==null?!1:(this.contents=null,!0):ar(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return ce(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return Zn(t)?!n&&ie(this.contents)?this.contents.value:this.contents:ce(this.contents)?this.contents.getIn(t,n):void 0}has(t){return ce(this.contents)?this.contents.has(t):!1}hasIn(t){return Zn(t)?this.contents!==void 0:ce(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=Kr(this.schema,[t],n):ar(this.contents)&&this.contents.set(t,n)}setIn(t,n){Zn(t)?this.contents=n:this.contents==null?this.contents=Kr(this.schema,Array.from(t),n):ar(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let r;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new Ot({version:"1.1"}),r={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new Ot({version:t}),r={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,r=null;break;default:{let a=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${a}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(r)this.schema=new ea(Object.assign(r,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:r,maxAliasCount:a,onAnchor:i,reviver:o}={}){let s={anchors:new Map,doc:this,keep:!t,mapAsMap:r===!0,mapKeyWarned:!1,maxAliasCount:typeof a=="number"?a:100},l=ze(this.contents,n??"",s);if(typeof i=="function")for(let{count:d,res:p}of s.anchors.values())i(p,d);return typeof o=="function"?tn(o,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return pp(this,t)}};function ar(e){if(ce(e))return!0;throw new Error("Expected a YAML collection as document contents")}var ta=class extends Error{constructor(t,n,r,a){super(),this.name=t,this.code=r,this.message=a,this.pos=n}},Nt=class extends ta{constructor(t,n,r){super("YAMLParseError",t,n,r)}},na=class extends ta{constructor(t,n,r){super("YAMLWarning",t,n,r)}},ks=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(s=>t.linePos(s));let{line:r,col:a}=n.linePos[0];n.message+=` at line ${r}, column ${a}`;let i=a-1,o=e.substring(t.lineStarts[r-1],t.lineStarts[r]).replace(/[\n\r]+$/,"");if(i>=60&&o.length>80){let s=Math.min(i-39,o.length-79);o="\u2026"+o.substring(s),i-=s-1}if(o.length>80&&(o=o.substring(0,79)+"\u2026"),r>1&&/^ *$/.test(o.substring(0,i))){let s=e.substring(t.lineStarts[r-2],t.lineStarts[r-1]);s.length>80&&(s=s.substring(0,79)+`\u2026
`),o=s+o}if(/[^ ]/.test(o)){let s=1,l=n.linePos[1];l&&l.line===r&&l.col>a&&(s=Math.max(1,Math.min(l.col-a,80-i)));let d=" ".repeat(i)+"^".repeat(s);n.message+=`:

${o}
${d}
`}};function Pt(e,{flow:t,indicator:n,next:r,offset:a,onError:i,parentIndent:o,startOnNewline:s}){let l=!1,d=s,p=s,c="",f="",v=!1,x=!1,b=null,h=null,u=null,m=null,w=null,S=null,$=null;for(let C of e)switch(x&&(C.type!=="space"&&C.type!=="newline"&&C.type!=="comma"&&i(C.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),x=!1),b&&(d&&C.type!=="comment"&&C.type!=="newline"&&i(b,"TAB_AS_INDENT","Tabs are not allowed as indentation"),b=null),C.type){case"space":!t&&(n!=="doc-start"||r?.type!=="flow-collection")&&C.source.includes("	")&&(b=C),p=!0;break;case"comment":{p||i(C,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let N=C.source.substring(1)||" ";c?c+=f+N:c=N,f="",d=!1;break}case"newline":d?c?c+=C.source:l=!0:f+=C.source,d=!0,v=!0,(h||u)&&(m=C),p=!0;break;case"anchor":h&&i(C,"MULTIPLE_ANCHORS","A node can have at most one anchor"),C.source.endsWith(":")&&i(C.offset+C.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),h=C,$===null&&($=C.offset),d=!1,p=!1,x=!0;break;case"tag":{u&&i(C,"MULTIPLE_TAGS","A node can have at most one tag"),u=C,$===null&&($=C.offset),d=!1,p=!1,x=!0;break}case n:(h||u)&&i(C,"BAD_PROP_ORDER",`Anchors and tags must be after the ${C.source} indicator`),S&&i(C,"UNEXPECTED_TOKEN",`Unexpected ${C.source} in ${t??"collection"}`),S=C,d=n==="seq-item-ind"||n==="explicit-key-ind",p=!1;break;case"comma":if(t){w&&i(C,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),w=C,d=!1,p=!1;break}default:i(C,"UNEXPECTED_TOKEN",`Unexpected ${C.type} token`),d=!1,p=!1}let E=e[e.length-1],L=E?E.offset+E.source.length:a;return x&&r&&r.type!=="space"&&r.type!=="newline"&&r.type!=="comma"&&(r.type!=="scalar"||r.source!=="")&&i(r.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),b&&(d&&b.indent<=o||r?.type==="block-map"||r?.type==="block-seq")&&i(b,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:w,found:S,spaceBefore:l,comment:c,hasNewline:v,anchor:h,tag:u,newlineAfterProp:m,end:L,start:$??L}}function sn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(sn(t.key)||sn(t.value))return!0}return!1;default:return!0}}function ra(e,t,n){if(t?.type==="flow-collection"){let r=t.end[0];r.indent===e&&(r.source==="]"||r.source==="}")&&sn(t)&&n(r,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Ti(e,t,n){let{uniqueKeys:r}=e.options;if(r===!1)return!1;let a=typeof r=="function"?r:(i,o)=>i===o||ie(i)&&ie(o)&&i.value===o.value;return t.some(i=>a(i.key,n))}var hp="All mapping items must start at the same column";function mp({composeNode:e,composeEmptyNode:t},n,r,a,i){let o=i?.nodeClass??Me,s=new o(n.schema);n.atRoot&&(n.atRoot=!1);let l=r.offset,d=null;for(let p of r.items){let{start:c,key:f,sep:v,value:x}=p,b=Pt(c,{indicator:"explicit-key-ind",next:f??v?.[0],offset:l,onError:a,parentIndent:r.indent,startOnNewline:!0}),h=!b.found;if(h){if(f&&(f.type==="block-seq"?a(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in f&&f.indent!==r.indent&&a(l,"BAD_INDENT",hp)),!b.anchor&&!b.tag&&!v){d=b.end,b.comment&&(s.comment?s.comment+=`
`+b.comment:s.comment=b.comment);continue}(b.newlineAfterProp||sn(f))&&a(f??c[c.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else b.found?.indent!==r.indent&&a(l,"BAD_INDENT",hp);n.atKey=!0;let u=b.end,m=f?e(n,f,b,a):t(n,u,c,null,b,a);n.schema.compat&&ra(r.indent,f,a),n.atKey=!1,Ti(n,s.items,m)&&a(u,"DUPLICATE_KEY","Map keys must be unique");let w=Pt(v??[],{indicator:"map-value-ind",next:x,offset:m.range[2],onError:a,parentIndent:r.indent,startOnNewline:!f||f.type==="block-scalar"});if(l=w.end,w.found){h&&(x?.type==="block-map"&&!w.hasNewline&&a(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&b.start<w.found.offset-1024&&a(m.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let S=x?e(n,x,w,a):t(n,l,v,null,w,a);n.schema.compat&&ra(r.indent,x,a),l=S.range[2];let $=new Se(m,S);n.options.keepSourceTokens&&($.srcToken=p),s.items.push($)}else{h&&a(m.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),w.comment&&(m.comment?m.comment+=`
`+w.comment:m.comment=w.comment);let S=new Se(m);n.options.keepSourceTokens&&(S.srcToken=p),s.items.push(S)}}return d&&d<l&&a(d,"IMPOSSIBLE","Map comment with trailing content"),s.range=[r.offset,l,d??l],s}function up({composeNode:e,composeEmptyNode:t},n,r,a,i){let o=i?.nodeClass??Ie,s=new o(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=r.offset,d=null;for(let{start:p,value:c}of r.items){let f=Pt(p,{indicator:"seq-item-ind",next:c,offset:l,onError:a,parentIndent:r.indent,startOnNewline:!0});if(!f.found)if(f.anchor||f.tag||c)c&&c.type==="block-seq"?a(f.end,"BAD_INDENT","All sequence items must start at the same column"):a(l,"MISSING_CHAR","Sequence item without - indicator");else{d=f.end,f.comment&&(s.comment=f.comment);continue}let v=c?e(n,c,f,a):t(n,f.end,p,null,f,a);n.schema.compat&&ra(r.indent,c,a),l=v.range[2],s.items.push(v)}return s.range=[r.offset,l,d??l],s}function Dt(e,t,n,r){let a="";if(e){let i=!1,o="";for(let s of e){let{source:l,type:d}=s;switch(d){case"space":i=!0;break;case"comment":{n&&!i&&r(s,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let p=l.substring(1)||" ";a?a+=o+p:a=p,o="";break}case"newline":a&&(o+=l),i=!0;break;default:r(s,"UNEXPECTED_TOKEN",`Unexpected ${d} at node end`)}t+=l.length}}return{comment:a,offset:t}}var Ss="Block collections are not allowed within flow collections",Es=e=>e&&(e.type==="block-map"||e.type==="block-seq");function gp({composeNode:e,composeEmptyNode:t},n,r,a,i){let o=r.start.source==="{",s=o?"flow map":"flow sequence",l=i?.nodeClass??(o?Me:Ie),d=new l(n.schema);d.flow=!0;let p=n.atRoot;p&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let c=r.offset+r.start.source.length;for(let h=0;h<r.items.length;++h){let u=r.items[h],{start:m,key:w,sep:S,value:$}=u,E=Pt(m,{flow:s,indicator:"explicit-key-ind",next:w??S?.[0],offset:c,onError:a,parentIndent:r.indent,startOnNewline:!1});if(!E.found){if(!E.anchor&&!E.tag&&!S&&!$){h===0&&E.comma?a(E.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${s}`):h<r.items.length-1&&a(E.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${s}`),E.comment&&(d.comment?d.comment+=`
`+E.comment:d.comment=E.comment),c=E.end;continue}!o&&n.options.strict&&sn(w)&&a(w,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(h===0)E.comma&&a(E.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${s}`);else if(E.comma||a(E.start,"MISSING_CHAR",`Missing , between ${s} items`),E.comment){let L="";e:for(let C of m)switch(C.type){case"comma":case"space":break;case"comment":L=C.source.substring(1);break e;default:break e}if(L){let C=d.items[d.items.length-1];se(C)&&(C=C.value??C.key),C.comment?C.comment+=`
`+L:C.comment=L,E.comment=E.comment.substring(L.length+1)}}if(!o&&!S&&!E.found){let L=$?e(n,$,E,a):t(n,E.end,S,null,E,a);d.items.push(L),c=L.range[2],Es($)&&a(L.range,"BLOCK_IN_FLOW",Ss)}else{n.atKey=!0;let L=E.end,C=w?e(n,w,E,a):t(n,L,m,null,E,a);Es(w)&&a(C.range,"BLOCK_IN_FLOW",Ss),n.atKey=!1;let N=Pt(S??[],{flow:s,indicator:"map-value-ind",next:$,offset:C.range[2],onError:a,parentIndent:r.indent,startOnNewline:!1});if(N.found){if(!o&&!E.found&&n.options.strict){if(S)for(let D of S){if(D===N.found)break;if(D.type==="newline"){a(D,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}E.start<N.found.offset-1024&&a(N.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else $&&("source"in $&&$.source&&$.source[0]===":"?a($,"MISSING_CHAR",`Missing space after : in ${s}`):a(N.start,"MISSING_CHAR",`Missing , or : between ${s} items`));let z=$?e(n,$,N,a):N.found?t(n,N.end,S,null,N,a):null;z?Es($)&&a(z.range,"BLOCK_IN_FLOW",Ss):N.comment&&(C.comment?C.comment+=`
`+N.comment:C.comment=N.comment);let Z=new Se(C,z);if(n.options.keepSourceTokens&&(Z.srcToken=u),o){let D=d;Ti(n,D.items,C)&&a(L,"DUPLICATE_KEY","Map keys must be unique"),D.items.push(Z)}else{let D=new Me(n.schema);D.flow=!0,D.items.push(Z);let Y=(z??C).range;D.range=[C.range[0],Y[1],Y[2]],d.items.push(D)}c=z?z.range[2]:N.end}}let f=o?"}":"]",[v,...x]=r.end,b=c;if(v&&v.source===f)b=v.offset+v.source.length;else{let h=s[0].toUpperCase()+s.substring(1),u=p?`${h} must end with a ${f}`:`${h} in block collection must be sufficiently indented and end with a ${f}`;a(c,p?"MISSING_CHAR":"BAD_INDENT",u),v&&v.source.length!==1&&x.unshift(v)}if(x.length>0){let h=Dt(x,b,n.options.strict,a);h.comment&&(d.comment?d.comment+=`
`+h.comment:d.comment=h.comment),d.range=[r.offset,b,h.offset]}else d.range=[r.offset,b,b];return d}function $s(e,t,n,r,a,i){let o=n.type==="block-map"?mp(e,t,n,r,i):n.type==="block-seq"?up(e,t,n,r,i):gp(e,t,n,r,i),s=o.constructor;return a==="!"||a===s.tagName?(o.tag=s.tagName,o):(a&&(o.tag=a),o)}function vp(e,t,n,r,a){let i=r.tag,o=i?t.directives.tagName(i.source,f=>a(i,"TAG_RESOLVE_FAILED",f)):null;if(n.type==="block-seq"){let{anchor:f,newlineAfterProp:v}=r,x=f&&i?f.offset>i.offset?f:i:f??i;x&&(!v||v.offset<x.offset)&&a(x,"MISSING_CHAR","Missing newline after block sequence props")}let s=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!i||!o||o==="!"||o===Me.tagName&&s==="map"||o===Ie.tagName&&s==="seq")return $s(e,t,n,a,o);let l=t.schema.tags.find(f=>f.tag===o&&f.collection===s);if(!l){let f=t.schema.knownTags[o];if(f&&f.collection===s)t.schema.tags.push(Object.assign({},f,{default:!1})),l=f;else return f?.collection?a(i,"BAD_COLLECTION_TYPE",`${f.tag} used for ${s} collection, but expects ${f.collection}`,!0):a(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${o}`,!0),$s(e,t,n,a,o)}let d=$s(e,t,n,a,o,l),p=l.resolve?.(d,f=>a(i,"TAG_RESOLVE_FAILED",f),t.options)??d,c=le(p)?p:new U(p);return c.range=d.range,c.tag=o,l?.format&&(c.format=l.format),c}function Ms(e,t,n){let r=t.offset,a=jv(t,e.options.strict,n);if(!a)return{value:"",type:null,comment:"",range:[r,r,r]};let i=a.mode===">"?U.BLOCK_FOLDED:U.BLOCK_LITERAL,o=t.source?Rv(t.source):[],s=o.length;for(let b=o.length-1;b>=0;--b){let h=o[b][1];if(h===""||h==="\r")s=b;else break}if(s===0){let b=a.chomp==="+"&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):"",h=r+a.length;return t.source&&(h+=t.source.length),{value:b,type:i,comment:a.comment,range:[r,h,h]}}let l=t.indent+a.indent,d=t.offset+a.length,p=0;for(let b=0;b<s;++b){let[h,u]=o[b];if(u===""||u==="\r")a.indent===0&&h.length>l&&(l=h.length);else{h.length<l&&n(d+h.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),a.indent===0&&(l=h.length),p=b,l===0&&!e.atRoot&&n(d,"BAD_INDENT","Block scalar values in collections must be indented");break}d+=h.length+u.length+1}for(let b=o.length-1;b>=s;--b)o[b][0].length>l&&(s=b+1);let c="",f="",v=!1;for(let b=0;b<p;++b)c+=o[b][0].slice(l)+`
`;for(let b=p;b<s;++b){let[h,u]=o[b];d+=h.length+u.length+1;let m=u[u.length-1]==="\r";if(m&&(u=u.slice(0,-1)),u&&h.length<l){let S=`Block scalar lines must not be less indented than their ${a.indent?"explicit indentation indicator":"first line"}`;n(d-u.length-(m?2:1),"BAD_INDENT",S),h=""}i===U.BLOCK_LITERAL?(c+=f+h.slice(l)+u,f=`
`):h.length>l||u[0]==="	"?(f===" "?f=`
`:!v&&f===`
`&&(f=`

`),c+=f+h.slice(l)+u,f=`
`,v=!0):u===""?f===`
`?c+=`
`:f=`
`:(c+=f+u,f=" ",v=!1)}switch(a.chomp){case"-":break;case"+":for(let b=s;b<o.length;++b)c+=`
`+o[b][0].slice(l);c[c.length-1]!==`
`&&(c+=`
`);break;default:c+=`
`}let x=r+a.length+t.source.length;return{value:c,type:i,comment:a.comment,range:[r,x,x]}}function jv({offset:e,props:t},n,r){if(t[0].type!=="block-scalar-header")return r(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:a}=t[0],i=a[0],o=0,s="",l=-1;for(let f=1;f<a.length;++f){let v=a[f];if(!s&&(v==="-"||v==="+"))s=v;else{let x=Number(v);!o&&x?o=x:l===-1&&(l=e+f)}}l!==-1&&r(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${a}`);let d=!1,p="",c=a.length;for(let f=1;f<t.length;++f){let v=t[f];switch(v.type){case"space":d=!0;case"newline":c+=v.source.length;break;case"comment":n&&!d&&r(v,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),c+=v.source.length,p=v.source.substring(1);break;case"error":r(v,"UNEXPECTED_TOKEN",v.message),c+=v.source.length;break;default:{let x=`Unexpected token in block scalar header: ${v.type}`;r(v,"UNEXPECTED_TOKEN",x);let b=v.source;b&&typeof b=="string"&&(c+=b.length)}}}return{mode:i,indent:o,chomp:s,comment:p,length:c}}function Rv(e){let t=e.split(/\n( *)/),n=t[0],r=n.match(/^( *)/),i=[r?.[1]?[r[1],n.slice(r[1].length)]:["",n]];for(let o=1;o<t.length;o+=2)i.push([t[o],t[o+1]]);return i}function Ts(e,t,n){let{offset:r,type:a,source:i,end:o}=e,s,l,d=(f,v,x)=>n(r+f,v,x);switch(a){case"scalar":s=U.PLAIN,l=_v(i,d);break;case"single-quoted-scalar":s=U.QUOTE_SINGLE,l=Fv(i,d);break;case"double-quoted-scalar":s=U.QUOTE_DOUBLE,l=Bv(i,d);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${a}`),{value:"",type:null,comment:"",range:[r,r+i.length,r+i.length]}}let p=r+i.length,c=Dt(o,p,t,n);return{value:l,type:s,comment:c.comment,range:[r,p,c.offset]}}function _v(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),bp(e)}function Fv(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),bp(e.slice(1,-1)).replace(/''/g,"'")}function bp(e){let t,n;try{t=new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`,"sy"),n=new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`,"sy")}catch{t=/(.*?)[ \t]*\r?\n/sy,n=/[ \t]*(.*?)[ \t]*\r?\n/sy}let r=t.exec(e);if(!r)return e;let a=r[1],i=" ",o=t.lastIndex;for(n.lastIndex=o;r=n.exec(e);)r[1]===""?i===`
`?a+=i:i=`
`:(a+=i+r[1],i=" "),o=n.lastIndex;let s=/[ \t]*(.*)/sy;return s.lastIndex=o,r=s.exec(e),a+i+(r?.[1]??"")}function Bv(e,t){let n="";for(let r=1;r<e.length-1;++r){let a=e[r];if(!(a==="\r"&&e[r+1]===`
`))if(a===`
`){let{fold:i,offset:o}=Kv(e,r);n+=i,r=o}else if(a==="\\"){let i=e[++r],o=Wv[i];if(o)n+=o;else if(i===`
`)for(i=e[r+1];i===" "||i==="	";)i=e[++r+1];else if(i==="\r"&&e[r+1]===`
`)for(i=e[++r+1];i===" "||i==="	";)i=e[++r+1];else if(i==="x"||i==="u"||i==="U"){let s={x:2,u:4,U:8}[i];n+=Uv(e,r+1,s,t),r+=s}else{let s=e.substr(r-1,2);t(r-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${s}`),n+=s}}else if(a===" "||a==="	"){let i=r,o=e[r+1];for(;o===" "||o==="	";)o=e[++r+1];o!==`
`&&!(o==="\r"&&e[r+2]===`
`)&&(n+=r>i?e.slice(i,r+1):a)}else n+=a}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function Kv(e,t){let n="",r=e[t+1];for(;(r===" "||r==="	"||r===`
`||r==="\r")&&!(r==="\r"&&e[t+2]!==`
`);)r===`
`&&(n+=`
`),t+=1,r=e[t+1];return n||(n=" "),{fold:n,offset:t}}var Wv={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Uv(e,t,n,r){let a=e.substr(t,n),o=a.length===n&&/^[0-9a-fA-F]+$/.test(a)?parseInt(a,16):NaN;if(isNaN(o)){let s=e.substr(t-2,n+2);return r(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${s}`),s}return String.fromCodePoint(o)}function Ls(e,t,n,r){let{value:a,type:i,comment:o,range:s}=t.type==="block-scalar"?Ms(e,t,r):Ts(t,e.options.strict,r),l=n?e.directives.tagName(n.source,c=>r(n,"TAG_RESOLVE_FAILED",c)):null,d;e.options.stringKeys&&e.atKey?d=e.schema[Ve]:l?d=Vv(e.schema,a,l,n,r):t.type==="scalar"?d=Gv(e,a,t,r):d=e.schema[Ve];let p;try{let c=d.resolve(a,f=>r(n??t,"TAG_RESOLVE_FAILED",f),e.options);p=ie(c)?c:new U(c)}catch(c){let f=c instanceof Error?c.message:String(c);r(n??t,"TAG_RESOLVE_FAILED",f),p=new U(a)}return p.range=s,p.source=a,i&&(p.type=i),l&&(p.tag=l),d.format&&(p.format=d.format),o&&(p.comment=o),p}function Vv(e,t,n,r,a){if(n==="!")return e[Ve];let i=[];for(let s of e.tags)if(!s.collection&&s.tag===n)if(s.default&&s.test)i.push(s);else return s;for(let s of i)if(s.test?.test(t))return s;let o=e.knownTags[n];return o&&!o.collection?(e.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(a(r,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[Ve])}function Gv({atKey:e,directives:t,schema:n},r,a,i){let o=n.tags.find(s=>(s.default===!0||e&&s.default==="key")&&s.test?.test(r))||n[Ve];if(n.compat){let s=n.compat.find(l=>l.default&&l.test?.test(r))??n[Ve];if(o.tag!==s.tag){let l=t.tagString(o.tag),d=t.tagString(s.tag),p=`Value may be parsed as either ${l} or ${d}`;i(a,"TAG_RESOLVE_FAILED",p,!0)}}return o}function wp(e,t,n){if(t){n===null&&(n=t.length);for(let r=n-1;r>=0;--r){let a=t[r];switch(a.type){case"space":case"comment":case"newline":e-=a.source.length;continue}for(a=t[++r];a?.type==="space";)e+=a.source.length,a=t[++r];break}}return e}var Yv={composeNode:Cs,composeEmptyNode:Li};function Cs(e,t,n,r){let a=e.atKey,{spaceBefore:i,comment:o,anchor:s,tag:l}=n,d,p=!0;switch(t.type){case"alias":d=Jv(e,t,r),(s||l)&&r(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":d=Ls(e,t,l,r),s&&(d.anchor=s.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":d=vp(Yv,e,t,n,r),s&&(d.anchor=s.source.substring(1));break;default:{let c=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;r(t,"UNEXPECTED_TOKEN",c),d=Li(e,t.offset,void 0,null,n,r),p=!1}}return s&&d.anchor===""&&r(s,"BAD_ALIAS","Anchor cannot be an empty string"),a&&e.options.stringKeys&&(!ie(d)||typeof d.value!="string"||d.tag&&d.tag!=="tag:yaml.org,2002:str")&&r(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(d.spaceBefore=!0),o&&(t.type==="scalar"&&t.source===""?d.comment=o:d.commentBefore=o),e.options.keepSourceTokens&&p&&(d.srcToken=t),d}function Li(e,t,n,r,{spaceBefore:a,comment:i,anchor:o,tag:s,end:l},d){let p={type:"scalar",offset:wp(t,n,r),indent:-1,source:""},c=Ls(e,p,s,d);return o&&(c.anchor=o.source.substring(1),c.anchor===""&&d(o,"BAD_ALIAS","Anchor cannot be an empty string")),a&&(c.spaceBefore=!0),i&&(c.comment=i,c.range[2]=l),c}function Jv({options:e},{offset:t,source:n,end:r},a){let i=new Wt(n.substring(1));i.source===""&&a(t,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&a(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let o=t+n.length,s=Dt(r,o,e.strict,a);return i.range=[t,o,s.offset],s.comment&&(i.comment=s.comment),i}function xp(e,t,{offset:n,start:r,value:a,end:i},o){let s=Object.assign({_directives:t},e),l=new on(void 0,s),d={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},p=Pt(r,{indicator:"doc-start",next:a??i?.[0],offset:n,onError:o,parentIndent:0,startOnNewline:!0});p.found&&(l.directives.docStart=!0,a&&(a.type==="block-map"||a.type==="block-seq")&&!p.hasNewline&&o(p.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=a?Cs(d,a,p,o):Li(d,p.end,r,null,p,o);let c=l.contents.range[2],f=Dt(i,c,!1,o);return f.comment&&(l.comment=f.comment),l.range=[n,c,f.offset],l}function aa(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function yp(e){let t="",n=!1,r=!1;for(let a=0;a<e.length;++a){let i=e[a];switch(i[0]){case"#":t+=(t===""?"":r?`

`:`
`)+(i.substring(1)||" "),n=!0,r=!1;break;case"%":e[a+1]?.[0]!=="#"&&(a+=1),n=!1;break;default:n||(r=!0),n=!1}}return{comment:t,afterEmptyLine:r}}var ia=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,r,a,i)=>{let o=aa(n);i?this.warnings.push(new na(o,r,a)):this.errors.push(new Nt(o,r,a))},this.directives=new Ot({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:r,afterEmptyLine:a}=yp(this.prelude);if(r){let i=t.contents;if(n)t.comment=t.comment?`${t.comment}
${r}`:r;else if(a||t.directives.docStart||!i)t.commentBefore=r;else if(ce(i)&&!i.flow&&i.items.length>0){let o=i.items[0];se(o)&&(o=o.key);let s=o.commentBefore;o.commentBefore=s?`${r}
${s}`:r}else{let o=i.commentBefore;i.commentBefore=o?`${r}
${o}`:r}}n?(Array.prototype.push.apply(t.errors,this.errors),Array.prototype.push.apply(t.warnings,this.warnings)):(t.errors=this.errors,t.warnings=this.warnings),this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:yp(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,r=-1){for(let a of t)yield*this.next(a);yield*this.end(n,r)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,r,a)=>{let i=aa(t);i[0]+=n,this.onError(i,"BAD_DIRECTIVE",r,a)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=xp(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,r=new Nt(aa(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(r):this.doc.errors.push(r);break}case"doc-end":{if(!this.doc){let r="Unexpected doc-end without preceding document";this.errors.push(new Nt(aa(t),"UNEXPECTED_TOKEN",r));break}this.doc.directives.docEnd=!0;let n=Dt(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let r=this.doc.comment;this.doc.comment=r?`${r}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new Nt(aa(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let r=Object.assign({_directives:this.directives},this.options),a=new on(void 0,r);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),a.range=[0,n,n],this.decorate(a,!1),yield a}}};var As=Symbol("break visit"),Xv=Symbol("skip children"),kp=Symbol("remove item");function bn(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),Sp(Object.freeze([]),e,t)}bn.BREAK=As;bn.SKIP=Xv;bn.REMOVE=kp;bn.itemAtPath=(e,t)=>{let n=e;for(let[r,a]of t){let i=n?.[r];if(i&&"items"in i)n=i.items[a];else return}return n};bn.parentCollection=(e,t)=>{let n=bn.itemAtPath(e,t.slice(0,-1)),r=t[t.length-1][0],a=n?.[r];if(a&&"items"in a)return a;throw new Error("Parent collection not found")};function Sp(e,t,n){let r=n(t,e);if(typeof r=="symbol")return r;for(let a of["key","value"]){let i=t[a];if(i&&"items"in i){for(let o=0;o<i.items.length;++o){let s=Sp(Object.freeze(e.concat([[a,o]])),i.items[o],n);if(typeof s=="number")o=s-1;else{if(s===As)return As;s===kp&&(i.items.splice(o,1),o-=1)}}typeof r=="function"&&a==="key"&&(r=r(t,e))}}return typeof r=="function"?r(t,e):r}var zs="\uFEFF",Os="",Hs="",Ci="";function Ep(e){switch(e){case zs:return"byte-order-mark";case Os:return"doc-mode";case Hs:return"flow-error-end";case Ci:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function vt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var $p=new Set("0123456789ABCDEFabcdef"),Qv=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Ai=new Set(",[]{}"),eb=new Set(` ,[]{}
\r	`),Ns=e=>!e||eb.has(e),oa=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let r=this.next??"stream";for(;r&&(n||this.hasChars(1));)r=yield*this.parseNext(r)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let r=0;for(;n===" ";)n=this.buffer[++r+t];if(n==="\r"){let a=this.buffer[r+t+1];if(a===`
`||!a&&!this.atEnd)return t+r+1}return n===`
`||r>=this.indentNext||!n&&!this.atEnd?t+r:-1}if(n==="-"||n==="."){let r=this.buffer.substr(t,3);if((r==="---"||r==="...")&&vt(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===zs&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,r=t.indexOf("#");for(;r!==-1;){let i=t[r-1];if(i===" "||i==="	"){n=r-1;break}else r=t.indexOf("#",r+1)}for(;;){let i=t[n-1];if(i===" "||i==="	")n-=1;else break}let a=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-a),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield Os,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&vt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!vt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&vt(n)){let r=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=r,yield*this.parseBlockStart()}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Ns),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,r=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=r=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let a=this.getLine();if(a===null)return this.setNext("flow");if((r!==-1&&r<this.indentNext&&a[0]!=="#"||r===0&&(a.startsWith("---")||a.startsWith("..."))&&vt(a[3]))&&!(r===this.indentNext-1&&this.flowLevel===1&&(a[0]==="]"||a[0]==="}")))return this.flowLevel=0,yield Hs,yield*this.parseLineStart();let i=0;for(;a[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),a[i]){case void 0:return"flow";case"#":return yield*this.pushCount(a.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Ns),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let o=this.charAt(1);if(this.flowKey||vt(o)||o===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let i=0;for(;this.buffer[n-1-i]==="\\";)i+=1;if(i%2===0)break;n=this.buffer.indexOf('"',n+1)}let r=this.buffer.substring(0,n),a=r.indexOf(`
`,this.pos);if(a!==-1){for(;a!==-1;){let i=this.continueScalar(a+1);if(i===-1)break;a=r.indexOf(`
`,i)}a!==-1&&(n=a-(r[a-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>vt(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,r;e:for(let i=this.pos;r=this.buffer[i];++i)switch(r){case" ":n+=1;break;case`
`:t=i,n=0;break;case"\r":{let o=this.buffer[i+1];if(!o&&!this.atEnd)return this.setNext("block-scalar");if(o===`
`)break}default:break e}if(!r&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(t+1);if(i===-1)break;t=this.buffer.indexOf(`
`,i)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let a=t+1;for(r=this.buffer[a];r===" ";)r=this.buffer[++a];if(r==="	"){for(;r==="	"||r===" "||r==="\r"||r===`
`;)r=this.buffer[++a];t=a-1}else if(!this.blockScalarKeep)do{let i=t-1,o=this.buffer[i];o==="\r"&&(o=this.buffer[--i]);let s=i;for(;o===" ";)o=this.buffer[--i];if(o===`
`&&i>=this.pos&&i+1+n>s)t=i;else break}while(!0);return yield Ci,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,r=this.pos-1,a;for(;a=this.buffer[++r];)if(a===":"){let i=this.buffer[r+1];if(vt(i)||t&&Ai.has(i))break;n=r}else if(vt(a)){let i=this.buffer[r+1];if(a==="\r"&&(i===`
`?(r+=1,a=`
`,i=this.buffer[r+1]):n=r),i==="#"||t&&Ai.has(i))break;if(a===`
`){let o=this.continueScalar(r+1);if(o===-1)break;r=Math.max(r,o-2)}}else{if(t&&Ai.has(a))break;n=r}return!a&&!this.atEnd?this.setNext("plain-scalar"):(yield Ci,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let r=this.buffer.slice(this.pos,t);return r?(yield r,this.pos+=r.length,r.length):(n&&(yield""),0)}*pushIndicators(){switch(this.charAt(0)){case"!":return(yield*this.pushTag())+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"&":return(yield*this.pushUntil(Ns))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"-":case"?":case":":{let t=this.flowLevel>0,n=this.charAt(1);if(vt(n)||t&&Ai.has(n))return t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,(yield*this.pushCount(1))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators())}}return 0}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!vt(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(Qv.has(n))n=this.buffer[++t];else if(n==="%"&&$p.has(this.buffer[t+1])&&$p.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,r;do r=this.buffer[++n];while(r===" "||t&&r==="	");let a=n-this.pos;return a>0&&(yield this.buffer.substr(this.pos,a),this.pos=n),a}*pushUntil(t){let n=this.pos,r=this.buffer[n];for(;!t(r);)r=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var wn=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,r=this.lineStarts.length;for(;n<r;){let i=n+r>>1;this.lineStarts[i]<t?n=i+1:r=i}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let a=this.lineStarts[n-1];return{line:n,col:t-a+1}}}};function xn(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function Mp(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function Lp(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function zi(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function ir(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function Tp(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!xn(t.start,"explicit-key-ind")&&!xn(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,Lp(t.value)?t.value.end?Array.prototype.push.apply(t.value.end,t.sep):t.value.end=t.sep:Array.prototype.push.apply(t.start,t.sep),delete t.sep)}var sa=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new oa,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let r of this.lexer.lex(t,n))yield*this.next(r);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=Ep(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let r=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:r,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&(!t||t.type!=="doc-end")){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let r=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in r?r.indent:0:n.type==="flow-collection"&&r.type==="document"&&(n.indent=0),n.type==="flow-collection"&&Tp(n),r.type){case"document":r.value=n;break;case"block-scalar":r.props.push(n);break;case"block-map":{let a=r.items[r.items.length-1];if(a.value){r.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(a.sep)a.value=n;else{Object.assign(a,{key:n,sep:[]}),this.onKeyLine=!a.explicitKey;return}break}case"block-seq":{let a=r.items[r.items.length-1];a.value?r.items.push({start:[],value:n}):a.value=n;break}case"flow-collection":{let a=r.items[r.items.length-1];!a||a.value?r.items.push({start:[],key:n,sep:[]}):a.sep?a.value=n:Object.assign(a,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((r.type==="document"||r.type==="block-map"||r.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let a=n.items[n.items.length-1];a&&!a.sep&&!a.value&&a.start.length>0&&Mp(a.start)===-1&&(n.indent===0||a.start.every(i=>i.type!=="comment"||i.indent<n.indent))&&(r.type==="document"?r.end=a.start:r.items.push({start:a.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{Mp(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=zi(this.peek(2)),r=ir(n),a;t.end?(a=t.end,a.push(this.sourceToken),delete t.end):a=[this.sourceToken];let i={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:r,key:t,sep:a}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let r="end"in n.value?n.value.end:void 0;(Array.isArray(r)?r[r.length-1]:void 0)?.type==="comment"?r?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let a=t.items[t.items.length-2]?.value?.end;if(Array.isArray(a)){Array.prototype.push.apply(a,n.start),a.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let r=!this.onKeyLine&&this.indent===t.indent,a=r&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",i=[];if(a&&n.sep&&!n.value){let o=[];for(let s=0;s<n.sep.length;++s){let l=n.sep[s];switch(l.type){case"newline":o.push(s);break;case"space":break;case"comment":l.indent>t.indent&&(o.length=0);break;default:o.length=0}}o.length>=2&&(i=n.sep.splice(o[1]))}switch(this.type){case"anchor":case"tag":a||n.value?(i.push(this.sourceToken),t.items.push({start:i}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):a||n.value?(i.push(this.sourceToken),t.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(xn(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Lp(n.key)&&!xn(n.sep,"newline")){let o=ir(n.start),s=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:s,sep:l}]})}else i.length>0?n.sep=n.sep.concat(i,this.sourceToken):n.sep.push(this.sourceToken);else if(xn(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let o=ir(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||a?t.items.push({start:i,key:null,sep:[this.sourceToken]}):xn(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let o=this.flowScalar(this.type);a||n.value?(t.items.push({start:i,key:o,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(o):(Object.assign(n,{key:o,sep:[]}),this.onKeyLine=!0);return}default:{let o=this.startBlockValue(t);if(o){r&&o.type!=="block-seq"&&t.items.push({start:i}),this.stack.push(o);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let r="end"in n.value?n.value.end:void 0;(Array.isArray(r)?r[r.length-1]:void 0)?.type==="comment"?r?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let a=t.items[t.items.length-2]?.value?.end;if(Array.isArray(a)){Array.prototype.push.apply(a,n.start),a.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||xn(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let r=this.startBlockValue(t);if(r){this.stack.push(r);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let r;do yield*this.pop(),r=this.peek(1);while(r&&r.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let a=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:a,sep:[]}):n.sep?this.stack.push(a):Object.assign(n,{key:a,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let r=this.startBlockValue(t);r?this.stack.push(r):(yield*this.pop(),yield*this.step())}else{let r=this.peek(2);if(r.type==="block-map"&&(this.type==="map-value-ind"&&r.indent===t.indent||this.type==="newline"&&!r.items[r.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&r.type!=="flow-collection"){let a=zi(r),i=ir(a);Tp(t);let o=t.end.splice(1,t.end.length);o.push(this.sourceToken);let s={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:i,key:t,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=s}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=zi(t),r=ir(n);return r.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=zi(t),r=ir(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(r=>r.type==="newline"||r.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function tb(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new wn||null,prettyErrors:t}}function Ps(e,t={}){let{lineCounter:n,prettyErrors:r}=tb(t),a=new sa(n?.addNewLine),i=new ia(t),o=Array.from(i.compose(a.parse(e)));if(r&&n)for(let s of o)s.errors.forEach(ks(e,n)),s.warnings.forEach(ks(e,n));return o.length>0?o:Object.assign([],{empty:!0},i.streamInfo())}var Oi=e=>Array.isArray(e)?e.join(""):e??"";function Hi(e,t){let n=Math.max(2,...(e.match(/`{3,}/g)??[]).map(a=>a.length)),r="`".repeat(n+1);return`${r}${t}
${e.replace(/\n$/,"")}
${r}`}function rb(e){if(e.ename)return Hi(`${e.ename}: ${e.evalue??""}`,"text");for(let n of["image/png","image/jpeg"]){let r=Oi(e.data?.[n]).replace(/\s/g,"");if(r)return`![Output](data:${n};base64,${r})`}if(e.data?.["text/markdown"])return Oi(e.data["text/markdown"]);let t=Oi(e.text??e.data?.["text/plain"]);return t.trim()?Hi(t.length>2e4?t.slice(0,2e4)+`
\u2026`:t,"text"):""}function Cp(e){let t=JSON.parse(e);if(!Array.isArray(t.cells))throw new Error("it has no cells");let n=t.metadata?.language_info?.name??t.metadata?.kernelspec?.language??"python";return t.cells.flatMap(r=>{let a=Oi(r.source);return r.cell_type!=="code"?[r.cell_type==="raw"?Hi(a,"text"):a]:[a.trim()?Hi(a,n):"",...(r.outputs??[]).map(rb)]}).filter(Boolean).join(`

`)}var ab=4e6;function Ap(e,t){let n=e.split(`
`),r=t.split(`
`),a=0;for(;a<n.length&&a<r.length&&n[a]===r[a];)a++;let i=0;for(;i<n.length-a&&i<r.length-a&&n[n.length-1-i]===r[r.length-1-i];)i++;let o=n.slice(a,n.length-i),s=r.slice(a,r.length-i),l=[];for(let f=0;f<a;f++)l.push({kind:"same",text:n[f]});let d=0,p=0,c=(f,v)=>l.push({kind:f,text:v});if(o.length*s.length>ab){for(;d<o.length;d++)c("gone",o[d]);for(;p<s.length;p++)c("new",s[p])}else{let f=s.length+1,v=new Uint32Array((o.length+1)*f);for(let x=o.length-1;x>=0;x--)for(let b=s.length-1;b>=0;b--)v[x*f+b]=o[x]===s[b]?v[(x+1)*f+b+1]+1:Math.max(v[(x+1)*f+b],v[x*f+b+1]);for(;d<o.length&&p<s.length;)o[d]===s[p]?(c("same",s[p]),d++,p++):v[(d+1)*f+p]>=v[d*f+p+1]?(c("gone",o[d]),d++):(c("new",s[p]),p++);for(;d<o.length;d++)c("gone",o[d]);for(;p<s.length;p++)c("new",s[p])}for(let f=0;f<i;f++)l.push({kind:"same",text:n[n.length-i+f]});return l}var ib=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/,ob=/^@@ (?![-+]\d)(.+?) @@ ?(.*)$/,la=/\[-([\s\S]*?)-\]|\{\+([\s\S]*?)\+\}/g,sb=/^(?:Users|home|private|tmp|var|etc|opt|usr|Volumes|Library)\//;function bt(e){let t=e.replace(/\t.*$/,"").trim();return t.startsWith('"')&&t.endsWith('"')&&(t=lb(t.slice(1,-1))),t==="/dev/null"?"":(/^[abciwo]\//.test(t)&&(t=t.slice(2)),sb.test(t)?"/"+t:t)}function lb(e){let t=[],n=new TextEncoder;for(let r=0;r<e.length;r++){if(e[r]!=="\\"){t.push(...n.encode(e[r]));continue}let a=/^[0-3][0-7]{2}/.exec(e.slice(r+1));if(a){t.push(parseInt(a[0],8)),r+=3;continue}r++,t.push(...n.encode({n:`
`,t:"	"}[e[r]]??e[r]??""))}return new TextDecoder().decode(new Uint8Array(t))}function db(e){let t=/^("(?:\\.|[^"\\])*"|\S+) ("(?:\\.|[^"\\])*"|\S+)$/.exec(e);if(t)return[bt(t[1]),bt(t[2])];for(let r=e.indexOf(" ");r>0;r=e.indexOf(" ",r+1)){let a=bt(e.slice(0,r)),i=bt(e.slice(r+1));if(a===i)return[a,i]}let n=e.indexOf(" b/");return n>0?[bt(e.slice(0,n)),bt(e.slice(n+1))]:[bt(e),bt(e)]}function Ni(e){let t=e.replace(/\r\n/g,`
`).split(`
`);t[t.length-1]===""&&t.pop();let n=[],r=[],a=null,i=[],o=(s,l)=>(a={from:s,to:l,state:"changed",hunks:[],plus:0,minus:0,notes:[],lead:i.join(`
`).trim()},i=[],n.push(a),a);for(let s=0;s<t.length;s++){let l=t[s],d=/^diff --git (.+)$/.exec(l);if(d){o(...db(d[1]));continue}if(l.startsWith("--- ")&&t[s+1]?.startsWith("+++ ")){let f=bt(l.slice(4)),v=bt(t[s+1].slice(4)),x=a&&!a.hunks.length?a:o(f,v);f?v||(x.state="deleted"):x.state="added",x.from=f||v,x.to=v||f,s++;continue}let p=ib.exec(l);if(p&&a){s=pb(t,s)?hb(t,s,p,a):fb(t,s,p,a,r);continue}let c=a&&ob.exec(l);if(c){s=mb(t,s,c,a);continue}a&&!a.hunks.length&&cb(l,a)||i.push(l)}return{files:n,problems:r}}function cb(e,t){let n;if(/^(index [0-9a-f]+\.\.|old mode |GIT binary patch|=+$)/.test(e))return e.startsWith("GIT binary")&&t.notes.push("Binary file"),!0;if(e.startsWith("new file"))t.state="added";else if(e.startsWith("deleted file"))t.state="deleted";else if(n=/^new mode (\d+)/.exec(e))t.notes.push(n[1].endsWith("755")?"Made executable":`Mode ${n[1].slice(-3)}`);else if(n=/^(rename|copy) (from|to) (.+)$/.exec(e))t.state=n[1]==="rename"?"renamed":"copied",t[n[2]]=bt(n[3]);else if(n=/^(?:dis)?similarity index (\d+)%/.exec(e))e[0]==="s"&&n[1]!=="100"&&t.notes.push(`${n[1]}% the same`);else if(/^Binary files .* differ$/.test(e))t.notes.push("Binary file");else return!1;return!0}function fb(e,t,n,r,a){let i=Number(n[1]),o=Number(n[3]),s=Number(n[2]??1),l=Number(n[4]??1),d=i+s,p=o+l,c={head:n[0].slice(0,n[0].indexOf("@@",2)+2),context:n[5],lines:[]};r.hunks.push(c);let f=t+1;for(;f<e.length&&(i<d||o<p||e[f].startsWith("\\"));f++){let v=e[f][0]??" ",x=e[f].slice(1);if(v===" ")c.lines.push({kind:"same",text:x,a:i++,b:o++});else if(v==="-")c.lines.push({kind:"gone",text:x,a:i++}),r.minus++;else if(v==="+")c.lines.push({kind:"new",text:x,b:o++}),r.plus++;else if(v==="\\"){let b=c.lines[c.lines.length-1];b&&(b.noEol=!0)}else break}if(i!==d||o!==p){let v=`${i-Number(n[1])} old and ${o-Number(n[3])} new`;a.push({line:t+1,message:`This hunk promises ${s} old and ${l} new lines but holds ${v}`})}return f-1}var Ds=(e,t)=>/^(@@ |diff --git )/.test(e[t])||e[t].startsWith("--- ")&&!!e[t+1]?.startsWith("+++ ");function pb(e,t){let n=!1,r=!1;for(let a=t+1;a<e.length&&!Ds(e,a);a++)if(/^[^ +\-\\]/.test(e[a])&&(n=!0),e[a].search(la)>=0&&(r=!0),n&&r)return!0;return!1}function hb(e,t,n,r){let a=Number(n[1]),i=Number(n[3]),o=t+1,s=[],l=[],d=()=>{s.push(...l),l=[]};for(;o<e.length&&!Ds(e,o);o++){let p=e[o];if(p.search(la)<0){d(),s.push({kind:"same",text:p,a:a++,b:i++});continue}let c=p.replace(la,(x,b)=>b??""),f=p.replace(la,(x,b,h)=>h??""),v=p.replace(la,"").trim();(v||/\[-/.test(p))&&(s.push({kind:"gone",text:c,a:a++}),r.minus++),(v||/\{\+/.test(p))&&(l.push({kind:"new",text:f,b:i++}),r.plus++)}return d(),r.hunks.push({head:n[0].slice(0,n[0].indexOf("@@",2)+2),context:n[5],lines:s}),o-1}function mb(e,t,n,r){let a={head:"",context:n[1],lines:[]},i=t+1;for(;i<e.length&&!Ds(e,i)&&/^([ +\-\\]|$)/.test(e[i]);i++){let o={"+":"new","-":"gone"}[e[i][0]]??"same";e[i][0]!=="\\"&&(o==="new"?r.plus++:o==="gone"&&r.minus++,a.lines.push({kind:o,text:e[i].slice(1)}))}return r.hunks.push(a),i-1}function qs(e){let t=[];for(let n=0;n<e.length;){if(e[n].kind==="same"){t.push({old:e[n],new:e[n]}),n++;continue}let r=[],a=[];for(;n<e.length&&e[n].kind!=="same";)(e[n].kind==="gone"?r:a).push(e[n]),n++;for(let i=0;i<Math.max(r.length,a.length);i++)t.push({old:r[i],new:a[i]})}return t}var zp=4e3;function Op(e,t){if(!e.trim()||!t.trim()||e.length>zp||t.length>zp)return null;let n=f=>f.match(/[\p{L}\p{N}_]+|\s+|[^\p{L}\p{N}_\s]/gu)??[],r=Ap(n(e).join(`
`),n(t).join(`
`)),a=[],i=[],o=0,s=0,l=0,d=(f,v,x,b)=>{let h=f[f.length-1];h&&!/[\p{L}\p{N}]/u.test(v.slice(h[1],x))?h[1]=b:f.push([x,b])};for(let f of r){let v=f.text.length;f.kind==="same"?(f.text.trim()&&(l+=v),o+=v,s+=v):f.kind==="gone"?(d(a,e,o,o+v),o+=v):(d(i,t,s,s+v),s+=v)}let p=(f,v)=>v.map(([x,b])=>[x+(/^\s*/.exec(f.slice(x,b))?.[0].length??0),b-(/\s*$/.exec(f.slice(x,b))?.[0].length??0)]).filter(([x,b])=>b>x),c=f=>f.replace(/\s/g,"").length;return l/Math.max(1,Math.min(c(e),c(t)))<.3?null:{a:p(e,a),b:p(t,i)}}function Hp(e,t,n){if(!t.length)return e;let r="",a=0,i=0,o=!1,s=`<span class="${n}">`;for(let l of e.match(/<[^>]*>|&(?:#\d+|#x[\da-f]+|\w+);|[\s\S]/giu)??[]){if(l[0]==="<"){r+=o?`</span>${l}${s}`:l;continue}o&&a>=t[i][1]&&(r+="</span>",o=!1,i++),!o&&i<t.length&&a>=t[i][0]&&a<t[i][1]&&(r+=s,o=!0),r+=l,a+=l[0]==="&"&&l.length>1?1:l.length}return(o?r+"</span>":r).split(`${s}</span>`).join("")}function Is(e){window.open(e,"_blank","noopener")}function js(){history.pushState(history.state,"")}function Np(){history.back()}var Pp=e=>window.addEventListener("popstate",e);function Dp(){location.reload()}var vb=Yt("bfb-diff-layout",["one","two"],"one"),bb=800,qp={added:"New",deleted:"Deleted",renamed:"Renamed",copied:"Copied"},Rs=new Map,Ip=0,da=e=>e.slice(e.lastIndexOf("/")+1),wb=e=>{let t=da(e).toLowerCase();return t.includes(".")?t.split(".").pop():t},Fs=e=>`<span class="fe-df-n" title="${e.plus} added, ${e.minus} removed">${e.plus?`<b data-k="new">+${e.plus}</b>`:""}${e.minus?`<b data-k="gone">\u2212${e.minus}</b>`:""}</span>`;function Rp(e){let t=e.plus+e.minus;if(!t)return"";let n=e.plus?Math.max(1,Math.min(e.minus?4:5,Math.round(e.plus/t*5))):0;return`<span class="fe-df-sq" aria-hidden="true">${Array.from({length:5},(r,a)=>`<i data-k="${a<n?"new":"gone"}"></i>`).join("")}</span>`}function xb(e){let t=a=>{let i=a.slice(0,a.lastIndexOf("/")+1);return i&&`<span class="fe-df-dir">${y(i)}</span>`},n=e.from!==e.to&&e.from&&e.to,r=n?`<span class="fe-df-from">${y(da(e.from)===da(e.to)?e.from:da(e.from))}</span><span class="fe-df-arrow" aria-label="to">\u2192</span>`:"";return`<span class="fe-df-name" title="${y(n?`${e.from} \u2192 ${e.to}`:e.to)}">${r}<b>${y(da(e.to))}</b>${t(e.to)}</span>`}function yb(e,t){let n=new Map;for(let r of["gone","new"]){let a=e.lines.filter(o=>o.kind===r||o.kind==="same"),i=Hr(Fn(a.map(o=>o.text).join(`
`),t));a.forEach((o,s)=>n.set(o,i[s]??y(o.text)))}for(let r of qs(e.lines)){if(!r.old||!r.new||r.old===r.new)continue;let a=Op(r.old.text,r.new.text);if(!a)continue;let i=(o,s)=>n.set(o,Hp(n.get(o),s,"fe-df-w"));i(r.old,a.a),i(r.new,a.b)}return n}var _s=e=>`<span class="fe-df-ln"${e===void 0?"":` data-n="${e}"`}></span>`,jp=(e,t)=>`<span class="fe-df-t">${t||" "}${e.noEol?'<i class="fe-df-eol" title="No line break at the end">no newline</i>':""}</span>`;function kb(e,t,n){let r=yb(e,t),a=`<div class="fe-df-h">${e.head?`<span>${y(e.head)}</span>`:""}${e.context?`<span class="fe-df-ctx">${y(e.context)}</span>`:""}</div>`;if(n==="one")return a+e.lines.map(o=>`<div class="fe-df-l" data-k="${o.kind}">${_s(o.a)}${_s(o.b)}${jp(o,r.get(o))}</div>`).join("");let i=(o,s)=>o?`<div class="fe-df-c" data-side="${s}" data-k="${o.kind}">${_s(s==="old"?o.a:o.b)}${jp(o,r.get(o))}</div>`:`<div class="fe-df-c none" data-side="${s}"></div>`;return a+qs(e.lines).map(o=>`<div class="fe-df-2">${i(o.old,"old")}${i(o.new,"new")}</div>`).join("")}function Sb(e,t){let n=[...e.notes,...!e.hunks.length&&!e.notes.length?[e.state==="renamed"?"Moved, nothing else changed":"No lines changed"]:[]],r=wb(e.to);return(n.length?`<div class="notice fe-df-note">${n.map(y).join(" \xB7 ")}</div>`:"")+e.hunks.map(a=>kb(a,r,t)).join("")}function Eb(e,t,n){let r=e.plus+e.minus>bb,a=(i,o,s)=>`<button type="button" class="btn" data-icon data-size="sm" data-a="${i}" title="${s}" aria-label="${s}">${o}</button>`;return`${e.lead?`<details class="fe-df-lead"${t?"":" open"}><summary>${y(e.lead.split(`
`).find(i=>/^Subject:/.test(i))?.slice(9)??e.lead.split(`
`)[0])}</summary><pre>${y(e.lead)}</pre></details>`:""}
  <details class="fe-df-f card" data-i="${t}"${r?"":" open"}>
    <summary><span class="fe-df-fold">${A.chevronDown}</span>${qp[e.state]?`<span class="badge" data-state="${e.state}">${qp[e.state]}</span>`:""}${xb(e)}${Fs(e)}${Rp(e)}<span class="fe-df-acts">${a("copy",A.copy,"Copy the path")}${e.state==="deleted"?"":a("open",A.external,"Open the file")}</span></summary>
    <div class="fe-df-b">${r?"":Sb(e,n)}</div>
  </details>`}function _p(e,t){let n=e.length>Re.codeChars,{files:r}=Ni(n?e.slice(0,e.lastIndexOf(`
`,Re.codeChars)):e);if(!r.length)return Ze(e,"diff");let a=String(++Ip),i=vb.get();Rs.set(a,{files:r,href:t});for(let l of Rs.keys())Number(l)<Ip-8&&!document.querySelector(`.fe-df[data-diff="${l}"]`)&&Rs.delete(l);let o=r.reduce((l,d)=>({plus:l.plus+d.plus,minus:l.minus+d.minus}),{plus:0,minus:0}),s=r.length<2?"":`<details class="fe-df-list"${r.length<=12?" open":""}><summary>Files</summary>${r.map((l,d)=>`<button type="button" class="row" data-go="${d}" title="${y(l.to)}"><span class="fe-df-st" data-state="${l.state}" aria-hidden="true"></span><span class="fe-df-path">${y(l.to)}</span>${Fs(l)}${Rp(l)}</button>`).join("")}</details>`;return`${n?`<div class="notice fe-ql-note">Showing first ${Re.codeChars.toLocaleString()} characters. Open the raw file for the rest.</div>`:""}<div class="fe-df" data-diff="${a}" data-layout="${i}">
    <div class="fe-df-bar"><span class="fe-df-sum"><b>${r.length}</b> file${r.length===1?"":"s"}</span>${Fs(o)}<span class="fe-df-sp"></span>
      ${r.length>1?`<button type="button" class="btn" data-size="sm" data-a="fold" title="Fold or open every file">${A.list}<span>Fold all</span></button>`:""}
      ${Ft(`fe-df-layout-${a}`,[{value:"one",label:"Unified",hint:"Old and new in one column"},{value:"two",label:"Split",hint:"Old beside new"}],"How the changes are laid out")}</div>
    ${s}${r.map((l,d)=>Eb(l,d,i)).join("")}
  </div>`}function ca(e,t){let n=1,r=-1;for(let a=e.indexOf(`
`);a!==-1&&a<t;a=e.indexOf(`
`,a+1))n++,r=a;return{line:n,col:t-r}}function $b(e){let t=0,n=()=>{for(;t<e.length&&` 	
\r`.includes(e[t]);)t++},r=()=>{throw t},a=()=>{n();let o=e[t];if(o==="{"){if(t++,n(),e[t]==="}"){t++;return}for(;;){if(n(),e[t]!=='"'&&r(),i(),n(),e[t]!==":"&&r(),t++,a(),n(),e[t]===","){t++;continue}if(e[t]==="}"){t++;return}r()}}if(o==="["){if(t++,n(),e[t]==="]"){t++;return}for(;;){if(a(),n(),e[t]===","){t++;continue}if(e[t]==="]"){t++;return}r()}}if(o==='"')return i();let s=/^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(e.slice(t,t+64));s||r(),t+=s[0].length},i=()=>{for(t++;t<e.length&&e[t]!=='"';)e[t]==="\\"?t++:e[t]===`
`&&r(),t++;e[t]!=='"'&&r(),t++};try{return a(),n(),t<e.length&&r(),-1}catch(o){return typeof o=="number"?Math.min(o,e.length):0}}function Mb(e){let t=$b(e);return t<0?{line:1}:ca(e,t)}function Tb(e){return e.replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,(t,n)=>n??t.replace(/[^\n]/g," ")).replace(/,(\s*[}\]])/g," $1")}function Fp(e){if(!e.trim())return[];try{return JSON.parse(e),[]}catch(t){let n=Mb(e);try{return JSON.parse(Tb(e)),[{...n,severity:"warn",message:"Comments or trailing commas: fine for tsconfig and editor settings, not for strict JSON"}]}catch{}let r=t.message.replace(/^JSON\.parse: /,"").replace(/,? ?(?:in JSON )?at position \d+.*$/,"").replace(/, "[\s\S]*" is not valid JSON$/,"");return[{...n,severity:"error",message:r}]}}function Lb(e){let t=[];return e.split(`
`).forEach((n,r)=>{if(n.trim())try{JSON.parse(n)}catch(a){t.push({line:r+1,severity:"error",message:`Not JSON: ${Ar(a)}`})}}),t}function Kp(e){let t=new wn,n=Ps(e,{lineCounter:t,prettyErrors:!1,uniqueKeys:!0,logLevel:"silent"});return{docs:Array.isArray(n)?n:[],lineCounter:t}}function Wp(e,t=0){if(!e.trim())return[];let{docs:n,lineCounter:r}=Kp(e),a=[];for(let o of n)for(let[s,l]of[[o.errors,"error"],[o.warnings,"warn"]])for(let d of s){let p=r.linePos(d.pos[0]);a.push({line:p.line+t,col:p.col,severity:l,message:d.message.split(`
`)[0]})}let i=/^\t+/m.exec(e);return i&&!a.some(o=>o.message.includes("Tab"))&&a.push({...ca(e,i.index),severity:"error",message:"YAML cannot indent with tabs"}),a}function Cb(e){let{docs:t}=Kp(e),n=t.map(r=>{try{return r.toJS({maxAliasCount:100})}catch{return}});return n.some(r=>r!==void 0)?n.map(r=>Ac(r??null)).join('<hr class="fe-yaml-sep">'):Ze(e,"yaml")}function Ab(e){let t=[],n=e.split(`
`),r=0;if(n[0]?.trim()==="---"){let o=n.findIndex((s,l)=>l>0&&/^(---|\.\.\.)\s*$/.test(s));o===-1?t.push({line:1,severity:"error",message:"The front matter opened here is never closed with ---"}):(t.push(...Wp(n.slice(1,o).join(`
`),1).map(s=>({...s,severity:"warn"}))),r=o+1)}let a=null,i=0;for(let o=r;o<n.length;o++){let s=n[o],l=/^\s{0,3}(`{3,}|~{3,})/.exec(s);if(l){a?l[1][0]===a.mark[0]&&l[1].length>=a.mark.length&&!s.slice(l[0].length).trim()&&(a=null):a={mark:l[1],line:o+1};continue}if(a)continue;let d=/^(#{1,6})\s/.exec(s);if(d){let p=d[1].length;i&&p>i+1&&t.push({line:o+1,severity:"warn",message:`Heading jumps from level ${i} to ${p}`}),i=p}}return a&&t.push({line:a.line,severity:"warn",message:"This code block is never closed, so the rest of the file reads as code"}),t}var zb=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Bp=new Set(["p","li","td","th","tr","thead","tbody","tfoot","option","optgroup","dt","dd","html","head","body","colgroup","caption","rt","rp"]);function Ob(e){let t=[],n=[],r=/<!--[\s\S]*?(?:-->|$)|<(script|style|textarea|title)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)|<(\/?)([a-zA-Z][\w:-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*?(\/?)>/g;for(let a=r.exec(e);a;a=r.exec(e)){if(a[0].startsWith("<!--")){a[0].endsWith("-->")||t.push({...ca(e,a.index),severity:"error",message:"This comment is never closed"});continue}if(a[1]){new RegExp(`</${a[1]}\\s*>$`,"i").test(a[0])||t.push({...ca(e,a.index),severity:"error",message:`<${a[1].toLowerCase()}> is never closed`});continue}let i=a[3].toLowerCase();if(zb.has(i)||a[4]==="/")continue;let o=ca(e,a.index);if(!a[2]){n.push({name:i,line:o.line});continue}let s=n.map(l=>l.name).lastIndexOf(i);if(s===-1){t.push({...o,severity:"error",message:`</${i}> closes nothing that is open`});continue}for(let l of n.splice(s).slice(1))Bp.has(l.name)||t.push({line:l.line,severity:"warn",message:`<${l.name}> is closed implicitly by </${i}> on line ${o.line}`})}for(let a of n)Bp.has(a.name)||t.push({line:a.line,severity:"warn",message:`<${a.name}> is never closed`});return t}function Hb(e,t){let n=`<base href="${y(t)}">`,r=/<head[^>]*>/i.test(e)?e.replace(/<head([^>]*)>/i,`<head$1>${n}`):n+e;return`<iframe class="fe-html-frame" sandbox="allow-same-origin" title="Rendered page" srcdoc="${y(r)}"></iframe>`}var yn=(e,t)=>(n,r)=>{try{return e(n,r)}catch(a){return`<div class="notice fe-ql-note">Could not render this file (${y(Ar(a))}), so here is its text.</div>${Ze(n,t)}`}},Nb=[{id:"markdown",label:"Markdown",exts:[...br],rich:yn((e,t)=>$t(e,t),"md"),check:Ab},{id:"json",label:"JSON",exts:["json","jsonc","json5"],rich:yn(e=>{try{return JSON.parse(e),Fo(e)}catch{return Ze(e,"jsonc")}},"json"),check:Fp},{id:"jsonl",label:"JSON Lines",exts:["jsonl","ndjson"],rich:yn(e=>zc(e),"json"),check:Lb},{id:"yaml",label:"YAML",exts:["yaml","yml"],rich:yn(e=>Cb(e),"yaml"),check:e=>Wp(e)},{id:"html",label:"HTML",exts:["html","htm","xhtml"],rich:yn(Hb,"html"),check:Ob},{id:"notebook",label:"Notebook",exts:["ipynb"],rich:yn((e,t)=>$t(Cp(e),t),"json"),check:Fp},{id:"diff",label:"Diff",exts:["diff","patch"],rich:yn(_p,"diff"),check:e=>Ni(e).problems.map(t=>({...t,severity:"warn"}))}];function Pi(e,t,n,r){let a=Rn(e);if(a)return a;if(Or.has(t)){let o=Fa(e,t);return o?Jt(o.head,o.rows,o.num):Rn("")}let i=Bs(t);return i?.id==="html"&&r==="page"?Ze(e,t):i?.id==="json"&&r==="preview"?t==="json"?Fo(e):Ze(e,t):i?i.rich(e,n):Ze(e,t)}function Bs(e){let t=e.toLowerCase();return Nb.find(n=>n.exts.includes(t))??null}var Pb=[[/^docx|^docm/,"A zip of XML. The text is word/document.xml, pictures are in word/media."],[/^xlsx|^xlsm/,"A zip of XML. Each sheet is in xl/worksheets, shared text in xl/sharedStrings.xml."],[/^pptx/,"A zip of XML. Each slide is in ppt/slides, pictures in ppt/media."],[/^od[tsp]/,"A zip of XML. The text is content.xml."],[/^apk|^aab/,"A zip. classes.dex is the code, res the layouts and pictures, AndroidManifest.xml the permissions."],[/^ipa/,"A zip. The app is the folder in Payload."],[/^jar|^war/,"A zip of compiled Java classes. META-INF/MANIFEST.MF names the one that starts."],[/^crx|^xpi|^vsix/,"A zip. manifest.json or package.json says what it adds."],[/^epub/,"A zip of web pages. The .opf file lists them in order."],[/^whl/,"A zip of Python files. METADATA names what it needs."],[/^pkg|^xar/,"A macOS installer. Distribution says what it asks, each .pkg folder holds a Payload."],[/^deb/,"An ar file. control.tar is about the package, data.tar is what it installs."]],Db=[/^word\/document\.xml$/,/^xl\/workbook\.xml$/,/^ppt\/presentation\.xml$/,/^content\.xml$/,/^AndroidManifest\.xml$/,/^META-INF\/MANIFEST\.MF$/,/^Distribution$/,/^(package|manifest)\.json$/,/\.opf$/,/^[^/]*\/?readme(\.\w+)?$/i],Di=2e3,qb=300,Ib=64,Up=e=>/\.([^./]+)$/.exec(e)?.[1].toLowerCase()??"",Ks=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0));function jb(e){if(e.length>15e5||(e.match(/\n/g)?.length??0)>e.length/400)return e;let t=0;return e.replace(/>\s*</g,`>
<`).split(`
`).map(n=>{/^<\//.test(n)&&(t=Math.max(0,t-1));let r="  ".repeat(t)+n;return/^<[^!?/]/.test(n)&&!/\/>$/.test(n)&&!/<\/[^<>]+>$/.test(n)&&t++,r}).join(`
`)}function Rb(e,t=6){let n=new Set;for(let r of[1,2])for(let a=0;a<r;a++){let i="";for(let o=a;o<=e.length;o+=r){let s=e[o];if(s>=32&&s<127&&(r===1||e[o+1]===0)){i+=String.fromCharCode(s);continue}if(i.length>=t&&n.add(i),i="",n.size>=qb)return[...n]}}return[...n]}function _b(e,t=Ib){let n=[];for(let r=0;r<e.length&&n.length<t;r+=16){let a=[...e.subarray(r,r+16)];n.push(`${r.toString(16).padStart(6,"0")}  ${a.map(i=>i.toString(16).padStart(2,"0")).join(" ").padEnd(47)}  ${a.map(i=>i>=32&&i<127?String.fromCharCode(i):"\xB7").join("")}`)}return n.join(`
`)}function Ws(e){let t=Rb(e);return`<div class="fe-hex">${t.length?`<div class="sect" data-level="group">Text inside</div><pre class="fe-hex-s">${y(t.join(`
`))}</pre>`:""}<div class="sect" data-level="group">First bytes</div><pre class="fe-hex-b">${y(_b(e))}</pre></div>`}function Fb(e){let t={name:"",path:"",kids:new Map,size:0,n:0};for(let n of e){let r=t,a=n.name.split("/");n.dir||(t.size+=n.size,t.n++),a.forEach((i,o)=>{let s=r.kids.get(i);s||r.kids.set(i,s={name:i,path:a.slice(0,o+1).join("/"),kids:new Map,size:0,n:0}),n.dir||(s.size+=n.size,s.n++),r=s}),n.dir||(r.file=n)}return t}async function Us(e,t){e.innerHTML=_e("loading","Reading\u2026");let n=()=>e.isConnected&&e.firstElementChild===r,r=document.createElement("div");r.className="fe-ar";let a,i=e.firstElementChild;try{a=await ke.archive(t)}catch(S){e.firstElementChild===i&&(e.innerHTML=_e("failed",we(S,"Opening it"),{icon:A.file}));return}if(e.firstElementChild!==i)return;let o=Up(t),s=Pb.find(([S])=>S.test(o))?.[1]??"",l=a.entries.filter(S=>!/(^|\/)(\._[^/]*|__MACOSX(\/.*)?)$/.test(S.name)),d=Fb(l);r.innerHTML=`<div class="fe-ar-side">
      <div class="fe-ar-h"><b>${d.n.toLocaleString("en")} file${d.n===1?"":"s"}</b>${d.size?`<span>${ot(d.size)} unpacked</span>`:""}${a.capped?"<span>first 20,000</span>":""}</div>
      ${d.n>12?'<input type="search" class="tb" data-size="sm" data-lead="search" placeholder="Filter" spellcheck="false" autocomplete="off" aria-label="Filter the files inside">':""}
      <div class="fe-ar-list"></div>
      ${s?`<p class="fe-ar-about">${y(s)}</p>`:""}
    </div><div class="fe-ar-main"></div>`,e.replaceChildren(r);let p=r.querySelector(".fe-ar-list"),c=r.querySelector(".fe-ar-main"),f=r.querySelector("input"),v=new Set,x=S=>{for(let $ of S.kids.values())$.kids.size&&(v.add($.path),x($))},b=S=>{let $=[...S.kids.values()];$.length===1&&$[0].kids.size&&(v.add($[0].path),b($[0]))};d.n<=40?x(d):b(d);let h="",u=()=>{let S=(f?.value??"").trim().toLowerCase(),$=[],E=(C,N,z)=>`<button type="button" class="row fe-ar-row${C.path===h?" on":""}" data-file="${y(C.path)}" style="--depth:${N}" title="${y(C.path)}"><span class="fe-ar-chev"></span>${_a(C.path)}<span>${y(z)}</span><em>${C.size?ot(C.size):""}</em></button>`,L=(C,N)=>{for(let z of[...C.kids.values()].sort((Z,D)=>+!Z.kids.size-+!D.kids.size||Z.name.localeCompare(D.name))){if($.length>Di)return;if(z.file){$.push(E(z,N,z.name));continue}let Z=v.has(z.path);$.push(`<button type="button" class="row fe-ar-row" data-dir="${y(z.path)}" aria-expanded="${Z}" style="--depth:${N}" title="${y(z.path)}"><span class="fe-ar-chev">${Et}</span>${yc(z.name)}<span>${y(z.name)}</span><em>${z.n||""}</em></button>`),Z&&L(z,N+1)}};if(S){for(let C of l)if(!C.dir&&C.name.toLowerCase().includes(S)&&$.push(E({name:C.name,path:C.name,kids:new Map,size:C.size,n:1},0,C.name)),$.length>Di)break}else L(d,0);p.innerHTML=$.slice(0,Di).join("")+($.length>Di?'<div class="fe-hint">More, with a filter</div>':"")||_e("filtered","Nothing matches",{inline:!0})};async function m(S){h=S,p.querySelectorAll("[data-file]").forEach(C=>C.classList.toggle("on",C.dataset.file===S));let $=Up(S),E=`<div class="fe-ar-name"><b>${y(S.split("/").pop())}</b><span>${y(S)}</span></div>`;c.innerHTML=E+_e("loading","Reading\u2026");let L;try{let C=await ke.archiveFile(t,S);if(h!==S||!n())return;let N=Ks(C.base64),z=new TextDecoder().decode(N),Z=C.cut?`<div class="notice fe-ql-note">The first ${ot(N.length)} of ${ot(C.size)}</div>`:"";Cr.has($)&&$!=="svg"&&!C.cut?L=`<div class="fe-ar-pic"><img alt="" src="data:image/${$==="jpg"?"jpeg":$==="ico"?"x-icon":$};base64,${C.base64}"></div>`:N.length&&_n(z)?L=Z+Ws(N):L=Z+Pi(/^(xml|rels|opf|plist|xhtml|svg|vml|ncx)$/.test($)||/^\s*<\?xml/.test(z)?jb(z):z,/^(md|html?|xhtml)$/.test($)||/^\s*<\?xml/.test(z)?"xml":$,"","preview")}catch(C){if(h!==S||!n())return;L=_e("failed",we(C,"Reading it"))}c.innerHTML=E+L,c.scrollTop=0}p.addEventListener("click",S=>{let $=S.target.closest(".fe-ar-row");if(!$)return;if($.dataset.file){m($.dataset.file);return}let E=$.dataset.dir;v.delete(E)||v.add(E),u(),p.querySelector(`[data-dir="${CSS.escape(E)}"]`)?.focus({preventScroll:!0})}),Na(p,".fe-ar-row",{wrap:!1}),f?.addEventListener("input",u);let w=Db.map(S=>l.find($=>!$.dir&&S.test($.name))).find(Boolean)??(d.n===1?l.find(S=>!S.dir):void 0);if(w)for(let S=w.name.indexOf("/");S>0;S=w.name.indexOf("/",S+1))v.add(w.name.slice(0,S));u(),w?m(w.name):c.innerHTML=_e("empty","Pick a file")}function Vp(e){let t=e.hasAttribute("data-whole"),n=t||Gp(e);e.toggleAttribute("data-cut",n),n?e.title=t?"Click to fold":"Click to see all of it":e.removeAttribute("title")}function qi(e,t){let n=new WeakMap;e.addEventListener("pointerover",r=>{let a=r.target.closest(".fe-ql-table td");a&&t()&&Vp(a)}),e.addEventListener("click",r=>{let a=r.target.closest(".fe-ql-table :is(th, td)"),i=a&&t();if(!a||!i)return;if(a.matches("td")){Bb(a);return}let o=Number(a.dataset.col),s=n.get(i),l={col:o,dir:s?.col===o&&s.dir==="asc"?"desc":"asc"};n.set(i,l);let d=a.closest("table"),p=d.previousElementSibling;p?.matches(".fe-ql-note")&&p.remove(),d.outerHTML=Jt(i.head,Cc(i.rows,o,l.dir,i.num.has(o)),i.num,l)})}var Gp=e=>e.hasAttribute("data-lines")||e.scrollWidth>e.clientWidth+1;function Bb(e){getSelection()?.toString()||(e.hasAttribute("data-whole")?e.removeAttribute("data-whole"):Gp(e)&&e.setAttribute("data-whole",""),Vp(e))}var Kb=70;function Yp(e,t){let n=/\.([^./]+)$/.exec(t)?.[1].toLowerCase()??"";xo.has(n)?Wb(e,t,wo.has(n)):Us(e,t)}function Wb(e,t,n){let r=document.createElement("div");r.className="fe-of",r.innerHTML='<div class="fe-of-bar"><div class="fe-of-sheets"></div><span class="fe-of-n"></span><div class="fe-of-how"></div></div><div class="fe-of-main fe-fv"></div>',e.replaceChildren(r);let a=h=>r.querySelector(h),i=a(".fe-of-main"),o=a(".fe-of-bar"),s=a(".fe-of-sheets"),l=a(".fe-of-n"),d=a(".fe-of-how"),p=0,c=null;qi(i,()=>c);let f=h=>{let[u=[],...m]=h.rows??[];c={head:u,rows:m,num:_o(h.rows??[])},i.innerHTML=u.length||m.length?Jt(u,m,c.num):_e("empty","An empty sheet",{icon:A.file});let w=m.length.toLocaleString("en");l.textContent=h.cut?`First ${w}${h.total?` of ${(h.total-1).toLocaleString("en")}`:""} rows`:`${w} row${m.length===1?"":"s"}`},v=h=>{i.innerHTML='<iframe class="fe-ql-html" sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox" title="The document"></iframe>';let u=i.querySelector("iframe").contentDocument;u.open(),u.write(h.html??""),u.close(),l.textContent=""},x=h=>{let u=h.kind==="table"&&h.names.length>1?h.names:[],m=u.map((S,$)=>({value:String($),label:S||`Sheet ${$+1}`}));if(s.innerHTML=u.length?u.join("").length+u.length*4>Kb?Vn("",m,"Sheet"):Ft("",m,"Sheet"):"",!u.length)return;Lt(s);let w=s.firstElementChild;w.value=String(h.at),w.addEventListener("change",()=>void b(Number(w.value)))};async function b(h){let u=++p;h||(i.innerHTML=_e("loading","Reading\u2026"));try{let m=await ke.office(t,h);if(u!==p||!r.isConnected)return;s.firstElementChild||x(m),m.kind==="table"?f(m):v(m),i.scrollTop=i.scrollLeft=0}catch(m){if(u!==p||!r.isConnected)return;i.innerHTML=_e("failed",we(m,"Opening it"),{icon:A.file}),l.textContent=""}o.hidden=!n&&!s.firstElementChild&&!l.textContent}if(n){d.innerHTML=Ft("",[{value:"read",icon:A.eye,hint:"Show it to read"},{value:"parts",icon:A.fmtCode,hint:"Show the files it is packed from"}],"View"),Lt(d);let h=d.firstElementChild;h.value="read",h.addEventListener("change",()=>{let u=h.value==="parts";d.querySelector(":focus-visible")||document.activeElement?.blur(),s.replaceChildren(),l.textContent="",c=null,u?(p++,Us(i,t)):b(0)})}b(0)}var Vs="bfb-frame-key";window!==top&&parent===top&&window.addEventListener("keydown",e=>{let t=e.target;if(e.key!=="Escape"&&t?.closest?.("a[href], button, input, select, textarea, summary, video, audio, [contenteditable]"))return;let{key:n,code:r,shiftKey:a,altKey:i,metaKey:o,ctrlKey:s}=e;setTimeout(()=>{e.defaultPrevented||parent.postMessage({type:Vs,key:n,code:r,shiftKey:a,altKey:i,metaKey:o,ctrlKey:s},"*")})});var Ub=8*1024*1024,Xp=new Set(["pdf"]),Zp=new Set(["mp4","m4v","webm","ogv","mov"]),Qp=new Set(["mp3","wav","ogg","m4a","aac","flac"]),eh=new Set(["ttf","otf","woff","woff2"]),Vb=e=>Cr.has(e)||Xp.has(e)||Zp.has(e)||Qp.has(e)||eh.has(e),Gb=e=>Vb(e)||Oa.has(e)||jo.has(e)||Or.has(e)||Mc.has(e)||e==="json",Yb=e=>new Promise(t=>chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:"com.better_file_browser.ghostty",payload:{action:"open_file",path:e}},n=>t(!chrome.runtime.lastError&&!!n?.ok&&n.response?.success===!0)));function Jb(e){let t="The quick brown fox jumps over the lazy dog 0123456789",n=[14,20,28,40,56];return`<style>@font-face{font-family:'bfb-spec';src:url("${y(e)}")}</style>
    <div class="fe-ql-font">
      ${n.map(r=>`<div style="--fs:${r}px">${t}</div>`).join("")}
      <div style="--fs:30px">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz</div>
    </div>`}var Jp=new Map,Gs=!1;function th(e){let{body:t,modes:n}=e;n.innerHTML=Ft("",[{value:"page",icon:A.eye,hint:"Show the rendered page"},{value:"src",icon:A.fmtCode,hint:"Show the HTML source"}],"View"),Lt(n);let r=n.firstElementChild,a=()=>{};r.addEventListener("change",()=>{Gs=r.value==="src",n.querySelector(":focus-visible")||document.activeElement?.blur(),a()});let i=null,o=0,s=null;t.classList.add("fe-fv"),t.addEventListener("scroll",()=>{i&&Jp.set(i.href,t.scrollTop)}),qi(t,()=>s),l();function l(){t.tabIndex=-1,window.addEventListener("blur",()=>setTimeout(()=>{let u=document.activeElement;u?.matches(".fe-ql-pdf")&&t.contains(u)&&t.focus({preventScroll:!0})}),{signal:e.signal}),window.addEventListener("message",u=>{let m=t.querySelector("iframe.fe-ql-html");m&&u.source===m.contentWindow&&u.data?.type===Vs&&e.onKey?.(Xo(u.data))},{signal:e.signal})}let d=(u,m={})=>(t.innerHTML=`<div class="fe-ql-center"><div class="notice fe-ql-note"${m.tone?` data-tone="${m.tone}"`:""}>${u}</div>${m.act?`<button type="button" class="btn fe-ql-${m.act}" title="${m.title}">${m.icon}${m.label}</button>`:""}</div>`,t.querySelector("button"));function p(){o++,i=null,s=null,n.hidden=!0,e.pic&&(e.pic.hidden=!0,e.pic.replaceChildren()),t.innerHTML=""}function c(u){p(),i=u;let m=o,w=zd(u);if(Cr.has(w)){let $=decodeURIComponent(new URL(u.href,location.href).pathname);t.innerHTML='<div class="fe-ql-imgwrap"></div>',Za(t.querySelector(".fe-ql-imgwrap"),{href:u.href,name:u.name,path:$,notify:e.notify,openNative:Yb,bar:e.pic,onSize:E=>{m===o&&e.onSize?.(E)},openMore:E=>ji(E,$,!1,Ii(Gt()),e.notify)}),e.pic&&(e.pic.hidden=!1),e.onPicture?.();return}if(Xp.has(w)){t.innerHTML=`<embed class="fe-ql-pdf" src="${y(u.href)}" type="application/pdf">`;return}if(Zp.has(w)){t.innerHTML=`<div class="fe-ql-media-wrap"><video class="fe-ql-media" src="${y(u.href)}" controls autoplay muted></video></div>`;return}if(Qp.has(w)){t.innerHTML=`<div class="fe-ql-center"><audio src="${y(u.href)}" controls></audio></div>`;return}if(eh.has(w)){t.innerHTML=Jb(u.href);return}let S=decodeURIComponent(new URL(u.href,location.href).pathname);if(Oa.has(w)){Yp(t,S);return}if(!Gb(w)){f(u,w,S,m);return}v(u,w,m)}async function f(u,m,w,S){m&&ke.unmapped(w),d("Loading\u2026");let $=await ke.fileHead(w).catch(()=>null);if(S!==o)return;let E=$&&Ks($.base64);if(!E?.length||!_n(new TextDecoder().decode(E))){v(u,m,S);return}e.onBinary?.(),t.innerHTML=Ws(E)}function v(u,m,w){if(u.rawBytes>Ub){d(`This file is ${ot(u.rawBytes)}, so it may render slowly.`,{act:"force",title:"Render despite the size",icon:A.eye,label:"Load anyway"}).addEventListener("click",()=>void x(u,m,w));return}x(u,m,w)}async function x(u,m,w){d("Loading\u2026");try{let S=await qr(u.href);if(w!==o)return;e.onText?.(S,Df(Pf(S,m,u.href,u.rawBytes>=0?u.rawBytes:void 0))),b(u,S,m)}catch(S){if(w!==o)return;console.error("[BFB] preview failed:",u.href,S);let $=S instanceof Xt&&S.code==="context-invalidated";($?d("The extension was reloaded; this page needs a refresh.",{tone:"danger",act:"retry",title:"Reload this page",icon:A.refresh,label:"Refresh page"}):d("Could not read file.",{tone:"danger",act:"retry",title:"Try reading the file again",icon:A.refresh,label:"Retry"})).addEventListener("click",()=>{$?Dp():x(u,m,w)})}}function b(u,m,w){let S=Rn(m);if(S){_n(m)&&e.onBinary?.(),t.innerHTML=`<div class="fe-ql-center">${S}</div>`;return}if(Or.has(w)&&(s=Fa(m,w),!s)){t.innerHTML=`<div class="fe-ql-center">${Rn("")}</div>`;return}if(Bs(w)?.id==="html"){h(u,m);return}t.innerHTML=s?Jt(s.head,s.rows,s.num):Pi(m,w,u.href,"preview"),t.querySelectorAll(".fe-md a[href]:not(.fe-md-anchor)").forEach(E=>{E.target="_blank",E.rel="noopener"});let $=Jp.get(u.href);$&&(t.scrollTop=$)}function h(u,m){n.hidden=!1,r.value=Gs?"src":"page",t.innerHTML=Gs?Ze(m,"html"):'<iframe class="fe-ql-html" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe>';let w=t.querySelector("iframe.fe-ql-html");w&&(w.src=u.href),a=()=>h(u,m)}return{show:c,clear:p}}var Xs={w:560,h:420},_i={w:280,h:160},Ys=72,nh=28,rh=Le("bfb-peek-size-v1",Xs,e=>{let t=e;return!!t&&Number.isFinite(t.w)&&Number.isFinite(t.h)&&t.w>=_i.w&&t.h>=_i.h}),Zs={notify:()=>{},openTab:()=>{}};var Ri=new Map,Xb=0;function Js(e){e.style.setProperty("--peek-n",String(++Xb)),e.contains(document.activeElement)||e.focus({preventScroll:!0})}function ah(e,t,n){e.style.left=`${Math.round(Math.max(Ys-e.offsetWidth,Math.min(t,innerWidth-Ys)))}px`,e.style.top=`${Math.round(Math.max(0,Math.min(n,innerHeight-Ys/2)))}px`}function ih(e,t,n){e.style.width=`${Math.round(Math.max(_i.w,Math.min(t,innerWidth-e.offsetLeft-8)))}px`,e.style.height=`${Math.round(Math.max(_i.h,Math.min(n,innerHeight-e.offsetTop-8)))}px`}var Zb=e=>({name:e.split("/").pop()??e,href:Hn(e),isDir:!1,isParent:!1,isHidden:!1,rawBytes:-1,dateMs:NaN,dateStr:""});function Qb(e,t){let n=e.split("/").filter(Boolean).pop()??e,r=document.activeElement,a=document.createElement("div");a.className="panel fe-peek",a.setAttribute("role","dialog"),a.setAttribute("aria-label",n),a.tabIndex=-1,a.dataset.path=e,a.innerHTML=`<header class="bar fe-peek-head"><span class="fe-peek-ico">${_a(e)}</span><b class="fe-peek-name" title="${y(e)}">${y(n)}</b><span data-modes hidden></span>${t.extra??""}<button type="button" class="btn" data-icon data-size="sm" data-act="tab" title="Open as tab" aria-label="Open as tab">${A.tab}</button><button type="button" class="btn" data-icon data-size="sm" data-act="close" title="Close (Esc)" aria-label="Close">${A.close}</button></header><div class="fe-peek-body"></div><div class="fe-peek-rz"></div>`;let i=new AbortController,o=()=>{let d=a.contains(document.activeElement);i.abort(),t.onGone?.(),a.remove(),d&&r?.isConnected&&r.focus({preventScroll:!0})},s=a.querySelector(".fe-peek-body");return th({body:s,modes:a.querySelector("[data-modes]"),notify:Zs.notify,onText:()=>requestAnimationFrame(()=>t.onShown?.(s)),onKey:d=>{d==="Esc"&&o()},signal:i.signal}).show(Zb(e)),a.addEventListener("click",d=>{let p=d.target.closest("[data-act]")?.dataset.act;p==="close"?o():p==="tab"&&Zs.openTab(e)}),{el:a,close:o}}function oh(e,t){Zs.makeRoom?.();let n=Ri.get(e);if(n?.isConnected)return Js(n),n;let{el:r}=Qb(e,{onGone:()=>Ri.delete(e)});(document.getElementById("fe")??document.body).append(r);let a=rh.get(),i=Ri.size;return r.style.width=`${Math.min(a.w,innerWidth-16)}px`,r.style.height=`${Math.min(a.h,innerHeight-16)}px`,ah(r,t?.x??innerWidth-a.w-48-i*nh,t?.y??72+i*nh),Ri.set(e,r),Js(r),r.addEventListener("pointerdown",()=>Js(r),!0),r.querySelector(".fe-peek-head").addEventListener("pointerdown",o=>{let s=o;if(s.button!==0||s.target.closest("button, a, [data-modes]"))return;let l=r.offsetLeft,d=r.offsetTop;Pa(s,"grabbing",(p,c)=>ah(r,l+p,d+c),()=>{})}),Pn(r.querySelector(".fe-peek-rz"),{axis:"xy",label:"Resize the preview",size:()=>({w:r.offsetWidth,h:r.offsetHeight}),apply:(o,s)=>ih(r,o,s),commit:()=>rh.set({w:r.offsetWidth,h:r.offsetHeight}),reset:()=>ih(r,Xs.w,Xs.h)}),r}var wL=hn("bfb-peek-inline-h-v1",360,e=>e>=140);var ew="bfb-phone-url",tw="bfb-phone-on",zL=pn(tw,!1),OL=Ae(ew);var Qs=()=>/^https?:$/.test(location.protocol);var HL=hn("bfb-phone-checked-v1",0),NL=10*6e4;var nw=[{id:"zed",label:"Open in Zed"},{id:"vscode",label:"Open in VS Code"},{id:"finder",label:"Open in Finder"}],rw=`Run with bash (files): bash
Add to VS Code: & code --add`,aw=`Show contents: cat
Run with bash: bash
Add to VS Code: & code --add`,iw="Show contents (files): cat",ow=e=>e.name==="Show contents"&&e.cmd==="cat"&&e.terminal!==!1&&e.filesOnly===!0&&e.color===void 0;function sw(e){return(typeof e!="string"||e===aw?rw:e).split(`
`).map(t=>t.trim()).filter(t=>t&&t!==iw).flatMap(t=>{let n=t.indexOf(":");if(n<1)return[];let r=t.slice(0,n).trim(),a=/\s*\(files\)$/i.test(r),i=r.replace(/\s*\(files\)$/i,""),o=t.slice(n+1).trim(),s=!o.startsWith("&");return s||(o=o.slice(1).trim()),i&&o?[{name:i,cmd:o,terminal:s,...a?{filesOnly:a}:{}}]:[]})}function Ii(e){if(!Array.isArray(e.openWith))return sw(e.openWithCmds);let t=new Set;return e.openWith.filter(n=>!!n&&typeof n.name=="string"&&typeof n.cmd=="string"&&!lw(n)).filter(n=>{let r=n.name.trim().toLowerCase();return!t.has(r)&&!!t.add(r)}).map(n=>({name:n.name,cmd:n.cmd,terminal:n.terminal!==!1,...n.filesOnly?{filesOnly:!0}:{},...typeof n.color=="string"?{color:n.color}:{}})).filter(n=>!ow(n))}function lw(e,t=[]){let n=e.name.trim(),r=e.cmd.trim();if(!n)return"Needs a name";if(!r)return"Needs a command";if(/[\n\r]/.test(e.cmd))return"Keep it to one line";if(r.startsWith("&"))return"Use the Window switch instead of &";if(t.some(o=>o.name.trim().toLowerCase()===n.toLowerCase()))return"Another command has this name";let a="",i=!1;for(let o=0;o<r.length;o++){let s=r[o];if(a)s===a[0]?a="":s==="\\"&&(a==='"'||a==="'$")&&o++;else if(s==="\\"){if(o===r.length-1)return"Ends in a backslash";o++}else if(s==="$"&&r[o+1]==="'")a="'$",o++;else if(s==='"'||s==="'")a=s;else if(s==="#"&&(o===0||/\s/.test(r[o-1]))){i=!0;break}}return a?"A quote is left open":i?"A # comment would hide the path":/[;|&]\s*$/.test(r)?"Ends in ; | or &, so the path is lost":""}var dw=e=>`<i class="fe-ow-dot" style="--c:${qo(e)}" aria-hidden="true"></i>`;function cw(e,t=!1){return nw.map(n=>`<div class="row fe-ctx-item" data-act="ow:${n.id}">${A.external}<span>${n.label}</span></div>`).join("")+pw(e,t)}var sh="Show contents",fw=(e,t)=>!t&&!e.some(n=>n.name.trim().toLowerCase()===sh.toLowerCase());function pw(e,t=!1){return(fw(e,t)?`<div class="row fe-ctx-item" data-act="ow:peek">${A.eye}<span>${sh}</span></div>`:"")+e.map((r,a)=>t&&r.filesOnly?"":`<div class="row fe-ctx-item" data-act="ow:#${a}" title="${y(r.cmd)} <path>${r.terminal?", in Ghostty":", in the background"}">${r.color?dw(r.color):A.terminal}<span>${y(r.name)}</span></div>`).join("")}function hw(e,t,n,r){let a=e.replace(/^ow:/,"");if(a==="peek"){oh(t);return}let i=a.startsWith("#")?n[Number(a.slice(1))]:null,o=i?{action:"run_with",path:t,cmd:i.cmd,terminal:i.terminal}:{action:"open_with",path:t,target:a};chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:"com.better_file_browser.ghostty",payload:o},s=>{chrome.runtime.lastError||!s?.ok?r("Launcher not answering"):s.response?.success===!1?r(`Could not open it: ${s.response.error}`):Qs()&&r("Opened on the Mac")})}function jf(e,t){return`<span class="fe-split"><button type="button" class="btn" data-icon ${e} title="Open in the default app">${A.external}</button><button type="button" class="btn fe-split-more" data-icon ${t} title="Other ways to open it" aria-label="Other ways to open it" aria-haspopup="menu">${A.chevronDown}</button></span>`}function ji(e,t,n,r,a){let i=document.createElement("div");i.className="fe-ctx fe-export-menu",i.innerHTML=(Qs()?`<div class="row fe-ctx-item" data-act="cp">${A.copyPath}<span>Copy path</span></div><div class="fe-ctx-sep"></div>`:"")+cw(r,n);let o=Pe(i,{kind:"popover",anchor:e,align:"end",role:"menu",group:"menu",label:"Open with"});i.addEventListener("click",s=>{let l=s.target.closest("[data-act]")?.dataset.act;if(l){if(o.close("pick"),l==="cp"){Xe(t).then(d=>a(d?"Copied the path":"Copy failed"));return}hw(l,t,r,a)}})}(()=>{let e=h=>String(h).replace(/[&<>"]/g,u=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[u]),t=h=>e(h).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>"),n=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,r={find:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',out:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 8h9"/></svg>',in:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 8h9M8 3.5v9"/></svg>',width:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 3v10M14 3v10M4.5 8h7M6 6l-2 2 2 2M10 6l2 2-2 2"/></svg>',all:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg>',copy:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M3 10.5V3.8C3 3.4 3.4 3 3.8 3h6.7"/></svg>',save:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>',expand:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"/></svg>',reset:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.5-3.6M3 2.5v2.5h2.5"/></svg>'},a=h=>`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${h}</svg>`;Object.assign(r,{tidy:a('<rect x="1.5" y="2" width="5.5" height="3.5" rx="1"/><rect x="9" y="10.5" width="5.5" height="3.5" rx="1"/><path d="M4.25 5.5v2.75h7.5v2.25"/>'),packed:a('<rect x="5.25" y="2" width="5.5" height="3.5" rx="1"/><rect x="1.5" y="10.5" width="5" height="3.5" rx="1"/><rect x="9.5" y="10.5" width="5" height="3.5" rx="1"/><path d="M6.8 5.5 4.2 10.5M9.2 5.5l2.6 5"/>'),down:a('<path d="M8 2.5v11M4 9.5l4 4 4-4"/>'),right:a('<path d="M2.5 8h11M9.5 4l4 4-4 4"/>'),curved:a('<path d="M2.5 13.5C2.5 6.5 13.5 9.5 13.5 2.5"/>'),square:a('<path d="M2.5 13.5V10a2 2 0 0 1 2-2h7a2 2 0 0 0 2-2V2.5"/>'),navigate:a('<path d="M3.5 2.5 12.5 7l-4 1.2-1.7 4.3z"/>'),focus:a('<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2"/>'),walk:a('<path d="M3.5 3.5v9l6.5-4.5z"/><path d="M12.5 3.5v9"/>'),look:a('<path d="M8 2.5a5.5 5.5 0 1 0 0 11c.9 0 1.3-.6 1.3-1.2 0-.8-.6-1-.6-1.8 0-.6.5-1 1.1-1h1.4a2.3 2.3 0 0 0 2.3-2.3c0-2.6-2.5-4.7-5.5-4.7z"/><circle cx="5.3" cy="7.2" r=".7"/><circle cx="7.6" cy="5.1" r=".7"/><circle cx="10.4" cy="5.7" r=".7"/>'),panel:a('<rect x="2" y="2.5" width="12" height="11" rx="1.5"/><path d="M10 2.5v11"/>'),code:a('<path d="M6 4.5 2.5 8 6 11.5M10 4.5l3.5 3.5-3.5 3.5"/>'),caret:'<svg class="dl-caret" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6.5 8 9.5l3-3"/></svg>',close:a('<path d="M4 4l8 8M12 4l-8 8"/>'),diagram:a('<rect x="1.5" y="2" width="5.5" height="4" rx="1"/><rect x="9" y="10" width="5.5" height="4" rx="1"/><path d="M4.25 6v2.5a1.5 1.5 0 0 0 1.5 1.5H9"/>'),fsvg:a('<circle cx="3.5" cy="12.5" r="1.5"/><circle cx="12.5" cy="3.5" r="1.5"/><path d="M5 12.5c4 0 2-9 6-9"/>'),fpng:a('<rect x="2" y="3" width="12" height="10" rx="1.5"/><circle cx="6" cy="6.5" r="1.2"/><path d="m2.5 12 4-3.5 2.5 2 2-1.5 3 2.5"/>'),fpdf:a('<path d="M4 2h5.5L12.5 5v9H4z"/><path d="M9.5 2v3h3M6 9h4.5M6 11.5h3"/>'),fmd:a('<rect x="1.5" y="3.5" width="13" height="9" rx="1.5"/><path d="M4 10.5v-5l2 2.5 2-2.5v5M11.5 5.5v5M10 9l1.5 1.5L13 9"/>'),ftxt:a('<path d="M3 4h10M3 7h10M3 10h7M3 13h5"/>')});let i=h=>String(h??"").replace(/<br\s*\/?>/gi," \xB7 ").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim(),o=h=>String(h??"").split(/<br\s*\/?>/i).map(i).filter(Boolean),s=h=>h.replace(/^[^\p{L}\p{N}]+/u,""),l=0,d=null,p={out:"-",in:"+",width:"w",all:"f",find:"/"};function c(h){let u=(h??"").split(`
`),m=[],w=[],S="",$=null,E=[],L=D=>D.toLowerCase().replace(/[^\w\- ]+/g,"").trim().replace(/ /g,"-");for(let D=0;D<u.length;D++){let Y=u[D];if($!==null){Y.startsWith("```")?(w.push({section:S,lang:$,lines:E}),$=null,E=[]):E.push(Y);continue}if(Y.startsWith("```")){$=Y.slice(3).trim();continue}let q=Y.match(/^#{1,4}\s+(.*)/);if(q){S=q[1].trim();continue}if(Y.startsWith("|")&&u[D+1]&&/^\|[\s:|-]+\|$/.test(u[D+1].trim())){let V=X=>X.trim().replace(/^\||\|$/g,"").split("|").map(J=>J.trim()),B={section:S,anchor:L(S),headers:V(Y),rows:[]};for(D+=2;D<u.length&&u[D].startsWith("|");D++)B.rows.push(V(u[D]));D--,m.push(B)}}let C=w.find(D=>!D.lang&&D.lines.some(Y=>Y.includes("\u25BC")))?.lines??[],N=m.find(D=>/legend/i.test(D.section)),z=new Map((N?.rows??[]).map(D=>[D[1]?.toLowerCase(),{mark:D[0],name:D[1],meaning:D[2]}])),Z=D=>new RegExp(`(^|[^\\w])${D}([^\\w]|$)`);return{legend:z,rowsFor(D){if(!D)return[];let Y=Z(D);return m.filter(q=>q!==N).flatMap(q=>q.rows.filter(V=>V.some(B=>Y.test(B))).map(V=>({t:q,r:V})))},pathFor(D){if(!D)return[];let Y=Z(D),q=C.findIndex(B=>Y.test(B));if(q<0)return[];let V=[];for(let B=q+1;B<C.length&&/^\s+[│├]/.test(C[B]);B++){let X=C[B].replace(/[│├└─]+/g," ").replace(/\s*▶\s*/g," \u2192 ").replace(/\s+/g," ").trim();X&&V.push(X)}return V}}}function f(h){if(h.length<3)return"M"+h.map(E=>`${E.x},${E.y}`).join("L");let u=`M${h[0].x},${h[0].y}`,m=h[0].x,w=h[0].y,S=h[1].x,$=h[1].y;u+=`L${(5*m+S)/6},${(5*w+$)/6}`;for(let E=2;E<h.length;E++){let{x:L,y:C}=h[E];u+=`C${(2*m+S)/3},${(2*w+$)/3} ${(m+2*S)/3},${(w+2*$)/3} ${(m+4*S+L)/6},${(w+4*$+C)/6}`,m=S,w=$,S=L,$=C}return u+=`C${(2*m+S)/3},${(2*w+$)/3} ${(m+2*S)/3},${(w+2*$)/3} ${S},${$}`,u}function v(h,u=12){let m=`M${h[0].x},${h[0].y}`;for(let S=1;S<h.length-1;S++){let $=h[S-1],E=h[S],L=h[S+1],C=Math.hypot(E.x-$.x,E.y-$.y),N=Math.hypot(L.x-E.x,L.y-E.y),z=Math.min(u,C/2,N/2);if(!z){m+=`L${E.x},${E.y}`;continue}m+=`L${E.x+($.x-E.x)/C*z},${E.y+($.y-E.y)/C*z}Q${E.x},${E.y} ${E.x+(L.x-E.x)/N*z},${E.y+(L.y-E.y)/N*z}`}let w=h[h.length-1];return m+`L${w.x},${w.y}`}let x=h=>{let u=5381;for(let m=0;m<h.length;m++)u=(u<<5)+u+h.charCodeAt(m)|0;return(u>>>0).toString(36)+h.length.toString(36)};function b(h,u){let m=++l,w="dl-"+(u.key??"lab")+"-",S=!!u.compact,$=u.store??{get(g,k){try{let M=localStorage.getItem(w+g);return M==null?k:JSON.parse(M)}catch{return k}},set(g,k){try{localStorage.setItem(w+g,JSON.stringify(k))}catch{}}},E=typeof u.mermaid=="function"?null:u.mermaid??window.mermaid,L=async()=>(E||(E=await u.mermaid()),E.__dlInit||(E.initialize({startOnLoad:!1,securityLevel:"strict"}),E.__dlInit=!0),E.__dlPrimed||(await E.mermaidAPI.getDiagramFromText(u.src).catch(()=>{}),E.__dlPrimed=!0),E),C=x(u.src),N=(u.src.match(/^\s*(?:flowchart|graph)\s+(TB|TD|BT|RL|LR)\b/m)?.[1]??"TD").replace("TB","TD"),z={layout:$.get("layout","elk"),dir:$.get("dir",N),look:$.get("look","classic"),style:$.get("style","soft"),edges:$.get("edges","curved"),mode:S?"navigate":$.get("mode","navigate")},Z=c(u.md),D=g=>g.split(" \xB7 ")[0],Y=g=>S?"":` data-key="${e(p[g])}"`,q=(g,k,M)=>`<div class="dl-seg" data-opt="${g}" role="group" aria-label="${k}">${M.map(([T,O,j])=>`<button type="button" data-v="${T}" title="${e(j)}" aria-label="${e(D(j))}">${O}</button>`).join("")}</div>`,V=(g,k,M,T="",O="")=>`<button type="button" class="dl-act${T?"":" dl-icon"}" data-act="${g}" title="${e(M)}" aria-label="${e(D(M))}"${O}>${k}${T}</button>`,B=(g,k,M,T)=>`<div class="dl-menu" data-menu="${g}"><button type="button" class="dl-act dl-menu-btn" aria-haspopup="menu" aria-expanded="false" title="${e(M)}" aria-label="${e(M)}">${k}${r.caret}</button><div class="dl-menu-list" role="menu" hidden>${T}</div></div>`,X=(g,k,M,T)=>`<button type="button" role="menuitem" ${g}>${k}<span><b>${e(M)}</b><small>${e(T)}</small></span></button>`,J=(g,k,M)=>`<div class="dl-menu-sec" data-opt="${g}" role="group" aria-label="${k}"><h4>${k}</h4>${M.map(([T,O,j])=>`<button type="button" role="menuitemradio" data-v="${T}"><span><b>${e(O)}</b><small>${e(j)}</small></span></button>`).join("")}</div>`,ee=[["svg",r.fsvg,"SVG","The picture, sharp at any size"],["png",r.fpng,"PNG","The picture as an image, twice the size"],["pdf",r.fpdf,"PDF","One page holding the picture"],["md",r.fmd,"Markdown","The mermaid in a fenced block, to paste in a doc"],["txt",r.ftxt,"Text","The mermaid source alone"]],de=u.themeHost??document.documentElement,tt=()=>{h.dataset.tone=de.dataset.theme==="light"?"light":"dark"};tt(),h.classList.add("dl"),h.classList.toggle("dl-compact",S),(u.panel===!1||S)&&h.classList.add("dl-nopanel"),u.height&&h.style.setProperty("--dl-height",u.height);let qt=(g,k,M,T)=>`<button type="button" role="tab" data-mode="${g}" title="${e(T)}">${k}<b>${M}</b></button>`;h.innerHTML=`
      <div class="dl-top">
        ${u.title?`<div class="dl-title"><span class="dl-title-icon">${u.icon??r.diagram}</span><div><b>${e(u.title)}</b><small class="dl-subtitle">${e(u.subtitle??"")}</small></div></div>`:""}
        ${S?"":`<div class="dl-modes" role="tablist" aria-label="How to read the diagram">
          ${qt("navigate",r.navigate,"Navigate","Hover and click steps")}
          ${qt("focus",r.focus,"Focus","One step's part of the flow")}
          ${qt("walkthrough",r.walk,"Walk","Step through the flow")}
        </div>`}
        <div class="dl-opts">
          ${q("layout","Layout",[["elk",r.tidy,"Tidy layout \xB7 fewer lines cross"],["dagre",r.packed,"Compact layout \xB7 more lines cross"]])}
          ${q("dir","Flow",[["TD",r.down,"Top to bottom"],["LR",r.right,"Left to right"]])}
          ${q("edges","Lines",[["curved",r.curved,"Curved lines"],["rounded",r.square,"Square lines"]])}
          ${S?"":B("look",r.look,"Colour and shapes",J("style","Colour",[["soft","Soft","A pale wash of each kind"],["outline","Outline","Plain cards, coloured lines"],["bold","Bold","Solid colours, like sticky notes"]])+J("look","Shapes",[["classic","Classic","Mermaid's classic shapes"],["neo","Neo","Mermaid's newer, rounder shapes"]]))}
        </div>
        <div class="dl-acts">
          ${V("reset",r.reset,"Put moved boxes back",""," disabled")}
          ${(u.tools??[]).map(g=>V(g.act,g.icon,g.title,g.label??"",g.pressed!=null?` aria-pressed="${g.pressed}"`:"")).join("")}
          ${S||u.panel===!1?"":V("panel",r.panel,"Side panel","",' aria-pressed="true"')}
          ${V("raw",r.code,"Show the mermaid text","",' aria-pressed="false"')}
          ${V("copy",r.copy,"Copy the mermaid source")}
          ${B("export",r.save,"Download",ee.map(([g,k,M,T])=>X(`data-export="${g}"`,k,M,T)).join(""))}
          ${u.expand?V("expand",r.expand,"Open large \xB7 adds the side panel"):""}
          ${u.onClose?V("close",r.close,"Close (Esc)"):""}
        </div>
      </div>
      <div class="dl-main">
        <div class="dl-stage" aria-label="Diagram">
          <div class="dl-world"></div>
          <div class="dl-float dl-find">${r.find}<input type="search" placeholder="Find a step" aria-label="Find a step" autocomplete="off"><kbd>/</kbd><ul role="listbox"></ul></div>
          <div class="dl-float dl-zoom" role="group" aria-label="Zoom">
            <button type="button" data-z="out" title="Zoom out"${Y("out")} aria-label="Zoom out">${r.out}</button>
            <button type="button" data-z="one" class="dl-pct" title="Back to 100%">100%</button>
            <button type="button" data-z="in" title="Zoom in"${Y("in")} aria-label="Zoom in">${r.in}</button><i></i>
            <button type="button" data-z="width" title="Fit width \xB7 text stays readable"${Y("width")} aria-label="Fit width">${r.width}</button>
            <button type="button" data-z="all" title="See it all"${Y("all")} aria-label="See it all">${r.all}</button>
          </div>
          <div class="dl-float dl-legend" aria-label="Kinds of step"></div>
          <div class="dl-float dl-mini" title="Minimap \xB7 click or drag to move"><div class="dl-mini-svg"></div><div class="dl-mini-view"></div></div>
          <div class="dl-hint" aria-live="polite"></div>
          <div class="dl-toast" aria-live="polite"></div>
        </div>
        <div class="dl-resize" role="separator" aria-orientation="vertical" title="Drag to resize"></div>
        <aside class="dl-panel" aria-live="polite"></aside>
      </div>
      <pre class="dl-raw" hidden></pre>`;let re=g=>h.querySelector(g),xe=re(".dl-stage"),Ge=re(".dl-world"),nt=re(".dl-panel"),rt=re(".dl-hint");h.addEventListener("pointerenter",()=>{d=m}),h.addEventListener("focusin",()=>{d=m}),(!d||!S)&&(d=m);let cr,yt=(g,k=!1)=>{let M=re(".dl-toast");M.textContent=g,M.classList.toggle("dl-busy",k),clearTimeout(cr),k||(cr=setTimeout(()=>{M.textContent="",M.classList.remove("dl-busy")},2200))},G={nodes:new Map,edges:[],out:new Map,in:new Map,classes:{}},Ye=g=>s(o(G.nodes.get(g)?.text)[0]??g),Qi=g=>o(G.nodes.get(g)?.text).slice(1).join(" \xB7 "),ue=g=>g.classes.find(k=>G.classes[k]);function fr(g,k=0){let M=i(G.nodes.get(g)?.text).match(/\b([A-Z]\d{1,2})\b/);if(M)return{key:M[1],via:null};if(k>1)return{key:null,via:null};for(let T of G.in.get(g)??[]){let O=fr(T.start,k+1);if(O.key)return{key:O.key,via:T.start}}return{key:null,via:null}}let pr=g=>{let k=fr(g);return k.key&&!k.via?k.key:g};async function H(){let g=await u.cache?.get("m:"+C).catch(()=>null);if(!g){let k=await(await L()).mermaidAPI.getDiagramFromText(u.src);if(g={flow:typeof k.db.getVertices=="function",nodes:[],edges:[],classes:{}},g.flow){let M=k.db.getVertices();for(let O of M instanceof Map?M.values():Object.values(M))g.nodes.push({id:O.id,text:O.text,type:O.type,classes:O.classes??[]});g.edges=k.db.getEdges().map(O=>({id:O.id,start:O.start,end:O.end,text:i(O.text)}));let T=k.db.getClasses();for(let[O,j]of T instanceof Map?T:Object.entries(T)){let W=(j.styles??[]).map(Q=>Q.match(/^stroke:\s*(#[0-9a-f]{3,8})/i)?.[1]).find(Boolean);W&&(g.classes[O]={name:O,hue:W})}}u.cache?.set("m:"+C,g)}G.flow=g.flow;for(let k of g.nodes)G.nodes.set(k.id,k);G.edges=g.edges,G.classes=g.classes;for(let k of G.edges)(G.out.get(k.start)??G.out.set(k.start,[]).get(k.start)).push(k),(G.in.get(k.end)??G.in.set(k.end,[]).get(k.end)).push(k);h.classList.toggle("dl-plain",!G.flow)}function R(g,k){let M=new Map([[g,0]]),T=[g],O=new Set;for(;T.length;){let j=T.shift();for(let W of(k==="out"?G.out:G.in).get(j)??[]){let Q=k==="out"?W.end:W.start;O.add(W.id),M.has(Q)||(M.set(Q,M.get(j)+1),T.push(Q))}}return{nodes:M,edges:O}}let P={svg:null,nodes:new Map,edges:new Map,base:new Map,boxes0:new Map,boxes:new Map,W:0,H:0},he=0,ye={},Je=()=>`pos-${z.layout}-${z.dir}-${z.look}`;async function dn(){let g=getComputedStyle(h).fontFamily,k=G.flow?{layout:z.layout,look:z.look,theme:"base",themeVariables:{fontFamily:g,fontSize:"13.5px"},flowchart:{padding:16,wrappingWidth:240,nodeSpacing:40,rankSpacing:56}}:{theme:h.dataset.tone==="light"?"default":"dark",themeVariables:{fontFamily:g}},T=`---
config:
`+Object.entries(k).map(([_,te])=>`  ${_}: ${JSON.stringify(te)}`).join(`
`)+`
---
`+(G.flow?u.src.replace(/^(\s*)(flowchart|graph)\s+\w+/m,`$1$2 ${z.dir}`):u.src),O=`s:${x(T)}`,j=_=>typeof _=="string"&&/viewBox="[-\d.]+ [-\d.]+ [1-9]/.test(_),W=await u.cache?.get(O).catch(()=>null);if(!j(W)){try{let _=await L();for(let te=0;te<2&&!j(W);te++)({svg:W}=await _.render(`dl${m}r${++he}`,T))}catch(_){return Ge.innerHTML="",co(_),!1}if(!j(W))return Ge.innerHTML="",co(new Error("mermaid drew nothing")),!1;u.cache?.set(O,W)}xe.querySelector(".dl-msg")?.remove(),Ge.innerHTML=W;let Q=Ge.querySelector("svg"),ne=Q.viewBox.baseVal;if(Q.removeAttribute("style"),Q.setAttribute("width",ne.width),Q.setAttribute("height",ne.height),Object.assign(P,{svg:Q,W:ne.width,H:ne.height}),P.nodes.clear(),P.edges.clear(),P.base.clear(),!G.flow)return P.boxes0.clear(),P.boxes.clear(),La(),!0;let ge="http://www.w3.org/2000/svg";for(let _ of Q.querySelectorAll("g.node")){let te=_.id.match(/-flowchart-(.+)-\d+$/);if(!te||!G.nodes.has(te[1]))continue;let be=te[1],me=G.nodes.get(be),it=ue(me);_.dataset.node=be,it&&(_.dataset.k=it,_.style.setProperty("--k",G.classes[it].hue));for(let Ne of _.querySelectorAll("[style]"))for(let An of["fill","stroke","color"])Ne.style.removeProperty(An);for(let Ne of Object.keys(G.classes))_.classList.remove(Ne);if(me.type==="stadium"&&z.look==="classic"){let Ne=_.querySelector(":scope > .label-container, :scope > path, :scope > g.basic");if(Ne){let An=Ne.getBBox(),Wl=document.createElementNS(ge,"rect");Object.entries({x:An.x,y:An.y,width:An.width,height:An.height,class:"dl-term"}).forEach(([_m,Fm])=>Wl.setAttribute(_m,Fm)),Ne.replaceWith(Wl)}}let Oe=_.querySelector(".nodeLabel p")??_.querySelector(".nodeLabel");if(Oe){let Ne=Oe.innerHTML.split(/<br\s*\/?>/i);Oe.innerHTML=`<span class="dl-t">${Ne[0]}</span>`+(Ne.length>1?`<span class="dl-s">${Ne.slice(1).join("<br>")}</span>`:"")}let ur=(_.getAttribute("transform")??"").match(/translate\(\s*([-\d.e]+)[ ,]+([-\d.e]+)/);P.base.set(be,ur?{x:+ur[1],y:+ur[2]}:{x:0,y:0}),P.nodes.set(be,_)}for(let _ of Q.querySelectorAll('path[data-edge="true"]')){let te=null;try{te=JSON.parse(atob(_.dataset.points))}catch{}_.removeAttribute("marker-end"),_.removeAttribute("marker-start");let be=document.createElementNS(ge,"path");be.setAttribute("class","dl-head"),be.setAttribute("d","M0,0 L-8,-4 L-8,4 Z"),_.after(be);let me=document.createElementNS(ge,"path");me.setAttribute("class","dl-ehit"),me.dataset.e=_.dataset.e=be.dataset.e=_.dataset.id,_.before(me),P.edges.set(_.dataset.id,{path:_,head:be,hit:me,pts:te,label:null,lpos:null})}for(let _ of Q.querySelectorAll(".edgeLabel .label[data-id]")){let te=P.edges.get(_.dataset.id);if(!te)continue;te.label=_.closest("g.edgeLabel"),te.label.dataset.e=_.dataset.id;let be=(te.label.getAttribute("transform")??"").match(/translate\(\s*([-\d.e]+)[ ,]+([-\d.e]+)/);te.lpos=be?{x:+be[1],y:+be[2]}:null}let ve=document.createElementNS(ge,"g");ve.setAttribute("class","dl-guides"),Q.append(ve),Ge.classList.remove("dl-anim"),Ge.style.transform="none";let $e=Ge.getBoundingClientRect();P.boxes0.clear();for(let[_,te]of P.nodes){let be=te.getBoundingClientRect();P.boxes0.set(_,{x:be.left-$e.left,y:be.top-$e.top,w:be.width,h:be.height})}return ye=$.get(Je(),{}),to(),Ol(),!0}let Ma=g=>ye[g]??{dx:0,dy:0};function El(g){let k=P.base.get(g),M=Ma(g),T=P.boxes0.get(g);P.nodes.get(g).setAttribute("transform",`translate(${k.x+M.dx}, ${k.y+M.dy})`),P.boxes.set(g,{...T,x:T.x+M.dx,y:T.y+M.dy})}function eo(g){let k=P.edges.get(g);if(!k?.pts)return;let M=G.edges.find(_=>_.id===g),T=Ma(M.start),O=Ma(M.end),j=k.pts,W=T.dx||T.dy||O.dx||O.dy;if(W){let _={x:j[0].x+T.dx,y:j[0].y+T.dy},te={x:j.at(-1).x+O.dx,y:j.at(-1).y+O.dy};if(z.dir==="TD"?te.y-_.y>24:te.x-_.x>24)if(z.dir==="TD"){let me=(_.y+te.y)/2;j=[_,{x:_.x,y:me},{x:te.x,y:me},te]}else{let me=(_.x+te.x)/2;j=[_,{x:me,y:_.y},{x:me,y:te.y},te]}else{let me=0,it=[0];for(let Oe=1;Oe<j.length;Oe++)me+=Math.hypot(j[Oe].x-j[Oe-1].x,j[Oe].y-j[Oe-1].y),it.push(me);j=j.map((Oe,ur)=>{let Ne=me?it[ur]/me:0;return{x:Oe.x+T.dx*(1-Ne)+O.dx*Ne,y:Oe.y+T.dy*(1-Ne)+O.dy*Ne}})}}let Q=j.at(-1),ne=j.findLast?.((_,te)=>te<j.length-1&&(_.x!==Q.x||_.y!==Q.y))??j.at(-2),ge=Math.atan2(Q.y-ne.y,Q.x-ne.x),ve=[...j.slice(0,-1),{x:Q.x-Math.cos(ge)*6,y:Q.y-Math.sin(ge)*6}],$e=z.edges==="curved"?f(ve):v(ve);if(k.path.setAttribute("d",$e),k.hit?.setAttribute("d",$e),k.head.setAttribute("transform",`translate(${Q.x}, ${Q.y}) rotate(${ge*180/Math.PI})`),k.label&&k.lpos)if(W){let _=k.path.getTotalLength(),te=k.path.getPointAtLength(_/2);k.label.setAttribute("transform",`translate(${te.x}, ${te.y})`)}else k.label.setAttribute("transform",`translate(${k.lpos.x}, ${k.lpos.y})`)}function to(){for(let g of P.nodes.keys())El(g);for(let g of P.edges.keys())eo(g);re('[data-act="reset"]').disabled=!Object.keys(ye).length,La()}let F={x:0,y:0,k:1},$n=.85,kt=()=>({w:xe.clientWidth,h:xe.clientHeight});function at(g=!1){Ge.classList.toggle("dl-anim",g&&!n()),Ge.style.transform=`translate(${F.x}px, ${F.y}px) scale(${F.k})`,re(".dl-pct").textContent=Math.round(F.k*100)+"%",Ca()}function no(g=!0){let{w:k}=kt();F.k=Math.max($n,Math.min(1.15,(k-64)/P.W)),F.x=P.W*F.k<k?(k-P.W*F.k)/2:32,F.y=64,at(g)}function $l(g=!0){let{w:k,h:M}=kt();F.k=Math.min(1.4,(k-64)/P.W,(M-120)/P.H),F.x=(k-P.W*F.k)/2,F.y=56+(M-120-P.H*F.k)/2,at(g)}function Lm(g,k=1.2){let{w:M,h:T}=kt();F.k=Math.max($n,Math.min(k,(M-160)/g.w,(T-160)/g.h)),F.x=M/2-(g.x+g.w/2)*F.k,F.y=T/2-(g.y+g.h/2)*F.k,at(!0)}let Cm=g=>{let k=[...g].map(O=>P.boxes.get(O)).filter(Boolean);if(!k.length)return null;let M=Math.min(...k.map(O=>O.x)),T=Math.min(...k.map(O=>O.y));return{x:M,y:T,w:Math.max(...k.map(O=>O.x+O.w))-M,h:Math.max(...k.map(O=>O.y+O.h))-T}};function hr(g,k=Math.max(F.k,1)){let M=P.boxes.get(g);if(!M)return;let{w:T,h:O}=kt();F.k=k,F.x=T/2-(M.x+M.w/2)*k,F.y=O/2-(M.y+M.h/2)*k,at(!0)}function Mn(g,k,M){let T=Math.min(3,Math.max(.15,F.k*M));F.x=g-(g-F.x)*(T/F.k),F.y=k-(k-F.y)*(T/F.k),F.k=T,at(!1)}xe.addEventListener("wheel",g=>{if(S&&!(g.ctrlKey||g.metaKey))return;g.preventDefault();let k=xe.getBoundingClientRect();g.ctrlKey||g.metaKey?Mn(g.clientX-k.left,g.clientY-k.top,Math.exp(-g.deltaY*.01)):(F.x-=g.deltaX,F.y-=g.deltaY,at(!1))},{passive:!1});let Ce=null;xe.addEventListener("pointerdown",g=>{if(g.button!==0||g.target.closest(".dl-float"))return;let k=g.target.closest("g.node")?.dataset.node;Ce={x:g.clientX,y:g.clientY,cx:F.x,cy:F.y,moved:!1,node:k,d0:k?{...Ma(k)}:null}});let Ml=7;function Tl(g){let k=P.svg?.querySelector(".dl-guides");k&&(k.innerHTML=g.map(([M,T,O,j])=>`<line x1="${M}" y1="${T}" x2="${O}" y2="${j}"/>`).join(""))}window.addEventListener("pointermove",g=>{if(!h.isConnected||!Ce)return;let k=g.clientX-Ce.x,M=g.clientY-Ce.y;if(!Ce.moved&&Math.hypot(k,M)<4)return;if(Ce.moved||(Ce.moved=!0,xe.classList.add(Ce.node?"dl-dragging":"dl-panning")),!Ce.node){F.x=Ce.cx+k,F.y=Ce.cy+M,at(!1);return}let T=Ce.node,O=P.boxes0.get(T),j=Ce.d0.dx+k/F.k,W=Ce.d0.dy+M/F.k,Q=O.x+O.w/2+j,ne=O.y+O.h/2+W,ge=[],ve=Ml/F.k,$e=Ml/F.k,_=null,te=null;for(let[be,me]of P.boxes){if(be===T)continue;let it=me.x+me.w/2,Oe=me.y+me.h/2;Math.abs(it-Q)<ve&&(ve=Math.abs(it-Q),_={v:it,b:me}),Math.abs(Oe-ne)<$e&&($e=Math.abs(Oe-ne),te={v:Oe,b:me})}_&&(j+=_.v-Q,ge.push([_.v,Math.min(_.b.y,O.y+W),_.v,Math.max(_.b.y+_.b.h,O.y+W+O.h)])),te&&(W+=te.v-ne,ge.push([Math.min(te.b.x,O.x+j),te.v,Math.max(te.b.x+te.b.w,O.x+j+O.w),te.v])),ye[T]={dx:Math.round(j),dy:Math.round(W)},El(T);for(let be of[...G.out.get(T)??[],...G.in.get(T)??[]])eo(be.id);Tl(ge)}),window.addEventListener("pointerup",g=>{if(!h.isConnected||!Ce)return;let k=Ce;if(Ce=null,xe.classList.remove("dl-panning","dl-dragging"),k.moved&&k.node){Tl([]),$.set(Je(),ye),to(),fe[z.mode].refresh();return}k.moved||(k.node?fe[z.mode].click(k.node,g):fe[z.mode].background())}),xe.addEventListener("dblclick",g=>{g.target.closest("g.node, .dl-float")||mr(!0)}),xe.addEventListener("pointerover",g=>{if(Ce)return;let k=g.target.closest?.("g.node")?.dataset.node;if(k)return fe[z.mode].hover?.(k);let M=g.target.closest?.("[data-e]")?.dataset.e;M&&Ll(M)}),xe.addEventListener("pointerout",g=>{if(Ce)return;let k=g.target.closest?.("g.node");if(k&&!k.contains(g.relatedTarget))return fe[z.mode].hover?.(null);let M=g.target.closest?.("[data-e]");M&&!g.relatedTarget?.closest?.(`[data-e="${M.dataset.e}"]`)&&Ll(null)});let Ta="";function Ll(g){P.svg?.querySelectorAll(".dl-ehov").forEach(T=>T.classList.remove("dl-ehov")),P.svg?.classList.toggle("dl-ehovering",!!g),rt.textContent===Ta&&(rt.textContent=""),Ta="";let k=g&&G.edges.find(T=>T.id===g);if(!k)return;let M=P.edges.get(g);for(let T of[M?.path,M?.head,M?.label,P.nodes.get(k.start),P.nodes.get(k.end)])T?.classList.add("dl-ehov");Ta=`${Ye(k.start)} \u2192 ${Ye(k.end)}${k.text?`: ${k.text}`:""}`,rt.textContent=Ta}let Te={el:re(".dl-mini"),s:1,dots:[]};function Tn({nodes:g=[],edges:k=[],how:M="dim",sel:T=[],cur:O=null,trail:j=[]}={}){let W=P.svg;if(!W)return;let Q=new Set(g),ne=new Set([...k,...j]),ge=new Set(j);W.classList.toggle("dl-dim",M==="dim"&&Q.size>0),W.classList.toggle("dl-hide",M==="hide"&&Q.size>0);for(let[ve,$e]of P.nodes)$e.classList.toggle("dl-on",Q.has(ve)),$e.classList.toggle("dl-sel",T.includes(ve)),$e.classList.toggle("dl-cur",ve===O);for(let[ve,$e]of P.edges)for(let _ of[$e.path,$e.head,$e.label].filter(Boolean))_.classList.toggle("dl-on",ne.has(ve)),_.classList.toggle("dl-trail",ge.has(ve));Te.dots=[...O?[O]:[],...T],Ca()}let Cl=g=>{let k=[...G.out.get(g)??[],...G.in.get(g)??[]];return{nodes:[g,...k.map(M=>M.start),...k.map(M=>M.end)],edges:k.map(M=>M.id)}};function La(){if(!P.svg)return;Te.s=Math.min(180/P.W,200/P.H);let g=Math.round(P.W*Te.s),k=Math.round(P.H*Te.s);Object.assign(Te.el.style,{width:g+"px",height:k+"px"});let M=P.svg.cloneNode(!0);M.setAttribute("width",g),M.setAttribute("height",k),M.querySelectorAll("[id]:not(svg)").forEach(T=>T.removeAttribute("id")),Te.el.querySelector(".dl-mini-svg").replaceChildren(M),Ca()}function Ca(){if(!P.svg)return;let{w:g,h:k}=kt(),M=Te.s,T=Te.el.querySelector(".dl-mini-view"),O=-F.x/F.k,j=-F.y/F.k;Te.el.hidden=O<=1&&j<=1&&O+g/F.k>=P.W-1&&j+k/F.k>=P.H-1,Object.assign(T.style,{left:-F.x/F.k*M+"px",top:-F.y/F.k*M+"px",width:g/F.k*M+"px",height:k/F.k*M+"px"}),Te.el.querySelectorAll(".dl-mini-dot").forEach(W=>W.remove());for(let W of Te.dots){let Q=P.boxes.get(W);if(!Q)continue;let ne=document.createElement("span");ne.className="dl-mini-dot",Object.assign(ne.style,{left:(Q.x+Q.w/2)*M+"px",top:(Q.y+Q.h/2)*M+"px"}),Te.el.append(ne)}}let Al=g=>{let k=Te.el.getBoundingClientRect(),{w:M,h:T}=kt();F.x=M/2-(g.clientX-k.left)/Te.s*F.k,F.y=T/2-(g.clientY-k.top)/Te.s*F.k,at(!1)};Te.el.addEventListener("pointerdown",g=>{g.stopPropagation(),Te.el.setPointerCapture(g.pointerId),Al(g),Te.el.onpointermove=Al}),Te.el.addEventListener("pointerup",()=>{Te.el.onpointermove=null});let It=null,zl=g=>{let M=Z.legend.get(g)?.name??g;return M[0].toUpperCase()+M.slice(1).toLowerCase()};function Ol(){let g=re(".dl-legend"),k={};for(let T of G.nodes.values()){let O=ue(T);O&&(k[O]=(k[O]??0)+1)}let M=Object.values(G.classes);g.hidden=!M.length,g.innerHTML=M.map(T=>`<button type="button" class="dl-chip" data-cls="${e(T.name)}" style="--k:${e(T.hue)}" aria-pressed="${It===T.name}" title="${e(Z.legend.get(T.name)?.meaning??"")}"><i></i>${e(zl(T.name))} <em>${k[T.name]??0}</em></button>`).join("")+'<div class="dl-legend-note"></div>',It&&ro(It)}function ro(g){if(It=g,h.querySelectorAll(".dl-chip").forEach(k=>k.setAttribute("aria-pressed",String(k.dataset.cls===g))),re(".dl-legend-note").textContent=g?Z.legend.get(g)?.meaning??"":"",!g){fe[z.mode].refresh();return}Tn({nodes:[...G.nodes.values()].filter(k=>ue(k)===g).map(k=>k.id)})}re(".dl-legend").addEventListener("click",g=>{let k=g.target.closest(".dl-chip");k&&ro(It===k.dataset.cls?null:k.dataset.cls)});let jt=re(".dl-find input"),Hl=re(".dl-find ul"),Rt=[],Ln=0;function Nl(){let g=jt.value.trim().toLowerCase();Rt=g?[...G.nodes.values()].filter(k=>(k.id+" "+i(k.text)).toLowerCase().includes(g)).slice(0,8):[],Ln=0,ao(),Rt.length?Tn({nodes:Rt.map(k=>k.id)}):fe[z.mode].refresh()}let ao=()=>{Hl.innerHTML=Rt.map((g,k)=>`<li role="option" data-id="${e(g.id)}" aria-selected="${k===Ln}"><span class="dl-id">${e(pr(g.id))}</span>${e(Ye(g.id))}</li>`).join("")};function Pl(g){jt.value="",Rt=[],ao(),jt.blur(),fe[z.mode].go(g)}jt.addEventListener("input",Nl),jt.addEventListener("keydown",g=>{g.key==="ArrowDown"||g.key==="ArrowUp"?(g.preventDefault(),Ln=(Ln+(g.key==="ArrowDown"?1:-1)+Rt.length)%Math.max(1,Rt.length),ao()):g.key==="Enter"&&Rt[Ln]?Pl(Rt[Ln].id):g.key==="Escape"&&(jt.value="",Nl(),jt.blur())}),Hl.addEventListener("pointerdown",g=>{let k=g.target.closest("li");k&&(g.preventDefault(),Pl(k.dataset.id))});function io(g){let k=G.nodes.get(g),M=ue(k),T=Qi(g),O=M&&Z.legend.get(M)?.meaning;return`<div class="dl-card" ${M?`style="--k:${e(G.classes[M].hue)}"`:""}><div class="dl-card-top">${M?`<i></i>${e(zl(M))}`:"Step"}<span class="dl-id">${e(pr(g))}</span></div><h2>${e(Ye(g))}</h2>${T?`<div class="dl-sub">${e(T)}</div>`:""}${O?`<div class="dl-mean">${e(O)}</div>`:""}</div>`}function Dl(g,k){return g.length?`<h3>${k==="out"?"Leads to":"Comes from"}</h3><ul class="dl-links">`+g.map(M=>{let T=k==="out"?M.end:M.start;return`<li><button type="button" data-go="${e(T)}"><small title="${e(M.text)}">${e(M.text||(k==="out"?"then":"after"))}</small><span>${e(Ye(T))}</span></button></li>`}).join("")+"</ul>":""}function oo(g,k){if(!u.md)return"";let{key:M,via:T}=fr(g);if(!M)return"";let O=Z.rowsFor(M),j=Z.pathFor(M);if(!O.length&&!j.length)return"";let W=ne=>/^(#|mark)$/i.test(ne),Q=({t:ne,r:ge})=>`<section><header><span>${e(ne.section.replace(/^[\dA-Z]+\.\s*/,""))}</span>${u.file?`<a href="${e(u.file)}#${e(ne.anchor)}" target="_blank" rel="noopener" title="Open this part of the doc">Open</a>`:""}</header><dl class="dl-kv">${ge.map((ve,$e)=>ve&&!W(ne.headers[$e]??"")?`<dt>${e(ne.headers[$e]??"")}</dt><dd>${t(ve)}</dd>`:"").join("")}</dl></section>`;return`<h3>From the doc${T?`, via ${e(M)}`:""}</h3><div class="dl-src">`+(j.length?`<section><header><span>The path</span></header><ul class="dl-steps">${j.map(ne=>`<li>${t(ne)}</li>`).join("")}</ul></section>`:"")+O.slice(0,k).map(Q).join("")+"</div>"+(O.length>k?`<button type="button" class="dl-more" data-more="1">Show ${O.length-k} more</button>`:"")}nt.addEventListener("click",g=>{let k=g.target.closest("[data-go]");if(k)return fe[z.mode].go(k.dataset.go);g.target.closest("[data-more]")&&(fe[z.mode].cap=99,fe[z.mode].panel())});let fe={},St={sel:null,hov:null};fe.navigate={cap:3,refresh(){let g=St.hov??St.sel,k=[St.sel,St.hov].filter(Boolean);Tn(g?{...Cl(g),sel:k}:{sel:k}),rt.textContent=""},hover(g){It||jt.value||(St.hov=g,this.refresh())},click(g){St.sel=g,this.cap=3,this.refresh(),this.panel()},go(g){this.click(g),hr(g)},background(){St.sel=null,this.refresh(),this.panel()},panel(){let g=St.sel;nt.innerHTML=g?io(g)+Dl(G.out.get(g)??[],"out")+Dl(G.in.get(g)??[],"in")+oo(g,this.cap):'<p class="dl-empty">Hover a step to see what it connects to. Click one to read about it here.</p><div class="dl-tip"><kbd>/</kbd> find \xB7 drag a box to move it \xB7 <kbd>w</kbd> fit width \xB7 <kbd>f</kbd> see it all</div>'},enter(){this.refresh(),this.panel()}};let We={sel:null,scope:$.get("scope","after")},Am=[["near","Next to it"],["after","After"],["before","Before"],["both","Both ways"]];function so(){let g=We.sel;if(We.scope==="near"){let j=Cl(g);return{nodes:new Set(j.nodes),edges:j.edges,after:(G.out.get(g)??[]).map(W=>[W.end,1]),before:(G.in.get(g)??[]).map(W=>[W.start,1])}}let k={nodes:new Map,edges:new Set},M=We.scope!=="before"?R(g,"out"):k,T=We.scope!=="after"?R(g,"in"):k,O=j=>[...j].filter(([W])=>W!==g).sort((W,Q)=>W[1]-Q[1]);return{nodes:new Set([g,...M.nodes.keys(),...T.nodes.keys()]),edges:[...M.edges,...T.edges],after:O(M.nodes),before:O(T.nodes)}}fe.focus={cap:3,refresh(){if(!We.sel){Tn({}),rt.textContent="Click a step to focus on it";return}rt.textContent="";let g=so();Tn({nodes:[...g.nodes],edges:g.edges,how:"hide",sel:[We.sel]})},click(g){this.go(g)},go(g){We.sel=g,this.cap=3,this.refresh(),this.panel();let k=Cm(so().nodes),M=P.boxes.get(g),{w:T,h:O}=kt();k&&Math.min((T-160)/k.w,(O-160)/k.h)>=$n?Lm(k):M&&(F.k=$n,F.x=T/2-(M.x+M.w/2)*F.k,F.y=O*.22-(M.y+M.h/2)*F.k,at(!0))},background(){We.sel=null,this.refresh(),this.panel()},panel(){let g=We.sel;if(!g){nt.innerHTML='<p class="dl-empty">Click a step. Everything that does not relate to it fades, so you read only its part of the flow.</p><div class="dl-tip"><kbd>Esc</kbd> lets go</div>';return}let k=so(),M=(T,O)=>T.length?`<h3>${O} \xB7 ${T.length}</h3><ul class="dl-links">${T.map(([j,W])=>`<li><button type="button" data-go="${e(j)}"><small>${W===1?"next":W+" steps"}</small><span>${e(Ye(j))}</span></button></li>`).join("")}</ul>`:"";nt.innerHTML=io(g)+`<div class="dl-scope" role="group" aria-label="How far to follow">${Am.map(([T,O])=>`<button type="button" data-scope="${T}" aria-pressed="${We.scope===T}">${O}</button>`).join("")}</div>`+M(k.before,"Before it")+M(k.after,"After it")+oo(g,this.cap)},enter(){this.refresh(),this.panel()}},nt.addEventListener("click",g=>{let k=g.target.closest("[data-scope]");k&&(We.scope=k.dataset.scope,$.set("scope",We.scope),fe.focus.go(We.sel))});let oe={at:null,hist:[]},zm=()=>[...G.nodes.keys()].find(g=>!(G.in.get(g)??[]).length)??[...G.nodes.keys()][0];function ql(g){let k=G.out.get(g)??[];if(k.length<2)return 0;let M=new Set(oe.hist),T=O=>(M.has(O.end)?-1e6:0)+(O.text?0:1e3)+R(O.end,"out").nodes.size;return k.reduce((O,j,W)=>T(j)>T(k[O])?W:O,0)}let Om=()=>oe.hist.map((g,k)=>(G.out.get(g)??[]).find(M=>M.end===(oe.hist[k+1]??oe.at))?.id).filter(Boolean);fe.walkthrough={cap:2,refresh(){oe.at??=zm();let g=G.out.get(oe.at)??[];rt.textContent="",Tn({nodes:[...oe.hist,oe.at,...g.map(k=>k.end)],edges:g.map(k=>k.id),trail:Om(),cur:oe.at})},step(g,k=!0){k&&oe.hist.push(oe.at),oe.at=g,this.cap=2,this.refresh(),this.panel(),hr(g)},next(g=ql(oe.at)){let k=G.out.get(oe.at)??[];k[g]&&this.step(k[g].end)},back(){oe.hist.length&&(oe.at=oe.hist.pop(),this.refresh(),this.panel(),hr(oe.at))},toChoice(){for(;oe.hist.length;)if(this.back(),(G.out.get(oe.at)??[]).length>1)return},restart(){oe.hist=[],oe.at=null,this.refresh(),this.panel(),hr(oe.at,1)},click(g){if(g===oe.at)return;let k=(G.out.get(oe.at)??[]).findIndex(M=>M.end===g);k>=0?this.next(k):this.step(g)},go(g){this.step(g)},background(){},panel(){let g=oe.at,k=G.out.get(g)??[],M=ql(g),T=k.length?`<h3>${k.length>1?"Choose what happens":"Then"}</h3><div class="dl-choices">${k.map((O,j)=>`<button type="button" class="dl-choice${k.length>1&&j===M?" dl-main-choice":""}" data-choice="${j}" ${k.length>1&&j===M?'title="The main path" data-key="\u2192"':""}><kbd>${k.length>1?j+1:"\u2192"}</kbd><span>${e(O.text||Ye(O.end))}${O.text?`<small>to ${e(Ye(O.end))}</small>`:""}</span></button>`).join("")}</div>`:'<h3>End of this path</h3><p class="dl-empty">Nothing comes after this step.</p>';nt.innerHTML=`<h3 style="margin-top:0">Step ${oe.hist.length+1}</h3>`+io(g)+T+`<div class="dl-nav"><button type="button" class="dl-btn" data-walk="back" ${oe.hist.length?"":"disabled"}>\u2190 Back</button><button type="button" class="dl-btn" data-walk="choice" ${oe.hist.length?"":"disabled"}>Last choice</button><button type="button" class="dl-btn" data-walk="restart">Start over</button></div>`+oo(g,this.cap)+`<h3>Path so far</h3><div class="dl-trailbar">${[...oe.hist,g].map((O,j,W)=>`<button type="button" data-crumb="${j}" ${j===W.length-1?'aria-current="step"':""} title="${e(Ye(O))}">${e(pr(O))}</button>`).join("")}</div><div class="dl-tip"><kbd>\u2192</kbd> next on the main path \xB7 <kbd>\u2190</kbd> back \xB7 a number picks a branch</div>`},enter(){this.refresh(),this.panel(),oe.at&&hr(oe.at)}},nt.addEventListener("click",g=>{let k=g.target.closest("[data-choice]");if(k)return fe.walkthrough.next(+k.dataset.choice);let M=g.target.closest("[data-walk]");if(M)return{back:()=>fe.walkthrough.back(),choice:()=>fe.walkthrough.toChoice(),restart:()=>fe.walkthrough.restart()}[M.dataset.walk]();let T=g.target.closest("[data-crumb]");if(T&&+T.dataset.crumb<oe.hist.length){let O=+T.dataset.crumb;oe.at=oe.hist[O],oe.hist=oe.hist.slice(0,O),fe.walkthrough.step(oe.at,!1)}});function Il(){let g=P.svg,k=g.cloneNode(!0),M=g.querySelectorAll("*"),T=k.querySelectorAll("*"),O=["fill","stroke","stroke-width","opacity","color","font-family","font-size","font-weight","line-height","background-color","border-radius","box-shadow","rx","ry","display","margin-top"];M.forEach((Q,ne)=>{let ge=getComputedStyle(Q);T[ne].setAttribute("style",O.map(ve=>`${ve}:${ge.getPropertyValue(ve)}`).join(";"))}),k.querySelectorAll(".dl-guides, .dl-ehit").forEach(Q=>Q.remove()),k.classList.remove("dl-dim","dl-hide","dl-ehovering");let j=document.createElementNS("http://www.w3.org/2000/svg","rect"),W=g.viewBox.baseVal;return Object.entries({x:W.x,y:W.y,width:W.width,height:W.height,fill:getComputedStyle(xe).backgroundColor}).forEach(([Q,ne])=>j.setAttribute(Q,ne)),k.prepend(j),k.setAttribute("xmlns","http://www.w3.org/2000/svg"),new XMLSerializer().serializeToString(k)}function Hm(g,k){let M=document.createElement("a");M.href=URL.createObjectURL(g),M.download=k,M.click(),setTimeout(()=>URL.revokeObjectURL(M.href),2e3)}let Nm=()=>(u.name??"diagram").replace(/[^\w.-]+/g,"-");function jl(){return new Promise((g,k)=>{let M=new Image,T=2;M.onload=()=>{let O=document.createElement("canvas");O.width=Math.round(P.W*T),O.height=Math.round(P.H*T);let j=O.getContext("2d");j.scale(T,T),j.drawImage(M,0,0,P.W,P.H),g(O)},M.onerror=()=>k(new Error("the picture would not draw")),M.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Il())})}let Rl=(g,k,M)=>new Promise((T,O)=>g.toBlob(j=>j?T(j):O(new Error("the browser made no image")),k,M));async function Pm(g){let k=new Uint8Array(await(await Rl(g,"image/jpeg",.92)).arrayBuffer()),M=+P.W.toFixed(2),T=+P.H.toFixed(2),O=new TextEncoder,j=[],W=[],Q=0,ne=_=>{let te=typeof _=="string"?O.encode(_):_;j.push(te),Q+=te.length},ge=(_,te)=>{W[_]=Q,ne(`${_} 0 obj
`),te(),ne(`
endobj
`)},ve=`q ${M} 0 0 ${T} 0 0 cm /Im0 Do Q`;ne(`%PDF-1.4
`),ge(1,()=>ne("<< /Type /Catalog /Pages 2 0 R >>")),ge(2,()=>ne("<< /Type /Pages /Kids [3 0 R] /Count 1 >>")),ge(3,()=>ne(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${M} ${T}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>`)),ge(4,()=>ne(`<< /Length ${ve.length} >>
stream
${ve}
endstream`)),ge(5,()=>{ne(`<< /Type /XObject /Subtype /Image /Width ${g.width} /Height ${g.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${k.length} >>
stream
`),ne(k),ne(`
endstream`)});let $e=Q;return ne(`xref
0 6
0000000000 65535 f 
${[1,2,3,4,5].map(_=>String(W[_]).padStart(10,"0")+` 00000 n 
`).join("")}trailer
<< /Size 6 /Root 1 0 R >>
startxref
${$e}
%%EOF
`),new Blob(j,{type:"application/pdf"})}async function Dm(g){let k=Nm()+"."+g,M={svg:"SVG",png:"PNG",pdf:"PDF",md:"Markdown",txt:"text"}[g];yt(`Preparing ${M}\u2026`,!0),await new Promise(T=>requestAnimationFrame(()=>setTimeout(T)));try{let T;g==="svg"?T=new Blob([Il()],{type:"image/svg+xml"}):g==="png"?T=await Rl(await jl(),"image/png"):g==="pdf"?T=await Pm(await jl()):g==="md"?T=new Blob([`${u.name?`# ${u.name}

`:""}\`\`\`mermaid
${u.src.replace(/\n?$/,`
`)}\`\`\`
`],{type:"text/markdown"}):T=new Blob([u.src],{type:"text/plain"}),Hm(T,k),yt(`Saved ${k}`)}catch(T){yt(`${M} failed: ${T.message}. SVG still works`)}}async function qm(g){if(g==="copy"){try{await navigator.clipboard.writeText(u.src),yt("Mermaid copied")}catch{yt("Copy was blocked by the browser")}return}if(g==="reset"){ye={},$.set(Je(),ye),to(),fe[z.mode].refresh(),yt("Boxes back where the layout put them");return}if(g==="expand"){typeof u.expand=="function"?u.expand({...u,compact:!1,expand:!1}):jm();return}if(g==="panel")return _l(h.classList.contains("dl-panel-off"));if(g==="raw")return Im(!h.classList.contains("dl-raw-on"));if(g==="close")return u.onClose?.();u.onTool?.(g,h.querySelector(`[data-act="${g}"]`))}re(".dl-acts").addEventListener("click",g=>{let k=g.target.closest("[data-export]");if(k){Cn(),Dm(k.dataset.export);return}let M=g.target.closest("[data-act]");M&&qm(M.dataset.act)});function Cn(g){h.querySelectorAll(".dl-menu").forEach(k=>{k!==g&&(k.querySelector(".dl-menu-list").hidden=!0,k.querySelector(".dl-menu-btn").setAttribute("aria-expanded","false"))})}h.addEventListener("click",g=>{let k=g.target.closest(".dl-menu-btn");if(k){let M=k.closest(".dl-menu"),T=M.querySelector(".dl-menu-list");if(Cn(M),T.hidden=!T.hidden,k.setAttribute("aria-expanded",String(!T.hidden)),!T.hidden){let O=k.getBoundingClientRect(),j=T.offsetWidth,W=innerHeight-O.bottom>T.offsetHeight+12;Object.assign(T.style,{position:"fixed",top:(W?O.bottom+6:Math.max(8,O.top-6-T.offsetHeight))+"px",left:Math.max(8,Math.min(innerWidth-j-8,M.closest(".dl-opts")?O.left:O.right-j))+"px",right:"auto"})}return}g.target.closest(".dl-menu-list [data-v]")&&Cn()}),document.addEventListener("pointerdown",g=>{g.target.closest?.(".dl-menu")||Cn()},!0),document.addEventListener("scroll",()=>Cn(),!0);function _l(g){h.classList.toggle("dl-panel-off",!g),re('[data-act="panel"]')?.setAttribute("aria-pressed",String(g)),$.set("panel",g)}let Fl=g=>{h.style.setProperty("--dl-panel",Math.round(g)+"px")};$.get("panelW",0)&&Fl($.get("panelW",320)),!S&&$.get("panel",!0)===!1&&_l(!1),re(".dl-resize").addEventListener("pointerdown",g=>{g.preventDefault();let k=re(".dl-main").getBoundingClientRect(),M=g.currentTarget;M.setPointerCapture(g.pointerId),h.classList.add("dl-resizing");let T=j=>Fl(Math.max(240,Math.min(k.width*.6,k.right-j.clientX))),O=()=>{M.removeEventListener("pointermove",T),M.removeEventListener("pointerup",O),h.classList.remove("dl-resizing"),$.set("panelW",parseInt(h.style.getPropertyValue("--dl-panel"),10))};M.addEventListener("pointermove",T),M.addEventListener("pointerup",O)});function Im(g){let k=re(".dl-raw");g&&(k.textContent=u.src),k.hidden=!g,h.classList.toggle("dl-raw-on",g);let M=re('[data-act="raw"]');M.setAttribute("aria-pressed",String(g)),M.title=M.ariaLabel=g?"Show the diagram":"Show the mermaid text"}function jm(){let g=document.createElement("div");g.className="dl-modal";let k=document.createElement("div");g.append(k),document.body.append(g);let M=()=>{g.remove(),document.removeEventListener("keydown",T,!0)},T=O=>{O.key==="Escape"&&!O.target.closest?.("input")&&(O.stopPropagation(),M())};document.addEventListener("keydown",T,!0),g.addEventListener("pointerdown",O=>{O.target===g&&M()}),b(k,{...u,compact:!1,expand:!1,height:"100%"})}function lo(g){fe[g]||(g="navigate"),z.mode=g,$.set("mode",g),h.querySelectorAll(".dl-modes [data-mode]").forEach(k=>k.setAttribute("aria-selected",String(k.dataset.mode===g))),It=null,Ol(),St.hov=null,fe[g].enter()}function Bl(){xe.dataset.style=z.style,h.querySelectorAll("[data-opt]").forEach(g=>g.querySelectorAll("button[data-v]").forEach(k=>k.setAttribute(k.role==="menuitemradio"?"aria-checked":"aria-pressed",String(z[g.dataset.opt]===k.dataset.v))))}async function Kl(g,k){if(z[g]=k,$.set(g,k),Bl(),g!=="style"){if(g==="edges"){for(let M of P.edges.keys())eo(M);La();return}await dn()&&(mr(!1),fe[z.mode].enter())}}h.querySelector(".dl-modes")?.addEventListener("click",g=>{let k=g.target.closest("[data-mode]");k&&lo(k.dataset.mode)}),h.querySelector(".dl-opts").addEventListener("click",g=>{let k=g.target.closest("[data-opt] button[data-v]");k&&Kl(k.closest("[data-opt]").dataset.opt,k.dataset.v)}),re(".dl-zoom").addEventListener("click",g=>{let k=g.target.closest("[data-z]");if(!k)return;let{w:M,h:T}=kt();({in:()=>Mn(M/2,T/2,1.25),out:()=>Mn(M/2,T/2,.8),one:()=>Mn(M/2,T/2,1/F.k),width:()=>no(),all:()=>$l()})[k.dataset.z]()});let Rm=g=>{if(d!==m||!h.isConnected||g.target.closest?.("input, textarea, [contenteditable]")||g.metaKey||g.ctrlKey||g.altKey||S&&!h.contains(document.activeElement)||h.closest(".dl-modal")==null&&document.querySelector(".dl-modal"))return;let{w:k,h:M}=kt(),T=g.key,O=()=>{g.preventDefault(),g.stopPropagation()};if(T==="Escape"&&h.querySelector(".dl-menu-list:not([hidden])")){O(),Cn();return}if(T===p.find&&!S){O(),jt.focus();return}if(T==="Escape"&&(It||St.sel||We.sel)){O(),It?ro(null):fe[z.mode].background();return}if(T===p.all)return O(),$l();if(T===p.width)return O(),no();if(T===p.in||T==="=")return O(),Mn(k/2,M/2,1.25);if(T===p.out)return O(),Mn(k/2,M/2,.8);z.mode==="walkthrough"&&(T==="ArrowRight"||T===" "?(O(),fe.walkthrough.next()):T==="ArrowLeft"||T==="Backspace"?(O(),fe.walkthrough.back()):/^[1-9]$/.test(T)&&(O(),fe.walkthrough.next(+T-1)))};document.addEventListener("keydown",Rm,!0),new MutationObserver(()=>{if(!h.isConnected)return;let g=h.dataset.tone;tt(),!G.flow&&g!==h.dataset.tone?dn().then(k=>k&&mr(!1)):La()}).observe(de,{attributes:!0,attributeFilter:["data-theme"]}),new ResizeObserver(()=>{P.svg&&Ca()}).observe(xe);function mr(g){if(!S){let{w:O,h:j}=kt(),W=Math.min(1.15,(O-64)/P.W,(j-120)/P.H);return W<$n?no(g):(F.k=W,F.x=(O-P.W*W)/2,F.y=56+(j-120-P.H*W)/2,at(g))}let k=xe.clientWidth,M=Math.max($n,Math.min(1,(k-32)/P.W)),T=Math.min(Math.round(P.H*M+32),Math.round(innerHeight*.7));h.style.setProperty("--dl-height",`${T+re(".dl-top").offsetHeight+2}px`),F.k=M,F.x=Math.max(16,(k-P.W*M)/2),F.y=16,at(g)}function co(g){xe.querySelector(".dl-msg")?.remove(),xe.insertAdjacentHTML("beforeend",`<div class="dl-msg">Could not render this diagram: ${e(g?.message??g)}</div>`),u.onError?.(g)}return(async()=>{try{await H()}catch(M){co(M);return}let g=re(".dl-subtitle"),k=(M,T)=>`${M} ${T}${M===1?"":"s"}`;g&&(g.textContent=[u.subtitle,G.flow?`${k(G.nodes.size,"step")}, ${k(G.edges.length,"link")}`:"Mermaid diagram"].filter(Boolean).join(" \xB7 ")),Bl(),await dn()&&(mr(!1),lo(z.mode)),h.dataset.ready="1",u.onReady?.(P.svg)})(),{root:h,setMode:lo,setOpt:Kl,view:z,fit:()=>mr(!0)}}window.MermaidLab={mount:b}})();var lh=1280,mw=2400,uw=12,gw=e=>typeof e=="number"&&e>=0&&e<=1;function Fi(e){return Array.isArray(e)?e.filter(t=>!!t&&[t.x,t.y,t.w,t.h].every(gw)&&t.x+t.w<=1.001&&t.y+t.h<=1.001).slice(0,uw).map(t=>({x:t.x,y:t.y,w:t.w,h:t.h,label:typeof t.label=="string"?t.label:void 0})):[]}function fh(e,t){let n=typeof t=="string"?t:t?.src;if(typeof n!="string")return null;let r=/\.html?$/i.test(n),a=typeof t=="object"&&!r?Fi(t.marks):[],i=typeof t=="object"&&typeof t.caption=="string"?t.caption.trim():"",o=s=>({...s,...a.length?{marks:a}:{},...i?{caption:i}:{}});return/^https?:\/\//.test(n)?r?null:o({src:n,name:n.split("/").pop()||n,kind:"img"}):!n||n.startsWith("/")||n.split(/[\\/]/).includes("..")||/^[a-z]+:/i.test(n)?null:o({src:e+n.split("/").map(encodeURIComponent).join("/"),name:n,kind:r?"html":"img"})}var fa=e=>`<span class="fe-dv-marks" aria-hidden="true">${e.map((t,n)=>`<span class="fe-dv-mark" style="--x:${t.x};--y:${t.y};--w:${t.w};--h:${t.h}"${t.label?` title="${y(t.label)}"`:""}><b>${n+1}</b></span>`).join("")}</span>`,vw=e=>e.some(t=>t.label)?`<div class="fe-dv-mark-key">${e.map((t,n)=>`<span><b>${n+1}</b>${y(t.label??"")}</span>`).join("")}</div>`:"";function bw(e){let t=(e.caption?`<span class="fe-dv-caption">${y(e.caption)}</span>`:"")+(e.marks?vw(e.marks):"");return t?`<figcaption>${t}</figcaption>`:""}function ww(e,t){let n=t.offsetParent;if(!n||!e.naturalWidth)return;let r=e.getBoundingClientRect(),a=n.getBoundingClientRect(),i=getComputedStyle(e).objectFit,o=i==="cover",s=Math[o?"max":"min"](r.width/e.naturalWidth,r.height/e.naturalHeight,...i==="scale-down"?[1]:[]),l=e.naturalWidth*s,d=e.naturalHeight*s;t.style.left=`${r.left-a.left+n.scrollLeft+(r.width-l)/2}px`,t.style.top=`${r.top-a.top+n.scrollTop+(o?0:(r.height-d)/2)}px`,t.style.width=`${l}px`,t.style.height=`${d}px`}function xw(e,t){let n=()=>ww(e,t);e.complete?n():e.addEventListener("load",n,{once:!0}),new ResizeObserver(n).observe(e)}var wt=(e,t,n,r="")=>`<button type="button" class="btn" data-icon data-size="sm" data-media="${e}" title="${y(n)}" aria-label="${y(n)}"${r}>${t}</button>`;function or(e,{compare:t=!1,tone:n="",lead:r=!1}={}){let a=e.kind==="html"?`<div class="fe-dv-frame"><iframe sandbox="allow-scripts" src="${y(e.src)}" title="${y(e.name)}" loading="lazy" tabindex="-1"></iframe></div>`:`<img src="${y(e.src)}" alt="${y(e.name)}" loading="lazy">${e.marks?fa(e.marks):""}`;return`<figure class="fe-dv-media" data-kind="${e.kind}" data-src="${y(e.src)}" data-name="${y(e.name)}"${n?` data-tone="${n}"`:""}${r?" data-lead":""}${e.marks?` data-marks="${y(JSON.stringify(e.marks))}"`:""}>
    ${a}
    <span class="fe-dv-media-acts">
      ${e.marks?wt("marks",A.eye,"Show or hide the marks",' aria-pressed="true"'):""}
      ${e.kind==="img"?wt("zoom",A.zoomIn,"Grow to the full row, or shrink back"):""}
      ${wt("focus",A.size,"Open large; \u2190 \u2192 go to the next")}
      ${t?wt("compare",kr.column,"Compare with another side by side",' aria-pressed="false"'):""}
    </span>
    ${bw(e)}
  </figure>`}function ph(e){return e.length?`<div class="fe-dv-strip" data-media-set>${e.map(t=>or(t)).join("")}</div>`:""}var yw=e=>[...e.querySelectorAll(".fe-dv-media")],el=e=>{let t=e.dataset.marks?Fi(JSON.parse(e.dataset.marks)):[],n=e.closest("[data-media-choice]"),r=n?{code:n.dataset.mediaChoice,num:n.dataset.mediaNum??n.dataset.mediaChoice,label:Cf(n.dataset.mediaChoice,n.dataset.mediaName??""),rec:"mediaRec"in n.dataset}:void 0;return{src:e.dataset.src,name:e.dataset.name,kind:e.dataset.kind,...t.length?{marks:t}:{},...r?{cat:r}:{}}},kw=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";function Sw(e){let t=!e.classList.contains("zoomed");e.classList.toggle("zoomed",t);let n=e.closest("[data-media-label]");n?.classList.toggle("zoomed",!!n.querySelector(".fe-dv-media.zoomed")),t&&requestAnimationFrame(()=>e.scrollIntoView({block:"nearest",behavior:kw()}))}function hh(e){let t=[...e.querySelectorAll(".zoomed")];return t.forEach(n=>n.classList.remove("zoomed")),t.length>0}var kn=null,tl=!0;function mh(e,t){tl=t,e.classList.toggle("marks-off",!t)}pe("dp-view-step",e=>kn?.step?.(e==="\u2190"?-1:1),()=>!!kn?.layer.open);function uh(e,t){let n=document.createElement("div");return n.className="fe-dlg fe-dv-view",n.innerHTML=`<div class="fe-dlg-bg scrim"></div>
    <div class="panel fe-dv-view-box" role="dialog" aria-label="${y(t)}" tabindex="-1">
      <header class="bar fe-dv-view-head"><span class="fe-dv-view-titles"><b class="fe-dv-view-title">${y(e)}</b><span class="fe-dv-view-sub" hidden></span></span><span class="fe-dv-view-tools"></span>${wt("close",A.close,"Close (Esc)")}</header>
      <div class="fe-dv-view-body"></div>
    </div>`,(document.getElementById("fe")??document.body).append(n),{root:n,body:n.querySelector(".fe-dv-view-body"),head:n.querySelector(".fe-dv-view-head")}}function gh(e,t){let n=Pe(e,{kind:"dialog",place:"none",focus:e.querySelector(".fe-dv-view-box"),backdrop:e.querySelector(".fe-dlg-bg"),onClose:()=>{e.remove(),kn=null,t?.()}});return e.querySelector('[data-media="close"]').addEventListener("click",()=>n.close("api")),n}var Ew=hn("bfb-dv-rail-w",0);function $w(e,t=!1){let n=[];e.forEach((a,i)=>{let o=n[n.length-1];o&&o.cat?.code===a.cat?.code?o.at.push(i):n.push({cat:a.cat,at:[i]})});let r=a=>{let i=e[a];return`<button type="button" class="fe-dv-thumb" data-at="${a}" title="${y(i.name)}" aria-label="${y(`${i.cat?`${i.cat.label}: `:""}${i.name}`)}">${i.kind==="img"?`<img src="${y(i.src)}" alt="" loading="lazy" draggable="false">`:`<span class="fe-dv-thumb-mock">${y(i.name)}</span>`}</button>`};return n.map(a=>`<section class="fe-dv-rail-grp"${a.cat?` data-code="${y(a.cat.code)}"`:""}>
      ${a.cat?`<header class="fe-dv-rail-head" title="${y(a.cat.label)}">${t?`<button type="button" class="fe-dv-rail-pick" role="radio" aria-checked="false" data-pick="${y(a.cat.code)}" title="Choose ${y(a.cat.label)}"><kbd class="fe-dp-num">${y(a.cat.num)}</kbd><span class="fe-dv-rail-name">${yo(Ct(a.cat.label).key)}</span></button>`:`<kbd class="fe-dp-num">${y(a.cat.num)}</kbd><span class="fe-dv-rail-name">${yo(Ct(a.cat.label).key)}</span>`}</header>`:""}
      <div class="fe-dv-rail-thumbs">${a.at.map(r).join("")}</div>
    </section>`).join("")}function dh(e,t,n,r){kn?.layer.close("replaced");let{root:a,body:i,head:o}=uh("","Large view"),s=document.createElement("nav"),l=document.createElement("div"),d=document.createElement("div"),p=document.createElement("div");if(l.className="fe-dv-view-row",d.className="fe-dv-view-main",p.className="fe-dv-choice",i.replaceWith(l),e.length>1){let E=document.createElement("div");E.className="fe-dv-rail-pane",s.className="fe-dv-rail",s.setAttribute("aria-label","Everything in this set"),s.innerHTML=$w(e,!!r?.querySelector('input[type="radio"]')),E.innerHTML=Hf,E.prepend(s),l.append(E),Nf(E,{width:Ew,min:120,label:"Resize the pictures"})}d.append(p,i),l.append(d),r&&Of(s,d,r);let c=r?zf(r):null,f=o.querySelector(".fe-dv-view-title"),v=o.querySelector(".fe-dv-view-sub");c&&(f.innerHTML=`<span class="badge" data-size="sm" data-tone="quiet">${y(c.id)}</span> <span class="fe-dv-view-name">${y(c.title)}</span>`,f.title=c.title,v.textContent=v.title=c.sub,v.hidden=!c.sub);let x=null,b,h=e.some(E=>E.marks);o.querySelector(".fe-dv-view-tools").innerHTML=(h?wt("marks",A.eye,"Show or hide the marks",' aria-pressed="true"'):"")+(e.length>1?`${wt("prev",A.prev,"Previous (\u2190)")}<span class="fe-dv-view-at"></span>${wt("next",A.next,"Next (\u2192)")}`:"");let u=o.querySelector(".fe-dv-view-at"),m=o.querySelector('[data-media="marks"]');a.classList.toggle("marks-off",!tl),m?.setAttribute("aria-pressed",String(tl));let w=t,S=()=>{let E=e[w];u&&(u.textContent=`${w+1} of ${e.length}`),p.hidden=!E.cat&&!c,E.cat?p.innerHTML=Af(E.cat,E.name):c?p.innerHTML=`<p class="fe-dv-choice-tx">${y(E.name)}</p>`:f.textContent=E.name,s.querySelectorAll(".fe-dv-thumb").forEach(L=>{L.dataset.at===String(w)?(L.setAttribute("aria-current","true"),L.scrollIntoView({block:"nearest"})):L.removeAttribute("aria-current")}),i.dataset.kind=E.kind,m&&(m.hidden=!E.marks),x&&(b=x.state()),x=null,E.kind==="html"?i.innerHTML=`<iframe class="fe-dv-view-frame" sandbox="allow-scripts" src="${y(E.src)}" title="${y(E.name)}"></iframe>`:(i.innerHTML='<div class="fe-ql-imgwrap"></div>',x=Za(i.firstElementChild,{href:E.src,name:E.name,path:decodeURIComponent(new URL(E.src,location.href).pathname),notify:n,start:b,openMore:typeof chrome>"u"||!chrome.runtime?.id?void 0:L=>ji(L,decodeURIComponent(new URL(E.src,location.href).pathname),!1,Ii(Gt()),n),openNative:L=>typeof chrome>"u"||!chrome.runtime?.id?Promise.resolve(!1):new Promise(C=>chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:"com.better_file_browser.ghostty",payload:{action:"open_file",path:L}},N=>C(!chrome.runtime.lastError&&!!N?.ok&&N.response?.success===!0)))}),E.marks&&i.querySelector(".fe-ql-imgsizer")?.insertAdjacentHTML("beforeend",fa(E.marks)))},$=E=>{e.length>1&&(w=(w+E+e.length)%e.length,S())};o.querySelector('[data-media="prev"]')?.addEventListener("click",()=>$(-1)),o.querySelector('[data-media="next"]')?.addEventListener("click",()=>$(1)),s.addEventListener("click",E=>{let L=E.target.closest(".fe-dv-thumb");L&&(w=Number(L.dataset.at),S())}),a.addEventListener("wheel",E=>{(E.ctrlKey||E.metaKey)&&E.preventDefault()},{passive:!1}),m?.addEventListener("click",()=>{let E=a.classList.toggle("marks-off");m.setAttribute("aria-pressed",String(!E))}),S(),kn={layer:gh(a),step:$}}function Mw(e,t,n,r){kn?.layer.close("replaced");let{root:a,body:i,head:o}=uh(`${n[0]}  \xB7  ${n[1]}`,"Compare two");o.querySelector(".fe-dv-view-tools").innerHTML=wt("out",A.zoomOut,"Zoom out both")+wt("fit",A.fit,"Fit both")+wt("in",A.zoomIn,"Zoom in both"),i.classList.add("fe-dv-compare"),i.innerHTML=[e,t].map((c,f)=>`<section class="fe-dv-cmp-pane" data-kind="${c.kind}">
      <div class="fe-dv-cmp-label">${y(n[f])}</div>
      <div class="fe-dv-cmp-scroll">${c.kind==="html"?`<iframe sandbox="allow-scripts" src="${y(c.src)}" title="${y(c.name)}"></iframe>`:`<span class="fe-dv-pic"><img src="${y(c.src)}" alt="${y(c.name)}">${c.marks?fa(c.marks):""}</span>`}</div>
    </section>`).join("");let s=[...i.querySelectorAll(".fe-dv-cmp-scroll")],l=1,d=c=>{l=Math.min(8,Math.max(1,c)),s.forEach(f=>f.style.setProperty("--zoom",String(l)))};o.querySelector(".fe-dv-view-tools").addEventListener("click",c=>{let f=c.target.closest("[data-media]")?.dataset.media;f==="in"?d(l*1.5):f==="out"?d(l/1.5):f==="fit"&&d(1)});let p=!1;for(let c of s)c.addEventListener("scroll",()=>{if(p)return;p=!0;let f=c.scrollLeft/Math.max(1,c.scrollWidth-c.clientWidth),v=c.scrollTop/Math.max(1,c.scrollHeight-c.clientHeight);for(let x of s)x!==c&&(x.scrollLeft=f*(x.scrollWidth-x.clientWidth),x.scrollTop=v*(x.scrollHeight-x.clientHeight));requestAnimationFrame(()=>{p=!1})});i.style.setProperty("--mock-tall",`${mw}px`),kn={layer:gh(a,r)}}var ch=e=>[...e.querySelectorAll(".fe-md img")].filter(t=>!t.closest(".fe-dv-media, a"));function vh(e,t){let n=new ResizeObserver(o=>{for(let s of o)s.target.style.setProperty("--scale",String(s.contentRect.width/lh))});e.querySelectorAll(".fe-dv-frame").forEach(o=>{o.style.setProperty("--mock-w",`${lh}px`),n.observe(o)}),e.querySelectorAll(".fe-dv-media[data-marks]").forEach(o=>{let s=o.querySelector("img"),l=o.querySelector(".fe-dv-marks");s&&l&&xw(s,l)});for(let o of ch(e))o.classList.add("fe-dv-prose-img"),o.title||="Open large";let r=[],a=()=>{r.splice(0).forEach(o=>o.querySelector('[data-media="compare"]')?.setAttribute("aria-pressed","false"))},i=o=>o.closest("[data-media-label]")?.dataset.mediaLabel||o.dataset.name;e.addEventListener("click",o=>{let s=o.target,l=s.closest("img.fe-dv-prose-img");if(l){o.preventDefault(),o.stopPropagation();let c=ch(e);dh(c.map(f=>({src:f.src,name:f.alt||decodeURIComponent(f.src.split("/").pop()||""),kind:"img"})),c.indexOf(l),t);return}let d=s.closest(".fe-dv-media");if(!d||e.dataset.desk)return;let p=s.closest("[data-media]")?.dataset.media??(d.dataset.kind!=="img"?"":d.closest(".fe-dv-stage")?"focus":"zoom");if(o.preventDefault(),o.stopPropagation(),!!p){if(p==="marks"){let c=d.classList.toggle("marks-off");d.querySelector('[data-media="marks"]').setAttribute("aria-pressed",String(!c))}else if(p==="zoom")Sw(d);else if(p==="focus"){let c=yw(d.closest("[data-media-set]")??d);dh(c.map(el),c.indexOf(d),t,d.closest(".fe-dp-card"))}else if(p==="compare"){let c=r.indexOf(d);if(c>=0){r.splice(c,1),d.querySelector('[data-media="compare"]').setAttribute("aria-pressed","false");return}if(r[0]&&r[0].closest("[data-media-set]")!==d.closest("[data-media-set]")&&a(),r.push(d),d.querySelector('[data-media="compare"]').setAttribute("aria-pressed","true"),r.length===2){let[f,v]=r;Mw(el(f),el(v),[i(f),i(v)],a)}}}},!0)}var bh=/^(light|dark)$/i,wh=/^(\d{3,4}|phone|mobile|tablet|desktop|narrow|wide)$/i,Bi=e=>e.charAt(0).toUpperCase()+e.slice(1);function ln(e){let t=e.map(o=>{let s=o.split("/").pop().replace(/\.\w+$/,"").split(/[-_ .]+/).filter(Boolean);return{theme:s.find(l=>bh.test(l))?.toLowerCase()??"",size:s.find(l=>wh.test(l))?.toLowerCase()??"",rest:s.filter(l=>!bh.test(l)&&!wh.test(l))}}),n=new Set(t.map(o=>o.rest.join(" "))).size,r=0;for(;n>1&&t.every(o=>o.rest.length>r+1&&o.rest[r]===t[0].rest[r]);)r++;let a=o=>t.map(s=>{let l=o||s.rest.length<=r+1||!/^[a-z]?\d{1,3}$/i.test(s.rest[r])?r:r+1;return{theme:s.theme,size:s.size,screen:Bi(s.rest.slice(l).join(" ")||"Screen")}}),i=a(!1);return new Set(i.map(o=>JSON.stringify(o))).size===e.length?i:a(!0)}function nl(e){let t=ln(e);return t.map(n=>n.theme&&t.some(r=>r.theme&&r.theme!==n.theme&&r.screen===n.screen&&r.size===n.size)?n.theme:"")}var rl=()=>`<span class="fe-dv-stage-vars fe-dv-tone" role="group" aria-label="Light or dark pictures">
    <button type="button" class="btn" data-icon data-size="sm" data-tone-set="light" aria-pressed="false" title="Light pictures" aria-label="Light pictures">${A.appearance}</button><button type="button" class="btn" data-icon data-size="sm" data-tone-set="dark" aria-pressed="false" title="Dark pictures" aria-label="Dark pictures">${A.moon}</button></span>`;function Sn(e,t){let n=e.map((o,s)=>({s:o,i:s})).filter(o=>o.s.of===t.of),r=n.filter(o=>o.s.screen===t.screen),a=r.length||!t.of?r:n,i=o=>(t.theme&&o.theme===t.theme?2:0)+(t.size&&o.size===t.size?1:0);return a.reduce((o,s)=>i(s.s)>i(o.s)?s:o,a[0])?.i??0}function Ki(e){return e.length<2?ph(e):kh(e,ln(e.map(t=>t.name)),e.map(t=>or(t)).join(""))}function xh(e){let t=e.filter(r=>r.media.length).map(r=>ln(r.media.map(a=>a.name))),n=t.map(r=>new Set(r.map(a=>a.screen)));return t.length>1&&t.every((r,a)=>r.length>2&&new Set(r.map(i=>JSON.stringify(i))).size===r.length&&[...n[a]].filter(i=>n[0].has(i)).length*2>=Math.min(n[a].size,n[0].size))}function yh(e){let t=e.filter(n=>n.media.length);return kh(t.flatMap(n=>n.media),t.flatMap(n=>ln(n.media.map(r=>r.name)).map(r=>({...r,of:n.code}))),t.map(n=>`<div class="fe-dv-stage-of" data-media-label="${y(`${n.code} \xB7 ${n.label}`)}" data-media-choice="${y(n.code)}" data-media-name="${y(n.label)}" data-media-num="${e.indexOf(n)+1}"${n.rec?" data-media-rec":""}>${n.media.map(r=>or(r,{compare:!0})).join("")}</div>`).join(""))}function kh(e,t,n){let r=[...new Set(t.map(a=>a.screen))];return`<div class="fe-dv-stage" data-media-set data-shots="${y(JSON.stringify(t))}">
    <div class="fe-dv-stage-view">${n}</div>
    <div class="fe-dv-stage-cap">
      ${t[0].of?'<span class="fe-dv-stage-choice"></span>':""}
      <b class="fe-dv-stage-name"></b><span class="fe-dv-stage-at"></span>
      <span class="fe-dv-stage-vars" data-var="size" role="group" aria-label="Width"></span>
      ${r.length>1?`<button type="button" class="btn" data-icon data-size="sm" data-stage="-1" title="Previous screen (\u2190)" aria-label="Previous screen">${A.prev}</button><button type="button" class="btn" data-icon data-size="sm" data-stage="1" title="Next screen (\u2192)" aria-label="Next screen">${A.next}</button>`:""}
    </div>
    ${r.length>1?`<div class="fe-dv-stage-rail">${r.map(a=>{let i=e[t.findIndex(o=>o.screen===a)];return`<button type="button" class="fe-dv-stage-pick" data-screen="${y(a)}" title="${y(a)}">${i.kind==="img"?`<img src="${y(i.src)}" alt="" loading="lazy" draggable="false">`:`<span class="fe-dv-thumb-mock">${A.file}</span>`}<span>${y(a)}</span></button>`}).join("")}</div>`:""}
  </div>`}function Sh(e,t){let n=[...e.querySelectorAll(".fe-dv-stage")],r=new Map(n.map(f=>[f,JSON.parse(f.dataset.shots)])),a=new Map,i=new Map,o=()=>t.dataset.theme==="light"?"light":"dark",s=o();function l(f,v){let x=r.get(f),b=x[v];a.set(f,v);let h=[...f.querySelectorAll(".fe-dv-stage-view .fe-dv-media")];h.forEach((E,L)=>E.classList.toggle("on",L===v));let u=x.filter(E=>E.of===b.of),m=[...new Set(u.map(E=>E.screen))],w=f.querySelector(".fe-dv-stage-choice");w&&(w.textContent=w.title=h[v].closest("[data-media-name]").dataset.mediaName);for(let E of new Set(x.map(L=>L.of)))if(E!==b.of){let L=h[Sn(x,{...b,of:E})]?.querySelector("img");L&&(L.loading="eager")}f.querySelector(".fe-dv-stage-name").textContent=b.screen,f.querySelector(".fe-dv-stage-at").textContent=m.length>1?`${m.indexOf(b.screen)+1} of ${m.length}`:"";let S=f.querySelector('[data-var="size"]'),$=[...new Set(u.filter(E=>E.screen===b.screen).map(E=>E.size).filter(Boolean))];S.hidden=$.length<2,S.innerHTML=$.length<2?"":$.map(E=>{let L=u.some(C=>C.screen===b.screen&&C.size===E&&C.theme===b.theme);return`<button type="button" class="btn" data-size="sm" data-value="${y(E)}" aria-pressed="${E===b.size}" title="${L?Bi(E):`${Bi(E)}, in another theme`}">${Bi(E)}</button>`}).join(""),f.querySelectorAll(".fe-dv-stage-pick").forEach(E=>{let L=E.dataset.screen===b.screen;E.hidden=!m.includes(E.dataset.screen);let C=E.querySelector("img"),N=h[Sn(x,{screen:E.dataset.screen,theme:s||b.theme,size:"",of:b.of})]?.dataset.src;C&&N&&C.getAttribute("src")!==N&&(C.src=N),L?E.setAttribute("aria-current","true"):E.removeAttribute("aria-current");let z=E.parentElement;L&&(E.offsetLeft<z.scrollLeft||E.offsetLeft+E.offsetWidth>z.scrollLeft+z.clientWidth)&&(z.scrollLeft=E.offsetLeft-z.clientWidth/2+E.offsetWidth/2)})}let d=(f,v)=>{let x=r.get(f),b=x[a.get(f)];i.set(f,v),l(f,Sn(x,{screen:v,theme:s||b.theme,size:b.size,of:b.of}))};function p(f,v){let x=r.get(f),b=x[a.get(f)],h=[...new Set(x.filter(m=>m.of===b.of).map(m=>m.screen))],u=h.indexOf(b.screen);d(f,h[(u+v+h.length)%h.length])}let c=f=>{s=f,e.dataset.tone=f,e.querySelectorAll("[data-tone-set]").forEach(v=>v.setAttribute("aria-pressed",String(v.dataset.toneSet===f)));for(let v of n)a.has(v)&&d(v,r.get(v)[a.get(v)].screen)};c(s),new MutationObserver(()=>{o()!==s&&c(o())}).observe(t,{attributes:!0,attributeFilter:["data-theme"]});for(let f of n){let v=r.get(f);l(f,Sn(v,{...v[0],theme:s}))}return e.addEventListener("click",f=>{let v=f.target,x=v.closest(".fe-dv-stage"),b=v.closest("[data-tone-set]");if(b){c(b.dataset.toneSet);return}if(!x)return;let h=v.closest("[data-stage]"),u=v.closest(".fe-dv-stage-pick"),m=v.closest(".fe-dv-stage-vars [data-value]");if(h)p(x,Number(h.dataset.stage));else if(u)d(x,u.dataset.screen);else if(m){let w=r.get(x),S=w[a.get(x)],$=m.dataset.value,E=w.findIndex(L=>L.of===S.of&&L.screen===S.screen&&L.size===$&&L.theme===S.theme);l(x,E>=0?E:w.findIndex(L=>L.of===S.of&&L.screen===S.screen&&L.size===$)),x.querySelector(`[data-var="size"] [data-value="${CSS.escape($)}"]`)?.focus()}}),{step(f,v){let x=f.querySelector(".fe-dv-stage");return!x||!x.querySelector(".fe-dv-stage-rail")?!1:(p(x,v),!0)},choose(f,v){let x=f.querySelector(".fe-dv-stage"),b=x&&r.get(x);if(!x||!b?.some(u=>u.of===v))return;let h=b[a.get(x)];h.of!==v&&l(x,Sn(b,{screen:i.get(x)??h.screen,theme:s||h.theme,size:h.size,of:v}))}}}var Eh=2,En=(e,t=3)=>`<div class="fe-dv-clamp" style="--lines:${t}"><div class="fe-dv-clamp-in">${e}</div><button type="button" class="btn fe-dv-more" data-size="sm" aria-expanded="false" hidden>${A.chevronDown}More</button></div>`;function $h(e){let t=r=>{if(r.classList.contains("open"))return;let a=r.querySelector(".fe-dv-clamp-in");if(r.classList.remove("whole"),!a.clientHeight)return;let i=a.scrollHeight-a.clientHeight,o=parseFloat(getComputedStyle(a.querySelector("p, li")??a).lineHeight)||20;r.classList.toggle("whole",i>1&&i<=o*(Eh+.5)),r.querySelector(".fe-dv-more").hidden=i<=o*(Eh+.5)},n=new ResizeObserver(r=>r.forEach(a=>t(a.target.parentElement)));e.querySelectorAll(".fe-dv-clamp-in").forEach(r=>n.observe(r)),e.addEventListener("click",r=>{let a=r.target.closest(".fe-dv-more");if(!a)return;r.stopPropagation();let o=a.closest(".fe-dv-clamp").classList.toggle("open");a.innerHTML=A.chevronDown+(o?"Less":"More"),a.setAttribute("aria-expanded",String(o))})}var Wi=e=>e.group||"Your input",xt=(e,t)=>!e.accept?.length||e.accept.includes(t),pa=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,Mh=(e,t)=>t.kind==="audio"&&t.line!==void 0&&t.line<(e.prompts?.length??0),al=(e,t,n,r,a="")=>`<button type="button" class="btn" data-icon data-size="sm"${a?` data-tone="${a}"`:""} data-cap="${e}" data-n="${t}" title="${y(r)}" aria-label="${y(r)}">${n}</button>`,Th=(e,t,n)=>`<span class="fe-dp-cap-acts">
    <button type="button" class="btn" data-size="sm" data-cap="play" data-n="${e.n}" aria-pressed="${n}" title="${y(`${n?"Stop":"Play"} ${t}${e.mic?`. ${e.mic}`:""}`)}">${n?A.stop:A.play}<span>${e.seconds===void 0?"Play":pa(Math.max(1,Math.round(e.seconds)))}</span></button>
    ${al("redo",e.n,A.reset,`Record ${t} again`)}${al("drop",e.n,A.trash,`Delete ${t}`,"danger")}</span>`,Lh=(e,t)=>e.words?`<q class="fe-dp-cap-heard">${y(e.words)}</q>`:t.has(il(e))?'<span class="fe-dp-cap-heard" data-state="loading">Reading</span>':e.words===""?'<span class="fe-dp-cap-heard">No words</span>':"",il=e=>`${e.id}/${e.n}`;function ol(e,t,n,r,a=new Set){return(e.prompts??[]).map((i,o)=>{let s=t.find(l=>l.line===o&&l.kind==="audio");return`<li class="fe-dp-cap-line" data-line="${o}"${o===n?' aria-current="step"':""}${s?" data-got":""}>
      <kbd class="fe-dp-num">${o+1}</kbd><span class="fe-dp-cap-words">${y(i)}</span>${s?Th(s,`line ${o+1}`,r===s.n)+Lh(s,a):""}</li>`}).join("")}function Ch(e,t,n,r,a=new Set){let i=0;return t.filter(o=>!Mh(e,o)).map(o=>{let s=o.name||(o.kind==="audio"?`Take ${++i}`:o.file.split("/").pop()),l=y(n+o.file);return o.kind==="audio"?`<li class="fe-dp-cap-item">${A.mic}<span class="fe-dp-cap-name">${y(s)}</span>${Th(o,s,r===o.n)}${Lh(o,a)}</li>`:`<li class="fe-dp-cap-item">${o.kind==="image"?`<img src="${l}" alt="" loading="lazy">`:A.file}<a class="fe-dp-cap-name" href="${l}" target="_blank" rel="noopener">${y(s)}</a>
      <span class="fe-dp-cap-size">${y(ot(o.bytes))}</span><span class="fe-dp-cap-acts">${al("drop",o.n,A.trash,`Delete ${s}`,"danger")}</span></li>`}).join("")}function Ah(e,t){let n=t.takes.filter(i=>i.id===e.id),r=!!t.texts[e.id]?.trim();if(n.length&&!r&&n.every(i=>Mh(e,i)))return`${new Set(n.map(i=>i.line)).size}/${e.prompts.length}`;let a=n.length+(r?1:0);return a?String(a):""}function zh(e,t){let n=xt(e,"audio"),r=n||xt(e,"image")||xt(e,"file"),a=xt(e,"file")?"":[xt(e,"image")?"image/*":"",n?"audio/*":""].filter(Boolean).join(",");return`<article class="card fe-dp-card" data-id="${y(e.id)}" data-kind="capture" tabindex="-1">
    <header class="fe-dp-card-head"><h3 class="fe-dp-q">${y(e.title||e.id)}</h3><span class="badge fe-dp-cap-tally" data-size="sm" data-tone="quiet"${e.optional?"":" hidden"}>${e.optional?"Optional":""}</span></header>
    ${t}
    ${e.prompts?.length?`<ol class="fe-dp-cap-lines">${ol(e,[],0,null)}</ol>`:""}
    ${r?`<div class="fe-dp-cap-tools">
      ${n?`<button type="button" class="btn" data-variant="solid" data-cap="record" title="Record">${A.mic}<span>Record</span></button>
      <span class="fe-dp-cap-live" hidden><i></i><span class="fe-dp-cap-time">0:00</span></span>`:""}
      <button type="button" class="btn" data-variant="outline" data-cap="attach" title="Pick files, or drop or paste them here">${A.attach}<span>Attach</span></button>
      <input type="file" multiple hidden data-cap-files${a?` accept="${a}"`:""}>
      ${n?`<input type="file" hidden data-cap-voice accept="audio/*" capture="user"><span class="fe-dp-cap-mic" hidden>${Vn(`fe-dp-mic-${y(e.id)}`,[],"Microphone","quiet")}</span>`:""}
    </div>`:""}
    <p class="notice" role="status" hidden></p>
    <ul class="fe-dp-cap-kept" hidden></ul>
    ${xt(e,"text")?`<div class="fe-dp-note"><textarea class="tb" data-cap-text rows="2" placeholder="${n?"Or type it":"Type here"}" aria-label="${y(e.title||e.id)}"></textarea>${Bt}</div>`:""}
  </article>`}function Oh(e){let t=new Map;for(let n of e.captures??[])t.set(Wi(n),[...t.get(Wi(n))??[],n]);return t}var ma=(e,t)=>`<div class="fe-dp-md">${$t(Pr(e).replace(/([^\n])\n(?!\n)/g,`$1  
`),t)}</div>`,Tw=e=>/[─│┌┐└┘├┤═║╭╮╰╯]/.test(e)||/\S {3,}\S/.test(e),Lw=(e,t)=>{let n=Tw(e);return`<div class="fe-dp-preview" data-view="${n?"raw":"md"}">
    <button type="button" class="btn fe-dp-rawbtn" data-size="sm" aria-pressed="${n}" title="Show the text exactly as written, or rendered">${A.fmtCode}Raw</button>
    ${ma(e,t)}
    <pre class="fe-dp-pre">${y(e)}</pre>
  </div>`},ha=(e,t)=>(e??[]).map(n=>fh(t,n)).filter(n=>!!n),Nh=(e,t)=>t?`
  <div class="fe-dp-note" hidden>
    <textarea class="tb" data-note="${y(e)}" rows="2" placeholder="A note for Claude about ${y(e)}" aria-label="Note on ${y(e)}"></textarea>${Bt}
    ${Qo}
  </div>
  <div class="fe-dp-notefoot">
    ${_r(e)}
    <button type="button" class="btn fe-dp-addnote" data-size="sm" data-note-for="${y(e)}" aria-expanded="false" title="Add a note" aria-label="Note on ${y(e)}">${A.comment}<span>Note</span>${A.chevronDown}</button>
  </div>`:"",Cw=e=>{let{key:t,rest:n}=Ct(e);return n?`<b>${y(t)}</b>${Dr(e.slice(t.length))}`:Dr(e)},Aw=(e,t)=>{let n=ln(e.map(a=>a.name)),r=n[t];return n.findIndex(a=>a.theme&&a.theme!==r.theme&&a.screen===r.screen&&a.size===r.size)},Ph=(...e)=>e.some(t=>nl(t.map(n=>n.name)).some(Boolean));function Hh(e,t,n,r,a=!1,i=!1){let o=i?[]:ha(t.images,r),s=nl(o.map(p=>p.name)),l=o.length-s.filter(p=>p).length/2,d=s[0]?Aw(o,0):-1;return`<label class="fe-dp-opt${o.length?" tile":""}${a?" none":""}" data-code="${y(t.code)}" data-media-label="${y(`${t.code} \xB7 ${t.label}`)}" data-media-choice="${y(t.code)}" data-media-name="${y(t.label)}" data-media-num="${n}"${t.rec?" data-media-rec":""} title="Answer code ${y(t.code)}">
      <input type="radio" name="dp-${y(e.id)}" value="${y(t.code)}">
      ${o.length?`<span class="fe-dp-tile-img" style="--rest:${Math.min(3,Math.max(1,l-1))}">${o.map((p,c)=>or(p,{compare:!0,tone:s[c],lead:c===0||c===d})).join("")}</span>`:""}
      <span class="fe-dp-opt-row">
        <kbd class="fe-dp-num">${n}</kbd>
        <span class="fe-dp-opt-tx"><span class="fe-dp-opt-lbl">${Cw(t.label)}</span>${t.why?`<span class="fe-dp-why">${Dr(t.why)}</span>`:""}</span>
        ${t.rec?'<span class="badge fe-dp-rec" data-size="sm" data-tone="quiet">Recommended</span>':""}
      </span>
    </label>`}var zw=e=>e<=3?e:e===4?2:3;function Ow(e,t){if(!e.group)return"";let n=t.groups?.[e.group]?.color;return`<span class="badge fe-dp-dgrp" data-size="sm" data-tone="quiet"${n?` style="--grp:${y(n)}"`:""}>${y(e.group)}</span>`}function Hw(e,t,n,r){let a=ha(e.images,n),i=e.options.map(d=>({code:d.code,label:d.label,rec:!!d.rec,media:ha(d.images,n)})),o=!a.length&&xh(i),s=o?0:e.options.filter(d=>d.images?.length).length,l=e.none?{code:Wn(e),label:e.noneLabel||"None of these"}:null;return`<article class="card fe-dp-card" data-id="${y(e.id)}" data-kind="decision" tabindex="-1">
    <header class="fe-dp-card-head"><span class="badge fe-dp-id" data-tone="quiet">${y(e.id)}</span><h3 class="fe-dp-q">${y(e.question)}</h3>${Ow(e,t)}${Ph(a,...i.map(d=>d.media))?rl():""}</header>
    ${e.context?En(ma(e.context,n),a.length>1||o?6:3):""}
    ${o?yh(i):Ki(a)}
    <div class="fe-dp-opts${s?" gallery":""}"${s?` style="--cols:${zw(s)}"`:""} role="radiogroup" aria-label="${y(e.question)}" data-media-set>
      ${e.options.map((d,p)=>Hh(e,d,p+1,n,!1,o)).join("")}
      ${l?Hh(e,l,e.options.length+1,n,!0):""}
    </div>
    ${Nh(e.id,r)}
  </article>`}function Nw(e,t,n){let r=Object.entries(e.slots??{}),a=ha(e.images,t);return`<article class="card fe-dp-card" data-id="${y(e.id)}" data-kind="section" tabindex="-1">
    <header class="fe-dp-card-head">
      <span class="badge fe-dp-id" data-tone="quiet">${y(e.id)}</span>
      <h3 class="fe-dp-q">${y(e.title||e.id)}</h3>
      ${e.prio?`<span class="badge fe-dp-prio" data-prio="${y(e.prio.toLowerCase())}">${y(e.prio)}</span>`:""}
      ${Ph(a)?rl():""}
      <label class="fe-dp-agree"><span class="fe-dp-agree-lbl">Agree</span>${$f({title:"Agree with this as drafted",label:`Agree with ${e.id}`,checked:!0,small:!0,cls:"fe-dp-agree-sw"})}</label>
    </header>
    ${e.read?En(ma(e.read,t),4):""}
    ${e.pre?Lw(e.pre,t):""}
    ${r.length?`<dl class="fe-dp-slots">${r.map(([i,o])=>`<div class="fe-dp-slot" data-slot="${y(i.toLowerCase())}"><dt>${y(i)}</dt><dd>${Dr(String(o))}</dd></div>`).join("")}</dl>`:""}
    ${Ki(a)}
    ${Nh(e.id,n)}
  </article>`}function sl(e,t,n,r,a){let i=r.groups?.[t];return`<details class="fe-grp fe-dp-grp" data-grp="${y(e)}" open${i?.color?` style="--grp:${y(i.color)}"`:""}>
    <summary class="sect" data-level="group">${Et}${y(t)}<span class="fe-grp-n">${n.length}</span></summary>
    ${i?.context?`<div class="fe-dp-grp-ctx">${En(ma(i.context,a),2)}</div>`:""}
    <div class="fe-grp-body">${n.join("")}</div>
  </details>`}var ll=e=>e.group||"To review";function Dh(e,t){let n=e.notes!==!1,r=[];for(let[o,s]of Oh(e))r.push(sl("c:"+o,o,s.map(l=>zh(l,(l.context?En(ma(l.context,t),4):"")+Ki(ha(l.images,t)))),e,t));let a=e.decisions??[];a.length&&r.push(sl("Decisions","Decisions",a.map(o=>Hw(o,e,t,n)),e,t));let i=new Map;for(let o of e.sections??[]){let s=ll(o);i.has(s)||i.set(s,[]),i.get(s).push(Nw(o,t,n))}for(let[o,s]of i)r.push(sl("s:"+o,o,s,e,t));return r.push(`<div id="fe-dp-none" hidden>${_e("filtered","Nothing changed yet",{actions:[Vo]})}</div>`),n&&r.push(`<section class="card fe-dp-end" id="fe-dp-end">
    <h3 class="fe-dp-q">Notes for Claude</h3>
    <textarea class="tb" id="fe-dp-endnotes" rows="3" placeholder="Anything else Claude should know" aria-label="Notes for Claude"></textarea>${Bt}
    ${Qo}
    <div class="fe-dp-notefoot">${_r(null)}</div>
  </section>`),r.join("")}var I3=Le("bfb-dp-archived-v1",[],Array.isArray);function ua(e,t=Date.now()/1e3){let n=Math.max(0,t-e);return n<60?"just now":n<3600?`${Math.floor(n/60)} min`:n<86400?`${Math.floor(n/3600)} h`:n<86400*14?`${Math.floor(n/86400)} d`:`${Math.floor(n/(86400*7))} w`}var Pw=String.raw`(?=\s*$|\s*[.,:;·(]|\s+(?:since|on|in|with|until|for|and|as|off|by|at|to|through)\b)`,_3=[["not (?:built|started|done|yet)|none yet|built|on staging|staging|open",null],["needs you|blocked on you|waiting on you|on you","needs"],["waiting|running|started|in progress|in review|under way|blocked","waiting"],["ready","ready"],["parked|paused|deferred","parked"],["done|complete|completed|shipped|merged|closed|live|on production|ruled|approved","done"]].map(([e,t])=>[new RegExp(`^(?:${e})${Pw}`,"i"),t]);function qh(e,t,n=t){if(!e.some(a=>a.n))return"";let r=e.filter(a=>a.n).map(a=>`<i data-state="${y(a.state)}" title="${a.n} ${y(a.label)}"></i>`.repeat(a.n)).join("");return`<span class="fe-dv-meter" title="${y(n)}"><span class="fe-dv-bar">${r}</span><span class="fe-dv-meter-n">${y(t)}</span></span>`}var Dw=4,qw=e=>e.length<=2||e.length<=Dw&&/\d/.test(e),Iw=120;function Ih(e,t){let n,r=e.map(a=>{let i=a.group&&a.group!==n?`<li class="fe-dv-outline-grp">${y(a.group)}</li>`:"";n=a.group;let o=!a.quietId&&qw(a.id);return`${i}<li><button type="button" class="row fe-dv-outline-row" data-target="${y(a.id)}" data-state="${y(a.state??"")}" title="${y(o?a.label:`${a.id}: ${a.label}`)}">
      <i></i>${o?`<span class="fe-dv-outline-id">${y(a.id)}</span>`:""}<span class="fe-dv-outline-lbl">${y(a.label)}</span><span class="fe-dv-outline-val">${y(a.value??"")}</span>
    </button></li>`}).join("");return`<nav class="fe-dv-outline" aria-label="${y(t)}"><div class="fe-dv-outline-h">${y(t)}</div><ol>${r}</ol></nav>`}function Ui(e,t,n){let r=e.querySelector(`.fe-dv-outline-row[data-target="${CSS.escape(t)}"]`);r&&(n.state!==void 0&&(r.dataset.state=n.state),n.value!==void 0&&(r.querySelector(".fe-dv-outline-val").textContent=n.value))}function jh(e,t,n,r,a=()=>null,i=()=>0){e.addEventListener("click",p=>{let c=p.target.closest(".fe-dv-outline-row");c&&r(c.dataset.target)});let o=new Map,s=p=>{let c=p.getBoundingClientRect(),f=t.getBoundingClientRect();return c.bottom>f.top+i()+Math.min(Iw,c.height/2)&&c.top<f.bottom},l=()=>{let p=a(),c=p&&s(p)?p:n.find(h=>o.get(h)&&s(h))??n.find(h=>o.get(h));if(!c)return;e.querySelectorAll(".fe-dv-outline-row.active").forEach(h=>{h.classList.remove("active"),h.removeAttribute("aria-current")});let f=e.querySelector(`.fe-dv-outline-row[data-target="${CSS.escape(c.dataset.id??"")}"]`);if(!f)return;f.classList.add("active"),f.setAttribute("aria-current","location");let v=f.closest("ol");(f.offsetTop<v.scrollTop||f.offsetTop+f.offsetHeight>v.scrollTop+v.clientHeight)&&(v.scrollTop=f.offsetTop-v.clientHeight/2);let x=f.getBoundingClientRect(),b=v.getBoundingClientRect();(x.left<b.left||x.right>b.right)&&(v.scrollLeft+=x.left-b.left-(b.width-x.width)/2)},d=new IntersectionObserver(p=>{p.forEach(c=>o.set(c.target,c.isIntersecting)),l()},{root:t,rootMargin:"0px 0px -55% 0px",threshold:[0,.1,.25,.5,.75,1]});return n.forEach(p=>d.observe(p)),l}var fl={pic:100,crop:"",text:100},sr=[40,50,75,100,125,150,200],jw=["Small","50%","75%","100%","125%","150%","Large"],_h=[90,100,110,125,150],Rw=[["","Whole picture"],["2.3333","21:9"],["1.7778","16:9"],["1.5","3:2"],["1.3333","4:3"],["1","Square"],["0.75","3:4"],["0.5625","9:16"]].map(([e,t])=>({value:e,label:t,hint:e?"from the top":""})),pl=Le("bfb-decision-look-v1",fl,e=>!!e&&typeof e=="object"),ga=()=>({...fl,...pl.get()}),dl=()=>{},Vi={open:()=>{}};function va(e){pl.set({...ga(),...e}),dl()}var _w=(e,t="md")=>({pic:ns(`${e}-pic`,sr,"","Picture size",jw),crop:Vn(`${e}-crop`,Rw,"Cut every picture to one shape",t),text:ns(`${e}-text`,_h,"%","Text size")}),cl=(e,t)=>e.reduce((n,r)=>Math.abs(r-t)<Math.abs(n-t)?r:n);function Fw(e){let t=r=>document.getElementById(`${e}-${r}`),n=()=>{let r=ga();t("pic").value=String(cl(sr,r.pic)),t("crop").value=r.crop,t("text").value=String(cl(_h,r.text))};return t("pic").addEventListener("change",()=>va({pic:Number(t("pic").value)})),t("crop").addEventListener("change",()=>va({crop:t("crop").value})),t("text").addEventListener("change",()=>va({text:Number(t("text").value)})),n(),n}var Rh=e=>Math.round(Math.min(250,Math.max(25,e)));function Fh(e,t){let n=Le(`bfb-dp-pics:${t}`,{},c=>!!c&&typeof c=="object"),r={...n.get()},a=()=>{let c=ga();e.style.setProperty("--dp-text",String(c.text/100)),e.style.setProperty("--crop",c.crop||"auto"),e.toggleAttribute("data-crop",!!c.crop);for(let f of e.querySelectorAll(".fe-dp-card")){let v=r[f.dataset.id]??c.pic;f.style.setProperty("--pic",String(v/100)),v===100?delete f.dataset.sized:f.dataset.sized=v<100?"small":"big"}};dl=()=>{e.isConnected&&a()},pl.onChange(dl);let i=0,o=0,s=100,l=0;for(let c of e.querySelectorAll(".fe-dp-card")){let f=c.dataset.id;c.querySelectorAll(".fe-dv-media").forEach((v,x)=>{let b=document.createElement("button");b.type="button",b.className="fe-dp-edge",b.title="Drag to size this question\u2019s pictures",v.append(b),Pn(b,{axis:"x",label:"Size of this question\u2019s pictures",size:()=>{let h=v.getBoundingClientRect();return i=h.width,o=h.right,s=r[f]??ga().pic,l=i/s,{w:i,h:0}},apply:h=>{if(l<=0)return;let u=$=>(r[f]=Rh($),a(),v.getBoundingClientRect().right-o),m=h-i,w=Rh(h/l),S=u(w);Math.abs(S-m)>2&&S*m>0&&Math.abs(u(s+(w-s)*m/S)-m)>Math.abs(S-m)&&u(w)},commit:()=>n.set(r),reset:()=>{delete r[f],a()}}),x&&(b.tabIndex=-1)})}let d=e.querySelector("#fe-dp-look"),p=null;Vi.open=(c,f)=>{if(p?.open){p.close();return}let v=document.createElement("div"),x=_w("fe-dp-lk");if(v.className="fe-ctx fe-dp-look",v.innerHTML=`${f?.html??""}<span>Pictures</span>${x.pic}<span>Crop</span>${x.crop}<span>Text</span>${x.text}
      <button type="button" class="btn" data-size="sm" title="Everything back to 100%, dragged sizes too">${A.reset}Reset</button>`,p=Pe(v,{kind:"popover",anchor:c,place:"below",align:"end",label:"Picture and text size",onClose:()=>v.remove()}),!p.open)return;Lt(v),f?.wire(v);let b=Fw("fe-dp-lk");v.querySelector(".btn:last-child").addEventListener("click",()=>{r={},n.set(r),va(fl),b()})},d.addEventListener("click",()=>Vi.open(d)),pe("dp-size",c=>{let f=sr.indexOf(cl(sr,ga().pic))+(c==="="?1:-1);sr[f]&&va({pic:sr[f]})},()=>!e.hidden&&!!e.querySelector(".fe-dv-media")),a()}var Bw=1280,Bh=()=>`<section class="fe-desk-stage" hidden aria-label="Pictures"><div class="fe-desk-strip"></div>
    <div class="fe-desk-row fe-desk-cap"><span class="fe-desk-screens" role="group" aria-label="Screen"></span><span class="fe-desk-vars" role="group" aria-label="Look"></span></div></section>`;function Kh(e,t){let n=e.querySelector(".fe-desk-stage"),r=n.querySelector(".fe-desk-strip"),a=[],i=[],o="",s=0,l="",d="",p=m=>[...new Set(i.filter(w=>w.of===m).map(w=>w.screen))],c=(m,w=o)=>a[Sn(i,{screen:m,theme:l||t(),size:d,of:w})],f=m=>`<div class="fe-desk-slide" data-src="${y(m.src)}">${m.html?`<span class="fe-desk-mock"><iframe sandbox="allow-scripts" src="${y(m.src)}" title="${y(m.name)}"></iframe></span>`:`<span class="fe-desk-pic"><img src="${y(m.src)}" alt="${y(m.name)}" draggable="false">${m.marks?fa(Fi(JSON.parse(m.marks))):""}</span>`}</div>`,v=()=>{let m=p(o),w=m[s],S=i.filter(N=>N.of===o);n.querySelector(".fe-desk-screens").innerHTML=m.length>1?m.map((N,z)=>`<button type="button" class="btn" data-screen="${z}" aria-pressed="${z===s}">${y(N)}</button>`).join(""):`<span class="fe-desk-screen">${y(w??"")}</span>`;let $=[...new Set(S.filter(N=>N.screen===w).map(N=>N.size).filter(Boolean))],E=new Set(S.map(N=>N.theme).filter(Boolean)).size>1;n.querySelector(".fe-desk-vars").innerHTML=($.length>1?$.map(N=>`<button type="button" class="btn" data-size-set="${y(N)}" aria-pressed="${N===(d||i[a.indexOf(c(w))].size)}">${y(N)}</button>`).join(""):"")+(E?`<button type="button" class="btn" data-icon data-tone-pick="light" aria-pressed="${(l||t())==="light"}" title="Light pictures" aria-label="Light pictures">${A.appearance}</button><button type="button" class="btn" data-icon data-tone-pick="dark" aria-pressed="${(l||t())==="dark"}" title="Dark pictures" aria-label="Dark pictures">${A.moon}</button>`:"")+`<button type="button" class="btn" data-icon data-desk="full" title="Fill the page" aria-label="Fill the page">${A.size}</button>`;let L=n.querySelector(".fe-desk-screens"),C=L.children[s];C&&m.length>1&&(L.scrollLeft=C.offsetLeft-(L.clientWidth-C.offsetWidth)/2);for(let N of new Set(i.map(z=>z.of??"")))if(N!==o&&w){let z=c(p(N).includes(w)?w:p(N)[0],N);z&&!z.html&&(new Image().src=z.src)}},x=()=>{r.scrollLeft=s*r.clientWidth},b=()=>{let m=p(o).map(w=>c(w));for(;r.children.length>m.length;)r.lastElementChild.remove();m.forEach((w,S)=>{let $=r.children[S];if(!$)r.insertAdjacentHTML("beforeend",f(w));else if($.dataset.src!==w.src){let E=$.scrollTop;$.outerHTML=f(w),r.children[S].scrollTop=E}}),s=Math.min(s,Math.max(0,m.length-1)),x(),v()},h=0,u=0;return r.addEventListener("scroll",()=>{clearTimeout(h),h=window.setTimeout(()=>{if(r.clientWidth!==u)return;let m=Math.round(r.scrollLeft/Math.max(1,u));m!==s&&(s=m,v())},60)},{passive:!0}),new ResizeObserver(()=>{u=r.clientWidth,r.style.setProperty("--mock",String(u/Bw)),x()}).observe(r),n.addEventListener("click",m=>{let w=m.target,S=C=>w.closest(`[data-${C}]`)?.getAttribute(`data-${C}`),$=S("screen"),E=S("tone-pick"),L=S("size-set");$?(s=Number($),r.scrollTo({left:s*r.clientWidth,behavior:"smooth"}),v()):E?(l=E,b()):L&&(d=L,b())}),{load(m){a=[...m?.querySelectorAll(".fe-dv-media")??[]].map(S=>({of:S.closest("[data-media-choice]")?.dataset.mediaChoice??"",src:S.dataset.src,name:S.dataset.name,html:S.dataset.kind==="html",marks:S.dataset.marks??""}));let w=[...new Set(a.map(S=>S.of))];return a=w.flatMap(S=>a.filter($=>$.of===S)),i=w.flatMap(S=>ln(a.filter($=>$.of===S).map($=>$.name)).map($=>({...$,of:S}))),r.replaceChildren(),s=0,d="",o=w[0]??"",n.hidden=!a.length,w},look(m){if(!a.length)return;let w=p(o)[s];o=i.some(E=>E.of===m)?m:o;let $=p(o).indexOf(w);$>=0&&(s=$),b()}}}function Wh(e,t){return e.split(`
`).map(n=>n.trim()).filter(Boolean).map(n=>{let r=t.find(a=>n.startsWith(`${a}: `))??"";return{about:r,text:r?n.slice(r.length+2).trim():n}})}var Kw=e=>e.filter(t=>t.text.trim()).map(t=>(t.about?`${t.about}: `:"")+t.text.trim().replace(/\s*\n\s*/g," ")).join(`
`),Uh=()=>`<section class="fe-desk-notes" hidden aria-label="Notes">
    <header class="fe-desk-row"><span class="fe-desk-scopes" role="group" aria-label="About"></span><button type="button" class="btn" data-tone="accent" data-desk="note">${A.check}Done</button></header>
    <ul class="fe-desk-points"></ul>
    <div class="fe-desk-write"><textarea class="tb" rows="1" enterkeyhint="done" aria-label="Write a note" placeholder="Write a note"></textarea>
      <button type="button" class="btn" data-icon data-desk="pic" title="Add a picture" aria-label="Add a picture">${A.image}</button>
      <button type="button" class="btn" data-icon data-variant="solid" data-desk="add" title="Add this note" aria-label="Add this note">${A.add}</button></div>
  </section>`;function Vh(e){let t=e.root.querySelector(".fe-desk-notes"),n=t.querySelector("ul"),r=t.querySelector("textarea"),a=Object.assign(document.createElement("input"),{type:"file",accept:"image/*",multiple:!0,hidden:!0});t.append(a);let i="question",o=[],s=null,l="",d="",p=()=>i==="page"?e.page():e.question(),c=()=>i!=="option"?"":r.value.trim()&&d?d:e.option(),f=(m,w)=>`<li data-at="${w}"><button type="button" class="btn fe-desk-grab" data-icon title="Drag to reorder" aria-label="Move this note">${A.list}</button>
      <span class="fe-desk-point" role="button" tabindex="0">${m.about?`<b>${y(m.about)}</b> `:""}${mn(m.text,e.base,{html:!1})}</span>
      <button type="button" class="btn" data-icon data-desk="drop" title="Remove this note" aria-label="Remove this note">${A.close}</button></li>`,v=()=>{let m=[["question","Question",!!e.question()],["option",c()||e.option(),!!e.question()&&!!e.option()],["page","Whole page",!!e.page()]];t.querySelector(".fe-desk-scopes").innerHTML=m.filter(w=>w[2]).map(([w,S])=>`<button type="button" class="btn" data-scope="${w}" aria-pressed="${w===i}"><span>${y(S)}</span></button>`).join(""),n.innerHTML=o.map(f).join(""),n.hidden=!o.length},x=()=>{s&&(l=Kw([...o,{about:c(),text:r.value}]),s.box.value!==l&&(s.box.value=l,s.box.dispatchEvent(new Event("input",{bubbles:!0})),e.changed()))},b=(m="")=>{let w=[r.value.trim(),m].filter(Boolean).join(" ");w&&(o.push({about:c(),text:w}),r.value="",d="",x(),v(),n.scrollTop=n.scrollHeight)},h=()=>{i!=="page"&&!e.question()&&(i="page"),i==="option"&&!e.option()&&(i="question"),s=p(),l=s?.box.value??"",o=s?Wh(l,s.names):[],r.value="",d="",v()},u=m=>{let w=Number(m.dataset.at),S=o[w],$=document.createElement("textarea");$.className="tb",$.rows=1,$.value=S.text,$.setAttribute("aria-label","Change this note"),$.enterKeyHint="done",m.querySelector(".fe-desk-point").replaceWith($),$.focus(),$.setSelectionRange($.value.length,$.value.length),$.addEventListener("input",()=>{S.text=$.value,x()}),$.addEventListener("blur",()=>{o=o.filter(E=>E.text.trim()),x(),v()},{once:!0})};return t.addEventListener("click",m=>{let w=m.target,S=w.closest("li"),$=w.closest("[data-scope]")?.dataset.scope,E=w.closest("[data-desk]")?.dataset.desk;$?($==="page"!=(i==="page")?(b(),i=$,h()):(i=$,d=$==="option"?e.option():"",x(),v()),r.focus()):E==="add"?(b(),r.focus()):E==="pic"?a.click():E==="drop"&&S?(o.splice(Number(S.dataset.at),1),x(),v()):w.closest(".fe-desk-point")&&S&&!w.closest("a")&&u(S)}),a.addEventListener("change",()=>{let m=[...a.files??[]];a.value="",e.keep(s?.id??null,m).then(w=>{w.length&&b(w.join(" "))})}),r.addEventListener("input",()=>{i==="option"&&!d&&(d=e.option()),x()}),Gn(t,m=>{let w=m.target;m.key==="Enter"&&(w===r?(m.preventDefault(),b()):w.matches("li textarea")?(m.preventDefault(),w.blur()):w.matches(".fe-desk-point")&&(m.preventDefault(),u(w.closest("li"))))}),n.addEventListener("pointerdown",m=>{let w=m.target.closest(".fe-desk-grab"),S=w?.closest("li");if(!w||!S)return;m.preventDefault(),n.setPointerCapture(m.pointerId),S.classList.add("moving");let $=L=>{let C=[...n.children].find(N=>N!==S&&L.clientY<N.getBoundingClientRect().top+N.clientHeight/2);C!==S.nextElementSibling&&n.insertBefore(S,C??null)},E=()=>{n.removeEventListener("pointermove",$),o=[...n.children].map(L=>o[Number(L.dataset.at)]),x(),v()};n.addEventListener("pointermove",$),n.addEventListener("lostpointercapture",E,{once:!0})}),{show(m){m?(t.hidden=!1,h(),r.focus()):(b(),t.hidden=!0)},open:()=>!t.hidden,sync(){t.hidden||(p()?.box!==s?.box||s?.box.value!==l?h():(!t.contains(document.activeElement)||document.activeElement===r)&&v())},settle:()=>b(),count:()=>{let m=e.question()??e.page();return m?Wh(m.box.value,m.names).length:0}}}var ba=e=>Ct(e).key;var Gh=(e,t,n)=>`<button type="button" class="btn" data-icon data-desk="${e}" title="${n}" aria-label="${n}">${t}</button>`,Ww=e=>`<nav class="fe-desk-top fe-desk-row" aria-label="Questions">${Gh("home",A.list,"Every question")}<span class="fe-desk-tabs">${e.map(t=>`<button type="button" class="btn" data-go="${y(t)}">${y(t)}</button>`).join("")}</span></nav>`,Uw=e=>`<footer class="fe-desk-foot">
    <div class="fe-desk-opts" role="group" aria-label="Options"></div>
    <p class="fe-desk-say"></p>
    ${e?Uh():""}
    <div class="fe-desk-bar fe-desk-row">${Gh("study",A.docTabs,"One by one")}${e?`<button type="button" class="btn fe-desk-note" data-variant="shade" data-desk="note">${A.comment}<span></span></button>`:'<span class="fe-desk-note"></span>'}
      <button type="button" class="btn fe-desk-choose" data-variant="outline" data-desk="choose" hidden></button><button type="button" class="btn" data-variant="solid" data-desk="next"></button></div>
  </footer>`;function Yh(e,t,n){let r=t.querySelector(".fe-dp-layout"),a=[...t.querySelectorAll(".fe-dp-card")],i=a.map(q=>q.dataset.id),o=e.notes!==!1;r.insertAdjacentHTML("beforebegin",Ww(i)),r.insertAdjacentHTML("afterend",Bh()+Uw(o));let s=q=>t.querySelector(q),l=s("#fe-dp-submit"),d="",p="",c=!1,f=0,v=[],x=()=>a.find(q=>q.dataset.id===d),b=()=>e.decisions?.find(q=>q.id===d),h=()=>e.sections?.find(q=>q.id===d),u=q=>v.find(V=>V.code===q)?.label??"",m=Kh(t,()=>t.closest("[data-theme]")?.dataset.theme==="light"?"light":"dark"),w=(q,V)=>V?{id:q,box:V,names:q===null?[]:v.filter(B=>B.code).map(B=>ba(B.label))}:null,S=o?Vh({root:t,base:new URL(".",a[0]?.querySelector("img")?.src??location.href).href,question:()=>d?w(d,x()?.querySelector("textarea[data-note]")):null,page:()=>w(null,t.querySelector("#fe-dp-endnotes")),option:()=>p?ba(u(p)):"",keep:n.keep,changed:()=>E()}):null,$=()=>{let q=n.state().picks[d],V=s(".fe-desk-opts"),B=s(".fe-desk-say"),X=s(".fe-desk-choose"),J=h();if(V.hidden=!(v.length||J),B.hidden=!v.length,X.hidden=!v.length||!p,J&&(V.innerHTML=[!0,!1].map(re=>`<button type="button" class="btn" data-variant="outline" data-agree="${re}" aria-pressed="${n.state().agree[d]!==!1===re}">${re?A.check:A.close}<span>${re?"Agree":"Disagree"}</span></button>`).join("")),!v.length)return;V.innerHTML=v.map((re,xe)=>`<button type="button" class="btn" data-variant="outline" data-look="${y(re.code)}" aria-pressed="${re.code===p}">${re.code&&re.code===q?A.circleCheck:re.code?`<kbd class="fe-dp-num">${xe+(v[0].code?1:0)}</kbd>`:""}<span>${y(ba(re.label))}</span></button>`).join("");let ee=V.querySelector('[aria-pressed="true"]');ee&&(V.scrollLeft=ee.offsetLeft-(V.clientWidth-ee.offsetWidth)/2);let de=v.find(re=>re.code===p),tt=Ct(de.label),qt=b()?.options.find(re=>re.code===p)?.why??"";B.innerHTML=`${y([tt.rest||tt.key,qt].filter(Boolean).join(". "))}${de.rec?' <span class="badge" data-size="sm" data-tone="quiet">Recommended</span>':""}`,X.innerHTML=p===q?`${A.check}<span>Chosen</span>`:`<span>Choose ${y(ba(de.label))}</span>`,X.setAttribute("aria-pressed",String(p===q))};function E(){if(!c)return;t.querySelectorAll(".fe-desk-tabs [data-go]").forEach(J=>{let ee=n.flag(J.dataset.go),de=J.dataset.go===d;J.setAttribute("aria-current",String(de)),J.classList.toggle("on",de),ee?J.dataset.flag=ee:delete J.dataset.flag}),d?$():s(".fe-desk-opts").hidden=s(".fe-desk-say").hidden=s(".fe-desk-choose").hidden=!0;let q=S?.count()??0,V=t.querySelector(".fe-desk-note > span"),B=s('[data-desk="next"]');V&&(V.textContent=q?`${q} note${q===1?"":"s"}`:"Note");let X=d===i[i.length-1];B.innerHTML=d?`${X?"All":"Next"}${A.next}`:A.send+y(l.textContent.trim()),B.disabled=!d&&l.disabled}let L=q=>{S?.open()&&q!==d&&S.settle();let V=q!==d||t.dataset.desk!==(q?"card":"home");if(!d&&c&&(f=r.scrollTop),d=q,t.dataset.desk=q?"card":"home",V){delete t.dataset.full;let B=b(),X=m.load(q?x():null);t.toggleAttribute("data-pics",X.length>0),v=B&&X.length?[...x().querySelectorAll(".fe-dp-opt")].map(J=>({code:J.dataset.code,label:J.dataset.mediaName,rec:"mediaRec"in J.dataset})):[],v.length&&X.includes("")&&X.length>1&&v.unshift({code:"",label:"Now",rec:!1}),p=v.length?n.state().picks[q]??v[0].code:"",m.look(p),r.scrollTop=q?0:f}E(),S?.sync(),t.querySelector('.fe-desk-tabs [aria-current="true"]')?.scrollIntoView({inline:"center",block:"nearest"})},C=q=>{d||js(),L(q),n.go(q)},N=q=>{S?.show(q),t.toggleAttribute("data-noting",q),delete t.dataset.full,E()},z=()=>{t.dataset.full===void 0?(S?.open()&&N(!1),t.dataset.full=""):delete t.dataset.full},Z=()=>{S?.open()&&N(!1),delete t.dataset.full,Np()};Pp(()=>{if(!(!c||!d)){if(t.dataset.full!==void 0)z();else if(S?.open())N(!1);else{L("");return}js()}}),t.addEventListener("click",q=>{let V=q.target,B=V.closest(".fe-dp-card");if(!c||d||!B)return;let X=V.closest(".fe-dp-addnote"),J=V.closest(".fe-dv-media");if(!X&&!J&&!V.closest(".fe-dp-q"))return;q.preventDefault(),q.stopPropagation(),C(B.dataset.id);let ee=J?.closest("[data-media-choice]")?.dataset.mediaChoice;ee&&(p=ee,m.look(ee),E()),X&&N(!0)},!0),t.addEventListener("click",q=>{if(!c)return;let V=q.target,B=V.closest("[data-go]")?.dataset.go,X=V.closest("[data-look]"),J=V.closest("[data-agree]"),ee=V.closest("[data-desk]:not(#fe-dp)")?.dataset.desk;if(B)C(B);else if(X)p=X.dataset.look,m.look(p),E(),S?.sync();else if(J){let de=x()?.querySelector(".fe-dp-agree-sw");de&&String(de.checked)!==J.dataset.agree&&de.click()}else V.closest(".fe-desk-slide")||ee==="full"?z():ee==="home"?Z():ee==="study"?C(i[0]):ee==="note"?N(!S?.open()):ee==="choose"?x()?.querySelector(`.fe-dp-opt[data-code="${CSS.escape(p)}"] input`)?.click():ee==="next"&&(S?.open()&&N(!1),d?d===i[i.length-1]?Z():C(i[i.indexOf(d)+1]):l.click())});let D=matchMedia("(max-height:500px) and (orientation:landscape)"),Y=()=>t.toggleAttribute("data-aside",D.matches);return D.addEventListener("change",Y),Y(),new MutationObserver(E).observe(l,{childList:!0,attributes:!0,attributeFilter:["disabled"]}),{follow:q=>{c&&d&&q!==d&&L(q)},sync:()=>{c&&(E(),S?.sync())},set(q){q!==c&&(c=q,q?L(""):(S?.open()&&N(!1),d="",t.removeAttribute("data-pics"),delete t.dataset.desk,delete t.dataset.full))}}}var hl="(max-width:760px) and (pointer:coarse), (max-height:500px) and (pointer:coarse)";function Jh(e){let t=window.visualViewport,n=matchMedia(hl);if(!t)return;let r=()=>{t.scale>1.01||(n.matches?(e.style.setProperty("--seen-h",`${Math.round(t.height)}px`),e.style.setProperty("--below",`${Math.max(0,Math.round(document.documentElement.clientHeight-t.height))}px`),e.dataset.fit=""):delete e.dataset.fit,n.matches&&(window.scrollY||t.offsetTop)&&window.scrollTo(0,0))};t.addEventListener("resize",r),t.addEventListener("scroll",r),n.addEventListener("change",r),r()}function Vw(e,t,n){if(n.startsWith(t))return n;if(t.startsWith(n)&&n.length>e.length)return t;let r=e&&n.startsWith(e)&&t.startsWith(e)?n.slice(e.length).replace(/^\s+/,""):n;return`${t.replace(/\s+$/,"")}

${r}`}var Gi=class{constructor(t){this.host=t;this.all=new Map}of(t){let n=this.all.get(t);return n||this.all.set(t,n={shown:this.host.saved(t),mine:null}),n}text(t){return this.all.get(t)?.mine??this.host.saved(t)}drew(t){let n=this.of(t);n.mine===null&&(n.shown=this.host.saved(t))}unsaved(){return[...this.all.values()].some(t=>t.mine!==null)}typed(t,n,r){let a=this.of(t);clearTimeout(a.timer),a.mine=n===a.shown&&!a.run?null:n,a.mine!==null&&(r?a.timer=setTimeout(()=>void this.save(t),500):this.save(t))}async flush(){await Promise.all([...this.all.keys()].map(t=>this.save(t)))}save(t){let n=this.of(t);return clearTimeout(n.timer),n.run??=this.write(t,n).finally(()=>{n.run=void 0})}async write(t,n){let r=!1,a=0;for(;n.mine!==null;){let i=n.mine,o=n.shown;try{await this.host.change(s=>s.text(t,i,o)),n.shown=this.host.saved(t),n.mine===i&&(n.mine=null),this.host.told(t,r?"joined":"saved")}catch(s){if(s.code!=="notes_conflict"||++a>3){this.host.told(t,{failed:s});return}try{await this.host.change(d=>d.list())}catch(d){this.host.told(t,{failed:d});return}let l=this.host.saved(t);n.mine=Vw(o,l,n.mine??i),n.shown=l,r=!0}}}};var Gw=5e3,Yw=()=>{let e;return{put:t=>new Promise(n=>{e=document.createElement("iframe"),e.src=t,e.allow="microphone; autoplay",e.className="fe-recorder",e.tabIndex=-1,e.setAttribute("aria-hidden","true"),e.onload=()=>n(),document.body.append(e)}),away:()=>e.remove()}};var Xh=()=>Jw(Yw());function Jw(e){let t=null,n=0,r=null,a=new Map,i=()=>r??=new Promise((s,l)=>{let d=crypto.randomUUID(),p=()=>{clearTimeout(c),r=null,e.away(),l(new _t("NoRecorder","the recorder did not open"))},c=setTimeout(p,Gw);e.put(`${chrome.runtime.getURL("recorder.html")}#${d}`).then(()=>{let f=chrome.runtime.connect({name:`bfb-recorder:${d}`});f.onMessage.addListener(v=>{if(v.ready){clearTimeout(c),s(f);return}if(v.level!==void 0){t?.level(v.level);return}if(v.ended){t?.ended();return}let x=a.get(v.n);a.delete(v.n),v.code?x?.no(new _t(v.code,v.message)):x?.ok(v.value)}),f.onDisconnect.addListener(()=>{r=null,e.away();for(let v of a.values())v.no(new _t("NoRecorder","the recorder closed"));a.clear()})}).catch(p)}),o=async s=>{let l=await i(),d=++n;return new Promise((p,c)=>{a.set(d,{ok:f=>p(f),no:c}),l.postMessage({n:d,...s})})};return{list:()=>o({ask:"list"}),start:(s,l)=>(t=l,o({ask:"start",device:s})),stop:()=>o({ask:"stop"}).finally(()=>{t=null})}}var lr=Ae("bfb-dp-mic-v1",""),Xw={NotAllowedError:"Microphone blocked. Allow it when Chrome asks, and for Chrome in macOS Settings, Privacy, Microphone.",NoAsk:"This site blocks the microphone. Press Talk in bfb once to allow it.",NotFoundError:"No microphone found.",Busy:"Already recording on this page.",NotReadableError:"The microphone is in use by another app."},wa=(e,t="Recording")=>Xw[e?.code??""]??we(e,t),Zw,xa=()=>Zw??=location.protocol==="file:"?Xh():navigator.mediaDevices&&"MediaRecorder"in window?hf():null,Yi=null;function Zh(e,{mic:t=xa(),ears:n=Ua,form:r=!1}={}){Yi?.cancel();let a=!1,i=!1,o=!1,s=0,l=()=>{Yi===p&&(Yi=null),e.state("off")},d=async()=>{o=!1,e.state("writing");try{let c=await t.stop();if(a)return;let f=await n.hear(c.base64,c.mime);if(a)return;l(),f?e.words(f):e.failed("Nothing heard")}catch(c){a||(l(),e.failed(wa(c,"Listening")))}},p={stop(){o?d():i=!0},cancel(){a||(a=!0,o&&(o=!1,t?.stop().catch(()=>{})),l())}};return Yi=p,t?(e.state("starting"),n.warm(r).catch(()=>{}),t.start(lr.get(),{level:c=>{o&&e.level(c,(performance.now()-s)/1e3)},ended:()=>{o&&d()}}).then(()=>{if(a){t.stop().catch(()=>{});return}o=!0,s=performance.now(),e.state("listening"),i&&d()},c=>{a||(l(),e.failed(wa(c,"Listening")))}),p):(l(),e.failed("This page cannot use a microphone."),p)}var Qh=45,Qw=.01,Be=(e,t)=>e.el.querySelector(t),Ji=(e,t)=>t!==null&&e.line===t&&e.kind==="audio";function Ke(e,t,n="danger",r=!1){let a=Be(e,".notice");a.hidden=!t,a.dataset.tone=n,a.innerHTML=t?`<span>${y(t)}</span>${r?`<button type="button" class="btn" data-size="sm" data-variant="outline" data-cap="retry">${A.refresh}Try again</button>`:""}`:""}var ml=class{constructor(t,n){this.store=t;this.drawn=n;this.list={takes:[],texts:{}};this.last=Promise.resolve();this.saving=new Set;this.reading=new Set}read(t){let n=il(t);t.kind!=="audio"||t.words!==void 0||this.reading.has(n)||(this.reading.add(n),this.drawn(),this.store.words(t.id,t.n).catch(()=>{}).then(()=>(this.reading.delete(n),this.change(r=>r.list()))).catch(()=>{}))}of(t){return this.list.takes.filter(n=>n.id===t.cap.id)}hold(t){this.saving.add(t);let n=()=>this.saving.delete(t);return t.then(n,n),t}change(t){let n=this.last.then(()=>t(this.store)).then(r=>{this.list=r,this.drawn()});return this.last=n.catch(()=>{}),n}async keep(t,n){try{return await this.change(r=>r.add(t.cap.id,n)),this.list.takes.filter(r=>r.id===t.cap.id).slice(-1).forEach(r=>this.read(r)),!0}catch(r){return t.unsaved.push(n),Ke(t,we(r,"Saving"),"danger",!0),!1}}};function ya(e,t){if(!e.cap.prompts?.length)return null;if(e.line!==null)return e.line;let n=e.cap.prompts.findIndex((r,a)=>!t.of(e).some(i=>Ji(i,a)));return n<0?null:n}function ex(e,t){let n=new Audio,r=null,a=()=>{if(!r)return;n.pause();let{id:i}=r;r=null,t(i)};return n.addEventListener("ended",a),{stop:a,of:i=>r?.id===i.cap.id?r.n:null,toggle(i,o){let s=r?.id===o.id&&r.n===o.n;a(),!s&&(r={id:o.id,n:o.n},n.src=e+o.file,n.play().catch(l=>{l.name!=="AbortError"&&(a(),Ke(i,"This recording cannot be played here."))}),t(o.id))}}}function tx(e,t,n){let r=xa(),a=[],i=!1,o=null,s=async()=>{let{box:c,tick:f,heard:v,peak:x}=o;o=null,clearInterval(f);let b=ya(c,e),h=c.redo??e.of(c).find(u=>Ji(u,b))?.n;n(c);try{let{base64:u,mime:m,seconds:w,mic:S}=await e.hold(r.stop());c.line=c.redo=null,await e.keep(c,{kind:"audio",base64:u,mime:m,seconds:w,mic:S,...b===null?{}:{line:b,prompt:c.cap.prompts[b]},...h===void 0?{}:{replace:h}})&&v&&x<Qw&&Ke(c,`No sound from ${S||"the microphone"}. Pick another and redo it.`,"warn")}catch(u){Ke(c,wa(u))}n(c)},l=async c=>{if(c.cap.prompts?.length&&ya(c,e)===null)return;if(t(),Ke(c,""),!r){Be(c,"[data-cap-voice]").click();return}let f=Be(c,".fe-dp-cap-time"),v=Be(c,".fe-dp-cap-live");try{let x=await r.start(lr.get(),{level:h=>{o&&(o.heard=!0,o.peak=Math.max(o.peak,h),v.style.setProperty("--lv",String(Math.sqrt(h))))},ended:()=>{o&&p(s)}});a=x.mics,f.textContent="0:00",o={box:c,from:Date.now(),peak:0,heard:!1,tick:setInterval(()=>{o&&(f.textContent=pa((Date.now()-o.from)/1e3))},250)},n(c);let b=a.find(h=>h.name===x.mic);b&&(Be(c,".fe-dp-cap-mic .fe-dd").value=b.id)}catch(x){Ke(c,wa(x))}},d=Promise.resolve(),p=c=>i?d:(i=!0,d=c().finally(()=>{i=!1}));return{live:()=>o?.box??null,settle:async()=>{await d,o&&await p(s)},toggle:c=>p(async()=>{let f=o?.box;o&&await s(),f!==c&&await l(c)}),name:()=>r?.list().then(c=>{a=c,n()},()=>{}),paint(c){let f=Be(c,'[data-cap="record"]');if(!f)return;let v=o?.box===c,x=ya(c,e),b=!v&&!!c.cap.prompts?.length&&x===null,h=c.redo!==null||e.of(c).some(m=>Ji(m,x));if(f.innerHTML=v?`${A.stop}<span>Stop</span>`:`${A.mic}<span>${h?"Redo":"Record"}${x===null?"":` line ${x+1}`}</span>`,f.toggleAttribute("data-live",v),f.disabled=b,f.title=b?"Every line has a take":v?"Stop and save":"Record",Be(c,".fe-dp-cap-live").hidden=!v,Be(c,".fe-dp-cap-mic").hidden=!a.length,!a.length)return;let u=Be(c,".fe-dp-cap-mic .fe-dd");u.querySelector("button").disabled=!!o,u.setOptions(a.map(m=>({value:m.id,label:m.name,icon:A.mic}))),u.value=a.some(m=>m.id===lr.get())?lr.get():a[0].id}}}async function em(e,t,n,r=!1){Ke(e,"");for(let a of t){let i=a.type.startsWith("audio/")?"audio":a.type.startsWith("image/")?"image":"file";if(!xt(e.cap,i)&&!xt(e.cap,"file")){Ke(e,`${a.name}: this box does not take that kind of file.`);continue}if(a.size>Qh*1024*1024){Ke(e,`${a.name} is over ${Qh} MB.`);continue}let o=r?ya(e,n):null,s=r?e.redo??n.of(e).find(l=>Ji(l,o))?.n:void 0;r&&(e.line=e.redo=null),await n.keep(e,{kind:i,base64:await Rr(a),mime:a.type,name:a.name,...o===null?{}:{line:o,prompt:e.cap.prompts[o]},...s===void 0?{}:{replace:s}})}}function nx(e,t,n){let r=(a,i)=>{let o=a.target,s="capText"in o.dataset?t(o):void 0;s&&n.typed(s.cap.id,o.value,i)};e.addEventListener("input",a=>r(a,!0)),e.addEventListener("change",a=>r(a,!1))}function rx(e,t){let n=(r,a)=>{let i=[...a?.files??[]];e.el.classList.remove("dropping"),!(!i.length||r.type==="paste"&&r.target.matches("textarea")&&a.types.includes("text/plain"))&&(r.preventDefault(),r.stopPropagation(),t.hold(em(e,i,t)))};e.el.addEventListener("dragover",r=>{r.dataTransfer?.types.includes("Files")&&(r.preventDefault(),r.stopPropagation(),e.el.classList.add("dropping"))}),e.el.addEventListener("dragleave",r=>{e.el.contains(r.relatedTarget)||e.el.classList.remove("dropping")}),e.el.addEventListener("drop",r=>n(r,r.dataTransfer)),e.el.addEventListener("paste",r=>n(r,r.clipboardData))}function tm(e,t,n,r){let a={given:()=>({}),record:()=>{},settle:async()=>!0},i=(e.captures??[]).map(h=>({cap:h,el:t.querySelector(`.fe-dp-card[data-kind="capture"][data-id="${CSS.escape(h.id)}"]`),line:null,redo:null,unsaved:[]}));if(!i.length)return a;Lt(t);let o=h=>i.forEach(u=>{u.el.querySelectorAll(".fe-dp-cap-tools .btn, [data-cap-text]").forEach(m=>{m.disabled=!0}),Ke(u,h,"warn")}),s=qe().captures?.(n);if(!s)return o(we({code:"no_captures"})),a;let l=t.querySelector(".fe-dv-outline"),d=h=>i.find(u=>u.el===h.closest(".fe-dp-card")),p=h=>{let u=Be(h,".fe-dp-cap-lines"),m=Be(h,".fe-dp-cap-kept"),w=Be(h,"[data-cap-text]");u&&(u.innerHTML=ol(h.cap,c.of(h),ya(h,c),v.of(h),c.reading)),m.innerHTML=Ch(h.cap,c.of(h),n.base,v.of(h),c.reading),m.hidden=!m.children.length,w&&document.activeElement!==w&&(f.drew(h.cap.id),w.value=f.text(h.cap.id));let S=Ah(h.cap,c.list),$=Be(h,".fe-dp-cap-tally");$.textContent=S||(h.cap.optional?"Optional":""),$.hidden=!$.textContent,S?h.el.dataset.flag="noted":delete h.el.dataset.flag,Ui(l,h.cap.id,{state:S?"noted":"drafted",value:S}),x.paint(h)},c=new ml(s,()=>{i.forEach(p),r()}),f=new Gi({change:h=>c.change(h),saved:h=>c.list.texts[h]??"",told:(h,u)=>{let m=i.find(w=>w.cap.id===h);if(typeof u=="object"){Ke(m,we(u.failed,"Saving"),"danger",!0);return}u==="joined"?(Be(m,"[data-cap-text]").value=f.text(h),Ke(m,"Also typed in another tab. Both are kept.","warn")):m.unsaved.length||Ke(m,""),r()}}),v=ex(n.base,h=>{let u=i.find(m=>m.cap.id===h);u&&p(u)}),x=tx(c,v.stop,h=>h?p(h):i.forEach(p));t.addEventListener("click",h=>{let u=h.target,m=d(u);if(!m)return;let w=u.closest("[data-cap]"),S=c.of(m).find(E=>E.n===Number(w?.dataset.n)),$=w?.dataset.cap;if($==="record")x.toggle(m);else if($==="attach")Be(m,"[data-cap-files]").click();else if($==="retry"){let E=m.unsaved.splice(0);Ke(m,""),f.flush(),c.hold(E.reduce((L,C)=>L.then(()=>c.keep(m,C)),Promise.resolve(!0)))}else if(S&&$==="drop")v.of(m)===S.n&&v.stop(),c.change(E=>E.drop(m.cap.id,S.n)).catch(E=>Ke(m,we(E,"Deleting")));else{if(x.live())return;S&&$==="play"?v.toggle(m,S):S&&$==="redo"?(m.redo=S.n,m.line=S.line??null,x.toggle(m)):u.closest(".fe-dp-cap-line")&&(m.redo=null,m.line=Number(u.closest(".fe-dp-cap-line").dataset.line),p(m))}}),t.addEventListener("change",h=>{let u=h.target,m=d(u);m&&(u instanceof HTMLInputElement&&u.type==="file"?(c.hold(em(m,[...u.files??[]],c,"capVoice"in u.dataset)),u.value=""):u.closest(".fe-dp-cap-mic")&&(lr.set(u.value),i.forEach(p)))}),nx(t,d,f),i.forEach(h=>rx(h,c));let b=()=>f.unsaved()||i.some(h=>h.unsaved.length>0);return addEventListener("beforeunload",h=>{!x.live()&&!c.saving.size&&!b()||(f.flush(),h.preventDefault())}),document.addEventListener("visibilitychange",()=>{document.hidden?f.flush():t.isConnected&&c.change(h=>h.list()).catch(()=>{})}),i.some(h=>xt(h.cap,"audio"))&&x.name(),c.change(h=>h.list()).catch(h=>o(we(h,"Reading what is here"))),{given:()=>Object.fromEntries(i.flatMap(h=>{let u=c.of(h),m=u.filter(S=>S.kind==="audio").length,w=f.text(h.cap.id).trim();return u.length||w?[[h.cap.id,{takes:m,files:u.length-m,text:w}]]:[]})),record:h=>{let u=d(h);u&&xt(u.cap,"audio")&&x.toggle(u)},settle:async()=>{for(await x.settle();c.saving.size;)await Promise.allSettled(c.saving);return await f.flush(),!b()}}}var ka=(e,t)=>{let n=e.replace(/[*_`#>]+/g,"").replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\u2026`:n},gl=e=>[...e.options.map(t=>({code:t.code,label:t.label})),...e.none?[{code:Wn(e),label:e.noneLabel||"None of these"}]:[]],ul="/note";function nm(e,t,n=""){let r=e.notes!==!1,a=[...(e.decisions??[]).map(l=>({id:l.id,d:l,name:ka(l.question,200)})),...(e.sections??[]).map(l=>({id:l.id,d:null,name:ka(l.title||l.read||l.id,200)}))],i=Uc/(r?2:1),o=Math.max(0,a.findIndex(l=>l.id===n)),s=Math.max(0,Math.min(o-Math.floor(i/2),a.length-i));return a.slice(s,s+i).flatMap(({id:l,d,name:p})=>{let c=l===n?{hint:"the one they are looking at"}:{};return[d?{id:l,label:p,type:"choice",value:t.picks[l]??"",options:gl(d).map(f=>({value:f.code,label:ka(f.label,120)})),...c}:{id:l,label:`Agree with: ${p}`,type:"yesno",value:t.agree[l]!==!1,...c},...r?[{id:l+ul,label:`Comment on: ${p}`,type:"longtext",value:"",...c}]:[]]})}var rm=(e,t)=>e.trim()?`${e.trimEnd()}
${t}`:t;function am(e,t,n){let r=[];for(let{id:i,value:o}of n.fills){let s=i.endsWith(ul),l=s?i.slice(0,-ul.length):i,d=e.decisions?.find(c=>c.id===l),p=e.sections?.find(c=>c.id===l);if(!(!d&&!p))if(s){let c=String(o).trim(),f=t.notes[l]??"";c&&!f.includes(c)&&r.push({kind:"note",id:l,from:f,to:rm(f,c),said:c})}else if(d){let c=String(o);c!==t.picks[l]&&gl(d).some(f=>f.code===c)&&r.push({kind:"pick",id:l,from:t.picks[l]??"",to:c})}else typeof o=="boolean"&&o!==(t.agree[l]!==!1)&&r.push({kind:"agree",id:l,from:!o,to:o})}let a=n.left.trim();return a&&e.notes!==!1&&r.push(vl(t,a)),r}var vl=(e,t)=>({kind:"end",id:"",from:e.endNotes,to:rm(e.endNotes,t),said:t});function bl(e,t,n=!1){let r={picks:{...e.picks},agree:{...e.agree},notes:{...e.notes},endNotes:e.endNotes};for(let a of t){let i=n?a.from:a.to,o=n?a.to:a.from;a.kind==="pick"&&(r.picks[a.id]??"")===o?r.picks[a.id]=i:a.kind==="agree"&&r.agree[a.id]!==!1===o?r.agree[a.id]=i:a.kind==="note"&&(r.notes[a.id]??"")===o?r.notes[a.id]=i:a.kind==="end"&&r.endNotes===o&&(r.endNotes=i)}return r}var im=(e,t)=>t.filter(n=>n.kind==="pick"?e.picks[n.id]!==n.to:n.kind==="agree"?e.agree[n.id]!==!1!==n.to:n.kind==="note"?(e.notes[n.id]??"")!==n.to:e.endNotes!==n.to);function om(e,t){if(t.kind==="end")return{item:"Notes for Claude",was:"",now:t.said};let n=e.decisions?.find(o=>o.id===t.id),r=e.sections?.find(o=>o.id===t.id),a=ka(n?.question??r?.title??t.id,90);if(t.kind==="note")return{item:a,was:"",now:t.said};if(t.kind==="agree")return{item:a,was:t.from?"Agreed":"Disagreed",now:t.to?"Agreed":"Disagreed"};let i=o=>ka(gl(n).find(s=>s.code===o)?.label??o,70);return{item:a,was:t.from&&i(t.from),now:i(t.to)}}var ax={undo:{icon:A.reset,label:"Undo"},keep:{icon:A.notes,label:"Keep words",tip:"Add your words to the notes"},copy:{icon:A.copy,label:"Copy words"},again:{icon:A.mic,label:"Speak"},stop:{icon:A.stop,label:"Stop"},close:{icon:A.close,label:"Close",bare:!0}},sm=e=>{let{icon:t,label:n,tip:r,bare:a}=ax[e];return`<button type="button" class="btn"${a?" data-icon":""} data-size="sm" data-said="${e}"${a||r?` title="${r??n}"`:""}${a?` aria-label="${n}"`:""}>${t}${a?"":n}</button>`},dr=(e,t=[])=>`<p class="fe-dp-said-head"><strong role="status">${y(e)}</strong>${[...t,"close"].map(sm).join("")}</p>`;var lm=e=>e?`<q class="fe-dp-said-words">${y(e)}</q>`:"",dm=e=>e.length?`<ul class="fe-dp-said-list">${e.map(t=>`<li><button type="button" class="row" data-go="${y(t.id)}"><span class="fe-dp-said-item">${y(t.item)}</span><span class="fe-dp-said-now">${t.was?`<s>${y(t.was)}</s> `:""}${t.quoted?`<q>${y(t.now)}</q>`:y(t.now)}</span></button></li>`).join("")}</ul>`:"";function cm(e,t,n,r){e.innerHTML=`<p class="fe-dp-said-head"><strong role="status">Listening</strong><span class="fe-talk-live" aria-hidden="true"><i></i></span><span class="fe-dp-said-time"></span>${n.map(sm).join("")}</p>`;let a=e.querySelector(".fe-talk-live"),i=e.querySelector(".fe-dp-said-time");return Zh({state:o=>{o==="writing"&&(e.innerHTML=dr("Writing it down")),t.state(o)},level:(o,s)=>{a.style.setProperty("--lv",String(Math.sqrt(o))),i.textContent=pa(s)},words:t.words,failed:t.failed},{form:!0,...r})}var fm=()=>`<button type="button" class="btn" id="fe-dp-speak" title="Say your answers" hidden>${A.mic}<span>Speak</span></button>`,pm=()=>'<section class="card fe-dp-said" id="fe-dp-said" aria-label="What you said" hidden></section>';function hm(e,t,n){let r=t.querySelector("#fe-dp-speak"),a=t.querySelector("#fe-dp-said"),{ears:i}=qe(),o=(e.decisions?.length??0)+(e.sections?.length??0);if(!o||!xa())return{toggle:()=>n.toast(o?"This address cannot use the microphone":"Nothing here to answer")};r.hidden=!1;let s=null,l=()=>{},d=0,p=E=>{r.dataset.state=E,r.innerHTML=`${E==="listening"?A.stop:A.mic}<span>${E==="listening"?"Stop":"Speak"}</span>`,r.setAttribute("aria-busy",String(E==="writing"||E==="filling"||E==="starting")),r.title=E==="listening"?"Stop and fill in":"Say your answers"},c=()=>{a.hidden=!0,a.innerHTML=""},f=(E,L)=>{a.hidden=!1,a.innerHTML=L+lm(E)},v=E=>dm(E.map(L=>({id:L.id,...om(e,L),quoted:L.kind==="note"||L.kind==="end"}))),x=[],b="",h=(E,L,C="")=>{x=L??(e.notes===!1?[]:[vl(n.state(),E)]),x.length&&n.set(bl(n.state(),x));let N=x.length,z=N?["undo"]:e.notes!==!1?["keep"]:[];f(E,dr(L?N?`${N} filled in`:"Nothing to change":C||"Kept in the notes",z)+v(x)),b=N?"":E},u=E=>{let L=++d;p("filling"),f(E,dr("Filling in")),i.fill(nm(e,n.state(),n.at()),E).then(C=>{L===d&&h(E,am(e,n.state(),C))},()=>{L===d&&h(E,null,"The local model did not answer")}).finally(()=>{L===d&&p("off")})},m=()=>{d++,s?.cancel(),p("off"),c()},w=()=>{let E=im(n.state(),x);n.set(bl(n.state(),x,!0)),x=[],E.length?f("",dr(`Undone, ${E.length} edited since`)+v(E)):c()},S=()=>{d++,l=df(E=>E.key!=="Escape"||!s?!1:(m(),!0)),a.hidden=!1,s=cm(a,{state:E=>{p(E),E==="off"&&(s=null,l())},words:u,failed:E=>f("",dr(E))},[],{ears:i})},$=()=>{s?s.stop():r.getAttribute("aria-busy")!=="true"&&S()};return r.addEventListener("click",$),a.addEventListener("click",E=>{let L=E.target.closest("button");L?.dataset.said==="close"?m():L?.dataset.said==="undo"?w():L?.dataset.said==="keep"?h(b,null):L&&"go"in L.dataset&&n.go(L.dataset.go)}),p("off"),{toggle:$}}var ix={requested:"the agent was woken",queued:"the message waits for the agent",undelivered:"the agent was not told","no-origin":"the page names no agent to tell"},ox="Answered, but the agent was not told. It will see it next time it reads its pages.",sx=e=>!e||e.state==="no-target"?"":e.state==="written"?`<span class="fe-dp-sent-ruling" title="${y(`Noted on ${e.target} in the goal record`)}">Ruling noted on ${y(e.target.replace(/^(\w{6})\w{6}/,"$1\u2026"))}</span>`:`<span class="fe-dp-sent-ruling" data-tone="warn" title="${y(e.reason)}">Ruling not noted on ${y(e.target.replace(/^(\w{6})\w{6}/,"$1\u2026"))}</span>`,lx="Not sent. Nothing was written; the picks line is on your clipboard instead.",dx="Not sent. Nothing was written; the answer is on your clipboard to paste to the agent.",cx=new Set(["unavailable","dp_unavailable"]),fx=e=>e?.code??"",mm=()=>`<span class="fe-dp-bar-end">
  <button type="button" class="btn" id="fe-dp-panel" aria-pressed="false" aria-controls="fe-dp-answer" title="Preview the answer">${A.eye}Answer</button>
  <button type="button" class="btn" data-variant="outline" id="fe-dp-copy" title="Copy the answer">${A.copy}<span>Copy</span></button>
  <button type="button" class="btn" data-variant="solid" id="fe-dp-submit" title="Send to the agent">${A.send}Submit</button></span>`,um=()=>`
  <section class="card fe-dp-answer" id="fe-dp-answer" hidden aria-label="The answer as it will be sent">
    <p class="notice" id="fe-dp-answer-note" hidden></p>
    <pre class="fe-dp-answer-text" id="fe-dp-answer-text"></pre>
  </section>`,gm=()=>'<section class="card fe-dp-sent" id="fe-dp-sent" hidden></section>';function vm(e,t,n,r,a,i){let o=B=>t.querySelector(B),s=o("#fe-dp-answer"),l=o("#fe-dp-answer-text"),d=o("#fe-dp-answer-note"),p=o("#fe-dp-panel"),c=o("#fe-dp-copy"),f=o("#fe-dp-submit"),v=o("#fe-dp-sent"),x=n?"gcc":"outside",b="",h=null,u=0,m=!1,w=Promise.resolve(),S=(B,X,J="")=>{d.hidden=!B,d.textContent=B,d.title=J,X?d.dataset.tone=X:delete d.dataset.tone},$=()=>{let B=Ja(e,a.state());c.querySelector("span").textContent=B.flagged?`Copy (${B.flagged})`:"Copy",f.innerHTML=A.send+(h?"Replace answer":"Submit"),f.disabled=x!=="gcc"||m,f.title=x==="outside"?"This page is not in gcc's registry, so it cannot be sent; Copy gives the picks line":x==="down"?"gcc cannot be reached, so nothing can be sent; Copy gives the picks line":h?"Send a new answer in place of the one already sent":"Send the answer to the agent that asked"},E=()=>{let B=++u,X=a.state(),J=()=>{b=yf(e,X,a.given()),l.textContent=b,$()};return n?qe().dp("compose",n,wf(e,X,a.given())).then(ee=>{B===u&&(x="gcc",b=ee.answer,l.textContent=b,S(""),$())}).catch(ee=>{B===u&&(x="down",J(),S("Answer path down: gcc could not compose the answer, so nothing can be sent. Copy the picks line and paste it to the agent.","danger",we(ee)))}):(J(),S("This page is not in gcc's registry, so it cannot be sent. Copy gives the picks line to paste to the agent."),Promise.resolve())},L=null,C=()=>{$(),L&&clearTimeout(L),L=setTimeout(()=>{L=null,w=E()},150)},N=async()=>{let B=await a.settle();for(let X=null;L||X!==w;)L&&(clearTimeout(L),L=null,w=E()),X=w,await X;return B},z=B=>{s.hidden=!B,p.setAttribute("aria-pressed",String(B))},Z=async()=>{if(await N(),!await Xe(b)){z(!0),i("Copy was refused; the answer is in the panel to select by hand");return}Er(c),x!=="gcc"&&i("Copied the picks line; gcc did not compose it")},D=(B,X)=>{if(!h){v.hidden=!0;return}let J=B?.state?ix[B.state]??B.state:"whether the agent was told is not recorded",ee=X?kf(e,X):null;v.hidden=!1,v.dataset.told=B?.state??"unknown",v.innerHTML=`<p class="fe-dp-sent-head"><strong>Answered ${y(ua(h.submitted_at)==="just now"?"just now":`${ua(h.submitted_at)} ago`)}</strong>
        <span class="fe-dp-sent-told" title="${y(h.via?`Sent from the ${h.via}`:"Sent")}">${y(J)}</span>${sx(Y)}</p>
      ${ee?`<div class="fe-dp-sent-picks">${ee.picks.map(de=>`<span class="chip" data-size="sm" ${de.moved?'data-tone="due" data-fill':'data-tone="quiet"'} title="${y(`${de.id}${de.code} \xB7 ${de.moved?"moved off the recommendation":"as recommended"}`)}"><span>${y(de.id)} \xB7 ${y(de.label)}</span></span>`).join("")}</div>
        ${ee.lines.length?`<ul class="fe-dp-sent-lines">${ee.lines.map(de=>`<li>${y(de)}</li>`).join("")}</ul>`:""}`:""}
      <details class="fe-dp-sent-full"><summary>Full answer as sent</summary><pre>${y(h.answer)}</pre></details>`,$()},Y=null,q=async(B=!1)=>{let X=async de=>{if(!await qe().exists(r+de))return null;try{return JSON.parse(await qe().text(r+de))}catch{return null}};if(h=await X(".answer.json"),!h||typeof h.answer!="string"){h=null,D(null,null);return}let J=await X(".notify.json");Y=await X(".ruling.json");let ee=null;if(n)try{ee=xf(e,await qe().dp("parse",n,{answer:h.answer}))}catch{ee=null}ee&&(B||a.editedAt()<h.submitted_at*1e3)&&a.replace(ee),D(J,ee),C()},V=async()=>{if(m||(m=!0,$(),!await N().finally(()=>{m=!1,$()})&&!await Sr({title:"Submit without it?",note:"Something in a box is not saved.",yes:"Submit",icon:A.send})))return;if(x!=="gcc"||!n){let J=await Xe(b);z(!0),i(J?lx:"Not sent. Nothing was written; copy the picks line from the panel.");return}let X=!!h;if(!(X&&!await Sr({title:"Replace answer?",note:"The agent is told again.",yes:"Replace answer",icon:A.send}))){m=!0,$();try{let ee=(await qe().dp("submit",n,{answer:b,replace:X}))?.notify?.state;i(ee==="requested"?"Sent. The agent was woken.":ee==="queued"?"Sent. The agent is idle; the message waits for it.":ox),document.dispatchEvent(new CustomEvent("bfb-dp-answered",{detail:n})),await q(!0)}catch(J){let ee=fx(J);if(ee==="dp_conflict")i("Answered somewhere else already. Use Replace answer to send yours instead."),await q();else if(cx.has(ee)){let de=await Xe(b);z(!0),S("Not sent: gcc's page server is not answering, so nothing was written. Paste this answer to the agent, or Submit again once the server is back.","danger",we(J)),i(de?dx:"Not sent. Nothing was written; copy the answer from the panel.")}else z(!0),S(`Not sent: ${we(J)}`,"danger",String(ee||"")),i(`Not sent: ${we(J)}`)}finally{m=!1,$()}}};return p.addEventListener("click",()=>z(s.hidden)),c.addEventListener("click",()=>void Z()),f.addEventListener("click",()=>void V()),$(),w=E(),q(),{changed:C,togglePanel:()=>z(s.hidden),copy:Z,submit:V}}var wl=e=>`${e} ${e===1?"item":"items"}`;function px(e,t=Date.now()){if(!e)return[];let r=[["Project",e.project,""],["Session",e.session,""],["Goal",e.goal,"goal "],["Row",e.goal&&e.row?String(e.row).replace(/^#/,""):void 0,"#"],["Milestone",e.milestone,""],["Card",e.board?void 0:e.card,"card "]].filter(a=>!!a[1]).map(([a,i,o])=>({label:a,value:o+i,copy:i}));if(e.created){let a=Date.parse(e.created);if(Number.isNaN(a))r.push({label:"Asked",value:`asked ${e.created}`,copy:e.created});else{let i=ua(a/1e3,t/1e3);r.push({label:"Asked",value:i==="just now"?"asked just now":`asked ${i} ago`,copy:e.created,title:`Asked ${xr(a)}`,copyName:"the exact time"})}}return r}function hx(e){let t=qe().server;if(!e?.board||t===null)return"";let n=`${t}/b/${encodeURIComponent(e.board)}${e.card?`?card=${encodeURIComponent(e.card)}`:""}`;return`<a class="chip fe-dp-olink" data-size="sm" data-fill href="${y(n)}" target="_blank" rel="noopener" title="${e.card?"The card this page rules on":"The board this page belongs to"}">${kr.column}<span>${y(e.card||e.board)}</span></a>`}function mx(e,t){let n=e.decisions?.length??0,r=e.sections?.length??0,a=e.captures?.length??0,i=[a?`${a} to fill in`:"",n?`${n} decision${n===1?"":"s"}`:"",r?`${r} to review`:""].filter(Boolean).join(", "),o=e.origin?.topic;return`<header class="fe-dp-head">
      <div class="fe-dp-titlebar">
        <h1 class="fe-dp-title">${y(e.title||"Decisions")}</h1>
        <button type="button" id="fe-dp-files" class="btn" data-variant="outline" data-size="sm" data-tone="accent" data-docview-files title="Show the files in this folder">${A.list}Files</button>
      </div>
      ${o?`<p class="fe-dp-topicline"><span class="fe-dp-topic" title="Topic">${y(o)}</span></p>`:""}
      <p class="fe-dp-origin">${hx(e.origin)}${px(e.origin).map(s=>`<button type="button" class="fe-dp-fact" data-fact="${y(s.label.toLowerCase())}" data-copy="${y(s.copy)}"${s.copyName?` data-copy-name="${y(s.copyName)}"`:""} title="${y(`${s.title??s.label}. Click to copy ${s.copyName??s.copy}`)}">${y(s.value)}</button>`).join("")}<span class="fe-dp-count">${y(i)}</span></p>
      ${e.intro?`<div class="fe-dp-intro">${En($t(Pr(e.intro),t),6)}</div>`:""}
    </header>
    ${gm()}
    <div class="bar fe-dp-bar" id="fe-dp-bar">
      <span id="fe-dp-meter"></span>
      <span class="fe-dp-progress" id="fe-dp-progress" aria-live="polite"></span>
      <span class="fe-dp-bar-tools"><button type="button" class="btn" data-icon id="fe-dp-one" aria-label="One by one" aria-pressed="false" title="One card at a time">${A.docTabs}</button>
      ${e.notes!==!1?`<button type="button" class="btn" data-icon id="fe-dp-notes" aria-label="Notes" aria-pressed="false" title="Show a note field on every card">${A.notes}</button>`:""}
      <button type="button" class="btn" data-icon id="fe-dp-look" aria-label="Size" title="Picture and text size">${A.size}</button>
      <button type="button" class="btn" data-icon id="fe-dp-marks" aria-label="Marks" aria-pressed="true" title="Show or hide the marks on every picture" hidden>${A.tag}</button>
      <button type="button" class="btn" data-icon id="fe-dp-flagged" aria-label="Flagged" aria-pressed="false" title="Only cards you changed or noted">${A.pin}</button>
      <button type="button" class="btn" data-icon id="fe-dp-reset" aria-label="Reset" title="Put every answer back as drafted">${A.reset}</button></span>
      <span class="fe-dp-bar-gap"></span>${fm()}${mm()}
    </div>
    ${pm()}
    ${um()}`}function ux(e){return[...(e.captures??[]).map(t=>({id:t.id,label:t.title||t.id,group:Wi(t),quietId:!0})),...(e.decisions??[]).map(t=>({id:t.id,label:t.question,group:"Decisions"})),...(e.sections??[]).map(t=>({id:t.id,label:t.title||t.id,group:ll(t)}))]}var xl={id:"decision-page",on:"folder",claims:(e,t)=>t.includes("config.json"),async mount({root:e,base:t,path:n,toast:r,slug:a}){let i=null;try{i=bf(await qe().text(t+"config.json"))}catch{i=null}if(!i)return!1;let o=a??n.match(/\/decision-pages\/([^/]+)\/$/)?.[1];o&&qe().dp("seen",o).catch(()=>{}),e.innerHTML=`<div class="fe-dp-layout">
        <div class="fe-dp-col">${mx(i,t)}<div id="fe-dp-body">${Dh(i,t)}</div></div>
        <aside class="fe-dp-side">
          <button type="button" class="btn fe-dp-step" data-size="sm" id="fe-dp-prev" title="Previous card">${A.prev}Back</button>
          ${Ih(ux(i),"On this page")}
          <span class="fe-dp-step" id="fe-dp-at" aria-live="polite"></span>
          <button type="button" class="btn fe-dp-step" data-size="sm" data-variant="outline" id="fe-dp-next" title="Next card"><span>Next</span>${A.next}</button>
        </aside>
      </div>`,i.accent&&e.style.setProperty("--ac",i.accent),gx(i,e,o,t,n,r),vh(e,r),Fh(e,ts(i).replace("bfb-dp-answers:","")),$h(e),e.querySelector(".fe-dp-origin")?.addEventListener("click",l=>{let d=l.target.closest(".fe-dp-fact");d&&$r(d,d.dataset.copy).then(p=>r(p?`Copied ${d.dataset.copyName??d.dataset.copy}`:"Copy failed"))});let s=e.querySelector("#fe-dp-marks");if(e.querySelector(".fe-dv-media[data-marks]")){let l=pn("bfb-dp-marks-off",!1),d=p=>{mh(e,p),s.setAttribute("aria-pressed",String(p)),l.set(!p)};s.hidden=!1,s.addEventListener("click",()=>d(e.classList.contains("marks-off"))),d(!l.get())}return!0}};function gx(e,t,n,r,a,i){let o=ts(e),s=Le(o,null,H=>H===null||typeof H=="object"),l=Le(o.replace("bfb-dp-answers:","bfb-dp-edited:"),0,H=>typeof H=="number"),d=Le(o.replace("bfb-dp-answers:","bfb-dp-folded:"),[],Array.isArray),p=pn("bfb-dp-notes-on",!1),c=e.notes!==!1,f=es(e,s.get()),v=t.querySelector(".fe-dv-outline"),x=()=>[...t.querySelectorAll(".fe-dp-card")],b=()=>x().filter(H=>H.dataset.kind!=="capture"),h=H=>x().find(R=>R.dataset.id===H),u=(H,R)=>{let P=H.querySelector(".fe-dp-note"),he=H.querySelector(".fe-dp-addnote");!P||!he||(P.hidden=!R,he.setAttribute("aria-expanded",String(R)))},m=H=>{let R=H.dataset.id,P=Br(e,f,R);P?H.dataset.flag=P:delete H.dataset.flag;let he=H.querySelector("textarea[data-note]");he&&H.classList.toggle("has-note",!!he.value.trim());let ye=e.decisions?.find(dn=>dn.id===R)?.options.findIndex(dn=>dn.code===f.picks[R])??-1,Je=H.dataset.kind==="decision"?ye<0?"":String(ye+1):f.agree[R]===!1?"no":"";Ui(v,R,{state:P??"drafted",value:Je})},w=()=>{t.querySelector("#fe-dp-none").hidden=!t.classList.contains("flagged-only")||x().some(H=>H.dataset.flag)},S=()=>{let H=Ja(e,f),R=b().map(he=>he.dataset.id),P=he=>R.filter(ye=>Br(e,f,ye)===he).length;w(),t.querySelector("#fe-dp-meter").innerHTML=qh([{state:"changed",n:P("changed"),label:"changed"},{state:"noted",n:P("noted"),label:"noted"},{state:"drafted",n:P(null),label:"as drafted"}],"",wl(H.items)),t.querySelector("#fe-dp-progress").textContent=H.asDrafted?`${wl(H.items)} \xB7 all as drafted`:`${wl(H.items)} \xB7 ${H.flagged} flagged`},$=()=>{for(let R of b()){let P=R.dataset.id;if(R.dataset.kind==="decision")for(let Je of R.querySelectorAll('input[type="radio"]'))Je.checked=Je.value===f.picks[P];R.dataset.kind==="decision"&&nt.choose(R,f.picks[P]);let he=R.querySelector(".fe-dp-agree-sw");he&&(he.checked=f.agree[P]!==!1,R.classList.toggle("disagree",!he.checked));let ye=R.querySelector("textarea[data-note]");ye&&(ye.value=f.notes[P]??"",u(R,p.get()||!!ye.value.trim())),m(R)}let H=t.querySelector("#fe-dp-endnotes");H&&(H.value=f.endNotes),yt.paint(),C?.sync(),t.querySelector("#fe-dp-notes")?.setAttribute("aria-pressed",String(p.get())),S(),L?.changed()},E=()=>{s.set(f),l.set(Date.now()),S(),L?.changed(),C?.sync()},L=null,C=null,N=new Set(d.get());for(let H of t.querySelectorAll(".fe-dp-grp"))N.has(H.dataset.grp)&&(H.open=!1),H.addEventListener("toggle",()=>{H.open?N.delete(H.dataset.grp):N.add(H.dataset.grp),d.set([...N])});t.addEventListener("change",H=>{let R=H.target,P=R.closest(".fe-dp-card");if(P){if(R.type==="radio")f.picks[P.dataset.id]=R.value,nt.choose(P,R.value);else if(R.classList.contains("fe-dp-agree-sw"))f.agree[P.dataset.id]=R.checked,P.classList.toggle("disagree",!R.checked);else return;Y(P,!1),m(P),E()}}),t.addEventListener("input",H=>{let R=H.target;if(R.id==="fe-dp-endnotes"){f.endNotes=R.value,E();return}let P=R.closest(".fe-dp-card");!P||!R.dataset.note||(f.notes[R.dataset.note]=R.value,m(P),E())}),t.addEventListener("click",H=>{let R=H.target,P=R.closest(".fe-dp-addnote"),he=R.closest(".fe-dp-card");if(P&&he){V(he);return}let ye=R.closest(".fe-dp-rawbtn");if(ye){let Je=ye.closest(".fe-dp-preview");Je.dataset.view=Je.dataset.view==="raw"?"md":"raw",ye.setAttribute("aria-pressed",String(Je.dataset.view==="raw"))}he&&!R.closest("input, textarea, a, button, label")?Y(he,!1):he&&D(he)});let z=null,Z=()=>{},D=H=>{z!==H&&(z?.classList.remove("current"),z=H,H.classList.add("current"),de(),Z(),C?.follow(H.dataset.id))},Y=(H,R=!0)=>{if(D(H),H.focus({preventScroll:!0}),ee()){R&&(t.scrollTop=0);return}R&&H.scrollIntoView({block:H.offsetHeight>t.clientHeight-160?"start":"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},q=H=>{c&&(u(H,!0),D(H),H.querySelector("textarea[data-note]")?.focus())},V=H=>{let R=H.querySelector(".fe-dp-note");R&&!R.hidden?u(H,!1):q(H)},B=H=>{let R=h(H);if(!R)return;let P=R.closest("details");P&&!P.open&&(P.open=!0),Y(R)};Z=jh(v,t,x(),B,()=>z,()=>t.querySelector(".fe-dp-bar")?.offsetHeight??0);let X=()=>x().filter(H=>ee()?!t.classList.contains("flagged-only")||!!H.dataset.flag:H.offsetParent!==null),J=H=>{let R=X();if(!R.length)return;let P=z?R.indexOf(z):-1;Y(R[Math.max(0,Math.min(R.length-1,P<0?H>0?0:R.length-1:P+H))])},ee=()=>t.classList.contains("one"),de=()=>{let H=X(),R=z?H.indexOf(z):-1;t.querySelector("#fe-dp-at").textContent=`${R+1} of ${H.length}`,t.querySelector("#fe-dp-prev").disabled=R<=0,t.querySelector("#fe-dp-next").disabled=R<0||R>=H.length-1,t.classList.toggle("at-end",R===H.length-1)},tt=H=>{if(H&&!z){let he=x().filter(ye=>ye.offsetParent!==null);(he[0]??x()[0])&&D(he[0]??x()[0])}t.classList.toggle("one",H);let R=t.querySelector("#fe-dp-one");R.setAttribute("aria-pressed",String(H)),R.title=H?"Every card in a list":"One card at a time";let P=z?.closest("details");H&&P&&!P.open&&(P.open=!0),de(),H?t.scrollTop=0:z?.scrollIntoView({block:"start"})},qt=matchMedia(hl),re=()=>{qt.matches&&tt(!1),C?.set(qt.matches)},xe=Ae("bfb-dp-one-v1","auto"),Ge=()=>{tt(!ee()),xe.set(ee()?"on":"off")};t.querySelector("#fe-dp-one").addEventListener("click",Ge),t.querySelector("#fe-dp-prev").addEventListener("click",()=>J(-1)),t.querySelector("#fe-dp-next").addEventListener("click",()=>J(1));let nt=Sh(t,t.closest("[data-theme]")??document.documentElement),rt=H=>{if(t.classList.toggle("flagged-only",H),t.querySelector("#fe-dp-flagged").setAttribute("aria-pressed",String(H)),w(),ee()){let R=X();R.length&&!R.includes(z)&&Y(R[0])}de()},cr=H=>{if(c){p.set(H);for(let R of x())u(R,H||!!R.querySelector("textarea[data-note]")?.value.trim());t.querySelector("#fe-dp-notes")?.setAttribute("aria-pressed",String(H))}};t.querySelector("#fe-dp-notes")?.addEventListener("click",()=>cr(!p.get())),t.querySelector("#fe-dp-flagged").addEventListener("click",()=>rt(!t.classList.contains("flagged-only"))),t.querySelector('#fe-dp-none [data-a="clear"]').addEventListener("click",()=>rt(!1)),t.querySelector("#fe-dp-reset").addEventListener("click",async()=>{await Sr({title:"Clear answers?",note:"Your picks and notes go back to the draft.",yes:"Clear answers",icon:A.reset,danger:!0})&&(f=Fr(e),s.set(null),l.set(Date.now()),$())});let yt=gf(e,t,{path:a,slug:n,base:r},H=>{u(H,!0),D(H)},i),G=tm(e,t,{path:a,slug:n,base:r},()=>L?.changed());L=vm(e,t,n,r,{state:()=>f,replace:H=>{f=H,s.set(f),$()},editedAt:()=>l.get(),given:()=>G.given(),settle:async()=>(await yt.settle(),G.settle())},i);let Ye=()=>{let H=t.querySelector("#fe-dp-endnotes");H?.scrollIntoView({block:"center"}),H?.focus()},Qi=hm(e,t,{state:()=>f,set:H=>{f=H,E(),$()},go:H=>{H?B(H):Ye()},at:()=>z?.dataset.id??"",toast:i}),ue=()=>!t.hidden;pe("dp-speak",Qi.toggle,ue),pe("dp-next",()=>J(1),ue),pe("dp-prev",()=>J(-1),ue),pe("dp-one",Ge,ue),pe("dp-shot",H=>{let R=z??x().find(P=>P.querySelector(".fe-dv-stage"));R&&nt.step(R,H==="\u2190"?-1:1)},()=>ue()&&!!t.querySelector(".fe-dv-stage-rail")),pe("dp-first",()=>{let H=X();H[0]&&Y(H[0])},ue),pe("dp-last",()=>{let H=X();H.length&&Y(H[H.length-1])},ue),pe("dp-pick",H=>{let R=Number(H?.slice(-1)),P=z?.dataset.kind==="decision"?z.querySelectorAll('input[type="radio"]')[R-1]:void 0;P&&!P.checked&&(P.checked=!0,P.dispatchEvent(new Event("change",{bubbles:!0})))},()=>ue()&&z?.dataset.kind==="decision"),pe("dp-agree",()=>{let H=z?.querySelector(".fe-dp-agree-sw");H&&(H.checked=!H.checked,H.dispatchEvent(new Event("change",{bubbles:!0})))},()=>ue()&&z?.dataset.kind==="section"),pe("dp-record",()=>G.record(z),()=>ue()&&z?.dataset.kind==="capture"),pe("dp-note",()=>z&&q(z),()=>ue()&&c&&!!z&&z.dataset.kind!=="capture"),pe("dp-notes-all",()=>cr(!p.get()),()=>ue()&&c),pe("dp-end-notes",Ye,()=>ue()&&c),pe("dp-flagged",()=>rt(!t.classList.contains("flagged-only")),ue),pe("dp-theme",()=>Qt("theme"),ue),pe("dp-panel",()=>L?.togglePanel(),ue),pe("dp-copy",()=>void L?.copy(),ue),pe("dp-submit",()=>void L?.submit(),ue);let fr=()=>!!document.activeElement?.closest("#fe-dp textarea");pe("dp-esc",()=>{if(hh(t))return;let H=document.activeElement?.closest(".fe-dp-card");document.activeElement?.blur(),H&&Y(H,!1)},()=>ue()&&(fr()||!!t.querySelector(".zoomed"))),$(),C=Yh(e,t,{state:()=>f,flag:H=>Br(e,f,H),keep:yt.keep,go:H=>{let R=h(H);R&&D(R)}}),qt.addEventListener("change",re);let pr=[...t.querySelectorAll(".fe-dv-stage")].filter(H=>H.querySelectorAll(".fe-dv-media").length>2).length>1;tt(xe.get()==="on"||xe.get()==="auto"&&pr&&(t.parentElement?.clientWidth??0)>=1e3),re()}function bm(e){let t;return(n,r=2400,a)=>{let i=e.classList.contains("show");if(e.textContent=n,a){let o=document.createElement("button");o.className="fe-toast-act",o.textContent=a.label,o.title=a.label,o.addEventListener("click",()=>{a.run(),e.classList.remove("show")}),e.append(" \xB7 ",o),r=Math.max(r,6e3)}e.classList.toggle("act",!!a),fn(e),e.classList.add("show"),i&&Id(e),clearTimeout(t),t=setTimeout(()=>e.classList.remove("show"),r)}}var xm=Yt(ac,["dark","light","system"],"dark");function wm(){return xm.get()}var vx=()=>matchMedia("(prefers-color-scheme: dark)").matches;function yl(e){return e==="system"?vx()?"dark":"light":e}function Xi(e,t,n=!0){e.dataset.mode=t,e.dataset.theme=yl(t),n&&xm.set(t)}function bx(e){let t=()=>{document.documentElement.dataset.bfb=`${e.dataset.palette??""} ${e.dataset.theme??""}`.trim()};t(),new MutationObserver(t).observe(e,{attributes:!0,attributeFilter:["data-palette","data-theme"]})}function ym(e){bx(e),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{e.dataset.mode==="system"&&(e.dataset.theme=yl("system"))})}var D6=Ae("bfb-app-icon","classic");var kl="-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",Ee=(e,t,n,r=kl)=>({id:e,name:t,stack:`${n},${r}`}),wx=[{id:"system",name:"System",stack:kl},Ee("inter","Inter","Inter"),Ee("manrope","Manrope","Manrope"),Ee("open-sans","Open Sans","'Open Sans'"),Ee("avenir","Avenir Next","'Avenir Next',Avenir"),Ee("helvetica","Helvetica Neue","'Helvetica Neue',Helvetica"),Ee("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),Ee("seravek","Seravek","Seravek"),Ee("charter","Charter","Charter","Georgia,serif"),Ee("iowan","Iowan Old Style","'Iowan Old Style'","Georgia,serif")],xx=[{id:"system",name:"System",stack:kl},Ee("inter","Inter","Inter"),Ee("montserrat","Montserrat","Montserrat"),Ee("avenir","Avenir Next","'Avenir Next',Avenir"),Ee("futura","Futura","Futura"),Ee("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),Ee("gill","Gill Sans","'Gill Sans'"),Ee("editorial","Editorial","'PP Editorial Old'","Georgia,serif"),Ee("charter","Charter","Charter","Georgia,serif"),Ee("baskerville","Baskerville","Baskerville","Georgia,serif")],Sa="Menlo,Consolas,monospace",yx=[{id:"system",name:"System mono",stack:`'SF Mono',${Sa}`},Ee("jetbrains","JetBrains Mono","'JetBrains Mono'",Sa),Ee("fira","Fira Code","'Fira Code'",Sa),Ee("source","Source Code Pro","'Source Code Pro'",Sa),Ee("google","Google Sans Code","'Google Sans Code'",Sa)],kx={text:Ae("bfb-font-text","system"),head:Ae("bfb-font-head","rounded"),code:Ae("bfb-font-code","system")},Sx={text:wx,head:xx,code:yx},Ex={text:"--font-text",head:"--font-head",code:"--mono"};function $x(e){e.dataset.palette=sc(),e.dataset.sky=lc(),e.dataset.glow=dc(),e.dataset.motion=cc()}function km(e,t){document.documentElement.style.setProperty("--ui-text-scale",String((t.readerSize||15)/15)),e.style.setProperty("--rd-lh",String(t.readerLineHeight||1.65)),e.style.setProperty("--rd-code",`${t.readerCodeSize||13}px`),Mx(e),$x(e),e.dataset.mode=wm(),e.dataset.theme=yl(wm())}function Mx(e){for(let t of["text","head","code"]){let n=Sx[t];e.style.setProperty(Ex[t],(n.find(r=>r.id===kx[t].get())??n[0]).stack)}}var Tx=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Sm=e=>`${Tx[e.getMonth()]} ${String(e.getDate()).padStart(2,"0")}`;var Lx=()=>["127.0.0.1","localhost","[::1]"].includes(location.hostname),Em=()=>`<div id="fe-bar" class="bar">
    <div id="fe-bc"><a id="fe-dp-web-all" class="btn" data-size="sm" href="/dp/" title="Every decision page, waiting ones first">${A.opinion}<span>All decisions</span></a>${A.next}<b></b></div>
    <button id="fe-phone-btn" class="btn" data-icon title="Copy this page\u2019s link" aria-label="Copy link">${A.link}</button>
    ${Lx()?`<button id="fe-bug-btn" class="btn" data-icon title="File feedback about bfb" aria-label="File feedback">${A.bug}</button>`:""}
    <span class="bar-sep" aria-hidden="true"></span>
    <button id="fe-theme-btn" class="btn" data-icon title="Dark or light" aria-label="Dark or light">${Eo(A.appearance,"fe-sun")}${Eo(A.moon,"fe-moon")}</button>
    <button id="fe-help-btn" class="btn" data-icon title="Keys on this page" aria-label="Keys on this page">${st.help}</button>
    <button id="fe-settings-btn" class="btn" data-icon title="Settings for this page" aria-label="Settings">${st.gear}</button>
  </div>`,Cx=[{value:"system",label:"System"},{value:"light",label:"Light"},{value:"dark",label:"Dark"}];function $m(e,t){let n=a=>document.getElementById(a);n("fe-bc").querySelector("b").textContent=t.title,n("fe-phone-btn").addEventListener("click",a=>void $r(a.currentTarget,location.href.split("#")[0]).then(i=>t.toast(i?"Copied the link":"Copy failed"))),n("fe-theme-btn").addEventListener("click",()=>Qt("theme")),n("fe-settings-btn").addEventListener("click",a=>Vi.open(a.currentTarget,{html:`<span>Theme</span>${Ft("fe-dp-lk-theme",Cx,"Theme")}`,wire:()=>{let i=n("fe-dp-lk-theme");i.value=e.dataset.mode??"system",i.addEventListener("change",()=>t.theme(i.value))}}));let r=n("fe-bug-btn");r?.addEventListener("click",()=>Ax(r,t))}var Ea=null;function Ax(e,t){if(Ea?.open){Ea.close("api");return}let n=document.createElement("div");n.className="fe-bug",n.innerHTML=`<div class="fe-bug-h"><span class="fe-bug-ico">${A.bug}</span><span class="fe-bug-tt"><b>Feedback</b><span>${y(Sm(new Date))}</span></span></div>
    <div class="fe-bug-body"><textarea class="tb" aria-label="Feedback" placeholder="What is wrong, or what would help" spellcheck="true"></textarea>${Bt}
    <div class="fe-bug-f"><span class="fe-bug-say" role="status"></span><button type="button" class="btn" data-size="sm" data-variant="solid" title="File it (\u2318\u21B5)">${A.check}File</button></div></div>`;let r=n.querySelector("textarea"),a=n.querySelector("button"),i=n.querySelector(".fe-bug-say"),o=async()=>{if(!r.value.trim()||a.disabled)return;a.disabled=!0,i.textContent="";let s=await fetch("/api/bfb-feedback",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({text:`${r.value.trim()} (${location.href.split("#")[0]})`})}).catch(()=>null),l=await s?.json().catch(()=>null);if(a.disabled=!1,!s?.ok){i.textContent=l?.error??"gcc's page server is not answering";return}Ea?.close("pick"),t.toast("Filed in bfb\u2019s feedback")};a.addEventListener("click",()=>void o()),Gn(r,s=>{s.stopPropagation(),s.key==="Enter"&&(s.metaKey||s.ctrlKey)?(s.preventDefault(),o()):s.key==="Escape"&&Ea?.close("api")}),Ea=Pe(n,{kind:"popover",anchor:e,align:"end",offset:8,role:"dialog",label:"File feedback",focus:r,onClose:()=>n.remove()})}var iC=Ae("bfb-goto-last-v1");function Mm(e){if(!vr(e))return null;let t=e.indexOf("#"),n=t<0?"":e.slice(t),r=(t<0?e:e.slice(0,t)).replace(/\?.*$/,"").slice(On().length);try{return{path:decodeURIComponent(r+Td(n)),spot:Ld(n)}}catch{return null}}var zx=()=>lt.filter(e=>e.group==="Decision page"||e.id==="keys"),Ox=`html,body{margin:0;height:100%;background:var(--bg)}#fe.fe-dp-web{container:web/inline-size;position:fixed;inset:0;display:flex;flex-direction:column}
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
.fe-dp-web-fail{max-width:640px;margin:15vh auto;padding:0 var(--sp-6);color:var(--mt)}`,Hx=e=>/^\/dp\/([a-z0-9][a-z0-9._-]{0,80})\/?$/.exec(e)?.[1]??null,Nx=e=>e===409?"dp_conflict":"dp_failed";async function Zi(e,t){let n;try{n=await fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)})}catch{throw new De("dp_unavailable","gcc's page server is not answering; nothing was written")}let r=await n.json().catch(()=>({}));if(!n.ok)throw new De(Nx(n.status),typeof r.error=="string"?r.error:`the server answered ${n.status}`);return r}async function Px(e){for(let t=0;t<60;t++){try{let n=await fetch(".notify.json",{cache:"no-store"});if(n.ok){let r=await n.json();if(r.at&&Date.parse(r.at)>=e)return r}}catch{}await new Promise(n=>setTimeout(n,200))}return null}async function Dx(e,t,n){let r=encodeURIComponent(t),a=n??{};if(e==="compose")return{answer:(await Zi(`/api/dp-compose/${r}`,{state:n??null})).answer};if(e==="parse")return(await Zi(`/api/dp-parse/${r}`,{answer:a.answer??""})).state;if(e==="seen")return Zi(`/api/dp-seen/${r}`,{});let i=Date.now()-1e3;return{...await Zi(`/api/dp-submit/${r}`,{answer:a.answer??"",replace:a.replace===!0,via:"page"}),notify:await Px(i)}}async function $a(e,t){let n=await fetch(`/api/dp-captures/${encodeURIComponent(e)}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)}).catch(()=>{throw new De("dp_unavailable","gcc's page server is not answering")}),r=await n.json().catch(()=>null);if(n.status===404)throw new De("no_captures","the page server has no boxes");if(!n.ok||!r?.takes)throw new De(r?.code??"dp_failed",r?.message??`the server answered ${n.status}`);return r}async function Sl(e,t){let n=await fetch(`/api/dp-hear/${encodeURIComponent(e)}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)}).catch(()=>{throw new De("dp_unavailable","gcc's page server is not answering")});if(n.status===404)throw new De("hear_missing","the page server cannot listen yet");let r=await n.json().catch(()=>({}));if(!n.ok||r.t==="error")throw new De(String(r.code??"hear_failed"),String(r.message??`the server answered ${n.status}`));return r}async function Tm(){document.head.insertAdjacentHTML("beforeend",'<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">');let e=document.createElement("style");e.textContent=vd+xd+Ed+Ox,document.head.appendChild(e),document.body.innerHTML=`<div id="fe" class="fe-dp-page fe-dp-web">${Em()}<main id="fe-main"><div id="fe-dp"></div></main><div id="fe-toast"></div></div>`;let t=document.getElementById("fe"),n=document.getElementById("fe-dp"),r=Ae("kanban-theme"),a=()=>{let x=r.get();return x==="dark"||x==="light"?x:null};km(t,Gt()),Jh(t),nf(document.body),Tf(t),Xi(t,a()??"system",!1),ym(t);let i=bm(document.getElementById("fe-toast")),o=x=>{n.innerHTML=`<p class="fe-dp-web-fail">${y(x)}</p>`},s=Hx(location.pathname);if(!s){o("This address is not a decision page. Pages live at /dp/<name>/.");return}let l=x=>(Pc(No(x.match(/\/Users\/(?!Shared\b)[^/\s"'\\]+/)?.[0]??"")),x);Gc({text:x=>fetch(x,{cache:"no-store"}).then(b=>{if(!b.ok)throw new Error(`${b.status}`);return b.text()}).then(l),exists:x=>fetch(x,{cache:"no-store"}).then(b=>b.ok,()=>!1),dp:Dx,server:["127.0.0.1","localhost","[::1]"].includes(location.hostname)?"":null,ears:{hear:(x,b)=>Sl(s,{base64:x,mime:b}).then(h=>String(h.text??"")),warm:x=>Sl(s,{warm:!0,form:x}),fill:(x,b)=>Sl(s,{fields:x,text:b})},captures:()=>({list:()=>$a(s,{do:"list"}),add:(x,b)=>$a(s,{do:"add",id:x,...b}),drop:(x,b)=>$a(s,{do:"drop",id:x,n:b}),text:(x,b,h)=>$a(s,{do:"text",id:x,text:b,was:h}),words:(x,b)=>$a(s,{do:"words",id:x,n:b})})}),lf(()=>{let x=document.activeElement;return{scopes:new Set(["any","decision"]),typing:!!x&&(x.tagName==="TEXTAREA"||x.tagName==="INPUT"&&x.type==="text"||x.isContentEditable),blocked:!1}}),cf(),pe("theme",()=>{let x=t.dataset.theme==="dark"?"light":"dark";Xi(t,x),r.set(x)});let d=new URL(".",location.href).href;if(!await Promise.resolve(xl.mount({root:n,base:d,path:location.pathname,toast:x=>i(x),slug:s})).catch(()=>!1)){o("This page could not be drawn: its config.json is missing or is not a decision page.");return}Lf(n,xl.id),document.title=n.querySelector(".fe-dp-title")?.textContent||"Decision page";let c=document.getElementById("fe-help-btn"),f=null,v=()=>{if(f?.open){f.close();return}let x=document.createElement("div");x.className="fe-ctx fe-dp-web-keys",x.innerHTML=`<p class="fe-dp-web-keys-h">Keys on this page</p>${zx().map(b=>`<div class="fe-dp-web-key"><span>${b.keys.map(h=>`<kbd>${y(h)}</kbd>`).join(" ")}</span><span>${y(b.title)}</span></div>`).join("")}`,document.body.appendChild(x),f=Pe(x,{kind:"popover",anchor:c,place:"below",align:"end",label:"Keys on this page",onClose:()=>x.remove()})};c.addEventListener("click",v),pe("keys",v),$m(t,{title:document.title,toast:i,theme:x=>{Xi(t,x),x==="system"?r.set(""):r.set(x)}}),n.addEventListener("click",x=>{let b=x.target.closest('a[href^="file:"]'),h=b&&!x.defaultPrevented?Mm(b.href):null;if(!h)return;x.preventDefault();let u=/\/decision-pages\/([^/]+)\/?$/.exec(h.path)?.[1];u?Is(`/dp/${u}/`):Xe(h.path).then(m=>i(m?"Copied the path. Open it in bfb.":"Copy failed"))})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>void Tm()):Tm();})();
