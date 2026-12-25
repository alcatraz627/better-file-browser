"use strict";(()=>{var vi=`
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
`;var bi=`/* Button, the one button part (docs/system/button.md). Class btn.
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

`;var xi=`/* A long folder name (a hash, a generated id) shortens so the path around it stays readable. */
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
`;var wi=`/* Every part of the listing sits in #fe-listing, which adds no box of its own. A page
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
`;var yi=`/* A hidden sidebar peeks out over the page from the left edge (side-peek.ts). */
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
`;var ki=`/* The label for anything with a title (tooltip.ts); same surface as the row card #fe-tip. */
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
`;var Si=`/* Settings' live preview: four bfb windows in blocks over the open page of Look, Browse or Reading.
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
`;var Ei=`/* Rows sliding under the page's name go behind frost, which comes in with the scroll: at rest there is no band. */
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
`;var Ti=`/* Comment threads: a quote, then each comment with who and when, then chips. */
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
`;var Mi=`/* Find in file, at the right end of the file bar. */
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
`;var Li=`/* Wrap (Settings, and the file bar toggle): long lines fold inside the page. */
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
`;var $i=`/* A directions doc: one tone per state mark, on the row's edge, the meters and the filter chips. */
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
`;var Qe="cubic-bezier(.22,1,.36,1)";var Ci=`/* The frame (design-system.md): the sidebar lies on the ground, and the work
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
:root{--bg:oklch(0.172 0.016 255);--s1:oklch(0.2 0.016 255);--s2:oklch(0.268 0.016 255);--s3:oklch(0.34 0.016 255);--bd:oklch(0.325 0.016 255);--bd2:oklch(0.42 0.016 255);--tx:oklch(0.945 0.008 255);--mt:oklch(0.785 0.014 255);--dm:oklch(0.69 0.014 255);--ac:oklch(.80 .095 262);--tx-on-ac:oklch(0.19 0.016 255);--dir:oklch(.80 .060 250);--hover:color-mix(in srgb,var(--tx) 6%,transparent);--on:color-mix(in srgb,var(--ac) 18%,transparent);--card:color-mix(in srgb,var(--s1),var(--s2) 62%);--t-fast:${140}ms;--t-base:${240}ms;--t-slow:${360}ms;--ease:${Qe};--mono:'SF Mono',Menlo,Consolas,monospace;--font-text:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;--font-head:var(--font-text);--nc-red:oklch(.74 .12 22);--nc-orange:oklch(.78 .105 52);--nc-yellow:oklch(.84 .105 95);--nc-green:oklch(.78 .10 150);--nc-teal:oklch(.78 .085 188);--nc-blue:oklch(.77 .095 252);--nc-purple:oklch(.77 .095 300);--nc-pink:oklch(.78 .10 352);--fs-xs:calc(10.5px * var(--ui-text-scale,1));--fs-sm:calc(11.5px * var(--ui-text-scale,1));--fs-md:calc(12.5px * var(--ui-text-scale,1));--fs-lg:calc(13px * var(--ui-text-scale,1));--fs-xl:calc(15.5px * var(--ui-text-scale,1));--row-h:32px;--row-r:8px;--row-px:10px;--row-gap:var(--sp-4);--row-ic:16px;--row-fs:var(--fs-lg);--pop-r:14px;--pop-pad:6px;--pop-bd:transparent;--pop-blur:blur(16px) saturate(1.2)}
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
`;var Ai=`
.fe-srch-file{display:flex;align-items:flex-start;min-height:var(--ctl-md)}
.fe-srch-file>svg{flex:none}
.fe-srch-tx{display:flex;flex-direction:column;min-width:0;flex:1;line-height:1.35}
.fe-srch-file .fe-sl{white-space:normal;overflow-wrap:anywhere;font-weight:550}
.fe-srch-dir{font-size:var(--fs-sm);color:var(--dm);overflow-wrap:anywhere}
.fe-srch-snip{font:var(--fs-sm)/1.45 var(--mono);color:var(--mt);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
#fe-srch mark,.fe-srch-ctx mark,.fe-pf-list mark{background:color-mix(in oklab,var(--nc-yellow) 34%,transparent);color:var(--tx);border-radius:var(--r-xs)}
`;var Oi=`/* Search and Ask lenses: a form at the row inset, results as ordinary rows. */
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
`;var zi=`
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
`;var Ni=`/* Review fixes: Settings follows the page order (panel a step below, cards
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
`;var Pi=`/* A decision page takes the listing's place; Files brings the listing back. While the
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
`;var Di=`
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
`;var Ii=`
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
`;var Hi=`/* The export preview: the settings down the left, the page as it will be saved on the right. */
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
`;var qi=`/* Each window carries its place in the stack in --peek-n, which src/peek-window.ts raises on a press. */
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
`;var Ri=`/* Parts that start hidden and are shown by clearing their hidden attribute. */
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
`;var _i=vi+bi+xi+wi+yi+ki+Si+Ei+Ti+Mi+Li+$i+Ci+Ai+Oi+zi+Ni+Pi+Di+Ii+Hi+qi+Ri;var ji=`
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
`;var Fi=`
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
`;var Ki=`
${Fi}.fe-set-thumb[data-p="pine"]{--a:oklch(.83 .095 170);--b:oklch(.242 0.015 190)}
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




${ji}/* App icons: a grid of 16 tiles. */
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
`;var Bn=[["aurora","Aurora","95% 110% at 4% -12%","90% 115% at 98% -6%","120% 90% at 46% 118%"],["horizon","Horizon","95% 80% at 8% 114%","95% 80% at 94% 114%","150% 62% at 50% 122%"],["dawn","Dawn","85% 82% at 12% -16%","85% 82% at 90% -16%","160% 64% at 50% -22%"],["corner","Corner","78% 96% at 104% -10%","118% 140% at 104% -10%","70% 70% at -8% 112%"],["sweep","Sweep","84% 96% at -4% -8%","74% 74% at 52% 52%","84% 96% at 104% 108%"],["halo","Halo","46% 56% at 38% 36%","50% 60% at 74% 48%","90% 60% at 54% 112%"],["tide","Tide","62% 130% at -10% 46%","62% 130% at 110% 54%","90% 46% at 50% 118%"],["plain","Plain","0 0 at 0 0","0 0 at 0 0","0 0 at 0 0"]],Bi=[["palette","Palette",0,0,0],["northern","Northern",165,300,250],["lagoon","Lagoon",190,240,215],["ice","Ice",215,262,235],["dusk","Dusk",275,330,250],["iris","Iris",255,300,280],["orchid","Orchid",335,290,310],["berry","Berry",355,305,330],["sunset","Sunset",35,345,310],["ember","Ember",42,15,350],["peach","Peach",20,45,330],["twilight","Twilight",268,20,300],["mint","Mint",172,205,155],["meadow","Meadow",145,180,160],["reef","Reef",25,200,230],["opal","Opal",180,345,265]],yd={pine:[190,230,165],teal:[170,235,200],forest:[175,200,150],matcha:[155,185,145],solar:[205,240,190],grove:[30,165,45],copper:[345,20,40],ember:[350,25,40],coral:[340,25,10],sand:[300,15,340],plum:[325,285,310]},Wn=[["drift","Drift"],["breathe","Breathe"],["turn","Turn"],["sway","Sway"],["orbit","Orbit"],["glimmer","Glimmer"],["still","Still"]],Or={sky:"plain",glow:"palette",motion:"still"},Un=Bn.map(e=>e[0]),Vn=Bi.map(e=>e[0]),kd=[[1,0],[.74,18],[.44,36],[.18,54],[.05,70]],Sd=[62,66,52],Ed=(e,t)=>`--glow${e}:radial-gradient(var(--at${e}) in oklab,${kd.map(([r,n])=>`color-mix(in oklab,var(--g${e}) ${Math.round(t*r)}%,transparent) ${n}%`).join(",")},transparent 84%)`,Wi={dark:[[.5,.08],[.46,.095],[.42,.08]],light:[[.86,.075],[.85,.075],[.86,.065]]},Td=[-74,38,-8],Ar=e=>Wi[e].map(([t,r],n)=>`--g${n+1}:oklch(from var(--ac) ${t} min(${r},c) calc(h + ${Td[n]}))`).join(";"),Kn=e=>Wi[e].map(([t,r],n)=>`--g${n+1}:oklch(${t} ${r} var(--h${n+1}))`).join(";"),Ui=`
:root,#fe{${Bn[0].slice(2).map((e,t)=>`--at${t+1}:${e}`).join(";")}}
:root,#fe,#fe .fe-sky[data-glow="palette"]{${Ar("dark")}}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky[data-glow="palette"]{${Ar("light")}}
#fe[data-glow="palette"] .fe-sky[data-p]{${Ar("dark")}}
#fe[data-theme="light"][data-glow="palette"] .fe-sky[data-p]{${Ar("light")}}
${Bn.map(([e,,...t])=>`:is(#fe,.fe-sky)[data-sky="${e}"]{${t.map((r,n)=>`--at${n+1}:${r}`).join(";")}}`).join(`
`)}
${Bi.slice(1).map(([e,,...t])=>`:is(#fe,.fe-sky)[data-glow="${e}"]{${t.map((r,n)=>`--h${n+1}:${r}`).join(";")}}`).join(`
`)}
${Object.entries(yd).map(([e,t])=>["",'[data-theme="light"]'].map(r=>`#fe[data-palette="${e}"]${r}[data-glow="palette"],#fe[data-palette="${e}"]${r} .fe-sky[data-glow="palette"],#fe${r}[data-glow="palette"] .fe-sky.fe-sky[data-p="${e}"]{${t.map((n,a)=>`--h${a+1}:${n}`).join(";")};${Kn(r?"light":"dark")}}`).join(`
`)).join(`
`)}
#fe[data-glow]:not([data-glow="palette"]),#fe .fe-sky[data-glow]:not([data-glow="palette"]){${Kn("dark")}}
#fe[data-theme="light"][data-glow]:not([data-glow="palette"]),#fe[data-theme="light"] .fe-sky[data-glow]:not([data-glow="palette"]){${Kn("light")}}
:root,#fe,#fe .fe-sky{${Sd.map((e,t)=>Ed(t+1,e)).join(";")};
  --ground:color-mix(in oklab,var(--bg) 90%,var(--g3))}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky{--ground:oklch(from var(--bg) max(l,.94) c h)}
`;var Vi=Ui+`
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
`;var zr="bfb-kv-migrated",Md="bfb-strip-v2:",de=new Map,Rt=new Map,Fe=new Map,vt=null,Gn=[];function et(e){Gn.push(e),!vt&&typeof window<"u"&&window.addEventListener("storage",t=>{t.key&&Nr(t.key)&&e(t.key)})}var Nr=e=>e.startsWith("bfb-")&&!e.startsWith(Md)&&e!==zr;function Ld(){try{return typeof chrome<"u"&&chrome.storage?.local||null}catch{return null}}function $d(){let e=[];try{for(let t=0;t<localStorage.length;t++){let r=localStorage.key(t);r&&Nr(r)&&e.push(r)}}catch{}return e}async function Yi(){let e=Ld();if(!e)return;let t;try{t=await e.get(null)}catch{return}vt=e,de.clear();for(let[r,n]of Object.entries(t))Nr(r)&&typeof n=="string"&&de.set(r,n);if(!t[zr]){let r={[zr]:"1"};for(let n of $d()){if(de.has(n))continue;let a=localStorage.getItem(n);a!==null&&(de.set(n,a),r[n]=a)}try{await e.set(r)}catch{for(let[n,a]of Object.entries(r))Fe.set(n,a)}}chrome.storage.onChanged.addListener((r,n)=>{if(n==="local")for(let[a,i]of Object.entries(r)){if(!Nr(a))continue;Fe.delete(a);let o=Rt.get(a),s=o?.indexOf(i.newValue)??-1;if(o&&s>=0){o.splice(0,s+1),o.length||(Rt.delete(a),de.get(a)!==i.newValue&&(de.set(a,i.newValue),Gn.forEach(l=>l(a))));continue}typeof i.newValue=="string"?de.set(a,i.newValue):de.delete(a),Gn.forEach(l=>l(a))}})}function bt(e){if(!vt)try{return localStorage.getItem(e)}catch{return null}return de.get(e)??null}function _t(e,t){if(!vt){try{localStorage.setItem(e,t)}catch{}return}de.get(e)===t&&!Fe.has(e)||(de.set(e,t),Fe.delete(e),Ad(),Ji(e,t))}function Ji(e,t){Rt.set(e,[...Rt.get(e)??[],t]);let r=()=>{Rt.delete(e),(de.get(e)===t||e===zr)&&Fe.set(e,t)};try{Xi(vt.set({[e]:t}).catch(r))}catch{r()}}function Cd(e){let t=()=>{de.has(e)||Fe.set(e,null)};try{Xi(vt.remove(e).catch(t))}catch{t()}}function Ad(){let e=[...Fe];Fe.clear();for(let[t,r]of e)r===null?Cd(t):Ji(t,r)}var Gi=new Set;function Xi(e){Gi.add(e),e.finally(()=>Gi.delete(e))}var xt=[{id:"palette",group:"Anywhere",title:"Command palette",keys:["\u2318K"],own:!0,over:!0,named:'[data-hp-act="palette"]'},{id:"keys",group:"Anywhere",title:"Keyboard map",keys:["?"],own:!0,over:!0,button:"#fe-help-btn",icon:"keyboard",named:'[data-hp-act="keys"]'},{id:"keys-any",group:"Anywhere",title:"Keyboard map, while typing too",keys:["\u2318/"],own:!0,over:!0,field:!0,icon:"keyboard"},{id:"undo-shown",group:"Anywhere",title:"Undo, while a message offers it",keys:["\u2318Z"],own:!0,over:!0,icon:"reset"},{id:"settings",group:"Anywhere",title:"Settings",keys:[","],own:!0,over:!0,button:"#fe-settings-btn",icon:"pi:gear",named:'[data-hp-act="settings"]'},{id:"hints",group:"Anywhere",title:"Show keys on screen",keys:["hold \u2325"],own:!0,over:!0,fixed:!0,icon:"keyboard"},{id:"area-next",group:"Anywhere",title:"Next area",keys:["F6","\u2303`"],own:!0,over:!0,icon:"stack"},{id:"area-prev",group:"Anywhere",title:"Previous area",keys:["\u21E7F6","\u2303\u21E7`"],own:!0,over:!0,icon:"stack"},{id:"sidebar",group:"Anywhere",title:"Sidebar on or off",keys:["\\"],own:!0,over:!0,button:"#fe-side-toggle",icon:"preview",setting:"#fe-st-sidebar"},{id:"theme",group:"Anywhere",title:"Dark or light",keys:["t"],own:!0,over:!0,button:"#fe-theme-btn",icon:"appearance",setting:'input[name="bfb-theme"]'},{id:"feedback",group:"Anywhere",title:"File feedback",keys:["\u21E7F"],own:!0,over:!0,button:"#fe-bug-btn",icon:"bug",named:".fe-fb-new"},{id:"talk",group:"Anywhere",title:"Talk: into this text box, or choose where it goes",keys:["\u2325M"],own:!0,over:!0,field:!0,button:"#fe-talk-btn",icon:"mic",named:".fe-voice, .fe-talk [data-talk]"},{id:"esc",group:"Anywhere",title:"Close, or step back",keys:["Esc"],fixed:!0,icon:"close"},{id:"up",group:"Go",title:"Parent folder",keys:["\u232B","\u2318\u2191","h"],own:!0,over:["\u2318\u2191"],icon:"prev"},{id:"home",group:"Go",title:"Home",keys:["g h","e 0"],own:!0,over:!0,icon:"pi:home",named:"#fe-tab-home"},{id:"path",group:"Go",title:"Type a path",keys:["l"],own:!0,button:"#fe-open-path",icon:"link"},{id:"goto-bg",group:"Go",title:"Open the typed path as a background tab",keys:["\u2325\u21A9"],scope:"goto",own:!0,field:!0,icon:"link"},{id:"open-pick",group:"Go",title:"Open a file or folder",keys:["o"],own:!0,button:"#fe-open-pick",icon:"folderOpen",named:'[data-hp-act="pick"]'},{id:"save",group:"Go",title:"Save or unsave folder",keys:["b"],own:!0,button:"#fe-bm-btn",icon:"pi:bm"},{id:"here-link",group:"Go",title:"Copy a link to this page",keys:["\u21E7L"],own:!0,button:"#fe-phone-btn",icon:"phone"},{id:"here-path",group:"Go",title:"Copy the path of this page",keys:["\u21E7P"],own:!0,button:"#fe-path-btn",icon:"copyPath"},{id:"here-with",group:"Go",title:"Open this page with another app",keys:["\u21E7X"],own:!0,button:"#fe-open-with",icon:"external"},{id:"terminal",group:"Go",title:"Terminal here",keys:["`"],own:!0,button:"#fe-term-btn",icon:"terminal"},{id:"terminal-copy",group:"Go",title:"Copy terminal command",keys:["\u21E7`"],own:!0,icon:"copy"},{id:"to-listing",group:"Go",title:"Focus the listing",keys:["g l"],own:!0,icon:"list"},{id:"area-leave",group:"Go",title:"Close the sidebar over the page, or go back to the listing",keys:["Esc"],own:!0,over:!0,fixed:!0},{id:"crumb-menu",group:"Go",title:"Folder menu of a path crumb",keys:["\u2193"],scope:"bar",own:!0},{id:"to-sidebar",group:"Go",title:"Focus the sidebar",keys:["g s"],own:!0,icon:"preview"},{id:"to-tabs",group:"Go",title:"Focus the tabs",keys:["g t"],own:!0,icon:"tab"},{id:"to-toolbar",group:"Go",title:"Focus the toolbar",keys:["g b"],own:!0,icon:"stack"},{id:"to-path",group:"Go",title:"Focus the path bar",keys:["g p"],own:!0,icon:"link"},{id:"lens-home",group:"Go",title:"Home",keys:["g 0"],own:!0},{id:"lens-places",group:"Go",title:"Places",keys:["g 1"],own:!0,button:"#fe-rail-places",icon:"disk"},{id:"lens-saved",group:"Go",title:"Saved",keys:["g 2"],own:!0,button:"#fe-rail-saved",icon:"pi:bm"},{id:"lens-notes",group:"Go",title:"Notes",keys:["g 3"],own:!0,button:"#fe-rail-notes",icon:"notes"},{id:"lens-recent",group:"Go",title:"History",keys:["g 4"],own:!0,button:"#fe-rail-history",icon:"pi:recent"},{id:"lens-search",group:"Go",title:"Search",keys:["g 5"],own:!0,button:"#fe-rail-search",icon:"pi:search"},{id:"search-large",group:"Go",title:"Search in a large window",keys:["g f"],own:!0,icon:"pi:search"},{id:"lens-ask",group:"Go",title:"Ask",keys:["g 6"],own:!0,button:"#fe-rail-ask",icon:"ai"},{id:"ask-dock",group:"Go",title:"Dock the chat at the right, or put it back",keys:["g d"],own:!0,button:"#fe-ask-dock-btn",icon:"preview"},{id:"lens-docs",group:"Go",title:"Comments",keys:["g 7"],own:!0,button:"#fe-rail-comments",icon:"comment"},{id:"lens-dp",group:"Go",title:"Decisions",keys:["g 8"],own:!0},{id:"move",group:"Listing",title:"Move",keys:["\u2191","\u2193","k","j"],scope:"listing",own:!0,slots:["Up","Down","Up","Down"]},{id:"extend-up",group:"Listing",title:"Select upward",keys:["\u21E7\u2191"],scope:"listing",own:!0},{id:"extend-down",group:"Listing",title:"Select downward",keys:["\u21E7\u2193"],scope:"listing",own:!0},{id:"first",group:"Listing",title:"First item",keys:["Home","g g"],scope:"listing",own:!0},{id:"last",group:"Listing",title:"Last item",keys:["End","\u21E7G"],scope:"listing",own:!0},{id:"page-up",group:"Listing",title:"Page up",keys:["PgUp"],scope:"listing",own:!0},{id:"list-rename",group:"Listing",title:"Rename the file",keys:["F2"],scope:"listing",own:!0},{id:"list-trash",group:"Listing",title:"Move the selected to the Trash",keys:["\u2318\u232B"],scope:"listing",own:!0,once:!0,icon:"trash"},{id:"page-down",group:"Listing",title:"Page down",keys:["PgDn"],scope:"listing",own:!0},{id:"open",group:"Listing",title:"Open",keys:["\u21A9","\u2318\u2193"],scope:"listing",own:!0},{id:"open-bg",group:"Listing",title:"Keep as a background tab",keys:["\u2325\u21A9"],scope:"listing",own:!0,icon:"tab"},{id:"open-chrome",group:"Listing",title:"Open in a Chrome tab",keys:["\u2318\u21A9"],scope:"listing",own:!0,icon:"external"},{id:"look",group:"Listing",title:"Preview",keys:["Space"],scope:"listing",own:!0,named:".fe-act-pv"},{id:"tree-open",group:"Listing",title:"Expand folder (Tree)",keys:["\u2192"],scope:"tree",own:!0,icon:"folderOpen"},{id:"tree-close",group:"Listing",title:"Collapse folder (Tree)",keys:["\u2190"],scope:"tree",own:!0,icon:"pi:folder"},{id:"tree-all",group:"Listing",title:"Expand all (Tree)",keys:["\u21E7\u2192"],scope:"tree",own:!0},{id:"tree-none",group:"Listing",title:"Collapse all (Tree)",keys:["\u21E7\u2190"],scope:"tree",own:!0},{id:"tree-levels",group:"Listing",title:"Expand 1 to 9 levels (Tree)",keys:["v 1\u20269"],scope:"tree",own:!0,slots:["Levels"]},{id:"tree-reach",group:"Listing",title:"Filter opens folders (Tree)",keys:["v f"],scope:"tree",own:!0},{id:"menu",group:"Listing",title:"Item menu",keys:["x","\u21E7F10"],scope:"listing",own:!0,icon:"list"},{id:"select-all",group:"Listing",title:"Select all",keys:["\u2318A"],scope:"listing",own:!0,icon:"task"},{id:"list-clear",group:"Listing",title:"Keep only the last one selected",keys:["Esc"],scope:"listing",own:!0,fixed:!0},{id:"copy-paths",group:"Listing",title:"Copy selected paths",keys:["\u2318C"],scope:"listing",own:!0,icon:"copyPath"},{id:"copy-path",group:"Listing",title:"Copy path",keys:["y"],scope:"listing",own:!0,button:".fe-act-cp",icon:"copyPath"},{id:"copy-name",group:"Listing",title:"Copy name",keys:["\u21E7Y"],scope:"listing",own:!0,button:".fe-act-nm",icon:"copy"},{id:"filter",group:"Listing",title:"Filter",keys:["/","\u2318F"],own:!0,button:"#fe-search",icon:"pi:search"},{id:"new-note",group:"Listing",title:"New note",keys:["n"],own:!0,icon:"add",button:"#fe-nt-add",named:'[data-hp-act="note"]'},{id:"new-note-path",group:"Listing",title:"New note and copy its path",keys:[],own:!0,icon:"add"},{id:"new-note-clip",group:"Listing",title:"New note from the clipboard",keys:[],own:!0,icon:"add"},{id:"view-details",group:"View",title:"Details",keys:["v d"],own:!0,button:'#fe-view-group [data-v="details"]',icon:"table"},{id:"view-list",group:"View",title:"List",keys:["v l"],own:!0,button:'#fe-view-group [data-v="list"]',icon:"list"},{id:"view-tree",group:"View",title:"Tree",keys:["v t"],own:!0,button:'#fe-view-group [data-v="tree"]',icon:"contents"},{id:"view-tiles",group:"View",title:"Tiles",keys:["v i"],own:!0,button:'#fe-view-group [data-v="tiles"]',icon:"pi:apps"},{id:"view-icons",group:"View",title:"Large icons",keys:["v g"],own:!0,button:'#fe-view-group [data-v="icons"]',icon:"image"},{id:"view-gallery",group:"View",title:"Gallery",keys:["v s"],own:!0,button:'#fe-view-group [data-v="gallery"]'},{id:"sort-name",group:"View",title:"Sort by name",keys:["s n"],own:!0,icon:"contents"},{id:"sort-date",group:"View",title:"Sort by modified",keys:["s m"],own:!0,icon:"clock"},{id:"sort-size",group:"View",title:"Sort by size",keys:["s z"],own:!0,icon:"data"},{id:"sort-type",group:"View",title:"Sort by type",keys:["s t"],own:!0,icon:"file"},{id:"sort-rev",group:"View",title:"Reverse the order",keys:["s r"],own:!0,icon:"rotate"},{id:"group",group:"View",title:"Next grouping",keys:["s g"],own:!0,icon:"stack"},{id:"filter-panel",group:"View",title:"Filter panel",keys:["f"],own:!0,button:"#fe-filter-btn",icon:"pi:search"},{id:"deep",group:"View",title:"Include subfolders",keys:["\u21E7D"],scope:"listing",own:!0,icon:"stack"},{id:"hidden",group:"View",title:"Hidden files",keys:["."],own:!0,button:"#fe-hidden-btn",icon:"eye",setting:"#fe-st-hidden"},{id:"zoom-in",group:"View",title:"Less detail, bigger items",keys:["="],own:!0,icon:"zoomIn",setting:"#fe-st-density",named:"#fe-density-wrap"},{id:"zoom-out",group:"View",title:"More detail, smaller items",keys:["-"],own:!0,icon:"zoomOut",setting:"#fe-st-density",named:"#fe-density-wrap"},{id:"zoom-reset",group:"View",title:"Standard detail",keys:["0"],own:!0,icon:"actualSize",setting:"#fe-st-density"},{id:"tab-keep",group:"Tabs",title:"Keep this place",keys:["m"],own:!0,icon:"tab"},{id:"tab-close",group:"Tabs",title:"Close",keys:["w"],own:!0,icon:"close",named:".fe-tab-x"},{id:"tab-pin",group:"Tabs",title:"Pin",keys:["p"],own:!0,icon:"pin"},{id:"tab-step",group:"Tabs",title:"Previous or next",keys:["[","]"],own:!0,over:!0,slots:["Previous","Next"],icon:"next"},{id:"tab-jump",group:"Tabs",title:"Jump to tab 1 to 9",keys:["e 1\u20269"],own:!0,over:!0,slots:["Tab number"]},{id:"tab-reopen",group:"Tabs",title:"Reopen closed",keys:["\u21E7T"],own:!0,icon:"reset"},{id:"tab-left",group:"Tabs",title:"Move tab left",keys:["\u21E7["],own:!0,icon:"prev"},{id:"tab-right",group:"Tabs",title:"Move tab right",keys:["\u21E7]"],own:!0,icon:"next"},{id:"tab-list",group:"Tabs",title:"All tabs",keys:["g a"],own:!0,button:"#fe-tab-list",icon:"list"},{id:"tab-focus-move",group:"Tabs",title:"Move between tabs",keys:["\u2190","\u2192"],scope:"tabs",fixed:!0},{id:"tab-focus-shift",group:"Tabs",title:"Drag the focused tab",keys:["\u21E7\u2190","\u21E7\u2192"],scope:"tabs",own:!0,slots:["Left","Right"]},{id:"tab-focus-close",group:"Tabs",title:"Close the focused tab",keys:["\u232B"],scope:"tabs",own:!0},{id:"tab-focus-menu",group:"Tabs",title:"Menu of the focused tab",keys:["\u21E7F10"],scope:"tabs",own:!0},{id:"side-move",group:"Sidebar",title:"Move",keys:["\u2191","\u2193"],scope:"sidebar",fixed:!0},{id:"side-lens",group:"Sidebar",title:"Switch lens (on the bar)",keys:["\u2190","\u2192"],scope:"sidebar",fixed:!0},{id:"side-open",group:"Sidebar",title:"Open as a tab",keys:["\u21A9"],scope:"sidebar",fixed:!0},{id:"side-bg",group:"Sidebar",title:"Background tab",keys:["\u2325\u21A9"],scope:"sidebar",own:!0},{id:"side-rename",group:"Sidebar",title:"Rename",keys:["F2"],scope:"sidebar",own:!0,named:".fe-nt-label"},{id:"side-tags",group:"Sidebar",title:"Tags",keys:["#"],scope:"sidebar",fixed:!0},{id:"side-remove",group:"Sidebar",title:"Remove",keys:["\u232B"],scope:"sidebar",own:!0},{id:"side-reorder",group:"Sidebar",title:"Move a Saved or Notes row",keys:["\u2325\u2191","\u2325\u2193"],scope:"sidebar",own:!0,slots:["Up","Down"]},{id:"side-rail",group:"Sidebar",title:"To the lens bar",keys:["\u2190"],scope:"sidebar",own:!0},{id:"side-into",group:"Sidebar",title:"Into the open lens (on the bar)",keys:["\u2325\u2193"],scope:"sidebar",fixed:!0},{id:"side-fold",group:"Sidebar",title:"Fold a group",keys:["Space"],scope:"sidebar",fixed:!0},{id:"lens-filter",group:"Sidebar",title:"Filter this list",keys:["/"],scope:"sidebar",own:!0},{id:"ask-quote",group:"Sidebar",title:"Quote the selection or the part of a chat under the pointer into a chat",keys:["q"],own:!0,named:'[data-act="quote"]'},{id:"lens-tags",group:"Sidebar",title:"Tag chips",keys:["g #"],own:!0},{id:"side-look",group:"Sidebar",title:"Preview a file",keys:["Space"],scope:"sidebar",own:!0},{id:"side-chrome",group:"Sidebar",title:"Open in a Chrome tab",keys:["\u2318\u21A9"],scope:"sidebar",own:!0},{id:"side-props",group:"Sidebar",title:"Note colour, pin and tags",keys:["#"],scope:"sidebar",own:!0},{id:"pv-close",group:"Preview",title:"Close",keys:["Space","Esc"],scope:"preview",own:!0,button:"#fe-ql-close"},{id:"pv-step",group:"Preview",title:"Previous or next file",keys:["\u2191","\u2193","\u2190","\u2192","k","j"],scope:"preview",own:!0,slots:["Previous","Next","Previous","Next","Previous","Next"]},{id:"pv-open",group:"Preview",title:"Open the page",keys:["\u21A9"],scope:"preview",own:!0,button:"#fe-ql-go",icon:"external"},{id:"pv-tab",group:"Preview",title:"Keep as a tab",keys:["m"],scope:"preview",own:!0,button:"#fe-ql-tab",icon:"tab"},{id:"pv-list",group:"Preview",title:"Files in this folder",keys:["l"],scope:"preview",own:!0,icon:"list",button:"#fe-ql-list"},{id:"pv-find",group:"Preview",title:"Find in the file list",keys:["/"],scope:"preview",own:!0,named:"#fe-qf-q"},{id:"pv-find-keys",group:"Preview",title:"In Find: move through the files, clear it",keys:["\u2191","\u2193","Esc"],scope:"list-find",own:!0,field:!0,fixed:!0},{id:"pv-dock",group:"Preview",title:"Dock or float",keys:["d"],scope:"preview",own:!0,button:"#fe-ql-dock",icon:"preview"},{id:"pv-copy",group:"Preview",title:"Copy contents",keys:["c"],scope:"preview",own:!0,button:"#fe-ql-copy",icon:"copy"},{id:"pv-comments",group:"Preview",title:"Comments on a web page",keys:["\u21E7C"],scope:"preview",own:!0,button:"#fe-ql-cm",icon:"comment",named:'[data-cm-do="hide"]'},{id:"pv-ask",group:"Preview",title:"Ask about it",keys:["a"],scope:"preview",own:!0,icon:"ai",button:"#fe-ql-ai-btn"},{id:"fp-raw",group:"File page",title:"Raw or rendered",keys:["r"],scope:"file",own:!0,button:"#fe-fp-raw",icon:"fmtCode"},{id:"fp-line",group:"File page",title:"Scroll a little",keys:["k","j"],scope:"file",own:!0,slots:["Up","Down"]},{id:"fp-ends",group:"File page",title:"Top or end of the file",keys:["g g","\u21E7G"],scope:"file",own:!0,slots:["Top","End"]},{id:"fp-edit",group:"File page",title:"Edit",keys:["e e"],scope:"file",own:!0,button:"#fe-fp-edit",icon:"edit"},{id:"fp-find",group:"File page",title:"Find in file",keys:["/"],scope:"file",own:!0,icon:"pi:search",named:"#fe-ff, #fe-ff-q"},{id:"fp-comment",group:"File page",title:"Comment on the selection or paragraph",keys:["c"],scope:"file",own:!0,icon:"comment",named:"#fe-cm-add:not([data-picking])"},{id:"fp-cm-reply",group:"File page",title:"Reply to the comment",keys:["\u21E7R"],scope:"file",own:!0,icon:"comment"},{id:"fp-toc",group:"File page",title:"Contents, or the symbols of a code file",keys:["\u21E7O"],scope:"file",own:!0,button:"#fe-fp-toc",icon:"contents"},{id:"fp-width",group:"File page",title:"Reading width",keys:["\u21E7W"],scope:"file",own:!0,button:"#fe-fp-column",icon:"fit",setting:"#fe-st-rd-column"},{id:"fp-comments",group:"File page",title:"Comments panel",keys:["\u21E7C"],scope:"file",own:!0,button:"#fe-fp-cm",icon:"comment"},{id:"fp-icon",group:"File page",title:"Icon and colour",keys:["i"],scope:"file",own:!0,button:"#fe-fp-icon"},{id:"fp-wrap",group:"File page",title:"Wrap long lines",keys:["z"],scope:"file",own:!0,button:"#fe-fp-wrap"},{id:"fp-keep",group:"File page",title:"Keep this file",keys:["\u21E7M"],scope:"file",own:!0,button:"#fe-fp-keep"},{id:"fp-export",group:"File page",title:"Export",keys:["\u21E7E"],scope:"file",own:!0,button:"#fe-fp-export"},{id:"fp-heads",group:"File page",title:"Headings as tabs",keys:["\u21E7H"],scope:"file",own:!0,button:"#fe-fp-tabs-level .fe-dd-btn"},{id:"fp-copy",group:"File page",title:"Copy the file",keys:["y"],scope:"file",own:!0,button:"#fe-fp-copy"},{id:"fp-cm-link",group:"File page",title:"Copy a link to the comment",keys:["\u21E7K"],scope:"file",own:!0,button:'#fe-cm [data-a="link"]'},{id:"fp-cm-brief",group:"File page",title:"Copy the open comment, or else the comments shown, as a brief for an agent",keys:["\u21E7B"],scope:"file",own:!0,button:'#fe-cm [data-a="brief-all"], #fe-cm [data-a="brief"]'},{id:"fp-cm-send",group:"File page",title:"Send the comment to an agent",keys:["\u21E7S"],scope:"file",own:!0,button:'#fe-cm [data-a="send-agent"]'},{id:"fp-cm-due",group:"File page",title:"Set a due date on the comment",keys:["\u21E7U"],scope:"file",own:!0,button:'#fe-cm [data-a="due"]'},{id:"fp-cm-attach",group:"File page",title:"Change the words the comment sits on",keys:["\u21E7A"],scope:"file",own:!0,button:'#fe-cm [data-a="attach"]'},{id:"fp-tab",group:"File page",title:"Previous or next part of a file in tabs",keys:["\u2325\u2190","\u2325\u2192"],scope:"file",own:!0,slots:["Previous","Next"],icon:"contents"},{id:"fp-cm-step",group:"File page",title:"Previous or next comment",keys:["\u2325\u2191","\u2325\u2193"],scope:"file",own:!0,slots:["Previous","Next"],icon:"comment"},{id:"fp-cm-clear",group:"File page",title:"Let go of the comment being looked at or written, or close a floating Contents",keys:["Esc"],scope:"file",own:!0,fixed:!0},{id:"fp-cm-post",group:"File page",title:"Post or reply; with \u21E7, also mark the thread done or reopen it",keys:["\u2318\u21A9","\u2318\u21E7\u21A9"],scope:"comment",slots:["Post","Post and close"]},{id:"ed-save",group:"Editor",title:"Save",keys:["\u2318S"],scope:"editor"},{id:"ed-done",group:"Editor",title:"Save and close",keys:["\u2318\u21A9"],scope:"editor"},{id:"ed-bold",group:"Editor",title:"Bold, italic, code",keys:["\u2318B","\u2318I","\u2318E"],scope:"editor",slots:["Bold","Italic","Code"]},{id:"ed-move",group:"Editor",title:"Move line",keys:["\u2325\u2191","\u2325\u2193"],scope:"editor",slots:["Up","Down"]},{id:"ed-dup",group:"Editor",title:"Copy line",keys:["\u2325\u21E7\u2191","\u2325\u21E7\u2193"],scope:"editor",slots:["Up","Down"]},{id:"ed-indent",group:"Editor",title:"Indent",keys:["\u21E5","\u21E7\u21E5"],scope:"editor",fixed:!0},{id:"ed-undo",group:"Editor",title:"Undo, redo",keys:["\u2318Z","\u2318\u21E7Z"],scope:"editor",fixed:!0},{id:"ed-link",group:"Editor",title:"Link",keys:["\u2318K"],scope:"editor"},{id:"ed-more",group:"Editor",title:"Strike, heading, quote, numbered list",keys:["\u2318\u21E7X","\u2318\u21E7H","\u2318\u21E7.","\u2318\u21E77"],scope:"editor",slots:["Strike","Heading","Quote","Numbered list"]},{id:"ed-mode",group:"Editor",title:"Raw, split or rich",keys:["\u2318\u21E7P"],scope:"editor"},{id:"note-rename",group:"Editor",title:"Rename this note",keys:["F2"],scope:"editor",own:!0,field:!0,icon:"rename"},{id:"note-delete",group:"Editor",title:"Move this note to Trash",keys:["\u2318\u21E7\u232B"],scope:"editor",own:!0,field:!0,icon:"trash"},{id:"dp-next",group:"Decision page",title:"Next card",keys:["j","\u2193"],scope:"decision",own:!0,button:"#fe-dp-next"},{id:"dp-prev",group:"Decision page",title:"Previous card",keys:["k","\u2191"],scope:"decision",own:!0,button:"#fe-dp-prev"},{id:"dp-one",group:"Decision page",title:"One card at a time, or all of them",keys:["o"],scope:"decision",own:!0,icon:"image",button:"#fe-dp-one"},{id:"dp-shot",group:"Decision page",title:"Previous or next screen of this card",keys:["\u2190","\u2192"],scope:"decision",own:!0,slots:["Previous","Next"],icon:"next"},{id:"dp-size",group:"Decision page",title:"Bigger or smaller pictures",keys:["=","-"],scope:"decision",own:!0,slots:["Bigger","Smaller"],named:"#fe-dp-look"},{id:"dp-first",group:"Decision page",title:"First card",keys:["g","Home"],scope:"decision",own:!0},{id:"dp-last",group:"Decision page",title:"Last card",keys:["\u21E7G","End"],scope:"decision",own:!0},{id:"dp-pick",group:"Decision page",title:"Pick an option of this decision",keys:["1\u20269"],scope:"decision",own:!0,fixed:!0},{id:"dp-agree",group:"Decision page",title:"Agree or disagree with this item",keys:["a"],scope:"decision",own:!0,named:".fe-dp-agree-sw"},{id:"dp-record",group:"Decision page",title:"Record in this box, or stop",keys:["r"],scope:"decision",own:!0,named:'[data-cap="record"]'},{id:"dp-speak",group:"Decision page",title:"Say your answers, and have them filled in",keys:["v"],scope:"decision",own:!0,button:"#fe-dp-speak",icon:"mic"},{id:"dp-note",group:"Decision page",title:"Note on this card",keys:["n"],scope:"decision",own:!0,named:".fe-dp-addnote"},{id:"dp-notes-all",group:"Decision page",title:"Note fields on every card",keys:["m"],scope:"decision",own:!0,button:"#fe-dp-notes"},{id:"dp-end-notes",group:"Decision page",title:"Notes for Claude at the end",keys:["\u21E7N"],scope:"decision",own:!0},{id:"dp-flagged",group:"Decision page",title:"Only the cards you changed",keys:["f"],scope:"decision",own:!0,button:"#fe-dp-flagged"},{id:"dp-theme",group:"Decision page",title:"Dark or light",keys:["t"],scope:"decision",own:!0},{id:"dp-panel",group:"Decision page",title:"Show the answer as it will be sent",keys:["p"],scope:"decision",own:!0,button:"#fe-dp-panel"},{id:"dp-copy",group:"Decision page",title:"Copy the answer",keys:["c"],scope:"decision",own:!0,button:"#fe-dp-copy"},{id:"dp-submit",group:"Decision page",title:"Send the answer, or replace the one sent",keys:["s","\u2318\u21A9"],scope:"decision",own:!0,button:"#fe-dp-submit"},{id:"dp-esc",group:"Decision page",title:"Shrink grown pictures, or leave the note you are typing in",keys:["Esc"],scope:"decision",own:!0,field:!0,fixed:!0},{id:"dp-view-step",group:"Decision page",title:"Previous or next picture in the large view",keys:["\u2190","\u2192"],scope:"dialog",own:!0,slots:["Previous","Next"]},{id:"menu-move",group:"Menus and dialogs",title:"Move in a menu",keys:["\u2191","\u2193"],scope:"menu",own:!0,fixed:!0},{id:"menu-pick",group:"Menus and dialogs",title:"Pick",keys:["\u21A9"],scope:"menu",own:!0,fixed:!0},{id:"dlg-tabs",group:"Menus and dialogs",title:"Dialog pages",keys:["[","]"],scope:"dialog",own:!0,slots:["Previous","Next"]},{id:"st-speak",group:"Menus and dialogs",title:"Say what to change in Settings",keys:["v"],scope:"dialog",own:!0,button:"#fe-st-speak",icon:"mic"},{id:"dlg-fields",group:"Menus and dialogs",title:"Next control",keys:["\u21E5"],scope:"dialog",fixed:!0},{id:"dlg-choice",group:"Menus and dialogs",title:"Change a choice",keys:["\u2190","\u2192"],scope:"dialog",fixed:!0},{id:"tab-back",group:"Tabs",title:"Back to the tab it was opened from",keys:["Esc","\u232B"],scope:"child",own:!0}];function E(e){return String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Yn="file://",Pr=()=>Yn;var Zi=e=>e.startsWith(Yn+"/");function jt(e){return Yn+e.split("/").map(encodeURIComponent).join("/")}var Od=new Set(["docx","xlsx","pptx","docm","xlsm","odt","ods","odp","pages","numbers","key"]),zd=new Set([...Od,"xls","doc","ppt","rtf"]),Nd=new Set([...zd,"zip","jar","war","apk","aab","ipa","crx","xpi","whl","vsix","nupkg","epub","tar","tgz","tbz","txz","gz","bz2","xz","pkg","xar","7z","rar","iso","deb","rpm","cpio"]),Ft=new Set(["md","mdx","markdown"]),Jn=e=>Ft.has(e.toLowerCase()),Nm=new Set(["yaml","yml","sql","csv","tsv","xml",...Nd]);var Pd=/&(?=L=\d|c=|ask=|comments$)/,eo=e=>{if(!e.startsWith("#view="))return["",e];let t=e.search(Pd);return t<0?[e,""]:[e.slice(0,t),e.slice(t+1)]};function to(e){let[t,r]=eo(e);return t?r&&"#"+r.replace(/^L=/,"L"):r}function Xn(e,t){let r=e.indexOf("#"),[n]=eo(r<0?"":e.slice(r));return(r<0?e:e.slice(0,r))+(n?n+(t&&"&"+t.slice(1).replace(/^L(?=\d)/,"L=")):t)}var Dd=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1});function Kt(e,t=new Date){let r=new Date(typeof e=="string"?Date.parse(e):e);if(isNaN(r.getTime()))return"";let n=Dd.format(r),a=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()).getTime(),i=Math.round((a(t)-a(r))/864e5);return i===0?`Today ${n}`:i===1?`Yesterday ${n}`:i>1&&i<7?`${Id.format(r)} ${n}`:r.getFullYear()===t.getFullYear()?`${Qi.format(r)} ${n}`:`${Qi.format(r)} ${r.getFullYear()}`}var Id=new Intl.DateTimeFormat("en-US",{weekday:"short"}),Qi=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}),ro=e=>/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/.test(e.trim()),Pm={short:new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}),full:new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",year:"numeric"})};async function Dr(e){try{return await navigator.clipboard.writeText(e),!0}catch{return Hd(e)}}function Hd(e){let t=document.activeElement,r=document.createElement("textarea");r.value=e,r.style.cssText="position:fixed;top:0;left:0;opacity:0",(document.querySelector("dialog:modal")??document.body).append(r);try{return r.select(),document.execCommand("copy")}catch{return!1}finally{r.remove(),t?.focus?.({preventScroll:!0})}}var Bt=["red","orange","yellow","green","teal","blue","purple","pink"],no=["daily","weekly","monthly"],ao=["mac","phone"];var Ir={red:"#e5484d",orange:"#e2701c",yellow:"#c99a06",green:"#2f9e5b",teal:"#12938c",blue:"#3b78e7",purple:"#8457d8",pink:"#d6479a"},qd={"#ff6b6b":"red","#f05133":"red","#f85149":"red","#f783ac":"pink","#f778ba":"pink","#da77f2":"pink","#d97757":"orange","#ffa94d":"orange","#f0883e":"orange","#a1887f":"orange","#e8b923":"yellow","#d29922":"yellow","#94d82d":"green","#40c057":"green","#3fb950":"green","#38d9a9":"teal","#3bc9db":"teal","#39c5cf":"teal","#4dabf7":"blue","#4a9eff":"blue","#58a6ff":"blue","#748ffc":"purple","#b197fc":"purple","#a371f7":"purple"};for(let[e,t]of Object.entries(Ir))qd[t]=e;var _d=["blue","green","yellow","pink","purple","orange","teal","red"].map(e=>Ir[e]);function Qn(e,t){let r=(e??"").trim();if(r.startsWith("file://"))try{r=decodeURIComponent(new URL(r).pathname)}catch{return""}return t&&(r==="~"||r.startsWith("~/"))&&(r=t.replace(/\/+$/,"")+r.slice(1)),r.replace(/\/+$/,"")}var wt="random",jd=(e=new Date)=>Math.floor((e.getTime()-e.getTimezoneOffset()*6e4)/864e5),io=(e,t)=>t?io(t,e%t):e;function oo(e,t,r=jd()){for(;io(t,e.length)!==1;)t++;return e[r*t%e.length]}var Wd="bfb-view",lo="bfb-theme",Ud="bfb-palette",co=["slate","pine","rose","copper","teal","violet","sand","ink","ocean","forest","ember","nord","mocha","solar","grove","velvet","coral","neon","matcha","plum"],Vd="bfb-sky",Gd="bfb-glow",Yd="bfb-motion",Jd="bfb-density",Xd="bfb-show-hidden";var fo="bfb-settings-v1";var so={showSidebar:!0,dateFormat:"short",terminalApp:"ghostty",terminalCmd:"",excludedFileExtensions:["pdf","html","htm"]};var qr=new WeakMap,po=e=>Object.fromEntries(Object.entries(e).map(([t,r])=>[t,JSON.stringify(r)]));function ea(){try{return{...so,...JSON.parse(bt(fo)??"{}")}}catch{return{...so}}}var Zn=new Set;function Wt(){let e=ea();return qr.set(e,po(e)),Zn.add(new WeakRef(e)),e}function Qd(e){let t=qr.get(e);if(!t)return;let r=ea(),n=e;for(let a of new Set([...Object.keys(t),...Object.keys(r),...Object.keys(n)]))JSON.stringify(n[a])===t[a]&&(r[a]===void 0?(delete n[a],delete t[a]):(n[a]=r[a],t[a]=JSON.stringify(r[a])))}function Zd(e){for(let t of Zn){let r=t.deref();r?r!==e&&Qd(r):Zn.delete(t)}}function ho(e){let t=qr.get(e),r=e;if(t){r=ea();let n=r,a=e;for(let i of new Set([...Object.keys(t),...Object.keys(e)]))JSON.stringify(a[i])!==t[i]&&(a[i]===void 0?delete n[i]:n[i]=a[i]);Object.assign(e,r)}_t(fo,JSON.stringify(r)),qr.set(e,po(e)),Zd(e),rc(r)}function ec(e,t){let r=t.renderFilePages||"all";return!((Array.isArray(t.excludedFileExtensions)?t.excludedFileExtensions:["pdf","html","htm"]).includes(e.toLowerCase())||r==="off"||r==="not-md"&&Jn(e))}var tc="bfbHtmlTakeover";function rc(e){try{localStorage.setItem(tc,["html","htm"].filter(t=>ec(t,e)).join(" "))}catch{}}var Hr="bfb-home-v1";function mo(e){let t=e.match(/^\/Users\/[^/]+/)?.[0];return t&&t!=="/Users/Shared"?(bt(Hr)!==t&&_t(Hr,t),t):bt(Hr)??""}function go(e){return!/^\/Users\/[^/]+$/.test(e)||e==="/Users/Shared"?!1:(_t(Hr,e),!0)}var Rr=(e,t,r)=>{let n=e.get();return n===wt?oo(t,r):n},uo=()=>Rr(ic,co,7),vo=()=>Rr(oc,Un.filter(e=>e!==Or.sky),3),bo=()=>Rr(sc,Vn.filter(e=>e!==Or.glow),5),xo=()=>Rr(lc,Wn.map(e=>e[0]).filter(e=>e!==Or.motion),2);function nc(e){try{return sessionStorage.getItem(e)}catch{return null}}function ac(e,t){try{sessionStorage.setItem(e,t)}catch{}}function Ut(e,t,r,n="profile"){let a=n==="tab";return{get:()=>t(a?nc(e):bt(e)),set:i=>{let o=r(i);a?ac(e,o):_t(e,o)},onChange:i=>{a||et(o=>{o===e&&i()})}}}var ie=(e,t="",r)=>Ut(e,n=>n??t,n=>n,r),Ke=(e,t,r)=>Ut(e,n=>t.includes(n??"")?n:r,n=>n),_r=(e,t,r="1",n="0")=>Ut(e,a=>a===r?!0:a===n?!1:t,a=>a?r:n);function tt(e,t,r=()=>!0,n){let a=()=>JSON.parse(JSON.stringify(t));return Ut(e,i=>{if(i===null)return a();try{let o=JSON.parse(i);return r(o)?o:a()}catch{return a()}},i=>JSON.stringify(i),n)}var Vt=(e,t,r=Number.isFinite)=>Ut(e,n=>{let a=parseInt(n??"");return r(a)?a:t},n=>String(n)),pg=ie(Wd,"details"),ic=Ke(Ud,[wt,...co],"slate"),oc=Ke(Vd,[wt,...Un],"aurora"),sc=Ke(Gd,[wt,...Vn],"palette"),lc=Ke(Yd,[wt,...Wn.map(e=>e[0])],"drift"),hg={sky:ie("bfb-sky-last","aurora"),glow:ie("bfb-glow-last","northern"),motion:ie("bfb-motion-last","drift")},mg=Vt(Jd,3,e=>e>=1&&e<=5);var gg=_r(Xd,!1,"true","false"),ug=_r("bfb-dirs-first-v1",!1);var dc=["notesRoot","feedbackFile","editableFolders"],vg=[...dc,"openWithCmds","openWith","fileMenu","terminalApp","terminalCmd","excludedFileExtensions"];var Eo="bfb-keys-v1",cc=e=>!!e&&typeof e=="object"&&!Array.isArray(e)&&Object.values(e).every(t=>Array.isArray(t)&&t.every(r=>typeof r=="string")),fc=tt(Eo,{},cc),To="bfb-key-own-v1",pc=e=>Array.isArray(e)&&e.every(t=>!!t&&typeof t.id=="string"&&typeof t.sel=="string"&&typeof t.title=="string"),hc=tt(To,[],pc),Mo=new Map(xt.map(e=>[e.id,[...e.keys]])),ta=new Map(xt.map(e=>[e.id,[...e.keys]])),wo=new Map(xt.map(e=>[e.id,e])),yo="1\u20269",ko=e=>Mo.get(e)??[],mc=e=>ta.get(e)??[];var Lo=[];function gc(e){Lo.push(e)}var uc=e=>({id:e.id,group:"Your keys",title:e.title,keys:[],own:!0,button:e.sel,icon:"keyboard"});function vc(){for(let e of hc.get()){if(wo.has(e.id))continue;let t=uc(e);xt.push(t),wo.set(t.id,t),Mo.set(t.id,[]),ta.set(t.id,[])}}function So(){vc();let e=fc.get();for(let t of xt){let r=t.fixed?ko(t.id):e[t.id]??ko(t.id);ta.set(t.id,[...r]),t.keys=r.filter(Boolean)}}function $o(){So(),et(e=>{(e===Eo||e===To)&&(So(),Lo.forEach(t=>t()))})}var bc=(e,t)=>{let r=mc(e).find(Boolean)??"";return t&&r.endsWith(yo)?r.slice(0,-yo.length)+t:r};function xc(e=document){e.querySelectorAll("[data-key-of]").forEach(t=>{let r=bc(t.dataset.keyOf,Number(t.dataset.keyDigit)||void 0);t.textContent=r,t.hidden=!r})}typeof document<"u"&&gc(()=>xc());var wc=Ke(lo,["dark","light","system"],"dark");function ra(){return wc.get()}var yc=()=>matchMedia("(prefers-color-scheme: dark)").matches;function na(e){return e==="system"?yc()?"dark":"light":e}function kc(e){let t=()=>{document.documentElement.dataset.bfb=`${e.dataset.palette??""} ${e.dataset.theme??""}`.trim()};t(),new MutationObserver(t).observe(e,{attributes:!0,attributeFilter:["data-palette","data-theme"]})}function Co(e){kc(e),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{e.dataset.mode==="system"&&(e.dataset.theme=na("system"))})}var Tg=ie("bfb-app-icon","classic");var aa="-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",U=(e,t,r,n=aa)=>({id:e,name:t,stack:`${r},${n}`}),Sc=[{id:"system",name:"System",stack:aa},U("inter","Inter","Inter"),U("manrope","Manrope","Manrope"),U("open-sans","Open Sans","'Open Sans'"),U("avenir","Avenir Next","'Avenir Next',Avenir"),U("helvetica","Helvetica Neue","'Helvetica Neue',Helvetica"),U("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),U("seravek","Seravek","Seravek"),U("charter","Charter","Charter","Georgia,serif"),U("iowan","Iowan Old Style","'Iowan Old Style'","Georgia,serif")],Ec=[{id:"system",name:"System",stack:aa},U("inter","Inter","Inter"),U("montserrat","Montserrat","Montserrat"),U("avenir","Avenir Next","'Avenir Next',Avenir"),U("futura","Futura","Futura"),U("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),U("gill","Gill Sans","'Gill Sans'"),U("editorial","Editorial","'PP Editorial Old'","Georgia,serif"),U("charter","Charter","Charter","Georgia,serif"),U("baskerville","Baskerville","Baskerville","Georgia,serif")],Gt="Menlo,Consolas,monospace",Tc=[{id:"system",name:"System mono",stack:`'SF Mono',${Gt}`},U("jetbrains","JetBrains Mono","'JetBrains Mono'",Gt),U("fira","Fira Code","'Fira Code'",Gt),U("source","Source Code Pro","'Source Code Pro'",Gt),U("google","Google Sans Code","'Google Sans Code'",Gt)],Mc={text:ie("bfb-font-text","system"),head:ie("bfb-font-head","rounded"),code:ie("bfb-font-code","system")},Lc={text:Sc,head:Ec,code:Tc},$c={text:"--font-text",head:"--font-head",code:"--mono"};function Ao(e){e.dataset.palette=uo(),e.dataset.sky=vo(),e.dataset.glow=bo(),e.dataset.motion=xo()}function Oo(e){for(let t of["text","head","code"]){let r=Lc[t];e.style.setProperty($c[t],(r.find(n=>n.id===Mc[t].get())??r[0]).stack)}}var Me=()=>typeof matchMedia!="function"||matchMedia("(prefers-reduced-motion: reduce)").matches;function zo(e,t){let r=e.offsetHeight;if(Me()||!t||Math.abs(r-t)<2)return Promise.resolve();e.style.overflow="hidden";let n=()=>{e.style.overflow=""};return e.animate([{height:t+"px"},{height:r+"px"}],{duration:240,easing:Qe}).finished.then(n,n)}function No(e){return!e||Me()?Promise.resolve():(e.style.overflow="hidden",e.animate([{height:e.offsetHeight+"px",opacity:1},{height:"0px",minHeight:"0px",opacity:0,marginBottom:"0px",paddingTop:"0px",paddingBottom:"0px"}],{duration:140,easing:"ease-in",fill:"forwards"}).finished.then(()=>{},()=>{}))}function Fr(e){Me()||e.animate([{opacity:0,transform:"translateY(-4px)"},{opacity:1,transform:"none"}],{duration:240,easing:Qe})}function Kr(e){let t="inset 0 0 0 2px var(--ac)";if(Me()){e.animate?.([{boxShadow:t},{boxShadow:t}],{duration:1e3});return}e.animate([{boxShadow:"0 0 0 0 color-mix(in srgb, var(--ac) 45%, transparent)"},{boxShadow:"0 0 0 8px transparent"}],{duration:600,easing:"ease-out"})}function Po(e){Me()||e.animate?.([{transform:"translateX(-50%) translateY(6px)"},{transform:"translateX(-50%)"}],{duration:140,easing:Qe})}var Ac=2500;function Do(e){let t=document.getElementById("fe");if(!(!t||Me()||!e.showPopover||"booting"in t.dataset||document.documentElement.classList.contains("bfb-web")))try{zc(e,t)}catch{document.querySelectorAll(".fe-leaving").forEach(r=>r.remove())}}var jr=null;function Oc(){return jr||(jr=new CSSStyleSheet,jr.replaceSync([...document.head.querySelectorAll("style")].map(e=>e.textContent??"").join(`
`)+"*,*::before,*::after{animation:none!important;transition:none!important}#fe{display:contents!important}")),jr}function zc(e,t){let r=e.getBoundingClientRect();if(!r.width||!r.height)return;let n=[],a=c=>{if(n.length>=Ac||/^(IFRAME|EMBED|CANVAS|VIDEO|AUDIO)$/.test(c.tagName))return null;let p=c.cloneNode(!1);if(n.push([c,p]),c.checkVisibility())for(let g of c.childNodes){let m=g.nodeType===1?a(g):g.cloneNode();if(!m)return null;p.append(m)}return p},i=a(e);if(!i)return;i.removeAttribute("popover"),Object.assign(i.style,{position:"fixed",inset:"auto",left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px",maxWidth:"none",maxHeight:"none",margin:"0"});let o=document.createElement("div");o.className="fe-leaving",o.inert=!0,o.setAttribute("aria-hidden","true"),o.setAttribute("popover","manual");let s=o.attachShadow({mode:"open"});s.adoptedStyleSheets=[Oc()];let l=t.cloneNode(!1);l.append(i),s.append(l),t.append(o),o.showPopover();for(let[c,p]of n)c.scrollTop&&(p.scrollTop=c.scrollTop),(c instanceof HTMLTextAreaElement||c instanceof HTMLInputElement&&c.type!=="file")&&(p.value=c.value,p.checked=c.checked);let d=()=>o.remove(),f=i.querySelector(".fe-dlg-box,.panel,.fe-pal"),h=getComputedStyle(e).getPropertyValue("--rise").trim()||"0px";(f??i).animate([{transform:"none"},{transform:f?"translateY(8px) scale(.985)":`translateY(${h}) scale(.97)`}],{duration:140,easing:"ease-in",fill:"forwards"}),i.animate([{opacity:1},{opacity:0}],{duration:140,easing:"ease-out",fill:"forwards"}).finished.then(d,d)}var Yt={popover:{esc:!0,outside:!0,anchor:!0,scroll:!0,blur:!0},hovercard:{esc:!0,scroll:!0},transient:{},command:{esc:!0,outside:!0},dialog:{esc:!0},float:{esc:!0}},Io={command:!0,dialog:!0,float:!0},Z=[],oa=typeof HTMLElement<"u"&&typeof HTMLElement.prototype.showPopover=="function",Ho=!1,rt=null,qo=null,ia=!1,_o=0,Nc='button:not([disabled]),[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';function nt(e,t){if(Hc(),t.anchor&&rt===t.anchor)return rt=null,{el:e,kind:t.kind,open:!1,close(){},place(){}};Z.find(d=>d.el===e)?.close("replaced"),t.group&&Z.filter(d=>d.opts.group===t.group).forEach(d=>d.close("replaced"));let n=document.getElementById("fe")??document.body,a=!e.isConnected;a&&n.appendChild(e),e.dataset.layer=t.kind,t.role&&e.setAttribute("role",t.role),t.label&&e.setAttribute("aria-label",t.label),Io[t.kind]&&e.setAttribute("aria-modal","true"),oa&&(e.setAttribute("popover","manual"),e.showPopover());let i=t.anchor??null;i?.setAttribute("aria-expanded","true"),i&&e.id&&i.setAttribute("aria-controls",e.id);let o=!0,s={el:e,kind:t.kind,opts:t,returnTo:document.activeElement,at:null,seq:0,get open(){return o},place:()=>Ro(e,t),close(d="api"){if(!o)return;o=!1,d!=="replaced"&&d!=="scroll"&&!(t.kind==="popover"&&t.place==="none")&&Do(e);let f=Z.indexOf(s);f>=0&&Z.splice(f,1),i?.setAttribute("aria-expanded","false");let h=e.contains(document.activeElement);if(oa&&e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),delete e.dataset.layer,delete e.dataset.sheet,a&&e.remove(),(h||document.activeElement===document.body)&&s.returnTo!==document.body){let c=i??s.returnTo;c?.isConnected&&c.focus({preventScroll:!0})}t.onClose?.(d)}};Z.push(s),s.seq=++_o,Ro(e,t),s.at=(i??t.origin)?.getBoundingClientRect()??null;let l=t.focus??(Io[t.kind]?"first":"none");return l==="first"?e.querySelector(Nc)?.focus({preventScroll:!0}):l instanceof HTMLElement&&l.focus({preventScroll:!0}),s}function Jt(e){if(oa){if(e.matches(":popover-open")){let t=Number(e.dataset.raised);if(!Z.some(r=>r.seq>t)||e.contains(document.activeElement))return}e.dataset.raised=String(_o),e.hasAttribute("popover")||e.setAttribute("popover","manual"),e.matches(":popover-open")&&e.hidePopover(),e.showPopover(),e.offsetWidth}}var Pc=()=>!1;var Dc=["position","margin","inset","left","top","max-height","overflow-y","--from","--rise"];function Ro(e,t){let r=Pc(e);if(r&&!("sheet"in e.dataset)&&Dc.forEach(p=>e.style.removeProperty(p)),e.toggleAttribute("data-sheet",r),r)return;let n=t.place??(t.point?"point":t.anchor?"below":"none");if(n==="none"||t.anchor&&!t.anchor.isConnected)return;e.style.position="fixed",e.style.margin="0",e.style.inset="auto";let a=t.offset??4,i=8;e.style.maxHeight="",e.offsetHeight>innerHeight-i*2&&(e.style.maxHeight=`${innerHeight-i*2}px`,e.style.overflowY="auto");let o=e.offsetWidth,s=e.offsetHeight,l,d,f=!1,h;if(n==="point"&&t.point)l=h=t.point.x,d=t.point.y;else{let p=(t.anchor??e).getBoundingClientRect();if(h=n==="right"?p.right:(p.left+p.right)/2,n==="right")l=p.right+a,d=p.top;else{l=t.align==="end"?p.right-o:p.left;let g=p.bottom+a,m=p.top-a-s;d=n==="above"?m>=i?m:g:g+s<=innerHeight-i||m<i?g:m,f=d===m}}let c=Math.max(i,Math.min(l,innerWidth-o-i));e.style.left=`${c}px`,e.style.top=`${Math.max(i,Math.min(d,innerHeight-s-i))}px`,e.style.setProperty("--from",`${Math.round(Math.max(0,Math.min(h-c,o)))}px ${f?"100%":"0"}`),e.style.setProperty("--rise",f?"6px":"-6px")}var Ic=[];function Hc(){Ho||(Ho=!0,document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;Z.filter(r=>r.kind==="hovercard").forEach(r=>r.close("esc"));let t=[...Z].reverse().find(r=>Yt[r.kind].esc);!t||t.opts.keepOnEsc?.()||(e.preventDefault(),e.stopPropagation(),t.close("esc"))},!0),document.addEventListener("pointerdown",e=>{qo=e.target;let t=e.target,r=Z[Z.length-1];if(!r){Ic.forEach(a=>{a.isOpen()&&!a.el.contains(t)&&a.close()});return}if(r.el.contains(t)){r.opts.role==="menu"&&r.opts.place==="point"&&(e.button===2||e.button===0&&e.ctrlKey)&&(r.close("replaced"),ia=!0);return}let n=r.opts.anchor;if(n?.contains(t)){Yt[r.kind].anchor&&(r.close("anchor"),rt=n);return}rt=null,Yt[r.kind].outside&&r.close("outside")},!0),document.addEventListener("contextmenu",e=>{ia&&(ia=!1,e.stopImmediatePropagation())},!0),document.addEventListener("click",e=>{rt&&setTimeout(()=>{rt=null});let t=Z[Z.length-1],r=t?.opts.backdrop;r&&e.target===r&&qo===r&&t.close("outside")},!0),document.addEventListener("keydown",()=>{rt=null},!0),document.addEventListener("scroll",e=>{let t=e.target;for(let r of[...Z]){if(!Yt[r.kind].scroll||r.el.contains(t))continue;let n=r.opts.anchor??r.opts.origin;if(n&&r.at){let a=n.getBoundingClientRect();if(Math.abs(a.top-r.at.top)<2&&Math.abs(a.left-r.at.left)<2)continue}r.close("scroll")}},!0),document.addEventListener("focusin",e=>{let t=e.target;for(let r of[...Z])Yt[r.kind].blur&&!r.el.contains(t)&&!r.opts.anchor?.contains(t)&&!Z.slice(Z.indexOf(r)+1).some(n=>n.el.contains(t))&&r.close("blur")}))}var qc=350;function Rc(e,t=[]){let r=e;if(!t.length){let o=r.match(/\s*\(((?:[⌘⇧⌥⌃]+)?(?:↵|↩|Enter|Esc|Space|Tab|[A-Za-z0-9,./[\]`]))\)\s*$/);o&&(t=[o[1].replace(/↵|Enter/,"\u21A9")],r=r.slice(0,o.index))}for(let o of t){let s=o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");r=r.replace(new RegExp(`\\s*\\((?:press\\s+)?${s}\\)`,"g"),"")}let n=r.indexOf(`
`);if(n>=0)return{title:r.slice(0,n).trim(),sub:r.slice(n+1).trim(),keys:t};let a=r.indexOf(" \xB7 ");if(a>=0)return{title:r.slice(0,a).trim(),sub:r.slice(a+3).trim(),keys:t};let i=r.indexOf(": ");return i>0&&r.slice(0,i).split(" ").length<=3?{title:r.slice(0,i).trim(),sub:r.slice(i+2).trim(),keys:t}:{title:r.trim(),sub:"",keys:t}}var _c=()=>[];var jc=e=>e;var Fc=!0;function jo(e){let t=document.createElement("div");t.id="fe-hint",t.setAttribute("role","tooltip"),e.appendChild(t);let r=null,n="",a=!1,i=0,o=0;function s(){clearTimeout(i),clearInterval(o),t.classList.remove("on"),r&&n&&!r.hasAttribute("title")&&r.setAttribute("title",n),r&&a&&r.removeAttribute("aria-label"),r=null,n="",a=!1}function l(){if(!r)return;let f=r.getBoundingClientRect(),h=t.getBoundingClientRect(),c=f.bottom+6;c+h.height>innerHeight-4&&(c=f.top-h.height-6);let p=r.closest(".fe-tab")||r.dataset.tip==="problem"?f.left:f.left+f.width/2-h.width/2,g=Math.min(Math.max(4,p),innerWidth-h.width-4);t.style.transform=`translate(${Math.round(g)}px, ${Math.round(c)}px)`}let d=f=>{if(!f||f===r||!e.contains(f))return;s();let h=f.getAttribute("title")?.trim();h&&(h===f.textContent?.trim()&&f.scrollWidth<=f.clientWidth||(r=f,n=h,f.removeAttribute("title"),f.hasAttribute("aria-label")||(f.setAttribute("aria-label",h),a=!0),i=window.setTimeout(()=>{if(r!==f||!Fc)return;let c=()=>!f.getClientRects().length;if(c()){s();return}if(o=window.setInterval(()=>{c()&&s()},200),f.dataset.tip==="problem"){let u=f.classList.contains("err"),x=h.split(`
`).map(v=>v.replace(/^Line \d+:\s*/,""));t.className=`rich problem ${u?"err":"warn"}`,t.innerHTML=`<span class="fe-hint-h"><b>${u?"Error":"Warning"}</b>${f.dataset.line?`<span class="fe-hint-ln">line ${E(f.dataset.line)}</span>`:""}</span>`+x.map(v=>`<span class="fe-hint-s">${E(v)}</span>`).join(""),Jt(t),t.classList.add("on"),l();return}let p=f.closest(".dl")?f.dataset.key:"",g=p?[p]:_c(f),m=f.matches('button, a, [role="button"]')?f.querySelector("svg"):null;if(g.length||m){let u=Rc(h,g);g.length||(u.keys=u.keys.map(x=>jc(x,f)).filter(Boolean)),t.className="rich",t.innerHTML=`<span class="fe-hint-h">${m?m.outerHTML:""}<b>${E(u.title)}</b></span>`+(u.sub?`<span class="fe-hint-s">${E(u.sub)}</span>`:"")+(u.keys.length?`<span class="fe-hint-k">${u.keys.map(x=>x.split(" ").map(v=>`<kbd>${E(v)}</kbd>`).join("")).join("<i>or</i>")}</span>`:"")}else t.className="",t.textContent=h;Jt(t),t.classList.add("on"),l()},qc)))};e.addEventListener("pointerover",f=>{f.pointerType!=="touch"&&d(f.target.closest("[title]"))}),e.addEventListener("focusin",f=>{let h=f.target;h.matches('button[title]:not(.row),[role="button"][title],input[type=checkbox][title]')&&h.matches(":focus-visible")&&d(h)}),e.addEventListener("focusout",f=>{f.target===r&&s()}),e.addEventListener("pointerout",f=>{r&&!r.contains(f.relatedTarget)&&s()}),e.addEventListener("pointerdown",s,!0),e.addEventListener("scroll",s,!0),document.addEventListener("keydown",s,!0)}var Xt=(e,t=14)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,A=e=>Xt(e),Ko='<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/><path d="M20 3v4M22 5h-4"/>',sa='<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',Bo='<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',Fo=Bo+'<path d="M12 7v5l4 2"/>',Wo='<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',C={appearance:A('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),moon:A('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'),preview:A('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>'),files:A(Wo),exclusions:A('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M9 12h6"/>'),notes:A('<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>'),tab:A('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M12 13v5M9.5 15.5h5"/>'),phone:A('<rect width="12" height="20" x="6" y="2" rx="2.5"/><path d="M11 18h2"/>'),terminal:A('<path d="m7 11 2-2-2-2M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2"/>'),power:A('<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'),data:A('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>'),ai:A(Ko),keyboard:A('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>'),reset:A(Bo),history:A(Fo),add:A('<path d="M5 12h14M12 5v14"/>'),export:A('<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>'),import:A('<path d="M12 3v12M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/>'),warm:A('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),unload:A('<path d="M2 12h20M12 2v20m-8.5-15L20.5 17M20.5 7 3.5 17M9 4l3 2 3-2M9 20l3-2 3 2"/>'),close:A('<path d="M18 6 6 18M6 6l12 12"/>'),more:A('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),fmtBold:A('<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>'),fmtItalic:A('<path d="M19 4h-9M14 20H5M15 4 9 20"/>'),bug:A('<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>'),chevronDown:A('<path d="m6 9 6 6 6-6"/>'),train:A('<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l2-4M15 21l-2-4"/><path d="M9 14h.01M15 14h.01"/>'),areas:A('<circle cx="8.5" cy="9" r="5.5"/><circle cx="16" cy="15" r="5"/>'),fmtCode:A('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),fmtStrike:A('<path d="M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"/>'),fmtHeading:A('<path d="M6 12h12M6 20V4M18 20V4"/>'),fmtQuote:A('<path d="M17 6H3M21 12H8M21 18H8M3 12v6"/>'),fmtOlist:A('<path d="M10 12h11M10 18h11M10 6h11M4 10h2M4 6h1v4M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>'),list:A('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),task:A('<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>'),docTabs:A('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 3v6M15 3v6"/>'),table:A('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/>'),image:A('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>'),refresh:A('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),versions:A(Fo),external:A('<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),pin:A('<path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>'),star:A('<path d="M11.53 2.3a.53.53 0 0 1 .95 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.02a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .29-.9l5.17-.76a2.12 2.12 0 0 0 1.6-1.16z"/>'),tag:A('<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor"/>'),palette:A('<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/><circle cx="13.5" cy="6.5" r="1" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor"/>'),zoomIn:A('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>'),zoomOut:A('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M8 11h6"/>'),actualSize:A('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m7.5 9 1.5-1v8M15 9l1.5-1v8M12 10.5v.01M12 14.5v.01"/>'),rotate:A('<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'),flip:A('<path d="m3 7 5 5-5 5zM21 7l-5 5 5 5zM12 2v2M12 8v2M12 14v2M12 20v2"/>'),fit:A('<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'),size:A('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),rename:A('<path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"/><path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"/><path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"/><path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"/><path d="M9 6v12"/>'),edit:A('<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>'),trash:A('<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>'),prev:A('<path d="m15 18-6-6 6-6"/>'),next:A('<path d="m9 18 6-6-6-6"/>'),folderOpen:A('<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>'),copy:A(sa),copyPath:A(sa+'<path d="m13 18 5-5"/>'),attach:A('<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'),opinion:A('<path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><path d="M8 2v2M16 2v2"/>'),quote:A('<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>'),check:A('<path d="M20 6 9 17l-5-5"/>'),eye:A('<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>'),mic:A('<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>'),play:A('<path d="M6 3.5v17l14-8.5z"/>'),stop:A('<rect width="14" height="14" x="5" y="5" rx="2"/>'),lock:A('<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),clock:A('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),send:A('<path d="M12 19V5M5 12l7-7 7 7"/>'),plane:A('<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.63l-19 6.5a.5.5 0 0 0-.02.93l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>'),file:A('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>'),split:A('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>'),pickText:A('<path d="M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M21 19a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1M14 3h1M14 21h1M3 9v1M21 9v1M3 14v1M21 14v1M7 8h8M7 12h10M7 16h6"/>'),comment:A('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),contents:A('<path d="M15 12H3M17 18H3M21 6H3"/>'),info:A('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),circle:A('<circle cx="12" cy="12" r="9"/>'),disk:A('<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M6 16h.01M10 16h.01"/>'),dashboard:A('<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>'),archive:A('<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>'),expand:A('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),circleDashed:A('<path d="M10.1 2.18a9.93 9.93 0 0 1 3.8 0M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7M21.82 10.1a9.93 9.93 0 0 1 0 3.8M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69M13.9 21.82a9.94 9.94 0 0 1-3.8 0M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7M2.18 13.9a9.93 9.93 0 0 1 0-3.8M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69"/>'),circleCheck:A('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),at:A('<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>'),stack:A('<path d="m12.83 2.18 8.58 3.9a1 1 0 0 1 0 1.83l-8.58 3.9a2 2 0 0 1-1.66 0L2.6 7.91a1 1 0 0 1 0-1.83l8.58-3.9a2 2 0 0 1 1.66 0z"/><path d="m22 12.5-9.17 4.16a2 2 0 0 1-1.66 0L2 12.5"/>'),link:A('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),bot:A('<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>'),copyImage:A(sa)},Uo={home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',docs:Wo,recent:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',ask:Ko,desk:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',down:'<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',pics:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',apps:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',root:'<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM6 16h.01M10 16h.01"/>',scrnsh:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="m8 12 3 3 5-6"/>',bm:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',tabset:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65M22 12.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'};var qg=Xt('<path d="m3 16 4 4 4-4M7 20V4M11 4h10M11 8h7M11 12h4"/>',14),Rg=Xt('<path d="M10 20a1 1 0 0 0 .55.9l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .52-1.34L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.74 1.67l7.22 7.99A2 2 0 0 1 10 14z"/>',14),Kc={1:[[.5,.5]],3:[[.25,.25],[.5,.5],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]},Bc=([e,t])=>`M${e-.1} ${t}a.1 .1 0 1 0 .2 0a.1 .1 0 1 0 -.2 0z`,la=(e,t,r)=>`<path transform="matrix(${t})" opacity="${r}" fill-rule="evenodd" d="M.16 .04H.84Q.96 .04 .96 .16V.84Q.96 .96 .84 .96H.16Q.04 .96 .04 .84V.16Q.04 .04 .16 .04z${Kc[e].map(Bc).join("")}"/>`,_g=`<svg class="fe-die" viewBox="0 0 48 48" aria-hidden="true">${la(5,"17 9.5 -17 9.5 24 5",.95)+la(3,"17 9.5 0 19 7 14.5",.6)+la(1,"17 -9.5 0 19 24 24",.78)}</svg>`;function Vo(e){let t;return(r,n=2400,a)=>{let i=e.classList.contains("show");if(e.textContent=r,a){let o=document.createElement("button");o.className="fe-toast-act",o.textContent=a.label,o.title=a.label,o.addEventListener("click",()=>{a.run(),e.classList.remove("show")}),e.append(" \xB7 ",o),n=Math.max(n,6e3)}e.classList.toggle("act",!!a),Jt(e),e.classList.add("show"),i&&Po(e),clearTimeout(t),t=setTimeout(()=>e.classList.remove("show"),n)}}var yt=class extends Error{constructor(r,n){super(n);this.code=r;this.name="FileFetchError"}};function Go(e){return new Promise((t,r)=>{let n=new XMLHttpRequest;n.open("GET",e),n.onload=()=>t(n.responseText),n.onerror=()=>r(new Error("XHR error")),n.send()})}function Wc(e){return new Promise(t=>{chrome.runtime.sendMessage({type:"bfb-fetch",url:e},r=>{chrome.runtime.lastError||!r?t(null):t(r)})})}var Uc=e=>new Promise(t=>setTimeout(t,e));async function kt(e,t=3,r=150){let n=new URL(e,location.href).href;for(let a=0;a<t;a++){if(!chrome.runtime?.id)throw new yt("context-invalidated","extension reloaded under this page");let i;try{i=await Wc(n)}catch(o){throw new yt("context-invalidated",String(o))}if(i===null){await Uc(r*(a+1));continue}return i.ok?i.text:Go(n).catch(()=>{throw new yt("read-failed",i.error||"read failed")})}return Go(n).catch(()=>{throw new yt("read-failed","no reply from the extension worker")})}function da({title:e,yes:t,icon:r,note:n="",danger:a=!1,lasting:i=!1}){return new Promise(o=>{let s=document.createElement("div");s.className="fe-dlg fe-yesno";let l=[n,i?"This cannot be undone.":""].filter(Boolean).join(" ");s.innerHTML=`<div class="fe-dlg-bg scrim"></div>
      <div class="panel fe-yesno-box" role="alertdialog" aria-labelledby="fe-yesno-t"${l?' aria-describedby="fe-yesno-n"':""} tabindex="-1">
        <div class="fe-yesno-head"><span class="fe-dlg-tile" style="--tone:var(${a?"--tone-danger":"--ac"})" aria-hidden="true">${r}</span>
          <div><b id="fe-yesno-t">${E(e)}</b>${l?`<p id="fe-yesno-n">${E(l)}</p>`:""}</div></div>
        <div class="fe-yesno-acts">
          <button type="button" class="btn" data-a="no">${C.close}Cancel</button>
          <button type="button" class="btn" data-variant="solid"${a?' data-tone="danger"':""} data-a="yes">${r}${E(t)}</button>
        </div>
      </div>`,(document.getElementById("fe")??document.body).append(s);let d=!1,f=nt(s,{kind:"dialog",place:"none",backdrop:s.querySelector(".fe-dlg-bg"),focus:s.querySelector('[data-a="no"]'),onClose:()=>{s.remove(),o(d)}});s.addEventListener("click",h=>{let c=h.target.closest("[data-a]")?.dataset.a;c&&(d=c==="yes",f.close("pick"))})})}var Yo={plan:["map","blue","What will be done, in what order"],spec:["clipboard","blue","What a thing must do"],architecture:["layers","purple","How a system is put together"],design:["palette","pink","How a thing should look or work"],decision:["scale","orange","A choice and why"],proposal:["bulb","yellow","An idea put forward"],brief:["target","teal","The ask, handed to someone"],report:["chart","teal","What was done or found, for a reader"],review:["eye","purple","A look over someone's work"],audit:["shield","red","A check against rules or risks"],findings:["search","orange","What a search or check turned up"],research:["telescope","blue","What outside sources say"],checkpoint:["flag","green","Where a session stopped, to pick up again"],handoff:["handoff","green","Finished work passed back"],notes:["pen","yellow","Loose notes"],log:["clock","teal","What happened, in order"],todo:["list","orange","Things to do"],feedback:["chat","orange","Bugs and wishes"],bug:["bug","red","A fault and its cause"],guide:["book","green","How to do something"],readme:["home","blue","The front page of a project"],reference:["link","blue","Facts to look up"],release:["rocket","purple","What changed in a version"],status:["pulse","green","Where things stand"],test:["test","teal","What to check, and the results"],data:["db","teal","Numbers and tables"],prompt:["sparkle","purple","Words for a model"],agent:["bot","purple","Rules or a role for an agent"],meeting:["people","pink","A call or a meeting"],directions:["compass","blue","Where a project is going"]};var Jo={stat:{args:{},reply:"stat",fields:{root:"string",count:"number"}},list:{args:{},reply:"list",fields:{notes:"array"}},read:{args:{},reply:"note",fields:{rel:"string",text:"string",mtime:"number"}},write:{args:{text:"string",expectMtime:"number?"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},create:{args:{text:"string?"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},writeBinary:{args:{base64:"string"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},rename:{args:{to:"string"},reply:"renamed",fields:{rel:"string",to:"string"},writes:!0},delete:{args:{notes:"boolean?"},reply:"deleted",fields:{rel:"string",trashed:"string"},writes:!0},trashList:{args:{},reply:"trash",fields:{notes:"array"}},restore:{args:{trashed:"string",to:"string?",notes:"boolean?"},reply:"restored",fields:{rel:"string",trashed:"string"},writes:!0},purge:{args:{trashed:"string"},reply:"purged",fields:{trashed:"string"},writes:!0},piShow:{args:{},reply:"pi",fields:{ok:"boolean",message:"string"}},history:{args:{},reply:"history",fields:{versions:"array",repo:"boolean"}},version:{args:{sha:"string"},reply:"version",fields:{sha:"string",text:"string"}},search:{args:{query:"string?"},reply:"search",fields:{hits:"array"}},fileRead:{args:{offset:"number?"},reply:"file",fields:{text:"string",mtime:"number"}},fileStat:{args:{},reply:"fstat",fields:{mtime:"number",size:"number"}},fileWrite:{args:{text:"string",expectMtime:"number"},reply:"written",fields:{mtime:"number",backup:"string"},writes:!0},fileCreate:{args:{text:"string"},reply:"written",fields:{mtime:"number"},writes:!0},fileTrash:{args:{rels:"array"},reply:"fileTrashed",fields:{moved:"array",left:"number"},writes:!0,own:!0},fileUntrash:{args:{moved:"array"},reply:"fileBack",fields:{paths:"array",left:"number"},writes:!0,own:!0},commentsRead:{args:{},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?"}},commentsWrite:{args:{ops:"array"},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?"},writes:!0},suggestAccept:{args:{thread:"string",comment:"string",start:"number",end:"number",expectMtime:"number"},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?",text:"string",mtime:"number"},writes:!0},commentsSearch:{args:{query:"string?"},reply:"commentsSearch",fields:{hits:"array"}},docsIndex:{args:{},reply:"docsIndex",fields:{docs:"array"}},people:{args:{},reply:"people",fields:{peers:"array"}},sendThread:{args:{thread:"string",to:"string"},reply:"sent",fields:{to:"string",thread:"string"}},find:{args:{q:"object"},reply:"found",fields:{files:"array",names:"array",end:"object"}},around:{args:{path:"string",line:"number?"},reply:"around",fields:{from:"number",total:"number",lines:"array"}},archive:{args:{path:"string"},reply:"archive",fields:{kind:"string",bytes:"number",capped:"boolean",entries:"array"}},archiveFile:{args:{path:"string",name:"string"},reply:"archiveFile",fields:{size:"number",cut:"boolean",base64:"string"}},office:{args:{path:"string",sheet:"number?"},reply:"office",fields:{kind:"string",names:"array",at:"number"}},fileHead:{args:{path:"string"},reply:"fileHead",fields:{size:"number",base64:"string"}},keepFile:{args:{name:"string",base64:"string"},reply:"keptFile",fields:{path:"string"},own:!0},unmapped:{args:{path:"string"},reply:"unmapped",fields:{kept:"boolean"},desk:!0},projectOf:{args:{path:"string?"},reply:"projectOf",fields:{project:"string?"}},lately:{args:{path:"string?",recent:"array?"},reply:"lately",fields:{project:"string?",files:"array"}},pdf:{args:{html:"string"},reply:"pdf",fields:{base64:"string"}},picture:{args:{html:"string"},reply:"picture",fields:{base64:"string"}},docIcons:{args:{path:"string"},reply:"docIcons",fields:{icons:"object"}},home:{args:{},reply:"home",fields:{home:"string"}},finderPlaces:{args:{},reply:"finderPlaces",fields:{favourites:"array",disks:"array"}},netDisk:{args:{action:"string?",device:"string?",address:"string?",share:"string?",shares:"array?"},reply:"netDisk",fields:{disks:"array"},own:!0},terminalAsks:{args:{filed:"array?",localOnly:"boolean?"},reply:"terminalAsks",fields:{list:"array"},desk:!0},dpPages:{args:{},reply:"dpPages",fields:{pages:"array",goals:"array?"}},prStates:{args:{urls:"array"},reply:"prStates",fields:{prs:"object"}},directionsDocs:{args:{},reply:"directionsDocs",fields:{docs:"array"}},dp:{args:{verb:"string",slug:"string"},reply:"dp",fields:{result:"any"}},captures:{args:{},reply:"captures",fields:{takes:"array",texts:"object"}},captureSave:{args:{do:"string",id:"string",base64:"string?",text:"string?",was:"string?",n:"number?",line:"number?",seconds:"number?",replace:"number?"},reply:"captures",fields:{takes:"array",texts:"object"},writes:!0},captureWords:{args:{id:"string",n:"number"},reply:"captures",fields:{takes:"array",texts:"object"}},hear:{args:{base64:"string",mime:"string?"},reply:"heard",fields:{text:"string"}},hearWarm:{args:{form:"boolean?"},reply:"warmed",fields:{ok:"boolean"}},hearMeant:{args:{text:"string"},reply:"meant",fields:{to:"string",text:"string",when:"string"}},hearForm:{args:{fields:"array",text:"string"},reply:"formFilled",fields:{fills:"array",left:"string"}},syncState:{args:{},reply:"syncState",fields:{repo:"boolean",state:"object?"}},savedList:{args:{},reply:"saved",fields:{exists:"boolean",items:"array",tags:"object?"}},savedSync:{args:{writes:"array?",removes:"array?",tags:"object?",createOnly:"boolean?",expect:"object?"},reply:"savedSynced",fields:{written:"array",skipped:"array",removed:"array",changed:"array",stamps:"object"},writes:!0},services:{args:{},reply:"services",fields:{services:"array"}},service:{args:{name:"string",action:"string?"},reply:"service",fields:{name:"string",up:"boolean",url:"string"}},pick:{args:{start:"string?",kind:"string?"},reply:"picked",fields:{root:"string"},desk:!0},phone:{args:{action:"string?"},reply:"phone",fields:{on:"boolean",server:"boolean",served:"boolean",url:"string",why:"string"},desk:!0},phoneSeed:{args:{kv:"object"},reply:"seeded",fields:{},desk:!0},svc_seen:{args:{port:"any"},reply:"svc_seen",fields:{},desk:!0}};var Br=null;function Xo(e){if(!Br){Br=new Uint32Array(256);for(let r=0;r<256;r++){let n=r;for(let a=0;a<8;a++)n=n&1?3988292384^n>>>1:n>>>1;Br[r]=n>>>0}}let t=4294967295;for(let r=0;r<e.length;r++)t=Br[(t^e[r])&255]^t>>>8;return(t^4294967295)>>>0}var at=class extends Error{constructor(r,n){super(n);this.code=r;this.name="NotesError"}};function Qo(e){if(!e)return"";let t=new TextEncoder().encode(e);return`${t.length}:${Xo(t)}`}var Yc="com.better_file_browser.notes",Jc=e=>Array.isArray(e)?"array":typeof e;function Xc(e,t){let r=Jo[e],n=t;return!r||!n||typeof n!="object"||n.t!==r.reply?"kind":Object.entries(r.fields).find(([a,i])=>{let o=n[a];if(o==null)return!i.endsWith("?")&&(i!=="any"||o===void 0);let s=i.replace("?","");return s!=="any"&&Jc(o)!==s})?.[0]??""}function O(e){return new Promise((t,r)=>{try{chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:Yc,payload:e},n=>{let a=chrome.runtime.lastError;if(a||!n)return r(new at("unavailable",a?.message||"no answer from the extension worker"));if(!n.ok)return r(new at("unavailable",n.error||"notes host not installed"));let i=n.response;if(i?.t==="error")return r(new at(String(i.code),String(i.message)));let o=Xc(e.op,i);if(o)return r(new at("notes_bad_reply",`the answer to ${e.op} came without its ${o}`));t(i)})}catch(n){r(new at("unavailable",String(n)))}})}var Qc=(e,t)=>O({op:"fileRead",root:e,rel:t}),ee={stat:e=>O({op:"stat",root:e}),list:e=>O({op:"list",root:e}).then(t=>t.notes),read:(e,t)=>O({op:"read",root:e,rel:t}),write:(e,t,r,n)=>O({op:"write",root:e,rel:t,text:r,expectMtime:n}),create:(e,t,r="")=>O({op:"create",root:e,rel:t,text:r}),rename:(e,t,r)=>O({op:"rename",root:e,rel:t,to:r}),writeBinary:(e,t,r)=>O({op:"writeBinary",root:e,rel:t,base64:r}),delete:(e,t)=>O({op:"delete",root:e,rel:t,notes:!0}),deleteFile:(e,t)=>O({op:"delete",root:e,rel:t}),trashList:e=>O({op:"trashList",root:e}).then(t=>t.notes),restore:(e,t,r)=>O({op:"restore",root:e,trashed:t,to:r,notes:!0}),restoreFile:(e,t,r)=>O({op:"restore",root:e,trashed:t,to:r}),purge:(e,t)=>O({op:"purge",root:e,trashed:t}),piShow:(e,t)=>O({op:"piShow",root:e,rel:t}),pick:(e,t)=>O({op:"pick",start:e,kind:t}).then(r=>r.root),home:()=>O({op:"home"}).then(e=>e.home),history:(e,t)=>O({op:"history",root:e,rel:t}),version:(e,t,r)=>O({op:"version",root:e,rel:t,sha:r}),search:(e,t)=>O({op:"search",root:e,query:t}).then(r=>r.hits),fileRead:Qc,fileStat:(e,t)=>O({op:"fileStat",root:e,rel:t}),fileTrash:(e,t)=>O({op:"fileTrash",root:e,rels:t}),fileUntrash:e=>O({op:"fileUntrash",moved:e}),commentsRead:(e,t)=>O({op:"commentsRead",root:e,rel:t}),commentsWrite:(e,t,r)=>O({op:"commentsWrite",root:e,rel:t,ops:r}),suggestAccept:(e,t,r)=>O({op:"suggestAccept",root:e,rel:t,...r}),finderPlaces:()=>O({op:"finderPlaces"}).then(({favourites:e,disks:t,network:r=[]})=>({favourites:e,disks:t,network:r})),netDisk:e=>O({op:"netDisk",...e}),prStates:e=>O({op:"prStates",urls:e}).then(t=>t.prs??{}),dpPages:()=>O({op:"dpPages"}).then(e=>e.pages??[]),dpWaiting:()=>O({op:"dpPages"}).then(e=>({pages:e.pages??[],goals:e.goals??[]})),directionsDocs:()=>O({op:"directionsDocs"}).then(e=>e.docs??[]),dp:(e,t,r)=>O({op:"dp",verb:e,slug:t,payload:r}).then(n=>n.result),captures:e=>O({op:"captures",root:e}),captureSave:(e,t)=>O({op:"captureSave",root:e,...t}),captureWords:(e,t,r)=>O({op:"captureWords",root:e,id:t,n:r}),hear:(e,t)=>O({op:"hear",base64:e,mime:t}).then(r=>r.text),hearWarm:(e=!1)=>O({op:"hearWarm",form:e}).then(t=>t.ok),hearMeant:e=>O({op:"hearMeant",text:e}),hearForm:(e,t)=>O({op:"hearForm",fields:e,text:t}),find:e=>O({op:"find",q:e}),around:(e,t)=>O({op:"around",path:e,line:t}),archive:e=>O({op:"archive",path:e,parts:!0}),office:(e,t=0)=>O({op:"office",path:e,sheet:t,parts:!0}),keepFile:(e,t)=>O({op:"keepFile",name:e,base64:t}).then(r=>r.path),archiveFile:(e,t)=>O({op:"archiveFile",path:e,name:t,parts:!0}),fileHead:e=>O({op:"fileHead",path:e}),unmapped:e=>O({op:"unmapped",path:e}).then(()=>{},()=>{}),projectOf:e=>O({op:"projectOf",path:e}).then(t=>t.project),lately:(e,t)=>O({op:"lately",path:e,recent:t}),pdf:e=>O({op:"pdf",html:e,parts:!0}).then(t=>t.base64),terminalAsks:e=>O({op:"terminalAsks",...e}).then(t=>t.list??[]),picture:e=>O({op:"picture",html:e,parts:!0}).then(t=>t.base64),docIcons:e=>O({op:"docIcons",path:e}).then(t=>t.icons??{}),docsIndex:()=>O({op:"docsIndex"}).then(e=>e.docs??[]),people:()=>O({op:"people"}).then(e=>e.peers??[]),sendThread:(e,t,r,n)=>O({op:"sendThread",root:e,rel:t,thread:r,to:n}),phone:(e="status")=>O({op:"phone",action:e}),commentsSearch:e=>O({op:"commentsSearch",query:e}).then(t=>t.hits??[]),syncState:e=>O({op:"syncState",root:e}),savedList:e=>O({op:"savedList",root:e}),savedSync:(e,t)=>O({op:"savedSync",root:e,...t}),services:()=>O({op:"services"}).then(e=>e.services??[]),service:(e,t)=>O({op:"service",name:e,action:t}),phoneSeed:e=>O({op:"phoneSeed",kv:e}),fileCreate:(e,t,r)=>O({op:"fileCreate",root:e,rel:t,text:r}),fileWrite:(e,t,r,n)=>O({op:"fileWrite",root:e,rel:t,text:r,expectMtime:n})};var ca=Yo;var ef=tt("bfb-doc-icons-v1",{},e=>!!e&&typeof e=="object"),tf=null;ef.onChange(()=>{tf=null});var Qt='<svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';var Zo=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),es=e=>e.map(t=>t/255).map(t=>t<=.03928?t/12.92:((t+.055)/1.055)**2.4).reduce((t,r,n)=>t+r*[.2126,.7152,.0722][n],0),Ou=es(Zo("#fafbfe")),zu=es(Zo("#1b222c"));var Nu={...Object.fromEntries(Object.entries(Uo).map(([e,t])=>[e,Xt(t)])),drag:'<svg width="10" height="14" viewBox="0 0 10 14"><circle cx="3" cy="3" r="1.2" fill="currentColor"/><circle cx="3" cy="7" r="1.2" fill="currentColor"/><circle cx="3" cy="11" r="1.2" fill="currentColor"/><circle cx="7" cy="3" r="1.2" fill="currentColor"/><circle cx="7" cy="7" r="1.2" fill="currentColor"/><circle cx="7" cy="11" r="1.2" fill="currentColor"/></svg>'};var fa='<span class="fe-col-rz rz" data-axis="x" title="Drag to resize \xB7 double-click to reset"></span>';var rf={unavailable:"Notes helper not answering",notes_missing:"That file is not there any more; it may have been moved or deleted.",notes_conflict:"The file changed on disk since it was opened. Reload it, then try again.",notes_bad_reply:"The notes host and this page are different versions. Reload the extension and this page.",no_captures:"Open this page in bfb to add to it.",phone_refused:"Open bfb at its tailnet address to do this.",phone_folder:"Allow this folder on the Mac first: Settings, Editing.","read-failed":"The file could not be read.","write-failed":"The change could not be saved.","match-timeout":"The search took too long. Narrow it and try again."},nf=e=>e&&typeof e=="object"&&typeof e.code=="string"?e.code:"",ts=e=>e instanceof Error?e.message:typeof e=="string"?e:e?.message??"",Zt=e=>ts(e);function me(e,t=""){let r=rf[nf(e)];if(r)return r;let n=ts(e).trim(),a=t?`${t} failed`:"That did not work";return n?`${a}: ${n}`:`${a}.`}var af=new Set(["sh","bash","zsh","fish","js","mjs","cjs","ts","tsx","jsx","py","rb","go","rs","java","kt","swift","c","cpp","h","cs","php","css","scss","less","html","htm","xml","svg","vue","svelte","yaml","yml","toml","ini","conf","env","sql",...Ft,"txt","log","rst","lock","gitignore","csv","diff","patch","dockerfile","containerfile","makefile","jsonc","graphql","gql","proto","ipynb"]);var fe={codeChars:2e6,tableRows:5e3,jsonlLines:2e3,treeNodes:2e4};var I=e=>e.split(" ");function of(e){let t=new Map;for(let n of e.kw)t.set(n,"tok-kw");let r=e.kwCats;if(r){for(let n of r.ctrl??[])t.set(n,"tok-kw-ctrl");for(let n of r.type??[])t.set(n,"tok-type");for(let n of r.builtin??[])t.set(n,"tok-builtin");for(let n of r.lit??[])t.set(n,"tok-lit")}return t}var sf="if then elif else fi for while until do done case esac in function select local export readonly declare unset return exit break continue shift eval exec source alias trap set echo printf read cd test true false",rs="const let var function return if else for while do switch case break continue new class extends super this typeof instanceof in of import export from default async await yield try catch finally throw delete void null undefined true false interface type enum implements private public protected readonly static namespace declare as is keyof never unknown any string number boolean object symbol",lf="def class return if elif else for while break continue pass import from as with lambda try except finally raise yield global nonlocal assert del in is not and or None True False async await match self",df="select from where insert into update delete join left right inner outer full cross on using group by order having limit offset create table drop alter add column index view as and or not null primary key foreign references distinct union all values set default check constraint unique case when then else end exists between like ilike in is with returning interval asc desc cascade if replace begin commit rollback grant",cf="func package import return if else for range switch case break continue defer go chan select map struct interface type var const nil true false make new len cap append",ff="fn let mut pub use mod struct enum impl trait return if else for while loop match break continue ref self Self crate super move async await dyn where unsafe true false Some None Ok Err",pf="query mutation subscription fragment on type interface union enum input scalar directive schema implements extend true false null",hf="syntax package import message enum service rpc returns option repeated optional required oneof map reserved public weak true false",ns={ctrl:I("return if else for while do switch case break continue new throw try catch finally yield await delete in of"),type:I("interface type enum implements string number boolean object symbol any unknown never void keyof readonly as is namespace"),builtin:I("this super console"),lit:I("true false null undefined")},mf={ctrl:I("return if elif else for while break continue pass raise yield try except finally with assert del in is not and or match async await"),builtin:I("self print len range"),lit:I("None True False")},gf={ctrl:I("return if else for range switch case break continue defer go select"),type:I("chan map struct interface type"),builtin:I("make new len cap append"),lit:I("nil true false")},uf={ctrl:I("return if else for while loop match break continue move async await unsafe where"),type:I("struct enum impl trait mod dyn"),lit:I("true false Some None Ok Err self Self")},vf={ctrl:I("select from where insert into update delete join on group by order having limit union with returning case when then else end"),type:I("table view index text varchar char int integer bigint smallint serial bigserial boolean bool numeric decimal real float double precision date time timestamp timestamptz interval json jsonb uuid bytea"),builtin:I("count sum avg min max coalesce now array_agg jsonb_build_object"),lit:I("null true false")},is={shell:{line:["#"],strings:['"',"'"],vars:!0,kw:sf.split(" "),kwCats:{ctrl:I("if then elif else fi for while until do done case esac return exit break continue"),builtin:I("echo printf read cd test eval exec source"),lit:I("true false")}},js:{line:["//"],block:["/*","*/"],strings:['"',"'","`"],tickML:!0,deco:!0,regexLiterals:!0,namedTypes:!0,kw:rs.split(" "),kwCats:ns},py:{line:["#"],strings:[],deco:!0,kw:lf.split(" "),kwCats:mf,strRules:['[rbfuRBFU]{0,2}"""[\\s\\S]*?"""',"[rbfuRBFU]{0,2}'''[\\s\\S]*?'''",'[rbfuRBFU]{0,2}"(?:\\\\.|[^"\\\\\\n])*"',"[rbfuRBFU]{0,2}'(?:\\\\.|[^'\\\\\\n])*'"]},go:{line:["//"],block:["/*","*/"],strings:['"',"`"],tickML:!0,namedTypes:!0,kw:cf.split(" "),kwCats:gf},rs:{line:["//"],block:["/*","*/"],strings:[],namedTypes:!0,kw:ff.split(" "),kwCats:uf,strRules:['r#+"[\\s\\S]*?"#+','r"[^"\\n]*"','b?"(?:\\\\.|[^"\\\\\\n])*"']},sql:{line:["--"],block:["/*","*/"],strings:["'",'"'],caseless:!0,kw:df.split(" "),kwCats:vf,special:[{kind:"var",pattern:"(?<!:):[A-Za-z_]\\w*|\\$\\d+"}]},json:{strings:['"'],kw:[],kwCats:{lit:I("true false null")},special:[{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},http:{line:["#"],strings:['"'],kw:I("GET POST PUT PATCH DELETE HEAD OPTIONS HTTP"),kwCats:{lit:I("true false null")},special:[{kind:"key",pattern:"^[A-Za-z][\\w-]*(?=:[ \\t])"},{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},md:{strings:[],kw:[],prose:!0,special:[{kind:"cmt",pattern:"<!--[\\s\\S]*?(?:-->|$)"},{kind:"meta",pattern:"^[ \\t]*(?:```|~~~)[^\\n]*"},{kind:"section",pattern:"^#{1,6}[ \\t][^\\n]*"},{kind:"cmt",pattern:"^>[^\\n]*"},{kind:"tag",pattern:"^[ \\t]*(?:[-*+]|\\d+[.)])(?=[ \\t])"},{kind:"str",pattern:"`[^`\\n]+`"},{kind:"key",pattern:"!?\\[[^\\]\\n]*\\]\\([^)\\n]*\\)"},{kind:"deco",pattern:"\\*\\*[^*\\n]+\\*\\*|__[^_\\n]+__"},{kind:"meta",pattern:"^[ \\t]*\\|?(?:[ \\t]*:?-{3,}:?[ \\t]*\\|)+[^\\n]*"}]},cfg:{line:["#",";"],strings:['"',"'"],vars:!0,kw:[]},cstyle:{line:["//"],block:["/*","*/"],strings:['"',"'"],deco:!0,namedTypes:!0,kw:rs.split(" "),kwCats:ns},css:{block:["/*","*/"],strings:['"',"'"],deco:!0,kw:[],kwCats:{lit:I("none auto inherit initial unset transparent important")},special:[{kind:"tag",pattern:"(?<=^[ \\t]*)(?![@/*])[^\\s{};:][^{};\\n]*(?=[ \\t]*\\{)|(?<=^[ \\t]*):[^{};\\n]*(?=[ \\t]*\\{)"},{kind:"key",pattern:"(?<=^[ \\t]*|[{;][ \\t]*)-{0,2}[A-Za-z][\\w-]*(?=[ \\t]*:)"},{kind:"num",pattern:"#[0-9a-fA-F]{3,8}\\b|-?(?:\\d*\\.)?\\d+(?:px|em|rem|vh|vw|vmin|vmax|ch|ex|fr|deg|ms|s|%)?(?![\\w-])"}]},jsonc:{line:["//"],block:["/*","*/"],strings:['"'],kw:[],kwCats:{lit:I("true false null")}},graphql:{line:["#"],strings:['"'],kw:I(pf),kwCats:{ctrl:I("query mutation subscription fragment on"),type:I("type interface union enum input scalar"),lit:I("true false null")}},proto:{line:["//"],block:["/*","*/"],strings:['"'],kw:I(hf),namedTypes:!0,kwCats:{ctrl:I("import rpc returns"),type:I("message enum service oneof map"),lit:I("true false")}},html:{block:["<!--","-->"],strings:[],kw:[],special:[{kind:"tag",pattern:"<\\/?[A-Za-z][^>]*>"}]},yaml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:I("true false null yes no True False Null")},special:[{kind:"meta",pattern:"^(?:---|\\.\\.\\.)[ \\t]*$"},{kind:"key",pattern:"(?<=^[ \\t]*(?:-[ \\t]+)?)[A-Za-z_][\\w.-]*(?=[ \\t]*:(?:[ \\t]|$))"},{kind:"deco",pattern:"(?<=[:\\s-][ \\t]*)[&*][A-Za-z_][\\w-]*"},{kind:"str",pattern:`(?<=:[ \\t]+|^[ \\t]*-[ \\t]+)(?!['"#&*|>\\[{]|(?:true|false|null|yes|no|True|False|Null|~|[-+]?\\d[\\d_.]*)[ \\t]*(?:#|$))[^\\n#]*[^\\s#]`}]},toml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:I("true false")},special:[{kind:"section",pattern:"^\\[[^\\]\\n]+\\]"},{kind:"key",pattern:"^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*=)"}]},diff:{strings:[],kw:[],special:[{kind:"meta",pattern:"^(?:@@|diff |index |\\+\\+\\+ |--- )[^\\n]*"},{kind:"add",pattern:"^\\+[^\\n]*"},{kind:"del",pattern:"^-[^\\n]*"}]},dockerfile:{line:["#"],strings:['"',"'"],vars:!0,kw:I("FROM RUN CMD COPY ADD WORKDIR ENV ARG EXPOSE USER ENTRYPOINT VOLUME LABEL HEALTHCHECK SHELL STOPSIGNAL ONBUILD")},makefile:{line:["#"],strings:['"',"'"],vars:!0,kw:I("include define endef ifeq ifneq ifdef ifndef else endif export override private"),special:[{kind:"key",pattern:"^[A-Za-z0-9_./%-]+(?=[ \\t]*:)"}]},plain:{strings:[],kw:[]}},bf={ctrl:I("if then else elif elsif elseif fi end endif for foreach while until do done loop repeat break continue return yield try catch except finally raise throw rescue ensure case switch when match with async await begin goto in is not and or where"),type:I("function func fn fun def define defun defn defmodule defmacro proc sub procedure method lambda let var val const local global mut static public private protected internal export import include require use using module package namespace from as class struct enum interface trait impl type typedef record union object extends implements new inline extern pub"),lit:I("true false nil null none undefined True False None NULL TRUE FALSE self this super")},xf=[["//",/^\s*\/\//],["#",/^\s*#(?:\s|#|!|$)/],["--",/^\s*--(?:\s|$)/],[";",/^\s*;/],["%",/^\s*%/],["!",/^\s*!\s/],["'",/^\s*'\s/],['"',/^\s*"\s[^"]*$/]];function wf(e){let t=e.slice(0,6e4),r=t.split(`
`).filter(f=>f.trim());if(/^\s*<[?!A-Za-z]/.test(t)&&/<\/[A-Za-z]/.test(t))return is.html;let n=xf.map(([f,h])=>({mark:f,n:r.filter(c=>h.test(c)).length})).filter(f=>f.n).sort((f,h)=>h.n-f.n),a=n.length?[n[0].mark]:[],i=[["/*","*/"],["{-","-}"],["(*","*)"],["<!--","-->"]].find(([f,h])=>t.includes(f)&&t.includes(h)),o=r.filter(f=>f.includes("'")),s=o.filter(f=>f.split("'").length%2===1).length,l=['"',...o.length&&s/o.length>.8?["'"]:[]].filter(f=>!a.includes(f)),d=r.filter(f=>/^\s*[\w.-]+\s*[:=](?![:=])/.test(f)).length>r.length*.4;return{line:a,block:i,strings:l,vars:/\$\{?\w/.test(t),deco:!0,namedTypes:!0,kw:[],kwCats:bf,special:[...a.includes("#")?[]:[{kind:"meta",pattern:"^[ \\t]*#[A-Za-z]\\w*"}],...d?[{kind:"key",pattern:"^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*[:=](?![:=]))"}]:[],{kind:"section",pattern:"^\\[[^\\]\\n]+\\][ \\t]*$"}]}}var os={sh:"shell",bash:"shell",zsh:"shell",fish:"shell",js:"js",mjs:"js",cjs:"js",ts:"js",tsx:"js",jsx:"js",mts:"js",cts:"js",vue:"js",svelte:"js",py:"py",pyi:"py",rb:"py",go:"go",rs:"rs",java:"cstyle",kt:"cstyle",swift:"cstyle",c:"cstyle",cpp:"cstyle",h:"cstyle",cs:"cstyle",php:"cstyle",css:"css",scss:"css",less:"css",ini:"cfg",conf:"cfg",env:"cfg",gitignore:"cfg",sql:"sql",diff:"diff",patch:"diff",dockerfile:"dockerfile",containerfile:"dockerfile",makefile:"makefile",jsonc:"jsonc",graphql:"graphql",gql:"graphql",proto:"proto",html:"html",htm:"html",xml:"html",yaml:"yaml",yml:"yaml",toml:"toml",json:"json",json5:"json",geojson:"json",http:"http",md:"md",mdx:"md",markdown:"md"},yf={javascript:"js",typescript:"ts",node:"js",python:"py",python3:"py",py3:"py",ruby:"rb",shell:"sh",shellscript:"sh",console:"sh",terminal:"sh",ps:"sh",golang:"go",rust:"rs",kotlin:"kt",csharp:"cs","c++":"cpp","c#":"cs",objc:"c",postgres:"sql",postgresql:"sql",psql:"sql",mysql:"sql",sqlite:"sql",plpgsql:"sql",https:"http",rest:"http",svg:"xml",docker:"dockerfile",make:"makefile",dotenv:"env",properties:"ini",cfg:"ini",patch:"diff"};function St(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var as=e=>`\\$\\{(?:[^{}\`]|${e}|\\{(?:[^{}\`]|${e})*\\})*\\}`,kf="`(?:\\\\[\\s\\S]|[^`\\\\])*`",Sf=`(?:\\\\[\\s\\S]|${as("`(?:\\\\[\\s\\S]|"+as(kf)+"|[^`\\\\])*`")}|[^\`\\\\])*(?:\`|$)`;function Ef(e){let t=[];if(e.block&&t.push({kind:"cmt",pattern:`${St(e.block[0])}[\\s\\S]*?(?:${St(e.block[1])}|(?![\\s\\S]))`}),e.line?.length){let r=e.line.map(St).join("|");t.push({kind:"cmt",pattern:`(?:${r})[^\\n]*`})}e.regexLiterals&&t.push({kind:"regex",pattern:String.raw`(?:(?<=^)|(?<=[=(,:;!&|?{}\n][ \t]{0,16})|(?<==>[ \t]{0,16})|(?<=\breturn[ \t]{1,16}))/(?![/*])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n\[])+/[dgimsuvy]*`}),t.push(...e.special??[]);for(let r of e.strRules??[])t.push({kind:"str",pattern:r});for(let r of e.strings??[]){let n=r==="`"&&e.tickML?Sf:`(?:\\\\.|[^${St(r)}\\\\\\n])*(?:${St(r)}|\\n|$)`;t.push({kind:"str",pattern:`${St(r)}${n}`})}return e.vars&&t.push({kind:"var",pattern:"\\$\\{[^}\\n]*\\}?|\\$[\\w@#?!*-]+"}),e.deco&&t.push({kind:"deco",pattern:"@[A-Za-z_][\\w.]*"}),e.prose||t.push({kind:"num",pattern:"\\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\\d[\\d_]*(?:\\.\\d[\\d_]*)?(?:[eE][+-]?\\d+)?)\\b"}),t.push({kind:"word",pattern:"[A-Za-z_$][\\w$]*"}),t}function Tf(e){let t=[],r=e.map((n,a)=>(t[a]=n.kind,`(?<g${a}>${n.pattern})`));return{re:new RegExp(r.join("|"),"gm"),kinds:t}}var Mf={cmt:"tok-cmt",str:"tok-str",var:"tok-var",num:"tok-num",deco:"tok-deco",regex:"tok-regex",tag:"tok-type",key:"tok-key",section:"tok-section",add:"tok-add",del:"tok-del",meta:"tok-cmt"};function it(e,t){let r=t.toLowerCase(),n=os[yf[r]??r]??"plain",a=is[n];if(n==="plain")return E(e);if(n==="html"){let i=/(<(style|script)\b[^>]*>)([\s\S]*?)(<\/\2\s*>)/gi;if(i.test(e)){i.lastIndex=0;let o="",s=0;for(let l of e.matchAll(i))o+=er(e.slice(s,l.index)+l[1],a),o+=it(l[3],l[2].toLowerCase()==="style"?"css":"js"),o+=er(l[4],a),s=l.index+l[0].length;return o+er(e.slice(s),a)}}return er(e,a)}function er(e,t){let r=of(t),{re:n,kinds:a}=Tf(Ef(t)),i="",o=0,s;for(;(s=n.exec(e))!==null;){i+=E(e.slice(o,s.index)),o=s.index+s[0].length;let l=s.groups??{},d;for(let h=0;h<a.length;h++)if(l[`g${h}`]!==void 0){d=a[h];break}let f=E(s[0]);if(d==="word"){let h=e.slice(Math.max(0,s.index-32),s.index),c=/\b(?:function|def|func|fn)\s+$/.test(h),p=/^\s*\(/.test(e.slice(o,o+12)),g=t.namedTypes&&/^[A-Z]/.test(s[0])&&/(?:\bnew|\bextends|\bimplements|[:<,])\s*$/.test(h),m=r.get(t.caseless?s[0].toLowerCase():s[0])??(c||p?"tok-fn":g?"tok-type":void 0);i+=m?`<span class="${m}">${f}</span>`:f}else d?i+=`<span class="${Mf[d]}">${f}</span>`:i+=f;s[0].length===0&&n.lastIndex++}return i+=E(e.slice(o)),i}var pa=200;function ot(e,t){let r="";e.length>fe.codeChars&&(e=e.slice(0,fe.codeChars),r=`<div class="notice fe-ql-note">Showing first ${fe.codeChars.toLocaleString()} characters. Open the raw file for the rest.</div>`);let n=!t||af.has(t)||t in os,a=st(n?it(e,t):er(e,wf(e))),i=String(a.length).length+1,o=[];for(let s=0;s<a.length;s+=pa){let l=a.slice(s,s+pa).map((d,f)=>`<div class="fe-cl"><span class="fe-cl-n">${s+f+1}</span><span class="fe-cl-t">${d||" "}</span></div>`).join("");o.push(`<div class="fe-cl-blk" style="--n:${Math.min(pa,a.length-s)}">${l}</div>`)}return`${r}<div class="fe-code-wrap" style="--gut:${i}ch"><div class="fe-code">${o.join("")}</div></div>`}function st(e){let t=[],r=[],n="",a=/<span[^>]*>|<\/span>|\n|[^<\n]+|</g;for(let i of e.match(a)??[])i===`
`?(t.push(n+"</span>".repeat(r.length)),n=r.join("")):i.startsWith("<span")?(r.push(i),n+=i):(i==="</span>"&&r.pop(),n+=i);return t.push(n),t}function Lf(e){if(e===null)return'<span class="tok-lit">null</span>';switch(typeof e){case"string":{let t=e.length>500?e.slice(0,500)+"\u2026":e;return`<span class="tok-str">"${E(t)}"</span>`}case"number":return`<span class="tok-num">${e}</span>`;case"boolean":return`<span class="tok-lit">${e}</span>`;default:return E(String(e))}}function Wr(e,t,r,n){if(n.n--<=0)return'<div class="fe-jt-row">\u2026</div>';let a=e!==null?`<span class="fe-jt-key">${E(e)}</span><span class="fe-jt-colon">: </span>`:"";if(t!==null&&typeof t=="object"){let i=Array.isArray(t),o=i?t.map((d,f)=>[String(f),d]):Object.entries(t),s=i?`[${o.length}]`:`{${o.length}}`;return o.length?`<details class="fe-jt"${r<2?" open":""}><summary>${Qt}${a}<span class="fe-jt-badge">${s}</span></summary><div class="fe-jt-kids">${o.map(([d,f])=>Wr(d,f,r+1,n)).join("")}</div></details>`:`<div class="fe-jt-row">${a}<span class="fe-jt-badge">${i?"[]":"{}"}</span></div>`}return`<div class="fe-jt-row">${a}${Lf(t)}</div>`}function ss(e){let t;try{t=JSON.parse(e)}catch(r){return`<div class="notice fe-ql-note">Not strict JSON, shown as text: ${E(Zt(r))}</div>${ot(e,"jsonc")}`}return`<div class="fe-jt-root">${Wr(null,t,0,{n:fe.treeNodes})}</div>`}function ls(e){return`<div class="fe-jt-root">${Wr(null,e,0,{n:fe.treeNodes})}</div>`}function ds(e){let t=e.split(`
`).map((i,o)=>({l:i,n:o+1})).filter(i=>i.l.trim()!==""),r="",n=t;t.length>fe.jsonlLines&&(n=t.slice(0,fe.jsonlLines),r=`<div class="notice fe-ql-note">Showing first ${fe.jsonlLines.toLocaleString()} of ${t.length.toLocaleString()} lines.</div>`);let a=n.map(({l:i,n:o})=>{try{let s=JSON.parse(i),l=JSON.stringify(s),d=l.length>140?l.slice(0,140)+"\u2026":l;return`<details class="fe-jl-line"><summary>${Qt}<span class="fe-jl-n">${o}</span><span class="fe-jl-prev">${E(d)}</span></summary><div class="fe-jt-kids">${Wr(null,s,1,{n:2e3})}</div></details>`}catch{return`<div class="fe-jl-line bad"><span class="fe-jl-n">${o}</span><span class="fe-jl-err">not JSON</span><span class="fe-jl-prev">${E(i.slice(0,200))}</span></div>`}}).join("");return`${r}<div class="fe-jl-root">${a}</div>`}var Ur=Symbol.for("yaml.alias"),Vr=Symbol.for("yaml.document"),ge=Symbol.for("yaml.map"),ha=Symbol.for("yaml.pair"),ce=Symbol.for("yaml.scalar"),De=Symbol.for("yaml.seq"),ne=Symbol.for("yaml.node.type"),ue=e=>!!e&&typeof e=="object"&&e[ne]===Ur,Le=e=>!!e&&typeof e=="object"&&e[ne]===Vr,ve=e=>!!e&&typeof e=="object"&&e[ne]===ge,_=e=>!!e&&typeof e=="object"&&e[ne]===ha,H=e=>!!e&&typeof e=="object"&&e[ne]===ce,be=e=>!!e&&typeof e=="object"&&e[ne]===De;function B(e){if(e&&typeof e=="object")switch(e[ne]){case ge:case De:return!0}return!1}function j(e){if(e&&typeof e=="object")switch(e[ne]){case Ur:case ge:case ce:case De:return!0}return!1}var cs=e=>(H(e)||B(e))&&!!e.anchor;var oe=Symbol("break visit"),fs=Symbol("skip children"),$e=Symbol("remove node");function xe(e,t){let r=ps(t);Le(e)?Et(null,e.contents,r,Object.freeze([e]))===$e&&(e.contents=null):Et(null,e,r,Object.freeze([]))}xe.BREAK=oe;xe.SKIP=fs;xe.REMOVE=$e;function Et(e,t,r,n){let a=hs(e,t,r,n);if(j(a)||_(a))return ms(e,n,a),Et(e,a,r,n);if(typeof a!="symbol"){if(B(t)){n=Object.freeze(n.concat(t));for(let i=0;i<t.items.length;++i){let o=Et(i,t.items[i],r,n);if(typeof o=="number")i=o-1;else{if(o===oe)return oe;o===$e&&(t.items.splice(i,1),i-=1)}}}else if(_(t)){n=Object.freeze(n.concat(t));let i=Et("key",t.key,r,n);if(i===oe)return oe;i===$e&&(t.key=null);let o=Et("value",t.value,r,n);if(o===oe)return oe;o===$e&&(t.value=null)}}return a}async function Gr(e,t){let r=ps(t);Le(e)?await Tt(null,e.contents,r,Object.freeze([e]))===$e&&(e.contents=null):await Tt(null,e,r,Object.freeze([]))}Gr.BREAK=oe;Gr.SKIP=fs;Gr.REMOVE=$e;async function Tt(e,t,r,n){let a=await hs(e,t,r,n);if(j(a)||_(a))return ms(e,n,a),Tt(e,a,r,n);if(typeof a!="symbol"){if(B(t)){n=Object.freeze(n.concat(t));for(let i=0;i<t.items.length;++i){let o=await Tt(i,t.items[i],r,n);if(typeof o=="number")i=o-1;else{if(o===oe)return oe;o===$e&&(t.items.splice(i,1),i-=1)}}}else if(_(t)){n=Object.freeze(n.concat(t));let i=await Tt("key",t.key,r,n);if(i===oe)return oe;i===$e&&(t.key=null);let o=await Tt("value",t.value,r,n);if(o===oe)return oe;o===$e&&(t.value=null)}}return a}function ps(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function hs(e,t,r,n){if(typeof r=="function")return r(e,t,n);if(ve(t))return r.Map?.(e,t,n);if(be(t))return r.Seq?.(e,t,n);if(_(t))return r.Pair?.(e,t,n);if(H(t))return r.Scalar?.(e,t,n);if(ue(t))return r.Alias?.(e,t,n)}function ms(e,t,r){let n=t[t.length-1];if(B(n))n.items[e]=r;else if(_(n))e==="key"?n.key=r:n.value=r;else if(Le(n))n.contents=r;else{let a=ue(n)?"alias":"scalar";throw new Error(`Cannot replace node with ${a} parent`)}}var $f={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Cf=e=>e.replace(/[!,[\]{}]/g,t=>$f[t]),Ce=class e{constructor(t,r){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,r)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,r){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let n=t.trim().split(/[ \t]+/),a=n.shift();switch(a){case"%TAG":{if(n.length!==2&&(r(0,"%TAG directive should contain exactly two parts"),n.length<2))return!1;let[i,o]=n;return this.tags[i]=o,!0}case"%YAML":{if(this.yaml.explicit=!0,n.length!==1)return r(0,"%YAML directive should contain exactly one part"),!1;let[i]=n;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let o=/^\d+\.\d+$/.test(i);return r(6,`Unsupported YAML version ${i}`,o),!1}}default:return r(0,`Unknown directive ${a}`,!0),!1}}tagName(t,r){if(t==="!")return"!";if(t[0]!=="!")return r(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let o=t.slice(2,-1);return o==="!"||o==="!!"?(r(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&r("Verbatim tags must end with a >"),o)}let[,n,a]=t.match(/^(.*!)([^!]*)$/s);a||r(`The ${t} tag has no suffix`);let i=this.tags[n];if(i)try{return i+decodeURIComponent(a)}catch(o){return r(String(o)),null}return n==="!"?t:(r(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[r,n]of Object.entries(this.tags))if(t.startsWith(n))return r+Cf(t.substring(n.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let r=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],n=Object.entries(this.tags),a;if(t&&n.length>0&&j(t.contents)){let i={};xe(t.contents,(o,s)=>{j(s)&&s.tag&&(i[s.tag]=!0)}),a=Object.keys(i)}else a=[];for(let[i,o]of n)i==="!!"&&o==="tag:yaml.org,2002:"||(!t||a.some(s=>s.startsWith(o)))&&r.push(`%TAG ${i} ${o}`);return r.join(`
`)}};Ce.defaultYaml={explicit:!1,version:"1.2"};Ce.defaultTags={"!!":"tag:yaml.org,2002:"};function Yr(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let r=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(r)}return!0}function ma(e){let t=new Set;return xe(e,{Value(r,n){n.anchor&&t.add(n.anchor)}}),t}function ga(e,t){for(let r=1;;++r){let n=`${e}${r}`;if(!t.has(n))return n}}function gs(e,t){let r=[],n=new Map,a=null;return{onAnchor:i=>{r.push(i),a||(a=ma(e));let o=ga(t,a);return a.add(o),o},setAnchors:()=>{for(let i of r){let o=n.get(i);if(typeof o=="object"&&o.anchor&&(H(o.node)||B(o.node)))o.node.anchor=o.anchor;else{let s=new Error("Failed to resolve repeated object (this should not happen)");throw s.source=i,s}}},sourceObjects:n}}function Be(e,t,r,n){if(n&&typeof n=="object")if(Array.isArray(n))for(let a=0,i=n.length;a<i;++a){let o=n[a],s=Be(e,n,String(a),o);s===void 0?delete n[a]:s!==o&&(n[a]=s)}else if(n instanceof Map)for(let a of Array.from(n.keys())){let i=n.get(a),o=Be(e,n,a,i);o===void 0?n.delete(a):o!==i&&n.set(a,o)}else if(n instanceof Set)for(let a of Array.from(n)){let i=Be(e,n,a,a);i===void 0?n.delete(a):i!==a&&(n.delete(a),n.add(i))}else for(let[a,i]of Object.entries(n)){let o=Be(e,n,a,i);o===void 0?delete n[a]:o!==i&&(n[a]=o)}return e.call(t,r,n)}function J(e,t,r){if(Array.isArray(e))return e.map((n,a)=>J(n,String(a),r));if(e&&typeof e.toJSON=="function"){if(!r||!cs(e))return e.toJSON(t,r);let n={aliasCount:0,count:1,res:void 0};r.anchors.set(e,n),r.onCreate=i=>{n.res=i,delete r.onCreate};let a=e.toJSON(t,r);return r.onCreate&&r.onCreate(a),a}return typeof e=="bigint"&&!r?.keep?Number(e):e}var We=class{constructor(t){Object.defineProperty(this,ne,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:r,maxAliasCount:n,onAnchor:a,reviver:i}={}){if(!Le(t))throw new TypeError("A document argument is required");let o={anchors:new Map,doc:t,keep:!0,mapAsMap:r===!0,mapKeyWarned:!1,maxAliasCount:typeof n=="number"?n:100},s=J(this,"",o);if(typeof a=="function")for(let{count:l,res:d}of o.anchors.values())a(d,l);return typeof i=="function"?Be(i,{"":s},"",s):s}};var Ie=class extends We{constructor(t){super(Ur),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t){let r;return xe(t,{Node:(n,a)=>{if(a===this)return xe.BREAK;a.anchor===this.source&&(r=a)}}),r}toJSON(t,r){if(!r)return{source:this.source};let{anchors:n,doc:a,maxAliasCount:i}=r,o=this.resolve(a);if(!o){let l=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(l)}let s=n.get(o);if(s||(J(o,null,r),s=n.get(o)),!s||s.res===void 0){let l="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(l)}if(i>=0&&(s.count+=1,s.aliasCount===0&&(s.aliasCount=Jr(a,o,n)),s.count*s.aliasCount>i)){let l="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(l)}return s.res}toString(t,r,n){let a=`*${this.source}`;if(t){if(Yr(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(t.implicitKey)return`${a} `}return a}};function Jr(e,t,r){if(ue(t)){let n=t.resolve(e),a=r&&n&&r.get(n);return a?a.count*a.aliasCount:0}else if(B(t)){let n=0;for(let a of t.items){let i=Jr(e,a,r);i>n&&(n=i)}return n}else if(_(t)){let n=Jr(e,t.key,r),a=Jr(e,t.value,r);return Math.max(n,a)}return 1}var Xr=e=>!e||typeof e!="function"&&typeof e!="object",P=class extends We{constructor(t){super(ce),this.value=t}toJSON(t,r){return r?.keep?this.value:J(this.value,t,r)}toString(){return String(this.value)}};P.BLOCK_FOLDED="BLOCK_FOLDED";P.BLOCK_LITERAL="BLOCK_LITERAL";P.PLAIN="PLAIN";P.QUOTE_DOUBLE="QUOTE_DOUBLE";P.QUOTE_SINGLE="QUOTE_SINGLE";var Af="tag:yaml.org,2002:";function Of(e,t,r){if(t){let n=r.filter(i=>i.tag===t),a=n.find(i=>!i.format)??n[0];if(!a)throw new Error(`Tag ${t} not found`);return a}return r.find(n=>n.identify?.(e)&&!n.format)}function He(e,t,r){if(Le(e)&&(e=e.contents),j(e))return e;if(_(e)){let h=r.schema[ge].createNode?.(r.schema,null,r);return h.items.push(e),h}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:n,onAnchor:a,onTagObj:i,schema:o,sourceObjects:s}=r,l;if(n&&e&&typeof e=="object"){if(l=s.get(e),l)return l.anchor||(l.anchor=a(e)),new Ie(l.anchor);l={anchor:null,node:null},s.set(e,l)}t?.startsWith("!!")&&(t=Af+t.slice(2));let d=Of(e,t,o.tags);if(!d){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let h=new P(e);return l&&(l.node=h),h}d=e instanceof Map?o[ge]:Symbol.iterator in Object(e)?o[De]:o[ge]}i&&(i(d),delete r.onTagObj);let f=d?.createNode?d.createNode(r.schema,e,r):typeof d?.nodeClass?.from=="function"?d.nodeClass.from(r.schema,e,r):new P(e);return t?f.tag=t:d.default||(f.tag=d.tag),l&&(l.node=f),f}function tr(e,t,r){let n=r;for(let a=t.length-1;a>=0;--a){let i=t[a];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let o=[];o[i]=n,n=o}else n=new Map([[i,n]])}return He(n,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var Lt=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,Mt=class extends We{constructor(t,r){super(t),Object.defineProperty(this,"schema",{value:r,configurable:!0,enumerable:!1,writable:!0})}clone(t){let r=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(r.schema=t),r.items=r.items.map(n=>j(n)||_(n)?n.clone(t):n),this.range&&(r.range=this.range.slice()),r}addIn(t,r){if(Lt(t))this.add(r);else{let[n,...a]=t,i=this.get(n,!0);if(B(i))i.addIn(a,r);else if(i===void 0&&this.schema)this.set(n,tr(this.schema,a,r));else throw new Error(`Expected YAML collection at ${n}. Remaining path: ${a}`)}}deleteIn(t){let[r,...n]=t;if(n.length===0)return this.delete(r);let a=this.get(r,!0);if(B(a))return a.deleteIn(n);throw new Error(`Expected YAML collection at ${r}. Remaining path: ${n}`)}getIn(t,r){let[n,...a]=t,i=this.get(n,!0);return a.length===0?!r&&H(i)?i.value:i:B(i)?i.getIn(a,r):void 0}hasAllNullValues(t){return this.items.every(r=>{if(!_(r))return!1;let n=r.value;return n==null||t&&H(n)&&n.value==null&&!n.commentBefore&&!n.comment&&!n.tag})}hasIn(t){let[r,...n]=t;if(n.length===0)return this.has(r);let a=this.get(r,!0);return B(a)?a.hasIn(n):!1}setIn(t,r){let[n,...a]=t;if(a.length===0)this.set(n,r);else{let i=this.get(n,!0);if(B(i))i.setIn(a,r);else if(i===void 0&&this.schema)this.set(n,tr(this.schema,a,r));else throw new Error(`Expected YAML collection at ${n}. Remaining path: ${a}`)}}};var us=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function pe(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Ae=(e,t,r)=>e.endsWith(`
`)?pe(r,t):r.includes(`
`)?`
`+pe(r,t):(e.endsWith(" ")?"":" ")+r;var ua="flow",Qr="block",rr="quoted";function nr(e,t,r="flow",{indentAtStart:n,lineWidth:a=80,minContentWidth:i=20,onFold:o,onOverflow:s}={}){if(!a||a<0)return e;a<i&&(i=0);let l=Math.max(1+i,1+a-t.length);if(e.length<=l)return e;let d=[],f={},h=a-t.length;typeof n=="number"&&(n>a-Math.max(2,i)?d.push(0):h=a-n);let c,p,g=!1,m=-1,u=-1,x=-1;r===Qr&&(m=vs(e,m,t.length),m!==-1&&(h=m+l));for(let T;T=e[m+=1];){if(r===rr&&T==="\\"){switch(u=m,e[m+1]){case"x":m+=3;break;case"u":m+=5;break;case"U":m+=9;break;default:m+=1}x=m}if(T===`
`)r===Qr&&(m=vs(e,m,t.length)),h=m+t.length+l,c=void 0;else{if(T===" "&&p&&p!==" "&&p!==`
`&&p!=="	"){let L=e[m+1];L&&L!==" "&&L!==`
`&&L!=="	"&&(c=m)}if(m>=h)if(c)d.push(c),h=c+l,c=void 0;else if(r===rr){for(;p===" "||p==="	";)p=T,T=e[m+=1],g=!0;let L=m>x+1?m-2:u-1;if(f[L])return e;d.push(L),f[L]=!0,h=L+l,c=void 0}else g=!0}p=T}if(g&&s&&s(),d.length===0)return e;o&&o();let v=e.slice(0,d[0]);for(let T=0;T<d.length;++T){let L=d[T],b=d[T+1]||e.length;L===0?v=`
${t}${e.slice(0,b)}`:(r===rr&&f[L]&&(v+=`${e[L]}\\`),v+=`
${t}${e.slice(L+1,b)}`)}return v}function vs(e,t,r){let n=t,a=t+1,i=e[a];for(;i===" "||i==="	";)if(t<a+r)i=e[++t];else{do i=e[++t];while(i&&i!==`
`);n=t,a=t+1,i=e[a]}return n}var en=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),tn=e=>/^(%|---|\.\.\.)/m.test(e);function zf(e,t,r){if(!t||t<0)return!1;let n=t-r,a=e.length;if(a<=n)return!1;for(let i=0,o=0;i<a;++i)if(e[i]===`
`){if(i-o>n)return!0;if(o=i+1,a-o<=n)return!1}return!0}function ar(e,t){let r=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return r;let{implicitKey:n}=t,a=t.options.doubleQuotedMinMultiLineLength,i=t.indent||(tn(e)?"  ":""),o="",s=0;for(let l=0,d=r[l];d;d=r[++l])if(d===" "&&r[l+1]==="\\"&&r[l+2]==="n"&&(o+=r.slice(s,l)+"\\ ",l+=1,s=l,d="\\"),d==="\\")switch(r[l+1]){case"u":{o+=r.slice(s,l);let f=r.substr(l+2,4);switch(f){case"0000":o+="\\0";break;case"0007":o+="\\a";break;case"000b":o+="\\v";break;case"001b":o+="\\e";break;case"0085":o+="\\N";break;case"00a0":o+="\\_";break;case"2028":o+="\\L";break;case"2029":o+="\\P";break;default:f.substr(0,2)==="00"?o+="\\x"+f.substr(2):o+=r.substr(l,6)}l+=5,s=l+1}break;case"n":if(n||r[l+2]==='"'||r.length<a)l+=1;else{for(o+=r.slice(s,l)+`

`;r[l+2]==="\\"&&r[l+3]==="n"&&r[l+4]!=='"';)o+=`
`,l+=2;o+=i,r[l+2]===" "&&(o+="\\"),l+=1,s=l+1}break;default:l+=1}return o=s?o+r.slice(s):r,n?o:nr(o,i,rr,en(t,!1))}function va(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return ar(e,t);let r=t.indent||(tn(e)?"  ":""),n="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${r}`)+"'";return t.implicitKey?n:nr(n,r,ua,en(t,!1))}function $t(e,t){let{singleQuote:r}=t.options,n;if(r===!1)n=ar;else{let a=e.includes('"'),i=e.includes("'");a&&!i?n=va:i&&!a?n=ar:n=r?va:ar}return n(e,t)}var ba;try{ba=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{ba=/\n+(?!\n|$)/g}function Zr({comment:e,type:t,value:r},n,a,i){let{blockQuote:o,commentString:s,lineWidth:l}=n.options;if(!o||/\n[\t ]+$/.test(r)||/^\s*$/.test(r))return $t(r,n);let d=n.indent||(n.forceBlockIndent||tn(r)?"  ":""),f=o==="literal"?!0:o==="folded"||t===P.BLOCK_FOLDED?!1:t===P.BLOCK_LITERAL?!0:!zf(r,l,d.length);if(!r)return f?`|
`:`>
`;let h,c;for(c=r.length;c>0;--c){let b=r[c-1];if(b!==`
`&&b!=="	"&&b!==" ")break}let p=r.substring(c),g=p.indexOf(`
`);g===-1?h="-":r===p||g!==p.length-1?(h="+",i&&i()):h="",p&&(r=r.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p=p.replace(ba,`$&${d}`));let m=!1,u,x=-1;for(u=0;u<r.length;++u){let b=r[u];if(b===" ")m=!0;else if(b===`
`)x=u;else break}let v=r.substring(0,x<u?x+1:u);v&&(r=r.substring(v.length),v=v.replace(/\n+/g,`$&${d}`));let L=(m?d?"2":"1":"")+h;if(e&&(L+=" "+s(e.replace(/ ?[\r\n]+/g," ")),a&&a()),!f){let b=r.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${d}`),k=!1,S=en(n,!0);o!=="folded"&&t!==P.BLOCK_FOLDED&&(S.onOverflow=()=>{k=!0});let y=nr(`${v}${b}${p}`,d,Qr,S);if(!k)return`>${L}
${d}${y}`}return r=r.replace(/\n+/g,`$&${d}`),`|${L}
${d}${v}${r}${p}`}function Nf(e,t,r,n){let{type:a,value:i}=e,{actualString:o,implicitKey:s,indent:l,indentStep:d,inFlow:f}=t;if(s&&i.includes(`
`)||f&&/[[\]{},]/.test(i))return $t(i,t);if(!i||/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return s||f||!i.includes(`
`)?$t(i,t):Zr(e,t,r,n);if(!s&&!f&&a!==P.PLAIN&&i.includes(`
`))return Zr(e,t,r,n);if(tn(i)){if(l==="")return t.forceBlockIndent=!0,Zr(e,t,r,n);if(s&&l===d)return $t(i,t)}let h=i.replace(/\n+/g,`$&
${l}`);if(o){let c=m=>m.default&&m.tag!=="tag:yaml.org,2002:str"&&m.test?.test(h),{compat:p,tags:g}=t.doc.schema;if(g.some(c)||p?.some(c))return $t(i,t)}return s?h:nr(h,l,ua,en(t,!1))}function lt(e,t,r,n){let{implicitKey:a,inFlow:i}=t,o=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:s}=e;s!==P.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=P.QUOTE_DOUBLE);let l=f=>{switch(f){case P.BLOCK_FOLDED:case P.BLOCK_LITERAL:return a||i?$t(o.value,t):Zr(o,t,r,n);case P.QUOTE_DOUBLE:return ar(o.value,t);case P.QUOTE_SINGLE:return va(o.value,t);case P.PLAIN:return Nf(o,t,r,n);default:return null}},d=l(s);if(d===null){let{defaultKeyType:f,defaultStringType:h}=t.options,c=a&&f||h;if(d=l(c),d===null)throw new Error(`Unsupported default string type ${c}`)}return d}function rn(e,t){let r=Object.assign({blockQuote:!0,commentString:us,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),n;switch(r.collectionStyle){case"block":n=!1;break;case"flow":n=!0;break;default:n=null}return{anchors:new Set,doc:e,flowCollectionPadding:r.flowCollectionPadding?" ":"",indent:"",indentStep:typeof r.indent=="number"?" ".repeat(r.indent):"  ",inFlow:n,options:r}}function Pf(e,t){if(t.tag){let a=e.filter(i=>i.tag===t.tag);if(a.length>0)return a.find(i=>i.format===t.format)??a[0]}let r,n;if(H(t)){n=t.value;let a=e.filter(i=>i.identify?.(n));if(a.length>1){let i=a.filter(o=>o.test);i.length>0&&(a=i)}r=a.find(i=>i.format===t.format)??a.find(i=>!i.format)}else n=t,r=e.find(a=>a.nodeClass&&n instanceof a.nodeClass);if(!r){let a=n?.constructor?.name??typeof n;throw new Error(`Tag not resolved for ${a} value`)}return r}function Df(e,t,{anchors:r,doc:n}){if(!n.directives)return"";let a=[],i=(H(e)||B(e))&&e.anchor;i&&Yr(i)&&(r.add(i),a.push(`&${i}`));let o=e.tag?e.tag:t.default?null:t.tag;return o&&a.push(n.directives.tagString(o)),a.join(" ")}function qe(e,t,r,n){if(_(e))return e.toString(t,r,n);if(ue(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let a,i=j(e)?e:t.doc.createNode(e,{onTagObj:l=>a=l});a||(a=Pf(t.doc.schema.tags,i));let o=Df(i,a,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let s=typeof a.stringify=="function"?a.stringify(i,t,r,n):H(i)?lt(i,t,r,n):i.toString(t,r,n);return o?H(i)||s[0]==="{"||s[0]==="["?`${o} ${s}`:`${o}
${t.indent}${s}`:s}function bs({key:e,value:t},r,n,a){let{allNullValues:i,doc:o,indent:s,indentStep:l,options:{commentString:d,indentSeq:f,simpleKeys:h}}=r,c=j(e)&&e.comment||null;if(h){if(c)throw new Error("With simple keys, key nodes cannot have comments");if(B(e)||!j(e)&&typeof e=="object"){let S="With simple keys, collection cannot be used as a key value";throw new Error(S)}}let p=!h&&(!e||c&&t==null&&!r.inFlow||B(e)||(H(e)?e.type===P.BLOCK_FOLDED||e.type===P.BLOCK_LITERAL:typeof e=="object"));r=Object.assign({},r,{allNullValues:!1,implicitKey:!p&&(h||!i),indent:s+l});let g=!1,m=!1,u=qe(e,r,()=>g=!0,()=>m=!0);if(!p&&!r.inFlow&&u.length>1024){if(h)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");p=!0}if(r.inFlow){if(i||t==null)return g&&n&&n(),u===""?"?":p?`? ${u}`:u}else if(i&&!h||t==null&&p)return u=`? ${u}`,c&&!g?u+=Ae(u,r.indent,d(c)):m&&a&&a(),u;g&&(c=null),p?(c&&(u+=Ae(u,r.indent,d(c))),u=`? ${u}
${s}:`):(u=`${u}:`,c&&(u+=Ae(u,r.indent,d(c))));let x,v,T;j(t)?(x=!!t.spaceBefore,v=t.commentBefore,T=t.comment):(x=!1,v=null,T=null,t&&typeof t=="object"&&(t=o.createNode(t))),r.implicitKey=!1,!p&&!c&&H(t)&&(r.indentAtStart=u.length+1),m=!1,!f&&l.length>=2&&!r.inFlow&&!p&&be(t)&&!t.flow&&!t.tag&&!t.anchor&&(r.indent=r.indent.substring(2));let L=!1,b=qe(t,r,()=>L=!0,()=>m=!0),k=" ";if(c||x||v){if(k=x?`
`:"",v){let S=d(v);k+=`
${pe(S,r.indent)}`}b===""&&!r.inFlow?k===`
`&&(k=`

`):k+=`
${r.indent}`}else if(!p&&B(t)){let S=b[0],y=b.indexOf(`
`),w=y!==-1,$=r.inFlow??t.flow??t.items.length===0;if(w||!$){let z=!1;if(w&&(S==="&"||S==="!")){let N=b.indexOf(" ");S==="&"&&N!==-1&&N<y&&b[N+1]==="!"&&(N=b.indexOf(" ",N+1)),(N===-1||y<N)&&(z=!0)}z||(k=`
${r.indent}`)}}else(b===""||b[0]===`
`)&&(k="");return u+=k+b,r.inFlow?L&&n&&n():T&&!L?u+=Ae(u,r.indent,d(T)):m&&a&&a(),u}function xa(e,t){(e==="debug"||e==="warn")&&(typeof process<"u"&&process.emitWarning?process.emitWarning(t):console.warn(t))}var nn="<<",we={identify:e=>e===nn||typeof e=="symbol"&&e.description===nn,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new P(Symbol(nn)),{addToJSMap:ya}),stringify:()=>nn},xs=(e,t)=>(we.identify(t)||H(t)&&(!t.type||t.type===P.PLAIN)&&we.identify(t.value))&&e?.doc.schema.tags.some(r=>r.tag===we.tag&&r.default);function ya(e,t,r){if(r=e&&ue(r)?r.resolve(e.doc):r,be(r))for(let n of r.items)wa(e,t,n);else if(Array.isArray(r))for(let n of r)wa(e,t,n);else wa(e,t,r)}function wa(e,t,r){let n=e&&ue(r)?r.resolve(e.doc):r;if(!ve(n))throw new Error("Merge sources must be maps or map aliases");let a=n.toJSON(null,e,Map);for(let[i,o]of a)t instanceof Map?t.has(i)||t.set(i,o):t instanceof Set?t.add(i):Object.prototype.hasOwnProperty.call(t,i)||Object.defineProperty(t,i,{value:o,writable:!0,enumerable:!0,configurable:!0});return t}function an(e,t,{key:r,value:n}){if(j(r)&&r.addToJSMap)r.addToJSMap(e,t,n);else if(xs(e,r))ya(e,t,n);else{let a=J(r,"",e);if(t instanceof Map)t.set(a,J(n,a,e));else if(t instanceof Set)t.add(a);else{let i=If(r,a,e),o=J(n,i,e);i in t?Object.defineProperty(t,i,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[i]=o}}return t}function If(e,t,r){if(t===null)return"";if(typeof t!="object")return String(t);if(j(e)&&r?.doc){let n=rn(r.doc,{});n.anchors=new Set;for(let i of r.anchors.keys())n.anchors.add(i.anchor);n.inFlow=!0,n.inStringifyKey=!0;let a=e.toString(n);if(!r.mapKeyWarned){let i=JSON.stringify(a);i.length>40&&(i=i.substring(0,36)+'..."'),xa(r.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),r.mapKeyWarned=!0}return a}return JSON.stringify(t)}function Ct(e,t,r){let n=He(e,void 0,r),a=He(t,void 0,r);return new V(n,a)}var V=class e{constructor(t,r=null){Object.defineProperty(this,ne,{value:ha}),this.key=t,this.value=r}clone(t){let{key:r,value:n}=this;return j(r)&&(r=r.clone(t)),j(n)&&(n=n.clone(t)),new e(r,n)}toJSON(t,r){let n=r?.mapAsMap?new Map:{};return an(r,n,this)}toString(t,r,n){return t?.doc?bs(this,t,r,n):JSON.stringify(this)}};function sn(e,t,r){return(t.inFlow??e.flow?qf:Hf)(e,t,r)}function Hf({comment:e,items:t},r,{blockItemPrefix:n,flowChars:a,itemIndent:i,onChompKeep:o,onComment:s}){let{indent:l,options:{commentString:d}}=r,f=Object.assign({},r,{indent:i,type:null}),h=!1,c=[];for(let g=0;g<t.length;++g){let m=t[g],u=null;if(j(m))!h&&m.spaceBefore&&c.push(""),on(r,c,m.commentBefore,h),m.comment&&(u=m.comment);else if(_(m)){let v=j(m.key)?m.key:null;v&&(!h&&v.spaceBefore&&c.push(""),on(r,c,v.commentBefore,h))}h=!1;let x=qe(m,f,()=>u=null,()=>h=!0);u&&(x+=Ae(x,i,d(u))),h&&u&&(h=!1),c.push(n+x)}let p;if(c.length===0)p=a.start+a.end;else{p=c[0];for(let g=1;g<c.length;++g){let m=c[g];p+=m?`
${l}${m}`:`
`}}return e?(p+=`
`+pe(d(e),l),s&&s()):h&&o&&o(),p}function qf({items:e},t,{flowChars:r,itemIndent:n}){let{indent:a,indentStep:i,flowCollectionPadding:o,options:{commentString:s}}=t;n+=i;let l=Object.assign({},t,{indent:n,inFlow:!0,type:null}),d=!1,f=0,h=[];for(let g=0;g<e.length;++g){let m=e[g],u=null;if(j(m))m.spaceBefore&&h.push(""),on(t,h,m.commentBefore,!1),m.comment&&(u=m.comment);else if(_(m)){let v=j(m.key)?m.key:null;v&&(v.spaceBefore&&h.push(""),on(t,h,v.commentBefore,!1),v.comment&&(d=!0));let T=j(m.value)?m.value:null;T?(T.comment&&(u=T.comment),T.commentBefore&&(d=!0)):m.value==null&&v?.comment&&(u=v.comment)}u&&(d=!0);let x=qe(m,l,()=>u=null);g<e.length-1&&(x+=","),u&&(x+=Ae(x,n,s(u))),!d&&(h.length>f||x.includes(`
`))&&(d=!0),h.push(x),f=h.length}let{start:c,end:p}=r;if(h.length===0)return c+p;if(!d){let g=h.reduce((m,u)=>m+u.length+2,2);d=t.options.lineWidth>0&&g>t.options.lineWidth}if(d){let g=c;for(let m of h)g+=m?`
${i}${a}${m}`:`
`;return`${g}
${a}${p}`}else return`${c}${o}${h.join(" ")}${o}${p}`}function on({indent:e,options:{commentString:t}},r,n,a){if(n&&a&&(n=n.replace(/^\n+/,"")),n){let i=pe(t(n),e);r.push(i.trimStart())}}function Ue(e,t){let r=H(t)?t.value:t;for(let n of e)if(_(n)&&(n.key===t||n.key===r||H(n.key)&&n.key.value===r))return n}var Y=class extends Mt{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(ge,t),this.items=[]}static from(t,r,n){let{keepUndefined:a,replacer:i}=n,o=new this(t),s=(l,d)=>{if(typeof i=="function")d=i.call(r,l,d);else if(Array.isArray(i)&&!i.includes(l))return;(d!==void 0||a)&&o.items.push(Ct(l,d,n))};if(r instanceof Map)for(let[l,d]of r)s(l,d);else if(r&&typeof r=="object")for(let l of Object.keys(r))s(l,r[l]);return typeof t.sortMapEntries=="function"&&o.items.sort(t.sortMapEntries),o}add(t,r){let n;_(t)?n=t:!t||typeof t!="object"||!("key"in t)?n=new V(t,t?.value):n=new V(t.key,t.value);let a=Ue(this.items,n.key),i=this.schema?.sortMapEntries;if(a){if(!r)throw new Error(`Key ${n.key} already set`);H(a.value)&&Xr(n.value)?a.value.value=n.value:a.value=n.value}else if(i){let o=this.items.findIndex(s=>i(n,s)<0);o===-1?this.items.push(n):this.items.splice(o,0,n)}else this.items.push(n)}delete(t){let r=Ue(this.items,t);return r?this.items.splice(this.items.indexOf(r),1).length>0:!1}get(t,r){let a=Ue(this.items,t)?.value;return(!r&&H(a)?a.value:a)??void 0}has(t){return!!Ue(this.items,t)}set(t,r){this.add(new V(t,r),!0)}toJSON(t,r,n){let a=n?new n:r?.mapAsMap?new Map:{};r?.onCreate&&r.onCreate(a);for(let i of this.items)an(r,a,i);return a}toString(t,r,n){if(!t)return JSON.stringify(this);for(let a of this.items)if(!_(a))throw new Error(`Map items must all be pairs; found ${JSON.stringify(a)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),sn(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:n,onComment:r})}};var ye={collection:"map",default:!0,nodeClass:Y,tag:"tag:yaml.org,2002:map",resolve(e,t){return ve(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,r)=>Y.from(e,t,r)};var te=class extends Mt{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(De,t),this.items=[]}add(t){this.items.push(t)}delete(t){let r=ln(t);return typeof r!="number"?!1:this.items.splice(r,1).length>0}get(t,r){let n=ln(t);if(typeof n!="number")return;let a=this.items[n];return!r&&H(a)?a.value:a}has(t){let r=ln(t);return typeof r=="number"&&r<this.items.length}set(t,r){let n=ln(t);if(typeof n!="number")throw new Error(`Expected a valid index, not ${t}.`);let a=this.items[n];H(a)&&Xr(r)?a.value=r:this.items[n]=r}toJSON(t,r){let n=[];r?.onCreate&&r.onCreate(n);let a=0;for(let i of this.items)n.push(J(i,String(a++),r));return n}toString(t,r,n){return t?sn(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:n,onComment:r}):JSON.stringify(this)}static from(t,r,n){let{replacer:a}=n,i=new this(t);if(r&&Symbol.iterator in Object(r)){let o=0;for(let s of r){if(typeof a=="function"){let l=r instanceof Set?s:String(o++);s=a.call(r,l,s)}i.items.push(He(s,void 0,n))}}return i}};function ln(e){let t=H(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var ke={collection:"seq",default:!0,nodeClass:te,tag:"tag:yaml.org,2002:seq",resolve(e,t){return be(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,r)=>te.from(e,t,r)};var Ve={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,r,n){return t=Object.assign({actualString:!0},t),lt(e,t,r,n)}};var dt={identify:e=>e==null,createNode:()=>new P(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new P(null),stringify:({source:e},t)=>typeof e=="string"&&dt.test.test(e)?e:t.options.nullStr};var ir={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new P(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},r){if(e&&ir.test.test(e)){let n=e[0]==="t"||e[0]==="T";if(t===n)return e}return t?r.options.trueStr:r.options.falseStr}};function re({format:e,minFractionDigits:t,tag:r,value:n}){if(typeof n=="bigint")return String(n);let a=typeof n=="number"?n:Number(n);if(!isFinite(a))return isNaN(a)?".nan":a<0?"-.inf":".inf";let i=JSON.stringify(n);if(!e&&t&&(!r||r==="tag:yaml.org,2002:float")&&/^\d/.test(i)){let o=i.indexOf(".");o<0&&(o=i.length,i+=".");let s=t-(i.length-o-1);for(;s-- >0;)i+="0"}return i}var dn={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:re},cn={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():re(e)}},fn={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new P(parseFloat(e)),r=e.indexOf(".");return r!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-r-1),t},stringify:re};var pn=e=>typeof e=="bigint"||Number.isInteger(e),ka=(e,t,r,{intAsBigInt:n})=>n?BigInt(e):parseInt(e.substring(t),r);function ws(e,t,r){let{value:n}=e;return pn(n)&&n>=0?r+n.toString(t):re(e)}var hn={identify:e=>pn(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,r)=>ka(e,2,8,r),stringify:e=>ws(e,8,"0o")},mn={identify:pn,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,r)=>ka(e,0,10,r),stringify:re},gn={identify:e=>pn(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,r)=>ka(e,2,16,r),stringify:e=>ws(e,16,"0x")};var ys=[ye,ke,Ve,dt,ir,hn,mn,gn,dn,cn,fn];function ks(e){return typeof e=="bigint"||Number.isInteger(e)}var un=({value:e})=>JSON.stringify(e),Rf=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:un},{identify:e=>e==null,createNode:()=>new P(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:un},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:un},{identify:ks,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:r})=>r?BigInt(e):parseInt(e,10),stringify:({value:e})=>ks(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:un}],_f={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},Ss=[ye,ke].concat(Rf,_f);var or={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof Buffer=="function")return Buffer.from(e,"base64");if(typeof atob=="function"){let r=atob(e.replace(/[\n\r]/g,"")),n=new Uint8Array(r.length);for(let a=0;a<r.length;++a)n[a]=r.charCodeAt(a);return n}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:r},n,a,i){let o=r,s;if(typeof Buffer=="function")s=o instanceof Buffer?o.toString("base64"):Buffer.from(o.buffer).toString("base64");else if(typeof btoa=="function"){let l="";for(let d=0;d<o.length;++d)l+=String.fromCharCode(o[d]);s=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t||(t=P.BLOCK_LITERAL),t!==P.QUOTE_DOUBLE){let l=Math.max(n.options.lineWidth-n.indent.length,n.options.minContentWidth),d=Math.ceil(s.length/l),f=new Array(d);for(let h=0,c=0;h<d;++h,c+=l)f[h]=s.substr(c,l);s=f.join(t===P.BLOCK_LITERAL?`
`:" ")}return lt({comment:e,type:t,value:s},n,a,i)}};function Sa(e,t){if(be(e))for(let r=0;r<e.items.length;++r){let n=e.items[r];if(!_(n)){if(ve(n)){n.items.length>1&&t("Each pair must have its own sequence indicator");let a=n.items[0]||new V(new P(null));if(n.commentBefore&&(a.key.commentBefore=a.key.commentBefore?`${n.commentBefore}
${a.key.commentBefore}`:n.commentBefore),n.comment){let i=a.value??a.key;i.comment=i.comment?`${n.comment}
${i.comment}`:n.comment}n=a}e.items[r]=_(n)?n:new V(n)}}else t("Expected a sequence for this tag");return e}function Ea(e,t,r){let{replacer:n}=r,a=new te(e);a.tag="tag:yaml.org,2002:pairs";let i=0;if(t&&Symbol.iterator in Object(t))for(let o of t){typeof n=="function"&&(o=n.call(t,String(i++),o));let s,l;if(Array.isArray(o))if(o.length===2)s=o[0],l=o[1];else throw new TypeError(`Expected [key, value] tuple: ${o}`);else if(o&&o instanceof Object){let d=Object.keys(o);if(d.length===1)s=d[0],l=o[s];else throw new TypeError(`Expected tuple with one key, not ${d.length} keys`)}else s=o;a.items.push(Ct(s,l,r))}return a}var sr={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Sa,createNode:Ea};var At=class e extends te{constructor(){super(),this.add=Y.prototype.add.bind(this),this.delete=Y.prototype.delete.bind(this),this.get=Y.prototype.get.bind(this),this.has=Y.prototype.has.bind(this),this.set=Y.prototype.set.bind(this),this.tag=e.tag}toJSON(t,r){if(!r)return super.toJSON(t);let n=new Map;r?.onCreate&&r.onCreate(n);for(let a of this.items){let i,o;if(_(a)?(i=J(a.key,"",r),o=J(a.value,i,r)):i=J(a,"",r),n.has(i))throw new Error("Ordered maps must not include duplicate keys");n.set(i,o)}return n}static from(t,r,n){let a=Ea(t,r,n),i=new this;return i.items=a.items,i}};At.tag="tag:yaml.org,2002:omap";var lr={collection:"seq",identify:e=>e instanceof Map,nodeClass:At,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let r=Sa(e,t),n=[];for(let{key:a}of r.items)H(a)&&(n.includes(a.value)?t(`Ordered maps must not include duplicate keys: ${a.value}`):n.push(a.value));return Object.assign(new At,r)},createNode:(e,t,r)=>At.from(e,t,r)};function Es({value:e,source:t},r){return t&&(e?Ta:Ma).test.test(t)?t:e?r.options.trueStr:r.options.falseStr}var Ta={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new P(!0),stringify:Es},Ma={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new P(!1),stringify:Es};var Ts={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:re},Ms={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():re(e)}},Ls={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new P(parseFloat(e.replace(/_/g,""))),r=e.indexOf(".");if(r!==-1){let n=e.substring(r+1).replace(/_/g,"");n[n.length-1]==="0"&&(t.minFractionDigits=n.length)}return t},stringify:re};var dr=e=>typeof e=="bigint"||Number.isInteger(e);function vn(e,t,r,{intAsBigInt:n}){let a=e[0];if((a==="-"||a==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),n){switch(r){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let o=BigInt(e);return a==="-"?BigInt(-1)*o:o}let i=parseInt(e,r);return a==="-"?-1*i:i}function La(e,t,r){let{value:n}=e;if(dr(n)){let a=n.toString(t);return n<0?"-"+r+a.substr(1):r+a}return re(e)}var $s={identify:dr,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,r)=>vn(e,2,2,r),stringify:e=>La(e,2,"0b")},Cs={identify:dr,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,r)=>vn(e,1,8,r),stringify:e=>La(e,8,"0")},As={identify:dr,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,r)=>vn(e,0,10,r),stringify:re},Os={identify:dr,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,r)=>vn(e,2,16,r),stringify:e=>La(e,16,"0x")};var Ot=class e extends Y{constructor(t){super(t),this.tag=e.tag}add(t){let r;_(t)?r=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?r=new V(t.key,null):r=new V(t,null),Ue(this.items,r.key)||this.items.push(r)}get(t,r){let n=Ue(this.items,t);return!r&&_(n)?H(n.key)?n.key.value:n.key:n}set(t,r){if(typeof r!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof r}`);let n=Ue(this.items,t);n&&!r?this.items.splice(this.items.indexOf(n),1):!n&&r&&this.items.push(new V(t))}toJSON(t,r){return super.toJSON(t,r,Set)}toString(t,r,n){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),r,n);throw new Error("Set items must all have null values")}static from(t,r,n){let{replacer:a}=n,i=new this(t);if(r&&Symbol.iterator in Object(r))for(let o of r)typeof a=="function"&&(o=a.call(r,o,o)),i.items.push(Ct(o,null,n));return i}};Ot.tag="tag:yaml.org,2002:set";var cr={collection:"map",identify:e=>e instanceof Set,nodeClass:Ot,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,r)=>Ot.from(e,t,r),resolve(e,t){if(ve(e)){if(e.hasAllNullValues(!0))return Object.assign(new Ot,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function $a(e,t){let r=e[0],n=r==="-"||r==="+"?e.substring(1):e,a=o=>t?BigInt(o):Number(o),i=n.replace(/_/g,"").split(":").reduce((o,s)=>o*a(60)+a(s),a(0));return r==="-"?a(-1)*i:i}function zs(e){let{value:t}=e,r=o=>o;if(typeof t=="bigint")r=o=>BigInt(o);else if(isNaN(t)||!isFinite(t))return re(e);let n="";t<0&&(n="-",t*=r(-1));let a=r(60),i=[t%a];return t<60?i.unshift(0):(t=(t-i[0])/a,i.unshift(t%a),t>=60&&(t=(t-i[0])/a,i.unshift(t))),n+i.map(o=>String(o).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var bn={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:r})=>$a(e,r),stringify:zs},xn={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>$a(e,!1),stringify:zs},zt={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(zt.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,r,n,a,i,o,s]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,d=Date.UTC(r,n-1,a,i||0,o||0,s||0,l),f=t[8];if(f&&f!=="Z"){let h=$a(f,!1);Math.abs(h)<30&&(h*=60),d-=6e4*h}return new Date(d)},stringify:({value:e})=>e.toISOString().replace(/(T00:00:00)?\.000Z$/,"")};var Ca=[ye,ke,Ve,dt,Ta,Ma,$s,Cs,As,Os,Ts,Ms,Ls,or,we,lr,sr,cr,bn,xn,zt];var Ns=new Map([["core",ys],["failsafe",[ye,ke,Ve]],["json",Ss],["yaml11",Ca],["yaml-1.1",Ca]]),Ps={binary:or,bool:ir,float:fn,floatExp:cn,floatNaN:dn,floatTime:xn,int:mn,intHex:gn,intOct:hn,intTime:bn,map:ye,merge:we,null:dt,omap:lr,pairs:sr,seq:ke,set:cr,timestamp:zt},Ds={"tag:yaml.org,2002:binary":or,"tag:yaml.org,2002:merge":we,"tag:yaml.org,2002:omap":lr,"tag:yaml.org,2002:pairs":sr,"tag:yaml.org,2002:set":cr,"tag:yaml.org,2002:timestamp":zt};function wn(e,t,r){let n=Ns.get(t);if(n&&!e)return r&&!n.includes(we)?n.concat(we):n.slice();let a=n;if(!a)if(Array.isArray(e))a=[];else{let i=Array.from(Ns.keys()).filter(o=>o!=="yaml11").map(o=>JSON.stringify(o)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)a=a.concat(i);else typeof e=="function"&&(a=e(a.slice()));return r&&(a=a.concat(we)),a.reduce((i,o)=>{let s=typeof o=="string"?Ps[o]:o;if(!s){let l=JSON.stringify(o),d=Object.keys(Ps).map(f=>JSON.stringify(f)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${d}`)}return i.includes(s)||i.push(s),i},[])}var jf=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,fr=class e{constructor({compat:t,customTags:r,merge:n,resolveKnownTags:a,schema:i,sortMapEntries:o,toStringDefaults:s}){this.compat=Array.isArray(t)?wn(t,"compat"):t?wn(null,t):null,this.name=typeof i=="string"&&i||"core",this.knownTags=a?Ds:{},this.tags=wn(r,this.name,n),this.toStringOptions=s??null,Object.defineProperty(this,ge,{value:ye}),Object.defineProperty(this,ce,{value:Ve}),Object.defineProperty(this,De,{value:ke}),this.sortMapEntries=typeof o=="function"?o:o===!0?jf:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function Is(e,t){let r=[],n=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(r.push(l),n=!0):e.directives.docStart&&(n=!0)}n&&r.push("---");let a=rn(e,t),{commentString:i}=a.options;if(e.commentBefore){r.length!==1&&r.unshift("");let l=i(e.commentBefore);r.unshift(pe(l,""))}let o=!1,s=null;if(e.contents){if(j(e.contents)){if(e.contents.spaceBefore&&n&&r.push(""),e.contents.commentBefore){let f=i(e.contents.commentBefore);r.push(pe(f,""))}a.forceBlockIndent=!!e.comment,s=e.contents.comment}let l=s?void 0:()=>o=!0,d=qe(e.contents,a,()=>s=null,l);s&&(d+=Ae(d,"",i(s))),(d[0]==="|"||d[0]===">")&&r[r.length-1]==="---"?r[r.length-1]=`--- ${d}`:r.push(d)}else r.push(qe(e.contents,a));if(e.directives?.docEnd)if(e.comment){let l=i(e.comment);l.includes(`
`)?(r.push("..."),r.push(pe(l,""))):r.push(`... ${l}`)}else r.push("...");else{let l=e.comment;l&&o&&(l=l.replace(/^\n+/,"")),l&&((!o||s)&&r[r.length-1]!==""&&r.push(""),r.push(pe(i(l),"")))}return r.join(`
`)+`
`}var Ge=class e{constructor(t,r,n){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,ne,{value:Vr});let a=null;typeof r=="function"||Array.isArray(r)?a=r:n===void 0&&r&&(n=r,r=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},n);this.options=i;let{version:o}=i;n?._directives?(this.directives=n._directives.atDocument(),this.directives.yaml.explicit&&(o=this.directives.yaml.version)):this.directives=new Ce({version:o}),this.setSchema(o,n),this.contents=t===void 0?null:this.createNode(t,a,n)}clone(){let t=Object.create(e.prototype,{[ne]:{value:Vr}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=j(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){Nt(this.contents)&&this.contents.add(t)}addIn(t,r){Nt(this.contents)&&this.contents.addIn(t,r)}createAlias(t,r){if(!t.anchor){let n=ma(this);t.anchor=!r||n.has(r)?ga(r||"a",n):r}return new Ie(t.anchor)}createNode(t,r,n){let a;if(typeof r=="function")t=r.call({"":t},"",t),a=r;else if(Array.isArray(r)){let u=v=>typeof v=="number"||v instanceof String||v instanceof Number,x=r.filter(u).map(String);x.length>0&&(r=r.concat(x)),a=r}else n===void 0&&r&&(n=r,r=void 0);let{aliasDuplicateObjects:i,anchorPrefix:o,flow:s,keepUndefined:l,onTagObj:d,tag:f}=n??{},{onAnchor:h,setAnchors:c,sourceObjects:p}=gs(this,o||"a"),g={aliasDuplicateObjects:i??!0,keepUndefined:l??!1,onAnchor:h,onTagObj:d,replacer:a,schema:this.schema,sourceObjects:p},m=He(t,f,g);return s&&B(m)&&(m.flow=!0),c(),m}createPair(t,r,n={}){let a=this.createNode(t,null,n),i=this.createNode(r,null,n);return new V(a,i)}delete(t){return Nt(this.contents)?this.contents.delete(t):!1}deleteIn(t){return Lt(t)?this.contents==null?!1:(this.contents=null,!0):Nt(this.contents)?this.contents.deleteIn(t):!1}get(t,r){return B(this.contents)?this.contents.get(t,r):void 0}getIn(t,r){return Lt(t)?!r&&H(this.contents)?this.contents.value:this.contents:B(this.contents)?this.contents.getIn(t,r):void 0}has(t){return B(this.contents)?this.contents.has(t):!1}hasIn(t){return Lt(t)?this.contents!==void 0:B(this.contents)?this.contents.hasIn(t):!1}set(t,r){this.contents==null?this.contents=tr(this.schema,[t],r):Nt(this.contents)&&this.contents.set(t,r)}setIn(t,r){Lt(t)?this.contents=r:this.contents==null?this.contents=tr(this.schema,Array.from(t),r):Nt(this.contents)&&this.contents.setIn(t,r)}setSchema(t,r={}){typeof t=="number"&&(t=String(t));let n;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new Ce({version:"1.1"}),n={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new Ce({version:t}),n={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,n=null;break;default:{let a=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${a}`)}}if(r.schema instanceof Object)this.schema=r.schema;else if(n)this.schema=new fr(Object.assign(n,r));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:r,mapAsMap:n,maxAliasCount:a,onAnchor:i,reviver:o}={}){let s={anchors:new Map,doc:this,keep:!t,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof a=="number"?a:100},l=J(this.contents,r??"",s);if(typeof i=="function")for(let{count:d,res:f}of s.anchors.values())i(f,d);return typeof o=="function"?Be(o,{"":l},"",l):l}toJSON(t,r){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:r})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let r=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${r}`)}return Is(this,t)}};function Nt(e){if(B(e))return!0;throw new Error("Expected a YAML collection as document contents")}var pr=class extends Error{constructor(t,r,n,a){super(),this.name=t,this.code=n,this.message=a,this.pos=r}},Oe=class extends pr{constructor(t,r,n){super("YAMLParseError",t,r,n)}},hr=class extends pr{constructor(t,r,n){super("YAMLWarning",t,r,n)}},Aa=(e,t)=>r=>{if(r.pos[0]===-1)return;r.linePos=r.pos.map(s=>t.linePos(s));let{line:n,col:a}=r.linePos[0];r.message+=` at line ${n}, column ${a}`;let i=a-1,o=e.substring(t.lineStarts[n-1],t.lineStarts[n]).replace(/[\n\r]+$/,"");if(i>=60&&o.length>80){let s=Math.min(i-39,o.length-79);o="\u2026"+o.substring(s),i-=s-1}if(o.length>80&&(o=o.substring(0,79)+"\u2026"),n>1&&/^ *$/.test(o.substring(0,i))){let s=e.substring(t.lineStarts[n-2],t.lineStarts[n-1]);s.length>80&&(s=s.substring(0,79)+`\u2026
`),o=s+o}if(/[^ ]/.test(o)){let s=1,l=r.linePos[1];l&&l.line===n&&l.col>a&&(s=Math.max(1,Math.min(l.col-a,80-i)));let d=" ".repeat(i)+"^".repeat(s);r.message+=`:

${o}
${d}
`}};function ze(e,{flow:t,indicator:r,next:n,offset:a,onError:i,parentIndent:o,startOnNewline:s}){let l=!1,d=s,f=s,h="",c="",p=!1,g=!1,m=null,u=null,x=null,v=null,T=null,L=null,b=null;for(let y of e)switch(g&&(y.type!=="space"&&y.type!=="newline"&&y.type!=="comma"&&i(y.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g=!1),m&&(d&&y.type!=="comment"&&y.type!=="newline"&&i(m,"TAB_AS_INDENT","Tabs are not allowed as indentation"),m=null),y.type){case"space":!t&&(r!=="doc-start"||n?.type!=="flow-collection")&&y.source.includes("	")&&(m=y),f=!0;break;case"comment":{f||i(y,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let w=y.source.substring(1)||" ";h?h+=c+w:h=w,c="",d=!1;break}case"newline":d?h?h+=y.source:l=!0:c+=y.source,d=!0,p=!0,(u||x)&&(v=y),f=!0;break;case"anchor":u&&i(y,"MULTIPLE_ANCHORS","A node can have at most one anchor"),y.source.endsWith(":")&&i(y.offset+y.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),u=y,b===null&&(b=y.offset),d=!1,f=!1,g=!0;break;case"tag":{x&&i(y,"MULTIPLE_TAGS","A node can have at most one tag"),x=y,b===null&&(b=y.offset),d=!1,f=!1,g=!0;break}case r:(u||x)&&i(y,"BAD_PROP_ORDER",`Anchors and tags must be after the ${y.source} indicator`),L&&i(y,"UNEXPECTED_TOKEN",`Unexpected ${y.source} in ${t??"collection"}`),L=y,d=r==="seq-item-ind"||r==="explicit-key-ind",f=!1;break;case"comma":if(t){T&&i(y,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),T=y,d=!1,f=!1;break}default:i(y,"UNEXPECTED_TOKEN",`Unexpected ${y.type} token`),d=!1,f=!1}let k=e[e.length-1],S=k?k.offset+k.source.length:a;return g&&n&&n.type!=="space"&&n.type!=="newline"&&n.type!=="comma"&&(n.type!=="scalar"||n.source!=="")&&i(n.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),m&&(d&&m.indent<=o||n?.type==="block-map"||n?.type==="block-seq")&&i(m,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:T,found:L,spaceBefore:l,comment:h,hasNewline:p,anchor:u,tag:x,newlineAfterProp:v,end:S,start:b??S}}function Ye(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let r of t.start)if(r.type==="newline")return!0;if(t.sep){for(let r of t.sep)if(r.type==="newline")return!0}if(Ye(t.key)||Ye(t.value))return!0}return!1;default:return!0}}function mr(e,t,r){if(t?.type==="flow-collection"){let n=t.end[0];n.indent===e&&(n.source==="]"||n.source==="}")&&Ye(t)&&r(n,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function yn(e,t,r){let{uniqueKeys:n}=e.options;if(n===!1)return!1;let a=typeof n=="function"?n:(i,o)=>i===o||H(i)&&H(o)&&i.value===o.value;return t.some(i=>a(i.key,r))}var Hs="All mapping items must start at the same column";function qs({composeNode:e,composeEmptyNode:t},r,n,a,i){let o=i?.nodeClass??Y,s=new o(r.schema);r.atRoot&&(r.atRoot=!1);let l=n.offset,d=null;for(let f of n.items){let{start:h,key:c,sep:p,value:g}=f,m=ze(h,{indicator:"explicit-key-ind",next:c??p?.[0],offset:l,onError:a,parentIndent:n.indent,startOnNewline:!0}),u=!m.found;if(u){if(c&&(c.type==="block-seq"?a(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in c&&c.indent!==n.indent&&a(l,"BAD_INDENT",Hs)),!m.anchor&&!m.tag&&!p){d=m.end,m.comment&&(s.comment?s.comment+=`
`+m.comment:s.comment=m.comment);continue}(m.newlineAfterProp||Ye(c))&&a(c??h[h.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else m.found?.indent!==n.indent&&a(l,"BAD_INDENT",Hs);r.atKey=!0;let x=m.end,v=c?e(r,c,m,a):t(r,x,h,null,m,a);r.schema.compat&&mr(n.indent,c,a),r.atKey=!1,yn(r,s.items,v)&&a(x,"DUPLICATE_KEY","Map keys must be unique");let T=ze(p??[],{indicator:"map-value-ind",next:g,offset:v.range[2],onError:a,parentIndent:n.indent,startOnNewline:!c||c.type==="block-scalar"});if(l=T.end,T.found){u&&(g?.type==="block-map"&&!T.hasNewline&&a(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),r.options.strict&&m.start<T.found.offset-1024&&a(v.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let L=g?e(r,g,T,a):t(r,l,p,null,T,a);r.schema.compat&&mr(n.indent,g,a),l=L.range[2];let b=new V(v,L);r.options.keepSourceTokens&&(b.srcToken=f),s.items.push(b)}else{u&&a(v.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),T.comment&&(v.comment?v.comment+=`
`+T.comment:v.comment=T.comment);let L=new V(v);r.options.keepSourceTokens&&(L.srcToken=f),s.items.push(L)}}return d&&d<l&&a(d,"IMPOSSIBLE","Map comment with trailing content"),s.range=[n.offset,l,d??l],s}function Rs({composeNode:e,composeEmptyNode:t},r,n,a,i){let o=i?.nodeClass??te,s=new o(r.schema);r.atRoot&&(r.atRoot=!1),r.atKey&&(r.atKey=!1);let l=n.offset,d=null;for(let{start:f,value:h}of n.items){let c=ze(f,{indicator:"seq-item-ind",next:h,offset:l,onError:a,parentIndent:n.indent,startOnNewline:!0});if(!c.found)if(c.anchor||c.tag||h)h&&h.type==="block-seq"?a(c.end,"BAD_INDENT","All sequence items must start at the same column"):a(l,"MISSING_CHAR","Sequence item without - indicator");else{d=c.end,c.comment&&(s.comment=c.comment);continue}let p=h?e(r,h,c,a):t(r,c.end,f,null,c,a);r.schema.compat&&mr(n.indent,h,a),l=p.range[2],s.items.push(p)}return s.range=[n.offset,l,d??l],s}function Ne(e,t,r,n){let a="";if(e){let i=!1,o="";for(let s of e){let{source:l,type:d}=s;switch(d){case"space":i=!0;break;case"comment":{r&&!i&&n(s,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let f=l.substring(1)||" ";a?a+=o+f:a=f,o="";break}case"newline":a&&(o+=l),i=!0;break;default:n(s,"UNEXPECTED_TOKEN",`Unexpected ${d} at node end`)}t+=l.length}}return{comment:a,offset:t}}var Oa="Block collections are not allowed within flow collections",za=e=>e&&(e.type==="block-map"||e.type==="block-seq");function _s({composeNode:e,composeEmptyNode:t},r,n,a,i){let o=n.start.source==="{",s=o?"flow map":"flow sequence",l=i?.nodeClass??(o?Y:te),d=new l(r.schema);d.flow=!0;let f=r.atRoot;f&&(r.atRoot=!1),r.atKey&&(r.atKey=!1);let h=n.offset+n.start.source.length;for(let u=0;u<n.items.length;++u){let x=n.items[u],{start:v,key:T,sep:L,value:b}=x,k=ze(v,{flow:s,indicator:"explicit-key-ind",next:T??L?.[0],offset:h,onError:a,parentIndent:n.indent,startOnNewline:!1});if(!k.found){if(!k.anchor&&!k.tag&&!L&&!b){u===0&&k.comma?a(k.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${s}`):u<n.items.length-1&&a(k.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${s}`),k.comment&&(d.comment?d.comment+=`
`+k.comment:d.comment=k.comment),h=k.end;continue}!o&&r.options.strict&&Ye(T)&&a(T,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(u===0)k.comma&&a(k.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${s}`);else if(k.comma||a(k.start,"MISSING_CHAR",`Missing , between ${s} items`),k.comment){let S="";e:for(let y of v)switch(y.type){case"comma":case"space":break;case"comment":S=y.source.substring(1);break e;default:break e}if(S){let y=d.items[d.items.length-1];_(y)&&(y=y.value??y.key),y.comment?y.comment+=`
`+S:y.comment=S,k.comment=k.comment.substring(S.length+1)}}if(!o&&!L&&!k.found){let S=b?e(r,b,k,a):t(r,k.end,L,null,k,a);d.items.push(S),h=S.range[2],za(b)&&a(S.range,"BLOCK_IN_FLOW",Oa)}else{r.atKey=!0;let S=k.end,y=T?e(r,T,k,a):t(r,S,v,null,k,a);za(T)&&a(y.range,"BLOCK_IN_FLOW",Oa),r.atKey=!1;let w=ze(L??[],{flow:s,indicator:"map-value-ind",next:b,offset:y.range[2],onError:a,parentIndent:n.indent,startOnNewline:!1});if(w.found){if(!o&&!k.found&&r.options.strict){if(L)for(let N of L){if(N===w.found)break;if(N.type==="newline"){a(N,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}k.start<w.found.offset-1024&&a(w.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else b&&("source"in b&&b.source&&b.source[0]===":"?a(b,"MISSING_CHAR",`Missing space after : in ${s}`):a(w.start,"MISSING_CHAR",`Missing , or : between ${s} items`));let $=b?e(r,b,w,a):w.found?t(r,w.end,L,null,w,a):null;$?za(b)&&a($.range,"BLOCK_IN_FLOW",Oa):w.comment&&(y.comment?y.comment+=`
`+w.comment:y.comment=w.comment);let z=new V(y,$);if(r.options.keepSourceTokens&&(z.srcToken=x),o){let N=d;yn(r,N.items,y)&&a(S,"DUPLICATE_KEY","Map keys must be unique"),N.items.push(z)}else{let N=new Y(r.schema);N.flow=!0,N.items.push(z);let K=($??y).range;N.range=[y.range[0],K[1],K[2]],d.items.push(N)}h=$?$.range[2]:w.end}}let c=o?"}":"]",[p,...g]=n.end,m=h;if(p&&p.source===c)m=p.offset+p.source.length;else{let u=s[0].toUpperCase()+s.substring(1),x=f?`${u} must end with a ${c}`:`${u} in block collection must be sufficiently indented and end with a ${c}`;a(h,f?"MISSING_CHAR":"BAD_INDENT",x),p&&p.source.length!==1&&g.unshift(p)}if(g.length>0){let u=Ne(g,m,r.options.strict,a);u.comment&&(d.comment?d.comment+=`
`+u.comment:d.comment=u.comment),d.range=[n.offset,m,u.offset]}else d.range=[n.offset,m,m];return d}function Na(e,t,r,n,a,i){let o=r.type==="block-map"?qs(e,t,r,n,i):r.type==="block-seq"?Rs(e,t,r,n,i):_s(e,t,r,n,i),s=o.constructor;return a==="!"||a===s.tagName?(o.tag=s.tagName,o):(a&&(o.tag=a),o)}function js(e,t,r,n,a){let i=n.tag,o=i?t.directives.tagName(i.source,c=>a(i,"TAG_RESOLVE_FAILED",c)):null;if(r.type==="block-seq"){let{anchor:c,newlineAfterProp:p}=n,g=c&&i?c.offset>i.offset?c:i:c??i;g&&(!p||p.offset<g.offset)&&a(g,"MISSING_CHAR","Missing newline after block sequence props")}let s=r.type==="block-map"?"map":r.type==="block-seq"?"seq":r.start.source==="{"?"map":"seq";if(!i||!o||o==="!"||o===Y.tagName&&s==="map"||o===te.tagName&&s==="seq")return Na(e,t,r,a,o);let l=t.schema.tags.find(c=>c.tag===o&&c.collection===s);if(!l){let c=t.schema.knownTags[o];if(c&&c.collection===s)t.schema.tags.push(Object.assign({},c,{default:!1})),l=c;else return c?.collection?a(i,"BAD_COLLECTION_TYPE",`${c.tag} used for ${s} collection, but expects ${c.collection}`,!0):a(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${o}`,!0),Na(e,t,r,a,o)}let d=Na(e,t,r,a,o,l),f=l.resolve?.(d,c=>a(i,"TAG_RESOLVE_FAILED",c),t.options)??d,h=j(f)?f:new P(f);return h.range=d.range,h.tag=o,l?.format&&(h.format=l.format),h}function Pa(e,t,r){let n=t.offset,a=Ff(t,e.options.strict,r);if(!a)return{value:"",type:null,comment:"",range:[n,n,n]};let i=a.mode===">"?P.BLOCK_FOLDED:P.BLOCK_LITERAL,o=t.source?Kf(t.source):[],s=o.length;for(let m=o.length-1;m>=0;--m){let u=o[m][1];if(u===""||u==="\r")s=m;else break}if(s===0){let m=a.chomp==="+"&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):"",u=n+a.length;return t.source&&(u+=t.source.length),{value:m,type:i,comment:a.comment,range:[n,u,u]}}let l=t.indent+a.indent,d=t.offset+a.length,f=0;for(let m=0;m<s;++m){let[u,x]=o[m];if(x===""||x==="\r")a.indent===0&&u.length>l&&(l=u.length);else{u.length<l&&r(d+u.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),a.indent===0&&(l=u.length),f=m,l===0&&!e.atRoot&&r(d,"BAD_INDENT","Block scalar values in collections must be indented");break}d+=u.length+x.length+1}for(let m=o.length-1;m>=s;--m)o[m][0].length>l&&(s=m+1);let h="",c="",p=!1;for(let m=0;m<f;++m)h+=o[m][0].slice(l)+`
`;for(let m=f;m<s;++m){let[u,x]=o[m];d+=u.length+x.length+1;let v=x[x.length-1]==="\r";if(v&&(x=x.slice(0,-1)),x&&u.length<l){let L=`Block scalar lines must not be less indented than their ${a.indent?"explicit indentation indicator":"first line"}`;r(d-x.length-(v?2:1),"BAD_INDENT",L),u=""}i===P.BLOCK_LITERAL?(h+=c+u.slice(l)+x,c=`
`):u.length>l||x[0]==="	"?(c===" "?c=`
`:!p&&c===`
`&&(c=`

`),h+=c+u.slice(l)+x,c=`
`,p=!0):x===""?c===`
`?h+=`
`:c=`
`:(h+=c+x,c=" ",p=!1)}switch(a.chomp){case"-":break;case"+":for(let m=s;m<o.length;++m)h+=`
`+o[m][0].slice(l);h[h.length-1]!==`
`&&(h+=`
`);break;default:h+=`
`}let g=n+a.length+t.source.length;return{value:h,type:i,comment:a.comment,range:[n,g,g]}}function Ff({offset:e,props:t},r,n){if(t[0].type!=="block-scalar-header")return n(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:a}=t[0],i=a[0],o=0,s="",l=-1;for(let c=1;c<a.length;++c){let p=a[c];if(!s&&(p==="-"||p==="+"))s=p;else{let g=Number(p);!o&&g?o=g:l===-1&&(l=e+c)}}l!==-1&&n(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${a}`);let d=!1,f="",h=a.length;for(let c=1;c<t.length;++c){let p=t[c];switch(p.type){case"space":d=!0;case"newline":h+=p.source.length;break;case"comment":r&&!d&&n(p,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),h+=p.source.length,f=p.source.substring(1);break;case"error":n(p,"UNEXPECTED_TOKEN",p.message),h+=p.source.length;break;default:{let g=`Unexpected token in block scalar header: ${p.type}`;n(p,"UNEXPECTED_TOKEN",g);let m=p.source;m&&typeof m=="string"&&(h+=m.length)}}}return{mode:i,indent:o,chomp:s,comment:f,length:h}}function Kf(e){let t=e.split(/\n( *)/),r=t[0],n=r.match(/^( *)/),i=[n?.[1]?[n[1],r.slice(n[1].length)]:["",r]];for(let o=1;o<t.length;o+=2)i.push([t[o],t[o+1]]);return i}function Da(e,t,r){let{offset:n,type:a,source:i,end:o}=e,s,l,d=(c,p,g)=>r(n+c,p,g);switch(a){case"scalar":s=P.PLAIN,l=Bf(i,d);break;case"single-quoted-scalar":s=P.QUOTE_SINGLE,l=Wf(i,d);break;case"double-quoted-scalar":s=P.QUOTE_DOUBLE,l=Uf(i,d);break;default:return r(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${a}`),{value:"",type:null,comment:"",range:[n,n+i.length,n+i.length]}}let f=n+i.length,h=Ne(o,f,t,r);return{value:l,type:s,comment:h.comment,range:[n,f,h.offset]}}function Bf(e,t){let r="";switch(e[0]){case"	":r="a tab character";break;case",":r="flow indicator character ,";break;case"%":r="directive indicator character %";break;case"|":case">":{r=`block scalar indicator ${e[0]}`;break}case"@":case"`":{r=`reserved character ${e[0]}`;break}}return r&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${r}`),Fs(e)}function Wf(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),Fs(e.slice(1,-1)).replace(/''/g,"'")}function Fs(e){let t,r;try{t=new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`,"sy"),r=new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`,"sy")}catch{t=/(.*?)[ \t]*\r?\n/sy,r=/[ \t]*(.*?)[ \t]*\r?\n/sy}let n=t.exec(e);if(!n)return e;let a=n[1],i=" ",o=t.lastIndex;for(r.lastIndex=o;n=r.exec(e);)n[1]===""?i===`
`?a+=i:i=`
`:(a+=i+n[1],i=" "),o=r.lastIndex;let s=/[ \t]*(.*)/sy;return s.lastIndex=o,n=s.exec(e),a+i+(n?.[1]??"")}function Uf(e,t){let r="";for(let n=1;n<e.length-1;++n){let a=e[n];if(!(a==="\r"&&e[n+1]===`
`))if(a===`
`){let{fold:i,offset:o}=Vf(e,n);r+=i,n=o}else if(a==="\\"){let i=e[++n],o=Gf[i];if(o)r+=o;else if(i===`
`)for(i=e[n+1];i===" "||i==="	";)i=e[++n+1];else if(i==="\r"&&e[n+1]===`
`)for(i=e[++n+1];i===" "||i==="	";)i=e[++n+1];else if(i==="x"||i==="u"||i==="U"){let s={x:2,u:4,U:8}[i];r+=Yf(e,n+1,s,t),n+=s}else{let s=e.substr(n-1,2);t(n-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${s}`),r+=s}}else if(a===" "||a==="	"){let i=n,o=e[n+1];for(;o===" "||o==="	";)o=e[++n+1];o!==`
`&&!(o==="\r"&&e[n+2]===`
`)&&(r+=n>i?e.slice(i,n+1):a)}else r+=a}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),r}function Vf(e,t){let r="",n=e[t+1];for(;(n===" "||n==="	"||n===`
`||n==="\r")&&!(n==="\r"&&e[t+2]!==`
`);)n===`
`&&(r+=`
`),t+=1,n=e[t+1];return r||(r=" "),{fold:r,offset:t}}var Gf={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Yf(e,t,r,n){let a=e.substr(t,r),o=a.length===r&&/^[0-9a-fA-F]+$/.test(a)?parseInt(a,16):NaN;if(isNaN(o)){let s=e.substr(t-2,r+2);return n(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${s}`),s}return String.fromCodePoint(o)}function Ia(e,t,r,n){let{value:a,type:i,comment:o,range:s}=t.type==="block-scalar"?Pa(e,t,n):Da(t,e.options.strict,n),l=r?e.directives.tagName(r.source,h=>n(r,"TAG_RESOLVE_FAILED",h)):null,d;e.options.stringKeys&&e.atKey?d=e.schema[ce]:l?d=Jf(e.schema,a,l,r,n):t.type==="scalar"?d=Xf(e,a,t,n):d=e.schema[ce];let f;try{let h=d.resolve(a,c=>n(r??t,"TAG_RESOLVE_FAILED",c),e.options);f=H(h)?h:new P(h)}catch(h){let c=h instanceof Error?h.message:String(h);n(r??t,"TAG_RESOLVE_FAILED",c),f=new P(a)}return f.range=s,f.source=a,i&&(f.type=i),l&&(f.tag=l),d.format&&(f.format=d.format),o&&(f.comment=o),f}function Jf(e,t,r,n,a){if(r==="!")return e[ce];let i=[];for(let s of e.tags)if(!s.collection&&s.tag===r)if(s.default&&s.test)i.push(s);else return s;for(let s of i)if(s.test?.test(t))return s;let o=e.knownTags[r];return o&&!o.collection?(e.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(a(n,"TAG_RESOLVE_FAILED",`Unresolved tag: ${r}`,r!=="tag:yaml.org,2002:str"),e[ce])}function Xf({atKey:e,directives:t,schema:r},n,a,i){let o=r.tags.find(s=>(s.default===!0||e&&s.default==="key")&&s.test?.test(n))||r[ce];if(r.compat){let s=r.compat.find(l=>l.default&&l.test?.test(n))??r[ce];if(o.tag!==s.tag){let l=t.tagString(o.tag),d=t.tagString(s.tag),f=`Value may be parsed as either ${l} or ${d}`;i(a,"TAG_RESOLVE_FAILED",f,!0)}}return o}function Ks(e,t,r){if(t){r===null&&(r=t.length);for(let n=r-1;n>=0;--n){let a=t[n];switch(a.type){case"space":case"comment":case"newline":e-=a.source.length;continue}for(a=t[++n];a?.type==="space";)e+=a.source.length,a=t[++n];break}}return e}var Qf={composeNode:Ha,composeEmptyNode:kn};function Ha(e,t,r,n){let a=e.atKey,{spaceBefore:i,comment:o,anchor:s,tag:l}=r,d,f=!0;switch(t.type){case"alias":d=Zf(e,t,n),(s||l)&&n(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":d=Ia(e,t,l,n),s&&(d.anchor=s.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":d=js(Qf,e,t,r,n),s&&(d.anchor=s.source.substring(1));break;default:{let h=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;n(t,"UNEXPECTED_TOKEN",h),d=kn(e,t.offset,void 0,null,r,n),f=!1}}return s&&d.anchor===""&&n(s,"BAD_ALIAS","Anchor cannot be an empty string"),a&&e.options.stringKeys&&(!H(d)||typeof d.value!="string"||d.tag&&d.tag!=="tag:yaml.org,2002:str")&&n(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(d.spaceBefore=!0),o&&(t.type==="scalar"&&t.source===""?d.comment=o:d.commentBefore=o),e.options.keepSourceTokens&&f&&(d.srcToken=t),d}function kn(e,t,r,n,{spaceBefore:a,comment:i,anchor:o,tag:s,end:l},d){let f={type:"scalar",offset:Ks(t,r,n),indent:-1,source:""},h=Ia(e,f,s,d);return o&&(h.anchor=o.source.substring(1),h.anchor===""&&d(o,"BAD_ALIAS","Anchor cannot be an empty string")),a&&(h.spaceBefore=!0),i&&(h.comment=i,h.range[2]=l),h}function Zf({options:e},{offset:t,source:r,end:n},a){let i=new Ie(r.substring(1));i.source===""&&a(t,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&a(t+r.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let o=t+r.length,s=Ne(n,o,e.strict,a);return i.range=[t,o,s.offset],s.comment&&(i.comment=s.comment),i}function Bs(e,t,{offset:r,start:n,value:a,end:i},o){let s=Object.assign({_directives:t},e),l=new Ge(void 0,s),d={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},f=ze(n,{indicator:"doc-start",next:a??i?.[0],offset:r,onError:o,parentIndent:0,startOnNewline:!0});f.found&&(l.directives.docStart=!0,a&&(a.type==="block-map"||a.type==="block-seq")&&!f.hasNewline&&o(f.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=a?Ha(d,a,f,o):kn(d,f.end,n,null,f,o);let h=l.contents.range[2],c=Ne(i,h,!1,o);return c.comment&&(l.comment=c.comment),l.range=[r,h,c.offset],l}function gr(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:r}=e;return[t,t+(typeof r=="string"?r.length:1)]}function Ws(e){let t="",r=!1,n=!1;for(let a=0;a<e.length;++a){let i=e[a];switch(i[0]){case"#":t+=(t===""?"":n?`

`:`
`)+(i.substring(1)||" "),r=!0,n=!1;break;case"%":e[a+1]?.[0]!=="#"&&(a+=1),r=!1;break;default:r||(n=!0),r=!1}}return{comment:t,afterEmptyLine:n}}var ur=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(r,n,a,i)=>{let o=gr(r);i?this.warnings.push(new hr(o,n,a)):this.errors.push(new Oe(o,n,a))},this.directives=new Ce({version:t.version||"1.2"}),this.options=t}decorate(t,r){let{comment:n,afterEmptyLine:a}=Ws(this.prelude);if(n){let i=t.contents;if(r)t.comment=t.comment?`${t.comment}
${n}`:n;else if(a||t.directives.docStart||!i)t.commentBefore=n;else if(B(i)&&!i.flow&&i.items.length>0){let o=i.items[0];_(o)&&(o=o.key);let s=o.commentBefore;o.commentBefore=s?`${n}
${s}`:n}else{let o=i.commentBefore;i.commentBefore=o?`${n}
${o}`:n}}r?(Array.prototype.push.apply(t.errors,this.errors),Array.prototype.push.apply(t.warnings,this.warnings)):(t.errors=this.errors,t.warnings=this.warnings),this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Ws(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,r=!1,n=-1){for(let a of t)yield*this.next(a);yield*this.end(r,n)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(r,n,a)=>{let i=gr(t);i[0]+=r,this.onError(i,"BAD_DIRECTIVE",n,a)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let r=Bs(this.options,this.directives,t,this.onError);this.atDirectives&&!r.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(r,!1),this.doc&&(yield this.doc),this.doc=r,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let r=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,n=new Oe(gr(t),"UNEXPECTED_TOKEN",r);this.atDirectives||!this.doc?this.errors.push(n):this.doc.errors.push(n);break}case"doc-end":{if(!this.doc){let n="Unexpected doc-end without preceding document";this.errors.push(new Oe(gr(t),"UNEXPECTED_TOKEN",n));break}this.doc.directives.docEnd=!0;let r=Ne(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),r.comment){let n=this.doc.comment;this.doc.comment=n?`${n}
${r.comment}`:r.comment}this.doc.range[2]=r.offset;break}default:this.errors.push(new Oe(gr(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,r=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let n=Object.assign({_directives:this.directives},this.options),a=new Ge(void 0,n);this.atDirectives&&this.onError(r,"MISSING_CHAR","Missing directives-end indicator line"),a.range=[0,r,r],this.decorate(a,!1),yield a}}};var qa=Symbol("break visit"),ep=Symbol("skip children"),Us=Symbol("remove item");function ct(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),Vs(Object.freeze([]),e,t)}ct.BREAK=qa;ct.SKIP=ep;ct.REMOVE=Us;ct.itemAtPath=(e,t)=>{let r=e;for(let[n,a]of t){let i=r?.[n];if(i&&"items"in i)r=i.items[a];else return}return r};ct.parentCollection=(e,t)=>{let r=ct.itemAtPath(e,t.slice(0,-1)),n=t[t.length-1][0],a=r?.[n];if(a&&"items"in a)return a;throw new Error("Parent collection not found")};function Vs(e,t,r){let n=r(t,e);if(typeof n=="symbol")return n;for(let a of["key","value"]){let i=t[a];if(i&&"items"in i){for(let o=0;o<i.items.length;++o){let s=Vs(Object.freeze(e.concat([[a,o]])),i.items[o],r);if(typeof s=="number")o=s-1;else{if(s===qa)return qa;s===Us&&(i.items.splice(o,1),o-=1)}}typeof n=="function"&&a==="key"&&(n=n(t,e))}}return typeof n=="function"?n(t,e):n}var Ra="\uFEFF",_a="",ja="",Sn="";function Gs(e){switch(e){case Ra:return"byte-order-mark";case _a:return"doc-mode";case ja:return"flow-error-end";case Sn:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function Se(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var Ys=new Set("0123456789ABCDEFabcdef"),rp=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),En=new Set(",[]{}"),np=new Set(` ,[]{}
\r	`),Fa=e=>!e||np.has(e),vr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,r=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!r;let n=this.next??"stream";for(;n&&(r||this.hasChars(1));)n=yield*this.parseNext(n)}atLineEnd(){let t=this.pos,r=this.buffer[t];for(;r===" "||r==="	";)r=this.buffer[++t];return!r||r==="#"||r===`
`?!0:r==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let r=this.buffer[t];if(this.indentNext>0){let n=0;for(;r===" ";)r=this.buffer[++n+t];if(r==="\r"){let a=this.buffer[n+t+1];if(a===`
`||!a&&!this.atEnd)return t+n+1}return r===`
`||n>=this.indentNext||!r&&!this.atEnd?t+n:-1}if(r==="-"||r==="."){let n=this.buffer.substr(t,3);if((n==="---"||n==="...")&&Se(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===Ra&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let r=t.length,n=t.indexOf("#");for(;n!==-1;){let i=t[n-1];if(i===" "||i==="	"){r=n-1;break}else n=t.indexOf("#",n+1)}for(;;){let i=t[r-1];if(i===" "||i==="	")r-=1;else break}let a=(yield*this.pushCount(r))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-a),this.pushNewline(),"stream"}if(this.atLineEnd()){let r=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-r),yield*this.pushNewline(),"stream"}return yield _a,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let r=this.peek(3);if((r==="---"||r==="...")&&Se(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,r==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!Se(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,r]=this.peek(2);if(!r&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&Se(r)){let n=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=n,yield*this.parseBlockStart()}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let r=yield*this.pushIndicators();switch(t[r]){case"#":yield*this.pushCount(t.length-r);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Fa),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return r+=yield*this.parseBlockScalarHeader(),r+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-r),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,r,n=-1;do t=yield*this.pushNewline(),t>0?(r=yield*this.pushSpaces(!1),this.indentValue=n=r):r=0,r+=yield*this.pushSpaces(!0);while(t+r>0);let a=this.getLine();if(a===null)return this.setNext("flow");if((n!==-1&&n<this.indentNext&&a[0]!=="#"||n===0&&(a.startsWith("---")||a.startsWith("..."))&&Se(a[3]))&&!(n===this.indentNext-1&&this.flowLevel===1&&(a[0]==="]"||a[0]==="}")))return this.flowLevel=0,yield ja,yield*this.parseLineStart();let i=0;for(;a[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),a[i]){case void 0:return"flow";case"#":return yield*this.pushCount(a.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Fa),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let o=this.charAt(1);if(this.flowKey||Se(o)||o===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),r=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;r!==-1&&this.buffer[r+1]==="'";)r=this.buffer.indexOf("'",r+2);else for(;r!==-1;){let i=0;for(;this.buffer[r-1-i]==="\\";)i+=1;if(i%2===0)break;r=this.buffer.indexOf('"',r+1)}let n=this.buffer.substring(0,r),a=n.indexOf(`
`,this.pos);if(a!==-1){for(;a!==-1;){let i=this.continueScalar(a+1);if(i===-1)break;a=n.indexOf(`
`,i)}a!==-1&&(r=a-(n[a-1]==="\r"?2:1))}if(r===-1){if(!this.atEnd)return this.setNext("quoted-scalar");r=this.buffer.length}return yield*this.pushToIndex(r+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let r=this.buffer[++t];if(r==="+")this.blockScalarKeep=!0;else if(r>"0"&&r<="9")this.blockScalarIndent=Number(r)-1;else if(r!=="-")break}return yield*this.pushUntil(r=>Se(r)||r==="#")}*parseBlockScalar(){let t=this.pos-1,r=0,n;e:for(let i=this.pos;n=this.buffer[i];++i)switch(n){case" ":r+=1;break;case`
`:t=i,r=0;break;case"\r":{let o=this.buffer[i+1];if(!o&&!this.atEnd)return this.setNext("block-scalar");if(o===`
`)break}default:break e}if(!n&&!this.atEnd)return this.setNext("block-scalar");if(r>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=r:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(t+1);if(i===-1)break;t=this.buffer.indexOf(`
`,i)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let a=t+1;for(n=this.buffer[a];n===" ";)n=this.buffer[++a];if(n==="	"){for(;n==="	"||n===" "||n==="\r"||n===`
`;)n=this.buffer[++a];t=a-1}else if(!this.blockScalarKeep)do{let i=t-1,o=this.buffer[i];o==="\r"&&(o=this.buffer[--i]);let s=i;for(;o===" ";)o=this.buffer[--i];if(o===`
`&&i>=this.pos&&i+1+r>s)t=i;else break}while(!0);return yield Sn,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,r=this.pos-1,n=this.pos-1,a;for(;a=this.buffer[++n];)if(a===":"){let i=this.buffer[n+1];if(Se(i)||t&&En.has(i))break;r=n}else if(Se(a)){let i=this.buffer[n+1];if(a==="\r"&&(i===`
`?(n+=1,a=`
`,i=this.buffer[n+1]):r=n),i==="#"||t&&En.has(i))break;if(a===`
`){let o=this.continueScalar(n+1);if(o===-1)break;n=Math.max(n,o-2)}}else{if(t&&En.has(a))break;r=n}return!a&&!this.atEnd?this.setNext("plain-scalar"):(yield Sn,yield*this.pushToIndex(r+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,r){let n=this.buffer.slice(this.pos,t);return n?(yield n,this.pos+=n.length,n.length):(r&&(yield""),0)}*pushIndicators(){switch(this.charAt(0)){case"!":return(yield*this.pushTag())+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"&":return(yield*this.pushUntil(Fa))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"-":case"?":case":":{let t=this.flowLevel>0,r=this.charAt(1);if(Se(r)||t&&En.has(r))return t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,(yield*this.pushCount(1))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators())}}return 0}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,r=this.buffer[t];for(;!Se(r)&&r!==">";)r=this.buffer[++t];return yield*this.pushToIndex(r===">"?t+1:t,!1)}else{let t=this.pos+1,r=this.buffer[t];for(;r;)if(rp.has(r))r=this.buffer[++t];else if(r==="%"&&Ys.has(this.buffer[t+1])&&Ys.has(this.buffer[t+2]))r=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let r=this.pos-1,n;do n=this.buffer[++r];while(n===" "||t&&n==="	");let a=r-this.pos;return a>0&&(yield this.buffer.substr(this.pos,a),this.pos=r),a}*pushUntil(t){let r=this.pos,n=this.buffer[r];for(;!t(n);)n=this.buffer[++r];return yield*this.pushToIndex(r,!1)}};var ft=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let r=0,n=this.lineStarts.length;for(;r<n;){let i=r+n>>1;this.lineStarts[i]<t?r=i+1:n=i}if(this.lineStarts[r]===t)return{line:r+1,col:1};if(r===0)return{line:0,col:t};let a=this.lineStarts[r-1];return{line:r,col:t-a+1}}}};function pt(e,t){for(let r=0;r<e.length;++r)if(e[r].type===t)return!0;return!1}function Js(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function Qs(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Tn(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function Pt(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function Xs(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!pt(t.start,"explicit-key-ind")&&!pt(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,Qs(t.value)?t.value.end?Array.prototype.push.apply(t.value.end,t.sep):t.value.end=t.sep:Array.prototype.push.apply(t.start,t.sep),delete t.sep)}var br=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new vr,this.onNewLine=t}*parse(t,r=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let n of this.lexer.lex(t,r))yield*this.next(n);r||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let r=Gs(t);if(r)if(r==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=r,yield*this.step(),r){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let n=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:n,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&(!t||t.type!=="doc-end")){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let r=t??this.stack.pop();if(!r)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield r;else{let n=this.peek(1);switch(r.type==="block-scalar"?r.indent="indent"in n?n.indent:0:r.type==="flow-collection"&&n.type==="document"&&(r.indent=0),r.type==="flow-collection"&&Xs(r),n.type){case"document":n.value=r;break;case"block-scalar":n.props.push(r);break;case"block-map":{let a=n.items[n.items.length-1];if(a.value){n.items.push({start:[],key:r,sep:[]}),this.onKeyLine=!0;return}else if(a.sep)a.value=r;else{Object.assign(a,{key:r,sep:[]}),this.onKeyLine=!a.explicitKey;return}break}case"block-seq":{let a=n.items[n.items.length-1];a.value?n.items.push({start:[],value:r}):a.value=r;break}case"flow-collection":{let a=n.items[n.items.length-1];!a||a.value?n.items.push({start:[],key:r,sep:[]}):a.sep?a.value=r:Object.assign(a,{key:r,sep:[]});return}default:yield*this.pop(),yield*this.pop(r)}if((n.type==="document"||n.type==="block-map"||n.type==="block-seq")&&(r.type==="block-map"||r.type==="block-seq")){let a=r.items[r.items.length-1];a&&!a.sep&&!a.value&&a.start.length>0&&Js(a.start)===-1&&(r.indent===0||a.start.every(i=>i.type!=="comment"||i.indent<r.indent))&&(n.type==="document"?n.end=a.start:n.items.push({start:a.start}),r.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{Js(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let r=this.startBlockValue(t);r?this.stack.push(r):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let r=Tn(this.peek(2)),n=Pt(r),a;t.end?(a=t.end,a.push(this.sourceToken),delete t.end):a=[this.sourceToken];let i={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:n,key:t,sep:a}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let r=this.source.indexOf(`
`)+1;for(;r!==0;)this.onNewLine(this.offset+r),r=this.source.indexOf(`
`,r)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let r=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,r.value){let n="end"in r.value?r.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type==="comment"?n?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else r.sep?r.sep.push(this.sourceToken):r.start.push(this.sourceToken);return;case"space":case"comment":if(r.value)t.items.push({start:[this.sourceToken]});else if(r.sep)r.sep.push(this.sourceToken);else{if(this.atIndentedComment(r.start,t.indent)){let a=t.items[t.items.length-2]?.value?.end;if(Array.isArray(a)){Array.prototype.push.apply(a,r.start),a.push(this.sourceToken),t.items.pop();return}}r.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let n=!this.onKeyLine&&this.indent===t.indent,a=n&&(r.sep||r.explicitKey)&&this.type!=="seq-item-ind",i=[];if(a&&r.sep&&!r.value){let o=[];for(let s=0;s<r.sep.length;++s){let l=r.sep[s];switch(l.type){case"newline":o.push(s);break;case"space":break;case"comment":l.indent>t.indent&&(o.length=0);break;default:o.length=0}}o.length>=2&&(i=r.sep.splice(o[1]))}switch(this.type){case"anchor":case"tag":a||r.value?(i.push(this.sourceToken),t.items.push({start:i}),this.onKeyLine=!0):r.sep?r.sep.push(this.sourceToken):r.start.push(this.sourceToken);return;case"explicit-key-ind":!r.sep&&!r.explicitKey?(r.start.push(this.sourceToken),r.explicitKey=!0):a||r.value?(i.push(this.sourceToken),t.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(r.explicitKey)if(r.sep)if(r.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(pt(r.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Qs(r.key)&&!pt(r.sep,"newline")){let o=Pt(r.start),s=r.key,l=r.sep;l.push(this.sourceToken),delete r.key,delete r.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:s,sep:l}]})}else i.length>0?r.sep=r.sep.concat(i,this.sourceToken):r.sep.push(this.sourceToken);else if(pt(r.start,"newline"))Object.assign(r,{key:null,sep:[this.sourceToken]});else{let o=Pt(r.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]})}else r.sep?r.value||a?t.items.push({start:i,key:null,sep:[this.sourceToken]}):pt(r.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):r.sep.push(this.sourceToken):Object.assign(r,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let o=this.flowScalar(this.type);a||r.value?(t.items.push({start:i,key:o,sep:[]}),this.onKeyLine=!0):r.sep?this.stack.push(o):(Object.assign(r,{key:o,sep:[]}),this.onKeyLine=!0);return}default:{let o=this.startBlockValue(t);if(o){n&&o.type!=="block-seq"&&t.items.push({start:i}),this.stack.push(o);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let r=t.items[t.items.length-1];switch(this.type){case"newline":if(r.value){let n="end"in r.value?r.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type==="comment"?n?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else r.start.push(this.sourceToken);return;case"space":case"comment":if(r.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(r.start,t.indent)){let a=t.items[t.items.length-2]?.value?.end;if(Array.isArray(a)){Array.prototype.push.apply(a,r.start),a.push(this.sourceToken),t.items.pop();return}}r.start.push(this.sourceToken)}return;case"anchor":case"tag":if(r.value||this.indent<=t.indent)break;r.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;r.value||pt(r.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):r.start.push(this.sourceToken);return}if(this.indent>t.indent){let n=this.startBlockValue(t);if(n){this.stack.push(n);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let r=t.items[t.items.length-1];if(this.type==="flow-error-end"){let n;do yield*this.pop(),n=this.peek(1);while(n&&n.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!r||r.sep?t.items.push({start:[this.sourceToken]}):r.start.push(this.sourceToken);return;case"map-value-ind":!r||r.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):r.sep?r.sep.push(this.sourceToken):Object.assign(r,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!r||r.value?t.items.push({start:[this.sourceToken]}):r.sep?r.sep.push(this.sourceToken):r.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let a=this.flowScalar(this.type);!r||r.value?t.items.push({start:[],key:a,sep:[]}):r.sep?this.stack.push(a):Object.assign(r,{key:a,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):(yield*this.pop(),yield*this.step())}else{let n=this.peek(2);if(n.type==="block-map"&&(this.type==="map-value-ind"&&n.indent===t.indent||this.type==="newline"&&!n.items[n.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&n.type!=="flow-collection"){let a=Tn(n),i=Pt(a);Xs(t);let o=t.end.splice(1,t.end.length);o.push(this.sourceToken);let s={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:i,key:t,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=s}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let r=this.source.indexOf(`
`)+1;for(;r!==0;)this.onNewLine(this.offset+r),r=this.source.indexOf(`
`,r)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let r=Tn(t),n=Pt(r);return n.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:n,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let r=Tn(t),n=Pt(r);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:n,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,r){return this.type!=="comment"||this.indent<=r?!1:t.every(n=>n.type==="newline"||n.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function ap(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new ft||null,prettyErrors:t}}function Ka(e,t={}){let{lineCounter:r,prettyErrors:n}=ap(t),a=new br(r?.addNewLine),i=new ur(t),o=Array.from(i.compose(a.parse(e)));if(n&&r)for(let s of o)s.errors.forEach(Aa(e,r)),s.warnings.forEach(Aa(e,r));return o.length>0?o:Object.assign([],{empty:!0},i.streamInfo())}var Zs=`<button type="button" class="btn fe-blk-x" data-icon data-size="sm" title="Save as a picture (SVG or PNG)" aria-label="Save as a picture">${C.image}</button>`;function op(e){let t=st(e);return t.map((r,n)=>`<span class="fe-md-l">${r}${n<t.length-1?`
`:""}</span>`).join("")}function Ba(e){return/^\s*(javascript|data|vbscript):/i.test(e)}var sp=e=>/^data:image\/(png|jpeg|gif|webp);base64,[a-z0-9+/=]+$/i.test(e);function tl(e){let t=e.replace(/:\d+(?::\d+)?$/,"");return jt(t)}var Re="";var rl=e=>!!Re&&(e===Re||e.startsWith(Re+"/")),nl=e=>Zi(e)?rl(decodeURIComponent(e.slice(Pr().length))):/^https?:/i.test(e);function Ln(e,t){if(rl(t))return tl(t);if(!e||/^[a-z][a-z0-9+.-]*:/i.test(t)||t.startsWith("//")||t.startsWith("#"))return t;try{return new URL(t,e).href}catch{return t}}var al=new Set(["div","span","p","br","hr","img","a","strong","em","b","i","u","s","code","pre","center","sub","sup","details","summary","kbd","picture","source","h1","h2","h3","h4","h5","h6","ul","ol","li","table","thead","tbody","tr","th","td","blockquote"]),lp=new Set(["src","href","alt","title","width","height","align","colspan","rowspan","start"]),dp=new Set(["open","reversed"]),il=new Set(["br","hr","img","source"]);function ol(e,t=""){let r=new DOMParser().parseFromString(e,"text/html"),n=a=>{if(a.nodeType===Node.TEXT_NODE)return E(a.textContent??"");if(a.nodeType!==Node.ELEMENT_NODE)return"";let i=a,o=i.tagName.toLowerCase(),s=Array.from(i.childNodes).map(n).join("");if(!al.has(o))return s;let l="";for(let d of Array.from(i.attributes)){if(dp.has(d.name)){l+=` ${d.name}`;continue}if(!lp.has(d.name))continue;let f=d.value;if(d.name==="src"||d.name==="href"){if(Ba(f))continue;f=Ln(t,f)}l+=` ${d.name}="${E(f)}"`}return o==="a"&&nl(Ln(t,i.getAttribute("href")??""))&&(l+=' target="_blank" rel="noopener"'),il.has(o)?`<${o}${l}>`:`<${o}${l}>${s}</${o}>`};return Array.from(r.body.childNodes).map(n).join("")}function Je(e,t="",r={}){let n=[],a="",i=0;for(let s=0;s<e.length;s++){if(e[s]==="`"){let m=s;for(;e[m]==="`";)m++;let u=m-s;i?i===u&&(i=0):i=u,a+=e.slice(s,m),s=m-1;continue}let l=e.startsWith("<!--",s)&&!i&&r.html!==!1?e.indexOf("-->",s+4):-1;if(l>0){s=l+2;continue}if(e[s]!=="<"||i||r.html===!1||!/^<\/?[a-z][\w-]*\b/i.test(e.slice(s))){a+=e[s];continue}let d=s+1,f="";for(;d<e.length;d++)if(f)e[d]===f&&(f="");else if(e[d]==='"'||e[d]==="'")f=e[d];else if(e[d]===">")break;if(d===e.length){a+=e[s];continue}let h=e.slice(s,d+1),c=h.match(/^<\/?([a-z][\w-]*)/i)[1].toLowerCase();if(!al.has(c)){a+=h,s=d;continue}let p=ol(h.startsWith("</")?`<${c}></${c}>`:`${h}${il.has(c)?"":`</${c}>`}`,t),g=h.startsWith("</")?`</${c}>`:p.slice(0,p.indexOf(">")+1);n.push(g),a+=`\uE000${n.length-1}\uE001`,s=d}let o=E(a);return o=o.replace(/`([^`]+)`/g,"<code>$1</code>"),o=o.replace(/!\[([^\]]*)\]\(([^)\s]+?)\)/g,(s,l,d)=>Ba(d)&&!sp(d)?l:`<img src="${Ln(t,d)}" alt="${l}" loading="lazy">`),o=o.replace(/\[([^\]]+)\]\(([^)\s]+?)\)/g,(s,l,d)=>{if(Ba(d))return l;let f=Ln(t,d);return`<a href="${f}"${nl(f)?' target="_blank" rel="noopener"':""}>${l}</a>`}),o=o.replace(/&lt;((?:https?|file):\/\/[^\s<>]+?)&gt;/gi,"$1"),o=o.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),o=o.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,"$1<em>$2</em>"),o=o.split(/(<code>[\s\S]*?<\/code>|<[^>]+>|\b(?:https?|file):\/\/\S+)/).map((s,l)=>l%2?s:s.replace(/(^|[^\w])__([^_\s][^_]*?)__(?!\w)/g,"$1<strong>$2</strong>").replace(/(^|[^\w])_([^_\s][^_]*?)_(?!\w)/g,"$1<em>$2</em>")).join(""),o=o.replace(/~~([^~]+)~~/g,"<del>$1</del>"),o.replace(/\uE000(\d+)\uE001/g,(s,l)=>n[Number(l)])}var Mn=/\b(?:https?|file):\/\/[^\s<>"'`]+/gi;function cp(e){let t=e.replace(/[.,;:!?*_]+$/,"");for(let[r,n]of[["(",")"],["[","]"]])for(;t.endsWith(n)&&t.split(r).length<t.split(n).length;)t=t.slice(0,-1).replace(/[.,;:!?*_]+$/,"");return t}function fp(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),r=[];for(;t.nextNode();)r.push(t.currentNode);for(let n of r){if(n.parentElement?.closest("a, pre, svg, style, script"))continue;let a=n.textContent||"";if(Mn.lastIndex=0,!Mn.test(a))continue;Mn.lastIndex=0;let i=document.createDocumentFragment(),o=0;for(let s of a.matchAll(Mn)){let l=cp(s[0]),d=s.index??0;i.append(a.slice(o,d));let f=document.createElement("a");f.href=l,f.target="_blank",f.rel="noopener",f.textContent=l,i.append(f),o=d+l.length}i.append(a.slice(o)),n.parentNode?.replaceChild(i,n)}}function pp(e){if(!(Re&&e.includes(Re))&&!/(?:https?|file):\/\//i.test(e))return e;let t=document.createElement("template");t.innerHTML=e,fp(t.content);let r=document.createTreeWalker(t.content,NodeFilter.SHOW_TEXT),n=[];for(;r.nextNode();)n.push(r.currentNode);for(let a of n){if(a.parentElement?.closest("a, pre, svg, style, script"))continue;let i=a.textContent||"",o=document.createDocumentFragment(),s=0;for(;s<i.length;){let l=Re?i.indexOf(Re,s):-1;if(l<0)break;let d=i[l+Re.length];if(l&&/[\w/:]/.test(i[l-1])||d&&d!=="/"&&!/\s|[),.;!?]/.test(d)){o.append(i.slice(s,l+1)),s=l+1;continue}let f=l+Re.length,h=0,c=l?i[l-1]:"",p=c==='"'||c==="'"?c:c==="<"?">":"",g=a.parentElement?.tagName==="CODE"||!!p;for(;f<i.length;){let x=i[f];if(p&&x===p||!g&&/[\n\r<>"']/.test(x)||!g&&x===")"&&h===0||!g&&x==="]")break;if(x==="("&&h++,x===")"&&h--,!g&&/\s/.test(x)){let v=i.slice(l,f),T=/\/|\.[a-zA-Z0-9_-]{1,15}(?=:\d+|\s|$|[),;!?])/.test(i.slice(f+1,f+100));if(/\/$/.test(v)||/(?:\.[a-zA-Z0-9_-]{1,15}|:\d+(?::\d+)?)[.,;!?]*$/.test(v)||!T)break}f++}let m=i.slice(l,f);g||(m=m.replace(/[.,;!?]+$/,"")),o.append(i.slice(s,l));let u=document.createElement("a");u.href=tl(m),u.target="_blank",u.rel="noopener",u.textContent=m,o.append(u),s=l+m.length}s&&(o.append(i.slice(s)),a.parentNode?.replaceChild(o,a))}return t.innerHTML}function hp(e,t){let r=e.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,"").replace(/\s/g,"-")||"section",n=t.get(r)??0;return t.set(r,n+1),n&&(r+="-"+n),r}var mp={NOTE:"Note",TIP:"Tip",IMPORTANT:"Important",WARNING:"Warning",CAUTION:"Caution"},xr=/^(\s*)([-*+]|\d{1,9}[.)])(?:\s+(.*)|\s*)$/;function gp(e){let t=[],r=n=>n.trim().replace(/^(["'])(.*)\1$/,"$2");for(let n of e){let a=/^([\w.-]+)\s*:\s*(.*)$/.exec(n),i=/^\s+-\s+(.*)$/.exec(n),o=t[t.length-1];if(a){let s=a[2].trim(),l=/^\[(.*)\]$/.exec(s);t.push(l?{key:a[1],value:"",items:l[1].split(",").map(r).filter(Boolean)}:{key:a[1],value:r(s)})}else i&&o?(o.items??=[]).push(r(i[1])):/^\s+\S/.test(n)&&o&&!o.items&&(o.value=(/^[|>][-+]?$/.test(o.value)?"":o.value+" ")+n.trim())}return t}var up=/^(~\/|\.{1,2}\/|\/)?[\w@.-]+(\/[\w@.-]+)*\/?$/,sl=e=>up.test(e)&&!/^\d/.test(e)&&(e.includes("/")||/\.[a-z][\w]{0,5}$/i.test(e));function el(e,t){return ro(e)?`<time datetime="${E(e.trim())}">${E(Kt(e.trim()))}</time>`:sl(e)?`<span class="fe-fm-path" data-fm-path="${E(e)}">${E(e)}</span>`:Je(e,t)}function Dt(e,t="",r=!1,n=!1){let a=e.replace(/\r\n/g,`
`).split(`
`),i=[],o=[],s=new Map,l=new Map,d=a.map((x,v)=>v+1);if(!r){let x=!1,v=[];a=a.filter((T,L)=>{/^ {0,3}(`{3,}|~{3,})/.test(T)&&(x=!x);let b=!x&&T.match(/^\[\^([^\]\s]+)\]:\s*(.*)$/);return b?(l.set(b[1],b[2]),!1):(v.push(L+1),!0)}),d=v}let f=!r&&!n,h=(x,v)=>{if(!f)return;let T=d[x]??x+1,L=d[Math.max(x,c-1)]??c;for(let b=v;b<i.length;b++)/^<[^>]* data-sl=/.test(i[b])||(i[b]=i[b].replace(/^(<[a-z][a-z0-9]*\b[^>]*?)>/,`$1 data-sl="${T}-${L}">`))},c=0;if(!r&&a[0]==="---"){let x=a.slice(1,60).findIndex(v=>v==="---");if(x>=0){let v=gp(a.slice(1,x+1));v.length&&i.push(`<dl class="fe-md-fm" data-fm-base="${E(t)}">${v.map(T=>`<dt>${E(T.key)}</dt><dd>${T.items?`<span class="fe-fm-items">${T.items.map(L=>sl(L)?`<span class="fe-fm-item">${el(L,t)}</span>`:`<span class="fe-fm-item chip" data-size="sm" data-tone="quiet"><span>${E(L)}</span></span>`).join("")}</span>`:el(T.value,t)}</dd>`).join("")}</dl>`),c=x+2}}let p=0,g=0,m=()=>{if(!o.length)return;let x=o.map((v,T)=>T<o.length-1&&/( {2,}|\\)$/.test(v)?v.replace(/( {2,}|\\)$/,"")+"\uE002":v.trim()).join(" ");i.push(`<p${f?` data-sl="${d[p]}-${d[g]}"`:""}>${Je(x,t).replace(/\uE002 ?/g,"<br>")}</p>`),o=[]};for(;c<a.length;){let x=a[c],v=c,T=i.length,L=x.match(/^( {0,3})(`{3,}|~{3,})([^\r\n]*)$/);if(L){m();let S=[];c++;let y=L[2][0],w=L[2].length,$=L[1].length,z=new RegExp(`^ {0,3}${y==="`"?"`":"~"}{${w},}\\s*$`);for(;c<a.length&&!z.test(a[c]);)S.push(a[c++].replace(new RegExp(`^ {0,${$}}`),""));c<a.length&&c++;let N=S.join(`
`),K=L[3].trim().split(/\s+/)[0]||"";K.toLowerCase()==="mermaid"?i.push(`<div class="fe-md-mermaid"><div class="fe-md-mermaid-view"></div><pre class="fe-md-mermaid-source" hidden>${E(N)}</pre></div>`):i.push(`<div class="fe-md-code"><div class="bar fe-md-code-bar" data-inset><span class="fe-md-lang">${E(K||"text")}</span><span class="fe-md-code-acts">${Zs}<button type="button" class="btn fe-md-copy" data-icon data-size="sm" title="Copy this block" aria-label="Copy this block">${C.copy}</button></span></div><pre class="fe-md-pre fe-md-lines">${op(it(N,K||"md"))}</pre></div>`),h(v,T);continue}let b=x.match(/^(#{1,6})\s+(.*)$/);if(b){m();let S=b[1].length,y=hp(b[2].replace(/[*_`]/g,""),s);i.push(`<h${S} id="${E(y)}">${Je(b[2],t)}<a class="fe-md-anchor" href="#${E(y)}" title="Link to this heading"></a></h${S}>`),c++,h(v,T);continue}if(/^\s*<[a-zA-Z!/]/.test(x)){m();let S=[],y=/^\s*<!--/.test(x)?a.findIndex(($,z)=>z>=c&&(z>c?$:$.slice($.indexOf("<!--")+4)).includes("-->")):-1;if(y>=0)for(;c<=y;)S.push(a[c++]);else for(;c<a.length&&!/^\s*$/.test(a[c]);)S.push(a[c++]);let w=ol(S.join(`
`),t);w.trim()&&i.push(`<div class="fe-md-html">${w}</div>`),h(v,T);continue}if(o.length===0&&/^\s*(?:\*{3,}|-{3,}|_{3,})\s*$/.test(x)){m(),i.push("<hr>"),c++,h(v,T);continue}if(/^\s*>/.test(x)){m();let S=[];for(;c<a.length&&/^\s*>/.test(a[c]);)S.push(a[c++].replace(/^\s*>\s?/,""));let y=S[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i);if(y){let w=y[1].toUpperCase();i.push(`<div class="fe-md-alert fe-md-alert-${w.toLowerCase()}"><p class="fe-md-alert-title">${mp[w]}</p>${Dt(S.slice(1).join(`
`),t,!0)}</div>`)}else i.push(`<blockquote>${Dt(S.join(`
`),t,!1,!0)}</blockquote>`);h(v,T);continue}let k=x.match(xr);if(k&&(k[3]!==void 0||o.length===0)){m();let S=k[1].length,y=/\d/.test(k[2]),w=[],$=!1;for(;c<a.length;){let N=a[c].match(xr);if(!N||N[1].length!==S||/\d/.test(N[2])!==y)break;let K=N[1].length+N[2].length+1,F=[N[3]??""];for(c++;c<a.length;){let he=a[c];if(/^\s*$/.test(he)){let je=a.slice(c+1).find(Lr=>!/^\s*$/.test(Lr));if(je!==void 0&&je.match(/^\s*/)[0].length>=K){F.push(""),c++,$=!0;continue}break}let G=he.match(/^\s*/)[0].length;if(G>=K||G>S&&xr.test(he)){F.push(he.slice(Math.min(G,K))),c++;continue}if(!xr.test(he)&&F[F.length-1]!==""&&!/^\s*(#|>|```|~~~|\|)/.test(he)){F.push(he.trim()),c++;continue}break}let X=F[0].match(/^\[( |x|X)\]\s+(.*)$/);X&&(F[0]=X[2]);let Q=Dt(F.join(`
`),t,!0),_e=Q.match(/^<p>([\s\S]*?)<\/p>(\n?[\s\S]*)$/);_e&&!$&&(Q=_e[1]+_e[2]),w.push(X?`<li class="fe-task"><input type="checkbox" disabled${X[1]===" "?"":" checked"}> ${Q}</li>`:`<li>${Q}</li>`),c<a.length&&/^\s*$/.test(a[c])&&a[c+1]?.match(xr)?.[1].length===S&&(c++,$=!0)}let z=y?parseInt(k[2],10):1;i.push(y?`<ol${z!==1?` start="${z}"`:""}>${w.join("")}</ol>`:`<ul>${w.join("")}</ul>`),h(v,T);continue}if(x.includes("|")&&c+1<a.length&&/^\s*\|?[\s:|-]+\|[\s:|-]*\s*$/.test(a[c+1])){m();let S=$=>{let z=[],N="",K=0;for(let F=0;F<$.length;F++){if($[F]==="\\"&&$[F+1]==="|"){N+="|",F++;continue}if($[F]==="`"){let X=F;for(;$[X]==="`";)X++;let Q=X-F;K?K===Q&&(K=0):K=Q,N+=$.slice(F,X),F=X-1;continue}if($[F]==="|"&&!K){z.push(N),N="";continue}N+=$[F]}return z.push(N),/^\s*\|/.test($)&&z.shift(),/\|\s*$/.test($)&&!/\\\|\s*$/.test($)&&z.pop(),z.map(F=>Je(F.trim(),t))},y=S(x);c+=2;let w=[];for(;c<a.length&&a[c].includes("|");)w.push(S(a[c++]));i.push(`<div class="fe-md-tablewrap">${Zs}<table class="fe-md-table fe-rz"><thead><tr>${y.map($=>`<th>${$}${fa}</th>`).join("")}</tr></thead><tbody>${w.map($=>`<tr>${Array.from({length:y.length},(z,N)=>`<td>${$[N]??""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`),h(v,T);continue}if(/^\s*$/.test(x)){m(),c++;continue}o.length||(p=c),g=c,o.push(x.replace(/^\s+/,"")),c++}if(m(),r)return i.join(`
`);let u=i.join(`
`);if(l.size){let x=[];u=u.replace(/\[\^([^\]\s]+)\]/g,(T,L)=>{if(!l.has(L))return T;x.includes(L)||x.push(L);let b=x.indexOf(L)+1;return`<sup class="fe-md-fnref"><a href="#fn-${E(L)}" id="fnref-${E(L)}">${b}</a></sup>`});let v=[...x,...[...l.keys()].filter(T=>!x.includes(T))];u+=`<section class="fe-md-footnotes"><ol>${v.map(T=>`<li id="fn-${E(T)}">${Je(l.get(T),t)} <a href="#fnref-${E(T)}" class="fe-md-fnback" title="Back to the text">\u21A9</a></li>`).join("")}</ol></section>`}return pp(`<div class="fe-md"${t&&!n?` data-md-base="${E(t)}"`:""}>${u}</div>`)}var $n=e=>Array.isArray(e)?e.join(""):e??"";function Cn(e,t){let r=Math.max(2,...(e.match(/`{3,}/g)??[]).map(a=>a.length)),n="`".repeat(r+1);return`${n}${t}
${e.replace(/\n$/,"")}
${n}`}function vp(e){if(e.ename)return Cn(`${e.ename}: ${e.evalue??""}`,"text");for(let r of["image/png","image/jpeg"]){let n=$n(e.data?.[r]).replace(/\s/g,"");if(n)return`![Output](data:${r};base64,${n})`}if(e.data?.["text/markdown"])return $n(e.data["text/markdown"]);let t=$n(e.text??e.data?.["text/plain"]);return t.trim()?Cn(t.length>2e4?t.slice(0,2e4)+`
\u2026`:t,"text"):""}function ll(e){let t=JSON.parse(e);if(!Array.isArray(t.cells))throw new Error("it has no cells");let r=t.metadata?.language_info?.name??t.metadata?.kernelspec?.language??"python";return t.cells.flatMap(n=>{let a=$n(n.source);return n.cell_type!=="code"?[n.cell_type==="raw"?Cn(a,"text"):a]:[a.trim()?Cn(a,r):"",...(n.outputs??[]).map(vp)]}).filter(Boolean).join(`

`)}var bp=4e6;function dl(e,t){let r=e.split(`
`),n=t.split(`
`),a=0;for(;a<r.length&&a<n.length&&r[a]===n[a];)a++;let i=0;for(;i<r.length-a&&i<n.length-a&&r[r.length-1-i]===n[n.length-1-i];)i++;let o=r.slice(a,r.length-i),s=n.slice(a,n.length-i),l=[];for(let c=0;c<a;c++)l.push({kind:"same",text:r[c]});let d=0,f=0,h=(c,p)=>l.push({kind:c,text:p});if(o.length*s.length>bp){for(;d<o.length;d++)h("gone",o[d]);for(;f<s.length;f++)h("new",s[f])}else{let c=s.length+1,p=new Uint32Array((o.length+1)*c);for(let g=o.length-1;g>=0;g--)for(let m=s.length-1;m>=0;m--)p[g*c+m]=o[g]===s[m]?p[(g+1)*c+m+1]+1:Math.max(p[(g+1)*c+m],p[g*c+m+1]);for(;d<o.length&&f<s.length;)o[d]===s[f]?(h("same",s[f]),d++,f++):p[(d+1)*c+f]>=p[d*c+f+1]?(h("gone",o[d]),d++):(h("new",s[f]),f++);for(;d<o.length;d++)h("gone",o[d]);for(;f<s.length;f++)h("new",s[f])}for(let c=0;c<i;c++)l.push({kind:"same",text:r[r.length-i+c]});return l}var xp=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/,wp=/^@@ (?![-+]\d)(.+?) @@ ?(.*)$/,wr=/\[-([\s\S]*?)-\]|\{\+([\s\S]*?)\+\}/g,yp=/^(?:Users|home|private|tmp|var|etc|opt|usr|Volumes|Library)\//;function Ee(e){let t=e.replace(/\t.*$/,"").trim();return t.startsWith('"')&&t.endsWith('"')&&(t=kp(t.slice(1,-1))),t==="/dev/null"?"":(/^[abciwo]\//.test(t)&&(t=t.slice(2)),yp.test(t)?"/"+t:t)}function kp(e){let t=[],r=new TextEncoder;for(let n=0;n<e.length;n++){if(e[n]!=="\\"){t.push(...r.encode(e[n]));continue}let a=/^[0-3][0-7]{2}/.exec(e.slice(n+1));if(a){t.push(parseInt(a[0],8)),n+=3;continue}n++,t.push(...r.encode({n:`
`,t:"	"}[e[n]]??e[n]??""))}return new TextDecoder().decode(new Uint8Array(t))}function Sp(e){let t=/^("(?:\\.|[^"\\])*"|\S+) ("(?:\\.|[^"\\])*"|\S+)$/.exec(e);if(t)return[Ee(t[1]),Ee(t[2])];for(let n=e.indexOf(" ");n>0;n=e.indexOf(" ",n+1)){let a=Ee(e.slice(0,n)),i=Ee(e.slice(n+1));if(a===i)return[a,i]}let r=e.indexOf(" b/");return r>0?[Ee(e.slice(0,r)),Ee(e.slice(r+1))]:[Ee(e),Ee(e)]}function An(e){let t=e.replace(/\r\n/g,`
`).split(`
`);t[t.length-1]===""&&t.pop();let r=[],n=[],a=null,i=[],o=(s,l)=>(a={from:s,to:l,state:"changed",hunks:[],plus:0,minus:0,notes:[],lead:i.join(`
`).trim()},i=[],r.push(a),a);for(let s=0;s<t.length;s++){let l=t[s],d=/^diff --git (.+)$/.exec(l);if(d){o(...Sp(d[1]));continue}if(l.startsWith("--- ")&&t[s+1]?.startsWith("+++ ")){let c=Ee(l.slice(4)),p=Ee(t[s+1].slice(4)),g=a&&!a.hunks.length?a:o(c,p);c?p||(g.state="deleted"):g.state="added",g.from=c||p,g.to=p||c,s++;continue}let f=xp.exec(l);if(f&&a){s=Mp(t,s)?Lp(t,s,f,a):Tp(t,s,f,a,n);continue}let h=a&&wp.exec(l);if(h){s=$p(t,s,h,a);continue}a&&!a.hunks.length&&Ep(l,a)||i.push(l)}return{files:r,problems:n}}function Ep(e,t){let r;if(/^(index [0-9a-f]+\.\.|old mode |GIT binary patch|=+$)/.test(e))return e.startsWith("GIT binary")&&t.notes.push("Binary file"),!0;if(e.startsWith("new file"))t.state="added";else if(e.startsWith("deleted file"))t.state="deleted";else if(r=/^new mode (\d+)/.exec(e))t.notes.push(r[1].endsWith("755")?"Made executable":`Mode ${r[1].slice(-3)}`);else if(r=/^(rename|copy) (from|to) (.+)$/.exec(e))t.state=r[1]==="rename"?"renamed":"copied",t[r[2]]=Ee(r[3]);else if(r=/^(?:dis)?similarity index (\d+)%/.exec(e))e[0]==="s"&&r[1]!=="100"&&t.notes.push(`${r[1]}% the same`);else if(/^Binary files .* differ$/.test(e))t.notes.push("Binary file");else return!1;return!0}function Tp(e,t,r,n,a){let i=Number(r[1]),o=Number(r[3]),s=Number(r[2]??1),l=Number(r[4]??1),d=i+s,f=o+l,h={head:r[0].slice(0,r[0].indexOf("@@",2)+2),context:r[5],lines:[]};n.hunks.push(h);let c=t+1;for(;c<e.length&&(i<d||o<f||e[c].startsWith("\\"));c++){let p=e[c][0]??" ",g=e[c].slice(1);if(p===" ")h.lines.push({kind:"same",text:g,a:i++,b:o++});else if(p==="-")h.lines.push({kind:"gone",text:g,a:i++}),n.minus++;else if(p==="+")h.lines.push({kind:"new",text:g,b:o++}),n.plus++;else if(p==="\\"){let m=h.lines[h.lines.length-1];m&&(m.noEol=!0)}else break}if(i!==d||o!==f){let p=`${i-Number(r[1])} old and ${o-Number(r[3])} new`;a.push({line:t+1,message:`This hunk promises ${s} old and ${l} new lines but holds ${p}`})}return c-1}var Wa=(e,t)=>/^(@@ |diff --git )/.test(e[t])||e[t].startsWith("--- ")&&!!e[t+1]?.startsWith("+++ ");function Mp(e,t){let r=!1,n=!1;for(let a=t+1;a<e.length&&!Wa(e,a);a++)if(/^[^ +\-\\]/.test(e[a])&&(r=!0),e[a].search(wr)>=0&&(n=!0),r&&n)return!0;return!1}function Lp(e,t,r,n){let a=Number(r[1]),i=Number(r[3]),o=t+1,s=[],l=[],d=()=>{s.push(...l),l=[]};for(;o<e.length&&!Wa(e,o);o++){let f=e[o];if(f.search(wr)<0){d(),s.push({kind:"same",text:f,a:a++,b:i++});continue}let h=f.replace(wr,(g,m)=>m??""),c=f.replace(wr,(g,m,u)=>u??""),p=f.replace(wr,"").trim();(p||/\[-/.test(f))&&(s.push({kind:"gone",text:h,a:a++}),n.minus++),(p||/\{\+/.test(f))&&(l.push({kind:"new",text:c,b:i++}),n.plus++)}return d(),n.hunks.push({head:r[0].slice(0,r[0].indexOf("@@",2)+2),context:r[5],lines:s}),o-1}function $p(e,t,r,n){let a={head:"",context:r[1],lines:[]},i=t+1;for(;i<e.length&&!Wa(e,i)&&/^([ +\-\\]|$)/.test(e[i]);i++){let o={"+":"new","-":"gone"}[e[i][0]]??"same";e[i][0]!=="\\"&&(o==="new"?n.plus++:o==="gone"&&n.minus++,a.lines.push({kind:o,text:e[i].slice(1)}))}return n.hunks.push(a),i-1}function Ua(e){let t=[];for(let r=0;r<e.length;){if(e[r].kind==="same"){t.push({old:e[r],new:e[r]}),r++;continue}let n=[],a=[];for(;r<e.length&&e[r].kind!=="same";)(e[r].kind==="gone"?n:a).push(e[r]),r++;for(let i=0;i<Math.max(n.length,a.length);i++)t.push({old:n[i],new:a[i]})}return t}var cl=4e3;function fl(e,t){if(!e.trim()||!t.trim()||e.length>cl||t.length>cl)return null;let r=c=>c.match(/[\p{L}\p{N}_]+|\s+|[^\p{L}\p{N}_\s]/gu)??[],n=dl(r(e).join(`
`),r(t).join(`
`)),a=[],i=[],o=0,s=0,l=0,d=(c,p,g,m)=>{let u=c[c.length-1];u&&!/[\p{L}\p{N}]/u.test(p.slice(u[1],g))?u[1]=m:c.push([g,m])};for(let c of n){let p=c.text.length;c.kind==="same"?(c.text.trim()&&(l+=p),o+=p,s+=p):c.kind==="gone"?(d(a,e,o,o+p),o+=p):(d(i,t,s,s+p),s+=p)}let f=(c,p)=>p.map(([g,m])=>[g+(/^\s*/.exec(c.slice(g,m))?.[0].length??0),m-(/\s*$/.exec(c.slice(g,m))?.[0].length??0)]).filter(([g,m])=>m>g),h=c=>c.replace(/\s/g,"").length;return l/Math.max(1,Math.min(h(e),h(t)))<.3?null:{a:f(e,a),b:f(t,i)}}function pl(e,t,r){if(!t.length)return e;let n="",a=0,i=0,o=!1,s=`<span class="${r}">`;for(let l of e.match(/<[^>]*>|&(?:#\d+|#x[\da-f]+|\w+);|[\s\S]/giu)??[]){if(l[0]==="<"){n+=o?`</span>${l}${s}`:l;continue}o&&a>=t[i][1]&&(n+="</span>",o=!1,i++),!o&&i<t.length&&a>=t[i][0]&&a<t[i][1]&&(n+=s,o=!0),n+=l,a+=l[0]==="&"&&l.length>1?1:l.length}return(o?n+"</span>":n).split(`${s}</span>`).join("")}function Va(e,t,r,n="md"){return`<div class="fe-seg"${e?` id="${e}"`:""}${n==="md"?"":n==="round"?" data-round":` data-size="${n}"`} role="radiogroup" aria-label="${E(r)}" title="${E(r)}">${t.map(a=>`<button type="button" role="radio" class="fe-seg-b${a.label?"":" ico"}" data-v="${E(a.value)}" aria-checked="false" tabindex="-1" title="${E(a.hint??a.label??a.value)}"${a.label?"":` aria-label="${E(a.hint??a.value)}"`}>${a.icon??""}${a.label?`<span>${E(a.label)}</span>`:""}</button>`).join("")}</div>`}var Ap=3e3,Ga=new WeakMap;function hl(e,t){let r=e.querySelector("svg");if(!r)return;let n=document.createElement("template");n.innerHTML=t.trim();let a=n.content.firstElementChild;if(a){for(let i of["width","height","class"]){let o=r.getAttribute(i);o!==null&&a.setAttribute(i,o)}a.setAttribute("aria-hidden","true"),r.replaceWith(a)}}function Op(e){if(!e)return;let t=Ga.get(e);t||(t={icon:e.querySelector("svg")?.outerHTML??"",timer:0},Ga.set(e,t),t.icon&&hl(e,C.check)),clearTimeout(t.timer),e.dataset.done="";let r=t;r.timer=window.setTimeout(()=>{delete e.dataset.done,r.icon&&hl(e,r.icon),Ga.delete(e)},Ap)}async function Ya(e,t){let r=await Dr(t);return r&&Op(e),r}var Np=Ke("bfb-diff-layout",["one","two"],"one"),Pp=800,ml={added:"New",deleted:"Deleted",renamed:"Renamed",copied:"Copied"},Ja=new Map,gl=0,yr=e=>e.slice(e.lastIndexOf("/")+1),Dp=e=>{let t=yr(e).toLowerCase();return t.includes(".")?t.split(".").pop():t},Qa=e=>`<span class="fe-df-n" title="${e.plus} added, ${e.minus} removed">${e.plus?`<b data-k="new">+${e.plus}</b>`:""}${e.minus?`<b data-k="gone">\u2212${e.minus}</b>`:""}</span>`;function bl(e){let t=e.plus+e.minus;if(!t)return"";let r=e.plus?Math.max(1,Math.min(e.minus?4:5,Math.round(e.plus/t*5))):0;return`<span class="fe-df-sq" aria-hidden="true">${Array.from({length:5},(n,a)=>`<i data-k="${a<r?"new":"gone"}"></i>`).join("")}</span>`}function Ip(e){let t=a=>{let i=a.slice(0,a.lastIndexOf("/")+1);return i&&`<span class="fe-df-dir">${E(i)}</span>`},r=e.from!==e.to&&e.from&&e.to,n=r?`<span class="fe-df-from">${E(yr(e.from)===yr(e.to)?e.from:yr(e.from))}</span><span class="fe-df-arrow" aria-label="to">\u2192</span>`:"";return`<span class="fe-df-name" title="${E(r?`${e.from} \u2192 ${e.to}`:e.to)}">${n}<b>${E(yr(e.to))}</b>${t(e.to)}</span>`}function Hp(e,t){let r=new Map;for(let n of["gone","new"]){let a=e.lines.filter(o=>o.kind===n||o.kind==="same"),i=st(it(a.map(o=>o.text).join(`
`),t));a.forEach((o,s)=>r.set(o,i[s]??E(o.text)))}for(let n of Ua(e.lines)){if(!n.old||!n.new||n.old===n.new)continue;let a=fl(n.old.text,n.new.text);if(!a)continue;let i=(o,s)=>r.set(o,pl(r.get(o),s,"fe-df-w"));i(n.old,a.a),i(n.new,a.b)}return r}var Xa=e=>`<span class="fe-df-ln"${e===void 0?"":` data-n="${e}"`}></span>`,ul=(e,t)=>`<span class="fe-df-t">${t||" "}${e.noEol?'<i class="fe-df-eol" title="No line break at the end">no newline</i>':""}</span>`;function qp(e,t,r){let n=Hp(e,t),a=`<div class="fe-df-h">${e.head?`<span>${E(e.head)}</span>`:""}${e.context?`<span class="fe-df-ctx">${E(e.context)}</span>`:""}</div>`;if(r==="one")return a+e.lines.map(o=>`<div class="fe-df-l" data-k="${o.kind}">${Xa(o.a)}${Xa(o.b)}${ul(o,n.get(o))}</div>`).join("");let i=(o,s)=>o?`<div class="fe-df-c" data-side="${s}" data-k="${o.kind}">${Xa(s==="old"?o.a:o.b)}${ul(o,n.get(o))}</div>`:`<div class="fe-df-c none" data-side="${s}"></div>`;return a+Ua(e.lines).map(o=>`<div class="fe-df-2">${i(o.old,"old")}${i(o.new,"new")}</div>`).join("")}function Rp(e,t){let r=[...e.notes,...!e.hunks.length&&!e.notes.length?[e.state==="renamed"?"Moved, nothing else changed":"No lines changed"]:[]],n=Dp(e.to);return(r.length?`<div class="notice fe-df-note">${r.map(E).join(" \xB7 ")}</div>`:"")+e.hunks.map(a=>qp(a,n,t)).join("")}function _p(e,t,r){let n=e.plus+e.minus>Pp,a=(i,o,s)=>`<button type="button" class="btn" data-icon data-size="sm" data-a="${i}" title="${s}" aria-label="${s}">${o}</button>`;return`${e.lead?`<details class="fe-df-lead"${t?"":" open"}><summary>${E(e.lead.split(`
`).find(i=>/^Subject:/.test(i))?.slice(9)??e.lead.split(`
`)[0])}</summary><pre>${E(e.lead)}</pre></details>`:""}
  <details class="fe-df-f card" data-i="${t}"${n?"":" open"}>
    <summary><span class="fe-df-fold">${C.chevronDown}</span>${ml[e.state]?`<span class="badge" data-state="${e.state}">${ml[e.state]}</span>`:""}${Ip(e)}${Qa(e)}${bl(e)}<span class="fe-df-acts">${a("copy",C.copy,"Copy the path")}${e.state==="deleted"?"":a("open",C.external,"Open the file")}</span></summary>
    <div class="fe-df-b">${n?"":Rp(e,r)}</div>
  </details>`}function xl(e,t){let r=e.length>fe.codeChars,{files:n}=An(r?e.slice(0,e.lastIndexOf(`
`,fe.codeChars)):e);if(!n.length)return ot(e,"diff");let a=String(++gl),i=Np.get();Ja.set(a,{files:n,href:t});for(let l of Ja.keys())Number(l)<gl-8&&!document.querySelector(`.fe-df[data-diff="${l}"]`)&&Ja.delete(l);let o=n.reduce((l,d)=>({plus:l.plus+d.plus,minus:l.minus+d.minus}),{plus:0,minus:0}),s=n.length<2?"":`<details class="fe-df-list"${n.length<=12?" open":""}><summary>Files</summary>${n.map((l,d)=>`<button type="button" class="row" data-go="${d}" title="${E(l.to)}"><span class="fe-df-st" data-state="${l.state}" aria-hidden="true"></span><span class="fe-df-path">${E(l.to)}</span>${Qa(l)}${bl(l)}</button>`).join("")}</details>`;return`${r?`<div class="notice fe-ql-note">Showing first ${fe.codeChars.toLocaleString()} characters. Open the raw file for the rest.</div>`:""}<div class="fe-df" data-diff="${a}" data-layout="${i}">
    <div class="fe-df-bar"><span class="fe-df-sum"><b>${n.length}</b> file${n.length===1?"":"s"}</span>${Qa(o)}<span class="fe-df-sp"></span>
      ${n.length>1?`<button type="button" class="btn" data-size="sm" data-a="fold" title="Fold or open every file">${C.list}<span>Fold all</span></button>`:""}
      ${Va(`fe-df-layout-${a}`,[{value:"one",label:"Unified",hint:"Old and new in one column"},{value:"two",label:"Split",hint:"Old beside new"}],"How the changes are laid out")}</div>
    ${s}${n.map((l,d)=>_p(l,d,i)).join("")}
  </div>`}function kr(e,t){let r=1,n=-1;for(let a=e.indexOf(`
`);a!==-1&&a<t;a=e.indexOf(`
`,a+1))r++,n=a;return{line:r,col:t-n}}function jp(e){let t=0,r=()=>{for(;t<e.length&&` 	
\r`.includes(e[t]);)t++},n=()=>{throw t},a=()=>{r();let o=e[t];if(o==="{"){if(t++,r(),e[t]==="}"){t++;return}for(;;){if(r(),e[t]!=='"'&&n(),i(),r(),e[t]!==":"&&n(),t++,a(),r(),e[t]===","){t++;continue}if(e[t]==="}"){t++;return}n()}}if(o==="["){if(t++,r(),e[t]==="]"){t++;return}for(;;){if(a(),r(),e[t]===","){t++;continue}if(e[t]==="]"){t++;return}n()}}if(o==='"')return i();let s=/^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(e.slice(t,t+64));s||n(),t+=s[0].length},i=()=>{for(t++;t<e.length&&e[t]!=='"';)e[t]==="\\"?t++:e[t]===`
`&&n(),t++;e[t]!=='"'&&n(),t++};try{return a(),r(),t<e.length&&n(),-1}catch(o){return typeof o=="number"?Math.min(o,e.length):0}}function Fp(e){let t=jp(e);return t<0?{line:1}:kr(e,t)}function Kp(e){return e.replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,(t,r)=>r??t.replace(/[^\n]/g," ")).replace(/,(\s*[}\]])/g," $1")}function wl(e){if(!e.trim())return[];try{return JSON.parse(e),[]}catch(t){let r=Fp(e);try{return JSON.parse(Kp(e)),[{...r,severity:"warn",message:"Comments or trailing commas: fine for tsconfig and editor settings, not for strict JSON"}]}catch{}let n=t.message.replace(/^JSON\.parse: /,"").replace(/,? ?(?:in JSON )?at position \d+.*$/,"").replace(/, "[\s\S]*" is not valid JSON$/,"");return[{...r,severity:"error",message:n}]}}function Bp(e){let t=[];return e.split(`
`).forEach((r,n)=>{if(r.trim())try{JSON.parse(r)}catch(a){t.push({line:n+1,severity:"error",message:`Not JSON: ${Zt(a)}`})}}),t}function kl(e){let t=new ft,r=Ka(e,{lineCounter:t,prettyErrors:!1,uniqueKeys:!0,logLevel:"silent"});return{docs:Array.isArray(r)?r:[],lineCounter:t}}function Sl(e,t=0){if(!e.trim())return[];let{docs:r,lineCounter:n}=kl(e),a=[];for(let o of r)for(let[s,l]of[[o.errors,"error"],[o.warnings,"warn"]])for(let d of s){let f=n.linePos(d.pos[0]);a.push({line:f.line+t,col:f.col,severity:l,message:d.message.split(`
`)[0]})}let i=/^\t+/m.exec(e);return i&&!a.some(o=>o.message.includes("Tab"))&&a.push({...kr(e,i.index),severity:"error",message:"YAML cannot indent with tabs"}),a}function Wp(e){let{docs:t}=kl(e),r=t.map(n=>{try{return n.toJS({maxAliasCount:100})}catch{return}});return r.some(n=>n!==void 0)?r.map(n=>ls(n??null)).join('<hr class="fe-yaml-sep">'):ot(e,"yaml")}function Up(e){let t=[],r=e.split(`
`),n=0;if(r[0]?.trim()==="---"){let o=r.findIndex((s,l)=>l>0&&/^(---|\.\.\.)\s*$/.test(s));o===-1?t.push({line:1,severity:"error",message:"The front matter opened here is never closed with ---"}):(t.push(...Sl(r.slice(1,o).join(`
`),1).map(s=>({...s,severity:"warn"}))),n=o+1)}let a=null,i=0;for(let o=n;o<r.length;o++){let s=r[o],l=/^\s{0,3}(`{3,}|~{3,})/.exec(s);if(l){a?l[1][0]===a.mark[0]&&l[1].length>=a.mark.length&&!s.slice(l[0].length).trim()&&(a=null):a={mark:l[1],line:o+1};continue}if(a)continue;let d=/^(#{1,6})\s/.exec(s);if(d){let f=d[1].length;i&&f>i+1&&t.push({line:o+1,severity:"warn",message:`Heading jumps from level ${i} to ${f}`}),i=f}}return a&&t.push({line:a.line,severity:"warn",message:"This code block is never closed, so the rest of the file reads as code"}),t}var Vp=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),yl=new Set(["p","li","td","th","tr","thead","tbody","tfoot","option","optgroup","dt","dd","html","head","body","colgroup","caption","rt","rp"]);function Gp(e){let t=[],r=[],n=/<!--[\s\S]*?(?:-->|$)|<(script|style|textarea|title)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)|<(\/?)([a-zA-Z][\w:-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*?(\/?)>/g;for(let a=n.exec(e);a;a=n.exec(e)){if(a[0].startsWith("<!--")){a[0].endsWith("-->")||t.push({...kr(e,a.index),severity:"error",message:"This comment is never closed"});continue}if(a[1]){new RegExp(`</${a[1]}\\s*>$`,"i").test(a[0])||t.push({...kr(e,a.index),severity:"error",message:`<${a[1].toLowerCase()}> is never closed`});continue}let i=a[3].toLowerCase();if(Vp.has(i)||a[4]==="/")continue;let o=kr(e,a.index);if(!a[2]){r.push({name:i,line:o.line});continue}let s=r.map(l=>l.name).lastIndexOf(i);if(s===-1){t.push({...o,severity:"error",message:`</${i}> closes nothing that is open`});continue}for(let l of r.splice(s).slice(1))yl.has(l.name)||t.push({line:l.line,severity:"warn",message:`<${l.name}> is closed implicitly by </${i}> on line ${o.line}`})}for(let a of r)yl.has(a.name)||t.push({line:a.line,severity:"warn",message:`<${a.name}> is never closed`});return t}function Yp(e,t){let r=`<base href="${E(t)}">`,n=/<head[^>]*>/i.test(e)?e.replace(/<head([^>]*)>/i,`<head$1>${r}`):r+e;return`<iframe class="fe-html-frame" sandbox="allow-same-origin" title="Rendered page" srcdoc="${E(n)}"></iframe>`}var ht=(e,t)=>(r,n)=>{try{return e(r,n)}catch(a){return`<div class="notice fe-ql-note">Could not render this file (${E(Zt(a))}), so here is its text.</div>${ot(r,t)}`}},b1=[{id:"markdown",label:"Markdown",exts:[...Ft],rich:ht((e,t)=>Dt(e,t),"md"),check:Up},{id:"json",label:"JSON",exts:["json","jsonc","json5"],rich:ht(e=>{try{return JSON.parse(e),ss(e)}catch{return ot(e,"jsonc")}},"json"),check:wl},{id:"jsonl",label:"JSON Lines",exts:["jsonl","ndjson"],rich:ht(e=>ds(e),"json"),check:Bp},{id:"yaml",label:"YAML",exts:["yaml","yml"],rich:ht(e=>Wp(e),"yaml"),check:e=>Sl(e)},{id:"html",label:"HTML",exts:["html","htm","xhtml"],rich:ht(Yp,"html"),check:Gp},{id:"notebook",label:"Notebook",exts:["ipynb"],rich:ht((e,t)=>Dt(ll(e),t),"json"),check:wl},{id:"diff",label:"Diff",exts:["diff","patch"],rich:ht(xl,"diff"),check:e=>An(e).problems.map(t=>({...t,severity:"warn"}))}];function mt(e,t,r={}){let n=r.hintHtml??(r.hint?E(r.hint):""),a=(r.actions??[]).map(i=>`<button type="button" class="btn" data-size="sm" data-variant="outline"${i.id?` id="${i.id}"`:""}${i.a?` data-a="${i.a}"`:""} title="${E(i.title)}">${i.icon??""}<span>${E(i.label)}</span></button>`).join("");return`<div class="empty" data-state="${e}"${r.inline?" data-inline":' role="status"'}${r.indent!==void 0?` data-indent style="--depth:${r.indent}"`:""}>`+(r.icon?`<span class="empty-ico">${r.icon}</span>`:"")+`<p class="empty-t">${E(t)}</p>`+(n?`<p class="empty-h">${n}</p>`:"")+(a?`<div class="empty-a">${a}</div>`:"")+"</div>"}var N1=20*1024*1024,P1=5*1024*1024;function Te(e,t,r=0,n=0){let a=r;for(let i=n;i<t;i++){let o=e.indexOf(`
`,a);if(o===-1)return e.length;a=o+1}return a}var F1={saved:`${C.check}Saved`,dirty:'<span class="fe-fe-dot"></span>Edited',busy:"Saving",failed:'<span class="fe-fe-dot"></span>Not saved'};var Xp=20,Qp=80,Zp=60,K1=Vt("bfb-split-v1",Zp,e=>e>=Xp&&e<=Qp);function eh(e,t,r){let n={s:"",o:[]},a=0,i=t.flags.includes("d")?t.flags:t.flags+"d";for(let o of e.s.matchAll(new RegExp(t.source,i))){n.s+=e.s.slice(a,o.index),n.o.push(...e.o.slice(a,o.index));let s=e.o[o.index]??e.o[e.o.length-1]??0;for(let l of r){if(typeof l=="string"){n.s+=l;for(let f=0;f<l.length;f++)n.o.push(s);continue}let d=o.indices[l];d&&(n.s+=e.s.slice(d[0],d[1]),n.o.push(...e.o.slice(d[0],d[1])))}a=o.index+o[0].length}return n.s+=e.s.slice(a),n.o.push(...e.o.slice(a)),n}var th=[[/^[^\S\n]*#{1,6}[^\S\n]+/gm,[]],[/^[^\S\n]*>[^\S\n]?/gm,[]],[/^[^\S\n]*(?:[-*+]|\d+[.)])[^\S\n]+(?:\[[ xX]\][^\S\n]+)?/gm,[]],[/\|/g,[" "]],[/\n/g,[" "]],[/!\[([^\]]*)\]\([^)]*\)/g,[1]],[/\[([^\]]*)\]\([^)]*\)/g,[1]],[/<(https?:\/\/[^>]+)>/g,[1]],[/\[\^[^\]]+\]/g,[]],[/<[^>]+>/g,[]],[/`+/g,[]],[/\*\*|__|~~/g,[]],[/(^|[^\w*])[*_](?=\S)/g,[1]],[/(\S)[*_](?=[^\w*]|$)/g,[1]],[/\s+/g,[" "]]];function Za(e){let t={s:e,o:Array.from({length:e.length},(a,i)=>i)};for(let[a,i]of th)t=eh(t,a,i);let r=t.s.length-t.s.trimStart().length,n=t.s.trim().length;return{s:t.s.slice(r,r+n),o:t.o.slice(r,r+n)}}var Sr=e=>Za(e).s,Ml="script,style,svg,textarea,.fe-md-anchor,.fe-md-code-bar,.fe-md-fnref,.fe-md-fnback,.fe-peek,.fe-fb-meta,.fe-fb-sig,.fe-fb-acts,[hidden]",Ll=(e,t,r)=>[...e.querySelectorAll("[data-sl]")].filter(n=>{let[a,i]=n.dataset.sl.split("-").map(Number);return i>=t&&a<=r});function $l(e){let t="",r=[],n=!0;for(let a of e){let i=document.createTreeWalker(a,NodeFilter.SHOW_TEXT,{acceptNode:o=>o.parentElement?.closest(Ml)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});for(;i.nextNode();){let o=i.currentNode;for(let s=0;s<o.data.length;s++){let l=/\s/.test(o.data[s]);l&&n||(t+=l?" ":o.data[s],r.push([o,s]),n=l)}}!n&&r.length&&(t+=" ",r.push(r[r.length-1]),n=!0)}return{flat:t,at:r}}function El(e,t,r){let n=e.indexOf(t);for(let a=0;a<r&&n!==-1;a++){let i=e.indexOf(t,n+1);if(i===-1)break;n=i}return n}var rh=(e,t)=>{let r=0;for(let n=e.indexOf(t);n!==-1;n=e.indexOf(t,n+1))r++;return r};function Cl(e,t,r,n,a){let i=Ll(e,t,r),o=i.filter(v=>{let[T,L]=v.dataset.sl.split("-").map(Number);return T<=t&&L>=r}),s=o.length?[o[o.length-1]]:i;if(!s.length)return null;let{flat:l,at:d}=$l(s),f=document.createRange(),h=a?Te(a.text,Number(s[0].dataset.sl.split("-")[0])-1):0,c=a&&n?rh(Sr(a.text.slice(h,a.start)),n):0,p=n?El(l,n,c):-1;if(p===-1&&n&&(p=El(l.toLowerCase(),n.toLowerCase(),c)),p===-1)return f.selectNodeContents(s[0]),f;let[g,m]=d[p],[u,x]=d[p+n.length-1];return f.setStart(g,m),f.setEnd(u,x+1),f}var nh="*_~`",Tl=(e,t)=>e.match(new RegExp(`\\${t}+`,"g"))?.length??0;function ah(e,t,r){for(let n=0;n<50;n++){let a=e.slice(t,r);if(e.startsWith("](",r)){let h=e.indexOf(")",r);if(h!==-1){r=h+1;continue}}let i=a.indexOf("]("),o=e.lastIndexOf("[",t-1),s=e.lastIndexOf(`
`,t-1);if(i!==-1&&!a.slice(0,i).includes("[")&&o>s){t=o;continue}let l=h=>nh.includes(e[h]??"\0")&&!(e[h]==="_"&&/\w/.test(e[h-1]??"")&&/\w/.test(e[h+1]??"")),d=e[r],f=e[t-1];if(l(r)&&Tl(a,d)%2){for(;e[r]===d;)r++;continue}if(l(t-1)&&Tl(a,f)%2){for(;e[t-1]===f;)t--;continue}if(l(t-1)&&f===d){t--,r++;continue}break}return[t,r]}function ei(e,t){let r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:o=>o.parentElement?.closest(Ml)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),n=null,a=null;for(;r.nextNode();){let o=r.currentNode;if(!t.intersectsNode(o)){if(n)break;continue}let s=o===t.startContainer?t.startOffset:0,l=o.data.slice(s,o===t.endContainer?t.endOffset:o.data.length);l.trim()&&(n??=[o,s+l.length-l.trimStart().length],a=[o,s+l.trimEnd().length])}if(!n||!a)return null;let i=document.createRange();return i.setStart(...n),i.setEnd(...a),i}var Al=e=>[...e.querySelectorAll(".fe-cl")],Ol=(e,t)=>{let r=Te(e,t),n=e.indexOf(`
`,r);return n===-1?e.length:n};function zl(e,t,r,n){let a=Al(e),i=d=>{let f=0;for(let m=t.indexOf(`
`);m!==-1&&m<d;m=t.indexOf(`
`,m+1))f++;let h=a[f]?.querySelector(".fe-cl-t");if(!h)return null;let c=Math.min(d-Te(t,f),Ol(t,f)-Te(t,f)),p=document.createTreeWalker(h,NodeFilter.SHOW_TEXT),g=null;for(;p.nextNode();){if(g=p.currentNode,c<=g.data.length)return[g,c];c-=g.data.length}return g?[g,g.data.length]:[h,0]},o=i(r),s=i(n);if(!o||!s)return null;let l=document.createRange();return l.setStart(...o),l.setEnd(...s),l}function On(e,t,r){if(r.collapsed)return null;let n=Al(e),a=n.filter(f=>r.intersectsNode(f));if(!a.length)return null;let i=(f,h,c,p)=>{let g=n.indexOf(f),m=Te(t,g),u=Ol(t,g)-m,x=f.querySelector(".fe-cl-t");if(!x||!x.contains(h))return m+(p?u:0);let v=document.createRange();return v.setStart(x,0),v.setEnd(h,c),m+Math.min(v.toString().length,u)},o=a[0],s=a[a.length-1],l=i(o,r.startContainer,r.startOffset,!1),d=i(s,r.endContainer,r.endOffset,!0);return d>l?{start:l,end:d,block:!1}:null}function zn(e,t,r){if(r.collapsed)return null;let n=ei(e,r)??r,a=S=>S.nodeType===1?S:S.parentElement;if(a(n.startContainer)?.closest(".fe-md-fm")||a(n.endContainer)?.closest(".fe-md-fm"))return null;let i=[...e.querySelectorAll("[data-sl]")].filter(S=>n.intersectsNode(S)),o=i[0],s=i[i.length-1];if(!o||!s)return null;let l=Number(o.dataset.sl.split("-")[0]),d=Number(s.dataset.sl.split("-")[1]),f=Te(t,l-1),h=Te(t,d);h>f&&t[h-1]===`
`&&h--;let c={start:f,end:h,block:!0},{flat:p,at:g}=$l(Ll(e,l,d)),m=g.findIndex(([S,y])=>{try{return n.comparePoint(S,y)>=0}catch{return!1}}),u=-1;for(let S=g.length-1;S>=0;S--)try{if(n.comparePoint(g[S][0],g[S][1]+1)<=0){u=S+1;break}}catch{}if(m===-1||u<=m)return c;for(;m<u&&p[m]===" ";)m++;for(;u>m&&p[u-1]===" ";)u--;let x=p.slice(m,u);if(!x)return null;let v=Za(t.slice(f,h)),T=[];for(let S of[v.s,v.s.toLowerCase()]){let y=S===v.s?x:x.toLowerCase();for(let w=S.indexOf(y);w!==-1;w=S.indexOf(y,w+1))T.push(w);if(T.length)break}if(!T.length)return c;let L=T.reduce((S,y)=>Math.abs(y-m)<Math.abs(S-m)?y:S,T[0]),[b,k]=ah(t,f+v.o[L],f+v.o[L+x.length-1]+1);return{start:b,end:k,block:!1}}var ih=0,Er=new Set,Nn=0;function oh(){if(document.visibilityState==="visible")for(let e of Er){if(e.run&&++e.ticks<=3)continue;let t;try{t=!!e.pause?.()}catch{t=!0}if(t){e.run=0;continue}let r=e.run=++ih;e.ticks=1,Promise.resolve().then(()=>e.check(()=>e.run===r&&Er.has(e))).catch(()=>{}).finally(()=>{e.run===r&&(e.run=0)})}}function ti(e,t={}){let r={check:e,pause:t.pause,run:0,ticks:0};return Er.add(r),Nn||(Nn=window.setInterval(oh,2e3)),()=>{Er.delete(r),Er.size||(clearInterval(Nn),Nn=0)}}var Z1=[{key:"bfb-view",does:"Opens the file in its own layout",kind:"choice",choices:["feedback","resumes"],where:"any"},{key:"bfb-tabs",does:"Shows headings as tabs: true, or the level",kind:"choice",choices:["true","false","h1","h2","h3"],where:"any"},{key:"bfb-icon",does:"The file's icon, by the kind of document",kind:"choice",choices:Object.keys(ca),where:"any"},{key:"bfb-color",does:"The icon's colour, when not the kind's own",kind:"choice",choices:Bt,where:"any"},{key:"title",does:"The name shown in lists",kind:"text",where:"notes"},{key:"pinned",does:"Keeps the note on top",kind:"yesno",where:"notes"},{key:"color",does:"The note's dot in lists",kind:"choice",choices:Bt,where:"notes"},{key:"tags",does:"Groups the note with others",kind:"list",where:"notes"},{key:"created",does:"When it was made; newest sort first",kind:"time",where:"notes"},{key:"updated",does:"Moves by itself on every save",kind:"time",where:"notes"},{key:"expires",does:"Moves to Expired after this time",kind:"time",where:"notes"},{key:"remind_at",does:"Rings at this time",kind:"time",where:"notes"},{key:"remind_repeat",does:"How often it rings again",kind:"choice",choices:no,where:"notes"},{key:"remind_on",does:"The device that rings",kind:"choice",choices:ao,where:"notes"},{key:"remind_persist",does:"Rings until you dismiss it",kind:"yesno",where:"notes"},{key:"reminder_id",does:"Written by the app that rings",kind:"auto",where:"notes"},{key:"agent",does:"The agent that wrote it",kind:"text",where:"notes"},{key:"source",does:"Where it was captured from",kind:"text",where:"notes"},{key:"url",does:"The page it was saved from",kind:"text",where:"notes"},{key:"device",does:"The device it was made on",kind:"text",where:"notes"},{key:"pos",does:"Its place, written when you drag it",kind:"auto",where:"notes"}];var fk={yesno:C.circleCheck,choice:C.list,time:C.clock,list:C.tag,text:C.fmtHeading,auto:C.refresh};var O2=ie("bfb-edit-mode-v1"),z2=[{value:"raw",label:"Raw",icon:C.fmtCode,hint:"The text alone"},{value:"split",label:"Split",icon:C.split,hint:"Text beside the rendered view"},{value:"rich",label:"Rich",icon:C.eye,hint:"Rendered; click a block to edit it"}];function Pn(e){return[...e.editableFolders??[],...e.notesRoot?[e.notesRoot]:[]]}function Dn(e,t,r=""){for(let n of t??[]){let a=Qn(n,r);if(a){if(e.startsWith(a+"/"))return a;if(e===a)return a.slice(0,a.lastIndexOf("/"))}}return null}var ph="bfb-phone-url",hh="bfb-phone-on",W2=_r(hh,!1),U2=ie(ph);var ri=()=>/^https?:$/.test(location.protocol);var V2=Vt("bfb-phone-checked-v1",0),G2=10*6e4;function Pl(e,t,r,n={}){return new Promise(a=>{let i=e.slice(0,e.lastIndexOf("/")),o=t&&i.startsWith(t+"/")?"~"+i.slice(t.length):i,s=ri()?"Not allowed on the Mac":n.title??"Allow editing here?",l=ri(),d=document.createElement("div");d.id="fe-allow",d.innerHTML=`<div class="fe-allow-title">${C.lock}${E(s)}</div>
      ${l?`<p>Add <code>${E(o)}</code> on the Mac: Settings, Editing.</p>
      <div class="fe-allow-acts"><button type="button" class="btn" data-variant="solid" data-a="cancel">${C.close}Close</button></div>`:`<p>Saves write to <code>${E(o)}</code>. ${E(n.note??"Each save keeps the old text for 14 days.")}</p>
      <div class="fe-allow-acts"><button type="button" class="btn" data-a="cancel">${C.close}Cancel</button>
      <button type="button" class="btn" data-variant="outline" data-a="file">${C.file}Just this file</button>
      <button type="button" class="btn" data-variant="solid" data-a="folder">${C.folderOpen}Allow folder</button></div>`}`;let f=null,h=nt(d,{kind:"popover",anchor:r,align:n.align??(r.getBoundingClientRect().left<innerWidth/2?"start":"end"),offset:8,role:"dialog",label:s.replace(/\?$/,""),group:"allow",focus:d.querySelector('[data-variant="solid"]'),onClose:()=>a(f)});if(!h.open){a(null);return}d.addEventListener("click",c=>{let p=c.target.closest("[data-a]")?.dataset.a;if(p){if(p!=="cancel"){let g=Wt();g.editableFolders=[...new Set([...g.editableFolders??[],p==="folder"?i:e])],ho(g),f=Dn(e,Pn(g),t)}h.close("pick")}})})}function Dl(){let e=null;return{ask(){e===null&&(e=[],ee.people().then(t=>{e=t}).catch(()=>{}))},now:()=>e??[],async fresh(){return e?.length||(e=await ee.people().catch(()=>[])),e}}}var Il=["due","today","tomorrow"];function ni(e,t,r,n,a=()=>0){let i=/(^|\s)([@#])([\w:.-]*)$/.exec(e.slice(0,t));if(!i)return null;let o=i[3].toLowerCase(),s=i[2]==="@"?[...r,...Il]:n,l=[...new Set(s)].filter(d=>d.toLowerCase().includes(o)&&d.toLowerCase()!==o).map((d,f)=>({x:d,i:f,r:a(d),p:d.toLowerCase().startsWith(o)?0:1})).sort((d,f)=>d.r-f.r||d.p-f.p||d.i-f.i).map(d=>d.x).slice(0,8);return l.length?{from:t-i[3].length-1,sigil:i[2],items:l}:null}function Hl(e,t,r){let n=()=>["user","claude",...[...r.now()].sort((p,g)=>(g.seen??0)-(p.seen??0)).map(p=>"claude:"+p.alias),...t().flatMap(p=>[...p.mentions??[],...p.comments.map(g=>g.author.kind==="agent"?g.author.alias??"":"")])].filter(Boolean),a=p=>{if(p==="user")return"you";if(p==="claude")return"any agent";if(Il.includes(p))return"due date";let g=p.startsWith("claude:")&&r.now().find(m=>m.alias===p.slice(7));return g?`${g.cwd.split("/").pop()||g.cwd} \xB7 ${g.status}`:""},i=()=>t().flatMap(p=>p.tags??[]),o=p=>{if(p==="user"||p==="claude")return 0;let g=p.startsWith("claude:")?r.now().find(m=>m.alias===p.slice(7)):void 0;return g?g.status==="live"?0:1:2},s=null,l=0,d=()=>e.querySelector(".fe-cm-ac"),f=()=>{let p=d();p&&(p.hidden=!0,p.innerHTML=""),s=null},h=p=>{let g=d(),m=ni(p.value,p.selectionStart,n(),i(),o);if(!g||!m){f();return}s=p,l=Math.min(l,m.items.length-1),g.hidden=!1,g.innerHTML=m.items.map((T,L)=>{let b=a(T);return`<div role="option" data-v="${E(T)}" class="${L===l?"on":""}" aria-selected="${L===l}">${E(m.sigil+T)}${b?` <span>${E(b)}</span>`:""}</div>`}).join("");let u=p.getBoundingClientRect(),x=e.getBoundingClientRect();g.style.left=`${u.left-x.left}px`,g.style.width=`${u.width}px`;let v=u.bottom+g.offsetHeight+8<innerHeight;g.style.top=`${v?u.bottom-x.top+4:u.top-x.top-g.offsetHeight-4}px`},c=(p,g)=>{let m=ni(p.value,p.selectionStart,n(),i(),o);m&&(p.setRangeText(m.sigil+g+" ",m.from,p.selectionStart,"end"),f(),p.focus())};return e.addEventListener("input",p=>{let g=p.target;g.dataset?.for&&(g.value.includes("@")&&r.ask(),l=0,h(g))}),e.addEventListener("scroll",f,!0),e.addEventListener("focusout",p=>{p.target===s&&f()}),e.addEventListener("pointerdown",p=>{let g=p.target.closest(".fe-cm-ac [data-v]");g&&s&&(p.preventDefault(),c(s,g.dataset.v))}),{close:f,key(p,g){let m=d();if(!m||m.hidden||s!==g)return!1;let u=m.children.length;return p.key==="ArrowDown"||p.key==="ArrowUp"?(p.preventDefault(),l=(l+(p.key==="ArrowDown"?1:u-1))%u,h(g),!0):p.key==="Enter"||p.key==="Tab"?(p.preventDefault(),c(g,m.children[l].dataset.v),!0):p.key==="Escape"?(p.preventDefault(),p.stopPropagation(),f(),!0):!1}}}var ql='<span class="fe-grip" title="Drag for more room" aria-hidden="true"></span>';var oi=e=>e.kind==="human"?"You":(e.alias||"agent")+(e.role?` \xB7 ${e.role}`:"");function In(e){let t=Date.parse(e);if(!Number.isFinite(t))return"";let r=Math.max(0,(Date.now()-t)/1e3);return r<60?"just now":r<3600?`${Math.floor(r/60)}m`:r<86400?`${Math.floor(r/3600)}h`:r<86400*7?`${Math.floor(r/86400)}d`:new Date(t).toLocaleDateString("en-US",{month:"short",day:"numeric"})}function mh(e){let t=new Date(e+"T00:00:00");return isNaN(t.getTime())?e:t.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function Rl(e){let t=[],r=[],n=()=>{r.length&&(t.push(`<ul>${r.map(o=>`<li>${o}</li>`).join("")}</ul>`),r=[])},a=[],i=()=>{a.length&&(t.push(`<p>${a.join("<br>")}</p>`),a=[])};for(let o of e.split(`
`)){let s=/^\s*[-*]\s+(.*)$/.exec(o);if(s){i(),r.push(Je(s[1],"",{html:!1}));continue}if(n(),!o.trim()){i();continue}a.push(Je(o,"",{html:!1}))}return n(),i(),t.join("")}var ai=(e,t,r,n,a="")=>`
  <div class="fe-cm-box">
    <textarea class="tb" data-for="${E(t)}" rows="2" aria-label="${E(r)}" placeholder="${E(n)}"${e.roomy.has(t)?` style="min-height:${e.roomy.get(t)}"`:""}>${E(e.typed.get(t)??a)}</textarea>${ql}
  </div>`,gt=(e,t="",r="")=>`<div class="fe-cm-state"${t?` title="${E(t)}"`:""}>${C.info}<span>${E(e)}</span>${r}</div>`,se=(e,t,r,n="")=>`<button type="button" class="btn fe-cm-ib" data-icon data-size="sm" data-a="${e}"${n?` data-v="${E(n)}"`:""} title="${E(r)}" aria-label="${E(r)}">${t}</button>`,gh=(e,t,r,n)=>{let a=r.suggestion,i=t.place.offset!==null,o=a.state==="accepted"?a.was??"":i?e.text().slice(t.place.offset,t.place.offset+t.place.length):t.anchor.exact,s=c=>c.length>200?c.slice(0,199)+"\u2026":c,l=`<div class="fe-cm-diff">${o?`<del>${E(s(o))}</del>`:""}${a.replace?`<ins>${E(s(a.replace))}</ins>`:`<i>${a.state==="accepted"?"removed":"remove these words"}</i>`}</div>`;if(a.state!=="pending")return`<div class="fe-cm-sug ${E(a.state)}">${l}<span class="fe-cm-sug-state">${a.state==="accepted"?C.check+"Accepted":C.close+"Rejected"}</span></div>`;let d=i&&t.place.state!=="ambiguous",f=n?`<div data-inset class="bar fe-cm-tools">
      <button type="button" class="btn" data-size="sm" data-a="reject" data-v="${E(r.id)}" title="Keep the text as it is">${C.close}Reject</button>
      <button type="button" class="btn" data-size="sm" data-variant="solid" data-a="accept" data-v="${E(r.id)}"${d?"":" disabled"} title="${d?"Replace the words in the file (a backup is kept)":"The words are no longer in the file, so this cannot be applied"}">${C.check}Accept</button></div>`:"",h=n&&e.refused?.id===r.id?`<p class="fe-cm-sug-msg" role="status">${C.info}<span>${E(e.refused.text)}</span></p>`:"";return`<div class="fe-cm-sug pending">${l}${f}${h}</div>`},ii=e=>`<blockquote class="fe-cm-q">${E(e.length>140?e.slice(0,139)+"\u2026":e)}</blockquote>`,_l=e=>`<div class="fe-cm-on">${ii(e)}${se("attach",C.pickText,"Change these words")}</div>`,jl='<blockquote class="fe-cm-q" data-whole>Whole document</blockquote>';function si(e,t){let r=e.id===t.active,n=e.anchor.spot,a=e.place.state==="moved"&&e.place.offset!==null,i=n&&(!a||n.kind==="el")?n.text:t.said(a?t.text().slice(e.place.offset,e.place.offset+e.place.length):e.anchor.exact),o=(v,T,L)=>r?`<button type="button" class="btn fe-cm-x" data-icon data-size="xs" data-a="${v}" data-v="${E(T)}" aria-label="${E(L)}" title="${E(L)}">${C.close}</button>`:"",s=e.sent&&e.status!=="done"&&!e.comments.some(v=>v.author.kind==="agent"&&Date.parse(v.created)>Date.parse(e.sent.at)),l=[...(e.tags??[]).map(v=>`<span class="chip fe-cm-chip" data-fill data-tone="quiet">#${E(v)}${o("untag",v,`Remove tag ${v}`)}</span>`),s?`<span class="chip fe-cm-chip" data-fill data-tone="quiet" title="To ${E(e.sent.to)}, ${E(In(e.sent.at))}">${C.plane}Sent</span>`:"",e.due?`<span class="chip fe-cm-chip" data-fill data-tone="due">${C.clock}${E(mh(e.due))}${o("undue","","Clear the due date")}</span>`:""].join(""),d=e.comments.map(v=>{let T=r&&v.author.kind==="human"&&!v.deleted,L=t.editing===v.id?`${ai(t,"edit:"+v.id,"Edit comment","",v.text||"")}<div data-inset class="bar fe-cm-tools"><span class="fe-cm-grow"></span>
          <button type="button" class="btn" data-size="sm" data-a="edit-cancel" title="Cancel (Esc)">${C.close}Cancel</button>
          <button type="button" class="btn" data-size="sm" data-variant="solid" data-a="edit-save" data-v="${E(v.id)}" title="Save (\u2318\u21B5)">${C.check}Save</button></div>`:`<div class="fe-cm-tx">${v.deleted?"<i>Deleted</i>":Rl(v.text||"")}</div>`;return`
    <div class="fe-cm-c${v.deleted?" gone":""}" data-c="${E(v.id)}">
      <div class="fe-cm-who"><b class="${v.author.kind}">${v.author.kind==="agent"?C.ai:""}${E(oi(v.author))}</b><time title="${E(Kt(v.created))}">${E(In(v.created))}${v.edited?" \xB7 edited":""}</time>
        ${T&&t.editing!==v.id?`<span class="fe-cm-own">${se("edit",C.edit,"Edit this comment",v.id)}${se("del",C.trash,"Delete this comment",v.id)}</span>`:""}</div>
      ${L}
      ${v.suggestion?gh(t,e,v,r):""}
    </div>`}).join(""),f=e.status==="done"&&e.comments.some(v=>v.suggestion?.state==="accepted"),h=e.place.places?.length??0,c=h?t.placeOf(e).offset:0,p=f?"":e.place.state==="moved"?gt("Words edited","This is how they read now"):e.place.state==="ambiguous"?r&&h?gt(`Place ${e.place.places.indexOf(c)+1} of ${h}`,"",`<span class="fe-cm-spots">${se("spot",C.prev,"Previous place","-1")}${se("spot",C.next,"Next place","1")}<button type="button" class="btn" data-size="sm" data-variant="outline" data-a="spot-keep" title="The comment belongs here">${C.check}This one</button></span>`):gt(h?`In ${h} places`:"In several places"):e.place.state==="detached"?gt("Words gone"):t.onPage(e.id)==="gone"?gt("Not on the page now"):t.onPage(e.id)==="hidden"?gt("Hidden on the page","In a closed tab, menu or section"):"",g=e.status==="done",m=`<span class="fe-cm-status" data-state="${g?"done":"open"}" role="img" aria-label="${g?"Done":"Open"}" title="${g?"Done":"Open"}">${g?C.circleCheck:C.circleDashed}</span>`,u=r?`
    ${ai(t,e.id,"Reply",g?"Reply to reopen\u2026":"Reply\u2026 @ to mention, # to tag")}
    <div data-inset class="bar fe-cm-tools">
      ${m}${g?se("reopen",C.reset,"Reopen this thread (\u2318\u21E7\u21B5)"):se("done",C.check,"Mark done (\u2318\u21E7\u21B5)")}
      ${t.dueOpen===e.id?`<input type="date" class="tb fe-cm-date" data-size="sm" data-a="due-in" aria-label="Due date" value="${E(e.due??"")}">`:se("due",C.clock,"Set a due date")}
      ${se("link",C.link,"Copy a link to this thread")}
      <span class="fe-cm-grow"></span>
      <span class="fe-cm-grp" role="group" aria-label="For an agent">
        ${se("brief",C.bot,"Copy as a brief for an agent")}
        ${se("send-agent",C.plane,"Send to an agent \xB7 It wakes and answers in this thread")}
      </span>
      <button type="button" class="btn" data-icon data-size="sm" data-variant="solid" data-a="reply" title="Reply (\u2318\u21B5)" aria-label="Reply">${C.send}</button>
    </div>`:"",x=!!e.anchor.whole;return`<article class="fe-cm-th card${r?" on":""}${t.picking===e.id?" picking":""}" data-id="${E(e.id)}" tabindex="0" aria-label="${x?"Comment on the whole document":`Comment on: ${E(i.slice(0,80))}`}">
    ${x?(r?"":m)+jl:r?f?ii(i):_l(i):m+ii(i)}${p}${d}
    ${l?`<div class="fe-cm-chips">${l}</div>`:""}${u}</article>`}var Fl=e=>e.draft?`<form class="fe-cm-th card fe-cm-new on${e.picking==="new"?" picking":""}" data-new aria-label="New comment">
    ${e.draft.whole?jl:_l(e.draft.quote)}
    ${e.draft.block?gt("On the whole block","These words could not be placed exactly, so the comment covers the whole block."):""}
    ${ai(e,"new","New comment","Comment\u2026 @ to mention, # to tag")}
    <div data-inset class="bar fe-cm-tools"><span class="fe-cm-grow"></span>
      <button type="button" class="btn" data-size="sm" data-a="cancel" title="Cancel (Esc)">${C.close}Cancel</button>
      <button type="submit" class="btn" data-size="sm" data-variant="solid" data-a="post" title="Comment (\u2318\u21B5)">${C.comment}Comment</button></div>
  </form>`:"";var Kl="bfb-going";var uh=()=>{};function Bl(){dispatchEvent(new Event(Kl)),uh()}var ES=tt("bfb-doc-tab-level-v1",{},e=>!!e&&typeof e=="object");var li=null,vh=()=>li&&li.md.isConnected?li:null;function Wl(e){Bl();let t=vh();if(!t||!e)return!1;let r=t.parts.findIndex(n=>n.els.some(a=>a===e||a.contains(e)));return r<0||r===t.at?!1:(t.show(r),!0)}function Ul(e){let t=()=>e.raw?.()?".fe-cl":"[data-sl]",r=new Map,n="",a=(k,S)=>{let y=1;for(let w=k.indexOf(`
`);w!==-1&&w<S;w=k.indexOf(`
`,w+1))y++;return y},i=(k,S)=>{let y=e.text();if(e.raw?.())return zl(e.page,y,k,k+S);let w=y.slice(k,k+S),$=a(y,k);return Cl(e.page,$,$+(w.match(/\n/g)?.length??0),Sr(w),{text:y,start:k})},o=CSS.highlights,s=window.Highlight,l=k=>{r.clear(),e.page.querySelectorAll("[data-cm]").forEach(w=>w.removeAttribute("data-cm"));let S=[],y=[];for(let w of e.threads()){let $=e.placeOf(w);if($.offset===null||$.line===null)continue;let z=i($.offset,$.length);if(!z)continue;if(r.set(w.id,z),w.status==="done"){y.push(z);continue}S.push(z);let N=(z.startContainer.nodeType===1?z.startContainer:z.startContainer.parentElement)?.closest(t());N&&(N.dataset.cm=String(Number(N.dataset.cm||0)+1))}if(o&&s){o.set("bfb-cm",new s(...S)),o.set("bfb-cm-done",new s(...y));let w=k?i(k.start,k.end-k.start):r.get(e.active());w?o.set("bfb-cm-on",new s(w)):o.delete("bfb-cm-on"),o.delete("bfb-cm-hover"),n=""}},d=k=>{let S=k&&r.get(k.id),y=!S&&k?.place.near!==void 0?i(k.place.near,1):null,w=S??y;if(!w)return;Wl(w.startContainer);let $=w.getBoundingClientRect(),z=e.page.getBoundingClientRect();($.top<z.top+40||$.bottom>z.bottom-40)&&e.page.scrollBy({top:$.top-z.top-z.height/3,behavior:Me()?"auto":"smooth"});let N=y&&(y.startContainer.nodeType===1?y.startContainer:y.startContainer.parentElement)?.closest(t());N&&Kr(N)},f=(k,S)=>{let y=document.caretRangeFromPoint?.(k,S);if(!y)return"";for(let[w,$]of[...r].sort(([z],[N])=>Number(h(z))-Number(h(N))))try{if($.isPointInRange(y.startContainer,y.startOffset))return w}catch{}return""},h=k=>e.threads().find(S=>S.id===k)?.status==="done",c=3e3,p=document.createElement("div");p.className="fe-cm-peek",p.setAttribute("role","tooltip"),p.hidden=!0,(e.page.closest("#fe")??document.body).appendChild(p);let g=0,m=0,u=()=>{clearTimeout(g),clearTimeout(m),g=0,p.hidden=!0,delete p.dataset.id},x=k=>{let S=e.threads().find(Q=>Q.id===k),y=r.get(k);if(!S||!y||k===e.active())return;let w=S.comments.find(Q=>!Q.deleted);if(!w)return;let $=S.comments.filter(Q=>!Q.deleted).length-1;p.innerHTML=`<div class="fe-cm-who"><b class="${w.author.kind}">${w.author.kind==="agent"?C.ai:""}${E(oi(w.author))}</b><time>${E(In(w.created))}</time></div><div class="fe-cm-peek-tx">${E((w.text||"").slice(0,220))}${(w.text||"").length>220?"\u2026":""}</div>`+($>0?`<div class="fe-cm-peek-more">${$} more repl${$===1?"y":"ies"}</div>`:""),p.dataset.id=k,p.hidden=!1;let z=y.getClientRects()[0]??y.getBoundingClientRect(),N=p.offsetWidth,K=p.offsetHeight,F=Math.min(Math.max(8,z.left),innerWidth-N-8),X=z.top-K-8>=8?z.top-K-8:z.bottom+8;p.style.transform=`translate(${Math.round(F)}px, ${Math.round(X)}px)`},v=()=>{clearTimeout(m),m=window.setTimeout(()=>{p.matches(":hover")||u()},250)};p.addEventListener("click",()=>{let k=p.dataset.id;u(),k&&e.open(k)}),p.addEventListener("mouseenter",()=>clearTimeout(m)),p.addEventListener("mouseleave",v),e.page.addEventListener("scroll",u,{passive:!0,signal:e.signal});let T=0,L=null;return e.page.addEventListener("mousemove",k=>{L={x:k.clientX,y:k.clientY},!(T||!r.size)&&(T=requestAnimationFrame(()=>{T=0;let S=f(k.clientX,k.clientY);if(S===n||!o||!s)return;n=S;let y=S&&S!==e.active()?r.get(S):void 0;y&&o.set("bfb-cm-hover",new s(y)),e.page.classList.toggle("fe-cm-pointing",!!y),clearTimeout(g),y?(clearTimeout(m),p.dataset.id!==S&&(p.hidden=!0,g=window.setTimeout(()=>{L&&f(L.x,L.y)===S&&x(S)},c))):p.hidden||v()}))},{signal:e.signal}),e.page.addEventListener("mouseleave",()=>{n="",L=null,e.page.classList.remove("fe-cm-pointing"),clearTimeout(g),p.hidden||v()},{signal:e.signal}),{draw:l,goTo:d,readingBlock:()=>{let k=document.activeElement?.closest(t());if(k&&e.page.contains(k))return k;let S=e.page.getBoundingClientRect().top+8;return[...e.page.querySelectorAll(t())].find(y=>!y.querySelector(t())&&y.getBoundingClientRect().bottom>S&&y.textContent.trim())??null},hidePeek:u,countAt(k){let S=k.target,y=S.closest("[data-cm]");return!y||!(k.clientX>y.getBoundingClientRect().right-4||S.closest(".fe-cl-n"))?"":[...r].find(([w,$])=>!h(w)&&y.contains($.startContainer))?.[0]??""},at:f,remove:()=>p.remove()}}var Vl=e=>!!e&&!e.deleted&&(!e.comments||e.comments.some(t=>!t.deleted));function Gl(e){let t=[],r=[],n=!1,a="",i=!1,o=null,s="",l=new Set,d=e.href+".bfb.json",f=()=>kt(d).then(Qo,()=>""),h=0,c=m=>{h++,m.companion&&(d=jt(m.companion)),m.stamp!==void 0&&(o=m.stamp);let u=m.threads.flatMap(x=>x.comments.filter(v=>!l.has(v.id)&&v.author.kind==="agent").map(v=>v.author));n&&u.length&&e.status(`New reply from ${u[u.length-1].alias}`),m.threads.forEach(x=>x.comments.forEach(v=>l.add(v.id))),t=m.threads.filter(Vl),a="",n=!0,e.taken()},p=new Map,g=m=>{if(m.op!=="new"&&m.op!=="reply")return m;let u=JSON.stringify(m);return p.has(u)||p.set(u,"c-"+[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,"0")).join("")),{...m,cid:p.get(u)}};return{get threads(){return t},get notes(){return r},get loaded(){return n},get failed(){return a},forget(){n=!1,a=""},async load(){let m=e.root();if(!m)return n=!0,e.draw(),!1;s=e.text();let u=h;try{let x=await ee.commentsRead(m,e.rel());if(u!==h)return!1;c(x),r=x.notes}catch(x){o=await f(),a=me(x,"Reading the comments"),n=!0}return e.draw(),!0},async write(m,u){let x=e.root();if(!x||i)return null;i=!0;try{let v=await ee.commentsWrite(x,e.rel(),m.map(g));m.forEach(L=>p.delete(JSON.stringify(L))),c(v);let T=v.notes.filter(L=>!r.includes(L)&&!L.startsWith("git: "));return T.length&&e.status(T.join("; ")),s=e.text(),v}catch(v){return e.status(me(v,`Saving the ${u.toLowerCase()}`)),null}finally{i=!1,e.draw()}},async accept(m,u,x){let v=e.root();if(!v||i||!m.comments.find(b=>b.id===u)?.suggestion||m.place.offset===null)return;if(e.editing?.()){x("The file is open in the editor. Press Done there, then accept.");return}let T=e.text(),L;try{L=await ee.fileRead(v,e.rel())}catch(b){x(me(b,"Applying the suggestion"));return}if(L.text!==T){x("The file changed on disk since this page loaded it. Reload, then accept again.");return}if(!i){i=!0;try{let b=m.place.offset,k=await ee.suggestAccept(v,e.rel(),{thread:m.id,comment:u,start:b,end:b+m.place.length,expectMtime:L.mtime});e.edited?.(k.text),c(k),s=e.text(),e.status("Suggestion applied; the old text is in the backups")}catch(b){x(me(b,"Applying the suggestion"));return}finally{i=!1}e.draw()}},async moved(){return await f()!==o||e.text()!==s},unsettled:()=>!e.root()||o===null||i}}function Yl(e){let t=()=>{let s=window.getSelection();if(!s||!s.rangeCount||s.isCollapsed)return null;let l=s.getRangeAt(0),d=e.view?.(),f=d?.contains(l.startContainer)?d:e.page;if(f===e.page&&(e.page.style.display==="none"||!e.page.contains(l.startContainer)))return null;if(f===e.page&&e.raw?.()){let p=On(e.page,e.text(),l);return p?{span:p,range:l}:null}let h=ei(f,l)??l,c=zn(f,e.text(),h);return c?{span:c,range:h}:null},r=document.createElement("div");r.className="fe-cm-pick",r.setAttribute("role","status"),r.hidden=!0,r.innerHTML=`${C.pickText}<span>Select the new words</span><button type="button" class="btn" data-size="sm" title="Leave it where it is (Esc)">${C.close}Cancel</button>`,(document.getElementById("fe")??document.body).appendChild(r),r.querySelector("button").addEventListener("click",()=>e.cancel());let n=document.createElement("button");n.type="button",n.id="fe-cm-add",n.className="btn",n.hidden=!0;function a(){n.toggleAttribute("data-picking",e.picking()),n.title=e.picking()?"Put the comment here (\u21B5)":"Comment on the selection",n.innerHTML=e.picking()?`${C.check}Use these words`:`${C.comment}Comment`}a(),(document.getElementById("fe")??document.body).appendChild(n),n.addEventListener("pointerdown",s=>s.preventDefault()),n.addEventListener("click",()=>e.use()),document.addEventListener("keydown",s=>{!e.picking()||s.key!=="Enter"||s.isComposing||s.target.closest?.("textarea, input, button")||!t()||(s.preventDefault(),s.stopPropagation(),e.use())},{capture:!0,signal:e.signal});let i=0,o=()=>{clearTimeout(i),i=window.setTimeout(()=>{let s=t();if(!s){n.hidden=!0;return}let l=s.range.getClientRects(),d=l[l.length-1]??s.range.getBoundingClientRect(),f=(e.page.contains(s.range.startContainer)?e.page:e.view()).getBoundingClientRect();if(d.bottom<f.top||d.top>f.bottom){n.hidden=!0;return}n.hidden=!1,n.style.top=`${Math.max(8,d.top-n.offsetHeight-6)}px`,n.style.left=`${Math.min(innerWidth-n.offsetWidth-8,Math.max(8,d.right-n.offsetWidth/2))}px`},120)};return document.addEventListener("selectionchange",o,{signal:e.signal}),e.page.addEventListener("scroll",()=>{n.hidden=!0,o()},{passive:!0,signal:e.signal}),{selected:t,hide(){n.hidden=!0},ask(){e.page.classList.add("fe-cm-picking"),r.hidden=!1;let s=e.page.getBoundingClientRect();r.style.left=`${s.left+(s.width-r.offsetWidth)/2}px`,r.style.top=`${s.top+12}px`,Fr(r),a()},stop(){r.hidden=!0,e.page.classList.remove("fe-cm-picking"),n.hidden=!0,a()},remove(){r.remove(),n.remove()}}}async function di(e,t,r){let n=await r.peers.fresh(),a=(t.mentions??[]).map(d=>d.replace(/^claude:/i,"")).filter(d=>!["user","owner","claude"].includes(d.toLowerCase())),i=[...new Set([...a,...n.map(d=>d.alias)])],o=document.createElement("div");o.className="fe-ctx fe-cm-send",o.innerHTML=(i.length?'<div class="sect fe-ctx-h" data-level="group">Send to</div>'+i.map(d=>`<div class="row fe-ctx-item" data-to="${E(d)}" role="menuitem">${C.bot}<span>${E(d)}</span>${a.includes(d)?'<span class="fe-ctx-key">mentioned</span>':""}</div>`).join(""):'<div class="row fe-ctx-item" aria-disabled="true"><span>No agents are running</span></div>')+`<div class="row fe-ctx-item" data-fresh role="menuitem" title="Claude, in this file's project">${C.terminal}<span>New session</span></div>`,(document.getElementById("fe")??document.body).append(o);let s=e.getBoundingClientRect(),l=nt(o,{kind:"popover",place:"point",point:{x:s.left,y:s.bottom+4},origin:e,role:"menu",group:"menu",onClose:()=>o.remove()});o.addEventListener("click",d=>{if(d.target.closest("[data-fresh]")){l.close("pick"),bh(t,r);return}let f=d.target.closest("[data-to]")?.dataset.to;if(!f)return;l.close("pick");let h=r.root();h&&(r.status(`Sending to ${f}\u2026`),ee.sendThread(h,r.rel(),t.id,f).then(()=>r.status(`Sent to ${f}, which wakes it if idle. Its answer appears in this thread.`),c=>r.status(me(c,`Sending to ${f}`))))})}async function bh(e,t){let r=await ee.projectOf(t.path).catch(()=>null)??t.path.slice(0,t.path.lastIndexOf("/"));chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:"com.better_file_browser.ghostty",payload:{action:"answer",cwd:r,run:"clo",doc:t.path,thread:e.id}},n=>{if(chrome.runtime.lastError||!n?.ok||!n.response?.success){t.status(`Could not start a session${n?.response?.error?`: ${n.response.error}`:""}`);return}t.status(`Session started in ${r.split("/").pop()}`),t.sent([{op:"sent",thread:e.id,to:"a new session"}])})}function Jl(e,t,r){return{exact:e.slice(t,r),prefix:e.slice(Math.max(0,t-32),t),suffix:e.slice(r,r+32),start:t}}function xh(e,t){let r=0;for(;r<e.length&&r<t.length&&e[e.length-1-r]===t[t.length-1-r];)r++;return r}function wh(e,t){let r=0;for(;r<e.length&&r<t.length&&e[r]===t[r];)r++;return r}function Xl(e,t){if(!t.exact)return null;let r=null,n=0;for(let a=0;a<500;a++){let i=e.indexOf(t.exact,n);if(i<0)break;let o=e.slice(Math.max(0,i-32),i),s=e.slice(i+t.exact.length,i+t.exact.length+32),l=1-Math.min(1,Math.abs(i-t.start)/Math.max(1,e.length)),d=xh(o,t.prefix)+wh(s,t.suffix)+l;(!r||d>r.score)&&(r={start:i,score:d}),n=i+1}return r&&{start:r.start,end:r.start+t.exact.length}}var yh=new Set(["script","style","template","noscript","title","textarea"]),kh=/[\s­​-‍⁠﻿]/,ci={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0",mdash:"\u2014",ndash:"\u2013",hellip:"\u2026",lsquo:"\u2018",rsquo:"\u2019",ldquo:"\u201C",rdquo:"\u201D",copy:"\xA9",reg:"\xAE",trade:"\u2122",times:"\xD7",middot:"\xB7",bull:"\u2022",deg:"\xB0",larr:"\u2190",rarr:"\u2192",uarr:"\u2191",darr:"\u2193",check:"\u2713",shy:"\xAD"};function ed(e){if(e[0]==="#"){let t=/^#x/i.test(e)?parseInt(e.slice(2),16):parseInt(e.slice(1),10);return t>0&&t<=1114111?String.fromCodePoint(t):""}if(!(e in ci)){let t=typeof DOMParser>"u"?"":new DOMParser().parseFromString(`&${e};`,"text/html").body.textContent??"";ci[e]=t.startsWith("&"+e)?"":t}return ci[e]}function*fi(e){let t=/<!--[\s\S]*?(?:-->|$)|<!\[CDATA\[[\s\S]*?(?:\]\]>|$)|<[!?][^>]*>|<(\/?)([a-zA-Z][^\s/>]*)(?:[^>"']|"[^"]*"|'[^']*')*>/g,r=0;for(let n=t.exec(e);n;n=t.exec(e)){if(n.index>r&&(yield{text:[r,n.index]}),r=t.lastIndex,!n[2]||n[1])continue;let a=n[2].toLowerCase();if(yield{tag:{tag:a,start:n.index,end:r}},yh.has(a)){let i=new RegExp(`</${a}\\s*>`,"ig");i.lastIndex=r,r=i.exec(e)?i.lastIndex:e.length,t.lastIndex=r}}r<e.length&&(yield{text:[r,e.length]})}function td(e){let t=[],r=[],n=[];for(let a of fi(e))if("text"in a)for(let i=a.text[0];i<a.text[1];i++){let o=e[i],s=i+1;if(o==="&"){let l=/^&(#[xX]?[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/.exec(e.slice(i,i+34)),d=l?ed(l[1]):"";d&&(o=d,s=i+l[0].length)}for(let l of o)for(let d of l.split(""))kh.test(d)||(t.push(d),r.push(i),n.push(s));i=s-1}return{s:t.join(""),o:r,e:n}}function rd(e,t){let r=Xl(e.s,t);return r&&{start:e.o[r.start],end:e.e[r.end-1]}}function nd(e,t,r){let n=e.o.findIndex(i=>i>=t);if(n>0&&e.e[n-1]>t&&n--,n<0)return null;let a=n;for(;a<e.o.length&&e.o[a]<t+r;)a++;return a>n?Jl(e.s,n,a):null}function ad(e){let t=[];for(let r of fi(e))"tag"in r&&t.push(r.tag);return t}var Ql=(e,t)=>{let r=new RegExp(`\\s${t}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,"i").exec(e);return r?r[1]??r[2]??r[3]??"":""};function id(e,t){let r=ad(e).filter(i=>i.tag===t.tag);if(t.nth!==void 0&&r.length===t.of&&r[t.nth])return Zl(r[t.nth]);let n=/#([\w-]+)$/.exec(t.path??"")?.[1],a=r.filter(i=>{let o=e.slice(i.start,i.end);return n?Ql(o,"id")===n:!!t.text&&["alt","aria-label","title","src","placeholder"].some(s=>{let l=Ql(o,s);return!!l&&(l===t.text||l.split(/[?#]/)[0].endsWith("/"+t.text))})});return a.length===1?Zl(a[0]):null}var Zl=e=>({start:e.start,end:e.end});function od(e,t){let r=ad(e),n=r.find(i=>i.start===t)??r.find(i=>i.start<=t&&t<i.end);if(!n)return null;let a=r.filter(i=>i.tag===n.tag);return{tag:n.tag,nth:a.indexOf(n),of:a.length}}function sd(e){let t="";for(let r of fi(e))t+="text"in r?e.slice(r.text[0],r.text[1]).replace(/&(#[xX]?[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g,(n,a)=>ed(a)||n):/^(br|p|div|li|tr|td|th|h[1-6]|section|article|dt|dd)$/.test(r.tag.tag)?" ":"";return t.replace(/\s+/g," ").trim()}var Tr="bfb-page",It=e=>({type:Tr,...e});var Hn=1e3;function Sh(e,t,r,n){let{spot:a}=r.anchor,i=r.place.offset,o={id:r.id,look:n,...a?.hash?{hash:a.hash}:{}};if(i!==null){let s=a?.kind==="el"?null:nd(t,i,r.place.length);if(s)return{...o,quote:s};let l=od(e,i);return l&&{...o,el:{...l,path:a?.path,fx:a?.fx??0,fy:a?.fy??0}}}return r.anchor.exact||!a?null:a.quote?{...o,quote:a.quote}:a.kind==="el"?{...o,el:a}:null}function Eh(e,t,r){if(r.kind==="el"){let a=id(e,r);return a&&a.end-a.start<=Hn?a:null}let n=r.quote&&rd(t,r.quote);return n?(n.end-n.start>Hn&&(n.end=[...t.e].reverse().find(a=>a<=n.start+Hn)??n.start+Hn),n):null}function ld(e){let t=null,r="",n=()=>((!t||r!==e.text())&&(r=e.text(),t=td(r)),t),a=[],i=!1,o=new Set,s=new Set,l=null,d=null,f=c=>e.target()?.postMessage(It(c),"*"),h=new AbortController;return addEventListener("message",c=>{let p=c.data;p?.type!==Tr||!c.source||c.source!==e.target()||(p.k==="ready"?(i=!1,e.picking(!1),f({k:"hello"}),f({k:"draw",marks:a}),d&&(f({k:"scroll",x:d.x,y:d.y}),d=null)):p.k==="comment"&&p.spot?e.comment({spot:p.spot,span:Eh(e.text(),n(),p.spot)}):p.k==="open"?e.open(String(p.id)):p.k==="picking"?e.picking(!!p.on):p.k==="scrolled"?l={x:Number(p.x)||0,y:Number(p.y)||0}:p.k==="seen"&&Array.isArray(p.found)&&Array.isArray(p.hidden)&&(o=new Set(p.found),s=new Set(p.hidden),i=!0,e.seen()))},{signal:h.signal}),f({k:"hello"}),{draw:(c,p)=>{a=c.map(({t:g,look:m})=>Sh(e.text(),n(),g,m)).filter(g=>!!g),p&&a.push(p),f({k:"draw",marks:a})},reveal:c=>f({k:"reveal",id:c}),take:()=>f({k:"take"}),stop:()=>f({k:"stop"}),state:c=>i?s.has(c)?"hidden":o.has(c)?"shown":"gone":"unknown",markFor:({spot:c})=>({id:"draft",look:"on",...c.kind==="words"&&c.quote?{quote:c.quote}:{el:c}}),keepPlace:()=>{d=l},close:()=>{f({k:"bye"}),h.abort()}}}var Th=[{id:"open",label:"Open",icon:C.circle,hint:"Threads still open"},{id:"me",label:"For me",icon:C.at,hint:"Threads waiting on you"},{id:"done",label:"Done",icon:C.check,hint:"Closed threads"},{id:"all",label:"All",icon:C.stack,hint:"Every thread"}];function pi(e){if(e.status==="done"||!e.comments.length)return!1;if(e.comments[e.comments.length-1].author.kind==="agent")return!0;let r=-1;return e.comments.forEach((n,a)=>{n.author.kind==="human"&&(r=a)}),e.comments.slice(r+1).some(n=>/(^|\s)@(user|owner)\b/i.test(n.text||""))}function dd(e,t,r){let{store:n,typed:a,roomy:i,said:o,placeOf:s}=r,l=()=>n.threads.filter(c=>t.filter==="all"?!0:t.filter==="done"?c.status==="done":t.filter==="me"?pi(c):c.status!=="done"),d=()=>n.threads.length?mt("filtered","Nothing here",{icon:C.comment,actions:[{a:"show-all",label:"Show all",title:"Show every thread, open and done"}]}):mt("empty","No comments yet",{icon:C.comment,hintHtml:e.local?"Pick a spot,<br>then click or drag a box":t.link?"Select words on the page,<br>or pick a spot":document.documentElement.classList.contains("bfb-web")?"Select some text,<br>then tap Comment":"Select some text,<br>then press <kbd>c</kbd>"}),f=c=>c==="new"?!!t.draft:c.startsWith("edit:")?t.editing===c.slice(5):!0;return{paint:()=>{let c=document.activeElement,p=c&&e.box.contains(c)&&c.dataset.for?{id:c.dataset.for,s:c.selectionStart,e:c.selectionEnd}:null;e.box.querySelectorAll("textarea[data-for]").forEach(b=>{let k=b.dataset.for;b.value&&f(k)?a.set(k,b.value):a.delete(k),b.style.minHeight&&f(k)?i.set(k,b.style.minHeight):i.delete(k)});let g=e.box.querySelector(".fe-cm-list")?.scrollTop??0;if(!e.root()){e.box.innerHTML=mt("empty","Comments are saved beside this file",{icon:C.lock,actions:[{a:"allow",label:"Allow this folder",title:"Let comments be written in this folder"}]});return}if(!n.loaded){e.box.innerHTML=mt("loading","Loading comments\u2026");return}if(n.failed){e.box.innerHTML=mt("failed","Comments could not be read",{icon:C.info,hint:n.failed,actions:[{a:"retry",label:"Try again",title:"Read the comments again"}]});return}let u={active:t.active,editing:t.editing,dueOpen:t.dueOpen,picking:t.picking,draft:t.draft,refused:t.refused,typed:a,roomy:i,text:e.text,said:o,placeOf:s,onPage:b=>t.link?.state(b)??"unknown"},x=l(),v=t.filter==="done"||t.filter==="all"?[["",x]]:[["",x.filter(b=>b.place.state==="anchored"||b.place.state==="ambiguous"||b.place.state==="page"||b.place.state==="doc")],["Moved",x.filter(b=>b.place.state==="moved")],["Words gone",x.filter(b=>b.place.state==="detached")]],T=t.filter==="open"?n.threads.filter(b=>b.status==="done"):[],L=b=>n.threads.filter(k=>b==="all"?!0:b==="done"?k.status==="done":b==="me"?pi(k):k.status!=="done").length;if(e.box.innerHTML=`
      <div class="fe-cm-top">
        <div class="fe-cm-filters" role="tablist">${Th.map(b=>`<button type="button" role="tab" data-f="${b.id}" class="${b.id===t.filter?"on":""}" aria-selected="${b.id===t.filter}" title="${b.hint}">${b.icon}<span class="fe-cm-fl">${b.label}</span><span class="fe-cm-fn">${L(b.id)||""}</span></button>`).join("")}</div>
        ${se("whole",C.file,"Comment on the whole document")}
        ${x.length?se("brief-all",C.bot,"Copy the threads shown as a brief"):""}
      </div>
      <div class="fe-cm-list">
        ${Fl(u)}
        ${n.notes.map(b=>`<p class="fe-cm-note">${E(b)}</p>`).join("")}
        ${x.length||t.draft?"":d()}
        ${v.filter(([,b])=>b.length).map(([b,k])=>`${b?`<h4 class="sect fe-cm-group" data-level="group">${b} <span>${k.length}</span></h4>`:""}${k.map(S=>si(S,u)).join("")}`).join("")}
        ${T.length?`<details class="fe-cm-done"${T.some(b=>b.id===t.active)?" open":""}><summary class="sect fe-cm-group" data-level="group">${Qt}Done <span>${T.length}</span></summary>${T.map(b=>si(b,u)).join("")}</details>`:""}
      </div>
      <div class="fe-cm-ac" role="listbox" hidden></div>`,e.box.querySelector(".fe-cm-list").scrollTop=g,r.closeWords(),p){let b=e.box.querySelector(`textarea[data-for="${CSS.escape(p.id)}"]`);b&&(b.focus({preventScroll:!0}),b.setSelectionRange(p.s,p.e))}},visible:l}}var Mr=e=>e.whole?{whole:!0}:{...e.start>=0?{start:e.start,end:e.end}:{},...e.spot?{spot:e.spot}:{}};function cd(e,t,r){let{store:n,typed:a,said:i,paint:o,redraw:s,focusThread:l}=r,{write:d}=n,f=`bfb-cm-typed:${e.path}`,h=!1,c=()=>{if(!h){h=!0;try{let w=JSON.parse(sessionStorage.getItem(f)??"null");if(sessionStorage.removeItem(f),!w)return;w.typed.forEach(([$,z])=>a.set($,z)),w.parked.forEach(([$,z])=>u.set($,z)),w.draft&&(t.draft=w.draft,e.reveal())}catch{}}},p=()=>{if(e.box.querySelectorAll("textarea[data-for]").forEach(w=>{w.value&&a.set(w.dataset.for,w.value)}),!(!a.size&&!u.size&&!t.draft))try{sessionStorage.setItem(f,JSON.stringify({typed:[...a],parked:[...u],draft:t.draft}))}catch{}};window.addEventListener("pagehide",p,{signal:e.signal});let g=()=>{let w=e.box.querySelector('textarea[data-for="new"]');w?.focus(),w?.setSelectionRange(w.value.length,w.value.length)},m=async w=>{if(!e.root()){if(!await e.allow())return;n.forget(),r.load()}if(!t.draft||x(t.draft)!==x(w)){a.delete("new");let $=u.get(x(w));$!==void 0&&a.set("new",$)}u.delete(x(w)),t.draft={...w,quote:v(w)},t.active="",r.stopPick(),window.getSelection()?.removeAllRanges(),r.words.hide(),e.reveal(),o(),s(),e.box.querySelector(".fe-cm-new")?.scrollIntoView({block:"nearest"}),g()},u=new Map,x=w=>w.whole?"whole":`${w.start}:${w.end}${w.spot?`:${w.spot.kind}:${w.spot.path??w.spot.text}`:""}`,v=w=>w.whole?"":w.spot?.text||i(e.text().slice(w.start,w.end)),T=(w=!1)=>{let $=e.box.querySelector('textarea[data-for="new"]')?.value??a.get("new")??"";t.draft&&(w&&$.trim()?(u.set(x(t.draft),$),e.status("Comment put away. Select the same words and press c to pick it up")):u.delete(x(t.draft))),t.draft=null,a.delete("new"),r.stopPick(),o(),s()},L=async()=>{if(!t.draft)return;let w=t.draft,$=e.box.querySelector('textarea[data-for="new"]'),z=($?.value??"").trim();if(!z){$?.focus();return}let N=await d([{op:"new",...Mr(w),text:z}],"Comment");if(!N)return;t.draft=null,a.delete("new");let K=N.results?.[0]?.thread;K?(t.filter==="done"&&(t.filter="open"),l(K)):o()},b=async(w,$=!1)=>{let z=n.threads.find(G=>G.id===w);if(!z)return;let N=e.box.querySelector(`textarea[data-for="${CSS.escape(w)}"]`),K=(N?.value??"").trim(),F=[],X=z.status!=="done";if($?F.push({op:z.status==="done"?"reopen":"done",thread:w,text:K}):K&&F.push({op:z.status==="done"?"reopen":"reply",thread:w,text:K}),!F.length){N?.focus();return}N&&(N.value=""),a.delete(w);let Q=new Set(z.comments.map(G=>G.id)),_e=$&&X&&(t.filter==="open"||t.filter==="me")?e.box.querySelector(`.fe-cm-th[data-id="${CSS.escape(w)}"]`):null;if(_e&&await No(_e),!await d(F,"Reply")){a.set(w,K),o();return}let he=n.threads.find(G=>G.id===w)?.comments.filter(G=>!Q.has(G.id))??[];for(let G of he){let je=e.box.querySelector(`.fe-cm-c[data-c="${CSS.escape(G.id)}"]`);je&&Fr(je)}if($&&X&&(t.filter==="open"||t.filter==="me")){t.active="",o(),s(),e.box.querySelector(".fe-cm-list > .fe-cm-th, .fe-cm-done > summary")?.focus({preventScroll:!0}),e.toast?.("Marked done",6e3,{label:"Undo",run:()=>{if(n.threads.find(G=>G.id===w)?.status!=="done"){l(w);return}b(w,!0).then(()=>l(w))}});return}e.box.querySelector(`.fe-cm-th[data-id="${CSS.escape(w)}"]`)?.focus({preventScroll:!0})};return{restore:c,stow:p,startDraft:m,focusDraft:g,quoteOf:v,cancelDraft:T,post:L,reply:b,startEdit:w=>{t.editing=w,o();let $=e.box.querySelector(`textarea[data-for="edit:${CSS.escape(w)}"]`);$&&($.focus(),$.setSelectionRange($.value.length,$.value.length))},cancelEdit:()=>{a.delete("edit:"+t.editing),t.editing="",o()},saveEdit:async w=>{let $=e.box.querySelector(`textarea[data-for="edit:${CSS.escape(w)}"]`),z=($?.value??"").trim();if(!z){$?.focus();return}await d([{op:"edit",thread:t.active,comment:w,text:z}],"Edit")&&(a.delete("edit:"+w),t.editing="",o())}}}function fd(e,t,r,n){let{post:a,reply:i,saveEdit:o,cancelDraft:s,cancelEdit:l}=r;e.box.addEventListener("keydown",d=>{if(d.key==="Escape"&&!d.isComposing&&n.stopPick()){d.preventDefault(),d.stopPropagation(),n.paint();return}let f=d.target,h=f.closest("textarea[data-for]");if(h){if(n.complete.key(d,h))return;let p=h.dataset.for;if(d.key==="Enter"&&(d.metaKey||d.ctrlKey)){d.preventDefault(),p==="new"?a():p.startsWith("edit:")?o(p.slice(5)):i(p,d.shiftKey);return}d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),p==="new"?s(!0):p.startsWith("edit:")?l():(h.blur(),e.box.querySelector(`.fe-cm-th[data-id="${CSS.escape(p)}"]`)?.focus({preventScroll:!0})));return}if(f.closest(".fe-cm-new")){d.key==="Escape"?(d.preventDefault(),s(!0)):d.key==="Enter"&&(d.metaKey||d.ctrlKey)&&(d.preventDefault(),a());return}let c=f.closest(".fe-cm-th[data-id]");if(c){if(f===c&&(d.key==="Enter"||d.key===" ")&&!d.metaKey){d.preventDefault(),n.focusThread(c.dataset.id);return}if(d.key==="Enter"&&(d.metaKey||d.ctrlKey)&&d.shiftKey){d.preventDefault(),i(c.dataset.id,!0);return}d.key==="Escape"&&t.active&&(d.preventDefault(),d.stopPropagation(),t.active="",n.paint(),n.redraw(),e.page.focus({preventScroll:!0}))}})}function pd(e,t,r){e.setAttribute("aria-pressed",String(t)),e.title=t?"Stop picking (Esc)":r}function hd(e,t,r){let{store:n,words:a,writing:i,spot:o,placeOf:s,showPlace:l,paint:d,redraw:f,focusThread:h}=r,{write:c}=n,p=b=>{t.armed=b,e.picking?.(b)},g=()=>!t.picking&&!t.armed?!1:(t.picking="",p(!1),t.link?.stop(),a.stop(),!0),m=()=>{g()?d():t.link?.take()},u=b=>{p(b);let k=t.picking;!b&&k&&setTimeout(()=>{t.picking===k&&(t.picking="",d())},80)},x=b=>{t.picking=b,t.held=null,t.link||a.ask(),d(),t.link?t.link.take():e.page.focus({preventScroll:!0})},v=async(b,k)=>{if(t.held=null,window.getSelection()?.removeAllRanges(),g(),b==="new"){if(!t.draft)return;t.draft={...k,quote:i.quoteOf(k)},d(),f(),i.focusDraft();return}let S=n.threads.find(N=>N.id===b),y=S?.place,w=S?.anchor.spot;if(o.delete(b),!await c([{op:"attach",thread:b,...Mr(k)}],"place"))return;h(b);let $=y&&y.offset!==null&&y.state!=="ambiguous"?Mr({start:y.offset,end:y.offset+y.length,spot:w}):w?Mr({start:-1,end:-1,spot:w}):null,z=e.text();e.toast?.("Comment moved",6e3,$?{label:"Undo",run:()=>{if(e.text()!==z){e.status("The file changed since, so the old place is gone");return}c([{op:"attach",thread:b,...$}],"place").then(()=>h(b))}}:void 0)};return{stopPick:g,takeSpot:m,heardPick:u,putOn:v,changeWords:()=>{let b=t.draft?"new":t.active;if(!b)return;if(t.picking){g(),d();return}let k=t.held??a.selected()?.span;k?v(b,k):x(b)},stepSpot:(b,k)=>{let S=b.place.places??[];S.length&&(o.set(b.id,(S.indexOf(s(b).offset)+k+S.length)%S.length),d(),f(),l(b))}}}function hi(e,t,r){let n=d=>d.kind==="human"?d.name||"owner":d.alias||"agent",a=r.length===1,i=d=>d.slice(0,10),o=[`${a?"Comment":`${r.length} comments`} on ${e}`,`Answer: bfb-docs comments reply|done ${e} <thread> "text"`,"The owner reads the drawn page, which has no line numbers: quote the words you mean."],s=r.map(d=>{let f=d.place.state==="doc"?"the whole document":d.place.line!==null?`line ${d.place.line}`:d.place.state==="page"?"drawn by a script on the page":d.place.nearLine?`its words are gone, was near line ${d.place.nearLine}`:"not found in the file",h=d.anchor.spot,c=h?.text||d.anchor.exact,p=[i(d.id),f,d.status,...(d.tags??[]).map(m=>"#"+m),d.due?`due ${d.due}`:""].filter(Boolean).join(" \xB7 "),g=c.length>200?c.slice(0,199)+"\u2026":c;return["",p,...d.anchor.whole?[]:g.split(`
`).map(m=>"> "+m),...h?.kind==="el"&&h.tag?[`On <${h.tag}>${h.path?` at ${h.path}`:""}`]:[],...d.comments.filter(m=>!m.deleted).map(m=>`${n(m.author)}: ${(m.text||"").trim()}`)].join(`
`)}),l=a?[`
${t.split("#")[0]}#c=${r[0].id}`]:[];return[...o,...s,...l].join(`
`)+`
`}function md(e){let{signal:t}=e,r=()=>t?"":to(location.hash),n={filter:"open",active:"",draft:null,editing:"",dueOpen:"",picking:"",armed:!1,held:null,refused:null,link:null},a=new Map,i=new Map,o=new Map,s=M=>{let D=o.get(M.id),q=M.place;return D!==void 0&&q.state==="ambiguous"&&q.places?.[D]!==void 0?{...q,offset:q.places[D]}:q},l=Gl({href:e.href,root:e.root,rel:e.rel,text:e.text,status:e.status,editing:e.editing,edited:e.edited,taken:()=>z.restore(),draw:()=>{b(),S(),e.changed()}}),d=M=>{e.reveal(),$(M,!1),e.changed()},f=Ul({page:e.page,text:e.text,signal:t,raw:e.raw,threads:()=>l.threads,placeOf:s,active:()=>n.active,open:d}),h=Yl({page:e.page,text:e.text,signal:t,view:e.view,raw:e.raw,picking:()=>!!n.picking,use:()=>gi(),cancel:()=>{ut(),b()}}),c=r().startsWith("#c=")?decodeURIComponent(r().slice(3)):"",p=r()==="#comments";p&&setTimeout(()=>e.reveal(),0),addEventListener("hashchange",()=>{r()==="#comments"?(p=!0,e.reveal(),v()):r().startsWith("#c=")&&(c=decodeURIComponent(r().slice(3)),v())},{signal:t});let g=M=>n.link?sd(M)||M:Sr(M)||M,m=Dl(),u=Hl(e.box,()=>l.threads,m),x={path:e.path,root:e.root,rel:e.rel,peers:m,status:e.status,sent:M=>void T(M,"Send")},v=async()=>{if(!await l.load())return;let M=c&&l.threads.find(q=>q.id.startsWith(c));M&&(c="",e.reveal(),$(M.id));let D=p&&(l.threads.find(q=>q.status!=="done"&&q.place.offset!==null)??l.threads.find(q=>q.status!=="done"));D&&(p=!1,$(D.id))},T=l.write,L=(M,D)=>(n.refused=null,l.accept(M,D,q=>{n.refused={id:D,text:q},e.status(q),b()})),{paint:b,visible:k}=dd(e,n,{store:l,typed:a,roomy:i,said:g,placeOf:s,closeWords:()=>u.close()}),S=()=>{n.link?n.link.draw(l.threads.map(M=>({t:{...M,place:s(M)},look:M.id===n.active?"on":M.status==="done"?"done":"open"})),n.draft?.spot?n.link.markFor({spot:n.draft.spot,span:null}):null):f.draw(n.draft)},y=M=>{n.link?M&&n.link.reveal(M.id):f.goTo(M)},w=()=>Me()?"auto":"smooth",$=(M,D=!0)=>{let q=M!==n.active;q&&ut(),f.hidePeek();let R=q?e.box.querySelector(`.fe-cm-th[data-id="${CSS.escape(M)}"]`)?.offsetHeight??0:0;n.active=M,n.dueOpen="",n.editing="",b(),S(),e.box.querySelector(`.fe-cm-th[data-id="${CSS.escape(M)}"]`)||(n.filter="all",b(),S());let le=e.box.querySelector(`.fe-cm-th[data-id="${CSS.escape(M)}"]`),ae=q?w():"auto",Pe=le&&q?zo(le,R):Promise.resolve();le&&q&&!D&&Kr(le),le?.scrollIntoView({block:"nearest",behavior:ae});let Cr=_n=>e.box.querySelector(`.fe-cm-th[data-id="${CSS.escape(M)}"] textarea[data-for="${CSS.escape(M)}"]`)?.scrollIntoView({block:"nearest",behavior:_n});Cr(ae),q&&Pe.then(()=>{n.active===M&&Cr(w())});let Ht=l.threads.find(_n=>_n.id===M);D&&y(Ht),Ht&&Ht.place.offset!==null&&e.picked?.({offset:Ht.place.offset,length:Ht.place.length}),e.editing?.()&&e.box.querySelector(".fe-cm-th.on textarea[data-for]")?.focus({preventScroll:!0})};e.page.addEventListener("pointerdown",()=>{n.held=null},{signal:t});let z=cd(e,n,{store:l,words:h,typed:a,said:g,paint:b,redraw:S,load:v,focusThread:M=>$(M),stopPick:()=>ut()}),{startDraft:N,cancelDraft:K,post:F,reply:X,startEdit:Q,cancelEdit:_e,saveEdit:he}=z,G=(M,D,q)=>Ya(q,M).then(W=>e.status(W?D:"copy failed")),je=M=>Xn(e.remote?e.href:location.href,"#c="+encodeURIComponent(M)),Lr=M=>{let D=k();return G(hi(e.path,e.href,D),`${D.length} thread${D.length===1?"":"s"} copied as a brief for an agent`,M)},mi=()=>{n.dueOpen=n.active,b();let M=e.box.querySelector(".fe-cm-date");M?.focus();try{M?.showPicker()}catch{}},{stopPick:ut,takeSpot:gd,heardPick:ud,putOn:qn,changeWords:Rn,stepSpot:vd}=hd(e,n,{store:l,words:h,writing:z,spot:o,placeOf:s,showPlace:y,paint:b,redraw:S,focusThread:$}),gi=()=>{let M=h.selected();M&&(n.picking?qn(n.picking,M.span):N(M.span))};e.box.addEventListener("pointerdown",M=>{let D=h.selected();D&&(n.held=D.span)}),fd(e,n,z,{complete:u,stopPick:ut,paint:b,redraw:S,focusThread:$}),e.box.addEventListener("submit",M=>{M.preventDefault(),F()}),e.box.addEventListener("change",M=>{let D=M.target;D.dataset.a==="due-in"&&n.active&&(n.dueOpen="",T([{op:"due",thread:n.active,due:D.value||void 0}],"Due date"))}),e.box.addEventListener("click",async M=>{let D=M.target,q=D.closest("[data-f]")?.dataset.f;if(q){n.filter=q,b(),S();return}let W=D.closest("[data-a]"),R=W?.dataset.a;if(R==="allow"){await e.allow()&&(l.forget(),b(),v());return}if(R==="retry"){l.forget(),b(),v();return}if(R==="show-all"){n.filter="all",b(),S();return}if(R==="cancel"){K();return}if(R==="post"){M.preventDefault(),F();return}if(R==="brief-all"){Lr(W);return}if(R==="whole"){N({start:-1,end:-1,block:!1,whole:!0});return}if(R==="attach"){Rn();return}if(R&&n.active){let le=W.dataset.v??"",ae=l.threads.find(Pe=>Pe.id===n.active);if(R==="reply"){X(n.active);return}if(R==="done"||R==="reopen"){X(n.active,!0);return}if(R==="send-agent"&&ae){di(W,ae,x);return}if(R==="untag"){T([{op:"untag",thread:n.active,tags:[le]}],"Tag");return}if(R==="undue"){T([{op:"due",thread:n.active}],"Due date");return}if(R==="del"){let Pe=n.active;da({title:"Delete comment?",yes:"Delete comment",icon:C.trash,danger:!0,lasting:!0}).then(Cr=>{Cr&&T([{op:"delete",thread:Pe,comment:le}],"Delete")});return}if(R==="edit"){Q(le);return}if(R==="edit-cancel"){_e();return}if(R==="edit-save"){he(le);return}if(R==="due"){mi();return}if(R==="reject"){T([{op:"decide",thread:n.active,comment:le,state:"rejected"}],"Reject");return}if(R==="accept"&&ae){L(ae,le);return}if(R==="link"){G(je(n.active),"Link to this thread copied",W);return}if(R==="brief"&&ae){G(hi(e.path,e.href,[ae]),"Thread copied as a brief for an agent",W);return}if(R==="spot"&&ae){vd(ae,Number(le));return}if(R==="spot-keep"&&ae){let Pe=s(ae);qn(ae.id,{start:Pe.offset,end:Pe.offset+Pe.length,block:!1});return}}if(D.closest("a, textarea, input, .fe-cm-tools, .fe-cm-ac, .fe-cm-new, button"))return;let Xe=D.closest(".fe-cm-th[data-id]");Xe&&Xe.dataset.id!==n.active&&$(Xe.dataset.id)}),e.page.addEventListener("click",M=>{let D=M,q=f.countAt(D);if(q){d(q);return}if(n.picking||window.getSelection()?.toString())return;let W=f.at(D.clientX,D.clientY);if(W){d(W);return}!n.active&&!n.draft||D.target.closest("a, button, summary, input")||[...e.box.querySelectorAll("textarea[data-for]")].some(R=>R.value.trim())||(n.draft&&K(),n.active="",b(),S())},{signal:t});let bd=ti(async M=>{n.link&&e.reread&&(n.link.keepPlace(),await e.reread()),await l.moved()&&M()&&await v()},{pause:l.unsettled}),$r=()=>l.threads.filter(M=>M.status!=="done"&&(M.place.offset!==null||M.place.state==="page")),ui=M=>{let D=$r();if(!D.length)return;let q=D.findIndex(R=>R.id===n.active),W=D[q===-1?M===1?0:D.length-1:(q+M+D.length)%D.length];e.reveal(),$(W.id),e.box.querySelector(`.fe-cm-th[data-id="${CSS.escape(W.id)}"]`)?.focus({preventScroll:!0})},xd=M=>{if(M==="panel")return e.toggle(),!0;if(M==="clear")return ut()?(b(),!0):!n.active&&!n.draft?!1:(n.draft&&K(!0),n.active="",b(),S(),!0);if(M==="next"||M==="prev")return ui(M==="next"?1:-1),$r().length>0;let D=l.threads.find(W=>W.id===n.active);if(M==="attach"&&n.draft)return Rn(),!0;if(M==="send"||M==="due"||M==="attach"){if(!D)return e.status("Open a comment first"),!0;if(e.reveal(),M==="send"){let W=e.box.querySelector('.fe-cm-th.on [data-a="send-agent"]');W&&di(W,D,x)}else M==="due"?mi():Rn();return!0}if(M==="brief"&&D)return G(hi(e.path,e.href,[D]),"Thread copied as a brief for an agent",e.box.querySelector('.fe-cm-th.on [data-a="brief"]')),!0;if(M==="brief")return k().length?(Lr(e.box.querySelector('[data-a="brief-all"]')),!0):!1;if(M==="link")return n.active?(G(je(n.active),"Link to this thread copied",e.box.querySelector('[data-a="link"]')),!0):(e.status("Open a comment first, then copy its link"),!0);if(M==="comment"&&n.link)return gd(),!0;if(M==="comment"){if(h.selected())return gi(),!0;let W=f.readingBlock();if(!W)return!1;let R=document.createRange();R.selectNodeContents(W);let Xe=e.raw?.()?On(e.page,e.text(),R):zn(e.page,e.text(),R);return Xe?(N(Xe),!0):(e.status("This part of the page cannot take a comment"),!0)}if(!n.active||!l.threads.some(W=>W.id===n.active&&W.status!=="done")){if(!$r().length)return e.status("No open comments to reply to"),!0;ui(1)}e.reveal();let q=e.box.querySelector(`textarea[data-for="${CSS.escape(n.active)}"]`);return q?.focus(),q?.scrollIntoView({block:"nearest"}),!0};if(e.remote||e.local){let D={comment:q=>{let W={start:q.span?.start??-1,end:q.span?.end??-1,block:!1,spot:q.spot};n.picking?qn(n.picking,W):N(W)},open:d,picking:ud};n.link=e.remote?ld({target:e.remote,text:e.text,seen:()=>b(),...D}):e.local(D)}return t?.addEventListener("abort",()=>{z.stow(),bd(),n.link?.close(),h.remove(),f.remove()},{once:!0}),b(),v(),{act:xd,redraw:S,open:()=>l.threads.filter(M=>M.status!=="done").length,fromSelection:()=>{if(n.link)return n.link.take(),!0;let M=h.selected();return M&&N(M.span),!!M},show:M=>{M?$(M):b()},marks:()=>$r().filter(M=>M.place.offset!==null).map(M=>({id:M.id,offset:M.place.offset,length:M.place.length})),held:()=>!!n.active||!!n.draft||!!n.picking,stopPicking:()=>{let M=ut();return M&&b(),M}}}async function Mh(){await Yi().catch(()=>{}),$o();let e=await chrome.tabs.getCurrent(),t=(e?.url??"").split(/[?#]/)[0];if(!t.startsWith("file://"))return;let r=decodeURIComponent(new URL(t).pathname),n=mo(r);n&&go(n);let a=document.createElement("style");a.textContent=_i+Ki+Vi,document.head.append(a),document.body.innerHTML=`<div id="fe" class="fe-cm-page"><header class="bar"><h3 class="sect" data-level="panel">${C.comment}Comments</h3><span class="fe-cm-grow"></span>
      <button type="button" class="btn" data-icon id="fe-cmp-dock" title="Put the panel back" aria-label="Put the panel back" hidden>${C.reset}</button>
      <button type="button" class="btn" data-icon id="fe-cmp-add" title="Comment on this page" aria-label="Comment on this page">${C.pickText}</button>
      <button type="button" class="btn" data-icon id="fe-cmp-close" title="Close (Esc)" aria-label="Close">${C.close}</button></header>
    <div id="fe-cm"></div><p id="fe-cmp-say" role="status"></p><div id="fe-toast"></div></div>`;let i=document.getElementById("fe"),o=document.getElementById("fe-cm"),s=()=>{i.dataset.mode=ra(),i.dataset.theme=na(ra()),Ao(i),Oo(i)};s(),Co(i),et(s),jo(i);let l=Vo(document.getElementById("fe-toast")),d=document.getElementById("fe-cmp-say"),f=0,h=v=>{d.textContent=v,clearTimeout(f),f=window.setTimeout(()=>{d.textContent=""},8e3)},c=await kt(t).catch(()=>""),p=()=>Dn(r,Pn(Wt()),n),g=()=>parent.postMessage(It({k:"bye"}),"*"),m=document.getElementById("fe-cmp-add"),u=document.getElementById("fe-cmp-dock"),x=md({picking:v=>pd(m,v,"Comment on this page"),page:document.createElement("div"),box:o,href:t,path:r,root:p,rel:()=>r.slice((p()??"").length+1),text:()=>c,allow:async()=>!!await Pl(r,n,o.querySelector('[data-a="allow"]')??m,{title:"Allow comments here?",note:"The page itself is never changed."}),status:h,toast:l,changed:()=>{},reveal:()=>{},toggle:g,remote:()=>parent,reread:async()=>{let v=await kt(t).catch(()=>c);return v===c?!1:(c=v,e?.id!==void 0&&(await chrome.tabs.update(e.id,{url:t+"#comments"}),await chrome.tabs.reload(e.id)),!0)}});m.addEventListener("click",()=>void x.act("comment")),addEventListener("message",v=>{let T=v.data;v.source===parent&&T?.type===Tr&&T.k==="moved"&&(u.hidden=!T.on)}),u.addEventListener("click",()=>parent.postMessage(It({k:"dock"}),"*")),parent.postMessage(It({k:"panel"}),"*"),document.getElementById("fe-cmp-close").addEventListener("click",g),document.addEventListener("keydown",v=>{v.defaultPrevented||v.target.closest?.("input, textarea")||(v.key==="Escape"?x.act("clear")||g():v.key==="c"&&!v.metaKey&&!v.ctrlKey&&!v.altKey&&(v.preventDefault(),x.act("comment")))}),location.hash==="#take"&&x.act("comment")}Mh();})();
